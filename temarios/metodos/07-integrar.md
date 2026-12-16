# Capítulo 7 · Del diseño al resultado

Una investigación se sostiene cuando la pregunta, el diseño, los datos y el análisis encajan entre sí. Este capítulo recorre el último tramo: preparar los datos, elegir el análisis que corresponde a cada diseño e integrar, cuando conviene, números y relatos. Termina con nueve casos para practicar la decisión más importante del libro: qué diseño responde mejor a cada pregunta.

## Unidad 16 · Analizar e integrar

**Objetivos:** organizar y revisar una base de datos antes de analizarla; emparejar cada diseño con su análisis habitual; distinguir los principales enfoques cualitativos y diseños mixtos; elegir y justificar el diseño adecuado para una pregunta concreta.

### 16.1 Una base de datos en orden

Buena parte de los errores de un estudio no están en el análisis, sino en la hoja de datos: un 99 que significaba «no contesta» y se promedió como si fuera una edad, o dos participantes con el mismo código. La regla básica es sencilla: **una fila por unidad, una columna por variable y un valor por celda**.

En las medidas repetidas hay dos formas correctas de ordenar lo mismo:

| Formato | Qué es una fila | Columnas, con un ejemplo |
| --- | --- | --- |
| Ancho | Una persona | id, grupo, ansiedad_pre, ansiedad_post |
| Largo | Una medida de una persona | id, grupo, momento, ansiedad |

El ANOVA de medidas repetidas suele pedir el formato ancho; los modelos mixtos, el largo.

Junto a la base debe haber un **libro de códigos** que explique cada variable: nombre, pregunta original, valores posibles y significado. Otras cuatro costumbres evitan disgustos:

- Conservar una **copia original intacta** y hacer los cambios en otra, con un registro de lo modificado.
- Separar los **datos identificativos** de las respuestas. Si una clave permite volver a la persona, los datos están seudonimizados, no son anónimos (Unidad 3).
- Distinguir un dato perdido de un **cero**. No haber contestado cuántos cigarrillos se fuman no es fumar cero.
- Revisar la introducción de los datos, por ejemplo, con dos personas que los codifican por separado.

**Explorar antes de contrastar.** El primer análisis consiste en mirar: valores imposibles, distribuciones, datos perdidos y gráficos con los puntos individuales.

Un **valor atípico** merece una investigación, no una expulsión. Si alguien aparece con 430 años, es un error y se corrige. Si tarda el triple que los demás en una tarea, puede ser un dato auténtico. No se borra un caso solo por ser extremo; los criterios de exclusión se fijan antes de ver los resultados y se comunican siempre.

**Los datos perdidos** no son todos iguales:

- **Completamente al azar.** Se estropeó una tableta: la pérdida no depende de nada relevante.
- **Al azar condicionado a lo observado.** Los más jóvenes contestan menos, pero conocemos su edad y podemos tenerla en cuenta.
- **No al azar.** Faltan precisamente quienes peor se encuentran, *porque* se encuentran peor. Es la situación más difícil.

Los datos por sí solos no permiten asegurar cuál de las tres se cumple. Rellenar los huecos con la media por sistema es mala idea: reduce de forma artificial la variabilidad y finge una información que no existe. Lo mejor es prevenir las pérdidas, informar de cuántas hay en cada grupo y elegir un método acorde con su causa probable.

**Comprobar los supuestos.** La normalidad se valora en los **residuos** o, con dos medidas relacionadas, en las diferencias, no en la VD de toda la muestra mezclada. Se miran los gráficos y el tamaño muestral. Una prueba de normalidad significativa no dicta por sí sola el análisis: con muestras grandes detecta desviaciones sin importancia. Y si las varianzas son desiguales, la primera opción es la prueba de Welch, no cambiar de manera automática a Mann-Whitney.

### 16.2 El análisis que pide cada diseño

El análisis no se escoge por costumbre ni por lo que ofrezca el menú del programa. Se deduce de cuatro preguntas:

1. ¿De qué tipo es la VD: cuantitativa, ordinal o categórica?
2. ¿Cuántas VI hay y con cuántos niveles?
3. ¿Los grupos son independientes o se repiten las personas?
4. ¿Cómo se asignaron las condiciones: por azar, por un corte, o ya existían?

| Diseño | Análisis habitual |
| --- | --- |
| Dos grupos independientes | t de Welch |
| Dos medidas relacionadas | t de diferencias |
| Más de dos grupos | ANOVA o ANOVA de Welch, con contrastes planificados |
| Varias medidas de las mismas personas | ANOVA de medidas repetidas o modelo mixto |
| Dos factores entre grupos | ANOVA factorial |
| Grupo × tiempo | ANOVA mixto o modelo mixto |
| Pre-post aleatorizado | ANCOVA del postest con el pretest como covariable |
| Grupo de control no equivalente | Diferencia en diferencias o modelos ajustados, con sus supuestos |
| Discontinuidad en la regresión | Regresión local con un salto en el corte |
| Serie temporal interrumpida | Regresión segmentada o ARIMA |
| Personas dentro de aulas o centros | Modelo multinivel o errores por grupo |
| Dos variables categóricas | Ji cuadrado u odds ratio |

