# Capítulo 2 · Aislar la causa: control y validez

Ver que dos cosas cambian juntas es fácil; saber si una produce la otra exige diseñar bien la comparación. Este capítulo explica qué significa causar, qué técnicas permiten descartar explicaciones rivales y cómo juzgar hasta dónde llega la conclusión de un estudio.

## Unidad 4 · Qué significa causar

**Objetivos:** aplicar las tres condiciones clásicas de la causalidad y la idea de contrafáctico; distinguir confundidos, mediadores y colisionadores y decidir por cuáles ajustar; separar la varianza primaria, la secundaria y la de error; aplicar el principio MAX-MIN-CON al planificar un estudio.

### 4.1 Tres condiciones y un contrafáctico

Una academia observa que quienes usan sus fichas de repaso sacan mejores notas. ¿Las fichas mejoran la nota o las compran quienes ya estudiaban más? Para afirmar que una variable **causa** otra se piden tres condiciones clásicas:

1. **Precedencia temporal.** La causa ocurre antes que el efecto. Si las fichas se compraron después del examen, no pudieron influir en él.
2. **Covariación.** Causa y efecto varían juntos: al cambiar una, cambia la otra, al menos en promedio.
3. **No espuriedad.** Se han descartado las explicaciones alternativas razonables. Una relación es **espuria** cuando se debe a otra variable que influye en las dos.

Las dos primeras suelen ser fáciles de comprobar. La tercera es la difícil y ocupa el resto del capítulo. La estadística informa sobre la covariación, pero ni la precedencia ni la no espuriedad salen de un valor p: dependen sobre todo del diseño.

**El contrafáctico.** Preguntar si las fichas ayudaron a Lucía equivale a preguntar qué nota habría sacado ella, en ese mismo examen, sin usarlas. Ese resultado que no llegó a ocurrir se llama **contrafáctico**. El efecto causal es la diferencia entre lo que pasó y lo que habría pasado. El problema es que nunca se observan las dos cosas en la misma persona y en el mismo momento.

La investigación lo resuelve de forma indirecta: busca un **grupo de control** que aproxime lo que le habría ocurrido al grupo tratado sin el tratamiento. Cuanto más se parezcan ambos grupos en todo lo demás, mejor será la aproximación. Por eso lo que se estima casi siempre es un **efecto medio**, no el efecto en cada individuo.

**Causas probables y múltiples.** En psicología las causas rara vez son necesarias o suficientes. Dormir poco aumenta la probabilidad de cometer errores, pero no todo el que duerme poco los comete, y hay errores por otros motivos. Que exista un caso contrario no refuta una causa **probabilística**.

**¿Y cuando no se puede experimentar?** Nadie puede asignar al azar a las personas a fumar durante décadas. Aun así, la relación entre tabaco y cáncer de pulmón es el caso clásico de conclusión causal apoyada en datos observacionales (Doll y Hill, 1950). Hill (1965) propuso nueve aspectos que conviene considerar en estos casos: fuerza de la asociación, consistencia, especificidad, temporalidad, gradiente (a más exposición, más efecto), plausibilidad, coherencia, evidencia experimental y analogía.

No forman una lista de aprobado. Son puntos de vista para valorar la evidencia, y **solo la temporalidad es imprescindible**. Una asociación débil puede ser causal, y una fuerte puede deberse a una tercera variable.

La correlación, por tanto, no basta para afirmar causalidad, pero tampoco carece de valor. Combinada con un buen diseño, un orden temporal claro y supuestos explícitos, puede aportar evidencia causal. Los diseños de los capítulos 4, 5 y 6 difieren sobre todo en lo bien que resuelven la tercera condición.

### 4.2 Confundidos, mediadores y colisionadores

Cuando una tercera variable se relaciona con la VI y la VD, la reacción habitual es «controlarla». A veces es lo correcto y a veces estropea el resultado. Depende del papel que desempeñe, y ese papel se dibuja con flechas en un **grafo causal** o **DAG** (grafo acíclico dirigido): cada flecha va de una causa a su efecto.

![](dag-tres-papeles.png)

Figura 4.1. **Tres papeles de una tercera variable.** El confundido causa X e Y, y conviene ajustar por él; el mediador está en el camino de X a Y, y no se ajusta si interesa el efecto total; el colisionador es efecto de ambas, y no se ajusta. Esquema. Elaboración propia.

Como muestra la figura 4.1, hay tres estructuras básicas:

- **Confundido** (`X ← C → Y`). C influye en ambas y crea una asociación que no es causal. En un experimento mal planificado basta con que C vaya unida a la condición, aunque no la cause. Ejemplo: los días de calor (C) aumentan la venta de helados (X) y los baños con riesgo (Y). Hay que **ajustar** por C.
- **Mediador** (`X → M → Y`). M forma parte del mecanismo. El ejercicio (X) mejora el sueño (M), y el sueño mejora el ánimo (Y). Si se iguala el sueño, se borra parte del efecto que se quería estudiar. **No se ajusta** si interesa el efecto total.
- **Colisionador** (`X → K ← Y`). K es un efecto común de las dos. Ajustar por K, o estudiar solo a quienes tienen cierto valor en K, **crea** una asociación falsa (Elwert y Winship, 2014).

El colisionador es el menos intuitivo. Supongamos que una beca se concede por talento **o** por esfuerzo, y que en la población ambos rasgos son independientes. Entre los becados, quien tiene poco talento tuvo que esforzarse mucho; si no, no estaría ahí. Al mirar solo a los becados, talento y esfuerzo pueden correlacionar negativamente, aunque ninguno influya en el otro. Participar en un estudio o abandonarlo puede actuar también como colisionador (Munafò et al., 2018).

**La paradoja de Simpson.** Una relación puede invertirse al separar los datos por subgrupos (Kievit et al., 2013). En este ejemplo ficticio, un instituto compara los aprobados con y sin tutorías:

| Nivel previo | Con tutoría | Sin tutoría |
| --- | --- | --- |
| Bajo | 48 de 80 (60 %) | 10 de 20 (50 %) |
| Alto | 18 de 20 (90 %) | 68 de 80 (85 %) |
| Total | 66 de 100 (66 %) | 78 de 100 (78 %) |

En el total, la tutoría parece perjudicar. Dentro de cada nivel, quienes la reciben aprueban más. La explicación es que a tutoría van sobre todo estudiantes con nivel bajo: el nivel previo es un confundido, y aquí conviene leer la tabla por niveles. Si la variable fuera un mediador, la lectura adecuada para el efecto total sería la otra. **Los números no dicen qué tabla usar; lo dice la estructura causal.**

