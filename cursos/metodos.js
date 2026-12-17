(function(window){
// SAIMAP Psicología · Métodos y Diseños de Investigación
// Contenido alineado con el temario SAIMAP «Métodos y Diseños de Investigación» (v1.0, diciembre de 2026).
window.COURSE = {
  id: "metodos",
  title: "Métodos y Diseños de Investigación",
  short: "Métodos y Diseños",
  area: "Metodología y psicometría",
  rutas: { grado: { curso: 3 }, pir: { bloque: "Metodología" } },
  temario: "Metodos-y-Disenos-de-Investigacion_SAIMAP.pdf",
  capitulos: [
    { n: 1, t: "De la curiosidad a la evidencia: cómo se construye una investigación", from: 1, to: 3 },
    { n: 2, t: "Aislar la causa: control y validez", from: 4, to: 6 },
    { n: 3, t: "Mirar con método: la observación sistemática", from: 7, to: 8 },
    { n: 4, t: "Manipular para explicar: los experimentos", from: 9, to: 11 },
    { n: 5, t: "Cuando no se puede sortear: cuasiexperimentos y caso único", from: 12, to: 13 },
    { n: 6, t: "Investigar sin manipular: selección, desarrollo y encuestas", from: 14, to: 15 },
    { n: 7, t: "Del diseño al resultado", from: 16, to: 16 }
  ],
  units: []
};

// SAIMAP Psicología · Métodos y Diseños · Unidades 01–04
window.COURSE.units.push(
{ n: 1, t: "Pensar como científico", cap: 1, pir: "media", mods: [
  { t: "Conocer con método",
    tip: "El conocimiento científico se distingue por cómo se obtiene y se revisa, no por su tema: es público, sistemático, contrastable, replicable, parsimonioso y revisable. Persigue describir, predecir, explicar e intervenir, y predecir no exige explicar. En psicología las regularidades suelen ser probabilísticas, así que un caso contrario no las refuta.",
    v: [
      "Contrastable=Rasgo de las afirmaciones que pueden entrar en conflicto con los datos",
      "Parsimonia=Preferir, a igual poder explicativo, la explicación con menos supuestos",
      "Replicable=Rasgo del estudio que otros equipos pueden repetir con datos nuevos",
      "Revisable=Rasgo por el que toda conclusión es provisional y puede cambiar con mejor evidencia",
      "Teoría=Organiza y explica un conjunto de hechos",
      "Hipótesis=Afirmación concreta que puede ponerse a prueba",
      "Ley=Enunciado que resume una regularidad",
      "Modelo=Representación simplificada de una parte de la realidad"
    ],
    g: [
      "La tradición, la autoridad y la intuición carecen de un mecanismo de ___.|corrección|comunicación|predicción",
      "Comprobar si dormir poco empeora la atención en clase responde al objetivo de ___.|explicar|describir|predecir",
      "Averiguar cuántos universitarios duermen menos de seis horas responde al objetivo de ___.|describir|explicar|intervenir",
      "En psicología, las regularidades suelen ser ___, de modo que admiten casos contrarios.|probabilísticas|deterministas|universales",
      "Que los métodos y los resultados se comuniquen para ser examinados hace que la ciencia sea ___.|pública|sistemática|parsimoniosa"
    ],
    tf: [
      "Una variable puede predecir bien el abandono de los estudios sin ser su causa.|V",
      "La parsimonia demuestra que la explicación más sencilla es la verdadera.|F|Es un criterio para elegir entre explicaciones que dan cuenta igual de bien de los hechos, no una prueba de verdad.",
      "En ciencia, llamar «teoría» a una explicación significa que todavía tiene poco apoyo.|F|Ese es el uso cotidiano. En ciencia, una teoría puede contar con un apoyo muy sólido.",
      "La intuición y la experiencia personal pueden ser el origen de buenas hipótesis científicas.|V"
    ],
    q: [
      "Una universidad detecta que las faltas a clase anticipan el abandono y obliga a asistir, pero el abandono no baja. ¿Qué lo explica mejor?|Un buen predictor puede no ser una causa|Una causa probable no sirve para predecir|Una descripción no puede ser cuantitativa|Faltas y abandono pueden deberse a otra variable, como un trabajo nocturno. Actuar sobre un predictor no cambia necesariamente el resultado.",
      "«El apoyo social no reduce el riesgo de depresión: mi vecino tiene muchos amigos y está deprimido». ¿Qué falla en el argumento?|Un caso no refuta una afirmación probabilística|Una experiencia ajena no puede sugerir hipótesis|Una teoría bien apoyada no admite refutación|Para poner a prueba una afirmación sobre probabilidades hay que comparar grupos, tasas o cambios.",
      "¿Qué distingue al conocimiento científico de otras formas de conocer?|Cómo se obtiene y se revisa|Qué temas o fenómenos estudia|Qué grado de certeza alcanza|No lo define el tema. Además, sus conclusiones son provisionales y no infalibles.",
      "Estimar quién dejará la carrera a partir de las notas del primer trimestre corresponde al objetivo de…|predecir|explicar|intervenir|Se anticipa qué cabe esperar, sin afirmar por qué ocurre ni intentar cambiarlo."
    ],
    inc: [
      "Sobre los rasgos del conocimiento científico|Ser revisable lo iguala a una opinión|Ser sistemático implica seguir un plan|Ser replicable exige poder repetirlo|Una conclusión apoyada por muchos estudios independientes merece más confianza que una corazonada, aunque no sea infalible."
    ],
    seq: [],
    cls: [
      "Objetivo de la ciencia|Describir: cuántos universitarios duermen menos de seis horas; con qué frecuencia ocurre algo|Explicar: si dormir poco empeora la atención; por qué ocurre algo|Intervenir: evaluar un programa para mejorar el sueño; cómo se puede cambiar algo"
    ] },
  { t: "Inducir, deducir y poner a prueba",
    tip: "El método hipotético-deductivo formula una hipótesis, deduce una consecuencia observable y busca datos que podrían contradecirla. Para Popper, una hipótesis científica debe ser falsable. Un resultado favorable la corrobora, pero no la demuestra, porque afirmar el consecuente es inválido. Tampoco un resultado contrario la destruye por sí solo: puede fallar un supuesto auxiliar.",
    v: [
      "Inducción=Razonamiento que va de los casos particulares a una regla general",
      "Deducción=Razonamiento que obtiene predicciones concretas a partir de una teoría",
      "Abducción=Búsqueda de la mejor explicación disponible para un hallazgo sorprendente",
      "Falsabilidad=Propiedad de la hipótesis que prohíbe algo y puede chocar con los datos",
      "Corroboración=Apoyo provisional que gana una hipótesis al superar una prueba exigente",
      "Paradigma=Marco compartido de teorías, métodos y problemas de una comunidad (Kuhn, 1962)",
      "Supuesto auxiliar=Condición en que se apoya una predicción, como que el cuestionario mida lo que debe",
      "Cinturón protector=Hipótesis modificables que rodean el núcleo firme de un programa (Lakatos)"
    ],
    g: [
      "Pasar de «si mirar el reloj mantiene el insomnio» a «quitarlo acortará el tiempo en dormirse» es una ___.|deducción|inducción|abducción",
      "«Si T, entonces O. Se observa O, luego T» es la falacia de ___ el consecuente.|afirmar|negar|deducir",
      "Según Lakatos, un programa de investigación ___ si solo pone parches.|degenera|progresa|madura",
      "Para Kuhn, la mayor parte del tiempo se hace ciencia ___ dentro de un paradigma compartido.|normal|crítica|falsable",
      "Un resultado acorde con la hipótesis la ___, porque ha superado una prueba que podía perder.|corrobora|demuestra|falsa"
    ],
    tf: [
      "Negar el consecuente es una forma lógica válida, aunque el fallo puede estar en un supuesto auxiliar.|V",
      "Una sola réplica fallida basta para abandonar la teoría de la que se dedujo la predicción.|F|El fallo puede estar en un supuesto auxiliar. Una serie de buenas réplicas fallidas sí debe preocupar.",
      "Una hipótesis compatible con cualquier resultado posible es la mejor fundamentada.|F|Si ningún dato puede ponerla en apuros, no es falsable. Una hipótesis científica debe prohibir algo.",
      "Según Lakatos, los defensores de un programa no abandonan con facilidad su núcleo firme.|V"
    ],
    q: [
      "Un paciente con insomnio mejora solo los fines de semana y la psicóloga propone que la clave quizá sea su horario de trabajo. ¿Qué razonamiento usa?|Abducción|Inducción|Deducción|Busca la mejor explicación de un hallazgo sorprendente. La inducción generaliza a partir de casos y la deducción predice desde la teoría.",
      "Una teoría predice que bajará la ansiedad y la ansiedad baja de forma significativa. ¿Qué puede concluirse?|La teoría queda corroborada|La teoría queda demostrada|La teoría queda refutada|Afirmar el consecuente es inválido: la ansiedad pudo bajar por otra causa, y la significación estadística no arregla un error lógico.",
      "¿Cuál de estas afirmaciones es falsable?|Dormir cuatro horas produce más errores que dormir ocho|Quien niega que reprime sus conflictos también los reprime|Cada persona alcanza su potencial cuando llega su momento|Prohíbe un resultado concreto. Las otras dos son compatibles con cualquier dato.",
      "¿Cuándo progresa un programa de investigación, según Lakatos?|Cuando predice hechos nuevos|Cuando modifica su núcleo firme|Cuando evita las refutaciones|Si se limita a poner parches en el cinturón protector, el programa degenera."
    ],
    inc: [
      "Sobre la puesta a prueba de hipótesis|Un dato favorable demuestra la hipótesis|Un dato contrario puede deberse a un supuesto auxiliar|Una prueba exigente superada corrobora la hipótesis|El mismo resultado puede deberse a otra causa. La solidez viene de acumular pruebas exigentes, independientes y variadas."
    ],
    seq: [
      "Método hipotético-deductivo|Formular una hipótesis>Deducir una consecuencia observable>Recoger datos que podrían contradecirla>Mantener, modificar o abandonar la hipótesis"
    ],
    cls: [
      "Autor e idea|Popper: falsabilidad; corroboración sin demostración|Kuhn: ciencia normal; paradigma; revolución|Lakatos: núcleo firme; cinturón protector; programas de investigación"
    ] },
  { t: "Una ciencia con muchas caras",
    tip: "La psicología es una ciencia empírica que infiere procesos a partir de la conducta. Cronbach (1957) describió dos tradiciones: la experimental, que crea diferencias, y la correlacional, que aprovecha las que ya existen. El enfoque nomotético busca regularidades y el idiográfico, comprender a un individuo. Un estudio solo es mixto si integra los datos cualitativos y cuantitativos.",
    v: [
      "Ciencias formales=Trabajan con sistemas abstractos y demuestran teoremas sin observar el mundo",
      "Ciencias empíricas=Contrastan sus afirmaciones con hechos y se agrupan en naturales y sociales",
      "Tradición experimental=El investigador crea diferencias al manipular una condición",
      "Tradición correlacional=Aprovecha las diferencias que ya existen entre las personas",
      "Enfoque nomotético=Busca regularidades aplicables a muchas personas y suele comparar grupos",
      "Enfoque idiográfico=Intenta comprender a un individuo concreto",
      "Enfoque cualitativo=Busca comprender significados y contextos con entrevistas o documentos",
      "Métodos mixtos=Integran datos cualitativos y cuantitativos en un mismo estudio"
    ],
    g: [
      "La lógica y las matemáticas son ciencias ___.|formales|empíricas|naturales",
      "Las dos tradiciones de la psicología científica las describió ___ en 1957.|Cronbach|Kuhn|Kerr",
      "El enfoque ___ encaja con los diseños de caso único.|idiográfico|nomotético|correlacional",
      "En un estudio de métodos mixtos, lo esencial es que los resultados de las dos partes se ___.|integren|alternen|promedien",
      "A la tradición ___ le interesa sobre todo el efecto medio de la situación.|experimental|correlacional|idiográfica"
    ],
    tf: [
      "Un estudio que compara a personas con y sin un diagnóstico es idiográfico, porque usa características personales.|F|Es nomotético: usa esas características para describir grupos, no para comprender a un individuo concreto.",
      "Una encuesta o una observación con recuentos son investigaciones cuantitativas, aunque no sean experimentales.|V",
      "Añadir dos preguntas abiertas al final de un cuestionario convierte el estudio en mixto.|F|Lo esencial es la integración de los resultados de las dos partes para responder a la pregunta.",
      "La memoria de trabajo no se observa directamente, sino que se infiere a partir de indicadores.|V"
    ],
    q: [
      "Un equipo mide cuánto baja la ansiedad tras un taller, entrevista a quienes lo dejan y une ambos resultados para explicar su eficacia. ¿Qué enfoque usa?|Métodos mixtos|Diseño mixto|Solo cualitativo|Integra datos de los dos tipos. Un diseño mixto es otra cosa: combina un factor entre grupos y otro intrasujeto.",
      "«¿Se relaciona la extraversión con el número de amistades?». ¿A qué tradición de Cronbach corresponde?|Correlacional|Experimental|Idiográfica|Pide medir diferencias previas entre personas, no crear diferencias manipulando una condición.",
      "¿Qué se exige para estudiar procesos que no se observan, como la ansiedad?|Una inferencia con base explícita|Un registro fisiológico directo|Un diseño experimental previo|Otras ciencias también estudian lo que no se ve. Lo exigible es que la inferencia tenga una base explícita y discutible.",
      "¿Qué pregunta es propia del enfoque cualitativo?|¿Cómo viven el diagnóstico los cuidadores?|¿Cuánto baja la ansiedad tras un taller?|¿Cuántas horas duermen los cuidadores?|Busca comprender significados y contextos. Las otras dos piden estimar cantidades."
    ],
    inc: [
      "Sobre los enfoques de investigación|El cualitativo carece de criterios de calidad|El cuantitativo no es siempre experimental|El mixto integra datos de los dos tipos|El enfoque cualitativo no es una versión menos rigurosa: tiene sus propios criterios de calidad."
    ],
    seq: [],
    cls: [
      "Tradición de Cronbach (1957)|Experimental: crea diferencias; manipula una condición; efecto medio de la situación|Correlacional: aprovecha diferencias previas; relaciona edad e inteligencia; mide sin manipular"
    ] },
  { t: "Mapa de los diseños",
    tip: "Dos preguntas sitúan la mayoría de los estudios: si se manipula la VI y si se asigna al azar. Con ambas hay experimento, sin azar hay cuasiexperimento y sin manipulación el estudio es no experimental. Ni el lugar, ni la estadística, ni la técnica de recogida definen el diseño. La trampa típica es llamar experimento a comparar grupos de edad, sexo o diagnóstico.",
    v: [
      "Diseño=Plan que conecta la pregunta de investigación con los datos",
      "Manipular=Decidir qué condición recibe cada participante o en qué momento",
      "Experimento=Estudio que manipula la VI y asigna las condiciones al azar",
      "Cuasiexperimento=Estudia una intervención sin asignación aleatoria",
      "Caso único=Mide repetidamente a uno o pocos participantes mientras cambia la intervención",
      "Ex post facto=Compara o relaciona diferencias que ya existían",
      "Encuesta=Pregunta a una muestra para describir una población",
      "Estrategia asociativa=En Ato et al. (2013), reúne comparativos, predictivos y explicativos"
    ],
    g: [
      "Si el centro decide, sin sorteo, qué clase recibe el programa, el diseño es ___.|cuasiexperimental|experimental|ex post facto",
      "En la clasificación de Ato et al. (2013), los diseños de caso único pertenecen a la estrategia ___.|manipulativa|asociativa|descriptiva",
      "En Ato et al. (2013), los diseños observacionales y selectivos forman la estrategia ___.|descriptiva|asociativa|manipulativa",
      "La edad, el sexo y el diagnóstico son variables que se ___.|seleccionan|manipulan|sortean",
      "En Ato et al. (2013), los estudios ex post facto quedan, en su mayor parte, en la estrategia ___.|asociativa|descriptiva|manipulativa"
    ],
    tf: [
      "Sortear dos carteles en una biblioteca real puede ser un experimento.|V",
      "Un estudio que analiza con ANOVA las diferencias entre grupos de edad es experimental.|F|La prueba estadística no define el diseño, y la edad no se manipula.",
      "Un experimento puede medir sus resultados con un cuestionario sin convertirse en una encuesta.|V",
      "Un estudio de laboratorio con condiciones muy controladas es, por definición, un experimento.|F|El lugar no define el diseño: hace falta manipular la VI y asignar al azar."
    ],
    q: [
      "Un equipo compara en un laboratorio muy controlado la memoria de personas de 20 y de 70 años. ¿Qué tipo de estudio es?|No experimental|Cuasiexperimental|Experimental|La edad se selecciona, no se manipula. El control del laboratorio no la convierte en variable manipulada.",
      "Un instituto sortea qué alumnos leen diez minutos al comienzo de la clase y compara su comprensión con la del resto. ¿Qué diseño usa?|Un experimento|Un cuasiexperimento|Una encuesta|Manipula la lectura y asigna al azar. Si el centro eligiera los grupos sin sorteo, sería un cuasiexperimento.",
      "¿Qué dos criterios sitúan la mayoría de los diseños?|Manipulación y asignación|Muestra y prueba estadística|Lugar y técnica de recogida|Guiarse por la estadística, el lugar o la técnica de recogida son los tres errores frecuentes al clasificar.",
      "¿Qué cambia al pasar de sortear quién lee a preguntar a cada alumno cuánto lee?|La fuerza de la conclusión causal|El carácter cuantitativo del estudio|La pregunta general de partida|La pregunta es casi la misma y ambos son cuantitativos. Sin manipulación, la conclusión causal es mucho más débil."
    ],
    inc: [
      "Sobre la clasificación de los diseños|Calcular r hace correlacional al estudio|El cuasiexperimento carece de azar al asignar|El ex post facto parte de diferencias previas|La prueba estadística no define el diseño. Lo hacen la manipulación y la asignación."
    ],
    seq: [],
    cls: [
      "Tipo de estudio|Experimento: sortear qué alumnos leen; asignar al azar dos carteles|Cuasiexperimento: el centro elige qué aula lee; programa en dos aulas ya formadas sin sorteo|No experimental: comparar personas de 20 y 70 años; relacionar cuánto se lee con las notas"
    ] }
] },
{ n: 2, t: "De la pregunta a la hipótesis", cap: 1, pir: "alta", mods: [
  { t: "El recorrido completo de un estudio",
    tip: "La investigación recorre siete pasos: pregunta, antecedentes, hipótesis, diseño, datos, análisis e informe, que abre nuevas preguntas. Las fases son interdependientes, y muestra, exclusiones y análisis deberían fijarse antes de ver los resultados. Un resultado no significativo no prueba que el efecto no exista. La réplica puede ser directa, conceptual o sistemática.",
    v: [
      "Estudio exploratorio=Busca pautas y genera hipótesis",
      "Estudio confirmatorio=Pone a prueba una hipótesis fijada de antemano",
      "Estudio crucial=Enfrenta dos teorías que predicen resultados distintos",
      "Estudio piloto=Ensaya el procedimiento con pocas personas y comprueba si es viable",
      "Réplica directa=Repite el método en lo esencial",
      "Réplica conceptual=Prueba la misma idea con otra forma de manipular o medir",
      "Réplica sistemática=Cambia a propósito algunos aspectos para ver hasta dónde llega el resultado",
      "Antecedentes=Fase en que se busca y revisa lo ya publicado"
    ],
    g: [
      "Al buscar antecedentes, conviene empezar por las revisiones ___.|sistemáticas|narrativas|históricas",
      "El tamaño de la muestra y los criterios de exclusión se fijan en la fase de ___.|diseño|análisis|informe",
      "Entre el análisis y el informe está la ___, donde más se suele exagerar.|interpretación|exploración|replicación",
      "Antes de usar un artículo hay que comprobar que no esté ___.|retractado|replicado|traducido",
      "Repetir un estudio cambiando a propósito la edad de los participantes es una réplica ___.|sistemática|directa|conceptual"
    ],
    tf: [
      "La búsqueda de antecedentes debe limitarse a los últimos diez años.|F|No existe esa norma: el periodo depende del tema, y algunos trabajos clásicos siguen siendo imprescindibles.",
      "Las fases de la investigación son interdependientes, y un problema tardío puede obligar a volver atrás.|V",
      "Un resultado no significativo prueba que el efecto no existe.|F|Puede faltar información para detectarlo.",
      "El análisis previsto debería quedar decidido en el diseño, antes de ver los resultados.|V"
    ],
    q: [
      "Un equipo repite un estudio sobre estrés y memoria, pero induce el estrés con otra tarea y mide el recuerdo con otra prueba. ¿Qué réplica hace?|Conceptual|Directa|Sistemática|Prueba la misma idea con otra forma de manipular y medir. La directa repite el método en lo esencial.",
      "Una investigadora aplica su protocolo a seis personas para ver si entienden las instrucciones y si la tarea se hace larga. ¿Qué estudio realiza?|Piloto|Crucial|Exploratorio|El piloto ensaya el procedimiento y detecta instrucciones confusas, tareas largas o fallos técnicos.",
      "¿Qué estudio enfrenta dos teorías con predicciones distintas?|El crucial|El confirmatorio|El exploratorio|El confirmatorio pone a prueba una hipótesis fijada de antemano y el exploratorio genera hipótesis.",
      "¿Qué se hace primero en la fase de análisis?|Explorar los datos|Contrastar la hipótesis|Estimar los parámetros|Se buscan errores, valores extraños y distribuciones. Después se describe y, si procede, se hacen inferencias."
    ],
    inc: [
      "Sobre las fases de un estudio|El análisis se elige tras ver los resultados|El informe suele conducir a nuevas preguntas|El mismo procedimiento se aplica a todos|El análisis se elige por la pregunta y el diseño, y debería quedar fijado antes de ver los resultados."
    ],
    seq: [
      "El ciclo de la investigación|Pregunta>Antecedentes>Hipótesis>Diseño>Datos>Análisis>Informe"
    ],
    cls: [
      "Tipo de réplica|Directa: repetir el método en lo esencial|Conceptual: misma idea con otra medida; misma idea con otra manipulación|Sistemática: cambiar a propósito la edad; ver hasta dónde llega el resultado"
    ] },
  { t: "Formular un problema y una hipótesis",
    tip: "Un buen problema es claro, relevante, viable, ético y respondible con datos, y PICO ayuda a concretarlo. La hipótesis debe poder fallar y se expresa en tres niveles: conceptual, operativo y estadístico. Los datos la apoyan o la ponen en duda, no la demuestran. Explorar es legítimo si se declara. Presentar como previa una hipótesis nacida de los datos es HARKing (Kerr, 1998).",
    v: [
      "PICO=Población, intervención, comparación y resultado",
      "Hipótesis conceptual=Relaciona constructos, sin detallar cómo se medirán",
      "Hipótesis operativa=Indica qué se hará y qué se medirá en el estudio",
      "Hipótesis estadística=Nivel que se formula con parámetros poblacionales e incluye la nula y la alternativa",
      "Hipótesis nula=Suele plantear que no hay diferencia entre las medias poblacionales",
      "Hipótesis direccional=Anticipa el sentido del efecto y necesita justificación previa",
      "HARKing=Presentar como previa una hipótesis nacida de los datos (Kerr, 1998)",
      "Problema de investigación=Pregunta respondible con datos y cuya respuesta aún no está clara"
    ],
    g: [
      "En PICO, «mantener los hábitos de siempre» corresponde a la ___.|comparación|intervención|población",
      "«El uso nocturno del móvil reduce el sueño» es una hipótesis ___.|conceptual|operativa|estadística",
      "«Los dos grupos dormirán distinto» es una hipótesis ___.|no direccional|direccional|nula",
      "Rechazar H₀ indica que los datos encajan mal con la ___ de efecto.|ausencia|presencia|magnitud",
      "La hipótesis operativa también se llama hipótesis de ___.|trabajo|partida|contraste"
    ],
    tf: [
      "La dirección de una hipótesis puede elegirse tras mirar las medias si el efecto es claro.|F|Una hipótesis direccional necesita una justificación previa: la dirección no se elige después de mirar las medias.",
      "Explorar los datos en busca de relaciones inesperadas es legítimo si se declara.|V",
      "Rechazar H₀ equivale a probar la teoría de la que partía el estudio.|F|Solo indica que los datos encajan mal con la ausencia de efecto. Queda por descartar otras explicaciones.",
      "La pregunta «¿deben prohibirse los deberes?» mezcla hechos y valores.|V"
    ],
    q: [
      "Una profesora no halla diferencias de sueño, pero ve que las chicas sin móvil desayunan más y lo redacta como su hipótesis inicial. ¿En qué incurre?|HARKing|Falsificación|Estudio piloto|Hace pasar por previa una hipótesis nacida de los datos. Con veinte variables, es fácil que alguna destaque por azar.",
      "«Quienes dejen el móvil fuera del dormitorio dos semanas registrarán más minutos de sueño que quienes no cambien de hábitos». ¿Qué hipótesis es?|Operativa y direccional|Conceptual y direccional|Operativa y no direccional|Indica qué se hará y qué se medirá, y anticipa el sentido del efecto: más minutos.",
      "Al revisar muchas variables aparece una relación no prevista. ¿Qué es lo correcto?|Comunicarla como exploratoria|Omitirla por no estar prevista|Incluirla entre las hipótesis|Se declara y se prueba con datos nuevos. Omitirla desperdicia una pista útil e incluirla como prevista es HARKing.",
      "¿Cuál es la condición más importante de una hipótesis?|Que pueda fallar|Que sea novedosa|Que sea direccional|Debe ser coherente, precisa y sencilla, pero sobre todo debe poder entrar en conflicto con los datos."
    ],
    inc: [
      "Sobre los problemas de investigación|Deben surgir siempre de una teoría|Deben ser viables con los medios disponibles|Deben poder responderse con datos|Pueden surgir de la práctica, de resultados contradictorios o de una creencia popular. Importa más cómo se formulan."
    ],
    seq: [],
    cls: [
      "Nivel de la hipótesis|Conceptual: relaciona constructos; el uso nocturno del móvil reduce el sueño|Operativa: indica qué se hará y qué se medirá; sin móvil dos semanas se registrarán más minutos de sueño|Estadística: se refiere a parámetros; μ₁ igual a μ₂"
    ] },
  { t: "Los papeles de una variable",
    tip: "El papel de una variable depende de la pregunta del estudio. La VI puede ser manipulada o asignada, y con la segunda no hay experimento. La variable extraña puede influir en la VD, pero solo la confundida covaría además con la VI y sesga de forma sistemática. La moderadora indica para quién o cuándo hay efecto, y la mediadora, cómo se produce.",
    v: [
      "Variable independiente=Se manipula o se usa para comparar, para ver su relación con otra",
      "Variable dependiente=Se mide como resultado del estudio",
      "Variable extraña=Es ajena al interés del estudio y puede influir en la VD, vaya o no unida a la VI",
      "Variable confundida=Covaría con la VI y afecta a la VD, de modo que sus efectos se mezclan",
      "Variable de control=Se mantiene constante, se equilibra o se mide para ajustar",
      "Variable moderadora=Cambia la intensidad o la dirección de un efecto",
      "Variable mediadora=Está en el camino causal entre la VI y la VD",
      "Variable asignada=Viene con la persona, como el sexo, la edad o un diagnóstico"
    ],
    g: [
      "La variable ___ responde a «¿para quién o cuándo?».|moderadora|mediadora|confundida",
      "Si el ejercicio mejora el ánimo porque mejora el sueño, el sueño es una variable ___.|mediadora|moderadora|extraña",
      "El ruido que afecta por igual a los dos grupos es una variable ___.|extraña|confundida|mediadora",
      "Cuando cada persona pasa por todas las condiciones, preocupan sobre todo las variables de ___.|orden|sujeto|selección",
      "Las expectativas y el trato son variables extrañas que proceden del ___.|experimentador|procedimiento|ambiente"
    ],
    tf: [
      "Toda variable extraña es una variable confundida.|F|Es al revés: toda confundida es extraña, pero solo es confundida la que además covaría con la VI.",
      "La misma variable puede ser independiente en un estudio y dependiente en otro.|V",
      "La variable moderadora explica el mecanismo por el que la VI actúa sobre la VD.|F|Eso lo hace la mediadora. La moderadora cambia la intensidad o la dirección del efecto.",
      "Cuando se comparan grupos distintos, la principal fuente de contaminación son las variables de sujeto.|V"
    ],
    q: [
      "Todos los alumnos del método de lectura A tienen una profesora con más experiencia que la del B. ¿Qué papel cumple la experiencia docente?|Variable confundida|Variable moderadora|Variable mediadora|Covaría con el método y puede afectar a la lectura, así que sus efectos se mezclan.",
      "Un programa reduce el estrés en jóvenes, pero apenas lo hace en mayores. ¿Qué papel cumple la edad?|Moderadora|Mediadora|Confundida|Cambia la magnitud del efecto: indica para quién funciona. Una mediadora explicaría cómo actúa.",
      "Se comparan dos métodos de estudio y el ruido de la calle varía cada día por igual en ambos grupos. ¿Qué consecuencia tiene?|Dificulta ver el efecto|Favorece a un método|Sesga la comparación|Es una variable extraña no confundida: añade ruido, pero no un sesgo sistemático.",
      "¿Qué ocurre si la VI de un estudio es un diagnóstico clínico?|No hay experimento|Hay un cuasiexperimento|Hay una VI activa|Es una VI asignada: se eligen participantes que ya difieren, por muy cuidadoso que sea el resto del estudio."
    ],
    inc: [
      "Sobre los papeles de las variables|La mediadora se ajusta para ver el efecto total|La confundida introduce un sesgo sistemático|La moderadora puede cambiar la dirección del efecto|Ajustar por la mediadora borraría parte del efecto total que se busca. La que debe controlarse es la confundida."
    ],
    seq: [],
    cls: [
      "Papel de la variable|Confundida: método A por la mañana y B por la noche; profesora más experta solo en un método|Moderadora: ayuda más a principiantes que a expertos; efecto en jóvenes y no en mayores|Mediadora: el sueño entre el ejercicio y el ánimo; responde a cómo actúa la VI"
    ] },
  { t: "Definir y medir lo que interesa",
    tip: "Los constructos no se observan: se traducen a una definición operacional que especifica qué se hace o se registra, aunque ninguna los agota. Las escalas son nominal, ordinal, de intervalo y de razón. Una buena VD es válida, fiable y sensible, y la falta de sensibilidad produce efectos techo y suelo. Partir una variable continua por la mediana casi nunca está justificado.",
    v: [
      "Constructo=Concepto que no se observa directamente, como el apego o el estrés",
      "Definición operacional=Descripción exacta de cómo se manipula o se mide un concepto",
      "Latencia=Tiempo que pasa hasta que empieza la conducta",
      "Tasa=Frecuencia por unidad de tiempo",
      "Efecto techo=Acumulación de puntuaciones en el máximo, que oculta diferencias",
      "Efecto suelo=Acumulación de puntuaciones en el mínimo posible",
      "Sensibilidad=Capacidad de una medida para captar las diferencias que interesan",
      "Escala de razón=Tiene distancias iguales y cero absoluto"
    ],
    g: [
      "La temperatura en grados Celsius se mide en una escala ___.|de intervalo|de razón|ordinal",
      "Una medida es ___ si da resultados consistentes.|fiable|válida|sensible",
      "El puesto obtenido en una carrera es una medida ___.|ordinal|nominal|de intervalo",
      "Las interrupciones por hora en una reunión son una medida de ___.|tasa|latencia|duración",
      "El número de hijos es una variable cuantitativa ___.|discreta|continua|ordinal"
    ],
    tf: [
      "Solo con una escala de razón tiene sentido decir que un valor es el doble de otro.|V",
      "Que un cuestionario sea muy fiable refuerza la conclusión de que la relación estudiada es causal.|F|La fiabilidad del instrumento no demuestra causalidad. La validez de un test y la de una investigación son asuntos distintos.",
      "Dividir a los participantes por la mediana convierte la variable en manipulada.|F|Los grupos «alto» y «bajo» siguen siendo una selección de diferencias previas, y además se pierde información.",
      "Una buena definición operacional permite repetir el estudio, pero no agota el constructo.|V"
    ],
    q: [
      "Un curso de cálculo se evalúa con sumas de una cifra y los dos grupos sacan un diez. ¿Qué ha ocurrido?|Un efecto techo|Un efecto suelo|Una confusión|Casi todos llegan al máximo y la tarea no deja margen para mostrar la mejora. Un estudio piloto suele detectarlo.",
      "¿Cuál es la mejor definición operacional de «atención en clase»?|Porcentaje de minutos mirando la pizarra o el cuaderno|Capacidad del alumno para concentrarse en la explicación|Interés que muestra el alumno según cree su profesor|Es la única que especifica qué se registra. Las otras dejan el criterio sin definir.",
      "Un equipo quiere comparar «ansiosos» y «no ansiosos» según la mediana de un cuestionario. ¿Qué es preferible?|Analizar la puntuación completa|Dividir la muestra en tres grupos|Usar la media como punto de corte|Partir pierde información y separa a personas casi iguales (MacCallum et al., 2002). Puede usarse la regresión.",
      "¿Qué recoge la latencia de una respuesta?|El tiempo hasta que empieza|El tiempo que se mantiene|Las veces que se repite|El tiempo que se mantiene es la duración, y las veces que ocurre, la frecuencia."
    ],
    inc: [
      "Sobre las escalas de medida|La de intervalo tiene un cero absoluto|La nominal solo distingue categorías|La ordinal no garantiza distancias iguales|El cero de la escala de intervalo es convencional. El absoluto es propio de la de razón, como el tiempo de reacción."
    ],
    seq: [],
    cls: [
      "Escala de medida|Ordinal: puesto en una carrera; ordena sin garantizar distancias iguales|De intervalo: temperatura en grados Celsius; cero convencional|De razón: tiempo de reacción; cero absoluto"
    ] }
] },
{ n: 3, t: "Investigar con ética y contarlo bien", cap: 1, pir: "media", mods: [
  { t: "Quién participa y con qué garantías",
    tip: "Entre la población diana y la muestra analizada hay filtros, y en cada uno puede entrar un sesgo. Las normas actuales nacen en buena parte de abusos como el de Tuskegee: Núremberg, Helsinki y Belmont, con respeto, beneficencia y justicia. El consentimiento informado es libre y revocable. Mientras exista una clave que permita volver a la persona, los datos no son anónimos.",
    v: [
      "Población diana=Conjunto al que se quiere aplicar la conclusión",
      "Marco muestral=Lista o medio del que se extraen los participantes",
      "Consentimiento informado=Aceptación libre, con información suficiente y revocable en cualquier momento",
      "Datos confidenciales=El equipo conoce la identidad y se compromete a protegerla",
      "Datos seudonimizados=Un código sustituye al nombre, pero una clave permite volver a la persona",
      "Datos anónimos=No hay forma razonable de identificar a la persona",
      "Beneficencia=Principio de Belmont que obliga a reducir riesgos y maximizar beneficios",
      "Justicia=Principio de Belmont que pide repartir cargas y ventajas"
    ],
    g: [
      "El Código de ___ (1947) declaró esencial el consentimiento voluntario.|Núremberg|Helsinki|Belmont",
      "El principio de Belmont que exige el consentimiento es el de ___.|respeto|justicia|beneficencia",
      "La Declaración de Helsinki (1964) fija principios para la investigación ___.|médica|animal|social",
      "Los criterios de inclusión y exclusión se fijan ___.|de antemano|en el análisis|al terminar",
      "En España, la Ley 14/2007 regula la investigación ___.|biomédica|educativa|con animales"
    ],
    tf: [
      "Si los nombres se sustituyen por códigos y la clave se guarda bajo llave, los datos son anónimos.|F|Están seudonimizados: mientras exista la clave, se puede volver a la persona y los datos no son anónimos.",
      "En el estudio de Tuskegee se observó la evolución de la sífilis sin ofrecer un tratamiento eficaz.|V",
      "Una vez firmado el consentimiento, la persona debe completar el estudio salvo causa justificada.|F|Puede abandonar en cualquier momento y sin perjuicio. El consentimiento no se reduce a una firma.",
      "No reclutar siempre a los más fáciles de convencer es una aplicación del principio de justicia.|V"
    ],
    q: [
      "Un estudio sobre soledad en mayores recluta en un centro social. ¿Qué problema tiene?|Pierde a quienes no salen de casa|Carece de una población diana clara|Incumple el principio de beneficencia|El marco muestral deja fuera a una parte relevante de la población de interés.",
      "Una profesora pide a sus alumnos que participen en su propia investigación. ¿Qué debe cuidar sobre todo?|Que negarse no parezca costoso|Que todos acaben participando|Que sus datos sean anónimos|La relación de dependencia puede comprometer la voluntariedad del consentimiento.",
      "¿Qué documento formuló los principios de respeto, beneficencia y justicia?|El Informe Belmont|El Código de Núremberg|La Declaración de Helsinki|Es de 1979. Núremberg (1947) se centró en el consentimiento voluntario y Helsinki (1964), en la investigación médica.",
      "Según Lakens (2022), ¿qué razón puede justificar el tamaño de la muestra?|Los límites de recursos|El valor p que se espera|El prestigio de la revista|Distingue seis razones: medir a toda la población, recursos, precisión, potencia, heurísticas y reconocer que no hay justificación."
    ],
    inc: [
      "Sobre la protección de los datos|Confidencial y anónimo son sinónimos|Un código con clave no anonimiza los datos|En España rige la Ley Orgánica 3/2018|En los datos confidenciales, el equipo conoce la identidad y la protege. En los anónimos, nadie puede identificarla de forma razonable."
    ],
    seq: [
      "De la población a la muestra analizada|Población diana>Marco muestral>Muestra invitada>Muestra que participa>Muestra analizada"
    ],
    cls: [
      "Principio de Belmont|Respeto: consentimiento informado; proteger a quien tiene menos autonomía|Beneficencia: reducir riesgos; maximizar beneficios|Justicia: repartir cargas y ventajas; no reclutar siempre a los más fáciles de convencer"
    ] },
  { t: "Engaño, menores y animales",
    tip: "El Código Deontológico vigente limita el engaño, pero no lo prohíbe sin más: solo cabe sin perjuicio duradero y debe aclararse al terminar. Con menores se necesita la autorización de padres o tutores, y es buena práctica pedir su asentimiento. Con animales rigen el Real Decreto 53/2013 y las 3 R. El nuevo Código es un proyecto, y no consta que esté en vigor.",
    v: [
      "Engaño=Ocultar información relevante o dar información falsa a los participantes",
      "Explicación final=Aclaración del objetivo real al terminar, también llamada debriefing",
      "Asentimiento=Conformidad del menor, que se suma a la autorización de sus padres",
      "Reemplazo=Usar alternativas sin animales cuando existan",
      "Reducción=Emplear el menor número de animales que permita responder a la pregunta",
      "Refinamiento=Modificar los procedimientos para disminuir el sufrimiento animal",
      "Burger (2009)=Repitió una versión del estudio de Milgram que se detenía en 150 voltios",
      "Real Decreto 53/2013=Norma que rige la investigación con animales en España"
    ],
    g: [
      "Las 3 R de la investigación animal las propusieron Russell y ___ en 1959.|Burch|Burger|Belmont",
      "Según el artículo 36 del Código vigente, el engaño solo cabe sin perjuicio ___.|duradero|económico|aparente",
      "El estudio de obediencia de Milgram se publicó en ___.|1963|1957|1979",
      "Una compensación excesiva compromete la ___ de la participación.|voluntariedad|confidencialidad|fiabilidad",
      "Cambiar un procedimiento para que el animal sufra menos es un ejemplo de ___.|refinamiento|reducción|reemplazo"
    ],
    tf: [
      "El Código Deontológico vigente prohíbe el engaño en cualquier investigación.|F|Lo limita: solo cabe sin perjuicio duradero, y debe aclararse al terminar (artículo 36).",
      "Si un niño quiere dejar el estudio, se para, aunque sus padres hayan firmado la autorización.|V",
      "Una buena explicación final legitima un engaño que causó un daño previsible.|F|No sirve para legitimar cualquier cosa: si el daño era previsible, explicarlo después no lo repara.",
      "En el estudio de Milgram las descargas eran falsas, pero la angustia de muchos participantes fue real.|V"
    ],
    q: [
      "Un laboratorio usa tan pocos animales que su estudio no puede concluir nada. ¿Cómo se valora según las 3 R?|Todos se usaron en vano|Cumple bien la reducción|Cumple bien el reemplazo|Reducir es usar el menor número que permita responder a la pregunta, no menos de los necesarios.",
      "Tras un estudio con engaño, se cuenta el objetivo real, se responde a las dudas y se comprueba que la persona se va bien. ¿Cómo se llama?|Explicación final|Asentimiento|Consentimiento|El debriefing aclara el engaño y lo justifica al terminar. No equivale al consentimiento, que es previo.",
      "¿Qué ilustra la réplica de Burger (2009)?|Que el diseño puede reducir el riesgo|Que la obediencia desaparece con ética|Que una réplica exige un método idéntico|Se detenía en 150 voltios y obtuvo una obediencia solo algo menor, aunque el procedimiento dejó de ser idéntico.",
      "¿Qué prevé el proyecto de nuevo Código Deontológico aprobado en Junta de Gobierno en 2026?|Un comité de ética previo|Un engaño sin restricciones|Un consentimiento solo oral|También prevé consentimiento escrito y asentimiento de los menores. No consta que haya entrado en vigor."
    ],
    inc: [
      "Sobre la investigación con menores|El asentimiento sustituye a la autorización paterna|El asentimiento se pide con palabras que el niño entienda|La autorización corresponde a los padres o tutores|El asentimiento se suma a la autorización de los padres o tutores, no la reemplaza."
    ],
    seq: [],
    cls: [
      "Las 3 R|Reemplazo: usar una alternativa sin animales; prescindir del animal cuando sea posible|Reducción: menor número que permita responder a la pregunta; no usar más animales de los necesarios|Refinamiento: disminuir el sufrimiento; modificar el procedimiento para causar menos molestias"
    ] },
  { t: "Escribir el informe",
    tip: "El informe sigue las normas de la APA (2020). El método debe bastar para repetir el estudio, los resultados describen datos y contrastes, y la discusión los interpreta: esa es la frontera más confundida y la trampa clásica del PIR. Deben aparecer todos los análisis previstos. Guías como CONSORT, STROBE, PRISMA, JARS o SCRIBE dicen qué contar, no cómo investigar.",
    v: [
      "Introducción=Explica por qué se hizo: problema, antecedentes, objetivo e hipótesis",
      "Método=Apartado que debe bastar para que otro equipo repita el estudio",
      "Discusión=Apartado que interpreta, compara con otros estudios y reconoce límites",
      "CONSORT 2025=Guía de 30 ítems y un diagrama para ensayos aleatorizados",
      "STROBE=Guía para estudios observacionales en sentido epidemiológico",
      "PRISMA 2020=Guía de 27 ítems para revisiones sistemáticas",
      "SCRIBE 2016=Guía para diseños de caso único",
      "Plagio=Presentar como propias las ideas o palabras de otros"
    ],
    g: [
      "Los tamaños del efecto y los intervalos se presentan en el apartado de ___.|resultados|discusión|método",
      "Las instrucciones y los instrumentos se describen en el apartado de ___.|método|introducción|resultados",
      "Los estándares de la APA para informar de un estudio se conocen como ___.|JARS|STROBE|CONSORT",
      "Un ensayo con asignación aleatoria se informa según ___.|CONSORT|PRISMA|SCRIBE",
      "Inventar los datos de un estudio es ___.|fabricación|falsificación|plagio"
    ],
    tf: [
      "Los análisis previstos que no salieron como se esperaba deben aparecer en los resultados.|V",
      "Cumplir todos los ítems de una guía de publicación garantiza que el estudio es bueno.|F|Las guías dicen qué hay que contar. Se puede describir con claridad un estudio flojo.",
      "En las referencias se incluyen todas las obras consultadas, se citen o no.|F|Se incluyen todas las fuentes citadas, y solo esas.",
      "STROBE entiende «observacional» en sentido epidemiológico, es decir, sin intervención del investigador.|V"
    ],
    q: [
      "«La mejora podría deberse a que los participantes sabían que eran evaluados». ¿A qué apartado pertenece esta frase?|Discusión|Resultados|Método|Propone una explicación alternativa de los datos, es decir, los interpreta.",
      "«El grupo sin móvil en el dormitorio durmió, de media, 24 minutos más que el de comparación». ¿Dónde debe ir?|En los resultados|En la discusión|En el método|Describe los datos sin interpretarlos. Decir que el cambio puede mejorar el descanso ya sería discusión.",
      "Un estudio transversal concluye «el móvil provoca insomnio». ¿Qué falla?|La conclusión supera al diseño|La frase debería ir en resultados|La guía usada no era STROBE|En la discusión, las conclusiones no deben ir más allá de lo que el diseño permite.",
      "¿Qué le falta a la frase «se pasó un cuestionario de ansiedad» en el método?|Versión, momento e instrucciones|Hipótesis, antecedentes y objetivo|Límites, alcance e interpretación|El método es una receta: también falta decir qué cuestionario se usó. Debe bastar para repetir el estudio."
    ],
    inc: [
      "Sobre el contenido de cada apartado|Los resultados interpretan los datos|La introducción incluye la hipótesis|El método incluye los participantes|Los resultados describen datos y contrastes. Interpretarlos corresponde a la discusión."
    ],
    seq: [
      "Apartados del informe|Título y resumen>Introducción>Método>Resultados>Discusión>Referencias"
    ],
    cls: [
      "Apartado del informe|Método: participantes; instrumentos; procedimiento|Resultados: descriptivos; contrastes; tamaños del efecto|Discusión: interpretación; comparación con otros estudios; límites"
    ] },
  { t: "Ciencia abierta en la práctica",
    tip: "La ciencia abierta hace visibles las decisiones del camino con prerregistro, informes registrados, materiales y datos compartidos y réplicas. El prerregistro no impide explorar: obliga a decir qué era previsto. Reproducir es obtener lo mismo con los mismos datos y análisis, y replicar, repetir el estudio con datos nuevos. El límite para abrir los datos es la privacidad.",
    v: [
      "Prerregistro=Plan con fecha que fija hipótesis y análisis antes de conocer los datos",
      "Informe registrado=La revista evalúa la pregunta y el método antes de que existan los datos",
      "Reproducir=Obtener el mismo resultado con los mismos datos y análisis",
      "Replicar=Volver a hacer el estudio con datos nuevos",
      "Prácticas cuestionables=Conductas que no llegan a fraude, pero distorsionan los resultados",
      "Acceso controlado=Solución para compartir datos que podrían identificar a alguien",
      "Proyecto SCORE=Analizó 274 afirmaciones de 164 artículos de ciencias sociales y del comportamiento",
      "Le Texier (2019)=Revisó los archivos de la cárcel de Stanford y entrevistó a 15 participantes"
    ],
    g: [
      "Según Scheel et al. (2021), la primera hipótesis recibió apoyo en el ___ de los artículos habituales.|96 %|44 %|69 %",
      "En los informes registrados de Scheel et al. (2021), ese apoyo bajó al ___.|44 %|14 %|96 %",
      "Dejar de reclutar en cuanto p baja de 0,05 es una práctica ___.|cuestionable|confirmatoria|prerregistrada",
      "Un cambio sobre el plan prerregistrado se permite si se ___ y se justifica.|declara|oculta|evita",
      "Si los cálculos son correctos, pero el hallazgo no aparece con datos nuevos, el trabajo es reproducible, pero no ___.|se replica|se publica|se prerregistra"
    ],
    tf: [
      "El prerregistro prohíbe hacer análisis que no se hubieran previsto.|F|No impide explorar: obliga a decir qué era previsto y qué no.",
      "En un informe registrado, la revista se compromete a publicar sea cual sea el resultado, si se sigue el plan.|V",
      "El proyecto SCORE estableció que la tasa de réplica de la psicología es del 49,3 %.|F|Reúne varias disciplinas, y la cifra iba del 28,6 al 74,8 % según el criterio. No es «la tasa de la psicología».",
      "En el estudio de la cárcel de Stanford, los guardias recibieron instrucciones sobre cómo actuar.|V"
    ],
    q: [
      "Un equipo vuelve a analizar los datos originales con el mismo código y obtiene las mismas cifras. ¿Qué ha conseguido?|Reproducir los resultados|Replicarlos de forma directa|Replicarlos de forma conceptual|Reproducir usa los mismos datos. Cualquier forma de réplica exige datos nuevos.",
      "Unas entrevistas sobre duelo se hicieron en un pueblo pequeño. ¿Cómo conviene compartirlas?|Con una versión reducida|Completas y sin nombres|De ningún modo, por secreto|Aun sin nombres pueden identificar a alguien. Caben versiones reducidas o acceso controlado, si el consentimiento lo previó.",
      "¿Qué aporta sobre todo un prerregistro?|Separar lo previsto de lo exploratorio|Garantizar que la hipótesis sea cierta|Impedir cualquier cambio en el plan|No garantiza que la hipótesis sea verdadera, y el plan puede cambiarse si se declara y se justifica.",
      "¿Cómo se lee con prudencia la diferencia de apoyo que hallaron Scheel et al. (2021)?|Sugiere un filtro de resultados negativos|Prueba que los artículos habituales mienten|Muestra que el prerregistro reduce la potencia|También podrían diferir las hipótesis que aborda cada tipo de estudio, así que la diferencia sugiere, pero no prueba."
    ],
    inc: [
      "Sobre reproducir y replicar|Replicar exige los mismos datos|Reproducir usa el mismo análisis|Un estudio reproducible puede no replicarse|Es al revés: replicar es volver a hacer el estudio con datos nuevos. Los mismos datos se usan al reproducir."
    ],
    seq: [
      "Recorrido de un informe registrado|Enviar la pregunta y el método>Evaluación por la revista>Compromiso de publicación>Recogida de los datos>Publicación sea cual sea el resultado"
    ],
    cls: [
      "Reproducir o replicar|Reproducir: mismos datos; mismo código de análisis|Replicar: datos nuevos; volver a hacer el estudio"
    ] }
] },
{ n: 4, t: "Qué significa causar", cap: 2, pir: "alta", mods: [
  { t: "Tres condiciones y un contrafáctico",
    tip: "Para afirmar que algo causa otra cosa se piden precedencia temporal, covariación y no espuriedad, que es la condición difícil y depende del diseño. El efecto causal compara lo que pasó con un contrafáctico que nunca se observa, así que el grupo de control lo aproxima y se estima un efecto medio. De los nueve aspectos de Hill, solo la temporalidad es imprescindible.",
    v: [
      "Precedencia temporal=La causa ocurre antes que el efecto",
      "Covariación=Causa y efecto varían juntos, al menos en promedio",
      "No espuriedad=Se han descartado las explicaciones alternativas razonables",
      "Relación espuria=Asociación entre dos variables que se debe a otra que influye en ambas",
      "Contrafáctico=Lo que le habría ocurrido a la misma persona sin el tratamiento",
      "Grupo de control=Aproxima lo que le habría pasado al grupo tratado sin el tratamiento",
      "Gradiente=Aspecto de Hill según el cual a más exposición hay más efecto",
      "Causa probabilística=Aumenta la probabilidad del efecto sin ser necesaria ni suficiente"
    ],
    g: [
      "La estadística informa sobre la ___, pero no sobre las otras dos condiciones causales.|covariación|precedencia|no espuriedad",
      "Lo que se estima casi siempre es un efecto ___.|medio|individual|máximo",
      "El único aspecto de Hill que es imprescindible es la ___.|temporalidad|plausibilidad|especificidad",
      "El caso clásico de conclusión causal con datos observacionales es el del ___ y el cáncer de pulmón.|tabaco|alcohol|café",
      "Hill (1965) propuso ___ aspectos para valorar la evidencia causal.|nueve|siete|tres"
    ],
    tf: [
      "Un valor p pequeño permite descartar que la relación sea espuria.|F|La no espuriedad no sale de un valor p: depende sobre todo del diseño.",
      "Una asociación débil puede ser causal, y una fuerte puede deberse a una tercera variable.|V",
      "Sin un experimento, los datos observacionales no pueden aportar evidencia causal.|F|Con buen diseño, orden temporal claro y supuestos explícitos pueden aportarla, como en el caso del tabaco.",
      "El contrafáctico de una persona nunca se observa junto a lo que realmente le ocurrió.|V"
    ],
    q: [
      "Quienes usan las fichas de una academia sacan mejores notas, pero quizá las compran quienes ya estudiaban más. ¿Qué condición causal falla?|No espuriedad|Covariación|Precedencia temporal|Hay covariación, pero no se ha descartado una explicación alternativa: estudiar más podría influir en ambas.",
      "«Dormir poco no causa errores, porque mi hermana duerme poco y no se equivoca». ¿Qué ignora este argumento?|Que la causa es probabilística|Que el efecto precede a la causa|Que la relación puede ser espuria|En psicología las causas rara vez son necesarias o suficientes. Un caso contrario no refuta una causa probabilística.",
      "¿Cómo deben usarse los nueve aspectos de Hill (1965)?|Como puntos de vista orientativos|Como una lista de aprobado|Como condiciones necesarias|Sirven para valorar la evidencia. Solo la temporalidad es imprescindible.",
      "¿Cuál es el objetivo propio del método experimental?|Establecer relaciones causales|Describir una población amplia|Predecir diferencias previas|Es una pregunta PIR rentable. El experimento es el diseño que mejor resuelve la no espuriedad."
    ],
    inc: [
      "Sobre la causalidad|La correlación carece de valor causal|La causa debe preceder siempre al efecto|El control aproxima el contrafáctico|La correlación no basta, pero con buen diseño, orden temporal claro y supuestos explícitos puede aportar evidencia causal."
    ],
    seq: [],
    cls: [
      "Condición de la causalidad|Precedencia temporal: la causa va antes; fichas compradas antes del examen|Covariación: al cambiar una cambia la otra; asociación en promedio|No espuriedad: sin tercera variable que explique ambas; alternativas descartadas"
    ] },
  { t: "Confundidos, mediadores y colisionadores",
    tip: "Qué hacer con una tercera variable depende de su papel causal. Por el confundido, causa común, se ajusta. Por el mediador no, si interesa el efecto total. Por el colisionador, efecto común, tampoco, porque ajustar crea una asociación falsa. La paradoja de Simpson muestra que los números no dicen qué tabla usar: lo dice la estructura causal.",
    v: [
      "DAG=Grafo acíclico dirigido en el que cada flecha va de una causa a su efecto",
      "Confundido=Causa común de X e Y por la que conviene ajustar",
      "Mediador=Parte del mecanismo por el que X actúa sobre Y",
      "Colisionador=Efecto común de X e Y cuyo ajuste crea una asociación falsa",
      "Paradoja de Simpson=Inversión de una relación al separar los datos por subgrupos",
      "Efecto total=Lo que se borra en parte si se ajusta por un mediador",
      "Elwert y Winship (2014)=Mostraron que ajustar por un efecto común crea asociaciones falsas",
      "Munafò et al. (2018)=Advirtieron que participar o abandonar puede actuar como colisionador"
    ],
    g: [
      "Los días de calor aumentan la venta de helados y los baños con riesgo: el calor es un ___.|confundido|mediador|colisionador",
      "En la estructura X → K ← Y, K es un ___.|colisionador|confundido|mediador",
      "Igualar el sueño al estudiar el efecto del ejercicio sobre el ánimo ___ parte del efecto total.|borra|aumenta|corrige",
      "Como norma prudente, se evita ajustar por lo que ocurre ___ del tratamiento.|después|antes|al margen",
      "El grafo causal se dibuja ___ de recoger los datos.|antes|después|en lugar"
    ],
    tf: [
      "Cuantas más variables se controlan en el análisis, más fiable es la conclusión causal.|F|Depende de su papel: ajustar por un mediador borra parte del efecto y por un colisionador introduce un sesgo.",
      "Estudiar solo a quienes tienen cierto valor en un efecto común de X e Y puede crear una asociación falsa.|V",
      "En la paradoja de Simpson, la tabla correcta es siempre la separada por subgrupos.|F|Depende de la estructura causal: si la variable fuera un mediador, para el efecto total se leería la otra tabla.",
      "Los abandonos de un estudio pueden actuar como un colisionador.|V"
    ],
    q: [
      "Una beca se concede por talento o por esfuerzo, rasgos independientes en la población. Entre los becados, ambos correlacionan negativamente. ¿Por qué?|Se seleccionó por un colisionador|Se ajustó por un confundido|Se omitió un mediador|Tener beca es efecto común de ambos rasgos. Mirar solo a los becados crea una asociación que no existía.",
      "En total aprueban menos alumnos con tutoría, pero en cada nivel previo aprueban más, porque a tutoría van sobre todo los de nivel bajo. ¿Qué tabla conviene leer?|La separada por nivel|La del total de alumnos|La de los tutorizados|El nivel previo es un confundido. Es la paradoja de Simpson: la relación se invierte al separar los subgrupos.",
      "El ejercicio mejora el sueño y el sueño mejora el ánimo. Si interesa el efecto total del ejercicio, ¿qué se hace con el sueño?|No se ajusta, es un mediador|Se ajusta, es un confundido|Se ajusta, es un colisionador|El sueño está en el camino causal, e igualarlo borraría parte del efecto total.",
      "¿Con qué criterio se eligen las variables de control?|Por su papel causal|Por su número total|Por su correlación|Se justifican una a una con el grafo. No se eligen por acumulación."
    ],
    inc: [
      "Sobre el ajuste por terceras variables|Ajustar por un colisionador reduce el sesgo|Ajustar por un confundido reduce el sesgo|Ajustar por un mediador oculta parte del efecto|Ajustar por un colisionador introduce un sesgo que no existía, porque crea una asociación falsa entre X e Y."
    ],
    seq: [],
    cls: [
      "Papel de la tercera variable|Confundido: causa común de X e Y; el calor en helados y baños; conviene ajustar|Mediador: parte del mecanismo; el sueño entre ejercicio y ánimo|Colisionador: efecto común de X e Y; la beca por talento o esfuerzo"
    ] },
  { t: "De dónde sale la variabilidad",
    tip: "La varianza total de la VD se reparte en primaria (la VI), secundaria (confundidos y sesgos) y de error (aleatoria). La secundaria es sistemática y sesga, y la de error resta precisión. La variabilidad entre grupos no equivale sin más a la primaria, porque incluye confundidos y parte de error. Aumentar la muestra reduce el peso del error, pero no el sesgo.",
    v: [
      "Varianza primaria=Variación sistemática de la VD debida a la VI",
      "Varianza secundaria=Variación sistemática de la VD debida a confundidos y sesgos",
      "Varianza de error=Variación aleatoria por diferencias individuales, medida imprecisa o fluctuaciones",
      "Variación sistemática=Lo que comparten la varianza primaria y la secundaria: empujan en una dirección",
      "Variación aleatoria=Lo que caracteriza a la varianza de error: dispersa en ambos sentidos",
      "Variabilidad entre grupos=Mezcla el efecto de la VI, el de los confundidos y parte de error",
      "Variabilidad dentro de los grupos=Lo que se apartan las personas de su media, útil para estimar el error",
      "Sesgo=Desplazamiento de la comparación que no desaparece al aumentar la muestra"
    ],
    g: [
      "La varianza secundaria ___ la comparación, es decir, la desplaza.|sesga|enturbia|equilibra",
      "La varianza de error vuelve la comparación ___.|imprecisa|sesgada|espuria",
      "Los confundidos generan varianza sistemática ___.|secundaria|primaria|de error",
      "Si la hora varía sin relación con la VI, aumenta la varianza ___.|de error|secundaria|primaria",
      "Si la suma de cuadrados total es 22 y la de entre grupos es 18, la de dentro de los grupos es de ___.|4|2|40"
    ],
    tf: [
      "La varianza secundaria es aleatoria, porque procede de variables extrañas.|F|Es sistemática: empuja las puntuaciones en la misma dirección. La aleatoria es la de error.",
      "Con más participantes, el error aleatorio pesa menos, pero el sesgo permanece igual.|V",
      "El análisis de varianza permite separar el efecto de la VI del de una variable confundida.|F|Compara la variabilidad entre y dentro de los grupos, pero separar esos efectos solo lo hace el diseño.",
      "Dos grupos formados al azar casi nunca tienen medias idénticas.|V"
    ],
    q: [
      "Todo el grupo tratado se evalúa por la mañana y todo el control, por la tarde. ¿Qué genera sobre todo la hora?|Varianza secundaria|Varianza de error|Varianza primaria|La hora cambia a la vez que la VI y empuja siempre en la misma dirección: es sistemática y no deseada.",
      "Un estudio con la hora confundida pasa de 40 a 1.000 participantes sin cambiar el reparto. ¿Qué consigue?|Más precisión con el mismo sesgo|Menos sesgo con la misma precisión|Más precisión y también menos sesgo|Se obtiene una estimación muy precisa de una comparación equivocada.",
      "Con suma de cuadrados entre grupos de 18 y total de 22, ¿qué parte de la variabilidad se asocia con la diferencia entre grupos?|El 82 %|El 18 %|El 22 %|18 entre 22 da 0,82. Esa cifra no aclara si la diferencia se debe a la VI o a una variable confundida.",
      "¿Cuándo una variable extraña produce varianza secundaria?|Cuando va unida a la VI|Cuando varía al azar|Cuando se mantiene constante|Si varía sin relación con la VI, aumenta el error. La misma variable, con distinto reparto, plantea otro problema."
    ],
    inc: [
      "Sobre las fuentes de varianza|La variabilidad entre grupos es solo primaria|La variabilidad dentro de los grupos estima el error|La varianza secundaria es sistemática|La variabilidad entre grupos contiene el efecto de la VI, el de los confundidos y una parte de error."
    ],
    seq: [],
    cls: [
      "Fuente de varianza|Primaria: efecto de la VI; sistemática y buscada|Secundaria: hora unida a la condición; sesgos; sistemática y no deseada|De error: diferencias individuales; medida imprecisa; fluctuaciones"
    ] },
  { t: "Maximizar, minimizar y controlar",
    tip: "El principio MAX-MIN-CON, de Kerlinger, pide maximizar la varianza primaria, minimizar la de error y controlar la secundaria. Se maximiza con niveles bien separados, se minimiza con medidas fiables y procedimiento estandarizado, y se controla impidiendo que una variable extraña se alinee con la VI. Con dos niveles no se conoce la forma de la relación.",
    v: [
      "MAX-MIN-CON=Principio de Kerlinger sobre qué hacer con cada fuente de varianza",
      "Comprobación de la manipulación=Verificar que la VI produjo el estado previsto",
      "Potencia=Probabilidad de detectar un efecto que existe",
      "Estandarizar=Aplicar un procedimiento igual para todos",
      "Niveles bien separados=Vía para dar al efecto de la VI la oportunidad de verse",
      "Tres niveles=Mínimo necesario para poder detectar curvatura",
      "Medidas fiables=Instrumentos consistentes que añaden poca variación aleatoria a la VD",
      "Muestra homogénea=Reduce el error, pero limita a quién se aplican los resultados"
    ],
    g: [
      "Según MAX-MIN-CON, la varianza secundaria se ___.|controla|maximiza|minimiza",
      "Según MAX-MIN-CON, la varianza de error se ___.|minimiza|controla|maximiza",
      "El principio MAX-MIN-CON fue formulado por ___.|Kerlinger|Cronbach|Popper",
      "Asignar al azar a las condiciones sirve para ___ la varianza secundaria.|controlar|maximizar|estimar",
      "Reducir el error aumenta la ___ del estudio.|potencia|curvatura|generalidad"
    ],
    tf: [
      "Comparar 8 horas de sueño con 5 maximiza mejor la varianza primaria que comparar 8 con 7 horas y 45 minutos.|V",
      "Con dos niveles de la VI se puede saber si la relación es lineal.|F|Por dos puntos pasan una recta y muchas curvas. Hacen falta al menos tres niveles para detectar curvatura.",
      "Una buena comprobación de la manipulación hace innecesario analizar la VD.|F|Solo verifica que la VI produjo el estado previsto. No sustituye al análisis de la VD.",
      "Una muestra muy homogénea reduce el error, pero limita la generalización.|V"
    ],
    q: [
      "Un equipo induce estrés con una tarea y pregunta después a los participantes cuánto estrés sintieron. ¿Para qué lo hace?|Para comprobar la manipulación|Para maximizar la secundaria|Para detectar una curvatura|Verifica que la VI produjo el estado previsto. Esa comprobación no sustituye al análisis de la VD.",
      "Un estudio sobre activación y rendimiento usa solo los niveles bajo y alto y no halla diferencias. ¿Qué puede haber pasado?|Que el mejor nivel sea el intermedio|Que falte varianza secundaria|Que la relación sea una recta creciente|Con dos niveles no se ve la forma de la relación. Haría falta al menos un nivel más.",
      "Pasear 40 minutos por un parque se compara con estar 40 minutos sentado en un aula. ¿Qué problema queda?|Se mezclan naturaleza y ejercicio|Se confunden duración y ejercicio|Se pierde la asignación al azar|Si interesa la naturaleza, hace falta otra condición, como pasear por un recorrido urbano. La duración es la misma.",
      "¿A qué contribuye ante todo usar un instrumento más fiable para medir la VD?|A minimizar la varianza de error|A controlar la varianza secundaria|A eliminar las variables confundidas|La fiabilidad reduce la variación aleatoria, pero no separa la VI de un confundido."
    ],
    inc: [
      "Sobre el principio MAX-MIN-CON|La varianza de error se maximiza|La varianza primaria se maximiza|La varianza secundaria se controla|Intercambiar los verbos es una trampa PIR: se maximiza la primaria, se minimiza la de error y se controla la secundaria."
    ],
    seq: [],
    cls: [
      "Objetivo de MAX-MIN-CON|Maximizar la primaria: niveles bien separados; comparar 8 horas con 5|Minimizar el error: cuestionario fiable; mismas instrucciones grabadas|Controlar la secundaria: asignar al azar; citar a todos a la misma hora"
    ] }
] }
);

// SAIMAP Psicología · Métodos y Diseños · Unidades 05–08
window.COURSE.units.push(
{ n: 5, t: "Caja de herramientas del control", cap: 2, pir: "alta", mods: [
  { t: "Eliminar y mantener constante",
    tip: "La eliminación suprime variables ambientales, pero no sirve con las que forman parte de las personas. La constancia fija el mismo valor para todas las condiciones y, a cambio, reduce la información para generalizar. La sistematización hace lo contrario: convierte la variable extraña en un factor más. Las tres actúan solo sobre variables conocidas, y para lo desconocido hace falta el azar.",
    v: [
      "Eliminación=Suprimir por completo una variable extraña, normalmente ambiental",
      "Constancia=Mantener una variable extraña en el mismo valor en todas las condiciones",
      "Sistematización=Convertir una variable extraña en un factor más del diseño",
      "Estandarización=Protocolo escrito que fija qué se dice, en qué orden y con qué materiales",
      "Estudio piloto=Ensayo previo con pocas personas que descubre instrucciones mal entendidas",
      "Variables de las personas=Fuente extraña que incluye la edad, la experiencia y la motivación",
      "Variables del procedimiento=Fuente extraña que incluye las instrucciones y el orden de las tareas",
      "Variables del experimentador=Fuente extraña que incluye el trato y las expectativas de quien dirige"
    ],
    g: [
      "La eliminación funciona sobre todo con variables extrañas de tipo ___.|ambiental|personal|desconocido",
      "El precio de la constancia es que limita la información para ___ los resultados.|generalizar|replicar|cuantificar",
      "Estudiar el efecto de una técnica por la mañana y por la noche, con la hora como factor, es un caso de ___.|sistematización|estandarización|constancia",
      "La constancia que controla es la que se mantiene ___ las condiciones.|entre|dentro de|antes de",
      "Las instrucciones grabadas son una forma de ___ el procedimiento.|estandarizar|sistematizar|aleatorizar"
    ],
    tf: [
      "Una variable que no varía no puede explicar las diferencias entre condiciones.|V",
      "La eliminación es una técnica adecuada para controlar la edad de los participantes.|F|Nadie carece de edad. Las variables de las personas no se eliminan: se fijan, se reparten o se incorporan al diseño.",
      "Si una evaluadora aplica siempre el tratamiento y otra siempre el control, el trato queda controlado por constancia.|F|Es constante dentro de cada grupo, pero distinto entre ellos: la persona que evalúa se confunde con la VI.",
      "La sistematización permite averiguar si el efecto de la VI depende de la variable extraña.|V"
    ],
    q: [
      "Hay obras ruidosas junto al laboratorio y el equipo traslada las sesiones a una sala insonorizada. ¿Qué técnica de control emplea?|Eliminación|Sistematización|Aleatorización|El ruido es una variable ambiental que puede reducirse a cero. Sistematizar sería estudiarlo como factor.",
      "Un equipo necesita dos evaluadores, Marta y Javier, para comparar tratamiento y control. ¿Qué reparto evita la confusión?|Que ambos atiendan a las dos condiciones|Que cada uno se ocupe siempre de una condición|Que cada uno elija a sus propios participantes|Si cada evaluador atiende solo una condición, queda confundido con la VI. Ambos deben atender a las dos en proporciones parecidas.",
      "Un estudio sobre concentración se realiza solo a las nueve de la mañana. ¿Qué inconveniente tiene?|No se sabe si el efecto cambia a otras horas|La hora pasa a ser una variable confundida|La hora aumenta las diferencias entre grupos|Fijar la hora la controla bien, pero impide saber si el efecto es igual en otro momento del día.",
      "¿Qué coste tiene la sistematización frente a la constancia?|Más participantes y análisis más complejo|Menos información para poder generalizar|Más riesgo de confundir la variable con la VI|Al añadir un factor hacen falta más personas y otro análisis. Perder información para generalizar es el precio de la constancia."
    ],
    inc: [
      "Sobre la eliminación y la constancia|Controlan también las variables desconocidas|Actúan antes de que la variable pueda influir|La constancia puede aplicarse a las personas|Solo actúan sobre variables conocidas. Para repartir también lo desconocido hace falta el azar."
    ],
    seq: [],
    cls: [
      "Técnica de control|Eliminación: silenciar los móviles; usar una sala insonorizada|Constancia: aplicar a todos las mismas instrucciones; estudiar solo a alumnado de primero|Sistematización: estudiar la hora como factor; incluir la edad como factor"
    ] },
  { t: "Sortear, bloquear y emparejar",
    tip: "La aleatorización reparte lo conocido y lo desconocido, pero equilibra en expectativa, no en cada muestra. El bloqueo agrupa por una variable relacionada con la VD y sortea dentro de cada bloque. Emparejar y sortear es un experimento, mientras que emparejar grupos ya formados solo iguala lo medido y expone a la regresión a la media diferencial. Contrastar con p la igualdad de grupos sorteados es superfluo.",
    v: [
      "Aleatorización=Asignar a las condiciones por azar, lo que reparte lo conocido y lo desconocido",
      "Bloqueo=Agrupar por una variable relevante y sortear dentro de cada grupo",
      "Emparejamiento=Formar pares semejantes y llevar cada miembro a una condición",
      "Ocultación de la secuencia=Impedir que se conozca la próxima asignación antes de incluir a alguien",
      "Bloques permutados=Variante del sorteo que mantiene tamaños de grupo parecidos",
      "Aleatorización simple=Sorteo sin restricciones, que puede dejar grupos de tamaño desigual",
      "Aleatorización por grupos=Sorteo de aulas o centros enteros en lugar de personas",
      "Contrabalanceo=Reparte el orden de las condiciones, sin eliminar un arrastre asimétrico"
    ],
    g: [
      "La asignación aleatoria equilibra los grupos en ___, no en cada muestra concreta.|expectativa|varianza|secuencia",
      "Con ocho personas, cuatro ansiosas y cuatro tranquilas, la probabilidad de un reparto de 3 a 1 o peor es del ___.|49 %|25 %|5 %",
      "El bloqueo solo compensa si la variable de bloqueo se relaciona con la ___.|VD|VI|secuencia",
      "Emparejar resulta útil con muestras ___, aunque se pierden los casos sin pareja.|pequeñas|grandes|aleatorias",
      "Quien convirtió la aleatorización en pieza central del diseño de experimentos fue ___.|Fisher|Campbell|Rosenthal"
    ],
    tf: [
      "Asignar a los participantes por orden de llegada equivale a una asignación aleatoria.|F|No hay azar real, que exige un procedimiento como una secuencia generada por ordenador.",
      "Emparejar y después sortear dentro de cada pareja da lugar a un experimento.|V",
      "Tras asignar al azar, un p mayor que 0,05 al comparar los grupos demuestra que son iguales.|F|Un p alto no demuestra igualdad y la prueba es superflua: si el sorteo fue correcto, toda diferencia inicial se debe al azar.",
      "Shadish y Ragsdale (1996) no hallaron el mismo resultado medio en estudios aleatorizados y no aleatorizados.|V"
    ],
    q: [
      "Se mide la ansiedad de doce personas, se forman tres grupos de cuatro con ansiedad similar y en cada uno se sortean dos para tratamiento y dos para control. ¿Qué técnica es?|Bloqueo|Emparejamiento|Sistematización|Agrupar por una variable relevante y sortear dentro de cada grupo es bloquear. El emparejamiento lo lleva al extremo, con parejas.",
      "Dos colegios tienen medias de 100 y 80, con test-retest de 0,80. Se emparejan alumnos con 90 y, sin intervenir, el retest esperado es 92 y 88. ¿Qué explica la diferencia?|La regresión a la media diferencial|La maduración más rápida de un colegio|La administración previa de la prueba|Cada grupo regresa hacia su propia media, así que aparecen 4 puntos que nadie ha provocado.",
      "Quien incluye a los participantes sabe que el siguiente irá a tratamiento y reserva la plaza para quien cree que lo aprovechará. ¿Qué ha fallado?|La ocultación de la secuencia|El doble ciego del estudio|El tamaño de los bloques|La secuencia debe ocultarse antes de asignar para evitar sesgos de selección. El ciego actúa después de la asignación.",
      "¿Qué ventaja tiene la aleatorización frente a emparejar sin sorteo?|Reparte variables que nadie ha medido|Garantiza grupos idénticos en cada muestra|Funciona mejor con muestras muy pequeñas|El azar reparte también lo desconocido, pero no garantiza igualdad, y menos aún en muestras pequeñas."
    ],
    inc: [
      "Sobre el reparto de las variables de sujeto|Emparejar grupos formados iguala lo no medido|Bloquear permite reducir el error en el análisis|El sorteo puede dejar diferencias en una muestra|Emparejar personas de grupos ya formados iguala lo medido, no lo demás, porque no hay asignación aleatoria."
    ],
    seq: [
      "Asignación aleatoria con bloqueo|Medir una variable relacionada con la VD>Formar bloques de personas parecidas>Sortear la condición dentro de cada bloque>Aplicar las condiciones>Separar en el análisis la variación de los bloques"
    ],
    cls: [] },
  { t: "Expectativas y ciegos",
    tip: "Las características de la demanda, el placebo o el efecto del experimentador producen diferencias ajenas al componente estudiado. El ciego oculta la condición asignada, no el objetivo del estudio, y actúa después de asignar. La ocultación de la secuencia actúa antes. Como las etiquetas se usan de forma variable, hay que escribir quién estaba cegado. El efecto Hawthorne clásico se apoya en una leyenda.",
    v: [
      "Características de la demanda=Pistas que permiten al participante intuir qué se espera de él (Orne, 1962)",
      "Placebo=Tratamiento sin el componente activo específico que se evalúa",
      "Efecto nocebo=Respuesta adversa provocada por las expectativas",
      "Efecto Rosenthal=Influencia de las expectativas del experimentador en los resultados",
      "Simple ciego=Solo el participante desconoce la condición asignada",
      "Doble ciego=Ni el participante ni quien aplica o evalúa conocen la condición asignada",
      "Triple ciego=Tampoco conoce la condición quien analiza los datos o supervisa",
      "Efecto Hawthorne=Supuesta mejora del rendimiento por saberse observado, apoyada en una leyenda"
    ],
    g: [
      "Cegar consiste en ocultar la ___ a quien podría influir en el resultado.|condición asignada|hipótesis general|próxima asignación",
      "La ocultación de la secuencia actúa antes de asignar y evita sesgos de ___.|selección|respuesta|medida",
      "Rosenthal y Fode (1963) dijeron a estudiantes que sus ___ eran «listas» o «torpes».|ratas|alumnas|palomas",
      "Sentir un malestar sobre el que se ha advertido es un ejemplo de efecto ___.|nocebo|placebo|Rosenthal",
      "Al revisar 142 metaanálisis, el estudio MetaBLIND no halló una diferencia media atribuible al ___.|ciego|sorteo|placebo"
    ],
    tf: [
      "Si los participantes saben que se evalúa un fármaco para el insomnio, el estudio deja de ser ciego.|F|Cegar no es ocultar el objetivo. Basta con que desconozcan si toman el fármaco o el placebo.",
      "Se puede ocultar la secuencia de asignación en un estudio donde cegar es imposible.|V",
      "Los datos originales de la fábrica Hawthorne confirman que saberse observado basta para rendir más.|F|Levitt y List (2011) hallaron, como mucho, indicios débiles: el relato clásico es una leyenda.",
      "Un placebo puede producir cambios, porque la atención, el contacto y la esperanza siguen presentes.|V"
    ],
    q: [
      "En un ensayo de psicoterapia, cada terapeuta sabe qué terapia aplica. ¿Qué medida de ciego sigue siendo viable?|Cegar a quien evalúa los resultados|Cegar a quien aplica la terapia|Cegar el objetivo del estudio|Quien aplica conoce la terapia, pero se puede cegar la evaluación, medir expectativas y usar un control activo creíble.",
      "Un cuestionario de ánimo se pasa justo antes y justo después de un vídeo alegre, y los participantes deducen qué se espera. ¿Qué problema hay?|Características de la demanda|Efecto del experimentador|Ocultación de la secuencia|Las pistas del procedimiento permiten intuir la hipótesis. El efecto del experimentador nace de las expectativas de quien dirige.",
      "¿Qué hallaron Doyen et al. (2012) sobre un conocido efecto de priming de vejez?|Surgía si los experimentadores lo esperaban|Surgía solo con el cronometraje automático|Surgía igual con cualquier forma de medida|No se replicó al cronometrar de forma automática, pero sí apareció cuando los experimentadores lo esperaban.",
      "Según McCambridge et al. (2014), ¿qué se sabe del efecto de participar en una investigación?|Puede influir, sin un efecto único conocido|Influye siempre, con un tamaño ya conocido|No influye si la muestra es suficientemente grande|Revisaron 19 estudios y concluyeron que participar puede influir, pero no hay un único efecto de tamaño conocido."
    ],
    inc: [
      "Sobre el ciego en la investigación|Evita los sesgos previos a la asignación|Reduce los sesgos de trato y de medida|Exige detallar quién desconocía la condición|De los sesgos previos a la asignación se ocupa la ocultación de la secuencia. El ciego actúa después."
    ],
    seq: [],
    cls: [
      "Medida de protección|Ocultación de la secuencia: actúa antes de asignar; evita sesgos de selección; impide anticipar la próxima condición|Ciego: actúa después de asignar; evita sesgos de trato; evita sesgos de respuesta o medida"
    ] },
  { t: "Ajustar con estadística",
    tip: "El control estadístico estima la relación entre VI y VD a igualdad de una covariable medida. En un ensayo aleatorizado, la ANCOVA aumenta la precisión, pero en grupos preexistentes no los iguala (Miller y Chapman, 2001). El ajuste no corrige lo que no se midió, corrige a medias lo mal medido y puede empeorar el resultado si la variable es un mediador o un colisionador. El diseño va primero.",
    v: [
      "Control estadístico=Estimar la relación entre VI y VD a igualdad de una variable medida",
      "Covariable=Variable extraña medida por la que se ajusta el análisis",
      "Correlación parcial=Relación entre X e Y tras quitar la influencia de C de las dos",
      "Correlación semiparcial=Relación entre X e Y tras quitar la influencia de C solo de una",
      "ANCOVA=Comparación de medias ajustadas por una covariable",
      "Confusión residual=Influencia que queda sin ajustar porque la variable se midió mal",
      "Regresión múltiple=Extiende el ajuste a varios predictores a la vez",
      "Partir por la mediana=Crear grupos «alto» y «bajo» con una variable continua, perdiendo información"
    ],
    g: [
      "La covariable de una ANCOVA debe medirse ___ del tratamiento.|antes|después|a mitad",
      "En un ensayo aleatorizado, ajustar el postest por el pretest aumenta la ___.|precisión|aleatoriedad|generalización",
      "La ANCOVA supone que los grupos tienen ___ similares en la relación entre covariable y VD.|pendientes|medias|tamaños",
      "Con r de 0,50 entre X e Y y una edad que correlaciona 0,60 con ambas, la correlación parcial es de ___.|0,22|0,18|0,36",
      "Un cuestionario poco fiable de nivel económico deja una confusión ___ tras el ajuste.|residual|diferencial|asimétrica"
    ],
    tf: [
      "La ANCOVA iguala grupos preexistentes siempre que la covariable se mida con fiabilidad.|F|No los iguala (Miller y Chapman, 2001): solo ajusta lo medido y puede describir grupos que no existen.",
      "Ajustar por un mediador o un colisionador puede empeorar la estimación.|V",
      "Las covariables deben elegirse tras ver qué combinación da el resultado más claro.|F|Deben fijarse antes, por su relación esperada con la VD. Probar combinaciones y elegir una es una práctica dudosa.",
      "El control estadístico, a diferencia del azar, no corrige variables que no se han medido.|V"
    ],
    q: [
      "Se compara a personas con y sin depresión y se «ajusta» la ansiedad con ANCOVA para igualarlas. ¿Qué problema tiene?|Se describe a grupos que no existen|Se pierde el ciego de los evaluadores|Se reduce la precisión del contraste|La ansiedad forma parte de lo que distingue a esos grupos. La ANCOVA no iguala grupos preexistentes.",
      "Un estudio quita la influencia de la edad solo de las horas de lectura y luego las correlaciona con el vocabulario. ¿Qué índice calcula?|Una correlación semiparcial|Una correlación parcial|Una correlación múltiple|En la semiparcial, C se quita solo de una variable. En la parcial se quita tanto de X como de Y.",
      "En un estudio de tutorías entre iguales se fijan el material y el sorteo y se prevé ajustar por la nota inicial. ¿Qué papel tiene ese ajuste?|Afinar lo que deja el diseño|Sustituir al sorteo de los grupos|Corregir también lo no medido|El diseño va primero y el ajuste afina. Un análisis sofisticado rara vez rescata una comparación mal planteada.",
      "¿Qué se recomienda hacer con las diferencias iniciales entre grupos sorteados?|Ajustar covariables fijadas de antemano|Contrastarlas con una prueba t y un valor p|Ajustar solo las que resulten significativas|Lo útil es describir los grupos y ajustar por covariables importantes previstas (Vickers y Altman, 2001)."
    ],
    inc: [
      "Sobre la ANCOVA|Es una técnica de diseño comparable al bloqueo|Supone relación lineal entre covariable y VD|Reduce el error en un ensayo aleatorizado|Es un control estadístico que actúa en el análisis. Tomarla por una técnica de diseño es una trampa PIR típica."
    ],
    seq: [],
    cls: [
      "Momento del control|En el diseño: bloqueo; constancia; asignación aleatoria|En el análisis: ANCOVA; correlación parcial; regresión múltiple"
    ] }
] },
{ n: 6, t: "Cuánto vale una conclusión", cap: 2, pir: "alta", mods: [
  { t: "Cuatro preguntas sobre un estudio",
    tip: "La validez se juzga por grados y para cada conclusión, no como una etiqueta del estudio. Las cuatro preguntas son si hay relación (conclusión estadística), si es causal (interna), qué representan la causa y el efecto (constructo) y hasta dónde se extiende (externa). Una validez interna alta no implica validez externa, y la fiabilidad de una medida no prueba que la VI sea la causa.",
    v: [
      "Validez de una inferencia=Grado en que la evidencia apoya una conclusión",
      "Validez interna=Grado en que se puede atribuir el efecto a la VI en ese estudio",
      "Validez externa=Grado en que la relación se mantiene con otras personas, contextos y momentos",
      "Validez de constructo=Correspondencia entre lo manipulado o medido y los conceptos teóricos",
      "Validez de conclusión estadística=Solidez de lo que se afirma sobre si hay relación y de qué tamaño",
      "Campbell y Stanley (1963)=Distinguieron la validez interna de la externa",
      "Cook y Campbell (1979)=Ampliaron a cuatro los tipos de validez",
      "Fiabilidad=Consistencia de las medidas, que no prueba la causalidad"
    ],
    g: [
      "La validez se valora por ___ y para cada conclusión.|grados|autores|muestras",
      "La formulación de la validez más usada hoy es la de Shadish, Cook y Campbell, de ___.|2002|1979|1963",
      "Preguntar si actúa la música clásica o el estar más animado afecta a la validez ___.|de constructo|interna|externa",
      "En Psicometría, la validez se refiere a la interpretación de las ___ de un instrumento.|puntuaciones|condiciones|muestras",
      "Una encuesta que estima cuánta soledad hay en una ciudad necesita ante todo una buena ___.|muestra|manipulación|asignación"
    ],
    tf: [
      "Un mismo estudio puede apoyar bien una afirmación y mal otra.|V",
      "Una validez interna alta garantiza que el resultado se mantendrá en otros contextos.|F|No lo garantiza. Que el efecto sea causal en ese estudio no dice que se repita en otros lugares.",
      "Si los tiempos se miden con un cronómetro perfecto, queda asegurada la validez interna.|F|La medida fiable reduce el error, pero los grupos podían no ser comparables desde el principio.",
      "Sin una inferencia interna razonable hay poco efecto causal que generalizar.|V"
    ],
    q: [
      "Ante el titular «Escuchar música clásica mejora la memoria», una lectora pregunta si se sorteó quién la escuchaba o si lo eligió cada cual. ¿Qué validez examina?|La interna|La externa|La de constructo|El sorteo permite saber si la relación es causal en ese estudio, que es la pregunta de la validez interna.",
      "¿Cuál es el orden lógico de las cuatro preguntas de validez?|Estadística, interna, constructo, externa|Interna, externa, estadística, constructo|Constructo, estadística, externa, interna|Primero si hay relación, después si es causal, luego qué significa y, por último, dónde más cabe esperarla.",
      "Un revisor rechaza un experimento sobre un mecanismo básico por no tener una muestra representativa. ¿Qué cabe responder?|Que la pregunta fija qué validez priorizar|Que la muestra representativa nunca importa|Que el sorteo ya hace representativa la muestra|Ningún estudio alcanza el máximo en las cuatro. Pedir muestra representativa a ese experimento es pedir lo que no corresponde.",
      "¿En qué tipo de validez se tocan la validez de un estudio y la de un test?|En la de constructo|En la de conclusión estadística|En la externa|Medir mal la VD afecta a las dos, aunque validez del estudio y validez del test no son lo mismo."
    ],
    inc: [
      "Sobre los tipos de validez|La interna pregunta si vale para otras personas|La estadística pregunta si hay relación y su tamaño|La de constructo pregunta qué causa se estudia|Extender la relación a otras personas es asunto de la validez externa. La interna pregunta si es causal en ese estudio."
    ],
    seq: [
      "Orden lógico para juzgar un estudio|¿Hay relación y de qué tamaño?>¿Es causal en este estudio?>¿Qué causa y qué efecto representan?>¿Vale para otras personas y contextos?"
    ],
    cls: [] },
  { t: "Lo que amenaza la inferencia causal",
    tip: "Una amenaza a la validez interna es una explicación rival del resultado. La historia es un suceso externo, y la maduración, un cambio interno. En la administración de pruebas cambia la persona, y en la instrumentación, la forma de medir. La regresión a la media aparece al elegir por puntuaciones extremas con medidas imperfectas. El análisis por intención de tratar conserva la comparación creada por el sorteo.",
    v: [
      "Historia=Suceso externo que coincide con el tratamiento y puede explicar el cambio",
      "Maduración=Cambio interno de la persona por el paso del tiempo, como crecer o cansarse",
      "Administración de pruebas=Alteración del postest por haber hecho antes el pretest",
      "Instrumentación=Cambio en el instrumento o en el criterio con que se mide",
      "Regresión a la media=Tendencia de las puntuaciones extremas a acercarse al centro al repetir la medida",
      "Mortalidad diferencial=Pérdida desigual de participantes entre las condiciones",
      "Intención de tratar=Análisis de cada persona en el grupo asignado, complete o no el tratamiento",
      "Difusión del tratamiento=Paso de la intervención al grupo de control por contacto entre grupos"
    ],
    g: [
      "Con media de 100 y correlación de 0,80, quien obtiene 130 tiene una segunda puntuación esperada de ___.|124|104|130",
      "Si una huelga coincide con el tratamiento, la amenaza se llama ___.|historia|maduración|selección",
      "Si un evaluador se vuelve más estricto durante el estudio, la amenaza es la ___.|instrumentación|maduración|administración de pruebas",
      "El diseño de ___ ayuda a controlar el efecto del pretest sobre el postest.|Solomon|Rosenthal|Altmann",
      "El remedio principal de la amenaza de selección es la ___.|asignación aleatoria|selección aleatoria|intención de tratar"
    ],
    tf: [
      "La mortalidad diferencial se refiere a abandonos distintos en cada grupo, no a fallecimientos.|V",
      "La asignación aleatoria evita también la difusión, la rivalidad y la desmoralización.|F|Nacen del contacto entre grupos y el azar no las evita. Ayuda separarlos y vigilar qué recibe cada uno.",
      "La regresión a la media implica que toda persona con una puntuación extrema bajará en la segunda medida.|F|Es un valor esperado en promedio: alguna persona subirá y otras bajarán más de lo previsto.",
      "El análisis por intención de tratar requiere seguir midiendo a quienes abandonan.|V"
    ],
    q: [
      "Se ofrece un taller a quienes puntuaron más alto en estrés, sin grupo de control, y su media baja al repetir el test. ¿Qué amenaza es la más característica?|Regresión a la media|Mortalidad diferencial|Precedencia ambigua|Al elegir por puntuaciones extremas, la media se acercará al centro aunque el taller no haga nada.",
      "En un supuesto, 40 personas se asignan a un programa. Terminan 30 y mejoran 21, y de las 10 que abandonan mejora 1. ¿Qué porcentaje da la intención de tratar?|El 55 %|El 70 %|El 53 %|Mejoran 22 de los 40 asignados, el 55 %. El 70 % es 21 de 30 y cuenta solo a quienes terminan.",
      "Un grupo mejora en el postest porque ya conocía las preguntas del test. ¿Qué amenaza es?|Administración de pruebas|Instrumentación|Maduración|Cambia la persona, que ya conoce el test. En la instrumentación cambia la forma de medir.",
      "¿Cómo se estima el efecto de un taller para personas con puntuaciones extremas pese a la regresión a la media?|Con un control sorteado del mismo criterio|Con un control de puntuaciones intermedias|Con un pretest más largo en el grupo tratado|El control elegido igual y por sorteo bajará en promedio lo mismo, y la diferencia entre ambos estimará el efecto."
    ],
    inc: [
      "Sobre las amenazas a la validez interna|La maduración es un suceso externo al estudio|La selección implica grupos distintos desde el inicio|La precedencia ambigua se reduce al manipular|El suceso externo es la historia. La maduración es un cambio interno propio del paso del tiempo."
    ],
    seq: [],
    cls: [
      "Amenaza a la validez interna|Historia: una huelga durante el programa; una noticia que coincide con el tratamiento|Maduración: los niños crecen; los participantes se cansan|Instrumentación: las evaluadoras puntúan con más rigor; se sustituye el aparato de medida"
    ] },
  { t: "Constructos y estadística bajo sospecha",
    tip: "La validez de conclusión estadística falla al ver relaciones inexistentes (error tipo I) o al no detectar las reales (error tipo II), por poca potencia, muchos contrastes o flexibilidad no declarada. La validez de constructo pregunta si lo manipulado y lo medido representan el concepto. Con asignación aleatoria se sabe que algo del taller causó el cambio, y lo dudoso puede ser cómo llamarlo.",
    v: [
      "Error tipo I=Ver una relación que no existe",
      "Error tipo II=No detectar una relación que sí existe",
      "Constructo de la causa=Si lo manipulado representa el concepto que se le atribuye a la VI",
      "Constructo del efecto=Si la VD medida representa el concepto del que se habla",
      "Triangulación=Convergencia de medidas imperfectas con defectos distintos en un mismo resultado",
      "Control activo creíble=Iguala atención y expectativas para saber qué componente actúa",
      "Comprobación de la manipulación=Verifica si la VI produjo el estado o la condición previstos",
      "Flexibilidad no declarada=Probar varios análisis y contar solo el que funciona"
    ],
    g: [
      "Con veinte pruebas independientes a α de 0,05 y sin efectos reales, la probabilidad de algún resultado significativo es del ___.|64 %|20 %|95 %",
      "En Silberzahn et al. (2018), ___ equipos analizaron los mismos datos y 20 hallaron un efecto significativo.|29|38|64",
      "Tratar como independientes los datos de alumnos de la misma aula amenaza la validez ___.|de conclusión estadística|de constructo|externa",
      "El problema de usar solo autoinforme se resuelve añadiendo otros ___ de medida.|métodos|momentos|contrastes",
      "La falta de ___ hace que se pasen por alto efectos reales.|potencia|triangulación|pretest"
    ],
    tf: [
      "Usar tres cuestionarios de autoinforme evita la amenaza de emplear un solo método de medida.|F|Comparten el método. Hace falta añadir otro, como conducta observada u otros informantes.",
      "Un estudio puede tener buena validez interna y dudosa validez de constructo.|V",
      "Varias medidas imperfectas con el mismo defecto bastan para una buena triangulación.|F|La triangulación pide medidas con defectos distintos: si comparten el defecto, pueden coincidir en el mismo error.",
      "Las medidas poco fiables aumentan el error y amenazan la validez de conclusión estadística.|V"
    ],
    q: [
      "Un taller de respiración asignado al azar reduce el estrés frente a no hacer nada. No se sabe si actúa la respiración o las ocho tardes en un grupo amable. ¿Qué se cuestiona?|El constructo de la causa|La validez interna del estudio|La validez externa poblacional|El sorteo apoya que algo del taller causó el cambio. Lo dudoso es cómo llamar a ese algo.",
      "La «autoestima» se mide con una sola pregunta contestada ante quien impartió el taller. ¿Qué podría reflejar en realidad?|El deseo de agradar|La regresión a la media|La historia del grupo|Es un problema de constructo del efecto: la medida quizá no represente la autoestima.",
      "¿Qué solución corresponde a no saber qué componente del tratamiento actúa?|Un control activo que iguale lo demás|Una muestra aleatoria de la población|Un α más estricto en cada contraste|Si el control iguala atención y credibilidad, la diferencia se atribuye mejor al componente específico.",
      "¿Qué conviene hacer ante datos que admiten varios análisis razonables?|Fijar el plan y dar el efecto con su intervalo|Elegir el análisis que resulte significativo|Promediar los valores p de todos los análisis|Fijar el plan evita la selección de resultados, y el tamaño del efecto con su intervalo informa de la magnitud."
    ],
    inc: [
      "Sobre la validez de constructo|Mejora al usar una única operación|Se apoya en la triangulación de medidas|Puede verse dañada por las expectativas|Usar una sola operación o un solo método es una amenaza. El remedio general es la variedad."
    ],
    seq: [],
    cls: [
      "Validez amenazada|Conclusión estadística: poca potencia; muchos contrastes; supuestos incumplidos|Constructo: una sola operación; un solo método de medida; confundir el concepto con otro cercano"
    ] },
  { t: "Generalizar con prudencia",
    tip: "La validez externa pregunta si la relación se mantiene con otras personas (poblacional), situaciones (ecológica) o épocas (histórica). La selección aleatoria de la muestra apoya la generalización a la población, y la asignación aleatoria a las condiciones, la causa. Una muestra representativa no informa sobre otros contextos: para saberlo hay que buscar la variación con muestras diversas y réplicas.",
    v: [
      "Validez poblacional=Faceta de la generalización que se refiere a otras personas",
      "Validez ecológica=Faceta de la generalización que se refiere a otras situaciones",
      "Validez histórica=Faceta de la generalización que se refiere a otras épocas",
      "Selección aleatoria=Azar que decide quién entra en el estudio",
      "Asignación aleatoria=Azar que decide qué condición recibe cada participante",
      "WEIRD=Sociedades occidentales, con estudios, industrializadas, ricas y democráticas",
      "Interacción con el tratamiento=Forma clásica de las amenazas externas, porque el efecto depende de algo",
      "Buscar la variación=Usar muestras diversas, réplicas en varios sitios y moderadores previstos"
    ],
    g: [
      "Henrich et al. (2010) llamaron ___ a las sociedades de las que procede gran parte de la evidencia.|WEIRD|JARS|PRISMA",
      "Pasar del laboratorio al aula pone a prueba la validez ___.|ecológica|poblacional|histórica",
      "Con muestra aleatoria y sin asignación aleatoria se apoya la generalización a la población, pero no la ___.|causa|relación|descripción",
      "La mayoría de los experimentos en psicología reparten al azar a ___.|voluntarios|censos completos|grupos ya formados",
      "Entre 2014 y 2018, algo más del ___ de las muestras de seis revistas de la APA eran de Estados Unidos.|60 %|40 %|95 %"
    ],
    tf: [
      "Si un experimento asigna al azar a sus voluntarios, sus resultados valen para toda la población.|F|Confunde dos azares: la asignación apoya la causa en esa muestra, y la selección aleatoria, la generalización.",
      "Anderson et al. (1999) hallaron una buena correspondencia general entre laboratorio y campo.|V",
      "Un estudio de laboratorio tiene siempre una validez externa baja.|F|No necesariamente: la correspondencia con el campo es buena en general, aunque varía según el área (Mitchell, 2012).",
      "Una muestra representativa no informa por sí sola de si el efecto se repite en otros contextos o épocas.|V"
    ],
    q: [
      "Un programa de ahorro funciona con jubilados, pero no con adolescentes. ¿Cómo se expresa esa limitación?|Como interacción entre tratamiento y edad|Como regresión a la media por edad|Como mortalidad diferencial por edad|Las amenazas a la validez externa suelen expresarse como interacciones: el efecto depende de otra variable.",
      "Unos investigadores reclutan voluntarios de una universidad y sortean las condiciones. ¿Qué conclusión apoya su diseño?|La causal en esa muestra|La descriptiva de la población|La causal en toda la población|Hay asignación aleatoria, pero no selección aleatoria: se apoya la causa, no la generalización a la población.",
      "¿Qué critican Holleman et al. (2020) del uso de «validez ecológica»?|Que no se precise a qué contexto se aplica|Que se reserve para estudios de laboratorio|Que se confunda con la regresión a la media|Critican que se use como eslogan sin especificar a qué contexto se quiere generalizar.",
      "¿Qué mostró Mitchell (2012) con 217 comparaciones entre laboratorio y campo?|Que la correspondencia depende del área|Que el laboratorio siempre infla el efecto|Que ambos coinciden en todas las áreas|En psicología social, por ejemplo, el efecto cambia de signo más a menudo."
    ],
    inc: [
      "Sobre la validez interna y la externa|Su conflicto es una ley sin excepciones|Un experimento de campo puede cuidar ambas|La interna alta no asegura la externa|El conflicto entre ambas es frecuente, pero no es una ley."
    ],
    seq: [],
    cls: [
      "Tipo de azar|Selección aleatoria: decide quién entra en el estudio; apoya generalizar a la población; encuesta probabilística|Asignación aleatoria: decide qué condición recibe cada uno; apoya la conclusión causal; experimento con voluntarios"
    ] }
] },
{ n: 7, t: "Decidir qué y cómo observar", cap: 3, pir: "media", mods: [
  { t: "De mirar a observar",
    tip: "La observación sistemática responde a una pregunta, sigue un plan explícito y se somete a control de calidad. Como técnica sirve para medir en cualquier diseño, y como método principal, la metodología observacional estudia la conducta sin manipular una VI. Cuanta más inferencia pide una categoría, más difícil es el acuerdo. Que dos conductas aparezcan juntas no permite, por sí solo, atribuir una causa.",
    v: [
      "Observación sistemática=Registro planificado de conducta, con categorías definidas y control de calidad",
      "Metodología observacional=Método que estudia la conducta tal como se produce, sin manipular una VI",
      "Observación como técnica=Forma de medir que puede usarse en cualquier diseño, incluso experimental",
      "Inferencia=Distancia entre lo que se ve y lo que se anota",
      "Categoría de baja inferencia=Registro como «entrega el juguete», que apenas exige interpretar",
      "Categoría de alta inferencia=Registro como «quiere agradar», que supone una intención no vista",
      "Estrategia descriptiva=Lugar de los estudios observacionales según Ato et al. (2013)",
      "Plan de observación=Responde a qué, a quién, cuándo, dónde, cómo y con qué inferencia"
    ],
    g: [
      "En la clasificación de Ato, López-García y Benavente, los estudios observacionales son de estrategia ___.|descriptiva|asociativa|manipulativa",
      "Decidir si se registra en vídeo o con registro de eventos responde a la pregunta ___ del plan.|«¿cómo?»|«¿dónde?»|«¿qué?»",
      "Anotar «está contento» en lugar de «sonríe» exige más ___.|inferencia|frecuencia|exhaustividad",
      "Conviene interpretar la conducta ___ de registrarla.|después|antes|al tiempo",
      "Contar cuántas veces se toca la cara cada participante en un experimento usa la observación como ___.|técnica|método principal|diseño"
    ],
    tf: [
      "La observación solo puede usarse en estudios que no manipulan variables.|F|Como técnica sirve para medir en cualquier diseño, también en un experimento.",
      "Una fase exploratoria puede ayudar a afinar la pregunta antes de observar de forma sistemática.|V",
      "Si los niños discuten más los días de lluvia, la observación demuestra que la lluvia lo provoca.|F|La coincidencia no basta: puede influir el espacio cerrado o el cansancio de quien los cuida.",
      "Cuanta más interpretación pide una categoría, más difícil es que dos observadores coincidan.|V"
    ],
    q: [
      "Un padre vuelve del parque convencido de que los niños ya no comparten, porque recuerda dos peleas. ¿Qué le falta para que sea observación sistemática?|Un plan con categorías definidas|Una manipulación de los juguetes|Una muestra aleatoria de parques|No ha definido «compartir» ni contado los casos, y nadie podría repetir su procedimiento. La observación no exige manipular.",
      "¿En qué caso resulta más útil la observación que el autoinforme?|Al estudiar la conducta de bebés|Al estudiar opiniones políticas|Al estudiar recuerdos de infancia|Es buena opción cuando la persona no puede informar de lo que hace, como los bebés o los animales.",
      "En un estudio de ludoteca, ¿qué anotación exige menos inferencia?|«Entrega el juguete»|«Es un niño generoso»|«Quiere quedar bien»|Describe lo que se ve. Las otras dos atribuyen un rasgo o una intención que nadie ha visto.",
      "Se pregunta a una pareja cuántas veces se interrumpe y, además, se graba y se cuenta. ¿Qué aporta la grabación?|Un dato de conducta|Una prueba de causa|Una medida de opinión|Preguntar da una opinión. Grabar y contar da un dato de conducta, aunque no permite atribuir una causa."
    ],
    inc: [
      "Sobre la observación sistemática|Permite por sí sola atribuir causas|Otra persona podría repetir el plan|Comprueba el acuerdo entre observadores|Que dos conductas aparezcan juntas no basta para atribuir una causa. Para eso hace falta manipular y asignar."
    ],
    seq: [],
    cls: [
      "Grado de inferencia|Baja: sonríe; entrega el juguete; mira a la cara|Alta: quiere agradar; es generoso; está contento"
    ] },
  { t: "Escenarios y papeles del observador",
    tip: "En la observación natural no se altera nada, y en la estructurada se prepara la misma situación para todos. El experimento de campo, además, manipula una variable y asigna las condiciones. Lo que lo distingue es la manipulación, no el lugar ni el grado de control. El observador puede ser externo, participante o la propia persona, y la observación encubierta plantea un problema ético: no hay consentimiento.",
    v: [
      "Observación natural=Registro en el que no se altera nada de la situación",
      "Observación estructurada=Se prepara la situación para que la conducta aparezca y sea comparable",
      "Experimento de campo=Manipulación con asignación aleatoria en un entorno habitual",
      "Situación Extraña=Episodios breves de separación y reencuentro iguales para todos los niños",
      "Observador participante=Forma parte de la situación y la comprende desde dentro",
      "Autoobservación=La persona registra su propia conducta, incluso pensamientos e impulsos",
      "Evaluación ambulatoria=Preguntas repetidas en el móvil durante el día, con menos sesgo de recuerdo",
      "Observación encubierta=Las personas no saben que son observadas y no han consentido"
    ],
    g: [
      "Lo que distingue un experimento de campo de una observación estructurada es la ___.|manipulación|ubicación|grabación",
      "El riesgo principal del observador ___ es influir en lo que ocurre e implicarse.|participante|externo|encubierto",
      "Que un fumador anote cada cigarrillo y la situación en que lo fumó es un ejemplo de ___.|autoobservación|observación natural|observación encubierta",
      "La evaluación ambulatoria reduce el sesgo de ___ al preguntar en el momento.|recuerdo|selección|instrumentación",
      "La observación participante es habitual en la ___.|etnografía|encuesta|psicofísica"
    ],
    tf: [
      "Comparar cómo hablan adolescentes y adultos en una plaza es un experimento de campo.|F|La edad no se manipula: se seleccionan personas que ya la tienen. Es una comparación no experimental.",
      "Preparar la misma situación para todos los participantes no crea por sí solo una VI.|V",
      "La observación encubierta está justificada éticamente siempre que el dato resulte útil.|F|No basta la utilidad: cuentan el lugar, la identificación, el perjuicio y las alternativas. Ante la duda, decide el comité.",
      "La evaluación ambulatoria puede cansar a los participantes y hacer que atiendan más a lo que miden.|V"
    ],
    q: [
      "Una biblioteca sortea qué días coloca un cartel de silencio y mide el ruido. ¿Qué tipo de estudio es?|Un experimento de campo|Una observación natural|Una observación estructurada|Se manipula el cartel y se asignan los días al azar. La medida es observacional, pero el diseño es experimental.",
      "Se da a cada pareja de hermanos un único puzle y se graba cómo se organizan, sin más condiciones. ¿Qué es?|Una observación estructurada|Un experimento de campo|Una observación participante|Se prepara la misma situación para todos, pero no se manipula ninguna variable ni se asignan condiciones.",
      "¿Qué desventaja tiene la observación natural?|La conducta puede aparecer poco|La situación resulta artificial|La VI se confunde con el lugar|Gana realismo, pero la conducta puede ser escasa y darse en condiciones muy distintas cada vez.",
      "Un observador externo estudia las reuniones de una asociación. ¿Cuál es su riesgo principal?|Perder el sentido que tienen para el grupo|Implicarse demasiado en lo que ocurre|Olvidar la conducta al registrarse|Gana distancia, pero puede perder el significado. Implicarse es riesgo del participante, y olvidar, de la autoobservación."
    ],
    inc: [
      "Sobre los escenarios de observación|La Situación Extraña es una observación natural|La observación natural gana realismo|El experimento de campo asigna las condiciones|Es el ejemplo más conocido de observación estructurada: todos los niños pasan por los mismos episodios."
    ],
    seq: [],
    cls: [
      "Grado de intervención|Observación natural: ver cómo se sientan los viajeros de un autobús|Observación estructurada: un puzle igual para cada pareja; la Situación Extraña|Experimento de campo: sortear los días con cartel; sortear qué grupos hablan con música"
    ] },
  { t: "Crear un sistema de categorías",
    tip: "El sistema de categorías es el instrumento de medida del estudio. Debe ser exhaustivo (toda conducta relevante tiene un código) y excluyente dentro de cada dimensión (cada unidad, un solo código). Las categorías molares conservan el significado y piden más inferencia, y las moleculares son más objetivas, pero pierden el contexto. Definir con ejemplos, contraejemplos y reglas es el paso que marca la diferencia.",
    v: [
      "Categoría=Clase de conductas que se registran con el mismo código",
      "Categoría molar=Global, como «consuela», con más significado y más inferencia",
      "Categoría molecular=Fina, como «extiende el brazo», más objetiva pero sin contexto",
      "Exhaustividad=Toda conducta relevante para la pregunta tiene un código",
      "Exclusividad mutua=En una misma dimensión, cada unidad de conducta recibe un solo código",
      "Categoría residual=«Otra conducta», que si se llena revela que falta alguna importante",
      "Contraejemplo=Caso parecido que la definición deja fuera de forma expresa",
      "Manual de codificación=Documento con la versión definitiva de las definiciones y reglas"
    ],
    g: [
      "La exclusividad mutua se exige ___ cada dimensión.|dentro de|entre|fuera de",
      "Añadir el código «otra conducta» ayuda a lograr la ___.|exhaustividad|exclusividad|fiabilidad",
      "«Juega con otro» es una categoría ___.|molar|molecular|residual",
      "Si un mismo gesto cabe en «ofrecer» y en «ceder», el sistema incumple la ___.|exclusividad mutua|exhaustividad|residualidad",
      "Si una regla cambia tras el piloto, las sesiones ya codificadas se ___ con la regla nueva.|revisan|descartan|promedian"
    ],
    tf: [
      "Las categorías moleculares son siempre preferibles porque son más objetivas.|F|Depende de la pregunta: lo molecular gana objetividad, pero pierde contexto.",
      "Un niño que habla y sonríe a la vez puede recibir códigos de dos dimensiones sin romper la exclusividad.|V",
      "Un límite arbitrario, como «en los 5 segundos siguientes», invalida la definición de una categoría.|F|Es arbitrario pero explícito, así que se puede discutir, justificar y repetir.",
      "Los observadores se entrenan después de redactar el manual de codificación.|V"
    ],
    q: [
      "En un estudio de patio, la categoría «otra conducta» reúne casi la mitad de los registros. ¿Qué indica?|Que falta alguna categoría importante|Que las categorías se solapan entre sí|Que los observadores están sobrecargados|Si la categoría residual se llena, el sistema no es exhaustivo en la práctica. El solapamiento afecta a la exclusividad.",
      "Se quiere registrar a la vez qué dice, qué cara pone y qué hace con los objetos cada niño. ¿Qué solución es la adecuada?|Codificar tres dimensiones en paralelo|Elegir solo la conducta más llamativa|Reunir las tres en una lista única|Cada lista debe ser exhaustiva y excluyente, y las tres se registran en paralelo.",
      "¿Qué elemento hace útil la definición de «ceder»?|Un plazo de segundos tras la petición|Una referencia a lo generoso que es|Una nota sobre la intención del niño|«Entrega o suelta el juguete en los 5 segundos siguientes a una petición» es observable. Generosidad e intención son vagas.",
      "¿Qué se hace en el primer paso de la construcción del sistema?|Observar sin código unas sesiones|Entrenar a los observadores|Redactar el manual definitivo|También se lee qué categorías han usado otros estudios. El manual y el entrenamiento son los últimos pasos."
    ],
    inc: [
      "Sobre los sistemas de categorías|Conviene mezclar lo molar y lo molecular|El nivel de detalle depende de la pregunta|Un mal sistema no lo arregla el análisis|Conviene no mezclar ambos niveles en la misma lista."
    ],
    seq: [
      "Construcción de un sistema de categorías|Observar sin código y leer estudios>Hacer una lista y agrupar conductas>Definir con ejemplos y contraejemplos>Probar en un estudio piloto>Redactar el manual de codificación>Entrenar a los observadores"
    ],
    cls: [
      "Nivel de la categoría|Molar: juega con otro; consuela|Molecular: extiende el brazo; mira a la cara del otro"
    ] },
  { t: "Muestrear y anotar la conducta",
    tip: "El muestreo intersesional fija qué días y horas se observa, y el intrasesional, a quién se atiende en cada sesión. El focal conserva las secuencias, y el de barrido da una imagen de conjunto. El intervalo parcial tiende a sobrestimar la duración, el total, a subestimarla, y el momentáneo puede errar en ambos sentidos. Un porcentaje de intervalos no es un porcentaje de tiempo.",
    v: [
      "Muestreo intersesional=Fija qué días y a qué horas se observa",
      "Muestreo ad libitum=Se anota lo que llama la atención, útil solo para explorar",
      "Muestreo focal=Se sigue a un individuo durante un tiempo fijado antes de pasar a otro",
      "Muestreo de barrido=Se anota por turnos el estado de cada miembro del grupo",
      "Registro de intervalo parcial=Se marca si la conducta aparece en algún momento del periodo",
      "Registro de intervalo total=Se marca solo si la conducta ocupa el periodo entero",
      "Muestreo momentáneo=Se marca si la conducta está presente en un instante fijado",
      "Registro de eventos=Anotación continua de cada aparición de la conducta y de su orden"
    ],
    g: [
      "El registro de intervalo parcial tiende a ___ la duración real.|sobrestimar|subestimar|reproducir",
      "El muestreo que mejor conserva las secuencias de conducta es el ___.|focal|de barrido|momentáneo",
      "El trabajo clásico que ordenó las estrategias de muestreo de la conducta es el de ___.|Altmann|Ainsworth|Landis",
      "En el registro de duración, la anotación la activa la ___.|conducta|alarma|sesión",
      "Siempre debe comunicarse el tipo de registro y la ___ del intervalo.|duración|frecuencia|categoría"
    ],
    tf: [
      "El registro de intervalo total tiende a sobrestimar la duración de una conducta breve.|F|Tiende a subestimarla, porque solo marca el intervalo si la conducta lo ocupa entero.",
      "El muestreo momentáneo puede errar tanto por exceso como por defecto.|V",
      "Si la conducta aparece en el 50 % de los intervalos con registro parcial, ocupó la mitad del tiempo.|F|Un porcentaje de intervalos no es un porcentaje de tiempo: basta un instante para marcar el intervalo.",
      "Sortear los momentos de observación ayuda a representar mejor la conducta habitual.|V"
    ],
    q: [
      "En 100 segundos divididos en 10 intervalos, un niño habla 4 segundos dentro de cada uno de 5 intervalos. ¿Qué da el registro de intervalo parcial?|50 %|20 %|0 %|Marca 5 de 10 intervalos. El 20 % es el tiempo real, y el 0 %, lo que da el intervalo total.",
      "Interesa saber qué hace cada niño justo después de que le quiten un juguete. ¿Qué muestreo conviene?|El focal|El de barrido|El ad libitum|Seguir a un individuo permite ver qué conducta sucede a cuál. El barrido solo toma instantáneas.",
      "Una educadora recorre la sala con la vista cada diez minutos y anota qué está haciendo cada niño en ese instante. ¿Qué muestreo usa?|De barrido|Focal|Ad libitum|Recorre el grupo y anota el estado de cada miembro. El focal seguiría a un solo niño durante un periodo.",
      "¿Qué conviene si interesa la duración y los medios lo permiten?|Medirla directamente|Usar intervalos parciales|Usar intervalos totales|El registro por intervalos es una concesión práctica, útil al seguir varias conductas o personas a la vez."
    ],
    inc: [
      "Sobre el muestreo ad libitum|Es fácil de replicar por otro equipo|Sirve para una fase de exploración|Favorece las conductas llamativas|Es difícil de replicar, porque depende de lo que llama la atención en cada momento."
    ],
    seq: [],
    cls: [
      "Qué activa la anotación|La conducta: registro de eventos; registro de duración|El reloj: intervalo parcial; intervalo total; muestreo momentáneo"
    ] }
] },
{ n: 8, t: "Datos observacionales fiables", cap: 3, pir: "media", mods: [
  { t: "Medir la conducta",
    tip: "Cada medida capta un aspecto de la conducta. La tasa corrige la frecuencia cuando las sesiones duran distinto. La latencia es lo que tarda en empezar, y la duración, lo que dura una vez iniciada. La transición indica con qué probabilidad una conducta sigue a otra y debe compararse con su frecuencia general. La medida se elige antes de observar, porque condiciona el registro.",
    v: [
      "Frecuencia=Cuántas veces ocurre la conducta",
      "Tasa=Número de veces que ocurre la conducta dividido por el tiempo observado",
      "Duración=Cuánto tiempo ocupa la conducta una vez iniciada",
      "Latencia=Tiempo entre un estímulo y el inicio de la conducta",
      "Intensidad=Fuerza o magnitud de la conducta, como el volumen de la voz",
      "Probabilidad de transición=Proporción de veces en que una conducta va seguida de otra",
      "Duración relativa=Porcentaje del tiempo total de la sesión que ocupa la conducta",
      "Duración media por episodio=Tiempo total de la conducta dividido por el número de veces que aparece"
    ],
    g: [
      "Doce interrupciones en 40 minutos equivalen a una tasa de ___ por hora.|18|12|30",
      "Si tras 20 peticiones de ayuda se recibe en 14, la probabilidad de transición es de ___.|0,70|0,30|0,14",
      "Un registro de eventos sin tiempos no permite recuperar la ___.|duración|frecuencia|secuencia",
      "Un muestreo de ___ no permite calcular transiciones.|barrido|eventos|duración",
      "En una escala de intensidad de 1 a 5, los números ___, pero no garantizan distancias iguales.|ordenan|equidistan|suman"
    ],
    tf: [
      "La frecuencia sola puede engañar cuando las sesiones tienen duraciones distintas.|V",
      "La latencia mide cuánto tiempo se mantiene la conducta una vez iniciada.|F|Eso es la duración. La latencia mide cuánto tarda en empezar la conducta desde un estímulo.",
      "Una probabilidad de transición de 0,70 demuestra por sí sola que dos conductas están asociadas.|F|Hay que compararla con la frecuencia general: si el 70 % de las conductas fuera esa, no añadiría nada.",
      "Dos estudiantes pueden tener la misma duración total de uso del móvil y patrones de interrupción muy distintos.|V"
    ],
    q: [
      "Una niña empieza a recoger 20 segundos después de que se lo pidan y tarda 3 minutos en acabar. ¿Cuál es la latencia?|20 segundos|3 minutos|3 minutos y 20 segundos|La latencia va del estímulo al inicio de la conducta. Los 3 minutos son la duración.",
      "En un supuesto, un alumno se levanta 9 veces en una clase de 30 minutos. ¿Cuál es su tasa?|0,30 por minuto|0,27 por minuto|3,33 por minuto|9 entre 30 da 0,30 por minuto, es decir, 18 por hora. Dividir 30 entre 9 da 3,33, el cociente invertido.",
      "Una estudiante mira el móvil 6 veces y suma 9 minutos en 50 de estudio. ¿Qué indica el 18 %?|La duración relativa|La duración media|La tasa por minuto|9 entre 50 es el 18 % del tiempo. La duración media por episodio es 9 entre 6, es decir, 1,5 minutos.",
      "¿Por qué no debe elegirse la medida después de observar, según cuál muestre diferencias?|Porque supone seleccionar resultados|Porque reduce el acuerdo entre jueces|Porque provoca reactividad en los observados|Además, la medida condiciona el registro: hay datos que luego no se pueden recuperar."
    ],
    inc: [
      "Sobre las medidas de conducta|La tasa ignora el tiempo de observación|La intensidad puede registrarse con un aparato|Conviene dar frecuencia y duración juntas|La tasa divide la frecuencia por el tiempo observado, y por eso permite comparar sesiones de distinta duración."
    ],
    seq: [],
    cls: [
      "Medida de conducta|Latencia: 4 s de la pregunta al inicio de la respuesta; 20 s de la orden al inicio de la tarea|Duración: 9 min mirando el móvil; 3 min recogiendo|Tasa: 0,30 interrupciones por minuto; 18 interrupciones por hora"
    ] },
  { t: "Ponerse de acuerdo: porcentaje y kappa",
    tip: "El porcentaje de acuerdo no descuenta el azar. La kappa de Cohen compara el acuerdo observado con el esperado por azar y va de −1 a +1. Si casi todo cae en una categoría, un porcentaje alto puede convivir con una kappa baja: es la paradoja de kappa. Para categorías ordenadas se usa la kappa ponderada y para medidas cuantitativas, el CCI, porque una correlación de Pearson alta no garantiza coincidencia.",
    v: [
      "Acuerdo intraobservador=Comparación de una persona consigo misma en dos momentos",
      "Porcentaje de acuerdo=Coincidencias divididas por el total de casos, sin descontar el azar",
      "Kappa de Cohen=Acuerdo entre observadores por encima del azar, de −1 a +1",
      "Pₑ=Proporción de acuerdo que cabría esperar por azar",
      "Paradoja de kappa=Muchas coincidencias con un índice bajo cuando domina una categoría",
      "Kappa ponderada=Índice para categorías ordenadas, que gradúa los desacuerdos",
      "Coeficiente de correlación intraclase=Índice de acuerdo para medidas cuantitativas, con 10 formas",
      "Landis y Koch (1977)=Autores de las etiquetas orientativas más citadas para interpretar kappa"
    ],
    g: [
      "Kappa vale ___ cuando el acuerdo es el esperable por azar.|0|1|−1",
      "Con un acuerdo observado de 0,80 y uno esperado de 0,60, kappa vale ___.|0,50|0,20|0,33",
      "Según Landis y Koch, una kappa de 0,70 es ___.|sustancial|moderada|casi perfecta",
      "Para categorías como leve, moderado y grave se recomienda la kappa ___.|ponderada|simple|intraclase",
      "La paradoja de kappa fue descrita por ___.|Feinstein y Cicchetti|Landis y Koch|Koo y Li"
    ],
    tf: [
      "Kappa toma valores entre 0 y 1.|F|Va de −1 a +1: es negativa si el acuerdo es menor que el esperable por azar.",
      "Un acuerdo del 91 % puede ir acompañado de una kappa de 0,13.|V",
      "Una correlación de Pearson de 1 entre dos observadoras garantiza que anotan los mismos valores.|F|Si una suma siempre 5 segundos a la otra, la correlación es 1 y nunca coinciden.",
      "McHugh (2012) pide más exigencia que Landis y Koch al interpretar kappa en salud.|V"
    ],
    q: [
      "Dos observadores coinciden en el 91 % de 100 intervalos, pero kappa es 0,13. ¿Qué explicación es la más probable?|Casi todo cae en una sola categoría|Los observadores conocían el objetivo|La kappa está mal calculada|Si una categoría domina, el acuerdo esperado por azar es muy alto y queda poco margen. Es la paradoja de kappa.",
      "En un supuesto, el acuerdo observado es 0,90 y el esperado por azar, 0,75. ¿Cuánto vale kappa?|0,60|0,15|0,20|(0,90 − 0,75) / (1 − 0,75) da 0,15 / 0,25, es decir, 0,60. El 0,15 es solo el numerador.",
      "Dos jueces miden en segundos la duración de las pausas de un paciente. ¿Qué índice de acuerdo corresponde?|El CCI, indicando su forma|La kappa de Cohen simple|La correlación de Pearson|Para medidas cuantitativas se usa el CCI. Pearson puede valer 1 sin que los jueces coincidan nunca.",
      "¿Qué conviene publicar sobre el acuerdo en categorías nominales?|La tabla, el porcentaje y kappa|Solo kappa, que ya corrige el azar|Solo el porcentaje si supera el 90 %|Un único índice puede ocultar lo que ocurre, como en la paradoja de kappa. La tabla lo aclara."
    ],
    inc: [
      "Sobre la kappa de Cohen|Una kappa alta demuestra que se mide bien|Descuenta el acuerdo esperable por azar|Se aplica a categorías nominales|Solo muestra que los observadores aplican un criterio parecido, no que ese criterio sea el correcto."
    ],
    seq: [
      "Cálculo de la kappa de Cohen|Calcular el acuerdo observado>Obtener el uso que cada observador hace de cada categoría>Calcular el acuerdo esperado por azar>Aplicar la fórmula de kappa>Interpretar el valor junto a la tabla"
    ],
    cls: [
      "Índice según el tipo de dato|Kappa de Cohen: contacto visual sí o no; tipo de juego sin orden|Kappa ponderada: gravedad leve, moderada o grave; interés bajo, medio o alto|CCI: segundos de mirada; duración de cada pausa"
    ] },
  { t: "Errores de quien observa",
    tip: "En la reactividad cambia la persona observada, y en la deriva, el criterio de quien observa. Las expectativas se combaten con codificación ciega a la condición, la reactividad, con habituación, y la deriva, con reentrenamiento y controles por sorpresa. La deriva entre fases es un caso de instrumentación. Dos observadores que trabajan juntos pueden derivar a la vez y mantener un acuerdo alto.",
    v: [
      "Reactividad=Cambio de la conducta por saberse observado",
      "Deriva del observador=Desplazamiento gradual del criterio con que se codifica",
      "Efecto halo=Una impresión general tiñe las valoraciones concretas",
      "Sobrecarga=Omisiones por atender a demasiados códigos o personas a la vez",
      "Habituación=Sesiones previas, descartadas del análisis, para reducir la reactividad",
      "Codificación ciega=Quien codifica no sabe a qué grupo o fase pertenece la grabación",
      "Codificación de referencia=Material acordado al principio para detectar si todos se alejan del manual",
      "Sesgo de expectativas=Interpretar lo ambiguo en el sentido de lo que se espera ver"
    ],
    g: [
      "Si el acuerdo baja con las semanas, el error más probable es la ___.|deriva|reactividad|sobrecarga",
      "Codificar las grabaciones en orden ___ reparte la deriva entre las fases.|aleatorio|cronológico|alfabético",
      "El efecto halo influye sobre todo en categorías con mucha ___.|inferencia|frecuencia|duración",
      "El remedio principal de las expectativas es la codificación ___ a la condición.|ciega|abierta|previa",
      "Si la deriva coincide con un cambio de fase, amenaza la validez interna como un caso de ___.|instrumentación|maduración|historia"
    ],
    tf: [
      "Si dos observadores que trabajan juntos mantienen un acuerdo alto, se descarta que hayan derivado.|F|Pueden derivar a la vez. Conviene comparar parte del material con una codificación de referencia.",
      "Una cámara poco visible puede usarse habiendo informado de ella a los participantes.|V",
      "Si la codificadora conoce el objetivo general del estudio, su ciego queda roto.|F|Lo que rompe el ciego es conocer la condición o la fase de cada grabación, no el objetivo general.",
      "Con definiciones ambiguas, entrenar más solo logra que cada uno aplique su interpretación con más seguridad.|V"
    ],
    q: [
      "Tras una intervención, el observador empieza a pasar por alto gritos que antes anotaba. ¿Qué puede ocurrir?|Que la conducta parezca mejorar sin hacerlo|Que la conducta parezca empeorar sin hacerlo|Que la conducta cambie por reactividad|La deriva simula una mejora. Es un caso de instrumentación, una amenaza a la validez interna.",
      "Un monitor de comedor es más paciente los primeros días, cuando ve la cámara. ¿Qué error y qué remedio corresponden?|Reactividad, con habituación|Deriva, con reentrenamiento|Efecto halo, con códigos concretos|Cambia la persona observada. Se reduce con sesiones de habituación y con un registro discreto.",
      "Las discrepancias entre codificadores favorecen siempre la hipótesis. ¿Qué conviene hacer?|Codificar sin conocer la condición|Añadir sesiones de habituación|Reducir el número de códigos|Es la señal de alerta de las expectativas, cuyo remedio es la codificación ciega a la condición.",
      "El alumno más simpático recibe también las notas más altas en atención y en orden. ¿De qué error se sospecha?|Del efecto halo|De la reactividad|De la sobrecarga|Todas las valoraciones van juntas. Se corrige con categorías concretas, codificadas por separado."
    ],
    inc: [
      "Sobre los errores en la observación|La deriva es un cambio de la persona observada|La sobrecarga se alivia con grabaciones en vídeo|Las categorías vagas piden una nueva definición|En la deriva cambia el criterio de quien observa. La que cambia al observado es la reactividad."
    ],
    seq: [],
    cls: [
      "Origen del error|La persona observada: reactividad|Quien observa: deriva; efecto halo; expectativas; sobrecarga|El instrumento: categorías vagas"
    ] },
  { t: "Del registro a la conclusión",
    tip: "El acuerdo no garantiza la validez: dos personas pueden compartir el mismo error. Los intervalos de un mismo niño no son datos independientes, así que 600 registros de 10 niños siguen siendo 10 niños. El diseño decide si se puede hablar de causas, y el muestreo, a quién y a qué momentos se generaliza. El informe debe dar los índices de acuerdo por categoría.",
    v: [
      "Análisis secuencial=Estudio del orden de las conductas a partir de las transiciones",
      "Unidad de análisis=Lo que cuenta como dato independiente, como cada niño y no cada intervalo",
      "Modelos multinivel=Permiten analizar registros agrupados dentro de cada persona",
      "Acuerdo por categoría=Evita que una cifra global esconda el código que peor se registra",
      "Validez del registro=Que las categorías midan la conducta que dicen medir",
      "Función del diseño=Decide si se puede hablar de causas",
      "Función del muestreo=Decide a quién y a qué momentos se generaliza",
      "Conclusión descriptiva=Afirma solo lo registrado en las sesiones y personas observadas"
    ],
    g: [
      "Si se observa a 10 niños durante 60 intervalos cada uno, la muestra es de ___ niños.|10|60|600",
      "Tratar los intervalos de un mismo niño como independientes ___ la precisión.|exagera|reduce|corrige",
      "Las transiciones entre conductas son la base del análisis ___.|secuencial|multinivel|factorial",
      "Lo que decide si se puede hablar de causas es el ___.|diseño|muestreo|acuerdo",
      "Los índices de acuerdo deben informarse por ___.|categoría|sesión|observador"
    ],
    tf: [
      "Un acuerdo casi perfecto demuestra que las categorías miden lo que deben.|F|Dos personas pueden compartir el mismo error, como contar como agresión el juego brusco.",
      "Un experimento de campo con asignación aleatoria apoya conclusiones causales aunque la VD se mida observando.|V",
      "Treinta sesiones en una ludoteca los martes por la tarde informan de las ludotecas en general.|F|Informan de esa ludoteca los martes por la tarde: el muestreo limita a quién y a qué momentos se generaliza.",
      "Resumir los registros de cada niño en un solo valor evita tratarlos como datos independientes.|V"
    ],
    q: [
      "En una residencia, los mayores sentados junto a la ventana conversan más. ¿Qué conclusión es correcta?|Conversaron más en las sesiones observadas|Sentarse junto a la ventana hace conversar|Los mayores conversan más junto a ventanas|Decir que la ventana hace conversar atribuye una causa sin manipular: quizá los más sociables eligen ese sitio. Hablar de «los mayores» generaliza en exceso.",
      "¿Cómo se pondría a prueba que la ventana hace conversar más?|Sorteando los asientos unas semanas|Observando a más residentes cada día|Aumentando el acuerdo entre jueces|Para hablar de causa hay que intervenir y asignar. Observar más o con más acuerdo no cambia el diseño.",
      "Un manual llama «agresión» al juego brusco y las observadoras logran una kappa muy alta. ¿Qué falla?|La validez del registro|El acuerdo entre jueces|La unidad de análisis|Coinciden en un criterio equivocado. El acuerdo informa de la consistencia, no de la validez.",
      "Un equipo compara dos aulas con 600 intervalos de 10 niños y hace una prueba como si fueran 600 datos. ¿Cuál es el error?|Confundir la unidad de análisis|Usar una categoría residual|Usar una tasa sin corregir|Los intervalos de un mismo niño se parecen entre sí. Se resume cada niño en un valor o se usan modelos multinivel."
    ],
    inc: [
      "Sobre el informe de un estudio observacional|Basta con una cifra global de acuerdo|Debe indicar el tipo de registro usado|Debe indicar quién estaba cegado|Una cifra global puede esconder que la categoría más importante es la que peor se codifica."
    ],
    seq: [],
    cls: [
      "Qué decide cada aspecto|El diseño: si se puede hablar de causas; si un experimento de campo apoya la causalidad|El muestreo: a qué personas se generaliza; a qué momentos se generaliza"
    ] }
] }
);

// SAIMAP Psicología · Métodos y Diseños · Unidades 09–12
window.COURSE.units.push(
{ n: 9, t: "Comparar grupos distintos", cap: 4, pir: "alta", mods: [
  { t: "Qué convierte un estudio en experimento",
    tip: "Un experimento no se define por el laboratorio, sino por cómo crea la comparación: manipulación de al menos una VI, asignación aleatoria, control de las variables extrañas y medida de la VD igual en todas las condiciones. El sorteo lo separa del cuasiexperimento, y la manipulación, de los estudios que parten de diferencias ya existentes. Asignar al azar iguala los grupos en expectativa, y no es lo mismo que seleccionar al azar la muestra.",
    v: [
      "Experimento=Estudio con VI manipulada, asignación aleatoria, control de VE y medida de la VD",
      "Manipulación=Quien investiga crea las diferencias entre condiciones al fijar los niveles de la VI",
      "Asignación aleatoria=El azar decide qué condición recibe cada persona, o en qué orden las pasa",
      "Selección aleatoria=Elección de la muestra por azar, que sirve para generalizar a una población",
      "Igualdad en expectativa=El sorteo no favorece a ningún grupo, aunque en una muestra queden diferencias",
      "Diseño intersujetos=Cada participante recibe una única condición y se comparan personas distintas",
      "Diseño multivariado=Analiza varias VD a la vez",
      "Variables de sujeto=Motivación, capacidad o experiencia previa, que contaminan al comparar personas"
    ],
    g: [
      "Lo que separa un experimento de un cuasiexperimento es la ___.|asignación aleatoria|manipulación de la VI|medida de la VD",
      "La selección aleatoria de la muestra sirve sobre todo para ___ los resultados.|generalizar|explicar|replicar",
      "Un diseño con dos o más VI manipuladas se llama ___.|factorial|multivariado|intersujetos",
      "En los diseños intersujetos, las diferencias entre personas engrosan la varianza ___.|de error|sistemática|de la VI",
      "Un diseño que analiza una sola VD se llama ___.|univariado|unifactorial|intrasujeto"
    ],
    tf: [
      "Un estudio hecho en laboratorio, con instrucciones idénticas y medidas precisas, es por ello un experimento.|F|El laboratorio aporta control, pero sin manipulación ni asignación aleatoria no hay experimento.",
      "Con una muestra pequeña, un sorteo bien hecho puede dejar diferencias iniciales entre los grupos.|V",
      "La asignación aleatoria iguala los grupos solo en las variables que se han medido.|F|No favorece a ningún grupo ni en lo medido ni en lo que nadie ha pensado en medir. Solo iguala en expectativa.",
      "En un diseño intersujetos nadie llega a una condición entrenado o cansado por la anterior.|V"
    ],
    q: [
      "Se sortea, dentro de un grupo de adolescentes y otro de adultos, si una tarea de riesgo se hace a solas o ante un amigo. ¿Qué papel tiene la edad?|Variable seleccionada|Variable manipulada|Variable dependiente|La compañía es la variable manipulada. Nadie puede asignar a una persona la condición «tener 15 años».",
      "¿Qué rasgo falta al comparar la memoria de jóvenes y mayores en una sala insonorizada?|Manipular la variable que se estudia|Controlar el ruido y las instrucciones|Medir la VD igual en los dos grupos|El control puede ser alto, pero la edad solo se selecciona. Sin manipulación ni sorteo no es un experimento.",
      "Un equipo elige al azar a 200 personas del censo y deja que cada una escoja entre dos programas. ¿Qué tiene su estudio?|Selección aleatoria, pero no asignación|Asignación aleatoria, pero no selección|Selección y asignación aleatorias|Elegir al azar la muestra ayuda a generalizar. Al dejar que cada persona escoja programa, falta la asignación aleatoria.",
      "Un estudio sortea a sus participantes entre tres dosis de café y analiza una sola medida de atención. ¿Cómo se clasifica?|Unifactorial, univariado, intersujetos|Factorial, univariado, intersujetos|Unifactorial, multivariado, intrasujeto|Hay una sola VI con tres niveles, una sola VD y cada persona recibe una única dosis."
    ],
    inc: [
      "Sobre la asignación aleatoria|Garantiza grupos idénticos en cada muestra|Reparte también las variables no medidas|Puede aplicarse al orden de las condiciones|Iguala en expectativa. En una muestra concreta, sobre todo si es pequeña, pueden quedar diferencias por azar."
    ],
    seq: [],
    cls: [
      "Tipo de estudio|Experimento: sortear quién repasa con tarjetas y quién relee; sortear si la tarea se hace a solas o ante un amigo|Cuasiexperimento: programa nuevo en un instituto y no en otro; intervención en una clase ya formada|Sin manipulación: comparar a jóvenes y mayores; comparar a adolescentes y adultos"
    ] },
  { t: "De dos grupos a varios",
    tip: "El diseño de solo postest evita la sensibilización, pero oculta el punto de partida. El pretest-postest con control gana precisión y permite estudiar los abandonos. Con tres o más niveles de la VI se puede detectar una curvatura, imposible de ver con dos. En un pre-post aleatorizado suele preferirse el ANCOVA del postest con el pretest como covariable, nunca comparar dos valores p intragrupo.",
    v: [
      "R=Símbolo que en los diagramas indica asignación aleatoria",
      "NR=Símbolo de los grupos formados sin sorteo",
      "Diseño de solo postest=Se sortea, se trata a un grupo y se mide a todos una única vez, al final",
      "Pretest-postest con control=Añade una medida previa que aporta precisión y describe a quienes abandonan",
      "Diseño multigrupo=Tres o más condiciones de una VI, útil para ver la forma de la relación",
      "Sensibilización=Efecto del pretest que da pistas o prepara para el tratamiento",
      "t de Welch=Prueba usada por defecto para comparar dos grupos independientes",
      "ANCOVA=Compara los postests de los grupos ajustando por el pretest como covariable"
    ],
    g: [
      "Para poder detectar una curvatura entre VI y VD hacen falta al menos ___ niveles.|tres|dos|cinco",
      "En los diagramas de diseño, cada línea representa un ___.|grupo|momento|factor",
      "En el pre-post aleatorizado, el pretest entra en el ANCOVA como ___.|covariable|factor fijo|VD adicional",
      "Frente al solo postest, el pretest-postest tiene como riesgo la posible ___.|sensibilización|regresión|autocorrelación",
      "Loftus y Palmer (1974) usaron un diseño multigrupo en el que variaba el ___ de una pregunta sobre un choque.|verbo|orden|sujeto"
    ],
    tf: [
      "Un p menor que 0,05 en el grupo tratado y mayor en el control demuestra que el tratamiento es mejor.|F|Eso no compara los grupos. Hace falta un único contraste directo entre ambos.",
      "El ANCOVA requiere una relación lineal entre covariable y VD y pendientes similares en los grupos.|V",
      "En un ensayo aleatorizado hay que comprobar con una prueba t que los grupos son iguales en el pretest.|F|Es superflua: si el sorteo se hizo bien, toda diferencia inicial es azar, y p alto no demuestra igualdad.",
      "Sin medida previa resulta más difícil saber quiénes se han ido cuando hay abandonos.|V"
    ],
    q: [
      "Un estudio compara 0 y 3 tazas de café y la atención resulta idéntica. ¿Qué puede concluirse sobre la forma de la relación?|Nada, hacen falta más niveles|Que es lineal y sin pendiente|Que es curvilínea con un máximo|Con una condición de 1 taza quizá se vería que mejora y luego baja. Dos puntos no muestran la forma.",
      "Un ensayo sortea a 80 personas, las mide antes y después y quiere estimar el efecto con la mayor precisión. ¿Qué análisis suele preferirse?|ANCOVA del postest con el pretest|Una t pre-post dentro de cada grupo|Una t del pretest y otra del postest|Ajustar por el pretest compara los grupos y gana precisión (Vickers y Altman, 2001).",
      "¿Qué ventaja tiene el diseño de dos grupos con solo postest sobre el pretest-postest?|Nadie llega sensibilizado por una medida|Se conoce mejor el punto de partida|Se describe mejor a quienes abandonan|Al no haber medida previa no puede haber efecto del pretest. A cambio, no se ve la situación inicial.",
      "Ante las diferencias iniciales de un ensayo aleatorizado, ¿qué es lo más recomendable?|Fijar antes covariables y ajustar por ellas|Repetir el sorteo hasta obtener un p alto|Excluir a quienes tengan un pretest extremo|Lo útil es describir los grupos, fijar de antemano las covariables importantes y ajustar por ellas."
    ],
    inc: [
      "Sobre los diseños de dos y de varios grupos|Con dos niveles se demuestra que la relación es lineal|El pretest permite ver cuánto cambia cada persona|Un diseño multigrupo exige más participantes|Por dos puntos pasa una recta, pero también infinitas curvas: dos niveles solo muestran si hay diferencia."
    ],
    seq: [],
    cls: [
      "Diseño aleatorizado de dos grupos|Solo postest: no hay efecto del pretest; se desconoce el punto de partida; cuesta saber quién abandona|Pretest-postest: muestra el cambio de cada persona; puede sensibilizar; describe a quienes abandonan"
    ] },
  { t: "Con qué se compara el tratamiento",
    tip: "«Funciona» significa siempre «funciona mejor que algo», y ese algo es el grupo de control. Superar a una lista de espera deja abiertas muchas explicaciones, y un control activo solo iguala las expectativas si los participantes creen en él. No hallar diferencias no prueba la equivalencia: para eso hay ensayos con un margen fijado antes de ver los datos.",
    v: [
      "Lista de espera=Control que recibe la intervención al final del estudio",
      "Tratamiento habitual=Control que pregunta si se mejora lo que el servicio ya ofrece",
      "Placebo=Condición sin el componente activo específico que se evalúa",
      "Control activo=Otra intervención creíble, de duración y formato parecidos",
      "Desmantelamiento=Compara el programa completo con versiones a las que les falta un componente",
      "Ensayo de superioridad=Busca saber si un tratamiento es mejor que otro",
      "Ensayo de equivalencia=Busca saber si la diferencia es despreciable en los dos sentidos",
      "Ensayo de no inferioridad=Busca saber si un tratamiento no es peor que otro más allá de un margen"
    ],
    g: [
      "Para saber qué pieza de un programa es necesaria se usa un diseño de ___.|desmantelamiento|equivalencia|lista de espera",
      "Un control activo solo iguala las ___ si los participantes creen que les ayudará tanto como la intervención.|expectativas|varianzas|capacidades",
      "En un ensayo de no inferioridad, el margen se fija ___ ver los datos.|antes de|después de|al",
      "En psicoterapia rara vez se puede cegar a quien ___.|trata|evalúa|analiza",
      "En el metaanálisis en red de Furukawa et al. (2014), hubo más respuesta sin tratamiento que con ___.|lista de espera|placebo|control activo"
    ],
    tf: [
      "Un placebo es, por definición, una condición que no produce ningún cambio.|F|Carece del componente activo específico que se evalúa, pero puede producir cambios.",
      "Conviene medir las expectativas de los participantes aunque el control se llame «activo».|V",
      "Si un programa y un control activo no difieren con p mayor que 0,05, queda probado que son equivalentes.|F|No hallar diferencias no prueba la igualdad. Para eso hay ensayos de equivalencia con un margen previo.",
      "Cuánto exagera los resultados la falta de ciego es un asunto debatido, con metaanálisis que discrepan.|V"
    ],
    q: [
      "Se sortea a 120 personas entre un programa, un grupo de conversación de igual duración y una lista de espera. El programa supera solo a la espera. ¿Qué es prudente concluir?|Que es mejor participar que esperar|Que sus técnicas específicas son eficaces|Que programa y conversación equivalen|No queda demostrado que las técnicas específicas aporten algo, ni tampoco que ambas opciones sean equivalentes.",
      "Un centro de salud quiere saber si una terapia nueva mejora lo que ya ofrece. ¿Qué control responde mejor a su pregunta?|El tratamiento habitual|La lista de espera|El grupo sin tratamiento|Es una pregunta muy útil para un servicio de salud, siempre que se describa en qué consiste lo habitual.",
      "¿Por qué la lista de espera podría hacer parecer mejor el tratamiento de lo que es?|Quien espera puede aplazar sus intentos de mejorar|Quien espera recibe atención y contacto extra|Quien espera conoce peor las medidas usadas|Es un debate abierto: el resultado de Furukawa et al. (2014) no resistió bien los ajustes por sesgo.",
      "¿Qué permite saber un control de placebo o atención?|Si hay algo más que contacto y expectativa|Si la intervención es mejor que no hacer nada|Si un componente del programa es necesario|Iguala la atención y la expectativa. La necesidad de una pieza se estudia con el desmantelamiento."
    ],
    inc: [
      "Sobre los grupos de control|La lista de espera descarta el efecto de la atención|El tratamiento habitual debe describirse con detalle|El desmantelamiento retira componentes del programa|Superar a una lista de espera deja abiertas muchas explicaciones, como la atención, el contacto o la expectativa."
    ],
    seq: [],
    cls: [
      "Tipo de control|Lista de espera: recibe la intervención al final; pregunta si es mejor que esperar|Placebo o atención: carece del componente activo específico; iguala el contacto y la atención|Desmantelamiento: usa versiones incompletas del programa; pregunta qué pieza es necesaria"
    ] },
  { t: "Bloques, pares y cuadrados",
    tip: "Con muestras pequeñas o heterogéneas conviene ayudar al azar. Los bloques reúnen a personas parecidas en una variable relacionada con la VD y sortean dentro de cada uno, y los pares son su caso extremo. El cuadrado latino bloquea dos variables extrañas con muchas menos celdas, pero supone que no hay interacciones. Emparejar grupos ya formados no equivale a sortear.",
    v: [
      "Bloques al azar=Conjuntos homogéneos en una VE, con sorteo de condiciones dentro de cada uno",
      "Bloque completo=El que contiene todas las condiciones del estudio",
      "Bloque incompleto=El que solo da cabida a algunas condiciones",
      "Pares apareados=Dos personas muy semejantes, cada una sorteada a una condición distinta",
      "Cuadrado latino=Bloquea dos VE, con cada tratamiento una vez por fila y por columna",
      "Cuadrado grecolatino=Permite bloquear una tercera variable extraña, con supuestos aún más exigentes",
      "Variable de bloqueo=Debe estar muy relacionada con la VD para reducir el error",
      "Bandura, Ross y Ross=Equipararon a los niños según su agresividad previa (1961)"
    ],
    g: [
      "Un cuadrado latino con cinco tratamientos necesita ___ celdas.|25|10|125",
      "El cuadrado latino supone que los tratamientos y las variables bloqueadas no ___.|interactúan|correlacionan|varían",
      "Las puntuaciones de los pares apareados se analizan como medidas ___.|relacionadas|independientes|ordinales",
      "La variable de bloqueo reparte su influencia entre condiciones y separa su varianza de la ___.|de error|total|del efecto",
      "Con una muestra grande y sin una VE destacada, lo razonable es formar grupos ___.|al azar|por pares|por bloques"
    ],
    tf: [
      "Emparejar a personas de dos grupos ya formados convierte el estudio en un experimento.|F|Solo iguala lo que se ha medido. Para que sea un experimento hay que emparejar y después sortear.",
      "En el análisis de un diseño por bloques, el bloque debe entrar como un factor más.|V",
      "El cuadrado latino es el diseño indicado para estimar la interacción entre las variables bloqueadas y el tratamiento.|F|Ahorra celdas precisamente porque supone que esas interacciones no existen.",
      "Si un miembro de un par apareado abandona, la pareja queda incompleta.|V"
    ],
    q: [
      "Un equipo prueba cuatro métodos de estudio y quiere controlar la franja horaria (cuatro) y la sala (cuatro) sin cruzarlo todo. ¿Qué diseño le conviene?|Un cuadrado latino|Unos bloques al azar|Unos pares apareados|Bloquea dos variables extrañas con los mismos niveles que la VI y pasa de 64 celdas a 16.",
      "En un estudio sobre ansiedad con 24 personas muy distintas, ¿qué variable de bloqueo sería la más útil?|La ansiedad previa|El color de ojos|La fecha de registro|La variable de bloqueo debe estar muy relacionada con la VD. Si no lo está, añade trabajo sin reducir el error.",
      "Un método de estudio solo funciona por la mañana y el equipo usó un cuadrado latino con franja y sala. ¿Qué problema tiene?|No puede separar bien ese efecto|Necesita las 64 celdas para analizar|Pierde el control de la sala usada|El cuadrado exige suponer que método, franja y sala no interactúan, y aquí método y franja sí lo hacen.",
      "¿Qué inconveniente tienen los pares apareados frente al sorteo simple?|Se descartan los casos sin pareja|Se pierde la asignación aleatoria|Se reduce la potencia del contraste|El sorteo se hace dentro del par. Pueden aumentar la potencia en muestras pequeñas, pero se pierden casos."
    ],
    inc: [
      "Sobre los diseños por bloques|Cualquier variable de bloqueo reduce el error|Las condiciones se sortean dentro del bloque|Los pares son el caso extremo del bloque|Solo ayuda una variable muy relacionada con la VD. Bloquear por el color de ojos no reduce el error en ansiedad."
    ],
    seq: [
      "Aplicar un diseño de pares apareados|Medir una variable muy relacionada con la VD>Unir a las dos personas más semejantes en ella>Sortear qué miembro del par recibe cada condición>Aplicar las condiciones y medir la VD>Analizar las puntuaciones como medidas relacionadas"
    ],
    cls: [
      "Técnica adecuada según la situación|Bloques al azar: una VE importante y medible; varias personas parecidas por bloque|Pares apareados: muestra muy pequeña y heterogénea; dos personas muy semejantes|Cuadrado latino: dos VE con tantos niveles como la VI; sin interacción previsible"
    ] }
] },
{ n: 10, t: "Cada persona, su propio control", cap: 4, pir: "alta", mods: [
  { t: "Ventajas y costes de repetir",
    tip: "En el diseño intrasujeto cada participante pasa por todas las condiciones y el azar reparte órdenes, no personas. Controla las diferencias individuales estables, gana potencia y necesita menos participantes. A cambio aparecen práctica, fatiga, arrastre, demanda y abandono. Conviene descartarlo si una condición produce un cambio irreversible o revela la hipótesis.",
    v: [
      "Diseño intrasujeto=Cada participante pasa por todas las condiciones y se compara consigo mismo",
      "Tarea de Stroop=Nombrar el color de la tinta cuando la palabra coincide o no con él",
      "Potencia del intrasujeto=Crece porque las diferencias entre personas salen del término de error",
      "Cambio irreversible=Motivo para descartar las medidas repetidas, como haber aprendido una regla",
      "Demanda=Al ver las dos condiciones, la persona adivina qué se espera de ella",
      "Rasgos estables=Edad, capacidad o personalidad, iguales en todas las condiciones",
      "Estados=Lo que puede variar entre sesiones, como haber dormido mal",
      "Murre (2021)=Réplica con 16 buceadores que no halló la ventaja del mismo lugar"
    ],
    g: [
      "El diseño intrasujeto controla las diferencias individuales ___.|estables|momentáneas|de estado",
      "Con una desviación típica de 10 y una correlación de 0,80 entre medidas, la varianza de la diferencia es de ___.|40|200|80",
      "En un intrasujeto, el azar reparte entre las personas los ___.|órdenes|grupos|niveles de la VD",
      "Cuando se estudia cómo mejora una habilidad en veinte ensayos, la práctica es ___.|el objeto de estudio|una variable extraña|un efecto de arrastre",
      "Godden y Baddeley (1975) compararon el recuerdo en el mismo lugar de estudio o en otro con ___.|buceadores|pilotos|músicos"
    ],
    tf: [
      "La correlación entre las medidas de una misma persona es un defecto que resta potencia al diseño.|F|Suele ser una ayuda: cuanto mayor es, menor es la varianza de las diferencias y más destaca el efecto.",
      "El diseño intrasujeto iguala los rasgos estables de las personas, pero no sus estados.|V",
      "Como cada persona es su propio control, unos pocos participantes bastan para un resultado firme.|F|Ahorra participantes, pero no elimina la incertidumbre. Hacen falta muestras mayores y réplicas.",
      "Analizar medidas repetidas como si vinieran de personas distintas es un error.|V"
    ],
    q: [
      "Un equipo quiere comparar el recuerdo con una regla mnemotécnica recién enseñada y sin ella. ¿Por qué no le conviene un diseño intrasujeto con los dos órdenes?|Lo aprendido no se puede deshacer|Las medidas estarían correlacionadas|Las personas tendrían distinta edad|Quien ha aprendido la regla no puede volver a no conocerla: el cambio es irreversible.",
      "¿Por qué el diseño intrasujeto suele ser más potente que el intersujetos?|Saca del error las diferencias entre personas|Elimina los efectos de práctica y de fatiga|Hace independientes las medidas repetidas|La práctica y la fatiga siguen presentes, y las medidas repetidas están relacionadas.",
      "Supongamos una desviación típica de 10 en dos condiciones y una correlación de 0,50. ¿Cuál es la varianza de las diferencias?|100|200|50|2 × 100 × (1 − 0,50) da 100. Sin correlación sería de 200.",
      "Una participante ve las dos versiones de un anuncio, adivina la hipótesis y responde lo que cree que se espera. ¿Qué coste del diseño es?|Demanda|Arrastre|Fatiga|Pasar por todas las condiciones puede revelar la hipótesis. Es uno de los motivos para descartar el diseño."
    ],
    inc: [
      "Sobre el diseño intrasujeto|Necesita más participantes que el intersujetos|Es útil cuando la población es escasa|No sirve para comparar países de nacimiento|Necesita menos: cada persona aporta datos en todas las condiciones y las diferencias entre personas salen del error."
    ],
    seq: [],
    cls: [
      "Diseño intrasujeto|Ventajas: control de diferencias estables; más potencia; menos participantes|Costes: práctica; fatiga; arrastre; demanda"
    ] },
  { t: "Orden, práctica y arrastre",
    tip: "Los efectos de orden dependen de la posición, sea cual sea la condición: la práctica mejora las últimas y la fatiga las empeora. El arrastre depende de qué condición vino antes, y puede ser simétrico o asimétrico. Usar los dos órdenes reparte los efectos de posición, pero un arrastre asimétrico sigue sesgando la comparación.",
    v: [
      "Efecto de orden=Cambio debido al lugar que ocupa una condición en la secuencia",
      "Práctica=Mejora de las posiciones finales por conocer ya la tarea",
      "Fatiga=Empeoramiento de las posiciones finales por cansancio",
      "Arrastre=Influencia de una condición sobre la siguiente porque su efecto aún persiste",
      "Arrastre simétrico=A afecta a B tanto como B a A",
      "Arrastre asimétrico=A afecta a B en distinta medida que B a A",
      "Tarea neutra=Actividad intercalada que ayuda a borrar la estrategia o el estado previos",
      "Análisis por orden=Compara la diferencia entre A y B según cuál se presentó primero"
    ],
    g: [
      "El arrastre depende de qué ___ vino antes.|condición|posición|persona",
      "Si la segunda posición suma 2 puntos y se usan los órdenes AB y BA, el sesgo se ___ entre las condiciones.|reparte|elimina|duplica",
      "Ante un cambio duradero, la salida más segura es pasar a un diseño ___.|entre grupos|con pausas|con tarea neutra",
      "Comparar solo la primera condición de cada persona evita el arrastre, pero resta ___.|potencia|independencia|aleatoriedad",
      "Quien aprende imágenes mentales y luego las usa en la condición de repetir produce un arrastre ___.|asimétrico|simétrico|lineal"
    ],
    tf: [
      "Usar los órdenes AB y BA corrige también un arrastre que solo va de A a B.|F|Solo reparte los efectos de posición. Con arrastre asimétrico las medias siguen sesgadas.",
      "La fatiga y el aburrimiento empeoran las condiciones presentadas al final.|V",
      "El efecto de práctica depende de qué condición concreta se haya presentado antes.|F|Depende de la posición, sea cual sea la condición. Lo que depende de la condición previa es el arrastre.",
      "No hay una regla general sobre cuánta pausa basta para dar por terminado un arrastre.|V"
    ],
    q: [
      "A y B valen 10 puntos, pero A añade 4 a B cuando va delante y B no altera A. Si se promedian los dos órdenes, ¿qué medias se obtienen?|10 en A y 12 en B|12 en A y 12 en B|10 en A y 14 en B|B vale 14 tras A y 10 cuando va primero, con media de 12. Parece mejor sin serlo.",
      "En un estudio con cafeína, la dosis de la primera sesión sigue activa en la segunda. ¿Qué efecto es?|Arrastre|Práctica|Maduración|El efecto de una condición persiste sobre la siguiente. Una pausa suficiente ayudaría a evitarlo.",
      "Un equipo ya ha recogido los datos en los órdenes AB y BA y sospecha un arrastre asimétrico. ¿Qué comparación está libre de él?|La de la primera condición de cada persona|La de las medias de los dos órdenes juntos|La de la segunda condición de cada persona|Equivale a un diseño entre grupos, sin nada que arrastrar, aunque con menos potencia. Promediar los órdenes no lo corrige.",
      "Dos condiciones valen 10 y la segunda posición suma 2. Al promediar los órdenes AB y BA, ¿qué ocurre?|Ambas medias suben a 11|Ambas medias quedan en 10|B supera a A en 2 puntos|El sesgo se reparte por igual. Las medias suben, pero la diferencia entre condiciones queda limpia."
    ],
    inc: [
      "Sobre los efectos de orden y de arrastre|El arrastre depende solo de la posición ocupada|La práctica puede beneficiar a cualquier condición|Separar las condiciones puede reducir el arrastre|La posición explica la práctica y la fatiga. El arrastre depende de qué condición se presentó antes."
    ],
    seq: [],
    cls: [
      "Tipo de efecto|De posición: práctica; fatiga; aburrimiento; pérdida de motivación|De arrastre: fármaco aún no eliminado; estado de ánimo que perdura; estrategia que se sigue usando"
    ] },
  { t: "Contrabalancear",
    tip: "Contrabalancear organiza los órdenes para que ninguna condición salga favorecida por su posición: reparte la práctica y la fatiga, no las elimina. ABBA lo hace en cada persona y supone un efecto lineal. El completo usa K! órdenes, y el incompleto, solo una parte, al azar o en cuadrado latino. El cuadrado equilibrado añade la precedencia inmediata, pero ninguna técnica arregla el arrastre asimétrico.",
    v: [
      "Contrabalanceo=Organización de los órdenes para repartir por igual los efectos de posición",
      "ABBA=Orden directo e inverso en la misma persona, que compensa un efecto lineal",
      "Contrabalanceo completo=Usa todos los órdenes posibles, K! en total",
      "Contrabalanceo incompleto=Usa solo una parte de los órdenes, al azar o en cuadrado latino",
      "Cuadrado latino simple=Cada condición ocupa una vez cada posición, sin asegurar la precedencia",
      "Cuadrado de Williams=Cada condición sigue una vez a cada una de las otras",
      "Efecto lineal=El que crece lo mismo en cada paso de la secuencia",
      "Precedencia=Qué condición va justo delante de otra"
    ],
    g: [
      "Con cuatro condiciones, el contrabalanceo completo exige ___ órdenes.|24|16|4",
      "La secuencia ABBA solo compensa bien un efecto de orden ___.|lineal|asimétrico|irregular",
      "Con un número ___ de condiciones suelen hacer falta dos cuadrados equilibrados.|impar|par|elevado",
      "El número de participantes debería ser ___ del número de órdenes.|múltiplo|divisor|la mitad",
      "Con cuatro condiciones, el cuadrado latino equilibrado usa ___ órdenes.|4|12|24"
    ],
    tf: [
      "El contrabalanceo elimina los efectos de práctica y de fatiga en cada persona.|F|No los elimina: los reparte entre las condiciones para que ninguna salga favorecida por su posición.",
      "En las secuencias ABCD, BCDA, CDAB y DABC, la condición B va justo detrás de A en tres de los cuatro órdenes.|V",
      "El cuadrado latino equilibrado corrige el arrastre aunque sea asimétrico.|F|Equilibra la precedencia inmediata, pero si A influye en B y B no en A la comparación sigue sesgada.",
      "Conviene registrar el orden de cada participante para poder incluirlo como factor en el análisis.|V"
    ],
    q: [
      "Un equipo tiene cinco condiciones y quiere usar todos los órdenes posibles. ¿Cuántos necesita?|120|25|24|Son 5!, es decir, 5 × 4 × 3 × 2 × 1. A partir de cuatro condiciones suele resultar poco práctico.",
      "A y B valen 10 y la secuencia ABBA da 10, 14, 15 y 15. ¿Qué ha ocurrido?|La práctica no era lineal y B sale mejor|La práctica era lineal y se ha compensado|El arrastre era simétrico y A sale mejor|A queda en 12,5 y B en 14,5. La mejora se concentró al principio y la compensación falló.",
      "Se van a usar los cuatro órdenes de un cuadrado latino. ¿Qué número de participantes conviene?|24|22|30|Conviene un múltiplo del número de órdenes, para que cada uno lo siga el mismo número de personas.",
      "¿Qué añade el cuadrado latino equilibrado al simple?|La precedencia inmediata|La posición en la serie|El ajuste no lineal|Ocupar una vez cada posición es propio de cualquier cuadrado latino. El de Williams equilibra quién sigue a quién."
    ],
    inc: [
      "Sobre el contrabalanceo|Se aplica en los diseños intersujetos|Con tres condiciones hay seis órdenes posibles|El aleatorio puede desequilibrarse con pocas personas|Organiza los órdenes en que cada persona pasa por las condiciones, así que es propio de los diseños intrasujeto."
    ],
    seq: [],
    cls: [
      "Técnica de contrabalanceo|Intrasujeto: ABBA; ABCCBA|Intragrupo completo: los 6 órdenes de tres condiciones; los 24 órdenes de cuatro condiciones|Intragrupo incompleto: un orden al azar por persona; cuadrado latino; cuadrado de Williams"
    ] },
  { t: "Esfericidad y análisis",
    tip: "Con dos condiciones se usa la t relacionada, con tres o más el ANOVA de medidas repetidas y con datos incompletos un modelo mixto. La esfericidad es la igualdad de las varianzas de las diferencias entre todos los pares de condiciones, no la independencia de las medidas. Con dos condiciones se cumple siempre. Si falla y no se corrige, la F da más falsos positivos.",
    v: [
      "Esfericidad=Igualdad de las varianzas de las diferencias entre todos los pares de condiciones",
      "t relacionada=Analiza la diferencia de cada persona entre dos condiciones",
      "ANOVA de medidas repetidas=Análisis habitual de un factor intrasujeto con tres o más condiciones",
      "Greenhouse-Geisser=Corrección más conservadora de los grados de libertad",
      "Huynh-Feldt=Corrección algo menos conservadora de los grados de libertad",
      "Enfoque multivariado=No requiere esfericidad, pero se resiente con muestras pequeñas",
      "Modelo mixto=Aprovecha los datos de quienes faltaron a alguna sesión",
      "Contrastes planificados=Indican qué condiciones difieren tras un resultado global"
    ],
    g: [
      "En la t relacionada, la normalidad se refiere a las ___.|diferencias|puntuaciones originales|medias de grupo",
      "Con las condiciones A, B y C hay ___ columnas de diferencias.|tres|dos|seis",
      "Si la esfericidad falla y no se corrige, la prueba F da más ___ de los previstos.|falsos positivos|falsos negativos|datos perdidos",
      "Las correcciones de Greenhouse-Geisser y Huynh-Feldt reducen los ___.|grados de libertad|tamaños del efecto|errores de medida",
      "La esfericidad compara varianzas de ___ entre condiciones.|diferencias|medias|errores"
    ],
    tf: [
      "La esfericidad exige que las medidas repetidas sean independientes entre sí.|F|Al contrario, se espera que correlacionen. Exige iguales varianzas de las diferencias entre pares.",
      "Con solo dos condiciones intrasujeto, la esfericidad se cumple siempre.|V",
      "La esfericidad es otro nombre de la homogeneidad de varianzas entre grupos.|F|La homogeneidad se aplica a diseños con personas distintas. La esfericidad, a diferencias entre condiciones.",
      "Qué análisis conviene cuando la esfericidad es dudosa sigue siendo objeto de debate.|V"
    ],
    q: [
      "En un estudio con tres condiciones, las varianzas de A − B, A − C y B − C son 6, 25 y 18. ¿Qué indica?|Que la esfericidad es dudosa|Que las medidas son independientes|Que las medias de A y C difieren|Las varianzas de las diferencias son muy distintas. Valores como 12, 13 y 12 serían compatibles con la esfericidad.",
      "Varios participantes faltaron a una de las cuatro sesiones. ¿Qué análisis aprovecha mejor sus datos?|Un modelo mixto|Una t relacionada|Un ANOVA intersujetos|Los modelos mixtos admiten datos incompletos y distintas estructuras de relación entre medidas.",
      "El ANOVA de medidas repetidas con cuatro condiciones es significativo. ¿Qué se puede afirmar?|Que no todas las condiciones son iguales|Que todas las condiciones difieren entre sí|Que la primera y la última son distintas|Para saber cuáles difieren hacen falta contrastes planificados o comparaciones por pares con corrección.",
      "¿Cuándo es más probable que falle la esfericidad?|Con medidas tomadas en momentos sucesivos|Con un factor de solo dos condiciones|Con medidas que correlacionan por igual|Las medidas cercanas se parecen más que las alejadas, y la diferencia entre la primera y la última varía más."
    ],
    inc: [
      "Sobre las correcciones de la esfericidad|Aumentan los grados de libertad de la F|Greenhouse-Geisser es la más conservadora|Son una alternativa al enfoque multivariado|Los reducen, y así compensan el exceso de falsos positivos que da la F cuando la esfericidad falla."
    ],
    seq: [],
    cls: [
      "Análisis habitual|t relacionada: un factor intrasujeto con dos condiciones; una sola columna de diferencias|ANOVA de medidas repetidas: un factor intrasujeto con cuatro condiciones; añade el supuesto de esfericidad|Modelo mixto: datos incompletos; estructuras complejas"
    ] }
] },
{ n: 11, t: "Varios factores a la vez", cap: 4, pir: "alta", mods: [
  { t: "Efectos principales y simples",
    tip: "Un diseño factorial estudia dos o más factores a la vez, y el producto de sus niveles da el número de condiciones. El efecto principal es el efecto medio de un factor y se lee en los márgenes de la tabla. El efecto simple es el de un factor en un solo nivel del otro y se lee dentro. Si los simples difieren, el principal puede no describir ninguna situación real.",
    v: [
      "Diseño factorial=Estudia dos o más factores y sus combinaciones en el mismo experimento",
      "Factor=Nombre que recibe cada VI de este tipo de diseños",
      "Efecto principal=Efecto medio de una VI, promediando los niveles de las demás",
      "Efecto simple=Efecto de una VI en un solo nivel de otra",
      "2 × 3=Dos factores, de dos y tres niveles, y seis condiciones",
      "2 × 2 × 2=Tres factores y ocho condiciones",
      "Medias marginales=Valores de la tabla en los que se lee el efecto medio",
      "Factorial intrasujeto=Cada persona pasa por todas las celdas"
    ],
    g: [
      "Un diseño 3 × 2 × 2 tiene ___ condiciones.|12|7|8",
      "El efecto principal se lee en los ___ de la tabla de medias.|márgenes|cruces|extremos",
      "Un 2 × 2 intersujetos con 20 personas por celda necesita ___ participantes.|80|40|20",
      "En la notación 2 × 4, cada cifra indica los ___ de un factor.|niveles|grupos|sujetos",
      "Si el sorteo solo afecta al tratamiento, no hay base causal para concluir sobre la ___ de los participantes.|edad|respuesta|mejoría"
    ],
    tf: [
      "Un diseño 2 × 3 tiene dos niveles y tres factores.|F|Hay dos cifras, luego dos factores: el primero con dos niveles y el segundo con tres.",
      "Si los efectos simples de un factor coinciden, su efecto principal los resume bien.|V",
      "Si un tratamiento funciona mejor en mayores que en jóvenes, queda probado que la edad es la causa.|F|La edad no se sortea: los grupos de edad difieren también en otras cosas.",
      "Un diseño factorial permite saber si el efecto de un factor depende del otro.|V"
    ],
    q: [
      "Las palabras recordadas son 10 y 14 con ruido, y 12 y 16 en silencio, releyendo y con autopreguntas. ¿Cuál es el efecto principal del modo de estudio?|4|2|6|Las medias marginales son 11 y 15. El efecto principal del ambiente es 2.",
      "En un 2 × 2 (releer o autopreguntas, con ruido o en silencio), ¿qué es la diferencia entre los dos modos de estudio calculada solo en silencio?|Un efecto simple|Un efecto principal|Una interacción|Es el efecto del modo de estudio en un solo nivel del ambiente. El principal promedia los dos niveles.",
      "Un equipo planea un 2 × 4 intrasujeto con 15 observaciones por celda. ¿Cuántos participantes necesita?|15|120|30|Cada persona pasa por las ocho celdas. Si fuera intersujetos, harían falta 8 × 15, es decir, 120.",
      "¿Qué ventaja tiene un factorial sobre un experimento separado por factor?|Informa sobre las interacciones|Simplifica las conclusiones finales|Reduce el número de condiciones|Además es más eficiente. A cambio, el número de celdas se multiplica y las interacciones de orden alto son difíciles de explicar."
    ],
    inc: [
      "Sobre los efectos en un factorial|El efecto simple promedia los niveles del otro factor|El efecto principal se lee en las medias marginales|Los efectos simples pueden diferir entre sí|Promediar los niveles del otro factor es lo propio del efecto principal. El simple se calcula en un solo nivel."
    ],
    seq: [],
    cls: [
      "Tipo de efecto|Principal: promedia los niveles del otro factor; se lee en los márgenes; es un efecto medio|Simple: se calcula en un solo nivel del otro factor; se lee dentro de la tabla"
    ] },
  { t: "Cuando un efecto depende de otro",
    tip: "Hay interacción cuando el efecto de un factor cambia según el nivel del otro: una diferencia de diferencias. En la ordinal se conserva el orden de las condiciones, y en la cruzada se invierte, por lo que los efectos principales pueden ser nulos aunque el factor importe. Se examina primero y debe contrastarse de forma directa. Los efectos techo y suelo pueden crearla u ocultarla.",
    v: [
      "Interacción=El efecto de una VI cambia según el nivel de otra",
      "Diferencia de diferencias=Resta de dos efectos simples en un 2 × 2",
      "Interacción ordinal=El efecto es mayor en un nivel que en otro, pero se conserva el orden",
      "Interacción cruzada=El orden de las condiciones se invierte según el nivel del otro factor",
      "Líneas paralelas=Aspecto del gráfico cuando la diferencia entre efectos simples es cero",
      "Efecto techo=El máximo de la escala impide mostrar toda la mejora",
      "Efecto suelo=El mínimo de la escala impide mostrar el empeoramiento",
      "Interacción triple=La relación entre dos factores cambia según el nivel de un tercero"
    ],
    g: [
      "Las interacciones que pueden desaparecer al transformar la escala son las ___.|ordinales|cruzadas|triples",
      "Si hay interacción, se describen los efectos ___.|simples|principales|marginales",
      "Detectar una interacción suele exigir ___ muestra que detectar un efecto principal.|más|menos|la misma",
      "Si un factor suma 6 en b1 y resta 6 en b2, su efecto principal es ___.|0|12|6",
      "Cuando quien ya puntúa alto no puede mostrar toda su mejora, hay un efecto ___.|techo|suelo|halo"
    ],
    tf: [
      "Si los efectos principales son nulos, los factores no influyen en la VD.|F|En una interacción cruzada pueden ser nulos y el factor importar mucho, con efectos opuestos en cada nivel.",
      "Una transformación que respete el orden no puede deshacer un cruce real.|V",
      "Si el tratamiento es significativo en mujeres y no en hombres, su efecto difiere según el sexo.|F|Los efectos pueden ser casi iguales y quedar a ambos lados de 0,05. Hay que contrastar la interacción.",
      "Que las líneas de un gráfico muestral no sean paralelas no basta para afirmar que hay interacción.|V"
    ],
    q: [
      "El vídeo mejora al texto en 6 puntos al montar un mueble y lo empeora en 6 al memorizar definiciones. ¿Cómo se interpreta?|El mejor formato depende de la tarea|El formato no influye en el aprendizaje|El vídeo conviene más en promedio|Es una interacción cruzada: el efecto principal del formato es 0, pero el formato importa en cada tarea.",
      "En un 2 × 2, las medias son 6 (a1b1), 10 (a2b1), 9 (a1b2) y 19 (a2b2). ¿Qué patrón describen?|Interacción ordinal|Interacción cruzada|Ausencia de interacción|Los efectos simples de A son 4 y 10, ambos positivos. La diferencia de diferencias es 6.",
      "Una prueba acaba en 20. Un método sube de 10 a 16 en un grupo y de 17 a 20 en otro que ya puntuaba alto. ¿Qué explicación hay que valorar?|Un efecto techo de la prueba|Un efecto suelo de la prueba|Un arrastre entre los grupos|El máximo puede haber recortado la mejora del segundo grupo y creado una interacción que no existe.",
      "¿Qué hallaron Nieuwenhuis et al. (2011) al revisar artículos de neurociencia?|Cerca de la mitad comparaba mal los efectos|Casi todos comparaban bien los dos efectos|Casi ninguno comparaba bien los dos efectos|Entre los que hacían esta comparación, 78 usaron el procedimiento correcto y 79, el incorrecto."
    ],
    inc: [
      "Sobre la interacción|Se examina después de los efectos principales|Equivale a una diferencia de diferencias|Puede ser creada por el límite de la escala|Se examina primero. Si existe, se describen los efectos simples y los principales se leen con cautela."
    ],
    seq: [
      "Interpretar una interacción en un 2 × 2|Calcular los efectos simples>Restar un efecto simple del otro>Calcular los efectos principales>Identificar si es ordinal o cruzada>Redactar la conclusión en palabras>Contrastarla, dar su intervalo y revisar los límites de la escala"
    ],
    cls: [
      "Patrón de medias|Sin interacción: A suma 4 en b1 y 4 en b2; líneas paralelas|Interacción ordinal: A suma 2 en b1 y 8 en b2; el orden se conserva|Interacción cruzada: A suma 6 en b1 y resta 6 en b2; el orden se invierte"
    ] },
  { t: "Solomon y los diseños mixtos",
    tip: "El diseño de Solomon (1949) une el pre-post y el solo postest en cuatro grupos sorteados. Sus postests se analizan como un 2 × 2, y la interacción entre pretest y tratamiento indica sensibilización. El diseño mixto combina factores inter e intrasujeto, como grupo × tiempo, y lo que interesa es esa interacción. No debe confundirse con los métodos mixtos ni con el modelo mixto.",
    v: [
      "Diseño de Solomon=Cuatro grupos que comprueban si el pretest altera el efecto del tratamiento",
      "Interacción pretest × tratamiento=Señal de que la medida previa ha sensibilizado",
      "Diseño mixto=Combina al menos un factor intersujetos y otro intrasujeto",
      "Efecto principal del tiempo=Cambio medio de todos los grupos, que por sí solo no evalúa el programa",
      "Grupo × tiempo=Interacción que muestra si un grupo cambia más que el otro",
      "Métodos mixtos=Combinan los enfoques cualitativo y cuantitativo en un mismo estudio",
      "Modelo mixto=Análisis estadístico con efectos fijos y aleatorios",
      "Willson y Putnam (1982)=Hallaron un efecto medio del pretest de 0,22 en 32 estudios"
    ],
    g: [
      "En el diseño de Solomon, los cuatro ___ se analizan como un factorial 2 × 2.|postests|pretests|cambios",
      "Frente a un diseño de dos grupos, el de Solomon ___ los grupos.|dobla|triplica|mantiene",
      "En un diseño grupo × tiempo, el tiempo es un factor ___.|intrasujeto|intersujetos|anidado",
      "Según Willson y Putnam (1982), el efecto del pretest era mayor en medidas ___.|cognitivas|de actitud|fisiológicas",
      "Si hubo sorteo y solo hay pretest y postest, suele ser más preciso el ___.|ANCOVA|ANOVA mixto|contraste t"
    ],
    tf: [
      "Si el grupo del programa y el de control mejoran, el efecto principal del tiempo demuestra la eficacia del programa.|F|Los dos grupos mejoran. Lo que informa sobre el programa es la interacción grupo × tiempo.",
      "El diseño de Solomon junta un diseño pre-post y uno de solo postest.|V",
      "El efecto medio de 0,22 de Willson y Putnam mide la interacción entre pretest y tratamiento.|F|Describe el efecto del pretest, no si este cambia el efecto del tratamiento.",
      "Un estudio puede tener un diseño mixto sin recoger ningún dato cualitativo.|V"
    ],
    q: [
      "En un Solomon, los postests medios son 20 (pretest y tratamiento), 14 (solo pretest), 16 (solo tratamiento) y 14 (nada). Si el contraste lo confirma, ¿qué indican?|Que el pretest ha sensibilizado|Que el tratamiento no tiene efecto|Que los grupos no eran equivalentes|El tratamiento suma 6 puntos con pretest y 2 sin él: su efecto depende de haber hecho la medida previa.",
      "El programa baja el insomnio de 30 a 18 y el control, de 30 a 25. ¿Cuánto vale la interacción grupo × tiempo?|−7|−12|−5|−12 − (−5) da −7: el grupo del programa baja 7 puntos más que el control.",
      "Se sortea a 90 personas entre dos terapias y se las mide al inicio, al final y a los seis meses. ¿Qué diseño es?|Mixto, con grupo y tiempo|Factorial intersujetos|De métodos mixtos|La terapia es un factor intersujetos y el tiempo, intrasujeto. Los métodos mixtos combinan lo cualitativo y lo cuantitativo.",
      "¿Cuándo compensa el coste del diseño de Solomon?|Si se sospecha que el pretest sensibiliza|Si se teme una alta tasa de abandonos|Si no se puede sortear a los participantes|Como dobla los grupos, conviene reservarlo para cuando la sensibilización es una sospecha fundada."
    ],
    inc: [
      "Sobre el diseño de Solomon|Dos de sus grupos se forman sin asignación aleatoria|Dos de sus grupos no pasan por la medida previa|Estima por separado el efecto del pretest|Los cuatro grupos se forman por asignación aleatoria. Dos hacen el pretest y dos, no."
    ],
    seq: [],
    cls: [
      "Expresiones parecidas|Diseño mixto: factores inter e intrasujeto; grupo × tiempo|Métodos mixtos: entrevistas y cuestionarios en un estudio; enfoques cualitativo y cuantitativo|Modelo mixto: efectos fijos y aleatorios; análisis estadístico"
    ] },
  { t: "Anidar, cruzar y elegir niveles",
    tip: "Dos factores están cruzados si se combinan todos sus niveles, y uno está anidado si cada uno de sus niveles aparece en un solo nivel del otro, lo que impide estimar su interacción. Ignorar el anidamiento suele dar errores típicos demasiado pequeños y más falsos positivos. Un factor es fijo si interesan justo esos niveles, y aleatorio si son una muestra de otros posibles.",
    v: [
      "Factores cruzados=Todos los niveles de uno se combinan con todos los del otro",
      "Factor anidado=Cada uno de sus niveles aparece en un solo nivel de otro factor",
      "Diseño jerárquico=Otro nombre de los diseños con anidamiento",
      "Factor fijo=Interesan exactamente los niveles estudiados",
      "Factor aleatorio=Sus niveles son una muestra de otros posibles a los que se quiere generalizar",
      "Confusión completa=Se sacrifica siempre la misma interacción en un factorial por bloques",
      "Confusión parcial=La interacción sacrificada va cambiando entre réplicas del diseño",
      "Factorial fraccionado=Prueba solo una parte de las combinaciones, como 4 de 8"
    ],
    g: [
      "Si cada terapeuta aplica una sola terapia, la interacción terapeuta × terapia no se puede ___.|estimar|sortear|repetir",
      "Ignorar el anidamiento suele dar errores típicos demasiado ___.|pequeños|grandes|variables",
      "Si se quiere generalizar a otros terapeutas posibles, el terapeuta es un factor ___.|aleatorio|fijo|cruzado",
      "La dependencia entre alumnos de una misma aula se trata con modelos ___.|multinivel|univariados|de propensión",
      "En un factorial fraccionado, unos efectos quedan ___ con otros.|confundidos|cruzados|anidados"
    ],
    tf: [
      "Los pacientes de un mismo terapeuta son observaciones independientes si se sortearon al empezar.|F|Suelen parecerse entre sí más que dos personas cualesquiera. Hay que tener en cuenta el grupo en el análisis.",
      "Cruzar terapeutas y terapias no siempre es viable, porque pueden mezclar técnicas de ambos enfoques.|V",
      "Un factor es aleatorio cuando sus participantes se asignaron al azar.|F|Depende de la pregunta: es aleatorio si sus niveles son una muestra de otros a los que se quiere generalizar.",
      "Que no haya efecto entre 20 y 25 minutos de estudio no informa sobre lo que ocurre entre 20 y 90.|V"
    ],
    q: [
      "En un ensayo, tres psicólogas aplican solo la terapia A y otras tres, solo la B. La A da mejores resultados. ¿Qué problema hay?|Parte de la diferencia puede deberse a ellas|La interacción de ambos factores lo explica|Las seis psicólogas están contrabalanceadas|El terapeuta está anidado en la terapia: no se puede estimar su interacción ni descartar quién la aplicó.",
      "Un efecto de memoria se halla con veinte palabras concretas y se quiere generalizar a otras. ¿Cómo debe tratarse el factor «palabra»?|Como factor aleatorio|Como factor fijo|Como factor anidado|Las palabras son una muestra de otras posibles, y el efecto podría depender de esas veinte.",
      "Un estudio sortea aulas entre dos métodos y analiza a los alumnos como si fueran independientes. ¿Qué riesgo corre?|Más falsos positivos|Más falsos negativos|Más efecto suelo|Los errores típicos salen demasiado pequeños. Se resuelve con modelos multinivel o errores ajustados por grupo.",
      "¿Qué se pierde con la confusión en un factorial por bloques?|Información de una interacción|El sorteo dentro de los bloques|Un nivel del factor principal|Esa interacción queda mezclada con las diferencias entre bloques, siempre la misma o cambiando entre réplicas."
    ],
    inc: [
      "Sobre los factores cruzados y anidados|Con factores anidados se estima su interacción|Con factores cruzados se combinan todos los niveles|Conviene incluir suficientes aulas o terapeutas|Con anidamiento no se puede estimar, porque ningún nivel del factor anidado aparece en más de un nivel del otro."
    ],
    seq: [],
    cls: [
      "Relación entre factores|Cruzados: tres terapeutas aplican las terapias A y B; todos los alumnos prueban los dos métodos|Anidados: unas terapeutas aplican solo la A y otras solo la B; cada aula sigue un único método"
    ] }
] },
{ n: 12, t: "Evaluar sin asignación aleatoria", cap: 5, pir: "alta", mods: [
  { t: "El riesgo de comparar poco",
    tip: "Un cuasiexperimento introduce una intervención sin asignación aleatoria: falta el azar, no la manipulación. Los preexperimentos apenas responden a qué habría pasado sin ella. El pre-post de un solo grupo es el más engañoso, porque historia, maduración, administración de pruebas y regresión a la media pueden explicar la mejora. Esta última aparece al elegir casos extremos con una medida imperfecta.",
    v: [
      "Cuasiexperimento=Estudio con intervención, pero sin asignación aleatoria de los participantes",
      "Preexperimento=Diseño sin comparación suficiente para atribuir causas, como X O u O X O",
      "Regresión a la media=Las puntuaciones extremas tienden a acercarse al promedio al volver a medir",
      "Historia=Suceso externo que ocurre entre el pretest y el postest",
      "Maduración=Cambio propio de los participantes con el paso del tiempo",
      "Administración de pruebas=Cambio por conocer ya la escala de la primera medida",
      "Selección=Amenaza del postest con control no equivalente: los grupos ya podían diferir",
      "Scared Straight=Programa de visitas a prisiones que aumentó los delitos"
    ],
    g: [
      "En un cuasiexperimento falta el ___, no la manipulación.|azar|control|pretest",
      "Por no permitir atribuir causas, el diseño O X O se llama ___.|preexperimental|cuasiexperimental|experimental",
      "Con media 50, un grupo elegido de media 70 y una correlación de 0,70, la segunda media esperada sin intervenir es ___.|64|60|70",
      "En la notación NR X O / NR – O, el problema principal es la ___.|selección|maduración|historia",
      "El metaanálisis de Petrosino et al. (2013) halló ___ delitos entre quienes recibieron Scared Straight.|más|menos|los mismos"
    ],
    tf: [
      "En un cuasiexperimento no se introduce ni se manipula ninguna intervención.|F|Sí hay intervención. Lo que falta es la asignación aleatoria de los participantes.",
      "Los preexperimentos pueden servir para probar un procedimiento o generar hipótesis.|V",
      "Si los participantes mejoran del antes al después, el programa es eficaz.|F|También pueden explicarlo la historia, la maduración, la repetición de la prueba o la regresión a la media.",
      "La regresión a la media es esperable cuando se elige a personas por una puntuación extrema.|V"
    ],
    q: [
      "Un hospital ofrece un programa a los pacientes con peor puntuación de dolor y los mide al mes, sin grupo de control. Aunque el programa no sirva, ¿qué cabe esperar?|Una mejora por regresión a la media|Un empeoramiento por la selección|Una media igual a la del inicio|Al elegir casos extremos con una medida imperfecta, la segunda media tiende a acercarse al centro.",
      "En una escala de media 50 se elige a un grupo de media 75. La correlación entre medidas es 0,60. ¿Qué media se espera después sin intervenir?|65|75|60|50 + 0,60 × 25 da 65. La regresión a la media explicaría por sí sola 10 puntos de cambio.",
      "¿Qué ordenación orientativa va de más a menos garantías?|Discontinuidad, control no equivalente, O X O|Control no equivalente, discontinuidad, O X O|O X O, control no equivalente, discontinuidad|La discontinuidad y las series con control ofrecen más garantías. Los preexperimentos quedan al final.",
      "¿Qué enseña el caso de Scared Straight?|Sin comparación, un daño puede pasar inadvertido|Sin pretest, un efecto nulo parece un beneficio|Sin laboratorio, una prueba no tiene validez|Los jóvenes que participaron delinquieron más que los que no recibieron nada, con una odds ratio de 1,68."
    ],
    inc: [
      "Sobre los cuasiexperimentos|Todos tienen una validez interna parecida|Se usan cuando sortear no sería ético|Pueden incluir un grupo de comparación|Hay grandes diferencias entre ellos: no valen lo mismo una discontinuidad en la regresión y un control no equivalente."
    ],
    seq: [],
    cls: [
      "Amenaza en un pre-post sin control|Historia: se acaban los exámenes; ocurre un suceso externo|Maduración: los alumnos se adaptan al curso; las personas cambian con el tiempo|Regresión a la media: se eligió a quienes puntuaban más alto; la medida es imperfecta y los casos, extremos"
    ] },
  { t: "Grupos no equivalentes y cohortes",
    tip: "En el pretest-postest con grupo de control no equivalente, el pretest no iguala los grupos, pero muestra cuánto diferían en lo medido. Su patrón más convincente es el cruzado. La diferencia en diferencias resta al cambio del tratado el del control y supone tendencias paralelas. Los ajustes por covariables o propensión solo corrigen lo observado.",
    v: [
      "Control no equivalente=Grupo ya formado que puede diferir del tratado antes de empezar",
      "Selección × maduración=El grupo tratado ya mejoraba más deprisa desde antes",
      "Diferencia en diferencias=Cambio del grupo tratado menos cambio del grupo de control",
      "Tendencias paralelas=Supuesto de que, sin intervención, ambos grupos habrían cambiado lo mismo",
      "VD no equivalente=Medida que no debería cambiar con la intervención",
      "Puntuaciones de propensión=Estiman la probabilidad de recibir el tratamiento",
      "Cohortes institucionales=Compara promociones sucesivas de un mismo centro",
      "Shadish et al. (2008)=Mostraron que ajustar por buenas covariables redujo gran parte del sesgo"
    ],
    g: [
      "El tratado pasa de 20 a 29 y el control, de 18 a 22. La diferencia en diferencias es de ___ puntos.|5|9|7",
      "Las puntuaciones de propensión solo corrigen las diferencias ___.|observadas|aleatorias|ocultas",
      "Varios pretests ayudan a ___ el supuesto de tendencias paralelas.|valorar|demostrar|eliminar",
      "En un diseño de cohortes, que cada promoción viva un año distinto es una amenaza de ___.|historia|regresión|instrumentación",
      "El patrón de medias más convincente es aquel en el que los grupos se ___.|cruzan|acercan|separan"
    ],
    tf: [
      "El pretest iguala los grupos en un diseño con control no equivalente.|F|No los iguala. Muestra cuánto diferían en lo medido antes de la intervención.",
      "Si un programa de cálculo mejora también la ortografía, quizá esté actuando otra cosa.|V",
      "Usar el ANCOVA deja igualados dos grupos que ya existían antes del estudio.|F|No «iguala» grupos preexistentes (Miller y Chapman, 2001). Los ajustes solo corrigen lo observado.",
      "El grupo de control recoge la historia y la maduración que comparte con el tratado.|V"
    ],
    q: [
      "Una clase con programa pasa de 12 a 21 puntos y otra sin él, de 15 a 19. ¿Qué efecto estima la diferencia en diferencias?|5 puntos|9 puntos|2 puntos|El tratado cambia 9 y el control, 4. Los 2 puntos son la diferencia entre los postests.",
      "La clase tratada parte de 14 y llega a 20, y la de control sube de 10 a 13. ¿Qué explicación alternativa hay que vigilar más?|Selección × maduración|Regresión a la media|Efecto techo de la escala|Los dos grupos suben y se separan. El tratado, que ya iba por delante, podría progresar más deprisa desde antes.",
      "Un centro compara a los alumnos de primero de este curso, con tutorías, con los del curso anterior, sin ellas. ¿Qué diseño usa?|Cohortes institucionales|Serie interrumpida|Discontinuidad nítida|Compara promociones sucesivas del mismo centro. Sus amenazas son la historia y los cambios en el ingreso.",
      "¿Por qué convence más que el grupo tratado parta peor y acabe por encima del control?|La regresión difícilmente explica el cruce|La selección queda descartada por completo|Las tendencias paralelas quedan probadas|La regresión puede acercar un grupo a su promedio, pero no suele hacer que supere a otro. No es infalible."
    ],
    inc: [
      "Sobre el control no equivalente|Comparar solo los postests basta para ver el efecto|El control debe ser lo más parecido posible al tratado|Conviene tomar al menos dos medidas previas|La diferencia entre postests mezcla el efecto con las diferencias que ya había entre los grupos."
    ],
    seq: [
      "Calcular una diferencia en diferencias|Medir a los dos grupos antes y después>Calcular el cambio de cada grupo>Restar al cambio del tratado el del control>Comprobar con el valor esperado sin programa>Valorar si las tendencias eran paralelas"
    ],
    cls: [
      "Lectura del patrón de medias|Vigilar la regresión a la media: los grupos se acercan; el tratado sube, pero sigue por debajo|Vigilar selección × maduración: los dos suben y se separan; el tratado ya iba por delante|El más convincente: las líneas se cruzan; el tratado partía peor y acaba por encima"
    ] },
  { t: "Asignar por un punto de corte",
    tip: "La discontinuidad en la regresión asigna solo por un punto de corte en una variable previa. Los grupos son distintos, pero se sabe por qué, y el efecto es el salto de la VD en el corte, no la diferencia entre medias. Exige que nadie manipule su puntuación, que la relación esté bien modelada y que no cambie otra cosa en ese punto. Estima un efecto local.",
    v: [
      "Discontinuidad en la regresión=Diseño que asigna por un corte y estima el salto de la VD en él",
      "Punto de corte=Valor de la variable previa que decide quién recibe la intervención",
      "Salto en el corte=Distancia entre las dos líneas que se toma como efecto del tratamiento",
      "Discontinuidad nítida=El corte decide siempre quién recibe el tratamiento",
      "Discontinuidad difusa=El corte solo cambia la probabilidad de recibir el tratamiento",
      "Efecto local=El que solo es válido en torno al corte",
      "Thistlethwaite y Campbell=Presentaron el diseño en 1960 al estudiar unas becas",
      "Chaplin et al. (2018)=Hallaron un sesgo medio inferior a 0,01 DT frente a ensayos aleatorizados"
    ],
    g: [
      "En la discontinuidad, el efecto se mide como el ___ de la VD en el corte.|salto|promedio|rango",
      "Si algunos alumnos renuncian a la beca que les corresponde, la discontinuidad es ___.|difusa|nítida|completa",
      "Tratar una relación curva como si fuera recta puede crear un salto ___.|falso|local|demorado",
      "Frente a un ensayo aleatorizado equivalente, la discontinuidad necesita ___ participantes.|más|menos|los mismos",
      "En la notación C O X O / C O – O, la letra C indica asignación por ___.|corte|control|cohorte"
    ],
    tf: [
      "El efecto de una discontinuidad en la regresión es la diferencia entre las medias de los dos grupos.|F|Las medias mezclan el efecto con la diferencia previa. El efecto es el salto en el punto de corte.",
      "Las personas situadas justo a un lado y a otro del corte se parecen mucho entre sí.|V",
      "El efecto hallado en el corte se puede generalizar a quienes tienen puntuaciones muy alejadas de él.|F|Es un efecto local: solo es válido en torno al corte, no para quienes puntúan lejos de él.",
      "Con una regla de asignación conocida y bien analizada, este diseño puede acercarse mucho al ensayo aleatorizado.|V"
    ],
    q: [
      "Un centro da una beca a quienes tienen una nota de 5 o menos. Algunos profesores «redondean» notas para darla. ¿Qué supuesto falla?|Nadie manipula su puntuación|La relación está bien modelada|El corte decide siempre el trato|Si se puede elegir el lado del corte, quienes quedan a ambos lados dejan de ser comparables.",
      "El rendimiento esperado es 10 + 0,8 × nota sin beca y 4 puntos más con ella. Los becados, con media de 4, rinden 17,2, y el resto, con media de 7, 15,6. ¿Cuánto vale el efecto?|4 puntos|1,6 puntos|2,4 puntos|La diferencia de medias es 1,6 porque los becados partían de peor nota. El efecto es el salto en el corte.",
      "Un servicio ofrece refuerzo solo a quienes superan 30 puntos en una escala previa y compara los resultados en torno a ese valor. ¿Qué diseño es?|Discontinuidad en la regresión|Control no equivalente con pretest|Serie temporal interrumpida|La asignación por un punto de corte en una variable previa es la señal que identifica este diseño.",
      "Con una nota de 5 o menos se accede a la beca y también a clases de apoyo. ¿Qué consecuencia tiene?|Los dos efectos se confunden|La discontinuidad se vuelve difusa|El efecto deja de ser local|Uno de los supuestos es que no cambie otra cosa en el mismo punto de corte."
    ],
    inc: [
      "Sobre la discontinuidad en la regresión|Necesita que los dos grupos sean equivalentes|Los participantes se asignan por un corte|Hay que modelar la relación entre variable previa y VD|Los grupos son claramente distintos, pero se conoce con exactitud por qué lo son: la regla de asignación."
    ],
    seq: [],
    cls: [
      "Lógica de la discontinuidad|La respeta: asignar solo por el corte; modelar bien la curva; medir la distancia en el corte|La rompe: redondear notas para dar becas; tratar una curva como recta; dar otra ayuda con el mismo corte"
    ] },
  { t: "Interrumpir, retirar y repetir",
    tip: "Sin grupo de control, el propio grupo puede servir de comparación. La retirada quita el tratamiento y exige que el efecto sea reversible. La serie temporal interrumpida toma muchas medidas antes y después, y prolonga la tendencia previa como predicción. Controla mejor la maduración, pero su amenaza principal es la historia, que se reduce con una serie de control.",
    v: [
      "Diseño de retirada=O X O (X) O, con mejora al aplicar el tratamiento y empeoramiento al quitarlo",
      "Tratamiento repetido=O X O (X) O X O, que vuelve a introducir la intervención",
      "Serie temporal interrumpida=Muchas medidas antes y después de una única intervención",
      "Cambio de nivel=La serie sube o baja de golpe",
      "Cambio de pendiente=La tendencia se acelera, se frena o se invierte",
      "Estacionalidad=Ciclos que se repiten, como el final de curso",
      "Autocorrelación=Parecido entre medidas próximas en el tiempo",
      "Regresión segmentada=Análisis que estima los cambios de nivel y de pendiente"
    ],
    g: [
      "La amenaza principal de una serie interrumpida de un solo grupo es la ___.|historia|maduración|selección",
      "En la notación O X O (X) O, la X entre paréntesis indica que el tratamiento se ___.|retira|repite|refuerza",
      "El diseño de retirada exige que el efecto sea ___.|reversible|permanente|demorado",
      "Tratar como independientes medidas autocorrelacionadas puede dar una precisión ___.|falsa|menor|relativa",
      "Campbell (1969) defendió evaluar las reformas sociales como ___.|experimentos|encuestas|cohortes"
    ],
    tf: [
      "Una serie temporal interrumpida permite distinguir un efecto de una tendencia que ya existía, si el patrón previo es claro.|V",
      "Una serie interrumpida necesita siempre un mínimo fijo de medidas, igual en todos los estudios.|F|No hay un número mágico: depende de la variabilidad, la tendencia y los ciclos de la serie.",
      "La maduración es la amenaza que peor controla una serie temporal interrumpida.|F|La serie previa muestra la tendencia y controla mejor la maduración. Su amenaza principal es la historia.",
      "Cambiar la forma de registrar los datos durante la serie es una amenaza de instrumentación.|V"
    ],
    q: [
      "Para evaluar una norma sobre el alcohol se registran las urgencias por intoxicación cada mes, dos años antes y dos después. ¿Qué diseño es?|Serie temporal interrumpida|Pretest-postest de un grupo|Diseño de tratamiento repetido|Hay muchas medidas antes y después de una única intervención, opción natural para evaluar leyes.",
      "Una serie interrumpida evalúa una norma sobre el alcohol con las urgencias por intoxicación y añade otras que la norma no debería alterar. ¿Para qué sirven estas últimas?|Para controlar la historia|Para aumentar la reversibilidad|Para eliminar la autocorrelación|Un suceso general afectaría a las dos series. Es una VD de control, útil cuando no hay otro grupo disponible.",
      "Tras una ley, los accidentes no bajan de golpe, pero su tendencia ascendente pasa a ser descendente. ¿Qué cambio es?|De pendiente|De nivel|De instrumentación|La tendencia se invierte. En el cambio de nivel, la serie sube o baja de golpe.",
      "¿Por qué la retirada refuerza la explicación causal?|Un suceso externo debería coincidir dos veces|Un grupo de control recoge la historia común|Una tendencia previa sirve como predicción|La VD mejora al aplicar el tratamiento y empeora al quitarlo. Que un suceso ajeno coincida con ambos es poco creíble."
    ],
    inc: [
      "Sobre la serie temporal interrumpida|Sus medidas próximas son independientes|Puede mostrar un efecto demorado|Mejora mucho con una serie de control|Las medidas próximas suelen parecerse. Por eso se usan la regresión segmentada o los modelos ARIMA."
    ],
    seq: [],
    cls: [
      "Diseño sin grupo de control|Retirada: O X O (X) O; una sola introducción que luego se quita|Tratamiento repetido: O X O (X) O X O; dos introducciones del tratamiento|Serie interrumpida: O O O O X O O O O; tendencia previa como predicción"
    ] }
] }
);

// SAIMAP Psicología · Métodos y Diseños · Unidades 13–16
window.COURSE.units.push(
{ n: 13, t: "Experimentar con un solo caso", cap: 5, pir: "media", mods: [
  { t: "La línea base como predicción",
    tip: "En los diseños de caso único, cada caso es su propio control: se mide muchas veces mientras el investigador manipula las fases. La línea base (A) describe la conducta, predice cómo seguiría sin intervenir y sirve de comparación. La predicción es su función más importante, porque aproxima el contrafáctico. Por eso se prolonga hasta que sea estable, salvo que la conducta sea peligrosa.",
    v: [
      "Diseño de caso único=Estudio de una unidad con medidas repetidas y cambios planificados de condición",
      "Línea base=Fase sin intervención que describe, predice y sirve de comparación",
      "Enfoque idiográfico=Interés por lo que le ocurre a un caso y no por la media de un grupo",
      "Fase BC=Periodo en el que se aplican dos intervenciones juntas",
      "Fase C=Periodo en el que se aplica una segunda intervención distinta de la primera",
      "Estabilidad=Poca variabilidad y ninguna tendencia en la dirección de la mejora esperada",
      "Historia clínica=Relato rico sobre una persona, sin medidas repetidas ni cambios controlados",
      "Contrafáctico=Lo que habría ocurrido sin intervenir, aproximado por la fase A"
    ],
    g: [
      "La función más importante de la línea base es ___ cómo seguiría la conducta sin intervenir.|predecir|describir|comparar",
      "En un diseño de caso único, el control de cada caso es ___.|él mismo|otro caso similar|la media del grupo",
      "A diferencia de la serie temporal interrumpida, en el caso único el investigador ___ las fases.|manipula|observa|empareja",
      "Si la línea base ya muestra una mejora y no hay urgencia, lo adecuado es ___.|esperar|intervenir|retirar",
      "En la notación de caso único, la letra ___ designa la fase sin intervención.|A|B|C"
    ],
    tf: [
      "Una clase entera puede ser el caso de un diseño de caso único si se trata como una unidad.|V",
      "Una línea base que empeora de forma progresiva impide empezar la intervención que pretende reducir el problema.|F|Se puede empezar: una bajada contradiría la tendencia previa y resultaría muy informativa.",
      "Un diseño de caso único y una serie temporal interrumpida son el mismo diseño con distinto nombre.|F|La serie suele usar datos de grupo y un único suceso. En el caso único, el investigador manipula las fases.",
      "Si la conducta es peligrosa, prolongar la línea base hasta la estabilidad deja de ser aceptable.|V"
    ],
    q: [
      "Un niño se levanta de la silla 12, 11, 9, 8, 7 y 5 veces en seis tardes de línea base. No hay urgencia. ¿Qué conviene hacer?|Prolongar la línea base|Empezar la intervención|Pasar a una fase de retirada|La conducta ya mejora sola. Si se interviniera ahora, cualquier intervención parecería eficaz.",
      "Los registros de la línea base son 2, 11, 5, 13, 3 y 9. ¿Cuál es la decisión más razonable?|Alargarla y buscar de qué depende|Intervenir, porque la media es estable|Descartar los valores más extremos|Con tanta variabilidad la línea base no predice bien, así que conviene alargarla y averiguar de qué depende.",
      "¿Por qué una historia clínica detallada no equivale a un diseño de caso único?|Carece de medidas repetidas y fases controladas|Se centra en una persona y no en un grupo amplio|Utiliza información cualitativa y no cuantitativa|Puede ser rica y sugerente, pero sin medidas repetidas ni cambios controlados no descarta alternativas.",
      "¿Cuál de estas definiciones de la conducta es válida para registrar una línea base?|Se levanta del asiento|Está inquieto en la mesa|Se porta mal con los deberes|La conducta debe ser observable y medirse siempre igual. «Está inquieto» exige interpretar."
    ],
    inc: [
      "Sobre los diseños de caso único|Exigen que el caso sea una sola persona|Miden la conducta muchas veces|Comparan al caso consigo mismo|El caso puede ser una persona, una pareja o una clase entera tratada como unidad."
    ],
    seq: [],
    cls: [
      "Qué hacer según la línea base, si se quiere reducir la conducta|Se puede empezar: 8, 9, 8, 9, 8, 9; 5, 6, 7, 9, 10, 12|Conviene alargarla: 12, 11, 9, 8, 7, 5; 2, 11, 5, 13, 3, 9"
    ] },
  { t: "Retirar y reintroducir",
    tip: "El AB solo ofrece un indicio, el ABA añade la retirada y el ABAB repite la demostración y termina con tratamiento. La convención pide tres demostraciones del efecto en tres momentos distintos: AB ofrece una, ABA dos y ABAB tres. La retirada solo sirve si el efecto es reversible y si quitar la intervención es ético.",
    v: [
      "Diseño AB=Una línea base y una intervención, con una sola demostración del efecto",
      "Diseño ABA=Añade la retirada, pero termina con la persona sin tratamiento",
      "Diseño ABAB=Introduce, retira y reintroduce la intervención para repetir el efecto",
      "Diseño BAB=Empieza tratando por urgencia y carece de línea base inicial",
      "Diseño A-B-BC-B=Valora qué aporta un componente nuevo añadido a la intervención",
      "Reversibilidad=Propiedad del efecto que desaparece al quitar la intervención",
      "Tres demostraciones=Mínimo convencional de cambios ligados a las fases en momentos distintos",
      "What Works Clearinghouse=Revisa investigación educativa en Estados Unidos y fija criterios de calidad"
    ],
    g: [
      "Un diseño ABAB ofrece ___ demostraciones del efecto.|tres|dos|cuatro",
      "Las normas de la What Works Clearinghouse (2022) piden al menos ___ puntos en la primera línea base de un diseño de retirada.|6|5|3",
      "El inconveniente ético del diseño ___ es que acaba sin tratamiento.|ABA|BAB|ABAB",
      "En los diseños interactivos se cambia ___ cada vez.|un solo elemento|la fase completa|el orden de fases",
      "El límite del diseño BAB es que falta la ___.|línea base inicial|fase de retirada|reintroducción"
    ],
    tf: [
      "Que la lectura no empeore al acabar un programa demuestra que el programa no funcionó.|F|Es un aprendizaje irreversible: el diseño de retirada no puede probar su efecto, pero eso no indica un fracaso.",
      "En un ABAB, el paso de B1 a A2 cuenta como una demostración del efecto si la conducta vuelve hacia el nivel inicial.|V",
      "El diseño ABA alcanza la convención de tres demostraciones porque tiene tres fases.|F|Tiene tres fases, pero solo dos cambios de fase, así que ofrece dos demostraciones.",
      "La What Works Clearinghouse prevé una excepción para fases con tres o más puntos y variabilidad nula.|V"
    ],
    q: [
      "Un colegio aplica puntos por levantar la mano, los retira dos semanas y los reintroduce. La conducta sube, baja y vuelve a subir. Antes hubo una línea base. ¿Qué diseño es?|ABAB|BAB|A-B-BC-B|Línea base, intervención, retirada y reintroducción forman un ABAB, con tres demostraciones del efecto.",
      "Un adolescente se autolesiona y un equipo propone un ABAB. ¿Qué objeción es la más importante?|Retirar la ayuda no es aceptable|Faltaría una fase de intervención|Habría solo una demostración|Si la conducta implica riesgo, la retirada no es ética. Existen diseños que no necesitan retirar nada.",
      "A un sistema de puntos (B) se le añade el elogio (C). ¿Qué comparación indica si el elogio suma algo?|BC con B|BC con A|B con A|Entre BC y B solo cambia un elemento, el elogio. Entre BC y A cambian dos a la vez.",
      "¿Por qué un AB es débil para atribuir causas?|El cambio pudo coincidir con un suceso externo|La línea base se mide después de intervenir|La persona termina el estudio sin tratamiento|Con un solo cambio de fase no se descartan la historia ni la maduración. Es útil para documentar un caso."
    ],
    inc: [
      "Sobre el diseño ABAB|Conviene para aprendizajes irreversibles|Termina en una fase de tratamiento|Repite la demostración del efecto|La retirada solo funciona si el efecto es reversible. Quien aprende a leer no lo desaprende."
    ],
    seq: [
      "Fases de un diseño ABAB|Medir la línea base>Introducir la intervención>Retirar la intervención>Reintroducir la intervención"
    ],
    cls: [
      "Número de demostraciones del efecto|Menos de tres: AB; ABA|Tres: ABAB"
    ] },
  { t: "Escalonar, alternar y cambiar metas",
    tip: "La línea base múltiple escalona el inicio de la intervención en conductas, situaciones o personas, y no necesita retirar nada. Si mejoran series aún no tratadas, la inferencia se debilita. Los tratamientos alternos comparan condiciones que se suceden con rapidez y su riesgo es la interferencia. El cambio de criterio fija metas sucesivas a las que la conducta debe ajustarse.",
    v: [
      "Línea base múltiple=Inicio escalonado de la intervención en conductas, situaciones o personas",
      "Tratamientos alternos=Condiciones que se suceden con rapidez para comparar sus efectos en un caso",
      "Cambio de criterio=Metas sucesivas a las que la conducta debe ajustarse paso a paso",
      "Efecto irreversible=El que persiste al quitar la intervención, como haber aprendido a vestirse",
      "Generalización entre series=Mejora de conductas aún no tratadas, que debilita la inferencia",
      "Interferencia=El efecto de una condición se prolonga en la siguiente",
      "Series independientes=Conductas que no cambian juntas, aunque sean sensibles al mismo tratamiento",
      "Líneas base largas=Coste de las últimas series, que tardan más en recibir la ayuda"
    ],
    g: [
      "Si el efecto es irreversible, el diseño más adecuado es ___.|la línea base múltiple|el ABAB de retirada|el ABA con retirada",
      "El principal riesgo de los tratamientos alternos es la ___.|interferencia|irreversibilidad|selección",
      "En el cambio de criterio hay control si la conducta ___.|se ajusta a cada meta|baja de golpe al final|vuelve a la línea base",
      "En una línea base múltiple, las series que aún esperan su turno actúan como ___.|control|réplica|pretest",
      "Las normas de la What Works Clearinghouse (2022) piden al menos ___ puntos por condición en los tratamientos alternos.|5|3|6"
    ],
    tf: [
      "En una línea base múltiple, la mejora de las conductas aún no tratadas refuerza la conclusión sobre la intervención.|F|La debilita: ya no se ve que cada cambio dependa de su propia intervención.",
      "En los tratamientos alternos, las condiciones se suceden a menudo en orden aleatorio.|V",
      "Las series de una línea base múltiple tienen que ser siempre personas distintas.|F|También pueden ser varias conductas de una misma persona o varias situaciones.",
      "Uno de los límites de la línea base múltiple es que las últimas series tardan más en recibir la ayuda.|V"
    ],
    q: [
      "A una persona con discapacidad intelectual se le quiere enseñar a vestirse, a peinarse y a atarse los zapatos. ¿Qué diseño conviene?|Línea base múltiple entre conductas|Retirada de tipo ABAB entre sesiones|Cambio de criterio con metas diarias|Son aprendizajes que no se borran al retirar la ayuda. El inicio escalonado permite demostrar el efecto.",
      "Un estudiante repasa unas tardes con música y otras en silencio, en orden sorteado, y se comparan las dos series. ¿Qué diseño es?|Tratamientos alternos|Línea base múltiple|Cambio de criterio|Dos condiciones se suceden con rapidez en la misma persona. En la línea base múltiple se escalona el inicio.",
      "Alguien que toma seis cafés al día fija una meta de cinco y baja de golpe a dos. ¿Qué implica para un diseño de cambio de criterio?|Cuesta atribuir el cambio a la meta|Se demuestra un control muy firme|Se confirma que hubo interferencia|El control se aprecia cuando la conducta se ajusta a cada meta y se mantiene estable hasta la siguiente.",
      "¿Qué se requiere de las conductas elegidas para una línea base múltiple?|Independencia y sensibilidad al tratamiento|Semejanza entre ellas y línea base breve|Reversibilidad y una tendencia de mejora|Si se parecen mucho, el efecto puede generalizarse. Aun así, todas deben responder al mismo tratamiento."
    ],
    inc: [
      "Sobre la línea base múltiple|Requiere retirar la intervención de cada serie|Puede aplicarse entre situaciones distintas|Escalona el comienzo de la intervención|Su ventaja es que no hace falta retirar la ayuda, por lo que sirve cuando hacerlo no sería ético."
    ],
    seq: [],
    cls: [
      "Diseño adecuado según la situación|Línea base múltiple: efecto irreversible; retirar no es ético|Tratamientos alternos: comparar dos tratamientos de efecto rápido; condiciones que se suceden en orden sorteado|Cambio de criterio: conducta que puede variar de forma gradual; metas sucesivas"
    ] },
  { t: "Decidir si hubo cambio",
    tip: "El análisis visual examina nivel, tendencia, variabilidad, inmediatez, solapamiento y consistencia, pero los jueces no siempre coinciden. Se complementa con índices como el NAP, pruebas de aleatorización o modelos multinivel. Las sesiones de un caso suelen estar autocorrelacionadas, así que no valen una t o un ANOVA corrientes. La significación clínica y la generalización son preguntas aparte.",
    v: [
      "NAP=Proporción de pares A-B que mejoran, contando cada empate como medio par",
      "Tau-U=Índice de no solapamiento que permite corregir la tendencia de la línea base",
      "Inmediatez=Aparición del cambio nada más empezar la fase",
      "Autocorrelación=Dependencia entre las medidas sucesivas de un mismo caso",
      "Significación clínica=Importancia práctica del cambio en la vida de la persona",
      "Réplica directa=Repetición del procedimiento con casos parecidos",
      "Réplica sistemática=Repetición que cambia a propósito la persona, el contexto o el terapeuta",
      "SCRIBE 2016=Guía con 26 elementos para informar de los estudios de caso único"
    ],
    g: [
      "Un NAP de ___ es lo esperable cuando no hay efecto.|0,50|0|1",
      "En el análisis visual, la altura media de cada fase es su ___.|nivel|tendencia|variabilidad",
      "Una t corriente entre sesiones no es adecuada porque la autocorrelación rompe el supuesto de ___.|independencia|normalidad|linealidad",
      "Con 20 inicios posibles, el menor valor p de una prueba de aleatorización es ___.|0,05|0,20|0,01",
      "Ninci et al. (2015) hallaron un acuerdo medio de ___ entre quienes interpretan gráficos de caso único.|0,76|0,50|0,95"
    ],
    tf: [
      "Un NAP de 0,89 en un diseño AB prueba que la intervención causó la mejora.|F|El NAP mide solapamiento, no causa. Un AB solo ofrece una demostración del efecto.",
      "Un solo caso puede aportar evidencia causal si el efecto se repite al introducir y retirar la intervención.|V",
      "Pasar de 10 a 8 ataques de pánico por semana puede ser un cambio real y clínicamente insuficiente.|V",
      "Un caso único con tres demostraciones del efecto indica en qué proporción de personas funcionaría el tratamiento.|F|Muestra que funcionó en esa persona. Para generalizar hacen falta réplicas directas y sistemáticas."
    ],
    q: [
      "La línea base de una conducta que se quiere aumentar es 4 y 5, y el tratamiento da 5, 7 y 8. ¿Cuánto vale el NAP?|0,92|0,83|1,00|Hay 6 pares: 5 mejoran y 1 empata, es decir, 5,5 de 6. Ignorar el empate da 0,83.",
      "Una terapeuta repite con éxito un protocolo cambiando a propósito el centro y el terapeuta. ¿Qué tipo de réplica hace?|Sistemática|Directa|Conceptual|En la réplica directa se repite el procedimiento con casos parecidos, sin cambiar el contexto a propósito.",
      "¿Qué limitación tiene el NAP como índice?|No tiene en cuenta la tendencia|No admite datos empatados|No sirve para reducir conductas|Los empates cuentan medio par y, si se busca reducir, «mejora» significa un valor menor. La tendencia queda fuera.",
      "¿Qué patrón visual apoya con más claridad un efecto?|Cambio inmediato con poco solapamiento|Cambio tardío con tendencia previa igual|Nivel similar con menor variabilidad|El efecto claro combina cambio de nivel inmediato, poco solapamiento y la misma respuesta en cada repetición."
    ],
    inc: [
      "Sobre el análisis de un caso único|Las sesiones se analizan como si fueran personas|El análisis visual puede completarse con índices|Los modelos multinivel permiten combinar casos|Las medidas de un mismo caso no son independientes, y tratarlas así invalida una t o un ANOVA corrientes."
    ],
    seq: [
      "Cálculo del NAP|Contar todos los pares A-B>Clasificar cada par como mejora, empate o empeoramiento>Sumar las mejoras y la mitad de los empates>Dividir la suma entre el total de pares>Interpretar el solapamiento"
    ],
    cls: [
      "Aspecto del cambio en caso único|Análisis visual: nivel; inmediatez; consistencia|Índice de no solapamiento: NAP; Tau-U|Modelo estadístico: ARIMA; multinivel"
    ] }
] },
{ n: 14, t: "Partir de diferencias que ya existen", cap: 6, pir: "media", mods: [
  { t: "Seleccionar en lugar de manipular",
    tip: "En un diseño ex post facto, la VI ya ocurrió o es un atributo, y el investigador solo selecciona sus valores. Ni el laboratorio ni el ANOVA lo convierten en experimento. Su amenaza central es la selección: los grupos difieren en más cosas que la VI. Restringir, emparejar, incluir la VE como factor o ajustar ayudan, pero no igualan al azar, y no conviene ajustar por un colisionador.",
    v: [
      "Ex post facto=Diseño en el que la VI ya ocurrió y solo se seleccionan sus valores",
      "VI de selección=Variable que forma grupos sin manipularse, como la edad o un diagnóstico",
      "Emparejar=Buscar para cada persona otra similar en el grupo de comparación",
      "Homogeneizar=Incluir solo a personas con un mismo valor de la variable extraña",
      "VE como factor=Cruzar la variable extraña con la VI dentro del diseño",
      "Ajuste estadístico=Uso de ANCOVA o regresión con covariables medidas",
      "Confundido=Variable por la que sí conviene ajustar al estimar un efecto",
      "Colisionador=Variable que crea asociaciones falsas si se ajusta por ella"
    ],
    g: [
      "Los diseños ex post facto tienen un enfoque ___.|nomotético|idiográfico|experimental",
      "Si interesa el efecto total, no se ajusta por el ___.|mediador|confundido|pretest",
      "Homogeneizar la muestra controla la variable extraña, pero reduce la ___.|generalización|precedencia|fiabilidad",
      "El emparejamiento puede inducir una ___.|regresión a la media|interferencia entre fases|doble negación",
      "Comparar la memoria de adolescentes y adultos en un laboratorio es un estudio ___.|ex post facto|experimental|de caso único"
    ],
    tf: [
      "El ANCOVA iguala grupos preexistentes si se incluyen como covariables todas las variables medidas.|F|Solo estima la diferencia que quedaría bajo ciertos supuestos (Miller y Chapman, 2001). No iguala los grupos.",
      "Un estudio que compara personas con y sin migraña sigue siendo ex post facto aunque se analice con un ANOVA.|V",
      "Cuantas más variables se incluyan en el ajuste, mejor controlada queda la selección.|F|Ajustar por un colisionador crea asociaciones falsas, y ajustar por un mediador altera el efecto total.",
      "Participar en un estudio o abandonarlo puede actuar como un colisionador.|V"
    ],
    q: [
      "En una consulta a la que se acude por mucha ansiedad o por mucho insomnio, ambos problemas se relacionan de forma negativa. ¿Qué explicación es la más probable?|La muestra actúa como un colisionador|El insomnio protege frente a la ansiedad|Hay una regresión a la media estadística|Acudir depende de ambos problemas. Al estudiar solo a pacientes puede surgir una relación inexistente en la población.",
      "Un equipo compara a adultos bilingües y monolingües, y los primeros tienen más estudios. ¿Qué amenaza es la central?|La selección|La historia|La interferencia|Los grupos difieren en algo más que la VI. La diferencia en la tarea podría deberse a la formación.",
      "¿Qué diferencia un estudio ex post facto de un cuasiexperimento?|En el primero no se introduce intervención|En el segundo se asigna al azar a los grupos|En el primero no se usan grupos de comparación|Ninguno de los dos asigna al azar, pero en el cuasiexperimento sí se introduce una intervención.",
      "¿Qué coste tiene incluir una variable extraña como factor en el diseño?|Exige más participantes|Impide estudiar interacciones|Reduce la muestra a un solo valor|Cruzar la VI con la variable extraña multiplica las celdas. Limitarse a un solo valor es homogeneizar."
    ],
    inc: [
      "Sobre el control en los diseños ex post facto|El emparejamiento los convierte en experimentos|El ajuste estadístico solo corrige lo medido|Emparejar puede suponer la pérdida de casos|Ninguna técnica los convierte en experimento: la VI sigue sin manipularse y el azar no repartió las demás variables."
    ],
    seq: [],
    cls: [
      "Papel de la variable en el ajuste|Conviene ajustar: confundido|No conviene ajustar: colisionador; mediador si interesa el efecto total"
    ] },
  { t: "Del efecto hacia atrás",
    tip: "En un diseño retrospectivo, la VD ya ha sucedido y se busca en el pasado qué la precedió. El de comparación de grupos equivale a los casos y controles, útil con fenómenos raros. Como el investigador decide cuántos casos reúne, no puede calcular directamente el riesgo y usa la odds ratio. Sus puntos débiles son el recuerdo, la elección de controles y el orden temporal.",
    v: [
      "Retrospectivo simple=Todas las personas estudiadas presentan el resultado",
      "Retrospectivo de grupo único=Una muestra con valores variados en la VD, analizada con correlación y regresión",
      "Casos y controles=Compara la exposición previa de personas con y sin el resultado",
      "Odds ratio=Cociente entre dos ventajas, que vale 1 si no hay asociación",
      "Casos=Personas con el trastorno o el resultado que se investiga",
      "Controles=Personas sin el resultado, de la misma población que dio lugar a los casos",
      "Sesgo de recuerdo=Quien sufre un problema rememora de otra forma sus posibles causas",
      "Doll y Hill (1950)=Trabajo de referencia sobre tabaco y cáncer de pulmón"
    ],
    g: [
      "El estudio de casos y controles selecciona a las personas por el ___.|resultado|factor de riesgo|momento de medida",
      "Una odds ratio de ___ indica ausencia de asociación.|1|0|0,5",
      "Los casos y controles son especialmente útiles con ___ poco frecuentes.|resultados|exposiciones|cohortes",
      "La odds ratio solo se parece a una razón de probabilidades si el resultado es ___.|poco frecuente|muy frecuente|cuantitativo",
      "El retrospectivo ___ describe lo que tienen en común quienes presentan el resultado, sin grupo de comparación.|simple|de grupo único|de dos grupos"
    ],
    tf: [
      "Si el 70 % de quienes dejaron la carrera trabajaba a la vez, ya hay covariación entre trabajo y abandono.|F|Falta la comparación: quizá también trabajaba el 70 % de quienes siguieron.",
      "Con 100 casos y 100 controles reunidos por el equipo, no puede calcularse directamente el riesgo de padecer el trastorno.|V",
      "Una odds ratio de 3,5 significa que los expuestos tienen 3,5 veces más probabilidad de enfermar.|F|La OR compara ventajas (odds), no probabilidades. Solo se aproxima si el resultado es poco frecuente.",
      "Los historiales y expedientes de la época reducen mejor el sesgo de recuerdo que las entrevistas sobre el pasado.|V"
    ],
    q: [
      "En un estudio de casos y controles, 50 de 100 casos y 20 de 100 controles estuvieron expuestos. ¿Cuánto vale la odds ratio?|4,00|2,50|0,25|(50 × 80) / (50 × 20) es 4. El 2,50 es el cociente de proporciones y 0,25, la OR invertida.",
      "Una investigadora reúne a 80 personas con un trastorno raro y a 80 sin él, y consulta sus expedientes escolares. ¿Qué diseño es?|Casos y controles|Cohorte histórica|Retrospectivo simple|Se elige por el resultado y se busca la exposición previa. La cohorte histórica clasifica por la exposición.",
      "¿De dónde deben proceder los controles de un estudio de casos y controles?|De la misma población que los casos|De un centro distinto al de los casos|De voluntarios sin ninguna exposición|La elección de controles es uno de los puntos débiles. Elegirlos por su exposición falsearía la comparación.",
      "¿Por qué el retrospectivo de grupo único evita dividir la VD por la mediana?|Porque aprovecha toda su variabilidad|Porque así asegura el orden temporal|Porque la VD es siempre categórica|Partir una variable continua casi nunca está justificado (MacCallum et al., 2002). El orden temporal sigue dudoso."
    ],
    inc: [
      "Sobre los casos y controles|Permiten calcular la incidencia del trastorno|Parten de personas con y sin el resultado|Son más rápidos con fenómenos raros|La proporción de casos la decide el investigador. Para estimar la incidencia hace falta una cohorte."
    ],
    seq: [
      "Lógica de un estudio de casos y controles|Reunir casos con el resultado>Elegir controles de la misma población>Averiguar la exposición previa de ambos grupos>Calcular la odds ratio"
    ],
    cls: [] },
  { t: "De la exposición hacia delante",
    tip: "En un diseño prospectivo se selecciona por la VI y después se mide la VD. Su equivalente epidemiológico es el estudio de cohorte, que permite estimar la incidencia porque parte de personas sin el resultado. La cohorte histórica usa registros antiguos, pero conserva la dirección de exposición a resultado. Asegura mejor la precedencia temporal, aunque siguen siendo posibles los confundidos.",
    v: [
      "Estudio de cohorte=Sigue a personas expuestas y no expuestas hasta ver quién presenta el resultado",
      "Cohorte histórica=Clasifica por la exposición con registros antiguos y mira qué ocurrió después",
      "Incidencia=Casos nuevos que aparecen en una población durante un periodo",
      "Prospectivo simple=Una sola VI de selección con dos o más valores y la VD medida después",
      "Prospectivo complejo=Dos o más VI de selección, lo que permite estudiar su interacción",
      "Prospectivo de grupo único=Una muestra amplia en la que varias VI predicen la VD mediante regresión",
      "Estudio de Dunedin=Siguió a unos 1.000 niños de Nueva Zelanda hasta los 32 años",
      "STROBE=Guía que indica qué debe contar un estudio observacional"
    ],
    g: [
      "En un estudio de cohorte se selecciona a las personas por la ___.|exposición|enfermedad|incidencia",
      "La medida que una cohorte puede estimar y un casos y controles no es la ___.|incidencia|odds ratio|exposición previa",
      "Si la exposición es rara, conviene un estudio de ___.|cohorte|casos y controles|caso único",
      "En el estudio de Dunedin, un menor ___ en la infancia predijo peor salud adulta.|autocontrol|vocabulario|bilingüismo",
      "El riesgo principal de una cohorte, además de la duración y el coste, es el ___.|abandono|recuerdo|arrastre"
    ],
    tf: [
      "Una cohorte histórica es un estudio de casos y controles porque utiliza datos del pasado.|F|Clasifica por la exposición y mira el resultado posterior. Lo que cuenta es la dirección, no la antigüedad del dato.",
      "El diseño prospectivo elimina los confundidos porque mide la VD después de la VI.|F|Mejora la precedencia temporal, pero los confundidos siguen siendo posibles.",
      "Un buen estudio de casos y controles puede informar más que una cohorte que pierde a la mitad de los participantes.|V",
      "El estudio de Dunedin no demuestra por sí solo que un programa de autocontrol mejoraría la salud adulta.|V"
    ],
    q: [
      "Con expedientes de 1995 se clasifica a escolares según su absentismo y se comprueba quién tenía empleo en 2015. ¿Qué diseño es?|Cohorte histórica|Casos y controles|Retrospectivo simple|Se parte de la exposición, el absentismo, y se mira el resultado posterior, aunque todo haya ocurrido ya.",
      "Se compara a estudiantes según el turno y según si viven con su familia, y al final del curso se miden sus notas. ¿Qué diseño es?|Prospectivo factorial|Prospectivo simple|Prospectivo de grupo único|Hay dos VI de selección, de modo que puede estudiarse su interacción. El simple tendría una sola.",
      "Se sospecha de un factor de riesgo y se quiere saber cuáles de varios problemas de salud aparecen después. ¿Qué diseño conviene?|Un estudio de cohorte|Un casos y controles|Un retrospectivo simple|La cohorte parte de la exposición y permite observar varios resultados. Los casos y controles parten de uno.",
      "¿Cuál es el orden habitual de validez interna, de mayor a menor?|Experimento, prospectivo, retrospectivo|Prospectivo, experimento, retrospectivo|Experimento, retrospectivo, prospectivo|Es una orientación, no una regla fija: depende también de la calidad de cada estudio."
    ],
    inc: [
      "Sobre los estudios de cohorte|Su medida habitual es solo la odds ratio|Parten de personas sin el resultado|Permiten obtener el riesgo relativo|La medida propia de los casos y controles es la odds ratio. La cohorte permite estimar la incidencia y el riesgo relativo."
    ],
    seq: [],
    cls: [
      "Rasgos de cada diseño|Casos y controles: se selecciona por el resultado; sesgo de recuerdo; resultado raro|Cohorte: se selecciona por la exposición; incidencia; abandono como riesgo"
    ] },
  { t: "Edad, cohorte y momento",
    tip: "Una diferencia «por edad» puede deberse a la edad, a la cohorte o al momento de medida. El transversal confunde sobre todo edad y cohorte, el longitudinal, edad y momento, y el desfase temporal, cohorte y momento. Los planes secuenciales de Schaie (1965) solo los separan en parte, porque la edad es el momento de medida menos el año de nacimiento.",
    v: [
      "Efecto de edad=Cambios ligados al desarrollo o al envejecimiento",
      "Efecto de cohorte=Diferencia debida a haber nacido en una época determinada",
      "Efecto de momento=Influencia de lo que ocurre al medir y alcanza a todos, como una pandemia",
      "Diseño transversal=Compara edades distintas en un mismo momento",
      "Diseño longitudinal=Mide a las mismas personas a lo largo del tiempo",
      "Desfase temporal=Compara la misma edad en épocas distintas",
      "Plan secuencial=Sigue a varias cohortes durante varios momentos (Schaie, 1965)",
      "Abandono selectivo=Pérdida no aleatoria de participantes durante el seguimiento"
    ],
    g: [
      "El diseño transversal confunde sobre todo edad y ___.|cohorte|momento|práctica",
      "El diseño longitudinal confunde sobre todo edad y ___.|momento|cohorte|selección",
      "El desfase temporal confunde cohorte y ___.|momento|edad|abandono",
      "La edad es el momento de medida menos el ___.|año de nacimiento|año de la primera ola|tiempo de seguimiento",
      "Salthouse (2009) atribuye buena parte de la discrepancia sobre el declive a la ___ en los longitudinales.|práctica|cohorte|selección"
    ],
    tf: [
      "Un estudio transversal muestra cómo cambia cada persona con la edad.|F|Compara personas de edades distintas, que además pertenecen a generaciones distintas. No mide el cambio individual.",
      "Los planes secuenciales separan por completo edad, cohorte y momento gracias al análisis estadístico.|F|Los separan solo en parte: al conocer dos términos, el tercero queda fijado y hacen falta supuestos.",
      "En los longitudinales suelen continuar los participantes más sanos o motivados.|V",
      "La edad a la que empieza el declive cognitivo sigue siendo objeto de debate.|V"
    ],
    q: [
      "En 2026 se mide el vocabulario de grupos de 20, 45 y 70 años. ¿Qué dos efectos se confunden sobre todo?|Edad y cohorte|Edad y momento|Cohorte y momento|Es un transversal: todos se miden a la vez y cada edad pertenece a una generación distinta.",
      "Se compara a jóvenes de 20 años medidos en 2020 con otros de 20 años medidos en 2030. ¿Qué diseño es?|Desfase temporal|Longitudinal|Transversal|La edad es la misma y cambia la época de medida. Confunde cohorte y momento, y no describe el desarrollo.",
      "Las personas mayores rinden peor que las jóvenes en una prueba informática aplicada el mismo día. ¿Qué explicación alternativa es propia del diseño?|La experiencia con las pantallas|La práctica con la misma prueba|El abandono de los menos sanos|Es un efecto de cohorte. La práctica y el abandono son riesgos del longitudinal.",
      "¿Qué resultado de un plan secuencial refuerza la explicación por edad?|Los 20 años de varias cohortes se parecen|Las cohortes difieren a la misma edad|Todas cambian en el mismo año de medida|Si cohortes distintas se parecen a la misma edad, pierde fuerza la explicación por generación."
    ],
    inc: [
      "Sobre el diseño longitudinal|Es más rápido y barato que el transversal|Mide el cambio de las mismas personas|Está expuesto a la práctica con la prueba|El rápido y barato es el transversal. El longitudinal dura años y suele estudiar una sola generación."
    ],
    seq: [],
    cls: [
      "Qué par de efectos confunde sobre todo|Edad y cohorte: transversal|Edad y momento: longitudinal|Cohorte y momento: desfase temporal"
    ] }
] },
{ n: 15, t: "Preguntar a una población", cap: 6, pir: "media", mods: [
  { t: "De la pregunta al cuestionario",
    tip: "La encuesta es el procedimiento y el cuestionario, solo su instrumento. Contestar exige comprender, recordar, juzgar y responder, y una mala redacción falla en alguno de esos pasos. Aun con buenas preguntas aparecen sesgos como el satisficing, la aquiescencia o la deseabilidad social. Si se conserva una clave para identificar a la persona, hay confidencialidad, no anonimato.",
    v: [
      "Encuesta=Aplica preguntas normalizadas a una muestra para describir una población",
      "Marco muestral=Lista o registro del que se extrae la muestra",
      "Entrevista cognitiva=Prueba en la que la persona explica cómo entiende cada pregunta",
      "Satisficing=Dar una respuesta suficiente con el mínimo esfuerzo (Krosnick, 1991)",
      "Aquiescencia=Tendencia a mostrarse de acuerdo con las afirmaciones",
      "Deseabilidad social=Contestar lo que queda bien en lugar de lo que se piensa o se hace",
      "Pregunta filtro=Dirige a cada persona al bloque que le corresponde",
      "Pregunta semiabierta=Ofrece alternativas y añade un «otra respuesta»"
    ],
    g: [
      "Marcar siempre la opción central para acabar antes es un ejemplo de ___.|satisficing|aquiescencia|deseabilidad social",
      "Las preguntas ___ recogen matices, pero hay que codificarlas.|abiertas|cerradas|filtro",
      "Una encuesta que abarca a toda la población es ___.|censal|muestral|explicativa",
      "La deseabilidad social se reduce con los modos sin ___.|entrevistador|cuestionario|marco muestral",
      "El orden recomendado de las preguntas va de lo general a lo ___.|concreto|abierto|ambiguo"
    ],
    tf: [
      "Encuesta y cuestionario son sinónimos en metodología.|F|La encuesta es el procedimiento completo. El cuestionario es solo el instrumento.",
      "Se puede prometer anonimato mientras la clave que identifica a cada persona se guarde bien protegida.|F|Si existe una clave que permite volver a la persona, hay confidencialidad, no anonimato.",
      "Las entrevistas cognitivas se hacen antes del trabajo de campo.|V",
      "Un cuestionario de encuesta no equivale a un test psicométrico.|V"
    ],
    q: [
      "Una encuesta pregunta «¿Está de acuerdo en que los deberes y los exámenes generan estrés?». ¿Cuál es su defecto principal?|Es una doble pregunta|Es una doble negación|Tiene un periodo vago|Alguien puede opinar distinto de los deberes y de los exámenes. El formato «de acuerdo» añade riesgo de aquiescencia.",
      "¿Cuál de estas preguntas está mejor redactada?|En los últimos 7 días, ¿cuántos días hizo ejercicio?|¿Con qué frecuencia suele hacer usted ejercicio a menudo?|¿Hace el necesario ejercicio físico que su salud le exige?|Fija un periodo concreto. «A menudo» es vago y «necesario» orienta la respuesta.",
      "En una entrevista presencial, muchas personas declaran reciclar más de lo que reciclan. ¿Qué sesgo es el más probable?|Deseabilidad social|Aquiescencia|Efecto de orden|Se contesta lo que queda bien ante el entrevistador. La aquiescencia sería asentir a cualquier afirmación.",
      "«¿Apoya usted la necesaria mejora del parque?» es una pregunta…|tendenciosa|doble|incompleta|El adjetivo «necesaria» empuja a apoyarla. Una alternativa es preguntar si está a favor o en contra de la reforma."
    ],
    inc: [
      "Sobre los tipos de preguntas|Las abiertas se analizan sin necesidad de codificar|Las cerradas ofrecen alternativas de respuesta|Las filtro llevan a cada persona a su bloque|Las preguntas abiertas recogen matices, pero sus respuestas hay que codificarlas antes de analizarlas."
    ],
    seq: [
      "Fases de una encuesta|Fijar el objetivo>Definir la población y el marco muestral>Elegir el modo>Redactar el cuestionario>Probarlo con entrevistas cognitivas y un piloto>Hacer el trabajo de campo>Codificar, ponderar, analizar e informar"
    ],
    cls: [] },
  { t: "A quién se elige y cómo",
    tip: "Un muestreo es probabilístico si cada persona tiene una probabilidad conocida y mayor que cero, no necesariamente igual. Los estratos son homogéneos por dentro y se muestrean todos, mientras que los conglomerados deberían ser variados por dentro y solo se eligen algunos. El muestreo por cuotas no es probabilístico. Y una muestra enorme no corrige el sesgo, como mostró el Literary Digest.",
    v: [
      "Muestreo probabilístico=Cada persona tiene una probabilidad conocida y mayor que cero de ser elegida",
      "Muestreo sistemático=Elige a uno de cada k tras un inicio al azar",
      "Estrato=Grupo homogéneo por dentro, del que siempre se extrae parte de la muestra",
      "Conglomerado=Grupo natural, idealmente variado por dentro, del que solo se eligen algunos",
      "Muestreo polietápico=Combina varias fases, como municipios, barrios y hogares",
      "Muestreo por cuotas=Imita las proporciones de la población sin azar en la selección final",
      "Bola de nieve=Unos participantes llevan a otros, útil con poblaciones ocultas",
      "Error de cobertura=El que se debe a las personas que la lista deja fuera"
    ],
    g: [
      "Los estratos son ___ por dentro.|homogéneos|heterogéneos|incidentales",
      "El muestreo por conglomerados suele ___ la precisión.|reducir|aumentar|duplicar",
      "Un riesgo propio del muestreo sistemático son las listas con ___.|ciclos|estratos|cuotas",
      "Si las probabilidades de selección son distintas pero conocidas, se compensa con ___.|ponderaciones|más respuestas|cuotas",
      "La pérdida de precisión de los conglomerados se calcula con la ___ y el tamaño del grupo.|correlación intraclase|odds ratio|tasa de respuesta"
    ],
    tf: [
      "Para que un muestreo sea probabilístico, todas las personas deben tener la misma probabilidad de ser elegidas.|F|Basta con que sea conocida y mayor que cero. Si es desigual, se compensa con ponderaciones.",
      "El muestreo por cuotas es probabilístico porque reproduce las proporciones de la población.|F|Imita las proporciones, pero no hay azar en la selección final ni probabilidades conocidas.",
      "El fracaso del Literary Digest en 1936 se explica en buena parte por quién decidió responder.|V",
      "El muestreo por rutas solo es probabilístico si hay azar y probabilidades conocidas en todas las fases.|V"
    ],
    q: [
      "Se sortean 15 colegios de una provincia y se encuesta a todo su alumnado de 4.º de ESO. ¿Qué muestreo es?|Conglomerados|Estratificado|Por cuotas|Se eligen al azar grupos naturales y se estudia a sus miembros. En el estratificado habría alumnos de todos los grupos.",
      "Se encuesta a 900 estudiantes, 30 por aula, con una CCI de 0,05 (datos supuestos). ¿A cuántas personas de un muestreo simple equivalen, aproximadamente?|367|900|45|900 / [1 + 29 × 0,05] es 900 / 2,45, unas 367. Compañeros de aula se parecen y aportan menos información.",
      "Se divide una ciudad en tramos de edad y se sortean personas dentro de cada tramo. ¿Qué muestreo es?|Estratificado|Conglomerados|Sistemático|Se muestrea en todos los tramos, que son homogéneos en edad. Suele aumentar la precisión.",
      "Para estudiar a personas que consumen una droga ilegal, cada participante presenta a otros. ¿Qué muestreo es?|Bola de nieve|Intencional|Incidental|Unos participantes llevan a otros. Es un muestreo no probabilístico útil con poblaciones ocultas."
    ],
    inc: [
      "Sobre los conglomerados|Se extraen personas de todos los grupos|Suelen abaratar el trabajo de campo|Conviene que sean variados por dentro|Muestrear en todos los grupos es propio del estratificado. Aquí solo se trabaja en algunos, elegidos al azar."
    ],
    seq: [],
    cls: [
      "Tipo de muestreo|Probabilístico: sistemático; estratificado; por conglomerados; polietápico|No probabilístico: por cuotas; bola de nieve; incidental; intencional"
    ] },
  { t: "Cuántas personas hacen falta",
    tip: "Para estimar una proporción, la muestra depende del margen de error, de la confianza y de la proporción esperada, y sin datos previos se usa p de 0,5. Reducir el margen a la mitad exige aproximadamente cuadruplicar la muestra. El tamaño de la población apenas importa si es grande. El margen publicado suele cubrir solo el error de muestreo, no la cobertura ni la no respuesta.",
    v: [
      "Margen de error=Semiamplitud del intervalo de confianza, que suele recoger solo el error de muestreo",
      "Proporción de 0,5=Valor sin datos previos, que da la máxima variabilidad y la muestra más grande",
      "Corrección de población finita=Reduce la n si la muestra es una parte apreciable del total",
      "Error total=Suma muestreo, cobertura, no respuesta, medida, procesamiento y ajuste",
      "Ponderación=Da más peso a los grupos poco representados",
      "Sesgo de no respuesta=Error que surge si quienes no contestan difieren en lo que se mide",
      "Respuestas válidas=Lo que calcula la fórmula de n, frente al número de invitaciones",
      "Bradley et al. (2021)=Mostraron que una encuesta masiva erró en 17 puntos la vacunación"
    ],
    g: [
      "Con p de 0,5, confianza del 95 % y población muy grande, un margen de ±5 % exige ___ respuestas.|385|1.068|2.401",
      "Para reducir el margen a la mitad, la muestra debe ser aproximadamente ___.|el cuádruple|el doble|el triple",
      "Si no se sabe nada de la proporción esperada, se usa p de ___.|0,5|0,05|0,95",
      "Para pasar de respuestas a invitaciones, se ___ por la tasa de respuesta esperada.|divide|multiplica|pondera",
      "Groves y Peytcheva (2008) hallaron que la tasa de respuesta predice ___ el sesgo.|mal|bien|con exactitud"
    ],
    tf: [
      "Una ciudad de 100.000 habitantes necesita casi la misma muestra que un país entero para un margen de ±5 %.|V",
      "Una tasa de respuesta baja invalida por sí sola los resultados de una encuesta.|F|Lo decisivo es si quienes responden difieren de los demás en lo que se mide.",
      "Enviar más invitaciones corrige el sesgo de no respuesta.|F|Consigue más respuestas, pero no corrige el sesgo si quienes no contestan difieren en lo medido.",
      "Para tener el mismo margen en cada grupo de edad, cada grupo necesita su propia muestra.|V"
    ],
    q: [
      "Un centro de 10.000 estudiantes necesita 370 respuestas para un margen de ±5 % y espera un 50 % de respuesta. ¿Cuántas invitaciones debe enviar?|740|555|185|370 / 0,50 son 740. La fórmula da respuestas válidas, no invitaciones, y multiplicar por 0,50 daría 185.",
      "Una encuesta con 250.000 respuestas semanales acierta menos que otra de 1.000. ¿Qué explicación es la mejor?|La selección estaba sesgada|El margen de muestreo era mayor|La población era demasiado grande|Más muestra reduce el error de muestreo, no el sesgo. Es lo que mostraron Bradley et al. (2021).",
      "En una encuesta sobre soledad contestan sobre todo los jóvenes menos solitarios. ¿Qué logra ponderar por edad?|Corrige la edad, no ese sesgo|Corrige la edad y la soledad|Empeora siempre el error total|Dar más peso a los jóvenes no soluciona que los que contestan sean los menos solitarios.",
      "Si el objetivo es comparar dos grupos y detectar un efecto, ¿en qué se basa el cálculo de n?|En la potencia|En el margen de error|En el tamaño de la población|La fórmula del margen sirve para estimar una proporción. Para detectar efectos se calcula la potencia."
    ],
    inc: [
      "Sobre el tamaño muestral|Depende sobre todo del tamaño de la población|Aumenta si se usan conglomerados|Es máximo cuando p vale 0,5|En poblaciones grandes, el tamaño de la población apenas cuenta. Solo se nota si la muestra es una parte apreciable."
    ],
    seq: [
      "Cálculo del tamaño muestral para una proporción|Elegir p, margen y confianza>Calcular n para una población muy grande>Aplicar la corrección de población finita si procede>Redondear hacia arriba>Dividir por la tasa de respuesta esperada"
    ],
    cls: [] },
  { t: "Una foto, un panel o una tendencia",
    tip: "La encuesta transversal estima la prevalencia, pero no el cambio ni la incidencia. El panel pregunta a las mismas personas y descubre el cambio bruto. La tendencia toma muestras nuevas y solo estima el cambio neto. El panel ordena los cambios en el tiempo, pero no garantiza la causalidad, y cambiar de modo entre olas puede crear cambios falsos.",
    v: [
      "Encuesta transversal=Pregunta una sola vez a una muestra y estima la prevalencia",
      "Panel=Pregunta a las mismas personas en varias olas",
      "Serie de tendencia=Toma muestras nuevas en cada ola con las mismas preguntas",
      "Encuesta de cohorte=Sigue la evolución de las personas de una misma generación",
      "Cambio neto=Saldo global de la población entre dos olas",
      "Cambio bruto=Proporción de personas que varían entre olas, visible solo si son las mismas",
      "Prevalencia=Proporción de personas que presentan algo en un momento dado",
      "Panel en línea abierto=Admite a quien quiera apuntarse y es vulnerable a respuestas falsas"
    ],
    g: [
      "Entrevistar cada año a una muestra nueva con las mismas preguntas es un diseño de ___.|tendencia|panel|cohorte histórica",
      "Solo el ___ permite conocer el cambio bruto.|panel|transversal|diseño de tendencia",
      "Una única foto puede informar de la ___, pero no de la incidencia.|prevalencia|causalidad|tendencia",
      "Los riesgos propios del panel son el abandono y la ___.|práctica|cobertura|interferencia",
      "Si entre una ola telefónica y otra por internet cambian las respuestas, parte puede deberse al ___.|modo|estrato|tamaño"
    ],
    tf: [
      "Si el porcentaje de apoyo no varía entre dos olas, nadie ha cambiado de opinión.|F|El cambio neto puede ser 0 y el bruto, alto: los cambios en sentidos contrarios se compensan.",
      "El panel garantiza la causalidad porque ordena los cambios en el tiempo.|F|El orden apoya una explicación, pero un factor previo podría explicar ambas cosas.",
      "Sin entrevistador suelen confesarse más conductas mal vistas.|V",
      "Que muchos menores de 30 años de una muestra voluntaria digan tener licencia de submarino nuclear delata respuestas falsas.|V"
    ],
    q: [
      "Entre dos olas de un panel de 100 personas, 15 pasan del sí al no y 25 del no al sí (datos supuestos). ¿Cuáles son los cambios neto y bruto?|Neto de 10 y bruto de 40|Neto de 40 y bruto de 10|Neto de 0 y bruto de 25|El neto es el saldo, 25 menos 15 (10 puntos más de sí). El bruto suma a todas las personas que cambian, 40 de 100.",
      "Se entrevista cada año a 2.000 personas distintas con las mismas preguntas. ¿Qué se puede estimar?|El cambio neto de la población|El cambio bruto de las personas|El efecto causal del tiempo|Es una serie de tendencia: al cambiar las personas solo se conoce el saldo global.",
      "Un estudio quiere saber qué personas concretas empiezan a sentirse solas tras jubilarse. ¿Qué encuesta necesita?|Un panel|Una tendencia|Una transversal|Hay que preguntar a las mismas personas en varias olas. La tendencia no dice quién cambió.",
      "¿Qué diferencia prevalencia e incidencia?|La primera cuenta los existentes y la segunda, los nuevos|La primera exige un panel y la segunda, una sola medida|La primera usa proporciones y la segunda, odds ratio|La prevalencia es la proporción que presenta algo en un momento y la incidencia, los casos nuevos en un periodo."
    ],
    inc: [
      "Sobre las encuestas en varias olas|La tendencia entrevista siempre a las mismas personas|El panel sufre el abandono de participantes|La tendencia estima el cambio neto|Si se vuelve a entrevistar a las mismas personas, ya no es una serie de tendencia, sino un panel."
    ],
    seq: [],
    cls: [
      "Encuesta según a quién pregunta y qué estima|Panel: mismas personas en varias olas; cambio bruto|Tendencia: muestras nuevas en cada ola; cambio neto|Transversal: una muestra una sola vez; prevalencia"
    ] }
] },
{ n: 16, t: "Analizar e integrar", cap: 7, pir: "alta", mods: [
  { t: "Una base de datos en orden",
    tip: "La regla básica es una fila por unidad, una columna por variable y un valor por celda, con un libro de códigos y una copia original intacta. Un valor atípico se investiga, no se expulsa por sistema. Los datos perdidos pueden serlo completamente al azar, al azar condicionado a lo observado o no al azar, y los datos solos no aseguran cuál se cumple. La normalidad se valora en los residuos.",
    v: [
      "Formato ancho=Una fila por persona, con cada momento en una columna",
      "Formato largo=Una fila por cada medida de cada persona",
      "Libro de códigos=Documento que explica cada variable de la base, sus valores y su significado",
      "Pérdida completamente al azar=Ausencia de datos que no depende de nada relevante, como una avería",
      "Pérdida al azar condicionada=La ausencia depende de algo observado, como la edad conocida",
      "Dato perdido no al azar=Ausencia que depende del propio valor que no se ha observado",
      "Valor atípico=Observación extrema que se investiga antes de decidir qué hacer con ella",
      "Datos seudonimizados=Una clave separada permite volver a la persona"
    ],
    g: [
      "El ANOVA de medidas repetidas suele pedir el formato ___.|ancho|largo|abierto",
      "La normalidad se valora en los ___, no en la VD de toda la muestra mezclada.|residuos|pretests|códigos",
      "Si las varianzas son desiguales, la primera opción es la prueba de ___.|Welch|Mann-Whitney|ji cuadrado",
      "Rellenar los huecos con la media reduce de forma artificial la ___.|variabilidad|muestra|media",
      "Los modelos mixtos suelen pedir el formato ___.|largo|ancho|agregado"
    ],
    tf: [
      "Una prueba de normalidad significativa obliga a usar una prueba no paramétrica.|F|No dicta por sí sola el análisis: con muestras grandes detecta desviaciones sin importancia.",
      "Los criterios de exclusión de casos deben fijarse antes de ver los resultados y comunicarse siempre.|V",
      "Examinar los datos permite asegurar si la pérdida fue al azar o no al azar.|F|Los datos por sí solos no permiten asegurar cuál de los tipos de pérdida se cumple.",
      "Un cuestionario sin contestar sobre cigarrillos no debe registrarse como cero cigarrillos.|V"
    ],
    q: [
      "En un estudio sobre depresión faltan sobre todo las respuestas de quienes peor se encuentran, precisamente por su estado. ¿Qué tipo de pérdida es?|No al azar|Completamente al azar|Al azar condicionada a lo observado|La ausencia depende del propio valor no observado. Es la situación más difícil de tratar.",
      "Una persona tarda el triple que las demás en una tarea, pero el tiempo es posible. ¿Qué es lo adecuado?|Revisarlo y aplicar los criterios previos|Eliminarlo, porque distorsiona la media|Sustituirlo por la media de su grupo|Puede ser un dato auténtico. No se borra un caso solo por ser extremo, ni se reemplaza por sistema.",
      "Los más jóvenes contestan menos a una encuesta, y se conoce la edad de todos. ¿Qué tipo de pérdida puede suponerse?|Al azar condicionada a lo observado|Completamente al azar en la muestra|No al azar por el valor no observado|La pérdida depende de la edad, que se conoce y puede tenerse en cuenta en el análisis.",
      "En una base, la ansiedad previa y la posterior están en dos columnas de la misma fila. ¿Qué formato es?|Ancho|Largo|Agregado|Cada fila es una persona. En el largo, cada persona ocuparía dos filas y habría una columna «momento»."
    ],
    inc: [
      "Sobre la preparación de los datos|Los valores atípicos se eliminan por sistema|Se conserva una copia original intacta|Se separan los datos identificativos|Un valor atípico merece una investigación. Si es un error se corrige, y si es posible, se aplican criterios previos."
    ],
    seq: [],
    cls: [
      "Tipo de dato perdido|Completamente al azar: se estropeó una tableta|Al azar condicionado a lo observado: contestan menos los jóvenes y se conoce su edad|No al azar: faltan quienes están peor por estar peor"
    ] },
  { t: "El análisis que pide cada diseño",
    tip: "El análisis se deduce del tipo de VD, del número de VI y niveles, de si se repiten las personas y de cómo se asignaron las condiciones. La relación no funciona al revés: un ANOVA no convierte un estudio en experimento. En un pre-post aleatorizado se prefiere el ANCOVA del postest. Comparar dos valores p intragrupo no demuestra que un tratamiento sea mejor.",
    v: [
      "t de Welch=Análisis habitual con dos grupos independientes y una VD cuantitativa",
      "ANCOVA del postest=Análisis preferido en un pre-post aleatorizado, con el pretest como covariable",
      "Diferencia en diferencias=Análisis habitual con un grupo de control no equivalente",
      "Regresión local=Estima un salto en el corte en una discontinuidad en la regresión",
      "Regresión segmentada=Análisis habitual de una serie temporal interrumpida",
      "Modelo multinivel=Tiene en cuenta que hay personas dentro de aulas o centros",
      "ANOVA factorial=Análisis habitual con dos factores entre grupos",
      "Silberzahn et al. (2018)=Entregaron los mismos datos a 29 equipos, con OR de 0,89 a 2,93"
    ],
    g: [
      "Para dos grupos independientes y una VD cuantitativa, el análisis habitual es la t de ___.|Welch|diferencias|Mann-Whitney",
      "Para un diseño de grupo por tiempo, el análisis habitual es el ANOVA ___.|mixto|factorial|de un factor",
      "En una serie temporal interrumpida, una alternativa a la regresión segmentada son los modelos ___.|ARIMA|factoriales|multinivel",
      "De los 29 equipos de Silberzahn et al. (2018), ___ hallaron un efecto significativo.|20|9|29",
      "Para relacionar dos variables categóricas se usa habitualmente ___.|ji cuadrado|un ANCOVA|la t de Welch"
    ],
    tf: [
      "Usar un ANOVA para comparar sexos convierte el estudio en un experimento.|F|El diseño lo define la manipulación y la asignación, no el análisis empleado.",
      "Si el grupo tratado mejora con p de 0,03 y el control con p de 0,09, el tratamiento ha resultado mejor que el control.|F|Hay que contrastar la diferencia entre los cambios, no comparar dos valores p.",
      "Al informar de un estudio conviene separar los análisis confirmatorios de los exploratorios.|V",
      "Equipos distintos pueden llegar a resultados distintos con los mismos datos sin que haya fraude.|V"
    ],
    q: [
      "Se compara la memoria de tres grupos independientes, con hipótesis concretas fijadas antes. ¿Qué análisis corresponde?|ANOVA con contrastes planificados|ANOVA de medidas repetidas|ANCOVA con el grupo de covariable|Hay más de dos grupos y las personas no se repiten. Los contrastes responden a las hipótesis previas.",
      "Un equipo mide las urgencias cada mes, dos años antes y dos después de una ley. ¿Qué análisis corresponde?|Regresión segmentada|Regresión local en el corte|ANOVA factorial entre grupos|Es una serie temporal interrumpida. La regresión local corresponde a la discontinuidad en la regresión.",
      "¿Qué pregunta NO ayuda a deducir el análisis adecuado según el diseño?|¿Qué prueba ofrece primero el programa?|¿Se repiten las personas en las condiciones?|¿Cómo se asignaron las condiciones?|Se deduce del tipo de VD, del número de VI, de la independencia y de la asignación, no del menú del programa.",
      "¿Cuál es la consecuencia de partir la ansiedad en «altos» y «bajos» para usar un ANOVA?|Se pierde información|Se corrige la asimetría|Se aumenta la precisión|Casi nunca está justificado (MacCallum et al., 2002). Es mejor conservar la variable continua."
    ],
    inc: [
      "Sobre la interpretación de los resultados|Un p no significativo prueba que no hay efecto|Un efecto significativo puede ser trivial|Debe informarse del tamaño del efecto|Un resultado no significativo no prueba la ausencia de efecto. Conviene dar el intervalo y el tamaño del efecto."
    ],
    seq: [],
    cls: [
      "Análisis habitual según el diseño|Grupos independientes: t de Welch; ANOVA factorial|Mismas personas: t de diferencias; ANOVA de medidas repetidas|Dos variables categóricas: ji cuadrado; odds ratio"
    ] },
  { t: "Voces y números: cualitativa y mixta",
    tip: "La investigación cualitativa estudia el significado, la experiencia y el contexto, con muestreo intencional o teórico, análisis iterativo y criterios de rigor propios. Los métodos mixtos integran un componente cualitativo y otro cuantitativo, no basta con añadir dos preguntas abiertas. No hay que confundirlos con el diseño mixto (factor entre y factor intra) ni con el modelo mixto (efectos fijos y aleatorios).",
    v: [
      "Fenomenología=Estudia cómo se vive una experiencia",
      "Etnografía=Estudia cómo funciona la cultura de un grupo",
      "Teoría fundamentada=Construye explicaciones generales a partir de los datos",
      "Saturación=Punto en que los nuevos datos cualitativos dejan de aportar ideas relevantes",
      "Triangulación=Contraste entre fuentes, métodos o investigadores para reforzar una interpretación",
      "Reflexividad=Examen de cómo influye en el estudio quien investiga",
      "Métodos mixtos=Integración de datos cualitativos y cuantitativos en un mismo estudio",
      "Secuencial explicativo=Fase cuantitativa seguida de otra cualitativa que la aclara"
    ],
    g: [
      "En el diseño secuencial exploratorio, la primera fase es ___.|cualitativa|cuantitativa|simultánea",
      "El muestreo ___ elige los nuevos casos según lo que va apareciendo en el análisis.|teórico|estratificado|sistemático",
      "Lincoln y Guba (1985) propusieron credibilidad, transferibilidad, dependencia y ___.|confirmabilidad|aleatorización|representatividad",
      "La guía para informar de entrevistas y grupos, con 32 ítems, es ___.|COREQ|STROBE|SCRIBE",
      "Un modelo con efectos fijos y aleatorios es un ___ mixto.|modelo|diseño|método"
    ],
    tf: [
      "Añadir dos preguntas abiertas a un cuestionario basta para hacer un estudio de métodos mixtos.|F|Hacen falta dos componentes con entidad propia y, sobre todo, su integración.",
      "La saturación consiste en contrastar los resultados con otras fuentes e investigadores.|F|Eso es la triangulación. La saturación es que los nuevos datos ya no aporten ideas relevantes.",
      "Que encuesta y entrevistas discrepen no supone un fracaso de los métodos mixtos.|V",
      "El acuerdo entre codificadores es útil en algunos enfoques cualitativos, pero no obligatorio en todos.|V"
    ],
    q: [
      "Se aplica una escala de agotamiento a 300 docentes y después se entrevista a 15 de los que más puntuaron para entenderlo. ¿Qué diseño es?|Secuencial explicativo|Secuencial exploratorio|Convergente|Va primero lo cuantitativo y las entrevistas aclaran sus resultados. En el exploratorio, el orden es el inverso.",
      "Se escucha a adolescentes hablar de la soledad y, con sus palabras, se crea un cuestionario que se aplica a una muestra amplia. ¿Qué diseño es?|Secuencial exploratorio|Secuencial explicativo|Convergente|Primero se recogen los relatos y después los números. El instrumento construido integra ambas fases.",
      "Un estudio compara dos terapias entre grupos y mide a todos antes y después. ¿Cómo se denomina?|Diseño mixto|Métodos mixtos|Muestreo mixto|Combina un factor entre grupos y otro intrasujeto. Los métodos mixtos integran enfoques cualitativo y cuantitativo.",
      "Una investigadora quiere saber cómo viven los padres la espera de un diagnóstico. ¿Qué enfoque encaja mejor?|Fenomenología|Etnografía|Teoría fundamentada|La fenomenología pregunta cómo se vive una experiencia. La etnografía, cómo funciona la cultura de un grupo."
    ],
    inc: [
      "Sobre el rigor en la investigación cualitativa|Hennink y Kaiser fijaron 17 entrevistas como norma universal|Buscar casos negativos ayuda a reforzar la interpretación|La reflexividad examina cómo influye la persona que investiga|Su rango de 9 a 17 entrevistas vale para muestras homogéneas y objetivos acotados. Cuántas bastan sigue en debate."
    ],
    seq: [],
    cls: [
      "Tres expresiones que se confunden|Métodos mixtos: diseño convergente; secuencial explicativo|Diseño mixto: un factor entre grupos y otro intrasujeto|Modelo mixto: efectos fijos y aleatorios"
    ] },
  { t: "Elegir el diseño adecuado",
    tip: "No existe el mejor diseño en general, sino el más adecuado para una pregunta, con unos límites éticos y unos recursos. Primero se aclara qué se quiere afirmar, luego si se puede manipular y asignar al azar, y siempre qué explicación alternativa sería la más peligrosa. La confianza aumenta cuando varios diseños con debilidades distintas apuntan en la misma dirección.",
    v: [
      "Intención de tratar=Analizar a cada participante en el grupo al que fue asignado",
      "Control activo=Recibe una alternativa con expectativas parecidas, sin el componente evaluado",
      "Lista de espera=Control que solo permite saber si tratar es mejor que aguardar",
      "Discontinuidad en la regresión=Diseño adecuado si una ayuda se concede por un punto de corte exacto",
      "Serie interrumpida con control=Diseño razonable para evaluar una ley con datos previos de varias comunidades",
      "Encuesta probabilística=Opción razonable para estimar cuánta soledad hay en una ciudad",
      "Observación sistemática=Opción razonable si la conducta es visible y el autoinforme no basta",
      "Proyecto SCORE=Replicó el 55,1 % de 274 afirmaciones de ciencias sociales y del comportamiento"
    ],
    g: [
      "Una beca que se concede por nota pide un diseño de ___.|discontinuidad en la regresión|línea base múltiple|casos y controles",
      "En la notación R O X1 O / R O X2 O, la letra R indica ___.|asignación aleatoria|retirada del tratamiento|muestra representativa",
      "Para estudiar cómo cambia el vocabulario con la edad, el diseño más completo es el ___.|secuencial|transversal|retrospectivo",
      "En un cuasiexperimento con dos centros de salud ya formados, la amenaza principal es la ___.|selección|saturación|aquiescencia",
      "La intención de tratar analiza a quien abandona en ___.|el grupo asignado|el grupo de control|un grupo aparte"
    ],
    tf: [
      "Si una aplicación contra el insomnio supera a una lista de espera, queda demostrado el efecto de su componente específico.|F|Solo responde si la aplicación es mejor que esperar. Un control activo separa el componente de la atención.",
      "El experimento aleatorizado es siempre el mejor diseño, sea cual sea la pregunta.|F|El mejor diseño depende de la pregunta, los límites éticos y los recursos. Una prevalencia, por ejemplo, pide una encuesta.",
      "La primera decisión al elegir diseño es qué se quiere afirmar.|V",
      "El 55,1 % de replicación del proyecto SCORE no es la tasa propia de la psicología.|V"
    ],
    q: [
      "Una ayuda se concede a quienes ganan menos de una cantidad exacta y no puede sortearse. ¿Qué diseño estima mejor su efecto?|Discontinuidad en la regresión|Casos y controles emparejados|Retirada de tipo ABAB en hogares|El corte decide quién la recibe, y quienes están cerca de él son comparables. El efecto se estima como un salto.",
      "Un psicólogo evalúa una técnica para la autolesión de un menor. ¿Qué diseño es el más razonable?|Línea base múltiple|Diseño ABAB|Casos y controles|Demuestra el efecto sin retirar la ayuda. Si hay riesgo, las líneas base deben ser muy breves.",
      "Se quiere saber qué precede a un trastorno muy raro y hay pocos recursos. ¿Cuál es el primer paso más viable?|Casos y controles|Cohorte amplia|Experimento aleatorizado|Seguir a miles de personas sería poco viable al principio. La cohorte puede venir después.",
      "Un ensayo con control activo obtiene p de 0,01 a favor de la terapia. ¿Qué indica ese valor?|Incompatibilidad con la hipótesis nula|Un 99 % de probabilidad de que funcione|Una mejoría grande de los pacientes|Un p pequeño no da la probabilidad de que el tratamiento funcione ni el tamaño de la mejoría."
    ],
    inc: [
      "Sobre la elección del diseño|Un buen análisis corrige por sí solo un mal diseño|La ética puede impedir manipular la variable|Un punto de corte abre una alternativa al sorteo|Ninguna técnica estadística arregla por sí sola un mal diseño, que condiciona el análisis y la conclusión."
    ],
    seq: [
      "Preguntas para elegir un diseño|¿Qué quiero afirmar?>¿Se puede manipular la VI?>¿Se puede asignar al azar?>¿Trato con grupos o con un caso?>¿Qué explicación alternativa es la más peligrosa?"
    ],
    cls: [
      "Diseño según lo que se quiere saber|Atribuir una causa: experimento con control activo; discontinuidad en la regresión|Describir una población: encuesta probabilística|Comprender una experiencia: entrevistas cualitativas"
    ] }
] }
);

SP.register(window.COURSE);
})({});
