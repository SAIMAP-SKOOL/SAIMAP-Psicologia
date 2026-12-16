// SAIMAP Psicología · Psicometría · Unidades 09–12
window.COURSE.units.push(
{ n: 9, t: "Aplicar la precisión a personas y grupos", cap: 3, pir: "alta", mods: [
  { t: "Intervalos para la puntuación verdadera",
    tip: "Una puntuación debe acompañarse de un margen de error. El intervalo clásico se centra en la puntuación observada y suma y resta z veces el error típico de medida. El de regresión se centra en la puntuación verdadera estimada, más próxima a la media, y el de Chebychev no supone ninguna forma del error, pero es muy ancho. El 95 % describe el procedimiento, no la probabilidad de un intervalo concreto.",
    v: [
      "Intervalo clásico=Margen centrado en la puntuación observada que supone errores normales",
      "Regresión a la media=Acercamiento de la puntuación verdadera estimada al promedio del grupo",
      "Error típico de medida=Valor que se multiplica por z para obtener el margen del intervalo clásico",
      "Error de estimación=Error típico de medida multiplicado por la raíz del coeficiente de fiabilidad",
      "Desigualdad de Chebychev=Vía que no supone ninguna forma para los errores y da márgenes muy anchos",
      "Nivel de confianza=Porcentaje de intervalos que contendrían el valor verdadero al repetir el proceso",
      "Puntuación verdadera estimada=Centro del intervalo que se construye con el modelo de regresión",
      "Error sistemático=Desviación que el intervalo no recoge y que es un problema de validez"
    ],
    g: [
      "El intervalo construido con el modelo de regresión se centra en la puntuación ___.|verdadera estimada|observada directa|media del grupo",
      "Cuanto ___ es la fiabilidad, mayor es el desplazamiento de la estimación hacia la media.|menor|mayor|más estable",
      "Para garantizar el 95 % con Chebychev hay que alejarse ___ errores típicos.|4,47|1,96|2,58",
      "Si la fiabilidad fuera 0, la mejor estimación para cualquier persona sería ___.|la media del grupo|su puntuación observada|la puntuación máxima",
      "El intervalo de confianza de una puntuación cubre solo el error ___.|aleatorio|sistemático|de validez"
    ],
    tf: [
      "A una persona con un CI observado de 70 le corresponde, por regresión, una puntuación verdadera estimada algo mayor que 70.|V",
      "Un intervalo del 95 % ya calculado tiene un 95 % de probabilidad de contener la puntuación verdadera.|F|El 95 % describe el procedimiento: de muchos intervalos así construidos, unos 95 de cada 100 la contendrían.",
      "La regresión a la media solo corrige las puntuaciones altas, porque son las que se benefician de la suerte.|F|Actúa en las dos direcciones: las puntuaciones bajas también se acercan a la media.",
      "Con una fiabilidad de 1, la puntuación verdadera estimada por regresión coincide con la observada.|V"
    ],
    q: [
      "Una persona obtiene 130 en un test con media 100 y fiabilidad 0,80. ¿Cuál es su puntuación verdadera estimada por regresión?|124|104|126|0,80 × (130 − 100) + 100 da 124. La estimación se acerca a la media del grupo.",
      "Un paciente obtiene 60 en una escala con desviación típica 10 y fiabilidad 0,91. ¿Cuál es su intervalo clásico del 95 %?|De 54 a 66|De 57 a 63|De 40 a 80|El error típico de medida es 10 × √0,09, es decir, 3. Con 1,96 × 3 el margen es de 5,9 puntos.",
      "Un test tiene un error típico de medida de 5 y una fiabilidad de 0,64. ¿Cuánto vale el error de la puntuación verdadera estimada?|4,0|3,2|3,0|Se multiplica por la raíz de la fiabilidad: 5 × 0,80 da 4. Con 0,64 sin raíz saldría 3,2.",
      "¿Qué exige el intervalo de regresión que no exige el clásico?|Conocer la media del grupo de referencia|Asumir un error distinto por persona|Renunciar a la normalidad del error|La estimación se desplaza hacia la media, así que hay que decidir qué grupo se toma como referencia."
    ],
    inc: [
      "Sobre los intervalos para la puntuación verdadera|Un intervalo estrecho garantiza que el test mide bien el constructo|El de Chebychev es el más ancho porque no supone ninguna forma|El de regresión resulta más estrecho que el clásico del mismo nivel|El intervalo cubre el error aleatorio. Que el test mida el constructo es una cuestión de validez."
    ],
    seq: [
      "Intervalo de regresión, ya estimada la puntuación verdadera|Calcular el error típico de medida>Obtener con él el error de estimación>Multiplicar el error de estimación por el valor z>Sumar y restar ese margen a la puntuación estimada"
    ],
    cls: [
      "Tipo de intervalo|Clásico: centrado en la puntuación observada; margen con el error típico de medida|Regresión: desplazado hacia la media; exige un grupo de referencia|Chebychev: sin supuestos sobre la forma; 4,47 errores típicos para el 95 %"
    ] },
  { t: "Diferencias entre puntuaciones y cambio fiable",
    tip: "Al restar dos puntuaciones, sus errores se acumulan, de modo que una diferencia tiene más error que cada puntuación por separado. Su fiabilidad baja cuanto más correlacionan los dos test. El índice de cambio fiable de Jacobson y Truax (1991) indica si un cambio supera el error de medida. No prueba por sí solo que el cambio sea clínicamente significativo ni que se deba al tratamiento.",
    v: [
      "Error típico de la diferencia=Raíz de la suma de los cuadrados de los dos errores típicos de medida",
      "Índice de cambio fiable=Resta entre dos medidas de la misma persona dividida por su error típico",
      "Jacobson y Truax (1991)=Autores que propusieron un índice para valorar el cambio individual",
      "Cambio mínimo fiable=Puntos que hay que superar para descartar el error de medida como explicación",
      "Cambio clínicamente significativo=Además de fiable, lleva a la zona propia de la población sin el problema",
      "Diferencia infrecuente=La que se da en poca gente, según se consulta en los baremos",
      "Diferencia relevante=La que tiene consecuencias en la vida de la persona",
      "Fiabilidad de las diferencias=Precisión de una resta de test, menor cuanto más correlacionan entre sí"
    ],
    g: [
      "Al restar dos puntuaciones, sus errores de medida ___.|se acumulan|se compensan|se anulan",
      "Cuanto más correlacionan dos test, ___ fiable es la diferencia entre ellos.|menos|más|igual de",
      "Al 95 %, un cambio es fiable si el valor absoluto del índice supera ___.|1,96|1,64|2,58",
      "Para comparar dos puntuaciones de un perfil, ambas deben estar en la misma ___.|escala|muestra|ocasión",
      "Para saber si una diferencia es infrecuente hay que consultar ___.|los baremos|el error típico|la fiabilidad"
    ],
    tf: [
      "Dos test muy fiables pueden dar lugar a una diferencia poco fiable.|V",
      "Una diferencia estadísticamente significativa entre dos puntuaciones es, por ello, poco frecuente en la población.|F|Puede ser significativa y darse en mucha gente. La frecuencia se consulta en los baremos.",
      "Un índice de cambio fiable de −2,40 tras una terapia demuestra que la mejoría se debe al tratamiento.|F|Solo indica que el cambio supera el error de medida. Para atribuirlo a la terapia hace falta un diseño con comparación.",
      "Jacobson y Truax exigían que el cambio fuera fiable y que la persona pasara a una zona propia de la población sin el problema.|V"
    ],
    q: [
      "Una paciente baja de 40 a 25 en una escala de depresión con un error típico de medida de 5. ¿Qué se concluye al 95 %?|Que el cambio es fiable|Que el cambio no es fiable|Que la terapia es eficaz|El índice es −15 / (5 × √2), es decir, −2,12. Supera 1,96 en valor absoluto, pero no informa de la causa.",
      "Dos escalas de un perfil tienen errores típicos de medida de 3 y 4. ¿Qué diferencia hace falta al 95 %?|9,8 puntos|13,7 puntos|6,9 puntos|El error de la diferencia es √(9 + 16), es decir, 5. Por 1,96 da 9,8. Sumar 3 y 4 sin elevar al cuadrado daría 13,7.",
      "Dos test con varianzas iguales tienen fiabilidades de 0,90 y 0,80 y correlacionan 0,50. ¿Qué fiabilidad tiene su diferencia?|0,70|0,85|0,35|(0,85 − 0,50) / (1 − 0,50) da 0,70. La media de las dos fiabilidades, 0,85, no descuenta la correlación.",
      "Un paciente mejora 12 puntos y el cambio mínimo fiable de la escala es 12,4. ¿Qué interpretación es correcta?|No se puede descartar el error de medida|Se ha demostrado que no hay mejoría|La mejoría es fiable, pero no clínica|No alcanzar el umbral no demuestra ausencia de mejoría. El instrumento no permite descartar el error."
    ],
    inc: [
      "Sobre la comparación de puntuaciones|Restar dos test elimina el error y deja la varianza verdadera|El error de la diferencia supera al de cada puntuación|El cambio fiable no identifica la causa de la mejoría|Al restar desaparece la varianza verdadera común y queda sobre todo el error."
    ],
    seq: [
      "Comprobar si un cambio es fiable|Calcular el error típico de medida>Multiplicarlo por √2 para obtener el error de la diferencia>Dividir entre ese error la puntuación final menos la inicial>Comparar el resultado con ±1,96"
    ],
    cls: [] },
  { t: "Alargar el test y ampliar la muestra",
    tip: "Spearman-Brown predice la fiabilidad al multiplicar por k la longitud del test con ítems paralelos. La mejora tiene rendimientos decrecientes. El coeficiente también sube en grupos heterogéneos y baja en los homogéneos, aunque el error típico de medida no cambie. Tener más personas parecidas no hace más fiable el test: solo hace más precisa la estimación de su fiabilidad.",
    v: [
      "Spearman-Brown=Fórmula que predice la fiabilidad al cambiar la longitud del test",
      "k en Spearman-Brown=Número de veces que se multiplica la longitud del test",
      "Rendimientos decrecientes=Cada ampliación del test mejora la fiabilidad menos que la anterior",
      "Ítems paralelos=Condición que deben cumplir las preguntas nuevas para que valga la predicción",
      "Grupo heterogéneo=Mucha varianza verdadera, por lo que el coeficiente de fiabilidad sube",
      "Grupo homogéneo=Poca varianza verdadera, por lo que el coeficiente de fiabilidad baja",
      "Test de velocidad=Prueba en la que la consistencia interna sale inflada",
      "Corrección subjetiva=Forma de puntuar que introduce error y rebaja el coeficiente"
    ],
    g: [
      "Si el número de ítems necesario sale 41,1, se redondea a ___.|42|41|40",
      "Aplicar Spearman-Brown con k menor que 1 sirve para ___ el test.|acortar|alargar|equiparar",
      "La corrección de las dos mitades es el caso particular en que k vale ___.|2|1|0,5",
      "Reducir a la mitad un test con fiabilidad 0,90 la deja en ___.|0,82|0,45|0,95",
      "Con ítems más discriminativos y de dificultad ___, el coeficiente de fiabilidad sube.|media|extrema|muy baja"
    ],
    tf: [
      "Al duplicar su longitud, un test con fiabilidad 0,80 gana menos que uno con fiabilidad 0,50.|V",
      "Un grupo más homogéneo aumenta la fiabilidad, porque las personas responden de forma más parecida.|F|La reduce: hay menos varianza verdadera con el mismo error.",
      "Si el grupo es menos variable, en el modelo clásico aumenta el error típico de medida y por eso baja el coeficiente.|F|En el modelo, el error típico de medida se mantiene constante. Lo que cambia es el coeficiente.",
      "Añadir tantos ítems que la gente se canse puede impedir la mejora que predice Spearman-Brown.|V"
    ],
    q: [
      "Un test de 10 ítems tiene una fiabilidad de 0,60 y se quiere llegar a 0,90. ¿Cuántos ítems paralelos hay que añadir?|50|60|15|k es 0,90 × 0,40 / (0,60 × 0,10), es decir, 6. El total son 60 ítems, así que se añaden 50.",
      "Un test con fiabilidad 0,50 se alarga hasta el triple con ítems paralelos. ¿Qué fiabilidad se espera?|0,75|0,67|0,83|3 × 0,50 / (1 + 2 × 0,50) da 0,75. El valor 0,67 corresponde a duplicar el test.",
      "Un test con fiabilidad 0,90 y desviación típica 20 se aplica a un grupo con desviación típica 10. Si el error no cambia, ¿qué coeficiente se espera?|0,60|0,80|0,45|1 − 400 × 0,10 / 100 da 0,60. Con desviaciones típicas en lugar de varianzas saldría 0,80.",
      "Un equipo quiere mejorar la fiabilidad y pasa de 200 a 800 participantes del mismo perfil. ¿Qué conseguirá?|Una estimación más precisa|Un coeficiente más elevado|Un error de medida menor|Más personas parecidas no hacen más fiable el test. El coeficiente subiría si aportaran diversidad."
    ],
    inc: [
      "Sobre los factores que influyen en la fiabilidad|Duplicar el número de ítems duplica el coeficiente|Un grupo más diverso suele elevar el coeficiente|Las condiciones de aplicación variables la rebajan|Con una fiabilidad de 0,50, duplicar el test con ítems paralelos la lleva a 0,67, no a 1."
    ],
    seq: [],
    cls: [
      "Efecto sobre el coeficiente de fiabilidad|Sube: más ítems paralelos; grupo más heterogéneo; ítems más discriminativos|Baja: corrección subjetiva; grupo más homogéneo; acortar el test"
    ] },
  { t: "Generalizabilidad y test de dominio",
    tip: "La teoría de la generalizabilidad separa las fuentes de error, llamadas facetas. El estudio G estima los componentes de varianza y el estudio D decide cómo medir. El coeficiente G sirve para decisiones relativas, y Φ, para las absolutas, por lo que Φ nunca supera a G. En los test de dominio interesa la consistencia de la clasificación: si cada persona quedaría en el mismo lado del corte.",
    v: [
      "Faceta=Fuente de error que se estudia por separado, como jueces, temas u ocasiones",
      "Estudio G=Estima los componentes de varianza de personas, jueces y sus interacciones",
      "Estudio D=Usa los componentes de varianza para decidir cuántos jueces u ocasiones compensan",
      "Coeficiente G=Precisión para decisiones relativas, análoga al coeficiente de fiabilidad",
      "Coeficiente Φ=Precisión para decisiones absolutas, que cuenta como error la severidad de los jueces",
      "Proporción de acuerdo=Parte de las personas que reciben la misma clasificación en dos formas",
      "Kappa=Índice de acuerdo que descuenta las coincidencias debidas al azar",
      "Coeficiente de Livingston=Tiene en cuenta la distancia entre la media del grupo y el punto de corte"
    ],
    g: [
      "La teoría de la generalizabilidad estima la varianza de cada faceta con la lógica del análisis ___.|de varianza|factorial|de regresión",
      "En un concurso en el que solo cuenta el orden entre candidatos se usa el coeficiente ___.|G|Φ|kappa",
      "Si la media del grupo coincide con el corte, el coeficiente de Livingston equivale a ___.|la fiabilidad|la kappa|la unidad",
      "Decidir cuántos jueces compensan corresponde al estudio ___.|D|G|piloto",
      "La teoría de la generalizabilidad se debe a ___ y colaboradores (1972).|Cronbach|Livingston|Hambleton"
    ],
    tf: [
      "El coeficiente Φ puede superar a G cuando los jueces son muy severos.|F|Φ añade como error la severidad de los jueces, así que nunca es mayor que G.",
      "En un test de dominio, un coeficiente clásico bajo puede convivir con decisiones de apto o no apto acertadas.|V",
      "Si la media del grupo se aleja del corte, el coeficiente de Livingston aumenta.|V",
      "Un coeficiente de Livingston alto indica que el error de medida de cada persona es menor.|F|No reduce el error individual, y quienes quedan junto al corte siguen siendo los casos difíciles."
    ],
    q: [
      "Un examen práctico se aprueba con una nota mínima fija y lo puntúan varios jueces. ¿Qué coeficiente interesa?|El coeficiente Φ|El coeficiente G|El coeficiente alfa|Es una decisión absoluta: importa el nivel alcanzado y la severidad de los jueces también es error.",
      "Dos jueces puntúan a todos. Los componentes de varianza son 8 para personas, 2 para jueces y 4 para el residuo. ¿Cuánto vale G?|0,80|0,73|0,67|8 / (8 + 4/2) da 0,80. Al incluir también a los jueces se obtiene Φ, que es 0,73.",
      "De 100 aspirantes, 60 aprueban las dos formas de un test, 25 suspenden ambas y 15 cambian de resultado. ¿Qué proporción de acuerdo hay?|0,85|0,60|0,70|Se suman las dos clasificaciones coincidentes: (60 + 25) / 100. Para descontar el azar se añade kappa.",
      "Un test tiene fiabilidad 0,60 y varianza 25, y la media está a 5 puntos del corte. ¿Cuánto vale el coeficiente de Livingston?|0,80|0,60|0,90|(0,60 × 25 + 25) / (25 + 25) da 40 / 50, es decir, 0,80. Valdría 0,60 si la media coincidiera con el corte."
    ],
    inc: [
      "Sobre la generalizabilidad|Reúne todo el error en un único componente aleatorio|Distingue entre decisiones relativas y absolutas|Estima la varianza que aporta cada faceta|Reunir todo el error en un solo componente es propio de la teoría clásica. La generalizabilidad lo separa en facetas."
    ],
    seq: [],
    cls: [
      "Tipo de decisión|Relativa: orden en un concurso; coeficiente G|Absoluta: examen con nota mínima; coeficiente Φ; la severidad de los jueces es error"
    ] }
] },
{ n: 10, t: "Examinar los ítems uno a uno", cap: 4, pir: "alta", mods: [
  { t: "¿Fácil o difícil? La proporción de aciertos",
    tip: "El índice de dificultad p es la proporción de aciertos, de modo que un valor alto indica un ítem fácil. La varianza de un ítem dicotómico es p·q y alcanza su máximo, 0,25, cuando p vale 0,50. La corrección del azar descuenta los aciertos esperables por adivinación. El índice depende de la muestra y no tiene sentido en los test de comportamiento típico, donde se habla de intensidad.",
    v: [
      "Índice de dificultad=Proporción de personas que aciertan el ítem",
      "Varianza del ítem dicotómico=Producto de la proporción de aciertos por la de fallos",
      "Análisis cualitativo de ítems=Revisión de si cada pregunta es clara y pertinente",
      "Análisis cuantitativo de ítems=Estudio de cómo se comportan las preguntas con datos reales",
      "Corrección del azar=Descuento de los aciertos esperables por adivinación",
      "Intensidad del ítem=Término que sustituye a la dificultad en el comportamiento típico",
      "p de 0,50=Valor en el que la varianza de un ítem 0/1 es máxima",
      "Dificultad próxima al corte=La que interesa para decidir quién supera un nivel"
    ],
    g: [
      "La varianza máxima de un ítem dicotómico es ___.|0,25|0,50|1,00",
      "La fórmula clásica de corrección supone que todo error procede ___.|del azar|de la fatiga|de una idea equivocada",
      "Con cuatro opciones, la dificultad que más diferencia se sitúa en torno a ___.|0,625|0,500|0,250",
      "En las pruebas de rendimiento es habitual empezar con unos pocos ítems muy ___.|fáciles|difíciles|discriminativos",
      "En un ítem de ansiedad puntuado de 1 a 5 se estudian la ___ y la dispersión.|media|dificultad|facilidad"
    ],
    tf: [
      "Un ítem con un índice de dificultad de 0,90 es muy difícil.|F|Lo acierta el 90 % de las personas: es muy fácil en esa muestra.",
      "La corrección clásica del azar puede tratar como adivinación errores debidos a un conocimiento parcial.|V",
      "Como la varianza es máxima con p de 0,50, todos los ítems de un test deben tener esa dificultad.|F|Depende del uso: para seleccionar a unos pocos, por ejemplo, convienen dificultades próximas al corte.",
      "Un ítem que aciertan todas las personas tiene una varianza nula.|V"
    ],
    q: [
      "En un ítem de cuatro opciones hay 70 aciertos y 30 errores entre 100 personas. ¿Cuánto vale la p corregida?|0,60|0,70|0,40|(70 − 30/3) / 100 da 0,60. Restar todos los errores sin dividirlos entre 3 daría 0,40.",
      "Una alumna contesta un examen de 50 preguntas con tres opciones: 36 aciertos, 10 errores y 4 omisiones. ¿Cuál es su puntuación corregida?|31|26|29|36 − 10/2 da 31. Se divide entre el número de opciones menos una, y las omisiones no restan.",
      "Un ítem lo aciertan 180 de 200 personas. ¿Cuál es su varianza?|0,09|0,90|0,30|p es 0,90 y q es 0,10: su producto es 0,09. El valor 0,30 es la desviación típica.",
      "Se quiere seleccionar a unas pocas personas con un nivel muy alto. ¿Qué ítems convienen más?|Los de p baja, cerca del corte|Los de p alta, para dar confianza|Los de p media, por su varianza|Para decidir quién supera un nivel interesan dificultades próximas al corte, que aquí es exigente."
    ],
    inc: [
      "Sobre el índice de dificultad|Es una propiedad fija del ítem, igual en toda muestra|Funciona en realidad como un índice de facilidad|Se aplica en los test de rendimiento máximo|La p depende de la muestra: la misma pregunta puede ser difícil en primero y fácil en un máster."
    ],
    seq: [],
    cls: [] },
  { t: "¿Distingue a quien sabe de quien no?",
    tip: "La discriminación indica si aciertan más quienes tienen más nivel. El índice D resta las proporciones de acierto de los grupos superior e inferior, habitualmente el 27 % de cada extremo. La correlación ítem-total corregida excluye el propio ítem del total. Un valor negativo es una señal de alarma: clave errónea, enunciado ambiguo o ítem inverso sin recodificar.",
    v: [
      "Índice D=Resta entre las proporciones de acierto de los grupos superior e inferior",
      "Discriminación=Capacidad de un ítem para diferenciar a quienes tienen más y menos nivel",
      "Kelley (1939)=Recomendó formar los grupos extremos con el 27 % de las personas",
      "Ebel (1965)=Propuso los cortes orientativos más citados para interpretar D",
      "Correlación ítem-total corregida=Relación del ítem con la suma de los demás, sin contarlo a él",
      "Biserial puntual=Correlación de Pearson aplicada a una variable 0/1",
      "Biserial=Supone una variable continua y normal tras el acierto o el error",
      "Discriminación negativa=Aciertan más las personas con menos nivel"
    ],
    g: [
      "Según los cortes de Ebel, un ítem con una D inferior a ___ debe descartarse o rehacerse.|0,20|0,30|0,40",
      "La inflación de la correlación ítem-total sin corregir es mayor en los test ___.|cortos|largos|fáciles",
      "Con los mismos datos, la correlación biserial es, en valor absoluto, ___ que la biserial puntual.|mayor|menor|más estable",
      "Si todas las personas aciertan un ítem, su índice D vale ___.|0|1|−1",
      "Con 300 personas, cada grupo extremo formado según Kelley tiene ___.|81 personas|27 personas|150 personas"
    ],
    tf: [
      "Un ítem con D de −0,45 discrimina bien, porque lo que importa es el tamaño y no el signo.|F|El signo importa: aciertan más quienes tienen menos nivel, y el ítem trabaja en contra del test.",
      "Un ítem muy fácil situado al principio puede tener una D baja y, aun así, cumplir su función.|V",
      "La correlación ítem-total corregida se calcula con el total del test sin ese ítem.|V",
      "Un ítem con alta discriminación garantiza que el test mide el constructo que pretende.|F|Solo indica que va en la dirección del total. Si el total mide otra cosa, el ítem también la medirá."
    ],
    q: [
      "En grupos extremos de 50 personas, aciertan un ítem 35 del superior y 15 del inferior. ¿Cuánto vale D?|0,40|0,20|0,50|35/50 − 15/50 es 0,70 − 0,30, es decir, 0,40. Según Ebel, una discriminación muy buena.",
      "En una escala de ansiedad, «me siento tranquilo» correlaciona −0,50 con el total. ¿Qué conviene comprobar primero?|Si se recodificó antes de sumar|Si es demasiado fácil para la muestra|Si convendría eliminarlo del test|Es un ítem redactado en sentido contrario. Si se sumó sin invertir, puede ser excelente una vez recodificado.",
      "¿Qué coeficiente relaciona el total con un ítem de acierto o error tratado como dicotómico real?|Biserial puntual|Biserial|Tetracórica|La biserial supone, en cambio, un continuo normal partido en dos tras la respuesta.",
      "¿Por qué se prefiere la correlación ítem-total corregida a la no corregida?|Evita que el ítem se correlacione consigo|Descuenta los aciertos debidos al azar|Compensa la dificultad extrema del ítem|El ítem forma parte del total, y esa parte común infla la correlación, sobre todo en test cortos."
    ],
    inc: [
      "Sobre la discriminación de los ítems|El índice D va de 0 a 1 y no depende de la dificultad|Una clave mal puesta puede dar una D negativa|La correlación ítem-total usa a todas las personas|D va de −1 a +1 y depende de la dificultad: si todos aciertan o todos fallan, vale 0."
    ],
    seq: [
      "Cálculo del índice D|Ordenar a las personas por su puntuación total>Tomar el 27 % superior y el inferior>Calcular la proporción de aciertos de cada grupo>Restar la del inferior a la del superior"
    ],
    cls: [
      "Valoración de D según Ebel|Muy buena: 0,45; 0,52|Conviene revisar: 0,22; 0,27|Descartar o rehacer: 0,10; 0,15"
    ] },
  { t: "Qué aportan las opciones incorrectas",
    tip: "Un distractor funciona si lo elige más el grupo bajo que el alto, si atrae al menos a un 5 % de las personas y si no supera a la clave en el grupo alto. Los patrones anómalos sugieren hipótesis: una clave errónea, un enunciado ambiguo o una opción absurda. Según Rodriguez (2005), tres opciones suelen bastar. Con muestras pequeñas hay que interpretar los recuentos con prudencia.",
    v: [
      "Análisis de distractores=Recuento de quién elige cada opción en los grupos alto y bajo",
      "Distractor=Opción incorrecta que debe atraer sobre todo a quien no sabe",
      "Regla del 5 %=Porcentaje mínimo orientativo de personas que deben elegir cada opción incorrecta",
      "Recuentos de un piloto pequeño=Sirven para detectar problemas gruesos, no para dictar sentencia",
      "Opción que nadie elige=Suele ser absurda o delatarse por su redacción",
      "Muchas omisiones=Sugieren enunciado confuso, falta de tiempo o penalización",
      "Valor diagnóstico del distractor=Utilidad de una opción que recoge un error conceptual muy extendido",
      "Reparto del grupo alto=Elección dispersa que sugiere enunciado ambiguo o contenido no aprendido"
    ],
    g: [
      "Visto por separado, un distractor que funciona tiene una discriminación ___.|negativa|positiva|nula",
      "Si el grupo alto prefiere un distractor, hay que sospechar de ___.|una clave errónea|la falta de tiempo|un error muy extendido",
      "Como regla práctica, cada distractor debe elegirlo al menos un ___ de las personas.|5 %|27 %|15 %",
      "Ante un distractor que nadie elige, suele ser mejor ___ que buscar un sustituto forzado.|eliminarlo|invertirlo|duplicarlo",
      "Un ítem de cuatro opciones con un distractor absurdo funciona como uno de ___.|tres|cuatro|cinco"
    ],
    tf: [
      "Un distractor funciona bien cuando lo eligen por igual el grupo alto y el grupo bajo.|F|Debe elegirlo más el grupo bajo, lo contrario que la clave.",
      "Un distractor que atrae a casi todo el grupo bajo puede ser útil porque señala un error conceptual extendido.|V",
      "Pasar de tres a cinco opciones suele mejorar de forma relevante las puntuaciones.|F|Según Rodriguez (2005), tres opciones suelen bastar, y los distractores de más acaban a menudo en relleno.",
      "En un piloto con 30 personas, que nadie elija un distractor puede deberse a la casualidad.|V"
    ],
    q: [
      "Con 40 personas por grupo, la clave la eligen 12 del grupo alto y 10 del bajo, y la opción B, 25 del alto y 8 del bajo. ¿Qué se revisa primero?|Si B es la clave real|Si B resulta absurda|Si falta tiempo al grupo|El grupo alto prefiere B: puede haber una clave errónea o dos respuestas defendibles.",
      "Con 50 personas por grupo, ¿qué reparto corresponde al distractor que mejor funciona?|4 del alto y 18 del bajo|18 del alto y 4 del bajo|11 del alto y 11 del bajo|Un buen distractor atrae a bastantes personas y lo elige más el grupo bajo que el alto.",
      "En un ítem de cuatro opciones, un distractor lo elige el 1 % de 500 personas. ¿Qué decisión es más razonable?|Eliminarlo y dejar tres opciones|Conservarlo por su buena calidad|Convertirlo en una segunda clave|No llega al 5 % orientativo, y con tres opciones el ítem suele perder muy poco.",
      "Al analizar un ítem, el grupo alto se reparte entre todas las opciones. ¿Qué hipótesis es más plausible?|El enunciado es ambiguo|Un distractor es absurdo|El ítem es demasiado fácil|También puede ocurrir que el contenido no se haya aprendido. En ambos casos, quien más puntúa no identifica la clave."
    ],
    inc: [
      "Sobre el análisis de distractores|Deben repartirse siempre las respuestas en partes iguales|Deben resultar poco convincentes para quien sabe|Preguntar por qué se eligió cada opción ayuda a revisarlos|El reparto igual es solo un punto de partida. Importa más que atraigan a alguien y en la dirección correcta."
    ],
    seq: [],
    cls: [
      "Patrón observado y posible causa|Clave dudosa: el grupo alto prefiere un distractor; hay dos respuestas defendibles|Opción inútil: nadie la elige; se delata por su redacción|Error extendido: atrae a casi todo el grupo bajo; tiene valor diagnóstico"
    ] },
  { t: "Elegir ítems: aportación a la fiabilidad y a la validez",
    tip: "El índice de fiabilidad del ítem multiplica su desviación típica por su correlación con el total, y el de validez, por su correlación con un criterio externo. El cociente entre las sumas de validez y de fiabilidad da el coeficiente de validez del test. Según la paradoja de la atenuación (Loevinger, 1954), un test muy homogéneo puede predecir peor un criterio complejo. Ningún ítem se elimina solo por un número.",
    v: [
      "Índice de fiabilidad del ítem=Desviación típica del ítem por su correlación con el total",
      "Índice de validez del ítem=Desviación típica del ítem por su correlación con un criterio externo",
      "Criterio externo=Aquello que se quiere predecir con el test",
      "Paradoja de la atenuación=Aumentar mucho la homogeneidad puede reducir la validez",
      "Loevinger (1954)=Referencia del conflicto entre homogeneidad y validez",
      "Desviación típica dicotómica=Raíz del producto de las proporciones de aciertos y de fallos",
      "Suma de índices de fiabilidad=Equivale a la desviación típica del test si se usa el total completo",
      "Comprobación con datos nuevos=Protege de elegir ítems por las casualidades de una muestra"
    ],
    g: [
      "La suma de los índices de ___ de los ítems es la desviación típica del test.|fiabilidad|validez|dificultad",
      "Para predecir un criterio complejo conviene conservar ítems ___.|variados|idénticos|muy fáciles",
      "Para medir un único rasgo con precisión pesa más el índice de ___ del ítem.|fiabilidad|validez|dificultad",
      "Los ítems elegidos por sus índices en una muestra suelen rendir algo ___ en otra.|peor|mejor|más rápido",
      "En un ítem dicotómico, el índice de fiabilidad usa la ___ de p·q.|raíz|mitad|inversa"
    ],
    tf: [
      "Eliminar un ítem puede subir el alfa y, a la vez, bajar la correlación del test con el criterio.|V",
      "El índice de validez de un ítem se obtiene con su correlación con el total del test.|F|Se usa la correlación con un criterio externo. Con el total se obtiene el índice de fiabilidad.",
      "El ítem que menos se parece a los demás es siempre el que menos ayuda a predecir.|F|Puede recoger una parte del criterio que los demás no cubren y ser el que mejor predice.",
      "Si un ítem es el único que pregunta por una faceta, quitarlo deja un hueco en la tabla de especificaciones.|V"
    ],
    q: [
      "Un ítem dicotómico tiene una p de 0,50 y correlaciona 0,60 con el total. ¿Cuál es su índice de fiabilidad?|0,30|0,15|0,60|La desviación típica es √0,25, es decir, 0,50, y 0,50 × 0,60 da 0,30. Con la varianza saldría 0,15.",
      "En un test, los índices de validez de los ítems suman 0,60 y los de fiabilidad, 1,50. ¿Cuál es el coeficiente de validez?|0,40|0,90|0,25|Se divide la suma de índices de validez entre la de índices de fiabilidad: 0,60 / 1,50 da 0,40.",
      "Una empresa quiere predecir un desempeño complejo. Un ítem correlaciona poco con el total y mucho con el criterio. ¿Qué conviene?|Conservarlo por su aportación|Eliminarlo para subir el alfa|Duplicarlo con ítems idénticos|Si el objetivo es predecir, pesa más el índice de validez. Quitarlo puede subir alfa y bajar la predicción.",
      "Un ítem tiene una p de 0,80 y correlaciona 0,50 con el criterio. ¿Cuál es su índice de validez?|0,20|0,08|0,40|√(0,80 × 0,20) es 0,40, y 0,40 × 0,50 da 0,20. Con la varianza, 0,16, saldría 0,08."
    ],
    inc: [
      "Sobre la selección de ítems|Cuanto más homogéneo es un test, mejor predice un criterio|Antes de eliminar un ítem conviene ver qué faceta cubre|La elección de índices depende del propósito del test|La paradoja de la atenuación describe lo contrario: la homogeneidad excesiva puede reducir la validez."
    ],
    seq: [],
    cls: [
      "Índice que interesa|Fiabilidad del ítem: usa la correlación con el total; medir un único rasgo|Validez del ítem: usa la correlación con el criterio; predecir un resultado complejo"
    ] }
] },
{ n: 11, t: "Qué significa que una interpretación sea válida", cap: 4, pir: "alta", mods: [
  { t: "De «correlaciona con algo» al argumento de validez",
    tip: "La validez es de las interpretaciones y los usos, no del test. Es cuestión de grado y un proceso abierto. El concepto pasó por una etapa operacional (Guilford), una trinitaria (contenido, criterio y constructo), una unificada (Messick, 1989) y una argumental (Kane, 2013). La red nomológica es de Cronbach y Meehl (1955), no de Messick.",
    v: [
      "Validez=Grado en que pruebas y teoría apoyan una interpretación y un uso",
      "Etapa operacional=Un test vale para todo aquello con lo que correlaciona",
      "Etapa trinitaria=Distingue tres clases: contenido, criterio y constructo",
      "Red nomológica=Relaciones que la teoría predice entre constructos y conductas observables",
      "Cronbach y Meehl (1955)=Plantearon cómo validar un constructo sin un criterio perfecto",
      "Messick (1989)=Describió la validez como un juicio global unificado",
      "Kane (2013)=Propuso explicitar las inferencias y poner a prueba la más débil",
      "Loevinger (1957)=Defendió que la validez de constructo abarcaba a las demás"
    ],
    g: [
      "La idea de que un test es válido para todo aquello con lo que correlaciona es de ___ (1946).|Guilford|Messick|Loevinger",
      "Messick distinguió en 1995 ___ aspectos de una validez única.|seis|tres|cinco",
      "El enfoque ___ busca el eslabón más débil de una cadena de inferencias.|argumental|operacional|trinitario",
      "La red nomológica se planteó para constructos sin un ___ perfecto.|criterio|test|baremo",
      "La etapa trinitaria animó a tratar la validez como una lista de ___.|casillas|inferencias|consecuencias"
    ],
    tf: [
      "La validez es cuestión de grado, no de sí o no.|V",
      "La red nomológica es una aportación de Messick a la validez unificada.|F|La propusieron Cronbach y Meehl (1955).",
      "Una vez validado en una muestra amplia, un test puede usarse con cualquier población.|F|La evidencia vale para una interpretación, un uso y una población concretos.",
      "Los seis aspectos de Messick son facetas de una sola validez y no seis clases separadas.|V"
    ],
    q: [
      "Un centro asigna tutorías con un cuestionario muy estable, pero no sabe si la tutoría ayuda a quien puntúa bajo. ¿Qué falta, según Kane?|Probar otra inferencia de la cadena|Repetir el estudio de estabilidad|Hallar un criterio sin ningún error|Cada inferencia pide pruebas distintas. Un buen dato de estabilidad no dice nada sobre el beneficio de la tutoría.",
      "Una investigadora espera que su escala de soledad se relacione con tener poco apoyo social y apenas con la estatura. ¿Qué concepto aplica?|La red nomológica|La validez aparente|El enfoque operacional|La teoría predice con qué debe relacionarse el constructo y con qué no (Cronbach y Meehl, 1955).",
      "¿Cuál era el inconveniente de la etapa operacional?|No explicaba por qué predecía|No usaba datos de correlación|No servía para predecir|Si la prueba predecía, se daba por buena, pero no se sabía qué se estaba midiendo.",
      "Para Borsboom, Mellenbergh y van Heerden (2004), un test es válido si…|el atributo existe y causa las medidas|las consecuencias de su uso son positivas|correlaciona con un criterio externo|Es una idea más simple y exigente que la de Messick, y forma parte del debate actual."
    ],
    inc: [
      "Sobre el concepto actual de validez|Es una propiedad del test que se comprueba una sola vez|Nuevos datos pueden reforzar o debilitar el argumento|Un dato sobre una inferencia no sirve para las demás|La validez es de las interpretaciones y los usos, y validar es un proceso abierto."
    ],
    seq: [
      "Evolución del concepto de validez|Operacional>Trinitaria>Unificada>Argumental"
    ],
    cls: [
      "Autor y aportación|Cronbach y Meehl: red nomológica; constructos sin criterio perfecto|Messick: juicio global unificado; seis aspectos|Kane: cadena de inferencias; buscar el eslabón más débil"
    ] },
  { t: "Las cinco fuentes de evidencia",
    tip: "Desde 1999, los Standards de AERA, APA y NCME no hablan de tipos de validez, sino de cinco fuentes de evidencia: contenido, procesos de respuesta, estructura interna, relaciones con otras variables y consecuencias. La edición vigente es la de 2014. Ni la fiabilidad, que es necesaria pero no suficiente, ni la validez aparente son una fuente.",
    v: [
      "Fuente de contenido=Examina si los ítems representan bien lo que se quiere medir",
      "Procesos de respuesta=Examina si las personas contestan pensando en lo que se pretende",
      "Estructura interna=Examina si los ítems se agrupan como predice la teoría",
      "Relaciones con otras variables=Incluye las antiguas validez de criterio, convergente y discriminante",
      "Consecuencias=Examina qué efectos tiene usar el test",
      "Validez aparente=Que el test parezca medir lo que pretende a ojos de quien lo contesta",
      "Standards=Referencia internacional elaborada por AERA, APA y NCME",
      "Fiabilidad=Condición necesaria, pero no suficiente, para una interpretación válida"
    ],
    g: [
      "La edición vigente de los Standards es la de ___.|2014|1999|1985",
      "Los Standards dejaron de hablar de «tipos de validez» en la edición de ___.|1999|1985|2014",
      "El análisis factorial aporta evidencia sobre ___.|la estructura interna|el contenido|los procesos de respuesta",
      "La validez aparente influye sobre todo en ___ de quien responde.|la colaboración|la puntuación verdadera|la estabilidad",
      "En un examen de conocimientos, la fuente esencial es ___.|el contenido|la estructura interna|la validez aparente"
    ],
    tf: [
      "La fiabilidad es una de las cinco fuentes de evidencia de los Standards de 2014.|F|Es necesaria, pero no figura entre las cinco. Es una trampa típica del PIR.",
      "La antigua validez concurrente pertenece hoy a la fuente de relaciones con otras variables.|V",
      "A veces interesa que el objetivo de un test no sea evidente, para reducir las respuestas dirigidas a quedar bien.|V",
      "Una correlación alta con un criterio compensa que el cuestionario deje fuera la mitad del constructo.|F|Las fuentes no se compensan como las notas de un curso. Se valora la coherencia del conjunto."
    ],
    q: [
      "¿Cuál de estas es una fuente de evidencia de validez según los Standards de 2014?|Las consecuencias del uso|La fiabilidad de la medida|La validez aparente del test|Las otras cuatro son contenido, procesos de respuesta, estructura interna y relaciones con otras variables.",
      "Un equipo comprueba si una escala funciona igual en distintos países antes de comparar medias. ¿A qué fuente contribuye?|A la estructura interna|A las consecuencias|A los procesos de respuesta|La invarianza, como el análisis factorial, aporta evidencia sobre la estructura interna.",
      "Una báscula marca siempre tres kilos de más. ¿Qué ilustra este ejemplo?|Que lo consistente puede ser erróneo|Que lo erróneo nunca es consistente|Que la validez garantiza la precisión|Es muy consistente y se equivoca siempre: la fiabilidad es necesaria, pero no suficiente.",
      "En un cribado clínico, además de las consecuencias de los errores, interesa sobre todo…|la capacidad para distinguir casos|la apariencia de las preguntas|el número de ítems del cuestionario|Las fuentes que más pesan dependen de lo que se afirme y de lo que esté en juego."
    ],
    inc: [
      "Sobre las fuentes de evidencia|Todo test exige las cinco con la misma intensidad|Los Standards las describen en lugar de tipos de validez|Todas sirven a una interpretación y un uso|La evidencia necesaria depende de lo que se afirme y de lo que esté en juego."
    ],
    seq: [],
    cls: [
      "Fuente que aporta cada estudio|Estructura interna: análisis factorial; invarianza entre grupos|Relaciones con otras variables: correlación con otra escala; predicción de un criterio|Procesos de respuesta: pensar en voz alta; entrevista cognitiva"
    ] },
  { t: "El juicio de expertos sobre el contenido",
    tip: "La evidencia de contenido examina la relevancia de cada ítem y la representatividad del conjunto. La razón de validez de contenido de Lawshe va de −1 a +1 y vale 0 si la mitad de los jueces ve esencial el ítem. La V de Aiken y el I-CVI van de 0 a 1. Estos índices valoran ítem por ítem, así que también hay que preguntar qué falta.",
    v: [
      "Relevancia=Que cada ítem pertenezca al dominio que se mide",
      "Representatividad=Que el conjunto de ítems cubra el dominio sin huecos ni excesos",
      "CVR de Lawshe=Compara los votos de «esencial» con la mitad de los jueces",
      "V de Aiken=Índice de 0 a 1 basado en la puntuación de los jueces en una escala",
      "I-CVI=Proporción de jueces que consideran relevante el ítem",
      "Congruencia ítem-objetivo=Grado en que los jueces asignan el ítem a la faceta prevista",
      "Ayre y Scally (2014)=Recalcularon los valores críticos de la tabla original de Lawshe",
      "Infrarrepresentación del constructo=Fallo de representatividad: queda fuera parte del dominio"
    ],
    g: [
      "La congruencia ítem-objetivo se debe a Rovinelli y ___.|Hambleton|Lawshe|Beck",
      "El CVR de Lawshe vale 0 cuando ve esencial el ítem ___ de los jueces.|la mitad|ninguno|la totalidad",
      "El fallo de relevancia de un ítem se corresponde con la varianza ___ para el constructo.|irrelevante|verdadera|común",
      "Con pocos jueces se exige un CVR más alto porque coincidir por azar es más ___.|fácil|difícil|infrecuente",
      "El I-CVI es muy sencillo, pero no descuenta las coincidencias debidas ___.|al azar|a la dificultad|a la severidad"
    ],
    tf: [
      "Un índice de acuerdo excelente en todos los ítems asegura que el test cubre el dominio completo.|F|Los índices valoran ítem por ítem. El conjunto puede dejar fuera una faceta entera.",
      "Conviene contar también con personas de la población a la que se dirige el test.|V",
      "La V de Aiken puede tomar valores negativos si los jueces puntúan bajo.|F|Va de 0 a 1. El índice que puede ser negativo es el CVR de Lawshe.",
      "Los comentarios escritos de los jueces suelen ser más útiles para mejorar un ítem que su puntuación.|V"
    ],
    q: [
      "De 10 jueces, 8 consideran «esencial» un ítem. ¿Cuánto vale el CVR de Lawshe?|0,60|0,80|0,40|(8 − 5) / 5 da 0,60. El valor 0,80 es la proporción simple de jueces.",
      "Cinco jueces puntúan un ítem de 1 a 5 con 5, 5, 4, 4 y 4. ¿Cuánto vale la V de Aiken?|0,85|0,88|0,68|Al restar 1 quedan 4, 4, 3, 3 y 3, que suman 17. Entre 5 × 4 da 0,85. Sin restar 1 saldría 0,88 (22/25).",
      "Un examen final de cocina solo pregunta por postres, y los jueces ven relevante cada pregunta. ¿Qué falla?|La representatividad|La relevancia|La validez aparente|Cada ítem pertenece al dominio, pero el conjunto deja fuera el resto de la cocina.",
      "Con 10 jueces, el CVR de un ítem es −0,40. ¿Cuántos lo consideran esencial?|3 jueces|4 jueces|6 jueces|(3 − 5) / 5 da −0,40. Un valor negativo significa que lo ve esencial menos de la mitad."
    ],
    inc: [
      "Sobre los índices de validez de contenido|El CVR de Lawshe exige puntuar el ítem en una escala de 1 a 5|La V de Aiken indica qué parte del máximo posible se logra|El I-CVI es la proporción de jueces que lo ven relevante|En el CVR se pregunta si el ítem es esencial. La puntuación en una escala es propia de la V de Aiken."
    ],
    seq: [
      "Juicio de expertos|Definir el dominio y sus facetas>Elegir a las personas expertas>Pedir que valoren cada ítem sin influirse>Resumir el acuerdo y revisar los comentarios"
    ],
    cls: [
      "Índice de acuerdo|CVR de Lawshe: pregunta si es esencial; va de −1 a +1|V de Aiken: pide puntuar en una escala; resta el valor mínimo a cada puntuación|I-CVI: pregunta si es relevante; proporción simple de jueces"
    ] },
  { t: "Procesos de respuesta y consecuencias",
    tip: "Los procesos de respuesta se estudian pensando en voz alta, con entrevistas cognitivas, tiempos de respuesta y seguimiento ocular, y también importan los de quien puntúa. Una consecuencia negativa cuestiona la interpretación solo si procede de infrarrepresentación del constructo o de varianza irrelevante. Si el test mide bien, es un problema de política o de decisión sobre el uso.",
    v: [
      "Pensar en voz alta=La persona verbaliza sus pensamientos mientras contesta",
      "Entrevista cognitiva=Se pregunta después cómo se entendió el ítem y se eligió la opción",
      "Tiempos de respuesta=Permiten sospechar que no se ha leído el enunciado",
      "Seguimiento ocular=Muestra qué partes del ítem se miran y cuáles se ignoran",
      "Consecuencia prevista=Efecto buscado al usar un test",
      "Consecuencia no prevista=Efecto que no se buscaba, como dedicar las clases a entrenar la prueba",
      "Varianza irrelevante=Parte de la puntuación ajena al constructo",
      "Responsable del uso nuevo=Quien emplea el test para otra cosa y debe justificarlo"
    ],
    g: [
      "Para estudiar lo que ocurre ___ se pide a la persona que piense en voz alta.|mientras contesta|antes de contestar|al corregir la prueba",
      "Contestar en un segundo a un enunciado de tres líneas sugiere que ___.|no se ha leído|es muy claro|es muy relevante",
      "Si una prueba mide bien pero su uso tiene efectos indeseables, hay un problema de ___.|política|interpretación|fiabilidad",
      "Para los usos que recomienda, debe aportar pruebas ___.|quien construye el test|quien contesta el test|quien corrige el test",
      "Las entrevistas cognitivas resultan baratas y reveladoras en la fase ___.|piloto|de baremación|de equiparación"
    ],
    tf: [
      "Toda consecuencia negativa del uso de un test cuestiona la validez de sus puntuaciones.|F|Solo si procede de infrarrepresentación del constructo o de varianza irrelevante.",
      "Los procesos de respuesta incluyen también los de quien puntúa la prueba.|V",
      "Que los autores del test no previeran una consecuencia negativa demuestra un fallo de medida.|F|La falta de previsión importa para decidir el uso, pero no prueba por sí sola un fallo de medida.",
      "Los datos a favor de usar un cuestionario en investigación no lo legitiman para decidir una baja médica.|V"
    ],
    q: [
      "Una persona contesta que no le ha costado concentrarse porque está de vacaciones y no ha tenido que hacerlo. ¿Qué fuente revela el problema?|Los procesos de respuesta|La estructura interna|Las consecuencias del uso|La puntuación será baja por un motivo ajeno al constructo, y una entrevista cognitiva lo mostraría.",
      "Una prueba para telefonistas exige un vocabulario literario que el puesto no requiere, y perjudica a quienes aprendieron el idioma de adultos. ¿Qué ocurre?|Hay varianza irrelevante|Hay infrarrepresentación|Hay una diferencia real|La prueba mide algo ajeno al constructo, y eso cuestiona la interpretación de las puntuaciones.",
      "¿Qué distingue la entrevista cognitiva de pensar en voz alta?|Se indaga después de responder|Se mide el tiempo de respuesta|Se registra el movimiento ocular|Pensar en voz alta es simultáneo a la respuesta. La entrevista pregunta después cómo se entendió el ítem.",
      "Se implanta una prueba para ofrecer refuerzo de lectura, y el profesorado dedica las clases a entrenarla. ¿Qué tipo de consecuencia es?|Una no prevista|Una prevista|Una irrelevante|La prevista era que mejorase el alumnado con dificultades. Entrenar la prueba es un efecto no buscado."
    ],
    inc: [
      "Sobre los procesos de respuesta y las consecuencias|Son las dos fuentes más estudiadas en la práctica|Unas pocas entrevistas bastan para hallar malentendidos|La infrarrepresentación cuestiona la interpretación|Son las menos estudiadas en la práctica, aunque a menudo descubren los problemas más interesantes."
    ],
    seq: [],
    cls: [
      "Qué implica una consecuencia negativa|Cuestiona la interpretación: infrarrepresentación del constructo; varianza irrelevante|Problema de decisión sobre el uso: se mide bien con efectos indeseables; la diferencia entre grupos es real"
    ] }
] },
{ n: 12, t: "Predecir y decidir con test", cap: 4, pir: "alta", mods: [
  { t: "Correlación y regresión con un criterio",
    tip: "El coeficiente de validez es la correlación entre el test y un criterio externo, medido a la vez (concurrente), después (predictiva) o antes (retrospectiva). Con la recta de regresión se hace el pronóstico, y el error típico de estimación indica su margen. Incluso un coeficiente excelente para la EFPA, como 0,50, deja una predicción individual muy abierta.",
    v: [
      "Criterio=Variable externa que interesa pronosticar o que sirve de referencia",
      "Coeficiente de validez=Correlación entre el test y un criterio externo",
      "Evidencia concurrente=El test y el criterio se miden a la vez",
      "Evidencia predictiva=El criterio se mide después del test",
      "Error típico de estimación=Dispersión de los valores reales del criterio en torno a los pronosticados",
      "Coeficiente de determinación=Proporción de varianza del criterio asociada al test",
      "Validez incremental=Aumento de R² al añadir un test a los predictores ya usados",
      "Coeficiente de alienación=Parte de la incertidumbre que permanece tras el pronóstico"
    ],
    g: [
      "Si quien valora el criterio conoce el resultado del test, hay ___ del criterio.|contaminación|atenuación|restricción",
      "La correlación entre dos variables dicotómicas reales es el coeficiente ___.|phi|tetracórico|biserial",
      "Entre dos variables dicotomizadas a partir de un continuo se usa la correlación ___.|tetracórica|phi|biserial puntual",
      "Según la EFPA, un coeficiente de validez es inadecuado si es inferior a ___.|0,20|0,35|0,50",
      "Cuando el criterio se obtuvo antes que el test, la evidencia es ___.|retrospectiva|predictiva|concurrente"
    ],
    tf: [
      "Un coeficiente de validez de 0,50 permite pronósticos individuales muy precisos.|F|Aunque la EFPA lo considera excelente, solo explica el 25 % de la varianza y el margen individual es amplio.",
      "El coeficiente de valor predictivo indica cuánto se reduce el error respecto a pronosticar la media a todo el mundo.|V",
      "La validez diferencial es otro nombre de la evidencia discriminante.|F|La diferencial se refiere a relaciones entre test y criterio que cambian de un grupo a otro.",
      "La evidencia concurrente es útil para sustituir una evaluación larga por otra breve.|V"
    ],
    q: [
      "Un test tiene media 100 y desviación típica 15, y el criterio, media 50 y desviación típica 10. Con una validez de 0,60, ¿qué criterio se pronostica a quien obtiene 130?|62|70|68|50 + 0,60 × (10/15) × 30 da 62. Olvidar el cociente de desviaciones típicas daría 68.",
      "El criterio tiene una desviación típica de 10 y la validez del test es 0,80. ¿Cuánto vale el error típico de estimación?|6,0|3,6|2,0|10 × √(1 − 0,64) da 10 × 0,60, es decir, 6. Olvidar la raíz daría 3,6.",
      "Un test tiene una validez de 0,60. ¿Cuánto vale su coeficiente de valor predictivo?|0,20|0,36|0,80|La alienación es √(1 − 0,36), es decir, 0,80, y 1 − 0,80 da 0,20. El 0,36 es el coeficiente de determinación.",
      "Las notas previas explican el 30 % de la varianza del rendimiento y, al añadir un test, se llega al 38 %. ¿Qué expresan los 8 puntos?|La validez incremental|La validez diferencial|La validez concurrente|Es el aumento de R² que aporta el test sobre los predictores que ya se usaban."
    ],
    inc: [
      "Sobre el criterio y su medida|Un criterio de referencia no necesita ser fiable|Un buen criterio es relevante y accesible|En selección interesa la evidencia predictiva|Un buen criterio debe ser también fiable y estar libre de contaminación."
    ],
    seq: [],
    cls: [
      "Coeficiente según las variables|Con alguna dicotómica real: biserial puntual; phi|Con alguna dicotomizada: biserial; tetracórica|Con dos ordinales: Spearman; policórica"
    ] },
  { t: "Atenuación, longitud y restricción del rango",
    tip: "La fiabilidad pone techo a la validez: el máximo es el índice de fiabilidad, es decir, la raíz del coeficiente. La corrección por atenuación estima la correlación sin error de medida, y en decisiones prácticas suele corregirse solo el criterio. Alargar el test sube la validez mucho menos que la fiabilidad. La restricción del rango suele rebajar la correlación con el criterio.",
    v: [
      "Atenuación=Reducción de una correlación causada por el error de medida",
      "Índice de fiabilidad=Raíz del coeficiente, que actúa como tope de la validez",
      "Corrección por atenuación=Estimación de la correlación entre las puntuaciones verdaderas",
      "Spearman (1904)=Autor que propuso corregir la correlación por el error de medida",
      "Restricción del rango=Pérdida de variabilidad de la muestra que suele rebajar la correlación",
      "Caso 2 de Thorndike=Corrección aplicable si se seleccionó directamente con el test",
      "Corrección solo del criterio=La habitual en la práctica, porque el test se usará con su error",
      "Valor corregido superior a 1=Indicio de fiabilidades infraestimadas o supuestos incumplidos"
    ],
    g: [
      "La validez máxima teórica de un test es ___ de su coeficiente de fiabilidad.|la raíz cuadrada|el cuadrado|la mitad",
      "Al alargar el test con ítems paralelos, la validez sube ___ la fiabilidad.|menos que|igual que|más que",
      "Entre personas admitidas por su puntuación alta, la correlación con el criterio suele salir ___.|rebajada|inflada|negativa",
      "En la corrección de Thorndike, u es la desviación típica sin restringir dividida entre la ___.|restringida|del criterio|del error",
      "La corrección por atenuación no mejora el test: es una estimación ___.|teórica|empírica|individual"
    ],
    tf: [
      "Un test muy fiable puede carecer de validez para predecir un criterio.|V",
      "Corregir por atenuación el test y el criterio indica cómo predecirá el test al usarlo en la práctica.|F|El test se aplicará con su error. Por eso, en decisiones prácticas suele corregirse solo el criterio.",
      "Con suficientes ítems paralelos, un test puede alcanzar cualquier validez que se desee.|F|Hay un tope: con validez 0,40 y fiabilidad 0,70, no se puede superar 0,48.",
      "Aplicar la corrección por restricción del rango con un u supuesto sin datos puede inflar la validez.|V"
    ],
    q: [
      "Un test tiene una fiabilidad de 0,81 y el criterio, de 0,49. ¿Cuál es la correlación máxima teórica entre ambos?|0,63|0,90|0,40|√(0,81 × 0,49) da 0,90 × 0,70, es decir, 0,63. El 0,90 solo tiene en cuenta la fiabilidad del test.",
      "Un test y un criterio correlacionan 0,35, y ambos tienen una fiabilidad de 0,70. ¿Cuál es la correlación corregida por atenuación en ambas variables?|0,50|0,42|0,71|0,35 / √(0,70 × 0,70) da 0,50. Corregir solo una de las dos variables daría 0,42.",
      "Una empresa decide si usará un test con validez 0,40. La fiabilidad del criterio es 0,64 y la del test, 0,81. ¿Qué valor corregido interesa?|0,50|0,56|0,44|Se corrige solo el criterio: 0,40 / √0,64 da 0,50. El test se aplicará con el error que tiene.",
      "Una academia correlaciona su prueba de acceso con las notas solo entre los admitidos, y el valor es muy bajo. ¿Qué explicación encaja mejor con ese diseño?|La restricción del rango|La contaminación del criterio|La longitud de la prueba|Como todos puntuaron alto, hay poca variabilidad en la prueba y la correlación baja."
    ],
    inc: [
      "Sobre la relación entre fiabilidad y validez|Si la fiabilidad es alta, la validez también lo será|El error de medida limita la correlación con el criterio|Si falta validez, suele ser mejor medir algo distinto|La relación va en un solo sentido: la fiabilidad limita la validez, pero no la garantiza."
    ],
    seq: [],
    cls: [] },
  { t: "Seleccionar personas: aciertos, fallos y tasas base",
    tip: "Con un punto de corte en el test y otro en el criterio hay dos tipos de acierto y dos de error. La utilidad de un test depende a la vez de su validez, de la tasa base y de la razón de selección (Taylor y Russell, 1939). Subir el corte reduce los falsos positivos y aumenta los falsos negativos. Sackett et al. (2022) rebajaron la validez atribuida a varios predictores del desempeño, en un debate aún abierto.",
    v: [
      "Tasa base=Proporción de personas que rendirían bien sin usar el test",
      "Razón de selección=Número de plazas dividido entre el de aspirantes",
      "Tasa de éxito=Proporción de personas que rinden bien entre las admitidas",
      "Falso positivo=Persona admitida que no rendiría bien",
      "Falso negativo=Persona rechazada que habría rendido bien",
      "Modelo compensatorio=Los predictores se suman y un punto fuerte equilibra uno débil",
      "Modelo conjuntivo=Hay que superar un mínimo en todos los predictores",
      "Modelo disyuntivo=Basta con destacar en uno de los predictores"
    ],
    g: [
      "Al subir el punto de corte de admisión bajan los falsos ___ y aumenta el otro tipo de error.|positivos|negativos|aciertos",
      "Taylor y ___ (1939) mostraron de qué tres factores depende la utilidad de un test.|Russell|Hunter|Thorndike",
      "Si casi todos los aspirantes valen para el puesto, el test aporta ___.|poco|mucho|más validez",
      "En la revisión de Sackett et al. (2022), el predictor que queda primero es ___.|la entrevista estructurada|la capacidad cognitiva|la experiencia laboral",
      "Exigir un mínimo en cada una de las pruebas es propio del modelo ___.|conjuntivo|disyuntivo|compensatorio"
    ],
    tf: [
      "Con muchos candidatos por plaza, incluso un test de validez moderada puede ser útil.|V",
      "El porcentaje global de aciertos basta para juzgar si un test de selección es útil.|F|Aislado engaña: si la tasa base es baja, rechazar a todos también acierta mucho.",
      "Decidir qué error es peor, el falso positivo o el falso negativo, es una cuestión estadística.|F|Depende de las consecuencias de cada error, no de la estadística.",
      "Los años de experiencia apenas predicen el desempeño laboral según Sackett y colaboradores.|V"
    ],
    q: [
      "De 100 aspirantes se admite a 40, de los que 30 rinden bien. En total, 50 habrían rendido bien. ¿Cuál es la tasa de éxito?|0,75|0,60|0,50|Se calcula entre los admitidos: 30/40. El 0,60 divide entre los 50 buenos, y el 0,50 es la tasa base.",
      "Se presentan 200 personas a 30 plazas y 80 rendirían bien sin usar el test. ¿Cuál es la razón de selección?|0,15|0,40|0,38|Plazas entre aspirantes: 30/200. El 0,40 es la tasa base, 80/200.",
      "En un puesto de control aéreo, lo más grave es admitir a quien no rendirá bien. ¿Qué conviene hacer con el corte?|Subirlo, aunque crezcan los falsos negativos|Bajarlo, aunque crezcan los falsos positivos|Mantenerlo, porque los errores se compensan|Al subir el corte bajan los falsos positivos, que aquí son el error más grave.",
      "Una universidad permite que una nota excelente en matemáticas equilibre una floja en lengua. ¿Qué modelo aplica?|Compensatorio|Conjuntivo|Disyuntivo|Las puntuaciones se suman con sus pesos. En el disyuntivo bastaría con destacar en una prueba."
    ],
    inc: [
      "Sobre la validez de los predictores del desempeño|La capacidad cognitiva sube en la revisión de 2022|La entrevista no estructurada predice menos que la estructurada|La revisión de Sackett et al. ha recibido críticas|La capacidad cognitiva baja de 0,51 a 0,31 en la revisión de Sackett et al. (2022)."
    ],
    seq: [],
    cls: [
      "Resultado de la decisión|Acierto: admitir a quien rendiría bien; rechazar a quien no rendiría bien|Error: admitir a quien no rendiría bien; rechazar a quien rendiría bien"
    ] },
  { t: "Sensibilidad, especificidad y curvas ROC",
    tip: "La sensibilidad y la especificidad parten del diagnóstico, y los valores predictivos, del resultado del test. Estos últimos dependen de la prevalencia: con un trastorno raro, el valor predictivo positivo cae aunque el test sea el mismo. Si puntuar alto indica trastorno, bajar el corte sube la sensibilidad y baja la especificidad. La curva ROC representa todos los cortes posibles.",
    v: [
      "Sensibilidad=Proporción de personas con el trastorno que dan positivo",
      "Especificidad=Proporción de personas sin el trastorno que dan negativo",
      "Valor predictivo positivo=Proporción de resultados positivos que corresponden a casos reales",
      "Valor predictivo negativo=Proporción de resultados negativos que corresponden a personas sin trastorno",
      "Eficacia diagnóstica=Clasificaciones correctas entre el total de personas",
      "Índice de Youden=Suma de sensibilidad y especificidad menos 1",
      "Curva ROC=Gráfico de la sensibilidad frente a 1 − especificidad en todos los cortes",
      "Área bajo la curva=Probabilidad de que un caso al azar puntúe más que un no caso"
    ],
    g: [
      "Un área bajo la curva de ___ equivale a clasificar al azar.|0,50|0,00|1,00",
      "En un cribado interesa sobre todo una ___ alta.|sensibilidad|especificidad|prevalencia",
      "Un resultado positivo en un test muy ___ ayuda a confirmar el trastorno.|específico|sensible|fiable",
      "Cuando el trastorno es raro, el valor predictivo ___ se acerca a 1.|negativo|positivo|incremental",
      "El índice que descuenta el acuerdo por azar entre test y diagnóstico es ___.|kappa|Youden|la eficacia"
    ],
    tf: [
      "Sensibilidad y especificidad no dependen aritméticamente de la prevalencia.|V",
      "La sensibilidad es la probabilidad de tener el trastorno cuando se ha dado positivo.|F|Esa es la definición del valor predictivo positivo. La sensibilidad parte de quienes tienen el trastorno.",
      "Al bajar el corte en un test en el que puntuar alto indica trastorno, aumentan los falsos positivos.|V",
      "Con una sensibilidad de 0,90, al menos nueve de cada diez positivos tienen el trastorno.|F|Depende de la prevalencia: con un trastorno raro, la mayoría de los positivos pueden ser falsos."
    ],
    q: [
      "De 100 personas con un trastorno, 80 dan positivo, y de 300 sin él, dan positivo 60. ¿Cuánto vale el valor predictivo positivo?|0,57|0,80|0,35|80 / (80 + 60) da 0,57. El 0,80 es la sensibilidad, y el 0,35, la proporción total de positivos (140/400).",
      "Un paciente da positivo en un buen test para un trastorno muy raro y pregunta qué significa. ¿Qué respuesta es adecuada?|Conviene evaluarlo con más detalle|Tiene el trastorno casi con certeza|El test ha perdido sensibilidad|Con una prevalencia baja, muchos positivos son falsos, así que el resultado no equivale a un diagnóstico.",
      "Un test tiene una sensibilidad de 0,80 y una especificidad de 0,90. ¿Cuánto vale su razón de verosimilitud positiva?|8,00|0,70|0,22|0,80 / (1 − 0,90) da 8. El 0,70 es el índice de Youden, y el 0,22, la razón negativa.",
      "De 50 personas con depresión, 45 dan positivo, y de 150 sin ella, 120 dan negativo. ¿Cuánto vale la especificidad?|0,80|0,90|0,96|120 / 150 da 0,80. El 0,90 es la sensibilidad, 45/50, y el 0,96, el valor predictivo negativo, 120/125."
    ],
    inc: [
      "Sobre los índices diagnósticos|El valor predictivo positivo es igual en cualquier población|La eficacia incluye verdaderos positivos y negativos|La diagonal de la curva ROC equivale al azar|El valor predictivo positivo depende de la prevalencia: cae cuando el trastorno es raro."
    ],
    seq: [],
    cls: [
      "Punto de partida del índice|Desde el diagnóstico: sensibilidad; especificidad|Desde el resultado del test: valor predictivo positivo; valor predictivo negativo"
    ] }
] }
);