La regla práctica es dibujar el grafo antes de recoger los datos y justificar cada variable de control. Como norma prudente, se evita ajustar por lo que ocurre **después** del tratamiento, porque puede ser un mediador o un colisionador.

### 4.3 De dónde sale la variabilidad

En cualquier estudio las puntuaciones de la VD varían. Investigar consiste, en buena parte, en averiguar por qué. Esa **varianza total** se reparte entre tres fuentes:

| Fuente | Procede de | Tipo |
| --- | --- | --- |
| **Varianza sistemática primaria** | la VI | sistemática, buscada |
| **Varianza sistemática secundaria** | variables extrañas que covarían con la VI y sesgos | sistemática, no deseada |
| **Varianza de error** | diferencias individuales, medida imprecisa, fluctuaciones | aleatoria |

La distinción decisiva es entre **sistemático** y **aleatorio**. Lo sistemático empuja las puntuaciones de una condición siempre en la misma dirección. Lo aleatorio las dispersa en ambos sentidos. La varianza secundaria **sesga** la comparación, es decir, la desplaza; la de error la vuelve **imprecisa**, es decir, la enturbia.

**Un ejemplo con números** (datos ficticios). Ocho estudiantes memorizan una lista de palabras. Cuatro se autoevalúan mientras estudian y recuerdan 8, 7, 9 y 8 palabras (media 8). Los otros cuatro releen y recuerdan 5, 6, 4 y 5 (media 5). La media general es 6,5.

- La suma de cuadrados **total** es 22.
- La parte debida a la diferencia **entre** los grupos es 8 × 1,5² = 18.
- La parte **dentro** de los grupos, lo que se apartan las personas de la media de su grupo, es 2 + 2 = 4.

El 82 % de la variabilidad (18 de 22) se asocia con la diferencia entre grupos. ¿Se debe a la técnica de estudio? Los cálculos no lo aclaran. Si quienes se autoevaluaron estudiaron por la mañana y los demás por la noche, esos 18 puntos mezclan la técnica y la hora.

De ahí una precisión importante. La variabilidad **entre grupos** no equivale sin más a varianza primaria: contiene el efecto de la VI, el de cualquier variable confundida con ella y una parte de error, porque dos grupos formados al azar casi nunca dan medias idénticas. La variabilidad **dentro de los grupos** sirve para estimar el error. El análisis de varianza, que se estudia en Estadística Aplicada, compara ambas cantidades, pero no puede separar el efecto de la VI del de una variable confundida. Solo lo hace el diseño.

**De variable extraña a confundida.** Una variable extraña puede acabar en un sitio o en otro según cómo se organice el estudio. Si la hora varía entre los participantes sin relación con la técnica, añade ruido y aumenta el error. Si va unida a la técnica, genera varianza secundaria. La misma variable, con distinto reparto, plantea dos problemas distintos. Toda variable confundida es extraña, pero no toda extraña llega a ser confundida.

También por eso aumentar la muestra no lo arregla todo. Con más participantes, el error aleatorio pesa menos y la media se estima con más precisión. El sesgo permanece igual: con mil estudiantes repartidos del mismo modo entre mañana y noche, se obtendría una estimación muy precisa de una comparación equivocada.

### 4.4 Maximizar, minimizar y controlar

De las tres fuentes de variación se deriva el principio **MAX-MIN-CON**, formulado por Kerlinger: maximizar la varianza primaria, minimizar la de error y controlar la secundaria.

![m](max-min-con.png)

Figura 4.2. **El principio MAX-MIN-CON.** Cada bloque corresponde a una fuente de varianza y a lo que se hace con ella: maximizar la primaria, minimizar la de error y controlar la secundaria, con un ejemplo de acción en cada caso. Esquema. Elaboración propia.

Como resume la figura 4.2, cada objetivo pide acciones distintas.

**Maximizar la varianza primaria.** Se trata de dar al efecto de la VI la oportunidad de verse. Para estudiar cómo afecta la falta de sueño a la atención, comparar 8 horas con 7 horas y 45 minutos casi garantiza no encontrar nada; comparar 8 con 5 es más informativo. Los niveles deben estar **bien separados**, dentro de lo ético y lo realista.

El número de niveles también importa. Con **dos** niveles se puede detectar una diferencia, pero no saber qué forma tiene la relación: por dos puntos pasan una recta y muchas curvas. Con **tres** ya se puede detectar curvatura, y con más se describe mejor la forma. Quien estudie la activación y el rendimiento solo con los niveles bajo y alto podría no ver que el mejor resultado está en el medio.

Conviene además hacer una **comprobación de la manipulación** (*manipulation check*): verificar que la VI produjo el estado previsto. Si se pretendía inducir estrés, hay que medir si las personas se sintieron estresadas. Esta comprobación no sustituye al análisis de la VD.

**Minimizar la varianza de error.** Las vías principales son tres:

- medidas fiables, aplicadas por personal entrenado y con instrucciones claras;
- un procedimiento **estandarizado**, igual para todos;
- participantes más homogéneos, o un diseño que separe las diferencias individuales, como los bloques (Unidad 5) o las medidas repetidas (Unidad 10).

Reducir el error aumenta la **potencia**, la probabilidad de detectar un efecto que existe. Aumentar la muestra persigue el mismo fin por otro camino: mejora la precisión de las medias, aunque no hace más parecidas a las personas.

**Controlar la varianza secundaria.** Aquí el objetivo no es reducir la variación sin más, sino impedir que se alinee con la VI. Se puede eliminar la variable extraña, mantenerla constante, repartirla al azar, equilibrarla o ajustarla estadísticamente. La Unidad 5 desarrolla estas técnicas.

**Un plan completo.** Un equipo quiere saber si pasear por un parque reduce la tensión antes de un examen. *Maximiza* al comparar 40 minutos de paseo con 40 minutos sentados en un aula. *Minimiza* al usar un cuestionario validado y las mismas instrucciones grabadas. *Controla* al asignar al azar y citar a todos a la misma hora. Queda un problema: el paseo combina naturaleza y ejercicio. Si interesa la naturaleza, hace falta otra condición, como pasear por un recorrido urbano.

Los tres objetivos pueden chocar. Una muestra muy homogénea reduce el error, pero limita a quién se aplican los resultados. Diseñar es elegir estos equilibrios a la vista de la pregunta.

### Consenso y debate

