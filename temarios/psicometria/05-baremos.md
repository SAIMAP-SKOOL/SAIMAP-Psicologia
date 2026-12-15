# Capítulo 5 · Dar sentido a un resultado: baremos, equivalencias y equidad

Un número suelto no dice nada: 31 puntos pueden ser muchos o pocos según el test, el grupo y la forma aplicada. Este capítulo explica cómo se convierte una puntuación directa en una información interpretable, cuándo son comparables los resultados de dos formas de un test y cómo se comprueba que las preguntas funcionan igual en grupos distintos.

## Unidad 14 · De la puntuación directa a una comparación justa

**Objetivos:** calcular e interpretar percentiles a partir de un baremo; convertir una puntuación en z, T, CI y eneatipo, y distinguir las escalas lineales de las normalizadas; explicar qué exige equiparar dos formas y cómo se fija un punto de corte; diferenciar impacto, funcionamiento diferencial del ítem y sesgo.

### 14.1 Percentiles y baremos

Lucía obtiene 7 puntos en un cuestionario de organización del estudio que va de 0 a 10. ¿Se organiza bien? Con ese dato no se puede saber. La **puntuación directa**, la suma de los puntos obtenidos, carece de significado por sí sola: depende de cuántas preguntas hay y de lo exigentes que son. Para interpretarla hace falta una referencia. En los test referidos a la norma, esa referencia es lo que obtienen otras personas (Unidad 3).

Un **baremo** es la tabla que relaciona cada puntuación directa con una puntuación transformada en un **grupo normativo** definido. El más sencillo usa percentiles. En este libro, el **percentil** de una puntuación es el porcentaje del grupo con puntuación **igual o inferior**:

> Percentil = 100 · (frecuencia acumulada) / N

Este es el baremo del cuestionario de Lucía, obtenido con 200 estudiantes (datos ficticios):

| Puntuación | Personas | Frecuencia acumulada | Percentil |
| --- | --- | --- | --- |
| 10 | 6 | 200 | 100 |
| 9 | 10 | 194 | 97 |
| 8 | 24 | 184 | 92 |
| 7 | 40 | 160 | 80 |
| 6 | 50 | 120 | 60 |
| 5 | 40 | 70 | 35 |
| 4 | 20 | 30 | 15 |
| 3 | 10 | 10 | 5 |

A Lucía le corresponde el percentil 80: el 80 % del grupo obtuvo 7 puntos o menos. Hay otras convenciones, como contar solo a quienes puntúan por debajo, o sumar a estos la mitad de los que empatan. Los resultados cambian algo, sobre todo en test cortos, donde muchas personas comparten puntuación. El manual de cada test debe decir cuál utiliza.

El percentil se entiende sin formación estadística, y por eso es tan útil en los informes. Tiene dos límites:

- **No es un porcentaje de aciertos.** Se puede estar en el percentil 80 con la mitad de las respuestas correctas si el test es difícil.
- **Es una escala ordinal.** Ordena a las personas, pero sus unidades no son iguales. En la tabla, pasar de 5 a 6 puntos supone 25 percentiles; pasar de 9 a 10, solo 3. Por eso los percentiles no se suman ni se promedian sin más.

**La calidad del baremo.** Una comparación vale lo que valga el grupo con el que se compara. Conviene hacerse tres preguntas:

1. **¿Quiénes forman el grupo?** Puede haber normas nacionales, locales, por edad, por sexo o por curso. Lucía, que está en primero, puede ocupar el percentil 80 entre estudiantes de su curso y uno más bajo entre estudiantes de máster. Ninguna de las dos cifras es «la verdadera»: responden a preguntas distintas.
2. **¿Representa a la población?** Una muestra grande reclutada entre voluntarios de una sola ciudad puede ser peor que otra menor y bien seleccionada.
3. **¿Está actualizado?** Las normas envejecen. El aumento del rendimiento medio en los test de inteligencia entre generaciones, o **efecto Flynn**, es el ejemplo más conocido: con un baremo antiguo, una persona puede parecer más capaz de lo que es respecto a sus contemporáneos. Su explicación corresponde a Personalidad.

También existen las **edades y los cursos equivalentes** («lee como un niño de 8 años»). Parecen claros, pero se malinterpretan con facilidad: que una niña de 11 años obtenga la puntuación media de los de 8 no significa que lea, piense o se equivoque como ellos. Para situar a alguien en su grupo son preferibles los percentiles o las puntuaciones típicas.

