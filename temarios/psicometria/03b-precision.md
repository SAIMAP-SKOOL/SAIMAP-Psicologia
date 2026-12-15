## Unidad 8 · Alfa, omega y la coherencia entre ítems

**Objetivos:** calcular alfa y KR-20 e interpretar qué compara cada fórmula; explicar qué supuestos exige alfa y por qué un valor alto no demuestra unidimensionalidad; diferenciar omega, theta y otras alternativas; juzgar si un coeficiente es suficiente según el uso que se dará a las puntuaciones.

### 8.1 Cómo se calcula alfa (y KR-20)

Partir un test en dos mitades tiene un inconveniente: hay muchas formas de partirlo y cada una da un resultado distinto (Unidad 7). La alternativa es tratar **cada ítem como una pequeña parte del test** y estudiar cómo se comportan todos a la vez. Es la idea de los coeficientes de **consistencia interna**, que solo necesitan una aplicación.

Pensemos en un cuestionario de cinco preguntas sobre calidad del sueño. Si todas apuntan a lo mismo, quien puntúa alto en una tenderá a puntuar alto en las demás. Al sumarlas, las diferencias entre personas se refuerzan y los totales se separan mucho. Si cada pregunta va por su lado, las altas de una se compensan con las bajas de otra y los totales quedan apretados.

El **coeficiente alfa** (Cronbach, 1951) convierte esa idea en un número. Compara la suma de las varianzas de los ítems con la varianza del total:

> α = k/(k − 1) · (1 − Σσ²ᵢ/σ²X)

Aquí, k es el **número de ítems**; σ²ᵢ, la varianza de cada ítem, y σ²X, la varianza de las puntuaciones totales. La varianza de una suma contiene las varianzas de sus partes **más el doble de sus covarianzas**. Por eso, cuanto más covarían los ítems, más supera σ²X a Σσ²ᵢ y más se acerca alfa a 1. Si no covarían nada, ambas cantidades coinciden y alfa vale 0. El coeficiente ya existía con otro nombre: equivale al λ₃ de Guttman (1945).

**KR-20.** Kuder y Richardson (1937) habían propuesto antes la versión para ítems **dicotómicos** (acierto = 1, fallo = 0). En ellos, la varianza es el producto de la proporción de aciertos, p, por la de fallos, q = 1 − p:

> KR-20 = k/(k − 1) · (1 − Σpq/σ²X)

No es un método distinto: con ítems de 0 y 1, alfa y KR-20 dan exactamente lo mismo. Un ejemplo con seis personas y cinco ítems (datos ficticios):

| Persona | Í1 | Í2 | Í3 | Í4 | Í5 | Total |
| --- | --- | --- | --- | --- | --- | --- |
| Ana | 1 | 1 | 1 | 1 | 1 | 5 |
| Bruno | 1 | 1 | 1 | 1 | 0 | 4 |
| Carla | 1 | 1 | 1 | 0 | 0 | 3 |
| Diego | 1 | 1 | 0 | 1 | 0 | 3 |
| Elsa | 1 | 0 | 0 | 0 | 0 | 1 |
| Fran | 0 | 0 | 0 | 0 | 0 | 0 |
| p | 0,83 | 0,67 | 0,50 | 0,50 | 0,17 | |

La suma de los productos es Σpq = 0,14 + 0,22 + 0,25 + 0,25 + 0,14 = 1,00. La varianza de los totales, dividiendo por N, es 2,89. Por tanto:

> KR-20 = 5/4 · (1 − 1,00/2,89) = 0,82

**KR-21** es una simplificación que solo necesita el número de ítems, la media y la varianza del total, porque supone que todos los ítems son **igual de difíciles**:

> KR-21 = k/(k − 1) · [1 − M(k − M)/(k · σ²X)]

En el ejemplo, con M = 2,67, resulta 0,71. Al no cumplirse la igualdad de dificultades, queda por debajo: **KR-21 nunca supera a KR-20**.

Dos precauciones prácticas. Todas las varianzas deben calcularse con el mismo divisor, N o N − 1; mezclarlos altera el resultado. Y los ítems redactados en sentido contrario («duermo de un tirón» en una escala de insomnio) deben **invertirse antes** de calcular nada.

### 8.2 Lo que alfa exige y lo que no demuestra

Alfa es fácil de obtener, pero solo coincide con la fiabilidad si se cumplen tres condiciones:

1. **Unidimensionalidad:** los ítems comparten un único atributo.
2. **Tau-equivalencia esencial:** todos reflejan ese atributo con la misma intensidad, aunque difieran en una constante y en su cantidad de error (Unidad 6).
3. **Errores no correlacionados:** lo que falla en un ítem no tiene que ver con lo que falla en otro.

Qué ocurre cuando se incumplen:

| Situación | Efecto en alfa |
| --- | --- |
| Ítems esencialmente tau-equivalentes, errores independientes | Coincide con la fiabilidad |
| Ítems congenéricos (unos mejores que otros), errores independientes | La infraestima |
| Errores correlacionados (p. ej., dos ítems casi idénticos) | Puede sobrestimarla |
| Ítems sin invertir | Baja mucho; puede ser negativa |

