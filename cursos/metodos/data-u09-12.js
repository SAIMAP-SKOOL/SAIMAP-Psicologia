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
