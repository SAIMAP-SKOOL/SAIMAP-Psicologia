# Capítulo 6 · Investigar sin manipular: selección, desarrollo y encuestas

Muchas preguntas de la psicología tratan de cosas que nadie puede o debe manipular: la edad, un diagnóstico, una infancia difícil, una opinión. Este capítulo presenta los diseños que parten de diferencias ya existentes, los que estudian el cambio con la edad y las encuestas, que describen poblaciones a partir de muestras. En todos ellos, la calidad de la conclusión depende de cómo se elige a las personas y de qué explicaciones alternativas se han previsto.

## Unidad 14 · Partir de diferencias que ya existen

**Objetivos:** reconocer un diseño ex post facto y explicar qué limita sus conclusiones; distinguir los diseños retrospectivos de los prospectivos por la dirección de la búsqueda; interpretar una odds ratio en un estudio de casos y controles; separar los efectos de edad, cohorte y momento en los diseños evolutivos.

### 14.1 Seleccionar en lugar de manipular

Una investigadora quiere saber si las personas que crecieron con dos lenguas cambian de tarea con más agilidad que las que crecieron con una. No puede sortear quién será bilingüe: cuando empieza el estudio, esa diferencia ya existe. Lo que sí puede hacer es **seleccionar** a personas con una y otra historia y compararlas.

Esa es la lógica del diseño **ex post facto** («después del hecho»). La VI ya ha ocurrido o es un atributo de la persona, y el investigador no la manipula: forma los grupos, u ordena a los participantes, según el valor que ya tienen. Por eso se habla de **VI de selección**, asignada o atributiva. La terminología varía: según los autores, estos diseños se llaman también selectivos o causal-comparativos. En la clasificación de Ato, López-García y Benavente (2013), buena parte de ellos entra en la estrategia asociativa, que incluye estudios comparativos, predictivos y explicativos.

Se recurre a ellos por dos razones:

- **Imposibilidad.** La edad, el sexo, la personalidad o el lugar de nacimiento no se asignan.
- **Ética.** No se puede exponer a nadie al maltrato, al tabaco o a la falta de sueño crónica para ver qué ocurre.

Dos confusiones son habituales. La primera es pensar que el lugar o la prueba estadística definen el diseño. Comparar la memoria de adolescentes y adultos es un estudio ex post facto aunque se haga en un laboratorio y se analice con un ANOVA, porque la edad no se manipula. La segunda es considerarlo un estudio idiográfico. Es **nomotético**: compara grupos o relaciona variables en muestras amplias.

**El problema central es la selección.** Quienes difieren en la VI suelen diferir en muchas otras cosas. Si el grupo bilingüe tiene, además, más estudios, la diferencia en la tarea podría deberse a la formación. El azar no ha repartido esas variables, así que hay que controlarlas de otro modo:

| Técnica | Qué se hace | Límite |
| --- | --- | --- |
| Restringir u homogeneizar | Incluir solo a personas con un mismo valor de la VE | Reduce la generalización |
| Emparejar | Buscar para cada persona otra similar en el grupo de comparación | Se pierden casos; puede inducir regresión a la media |
| Incluir la VE como factor | Cruzar la VI con el nivel de estudios, por ejemplo | Exige más participantes |
| Ajustar con estadística | ANCOVA o regresión con covariables | Solo corrige lo medido, y según lo bien que se mida |

Ninguna convierte el estudio en un experimento. En concreto, el **ANCOVA no iguala grupos preexistentes** (Miller y Chapman, 2001): estima qué diferencia quedaría bajo ciertos supuestos, y a veces esa comparación no tiene sentido.

Tampoco conviene ajustar por todo lo disponible. La Unidad 4 distinguía tres papeles: el confundido se ajusta; el mediador no se ajusta si interesa el efecto total; el colisionador no se ajusta. Aquí el colisionador puede esconderse en la propia muestra. Si a una consulta acuden personas con mucha ansiedad **o** con mucho insomnio, ambos problemas pueden parecer relacionados de forma negativa entre los pacientes aunque no lo estén en la población. Participar o abandonar un estudio puede actuar como colisionador (Munafò et al., 2018).

### 14.2 Del efecto hacia atrás

En un diseño **retrospectivo**, la VD ya ha sucedido cuando empieza el estudio. Se parte del resultado y se busca en el pasado qué pudo precederlo. Hay tres variantes, según cuántos valores de la VD estén representados.

| Diseño | Cómo se elige a las personas | Ejemplo ficticio | Qué permite |
| --- | --- | --- | --- |
| Simple | Todas presentan el resultado | 50 estudiantes que dejaron la carrera | Describir qué tienen en común; generar hipótesis |
| Comparación de grupos | Unas presentan el resultado y otras no | Estudiantes que la dejaron y que siguen | Comparar la frecuencia de una exposición previa |
| Grupo único | Una muestra con valores variados en la VD | Estudiantes con distinto grado de intención de abandono | Estudiar correlaciones y regresión |