De las dos primeras filas sale una frase muy repetida: alfa es un **límite inferior de la fiabilidad**. Es cierta, pero solo **si los errores no están correlacionados**. Con ítems congenéricos, la infraestimación puede llegar hasta aproximadamente un 20 % en condiciones desfavorables (McNeish, 2018).

**Alfa no demuestra que el test mida una sola cosa.** Supongamos un cuestionario de 18 ítems con tres dimensiones independientes de seis ítems cada una: sueño, dieta y ejercicio. Dentro de cada dimensión, los ítems correlacionan 0,60; entre dimensiones, 0. Alfa vale 0,79, un resultado que muchos darían por bueno para un test «homogéneo» que en realidad mezcla tres asuntos sin relación. Alfa **presupone** la unidimensionalidad, no la comprueba (Green, Lissitz y Mulaik, 1977; Cortina, 1993). Para comprobarla está el análisis factorial (Unidad 13).

**Alfa depende de la longitud.** Con la misma correlación media entre ítems, basta con añadir preguntas para que suba. Si los ítems están estandarizados:

> α = k · r / [1 + (k − 1) · r]

donde k es el número de ítems y r, su correlación media.

![m](alfa-longitud.png)

Figura 8.1. **Alfa crece con el número de ítems.** Con una correlación media fija y modesta de 0,20, alfa pasa de 0,56 con 5 ítems a 0,71 con 10, 0,83 con 20 y 0,91 con 40. Elaboración propia.

Como muestra la figura 8.1, un cuestionario de 40 preguntas poco relacionadas puede lucir un 0,91. Por eso, junto a alfa conviene informar del número de ítems y de su correlación media.

**Alfa y las dos mitades.** Suele leerse que alfa es la media de todas las mitades posibles. Es exacto con el coeficiente de **Flanagan-Rulon** y mitades de igual tamaño (Cronbach, 1951), pero no en general con la corrección de Spearman-Brown (Warrens, 2015). Con los cuatro primeros ítems de la tabla anterior hay tres particiones posibles: la media de los coeficientes de Rulon es 0,823, igual que alfa; la de los de Spearman-Brown, 0,829.

**Tampoco informa de la estabilidad.** Alfa se calcula con una sola aplicación: recoge el error debido al muestreo de los ítems, no el que introducen el paso del tiempo o los evaluadores. Un cuestionario de estado de ánimo puede tener un alfa excelente y dar resultados muy distintos dos días después.

### 8.3 Omega, theta y otras alternativas

**Omega.** En la práctica, unos ítems son mejores indicadores que otros. «Me cuesta conciliar el sueño» refleja el insomnio mejor que «bebo café por la tarde». El **coeficiente omega** (McDonald, 1999) tiene en cuenta esa desigualdad. Parte de un modelo factorial en el que cada ítem tiene una **carga**, λ, que indica cuánto refleja el factor común, y una **varianza de error**, ψ:

> ω = (Σλ)² / [(Σλ)² + Σψ]

El numerador es la parte de la varianza del total debida al factor; el denominador, la varianza total según el modelo. Con cargas estandarizadas y errores no correlacionados, ψ = 1 − λ².

| Cargas de cinco ítems | (Σλ)² | Σψ | Omega | Alfa |
| --- | --- | --- | --- | --- |
| 0,7; 0,7; 0,7; 0,7; 0,7 | 12,25 | 2,55 | 0,83 | 0,83 |
| 0,9; 0,8; 0,6; 0,5; 0,4 | 10,24 | 2,78 | 0,79 | 0,77 |

Con cargas iguales, es decir, con ítems tau-equivalentes, **omega y alfa coinciden**. Con cargas desiguales, alfa queda algo por debajo. La diferencia aquí es pequeña, como ocurre a menudo, pero omega necesita menos supuestos. No es gratis: exige que el modelo factorial se ajuste a los datos y una muestra suficiente para estimarlo.

Cuando un test tiene un factor general y otros específicos (una escala de bienestar con facetas física, social y emocional), interesa el **omega jerárquico**: la proporción de varianza del total debida **solo al factor general**. Ayuda a decidir si tiene sentido interpretar una única puntuación total.

**Theta.** El coeficiente **theta** (Armor, 1974; Carmines y Zeller, 1979) se apoya en un análisis de componentes principales y usa el primer autovalor, λ₁, que resume cuánta varianza reúne el primer componente:

> θ = k/(k − 1) · (1 − 1/λ₁)

Con cinco ítems y λ₁ = 2,6, theta vale 0,77. Crece cuando crece el primer autovalor, es decir, cuando el primer componente explica **más** varianza, y no es menor que el alfa de los ítems estandarizados. No debe confundirse este coeficiente con la θ de la teoría de respuesta al ítem, que es el nivel de rasgo de una persona (Unidad 15).

**Beta de Raju.** Alfa puede calcularse también sobre bloques de ítems en lugar de ítems sueltos. Si los bloques tienen **distinta longitud**, se queda corta, y Raju (1977) propuso una corrección:

> β = (σ²X − Σσ²ⱼ) / [σ²X · (1 − Σπ²ⱼ)]

donde σ²ⱼ es la varianza de cada bloque y πⱼ, la proporción de ítems que contiene. Una prueba tiene dos bloques, de 10 y 30 ítems, con varianzas 12 y 60, y una varianza total de 100. Las proporciones son 0,25 y 0,75, y β = 28/(100 · 0,375) = 0,75. El alfa de los dos bloques sería solo 0,56.

