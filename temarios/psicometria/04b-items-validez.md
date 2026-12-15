## Unidad 12 · Predecir y decidir con test

**Objetivos:** interpretar un coeficiente de validez y hacer un pronóstico por regresión con su margen de error; explicar cómo influyen en la validez la fiabilidad, la longitud y la restricción del rango; valorar un test de selección a partir de sus aciertos, sus fallos y la tasa base; calcular e interpretar sensibilidad, especificidad, valores predictivos y curvas ROC.

### 12.1 Correlación y regresión con un criterio

Una escuela de idiomas quiere saber si su prueba de acceso anticipa quién terminará bien el curso. Para averiguarlo necesita comparar las puntuaciones con algo externo al test: las notas finales. Ese «algo» es el **criterio**, la variable que interesa pronosticar o que sirve de referencia. La evidencia que se obtiene así pertenece a una de las cinco fuentes de la Unidad 11, las relaciones con otras variables.

Según el momento en que se mide el criterio, se habla de evidencia:

- **Concurrente**: test y criterio se miden a la vez. Es útil para sustituir una evaluación larga por otra breve.
- **Predictiva**: el criterio se mide después. Es la que interesa en selección y orientación.
- **Retrospectiva**: el criterio se obtuvo antes que el test. Es la menos habitual.

Un buen criterio es **relevante**, **fiable**, accesible y **libre de contaminación**. Hay contaminación cuando quien valora el criterio conoce el resultado del test: si el profesorado sabe quién sacó la mejor nota de acceso, puede puntuarle mejor sin darse cuenta.

El **coeficiente de validez** (rXY) es la correlación entre test y criterio. El coeficiente adecuado depende del tipo de variables:

| Variables | Coeficiente |
| --- | --- |
| Dos cuantitativas | Pearson |
| Dos ordinales | Spearman |
| Dicotómica real y cuantitativa | Biserial puntual |
| Dicotomizada y cuantitativa | Biserial |
| Dos dicotómicas reales | Phi |
| Dos dicotomizadas | Tetracórica |
| Dos ordinales con un continuo latente | Policórica |

«Dicotomizada» significa que detrás hay un continuo cortado en dos, como apto y no apto. Como orientación, la EFPA (2025) considera inadecuado un coeficiente inferior a 0,20, adecuado entre 0,20 y 0,35, bueno entre 0,35 y 0,50 y excelente desde 0,50.

**Del coeficiente al pronóstico.** Con la recta de regresión (ver Fundamentos de Estadística) se estima el criterio de una persona a partir de su puntuación:

> Y′ = Ȳ + rXY · (SY / SX) · (X − X̄)

El **error típico de estimación** indica cuánto se alejan, en general, los resultados reales de los pronosticados:

> SYX = SY · √(1 − r²XY)

Supongamos que la prueba de acceso tiene media 100 y DT 15, la nota final tiene media 50 y DT 10, y rXY = 0,50. A quien obtiene 115 se le pronostica 50 + 0,50 · (10 / 15) · 15 = **55**. El error típico es 10 · √0,75 = 8,66, y el intervalo al 95 % va aproximadamente de 38 a 72. Un coeficiente excelente según la EFPA deja, por tanto, una predicción individual muy abierta.

Tres índices expresan lo mismo de otra forma:

- **Coeficiente de determinación**, r² = 0,25: proporción de varianza del criterio asociada al test.
- **Coeficiente de alienación**, √(1 − r²) = 0,87: parte de la incertidumbre que permanece.
- **Coeficiente de valor predictivo**, 1 − 0,87 = 0,13: reducción del error respecto a pronosticar la media a todo el mundo.

Dos conceptos completan el cuadro. La **validez incremental** es el aumento de R² al añadir un test a los predictores que ya se usaban: si las notas previas explican el 25 % y con el test se llega al 31 %, aporta seis puntos. Hay **validez diferencial** cuando la relación entre test y criterio cambia de un grupo a otro. No debe confundirse con la evidencia discriminante (Unidad 13).

### 12.2 Atenuación, longitud y restricción del rango

Un coeficiente de validez bajo no siempre significa que el test y el criterio tengan poco que ver. Puede estar rebajado por el error de medida o por la forma de elegir la muestra.

**La fiabilidad pone techo a la validez.** Una balanza que cambia de lectura en cada pesada no puede predecir nada con exactitud. En la teoría clásica:

> |rXY| ≤ √(ρXX′ · ρYY′) ≤ √ρXX′

Con una fiabilidad de 0,64, la validez no puede superar 0,80. El tope es el **índice** de fiabilidad (la raíz), no el coeficiente; intercambiarlos es una confusión frecuente. Y la relación va en un solo sentido: la fiabilidad limita la validez, pero no la garantiza. Unos dardos agrupados lejos del centro son precisos y fallan todos; la analogía solo sirve para recordar esta idea.

**Corrección por atenuación.** Spearman (1904) propuso estimar la correlación que habría entre las puntuaciones verdaderas:

> ρVxVy = rXY / √(ρXX′ · ρYY′)