El **retrospectivo simple** es muy débil. Si el 70 % de quienes dejaron la carrera trabajaba a la vez, el dato no dice nada por sí solo: quizá también trabajaba el 70 % de quienes siguieron. Sin comparación no hay covariación que valorar.

El de **comparación de grupos** resuelve esa carencia. En epidemiología y en clínica se llama estudio de **casos y controles**: se reúnen **casos** (personas con el trastorno o el resultado) y **controles** (personas sin él) y se mira hacia atrás para averiguar cuántas de cada grupo estuvieron expuestas a un posible factor de riesgo. Es rápido y útil con **fenómenos raros**, porque no hay que esperar a que aparezcan. El trabajo de Doll y Hill (1950) sobre tabaco y cáncer de pulmón es su referencia histórica.

![xs](wm-doll.jpg)

Figura 14.1. **Richard Doll en 2002.** Su estudio con Bradford Hill sobre tabaco y cáncer de pulmón es la referencia histórica de los casos y controles. Fuente: CJ DUB, Wikimedia Commons, CC BY-SA 2.0 ca (recortada).

Con este diseño **no se puede calcular directamente el riesgo** de padecer el trastorno. La proporción de casos la ha decidido el investigador al reunir, por ejemplo, 100 y 100. Se calcula la **odds ratio** (OR), o razón de ventajas. Con datos ficticios sobre acoso escolar previo:

| Grupo | Con exposición | Sin exposición | Total |
| --- | --- | --- | --- |
| Casos | 60 | 40 | 100 |
| Controles | 30 | 70 | 100 |

La OR es el cociente de los productos cruzados: (60 × 70) / (40 × 30) = **3,5**. La lectura correcta es que la ventaja (*odds*) de haber estado expuesto es 3,5 veces mayor en los casos que en los controles. Un valor de 1 indicaría ausencia de asociación. No se debe decir que los expuestos tienen «3,5 veces más probabilidad» de padecer el trastorno: la OR no es una razón de probabilidades, y solo se parece a ella cuando el resultado es poco frecuente.

Los puntos débiles de este enfoque son tres:

- **Sesgo de recuerdo.** Quien sufre un problema ha pensado más en sus posibles causas y puede recordar mejor, o de otra forma, lo que ocurrió. Los registros de la época (historiales, expedientes) ayudan más que la memoria.
- **Elección de los controles.** Deben proceder de la misma población que dio lugar a los casos.
- **Precedencia temporal dudosa.** El malestar inicial puede haber provocado el aislamiento que ahora se presenta como causa.

El **retrospectivo de grupo único** aprovecha toda la gama de valores de la VD y evita partirla en dos grupos artificiales. Dividir por la mediana una variable continua casi nunca está justificado (MacCallum et al., 2002). Sus dudas sobre el orden temporal, en cambio, son las mismas.

### 14.3 De la exposición hacia delante

En un diseño **prospectivo** se parte de la VI: se selecciona a las personas por sus valores en ella y **después** se mide la VD. También tiene tres variantes:

- **Simple.** Una VI de selección con dos o más valores. Por ejemplo, estudiantes de primero del turno de mañana y del turno de tarde, y sus notas al final del curso.
- **Complejo o factorial.** Dos o más VI de selección, como turno de clase × vivir o no con la familia. Permite estudiar su interacción, con las mismas cautelas de la Unidad 11.
- **Grupo único.** Una muestra amplia con toda la variedad de valores en varias VI, que se usan para **predecir** la VD mediante regresión.

El equivalente epidemiológico es el **estudio de cohorte**: se sigue a personas expuestas y no expuestas, en principio sin el resultado, y se anota quién llega a presentarlo. Como muestra la figura 14.2, la diferencia con los casos y controles está en el **punto de partida**: el resultado en un diseño, la exposición en el otro.

![](casos-controles-cohorte.png)

Figura 14.2. **Dos direcciones para una misma pregunta.** En los casos y controles se parte del resultado y se busca la exposición previa. En la cohorte se parte de la exposición y se espera al resultado. Esquema. Elaboración propia.

| Aspecto | Casos y controles | Cohorte |
| --- | --- | --- |
| Se selecciona por | El resultado (VD) | La exposición (VI) |
| Conviene cuando | El resultado es raro | La exposición es rara o interesan varios resultados |
| Medida habitual | Odds ratio | Incidencia, riesgo relativo |
| Riesgo principal | Recuerdo y elección de controles | Abandono, duración y coste |

De los dos, solo la cohorte permite estimar la **incidencia**, es decir, los casos nuevos que aparecen en un periodo, porque parte de personas que aún no presentan el resultado.