**Alfa ordinal.** Se calcula con correlaciones policóricas, pensadas para respuestas con pocas categorías ordenadas. Conviene saber a qué se refiere: a las **variables continuas que se suponen detrás** de las respuestas, no a la suma que obtiene la persona. No debe presentarse como la fiabilidad de la puntuación directa.

¿Cuál elegir? Con ítems de calidad desigual y un modelo de un factor que ajusta, omega es la opción más coherente. Si los ítems son aproximadamente tau-equivalentes, alfa da el mismo resultado. Y ninguno de estos coeficientes sustituye al análisis de la estructura ni al test-retest.

### 8.4 ¿Qué valor es suficiente?

La respuesta más citada es «0,70, según Nunnally». Es una lectura incompleta. Lance, Butts y Michels (2006) revisaron el texto original y mostraron que Nunnally (1978) graduaba la exigencia según el **uso** de las puntuaciones.

![](nunnally-cortes.png)

Figura 8.2. **La exigencia crece con las consecuencias.** Valores que proponía Nunnally (1978), según Lance, Butts y Michels (2006): 0,70 en las fases iniciales de una investigación, 0,80 en investigación básica y, para decisiones individuales importantes, 0,90 como mínimo y 0,95 como valor deseable. Elaboración propia.

Como muestra la figura 8.2, el 0,70 era solo el primer peldaño. La lógica es sencilla. Al comparar las medias de dos grupos grandes, los errores individuales se compensan en buena parte. Cuando de una puntuación depende una ayuda, un diagnóstico o una plaza, el error recae entero sobre una persona.

En Europa se usa como guía el modelo de evaluación de test de la EFPA (2025), cuyos cortes son **orientativos**:

| Valoración | Consistencia interna y formas paralelas | Test-retest e interjueces |
| --- | --- | --- |
| Inadecuada | Menos de 0,70 | Menos de 0,60 |
| Adecuada | De 0,70 a 0,80 | De 0,60 a 0,70 |
| Buena | De 0,80 a 0,90 | De 0,70 a 0,80 |
| Excelente | 0,90 o más | 0,80 o más |

La exigencia es menor en test-retest e interjueces, así que no se puede juzgar un coeficiente sin saber **con qué método** se obtuvo.

**Más alto no siempre es mejor.** Un alfa muy alto puede indicar **ítems redundantes**: «me siento triste», «estoy triste» y «la tristeza me acompaña» covarían muchísimo porque son la misma pregunta. El coeficiente sube, pero el test cubre una parte más pequeña del constructo. No hay un corte fijo a partir del cual aparezca el problema; hay que leer los ítems.

**El riesgo de perseguir un número.** Si 0,70 funciona como aprobado, habrá tentación de ajustar la escala hasta alcanzarlo, por ejemplo eliminando ítems después de ver los datos. Hussey et al. (2025) examinaron más de 30.000 alfas publicadas en revistas de la APA y hallaron un **exceso de valores justo en 0,70**. El patrón es compatible con esa selección de ítems, llamada *α-hacking*, con el sesgo de publicación o con ambas cosas, y no permite acusar a nadie en concreto.

Antes de aceptar un coeficiente ajeno, conviene hacerse cuatro preguntas:

1. **¿Para qué** se usará la puntuación: describir grupos o decidir sobre personas?
2. **¿En quién** se calculó? La fiabilidad es de las puntuaciones en una población y unas condiciones, no una propiedad fija del test.
3. **¿Qué error recoge?** Para una medida que se repetirá en seis meses, alfa no basta.
4. **¿Con cuántos ítems** y con qué estructura? Un 0,75 con seis ítems dice algo distinto de un 0,75 con cuarenta.

Un caso. Un centro de salud tiene dos cuestionarios de ansiedad. Para estimar el nivel medio de ansiedad de varios barrios, uno de ocho ítems con un coeficiente de 0,80 puede servir. Para decidir si una paciente concreta inicia un tratamiento, ese valor deja un margen de error considerable: conviene un instrumento más preciso, un intervalo alrededor de la puntuación (Unidad 9) y otras fuentes de información.

### Ejemplo resuelto

Cinco personas responden a una escala de cuatro ítems sobre satisfacción con el barrio, de 1 a 5 puntos. El ítem 4 («si pudiera, me mudaría») está en sentido contrario y en la tabla **ya se ha invertido** (datos ficticios; una muestra real debe ser mucho mayor).

| Persona | Í1 | Í2 | Í3 | Í4 | Total |
| --- | --- | --- | --- | --- | --- |
| A | 5 | 4 | 5 | 4 | 18 |
| B | 4 | 4 | 3 | 4 | 15 |
| C | 3 | 3 | 4 | 2 | 12 |
| D | 2 | 3 | 2 | 3 | 10 |
| E | 1 | 1 | 1 | 2 | 5 |
| Varianza | 2,0 | 1,2 | 2,0 | 0,8 | 19,6 |

**1. Sumar las varianzas de los ítems** (divididas por N).

> Σσ²ᵢ = 2,0 + 1,2 + 2,0 + 0,8 = 6,0