Si rXY = 0,42, con fiabilidades de 0,70 (test) y 0,81 (criterio), la correlación corregida es 0,42 / √0,567 = **0,56**. También se puede corregir una sola variable: solo el test, 0,42 / √0,70 = 0,50; solo el criterio, 0,42 / √0,81 = 0,47. En decisiones prácticas suele corregirse **solo el criterio**, porque el test se usará con el error que tiene. La corrección no mejora el test: es una estimación teórica. Si supera 1, hay fiabilidades infraestimadas, error muestral o supuestos que no se cumplen.

**Longitud.** Alargar el test con ítems paralelos sube su fiabilidad (Unidad 9) y, con ella, la validez, pero mucho menos. Si k es el número de veces que se alarga:

> RXY = rXY · √k / √[1 + (k − 1) · ρXX′]

Con rXY = 0,40 y ρXX′ = 0,70:

| k (veces) | Fiabilidad | Validez |
| --- | --- | --- |
| 1 | 0,70 | 0,40 |
| 2 | 0,82 | 0,43 |
| 3 | 0,88 | 0,45 |
| 5 | 0,92 | 0,46 |
| 10 | 0,96 | 0,47 |

Para saber cuánto alargarlo se despeja k:

> k = (1 − ρXX′) · R²XY / (r²XY − R²XY · ρXX′)

Para llegar a 0,45 haría falta k = 3,33. Para 0,50 sale un valor negativo: el objetivo es inalcanzable, porque el tope es 0,40 / √0,70 = 0,48. Si falta validez, suele ser mejor medir algo distinto que preguntar más de lo mismo.

**Restricción del rango.** Una academia solo admite a quienes superan su prueba y, meses después, correlaciona prueba y notas entre los admitidos. Como todos puntuaron alto, hay poca variabilidad y la correlación baja: en baloncesto profesional la estatura parece importar poco porque casi todos son altos. Si la selección se hizo directamente con X y se conoce la DT del grupo completo, se aplica la corrección de Thorndike (caso 2):

> r′ = r · u / √[1 + r² · (u² − 1)]

Aquí u es la DT sin restringir dividida por la restringida. Con r = 0,30 y u = 1,5, el valor corregido es **0,43**. Suponer un u sin datos que lo respalden puede inflar la validez, y ese es el centro de un debate reciente (apartado 12.3).

### 12.3 Seleccionar personas: aciertos, fallos y tasas base

Seleccionar es convertir una puntuación en una decisión: entra o no entra. Al fijar un **punto de corte** en el test y otro en el criterio, cada persona cae en una de cuatro casillas. Imaginemos 200 aspirantes a un puesto de atención telefónica, de los que se admite a 50 (datos ficticios; para conocer las cuatro casillas habría que contratar a todos):

| Decisión del test | Rendiría bien | No rendiría bien | Total |
| --- | --- | --- | --- |
| Admitir | 30 (acierto) | 20 (falso positivo) | 50 |
| Rechazar | 30 (falso negativo) | 120 (acierto) | 150 |
| Total | 60 | 140 | 200 |

Tres proporciones resumen la situación:

- **Tasa base**: quienes rendirían bien sin usar el test, 60 / 200 = 0,30.
- **Razón de selección**: plazas entre aspirantes, 50 / 200 = 0,25.
- **Tasa de éxito**: quienes rinden bien entre los admitidos, 30 / 50 = 0,60.

El test duplica la proporción de buenos fichajes que daría el azar, de 0,30 a 0,60. Pero sus aciertos totales son 150 / 200 = 0,75, y rechazar a todo el mundo ya «acertaría» en 0,70. Por eso el porcentaje global de aciertos, aislado, engaña.

Taylor y Russell (1939) mostraron que la utilidad de un test depende de tres factores a la vez: **validez, tasa base y razón de selección**. Si casi todos los aspirantes valen, o casi ninguno, el test aporta poco. Si hay muchos candidatos por plaza, incluso una validez moderada ayuda. Mover el corte reparte los errores: al subirlo bajan los falsos positivos y aumentan los falsos negativos. Qué error es peor no lo decide la estadística, sino sus consecuencias: no es lo mismo elegir a un monitor de ocio que a una controladora aérea.

Cuando hay varios predictores, se combinan según tres modelos:

1. **Compensatorio**: se suman, ponderados; un punto fuerte compensa uno débil.
2. **Conjuntivo**: hay que superar un mínimo en todos.
3. **Disyuntivo**: basta con destacar en uno.

**Qué predice el desempeño laboral.** Durante años, la referencia fue el metaanálisis de Schmidt y Hunter (1998). Sackett et al. (2022) sostienen que muchos de aquellos coeficientes se habían corregido en exceso por restricción del rango. Como muestra la figura 12.1, sus estimaciones son más bajas y cambia el orden: la entrevista estructurada pasa de 0,51 a 0,42 y queda primera; la capacidad cognitiva baja de 0,51 a 0,31.

![](validez-seleccion.png)

Figura 12.1. **Validez de seis predictores del desempeño laboral, antes y después de la revisión.** Estimaciones de 1998 y de 2022 para la entrevista estructurada, la capacidad cognitiva, las muestras de trabajo, la integridad, la responsabilidad y los años de experiencia. Datos de Sackett et al. (2022, 2023). Elaboración propia.