Una variante causa confusión: la **cohorte histórica**. Todo ha ocurrido ya, pero se usan registros antiguos para clasificar a las personas por su exposición y se comprueba qué les pasó después. Aunque los datos sean del pasado, la dirección sigue siendo exposición → resultado.

**Un ejemplo real.** El estudio de Dunedin (Nueva Zelanda) siguió a unos 1.000 niños hasta los 32 años. Un menor autocontrol en la infancia predijo peor salud, peor situación económica y más delitos en la vida adulta, también tras tener en cuenta la inteligencia y la clase social (Moffitt et al., 2011). El resultado es valioso, pero hay que leerlo en su justa medida: **predecir no es lo mismo que demostrar** que cualquier programa de autocontrol cambiaría esas metas.

El prospectivo asegura mejor la **precedencia temporal** que el retrospectivo, una de las tres condiciones de la causalidad (Unidad 4). Lo que sigue abierto es que haya **confundidos**.

Por tanto, la validez interna suele ordenarse así: prospectivo por encima de retrospectivo, y experimento aleatorizado por encima de ambos. Es solo una orientación: un buen estudio de casos y controles con registros fiables puede informar más que una cohorte que pierde a la mitad de los participantes. Al comunicarlo, la guía STROBE indica qué debe contar un estudio observacional (von Elm et al., 2007).

### 14.4 Edad, cohorte y momento

La edad es una de las VI de selección más estudiadas en psicología. Cuando se observa una diferencia «por edad», hay tres explicaciones posibles:

- **Efecto de edad:** cambios ligados al desarrollo o al envejecimiento.
- **Efecto de cohorte:** haber nacido en una época, con su escuela, su tecnología y su alimentación.
- **Efecto de momento:** lo que ocurre cuando se mide y alcanza a todos, como una pandemia.

Cada uno de los tres diseños evolutivos simples confunde dos de ellas; el secuencial las separa solo en parte.

| Diseño | Qué compara | Qué confunde sobre todo | Riesgo añadido |
| --- | --- | --- | --- |
| Transversal | Edades distintas en un mismo momento | Edad y cohorte | No mide el cambio individual |
| Longitudinal | Las mismas personas a lo largo del tiempo | Edad y momento | Práctica con la prueba y abandono |
| Desfase temporal | La misma edad en épocas distintas | Cohorte y momento | No describe el desarrollo |
| Secuencial | Varias cohortes en varios momentos | Separa los efectos solo en parte | Coste y supuestos |

![m](edad-cohorte-momento.png)

Figura 14.3. **Tres cohortes medidas en tres años.** Cada celda indica la edad. Leer una columna equivale a un diseño transversal; leer una fila, a uno longitudinal; comparar celdas con la misma edad, a uno de desfase temporal. Esquema. Elaboración propia.

La figura 14.3 permite practicar. En la columna de 2020 hay personas de 30, 20 y 10 años: es un transversal, y cada edad pertenece a otra generación. La fila de la cohorte de 1990 contiene a las mismas personas con 30, 35 y 40 años: es un longitudinal. Las personas de 20 años aparecen en 2020 (nacidas en 2000) y en 2030 (nacidas en 2010): compararlas es un desfase temporal.

El **transversal** es rápido y barato, pero una diferencia entre jóvenes y mayores en una prueba informática puede reflejar su experiencia con las pantallas. El **longitudinal** mide el cambio de cada persona; a cambio, dura años, estudia a menudo una sola generación, las pruebas repetidas se aprenden y aparece el **abandono selectivo**: suelen continuar los participantes más sanos o motivados, lo que puede sesgar los cambios observados.

Schaie (1965) propuso los **planes secuenciales**, que siguen a varias cohortes durante varios momentos y combinan comparaciones transversales y longitudinales. Si los 20 años de una cohorte se parecen a los de otra, la explicación por edad gana fuerza. Aun así, no hay solución puramente estadística. La razón es aritmética:

`edad = momento de medida − año de nacimiento`

Al conocer dos de los términos, el tercero queda fijado. Por eso los tres efectos lineales no se pueden separar sin añadir supuestos. Los contenidos evolutivos se tratan en Psicología del Desarrollo.

**Para qué sirven estos diseños.** Estudian lo que no se puede manipular, estiman riesgos y pronósticos y generan hipótesis. Un neuropsicólogo compara funciones tras una lesión y una orientadora anticipa qué alumnos necesitarán apoyo: son usos valiosos aunque la causa no esté demostrada.

### Consenso y debate

**Consenso:** en un diseño ex post facto la VI no se manipula, de modo que los confundidos son la amenaza principal. El prospectivo ordena mejor los hechos en el tiempo que el retrospectivo. Ajustar por más variables no es siempre mejor: hacerlo por un colisionador crea asociaciones falsas (Elwert y Winship, 2014). Edad, cohorte y momento no se separan solo con estadística.