La tabla supone una VD cuantitativa, salvo en la última fila. Los cálculos de cada prueba se explican en Fundamentos de Estadística y en Estadística Aplicada; aquí interesa la unión entre pregunta, diseño y análisis. Recuerde que la relación no funciona al revés: **usar un ANOVA no convierte un estudio en experimento**, ni usar una r lo hace correlacional.

**Cuatro errores que el diseño permite evitar:**

- **Comparar dos p.** «El grupo tratado mejoró (p = 0,03) y el control no (p = 0,09)» no demuestra que el tratamiento sea mejor. Hay que contrastar la **diferencia entre los cambios**. Nieuwenhuis et al. (2011) encontraron este fallo en aproximadamente la mitad de los artículos de neurociencia que hacían esa comparación (79 frente a 78 correctos).
- **Contrastar la línea base de un ensayo aleatorizado** para «probar» que los grupos son iguales. Es superfluo (de Boer et al., 2015). Lo útil es elegir antes la covariable importante y ajustar por ella, lo que aumenta la precisión (Vickers y Altman, 2001).
- **Ignorar los grupos naturales.** Treinta alumnos de una clase no son treinta observaciones del todo independientes. Si se olvida, los errores típicos suelen salir demasiado pequeños.
- **Partir una variable continua en «altos» y «bajos».** Se pierde información y casi nunca está justificado (MacCallum et al., 2002).

**Qué hay que contar.** Medias y dispersión de cada condición, la diferencia con su intervalo de confianza del 95 %, un tamaño del efecto, el n analizado y las desviaciones del plan. Un resultado no significativo no prueba la ausencia de efecto, y uno significativo puede ser trivial.

**Las decisiones pesan.** Silberzahn et al. (2018) entregaron los mismos datos y la misma pregunta a 29 equipos. Las odds ratio obtenidas fueron de 0,89 a 2,93, y 20 equipos hallaron un efecto significativo. No se trataba de fraude: había varias formas defendibles de analizar. Por eso conviene fijar el plan por adelantado, separar lo confirmatorio de lo exploratorio y comprobar si la conclusión resiste otras decisiones razonables.

### 16.3 Voces y números: cualitativa y mixta

Una encuesta puede decir que el 30 % de los cuidadores familiares se siente desbordado. No explica qué significa para ellos estarlo, cómo lo viven ni qué palabras usan. Esa es la tarea de la **investigación cualitativa**, que estudia el significado, la experiencia y el contexto.

| Enfoque | Pregunta que guía el estudio |
| --- | --- |
| Fenomenología | ¿Cómo se vive una experiencia? |
| Etnografía | ¿Cómo funciona la cultura de un grupo? |
| Teoría fundamentada | ¿Qué teoría se puede construir desde los datos? |
| Investigación narrativa | ¿Cómo cuenta una persona su historia? |
| Estudio de caso | ¿Cómo se entiende este caso en su contexto? |
| Análisis temático y del discurso | ¿Qué temas aparecen? ¿Cómo se usa el lenguaje? |

Las **técnicas** más habituales son la entrevista, el grupo de discusión, la observación participante y los documentos. El muestreo suele ser **intencional** (casos informativos) o **teórico** (los nuevos casos se eligen según lo que va apareciendo). El análisis es **iterativo**: se recoge, se analiza y se vuelve al campo. La **saturación** indica que los nuevos datos ya no aportan ideas relevantes.

El rigor se valora con criterios propios. Lincoln y Guba (1985) propusieron cuatro: **credibilidad**, **transferibilidad**, **dependencia** y **confirmabilidad**. Para alcanzarlos se usan la **triangulación** (contrastar fuentes, métodos o investigadores), la **reflexividad** (examinar cómo influye quien investiga) y la búsqueda de **casos negativos** que no encajen en la interpretación. El acuerdo entre codificadores es útil en algunos enfoques, pero no obligatorio en todos. La guía COREQ recoge 32 ítems para informar de entrevistas y grupos (Tong et al., 2007).

**Los métodos mixtos** combinan e **integran** lo cualitativo y lo cuantitativo en un mismo estudio. Hay tres diseños básicos (Fetters, Curry y Creswell, 2013):