La revisión ha recibido críticas y el debate sigue abierto. Hay una lección que no depende de quién tenga razón: **estructurar la entrevista** importa, porque la no estructurada se queda en 0,19. Los años de experiencia, tan valorados en las ofertas de empleo, apenas predicen (0,07). El uso de estos métodos se estudia en Psicología del Trabajo.

### 12.4 Sensibilidad, especificidad y curvas ROC

En clínica la decisión es parecida: el test da positivo o negativo y se compara con un diagnóstico de referencia. La tabla se lee de dos maneras, y confundirlas es el error más habitual.

**Por columnas, partiendo del diagnóstico:**

> Sensibilidad = VP / (VP + FN)

> Especificidad = VN / (VN + FP)

La **sensibilidad** es la proporción de personas con el trastorno que dan positivo. La **especificidad**, la proporción de personas sin él que dan negativo.

**Por filas, partiendo del resultado:**

> VPP = VP / (VP + FP)

> VPN = VN / (VN + FN)

El **valor predictivo positivo** responde a lo que quiere saber el paciente: «he dado positivo, ¿qué probabilidad tengo de tener el trastorno?».

![m](tabla-diagnostica.png)

Figura 12.2. **Resultado de un cribado en 1.000 personas con una prevalencia del 20 %.** Hay 180 verdaderos positivos, 20 falsos negativos, 160 falsos positivos y 640 verdaderos negativos; en los márgenes, las fórmulas de cada índice. Datos ficticios. Elaboración propia.

Con los datos de la figura 12.2, la sensibilidad es 180 / 200 = 0,90 y la especificidad, 640 / 800 = 0,80. Sin embargo, el VPP es 180 / 340 = **0,53**: casi la mitad de los positivos son falsos. El VPN es 640 / 660 = 0,97. La **eficacia diagnóstica**, clasificaciones correctas entre el total, es 820 / 1.000 = 0,82.

Otros índices útiles son la **razón de verosimilitud positiva**, S / (1 − E) = 4,5; la **negativa**, (1 − S) / E = 0,125; el **índice de Youden**, S + E − 1 = 0,70, y **kappa**, que descuenta el acuerdo por azar y aquí vale 0,55.

**El papel de la prevalencia.** Sensibilidad y especificidad no dependen aritméticamente de la prevalencia, aunque pueden variar si cambia la gravedad de los casos. Los valores predictivos sí dependen de ella. Como muestra la figura 12.3, el mismo test tiene un VPP de 0,82 con una prevalencia del 50 %, de 0,53 con el 20 % y de solo 0,08 con el 2 %. Es el teorema de Bayes aplicado (ver Fundamentos de Estadística).

![m](vpp-prevalencia.png)

Figura 12.3. **Valores predictivos según la prevalencia.** Con sensibilidad 0,90 y especificidad 0,80, el VPP cae cuando el trastorno es raro, mientras que el VPN se acerca a 1. Cálculo. Elaboración propia.

**Elegir el corte.** Si puntuar alto indica trastorno, bajar el corte detecta más casos, pero también más falsos positivos: sube la sensibilidad y baja la especificidad. La **curva ROC** (figura 12.4) representa la sensibilidad frente a 1 − especificidad en todos los cortes posibles.

![s](roc.png)

Figura 12.4. **Curva ROC con tres cortes.** El de cribado prima la sensibilidad; el de confirmación, la especificidad; el equilibrado queda entre ambos. La diagonal equivale al azar. Esquema. Elaboración propia.

El **área bajo la curva** es la probabilidad de que una persona con el trastorno, elegida al azar, puntúe más que una sin él: 0,50 equivale al azar y 1, a una separación perfecta. En un **cribado** interesa una sensibilidad alta; para **confirmar**, una especificidad alta. Como regla práctica, un negativo en un test muy sensible ayuda a descartar, y un positivo en un test muy específico ayuda a confirmar.

### Ejemplo resuelto

Un servicio universitario prueba un cuestionario breve de insomnio con 400 estudiantes. Una entrevista clínica, que sirve de criterio, identifica a 60 con insomnio. El cuestionario da positivo en 48 de ellos y en 34 de los 340 restantes (datos ficticios).

**1. Completar la tabla.**

| Test | Con insomnio | Sin insomnio | Total |
| --- | --- | --- | --- |
| Positivo | 48 (VP) | 34 (FP) | 82 |
| Negativo | 12 (FN) | 306 (VN) | 318 |
| Total | 60 | 340 | 400 |

**2. Leer por columnas.**

> Sensibilidad = 48 / 60 = 0,80

> Especificidad = 306 / 340 = 0,90

**3. Leer por filas.**

> VPP = 48 / 82 = 0,59

> VPN = 306 / 318 = 0,96

**4. Índices globales.**

> Eficacia = (48 + 306) / 400 = 0,885

> Razón de verosimilitud positiva = 0,80 / 0,10 = 8

> Youden = 0,80 + 0,90 − 1 = 0,70

La prevalencia es 60 / 400 = 0,15. Quien diera «negativo» a todos acertaría en el 85 %, de modo que la eficacia de 0,885 impresiona menos de lo que parece.

