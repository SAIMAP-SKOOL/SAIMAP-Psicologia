# Capítulo 4 · Manipular para explicar: los experimentos

El experimento es el diseño que mejor permite atribuir un cambio a una causa, porque quien investiga crea la diferencia entre condiciones y deja que el azar decida quién recibe cada una. Este capítulo recorre sus tres grandes formas: comparar grupos distintos, comparar a cada persona consigo misma y combinar varios factores en un mismo estudio. En cada caso interesa saber qué pregunta contesta el diseño, qué puede estropearlo y qué análisis le corresponde.

## Unidad 9 · Comparar grupos distintos

**Objetivos:** reconocer los rasgos que hacen experimental a un diseño; leer y comparar los diseños de dos y de varios grupos; elegir el grupo de control según la pregunta; explicar cuándo conviene usar bloques, pares o cuadrados latinos.

### 9.1 Qué convierte un estudio en experimento

Un laboratorio no hace experimental a un estudio, ni tampoco un aparato de medida preciso. Lo que define al **experimento** es una forma de crear la comparación. Reúne cuatro rasgos:

- **Manipulación.** Las diferencias entre condiciones, dos como mínimo, las introduce quien investiga al fijar los niveles de al menos una VI.
- **Asignación aleatoria.** El azar decide qué condición recibe cada participante o, si todos pasan por todas, en qué orden.
- **Control de las variables extrañas (VE).** Lo que no se estudia se elimina, se mantiene constante o se reparte (Unidad 5).
- **Medida de la VD** con el mismo procedimiento en todas las condiciones.

A estos rasgos se añade una exigencia común a toda la ciencia: describir el procedimiento con detalle suficiente para que otro equipo pueda **replicarlo**.

El segundo rasgo separa el experimento del **cuasiexperimento**, donde hay intervención pero no sorteo (Unidad 12). El primero lo separa de los estudios que parten de diferencias ya existentes (Unidad 14). Un ejemplo: se comparan adolescentes y adultos en una tarea de riesgo, en la misma sala y con las mismas instrucciones. El control es alto, pero no es un experimento sobre la edad, porque nadie puede asignar a una persona la condición «tener 15 años». Sí lo sería sortear, dentro de cada edad, si la tarea se hace a solas o ante un amigo. En ese caso, la compañía es la variable manipulada y la edad sigue siendo una variable seleccionada.

La asignación aleatoria iguala los grupos **en expectativa**: no favorece a ninguno, ni en lo que se ha medido ni en lo que nadie ha pensado en medir. En una muestra concreta, y más si es pequeña, pueden quedar diferencias por azar. Esa incertidumbre es la que recogen el error típico y el intervalo de confianza. Tampoco conviene confundirla con la **selección aleatoria** de la muestra, que sirve para generalizar a una población (Unidad 6).

Los diseños experimentales se clasifican con cuatro preguntas:

| Pregunta | Opciones |
| --- | --- |
| ¿Cuántas VI se manipulan? | Unifactorial (una) o factorial (dos o más) |
| ¿Cuántas VD se analizan a la vez? | Univariado (una) o multivariado (varias) |
| ¿Quién pasa por cada condición? | Intersujetos, intrasujeto o mixto |
| ¿Cómo se reparte a la gente? | Completamente al azar, por bloques, por pares o en cuadrado latino |

Las respuestas se combinan. Un estudio puede ser, por ejemplo, unifactorial, univariado, intersujetos y con bloques. Esta unidad se ocupa de los diseños **intersujetos** con un solo factor: cada participante recibe una única condición y la comparación se hace entre personas distintas. Por eso, la principal fuente de contaminación son las **variables de sujeto**: motivación, capacidad, estado de ánimo o experiencia previa.

La ventaja es que nadie llega a una condición cansado o entrenado por la anterior. El coste es que las diferencias entre personas engrosan la varianza de error y obligan a trabajar con muestras mayores.

### 9.2 De dos grupos a varios

El diseño más sencillo tiene **dos grupos y solo postest**. Se sortea a los participantes, un grupo recibe el tratamiento y ambos se miden al final. Como no hay medida previa, nadie llega sensibilizado por ella. A cambio, se desconoce el punto de partida y, si hay abandonos, cuesta saber quiénes se han ido.

El diseño **pretest-postest con grupo de control** añade una medida antes de intervenir. Aporta precisión, permite describir a quienes abandonan y muestra cuánto cambia cada persona. Su riesgo es que el pretest dé pistas o prepare para el tratamiento, un problema que aborda el diseño de Solomon (Unidad 11).

![](notacion-disenos.png)

Figura 9.1. **Cómo se leen los diagramas de diseño.** Significado de los símbolos R, NR, C, X y O, y lectura de tres diseños: solo postest con asignación aleatoria, pretest-postest con asignación aleatoria y pretest-postest sin ella. Esquema. Elaboración propia.

En los diagramas de la figura 9.1, cada línea es un grupo y el tiempo avanza de izquierda a derecha. La R inicial es la que distingue un experimento de un cuasiexperimento con las mismas medidas.

| Diseño | Notación | Punto fuerte | Límite |
| --- | --- | --- | --- |
| Dos grupos, solo postest | `R X O / R – O` | Sin efecto del pretest | No se ve la situación inicial |
| Dos grupos, pre-post | `R O X O / R O – O` | Precisión y estudio de los abandonos | Posible sensibilización |
| Multigrupo | `R X1 O / R X2 O / R – O` | Compara dosis o variantes | Más participantes |

El diseño **multigrupo** usa tres o más condiciones. Sirve para comparar tratamientos entre sí y para estudiar la **forma de la relación** entre VI y VD. Con dos niveles solo se sabe si hay diferencia entre ellos: por dos puntos pasa una recta, pero también infinitas curvas. Supongamos que se comparan 0 y 3 tazas de café y la atención resulta idéntica. Con una condición intermedia de 1 taza quizá se vería que mejora y luego vuelve a bajar. Tres niveles permiten detectar una curvatura; describirla bien suele exigir más. Un ejemplo clásico de multigrupo es el estudio de Loftus y Palmer (1974), que cambió el verbo de una pregunta sobre un choque de coches y comparó la velocidad que estimaban los participantes (véase Memoria).

**El análisis.** Con dos grupos se usa la t, en versión de Welch por defecto. Con más de dos, ANOVA y contrastes planificados. En el pre-post aleatorizado, la opción preferible suele ser el **ANCOVA** del postest con el pretest como covariable, porque gana precisión (Vickers y Altman, 2001). Requiere una relación lineal entre covariable y VD, pendientes similares en los grupos y que el tratamiento no haya alterado la covariable.