| Diseño | Secuencia | Ejemplo ficticio |
| --- | --- | --- |
| Convergente | Ambos a la vez; después se comparan | Encuesta de estrés y entrevistas al mismo personal sanitario en el mismo mes |
| Secuencial explicativo | Cuantitativo → cualitativo | Un programa reduce poco el absentismo; se entrevista a quienes no mejoraron |
| Secuencial exploratorio | Cualitativo → cuantitativo | Se escucha a adolescentes sobre la soledad y, con sus palabras, se crea un cuestionario |

Lo esencial es la integración. Puede hacerse al conectar las fases (los resultados de una deciden a quién se entrevista en la otra), al construir un instrumento a partir de los relatos o al presentar juntos ambos resultados y explicar si coinciden, se complementan o discrepan. Una discrepancia no es un fracaso: si el cuestionario indica satisfacción alta y las entrevistas recogen quejas, quizá la escala sufre deseabilidad social o no pregunta por lo importante.

No hay que confundir tres expresiones parecidas. El **diseño mixto** combina un factor entre grupos y otro intrasujeto (Unidad 11). El **modelo mixto** es un análisis con efectos fijos y aleatorios. Los **métodos mixtos** integran dos enfoques de investigación.

### 16.4 Elegir el diseño adecuado

No existe el mejor diseño en general; existe el más adecuado para una pregunta, con unos límites éticos y unos recursos. El orden de las decisiones puede resumirse así:

1. **¿Qué quiero afirmar?** Describir, relacionar, predecir, atribuir una causa o comprender una experiencia.
2. **¿Se puede manipular la VI?** ¿Es posible y ético?
3. **¿Se puede asignar al azar?** Si no, ¿hay un punto de corte, una serie de medidas previas o un grupo parecido?
4. **¿Trato con grupos o con un caso?**
5. **¿Qué explicación alternativa sería la más peligrosa?** El diseño debe elegirse para descartarla.

Los nueve casos siguientes son ficticios. Conviene tapar la segunda columna y decidir antes de leer.

| Pregunta | Diseño razonable | Por qué |
| --- | --- | --- |
| 1. ¿Reduce el insomnio una aplicación móvil? | Experimento con control activo; ANCOVA | Se puede sortear, y el control activo separa la aplicación de la atención recibida |
| 2. ¿Ayuda una beca que se concede por nota? | Discontinuidad en la regresión | El corte decide quién la recibe y quienes están cerca son comparables |
| 3. ¿Cambió una ley autonómica las urgencias? | Serie interrumpida con una comunidad de control | Hay datos previos, y el control vigila la historia |
| 4. ¿Qué precede a un trastorno raro? | Casos y controles; después, cohorte | Seguir a miles de personas sería poco viable como primer paso |
| 5. ¿Funciona una técnica para la autolesión de un menor? | Línea base múltiple | Demuestra el efecto sin retirar la ayuda; si hay riesgo, con líneas base muy breves |
| 6. ¿Cambia el vocabulario con la edad? | Secuencial | Reduce la confusión entre edad y cohorte |
| 7. ¿Cuánta soledad hay en una ciudad? | Encuesta probabilística | Se quiere estimar una prevalencia |
| 8. ¿Cómo viven los cuidadores el duelo? | Cualitativo, con entrevistas | Interesa el significado, no la cantidad |
| 9. ¿Se interrumpen más los niños en grupos grandes? | Observación sistemática; experimento si se sortea el tamaño | La conducta es visible y el autoinforme no basta |

**El caso 1, paso a paso.** La VI es el tipo de aplicación y la VD, la gravedad del insomnio medida con un cuestionario validado. El diseño se escribe `R O X1 O / R O X2 O`: ambas condiciones reciben una aplicación, con expectativas parecidas, pero solo X1 incluye el componente que se evalúa. Si el control fuera una lista de espera, una mejoría solo respondería a la pregunta «¿es mejor que esperar?». Se fijan por adelantado el n, la VD principal y el análisis. Se analiza a cada persona en el grupo que le tocó, aunque abandone (intención de tratar), y se informa de la diferencia ajustada con su intervalo.

**Lo mismo, con otras condiciones.** Si la aplicación ya estuviera implantada en un solo centro de salud, se compararía con otro parecido antes y después: `NR O X O / NR O – O`. La amenaza principal pasaría a ser la selección. Si hubiera dos años de registros mensuales de consultas por insomnio, una serie interrumpida aprovecharía mejor los datos.

La pregunta no ha cambiado; han cambiado las condiciones, y con ellas el diseño y la firmeza de la conclusión. Un informe honrado dice qué se hizo, qué explicación alternativa queda abierta y qué estudio ayudaría a cerrarla. Cuando varios diseños con debilidades distintas apuntan en la misma dirección, la confianza aumenta.

### Consenso y debate

