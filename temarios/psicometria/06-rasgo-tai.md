# Capítulo 6 · Medir a la medida: rasgo latente, test adaptativos y buen uso

La teoría clásica trabaja con la puntuación total; la teoría de respuesta al ítem baja un escalón y modela qué ocurre cuando una persona se enfrenta a una pregunta concreta. Este capítulo presenta sus modelos y su forma de entender la precisión, muestra cómo hacen posibles los test que se adaptan a cada persona y termina con lo que ningún modelo resuelve por sí solo: usar los test con competencia, respeto y sentido crítico.

## Unidad 15 · El rasgo latente y la probabilidad de acertar

**Objetivos:** reconocer las limitaciones de la teoría clásica que motivan la teoría de respuesta al ítem; explicar sus supuestos e interpretar una curva característica; calcular la probabilidad de acierto con uno, dos y tres parámetros; relacionar la información de un test con su error típico en cada nivel del rasgo.

### 15.1 Lo que la teoría clásica no resuelve

Marta acierta 18 de 20 preguntas en un examen fácil de inglés y Pablo, 12 de 20 en uno difícil. ¿Quién sabe más? La **teoría clásica de los test (TCT)** no tiene una respuesta directa, porque la puntuación depende de las preguntas que le hayan tocado a cada cual. Esta y otras limitaciones llevaron a desarrollar la **teoría de respuesta al ítem (TRI)**.

Las limitaciones principales de la TCT son:

1. **Los estadísticos del ítem dependen de la muestra.** La proporción de aciertos p de una misma pregunta puede ser 0,90 en un máster y 0,40 en primer curso (Unidad 10). También la discriminación y la fiabilidad cambian con la variabilidad del grupo.
2. **La puntuación de la persona depende del test.** Con preguntas más fáciles, la puntuación verdadera de esa persona en el test es más alta, aunque sepa lo mismo.
3. **El error típico es el mismo para todos.** Se aplica un único valor a quien puntúa muy bajo, en el centro o muy alto (Unidad 6). Sin embargo, un examen de nivel medio informa poco sobre quien lo acierta todo.
4. **El modelo se centra en el total.** No dice cómo se relaciona el nivel de una persona con su respuesta a una pregunta determinada.

La TRI cambia el punto de partida. Supone que las respuestas dependen de un **rasgo latente**, que se representa con la letra **θ** (theta): comprensión lectora, ansiedad, razonamiento. Después formula la **relación entre θ y la probabilidad de responder** de cierta manera a cada ítem. Las personas y las preguntas se sitúan en la **misma escala**: se puede decir que el nivel de alguien está por encima de la dificultad de un ítem. La escala suele fijarse con media 0 y desviación típica 1, y la mayoría de los valores quedan entre −3 y +3.

Una comparación ayuda. En salto de altura, el listón y los saltadores se miden en la misma unidad. Si sabemos que alguien salta en torno a 1,60 m, podemos prever qué ocurrirá con un listón a 1,40 m y con otro a 1,80 m, sin necesidad de que haya probado los dos.

| Aspecto | Teoría clásica | Teoría de respuesta al ítem |
| --- | --- | --- |
| Unidad de análisis | El test completo | El ítem |
| Relación básica | Lineal: X = V + E | No lineal: probabilidad de respuesta según θ |
| Parámetros del ítem | Dependen de la muestra | Invariantes, si el modelo ajusta |
| Error de medida | Un único valor | Cambia con el nivel de θ |
| Exigencias | Pocos supuestos, muestras moderadas | Más supuestos, más muestra y más cálculo |

La propiedad más valorada es la **invarianza**. Si el modelo se ajusta a los datos, los parámetros del ítem no dependen del grupo con el que se estiman, ni el nivel de la persona depende de los ítems que respondió. Tiene dos condiciones que se olvidan a menudo: exige **buen ajuste** y se cumple **salvo una transformación lineal** de la escala. Dos estimaciones independientes pueden usar un origen y una unidad distintos, igual que los grados Celsius y Fahrenheit, y hay que enlazarlas antes de compararlas.

Las bases se pusieron a mediados del siglo XX, con los trabajos de Lord (1952), Rasch (1960), Birnbaum (1968) y Samejima (1969). La TRI no ha sustituido a la teoría clásica, ni tiene por qué hacerlo. En muchos test, las puntuaciones obtenidas con ambas **correlacionan mucho**. Para un cuestionario breve aplicado a una muestra modesta, la TCT puede ser suficiente; para bancos de ítems, test adaptativos o equiparaciones, la TRI ofrece ventajas claras.

### 15.2 Supuestos y curva característica

La TRI obtiene más porque supone más. Sus supuestos se pueden poner a prueba, al menos en parte, y deben comprobarse.

**1. Dimensionalidad especificada.** Los modelos básicos son **unidimensionales**: un solo rasgo explica las respuestas. Un problema de matemáticas con un enunciado muy largo puede medir a la vez cálculo y comprensión lectora, y entonces el supuesto peligra. Existen también modelos multidimensionales. La estructura se estudia con las técnicas de la Unidad 13.