**5. Cambiar de población.** Con la misma sensibilidad y especificidad, se aplica a 2.000 personas con una prevalencia del 5 %: 100 casos (80 VP y 20 FN) y 1.900 no casos (190 FP y 1.710 VN).

> VPP = 80 / (80 + 190) = 0,30

El VPP se reduce a la mitad sin que el test haya cambiado. En ese contexto, un positivo debe leerse como «conviene evaluar mejor», no como un diagnóstico.

**6. ¿Y el coeficiente de validez?** La puntuación total del cuestionario correlaciona 0,36 con un registro de sueño. Las fiabilidades son 0,81 (cuestionario) y 0,64 (registro).

> Corrección de ambas variables = 0,36 / √(0,81 · 0,64) = 0,36 / 0,72 = 0,50

> Corrección solo del criterio = 0,36 / √0,64 = 0,45

Para decidir si se usa el cuestionario, la cifra pertinente es 0,45: el registro podría mejorar, pero el cuestionario se aplicará con su error.

### Consenso y debate

**Consenso:** la fiabilidad limita la validez con un criterio, pero no la asegura. La utilidad de un test para decidir depende también de la tasa base y de la razón de selección (Taylor y Russell, 1939). Los valores predictivos cambian con la prevalencia, y el punto de corte debe elegirse según las consecuencias de cada error.

**Debate:** cuánto corregir los coeficientes por restricción del rango. Sackett et al. (2022) rebajan la validez de la capacidad cognitiva para predecir el desempeño de 0,51 a 0,31 y sitúan primera la entrevista estructurada. Su revisión ha recibido críticas y la cuestión no está cerrada.

### Mito frecuente

**Mito:** «Dar positivo en un buen test significa tener el trastorno».

**Realidad:** depende de lo frecuente que sea el trastorno en la población evaluada. Con sensibilidad 0,90 y especificidad 0,80, el VPP es 0,82 si la prevalencia es del 50 %, 0,53 si es del 20 % y 0,08 si es del 2 %. En selección ocurre algo similar: Taylor y Russell (1939) mostraron que la utilidad de un mismo coeficiente de validez varía con la tasa base.

### Conceptos clave

| Concepto | Definición |
| --- | --- |
| Coeficiente de validez | Correlación entre las puntuaciones del test y un criterio externo |
| Error típico de estimación | Dispersión de los valores reales del criterio en torno a los pronosticados |
| Atenuación | Reducción de una correlación causada por el error de medida de las variables |
| Restricción del rango | Pérdida de variabilidad de la muestra que suele rebajar la correlación con el criterio |
| Tasa base | Proporción de personas que cumplen el criterio antes de usar el test |
| Sensibilidad | Proporción de personas con el trastorno que dan positivo en el test |
| Valor predictivo positivo | Proporción de positivos que tienen realmente el trastorno; depende de la prevalencia |
| Curva ROC | Gráfico de la sensibilidad frente a 1 − especificidad en todos los puntos de corte |

### Clave PIR

**Prioridad alta.** Se pregunta la definición de sensibilidad, especificidad, valores predictivos y eficacia diagnóstica, y la relación entre fiabilidad y validez. La trampa típica es dar la definición del VPP por la de la sensibilidad: en la sensibilidad se divide entre los enfermos; en el VPP, entre los positivos. Otra es decir que la validez máxima es el coeficiente de fiabilidad, cuando es su raíz cuadrada. Conviene recordar hacia dónde se mueven sensibilidad y especificidad al cambiar el corte.

### Autoevaluación

**1.** Si la fiabilidad de un test es 0,49, ¿cuál es su máxima validez teórica con un criterio?
a) 0,24
b) 0,49
c) 0,70

**2.** Una prueba se aplica en dos centros y conserva su sensibilidad y su especificidad. En el segundo, el trastorno es mucho más raro. ¿Qué ocurre allí?
a) El valor predictivo positivo es menor
b) El valor predictivo positivo es mayor
c) El valor predictivo positivo es igual

**3.** Una empresa calcula la correlación entre test y rendimiento solo con las personas contratadas por su alta puntuación. Lo más probable es que…
a) la correlación salga inflada por la selección
b) la correlación salga rebajada por la selección
c) la correlación no cambie con la selección

**4.** En un test en el que puntuar alto indica depresión, se baja el punto de corte. En general…
a) suben la sensibilidad y la especificidad
b) baja la sensibilidad y sube la especificidad
c) sube la sensibilidad y baja la especificidad

**5.** De 50 personas con un trastorno, 40 dan positivo; de 150 sin él, dan positivo 30. ¿Cuánto vale la eficacia diagnóstica?
a) 0,80
b) 0,57
c) 0,35

### Soluciones

**1 c.** El tope es el índice de fiabilidad, √0,49 = 0,70. **2 a.** Con menos casos, los falsos positivos pesan más entre los positivos. **3 b.** Al seleccionar se reduce la variabilidad del test y, con ella, la correlación. **4 c.** Se detectan más casos, pero también aumentan los falsos positivos. **5 a.** Clasificaciones correctas entre el total: (40 + 120) / 200 = 0,80; 0,57 es el VPP (40 / 70) y 0,35, la proporción de positivos (70 / 200).

