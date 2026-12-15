# Capítulo 3 · Puntuaciones con error: cuánto podemos fiarnos de un resultado

Ningún test da siempre el mismo número a la misma persona. Este capítulo explica cómo la teoría clásica de los test separa en cada puntuación lo estable de lo accidental, qué métodos sirven para estimar la precisión de un instrumento y cómo se usa esa información al interpretar el resultado de una persona concreta.

## Unidad 6 · El modelo de Spearman: verdad más error

**Objetivos:** explicar el modelo X = V + E, sus supuestos y lo que se deduce de ellos; ordenar los grados de equivalencia entre test, de los paralelos a los congenéricos; distinguir el coeficiente del índice de fiabilidad; calcular e interpretar el error típico de medida y diferenciarlo de otros errores.

### 6.1 X = V + E: qué supone la ecuación

Una estudiante hace un test de vocabulario un martes y obtiene 34 puntos. Si lo hubiera hecho el jueves, quizá habría sacado 32 o 37: habría dormido mejor, habría dudado en otra pregunta o habría acertado una al azar. Su vocabulario no ha cambiado en dos días, pero su puntuación sí. La **teoría clásica de los test** (TCT), que parte de los trabajos de Spearman a comienzos del siglo XX, resume esta situación en una ecuación:

> X = V + E

- **X, puntuación observada**: la que se obtiene en el test. Es lo único que vemos.
- **V, puntuación verdadera**: la media que obtendría esa persona si pudiera hacer el mismo test infinitas veces, sin recordar nada de una vez para otra.
- **E, error de medida**: la diferencia entre ambas, E = X − V. Puede ser positivo (un acierto por azar) o negativo (un despiste).

**Los supuestos.** El modelo se apoya en tres:

1. La puntuación verdadera es la esperanza matemática de la observada: V = E(X). Aquí «E( )» significa «valor esperado», no error.
2. Los errores no correlacionan con las puntuaciones verdaderas: quien tiene una V alta no recibe, por ello, errores mayores ni más favorables.
3. Los errores de dos aplicaciones o de dos test distintos no correlacionan entre sí: un despiste de hoy no anuncia otro mañana.

**Las consecuencias.** Si se aceptan los supuestos, se deduce que la media de los errores es 0 y que la media de X coincide con la de V. La más importante se refiere a las varianzas:

> σ²X = σ²V + σ²E

Las diferencias que observamos entre personas tienen dos orígenes: diferencias verdaderas y error. Como muestra la figura 6.1, la idea se aplica tanto a una puntuación como a la variabilidad de un grupo. Además, la covarianza entre X y V es igual a σ²V.

![m](modelo-tct.png)

Figura 6.1. **El modelo clásico en dos niveles.** Arriba, una puntuación observada X dividida en su parte verdadera (V) y su error (E). Debajo, la varianza observada de un grupo, en la que un 80 % es varianza verdadera y un 20 % es varianza de error. Esquema con valores ilustrativos. Elaboración propia.

**Lo que V no es.** La palabra «verdadera» engaña. V no es el nivel real de vocabulario, ansiedad o inteligencia de la persona, sino su puntuación media esperada **en ese test concreto**. Un reloj que adelanta siempre cinco minutos lo ilustra: es muy regular, pero da mal la hora. El adelanto es un **error sistemático** y no forma parte de E, que recoge solo lo aleatorio. Queda dentro de V. Por eso los errores sistemáticos dañan la **validez** (Unidad 11) y pueden pasar inadvertidos al estudiar la **fiabilidad**, que es la precisión o consistencia de las puntuaciones.

| Tipo de error | Ejemplo en un test | Dónde queda en el modelo | Qué perjudica |
| --- | --- | --- | --- |
| Aleatorio | Un ruido, un despiste, un acierto por azar | En E | La fiabilidad |
| Sistemático | Instrucciones que empujan a todos a responder «sí» | En V | La validez |

Las fuentes del error aleatorio pueden ser **internas** al instrumento (preguntas ambiguas, muestra de ítems escasa) o **externas** (cansancio, distracciones, condiciones de aplicación).

**Un límite del modelo.** V y E no se observan nunca por separado. Para una persona hay una ecuación y dos incógnitas, así que X = V + E no puede comprobarse directamente: es casi una definición. Lo que se contrasta son las consecuencias que aparecen al añadir supuestos, y el más fructífero consiste en disponer de dos medidas equivalentes de lo mismo.

### 6.2 De los test paralelos a los congenéricos

Como V no se ve, la TCT recurre a una estrategia indirecta: medir lo mismo con dos instrumentos y estudiar en qué se parecen los resultados. Si dos termómetros de cocina marcan casi lo mismo en una docena de guisos, confiamos en ambos, aunque no conozcamos la temperatura exacta de ninguno. La pregunta es cuánto tienen que parecerse los dos instrumentos para que la comparación informe de su precisión. La teoría distingue cuatro grados, de más a menos exigente.

1. **Test paralelos.** Cada persona tiene la **misma puntuación verdadera** en los dos, y la **varianza de error es la misma**. Son intercambiables: da igual cuál se aplique.
2. **Test tau-equivalentes.** La puntuación verdadera es la misma, pero la varianza de error puede ser **distinta**. Miden lo mismo en la misma escala, aunque uno con más precisión que el otro. «Tau» es la letra griega con la que muchos textos designan la puntuación verdadera.
3. **Test esencialmente tau-equivalentes.** Las puntuaciones verdaderas difieren en una **constante**, igual para todas las personas: uno de los test es, por ejemplo, tres puntos más fácil para todo el mundo.
4. **Test congenéricos.** Las puntuaciones verdaderas se relacionan de forma **lineal** (Jöreskog, 1971): pueden diferir en una constante y también en la unidad de medida. Ambos reflejan el mismo atributo, pero uno puede hacerlo con más intensidad que el otro.

