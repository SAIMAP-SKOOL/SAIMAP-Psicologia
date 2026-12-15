# Capítulo 4 · De cada pregunta a la interpretación: calidad de los ítems y pruebas de validez

Un test vale lo que valen sus preguntas y lo que se puede afirmar con sus resultados. Este capítulo empieza por lo pequeño, el examen de cada ítem, y sube después a la cuestión central de la psicometría: qué pruebas justifican que una puntuación se interprete y se use de una manera determinada. Por el camino se estudian la predicción de criterios, las decisiones con test y la búsqueda de la estructura interna.

## Unidad 10 · Examinar los ítems uno a uno

**Objetivos:** calcular e interpretar el índice de dificultad, con y sin corrección del azar; valorar la discriminación de un ítem por grupos extremos y por correlación; detectar distractores que no funcionan y claves erróneas; explicar por qué los ítems que más suben la fiabilidad no siempre son los que más ayudan a predecir.

### 10.1 ¿Fácil o difícil? La proporción de aciertos

Una profesora corrige un examen y descubre que la pregunta 7 la ha acertado toda la clase y la 12 no la ha acertado nadie. Ninguna de las dos le ha servido para distinguir a unos estudiantes de otros. Para detectar casos así existe el **análisis de ítems**, que tiene dos caras. El análisis **cualitativo** revisa si cada pregunta es clara y pertinente (Unidades 4 y 5). El **cuantitativo** estudia cómo se comporta con datos reales: dificultad, discriminación, opciones incorrectas, relación con los demás ítems y funcionamiento en distintos grupos (Unidad 14).

En los test de rendimiento máximo, el **índice de dificultad** es la proporción de personas que aciertan el ítem:

> p = A / N

donde A es el número de aciertos y N el de personas que responden. Si aciertan 90 de 100, p = 0,90. El nombre engaña: **cuanto mayor es p, más fácil es el ítem**. En realidad es un índice de facilidad.

**Dificultad y varianza.** Un ítem que se puntúa 0 o 1 tiene varianza p·q, donde q = 1 − p es la proporción de fallos. Una forma intuitiva de verlo es contar a cuántas parejas de personas separa. Con 100 personas, si 50 aciertan y 50 fallan, el ítem distingue entre 50 × 50 = 2.500 parejas. Si aciertan 90 y fallan 10, solo entre 90 × 10 = 900.

![m](dificultad-varianza.png)

Figura 10.1. **Dificultad y varianza del ítem.** La varianza p·q es nula cuando todos fallan (p = 0, extremo «difícil») o todos aciertan (p = 1, extremo «fácil») y alcanza su máximo, 0,25, cuando p = 0,50. Elaboración propia.

Como muestra la figura 10.1, las dificultades medias ofrecen más variabilidad. De ahí no se sigue que todos los ítems deban tener p = 0,50. Depende del **uso**:

- Para diferenciar al conjunto del grupo convienen sobre todo dificultades medias, con algunos ítems más fáciles y más difíciles.
- Para seleccionar a unas pocas personas, o para decidir quién supera un nivel, interesan ítems con una dificultad próxima al punto de corte.
- En las pruebas de rendimiento es habitual empezar con unos pocos ítems muy fáciles, que sirven para entrar en la tarea.

**El azar.** Con opciones de respuesta se puede acertar sin saber. La corrección clásica descuenta los aciertos que cabría esperar por adivinación:

> p corregida = [A − E / (m − 1)] / N

donde aquí E es el número de errores y m el de opciones. Supongamos 100 personas, 60 aciertos, 24 errores y 16 omisiones en un ítem de cuatro opciones. La p sin corregir es 0,60; la corregida, (60 − 24/3) / 100 = 0,52. La misma lógica se aplica a una persona: aciertos − errores / (m − 1). La fórmula supone que todo error procede de elegir al azar, lo que es discutible: muchos errores se deben a un conocimiento parcial o a una idea equivocada.

Cuando hay azar, la dificultad que más diferencia sube por encima de 0,50. Como regla aproximada se sitúa a mitad de camino entre el acierto por azar y 1: con cuatro opciones, (0,25 + 1) / 2 = 0,625.

**Dos advertencias.** Primera, p **depende de la muestra**: la misma pregunta de estadística será difícil en primero y fácil en un máster. Es uno de los límites de la teoría clásica que la teoría de respuesta al ítem intenta superar (Unidad 15). Segunda, en los test de comportamiento típico no hay aciertos. En un ítem de ansiedad puntuado de 1 a 5 se estudian la **media** y la dispersión; se habla de intensidad, no de dificultad. Si casi todos marcan «nunca», el ítem apenas informa, aunque esté bien escrito.

### 10.2 ¿Distingue a quien sabe de quien no?

Un buen ítem no solo tiene una dificultad adecuada: lo aciertan más quienes tienen más nivel en lo que el test mide. Esa capacidad es la **discriminación**. No tiene nada que ver con discriminar de forma injusta; significa diferenciar. Hay dos maneras clásicas de medirla.