**Consenso:** el diseño condiciona el análisis y la conclusión, y ninguna técnica estadística arregla por sí sola un mal diseño. Los mismos datos admiten análisis distintos y defendibles (Silberzahn et al., 2018), por lo que hay que declarar el plan y sus cambios. En los métodos mixtos, lo que define el estudio es la integración de ambos componentes (Fetters et al., 2013). Las guías de informe, como CONSORT 2025, STROBE, JARS o COREQ, ayudan a leer y a escribir con sentido crítico.

**Debate:** cuántas entrevistas bastan en un estudio cualitativo. Hennink y Kaiser (2022) hallaron que la saturación se alcanzaba con 9–17 entrevistas o 4–8 grupos, pero en muestras homogéneas y con objetivos acotados; no es una norma universal. También se discute cuánto replica la investigación y cómo medirlo. En el proyecto SCORE, con 274 afirmaciones de varias ciencias sociales y del comportamiento, replicó el 55,1 % en la misma dirección y con significación; según el criterio elegido, la cifra iba del 28,6 al 74,8 % (Tyner et al., 2026). No es la tasa propia de la psicología.

### Mito frecuente

**Mito:** «Si añado dos preguntas abiertas a mi cuestionario, ya tengo un estudio de métodos mixtos».

**Realidad:** los métodos mixtos exigen un componente cualitativo y otro cuantitativo con entidad propia y, sobre todo, su **integración** en el diseño, en los análisis o en la interpretación (Fetters, Curry y Creswell, 2013). Unas respuestas abiertas que se resumen en una frase al final del informe no cumplen esa función.

### Conceptos clave

| Concepto | Definición |
| --- | --- |
| Libro de códigos | Documento que explica cada variable de la base, sus valores y su significado |
| Formato largo | Base de datos con una fila por cada medida de cada persona |
| Dato perdido no al azar | Ausencia que depende del propio valor que no se ha observado |
| Intención de tratar | Analizar a cada participante en el grupo al que fue asignado |
| Saturación | Punto en que los nuevos datos cualitativos dejan de aportar ideas relevantes |
| Triangulación | Contraste entre fuentes, métodos o investigadores para reforzar una interpretación |
| Métodos mixtos | Integración de datos cualitativos y cuantitativos en un mismo estudio |
| Secuencial explicativo | Diseño con una fase cuantitativa seguida de otra cualitativa que la aclara |

### Clave PIR

**Prioridad alta.** Elegir el análisis o reconocer el diseño de un caso breve es una habilidad que sirve en todo el bloque. En el examen de enero de 2026 se preguntó por los métodos mixtos y por un ensayo aleatorizado con control activo. La trampa típica es confundir **métodos mixtos** (cualitativo y cuantitativo) con **diseño mixto** (factor entre y factor intra) o con **modelo mixto** (efectos fijos y aleatorios). Ante un ensayo, conviene leer primero con qué se comparó el tratamiento: un p pequeño indica incompatibilidad con la hipótesis nula, no la probabilidad de que el tratamiento funcione ni el tamaño de la mejoría.

### Autoevaluación

**1.** Un estudio aplica una escala de agotamiento a 300 docentes y después entrevista a 15 de los que puntuaron más alto para entender sus resultados. Es un diseño…
a) convergente
b) secuencial exploratorio
c) secuencial explicativo

**2.** En un ensayo pre-post con asignación aleatoria a dos grupos, el análisis que suele preferirse es…
a) una t relacionada en cada grupo y comparar los dos valores p
b) un ANCOVA del postest con el pretest como covariable
c) un ji cuadrado con los porcentajes de mejoría de cada grupo

**3.** En una base de datos hay un participante con un tiempo de reacción muy alto, pero posible. Lo más adecuado es…
a) revisar el caso y aplicar los criterios fijados de antemano
b) eliminarlo, porque los valores atípicos invalidan la media
c) sustituirlo por la media del grupo al que pertenece

**4.** Una ayuda se concede a quienes ganan menos de una cantidad exacta. Para estimar su efecto, sin poder sortearla, el diseño más adecuado es…
a) un estudio de casos y controles
b) una discontinuidad en la regresión
c) un diseño ABAB de retirada

**5.** ¿Qué expresión describe un estudio con un factor entre grupos (terapia) y otro intrasujeto (antes y después)?
a) Diseño mixto
b) Métodos mixtos
c) Muestreo mixto

### Soluciones

**1 c.** Va primero lo cuantitativo, y las entrevistas aclaran sus resultados; en el exploratorio el orden es el inverso. **2 b.** Ajustar por el pretest aumenta la precisión; comparar dos valores p intragrupo no contrasta la diferencia entre tratamientos. **3 a.** Un valor extremo posible no se borra ni se reemplaza por sistema. **4 b.** La asignación depende solo de un punto de corte, y el efecto se estima como un salto en él. **5 a.** Combina un factor inter y otro intra; los métodos mixtos integran enfoques cualitativo y cuantitativo.