## Unidad 13 · Buscar la estructura que hay detrás

**Objetivos:** leer una matriz multirrasgo-multimétodo y distinguir la evidencia convergente de la discriminante; describir los pasos de un análisis factorial exploratorio y justificar sus decisiones; explicar qué contrasta un análisis factorial confirmatorio y cómo se juzga su ajuste; ordenar los niveles de invarianza y saber qué comparación permite cada uno.

### 13.1 Rasgos y métodos: la matriz de Campbell y Fiske

Dos cuestionarios, uno de ansiedad y otro de ira, correlacionan 0,35. ¿Es porque ansiedad e ira van unidas o porque ambos son autoinformes, contestados por la misma persona, en el mismo momento y con el mismo estilo de respuesta? Con un solo método no hay forma de saberlo. Cada puntuación mezcla el **rasgo** que se quiere medir y el **método** con que se mide.

Campbell y Fiske (1959) propusieron una salida: medir **varios rasgos con varios métodos** y ordenar todas las correlaciones en una **matriz multirrasgo-multimétodo**. Contiene cuatro tipos de coeficientes:

| Coeficiente | Qué compara | Qué informa |
| --- | --- | --- |
| Monorrasgo-monométodo | Un rasgo con el mismo método | Fiabilidad |
| Monorrasgo-heterométodo | Un rasgo con métodos distintos | Evidencia convergente |
| Heterorrasgo-monométodo | Rasgos distintos, mismo método | Evidencia discriminante y efecto de método |
| Heterorrasgo-heterométodo | Rasgos distintos, métodos distintos | Evidencia discriminante |

Los nombres se descifran solos: **mono** significa «el mismo» y **hetero**, «distinto».

- Hay **evidencia convergente** cuando medidas distintas del mismo constructo correlacionan de forma apreciable.
- Hay **evidencia discriminante** cuando medidas de constructos distintos correlacionan menos que las del mismo.

La figura 13.1 muestra un ejemplo con dos rasgos, ansiedad e ira, y dos métodos, autoinforme y valoración de un observador.

![m](mrmm.png)

Figura 13.1. **Matriz multirrasgo-multimétodo con dos rasgos y dos métodos.** En la diagonal, las fiabilidades (de 0,82 a 0,90); las correlaciones convergentes, 0,58 y 0,55, superan a todas las que relacionan rasgos distintos. Cada color señala un tipo de coeficiente. Datos ficticios. Elaboración propia.

Para juzgar la matriz se siguen cuatro criterios:

1. Las correlaciones **convergentes** deben ser significativas y lo bastante altas. Aquí son 0,58 (ansiedad) y 0,55 (ira).
2. Deben superar a las **heterorrasgo-heterométodo** de su fila y su columna: 0,18 y 0,20. Se cumple.
3. Deben superar a las **heterorrasgo-monométodo**: 0,35 en autoinforme y 0,32 en observador. También se cumple.
4. El **patrón de relaciones entre los rasgos** debe repetirse en todos los bloques. Para comprobarlo bien hacen falta al menos tres rasgos: con dos solo hay una relación que mirar.

La comparación entre 0,35 o 0,32 y 0,18 o 0,20 revela algo más. Ansiedad e ira se relacionan más cuando se miden del mismo modo. Esa diferencia apunta a un **efecto de método**: parte de la correlación no procede de los rasgos, sino de compartir procedimiento. Aun así, el efecto es moderado y no impide distinguir los dos rasgos.

Hay tres confusiones frecuentes:

- **Convergente no es concurrente.** Convergente alude a medir el mismo constructo; concurrente, a que test y criterio se miden a la vez (apartado 12.1).
- **Discriminante no es diferencial.** La validez diferencial se refiere a que la relación test-criterio cambie entre grupos.
- **Rasgos distintos no significa rasgos independientes.** Ansiedad y tristeza correlacionan en la vida real. Lo que se pide es que la correlación sea menor que la convergente, no que sea cero.

Los criterios de 1959 se aplican comparando números a simple vista, y las fiabilidades desiguales pueden distorsionar esa comparación: un método poco fiable rebaja todas sus correlaciones (apartado 12.2). Por eso hoy la matriz suele analizarse con modelos confirmatorios que separan la varianza de rasgo, la de método y la de error (apartado 13.3). La lógica, sin embargo, sigue siendo la de Campbell y Fiske.

### 13.2 Explorar factores

Cuando en un cuestionario las respuestas a «me despierto cansado», «llego sin fuerzas a la tarde» y «estudiar me agota» suben y bajan juntas, es razonable pensar en algo común detrás, el cansancio. El **análisis factorial** formaliza esa intuición: explica las correlaciones entre muchos ítems mediante unas pocas **variables latentes**, los **factores**.

El **análisis factorial exploratorio** (AFE) se usa cuando no hay una hipótesis firme sobre la estructura: todos los ítems pueden cargar en todos los factores, como se ve a la izquierda de la figura 13.2. El confirmatorio, a la derecha, solo permite las relaciones previstas.