**Consenso:** la causalidad exige precedencia temporal, covariación y descartar alternativas. El efecto causal es una comparación con lo que habría ocurrido sin la causa. Controlar por más variables no siempre es controlar mejor: ajustar por un colisionador crea asociaciones falsas (Elwert y Winship, 2014).

**Debate:** cómo hablar de causas sin experimento. Hernán (2018) y Grosz et al. (2020) defienden declarar la pregunta causal y sus supuestos en lugar de esconderla tras expresiones como «se asocia con». La postura prudente sigue evitando la afirmación causal cuando esos supuestos no se sostienen.

### Mito frecuente

**Mito:** «Cuantas más variables se controlen en el análisis, más fiable será la conclusión causal».

**Realidad:** depende del papel de cada variable. Ajustar por un confundido reduce el sesgo; ajustar por un mediador elimina parte del efecto total, y hacerlo por un colisionador introduce un sesgo que no existía (Elwert y Winship, 2014). Incluso la selección de participantes y los abandonos pueden producirlo (Munafò et al., 2018). Las variables de control se eligen por razones causales, no por acumulación.

### Conceptos clave

| Concepto | Definición |
| --- | --- |
| Contrafáctico | Lo que le habría ocurrido a la misma persona sin el tratamiento; no se observa |
| Relación espuria | Asociación entre dos variables que se debe a otra que influye en ambas |
| Confundido | Causa común de X e Y; conviene ajustar por él |
| Mediador | Variable situada en el camino causal entre X e Y |
| Colisionador | Efecto común de X e Y; ajustar por él crea una asociación falsa |
| Varianza primaria | Variación sistemática de la VD debida a la VI |
| Varianza secundaria | Variación sistemática de la VD debida a confundidos y sesgos |
| Varianza de error | Variación aleatoria de la VD, no asociada de forma sistemática a la VI |

### Clave PIR

**Prioridad alta.** Se preguntan el objetivo del método experimental (establecer relaciones causales), las condiciones de la causalidad y qué se hace con cada tipo de varianza. La trampa típica es llamar aleatoria a la varianza secundaria: es **sistemática**, y la aleatoria es la de error. Otra consiste en intercambiar los verbos: se maximiza la primaria, se minimiza la de error y se controla la secundaria. También conviene no confundir una variable mediadora con una confundida.

### Autoevaluación

**1.** ¿Cuál de los nueve aspectos de Hill (1965) se considera imprescindible para hablar de causa?
a) La fuerza de la asociación
b) La especificidad del efecto
c) La temporalidad

**2.** El ejercicio mejora el sueño y el sueño mejora el ánimo. Si interesa el efecto total del ejercicio sobre el ánimo, el sueño…
a) no debe ajustarse, porque es un mediador
b) debe ajustarse, porque es un confundido
c) debe ajustarse, porque es un colisionador

**3.** Todos los participantes del grupo tratado se evalúan por la mañana, y los del control, por la tarde. La hora genera sobre todo…
a) varianza de error
b) varianza sistemática secundaria
c) varianza sistemática primaria

**4.** Un estudio compara solo dos dosis de práctica, 1 y 5 horas. Sobre la forma de la relación entre práctica y rendimiento…
a) se puede concluir que es lineal
b) se puede concluir que es curvilínea
c) no se puede concluir nada seguro

**5.** Usar un instrumento más fiable para medir la VD contribuye, ante todo, a…
a) minimizar la varianza de error
b) maximizar la varianza secundaria
c) eliminar las variables confundidas

### Soluciones

**1 c.** Los demás aspectos orientan el juicio, pero la causa debe preceder siempre al efecto. **2 a.** El sueño está en el camino causal; igualarlo borraría parte del efecto total. **3 b.** La hora cambia a la vez que la VI y empuja siempre en la misma dirección. **4 c.** Por dos puntos pasan una recta y muchas curvas; hacen falta al menos tres niveles para detectar curvatura. **5 a.** La fiabilidad reduce la variación aleatoria, pero no separa la VI de un confundido.

## Unidad 5 · Caja de herramientas del control

**Objetivos:** elegir la técnica de control adecuada para cada variable extraña; diferenciar aleatorización, bloqueo y emparejamiento; explicar qué controlan el ciego y la ocultación de la secuencia; valorar qué puede y qué no puede corregir el control estadístico.

### 5.1 Eliminar y mantener constante

Las variables extrañas proceden de cuatro lugares: las **personas** (edad, experiencia, motivación), el **ambiente** (ruido, luz, hora), el **procedimiento** (instrucciones, orden de las tareas) y el **experimentador** (trato, expectativas). Cada origen admite técnicas distintas. Las más directas actúan antes de que la variable pueda influir.

**Eliminación.** Se suprime la variable: se silencian los móviles, se usa una sala insonorizada, se evita que entre gente durante la tarea. Funciona con variables **ambientales** que pueden reducirse a cero. No sirve con las que forman parte de las personas, porque nadie carece de edad o de historia escolar.

**Constancia.** Si la variable no se puede quitar, se mantiene en el **mismo valor para todos**: la misma sala, la misma hora, el mismo ordenador, las mismas instrucciones. También puede aplicarse a las personas, por ejemplo al estudiar solo a alumnado de primer curso. Una variable que no varía no puede explicar las diferencias entre condiciones.

La forma más útil de constancia es la **estandarización**: un protocolo escrito que fija qué se dice, en qué orden, con qué materiales y cómo se responde a las dudas. Las instrucciones grabadas evitan que el tono cambie de un grupo a otro. Un **estudio piloto** con pocas personas permite descubrir si alguna instrucción se entiende mal antes de empezar.

**El precio de la constancia.** Fijar un valor limita a quién y a qué se aplican los resultados. Si un estudio sobre concentración se hace solo a las nueve de la mañana, no se sabe si el efecto es igual a las diez de la noche. Controla bien, pero **reduce la información para generalizar**.

**Sistematización.** Cuando la variable extraña es interesante por sí misma, se puede hacer lo contrario: dejar que varíe de forma planificada e incorporarla como **un factor más** del diseño. En el ejemplo, se estudiaría la técnica de concentración por la mañana y por la noche. Así se controla la hora y, además, se averigua si el efecto depende de ella. El coste es necesitar más participantes y un análisis más complejo (Unidad 11).