Cada modelo incluye al anterior como caso particular, según refleja la figura 6.2: todos los test paralelos son congenéricos, pero no al revés.

![m](jerarquia-paralelismo.png)

Figura 6.2. **Cuatro grados de equivalencia entre test.** Los conjuntos encajan uno dentro de otro: los paralelos, los más restrictivos, están en el interior; los congenéricos, los más generales, abarcan a todos los demás. Esquema. Elaboración propia.

**Qué se puede comprobar.** No vemos las puntuaciones verdaderas, pero cada modelo deja huellas en las observadas. Si varios test son paralelos, en la población deben tener **medias iguales, varianzas iguales y correlaciones iguales** entre sí. Al relajar los requisitos, las huellas se van perdiendo:

| Modelo | Puntuaciones verdaderas | Varianza de error | Medias observadas | Varianzas observadas |
| --- | --- | --- | --- | --- |
| Paralelos | Iguales | Igual | Iguales | Iguales |
| Tau-equivalentes | Iguales | Puede diferir | Iguales | Pueden diferir |
| Esencialmente tau-equivalentes | Difieren en una constante | Puede diferir | Pueden diferir | Pueden diferir |
| Congenéricos | Relación lineal | Puede diferir | Pueden diferir | Pueden diferir |

Entre los dos últimos hay una diferencia que la tabla no recoge. En los esencialmente tau-equivalentes, la covarianza entre cualquier par de medidas es la misma; en los congenéricos puede cambiar de un par a otro.

Un ejemplo. Una academia de idiomas prepara tres versiones de un test de comprensión lectora. Las versiones A y B tienen media 25 y desviación típica (DT) 5; la versión C, media 22 y DT 5. A y B son compatibles con el paralelismo si, además, correlacionan con otras medidas de forma semejante. C no puede ser paralela a ellas, porque su media es menor, pero podría ser esencialmente tau-equivalente: igual de buena, solo que tres puntos más difícil.

**Para qué sirve esta clasificación.** Cada método para estimar la fiabilidad presupone uno de estos grados. La correlación entre dos formas exige que sean paralelas (Unidad 7). El coeficiente alfa pide equivalencia tau esencial entre los ítems, y omega se conforma con que sean congenéricos (Unidad 8). Aplicar una fórmula sin atender al modelo que supone es una fuente habitual de estimaciones incorrectas. En la práctica, los ítems de un cuestionario rara vez son paralelos, y el modelo congenérico suele ser el más realista.

### 6.3 Coeficiente e índice: dos números que se confunden

Si la variabilidad de un grupo se reparte entre verdad y error, es natural preguntar qué parte corresponde a cada una. El **coeficiente de fiabilidad** responde a esa pregunta: es la **proporción de la varianza observada que es varianza verdadera**.

> ρXX′ = σ²V / σ²X = 1 − σ²E / σ²X

Va de 0 (todo es error) a 1 (no hay error). Si en un test de atención la varianza observada es 100 y la de error 19, la varianza verdadera es 81 y el coeficiente vale 0,81. Es decir, el 81 % de las diferencias observadas entre personas refleja diferencias en puntuación verdadera y el 19 % es ruido.

**Por qué es una correlación.** El símbolo ρXX′ se lee «correlación de X con X prima», donde X′ es una forma paralela del mismo test. Dos formas paralelas comparten la puntuación verdadera, pero no los errores. Lo único que las hace covariar es V, de modo que su covarianza es σ²V. Al dividirla por el producto de sus desviaciones típicas, que son iguales, se obtiene σ²V / σ²X. Así, una cantidad que no se puede observar, la proporción de varianza verdadera, se vuelve estimable con una correlación entre dos puntuaciones observadas.

De aquí nace una **confusión frecuente**. En Fundamentos de Estadística se aprende que una correlación se eleva al cuadrado para hablar de varianza explicada. Con el coeficiente de fiabilidad **no se hace**: ya es una proporción de varianza. Un coeficiente de 0,81 significa un 81 % de varianza verdadera, no un 66 %. El cuadrado tendría otro significado: la parte de la varianza de una forma que se puede predecir con la otra.

**El índice de fiabilidad** es otra cosa: la **correlación entre las puntuaciones observadas y las verdaderas**. Se obtiene con la raíz cuadrada del coeficiente:

> ρXV = σV / σX = √ρXX′

En el ejemplo, √0,81 = 0,90. El índice sí es una correlación corriente entre dos variables, X y V; por eso, al elevarlo al cuadrado, se recupera la proporción de varianza, 0,81.

| Rasgo | Coeficiente de fiabilidad | Índice de fiabilidad |
| --- | --- | --- |
| Símbolo | ρXX′ | ρXV |
| Qué correlaciona | Dos formas paralelas | Puntuación observada y verdadera |
| Fórmula | σ²V / σ²X | σV / σX |
| Lectura | Proporción de varianza verdadera | Correlación con la puntuación verdadera |
| Ejemplo | 0,64 | √0,64 = 0,80 |

Como la raíz de un número entre 0 y 1 es mayor o igual que ese número, **el índice nunca es menor que el coeficiente**. Solo coinciden en 0 y en 1. Tiene sentido: una puntuación observada se parece más a su propia puntuación verdadera, que no lleva error, que a otra puntuación observada, que añade el suyo.