**2. Independencia local.** Para personas con el **mismo nivel** de θ, responder bien a un ítem no cambia la probabilidad de responder bien a otro. Por eso, fijado θ, las probabilidades se multiplican. Si alguien tiene una probabilidad de 0,80 en un ítem y de 0,60 en otro, la de acertar ambos es:

> 0,80 · 0,60 = 0,48

Aquí aparece una confusión frecuente: la independencia local **no** significa que los ítems no correlacionen. En el conjunto de la muestra **sí** correlacionan, precisamente porque comparten el rasgo: quien sabe mucho tiende a acertar los dos y quien sabe poco, a fallarlos. Lo que se supone es que, una vez tenido en cuenta θ, no queda relación entre ellos.

El supuesto se incumple con **ítems encadenados**, cuando para resolver una pregunta hace falta el resultado de la previa («¿cuánto mide el lado?» y «calcula el área con ese lado»), o cuando hay un segundo rasgo que no se ha considerado, como ocurre con varias preguntas sobre un mismo texto.

**3. Forma de la curva.** En los modelos habituales, la probabilidad de acierto **aumenta siempre** con θ, siguiendo una curva en forma de S.

**4. Ajuste del modelo a los datos.** No es un trámite: si el modelo no ajusta, sus ventajas desaparecen. Se compara la proporción de aciertos observada en cada nivel con la que predice la curva, se examinan los residuos y se usan índices como S-X², o infit y outfit en los modelos de Rasch. La prueba Q de Wright y Panchapakesan (1969) tiene hoy interés sobre todo histórico.

**La curva característica del ítem.** Es la función que relaciona el nivel del rasgo, en el eje horizontal, con la **probabilidad de acertar**, P(θ), en el vertical. En algunos textos se abrevia como CCI, siglas que coinciden con las de la correlación intraclase; aquí se escriben siempre los nombres completos.

Para leerla basta con elegir un valor de θ y subir hasta la curva. Si en θ = 1 la altura es 0,85, se espera que acierten unas 85 de cada 100 personas con ese nivel. La curva no dice qué hará una persona concreta: predice **probabilidades**, no respuestas seguras.

Su forma se describe con hasta tres parámetros:

- **b, dificultad:** la posición de la curva en el eje θ. Cuanto más a la derecha, más difícil es el ítem.
- **a, discriminación:** lo empinada que es la curva en la zona de b. Cuanto mayor es a, mejor separa el ítem a quienes están algo por debajo de b de quienes están algo por encima.
- **c, pseudoazar:** la altura a la que tiende la curva por la izquierda, es decir, la probabilidad de acierto de quienes tienen un nivel muy bajo.

Conviene no confundir **b con la p** de la teoría clásica. La p es una proporción entre 0 y 1, y un valor alto indica un ítem **fácil**. La b está en la escala de θ, puede ser negativa, y un valor alto indica un ítem **difícil**.

La TRI se aplica también a cuestionarios de personalidad o de síntomas. En ese caso no hay aciertos: P(θ) es la probabilidad de elegir la respuesta que indica más nivel del rasgo, y b se interpreta como la **intensidad** que hace falta para respaldarla. «A veces me preocupo» tendrá una b baja; «la preocupación no me deja salir de casa», una b alta.

### 15.3 De Rasch al modelo de tres parámetros

Los modelos para ítems de dos resultados (acierto o error) se diferencian en cuántas características del ítem tienen en cuenta. El más general de los tres habituales es el de **tres parámetros (3PL)**:

> P(θ) = c + (1 − c) / (1 + exp[−D · a · (θ − b)])

La expresión exp[x] es el número e elevado a x. D es una constante: con **D = 1,7**, el valor que usa este libro, la curva logística casi coincide con la ojiva normal; con D = 1 se trabaja en métrica logística.

- **Dos parámetros (2PL):** elimina el pseudoazar (c = 0). Los ítems difieren en dificultad y discriminación.
- **Un parámetro (1PL):** además, todos los ítems tienen la misma pendiente. Solo varía b.
- **Modelo de Rasch** (1960): matemáticamente equivale al de un parámetro, con una filosofía propia. La puntuación total es un **estadístico suficiente**: resume toda la información que el patrón de respuestas da sobre θ. Además, permite comparar a las personas con independencia de los ítems usados, propiedad llamada **objetividad específica**.

![](cci-parametros.png)

Figura 15.1. **Qué cambia cada parámetro.** Panel b: al pasar b de −1 a 0 y a 1, la curva se desplaza a la derecha sin cambiar de forma. Panel a: con a = 0,5, 1 y 2, la curva se hace más empinada alrededor de b = 0. Panel c: con c = 0,20, la curva no baja de 0,20 por la izquierda. Elaboración propia (D = 1,7).

Los tres paneles de la figura 15.1 se pueden comprobar con la fórmula:

| Ítem | P(−1) | P(0) | P(1) |
| --- | --- | --- | --- |
| a = 1; b = 0; c = 0 | 0,15 | 0,50 | 0,85 |
| a = 1; b = 1; c = 0 (más difícil) | 0,03 | 0,15 | 0,50 |
| a = 2; b = 0; c = 0 (más discriminativo) | 0,03 | 0,50 | 0,97 |
| a = 1; b = 0; c = 0,20 (con pseudoazar) | 0,32 | 0,60 | 0,88 |