| Situación | Técnica razonable | Por qué |
| --- | --- | --- |
| Obras junto a la sala | Eliminación | el ruido es ambiental y evitable |
| Dos evaluadoras con estilos distintos | Constancia o estandarización | el mismo trato en las dos condiciones |
| Interesa si el efecto cambia con la edad | Sistematización | la edad se convierte en factor |
| Muchas diferencias personales desconocidas | Aleatorización | no se pueden eliminar ni fijar todas |

Un error frecuente es mantener constante una variable **dentro** de cada grupo, pero con un valor distinto en cada uno. Si Marta aplica siempre el tratamiento y Javier se ocupa siempre del control, cada grupo tiene un trato uniforme, pero el evaluador queda confundido con la VI. La constancia que controla es la que se mantiene **entre condiciones**. Si hacen falta dos evaluadores, ambos deben atender a las dos condiciones en proporciones parecidas.

La última fila de la tabla señala el límite de estas técnicas. Solo actúan sobre variables **conocidas**, y la lista de lo que diferencia a las personas no se acaba nunca. Para lo desconocido hace falta el azar.

### 5.2 Sortear, bloquear y emparejar

En los diseños que comparan grupos, la mayor amenaza son las **variables de sujeto**. Tres técnicas las reparten antes de aplicar el tratamiento.

**Aleatorización.** Cada participante se asigna a una condición por un procedimiento de azar real, como una secuencia generada por ordenador. Asignar por orden de llegada o por el día de la semana no lo es. Su gran ventaja es que reparte tanto lo **conocido como lo desconocido**. Su límite es que equilibra **en expectativa**, no en cada muestra concreta. Ronald A. Fisher la convirtió en una pieza central del diseño de experimentos en las décadas de 1920 y 1930.

![xs](wm-fisher.jpg)

Figura 5.1. **Ronald A. Fisher en 1913.** Estadístico y genetista británico. Defendió la aleatorización, la repetición y los bloques como bases del diseño experimental. Fuente: autor desconocido, Wikimedia Commons, dominio público.

Un cálculo lo ilustra. Con ocho personas, cuatro muy ansiosas y cuatro tranquilas, repartidas al azar en dos grupos de cuatro, la probabilidad de un reparto de 3 a 1 o peor es del 49 %. Con ochenta personas, cuarenta de cada tipo, un desequilibrio de esa proporción es muy improbable.

Hay variantes: **simple**; por **bloques permutados**, que mantiene tamaños parecidos; **estratificada**, separada por una característica, y **por grupos**, cuando se sortean aulas o centros enteros. Además debe **ocultarse la secuencia**: quien incluye a los participantes no puede saber qué condición toca a continuación. Si lo supiera, podría reservar el tratamiento para quien cree que lo aprovechará.

**Bloqueo.** Se mide antes una variable relacionada con la VD, se forman **bloques** de personas parecidas y se sortea **dentro de cada bloque**.

![m](bloques-aleatorios.png)

Figura 5.2. **Asignación aleatoria dentro de bloques.** Doce personas se agrupan en tres bloques de cuatro según su ansiedad (baja, media o alta). En cada bloque, el azar asigna dos a tratamiento y dos a control, de modo que la ansiedad queda equilibrada. Esquema. Elaboración propia.

En la figura 5.2, la ansiedad no puede confundirse con el tratamiento: cada condición recibe el mismo número de personas de cada nivel. Además, el análisis puede separar la variación debida a la ansiedad y reducir así el error. Solo compensa si la variable de bloqueo se relaciona de verdad con la VD.

**Emparejamiento.** Lleva el bloqueo al extremo: se forman parejas muy parecidas y cada miembro va a una condición. Es útil con **muestras pequeñas**, pero se pierden los casos sin pareja.

Lo que marca la diferencia es el azar:

- Emparejar y después **sortear** dentro de cada pareja es un **experimento**.
- Emparejar personas de **grupos ya formados** sigue siendo un estudio sin asignación aleatoria: iguala lo medido, no lo demás.

El segundo caso esconde una trampa. Supongamos que un colegio tiene una media de 100 en una prueba y otro de 80, con una correlación test-retest de 0,80 en ambos. Se emparejan alumnos que obtienen 90. Sin intervención alguna, la segunda puntuación esperada es 92 en el primer colegio y 88 en el segundo, porque cada uno regresa hacia **su** media. Aparece una diferencia de 4 puntos que nadie ha provocado: es una **regresión a la media diferencial** (apartado 6.2).

**La misma persona como control.** Otra solución es que cada participante pase por todas las condiciones. Controla las diferencias individuales estables, pero introduce efectos de **orden** y **arrastre**. El **contrabalanceo** reparte el orden, aunque no elimina un arrastre asimétrico. Se estudia en la Unidad 10.

### 5.3 Expectativas y ciegos

Las personas que participan en un estudio piensan, adivinan y quieren quedar bien. Quienes lo dirigen desean que su hipótesis se cumpla. Nada de esto supone mala fe, pero puede producir diferencias que no se deben al componente estudiado.

**Expectativas del participante.**

- Las **características de la demanda** (Orne, 1962) son las pistas que permiten intuir qué se espera. Un cuestionario de ánimo justo antes y justo después de un vídeo alegre es una pista bastante clara.
- Un **placebo** carece del componente activo específico que se evalúa. No significa que no produzca ningún cambio: la atención, el contacto y la esperanza siguen presentes.
- El **efecto nocebo** es una respuesta adversa provocada por las expectativas, como sentir un malestar sobre el que se ha advertido.

**Expectativas del experimentador.** En el estudio clásico de Rosenthal y Fode (1963), se dijo a estudiantes que sus ratas eran «listas» o «torpes». El rendimiento registrado siguió la etiqueta, aunque los animales no diferían por selección previa. Es el **efecto del experimentador** o efecto Rosenthal. Un trabajo posterior apunta en la misma línea: Doyen et al. (2012) no replicaron un conocido efecto de *priming* de vejez al cronometrar de forma automática, y sí lo hallaron cuando los experimentadores lo esperaban.

**El ciego.** Consiste en ocultar la **condición asignada** a quien podría influir en el resultado:

| Tipo | Quién suele desconocer la condición |
| --- | --- |
| Simple ciego | el participante |
| Doble ciego | el participante y quien aplica o evalúa |
| Triple ciego | además, quien analiza los datos o supervisa |

Como las etiquetas se usan de forma variable, lo correcto es escribir **quién** estaba cegado. Dos confusiones habituales:

- **Cegar no es ocultar el objetivo del estudio.** Una persona puede saber que se evalúa un fármaco para el insomnio y desconocer si toma el fármaco o el placebo.
- **Cegar no es ocultar la secuencia.** La ocultación actúa **antes** de asignar y evita sesgos de selección. El ciego actúa **después** y evita sesgos de trato, respuesta o medida. Se puede ocultar la secuencia en un estudio donde cegar es imposible.

En psicoterapia, quien aplica una terapia sabe cuál aplica. Aun así, se puede cegar a **quien evalúa** los resultados, medir las expectativas de los participantes y elegir un control activo creíble (Unidad 9). También ayudan las instrucciones grabadas y el registro automático.

**Cuánto influye todo esto** es menos claro de lo que suele contarse. El **efecto Hawthorne**, la idea de que saberse observado basta para rendir más, se apoya en una leyenda: Levitt y List (2011) recuperaron datos originales de iluminación de aquella fábrica y, como mucho, hallaron indicios débiles. McCambridge et al. (2014) revisaron 19 estudios y concluyeron que participar en una investigación sí puede influir, pero que no hay un único efecto de tamaño conocido. La prudencia aconseja controlar las expectativas, no dar por hecho que lo explican todo.

![m](wm-hawthorne.jpg)

Figura 5.3. **La fábrica Hawthorne en 1925.** En esta planta de la Western Electric, cerca de Chicago, se hicieron los estudios que dieron nombre al efecto Hawthorne. Fuente: Western Electric Company, Wikimedia Commons, dominio público.

### 5.4 Ajustar con estadística

A veces una variable extraña no se puede eliminar, fijar ni repartir. Si al menos se ha **medido**, el **control estadístico** estima cómo sería la relación entre VI y VD a igualdad de esa variable, llamada **covariable**.

**Correlación parcial y semiparcial.** Un estudio ficticio halla r = 0,50 entre horas de lectura (X) y vocabulario (Y). La edad (C) correlaciona 0,60 con ambas.

- La correlación **parcial** quita la influencia de C **tanto de X como de Y**. Aquí da 0,22.
- La **semiparcial** la quita **solo de una** de ellas. Si se quita de X, da 0,18.

Gran parte de la relación inicial se debía a que los niños mayores leen más y saben más palabras. La **regresión múltiple** extiende esta idea a varios predictores.

**ANCOVA.** El análisis de covarianza compara las medias de varios grupos ajustadas por una covariable. Su uso tiene dos caras, según cómo se hayan formado los grupos:

- **En un ensayo aleatorizado**, ajustar el postest por el pretest **aumenta la precisión** (Vickers y Altman, 2001). Los grupos ya son comparables en expectativa; la covariable reduce el error.
- **En grupos preexistentes**, la ANCOVA **no los iguala** (Miller y Chapman, 2001). Si se comparan personas con y sin depresión y se «ajusta» la ansiedad, se describe a grupos que no existen, porque la ansiedad forma parte de aquello que los distingue.

La ANCOVA supone una relación lineal entre covariable y VD, pendientes similares en los grupos y que el tratamiento no haya afectado a la covariable. Por eso la covariable se mide **antes** del tratamiento. Los detalles del cálculo están en Estadística Aplicada.

**Los límites del ajuste.** Son tres:

1. **No corrige lo que no se ha medido.** El azar reparte también lo desconocido; la estadística, no.
2. **Corrige a medias lo que se mide mal.** Un cuestionario poco fiable de nivel económico deja parte de su influencia sin ajustar. Se habla de confusión **residual**.
3. **Puede empeorar el resultado** si la variable es un mediador o un colisionador (Unidad 4).

Tampoco conviene partir una covariable continua por la mediana para crear los grupos «alto» y «bajo»: se pierde información y casi nunca se justifica (MacCallum et al., 2002).

**Decidir antes.** Las covariables deben fijarse antes de ver los resultados, por su relación esperada con la VD. Probar muchas combinaciones y quedarse con la que funciona es una práctica dudosa (apartado 3.4).

En suma, las técnicas se combinan. Un estudio sobre tutorías entre iguales podría eliminar interrupciones, usar el mismo material, bloquear por nota previa, sortear dentro de cada bloque, cegar a quien corrige y ajustar por la nota inicial exacta. El orden importa: el diseño va primero y el ajuste afina lo que queda. Un análisis sofisticado rara vez rescata una comparación mal planteada.

### Consenso y debate

**Consenso:** la asignación aleatoria es la mejor defensa contra los confundidos, conocidos o no, aunque equilibra en expectativa y no en cada muestra. No es un detalle menor: Shadish y Ragsdale (1996) compararon 64 estudios aleatorizados y 36 no aleatorizados de terapia marital y familiar, y no obtuvieron el mismo resultado medio. La ANCOVA mejora la precisión de un ensayo, pero no iguala grupos preexistentes (Miller y Chapman, 2001).

**Debate:** cuánto exagera los resultados la falta de ciego. En una revisión de 12 ensayos, la mayoría de acupuntura, los pacientes no cegados informaron de efectos mayores, en 0,56 desviaciones típicas (Hróbjartsson et al., 2014). En cambio, el estudio MetaBLIND no halló una diferencia media en 142 metaanálisis (Moustgaard et al., 2020). Se sigue recomendando cegar como salvaguarda.

### Mito frecuente

**Mito:** «Tras asignar al azar hay que comprobar con pruebas t que los grupos son iguales; si p > 0,05, lo son».

**Realidad:** es una prueba superflua. Si el sorteo fue correcto, cualquier diferencia inicial se debe al azar por definición, y un p > 0,05 no demuestra igualdad (de Boer et al., 2015). Lo útil es describir los grupos, fijar de antemano las covariables importantes y ajustar por ellas (Vickers y Altman, 2001).

### Conceptos clave

| Concepto | Definición |
| --- | --- |
| Constancia | Mantener una variable extraña en el mismo valor en todas las condiciones |
| Sistematización | Convertir una variable extraña en un factor más del diseño |
| Aleatorización | Asignar a las condiciones por azar, lo que reparte lo conocido y lo desconocido |
| Bloqueo | Agrupar por una variable relevante y sortear dentro de cada grupo |
| Emparejamiento | Formar pares semejantes y llevar cada miembro a una condición |
| Ocultación de la secuencia | Impedir que se conozca la próxima asignación antes de incluir a alguien |
| Doble ciego | Ni el participante ni quien aplica o evalúa conocen la condición asignada |
| ANCOVA | Comparación de medias ajustadas por una covariable |

### Clave PIR