**Comparar grupos extremos.** Se ordena a las personas por su puntuación total, se toman los grupos superior e inferior y se comparan sus proporciones de acierto:

> D = pₛ − pᵢ

donde pₛ es la proporción de aciertos en el grupo superior y pᵢ en el inferior. Kelley (1939) recomendó tomar el **27 %** de cada extremo. Si hay 200 personas, son 54 por grupo. Si aciertan 44 en el superior y 18 en el inferior, D = 44/54 − 18/54 = 0,81 − 0,33 = 0,48. El índice va de −1 a +1. Los cortes orientativos de Ebel (1965) son los más citados:

| Valor de D | Valoración orientativa |
| --- | --- |
| 0,40 o más | Muy buena discriminación |
| 0,30–0,39 | Aceptable, quizá con pequeños retoques |
| 0,20–0,29 | Conviene revisar el ítem |
| Menos de 0,20 | Descartar o rehacer |

Estos cortes no se pueden aplicar a ciegas, porque **D depende de la dificultad**: si todos aciertan o todos fallan, D vale 0 por fuerza. Un ítem muy fácil colocado al principio para dar confianza tendrá una D baja y, aun así, cumplirá su función.

**Correlacionar el ítem con el total.** La **correlación ítem-total** usa a todas las personas, no solo a las extremas. Tiene una trampa: el ítem forma parte del total, de modo que en parte se correlaciona consigo mismo. Por eso se prefiere la **correlación ítem-total corregida**, que se calcula con el total **sin ese ítem**. La inflación es mayor cuanto más corto es el test: en uno de cinco ítems, cada pregunta aporta una parte grande del total; en uno de cien, muy poca.

El coeficiente depende del tipo de ítem:

- **Pearson**, si el ítem se trata como cuantitativo.
- **Biserial puntual**, si el ítem es dicotómico (acierto o error). Es la correlación de Pearson aplicada a una variable 0/1.
- **Biserial**, si se supone que tras el acierto o el error hay una variable continua y normal que se ha partido en dos. En valor absoluto es mayor que la biserial puntual con los mismos datos, así que no se deben comparar entre sí como si fueran lo mismo.

Los fundamentos de estos coeficientes se estudian en las asignaturas de Estadística; en la Unidad 12 se repasa cuándo usar cada uno.

**Cuando la discriminación es negativa.** Una confusión frecuente es pensar que lo importante es que D se aleje de cero en cualquier dirección. No es así. Si D = −0,45, el ítem lo aciertan **más las personas con menos nivel**: está trabajando en contra del test. Es una señal de alarma que obliga a buscar la causa:

1. La **clave está equivocada** en la plantilla de corrección.
2. El enunciado es **ambiguo** y quienes más saben ven un matiz que los lleva a otra opción.
3. En un cuestionario, un ítem redactado en sentido contrario se ha sumado **sin invertir**. Por ejemplo, «me siento tranquilo» en una escala de ansiedad.

En el tercer caso el ítem puede ser excelente: basta con recodificarlo.

**De qué informa y de qué no.** La discriminación dice que el ítem va en la misma dirección que el conjunto, pero el conjunto es el propio test. Si el total mide algo distinto de lo que se pretende, un ítem con alta discriminación medirá muy bien lo que no interesa. Por eso este análisis no sustituye a las pruebas de validez (Unidad 11).

### 10.3 Qué aportan las opciones incorrectas

En un ítem de opción múltiple no solo importa la respuesta correcta o **clave**. Las opciones incorrectas, los **distractores**, hacen buena parte del trabajo: deben resultar atractivas para quien no sabe y poco convincentes para quien sabe. Si un distractor es absurdo, quien adivina tiene una opción menos que considerar, y el ítem de cuatro opciones funciona como uno de tres.

Para examinarlos se cuenta cuántas personas eligen cada opción en los grupos de puntuación alta y baja. El ejemplo continúa el ítem del apartado anterior, con 54 personas por grupo y datos ficticios:

| Opción | Grupo alto | Grupo bajo |
| --- | --- | --- |
| A (clave) | 44 | 18 |
| B | 6 | 20 |
| C | 4 | 16 |

![m](distractores.png)

Figura 10.2. **Elección de cada opción en el grupo alto y en el bajo.** La clave (A) predomina en el grupo alto; los distractores B y C atraen sobre todo al grupo bajo, como debe ocurrir. Datos ficticios. Elaboración propia.

La figura 10.2 muestra el patrón deseable. Un distractor funciona bien si cumple tres condiciones:

1. **Lo elige más el grupo bajo que el alto.** Visto por separado, un distractor debe tener una discriminación negativa: lo contrario que la clave.
2. **Atrae a alguien.** Como regla práctica se pide que lo elija al menos un 5 % de las personas. Uno que nadie marca no aporta nada.
3. **No supera a la clave en el grupo alto.** Si las personas con mejor puntuación prefieren una opción «incorrecta», quizá sea la correcta o sea defendible.

Es útil traducir los patrones anómalos a hipótesis:

| Lo que se observa | Qué puede estar pasando |
| --- | --- |
| Nadie elige una opción | Es absurda o se delata por su redacción |
| El grupo alto prefiere un distractor | Clave errónea o dos respuestas defendibles |
| El grupo alto se reparte entre todas las opciones | Enunciado ambiguo o contenido no aprendido |
| Un distractor atrae a casi todo el grupo bajo | Recoge un error conceptual muy extendido |
| Muchas omisiones | Enunciado confuso, falta de tiempo o penalización |

El cuarto caso no es necesariamente un defecto. Un distractor que capta un error común tiene valor diagnóstico. Si en un examen de fisiología la mitad del grupo bajo confunde «arteria» con «vena», la profesora sabe qué debe volver a explicar. A menudo se pide que los distractores se repartan por igual las respuestas de quienes no saben. Es un punto de partida razonable, pero importa más que todos atraigan a alguien y que lo hagan en la dirección correcta.

**¿Cuántos distractores?** Escribir un tercer o cuarto distractor plausible cuesta mucho y con frecuencia acaba en relleno. La revisión de Rodriguez (2005) concluyó que **tres opciones** suelen bastar: caben más ítems en el mismo tiempo sin un deterioro relevante de las puntuaciones (Unidad 5). Eliminar el distractor que nadie elige suele ser mejor que buscarle un sustituto forzado.

**Prudencia con muestras pequeñas.** En un piloto con 30 personas, el 27 % son 8 por grupo. Que un distractor lo elijan dos personas o ninguna puede ser casualidad. En ese caso, el análisis sirve para detectar problemas gruesos, como una clave mal puesta, y para volver a leer el ítem con atención, no para dictar sentencia. También ayuda preguntar a algunas personas por qué eligieron cada opción: los números señalan dónde mirar, y la explicación suele estar en el texto.

### 10.4 Elegir ítems: aportación a la fiabilidad y a la validez

Tras el piloto suele haber más ítems de los necesarios. ¿Con cuáles quedarse? La teoría clásica ofrece dos índices que resumen lo que aporta cada uno al test final.

El **índice de fiabilidad del ítem** combina cuánto varía el ítem (su desviación típica, Sᵢ) y cuánto se relaciona con el total (riX):

> IF = Sᵢ · riX

Un ítem aporta mucho si separa a las personas y lo hace en la misma dirección que el conjunto. En un ítem dicotómico, Sᵢ = √(p·q). Es frecuente olvidar la raíz y multiplicar por la varianza en lugar de por la desviación típica. Si la correlación se calcula con el total completo, la suma de los índices de todos los ítems es la desviación típica del test: ΣIF = SX.

El **índice de validez del ítem** sustituye el total por un **criterio externo** Y, es decir, aquello que se quiere predecir:

> IV = Sᵢ · riY

Con ambos se obtiene la correlación del test con el criterio, o coeficiente de validez:

> rXY = ΣIV / ΣIF

**Dos objetivos que pueden chocar.** Una academia prepara una prueba breve de cuatro ítems para anticipar el rendimiento en un curso. Estos son los resultados (ficticios):

| Ítem | Sᵢ | riX | IF | riY | IV |
| --- | --- | --- | --- | --- | --- |
| 1 | 0,500 | 0,699 | 0,350 | 0,20 | 0,100 |
| 2 | 0,490 | 0,694 | 0,340 | 0,20 | 0,098 |
| 3 | 0,458 | 0,677 | 0,310 | 0,15 | 0,069 |
| 4 | 0,490 | 0,459 | 0,225 | 0,35 | 0,171 |

Las sumas son ΣIF = 1,225 y ΣIV = 0,438, de modo que rXY = 0,438 / 1,225 = 0,36. El ítem 4 es el que menos se parece a los demás. Si se elimina por ese motivo, alfa sube de 0,50 a 0,62, pero la correlación con el rendimiento **baja de 0,36 a 0,24**. El ítem «raro» era el que mejor predecía, porque recogía una parte del criterio que los otros no cubrían.

Este conflicto se conoce como **paradoja de la atenuación** (Loevinger, 1954): a partir de cierto punto, hacer el test más homogéneo puede reducir su validez. Los criterios complejos, como el rendimiento en un trabajo, dependen de varias cosas, y un conjunto de preguntas casi idénticas solo capta una de ellas.

La elección depende, por tanto, del propósito:

- Si se quiere **medir un único rasgo** con precisión, pesan más la discriminación y el índice de fiabilidad.
- Si se quiere **predecir un criterio** complejo, pesa más el índice de validez y conviene conservar ítems variados.

**Ningún ítem se elimina solo por un número.** Antes de tacharlo conviene preguntarse:

1. ¿Qué faceta del constructo cubre? Si es el único que pregunta por ella, quitarlo deja un hueco en la tabla de especificaciones (Unidad 4).
2. ¿Se puede arreglar? Una mala redacción tiene remedio.
3. ¿El resultado es estable? Los índices calculados en una muestra aprovechan sus casualidades, y los ítems elegidos por ellos suelen rendir algo peor en otra. Lo prudente es comprobar la selección con **datos nuevos**.