El índice importa también para la validez. La correlación de un test con cualquier criterio no puede superar, en valor absoluto, su **índice** de fiabilidad (Unidad 12). Con un coeficiente de 0,64, el techo es 0,80, no 0,64.

**De quién es la fiabilidad.** Ambos números describen las **puntuaciones de un grupo en unas condiciones**, no una cualidad fija del cuestionario. Si el mismo test se aplica a personas muy parecidas entre sí, σ²V se reduce y el coeficiente baja, aunque las preguntas sean las mismas (Unidad 9). Por eso conviene decir «las puntuaciones de este test tuvieron una fiabilidad de 0,85 en esta muestra» y no «este test tiene una fiabilidad de 0,85».

### 6.4 El error típico de medida

El coeficiente de fiabilidad describe a un grupo, pero no responde a la pregunta que se hace una persona al recibir su resultado: «¿cuántos puntos puede estar equivocado?». Para eso hace falta expresar el error en las **unidades del test**. El **error típico de medida** (σE) es la desviación típica de los errores:

> σE = σX · √(1 − ρXX′)

La fórmula sale de despejar σ²E en la definición del coeficiente. Si una persona pudiera repetir el test muchas veces sin memoria ni cansancio, sus puntuaciones se dispersarían alrededor de V con una desviación típica igual a σE.

En una escala con DT 15, como las de muchos test de inteligencia:

| Fiabilidad | Cálculo | σE |
| --- | --- | --- |
| 0,75 | 15 · √0,25 | 7,5 puntos |
| 0,91 | 15 · √0,09 | 4,5 puntos |
| 0,96 | 15 · √0,04 | 3 puntos |

Dos lecturas de la tabla:

- **Los casos extremos ayudan a entenderla.** Con fiabilidad 1, σE = 0: no hay error. Con fiabilidad 0, σE = σX: toda la dispersión es error.
- **Una fiabilidad alta no equivale a un error despreciable.** Con 0,91, un valor muy bueno, el error típico es de 4,5 puntos. Dos personas con 108 y 111 en esa escala no pueden considerarse distintas sin más.

Si los errores se distribuyen de forma normal, en torno al 68 % de las puntuaciones observadas de una persona caería a menos de un σE de su V, y en torno al 95 %, a menos de 1,96 σE. En eso se basan los intervalos de confianza, que se construyen paso a paso en la Unidad 9.

**Coeficiente y error típico se complementan.** El coeficiente no tiene unidades y sirve para comparar instrumentos con escalas distintas. El error típico está en puntos y sirve para interpretar a una persona. Comparar σE de dos test con escalas diferentes lleva a error: 3 puntos son pocos si la DT es 15 y muchos si la DT es 5.

**Cuatro errores que no hay que mezclar.** Según qué se compare, el error típico cambia. Con DT 15 y fiabilidad 0,91:

| Error | Diferencia que describe | Fórmula | Valor |
| --- | --- | --- | --- |
| De medida | Observada y verdadera (X − V) | σX · √(1 − ρXX′) | 4,50 |
| De estimación de V | Verdadera y verdadera estimada por regresión (V − V′) | σE · √ρXX′ | 4,29 |
| De sustitución | Dos formas paralelas (X₁ − X₂) | σE · √2 | 6,36 |
| De predicción | Una forma paralela y su pronóstico a partir de la otra | σX · √(1 − (ρXX′)²) | 6,22 |

Los dos primeros se refieren a V, que no lleva error. Los dos últimos son mayores porque intervienen dos puntuaciones observadas, cada una con el suyo. El error de sustitución reaparece en la Unidad 9 al valorar si un paciente ha cambiado entre dos aplicaciones.

**Una simplificación importante.** La TCT asigna **un único error típico** a todas las personas. Es poco realista: un test de cálculo muy fácil distingue mal entre quienes dominan la materia, porque todos rozan el máximo, y mide con más precisión a quienes están aprendiendo. La teoría de respuesta al ítem resuelve este problema con un error distinto para cada nivel del rasgo (Unidad 15).

### Ejemplo resuelto

En la vida real V no se conoce, pero en un ejemplo inventado podemos fijarla y ver cómo funciona el modelo. Ocho personas hacen dos formas paralelas de un test de memoria. Estos son sus valores (datos ficticios):

| Persona | V | E₁ | X₁ | E₂ | X₂ |
| --- | --- | --- | --- | --- | --- |
| 1 | 10 | 2 | 12 | 2 | 12 |
| 2 | 10 | −2 | 8 | 2 | 12 |
| 3 | 14 | 2 | 16 | −2 | 12 |
| 4 | 14 | −2 | 12 | −2 | 12 |
| 5 | 18 | 2 | 20 | −2 | 16 |
| 6 | 18 | −2 | 16 | −2 | 16 |
| 7 | 22 | 2 | 24 | 2 | 24 |
| 8 | 22 | −2 | 20 | 2 | 24 |

**1. Medias.** Los errores de cada forma suman 0. Por eso V, X₁ y X₂ tienen la misma media: 128 / 8 = 16.

**2. Varianzas** (dividiendo por N = 8). La de V es 160 / 8 = 20. La de cada error es 32 / 8 = 4. La de X₁ es 192 / 8 = 24, igual que la de X₂. Se cumple la igualdad del modelo:

> σ²X = σ²V + σ²E = 20 + 4 = 24

**3. Coeficiente de fiabilidad.**

> ρXX′ = 20 / 24 = 0,83

El 83 % de la varianza observada es verdadera.