**2. Compararlas con la varianza del total.**

> Σσ²ᵢ/σ²X = 6,0/19,6 = 0,306

**3. Aplicar la fórmula** con k = 4 ítems.

> α = 4/3 · (1 − 0,306) = 0,925

**4. ¿Y si se olvida invertir el ítem 4?** Sus respuestas originales serían 2, 2, 4, 3 y 4. Su varianza sigue siendo 0,8, de modo que la suma no cambia. Pero los totales pasan a ser 16, 13, 14, 10 y 7, con varianza 10,0:

> α = 4/3 · (1 − 6,0/10,0) = 0,53

Un solo ítem sin invertir hunde el coeficiente. Ante un alfa inesperadamente bajo, es lo primero que hay que revisar.

**5. Alfa si se elimina el ítem.** Sin el ítem 4 (bien invertido), alfa sería 0,943, algo mayor. No basta para quitarlo: la ganancia es mínima, la muestra es diminuta y se perdería el único ítem sobre el deseo de marcharse.

### Consenso y debate

**Consenso:** alfa exige unidimensionalidad, tau-equivalencia esencial y errores no correlacionados; con ítems congenéricos infraestima la fiabilidad, y con ítems tau-equivalentes coincide con omega (McNeish, 2018). Un valor alto no prueba que el test mida una sola dimensión (Cortina, 1993). El nivel exigible depende del uso de las puntuaciones.

**Debate:** si hay que abandonar alfa. McNeish (2018) defiende sustituirlo por alternativas como omega. Raykov y Marcoulides (2019) responden que sigue siendo útil cuando se cumplen sus condiciones, y Sijtsma y Pfadt (2021), que es válido como límite inferior. También se discute cuánto pesan la selección de ítems y el sesgo de publicación en el exceso de valores en 0,70 (Hussey et al., 2025).

### Mito frecuente

**Mito:** «Un alfa alto demuestra que el test es unidimensional».

**Realidad:** alfa depende de la covariación media entre los ítems y de cuántos hay. Un test con varias dimensiones puede tener un alfa alto si es lo bastante largo (Green, Lissitz y Mulaik, 1977; Cortina, 1993). La dimensionalidad se estudia con análisis factorial y debe comprobarse antes de interpretar alfa, no deducirse de él.

### Conceptos clave

| Concepto | Definición |
| --- | --- |
| Consistencia interna | Grado en que los ítems de un test covarían entre sí en una sola aplicación |
| Alfa de Cronbach | Coeficiente que compara la suma de las varianzas de los ítems con la varianza del total |
| KR-20 | Alfa para ítems dicotómicos; la varianza de cada ítem es pq |
| KR-21 | Versión simplificada que supone ítems de igual dificultad; nunca supera a KR-20 |
| Omega | Proporción de varianza del total debida al factor común; admite ítems con cargas distintas |
| Omega jerárquico | Proporción de varianza del total debida solo al factor general |
| Theta | Coeficiente basado en el primer autovalor; aumenta cuando este crece |
| Ítems redundantes | Preguntas casi iguales que elevan alfa sin ampliar la cobertura del constructo |

### Clave PIR

**Prioridad alta.** Se pregunta qué es alfa, su papel como límite inferior de la fiabilidad, el uso de KR-20 con ítems dicotómicos y los factores que elevan el coeficiente. La trampa típica es equiparar alfa alto con unidimensionalidad, estabilidad temporal o validez. Otra confusión frecuente es afirmar que theta aumenta con la varianza que el primer factor **no** explica: es al revés. Ante «límite inferior», conviene recordar la condición de errores no correlacionados.

### Autoevaluación

**1.** Un test de 40 ítems con una correlación media entre ítems de 0,20 obtiene α = 0,91. ¿Qué conclusión es correcta?
a) El test mide con seguridad una sola dimensión
b) El valor se debe en gran parte a la longitud del test
c) Las puntuaciones serán estables al cabo de un año

**2.** ¿Cuándo se utiliza KR-20?
a) Con ítems dicotómicos, sean o no de igual dificultad
b) Con ítems tipo Likert de cinco o más categorías
c) Con ítems dicotómicos, solo si son igual de difíciles

**3.** Si los ítems son congenéricos y sus errores no están correlacionados, alfa…
a) sobrestima la fiabilidad de las puntuaciones
b) coincide siempre con el coeficiente omega
c) infraestima la fiabilidad de las puntuaciones

**4.** Un test de 4 ítems tiene Σσ²ᵢ = 5 y σ²X = 12,5. ¿Cuánto vale alfa?
a) 0,40
b) 0,60
c) 0,80

**5.** Según Nunnally (1978), para tomar decisiones individuales importantes la fiabilidad debería ser…
a) de 0,90 como mínimo, y mejor de 0,95
b) de 0,80 como mínimo, y mejor de 0,90
c) de 0,70 como mínimo, y mejor de 0,80

### Soluciones

**1 b.** Con esa misma correlación media, 5 ítems darían solo 0,56; alfa no informa de la dimensionalidad ni de la estabilidad. **2 a.** La versión que supone igual dificultad es KR-21. **3 c.** Solo coincide con omega si los ítems son tau-equivalentes; la sobrestimación puede aparecer con errores correlacionados. **4 c.** 4/3 · (1 − 5/12,5) = 4/3 · 0,60 = 0,80; quien responde 0,60 olvida el factor k/(k − 1). **5 a.** El 0,70 se refería a las fases iniciales de una investigación y el 0,80, a la investigación básica.