Hay un error frecuente: calcular una prueba pre-post en cada grupo y concluir que el tratamiento funciona porque p es menor que 0,05 en uno y no en el otro. Eso no compara los grupos. La pregunta es si **difieren entre sí**, y la responde un único contraste entre ambos. El cálculo detallado está en Estadística Aplicada.

### 9.3 Con qué se compara el tratamiento

«Funciona» siempre significa «funciona mejor que algo». Ese algo es el **grupo de control**, y cada tipo contesta a una pregunta distinta.

- **Sin tratamiento.** ¿Es mejor que no hacer nada?
- **Lista de espera.** ¿Es mejor que esperar? Quienes esperan reciben la intervención al final, lo que hace más aceptable el estudio.
- **Tratamiento habitual.** ¿Mejora lo que ya se ofrece? Es una pregunta muy útil para un servicio de salud, siempre que se describa en qué consiste lo habitual.
- **Placebo o atención.** ¿Aporta algo más que el contacto, la atención y la expectativa? Un **placebo** es una condición sin el componente activo específico que se evalúa. Eso no significa que no produzca ningún cambio.
- **Control activo.** ¿Añade algo frente a otra intervención creíble, de duración y formato parecidos?
- **Desmantelamiento.** ¿Qué pieza es necesaria? Se compara el programa completo con versiones a las que les falta un componente.

![m](grupos-control.png)

Figura 9.2. **Qué queda sin descartar según el control elegido.** Lista de espera, tratamiento habitual, placebo o atención y control activo creíble, con las explicaciones alternativas que cada comparación deja abiertas. Esquema. Elaboración propia.

Como resume la figura 9.2, superar a una lista de espera deja abiertas muchas explicaciones. Además, la espera quizá no sea neutral. En un metaanálisis en red, no recibir tratamiento dio más respuesta que estar en lista de espera (Furukawa et al., 2014), aunque el resultado no resistió bien los ajustes por sesgo. Si quien espera aplaza sus propios intentos de mejorar, el tratamiento parecerá mejor de lo que es.

Un control activo tampoco basta por llevar ese nombre. Solo iguala las expectativas si los participantes **creen** que les ayudará tanto como la intervención (Boot et al., 2013). Por eso conviene medir esas expectativas.

**Un caso inventado.** Se sortea a 120 personas con preocupación excesiva entre un programa de seis sesiones, un grupo de conversación de igual duración y una lista de espera. El programa supera a la espera, pero no se aprecia diferencia con el grupo de conversación. Conclusión prudente: participar en el programa es mejor que esperar, pero no queda demostrado que sus técnicas específicas aporten algo. Tampoco queda demostrado que ambos sean equivalentes: p > 0,05 no prueba la igualdad.

Para eso existen otros objetivos. Un ensayo de **superioridad** busca saber si un tratamiento es mejor; uno de **equivalencia**, si la diferencia es despreciable en los dos sentidos; uno de **no inferioridad**, si no es peor que otro más allá de un margen. El margen se fija antes de ver los datos.

En psicoterapia rara vez se puede cegar a quien aplica el tratamiento. Sí es posible cegar a quien evalúa, y conviene declarar siempre **quién** desconocía la condición asignada (Unidad 5).

### 9.4 Bloques, pares y cuadrados

Confiarlo todo al sorteo simple funciona bien con muestras grandes. Con pocas personas, o muy distintas entre sí, es mejor ayudar al azar.

**Bloques al azar.** Se mide una variable relacionada con la VD, se forman bloques de personas parecidas en ella y se sortean las condiciones **dentro de cada bloque**. El diseño consigue dos cosas: reparte esa variable por igual entre condiciones y separa su varianza de la de error. Si cada bloque contiene todas las condiciones, es **completo**; si solo caben algunas, **incompleto**.

La variable de bloqueo debe estar muy relacionada con la VD. Bloquear por el color de ojos en un estudio sobre ansiedad añade trabajo sin reducir el error. En el análisis, el bloque entra como un factor más: si se forma y luego se ignora, se desperdicia parte de la ventaja.

**Pares apareados.** Es el caso extremo del bloque: dos personas muy semejantes, y un sorteo decide cuál recibe cada condición. Puede aumentar la potencia en muestras pequeñas, pero se descartan los casos sin pareja y, si uno abandona, la pareja queda incompleta. Las puntuaciones de cada par están relacionadas, así que se analizan como medidas relacionadas. Bandura, Ross y Ross (1961) equipararon a los niños según su agresividad previa antes de exponerlos a distintos modelos (véase Psicología Social).

El orden de las operaciones es decisivo. **Emparejar y después sortear** produce un experimento. Emparejar a personas de grupos ya formados, no: solo iguala lo que se ha medido.

**Cuadrado latino.** Bloquea dos variables extrañas a la vez. Si hay K tratamientos, cada variable de bloqueo debe tener también K niveles. Cada tratamiento aparece una sola vez en cada fila y en cada columna. En este ejemplo se prueban cuatro métodos de estudio (A, B, C y D) bloqueando franja horaria y sala:

| Franja | Sala 1 | Sala 2 | Sala 3 | Sala 4 |
| --- | --- | --- | --- | --- |
| 9 h | A | B | C | D |
| 11 h | B | C | D | A |
| 16 h | C | D | A | B |
| 18 h | D | A | B | C |

Cruzar todos los métodos, franjas y salas exigiría 4 × 4 × 4 = 64 celdas. El cuadrado se queda en **16**. El ahorro tiene un precio: hay que suponer que método, franja y sala **no interactúan**. Si un método solo funcionara por la mañana, el diseño no podría separar bien ese efecto. El cuadrado concreto que se usa también se elige al azar.

El **cuadrado grecolatino** añade otra variable con la misma lógica: por ejemplo, permite bloquear una tercera variable extraña, como el examinador, además de las dos del cuadrado latino. Es aún más económico y sus supuestos son todavía más exigentes.

| Situación | Opción razonable |
| --- | --- |
| Muestra grande, sin una VE destacada | Grupos completamente al azar |
| Una VE importante y medible | Bloques al azar |
| Muestra muy pequeña y heterogénea | Pares apareados con sorteo |
| Dos VE con K niveles y sin interacción previsible | Cuadrado latino |

### Consenso y debate

**Consenso:** la asignación aleatoria es la mejor defensa contra los confundidos, conocidos o no, aunque iguala en expectativa y no en cada muestra. El grupo de control determina qué puede concluirse. En un pre-post aleatorizado, ajustar por el pretest aumenta la precisión (Vickers y Altman, 2001).

