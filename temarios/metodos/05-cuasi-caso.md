# Capítulo 5 · Cuando no se puede sortear: cuasiexperimentos y caso único

Muchas intervenciones se aplican donde el sorteo es imposible: una ley que afecta a toda una comunidad, un programa que adopta un colegio entero o un tratamiento para una sola persona. Este capítulo explica cómo obtener conclusiones causales razonables en esas situaciones. La clave es siempre la misma: construir una buena predicción de lo que habría ocurrido sin la intervención.

## Unidad 12 · Evaluar sin asignación aleatoria

**Objetivos:** distinguir un cuasiexperimento de un experimento y de un preexperimento; reconocer las amenazas propias de cada diseño y cómo reducirlas; interpretar los patrones de un diseño con grupo de control no equivalente; explicar la lógica de la discontinuidad en la regresión y de las series temporales interrumpidas.

### 12.1 El riesgo de comparar poco

Un **cuasiexperimento** introduce o manipula una intervención, pero **sin asignación aleatoria** de los participantes. Lo que falta es el azar, no la manipulación. Se recurre a él cuando los grupos ya están formados, cuando sortear no sería ético o cuando la decisión depende de otros, como ocurre con una ley.

Sin sorteo, nada garantiza que los grupos fueran comparables de partida. Por eso todo cuasiexperimento debe responder a una pregunta: **¿qué habría pasado sin la intervención?** Los diseños se distinguen por la calidad de su respuesta.

Los que apenas responden se llaman **preexperimentales**. Sirven para probar un procedimiento o generar hipótesis, pero no para atribuir causas.

| Diseño | Notación | Problema principal |
| --- | --- | --- |
| Un grupo, solo postest | `X O` | No hay con qué comparar |
| Postest con control no equivalente | `NR X O / NR – O` | Selección: los grupos podían diferir antes |
| Un grupo, pretest y postest | `O X O` | Historia, maduración, administración de pruebas y regresión a la media |

El tercero es el más engañoso, porque parece mostrar un cambio. Un ejemplo ficticio: un instituto pasa una escala de ansiedad ante los exámenes, con media 50, y ofrece un taller a quienes puntúan más alto. El grupo elegido tiene una media de 70. Dos meses después, la media es 64. ¿Ha funcionado el taller?

No se puede saber. Si la correlación entre las dos medidas es de 0,70, la segunda media **esperada sin hacer nada** es 50 + 0,70 × 20 = 64. La **regresión a la media** bastaría para explicar toda la mejora. Aparece siempre que se elige a personas por una puntuación extrema y la medida no es perfecta (Barnett et al., 2005). Además, pueden haber acabado los exámenes (historia), los alumnos pueden haberse adaptado al curso (maduración) o conocer ya la escala (administración de pruebas).

Un caso muy citado sobre este riesgo es *Scared Straight*, un programa que llevaba a jóvenes a prisiones para disuadirlos de delinquir. La idea parecía convincente. Sin embargo, el metaanálisis de siete ensayos de Petrosino et al. (2013) encontró **más delitos entre quienes recibieron el programa** que entre quienes no recibieron nada: *odds ratio* de 1,68, con un intervalo de 1,20 a 2,36. Sin un grupo de comparación, ese daño podría pasar inadvertido.

La validez interna de los cuasiexperimentos suele ser menor que la de un experimento aleatorizado, pero hay grandes diferencias entre ellos. Como orden orientativo, la discontinuidad en la regresión y las series interrumpidas con control ofrecen más garantías. Les siguen los diseños con grupo de control no equivalente y pretest. Los preexperimentos quedan al final. A cambio, muchos se realizan en contextos reales, lo que puede facilitar la aplicación de los resultados. Esa ventaja no es automática: lo que funciona en un colegio puede no funcionar en otro.

### 12.2 Grupos no equivalentes y cohortes

El cuasiexperimento más habitual es el **diseño pretest-postest con grupo de control no equivalente** (GCNE): `NR O X O / NR O – O`. Dos grupos ya formados, por ejemplo dos clases, se miden antes y después; solo uno recibe la intervención. El pretest no iguala los grupos, pero muestra cuánto diferían en lo medido. El control, por su parte, recoge la historia y la maduración **que ambos comparten**.

La interpretación depende del patrón de medias. En estos cuatro ejemplos ficticios, las puntuaciones altas son mejores:

| Patrón | Tratado | Control | Lectura |
| --- | --- | --- | --- |
| 1 | 10 → 16 | 10 → 10 | Parten igual y solo cambia el tratado: compatible con un efecto |
| 2 | 10 → 14 | 16 → 16 | Se acercan: vigilar la regresión a la media |
| 3 | 14 → 20 | 10 → 13 | Suben los dos y se separan: vigilar selección × maduración |
| 4 | 10 → 16 | 14 → 14 | Se cruzan: el más convincente, aunque no infalible |

![](patrones-gcne.png)

Figura 12.1. **Cuatro patrones en un diseño con grupo de control no equivalente.** Cada panel une el pretest y el postest del grupo tratado y del control, con los valores de la tabla. Ejemplo ficticio. Elaboración propia.

Como muestra la figura 12.1, en el patrón 4 el grupo que partía peor acaba por encima. La regresión a la media puede acercar un grupo extremo a su promedio, pero difícilmente explica que supere a otro que iba por delante. En el patrón 3, en cambio, el grupo tratado podría estar mejorando más deprisa desde antes: es la interacción **selección × maduración**.

La **diferencia en diferencias** resume el efecto: al cambio del grupo tratado se le resta el cambio del control. Su supuesto central son las **tendencias paralelas**: sin la intervención, ambos grupos habrían cambiado lo mismo. Varios pretests ayudan a valorar ese supuesto, pero no lo demuestran.

El diseño se refuerza de varias maneras:

- Elegir un control lo más parecido posible y tomar al menos dos pretests.
- Añadir una **VD no equivalente**, que no debería cambiar con la intervención. Si un programa de cálculo mejora también la ortografía, quizá actúe otra cosa.
- Ajustar por covariables o con **puntuaciones de propensión**, que estiman la probabilidad de recibir el tratamiento. Solo corrigen lo observado. El ANCOVA tampoco «iguala» grupos preexistentes (Miller y Chapman, 2001).

Con buenas covariables, el ajuste puede ayudar mucho. Shadish et al. (2008) sortearon si los participantes serían aleatorizados o elegirían su condición, y el ajuste redujo gran parte del sesgo. Ese resultado no vale para covariables pobres.

El **diseño de cohortes institucionales** compara promociones sucesivas de un mismo centro. Por ejemplo, los alumnos de primero de este curso reciben tutorías y se comparan con los del curso anterior, que no las tuvieron. Suelen parecerse más entre sí que los de dos centros distintos, aunque eso no garantiza su equivalencia. Las amenazas son la **historia** (cada promoción vive un año diferente) y los **cambios en el ingreso**.

### 12.3 Asignar por un punto de corte

A veces la ayuda se concede según una regla: beca por debajo de cierta nota, refuerzo por encima de cierta puntuación. Esa regla permite uno de los cuasiexperimentos más sólidos: la **discontinuidad en la regresión**, `C O X O / C O – O`. La presentaron Thistlethwaite y Campbell (1960) al estudiar el efecto de unas becas.

Los participantes se asignan **solo** por un **punto de corte** en una variable previa. Los grupos son claramente distintos, pero se conoce con exactitud por qué lo son. Quienes quedan justo a un lado y a otro del corte, en cambio, se parecen mucho: entre una nota de 4,9 y una de 5,1 apenas hay diferencia. Si en ese punto la VD da un **salto**, la explicación más razonable es la intervención.

Un ejemplo ficticio. Un centro da una beca de apoyo a quienes tienen una nota previa de 5 o menos, y al final del curso mide el rendimiento. Sin beca, el rendimiento esperado es 10 + 0,8 × nota; con beca, 4 puntos más. En el corte, la recta sin beca predice 14 y la recta con beca, 18.

![m](discontinuidad-regresion.png)

Figura 12.2. **Discontinuidad en la regresión.** La nota previa decide quién recibe la beca (5 o menos). La VD crece 0,8 por cada punto de nota, y en el corte aparece un salto de 4 puntos, que es el efecto estimado. Datos simulados. Elaboración propia.

El salto de la figura 12.2 no coincide con la diferencia entre las medias de los grupos. Si los becados tienen una nota media de 4 y los demás de 7, sus rendimientos medios serán 17,2 y 15,6. La diferencia es de solo 1,6 puntos, aunque el efecto es de 4, porque los becados partían de peor nota. Hay que modelar la relación y medir la distancia entre las dos líneas **en el corte**.

La conclusión depende de tres **supuestos**:

1. Nadie puede manipular con precisión su puntuación para caer en el lado que le conviene. Si los profesores «redondean» notas para dar becas, la lógica se rompe.
2. La relación entre la variable previa y la VD está bien modelada. Una curva tratada como recta puede crear un salto falso.
3. No cambia otra cosa en el mismo punto. Si con un 5 también se accede a clases de apoyo, los dos efectos se confunden.

En una discontinuidad **nítida**, el corte decide siempre quién recibe el tratamiento. En una **difusa**, solo cambia la probabilidad de recibirlo, por ejemplo porque algunos renuncian a la beca.

El diseño tiene dos costes. Estima un **efecto local**, válido en torno al corte: no informa de qué haría la beca en alumnos con un 9. Además, necesita más participantes que un ensayo aleatorizado equivalente. A cambio, sus resultados pueden acercarse mucho a los del experimento. En 15 comparaciones entre ambos diseños, Chaplin et al. (2018) encontraron un sesgo medio inferior a 0,01 desviaciones típicas.

### 12.4 Interrumpir, retirar y repetir

Cuando no hay grupo de control, el propio grupo puede servir de comparación si se mide más veces o si la intervención aparece y desaparece.

En el diseño de **retirada**, `O X O (X) O`, la X entre paréntesis indica que se quita el tratamiento. Si la VD mejora al aplicarlo y empeora al retirarlo, la explicación causal gana fuerza: un suceso externo tendría que haber coincidido con los dos momentos. El diseño de **tratamiento repetido**, `O X O (X) O X O`, añade una nueva introducción y busca el cambio esperado cada vez. Ambos exigen que el efecto sea reversible y que retirar la ayuda sea ético. La misma lógica, aplicada a un solo caso, se desarrolla en la Unidad 13.

La **serie temporal interrumpida** toma muchas medidas antes y después de una única intervención: `O O O O X O O O O`. Las medidas previas revelan la tendencia, y esa tendencia se prolonga como predicción. Es la opción natural para evaluar leyes y reformas. Campbell (1969) defendió tratar las reformas sociales como experimentos que hay que evaluar; el control de la velocidad en Connecticut es su ejemplo clásico.

El efecto puede tomar varias formas:

- **Cambio de nivel:** la serie sube o baja de golpe.
- **Cambio de pendiente:** la tendencia se acelera, se frena o se invierte.
- Inmediato o **demorado**, permanente o **temporal**.

![](serie-interrumpida.png)

Figura 12.3. **Serie temporal interrumpida con serie de control.** Doce meses antes y doce después de la intervención. La serie tratada baja de nivel y su tendencia se invierte; la de control mantiene su tendencia ascendente. Datos simulados. Elaboración propia.

Un pre-post con una sola medida previa no distingue un efecto de una tendencia que ya existía. La serie sí, siempre que el patrón anterior sea claro. Por eso controla mejor la maduración. Su amenaza principal es la **historia**: otro suceso ocurrido a la vez que la intervención. También hay que vigilar la **instrumentación** (cambia la forma de registrar) y la **estacionalidad** (ciclos que se repiten, como el final de curso).

Añadir una **serie de control** mejora mucho el diseño. En la figura 12.3, un suceso general habría afectado a las dos series, pero solo cambia la tratada. Si no hay otro grupo disponible, sirve una VD de control. Para evaluar una norma sobre el alcohol, por ejemplo, se pueden comparar las urgencias por intoxicación con otras que la norma no debería alterar.

Las medidas próximas en el tiempo suelen parecerse entre sí: hay **autocorrelación**. Tratarlas como independientes puede dar una precisión falsa. Se usan la **regresión segmentada**, que estima los cambios de nivel y de pendiente, o los modelos **ARIMA**. Bernal et al. (2017) ofrecen una guía práctica. No existe un número mágico de puntos: depende de la variabilidad, la tendencia y los ciclos de la serie.

### Ejemplo resuelto

**Diferencia en diferencias con el patrón 3 (datos ficticios).** Una clase sigue un programa de comprensión lectora y pasa de 14 a 20 puntos. Otra clase, sin programa, pasa de 10 a 13.

| Grupo | Pretest | Postest | Cambio |
| --- | --- | --- | --- |
| Tratado | 14 | 20 | 20 − 14 = 6 |
| Control | 10 | 13 | 13 − 10 = 3 |

**Paso 1. Cambio del tratado.** Son 6 puntos, pero incluyen lo que la clase habría mejorado de todos modos.