![](afe-afc.png)

Figura 13.2. **Análisis factorial exploratorio y confirmatorio.** Con seis ítems y dos factores, el exploratorio estima todas las flechas entre factores e ítems; el confirmatorio, solo las que plantea la hipótesis. Esquema. Elaboración propia.

Estos son sus elementos básicos, con una solución ficticia de seis ítems y dos factores ortogonales:

| Ítem | Cansancio | Distancia | Comunalidad |
| --- | --- | --- | --- |
| Me despierto sin energía | 0,78 | 0,10 | 0,62 |
| Estudiar me agota | 0,71 | 0,15 | 0,53 |
| Llego sin fuerzas a la tarde | 0,66 | 0,08 | 0,44 |
| La carrera ha dejado de importarme | 0,12 | 0,74 | 0,56 |
| Me da igual aprender | 0,09 | 0,69 | 0,48 |
| Cada vez me cuesta más ir a clase | 0,45 | 0,48 | 0,43 |

- La **carga factorial** expresa la relación entre ítem y factor.
- La **comunalidad** (h²) es la varianza del ítem explicada por los factores comunes. Con factores ortogonales es la suma de las cargas al cuadrado: 0,78² + 0,10² = 0,62.
- La **unicidad** es el resto, 1 − h²: 0,38 en el primer ítem.

La solución se acerca a la **estructura simple** (Thurstone, 1947): cada ítem con una carga alta en un factor y casi nula en los demás. El sexto ítem la rompe porque carga en ambos. Puede ser ambiguo, o quizá no ir a clase refleje las dos cosas; la decisión exige leer el ítem, no solo el número.

**Los pasos:**

1. **Comprobar que los datos son adecuados.** El índice **KMO** indica si las correlaciones son lo bastante compartidas; la prueba de **Bartlett** contrasta que los ítems no correlacionen entre sí. Un valor de adecuación de un ítem inferior a 0,50 es inaceptable. Conviene tener al menos tres ítems por factor.
2. **Elegir la matriz.** Con ítems ordinales de pocas categorías se prefieren las correlaciones **policóricas**; con cinco o más y distribuciones aproximadamente simétricas, tratarlos como continuos suele ser aceptable (Rhemtulla, Brosseau-Liard y Savalei, 2012).
3. **Extraer los factores**, por ejemplo, con máxima verosimilitud o mínimos cuadrados no ponderados.
4. **Decidir cuántos.** El **análisis paralelo** (Horn, 1965) conserva los factores que explican más que los obtenidos con datos aleatorios. Funciona mejor que la **regla de Kaiser** (autovalor mayor que 1), que tiende a retener demasiados (Ferrando et al., 2022). La teoría también cuenta.
5. **Rotar** para facilitar la lectura. La rotación **oblicua** permite que los factores correlacionen, lo habitual en psicología; la **ortogonal**, como varimax, los fuerza a ser independientes.
6. **Interpretar** y nombrar los factores según el contenido de sus ítems.

**Componentes principales no es análisis factorial.** Resume la varianza total de los ítems sin separar el error, mientras que el análisis factorial modela la varianza común. Usar por inercia «componentes, Kaiser y varimax» es un hábito desaconsejado (Lloret-Segura et al., 2014). Y el nombre de un factor no prueba que exista: el análisis solo reorganiza las correlaciones de los ítems incluidos.

### 13.3 Confirmar un modelo

Explorar es entrar en una casa desconocida y dibujar el plano. Confirmar es llegar con el plano hecho y comprobar si coincide con las paredes. En el **análisis factorial confirmatorio** (AFC) la investigadora fija **antes** cuántos factores hay, qué ítems dependen de cada uno y qué factores correlacionan. Después contrasta si ese modelo reproduce las relaciones observadas.

**La lógica.** El modelo implica unas varianzas y covarianzas entre ítems. Si se parecen mucho a las observadas, ajusta; si no, algo de lo hipotetizado falla. Con seis ítems hay 21 datos: 6 varianzas y 15 covarianzas. Un modelo con dos factores correlacionados, tres ítems por factor y factores tipificados estima 13 parámetros: 6 cargas, 6 varianzas residuales y 1 correlación. Los **grados de libertad** son 21 − 13 = 8. Cuantas más relaciones se fijan en cero, más grados de libertad y más arriesgada es la hipótesis.

**Cómo se juzga el ajuste.** Se combinan varios índices:

| Índice | Qué valora | Referencia orientativa |
| --- | --- | --- |
| χ² | Discrepancia entre modelo y datos | No significativo; muy sensible al tamaño muestral |
| CFI y TLI | Mejora respecto a un modelo sin relaciones | CFI ≥ 0,95 |
| RMSEA | Error de aproximación por grado de libertad | ≤ 0,06 |
| SRMR | Tamaño medio de los residuos tipificados | ≤ 0,08 |

Los valores de CFI, RMSEA y SRMR proceden de Hu y Bentler (1999), que los obtuvieron en simulaciones con modelos concretos. Aplicarlos como aprobado o suspenso a cualquier modelo va más allá de lo que aquel estudio permite. McNeish y Wolf (2023) proponen cortes «dinámicos», calculados para cada modelo.