**4. Comprobación con las formas paralelas.** Si se multiplican las desviaciones de X₁ y X₂ respecto a 16 y se suman, se obtiene 160; la covarianza es 160 / 8 = 20, es decir, σ²V. La correlación es 20 / (√24 · √24) = 0,83. Coincide con el paso 3, aunque para calcularla no hace falta conocer V.

**5. Índice de fiabilidad.**

> ρXV = √0,833 = 0,91

**6. Error típico de medida.** La DT observada es √24 = 4,90.

> σE = 4,90 · √(1 − 0,833) = 2,00

Es la desviación típica de los errores de la tabla, √4 = 2.

**7. Interpretación.** Las personas 2 y 4 difieren en 4 puntos en la primera forma (8 y 12) y obtienen lo mismo en la segunda (12 y 12). Su diferencia verdadera es de 4 puntos. Con un error típico de 2 en cada puntuación, una diferencia de ese tamaño puede aparecer o desaparecer por azar.

### Consenso y debate

**Consenso:** toda puntuación contiene error y hay que informar de su magnitud. La fiabilidad es de las puntuaciones en una población y unas condiciones, no una propiedad fija del test; el modelo europeo de revisión de test habla ya de «fiabilidad/precisión» (EFPA, 2025). El error aleatorio afecta a la fiabilidad; el sistemático, a la validez.

**Debate:** cómo entender la puntuación verdadera. Definida como una media esperada, depende del test utilizado y no equivale al atributo psicológico. Quienes sostienen que un test es válido cuando el atributo existe y causa las variaciones de la medida (Borsboom, Mellenbergh y van Heerden, 2004) piden modelos que representen ese atributo de forma explícita, como los de variable latente. La TCT sigue siendo útil por su sencillez y porque exige pocos supuestos.

### Mito frecuente

**Mito:** «Si un test es fiable, también es válido».

**Realidad:** la fiabilidad limita la validez, pero no la garantiza. Un test puede dar resultados muy consistentes y medir algo distinto de lo que se pretende, como el reloj que adelanta siempre lo mismo. Lo que dice la teoría clásica (Lord y Novick, 1968) es que la correlación con un criterio no puede superar el índice de fiabilidad. La validez se refiere a las interpretaciones de las puntuaciones y exige pruebas propias (AERA, APA y NCME, 2014).

### Conceptos clave

| Concepto | Definición |
| --- | --- |
| Puntuación verdadera (V) | Media esperada de una persona en infinitas aplicaciones independientes del mismo test |
| Error de medida (E) | Diferencia aleatoria entre la puntuación observada y la verdadera |
| Error sistemático | Desviación constante o regular; queda dentro de V y afecta a la validez |
| Test paralelos | Test con iguales puntuaciones verdaderas e igual varianza de error |
| Test congenéricos | Test cuyas puntuaciones verdaderas se relacionan linealmente (Jöreskog, 1971) |
| Coeficiente de fiabilidad (ρXX′) | Proporción de varianza verdadera; correlación entre formas paralelas |
| Índice de fiabilidad (ρXV) | Correlación entre puntuación observada y verdadera; raíz cuadrada del coeficiente |
| Error típico de medida (σE) | Desviación típica de los errores, expresada en las unidades del test |

### Clave PIR

**Prioridad alta.** La teoría clásica es uno de los bloques más preguntados de psicometría: supuestos del modelo, definición de test paralelos, interpretación del coeficiente y cálculo del error típico. La trampa típica es intercambiar coeficiente e índice: el índice es la raíz cuadrada del coeficiente y nunca es menor que él. Otras dos: elevar al cuadrado el coeficiente para hablar de varianza verdadera y atribuir a la fiabilidad los errores sistemáticos, que afectan a la validez.

### Autoevaluación

**1.** En la teoría clásica de los test, la puntuación verdadera de una persona es…
a) su nivel real en el constructo, con independencia del test que se use
b) la media que obtendría en infinitas aplicaciones independientes del test
c) la puntuación que obtiene cuando el test se aplica sin distracciones

**2.** Dos test dan a cada persona la misma puntuación verdadera, pero uno tiene mayor varianza de error. Son…
a) paralelos
b) congenéricos, pero no tau-equivalentes
c) tau-equivalentes, pero no paralelos

**3.** El coeficiente de fiabilidad de un test es 0,64. ¿Qué afirmación es correcta?
a) El 64 % de la varianza observada es verdadera y el índice es 0,80
b) El 41 % de la varianza observada es verdadera y el índice es 0,64
c) El 80 % de la varianza observada es verdadera y el índice es 0,41

**4.** Un test tiene DT 10 y fiabilidad 0,84. Su error típico de medida es…
a) 1,6 puntos
b) 8,4 puntos
c) 4 puntos

**5.** Un cuestionario suma por error dos puntos a todas las personas. Según el modelo clásico, ese fallo…
a) queda incluido en V y no reduce la fiabilidad
b) aumenta la varianza de error y reduce la fiabilidad
c) se compensa, porque la media de los errores es 0

### Soluciones

**1 b.** V es una esperanza matemática ligada a un test concreto, no el nivel real del constructo. **2 c.** Comparten la puntuación verdadera, pero el paralelismo exige además igual varianza de error. **3 a.** El coeficiente se lee directamente como proporción de varianza verdadera, y el índice es √0,64 = 0,80. **4 c.** 10 · √(1 − 0,84) = 10 · 0,40 = 4. **5 a.** Es un error sistemático: desplaza la media, pero no cambia las varianzas; el daño es para la validez.

## Unidad 7 · Comprobar la precisión: repetir, comparar y partir