**Paso 2. Cambio del control.** Son 3 puntos: la mejora sin programa.

**Paso 3. Restar.** 6 − 3 = **3 puntos** atribuibles al programa, si se cumple el supuesto.

**Paso 4. Comprobar.** Sin programa, la clase tratada habría llegado a 14 + 3 = 17. Obtuvo 20, y 20 − 17 = 3.

**Paso 5. Valorar el supuesto.** El resultado exige tendencias paralelas. La clase tratada partía por delante y quizá ya progresaba más deprisa; en ese caso, los 3 puntos exagerarían el efecto. Comparar solo los postests (7 puntos) o mirar solo al grupo tratado (6) habría inflado la conclusión.

### Consenso y debate

**Consenso:** un pre-post sin control no permite atribuir el cambio a la intervención. Los cuasiexperimentos no valen todos lo mismo: con una regla de asignación conocida y bien analizada, la discontinuidad en la regresión puede acercarse mucho al ensayo aleatorizado (Chaplin et al., 2018).

**Debate:** hasta dónde puede el ajuste estadístico sustituir al sorteo. Los resultados de Shadish et al. (2008) son alentadores cuando las covariables son buenas, pero nunca se sabe con certeza si falta alguna importante. También se discute cuándo hablar de causas sin experimento. Hernán (2018) y Grosz et al. (2020) defienden declarar la pregunta causal y sus supuestos, en lugar de esconderla tras «se asocia».

### Mito frecuente

**Mito:** «Si los participantes mejoran entre el antes y el después, el programa funciona».

**Realidad:** el cambio puede deberse a la historia, la maduración, la repetición de la prueba o la regresión a la media, sobre todo si se eligió a los casos más extremos (Barnett et al., 2005). Un programa puede incluso perjudicar sin que se note. En los ensayos sobre *Scared Straight*, los jóvenes que participaron delinquieron más que los que no recibieron nada (Petrosino et al., 2013).

### Conceptos clave

| Concepto | Definición |
| --- | --- |
| Cuasiexperimento | Estudio con intervención, pero sin asignación aleatoria de los participantes |
| Preexperimento | Diseño sin comparación suficiente para atribuir causas, como `X O` u `O X O` |
| Grupo de control no equivalente | Grupo de comparación ya formado, que puede diferir del tratado antes de empezar |
| Diferencia en diferencias | Cambio del grupo tratado menos cambio del grupo de control |
| Tendencias paralelas | Supuesto de que, sin intervención, ambos grupos habrían cambiado lo mismo |
| Discontinuidad en la regresión | Diseño que asigna por un punto de corte y estima el salto de la VD en él |
| Efecto local | Efecto válido en torno al punto de corte, no para toda la población |
| Serie temporal interrumpida | Muchas medidas antes y después de una intervención, para ver si cambia la serie |

### Clave PIR

**Prioridad alta.** Se pide identificar el diseño a partir de un caso: la asignación por punto de corte señala la discontinuidad en la regresión, y muchas medidas antes y después, la serie temporal interrumpida. Trampa típica: creer que en un cuasiexperimento no se manipula la VI, cuando lo que falta es el azar. Otra: confundir las amenazas. La principal de la serie simple es la historia; la del postest con control no equivalente, la selección.

### Autoevaluación

**1.** ¿Qué diferencia a un cuasiexperimento de un experimento?
a) No se introduce ninguna intervención
b) No hay un grupo de comparación
c) No hay asignación aleatoria

**2.** Un hospital ofrece un programa a los pacientes con peores puntuaciones en una escala de dolor y vuelve a medirlos al mes, sin grupo de control. Aunque el programa no sirva, cabe esperar…
a) una mejora por regresión a la media
b) un empeoramiento por maduración
c) una puntuación media idéntica

**3.** El grupo tratado pasa de 20 a 29 y el control, de 18 a 22. La diferencia en diferencias es…
a) 9 puntos
b) 5 puntos
c) 7 puntos

**4.** En una discontinuidad en la regresión, el efecto del tratamiento se estima como…
a) la diferencia entre las medias totales de los dos grupos
b) la pendiente de la recta en el grupo que recibe el tratamiento
c) el salto de la VD en el punto de corte de la variable previa

**5.** ¿Cuál es la amenaza principal en una serie temporal interrumpida con un solo grupo?
a) Un suceso externo que coincide con la intervención
b) La diferencia inicial entre el grupo tratado y el control
c) La falta de medidas previas para conocer la tendencia