**Debate:** cuándo empieza el declive cognitivo. Los estudios transversales y los longitudinales discrepan: Salthouse (2009) atribuye buena parte de la diferencia a la práctica con las pruebas en los longitudinales, y otros autores subrayan los efectos de cohorte en los transversales. También se discute si conviene hablar de causas sin experimento. Hernán (2018) y Grosz et al. (2020) defienden declarar la pregunta causal y sus supuestos en lugar de esconderla tras un «se asocia»; la postura prudente evita la afirmación causal si esos supuestos no se sostienen.

### Mito frecuente

**Mito:** «La correlación nunca informa sobre la causalidad».

**Realidad:** una correlación aislada no basta para afirmar una causa, pero los estudios sin manipulación pueden aportar evidencia causal cuando se suman un buen diseño, un orden temporal claro y supuestos explícitos. El caso clásico es el tabaco y el cáncer de pulmón (Doll y Hill, 1950). Hill (1965) propuso varios puntos de vista para valorar estas asociaciones, como la fuerza, la consistencia o la temporalidad. No son una lista de aprobado: solo la temporalidad es imprescindible.

### Conceptos clave

| Concepto | Definición |
| --- | --- |
| Ex post facto | Diseño en el que la VI ya ocurrió o es un atributo y solo se seleccionan sus valores |
| VI de selección | Variable que sirve para formar grupos sin manipularla, como la edad o un diagnóstico |
| Casos y controles | Compara la exposición previa de personas con y sin el resultado |
| Estudio de cohorte | Sigue a personas expuestas y no expuestas hasta ver quién presenta el resultado |
| Odds ratio | Cociente entre dos ventajas; vale 1 si no hay asociación |
| Incidencia | Casos nuevos que aparecen en una población durante un periodo |
| Efecto de cohorte | Diferencia debida a haber nacido en una época y no a la edad |
| Abandono selectivo | Pérdida no aleatoria de participantes durante el seguimiento |

### Clave PIR

**Prioridad media.** Se pregunta por casos y controles, por estudios de cohortes y por la diferencia entre diseños longitudinales y transversales. La pista está en el criterio de selección: si se elige a las personas por la enfermedad, son casos y controles; si se eligen por la exposición, es una cohorte, aunque los datos procedan de archivos antiguos. Otra trampa es llamar «experimental» a un estudio que compara sexos, edades o diagnósticos. En los evolutivos, recuerde la pareja que confunde cada uno: transversal, edad y cohorte; longitudinal, edad y momento.

### Autoevaluación

**1.** Se compara la atención de personas con y sin migraña en un laboratorio muy controlado y se analiza con un ANOVA. El estudio es…
a) experimental, porque las condiciones de medida están controladas
b) cuasiexperimental, porque falta la asignación aleatoria
c) ex post facto, porque la migraña no se ha manipulado

**2.** En un estudio de casos y controles, 40 de 100 casos y 20 de 100 controles estuvieron expuestos. La odds ratio es…
a) 2,00
b) 2,67
c) 0,38

**3.** Un equipo usa expedientes de 1995 para clasificar a escolares según su absentismo y comprueba en los registros quién tenía empleo en 2015. Se trata de…
a) una cohorte histórica, porque parte de la exposición
b) un estudio de casos y controles, porque usa datos pasados
c) un retrospectivo simple, porque ya ha ocurrido todo

**4.** Un estudio mide el vocabulario en 2026 en grupos de 20, 45 y 70 años. ¿Qué dos efectos confunde sobre todo?
a) Edad y cohorte
b) Edad y momento
c) Cohorte y momento

**5.** ¿Qué ventaja tiene el diseño prospectivo frente al retrospectivo?
a) Elimina los confundidos porque la VD se mide al final
b) Asegura mejor que la VI precede a la VD
c) Resulta más rápido y barato con fenómenos raros

### Soluciones

**1 c.** Lo que define el diseño es que la VI no se manipula, no el lugar ni la prueba; en un cuasiexperimento sí se introduce una intervención. **2 b.** (40 × 80) / (60 × 20) = 2,67; el valor 2,00 es el cociente de proporciones. **3 a.** Se clasifica por la exposición y se mira el resultado posterior, aunque los datos sean antiguos. **4 a.** Es un transversal: cada edad pertenece a una generación distinta. **5 b.** Mejora la precedencia temporal, pero los confundidos siguen siendo posibles; la rapidez con fenómenos raros es propia de los casos y controles.

## Unidad 15 · Preguntar a una población