**Objetivos:** relacionar cada método de estimación con la fuente de error que detecta; valorar las ventajas y los riesgos de las formas paralelas y del test-retest; calcular la fiabilidad por dos mitades con Spearman-Brown, Rulon y Guttman-Flanagan; medir el acuerdo entre evaluadores con kappa y la correlación intraclase.

### 7.1 Dos formas del mismo test

La fiabilidad es la correlación entre dos formas paralelas (Unidad 6). La manera más directa de estimarla consiste, por tanto, en construir dos versiones del test, aplicarlas a las mismas personas y correlacionar los resultados. Es el método de las **formas paralelas**, y la correlación obtenida se llama **coeficiente de equivalencia**.

Pensemos en el examen teórico de conducir. Cada aspirante recibe un cuestionario distinto y nadie aceptaría que aprobar dependiera de cuál le toque. Si un grupo hiciera dos versiones y el orden de las personas cambiara mucho de una a otra, el resultado dependería demasiado de las preguntas elegidas. Eso es lo que detecta este método: el **error de muestreo de contenido**, es decir, la parte de la puntuación que se debe a que hayan caído unas preguntas y no otras.

**Cómo se hace.** Se redactan dos formas, A y B, a partir de la misma tabla de especificaciones (Unidad 4), con contenidos, formatos y dificultades equivalentes. Se aplican al mismo grupo en la misma sesión o con muy poca separación. Para que el cansancio o la práctica no favorezcan siempre a la misma forma, se **contrabalancea el orden**: la mitad del grupo empieza por A y la otra mitad, por B. Después se comprueba que las medias y las varianzas sean similares y se calcula la correlación.

**Ventajas.** Es el método más fiel a la teoría. Reduce además el efecto de la memoria, porque las preguntas no se repiten, y deja dos formas disponibles para evaluar antes y después de una intervención.

**Inconvenientes.** Construir una buena forma ya es costoso; construir dos casi idénticas lo es mucho más. Por eso pocos test las tienen. Si las formas no son realmente paralelas, la correlación mezcla la falta de precisión con las diferencias entre ellas y suele infraestimar la fiabilidad.

**Una variante más exigente.** Si la segunda forma se aplica semanas después, la correlación recoge a la vez el error de contenido y el debido al paso del tiempo. Se habla entonces de **coeficiente de equivalencia y estabilidad**. Como suma dos fuentes de error, suele dar el valor más bajo de todos.

**No hay una única fiabilidad.** Cada procedimiento responde a una pregunta distinta, porque considera «error» cosas distintas. La figura 7.1 resume qué detecta cada uno.

![](metodos-fiabilidad.png)

Figura 7.1. **Qué error detecta cada método.** Los métodos de estimación de la fiabilidad se cruzan con tres fuentes de error: el contenido (qué ítems han tocado), el tiempo (cuándo se mide) y los jueces (quién puntúa). Ningún método de la figura recoge las tres a la vez. Esquema. Elaboración propia.

| Método | Nombre del coeficiente | Pregunta que responde |
| --- | --- | --- |
| Formas paralelas | Equivalencia | ¿Saldría lo mismo con otras preguntas? |
| Test-retest | Estabilidad | ¿Saldría lo mismo otro día? |
| Formas paralelas en diferido | Equivalencia y estabilidad | ¿Saldría lo mismo otro día y con otras preguntas? |
| Dos mitades, alfa, omega | Consistencia interna | ¿Van en la misma dirección las partes del test? |
| Acuerdo entre jueces | Acuerdo o consistencia | ¿Saldría lo mismo con otro evaluador? |

De ahí se sigue una regla práctica: el método debe corresponder al **uso previsto**. Si un test de aptitudes va a servir para predecir el rendimiento dentro de un año, interesa la estabilidad. Si una redacción la corrigen personas distintas, importa el acuerdo entre ellas. Un manual que solo ofrece un alfa deja varias preguntas sin responder. Para estudiar varias fuentes de error en un mismo análisis existe la teoría de la generalizabilidad (Unidad 9).

### 7.2 Repetir la medida: el test-retest

Cuando no hay dos formas, lo más sencillo es aplicar **el mismo test dos veces** a las mismas personas y correlacionar las puntuaciones. Es el método **test-retest**, y su resultado se llama **coeficiente de estabilidad**. Informa del error debido al **tiempo**: fluctuaciones de un día a otro en la atención, el ánimo, el cansancio o las condiciones de la sala.

El razonamiento es simple. Si V no ha cambiado entre las dos aplicaciones, cualquier diferencia se atribuye al error. Todo el método depende de ese «si», y de ahí vienen sus problemas.

**Qué puede distorsionar el resultado.**

- **Memoria.** Si el intervalo es corto, la persona recuerda sus respuestas y las repite. Los errores de las dos ocasiones se parecen, lo que incumple el tercer supuesto del modelo, y la correlación sale **inflada**.
- **Práctica y aprendizaje.** Quien ha resuelto un rompecabezas lo hará mejor la segunda vez. Si todos mejoraran lo mismo, la correlación no cambiaría; como unos aprenden más que otros, se altera el orden de las personas y la correlación suele bajar.
- **Cambio real.** Si el intervalo es largo, la persona puede haber madurado, estudiado o seguido un tratamiento. La correlación baja aunque el test sea preciso: mide bien algo que ha cambiado.
- **Motivación y abandono.** La segunda vez puede responderse con menos interés, y no todas las personas vuelven.