## Unidad 9 · Aplicar la precisión a personas y grupos

**Objetivos:** construir e interpretar intervalos para la puntuación verdadera; valorar si la diferencia entre dos puntuaciones o un cambio tras una intervención supera el error de medida; calcular el efecto de la longitud y de la variabilidad del grupo en la fiabilidad; explicar qué aportan la teoría de la generalizabilidad y los índices para test de dominio.

### 9.1 Intervalos para la puntuación verdadera

Un informe que dice «CI = 130» transmite una exactitud que ningún test tiene. Si la misma persona pudiera repetir la prueba en condiciones idénticas, obtendría unas veces 126 y otras 133. Lo honrado es acompañar la puntuación de un **intervalo** que muestre ese margen. Hay tres maneras de construirlo (el fundamento de los intervalos de confianza y de la regresión se estudia en Fundamentos de Estadística y Estadística Aplicada).

**1. Con la distribución normal del error.** Se supone que los errores siguen una normal y se suma y resta el error típico de medida multiplicado por el valor z del nivel de confianza:

> X ± z · σE

Para un CI de 130 en un test con desviación típica 15 y fiabilidad 0,91, σE = 15 · √0,09 = 4,5. Al 95 %:

> 130 ± 1,96 · 4,5 = 130 ± 8,8 → de 121 a 139

**2. Con el modelo de regresión.** Una puntuación muy alta suele deberse, en parte, a que la suerte ha sumado. Por eso, la mejor estimación de la puntuación verdadera, conocida la media del grupo, está **algo más cerca de la media**:

> V′ = ρXX′ · (X − μ) + μ

> V′ = 0,91 · (130 − 100) + 100 = 127,3

El error de esta estimación también es menor: σE · √ρXX′ = 4,5 · √0,91 = 4,29. El intervalo del 95 % es 127,3 ± 8,4, es decir, de 119 a 136.

![](ic-puntuacion.png)

Figura 9.1. **Dos intervalos para un mismo CI de 130.** El clásico va de 121 a 139 y está centrado en la puntuación observada. El de regresión va de 119 a 136 y se desplaza hacia la media, 100. Elaboración propia.

Como muestra la figura 9.1, el segundo intervalo se desplaza hacia la media. Es la **regresión a la media**, que actúa en las dos direcciones: a un CI observado de 70 le corresponde V′ = 72,7. Cuanto menor es la fiabilidad, mayor es el desplazamiento. Con una fiabilidad de 1, V′ sería igual a X; con una de 0, la mejor apuesta para cualquiera sería la media. El resultado depende de **qué grupo** se tome como referencia.

**3. Con la desigualdad de Chebychev.** No supone ninguna forma para los errores. Para garantizar el 95 % hay que alejarse 4,47 errores típicos en lugar de 1,96. En el ejemplo, 130 ± 20,1. El precio de no suponer nada es un intervalo tan ancho que apenas se usa.

| Vía | Centro | Supuesto principal | Intervalo del 95 % |
| --- | --- | --- | --- |
| Normal del error | X = 130 | Errores normales | 121 a 139 |
| Regresión | V′ = 127,3 | Además, relación lineal y media del grupo conocida | 119 a 136 |
| Chebychev | X = 130 | Ninguno sobre la forma | 110 a 150 |

**Cómo se interpreta.** El 95 % describe el **procedimiento**: si se construyeran muchos intervalos clásicos de este modo, aproximadamente 95 de cada 100 contendrían la puntuación verdadera. No significa que haya un 95 % de probabilidad de que V esté en el intervalo concreto que hemos calculado. Tampoco garantiza que el test mida inteligencia: el intervalo cubre el error aleatorio, no los errores sistemáticos, que son un problema de validez.

Hay un último límite. La teoría clásica aplica el **mismo σE a todo el mundo**, aunque los test suelen medir peor en los extremos. La teoría de respuesta al ítem calcula un error distinto para cada nivel (Unidad 15).

### 9.2 Diferencias entre puntuaciones y cambio fiable

Comparar dos puntuaciones es más arriesgado que interpretar una sola, porque **los dos errores se acumulan**.

**Diferencias dentro de un perfil.** Lucía obtiene 112 en comprensión verbal y 100 en velocidad, ambas en escala de media 100 y desviación típica 15. ¿Es mejor en lo verbal? Con errores típicos de 4,5 y 6, el error típico de la diferencia es:

> SEd = √(σ²E₁ + σ²E₂) = √(20,25 + 36) = 7,5

Al 95 % se necesitan 1,96 · 7,5 = **14,7 puntos**. Sus 12 puntos de diferencia pueden deberse al error de medida. Para comparar, las dos puntuaciones tienen que estar en la **misma escala**.

Aunque se superase ese umbral, quedarían dos preguntas distintas:

- ¿Es **infrecuente**? Una diferencia puede ser estadísticamente significativa y, a la vez, darse en mucha gente. Eso se consulta en los baremos.
- ¿Es **relevante**? Depende de sus consecuencias en la vida de la persona, no de la estadística.