**Debate:** si la lista de espera es una comparación neutral (Furukawa et al., 2014) y cuánto exagera los resultados la falta de ciego. Hróbjartsson et al. (2014) hallaron efectos mayores cuando los pacientes no estaban cegados; un análisis posterior de 142 metaanálisis no encontró diferencia media (Moustgaard et al., 2020). Se sigue recomendando cegar cuando sea posible.

### Mito frecuente

**Mito:** «Antes de comparar hay que comprobar con una prueba t que los grupos sorteados son iguales en el pretest».

**Realidad:** en un ensayo aleatorizado esa prueba es superflua. Si el sorteo se hizo bien, cualquier diferencia inicial se debe al azar, y p > 0,05 tampoco demuestra igualdad (de Boer et al., 2015). Lo útil es describir los grupos, fijar de antemano las covariables importantes y ajustar por ellas (Vickers y Altman, 2001).

### Conceptos clave

| Concepto | Definición |
| --- | --- |
| Experimento | Estudio con VI manipulada, asignación aleatoria, control de VE y medida de la VD |
| Diseño intersujetos | Cada participante recibe una sola condición; se comparan personas distintas |
| Diseño multigrupo | Tres o más condiciones de una VI; permite estudiar la forma de la relación |
| Control activo | Comparación con otra intervención creíble, de formato y duración parecidos |
| Placebo | Condición sin el componente activo específico que se evalúa |
| Bloques al azar | Grupos homogéneos en una VE, con sorteo de condiciones dentro de cada uno |
| Pares apareados | Parejas semejantes cuyos miembros se sortean entre las dos condiciones |
| Cuadrado latino | Diseño K × K que bloquea dos VE; cada tratamiento, una vez por fila y columna |

### Clave PIR

**Prioridad alta.** Se pregunta qué define al método experimental, cómo se distinguen los bloques del cuadrado latino y qué permite concluir un ensayo; en enero de 2026 apareció uno aleatorizado. La trampa típica es confundir asignación aleatoria con selección aleatoria. Otras dos: creer que el cuadrado latino estima bien las interacciones y que emparejar grupos ya formados equivale a sortear. Si el enunciado bloquea **dos** variables extrañas con los mismos niveles que la VI, piense en el cuadrado latino.

### Autoevaluación

**1.** ¿Cuál de estos estudios es un experimento?
a) Comparar la memoria de jóvenes y mayores en un laboratorio insonorizado
b) Comparar dos institutos, uno con un programa nuevo y otro sin él
c) Sortear qué estudiantes repasan con tarjetas y cuáles releen sus apuntes

**2.** Un programa supera a la lista de espera, pero no se aprecia diferencia con un control activo creíble. Lo más prudente es concluir que…
a) participar es mejor que esperar, sin probar un componente específico
b) el programa y el control activo son equivalentes en su eficacia
c) el programa carece de efecto y la mejoría se debe solo al azar

**3.** Un cuadrado latino con cuatro tratamientos…
a) necesita 64 celdas para cruzar las dos variables bloqueadas
b) bloquea dos variables extrañas con solo 16 celdas
c) está pensado para estimar la interacción entre los bloques

**4.** En un diseño pre-post con asignación aleatoria, el análisis preferible suele ser…
a) el ANCOVA del postest con el pretest como covariable
b) una prueba t pre-post en cada grupo, comparando sus valores p
c) una prueba t del pretest, para demostrar que los grupos son iguales

**5.** Con solo dos niveles de la VI…
a) la relación entre la VI y la VD tiene que ser lineal
b) se puede detectar una curvatura si la muestra es grande
c) no se puede conocer la forma de la relación

### Soluciones

**1 c.** Hay manipulación y sorteo; en la primera opción la edad solo se selecciona y en la segunda los grupos ya existían. **2 a.** Frente al control activo no queda demostrado un efecto específico, pero la falta de diferencia tampoco prueba equivalencia. **3 b.** Son 4 × 4 = 16 celdas; las 64 corresponden al cruce completo, y el diseño supone que no hay interacciones. **4 a.** El ANCOVA compara los grupos y gana precisión; cotejar dos valores p intragrupo es un error. **5 c.** Dos puntos muestran una diferencia, no su forma; hacen falta al menos tres niveles para detectar curvatura.

## Unidad 10 · Cada persona, su propio control

**Objetivos:** valorar cuándo conviene un diseño intrasujeto; distinguir práctica, fatiga y arrastre; elegir una técnica de contrabalanceo y reconocer sus límites; definir la esfericidad y relacionar cada diseño con su análisis.

### 10.1 Ventajas y costes de repetir

En un **diseño intrasujeto** o de **medidas repetidas**, cada participante pasa por todas las condiciones. La comparación ya no es entre Ana y Luis, sino entre Ana con música y Ana en silencio. El azar sigue presente: no reparte personas entre condiciones, pero sí **órdenes** entre personas.

Un ejemplo conocido es la tarea de Stroop (1935). Cada persona nombra el color de la tinta cuando la palabra coincide con él (condición congruente) y cuando no coincide (incongruente). La velocidad al nombrar varía mucho entre personas. Al medir a cada una en las dos condiciones, esa rapidez general se cancela y queda a la vista el coste de la incongruencia.

Las ventajas son tres:

- **Control de las diferencias individuales estables.** La edad, la capacidad o la personalidad son las mismas en todas las condiciones.
- **Más potencia.** Las diferencias entre personas salen del término de error.
- **Menos participantes.** Es útil cuando la población es escasa o cada sesión resulta cara.

Un cálculo ilustrativo aclara la segunda ventaja. Supongamos una desviación típica de 10 en cada condición. Si las dos medidas no guardaran relación, la diferencia entre ellas tendría una varianza de 200. Si correlacionan 0,80, esa varianza baja a 2 × 100 × (1 − 0,80) = 40. El mismo efecto medio destaca mucho más sobre un fondo menos ruidoso. Por eso la **correlación entre medidas repetidas** suele ser una ayuda, no un defecto del diseño. Lo que sí es un error es analizarlas como si vinieran de personas distintas.

Los costes también son claros:

| Coste | Ejemplo |
| --- | --- |
| Práctica | La segunda lista se aprende mejor porque ya se conoce la tarea |
| Fatiga o aburrimiento | El rendimiento baja en el último bloque |
| Arrastre | La cafeína de la primera sesión sigue activa en la segunda |
| Demanda | Al ver las dos condiciones, la persona adivina qué se espera |
| Abandono | Quien se va a mitad deja sin datos las condiciones que le faltaban |