**¿Cuánto tiempo debe pasar?** No existe un intervalo válido para todos los casos. Tiene que ser lo bastante largo para que se olviden las respuestas y lo bastante corto para que el atributo no cambie. Depende de la edad, del constructo y del uso del test, y por eso un coeficiente de estabilidad sin su intervalo es un dato incompleto: «0,82 a las cuatro semanas» informa; «0,82» a secas, no.

**Rasgos y estados.** El método conviene a características **estables**, como la extraversión o la aptitud verbal en adultos. No es adecuado para **estados**, como el ánimo de esta mañana o la ansiedad ante una entrevista. En un cuestionario de estado, una estabilidad muy alta sería incluso sospechosa, porque indicaría que el instrumento no recoge los cambios que debería captar.

Un ejemplo. Un centro aplica una escala de satisfacción con la vida a 120 adultos y la repite tres semanas después; la correlación es 0,84. El dato apoya que el orden de las personas se mantiene. Si hubiera aplicado la misma escala antes y después de un programa de bienestar, una correlación de 0,50 no demostraría que la escala falla, porque unas personas se habrían beneficiado más que otras.

**Estabilidad no es igualdad.** La correlación de Pearson atiende al **orden relativo** de las personas y a las distancias entre ellas, no a los valores absolutos. Si todos suben cinco puntos en la segunda aplicación, la correlación sigue siendo 1. Conviene por eso comparar también las medias o emplear una correlación intraclase de acuerdo absoluto (apartado 7.4).

**Ni un método ni otro bastan solos.** Un test puede tener una consistencia interna alta y una estabilidad baja, como muchas escalas de estado de ánimo. También puede ocurrir lo contrario: un cuestionario breve que reúne conductas variadas puede ser estable en el tiempo aunque sus ítems correlacionen poco entre sí. No hay contradicción, porque cada coeficiente mira un error diferente.

En su modelo de revisión de test, la EFPA (2025) acepta para el test-retest valores algo menores que para la consistencia interna: considera adecuados los comprendidos entre 0,60 y 0,70, buenos entre 0,70 y 0,80, y excelentes a partir de 0,80. Son cortes orientativos, que se comparan con otros en la Unidad 8.

### 7.3 Partir el test en dos mitades

Aplicar dos formas o citar dos veces a la gente resulta caro. El método de las **dos mitades** evita ambas cosas: el test se aplica **una sola vez**, se divide en dos partes y cada una se trata como si fuera una forma paralela de la otra. Si las personas que puntúan alto en una mitad también lo hacen en la otra, el test es coherente. Es una medida de **consistencia interna** y no informa de la estabilidad en el tiempo.

**Cómo se parte.** No vale cualquier división. En un test de cálculo ordenado de fácil a difícil, la primera y la segunda mitad no son comparables: una es más fácil y a la otra se llega con más cansancio. Las soluciones habituales son:

- **Pares e impares**: un ítem a cada lado, alternando. Reparte bien la dificultad y la fatiga.
- **Asignación al azar** de los ítems a las mitades.
- **Emparejamiento**: se forman pares de ítems con contenido y dificultad similares y se asigna uno a cada mitad.

En los test de **velocidad**, en los que casi todo el mundo acierta lo que le da tiempo a responder, la división en pares e impares no sirve. Quien llega al ítem 40 tiene unos 20 aciertos en cada mitad, y la correlación queda inflada de forma artificial. Con estos test se recurre a formas paralelas, al test-retest o a dos mitades cronometradas por separado.

**Spearman-Brown.** La correlación entre las mitades, r, corresponde a un test con la **mitad de la longitud**. Como un test más corto es menos fiable (Unidad 9), esa correlación infraestima la fiabilidad del test completo. La fórmula de Spearman-Brown la corrige:

> ρXX′ = 2r / (1 + r)

Si las mitades correlacionan 0,70, la fiabilidad estimada del test entero es 1,40 / 1,70 = 0,82. La fórmula supone que las mitades son **paralelas**, y por tanto que tienen la misma varianza.

**Rulon y Guttman-Flanagan.** Cuando las varianzas de las mitades difieren, hay dos fórmulas que no exigen que sean iguales. La de Rulon (1939) parte de la diferencia entre las mitades de cada persona, d = A − B. Si fueran dos medidas perfectas de lo mismo, esa diferencia sería constante, de modo que su varianza se interpreta como varianza de error:

> ρXX′ = 1 − σ²d / σ²X

La de Guttman-Flanagan utiliza las varianzas de las dos mitades:

> ρXX′ = 2 · [1 − (σ²A + σ²B) / σ²X]

Aunque parezcan distintas, son **algebraicamente iguales** y dan siempre el mismo resultado. Con varianzas iguales en las dos mitades, coinciden también con Spearman-Brown; si difieren, Spearman-Brown da un valor algo más alto.

| Fórmula | Qué necesita | Qué supone sobre las mitades |
| --- | --- | --- |
| Spearman-Brown | Correlación entre mitades | Paralelas, con varianzas iguales |
| Rulon | Varianza de las diferencias y varianza total | No exige varianzas iguales |
| Guttman-Flanagan | Varianza de cada mitad y varianza total | No exige varianzas iguales |

**El punto débil.** El resultado depende de la división elegida. Un test de solo 4 ítems puede partirse en dos mitades iguales de 3 maneras; uno de 10, de 126. Con los mismos datos, cada partición puede dar un valor distinto. En un ejemplo ficticio con 6 personas y 4 ítems, la fórmula de Rulon da 0,89 con una partición y 0,79 con las otras dos. ¿Cuál se publica? La pregunta no tiene buena respuesta, y elegir la más favorable sería engañoso. Este inconveniente explica en buena parte el éxito del coeficiente **alfa**, que no depende de una división concreta porque trabaja con todos los ítems a la vez (Unidad 8).