### Soluciones

**1 c.** Hay intervención y puede haber grupo de control; lo que falta es el azar. **2 a.** Al elegir a los casos extremos con una medida imperfecta, la segunda media tiende a acercarse al centro. **3 b.** El tratado cambia 9 y el control, 4: 9 − 4 = 5; los 7 puntos son la diferencia entre postests. **4 c.** Las medias totales mezclan el efecto con la diferencia previa entre los grupos. **5 a.** Es la historia; la selección inicial requiere dos grupos, y las medidas previas son justamente el punto fuerte de la serie.

## Unidad 13 · Experimentar con un solo caso

**Objetivos:** explicar cómo un caso puede ser su propio control mediante medidas repetidas; comparar la lógica y los límites de los diseños de retirada, línea base múltiple, tratamientos alternos y cambio de criterio; analizar un gráfico de caso único de forma visual y con un índice de solapamiento.

### 13.1 La línea base como predicción

Los **diseños de caso único** estudian a fondo una unidad, o unas pocas, midiendo su conducta **muchas veces** mientras se introducen cambios planificados. El caso puede ser una persona, una pareja o una clase entera tratada como unidad. Cada caso es **su propio control**: se compara consigo mismo en condiciones distintas. Su enfoque es **idiográfico**, porque interesa lo que le ocurre a ese caso y no la media de un grupo.

No equivalen a un relato clínico. Una historia clínica puede ser rica y sugerente, pero si no hay medidas repetidas ni cambios controlados, no permite descartar explicaciones alternativas. Tampoco son una serie temporal interrumpida. Esta suele usar datos de grupo y un único suceso; en el caso único, el investigador **manipula las fases**.

La notación es sencilla: **A** es la línea base, sin intervención, y **B** es la intervención. Una segunda intervención se llama C, y BC indica que se aplican las dos juntas.

La **línea base** cumple tres funciones:

1. **Describe** la conducta antes de intervenir.
2. **Predice** cómo seguiría si no se hiciera nada.
3. Sirve de **comparación** para las fases siguientes.

La segunda función es la más importante. La línea base aproxima el contrafáctico, igual que el grupo de control en un experimento. De ahí que deba prolongarse **hasta que sea estable**: con poca variabilidad y sin una tendencia en la dirección de la mejora esperada.

Un ejemplo ficticio. Nora tiene 9 años y se levanta de la silla durante los deberes. Antes de intervenir, sus padres cuentan las veces que lo hace cada tarde. Estas son cuatro líneas base posibles:

| Línea base | Tardes 1 a 6 | Qué conviene hacer |
| --- | --- | --- |
| Estable | 8, 9, 8, 9, 8, 9 | Se puede empezar: predice entre 8 y 9 |
| Ya mejora | 12, 11, 9, 8, 7, 5 | Esperar: podría seguir bajando sin ayuda |
| Muy variable | 2, 11, 5, 13, 3, 9 | Alargarla y buscar de qué depende |
| Empeora | 5, 6, 7, 9, 10, 12 | Se puede empezar: una bajada contradiría la tendencia |

Con la segunda serie, cualquier intervención parecería eficaz. Con la cuarta, en cambio, un descenso resultaría muy informativo.

Para que la comparación sea válida hay que **definir la conducta** de forma observable, medirla siempre igual y comprobar el acuerdo entre observadores (Unidad 8). «Está inquieta» no sirve; «se levanta del asiento» sí. También conviene registrar si la intervención se aplicó como estaba previsto.

A veces no se puede esperar. Si la conducta es peligrosa, prolongar la línea base no es aceptable, y habrá que elegir un diseño que empiece tratando. La calidad de la inferencia nunca está por encima del bienestar de la persona.

### 13.2 Retirar y reintroducir

El diseño más simple es el **AB**: una línea base y una intervención. Si la conducta cambia al pasar a B, hay un indicio, pero no más. Pudo coincidir con un suceso externo o con un proceso de maduración. Es útil para documentar un caso, pero débil para atribuir causas.

El diseño **ABA** añade la **retirada**. Si la conducta vuelve hacia el nivel inicial al quitar la intervención, la coincidencia resulta menos creíble. Su inconveniente es ético: el estudio termina con la persona sin tratamiento.