Hay situaciones en las que conviene descartar el diseño. La primera es que una condición produzca un **cambio irreversible**. Quien ha aprendido una regla mnemotécnica no puede volver a ser alguien que no la conoce. La segunda es que pasar por una condición **revele la hipótesis**. La tercera es que la variable no se pueda cambiar en la misma persona, como el país de nacimiento.

El control conseguido también tiene un límite. Se igualan los rasgos estables, no los estados: alguien puede dormir mal antes de la segunda sesión. Estas variaciones se tratan fijando horarios, espaciando sesiones y sorteando el orden.

Por último, no toda repetición es un problema. Si se estudia cómo mejora una habilidad a lo largo de veinte ensayos, la práctica es **el objeto de estudio** y no una variable extraña. Es lo habitual en los experimentos de condicionamiento (véase Aprendizaje).

### 10.2 Orden, práctica y arrastre

Al repetir medidas aparecen dos familias de efectos que conviene no mezclar, porque tienen remedios distintos.

Los **efectos de orden o de posición** dependen del lugar que ocupa una condición en la secuencia, sea cual sea esa condición. La **práctica** mejora las posiciones finales; la **fatiga**, el aburrimiento y la pérdida de motivación las empeoran. En la segunda posición, cualquier condición saldría beneficiada o perjudicada por igual.

El **arrastre** (*carry-over*) depende de **qué condición vino antes**. Un fármaco que aún no se ha eliminado, un estado de ánimo que perdura o una estrategia que se sigue usando contaminan la condición siguiente. Puede ser **simétrico**, si A afecta a B tanto como B a A, o **asimétrico**, si no es así.

Un ejemplo: se compara memorizar con imágenes mentales y memorizar repitiendo. Quien empieza repitiendo llega a las imágenes sin ventaja especial. Quien empieza con imágenes puede seguir usándolas cuando se le pida repetir. El arrastre va solo en un sentido.

![](orden-arrastre.png)

Figura 10.1. **Un sesgo que se compensa y otro que no.** Ambas condiciones valen 10. A la izquierda, la segunda posición suma 2 y, al promediar los dos órdenes, A y B obtienen 11. A la derecha, A añade 4 puntos a B, pero B no altera A: las medias quedan en 10 y 12. Ejemplo ficticio. Elaboración propia.

La figura 10.1 muestra la diferencia con números. En los dos paneles las condiciones valen **lo mismo**, 10 puntos, así que cualquier diferencia entre sus medias es un sesgo.

| Situación | Orden AB | Orden BA | Media de A | Media de B |
| --- | --- | --- | --- | --- |
| La segunda posición suma 2 | A = 10, B = 12 | B = 10, A = 12 | 11 | 11 |
| A arrastra 4 puntos a B | A = 10, B = 14 | B = 10, A = 10 | 10 | 12 |

En la primera fila, la práctica da 2 puntos a B en un orden y 2 puntos a A en el otro. El sesgo sigue existiendo en cada persona, pero al juntar los dos órdenes **se reparte por igual** y la comparación queda limpia. Las medias suben a 11, cosa que no importa si lo que se busca es la diferencia.

En la segunda fila, usar los dos órdenes no basta. B parece 2 puntos mejor que A sin serlo. Quien solo viera las medias anunciaría un efecto inexistente.

Ante un arrastre previsible hay tres salidas:

- **Separar las condiciones** con una pausa suficiente para que el efecto anterior desaparezca.
- **Intercalar una tarea neutra** que ayude a borrar la estrategia o el estado previos.
- **Pasar a un diseño entre grupos**, la opción más segura si el cambio es duradero.

Una comprobación sencilla consiste en mirar los resultados **por orden**. Si la diferencia entre A y B cambia mucho según cuál fue primero, hay motivos para sospechar de un efecto de posición o de un arrastre. También puede compararse solo la primera condición de cada persona: equivale a un diseño entre grupos, libre de arrastre aunque con menos potencia.

### 10.3 Contrabalancear

**Contrabalancear** es organizar los órdenes para que ninguna condición salga favorecida por su posición. No elimina la práctica ni la fatiga: las **reparte**.

**Contrabalanceo intrasujeto.** Cada persona recorre las condiciones en un orden y después en el inverso: **ABBA** con dos condiciones, ABCCBA con tres. Compensa un efecto de orden **lineal**, es decir, que crece lo mismo en cada paso. Si A y B valen 10 y cada paso suma 2, la secuencia ABBA da 10, 12, 14 y 16: la media es 13 para ambas. Si la mejora se concentra al principio y da, por ejemplo, 10, 14, 15 y 15, A queda en 12,5 y B en 14,5. La compensación ha fallado.

**Contrabalanceo intragrupo completo.** Se usan **todos los órdenes posibles** y se sortea qué personas reciben cada uno. El número de órdenes es K! (K factorial) y crece muy deprisa: 2 con dos condiciones, 6 con tres, 24 con cuatro y 120 con cinco. A partir de cuatro suele resultar poco práctico.

**Contrabalanceo intragrupo incompleto.** Se usa solo una parte de los órdenes. Hay dos vías:

- **Aleatorio:** cada persona recibe un orden al azar o uno extraído de los posibles. Es cómodo con muchas condiciones y muchos participantes.
- **Cuadrado latino:** tantos órdenes como condiciones, de modo que cada una ocupa una vez cada posición.

Un cuadrado latino cualquiera equilibra las posiciones, pero no siempre las **precedencias**. En las secuencias cíclicas ABCD, BCDA, CDAB y DABC, la condición B va justo detrás de A en tres de los cuatro órdenes. Si A deja arrastre, B lo sufre casi siempre. El **cuadrado latino equilibrado**, o de Williams, corrige este defecto.

![m](cuadrado-latino.png)

Figura 10.2. **Cuadrado latino equilibrado de cuatro condiciones.** Órdenes ABDC, BCAD, CDBA y DACB. Cada condición ocupa una vez cada posición y sigue una vez a cada una de las otras. Esquema. Elaboración propia.

En la figura 10.2 puede comprobarse con B: es la segunda en ABDC, detrás de A; la primera en BCAD; la tercera en CDBA, detrás de D; y la cuarta en DACB, detrás de C. Con un número impar de condiciones suelen hacer falta dos cuadrados. Conviene que el número de participantes sea múltiplo del número de órdenes: con cuatro órdenes, 20 o 24 personas, no 22.