### 7.4 Cuando puntúan personas: kappa y correlación intraclase

En un test de opción múltiple, la corrección es mecánica. En una redacción, una entrevista clínica o la observación de un recreo, la puntuación pasa por el criterio de una persona, y aparece otra fuente de error: **quién evalúa**. Si dos profesionales ven el mismo vídeo y uno anota «conducta agresiva» donde el otro anota «juego brusco», el dato depende del observador. La **fiabilidad entre jueces** cuantifica ese problema. El índice adecuado depende del tipo de variable.

**Categorías: kappa de Cohen.** Lo más intuitivo es calcular el porcentaje de casos en que coinciden. El inconveniente es que dos personas que respondieran al azar también coincidirían algunas veces. **Kappa** (Cohen, 1960) descuenta ese acuerdo esperado por azar:

> κ = (pₒ − pₑ) / (1 − pₑ)

Aquí pₒ es la proporción de acuerdo observado y pₑ, la de acuerdo esperado por azar. Kappa vale 1 si el acuerdo es perfecto, 0 si es el que cabría esperar por azar y menos de 0 si es inferior.

Un ejemplo con datos ficticios. Dos psicólogas clasifican 100 entrevistas según haya o no indicios de insomnio:

| Psicóloga 1 | Psicóloga 2: sí | Psicóloga 2: no | Total |
| --- | --- | --- | --- |
| Sí | 40 | 10 | 50 |
| No | 5 | 45 | 50 |
| Total | 45 | 55 | 100 |

Coinciden en 40 + 45 = 85 casos: pₒ = 0,85. El acuerdo por azar se obtiene con los totales: 0,50 · 0,45 + 0,50 · 0,55 = 0,50. Por tanto, κ = (0,85 − 0,50) / (1 − 0,50) = 0,70. De todo el acuerdo posible más allá del azar, han logrado el 70 %.

Dos advertencias:

- **Los cortes son convenciones.** Landis y Koch (1977) propusieron etiquetas muy citadas, como «sustancial» entre 0,61 y 0,80, pero son arbitrarias.
- **Kappa depende de la prevalencia.** Si casi todos los casos caen en una categoría, el acuerdo por azar es enorme y kappa puede ser baja con una coincidencia muy alta. Si dos jueces coinciden en 90 «no» y 2 «sí» de 100 casos y discrepan en 8, 4 en cada sentido, pₒ es 0,92 y kappa solo 0,29. Conviene dar ambos datos.

Para categorías **ordenadas** (leve, moderado, grave) existe la **kappa ponderada**, que penaliza menos confundir leve con moderado que leve con grave.

**Puntuaciones: correlación intraclase.** Cuando los jueces dan notas numéricas, la correlación de Pearson no basta, porque ignora las diferencias de nivel. Dos profesoras puntúan cinco trabajos: la primera, con 4, 5, 6, 7 y 8; la segunda, con 6, 7, 8, 9 y 10. Pearson vale 1, pero una pone siempre dos puntos más. **Correlación alta no significa acuerdo.**

La **correlación intraclase** (Shrout y Fleiss, 1979) compara la variabilidad entre las personas evaluadas con la variabilidad total. No es un único índice, sino una familia, y hay que indicar cuál se ha usado:

- **Modelo**: si los jueces son una muestra de muchos posibles o los únicos que interesan.
- **Consistencia o acuerdo absoluto**: si basta con que ordenen igual o deben dar la misma nota. En el ejemplo, la consistencia es 1 y el acuerdo absoluto, 0,56.
- **Medida única o media**: si en la práctica puntuará un solo juez o se usará el promedio de varios, que es más fiable.

Si las notas solo sirven para ordenar a los candidatos, puede bastar la consistencia. Si hay un aprobado en 5, hace falta acuerdo absoluto.

**Cómo mejorar el acuerdo.** Definir las categorías con ejemplos, usar rúbricas, entrenar a los evaluadores con casos comunes y revisar las discrepancias antes de empezar. Las aplicaciones a la observación y la entrevista se tratan en Evaluación Psicológica.

### Ejemplo resuelto

Ocho personas responden a un test de razonamiento de 20 ítems. Se divide en ítems impares (A) y pares (B), con un máximo de 10 puntos en cada mitad. Los datos son ficticios; X es el total y d, la diferencia A − B.

| Persona | A | B | X | d |
| --- | --- | --- | --- | --- |
| 1 | 9 | 8 | 17 | 1 |
| 2 | 8 | 9 | 17 | −1 |
| 3 | 7 | 8 | 15 | −1 |
| 4 | 7 | 5 | 12 | 2 |
| 5 | 5 | 6 | 11 | −1 |
| 6 | 6 | 3 | 9 | 3 |
| 7 | 4 | 4 | 8 | 0 |
| 8 | 2 | 1 | 3 | 1 |

**1. Medias.** A: 48 / 8 = 6. B: 44 / 8 = 5,5. X: 92 / 8 = 11,5. d: 4 / 8 = 0,5.

**2. Varianzas** (media de los cuadrados menos cuadrado de la media).

> σ²A = 324 / 8 − 36 = 4,50

> σ²B = 296 / 8 − 30,25 = 6,75

> σ²X = 1.222 / 8 − 132,25 = 20,50

> σ²d = 18 / 8 − 0,25 = 2,00

**3. Correlación entre las mitades.** La suma de los productos A · B es 301, y la covarianza, 301 / 8 − 6 · 5,5 = 4,625.