El análisis de ítems es, en suma, un diálogo entre los datos y la definición de lo que se mide.

### Ejemplo resuelto

Un examen con ítems de cuatro opciones se aplica a 300 personas. En uno de ellos, cuya clave es la opción C, hay 186 aciertos, 96 errores y 18 omisiones. Los grupos extremos son el 27 % de 300, es decir, 81 personas cada uno (datos ficticios):

| Opción | Grupo alto | Grupo bajo | Total (N = 300) |
| --- | --- | --- | --- |
| A | 6 | 17 | 44 |
| B | 5 | 18 | 47 |
| C (clave) | 69 | 35 | 186 |
| D | 0 | 3 | 5 |
| Omisiones | 1 | 8 | 18 |

**1. Dificultad.** p = 186 / 300 = 0,62. Es un ítem de dificultad media, próximo al valor orientativo de 0,625 para cuatro opciones.

**2. Dificultad corregida.** p corregida = (186 − 96/3) / 300 = (186 − 32) / 300 = 154 / 300 = 0,51.

**3. Varianza.** p·q = 0,62 × 0,38 = 0,236, cerca del máximo de 0,25. La desviación típica es √0,236 = 0,485.

**4. Discriminación.** D = 69/81 − 35/81 = 0,852 − 0,432 = 0,42. Según los cortes de Ebel, muy buena.

**5. Distractores.** A (44/300 = 14,7 %) y B (47/300 = 15,7 %) funcionan: atraen a bastantes personas y más en el grupo bajo. D solo la elige un 1,7 %, por debajo del 5 % orientativo.

**6. Índices del ítem.** Si la correlación con el total es 0,45 y con la nota de prácticas 0,30, entonces IF = 0,485 × 0,45 = 0,22 e IV = 0,485 × 0,30 = 0,15.

**Decisión.** El ítem se conserva. La opción D se reescribe o se elimina: con tres opciones, el ítem perdería muy poco.

### Consenso y debate

**Consenso:** el análisis de ítems combina juicio cualitativo e índices estadísticos, y ninguno basta por sí solo. La discriminación se estima mejor con la correlación corregida que con la que incluye el propio ítem. Los índices clásicos dependen de la muestra en la que se calculan. Tres opciones de respuesta suelen ser suficientes (Rodriguez, 2005).

**Debate:** si conviene corregir el azar, porque la fórmula supone que todos los errores son adivinación pura. También se discute cuánto deben pesar los cortes fijos, como los de Ebel, frente al contenido: seleccionar ítems buscando solo un buen coeficiente puede empobrecer el constructo y dar una impresión exagerada de calidad.

### Mito frecuente

**Mito:** «Un índice de dificultad de 0,90 indica que el ítem es muy difícil».

**Realidad:** es justo al revés. El índice p es la proporción de aciertos: 0,90 significa que acierta el 90 % de las personas, así que el ítem es **muy fácil** en esa muestra. Además, separa poco: su varianza es 0,90 × 0,10 = 0,09, muy por debajo del máximo de 0,25.

### Conceptos clave

| Concepto | Definición |
| --- | --- |
| Índice de dificultad (p) | Proporción de personas que aciertan el ítem; cuanto mayor, más fácil |
| Varianza del ítem (p·q) | Variabilidad de un ítem 0/1; máxima, 0,25, cuando p = 0,50 |
| Corrección del azar | Ajuste que resta los aciertos esperables por adivinación según el número de opciones |
| Índice de discriminación (D) | Diferencia entre las proporciones de acierto de los grupos superior e inferior |
| Correlación ítem-total corregida | Relación del ítem con el total del test calculado sin ese ítem |
| Distractor | Opción incorrecta que debe atraer sobre todo a quienes tienen menos nivel |
| Índice de fiabilidad del ítem | Desviación típica del ítem por su correlación con el total: Sᵢ · riX |
| Índice de validez del ítem | Desviación típica del ítem por su correlación con un criterio externo: Sᵢ · riY |

### Clave PIR

**Prioridad alta.** El análisis de ítems es uno de los bloques más repetidos de la asignatura. Se pregunta cómo interpretar p y D, cuándo es máxima la varianza del ítem y qué relación hay entre los índices del ítem y el test. Trampas típicas: leer una p alta como ítem difícil, dar por buena una D muy negativa y confundir la correlación biserial puntual (dicotómica real) con la biserial (continua dicotomizada). Recuerda también que un distractor funciona cuando lo elige más el grupo bajo.

### Autoevaluación

**1.** Un ítem tiene un índice de dificultad de 0,15 en una muestra. Eso significa que…
a) es fácil, porque solo falla el 15 % de las personas
b) discrimina mal, porque D no puede pasar de 0,15
c) es difícil, porque solo acierta el 15 % de las personas

**2.** En un ítem con D = −0,35, lo primero que hay que hacer es…
a) comprobar la clave y la redacción del ítem
b) conservarlo, porque discrimina con fuerza
c) colocarlo al principio para dar confianza