| Técnica | Órdenes con 4 condiciones | Equilibra | Limitación |
| --- | --- | --- | --- |
| Directo e inverso (ABCDDCBA) | 1, con cada condición dos veces | Orden lineal | Sesiones largas; falla si no es lineal |
| Completo | 24 | Posición y precedencia | Muchos órdenes |
| Latino simple | 4 | Posición | No asegura la precedencia |
| Latino equilibrado | 4 | Posición y precedencia inmediata | Con K impar, suelen hacer falta dos |
| Aleatorio | Los que salgan | Todo, en expectativa | Puede desequilibrarse con pocas personas |

Ninguna de estas técnicas arregla el arrastre **asimétrico**. El cuadrado equilibrado reparte quién precede a quién, pero si A influye en B y B no influye en A, la comparación sigue sesgada, como mostraba el apartado anterior.

Conviene registrar el orden que siguió cada participante. Así puede incluirse como factor en el análisis y comprobar si cambió los resultados.

### 10.4 Esfericidad y análisis

El análisis debe respetar que las puntuaciones de una misma persona están relacionadas.

| Diseño | Análisis habitual |
| --- | --- |
| Un factor intrasujeto con dos condiciones | t de medidas relacionadas |
| Un factor intrasujeto con tres o más | ANOVA de medidas repetidas |
| Datos incompletos o estructuras complejas | Modelo mixto |

La **t relacionada** reduce el problema a una sola columna: la diferencia de cada persona entre las dos condiciones. El supuesto de normalidad se refiere a esas **diferencias**, no a las puntuaciones originales.

Con tres o más condiciones, el ANOVA de medidas repetidas añade un supuesto propio, la **esfericidad**: las varianzas de las **diferencias** entre todos los pares de condiciones son iguales en la población. Con las condiciones A, B y C hay tres columnas de diferencias: A − B, A − C y B − C.

| Datos ficticios | Varianza de A − B | Varianza de A − C | Varianza de B − C | Lectura |
| --- | --- | --- | --- | --- |
| Estudio 1 | 12 | 13 | 12 | Compatible con la esfericidad |
| Estudio 2 | 6 | 25 | 18 | Esfericidad dudosa |

Un patrón como el del estudio 2 puede aparecer cuando las medidas se toman en momentos sucesivos: las más cercanas se parecen más entre sí que las alejadas, y la diferencia entre la primera y la última varía más de una persona a otra.

Conviene evitar tres errores:

- La esfericidad **no exige que las medidas sean independientes**. Al contrario, se espera que correlacionen.
- **Con dos condiciones se cumple siempre**, porque solo hay una diferencia y no hay con qué compararla.
- No es lo mismo que la homogeneidad de varianzas entre grupos, que se aplica a diseños con personas distintas.

Si la esfericidad falla y no se corrige, la prueba F da **más falsos positivos** de los previstos. La solución habitual reduce los grados de libertad con las correcciones de **Greenhouse-Geisser**, más conservadora, o de **Huynh-Feldt**, algo menos. Otras opciones son el enfoque multivariado (MANOVA), que no requiere esfericidad pero se resiente con muestras pequeñas, y los **modelos mixtos**, que admiten distintas estructuras de relación entre medidas y aprovechan los datos de quienes faltaron a alguna sesión. Varias simulaciones recientes han estudiado cómo se comportan estos análisis (Blanca et al., 2023). El detalle de los cálculos está en Estadística Aplicada.

Un resultado global significativo solo indica que no todas las condiciones son iguales. Para saber cuáles difieren hacen falta **contrastes** planificados o comparaciones por pares con corrección. Al informar, se dan la diferencia media, su intervalo de confianza y el tamaño del efecto, además del orden de las condiciones y el número de personas analizadas. En los gráficos ayuda unir con una línea los datos de cada persona: se ve si el efecto es general o procede de unos pocos casos.

### Consenso y debate

**Consenso:** el diseño intrasujeto controla las diferencias individuales estables y suele ser más potente que el intersujetos con el mismo número de personas. El contrabalanceo reparte los efectos de posición, pero no corrige un arrastre asimétrico. La esfericidad se refiere a las varianzas de las diferencias entre condiciones.

**Debate:** qué análisis conviene cuando la esfericidad es dudosa. Puede usarse una F corregida, el enfoque multivariado o un modelo mixto. La elección depende del tamaño de la muestra, de los datos perdidos y del tipo de medida. Tampoco hay una regla general sobre cuánta pausa basta para dar por terminado un arrastre.

### Mito frecuente

**Mito:** «Como cada persona es su propio control, con un puñado de participantes el resultado ya es firme».

**Realidad:** el diseño ahorra participantes, pero no elimina la incertidumbre. Godden y Baddeley (1975) observaron en buceadores que se recordaba mejor en el mismo lugar donde se había estudiado, bajo el agua o en tierra. La réplica de Murre (2021), también con 16 buceadores, no halló esa ventaja. Una réplica tan pequeña tampoco cierra la cuestión: hacen falta muestras mayores y estudios repetidos.

### Conceptos clave

| Concepto | Definición |
| --- | --- |
| Diseño intrasujeto | Cada participante pasa por todas las condiciones y se compara consigo mismo |
| Efecto de orden | Cambio debido a la posición de la condición, como la práctica o la fatiga |
| Arrastre | Influencia de una condición sobre la siguiente porque su efecto aún persiste |
| Arrastre asimétrico | A afecta a B en distinta medida que B a A; el contrabalanceo no lo corrige |
| Contrabalanceo | Organización de los órdenes para repartir por igual los efectos de posición |
| ABBA | Orden directo e inverso en la misma persona; compensa un efecto de orden lineal |
| Cuadrado equilibrado | Cada condición ocupa cada posición y sigue a cada una de las otras una vez |
| Esfericidad | Igualdad de las varianzas de las diferencias entre todos los pares de condiciones |

### Clave PIR

**Prioridad alta.** Se preguntan las ventajas del intrasujeto, sobre todo el control de las variables de sujeto y la potencia con muestras pequeñas, y para qué sirve el contrabalanceo. La trampa típica es afirmar que contrabalancear elimina los efectos de orden o cualquier arrastre: solo reparte los de posición. Otra es definir la esfericidad como independencia entre medidas. Conviene recordar que el contrabalanceo es propio de los diseños **intrasujeto** y que ABBA supone un efecto lineal.

### Autoevaluación

**1.** ¿Por qué el diseño intrasujeto suele tener más potencia que el intersujetos?
a) Porque elimina los efectos de práctica y de fatiga
b) Porque saca del error las diferencias estables entre personas
c) Porque hace independientes las medidas de cada persona