De la tabla salen dos reglas. **Sin pseudoazar, b es el nivel en el que la probabilidad de acierto es 0,50.** Con pseudoazar, esa probabilidad es mayor:

> P(b) = (1 + c) / 2

Con c = 0,20, P(b) = 0,60. La segunda regla afecta a c: no es «la probabilidad de acertar cuando θ = 0», sino el valor al que se acerca la curva cuando θ es **muy bajo**. Tampoco tiene que coincidir con uno dividido por el número de opciones, porque quien no sabe no siempre responde al azar: puede caer en un distractor atractivo. Hay también un modelo de **cuatro parámetros**, con una asíntota superior menor que 1, para cuando incluso las personas con mucho nivel cometen descuidos.

**Ítems con más de dos categorías.** Para escalas tipo Likert o ejercicios con puntuación parcial existen modelos **politómicos**: respuesta graduada (Samejima, 1969), escala de clasificación (Andrich, 1978), crédito parcial (Masters, 1982) y crédito parcial generalizado (Muraki, 1992). Para categorías sin orden está el modelo nominal (Bock, 1972).

**Estimación.** En la práctica solo se conocen las respuestas, y un programa busca los valores que las hacen más probables: es la **máxima verosimilitud**. Si tres ítems de Rasch tienen b = −1, 0 y 1 (con D = 1) y una persona acierta los dos primeros y falla el tercero, su θ estimada es de alrededor de 0,80. Si los acierta o los falla todos, la máxima verosimilitud no da un valor finito. Los métodos **EAP y MAP** resuelven el problema añadiendo información previa sobre cómo se distribuye θ en la población.

**Cuál elegir.** Se prefiere el modelo que ajusta bien, tiene sentido para el tipo de ítem y se puede estimar con la muestra disponible, porque cada parámetro añadido exige más datos. No hay un mínimo universal: una simulación con dos modelos politómicos consideró suficientes unas 300 personas (Dai et al., 2021), pero el resultado no se puede trasladar sin más a otros modelos.

### 15.4 Información y error en cada nivel del rasgo

Para saber si alguien puede correr 10 kilómetros, no sirve de mucho comprobar si llega a la esquina ni si acaba un maratón. La prueba más útil es la que le plantea un reto cercano a su nivel. Con los ítems ocurre lo mismo: una pregunta que se va a acertar o fallar con toda seguridad no enseña nada nuevo sobre esa persona.

La **función de información** expresa esa idea: indica cuánta precisión aporta un ítem en cada nivel de θ. En el modelo de dos parámetros, con Q = 1 − P:

> I(θ) = D² · a² · P(θ) · Q(θ)

De la fórmula se deduce lo esencial:

- La información es **máxima cuando P = 0,50**, es decir, en **θ = b**. Cuanto más cerca esté la dificultad del ítem del nivel de la persona, más informa.
- Crece con el **cuadrado de a**. Un ítem con a = 2 da, en su máximo, cuatro veces más información que otro con a = 1.
- El máximo vale D² · a² / 4. Con a = 1 y D = 1,7 es 0,72.

![m](cci-informacion.png)

Figura 15.2. **Curva característica e información.** Arriba, un ítem con a = 1 y b = 0, sin pseudoazar y con c = 0,20. Abajo, su información: sin pseudoazar, el máximo es 0,72 y está en θ = 0; con pseudoazar baja a 0,49 y se desplaza a θ = 0,16. Elaboración propia.

**Con tres parámetros cambia el lugar del máximo.** Como muestra la figura 15.2, cuando c es mayor que 0 la información disminuye, porque un acierto puede deberse a la suerte, y el máximo queda **algo por encima de b** (Lord, 1980). Es una confusión frecuente afirmar que en todos los modelos está en θ = b: solo es exacto con uno y dos parámetros.

**Del ítem al test.** Gracias a la independencia local, la información del test es la **suma** de la información de sus ítems. Y de ella se obtiene directamente el error típico de la estimación:

> Error típico de θ = 1 / √I(θ)

Más información equivale a menos error. Como I(θ) cambia con el nivel, **el error también cambia**. Un test puede ser muy preciso en torno a la media y poco preciso en los extremos, algo que el error típico único de la teoría clásica oculta.

Si el rasgo tiene varianza 1, la información se puede traducir de forma aproximada a un coeficiente de fiabilidad (EFPA, 2025):

> Fiabilidad ≈ 1 − 1 / I

| Información | Error típico | Fiabilidad aproximada |
| --- | --- | --- |
| 3,33 | 0,55 | 0,70 |
| 5 | 0,45 | 0,80 |
| 10 | 0,32 | 0,90 |

Esta forma de ver la precisión orienta la **construcción** de los test. Primero se decide dónde hace falta medir bien y después se eligen los ítems que aportan información en esa zona. Un cribado que debe decidir si alguien supera un punto de corte necesita ítems con b próxima a ese corte. Un test para evaluar a toda la población necesita dificultades repartidas. Una beca para estudiantes excelentes requiere preguntas difíciles: con ítems medios, los mejores candidatos empatarían arriba y no se distinguirían.

La curva de información de un ítem tiene forma de campana, pero **no es una distribución normal**: no representa cuántas personas hay en cada nivel, sino cuánto se aprende de ellas con esa pregunta.