**3.** Se calcula la correlación ítem-total corregida para…
a) descontar los aciertos que se deben al azar
b) evitar que el ítem se correlacione consigo mismo
c) igualar la dificultad de todos los ítems del test

**4.** Con 80 personas, 50 aciertos, 24 errores y 6 omisiones en un ítem de tres opciones, la p corregida es…
a) 0,625
b) 0,525
c) 0,475

**5.** Según la paradoja de la atenuación, aumentar mucho la homogeneidad de los ítems puede…
a) reducir la validez frente a un criterio complejo
b) reducir la fiabilidad por consistencia interna
c) aumentar a la vez la fiabilidad y la validez

### Soluciones

**1 c.** p es la proporción de aciertos; un valor bajo indica un ítem difícil. **2 a.** Una D negativa indica que aciertan más las personas con menos nivel: puede haber una clave errónea, ambigüedad o un ítem sin invertir. **3 b.** El total se calcula sin el ítem para no inflar la relación. **4 c.** (50 − 24/2) / 80 = 38 / 80 = 0,475; la opción a es la p sin corregir. **5 a.** Los ítems muy parecidos cubren solo una parte del criterio, aunque suban la consistencia interna.

## Unidad 11 · Qué significa que una interpretación sea válida

**Objetivos:** explicar cómo ha cambiado el concepto de validez y por qué se refiere a interpretaciones y usos; describir las cinco fuentes de evidencia y reconocer qué no es una fuente; calcular e interpretar índices de acuerdo entre expertos sobre el contenido; valorar los procesos de respuesta y las consecuencias del uso de un test.

### 11.1 De «correlaciona con algo» al argumento de validez

Una báscula bien calibrada mide el peso con exactitud. Si alguien usa ese número para decidir quién es más inteligente, la báscula no ha empeorado: lo que falla es la **interpretación**. La idea actual de validez se resume en ese ejemplo. No se pregunta si un instrumento es bueno en abstracto, sino si está justificado lo que se afirma y se decide a partir de sus puntuaciones.

Se tardó décadas en llegar hasta ahí. Se suelen distinguir varias etapas:

| Etapa | Idea central | Referencias |
| --- | --- | --- |
| Operacional | Un test es válido para todo aquello con lo que correlaciona | Guilford (1946) |
| Trinitaria | Hay tres clases de validez: contenido, criterio y constructo | APA (1954), que aún separaba la predictiva y la concurrente; tres clases desde 1966 y en los *Standards* hasta 1985 |
| Unificada | La validez es una sola, y la evidencia, variada | Messick (1989) |
| Argumental | Validar es hacer explícitas y evaluar las inferencias | Kane (2013) |

**Etapa operacional.** Resultaba práctica: si la prueba predecía el rendimiento, servía. El inconveniente es que no explicaba **por qué** predecía ni qué se estaba midiendo.

**Etapa trinitaria.** Amplió el foco, pero animó a tratar la validez como una lista de casillas: se elegía un tipo, se aportaba un dato y se daba el asunto por cerrado.

**Los antecedentes de la unificación.** Cronbach y Meehl (1955) plantearon qué hacer cuando no existe un criterio perfecto, como pasa con la ansiedad o la autoestima. Su respuesta fue la **red nomológica**: el conjunto de relaciones que la teoría predice entre el constructo, otros constructos y las conductas observables. Si una escala mide soledad, debería relacionarse con tener poco apoyo social y apenas con la estatura. Cada predicción que se cumple refuerza la interpretación; cada una que falla obliga a revisar el test, la teoría o ambos. Loevinger (1957) defendió que la validez de constructo abarcaba a las demás.

**Etapa unificada.** Messick (1989) describió la validez como un **juicio global** sobre el grado en que las pruebas y la teoría apoyan las interpretaciones y acciones basadas en las puntuaciones. Más tarde distinguió seis aspectos de ese juicio: contenido, sustantivo, estructural, generalización, externo y consecuencial (Messick, 1995). Son facetas de una validez única, no seis clases separadas.

**Enfoque argumental.** Kane (2013) propuso proceder como en una argumentación. Primero se escribe la cadena de inferencias que lleva de las respuestas a la decisión; después se busca el eslabón más débil y se pone a prueba. Supongamos que un centro usa un cuestionario de hábitos de estudio para asignar tutorías. La cadena sería:

1. Las respuestas se puntúan correctamente.
2. La puntuación se mantendría con otras preguntas parecidas y en otro día.
3. La puntuación refleja los hábitos de estudio, no las ganas de quedar bien.
4. Quienes puntúan bajo se benefician de la tutoría.

Cada paso pide pruebas distintas. Un dato excelente sobre el segundo no dice nada sobre el cuarto.

De este recorrido quedan tres ideas. La validez es **de las interpretaciones y los usos**, no del test. Es cuestión de **grado**, no de sí o no. Y validar es un proceso **abierto**: nuevos datos, poblaciones o usos pueden reforzar el argumento o debilitarlo.