El diseño **ABAB** mejora ambos aspectos. Reintroduce la intervención, repite la demostración y acaba en la fase de tratamiento. Si la conducta cambia cada vez que cambia la fase, la explicación alternativa tendría que coincidir con tres momentos distintos.

![](abab.png)

Figura 13.1. **Diseño ABAB.** Conducta que se quiere reducir, medida en cuatro fases: A1 (6 sesiones), B1 (5), A2 (5) y B2 (5). Baja al intervenir, vuelve a subir al retirar la intervención y baja de nuevo al reintroducirla. Datos simulados. Elaboración propia.

La figura 13.1 permite contar las demostraciones: de A1 a B1, de B1 a A2 y de A2 a B2. Son tres. La convención profesional pide precisamente **tres demostraciones del efecto en tres momentos distintos**. AB solo ofrece una y ABA, dos, por lo que no llegan.

Las normas de la What Works Clearinghouse (2022), que revisa investigación educativa en Estados Unidos, concretan ese criterio. Para cumplirlas sin reservas, un diseño de retirada necesita al menos **6 puntos en la primera línea base y 5 en las demás fases**. Prevén una excepción para fases con tres o más puntos y variabilidad nula. Son criterios de revisión, no leyes universales.

Dos variantes resuelven necesidades concretas:

- **BAB:** empieza por la intervención cuando hay urgencia, la retira un tiempo y la reintroduce. Su límite es que falta la línea base inicial.
- **Diseños interactivos**, como **A-B-BC-B:** valoran qué aporta un componente nuevo. Si a un sistema de puntos (B) se le añade el elogio (C), comparar BC con B indica si el elogio suma algo. Regla básica: cambiar **un solo elemento cada vez**.

La retirada solo funciona si el efecto es **reversible**. Una persona que ha aprendido a leer no lo desaprende porque acabe el programa. En ese caso, que la conducta no vuelva al nivel inicial no demuestra que la intervención fracasara; simplemente, el diseño no puede probar su efecto. En clínica, además, lo deseable es que la mejora se mantenga. Retirar tampoco es aceptable si la conducta implica riesgo, como las autolesiones. Para esos casos existen diseños que no necesitan retirar nada.

### 13.3 Escalonar, alternar y cambiar metas

La **línea base múltiple** mide varias series a la vez e introduce la intervención en momentos **escalonados**. Las series pueden ser **conductas** de una persona, **situaciones** o **personas** distintas. Mientras la primera recibe la intervención, las demás siguen en línea base y actúan como control. La prueba está en que cada serie cambia **cuando le llega su turno**, y no antes.

![](linea-base-multiple.png)

Figura 13.2. **Línea base múltiple entre conductas.** Tres conductas registradas durante 22 sesiones; la intervención empieza en las sesiones 7, 12 y 17. Cada conducta cambia solo cuando se interviene sobre ella. Datos simulados. Elaboración propia.

En la figura 13.2, un suceso externo en la sesión 7 podría haber alterado las tres series, pero solo cambia la primera. Un ejemplo ficticio: a un chico con discapacidad intelectual se le enseña, con apoyos visuales, primero a preparar la mochila, después a poner la mesa y por último a hacer la cama. No hace falta retirar la ayuda, así que el diseño sirve para aprendizajes **irreversibles** o cuando quitar el tratamiento no sería ético.

Tiene dos límites. Las últimas series soportan **líneas base largas**, lo que retrasa la ayuda. Y si las conductas se parecen mucho, el efecto puede **generalizarse** a las que aún no se han tratado. Sería una buena noticia clínica, pero debilita la inferencia: ya no se ve si cada cambio depende de su intervención. Conviene elegir series **independientes** entre sí, aunque sensibles al mismo tratamiento.

En el diseño de **tratamientos alternos** o multielemento, dos o más condiciones se suceden con rapidez, a menudo en orden aleatorio. Por ejemplo, unas tardes se estudia con música y otras en silencio, y se comparan las dos series de resultados. Las normas de la What Works Clearinghouse (2022) piden al menos 5 puntos por condición para cumplirlas sin reservas. Su riesgo es la **interferencia**: el efecto de una condición se prolonga en la siguiente, igual que el arrastre de los diseños intrasujeto (Unidad 10).

En el diseño de **cambio de criterio**, la intervención fija metas sucesivas. Quien quiere reducir el café puede pasar de seis tazas diarias a cinco, luego a cuatro y luego a tres. Hay control si la conducta **se ajusta a cada meta** y se mantiene estable hasta la siguiente. Si baja de golpe a dos tazas, es difícil atribuir el cambio a los criterios.