**2.** Tras aprender una estrategia de memoria, los participantes la siguen usando en la condición de control. No ocurre lo mismo en el orden contrario. Es un caso de…
a) arrastre asimétrico
b) efecto de posición lineal
c) falta de esfericidad

**3.** Con cinco condiciones, un contrabalanceo completo exige…
a) 5 órdenes
b) 25 órdenes
c) 120 órdenes

**4.** ¿Qué añade un cuadrado latino equilibrado a un cuadrado latino cualquiera?
a) Que cada condición ocupa una vez cada posición
b) Que cada condición sigue una vez a cada una de las otras
c) Que se corrige el arrastre aunque sea asimétrico

**5.** La esfericidad se cumple siempre cuando…
a) el factor intrasujeto tiene solo dos condiciones
b) la muestra supera los 30 participantes
c) las medidas repetidas correlacionan mucho entre sí

### Soluciones

**1 b.** Cada persona se compara consigo misma y su nivel general deja de contar como error; la práctica y la fatiga siguen presentes. **2 a.** El efecto persiste y solo va en un sentido, por lo que contrabalancear no lo resuelve. **3 c.** Son 5! = 5 × 4 × 3 × 2 × 1 = 120 órdenes. **4 b.** Ocupar cada posición es propio de cualquier cuadrado latino; el equilibrado añade la precedencia, pero no arregla un arrastre asimétrico. **5 a.** Con dos condiciones hay una sola diferencia y nada con qué comparar su varianza.

## Unidad 11 · Varios factores a la vez

**Objetivos:** leer la notación factorial y distinguir efectos principales y simples; interpretar una interacción y detectar las que produce la escala; explicar qué aportan el diseño de Solomon y los diseños mixtos; diferenciar factores cruzados y anidados, fijos y aleatorios.

### 11.1 Efectos principales y simples

Un **diseño factorial** estudia dos o más VI, llamadas **factores**, en el mismo experimento. En su forma completa incluye todas las combinaciones de niveles. La notación lo resume: en un diseño **2 × 3** hay dos cifras, luego dos factores; el primero tiene dos niveles y el segundo, tres; el producto, 6, es el número de condiciones. Un 2 × 2 × 2 tiene tres factores y ocho condiciones.

La alternativa sería hacer un experimento por factor. El factorial tiene dos ventajas. Es más **eficiente**, porque cada participante informa sobre todos los factores a la vez. Y responde a una pregunta que los estudios separados no pueden contestar: si el efecto de un factor **depende** del otro.

Veamos un ejemplo con datos inventados. La VD son las palabras recordadas. El factor A es el modo de estudio: releer (a1) o hacerse preguntas (a2). El factor B es el ambiente: con ruido (b1) o en silencio (b2).

| Ambiente | a1: releer | a2: hacerse preguntas | Media de B |
| --- | --- | --- | --- |
| b1: ruido | 10 | 14 | 12 |
| b2: silencio | 12 | 16 | 14 |
| Media de A | 11 | 15 | – |

Cada tipo de efecto se lee en un lugar de la tabla:

- **Efecto principal.** Es el efecto **medio** de un factor, promediando los niveles del otro. Se lee en los márgenes. El de A es 15 − 11 = 4; el de B, 14 − 12 = 2.
- **Efecto simple.** Es el efecto de un factor **en un solo nivel** del otro. Se lee dentro de la tabla. El de A con ruido es 14 − 10 = 4, y en silencio, 16 − 12 = 4.

Aquí los dos efectos simples de A coinciden, así que el principal los resume bien: hacerse preguntas suma 4 palabras en cualquier ambiente. Cuando los simples difieren, el principal sigue siendo una media correcta, pero puede no describir ninguna situación real.

Según quién pase por las celdas, el factorial puede ser **intersujetos** (cada persona en una celda), **intrasujeto** (cada persona en todas) o **mixto** (apartado 11.3). Un 2 × 2 con 20 personas por celda necesita 80 participantes si es intersujetos y 20 si es intrasujeto, aunque con los problemas de orden vistos en la Unidad 10.

No todos los factores tienen que ser manipulados. Es frecuente cruzar un tratamiento con una característica de la persona, como el grupo de edad. En ese caso, el sorteo respalda una conclusión causal sobre el tratamiento, no sobre la edad. Si el tratamiento funciona mejor en mayores, su efecto cambia **entre esos grupos**, pero no sabemos si la causa es la edad: los grupos difieren también en otras cosas.

Añadir factores tiene un coste. El número de celdas se multiplica, las interacciones de orden alto son difíciles de explicar y la muestra se reparte entre más condiciones.

### 11.2 Cuando un efecto depende de otro

Hay **interacción** cuando el efecto de un factor cambia según el nivel del otro. En un 2 × 2 equivale a una **diferencia de diferencias**: se resta un efecto simple del otro. Si el resultado es cero, las líneas del gráfico son paralelas.

![](interacciones.png)

Figura 11.1. **Tres patrones de medias en un diseño 2 × 2.** Sin interacción, A suma 4 puntos en b1 y en b2. En la ordinal, suma 2 en b1 y 8 en b2. En la cruzada, suma 6 en b1 y resta 6 en b2. Ejemplo ficticio. Elaboración propia.

La figura 11.1 muestra los casos básicos. En la interacción **ordinal**, A ayuda siempre, pero más en un nivel de B: el orden de las condiciones se conserva. En la **no ordinal** o **cruzada**, el orden se invierte: lo que conviene en b1 perjudica en b2, y los efectos principales pueden ser nulos aunque A importe mucho.

De ahí la regla práctica: **se examina primero la interacción**. Si existe, se describen los **efectos simples**, que es donde se ve cómo se comporta. Los efectos principales no quedan prohibidos; se interpretan con cautela. En una interacción ordinal, «A ayuda en promedio» puede ser una frase útil. En una cruzada, decir que «A no tiene efecto» sería engañoso.

Que las líneas no sean paralelas, o incluso que se crucen, no basta. En una muestra casi nunca lo son del todo, y hay que **contrastar** la interacción. Detectarla suele exigir más muestra que detectar un efecto principal.

**El problema de la escala.** Si una prueba tiene un máximo, quien ya puntúa alto no puede mostrar toda su mejora (**efecto techo**). Si tiene un mínimo, quien puntúa bajo no puede mostrar su empeoramiento (**efecto suelo**).

![m](techo-interaccion.png)

Figura 11.2. **Una interacción creada por el techo de la escala.** A mejora 6 puntos en b1 (de 10 a 16) y en b2 (de 17 a 23), pero la prueba acaba en 20. En b2 solo se observa una subida de 17 a 20. Ejemplo ficticio. Elaboración propia.