### Ejemplo resuelto

Un test breve de comprensión de gráficos tiene cuatro ítems calibrados con el modelo de dos parámetros y D = 1,7 (datos ficticios). ¿Con qué precisión mide a Irene, con θ = 0,5, y a Bruno, con θ = −2?

| Ítem | a | b |
| --- | --- | --- |
| 1 | 1,2 | −1 |
| 2 | 1 | 0 |
| 3 | 1,5 | 0,5 |
| 4 | 0,8 | 1,5 |

**1. Probabilidad de que Irene acierte el ítem 2.**

> D · a · (θ − b) = 1,7 · 1 · (0,5 − 0) = 0,85

> P = 1 / (1 + exp[−0,85]) = 1 / (1 + 0,427) = 0,70

**2. Información de ese ítem en θ = 0,5.**

> I = 1,7² · 1² · 0,70 · 0,30 = 0,61

**3. Los demás ítems.** Se repite el cálculo:

| Ítem | P de Irene | I en θ = 0,5 | P de Bruno | I en θ = −2 |
| --- | --- | --- | --- | --- |
| 1 | 0,96 | 0,18 | 0,12 | 0,42 |
| 2 | 0,70 | 0,61 | 0,03 | 0,09 |
| 3 | 0,50 | 1,63 | 0,00 | 0,01 |
| 4 | 0,20 | 0,30 | 0,01 | 0,02 |
| Test | | 2,71 | | 0,54 |

La fila del test suma los valores sin redondear.

**4. Error típico de cada estimación.**

> Irene: 1 / √2,71 = 0,61

> Bruno: 1 / √0,54 = 1,36

**5. Intervalo aproximado al 95 % para Irene.**

> 0,5 ± 1,96 · 0,607 = 0,5 ± 1,19, es decir, entre −0,69 y 1,69

**6. Interpretación.** El ítem 3 aporta más de la mitad de la información sobre Irene, porque su dificultad coincide con su nivel y discrimina mucho. Para Bruno, casi todo es demasiado difícil: el error es más del doble. El mismo test es más preciso para una persona que para otra, y cuatro ítems son pocos para ambas. Para medir bien a Bruno habría que añadir ítems fáciles, con b cercana a −2.

### Consenso y debate

**Consenso:** la TRI modela la probabilidad de respuesta a cada ítem y permite conocer la precisión en cada nivel del rasgo. La invarianza de los parámetros exige que el modelo ajuste y se cumple salvo transformación lineal de la escala. La TRI y la teoría clásica son complementarias, y sus puntuaciones suelen correlacionar mucho.

**Debate:** si los datos deben ajustarse al modelo o el modelo a los datos. Quienes siguen la tradición de Rasch prefieren revisar o retirar los ítems que no encajan, para conservar las propiedades de la medida; otros prefieren añadir parámetros que describan mejor las respuestas. También se discute qué muestra hace falta en cada modelo, y no hay cifras cerradas.

### Mito frecuente

**Mito:** «Con la teoría de respuesta al ítem, los parámetros son siempre los mismos, sea cual sea la muestra».

**Realidad:** la invarianza es una propiedad del modelo, no un efecto automático de usar el programa. Solo se cumple si el modelo ajusta a los datos, y salvo una transformación lineal de la escala (Lord, 1980). Las estimaciones tienen además error muestral, y un ítem puede funcionar de modo distinto en grupos distintos: eso es precisamente el DIF (Unidad 14). La invarianza se comprueba, no se da por supuesta.

### Conceptos clave

| Concepto | Definición |
| --- | --- |
| Rasgo latente (θ) | Nivel no observable de la persona que explica sus respuestas a los ítems |
| Curva característica del ítem | Función que relaciona θ con la probabilidad de acertar el ítem |
| Independencia local | Con θ fijado, la respuesta a un ítem no cambia la probabilidad de las demás |
| Parámetro a | Discriminación: lo empinada que es la curva en la zona de b |
| Parámetro b | Dificultad en la escala de θ; sin pseudoazar, punto en que P = 0,50 |
| Parámetro c | Pseudoazar: probabilidad a la que tiende la curva con θ muy bajo |
| Función de información | Precisión que aporta un ítem o un test en cada nivel de θ |
| Invarianza | Los parámetros no dependen de la muestra si el modelo ajusta, salvo cambio lineal de escala |

### Clave PIR

**Prioridad alta.** Se pregunta por el modelo de Rasch, la independencia local, el significado de a, b y c, y la relación entre información y precisión: cuanto más próximos están θ y b, más informa el ítem. En los modelos de uno y dos parámetros, la información es máxima en θ = b; en el de tres, algo por encima. Trampas típicas: creer que la independencia local implica que los ítems no correlacionan en la muestra, definir c como la probabilidad en θ = 0 y confundir b con la p de la teoría clásica.

### Autoevaluación

**1.** La independencia local significa que…
a) los ítems del test no correlacionan entre sí en la muestra
b) entre personas con igual θ, las respuestas a los ítems no se relacionan
c) los parámetros del ítem no dependen de la muestra usada

**2.** En un ítem con a = 1, b = 0,5 y c = 0,20, ¿qué probabilidad de acierto tiene una persona con θ = 0,5?
a) 0,60
b) 0,50
c) 0,20