**Objetivos:** redactar preguntas claras y prever los sesgos de respuesta; distinguir los muestreos probabilísticos de los no probabilísticos; calcular el tamaño muestral necesario para un margen de error; elegir entre encuesta transversal, panel y serie de tendencia.

### 15.1 De la pregunta al cuestionario

Un ayuntamiento quiere saber cuántos de sus vecinos mayores se sienten solos. No puede preguntar a todos, así que formula las mismas preguntas a una muestra y usa las respuestas para describir al conjunto. Eso es una **encuesta**: un procedimiento que aplica preguntas normalizadas a una muestra para describir una población o relacionar sus características. El **cuestionario** es solo el instrumento. Tampoco equivale a un test psicométrico, cuya fiabilidad y validez se estudian en Psicometría.

Según el alcance, la encuesta puede ser **censal** (toda la población) o **muestral**; según el objetivo, **descriptiva** o **explicativa**. Sus fases son:

1. Fijar el objetivo.
2. Definir la población y el **marco muestral**, es decir, la lista de la que se extraerá la muestra.
3. Elegir el modo: presencial, telefónico, en papel, por internet o mixto.
4. Redactar el cuestionario.
5. Probarlo con **entrevistas cognitivas**, en las que la persona explica cómo entiende cada pregunta, y con un **piloto**.
6. Hacer el trabajo de campo.
7. Codificar, ponderar, analizar e informar.

**Tipos de preguntas.** Las **cerradas** ofrecen alternativas y se analizan con facilidad; las **abiertas** recogen matices, pero hay que codificarlas; las **semiabiertas** añaden un «otra respuesta». Las preguntas **filtro** dirigen a cada persona al bloque que le corresponde. Conviene ir de lo general a lo concreto y agrupar por temas.

**Cómo redactarlas.** Contestar exige cuatro pasos: comprender la pregunta, recordar, formar un juicio y dar una respuesta. Una mala redacción falla en alguno de ellos.

| Problema | Ejemplo defectuoso | Alternativa |
| --- | --- | --- |
| Doble pregunta | ¿El móvil y los videojuegos perjudican su sueño? | Preguntar por cada uno por separado |
| Periodo vago | ¿Hace ejercicio a menudo? | En los últimos 7 días, ¿cuántos días hizo ejercicio? |
| Pregunta tendenciosa | ¿Apoya usted la necesaria mejora del parque? | ¿Está a favor o en contra de la reforma del parque? |
| Doble negación | ¿No cree que no debería prohibirse? | ¿Cree que debería permitirse o prohibirse? |
| Opciones incompletas | Transporte: coche o autobús | Añadir a pie, bicicleta, tren y «otro» |

Incluso con una buena redacción aparecen sesgos de respuesta:

- **Satisficing** (Krosnick, 1991): dar una respuesta suficiente con el mínimo esfuerzo, como marcar siempre la opción central.
- **Aquiescencia:** tendencia a estar de acuerdo con lo que se afirma.
- **Deseabilidad social:** contestar lo que queda bien. Los modos sin entrevistador y la confidencialidad ayudan a reducirla.
- **Efectos de orden y de memoria:** una pregunta influye en la siguiente y los recuerdos lejanos se deforman.

Las encuestas tienen además obligaciones éticas: informar del propósito, garantizar que participar es voluntario y proteger los datos (Unidad 3). Prometer anonimato cuando se conserva una clave para identificar a la persona es incorrecto: en ese caso hay confidencialidad.

### 15.2 A quién se elige y cómo

La forma de elegir a los participantes condiciona qué se puede generalizar. Un muestreo es **probabilístico** cuando cada miembro de la población tiene una probabilidad de ser elegido **conocida y mayor que cero**. No hace falta que sea igual para todos: si se conoce, se compensa al analizar con ponderaciones.

| Probabilístico | Clave |
| --- | --- |
| Aleatorio simple | Azar directo desde una lista, con o sin reposición |
| Sistemático | Uno de cada k tras un inicio al azar; cuidado con las listas con ciclos |
| Estratificado | Divide en grupos homogéneos y muestrea en todos ellos |
| Conglomerados | Elige al azar grupos naturales y estudia a todos o a parte de sus miembros |
| Polietápico | Combina varias etapas: municipios, barrios, hogares |

![](muestreos.png)

Figura 15.1. **Cuatro muestreos probabilísticos.** Aleatorio simple, sistemático, estratificado y por conglomerados. En el estratificado hay personas elegidas en todos los grupos; en el de conglomerados solo se trabaja en algunos. Esquema. Elaboración propia.

La figura 15.1 ayuda a separar los dos que más se confunden. Los **estratos** son homogéneos por dentro y distintos entre sí, y se entra en todos: suele aumentar la precisión. Los **conglomerados** deberían ser variados por dentro, como una pequeña población, y solo se eligen algunos. Abaratan el trabajo, pero suelen **reducir la precisión**, porque los miembros de un mismo grupo se parecen. La pérdida se calcula con la correlación intraclase (CCI) y el número de personas por grupo (m):