### 14.2 Escalas típicas y normalizadas

El percentil indica qué porcentaje del grupo queda a la altura de una persona o por debajo, pero no a qué **distancia** de la media está alguien. De eso se encargan las **puntuaciones típicas**, que toman la desviación típica como unidad (véase Fundamentos de Estadística):

> z = (X − X̄) / S

Una z de +1,4 sitúa a la persona 1,4 desviaciones típicas por encima de la media. Como las z tienen signo y decimales, resultan incómodas en un informe. La solución es cambiar la media y la desviación típica por otras más manejables:

| Escala | Media | DT | Fórmula |
| --- | --- | --- | --- |
| T | 50 | 10 | T = 50 + 10z |
| CI | 100 | 15 | CI = 100 + 15z |
| Escalares de Wechsler | 10 | 3 | 10 + 3z |
| Eneatipos | 5 | 2 | 5 + 2z, de 1 a 9 |
| Decatipos | 5,5 | 2 | 5,5 + 2z, de 1 a 10 |

Supongamos un test con media 24 y desviación típica 5, y una persona con 31 puntos. Su z es (31 − 24) / 5 = 1,4. De ahí salen T = 64 y CI = 121. El eneatipo es 5 + 2,8 = 7,8, que se redondea a 8. Son cuatro maneras de expresar la misma posición. Los eneatipos y decatipos se redondean al entero y se truncan en los extremos, así que pierden detalle a cambio de sencillez. En el CI, la desviación típica de 16 que aún aparece en algunos textos pertenece a ediciones antiguas del Stanford-Binet; la quinta usa 15.

![](normal-equivalencias.png)

Figura 14.1. **Una misma posición en cuatro escalas.** Bajo la curva normal se alinean los valores de z, T, CI y percentil. Las distancias son iguales en las tres primeras escalas y desiguales en los percentiles, que se aprietan en el centro y se separan en los extremos. Elaboración propia.

Como muestra la figura 14.1, si la distribución es normal, a cada z le corresponde un percentil:

| z | T | CI | Percentil | Eneatipo |
| --- | --- | --- | --- | --- |
| −2 | 30 | 70 | 2 | 1 |
| −1 | 40 | 85 | 16 | 3 |
| 0 | 50 | 100 | 50 | 5 |
| +1 | 60 | 115 | 84 | 7 |
| +2 | 70 | 130 | 98 | 9 |

De la media a z = +1 hay 34 percentiles; de +1 a +2, solo 14, aunque la distancia es la misma: una desviación típica.

**Lineales y normalizadas.** Las transformaciones anteriores son **lineales**: cambian las unidades, no la **forma** de la distribución. Si los datos eran asimétricos, lo siguen siendo, y la tabla de equivalencias con percentiles deja de servir.

Las puntuaciones **normalizadas** siguen otro camino. Se calcula el percentil real de cada puntuación, se busca la z que deja por debajo ese porcentaje en la curva normal y esa z se pasa a la escala deseada. El resultado es una distribución aproximadamente normal, sea cual sea la de partida. Esto tiene sentido si se supone que el rasgo es normal y que la asimetría procede del test o de la muestra.

La diferencia tiene consecuencias. En un cuestionario de síntomas depresivos, la mayoría puntúa bajo y unos pocos, muy alto. Si la media es 8 y la desviación típica 6, a 12 puntos les corresponde una T lineal de 57. Si esa puntuación ocupa en realidad el percentil 84, su T normalizada es 60. Por tanto, al leer una T hay que comprobar en el manual de qué tipo es.

### 14.3 Formas intercambiables y puntos de corte

Una oposición se celebra en dos turnos con exámenes distintos para evitar filtraciones. Quien hizo el de la tarde obtuvo 26 puntos; quien hizo el de la mañana, 30. Si el examen de la mañana era más fácil, comparar las puntuaciones directas sería injusto.

**Equiparar** es establecer la correspondencia entre las puntuaciones de dos formas de un test para usarlas de manera **intercambiable**. Es un requisito exigente (Dorans y Holland, 2000). Las formas deben:

- medir el **mismo constructo**;
- tener **igual fiabilidad**;
- cumplir la **simetría**: si 26 en X equivale a 32,5 en Y, 32,5 en Y debe equivaler a 26 en X;
- respetar la **equidad**: a la persona evaluada debería darle igual qué forma le toque;
- mostrar **invarianza poblacional**: la correspondencia no depende del grupo con el que se calcula.