> r = 4,625 / √(4,50 · 6,75) = 0,84

**4. Spearman-Brown** (con r sin redondear, 0,839).

> ρXX′ = 2 · 0,839 / (1 + 0,839) = 0,91

**5. Rulon.**

> ρXX′ = 1 − 2,00 / 20,50 = 0,90

**6. Guttman-Flanagan.**

> ρXX′ = 2 · [1 − (4,50 + 6,75) / 20,50] = 0,90

**7. Interpretación.** Rulon y Guttman-Flanagan coinciden, como debe ser. Spearman-Brown da un valor algo mayor (0,913 frente a 0,902) porque las varianzas de las mitades no son iguales. El error que se comete si se olvida la corrección es mayor: se informaría de 0,84, la fiabilidad de un test de 10 ítems, no de 20. Con solo ocho personas, cualquiera de estas estimaciones es muy imprecisa; el ejemplo sirve para practicar el cálculo, no para juzgar el test.

### Consenso y debate

**Consenso:** no existe «la» fiabilidad de un test, sino estimaciones que recogen fuentes de error distintas: contenido, tiempo o evaluador. El método debe elegirse según el uso previsto y describirse con detalle: intervalo, muestra, forma de partir el test o tipo de correlación intraclase. Entre jueces, una correlación alta no demuestra acuerdo.

**Debate:** cómo interpretar kappa cuando la prevalencia es extrema y si tienen sentido las etiquetas fijas, como las de Landis y Koch (1977). También se discute si se abusa de la consistencia interna, que es la más cómoda de obtener. Al examinar 15 cuestionarios de uso común, Hussey y Hughes (2020) hallaron que el 88 % parecía adecuado si solo se miraba la consistencia interna, y el 4 % al añadir la estabilidad, la estructura y la invarianza. El trabajo recibió una réplica de Wetzel y Roberts en la misma revista.

### Mito frecuente

**Mito:** «Si las notas de dos evaluadores correlacionan mucho, es que están de acuerdo».

**Realidad:** la correlación de Pearson solo indica que ordenan a las personas de forma parecida. Un evaluador puede ser siempre dos puntos más severo y la correlación seguir siendo 1. Para estudiar el acuerdo en puntuaciones se usa la correlación intraclase de acuerdo absoluto (Shrout y Fleiss, 1979), y para categorías, kappa, que descuenta las coincidencias esperadas por azar (Cohen, 1960).

### Conceptos clave

| Concepto | Definición |
| --- | --- |
| Coeficiente de equivalencia | Correlación entre dos formas paralelas; recoge el error de contenido |
| Coeficiente de estabilidad | Correlación test-retest; recoge el error debido al paso del tiempo |
| Dos mitades | Método que divide un test aplicado una sola vez y compara sus dos partes |
| Corrección de Spearman-Brown | Estima la fiabilidad del test completo a partir de la correlación entre mitades |
| Fórmula de Rulon | Uno menos la varianza de las diferencias entre mitades dividida por la varianza total |
| Kappa de Cohen | Acuerdo entre dos jueces en categorías, descontado el esperado por azar |
| Kappa ponderada | Versión de kappa para categorías ordenadas; gradúa la gravedad del desacuerdo |
| Correlación intraclase | Familia de índices de consistencia o de acuerdo para puntuaciones cuantitativas |

### Clave PIR

**Prioridad alta.** Se pregunta qué coeficiente corresponde a cada método y qué error recoge, sobre todo el caso de las formas paralelas aplicadas en diferido, que suman error de contenido y de tiempo. También la corrección de Spearman-Brown: la correlación entre mitades no es la fiabilidad del test completo. Trampas típicas: confundir estabilidad con consistencia interna, olvidar que Rulon y Guttman-Flanagan son equivalentes y usar el porcentaje de acuerdo o la correlación de Pearson como si fueran kappa o una intraclase.

### Autoevaluación

**1.** Se aplica la forma A de un test y, dos meses después, la forma B al mismo grupo. La correlación recoge error debido…
a) al contenido y al paso del tiempo
b) solo al paso del tiempo
c) solo al contenido de los ítems

**2.** Las dos mitades de un test correlacionan 0,60. Con la corrección de Spearman-Brown, la fiabilidad del test completo es…
a) 0,36
b) 0,60
c) 0,75

**3.** ¿En qué caso es menos adecuado el método test-retest?
a) Un test de aptitud verbal en personas adultas
b) Una escala del estado de ánimo en el momento actual
c) Un cuestionario de extraversión en personas adultas

**4.** Dos observadores coinciden en el 85 % de los casos y el acuerdo esperado por azar es del 50 %. Kappa vale…
a) 0,35
b) 0,70
c) 0,85

**5.** Una jueza da siempre dos puntos más que otra a los mismos trabajos. ¿Qué índice refleja esa discrepancia?
a) La correlación de Pearson entre las dos juezas
b) La correlación intraclase de consistencia
c) La correlación intraclase de acuerdo absoluto

### Soluciones

**1 a.** Cambian las preguntas y la ocasión: es un coeficiente de equivalencia y estabilidad. **2 c.** 2 · 0,60 / (1 + 0,60) = 1,20 / 1,60 = 0,75. **3 b.** Un estado cambia de un día a otro, y la correlación confundiría el cambio real con el error. **4 b.** (0,85 − 0,50) / (1 − 0,50) = 0,35 / 0,50 = 0,70. **5 c.** Pearson y la consistencia valen 1 cuando la diferencia es constante; el acuerdo absoluto la penaliza.