**Prioridad alta.** Es uno de los bloques más preguntados: se describe un estudio y se pide nombrar la técnica de control. La trampa más repetida confunde **selección aleatoria** de la muestra con **asignación aleatoria** a las condiciones. Otras: creer que la eliminación sirve para la edad o el sexo, que el contrabalanceo controla las diferencias individuales o que la ANCOVA es una técnica de diseño. Entre grupos preocupan sobre todo las variables de sujeto; en el intrasujeto, las de orden.

### Autoevaluación

**1.** Se mide la ansiedad previa, se forman grupos de personas con ansiedad similar y se sortea la condición dentro de cada grupo. La técnica es…
a) constancia
b) bloqueo
c) sistematización

**2.** ¿Qué ventaja tiene la aleatorización frente a emparejar sin sorteo?
a) Reparte también variables que nadie ha medido
b) Garantiza grupos idénticos en cualquier muestra
c) Funciona mejor cuanto más pequeña es la muestra

**3.** La ocultación de la secuencia de asignación sirve para…
a) que el participante ignore qué tratamiento recibe
b) que el analista desconozca qué grupo es cada uno
c) que nadie pueda anticipar la condición del próximo participante

**4.** Un equipo compara dos grupos ya formados y ajusta el nivel inicial con ANCOVA. La interpretación más adecuada es que…
a) el ajuste equivale a haber asignado al azar
b) pueden quedar diferencias no medidas entre los grupos
c) el ajuste elimina cualquier regresión a la media

**5.** La correlación entre X e Y, tras quitar la influencia de C solo de X, se llama…
a) parcial
b) múltiple
c) semiparcial

### Soluciones

**1 b.** Agrupar por una variable relevante y sortear dentro define el bloqueo; en la sistematización la variable se estudiaría como factor. **2 a.** El azar reparte lo conocido y lo desconocido, pero no garantiza igualdad, y menos en muestras pequeñas. **3 c.** Actúa antes de asignar; las otras opciones describen formas de ciego. **4 b.** La ANCOVA solo ajusta lo medido y no iguala grupos preexistentes. **5 c.** En la parcial se quita C de las dos variables.

## Unidad 6 · Cuánto vale una conclusión

**Objetivos:** formular las cuatro preguntas de validez ante cualquier estudio; reconocer las amenazas a la validez interna y su remedio principal; detectar problemas de constructo y de conclusión estadística; distinguir selección aleatoria de asignación aleatoria y generalizar con prudencia.

### 6.1 Cuatro preguntas sobre un estudio

Un titular afirma: «Escuchar música clásica mejora la memoria». Antes de creerlo hay que saber qué se comparó, qué se midió y con quién. La **validez de una inferencia** es el grado en que la evidencia apoya una conclusión. No es una etiqueta de «válido» o «no válido»: se valora **por grados y para cada conclusión**. Un mismo estudio puede apoyar bien una afirmación y mal otra.

Campbell y Stanley (1963) distinguieron la validez interna de la externa. Cook y Campbell (1979) ampliaron la lista a cuatro tipos, y Shadish, Cook y Campbell (2002) dieron la formulación más usada hoy.

![m](cuatro-valideces.png)

Figura 6.1. **Cuatro preguntas para juzgar un estudio.** Cada tipo de validez responde a una pregunta: si hay relación (conclusión estadística), si es causal (interna), qué representan la causa y el efecto (constructo) y hasta dónde se extiende (externa). Esquema. Elaboración propia.

La figura 6.1 puede usarse como guion de lectura. Aplicada al titular:

| Validez | Pregunta | En el ejemplo de la música |
| --- | --- | --- |
| **Conclusión estadística** | ¿Hay relación y de qué tamaño? | ¿La diferencia se estima con precisión suficiente? |
| **Interna** | ¿Es causal en este estudio? | ¿Se sorteó quién escuchaba música o eligió cada cual? |
| **Constructo** | ¿Qué causa y qué efecto se estudian? | ¿Actúa la música clásica o el estar más animado? |
| **Externa** | ¿Vale para otras personas, contextos, tratamientos, medidas y momentos? | ¿Ocurriría con otra música, en casa y una semana después? |

Las preguntas siguen un orden lógico. Primero se pregunta si hay algo que explicar; después, si lo causó la VI; luego, qué significan esa causa y ese efecto, y, por último, dónde más cabe esperarlo. Sin una inferencia interna razonable hay poco efecto causal que generalizar. A la inversa, una validez interna alta **no implica** que el resultado se mantenga en otros lugares.

**Validez de un estudio y validez de un test.** Conviene no mezclar dos usos de la palabra. En Psicometría, la validez se refiere a la interpretación de las puntuaciones de un instrumento. Aquí se refiere a las conclusiones de una investigación. Se tocan en la validez de constructo, porque medir mal la VD afecta a ambas, pero no son lo mismo.

Tampoco debe confundirse con la **fiabilidad**, que es la consistencia de las medidas. Una medida fiable reduce el error y facilita detectar relaciones, pero **no prueba que la VI sea la causa**. Un cronómetro perfecto mide con exactitud los tiempos de dos grupos que no eran comparables desde el principio.

**Prioridades distintas.** Ningún estudio alcanza el máximo en las cuatro. Un ensayo que quiere saber si un tratamiento funciona da prioridad a la validez interna. Una encuesta que estima cuánta soledad hay en una ciudad necesita, ante todo, una buena muestra. La pregunta manda: exigir una muestra representativa a un experimento sobre un mecanismo básico, o asignación aleatoria a una encuesta descriptiva, es pedir lo que no corresponde.

### 6.2 Lo que amenaza la inferencia causal

Una **amenaza a la validez interna** es una explicación rival: otra razón por la que pudo aparecer el resultado sin que la VI lo causara. La lista clásica sirve para revisarlas una a una.

| Amenaza | Qué ocurre | Remedio principal |
| --- | --- | --- |
| Precedencia ambigua | No se sabe qué fue antes | Manipular; medir en varios momentos |
| **Historia** | Coincide un suceso externo | Grupo de control comparable |
| **Maduración** | Cambio propio del paso del tiempo | Grupo de control; varias medidas previas |
| **Administración de pruebas** | El pretest altera el postest | Prescindir del pretest; diseño de Solomon |
| **Instrumentación** | Cambia el instrumento o el criterio | Calibrar, cegar, usar la misma medida |
| **Regresión a la media** | Los extremos se acercan al centro | Asignar al azar; medidas repetidas |
| **Selección** | Los grupos ya eran distintos | Asignación aleatoria |
| **Mortalidad diferencial** | Abandonos distintos en cada grupo | Prevenir; intención de tratar |
| Interacción con la selección | Un grupo madura más deprisa, por ejemplo | Azar; varios pretests |