| Si… | Diseño adecuado |
| --- | --- |
| el efecto es reversible y retirar es ético | ABAB |
| el efecto es irreversible o retirar no es ético | Línea base múltiple |
| se quieren comparar dos tratamientos de efecto rápido | Tratamientos alternos |
| la conducta puede cambiar de forma gradual | Cambio de criterio |

### 13.4 Decidir si hubo cambio

El método tradicional es el **análisis visual** del gráfico. Se examinan seis aspectos:

- **Nivel:** la altura media de cada fase.
- **Tendencia:** si los datos suben, bajan o se mantienen.
- **Variabilidad:** cuánto oscilan alrededor del nivel o la tendencia.
- **Inmediatez:** si el cambio aparece nada más empezar la fase.
- **Solapamiento:** cuántos datos de una fase caen en el rango de la otra.
- **Consistencia:** si las fases iguales producen patrones parecidos.

Un efecto claro combina un cambio de nivel inmediato, poco solapamiento y la misma respuesta en cada repetición. Cuando el efecto es pequeño o los datos oscilan mucho, es más fácil que los jueces discrepen. Ninci et al. (2015) encontraron un acuerdo medio de 0,76 entre quienes interpretan estos gráficos: lejos de ser perfecto.

Por eso el análisis visual se complementa con herramientas estadísticas:

- **Índices de no solapamiento.** El **NAP** (*nonoverlap of all pairs*) compara cada punto de la línea base con cada punto del tratamiento y calcula qué proporción de pares mejora; los empates cuentan la mitad. Un 0,50 es lo esperable sin efecto, y 1 indica que ningún dato se solapa. **Tau-U** (Parker et al., 2011) permite además corregir la tendencia de la línea base.
- **Pruebas de aleatorización.** Se sortea, por ejemplo, la sesión en que empieza la intervención. Después se compara el resultado con el que se habría obtenido con los demás inicios posibles. Con 20 inicios posibles, el menor valor p alcanzable es 1/20 = 0,05.
- **Modelos multinivel**, para combinar varios casos, y **ARIMA**, para series largas.

Una prueba t o un ANOVA corrientes no son adecuados si se tratan las sesiones como si fueran personas distintas. Las medidas sucesivas de un mismo caso suelen presentar **autocorrelación**, y eso rompe el supuesto de independencia.

Hay una segunda pregunta, distinta de la estadística: **¿importa el cambio?** La **significación clínica** valora si la mejora se nota en la vida de la persona. Pasar de 10 a 8 ataques de pánico por semana puede ser un cambio real y, aun así, insuficiente. Cómo medirla se trata en Evaluación Psicológica y en Psicología Clínica.

Queda la cuestión de **generalizar**. Un solo caso puede mostrar que la intervención funcionó en esa persona, pero no en cuántas más funcionaría. La respuesta son las **réplicas**. Son **directas** si se repite el procedimiento con casos parecidos, y **sistemáticas** si se cambian a propósito la persona, el contexto o el terapeuta. Para que otros puedan valorarlas y repetirlas, la guía **SCRIBE 2016** reúne 26 elementos que debe incluir el informe (Tate et al., 2016).

### Ejemplo resuelto

**Cálculo del NAP (datos ficticios).** Se registra cuántas veces al día pide ayuda de forma adecuada un niño. La línea base es 2, 3, 3; durante el tratamiento, 4, 5, 3. Se espera que la conducta **aumente**.

**Paso 1. Contar los pares.** 3 datos de A × 3 datos de B = 9 pares.

**Paso 2. Comparar cada par.**

| Línea base | Con 4 | Con 5 | Con 3 |
| --- | --- | --- | --- |
| 2 | Mejora | Mejora | Mejora |
| 3 | Mejora | Mejora | Empate |
| 3 | Mejora | Mejora | Empate |

**Paso 3. Sumar.** 7 mejoras, 2 empates y ningún empeoramiento.

**Paso 4. Calcular.** NAP = (7 + 0,5 × 2) / 9 = 8 / 9 = **0,89**.

**Paso 5. Interpretar.** El 89 % de los pares favorece al tratamiento, contando cada empate como medio par. El solapamiento es bajo. Aun así, el NAP **no prueba la causa**: esto es un diseño AB, con una sola demostración y muy pocos puntos. El índice tampoco tiene en cuenta la tendencia ni indica cuánto cambia la conducta. Si se buscara reducirla, «mejora» significaría un valor menor.