`n efectiva = n / [1 + (m − 1) × CCI]`

Con 600 estudiantes, 20 por aula y CCI = 0,05, el divisor es 1,95: informan como unas 308 personas elegidas por azar simple (ejemplo ficticio).

En el muestreo **no probabilístico** no se conocen esas probabilidades:

| No probabilístico | Clave |
| --- | --- |
| Cuotas | Imita las proporciones de la población sin azar en la selección final |
| Rutas | Recorridos prefijados; solo es probabilístico con azar y probabilidades conocidas en todas las fases |
| Incidental o de conveniencia | Quien está disponible |
| Intencional o de expertos | Casos elegidos por lo que pueden aportar |
| Bola de nieve | Unos participantes llevan a otros; útil con poblaciones ocultas |

**El tamaño no arregla la selección.** En 1936, la revista *Literary Digest* envió 10 millones de papeletas para pronosticar las elecciones presidenciales de Estados Unidos y recibió unos 2,4 millones. Anunció la victoria de Landon y ganó Roosevelt (figura 15.2).

![m](literary-digest.png)

Figura 15.2. **Una muestra enorme que falló.** El *Literary Digest* pronosticó un 54 % para Landon y un 41 % para Roosevelt, que obtuvo el 61 % de los votos. Se enviaron 10 millones de papeletas y volvieron unos 2,4 millones. Datos reales: Lusinchi (2012). Elaboración propia.

La explicación habitual culpa a las listas de propietarios de teléfono y coche. Es incompleta: también la mayoría de esos propietarios apoyaba a Roosevelt, según una encuesta por cuotas de 1937, y pesó mucho **quién decidió responder** (Squire, 1988; Lusinchi, 2012). Son errores distintos: el de **cobertura** (a quién deja fuera la lista) y el de **no respuesta** (quién no contesta).

### 15.3 Cuántas personas hacen falta

El tamaño de la muestra depende de la precisión deseada, de la variabilidad de la respuesta, de los análisis previstos y de los recursos. Para estimar una **proporción** con muestreo aleatorio simple y una confianza del 95 %, la fórmula es:

`n = 1,96² × p(1 − p) / e²`

Aquí, **p** es la proporción esperada y **e** el margen de error en tanto por uno. Si no se sabe nada de p, se usa 0,5, que da la máxima variabilidad y la muestra más grande.

![m](margen-error.png)

Figura 15.3. **Precisión y tamaño muestral.** Personas necesarias para un margen de ±5, 4, 3, 2 y 1 %: 385, 601, 1.068, 2.401 y 9.604. Cálculo con p = 0,5, confianza del 95 % y población muy grande. Elaboración propia.

La figura 15.3 muestra que la precisión sale cada vez más cara. Como el margen está elevado al cuadrado, **reducirlo a la mitad exige aproximadamente cuadruplicar la muestra**: de 2.401 personas para ±2 % a 9.604 para ±1 %.

¿Y el tamaño de la población? Importa mucho menos de lo que se cree. Solo se nota cuando la muestra representa una parte apreciable del total; entonces se aplica la corrección de población finita.

| Margen | Población muy grande | N = 100.000 | N = 10.000 | N = 1.000 | N = 500 |
| --- | --- | --- | --- | --- | --- |
| ±5 % | 385 | 383 | 370 | 278 | 218 |
| ±4 % | 601 | 597 | 567 | 376 | 274 |
| ±3 % | 1.068 | 1.056 | 965 | 517 | 341 |
| ±2 % | 2.401 | 2.345 | 1.937 | 707 | 414 |
| ±1 % | 9.604 | 8.763 | 4.900 | 906 | 476 |

Con un margen de ±5 %, una ciudad de 100.000 habitantes necesita 383 personas, casi las mismas que un país entero. Tres avisos:

- Da el número de **respuestas válidas**, no el de invitaciones.
- Vale para la muestra completa. Si se quiere la misma precisión en cada grupo de edad, cada grupo necesita su propia muestra.
- Supone muestreo aleatorio simple. Con conglomerados hay que aumentar n.

Si el objetivo es comparar grupos o detectar un efecto, el cálculo se basa en la potencia, que se explica en Estadística Aplicada.

**El margen publicado no es todo el error.** Suele cubrir solo el error de **muestreo**. El **error total** de una encuesta incluye también la cobertura, la no respuesta, la medida, el procesamiento y el ajuste. Bradley et al. (2021) ofrecen un caso claro: una encuesta con unas 250.000 respuestas semanales sobrestimó la vacunación contra la COVID-19 en 17 puntos, mientras que otra de unas 1.000 personas, bien diseñada, se acercó más.