Dos pares se confunden a menudo. La **historia** es un suceso externo, como una huelga; la **maduración** es un cambio interno, como crecer o cansarse. En la **administración de pruebas** cambia la persona, que ya conoce el test; en la **instrumentación** cambia la forma de medir, como un evaluador que se vuelve más estricto.

**Regresión a la media.** Aparece siempre que se elige a personas por una puntuación extrema y la medida no es perfecta (Barnett et al., 2005).

![m](regresion-media.png)

Figura 6.2. **Regresión a la media.** Con una media de 100 y una correlación de 0,80 entre dos medidas, quien obtiene 130 en la primera tiene una segunda puntuación esperada de 124, sin que medie tratamiento. Datos simulados. Elaboración propia.

El cálculo de la figura 6.2 es 100 + 0,80 × 30 = 124. Es un valor **esperado**: alguna persona subirá y otras bajarán más. Si se ofrece un taller a quienes puntuaron más alto en estrés, su media probablemente bajará aunque el taller no haga nada. Un grupo de control elegido con el mismo criterio y por sorteo bajará, en promedio, lo mismo, y la diferencia entre ambos permitirá estimar el efecto.

**Mortalidad diferencial.** Es la pérdida desigual de participantes; no tiene que ver con fallecimientos. Ejemplo ficticio: 50 personas se asignan a un programa y 50 a un control. En el programa acaban 30, de las que mejoran 24; entre las 20 que abandonan mejoran 4. En el control nadie abandona y mejoran 25.

- Contando solo a quienes terminan: 80 % frente a 50 %.
- Según el grupo asignado: 28 de 50, un 56 %, frente a 50 %.

El segundo análisis se llama por **intención de tratar**: cada persona cuenta en el grupo que le tocó, haya completado o no el tratamiento. Así se conserva la comparación creada por el sorteo. Requiere seguir midiendo a quienes abandonan. No siempre se hizo bien: Hollis y Campbell (1999) vieron que lo mencionaba el 48 % de los informes que revisaron.

Otras amenazas nacen del contacto entre grupos: **difusión** del tratamiento al control, **compensación** por parte del personal, **rivalidad** de quienes no lo reciben o **desmoralización**. El azar no las evita; ayuda separar los grupos y vigilar qué recibe cada uno.

### 6.3 Constructos y estadística bajo sospecha

Un estudio puede tener una comparación limpia y fallar en otros dos puntos: los números pueden no sostener la conclusión, o las palabras pueden no corresponder a lo que se hizo.

**Validez de conclusión estadística.** Pregunta si hay relación y con qué tamaño. Puede fallar en dos direcciones: ver una relación que no existe (**error tipo I**) o no detectar una que sí existe (**error tipo II**). Las amenazas más comunes son:

- **Poca potencia.** Con muestras pequeñas es fácil pasar por alto efectos reales. Un resultado no significativo no prueba que no haya efecto.
- **Medidas poco fiables** o un procedimiento irregular, que aumentan el error.
- **Supuestos incumplidos**, como tratar por independientes los datos de alumnos de la misma aula.
- **Muchos contrastes.** Con veinte pruebas independientes a α = 0,05 y ningún efecto real, la probabilidad de obtener al menos un resultado significativo es del 64 %.
- **Flexibilidad no declarada**: probar análisis y contar solo el que funciona (Simmons et al., 2011).

Además, los mismos datos admiten análisis razonables distintos. En Silberzahn et al. (2018), 29 equipos analizaron la misma base para responder a la misma pregunta; 20 hallaron un efecto significativo y 9 no. Por eso conviene fijar el plan de antemano e informar del tamaño del efecto con su intervalo. El detalle está en Estadística Aplicada.

**Validez de constructo.** Pregunta si lo que se manipuló y se midió representa el concepto del que se habla. Tiene dos lados:

- **De la causa.** Un taller de respiración reduce el estrés frente a no hacer nada. ¿Actúa la respiración o las ocho tardes en un grupo amable? La VI operativa incluye ambas cosas; el título del artículo solo nombra una.
- **Del efecto.** Se afirma que mejora la «autoestima», pero la VD es una sola pregunta contestada ante la persona que impartió el taller. Quizá mida el deseo de agradar.

La diferencia con la validez interna es sutil y conviene tenerla clara. Si hubo asignación aleatoria, pudo demostrarse que **algo del taller** causó el cambio: la validez interna es buena. Lo dudoso es **cómo llamar** a ese algo.

Las amenazas principales son usar **una sola operación** del constructo, usar **un solo método** de medida, confundir el constructo con otro cercano y dejar que intervengan las **expectativas** (apartado 5.3). El remedio general es la variedad:

| Problema | Solución |
| --- | --- |
| Una única forma de manipular | Varias versiones del tratamiento |
| Solo autoinforme | Añadir conducta observada u otros informantes |
| No se sabe qué componente actúa | Control activo creíble que iguale el resto |
| No se sabe si la manipulación funcionó | Comprobación de la manipulación |

Si varias manipulaciones y medidas imperfectas, con defectos distintos, apuntan al mismo resultado, es menos probable que se deba a un defecto concreto. Esa lógica se llama **triangulación**.

**Un caso famoso.** La «cárcel de Stanford» suele presentarse como prueba de que un rol basta para volver cruel a cualquiera. Le Texier (2019) examinó los archivos y habló con participantes: los guardias recibieron instrucciones y había pistas claras sobre lo que se esperaba de ellos. Lo que se observó pudo ser, en parte, obediencia a lo que se esperaba, un problema de constructo. Su contenido se trata en Psicología Social.

### 6.4 Generalizar con prudencia

La **validez externa** pregunta si una relación se mantiene al cambiar las personas, los contextos, las versiones del tratamiento, las medidas o el momento. Suelen distinguirse tres facetas:

- **Poblacional:** a otras personas.
- **Ecológica:** a otras situaciones, por ejemplo del laboratorio al aula.
- **Histórica o temporal:** a otras épocas.

Las amenazas clásicas se expresan como **interacciones**: el efecto del tratamiento depende de algo. Puede depender de a quién se seleccionó, de haber hecho un pretest, del contexto o de haber recibido antes otros tratamientos. Si un programa de ahorro funciona con jubilados y no con adolescentes, hay una interacción entre tratamiento y edad.