**Fiabilidad de las diferencias.** Si se usa la propia diferencia como puntuación («verbal menos velocidad»), esta tiene su fiabilidad. Con varianzas iguales:

> ρdif = [(ρ₁₁ + ρ₂₂)/2 − ρ₁₂] / (1 − ρ₁₂)

donde ρ₁₁ y ρ₂₂ son las fiabilidades de los dos test y ρ₁₂, su correlación. Con fiabilidades de 0,90 y 0,80 y una correlación de 0,70, resulta 0,15/0,30 = **0,50**. Dos test buenos producen una diferencia poco fiable. La razón es que, cuanto más correlacionan, más varianza verdadera comparten; al restar, esa parte común desaparece y queda sobre todo el error.

**Cambio fiable.** El mismo razonamiento sirve para comparar a una persona consigo misma antes y después de una intervención. Jacobson y Truax (1991) propusieron el **índice de cambio fiable**:

> RCI = (X₂ − X₁) / (σE · √2)

Si su valor absoluto supera 1,96, el cambio es mayor de lo que cabe atribuir al error de medida, al 95 %. Tomás baja de 32 a 20 en una escala de ansiedad con desviación típica 10 y fiabilidad 0,80. El error típico de medida es 4,47, y el de la diferencia, 6,32:

> RCI = (20 − 32) / 6,32 = −1,90

No llega a ±1,96. Con esta escala, el cambio mínimo fiable es 1,96 · 6,32 = **12,4 puntos**, y Tomás ha bajado 12. Esto no demuestra que no haya mejorado; indica que el instrumento no permite descartar el error como explicación.

Conviene separar tres afirmaciones:

1. **El cambio es fiable:** supera el error de medida.
2. **El cambio es clínicamente significativo:** además, la persona pasa a una zona propia de la población sin el problema. Jacobson y Truax (1991) exigían ambas condiciones.
3. **El cambio se debe al tratamiento:** esto no lo puede decir el índice. Para saberlo hace falta un diseño con comparación.

El uso del cambio fiable en la evaluación de tratamientos se desarrolla en las asignaturas clínicas.

### 9.3 Alargar el test y ampliar la muestra

**La longitud.** Un examen de tres preguntas deja mucho a la suerte; uno de treinta, menos. Al añadir ítems, los errores aleatorios se compensan y la puntuación verdadera se acumula. La fórmula general de **Spearman-Brown** predice el efecto:

> R = k · r / [1 + (k − 1) · r]

Atención a la notación: aquí k es el **número de veces** que se multiplica la longitud, no el número de ítems; r es la fiabilidad inicial y R, la nueva. La corrección de las dos mitades (Unidad 7) es el caso particular k = 2.

![m](spearman-brown.png)

Figura 9.2. **Alargar ayuda cada vez menos.** Fiabilidad al multiplicar la longitud del test por 1 a 5, con fiabilidades iniciales de 0,50, 0,70 y 0,80. Las curvas suben deprisa al principio y después se aplanan. Elaboración propia.

Como muestra la figura 9.2, los **rendimientos son decrecientes**. Con una fiabilidad inicial de 0,50, duplicar el test la lleva a 0,67; pasar de cuatro a cinco veces la longitud, solo de 0,80 a 0,83. Y quien parte de 0,80 gana menos que quien parte de 0,50.

A menudo interesa la pregunta inversa: cuánto hay que alargar para llegar a un valor. Se despeja k:

> k = R · (1 − r) / [r · (1 − R)]

Para pasar de 0,70 a 0,90: k = 0,27/0,07 = 3,86. Un test de 20 ítems necesitaría 77,1, que se **redondea al alza** a 78. La pregunta puede pedir el total (78) o los que hay que **añadir** (58): es una confusión frecuente. La fórmula sirve también para acortar, con k menor que 1: reducir a la mitad un test con fiabilidad 0,90 la deja en 0,82.

Todo esto vale si los ítems nuevos son **paralelos a los que ya había**. Añadir preguntas peores, o tantas que la gente se canse, no da el resultado previsto.

**La variabilidad del grupo.** El coeficiente compara la varianza verdadera con la total. En un grupo **heterogéneo** hay mucha varianza verdadera y el coeficiente sube; en uno **homogéneo** baja, aunque el test sea el mismo. Si el error típico de medida se mantiene constante:

> ρ₂ = 1 − σ²₁ · (1 − ρ₁) / σ²₂

Un test con fiabilidad 0,90 en la población general (desviación típica 15) se aplica a un grupo de ingeniería muy seleccionado (desviación típica 10). El coeficiente esperado es 1 − 225 · 0,10/100 = **0,775**. El error por persona es igual; lo que cambia es con qué se compara.

De aquí sale una aclaración importante. «Ampliar la muestra» mejora el coeficiente si aporta **más diversidad**, no por tener más personas. Un número mayor de participantes parecidos no hace más fiable el test: hace más **precisa la estimación** de su fiabilidad.

| Factor | Qué ocurre con el coeficiente |
| --- | --- |
| Más ítems paralelos | Sube, cada vez menos |
| Grupo más heterogéneo | Sube, aunque el error por persona no cambie |
| Ítems más discriminativos y de dificultad media | Sube |
| Corrección subjetiva o condiciones de aplicación variables | Baja |
| Test de velocidad | La consistencia interna sale inflada |

