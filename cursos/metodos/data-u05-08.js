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