**3.** ¿Qué tienen en común todos los ítems en el modelo de un parámetro?
a) La dificultad
b) La proporción de aciertos
c) La pendiente de la curva

**4.** La información de un test en θ = 1 es 4. El error típico de la estimación en ese nivel es…
a) 0,25
b) 0,50
c) 2,00

**5.** Un ítem del modelo de dos parámetros tiene b = 1. ¿A quién mide con más precisión?
a) A una persona con θ = 1
b) A una persona con θ = 0
c) A una persona con θ = 3

### Soluciones

**1 b.** En el conjunto de la muestra los ítems sí correlacionan, porque comparten el rasgo; la opción c describe la invarianza. **2 a.** Como θ = b, P = (1 + c) / 2 = 1,20 / 2 = 0,60; sería 0,50 sin pseudoazar. **3 c.** Solo varía la dificultad b; la discriminación es igual en todos. **4 b.** 1 / √4 = 0,50. **5 a.** Con dos parámetros, la información es máxima en θ = b.

## Unidad 16 · Test a medida, uso responsable y futuro

**Objetivos:** describir los elementos de un test adaptativo y distinguirlo de un test informatizado; aplicar los principios éticos y las competencias que exige el uso de los test; conocer cómo se evalúa la calidad de los test en España y qué puntos débiles se detectan; valorar las posibilidades y los riesgos de la tecnología y la inteligencia artificial.

### 16.1 Cómo funciona un test adaptativo

Un buen examinador oral no hace las mismas preguntas a todo el mundo. Empieza por una de nivel medio; si la respuesta es buena, sube la dificultad; si no, la baja. Un **test adaptativo informatizado (TAI)** hace lo mismo de forma sistemática: elige cada ítem **según las respuestas anteriores**.

La teoría de respuesta al ítem lo hace posible. Como las personas y los ítems comparten escala, se pueden comparar los resultados de dos personas que han respondido a preguntas distintas (Unidad 15). Un TAI necesita cinco elementos:

1. **Un banco de ítems calibrado**, con parámetros conocidos y dificultades variadas.
2. **Una regla de inicio**, que suele ser un ítem de dificultad media.
3. **Un método para estimar θ** después de cada respuesta.
4. **Una regla de selección.** La más habitual es la de **máxima información**: se busca el ítem que más informa en el nivel estimado, con restricciones de contenido.
5. **Una regla de parada:** alcanzar un error típico fijado, un número de ítems o un tiempo máximo.

![m](ciclo-tai.png)

Figura 16.1. **El ciclo de un test adaptativo.** Se estima el nivel, se elige el ítem más informativo, la persona responde, se actualiza la estimación y se comprueba el criterio de parada. La gráfica pequeña muestra cómo baja el error típico hasta el criterio de 0,30 en el caso simulado de la tabla. Elaboración propia.

El ciclo de la figura 16.1 se ve mejor con un caso simulado. Los ítems tienen a = 1,5 (sin pseudoazar, D = 1,7), se parte de θ = 0, el nivel se estima con el método EAP y una distribución previa normal de media 0 y desviación típica 1, y se para cuando el error típico es de 0,30 o menos:

| Ítem | Dificultad b | Respuesta | θ estimada | Error típico |
| --- | --- | --- | --- | --- |
| 1 | 0,0 | Acierto | 0,66 | 0,75 |
| 2 | 0,7 | Acierto | 1,13 | 0,65 |
| 3 | 1,1 | Error | 0,77 | 0,49 |
| 4 | 0,8 | Acierto | 1,01 | 0,44 |
| 5 | 1,0 | Error | 0,82 | 0,38 |
| 6 | 0,8 | Acierto | 0,97 | 0,35 |
| 7 | 1,0 | Error | 0,84 | 0,32 |
| 8 | 0,8 | Acierto | 0,95 | 0,30 |

Los saltos son grandes al principio y pequeños al final, y la dificultad se estabiliza cerca del nivel de la persona. En ocho ítems se alcanza el criterio. En la realidad suelen hacer falta más, porque no siempre hay un ítem ideal disponible.

**Ventajas.** Se logra una precisión similar con **menos ítems**. Además, se mide mejor en los **extremos**, siempre que el banco tenga preguntas muy fáciles y muy difíciles. Nadie pierde el tiempo con una larga serie de ítems triviales o imposibles.

**Costes.** Hay que construir y calibrar un banco amplio y mantenerlo seguro. Si se eligiera siempre el ítem más informativo, unos pocos aparecerían una y otra vez y acabarían circulando; por eso se aplican métodos de **control de la exposición** (Sympson y Hetter, 1985). En algunos sistemas no se pueden **revisar** las respuestas. Existe una solución intermedia, el test **multietapa**, que adapta por **bloques** de ítems y no uno a uno.

Dos ejemplos reales:

- **eCAT**, de inglés, desarrollado en España por Olea, Abad, Ponsoda y colaboradores. Usa el modelo de tres parámetros y la máxima información. Su versión de comprensión oral se calibró con 1.576 personas, tiene 20 ítems y limita la exposición de cada uno a un máximo de 0,40.
- **CAT-DI**, de síntomas depresivos (Gibbons et al., 2012). Con 12 ítems de media, de un banco de 389, obtuvo una correlación de 0,95 con la puntuación del banco completo. Su sensibilidad fue de 0,92 y su especificidad de 0,88 para la depresión mayor, pero frente a controles **sanos**, una comparación que suele dar resultados optimistas. Conviene saber también que el autor principal tiene vínculos con la empresa que lo comercializa.

### 16.2 Derechos, competencias y errores de uso

Un test excelente mal usado puede hacer tanto daño como uno malo. El buen uso se apoya en tres pilares: un **instrumento de calidad**, un **profesional competente** y un **contexto adecuado**.

**Los derechos de la persona evaluada** orientan todo el proceso:

- **Consentimiento informado:** saber para qué se la evalúa, con qué tipo de pruebas y quién verá los resultados.
- **Confidencialidad.** Los datos relativos a la salud son una **categoría especial** de datos personales en el Reglamento General de Protección de Datos (artículo 9), con una protección reforzada.
- **Devolución comprensible** de los resultados, sin jerga y con sus límites.
- **Adecuación y accesibilidad:** pruebas apropiadas para su lengua, su cultura y, en su caso, su discapacidad.
- **No depender de un único número:** una decisión importante no debe basarse en una sola puntuación.

**Las competencias de quien usa test.** Moreland et al. (1995) identificaron las competencias mínimas de los usuarios de test. Se agrupan en siete factores:

| Factor | Ejemplo cotidiano |
| --- | --- |
| Evaluación global | Integrar el test con la entrevista y la historia de la persona |
| Uso correcto | Aplicar la prueba solo para los fines que tienen apoyo |
| Conocimiento psicométrico | Tener en cuenta el error típico de medida |
| Integridad | No entrenar a la persona con los ítems del test |
| Exactitud | Revisar la corrección y el registro de las respuestas |
| Uso de normas | Elegir el baremo adecuado a la persona |
| Retroalimentación | Explicar los resultados de forma que se entiendan |

**Los errores más habituales** se relacionan con esos mismos factores:

1. Usar un test para un fin sin evidencia de validez, como seleccionar personal con un cuestionario clínico.
2. Aplicar un **baremo inadecuado**, de otro país, otra edad u otra época (Unidad 14).
3. Informar de una puntuación **sin su intervalo de confianza** (Unidad 9).
4. **Etiquetar**: escribir «es un depresivo» en vez de «obtiene una puntuación alta en síntomas depresivos».
5. Fotocopiar el material o **difundir los ítems**. Además de vulnerar los derechos de autor, los inutiliza para futuras evaluaciones.
6. Aplicar o interpretar pruebas **sin formación** suficiente.

La falta de formación está detrás de muchos de los demás errores. Quien no sabe qué es el error típico no lo echará de menos en un informe automático.

**Las directrices internacionales.** La Comisión Internacional de Test (ITC) ha publicado orientaciones sobre el uso de los test (2001), los test por ordenador e internet (2005), el control de calidad en la puntuación y los informes (2012), la adaptación entre culturas (2.ª ed., 2017; Unidad 4) y la evaluación de poblaciones diversas (2018). La otra gran referencia son los *Standards* de la AERA, la APA y la NCME, cuya edición vigente es la de 2014; están en proceso de revisión.

Un caso: una empresa pide a una psicóloga que aplique «ese test de personalidad tan rápido» a la plantilla para decidir a quién despedir. Aunque el instrumento sea correcto, falla el contexto: no hay evidencia para ese uso, el consentimiento difícilmente será libre y la decisión se apoyaría en una sola medida. Lo profesional es explicarlo, negarse a ese uso y proponer una alternativa. La redacción de informes y el proceso completo se estudian en Evaluación Psicológica.

### 16.3 La calidad de los test en España

¿Cómo puede saber un profesional si un test editado en España es bueno? Leer el manual ayuda, pero lo escribe quien lo vende. Por eso tiene valor una **revisión independiente**.

El modelo español parte de la propuesta de **Prieto y Muñiz (2000)**, impulsada por el Colegio Oficial de Psicólogos. Hoy se aplica el **Cuestionario para la Evaluación de los Test Revisado, CET-R** (Hernández et al., 2016), que examina de forma ordenada los materiales, la fundamentación, los ítems, la fiabilidad, la validez y los baremos. Puntúa cada aspecto de **1 (inadecuado) a 5 (excelente)**, y con un 0 cuando no se aporta información. En Europa, la EFPA ofrece un modelo de revisión propio, cuya versión 5 es de 2025.

En la **decimotercera evaluación** (Escorial Martín, 2026) se revisaron seis test, con lo que el total llega a 116. Estas son algunas de las puntuaciones medias:

| Aspecto | Media (de 0 a 5) |
| --- | --- |
| Materiales | 4,1 |
| Fundamentación | 4,0 |
| Baremos | 3,9 |
| Consistencia interna | 3,9 |
| Estabilidad temporal | 3,6 |
| Relación con otras variables | 3,6 |
| Validez de contenido | 2,9 |
| Análisis del DIF | 2,8 |
| Estructura interna | 1,8 |

