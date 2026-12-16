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