### Consenso y debate

**Consenso:** un diseño de caso único bien planificado puede aportar evidencia causal si el efecto se demuestra varias veces (Kazdin, 2019). Una línea base estable, las medidas repetidas y las tres demostraciones son los pilares. Las medidas de un mismo caso no deben analizarse como independientes.

**Debate:** si basta el análisis visual o hace falta el estadístico. El acuerdo entre jueces es imperfecto (Ninci et al., 2015), pero los índices también pueden engañar si se ignoran la tendencia o el diseño. La tendencia actual es combinar ambos, aleatorizar cuando se pueda y dar un tamaño del efecto.

### Mito frecuente

**Mito:** «Un solo caso no puede dar evidencia causal».

**Realidad:** depende del diseño, no solo del número de personas. Un relato clínico o un AB aportan poco. Pero si la conducta cambia cada vez que se introduce y se retira la intervención, o cada vez que se escalona su inicio, las explicaciones alternativas pierden fuerza (Kazdin, 2019). Lo que un caso no resuelve por sí solo es la generalización: para eso hacen falta réplicas.

### Conceptos clave

| Concepto | Definición |
| --- | --- |
| Diseño de caso único | Estudio de una unidad con medidas repetidas y cambios planificados de condición |
| Línea base (A) | Fase sin intervención que describe, predice y sirve de comparación |
| Diseño ABAB | Introduce, retira y reintroduce la intervención para repetir el efecto |
| Línea base múltiple | Inicio escalonado de la intervención en conductas, situaciones o personas |
| Tratamientos alternos | Alternancia rápida de condiciones para comparar sus efectos en un mismo caso |
| Cambio de criterio | Metas sucesivas a las que la conducta debe ajustarse paso a paso |
| NAP | Proporción de pares A-B que mejoran, contando cada empate como medio par |
| Significación clínica | Importancia práctica del cambio en la vida de la persona |

### Clave PIR

**Prioridad media.** Se pregunta por la función de la línea base, que se prolonga hasta que la conducta es estable, y por el diseño adecuado para un caso. La pista decisiva es la reversibilidad: si el efecto no se puede o no se debe deshacer, conviene una línea base múltiple, no un ABAB. Trampa típica: pensar que, en una línea base múltiple, la mejora de las conductas aún no tratadas refuerza la conclusión. La debilita, porque ya no se ve que cada cambio dependa de su intervención.

### Autoevaluación

**1.** Durante la línea base, la conducta problema de un paciente disminuye sesión tras sesión y no hay urgencia. Lo más adecuado es…
a) empezar cuanto antes para aprovechar la mejoría
b) prolongar la línea base hasta que se estabilice
c) pasar directamente a una fase de retirada

**2.** Se quiere evaluar un método para enseñar a atarse los zapatos, vestirse y peinarse. ¿Qué diseño conviene?
a) Línea base múltiple entre conductas
b) Diseño ABAB con retirada del método
c) Diseño ABA con vuelta a la línea base

**3.** ¿Por qué se considera más sólido un ABAB que un AB?
a) Porque usa una muestra mayor de participantes
b) Porque elimina la necesidad de una línea base
c) Porque repite la demostración del efecto

**4.** En una línea base múltiple entre conductas, al intervenir sobre la primera mejoran también las otras dos. Esto…
a) refuerza la inferencia, porque el efecto es más amplio
b) debilita la inferencia, porque las otras dos dejan de servir de control
c) no afecta a la inferencia, porque solo cuenta la primera serie

**5.** La línea base es 5, 6 y el tratamiento, 6, 8, en una conducta que se desea aumentar. El NAP es…
a) 0,75
b) 1,00
c) 0,88

### Soluciones

**1 b.** Si la conducta ya mejora, no se podría separar el efecto de la tendencia previa. **2 a.** Son aprendizajes poco reversibles: retirar el método no los borra, así que los diseños de retirada no servirían. **3 c.** Ofrece tres cambios de fase en los que comprobar el efecto; el AB, solo uno. **4 b.** Puede haber generalización o un suceso externo, y ya no se ve que cada cambio dependa de su intervención. **5 c.** Hay 4 pares: 3 mejoran y 1 empata, de modo que (3 + 0,5) / 4 = 0,875, que se redondea a 0,88.