El patrón es instructivo. Lo más visible, como los materiales, y lo más tradicional, como los baremos o la consistencia interna, sale bien parado. Puntúan peor las evidencias más costosas o de incorporación más reciente: estructura interna, funcionamiento diferencial y contenido. El 1,8 de la estructura interna se debe en parte a que dos de los seis test no aportaban ninguna información y recibieron un 0. Y son **solo seis test**: el resultado describe esa edición, no el conjunto del mercado.

¿Ha mejorado la calidad desde que existen estas revisiones? La **undécima evaluación** (Guillera y Barrios, 2025) comparó 39 test anteriores al sistema con 50 posteriores. La proporción de los que informan sobre el DIF pasó del 10,3 % al 30,0 %, y la de los que informan sobre la estabilidad, del 38,5 % al 64,0 %. Sin embargo, **no se observó una mejora significativa de la calidad media**. Se comunica más, pero eso no siempre significa que se haga mejor.

Otro problema es la **difusión**. En una encuesta a 1.248 psicólogos colegiados, solo el **22,5 %** conocía estas revisiones (Muñiz, Hernández y Fernández-Hermida, 2020). Una información útil que casi nadie consulta cambia poco la práctica.

**Cómo elegir un test.** Con todo lo visto en el libro, se puede seguir esta lista:

1. ¿Qué quiero medir, en quién y **para qué decisión**?
2. ¿Hay evidencias de validez para **ese uso** (Unidades 11 a 13)?
3. ¿La fiabilidad es suficiente para decidir sobre una persona (Unidad 8)?
4. ¿El baremo es **representativo, reciente y apropiado** (Unidad 14)?
5. ¿Se ha estudiado la equidad entre grupos?
6. ¿Existe una revisión independiente y qué dice de los puntos débiles?

Una puntuación media alta no basta. Un test con un 4,5 en materiales y un 2 en estabilidad puede servir para describir un momento, pero no para valorar cambios a los seis meses.

Las mismas preguntas valen para la **investigación**. Flake y Fried (2020) llaman «prácticas cuestionables de medida» a las que ocultan decisiones sobre cómo se midió. Proponen definir el constructo, justificar la medida elegida, describirla por completo, explicar cómo se puntúa e informar de cualquier modificación. Hay margen de mejora: en una revisión de 433 escalas que recogen estos autores, el 40 % no citaba ninguna fuente y el 19 % no decía cuántos ítems tenía (Flake, Pek y Hehman, 2017).

### 16.4 Tecnología e inteligencia artificial

Pasar un cuestionario del papel a la pantalla es solo el primer escalón. La tecnología permite corregir sin errores de transcripción, registrar tiempos, usar vídeo o sonido y evaluar a distancia. También introduce diferencias que no tienen que ver con el constructo: el tamaño de la pantalla, la conexión o la familiaridad con el dispositivo. Además, **pasar un test a formato digital no garantiza que la versión nueva equivalga a la original**: hay que comprobarlo.

Conviene ordenar términos que a menudo se confunden:

| Tipo | Qué lo define | ¿Cambian los ítems según las respuestas? |
| --- | --- | --- |
| Test informatizado | Se aplica o corrige por ordenador | No necesariamente |
| Test multietapa | Asigna bloques según el rendimiento previo | Sí, por bloques |
| Test adaptativo | Elige cada ítem según las respuestas anteriores | Sí, uno a uno |

La ITC y la Asociación de Editores de Test (ATP) publicaron en 2022 unas directrices sobre evaluación basada en tecnología, actualizadas en 2025 (versión 1.1).

**Cuatro líneas en desarrollo:**

- **Generación automática de ítems.** Los programas, incluidos los modelos de lenguaje, producen muchos borradores en poco tiempo. Es una ayuda prometedora para alimentar bancos grandes. Pero un ítem bien redactado puede ser ambiguo, tener dos respuestas correctas o medir otra cosa. Siguen haciendo falta la **revisión experta y la calibración empírica** (Sommer y Arendasy, 2025).
- **Corrección automática de textos.** Permite puntuar redacciones a gran escala. Hay que comprobar que coincide con el criterio de buenos correctores y que no premia rasgos superficiales, como la longitud.
- **Datos de proceso.** El tiempo de respuesta, los cambios de opción o el recorrido por la pantalla pueden ayudar a entender cómo se responde (Unidad 11). Su interpretación no es evidente: tardar mucho puede indicar dificultad, cuidado o una interrupción.
- **Medida pasiva con el móvil.** Registra conductas como el movimiento o el uso del teléfono sin preguntar nada. Reduce el esfuerzo de responder, pero plantea dudas serias sobre la **privacidad** y sobre qué constructo representa cada dato.

**Las exigencias no cambian.** Ante cualquier novedad sirven las preguntas de siempre:

1. **Validez:** ¿qué evidencias apoyan esta interpretación y este uso?
2. **Precisión:** ¿con qué error mide, y en quién?
3. **Equidad:** ¿funciona igual en grupos distintos? Un algoritmo entrenado con datos desequilibrados puede reproducir sus desigualdades.
4. **Privacidad:** ¿qué datos recoge, quién los guarda y ha consentido la persona?