### 9.4 Generalizabilidad y test de dominio

**Un error, varias causas.** La teoría clásica mete todo el error en un mismo saco, la E. Pero la nota de una exposición oral puede variar por quién la puntúa, por el tema que toca o por el día. La **teoría de la generalizabilidad** (Cronbach et al., 1972; Brennan, 2001) separa esas fuentes, que llama **facetas**, y estima cuánta varianza aporta cada una con la lógica del análisis de varianza (Estadística Aplicada).

Trabaja en dos pasos:

- **Estudio G** (de generalizabilidad): estima los **componentes de varianza** de las personas, de cada faceta y de sus interacciones.
- **Estudio D** (de decisión): usa esos componentes para decidir **cómo medir**: cuántos jueces, temas u ocasiones compensan.

Y distingue dos tipos de decisión:

- **Relativas:** importa el orden entre personas, como en un concurso. Se usa el **coeficiente G**, análogo al coeficiente de fiabilidad.
- **Absolutas:** importa el nivel alcanzado, como en un examen con una nota mínima. Se usa el **coeficiente Φ** (phi), que cuenta además como error la severidad de los jueces. Por eso, Φ nunca es mayor que G.

Un ejemplo. Todos los jueces puntúan a todas las personas, y el estudio G da 6 para las personas, 1 para los jueces (unos son más duros) y 3 para el residuo. Con n jueces:

> G = 6 / (6 + 3/n)

> Φ = 6 / [6 + (1 + 3)/n]

| Jueces | G (relativa) | Φ (absoluta) |
| --- | --- | --- |
| 1 | 0,67 | 0,60 |
| 2 | 0,80 | 0,75 |
| 3 | 0,86 | 0,82 |
| 4 | 0,89 | 0,86 |

Si se quiere llegar a 0,80, bastan dos jueces para ordenar a los candidatos, pero hacen falta tres para decidir quién supera una nota fija.

**Test de dominio.** En los test referidos a un criterio (Unidad 3) no interesa ordenar, sino **clasificar** bien: apto o no apto. Si casi todo el alumnado domina la materia, las puntuaciones variarán poco y un coeficiente clásico saldrá bajo, aunque las decisiones sean acertadas. La pregunta adecuada es otra: si se repitiera la prueba, **¿cada persona quedaría en el mismo lado del corte?**

Hay dos tipos de índices:

1. **Consistencia de la clasificación.** Se aplican dos formas del test y se cuenta la **proporción de acuerdo** (Hambleton y Novick, 1973). Como parte del acuerdo se debe al azar, se añade la **kappa** (Swaminathan, Hambleton y Algina, 1974), que se vio en la Unidad 7. De 50 aspirantes a un carné, 30 aprueban las dos formas, 12 suspenden ambas y 8 cambian de resultado, 4 en cada sentido. La proporción de acuerdo es 42/50 = 0,84. La esperada por azar es 0,68² + 0,32² = 0,56, y kappa vale 0,63.
2. **Distancia al corte.** El coeficiente de **Livingston** (1972) tiene en cuenta lo lejos que está la media del grupo, μ, del punto de corte, C:

> K² = [ρXX′ · σ²X + (μ − C)²] / [σ²X + (μ − C)²]

Si la media coincide con el corte, equivale al coeficiente de fiabilidad; cuanto más se aleja, más crece. Con fiabilidad 0,70, desviación típica 5 y la media a 5 puntos del corte, K² = 42,5/50 = 0,85. Es lógico: es más fácil clasificar bien a un grupo que está lejos de la frontera. Pero ese valor **no reduce el error** de cada persona, y quienes quedan junto al corte siguen siendo los casos difíciles.

### Ejemplo resuelto

Marta completa un cuestionario de estrés de 24 ítems, con media 50, desviación típica 10 y fiabilidad 0,84. Obtiene 68 puntos. El manual ficticio marca 65 como nivel alto. Tras un programa de ocho semanas, obtiene 58.

**1. Error típico de medida.**

> σE = 10 · √(1 − 0,84) = 10 · 0,40 = 4

**2. Intervalo clásico del 95 %.**

> 68 ± 1,96 · 4 = 68 ± 7,8 → de 60,2 a 75,8

El corte de 65 queda **dentro**: no se puede afirmar con esa confianza que su puntuación verdadera lo supere.

**3. Estimación por regresión.**

> V′ = 0,84 · (68 − 50) + 50 = 65,1

> Error de estimación = 4 · √0,84 = 3,67

> 65,1 ± 1,96 · 3,67 = 65,1 ± 7,2 → de 57,9 a 72,3

**4. ¿Es fiable el cambio de 68 a 58?**

> RCI = (58 − 68) / (4 · √2) = −10/5,66 = −1,77

No alcanza ±1,96. El cambio mínimo fiable es 1,96 · 5,66 = 11,1 puntos, y Marta ha bajado 10.

**5. ¿Cuántos ítems harían falta para una fiabilidad de 0,90?**

> k = 0,90 · 0,16 / (0,84 · 0,10) = 0,144/0,084 = 1,714

> 24 · 1,714 = 41,1 → 42 ítems (18 más)