### 11.2 Las cinco fuentes de evidencia

Los *Standards for Educational and Psychological Testing*, elaborados por tres asociaciones estadounidenses (AERA, APA y NCME), son la referencia internacional. Desde la edición de 1999 dejaron de hablar de «tipos de validez» y pasaron a describir **cinco fuentes de evidencia**. La edición vigente, de 2014, mantiene ese esquema y está en revisión.

![m](cinco-fuentes-validez.png)

Figura 11.1. **Las cinco fuentes de evidencia de validez.** Contenido, procesos de respuesta, estructura interna, relaciones con otras variables y consecuencias apoyan, en conjunto, una interpretación y un uso, situados en el centro. Elaboración propia.

La figura 11.1 coloca en el centro la interpretación y el uso, porque es a ellos a los que sirve cada fuente. Para una escala de ansiedad ante los exámenes, las preguntas serían estas:

| Fuente | Pregunta que responde | Ejemplo de estudio |
| --- | --- | --- |
| Contenido | ¿Los ítems representan bien lo que se quiere medir? | Expertos valoran si cubren preocupación, tensión y evitación |
| Procesos de respuesta | ¿Las personas responden pensando en lo que se pretende? | Pedir que piensen en voz alta mientras contestan |
| Estructura interna | ¿Los ítems se agrupan como predice la teoría? | Análisis factorial; comprobar que funciona igual en distintos grupos |
| Relaciones con otras variables | ¿Se relaciona con lo que debe y no con lo que no debe? | Correlación con otra escala de ansiedad y con el rendimiento |
| Consecuencias | ¿Qué efectos tiene usarlo? | Ver si quienes son detectados reciben ayuda o quedan etiquetados |

**Dónde quedan los nombres antiguos.** La validez «de criterio» (concurrente y predictiva), la convergente y la discriminante pertenecen hoy a la fuente **relaciones con otras variables** (Unidades 12 y 13). El análisis factorial y la invarianza aportan evidencia sobre la **estructura interna** (Unidad 13). Los términos clásicos siguen apareciendo en artículos y exámenes, y conviene saber traducirlos.

**Qué no es una fuente.** Dos candidatos engañan a menudo:

- **La fiabilidad.** Es una condición necesaria, porque una puntuación llena de error no puede sostener una interpretación precisa, pero no figura entre las cinco fuentes. Una báscula que siempre marca tres kilos de más es muy consistente y se equivoca siempre.
- **La validez aparente.** Es el grado en que un test **parece** medir lo que dice medir a ojos de quien lo contesta. Influye en la motivación y en la colaboración: si a un conductor le piden que interprete manchas para renovar el permiso, probablemente se lo tome a broma. Pero parecer no es demostrar. A veces incluso interesa que el objetivo no sea evidente, para reducir las respuestas dirigidas a quedar bien.

**Cuánta evidencia hace falta.** No siempre se necesitan las cinco fuentes con la misma intensidad. Depende de lo que se afirme y de lo que esté en juego. En un examen de conocimientos, el contenido es esencial. En una prueba para seleccionar personal, la relación con el desempeño. En un cribado clínico, la capacidad para distinguir casos y las consecuencias de los errores. Una investigación que compare medias entre países necesita, además, comprobar que el instrumento mide lo mismo en todos ellos.

Las fuentes tampoco se compensan como las notas de un curso. Una correlación alta con un criterio no arregla que el cuestionario deje fuera la mitad del constructo. Lo que se valora es si el **conjunto** resulta coherente y si las explicaciones alternativas han quedado descartadas.

### 11.3 El juicio de expertos sobre el contenido

Imagina un examen final de cocina en el que las diez preguntas tratan sobre postres. Podrían ser claras, fiables y discriminar bien, y la nota no diría si la persona sabe cocinar. La evidencia basada en el **contenido** examina dos cosas: la **relevancia** (que cada ítem pertenezca al dominio) y la **representatividad** (que el conjunto lo cubra sin huecos ni excesos). Los fallos correspondientes son la varianza irrelevante y la infrarrepresentación del constructo (Unidad 4).

El procedimiento habitual tiene cuatro pasos:

1. **Definir** el dominio y sus facetas, normalmente con una tabla de especificaciones.
2. **Elegir** personas expertas con conocimiento demostrable. Conviene contar también con población a la que se dirige el test: nadie conoce mejor si una pregunta sobre dolor crónico se entiende que quien lo padece.
3. **Pedirles** que valoren cada ítem con criterios explícitos (relevancia, claridad, faceta a la que pertenece), sin influirse entre sí.
4. **Resumir** el acuerdo y revisar los comentarios.

Para el último paso hay varios índices.

**Razón de validez de contenido de Lawshe (1975).** Cada persona dice si el ítem es «esencial». Se comparan los votos con la mitad del grupo:

> CVR = (nₑ − N/2) / (N/2)