A ellas se añade la **transparencia**: si un sistema no permite explicar por qué asigna una puntuación, es difícil defender una decisión basada en ella o que la persona pueda discutirla.

Un ejemplo. Una aplicación promete «detectar la depresión por la voz en 30 segundos, con un 90 % de acierto». Antes de usarla habría que saber en quién se probó, con qué criterio diagnóstico, si el porcentaje procede de comparar a pacientes con personas sanas y cuál sería el valor predictivo positivo con la prevalencia real (Unidad 12). Son las mismas preguntas que se harían a un cuestionario en papel.

**¿Se pueden aplicar test a una máquina?** Los modelos de lenguaje pueden responder a cuestionarios de personalidad o de razonamiento, y los resultados llaman la atención. Pero un test se valida para una **población y una interpretación**. Que un programa obtenga cierta puntuación en un test para humanos **no garantiza que se esté midiendo el mismo constructo**.

### Consenso y debate

**Consenso:** un test adaptativo bien construido alcanza una precisión similar con menos ítems. El buen uso depende del instrumento, del profesional y del contexto. Las herramientas nuevas deben cumplir las mismas exigencias de validez, precisión, equidad y privacidad que las tradicionales, y los ítems generados por inteligencia artificial necesitan revisión experta y calibración.

**Debate:** hasta dónde puede automatizarse la construcción y la corrección de los test; qué significa aplicar test humanos a modelos de lenguaje, y por qué los sistemas de revisión no se han traducido en una mejora clara de la calidad media (Guillera y Barrios, 2025). Está abierta también la revisión de los *Standards*, cuya edición vigente es la de 2014.

### Mito frecuente

**Mito:** «Un test que se hace por ordenador es un test adaptativo».

**Realidad:** un test informatizado puede presentar a todo el mundo las mismas preguntas en el mismo orden, como en papel. Solo es adaptativo si los ítems se **eligen según las respuestas** de cada persona, lo que requiere un banco calibrado y reglas de selección y de parada. El CAT-DI, por ejemplo, usó 12 ítems de media de un banco de 389, distintos según las respuestas (Gibbons et al., 2012). Lo digital tampoco es más válido por serlo: necesita sus propias evidencias.

### Conceptos clave

| Concepto | Definición |
| --- | --- |
| Test adaptativo informatizado | Test que elige cada ítem según las respuestas anteriores de la persona |
| Banco de ítems | Conjunto amplio de ítems calibrados en una misma escala |
| Máxima información | Regla que elige el ítem que más informa en el nivel estimado de θ |
| Criterio de parada | Regla que termina el test: error típico, número de ítems o tiempo |
| Control de la exposición | Límite a la frecuencia con que aparece un ítem, para proteger el banco |
| Test multietapa | Test que adapta la dificultad por bloques de ítems y no ítem a ítem |
| CET-R | Cuestionario español para revisar la calidad de los test; puntúa de 1 a 5 (0 si falta información) |
| Consentimiento informado | Aceptación libre de la evaluación tras conocer su fin, sus pruebas y su destino |

### Clave PIR

**Prioridad baja.** Los test adaptativos y la ética se preguntan poco. Lo más probable es que se pida qué define a un test adaptativo, qué teoría lo sustenta (la TRI) o con qué criterio se elige el siguiente ítem (máxima información en el nivel estimado). Trampas típicas: identificar informatizado con adaptativo, creer que dos personas con ítems distintos no son comparables y suponer que un test adaptativo termina siempre tras un número fijo de ítems.

### Autoevaluación

**1.** ¿Qué característica define a un test adaptativo?
a) Se aplica y se corrige mediante un ordenador
b) Tiene un tiempo máximo distinto para cada persona
c) Selecciona los ítems según las respuestas de la persona

**2.** En un test adaptativo se puede comparar a personas que han respondido a ítems distintos porque…
a) los ítems están calibrados en la misma escala que el rasgo
b) todas han respondido al mismo número de ítems
c) todas han acertado la misma proporción de ítems

**3.** El control de la exposición en un test adaptativo sirve para…
a) reducir el tiempo que cada ítem está en pantalla
b) evitar que unos pocos ítems se usen en exceso
c) impedir que la persona revise sus respuestas

**4.** En la decimotercera evaluación de test editados en España (Escorial Martín, 2026), el aspecto con la media más baja fue…
a) la estructura interna
b) la consistencia interna
c) la calidad de los baremos

**5.** Un programa de inteligencia artificial genera 200 ítems de vocabulario bien redactados. Antes de usarlos en un test hace falta…
a) comprobar solo que no contienen faltas de ortografía
b) someterlos a revisión experta y a calibración empírica
c) aplicarlos directamente, porque el sistema ya los validó

### Soluciones

**1 c.** Un test informatizado puede ser fijo; lo propio del adaptativo es la selección según las respuestas. **2 a.** La TRI sitúa a personas e ítems en una escala común; ni el número de ítems ni la proporción de aciertos tienen que coincidir. **3 b.** Sin ese control, los ítems más informativos aparecerían siempre y acabarían conociéndose. **4 a.** Obtuvo un 1,8, frente al 3,9 de la consistencia interna y de los baremos; solo se revisaron seis test. **5 b.** La buena redacción no garantiza que el ítem mida lo previsto ni con qué dificultad.