La simetría explica por qué la **regresión** no sirve para equiparar: la recta que pronostica Y a partir de X no es la inversa de la que pronostica X a partir de Y. Tampoco es equiparar la **concordancia** entre test de constructos parecidos, ni el **escalamiento vertical**, que enlaza pruebas de distinta dificultad para cursos sucesivos.

**Diseños.** Para separar la dificultad de las formas de la capacidad de los grupos se usan tres diseños:

| Diseño | Quién responde | Precaución |
| --- | --- | --- |
| Un solo grupo | Las mismas personas hacen las dos formas | Contrabalancear el orden, por la práctica y el cansancio |
| Grupos equivalentes | Cada persona recibe una forma al azar | Muestras amplias |
| Grupos no equivalentes con anclaje | Cada grupo hace una forma, con ítems comunes | El anclaje debe ser un test en miniatura |

En el último diseño, los **ítems de anclaje** permiten estimar cuánto difieren los grupos. Deben representar al test completo en **contenido y dificultad**; si solo fueran los más fáciles, la estimación saldría deformada.

**Métodos.** El de la **media** suma una constante. El **lineal** hace corresponder las puntuaciones con la **misma z**:

> Y = Ȳ + S₂ · (X − X̄) / S₁

Aquí S₁ y S₂ son las desviaciones típicas de X e Y. Si la forma X tiene media 20 y desviación típica 8, y la forma Y, media 25 y desviación típica 10, 26 puntos en X equivalen a 25 + 10 · (6 / 8) = 32,5 en Y. El método **equipercentil** hace corresponder las puntuaciones con el **mismo percentil** y es útil cuando las distribuciones tienen formas distintas. También se puede equiparar con la teoría de respuesta al ítem (Unidad 15).

**Puntos de corte.** En los test referidos al criterio hay que decidir desde qué puntuación se considera que alguien domina la materia. Hay dos familias de procedimientos:

- **Basados en los ítems.** Un grupo de expertos juzga cada pregunta. En el método de **Angoff** (1971) estiman la probabilidad de que la acierte una persona con la competencia mínima. Si en cuatro ítems dan 0,90, 0,70, 0,60 y 0,40, el corte para ese bloque es la suma: 2,6 aciertos. Otros métodos son los de Nedelsky (1954), Ebel (1972) y *bookmark*, en el que los ítems se ordenan por dificultad.
- **Basados en las personas.** El método de **grupos contrastados** busca la puntuación que mejor separa a quienes dominan la materia de quienes no. El de **grupo límite** usa la puntuación típica de personas que están justo en la frontera.

Ningún método elimina el **juicio de valor**. Un corte alto en un examen de socorrismo protege a los bañistas, pero suspende a más aspirantes válidos. Lo correcto es documentar quién decidió, cómo y con qué consecuencias.

### 14.4 Equidad entre grupos: impacto, DIF y sesgo

En un test de vocabulario, un grupo obtiene de media cinco puntos más que otro. ¿Está sesgado el test? Con ese dato no se puede responder. Hay que separar tres conceptos:

- **Impacto:** diferencia real entre los grupos en aquello que se mide. Si un grupo ha recibido más horas de clase, es esperable que sepa más.
- **Funcionamiento diferencial del ítem (DIF):** personas con el **mismo nivel** del rasgo, pero de grupos distintos, tienen **distinta probabilidad** de responder de cierta forma al ítem.
- **Sesgo:** DIF cuya causa es **irrelevante** para el constructo.

Un problema de cálculo redactado con términos de vela puede resultar más difícil a quien nunca ha navegado, aunque calcule igual de bien. Si el test mide cálculo, ese DIF apunta a un sesgo. El DIF es un **hallazgo estadístico**; el sesgo exige además una **explicación**, que suelen aportar los expertos en el contenido.

La comparación se hace entre un **grupo de referencia** y un **grupo focal**, el que se quiere proteger de un posible perjuicio. Se distinguen dos tipos de DIF (Mellenbergh, 1982):

- **Uniforme:** el ítem favorece al mismo grupo en todos los niveles del rasgo.
- **No uniforme:** la ventaja cambia con el nivel. Puede favorecer a un grupo entre quienes tienen poco nivel y al otro entre quienes tienen mucho.

![](dif-uniforme-no.png)

Figura 14.2. **DIF uniforme y no uniforme.** A la izquierda, las curvas tienen la misma pendiente y distinta dificultad (b = 0 en el grupo de referencia y 0,6 en el focal): no se cruzan. A la derecha, tienen la misma dificultad y distinta pendiente (a = 1,4 y 0,6): se cruzan en θ = 0. Elaboración propia.

