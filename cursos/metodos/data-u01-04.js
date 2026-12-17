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