La **ponderación** da más peso a los grupos poco representados. Corrige desequilibrios conocidos, como los de edad o estudios, pero no toda causa de no respuesta: si contestan sobre todo los jóvenes menos solitarios, dar más peso a los jóvenes no soluciona el problema.

### 15.4 Una foto, un panel o una tendencia

El calendario de una encuesta decide qué tipo de cambio puede estudiar.

| Diseño | A quién se pregunta | Qué estima | Límite |
| --- | --- | --- | --- |
| Transversal | Una muestra, una sola vez | Prevalencia y asociaciones | No mide el cambio ni la incidencia |
| Panel | Las mismas personas en varias olas | Cambio individual o **bruto** | Abandono y práctica |
| Tendencia o serie | Muestras nuevas en cada ola | Cambio **neto** de la población | No se sabe quién cambió |
| Cohorte | Personas de una misma generación | Evolución de esa generación | No separa edad y momento |

La **prevalencia** es la proporción de personas que presentan algo en un momento dado; la **incidencia**, los casos nuevos en un periodo. Una única foto puede informar de la primera, pero no de la segunda.

En las series, la muestra cambia en cada ola, aunque las preguntas sean las mismas. Si se vuelve a entrevistar a las mismas personas, ya no es una serie de tendencia, sino un panel. En los estudios de cohorte pueden seguirse muestras distintas de una generación o a las mismas personas, según el uso del término.

**Cambio neto y cambio bruto.** Se pregunta a 100 personas si apoyan una medida (datos ficticios). Entre la primera ola y la segunda, 20 pasan del sí al no y otras 20, del no al sí. El porcentaje de apoyo no varía: el **cambio neto es 0**. Sin embargo, 40 de 100 personas han cambiado de postura: el **cambio bruto es del 40 %**. Una serie de tendencia concluiría «todo sigue igual»; solo el panel descubre el movimiento.

El panel ayuda a ordenar los cambios en el tiempo, pero **no garantiza la causalidad**. Si quien pierde el empleo en la segunda ola está más triste en la tercera, el orden apoya una explicación, aunque una enfermedad previa podría explicar ambas cosas.

**Cuidado al comparar olas.** Cambiar de modo puede crear cambios falsos: si en 2024 se preguntó por teléfono y en 2026 por internet, parte de la diferencia puede deberse a que sin entrevistador se confiesan más conductas mal vistas.

**Calidad de los datos en línea.** Los paneles abiertos, en los que se apunta quien quiere, son vulnerables a respuestas falsas. En una prueba del Pew Research Center (2024), un 12 % de los menores de 30 años de una muestra de participación voluntaria dijo tener licencia para manejar un submarino nuclear. Un dato así no describe a la población: delata respuestas falsas.

**Análisis e informe.** Se empieza por describir cada pregunta con porcentajes o medias e intervalos de confianza. Después se relacionan variables mediante tablas de contingencia o regresión. El análisis debe tener en cuenta pesos, estratos y conglomerados. El informe debe indicar población, muestreo, fechas, modo, texto de las preguntas, n, tasa de respuesta y ponderación.

### Ejemplo resuelto

**Enunciado** (ejemplo ficticio). El servicio de psicología de una universidad quiere estimar qué proporción del alumnado se siente solo, con un margen de ±5 % y una confianza del 95 %. No hay datos previos. ¿Cuántas respuestas necesita si la población es muy grande? ¿Y si solo interesa una facultad con 1.000 estudiantes? Si se espera un 40 % de respuesta, ¿cuántas invitaciones debe enviar?

**Paso 1. Elegir los valores.** Sin información previa, p = 0,5 y p(1 − p) = 0,25. El margen es e = 0,05 y e² = 0,0025. Para el 95 %, z = 1,96 y z² = 3,8416.

**Paso 2. Población muy grande.** n₀ = 3,8416 × 0,25 / 0,0025 = 384,16. Se redondea siempre hacia arriba, porque 384 personas no alcanzarían la precisión pedida: **385 respuestas**.

**Paso 3. Población de 1.000.** Se aplica la corrección de población finita:

`n = n₀ / [1 + (n₀ − 1) / N]`

n = 384,16 / (1 + 383,16 / 1.000) = 384,16 / 1,38316 = 277,74. Redondeando, **278 respuestas**.

**Paso 4. De respuestas a invitaciones.** Se divide por la tasa de respuesta esperada. Para 385 respuestas: 385 / 0,40 = 962,5, es decir, **963 invitaciones**. Para la facultad: 278 / 0,40 = **695 invitaciones**.

**Paso 5. Interpretar.** Si contestan 278 estudiantes elegidos al azar y el 30 % dice sentirse solo, la estimación es del 30 %, con un margen de ±5 puntos como máximo. Esto supone que quienes no contestan se parecen en soledad a quienes contestan. Enviar más invitaciones consigue más respuestas, pero no corrige ese posible sesgo.