Las curvas de la figura 14.2 representan la probabilidad de acierto según el nivel del rasgo, θ (Unidad 15). En el panel izquierdo, con θ = 0, acierta el 50 % del grupo de referencia y el 27 % del focal. En el derecho, el grupo de referencia va por delante con θ = 1 (0,92 frente a 0,73) y por detrás con θ = −1 (0,08 frente a 0,27).

**Detección.** Todos los métodos comparan a personas **igualadas en nivel**:

| Método | En qué consiste | Qué detecta bien |
| --- | --- | --- |
| Mantel-Haenszel (Holland y Thayer, 1988) | Tabla de grupo por acierto en cada nivel de puntuación | DIF uniforme |
| Regresión logística (Swaminathan y Rogers, 1990) | Efecto del grupo y de la interacción grupo × nivel | Uniforme y no uniforme |
| Comparación de curvas (TRI) | Compara los parámetros o las curvas de los grupos | Uniforme y no uniforme |

En Mantel-Haenszel se calcula una razón de ventajas común, α (no es el alfa de Cronbach):

> α = Σ(A · D / N) / Σ(B · C / N)

A y B son los aciertos y errores del grupo de referencia; C y D, los del focal. Supongamos dos niveles con 50 personas por grupo. En el nivel bajo, 30 aciertos y 20 errores frente a 20 y 30; en el alto, 40 y 10 frente a 30 y 20. Entonces α = (9 + 8) / (4 + 3) = 2,43. Un valor de 1 indica ausencia de DIF; por encima de 1, el ítem perjudica al grupo focal. Para valorar el tamaño se usa ΔMH = −2,35 · ln α, que aquí vale −2,09. Según la regla del Educational Testing Service, que tiene en cuenta también la significación, por debajo de 1 en valor absoluto el DIF es despreciable (A); entre 1 y 1,5, moderado (B), y desde 1,5, grande (C).

Si el total del test incluye ítems con DIF, el criterio para igualar está contaminado. La **purificación** consiste en excluirlos de ese total y repetir el análisis. La equidad del test en su conjunto se estudia también con la invarianza (Unidad 13).

### Ejemplo resuelto

Una prueba de memoria de 16 palabras se aplica a 50 personas (datos ficticios). Se quiere interpretar el resultado de Andrés, que recordó 14, y compararlo con la forma B de la prueba, que en un grupo equivalente tiene media 14 y desviación típica 1,8.

| Palabras | 10 | 11 | 12 | 13 | 14 | 15 | 16 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Personas | 4 | 8 | 12 | 14 | 6 | 4 | 2 |

**1. Percentil.** Obtuvieron 14 o menos 4 + 8 + 12 + 14 + 6 = 44 personas.

> Percentil = 100 · 44 / 50 = 88

**2. Media y desviación típica.** La suma de puntuaciones es 630, así que la media es 630 / 50 = 12,6. La suma de las desviaciones al cuadrado es 112.

> S = √(112 / 50) = √2,24 = 1,50

**3. Puntuación típica y T lineal.** Con todos los decimales de S:

> z = (14 − 12,6) / 1,497 = 0,94

> T = 50 + 10 · 0,94 = 59,4, que se redondea a 59

**4. T normalizada.** En la curva normal, la z que deja por debajo el 88 % es 1,17.

> T normalizada = 50 + 10 · 1,17 = 61,7, que se redondea a 62

Las dos T no coinciden porque la distribución observada no es exactamente normal y porque, con tan pocas puntuaciones posibles, hay muchos empates.

**5. Eneatipo.** A partir de la z lineal, 5 + 2 · 0,94 = 6,9; a partir de la normalizada, 5 + 2 · 1,17 = 7,3. En ambos casos, eneatipo 7.

**6. Equivalencia en la forma B.** Por el método lineal, se busca la puntuación con la misma z:

> Y = 14 + 1,8 · 0,94 = 15,7

**7. Interpretación.** Andrés recuerda más que la media de su grupo: 14 palabras en la forma A equivalen a unas 16 en la forma B, que es más fácil. Para un informe real, un baremo de 50 personas sería muy escaso, y faltaría el intervalo de confianza (Unidad 9).

### Consenso y debate