donde nₑ es el número de jueces que lo consideran esencial y N el total. Va de −1 a +1 y vale 0 cuando opina así justo la mitad. Si 9 de 10 lo ven esencial, CVR = (9 − 5) / 5 = 0,80. Si son 7 de 10, baja a 0,40; si son 3, es −0,40. El valor exigible depende del número de jueces: con pocos es más fácil coincidir por azar y se pide más. Ayre y Scally (2014) recalcularon los valores críticos de la tabla original.

**V de Aiken (1980, 1985).** Sirve cuando se puntúa en una escala, por ejemplo de 1 a 5:

> V = ΣS / [n · (c − 1)]

S es la puntuación de cada juez menos el valor mínimo de la escala, n el número de jueces y c el de categorías. Va de 0 a 1. Ocho personas puntúan un ítem con 5, 5, 5, 4, 4, 5, 4 y 4. Al restar 1 se obtiene 4, 4, 4, 3, 3, 4, 3 y 3, que suman 28. Entonces V = 28 / (8 × 4) = 0,875: el ítem logra un 87,5 % de la valoración máxima posible.

**Índice de validez de contenido del ítem, o I-CVI (Polit y Beck, 2006).** Es la proporción de jueces que lo valoran como relevante. Si lo hacen 7 de 8, vale 0,875. Es muy sencillo, aunque no descuenta las coincidencias debidas al azar.

**Congruencia ítem-objetivo (Rovinelli y Hambleton).** Los jueces indican a qué objetivo o faceta corresponde cada ítem, entre varios posibles. El índice es alto cuando lo asignan a la faceta prevista y no a las demás.

| Índice | Qué se pide al juez | Rango |
| --- | --- | --- |
| CVR de Lawshe | ¿Es esencial? | De −1 a +1 |
| V de Aiken | Puntuar en una escala | De 0 a 1 |
| I-CVI | ¿Es relevante? | De 0 a 1 |

Un índice alto no lo resuelve todo. Estos números valoran **ítem por ítem**, y pueden ser excelentes aunque el conjunto deje fuera una faceta entera: los diez postres del examen serían «relevantes» para un jurado de cocina. Por eso hay que preguntar también qué falta. Además, los comentarios escritos de los jueces («esta palabra no la usa nadie menor de 40 años») suelen ser más útiles para mejorar un ítem que su puntuación.

### 11.4 Procesos de respuesta y consecuencias

Son las dos fuentes menos estudiadas en la práctica y, a menudo, las que descubren los problemas más interesantes.

**Procesos de respuesta.** Que una persona marque «bastante» no garantiza que haya pensado en lo que se pretendía. Al ítem «en la última semana me ha costado concentrarme», alguien puede contestar que no porque está de vacaciones y no ha tenido que concentrarse en nada. La puntuación será baja por un motivo ajeno al constructo. En un problema de matemáticas con un enunciado enrevesado, el fallo puede deberse a la lectura y no al cálculo.

Para estudiar qué ocurre entre la pregunta y la respuesta se usan varios métodos:

- **Pensar en voz alta**: la persona verbaliza lo que va pensando mientras contesta.
- **Entrevista cognitiva**: se le pregunta después cómo ha entendido el ítem, qué ha recordado y cómo ha elegido la opción.
- **Tiempos de respuesta**: contestar en un segundo a un enunciado de tres líneas sugiere que no se ha leído.
- **Seguimiento ocular**: muestra qué partes del ítem se miran y cuáles se ignoran.

Estas técnicas son baratas en la fase piloto: unas pocas entrevistas bastan para destapar malentendidos que ninguna correlación mostraría. También importan los procesos de **quien puntúa**. Si una prueba se califica por observación, hay que comprobar que los evaluadores aplican los criterios previstos y no se dejan llevar por la simpatía o la buena letra.

**Consecuencias.** Usar un test produce efectos, unos buscados y otros no. Un instituto aplica una prueba para detectar al alumnado con dificultades lectoras y ofrecerle refuerzo. La consecuencia **prevista** es que mejore. Entre las **no previstas** puede estar que el profesorado dedique las clases a entrenar la prueba, o que quienes reciben el refuerzo se sientan señalados.

¿Toda consecuencia negativa cuestiona la validez? Los *Standards* (2014) proponen mirar la **causa**:

| Origen de la consecuencia | Qué implica |
| --- | --- |
| El test deja fuera parte del constructo (infrarrepresentación) | Cuestiona la interpretación de las puntuaciones |
| El test mide algo ajeno al constructo (varianza irrelevante) | Cuestiona la interpretación de las puntuaciones |
| Ninguna de las anteriores: se mide bien, pero el uso tiene efectos indeseables | Es un problema de política o de decisión sobre el uso |

Un ejemplo: en una selección para atención telefónica, los candidatos que aprendieron el idioma de adultos obtienen peores resultados. Si la prueba exige un vocabulario literario que el puesto no requiere, hay varianza irrelevante y la interpretación falla. Si mide justo la comprensión oral que el trabajo exige, la diferencia puede ser real. Queda entonces otra pregunta legítima, la de si conviene ofrecer formación previa, pero no es un defecto de medida. La distinción entre diferencia real y sesgo se desarrolla en la Unidad 14.