### Consenso y debate

**Consenso:** más muestra no corrige una muestra sesgada (Bradley et al., 2021). El muestreo probabilístico requiere probabilidades conocidas y mayores que cero, no necesariamente iguales. En poblaciones grandes, el tamaño muestral apenas depende del tamaño de la población. El margen de error publicado suele recoger solo una parte del error total.

**Debate:** cuánto preocupa una tasa de respuesta baja. Groves y Peytcheva (2008) hallaron que predice mal el sesgo: lo decisivo es si quienes responden difieren en lo que se mide. También se discute el futuro de las encuestas en línea. En el trabajo de Westwood (2025), un agente de inteligencia artificial superó el 99,8 % de las pruebas de atención en 6.000 ensayos. Esto muestra una vulnerabilidad, no la tasa real de fraude.

### Mito frecuente

**Mito:** «Si han contestado cientos de miles de personas, el resultado tiene que ser fiable».

**Realidad:** el tamaño reduce el error de muestreo, no el sesgo. El *Literary Digest* reunió unos 2,4 millones de papeletas en 1936 y pronosticó al candidato equivocado (Lusinchi, 2012). Ocho décadas después, una encuesta con unas 250.000 respuestas semanales erró en 17 puntos, mientras que otra de unas 1.000, bien diseñada, acertó más (Bradley et al., 2021). Antes de mirar cuántos contestaron, hay que preguntar cómo se eligió a esas personas y quién no respondió.

### Conceptos clave

| Concepto | Definición |
| --- | --- |
| Marco muestral | Lista o registro del que se extrae la muestra |
| Muestreo probabilístico | Cada persona tiene una probabilidad conocida y mayor que cero de ser elegida |
| Estrato | Grupo homogéneo por dentro; se muestrea en todos los estratos |
| Conglomerado | Grupo natural, idealmente variado por dentro; solo se eligen algunos |
| Margen de error | Semiamplitud del intervalo de confianza; suele recoger solo el error de muestreo |
| Sesgo de no respuesta | Error que surge si quienes no contestan difieren en lo que se mide |
| Aquiescencia | Tendencia a mostrarse de acuerdo con las afirmaciones |
| Cambio bruto | Proporción de personas que cambian entre olas; solo se observa con un panel |

### Clave PIR

**Prioridad media.** El muestreo aparece de forma ocasional, a menudo dentro de Estadística; las fases de la encuesta tienen prioridad baja. La trampa clásica es intercambiar estratos y conglomerados: los primeros son homogéneos por dentro y se muestrean todos; los segundos, heterogéneos por dentro y se eligen algunos. Desconfíe de la opción que exija probabilidades iguales para todos y de la que llame probabilístico al muestreo por cuotas. Distinga también la selección aleatoria, que ayuda a generalizar, de la asignación aleatoria, que ayuda a atribuir causas.

### Autoevaluación

**1.** Se sortean 15 colegios de una provincia y se encuesta a todo su alumnado de 4.º de ESO. El muestreo es…
a) por conglomerados
b) estratificado
c) por cuotas

**2.** ¿Qué define a un muestreo probabilístico?
a) Que todas las personas tengan la misma probabilidad de ser elegidas
b) Que la muestra reproduzca las proporciones de sexo y edad
c) Que cada persona tenga una probabilidad conocida y mayor que cero

**3.** Una encuesta tiene un margen de ±4 %. Para reducirlo a ±2 % con el mismo diseño, la muestra debe ser, aproximadamente…
a) el doble
b) cuatro veces mayor
c) ocho veces mayor

**4.** Se entrevista cada año a una muestra nueva de 2.000 personas con las mismas preguntas. Este diseño estima…
a) el cambio neto de la población
b) el cambio individual de cada persona
c) el efecto causal del paso del tiempo

**5.** «¿Está de acuerdo en que los deberes y los exámenes generan estrés?». El defecto principal de la pregunta es que…
a) utiliza una doble negación
b) ofrece opciones incompletas
c) pregunta dos cosas a la vez

### Soluciones

**1 a.** Se eligen al azar grupos naturales y se estudia a todos sus miembros; en el estratificado habría estudiantes de todos los grupos. **2 c.** Las probabilidades pueden ser distintas si se conocen; imitar proporciones es propio de las cuotas. **3 b.** El margen está elevado al cuadrado en la fórmula: de 601 a 2.401 personas. **4 a.** Al cambiar las personas, solo se conoce el saldo global; para el cambio individual hace falta un panel. **5 c.** Es una doble pregunta: alguien puede opinar distinto de los deberes y de los exámenes; además, el formato «de acuerdo» favorece la aquiescencia.