**Consenso:** una puntuación directa solo se interpreta con una referencia: un grupo normativo adecuado y actual o un criterio. Los percentiles son ordinales; las escalas lineales conservan la forma de la distribución y las normalizadas la cambian. Equiparar exige formas que midan lo mismo con igual fiabilidad. El DIF no equivale a sesgo: es un indicio estadístico que hay que explicar.

**Debate:** cuándo está justificado normalizar, porque supone que el rasgo es normal en la población; qué método es preferible para fijar puntos de corte, pues cada uno puede llevar a un resultado distinto y todos incluyen un juicio de valor; y qué hacer con un ítem con DIF cuya causa no se conoce: eliminarlo puede mejorar la equidad, pero también empobrecer el contenido.

### Mito frecuente

**Mito:** «Si un grupo obtiene una media más baja que otro, el test está sesgado».

**Realidad:** una diferencia de medias puede reflejar una diferencia real en lo que se mide (impacto). Para hablar de funcionamiento diferencial hay que comparar a personas con el mismo nivel del rasgo, como hace el método de Mantel-Haenszel (Holland y Thayer, 1988), y para hablar de sesgo hay que mostrar además que la causa es ajena al constructo. Lo contrario también es cierto: dos grupos con medias iguales no garantizan que todos los ítems sean equitativos. Otro error habitual es creer que normalizar las puntuaciones arregla un mal test: cambia la forma de la distribución, pero no crea fiabilidad ni validez.

### Conceptos clave

| Concepto | Definición |
| --- | --- |
| Baremo | Tabla que relaciona puntuaciones directas y transformadas en un grupo normativo definido |
| Percentil | Porcentaje del grupo con puntuación igual o inferior; escala ordinal |
| Puntuación típica lineal | Distancia a la media en desviaciones típicas; conserva la forma de la distribución |
| Puntuación normalizada | Puntuación obtenida al pasar el percentil a la z de la curva normal; cambia la forma |
| Equiparación | Correspondencia que hace intercambiables las puntuaciones de dos formas de un test |
| Ítems de anclaje | Ítems comunes a dos formas, representativos del test en contenido y dificultad |
| DIF | Distinta probabilidad de respuesta en personas de igual nivel y distinto grupo |
| Impacto | Diferencia real entre grupos en el rasgo medido |

### Clave PIR

**Prioridad alta.** El DIF y su detección con Mantel-Haenszel se preguntan con frecuencia; la equiparación, el test de anclaje y la transformación de puntuaciones tienen prioridad media. Conviene memorizar las equivalencias entre z, T, CI y percentil para z de −2 a +2. Trampas típicas: confundir DIF con impacto o con sesgo, decir que el DIF uniforme produce curvas que se cruzan, leer el percentil como porcentaje de aciertos y creer que una transformación lineal normaliza la distribución.

### Autoevaluación

**1.** Una persona está en el percentil 80 de un test de razonamiento. Esto significa que…
a) ha acertado el 80 % de las preguntas del test
b) supera en un 80 % la media de su grupo
c) el 80 % de su grupo obtuvo su puntuación o menos

**2.** En un test con media 40 y desviación típica 8, ¿qué puntuación T lineal corresponde a 52 puntos?
a) 65
b) 62
c) 115

**3.** ¿Qué transformación modifica la forma de una distribución asimétrica?
a) Pasar las puntuaciones directas a z
b) Calcular puntuaciones T normalizadas
c) Pasar las puntuaciones z a escala CI

**4.** La forma X tiene media 30 y desviación típica 5; la forma Y, media 50 y desviación típica 10. Con el método lineal, 34 puntos en X equivalen en Y a…
a) 58 puntos
b) 54 puntos
c) 68 puntos

**5.** Con igual nivel del rasgo, un ítem favorece al grupo de referencia en los niveles altos y al focal en los bajos. Se trata de…
a) impacto entre los grupos
b) DIF uniforme
c) DIF no uniforme

### Soluciones

**1 c.** El percentil indica la posición en el grupo normativo, no los aciertos. **2 a.** z = (52 − 40) / 8 = 1,5 y T = 50 + 10 · 1,5 = 65; 115 resulta de usar por error la media 100 de la escala CI. **3 b.** Las z, T y CI lineales solo cambian la media y la desviación típica. **4 a.** z = 4 / 5 = 0,8, y 50 + 10 · 0,8 = 58. **5 c.** La ventaja cambia de signo según el nivel, así que las curvas se cruzan; el impacto es una diferencia real en el rasgo, no una diferencia a igual nivel.