**Quién es responsable.** Quien construye el test debe aportar pruebas para los usos que recomienda. Quien lo emplea para otra cosa asume la obligación de justificarlo. Un cuestionario pensado para investigar el estrés laboral en grupos no queda legitimado para decidir una baja médica porque tenga buenos datos en lo primero. La aplicación de estos criterios a instrumentos concretos corresponde a Evaluación Psicológica; aquí interesa la pregunta que debe hacerse ante cualquiera de ellos: **válido, ¿para qué, para quién y según qué pruebas?**

### Consenso y debate

**Consenso:** la validez se refiere a las interpretaciones y los usos de las puntuaciones, no al test «en sí» (AERA, APA y NCME, 2014). Se apoya en cinco fuentes de evidencia, y la fiabilidad no es una de ellas: es necesaria, pero no suficiente. La acumulación de evidencias no termina nunca del todo.

**Debate:** qué es exactamente la validez. Para Messick (1989) es un juicio unificado que incluye las consecuencias. Borsboom, Mellenbergh y van Heerden (2004) defienden una idea más simple y exigente: un test es válido si el atributo **existe** y sus variaciones **causan** las de la medida. También preocupa cuánto se comprueba en la práctica. En un estudio de 15 cuestionarios muy usados (26 escalas), el 88 % parecía adecuado al mirar solo la consistencia interna, pero solo el 4 % al añadir estabilidad, estructura e invarianza (Hussey y Hughes, 2020). Ese trabajo recibió una réplica crítica en la misma revista.

### Mito frecuente

**Mito:** «Este test está validado, así que se puede usar con tranquilidad».

**Realidad:** ningún test queda «validado» de una vez y para todo. Se acumulan evidencias para una interpretación, un uso y una población concretos (AERA, APA y NCME, 2014). Una escala de depresión con buenas pruebas en adultos españoles no las tiene, por ese motivo, para adolescentes ni para seleccionar personal. La frase correcta es más larga: «hay evidencia que apoya usar estas puntuaciones para esto y con estas personas».

### Conceptos clave

| Concepto | Definición |
| --- | --- |
| Validez | Grado en que pruebas y teoría apoyan una interpretación y un uso de las puntuaciones |
| Red nomológica | Relaciones que la teoría predice entre constructos y observaciones (Cronbach y Meehl, 1955) |
| Enfoque argumental | Validar es explicitar y poner a prueba las inferencias basadas en el test (Kane, 2013) |
| Fuentes de evidencia | Contenido, procesos de respuesta, estructura interna, otras variables y consecuencias |
| Evidencia de contenido | Relevancia y representatividad de los ítems respecto al dominio que se mide |
| V de Aiken | Índice de 0 a 1 que resume la valoración de los jueces en una escala |
| Validez aparente | Que el test parezca medir lo que pretende; influye en la aceptación, no es una prueba |
| Entrevista cognitiva | Indagar cómo entendió la persona el ítem y cómo llegó a su respuesta |

### Clave PIR

**Prioridad alta.** En la convocatoria de enero de 2026 se preguntó cuál **no** es una fuente de evidencia de validez según los *Standards* de 2014. La trampa es incluir la fiabilidad, que no forma parte de las cinco. Otras confusiones frecuentes: hablar de cinco «tipos de validez», citar la edición de 1999 como la última, tomar la validez aparente por una prueba y atribuir la red nomológica a Messick en lugar de a Cronbach y Meehl. Conviene saber calcular el CVR de Lawshe y la V de Aiken.

### Autoevaluación

**1.** Según los *Standards* de 2014, ¿cuál de estas NO es una fuente de evidencia de validez?
a) Los procesos de respuesta
b) La fiabilidad de las puntuaciones
c) Las consecuencias del uso del test

**2.** La noción de red nomológica procede de…
a) Cronbach y Meehl (1955)
b) Messick (1989)
c) Kane (2013)

**3.** De 12 jueces, 10 consideran «esencial» un ítem. El CVR de Lawshe es, aproximadamente…
a) 0,83
b) 0,40
c) 0,67

**4.** Entrevistar a varias personas sobre cómo han entendido cada pregunta aporta evidencia basada en…
a) la estructura interna
b) los procesos de respuesta
c) las relaciones con otras variables

**5.** Una consecuencia negativa del uso de un test cuestiona la interpretación de sus puntuaciones cuando…
a) se debe a varianza irrelevante para el constructo
b) afecta a un número elevado de personas
c) no estaba prevista por los autores del test

### Soluciones

**1 b.** La fiabilidad es necesaria, pero no figura entre las cinco fuentes. **2 a.** La propusieron para validar constructos sin un criterio perfecto. **3 c.** (10 − 6) / 6 = 0,67; 0,83 es la proporción simple de jueces (10/12). **4 b.** La entrevista cognitiva muestra cómo se llega a la respuesta. **5 a.** También si se debe a infrarrepresentación del constructo; el número de afectados o la falta de previsión importan para decidir el uso, pero no demuestran por sí solos un fallo de medida.