Los índices globales no bastan. También hay que revisar:

- los **residuos**, por si el desajuste se concentra en un par de ítems;
- las **cargas** y su sentido teórico: un modelo puede ajustar bien con cargas pobres;
- los **modelos alternativos**, por ejemplo, uno de un solo factor.

**Un ejemplo.** Para el cuestionario de desgaste académico del apartado anterior se comparan dos modelos en una muestra nueva (datos ficticios):

| Modelo | CFI | RMSEA | SRMR |
| --- | --- | --- | --- |
| Un factor general de desgaste | 0,84 | 0,14 | 0,09 |
| Cansancio y distancia, correlacionados | 0,97 | 0,05 | 0,04 |

El segundo describe mejor los datos. La conclusión correcta es que la estructura de dos factores es **compatible** con ellos y preferible a la de uno, no que haya quedado demostrada. Puede haber **modelos equivalentes**, con otra estructura e idéntico ajuste, y entre ellos solo decide la teoría o un diseño distinto.

**Explorar y confirmar, con datos distintos.** Si se hace un AFE y luego un AFC con las mismas personas, el resultado no confirma nada: se pregunta a los datos lo que ellos mismos acaban de sugerir. Lo adecuado es usar otra muestra o dividir al azar una grande en dos mitades. Por la misma razón, si se modifica el modelo hasta que ajusta, el análisis vuelve a ser exploratorio y debe decirse así.

**Para reconocer en un artículo.** La **fiabilidad compuesta** se calcula con las cargas del modelo, como omega (Unidad 8). La **varianza media extraída** resume cuánta varianza de los ítems recoge su factor. Los modelos **bifactor** combinan un factor general con otros específicos. El enfoque **ESEM** admite cargas cruzadas dentro de un marco confirmatorio.

La evidencia de estructura interna es una de las cinco fuentes (Unidad 11), no toda la validez: que seis ítems formen dos factores claros no dice todavía que midan cansancio y distancia. Para eso hacen falta el contenido y las relaciones con otras variables.

### 13.4 ¿Mide lo mismo en todos los grupos? La invarianza

Un estudio concluye que las mujeres puntúan más que los hombres en un cuestionario de tristeza. Uno de los ítems es «lloro con facilidad». Si, con la misma tristeza, unas personas lloran o reconocen llorar más que otras por aprendizaje social, parte de la diferencia no viene de la tristeza, sino del ítem. Antes de comparar hay que comprobar que el instrumento funciona igual en ambos grupos. Esa propiedad es la **invarianza de medida**.

La idea se entiende con la relación entre un ítem y su factor, que es una recta de regresión:

> respuesta esperada = intercepto + carga · nivel en el factor

La **carga** dice cuánto sube la respuesta cuando sube el factor. El **intercepto** es el punto de partida. Supongamos dos grupos con el mismo nivel latente, 3, y la misma carga, 0,8, pero con interceptos de 0,5 y 1,1. Sus respuestas medias serán 0,5 + 0,8 · 3 = **2,9** y 1,1 + 0,8 · 3 = **3,5**. Hay 0,6 puntos de diferencia en el ítem y ninguna en el rasgo.

La invarianza se estudia con un AFC en varios grupos a la vez, añadiendo igualdades paso a paso:

| Nivel | Qué es igual en los grupos | Qué permite |
| --- | --- | --- |
| Configural | Número de factores e ítems de cada uno | Afirmar que la estructura es la misma |
| Métrica | Además, las cargas | Comparar relaciones entre variables |
| Escalar | Además, los interceptos o umbrales | Comparar medias latentes |
| Estricta | Además, las varianzas residuales | Afirmar que el error de los ítems es igual |

Cada nivel incluye los anteriores. El decisivo para la mayoría de los estudios es el **escalar**: sin él no se interpretan las diferencias de medias latentes (Putnick y Bornstein, 2016). Con invarianza métrica sí pueden compararse relaciones, por ejemplo, si la tristeza se asocia al insomnio con la misma fuerza en ambos grupos. Se habla de **umbrales** en lugar de interceptos cuando los ítems se tratan como ordinales.

**Cómo se decide.** Se compara cada modelo con el anterior. Si al imponer igualdades el ajuste apenas empeora, la invarianza se sostiene. Como orientación, se acepta que el CFI baje 0,01 como máximo (Cheung y Rensvold, 2002) y que el RMSEA suba menos de 0,015 (Chen, 2007). Un ejemplo ficticio:

| Modelo | CFI | Caída del CFI | RMSEA |
| --- | --- | --- | --- |
| Configural | 0,962 | – | 0,048 |
| Métrica | 0,958 | 0,004 | 0,047 |
| Escalar | 0,931 | 0,027 | 0,062 |

La invarianza métrica se sostiene; la escalar, no: el CFI cae 0,027 y el RMSEA sube 0,015. Se pueden comparar correlaciones, pero no medias. El paso siguiente es localizar los ítems responsables, que pueden ser pocos, y examinar por qué funcionan de otro modo.