**Dos azares distintos.** La **selección aleatoria** decide quién entra en el estudio. La **asignación aleatoria** decide qué condición recibe cada participante. Comparten el azar, pero responden a preguntas diferentes.

![m](seleccion-vs-asignacion.png)

Figura 6.3. **Qué permite concluir cada tipo de azar.** Con muestra y asignación aleatorias se apoyan la generalización a la población y la causa; solo con muestra aleatoria, la población sin causa; solo con asignación aleatoria, la causa en esa muestra; sin ninguna, ninguna de las dos por diseño. Esquema. Elaboración propia.

Como indica la figura 6.3, la mayoría de los experimentos en psicología están en la casilla «asignación sí, muestra no»: voluntarios repartidos al azar. Permiten atribuir causas **en esa muestra**. Extenderlas a otras personas exige más argumentos o más estudios. Una encuesta probabilística está en la casilla contraria.

**Muestras estrechas.** Henrich et al. (2010) llamaron **WEIRD** a las sociedades occidentales, con estudios, industrializadas, ricas y democráticas, de las que procede gran parte de la evidencia. El desequilibrio continúa: entre 2014 y 2018, algo más del 60 % de las muestras de seis revistas de la APA eran de Estados Unidos (Thalmayer et al., 2021). Esto no invalida los hallazgos, pero impide darlos por universales.

**Laboratorio y vida real.** Que un estudio sea de laboratorio no significa que su validez externa sea baja. Anderson et al. (1999) hallaron una buena correspondencia general entre laboratorio y campo en 38 temas. Mitchell (2012), con 217 comparaciones, encontró que depende del área, y que en psicología social el efecto cambia de signo más a menudo. El conflicto entre validez interna y externa es frecuente, no una ley: un experimento de campo puede cuidar ambas.

**Cómo se comprueba.** Una muestra representativa ayuda a estimar el efecto medio en una población, pero no informa sobre otros contextos, medidas o épocas. Para saber si un efecto se mantiene hay que **buscar la variación**: muestras diversas, réplicas en sitios distintos y moderadores previstos en el diseño.

Una forma prudente de redactar sería esta: «En estudiantes universitarios de una ciudad, asignados al azar, la técnica mejoró el recuerdo a las 24 horas. No sabemos si ocurre en personas mayores ni con plazos más largos». Dice qué se sabe, de quién y qué falta por saber.

### Consenso y debate

**Consenso:** la validez se juzga por grados y para cada conclusión. La regresión a la media aparece al elegir por puntuaciones extremas con medidas imperfectas (Barnett et al., 2005). La asignación aleatoria apoya la causa y la selección aleatoria, la generalización. Las muestras de la psicología son poco diversas (Henrich et al., 2010; Thalmayer et al., 2021).

**Debate:** cuánto se parecen los resultados de laboratorio y los de la vida real. La correspondencia general es buena (Anderson et al., 1999), pero varía según el área (Mitchell, 2012). Holleman et al. (2020) critican, además, que «validez ecológica» se use como eslogan sin precisar a qué contexto se quiere generalizar.

### Mito frecuente

**Mito:** «Si un experimento asigna a los participantes al azar, sus resultados valen para toda la población».

**Realidad:** se confunden dos azares. La asignación aleatoria hace comparables los grupos y apoya la conclusión causal; la selección aleatoria de la muestra apoya la generalización a la población de la que procede (Shadish, Cook y Campbell, 2002). Un experimento con voluntarios puede tener una buena validez interna y dejar sin resolver si el efecto se repite en otras personas, contextos o épocas.

### Conceptos clave

| Concepto | Definición |
| --- | --- |
| Validez interna | Grado en que se puede atribuir el efecto a la VI en ese estudio |
| Validez externa | Grado en que la relación se mantiene con otras personas, contextos y momentos |
| Validez de constructo | Correspondencia entre lo manipulado o medido y los conceptos teóricos |
| Validez de conclusión estadística | Solidez de la conclusión sobre si hay relación y de qué tamaño |
| Historia | Suceso externo que coincide con el tratamiento y puede explicar el cambio |
| Regresión a la media | Tendencia de las puntuaciones extremas a acercarse a la media al repetir la medida |
| Mortalidad diferencial | Pérdida desigual de participantes entre las condiciones |
| Intención de tratar | Análisis de cada persona en el grupo asignado, complete o no el tratamiento |

### Clave PIR

**Prioridad alta.** Suele describirse un estudio y pedirse la amenaza o el tipo de validez afectado. Las trampas clásicas son confundir historia con maduración, administración de pruebas con instrumentación, y muestra aleatoria con asignación aleatoria. Otra es suponer que una validez interna alta garantiza la externa. En el examen de enero de 2026 se preguntó por un ensayo aleatorizado, así que conviene practicar la lectura crítica: qué se sorteó, con qué se comparó y qué permite concluir.

### Autoevaluación

**1.** Se elige para un taller a quienes puntuaron más alto en ansiedad. Sin grupo de control, al repetir el test la media baja. La amenaza más característica es…
a) la regresión a la media
b) la difusión del tratamiento
c) la precedencia ambigua

**2.** A mitad del estudio, las evaluadoras se vuelven más estrictas al puntuar. Se trata de…
a) administración de pruebas
b) maduración
c) instrumentación

**3.** Un experimento con voluntarios asigna al azar a las condiciones. Su diseño apoya, sobre todo…
a) la generalización a toda la población
b) la conclusión causal en esa muestra
c) la descripción de la prevalencia

**4.** Un programa con asignación aleatoria mejora el ánimo, pero no se sabe si actúa su técnica o la atención recibida. Se cuestiona principalmente la validez…
a) de constructo de la causa
b) de conclusión estadística
c) externa de tipo histórico

**5.** El análisis por intención de tratar consiste en…
a) analizar solo a quienes completaron el tratamiento
b) sustituir a quienes abandonan por nuevos participantes
c) analizar a cada persona en el grupo que se le asignó

### Soluciones

**1 a.** Al seleccionar por una puntuación extrema se espera un acercamiento a la media, aunque el taller no haga nada. **2 c.** Cambia el criterio de medida, no la persona evaluada; la administración de pruebas se refiere al efecto de haber hecho antes el test. **3 b.** El sorteo hace comparables los grupos; generalizar exigiría una muestra aleatoria o más réplicas. **4 a.** Algo del programa causó el cambio, pero no está claro qué representa esa causa. **5 c.** Así se conserva la comparación creada por el sorteo, aunque haya abandonos.