En la figura 11.2 el efecto real es idéntico en ambos niveles y los datos muestran 6 frente a 3. También puede ocurrir lo contrario: que el límite de la escala tape una interacción real.

Las interacciones ordinales dependen además de la unidad de medida. Pasar de 10 a 20 y de 20 a 40 son aumentos distintos en puntos (10 y 20), pero iguales en proporción: en ambos casos se duplica. Con una transformación logarítmica, la interacción desaparece. Por eso algunas interacciones sin cruce se esfuman con un cambio de escala (Loftus, 1978; Wagenmakers et al., 2012; Rohrer y Arslan, 2021). Con un cruce real no ocurre, porque una transformación que respete el orden no puede deshacerlo.

Con tres factores puede haber interacción **triple**: la interacción A × B cambia según el nivel de C. Por ejemplo, que el silencio potencie las autopreguntas en textos difíciles, pero no en los fáciles.

### 11.3 Solomon y los diseños mixtos

El pretest da información, pero puede alterar lo que se mide. Un cuestionario sobre prejuicios puede poner sobre aviso a los asistentes a un taller. Si este solo funciona en quien ha pasado antes el cuestionario, el resultado no vale para quien no lo hace.

El **diseño de cuatro grupos de Solomon** (1949) lo comprueba juntando el diseño pre-post y el de solo postest.

| Grupo | Secuencia | Pretest | Tratamiento |
| --- | --- | --- | --- |
| 1 | `R O X O` | Sí | Sí |
| 2 | `R O – O` | Sí | No |
| 3 | `R X O` | No | Sí |
| 4 | `R – O` | No | No |

![m](solomon.png)

Figura 11.3. **Diseño de cuatro grupos de Solomon.** Los cuatro grupos, todos con asignación aleatoria, y sus postests ordenados en una tabla 2 × 2 de pretest por tratamiento. Esquema. Elaboración propia.

Como indica la figura 11.3, los cuatro **postests** se analizan como un factorial 2 × 2. Se obtienen tres respuestas: el efecto del tratamiento, el del pretest y su **interacción**. Esta última es la clave. Supongamos postests medios de 18, 12, 15 y 12, del grupo 1 al 4. El tratamiento suma 6 puntos con pretest y 3 sin él: si el contraste lo confirma, el pretest ha sensibilizado. El coste es alto, porque dobla los grupos, y conviene reservarlo para cuando la sensibilización es una sospecha fundada.

Una revisión de 32 estudios encontró un efecto medio del pretest de 0,22, mayor en medidas cognitivas que en actitudes (Willson y Putnam, 1982). Ese dato describe el efecto del pretest, no su interacción con el tratamiento.

**Diseño mixto.** También llamado *split-plot*, combina al menos un factor **intersujetos** y otro **intrasujeto**. El caso más común es **grupo × tiempo**: se sortea a las personas entre programa y control, y a todas se las mide antes y después. Un ejemplo con puntuaciones inventadas de insomnio:

| Grupo | Antes | Después | Cambio |
| --- | --- | --- | --- |
| Programa | 20 | 12 | −8 |
| Control | 20 | 17 | −3 |

Los dos grupos mejoran, de modo que el efecto principal del tiempo no basta para hablar del programa. Lo que interesa es la **interacción grupo × tiempo**: −8 − (−3) = −5. El grupo del programa baja 5 puntos más que el control. Se analiza con un ANOVA mixto o un modelo mixto; si solo hay pretest y postest y hubo sorteo, el ANCOVA de la Unidad 9 suele ser más preciso.

Tres expresiones parecidas significan cosas distintas:

| Expresión | Qué combina |
| --- | --- |
| Diseño mixto | Factores inter e intrasujeto |
| Métodos mixtos | Enfoque cualitativo y cuantitativo en un mismo estudio (Unidad 16) |
| Modelo mixto | Efectos fijos y aleatorios en un análisis estadístico |

### 11.4 Anidar, cruzar y elegir niveles

Dos factores están **cruzados** cuando todos los niveles de uno se combinan con todos los del otro. Un factor está **anidado** en otro cuando cada uno de sus niveles aparece en un solo nivel de este. Los diseños con anidamiento se llaman también **jerárquicos**.

![](cruzado-anidado.png)

Figura 11.4. **Terapeutas cruzados y anidados.** A la izquierda, los terapeutas 1, 2 y 3 aplican las terapias A y B. A la derecha, los terapeutas 1, 2 y 3 aplican solo la A, y 4, 5 y 6, solo la B. Esquema. Elaboración propia.

La figura 11.4 presenta un ejemplo clínico. Con terapeutas cruzados se puede estudiar si alguno trabaja mejor con una terapia que con otra, es decir, la interacción terapeuta × terapia. Con terapeutas anidados **esa interacción no se puede estimar**, porque nadie ha aplicado las dos. Además, si la terapia A da mejores resultados, parte de la diferencia puede deberse a quiénes la aplicaron. Cruzar parece mejor, pero no siempre es viable: un terapeuta formado en un enfoque puede aplicar mal el otro o mezclar sus técnicas.

El anidamiento trae una consecuencia estadística. Los pacientes de un mismo terapeuta, como los alumnos de una misma aula, suelen parecerse entre sí más que dos personas cualesquiera. No son observaciones independientes. Si el análisis **ignora el grupo**, los errores típicos suelen salir demasiado pequeños y aumentan los falsos positivos. Se resuelve con modelos multinivel o con errores ajustados por grupo. También conviene incluir suficientes terapeutas o aulas.

**Factores fijos y aleatorios.** La diferencia está en la pregunta, no en cómo se sorteó a los participantes.

- Un factor es **fijo** si interesan exactamente los niveles estudiados. Comparar la terapia A con la B es un ejemplo.
- Es **aleatorio** si los niveles son una muestra de otros posibles y se quiere generalizar a todos ellos. Suele ocurrir con terapeutas, aulas o estímulos, como las palabras de una lista. Un efecto hallado con veinte palabras concretas podría depender de esas palabras.

**Cuando no caben todas las condiciones.** Dos soluciones reducen el tamaño a cambio de información:

- **Confusión.** En un factorial por bloques se sacrifica información de una interacción, que queda mezclada con las diferencias entre bloques. Es **completa** si se sacrifica siempre la misma, y **parcial** si va cambiando entre réplicas del diseño.
- **Factorial fraccionado.** Se prueba solo una parte de las combinaciones, por ejemplo, 4 de las 8 de un 2 × 2 × 2. Unos efectos quedan confundidos con otros, por lo que hay que elegir con cuidado qué se pierde.