**6. ¿Qué se ganaría?** Con 0,90 y la misma desviación típica, σE bajaría a 3,16, y el cambio mínimo, a 8,8 puntos. Los mismos 10 puntos de bajada serían ya un cambio fiable (RCI = −2,24).

**7. Informe.** «La puntuación inicial (68; IC 95 %: 60–76) se sitúa en torno al corte de nivel alto. El descenso de 10 puntos va en la dirección esperada, pero no supera el error de medida del cuestionario (cambio mínimo fiable: 11,1). Se recomienda un nuevo seguimiento y contrastar con la entrevista.»

### Consenso y debate

**Consenso:** las puntuaciones individuales deben acompañarse de su margen de error. La diferencia entre dos puntuaciones tiene más error que cada una por separado, y su fiabilidad baja cuanto más correlacionan los test. Alargar el test con ítems paralelos mejora la fiabilidad con rendimientos decrecientes. El coeficiente depende de la variabilidad del grupo, por lo que pertenece a las puntuaciones en una población y no al test (EFPA, 2025).

**Debate:** qué intervalo conviene en un informe. El clásico es más sencillo; el de regresión aprovecha la media del grupo, pero obliga a decidir cuál es el grupo de referencia. También se discute con qué coeficiente calcular el cambio fiable: la consistencia interna no recoge las fluctuaciones del tiempo, y el test-retest puede mezclarlas con cambios reales.

### Mito frecuente

**Mito:** «Este test tiene una fiabilidad de 0,90, así que será igual de fiable con cualquier grupo».

**Realidad:** la fiabilidad es de las puntuaciones obtenidas en una población y unas condiciones, no una propiedad fija del test (EFPA, 2025). Un coeficiente de 0,90 con desviación típica 15 bajaría a 0,775 en un grupo con desviación típica 10, aunque el error por persona fuera el mismo. Por eso hay que mirar en qué muestra se calculó e informar de la fiabilidad con los propios datos.

### Conceptos clave

| Concepto | Definición |
| --- | --- |
| Intervalo para la puntuación verdadera | Margen alrededor de una puntuación que refleja su error aleatorio de medida |
| Regresión a la media | Desplazamiento de la puntuación verdadera estimada hacia la media del grupo |
| Error típico de la diferencia | Error al restar dos puntuaciones; combina los errores típicos de ambas |
| Índice de cambio fiable | Cambio dividido por su error típico; es fiable al 95 % si supera ±1,96 |
| Spearman-Brown | Fórmula que predice la fiabilidad al multiplicar la longitud del test por k |
| Faceta | Fuente de error que se estudia por separado: ítems, jueces, ocasiones |
| Coeficientes G y Φ | Precisión para decisiones relativas (G) y absolutas (Φ); Φ no supera a G |
| Consistencia de la clasificación | Grado en que dos aplicaciones sitúan a cada persona en el mismo lado del corte |

### Clave PIR

**Prioridad alta.** Se preguntan sobre todo Spearman-Brown, el efecto de la variabilidad del grupo y el uso del error típico de medida en los intervalos; la generalizabilidad aparece con menos frecuencia. Trampas típicas: confundir el total de ítems con los que hay que añadir, y creer que un grupo más homogéneo aumenta la fiabilidad. También engaña afirmar que, al cambiar la variabilidad, cambia el error típico de medida: en el modelo, lo que cambia es el coeficiente. Conviene fijarse en si k es el número de ítems (alfa) o las veces que se alarga el test (Spearman-Brown).

### Autoevaluación

**1.** En un test con media 100 y fiabilidad 0,90, una persona obtiene 80. Según el modelo de regresión, su puntuación verdadera estimada es…
a) 78
b) 80
c) 82

**2.** Dos test tienen una fiabilidad de 0,90 cada uno. Si la correlación entre ellos fuera de 0,80 en lugar de 0,50, la fiabilidad de la diferencia…
a) sería mayor
b) sería menor
c) sería la misma

**3.** Un test de 20 ítems tiene una fiabilidad de 0,60. Si se añaden 20 ítems paralelos, la fiabilidad esperada es…
a) 0,75
b) 0,80
c) 0,86

**4.** Un test se aplica a un grupo mucho más homogéneo que el original. Si el error típico de medida no cambia, el coeficiente de fiabilidad…
a) aumentará
b) disminuirá
c) no cambiará

**5.** Tres jueces puntúan un examen práctico que se aprueba con una nota mínima fija. ¿Qué índice de precisión es el más adecuado?
a) El coeficiente G, para decisiones relativas
b) El coeficiente alfa, para decisiones de grupo
c) El coeficiente Φ, para decisiones absolutas

### Soluciones

**1 c.** 0,90 · (80 − 100) + 100 = 82: la estimación se acerca a la media, también desde abajo. **2 b.** Pasaría de 0,80 a 0,50: al restar desaparece la parte verdadera común y queda más peso para el error. **3 a.** La longitud se duplica (k = 2): 2 · 0,60/(1 + 0,60) = 0,75. **4 b.** Hay menos varianza verdadera y el mismo error, así que la proporción de varianza verdadera baja. **5 c.** Cuando cuenta el nivel alcanzado, la severidad de los jueces también es error, y Φ la incluye.