La pregunta no se limita a hombres y mujeres. Se plantea al comparar **países o idiomas** tras adaptar un test (Unidad 4), **edades**, formatos de aplicación o **momentos**: si una terapia cambia la forma de entender las preguntas, la diferencia entre antes y después mezcla mejora y cambio de significado.

La invarianza examina el instrumento completo con modelos factoriales; el **funcionamiento diferencial del ítem** (Unidad 14) plantea el mismo problema ítem a ítem. En ambos casos, la falta de equivalencia es un hallazgo estadístico; para hablar de sesgo hay que mostrar que se debe a algo ajeno al constructo.

Esta comprobación se omite a menudo. Hussey y Hughes (2020) revisaron 15 cuestionarios de uso habitual en psicología social y de la personalidad. El 88 % parecía adecuado si solo se miraba la consistencia interna. Al exigir también estabilidad, estructura factorial e invarianza, quedaba el 4 %. Su trabajo recibió una réplica crítica de Wetzel y Roberts, pero recuerda que un buen alfa no responde a la pregunta de este apartado.

### Consenso y debate

**Consenso:** para decidir el número de factores, el análisis paralelo funciona mejor que la regla de Kaiser (Ferrando et al., 2022). Componentes principales y análisis factorial no son lo mismo. Un AFC con los mismos datos del AFE no confirma nada. Comparar medias latentes entre grupos exige invarianza escalar (Putnick y Bornstein, 2016).

**Debate:** qué cortes usar para el ajuste. Los de Hu y Bentler (1999) salieron de simulaciones concretas, y McNeish y Wolf (2023) proponen cortes propios de cada modelo. Los criterios de invarianza de Cheung y Rensvold (2002) y de Chen (2007) son también orientativos, no leyes.

### Mito frecuente

**Mito:** «Si el análisis factorial confirmatorio ajusta bien, el modelo es verdadero».

**Realidad:** un buen ajuste indica que el modelo es compatible con los datos, no que sea el único posible: hay modelos equivalentes que ajustan igual. Además, los cortes habituales (Hu y Bentler, 1999) no son válidos para cualquier modelo (McNeish y Wolf, 2023). La teoría, las cargas, los residuos y la réplica en otras muestras cuentan tanto como los índices.

### Conceptos clave

| Concepto | Definición |
| --- | --- |
| Evidencia convergente | Correlación apreciable entre medidas distintas del mismo constructo |
| Evidencia discriminante | Correlación menor entre medidas de constructos distintos que entre las del mismo |
| Efecto de método | Parte de la correlación debida a compartir el procedimiento de medida |
| Carga factorial | Coeficiente que expresa la relación entre un ítem y un factor |
| Comunalidad | Proporción de varianza de un ítem explicada por los factores comunes |
| Análisis paralelo | Método que retiene los factores que superan a los obtenidos con datos aleatorios |
| Análisis factorial confirmatorio | Contraste de una estructura de factores especificada antes de ver los datos |
| Invarianza escalar | Igualdad de cargas e interceptos entre grupos; permite comparar medias latentes |

### Clave PIR

**Prioridad media.** El análisis factorial aparece como técnica de estructura latente, y la validez de constructo, a través de la matriz multirrasgo-multimétodo. Hay que saber qué tipo de evidencia da cada coeficiente: monorrasgo-heterométodo es convergente; monorrasgo-monométodo, fiabilidad. Las trampas típicas son confundir convergente con concurrente, equiparar componentes principales y análisis factorial, y creer que la invarianza métrica basta para comparar medias.

### Autoevaluación

**1.** En una matriz multirrasgo-multimétodo, la correlación entre la timidez medida con autoinforme y la timidez valorada por el profesorado informa de…
a) la evidencia discriminante
b) la evidencia convergente
c) la fiabilidad de las medidas

**2.** Las correlaciones entre rasgos distintos son mucho más altas cuando se miden con el mismo método que con métodos diferentes. Esto sugiere…
a) un efecto de método
b) una buena evidencia convergente
c) una invarianza métrica

**3.** Con factores ortogonales, un ítem carga 0,60 en el primer factor y 0,30 en el segundo. Su comunalidad es…
a) 0,90
b) 0,55
c) 0,45

**4.** ¿Qué diferencia mejor el análisis factorial confirmatorio del exploratorio?
a) Que solo puede aplicarse a test con un único factor
b) Que la estructura se especifica antes de analizar los datos
c) Que garantiza que el modelo obtenido es el verdadero

**5.** Un cuestionario alcanza invarianza métrica entre dos países, pero no escalar. ¿Qué comparación está justificada?
a) La de las medias latentes de ambos países
b) La de las puntuaciones medias observadas
c) La de las relaciones con otras variables

### Soluciones

**1 b.** Es el mismo rasgo medido con métodos distintos (monorrasgo-heterométodo). **2 a.** Compartir procedimiento eleva las correlaciones aunque los rasgos sean distintos. **3 c.** 0,60² + 0,30² = 0,36 + 0,09 = 0,45; 0,55 es la unicidad. **4 b.** El confirmatorio contrasta una hipótesis previa; un buen ajuste no demuestra que sea verdadera. **5 c.** Las cargas iguales permiten comparar relaciones; para comparar medias hace falta la invarianza escalar.