Los **niveles** se eligen con intención: separados para que el efecto se note y dentro de un rango realista. Que no haya efecto entre 20 y 25 minutos de estudio no dice nada sobre lo que ocurre entre 20 y 90.

### Ejemplo resuelto

Datos ficticios de dos experimentos 2 × 2 sobre aprendizaje. La VD es la puntuación en una prueba.

**Estudio 1.** A es el modo de estudio (a1, releer; a2, hacerse preguntas) y B, la corrección posterior (b1, sin ella; b2, con ella). **Estudio 2.** A es el formato (a1, texto; a2, vídeo) y B, la tarea (b1, montar un mueble; b2, memorizar definiciones).

| Estudio | a1b1 | a2b1 | a1b2 | a2b2 |
| --- | --- | --- | --- | --- |
| 1 | 10 | 12 | 12 | 20 |
| 2 | 10 | 16 | 16 | 10 |

**Paso 1. Efectos simples de A.** Se resta a1 de a2 en cada nivel de B. Estudio 1: 12 − 10 = 2 en b1 y 20 − 12 = 8 en b2. Estudio 2: 16 − 10 = 6 en b1 y 10 − 16 = −6 en b2.

**Paso 2. Interacción.** Se restan los efectos simples. Estudio 1: 8 − 2 = **6**. Estudio 2: −6 − 6 = **−12**. Ninguna es cero, así que en las medias hay interacción.

**Paso 3. Efectos principales.** Se promedia cada nivel.

| Estudio | Media a1 | Media a2 | Efecto de A | Media b1 | Media b2 | Efecto de B |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 11 | 16 | 5 | 11 | 16 | 5 |
| 2 | 13 | 13 | 0 | 13 | 13 | 0 |

**Paso 4. Tipo de interacción.** En el estudio 1, los dos efectos simples son positivos: es **ordinal**. En el 2 cambian de signo: es **cruzada**.

**Paso 5. Conclusión en palabras.** Estudio 1: hacerse preguntas ayuda siempre, y mucho más si hay corrección. Estudio 2: el formato sí importa, aunque su efecto principal sea 0. El vídeo conviene para montar y el texto, para memorizar.

**Paso 6. Lo que falta.** Las medias describen la muestra. Antes de afirmar la interacción hay que contrastarla, dar su intervalo de confianza y comprobar que ninguna celda roza el máximo o el mínimo de la prueba.

### Consenso y debate

**Consenso:** la interacción es una diferencia de diferencias y debe contrastarse de forma directa. Los efectos techo y suelo pueden crearla u ocultarla. Ignorar el anidamiento suele producir errores típicos demasiado pequeños.

**Debate:** cuánto fiarse de las interacciones ordinales, ya que algunas desaparecen al cambiar de escala (Wagenmakers et al., 2012; Rohrer y Arslan, 2021). También, cuándo compensa el coste de Solomon: el pretest puede influir (Willson y Putnam, 1982), pero eso no prueba que cambie el efecto del tratamiento.

### Mito frecuente

**Mito:** «Si el tratamiento es significativo en mujeres y no en hombres, funciona de forma distinta según el sexo».

**Realidad:** que un efecto sea significativo y el otro no, no demuestra que difieran entre sí. Pueden ser casi iguales y quedar a un lado y otro de 0,05. Hay que contrastar la interacción. Nieuwenhuis et al. (2011) revisaron 513 artículos de neurociencia: entre los que hacían esta comparación, 78 usaron el procedimiento correcto y 79, el incorrecto.

### Conceptos clave

| Concepto | Definición |
| --- | --- |
| Diseño factorial | Estudio de dos o más factores y sus combinaciones; un 2 × 3 tiene 6 condiciones |
| Efecto principal | Efecto medio de un factor, promediando los niveles de los demás |
| Efecto simple | Efecto de un factor en un solo nivel de otro |
| Interacción | El efecto de un factor cambia según el nivel de otro; diferencia de diferencias |
| Efecto techo | Límite superior de la escala que impide mostrar toda la mejora |
| Diseño de Solomon | Cuatro grupos que permiten comprobar si el pretest altera el efecto del tratamiento |
| Diseño mixto | Combina al menos un factor intersujetos y otro intrasujeto |
| Factor anidado | Factor cuyos niveles aparecen, cada uno, en un solo nivel de otro factor |

### Clave PIR

**Prioridad alta.** La interacción es una pregunta recurrente: hay que reconocerla en una tabla, en un gráfico o en un enunciado, y saber que se examina antes que los efectos principales. La trampa típica es creer que, si los efectos principales son nulos, los factores no influyen. Otra es confundir el diseño mixto con los métodos mixtos, por los que se preguntó en enero de 2026. También conviene saber contar condiciones y reconocer un factor anidado.

### Autoevaluación

**1.** Un diseño 2 × 3 × 2 tiene…
a) tres factores y 12 condiciones
b) dos factores y 7 condiciones
c) tres factores y 7 condiciones

**2.** Las medias son a1b1 = 8, a2b1 = 12, a1b2 = 12 y a2b2 = 8. ¿Qué describen?
a) Un efecto principal de A sin interacción
b) Una interacción ordinal con efecto principal de B
c) Una interacción cruzada con efectos principales nulos

**3.** En el diseño de Solomon, una interacción entre pretest y tratamiento indica que…
a) los grupos no eran equivalentes antes de empezar
b) el efecto del tratamiento depende de haber hecho el pretest
c) el tratamiento carece de efecto sobre el postest

**4.** Seis psicólogas participan en un ensayo: tres aplican solo la terapia A y las otras tres, solo la B. El factor «terapeuta»…
a) está anidado en el factor terapia
b) está cruzado con el factor terapia
c) está contrabalanceado entre terapias

**5.** A todas las personas se las mide antes y después, y se sortea quién recibe el programa y quién no. Es un diseño…
a) factorial intrasujeto
b) mixto grupo × tiempo
c) de métodos mixtos

### Soluciones

**1 a.** Tres cifras son tres factores, y 2 × 3 × 2 = 12 condiciones. **2 c.** El efecto de A es 4 en b1 y −4 en b2; todas las medias marginales valen 10. **3 b.** Significa que el pretest sensibiliza; la equivalencia inicial depende del sorteo. **4 a.** Cada terapeuta aparece en una sola terapia, por lo que no se puede estimar la interacción entre ambos factores. **5 b.** El grupo es un factor intersujetos y el tiempo, intrasujeto; los métodos mixtos combinan enfoques cualitativos y cuantitativos.
