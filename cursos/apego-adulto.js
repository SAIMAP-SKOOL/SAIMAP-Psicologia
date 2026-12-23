(function(window){
// SAIMAP Psicología · Apego en la vida adulta
// Contenido alineado con el temario SAIMAP «Apego en la vida adulta: vínculos y relaciones» (v1.0, diciembre de 2026).
// Curso de la ruta de especialización en trauma (no es una asignatura del grado). Solo educativo: no sirve para diagnosticar ni capacita para hacer terapia.
window.COURSE = {
  id: "apego-adulto",
  title: "Apego en la vida adulta: vínculos y relaciones",
  short: "Apego adulto",
  area: "Trauma e intervención especializada",
  rutas: { grado: null, pir: null },
  temario: "Apego-en-la-Vida-Adulta_SAIMAP.pdf",
  capitulos: [
    { n: 1, t: "El vínculo adulto y cómo se mide", from: 1, to: 3 },
    { n: 2, t: "Historia, cerebro y pérdida", from: 4, to: 6 },
    { n: 3, t: "Emociones y vida en pareja", from: 7, to: 8 },
    { n: 4, t: "Relaciones que dañan", from: 9, to: 11 },
    { n: 5, t: "Apego, trauma y modelos clínicos", from: 12, to: 14 },
    { n: 6, t: "Del vínculo a la consulta", from: 15, to: 16 }
  ],
  units: []
};

// SAIMAP Psicología · Apego adulto · Unidades 01–04
window.COURSE.units.push(
{ n: 1, t: "Qué es el apego en la vida adulta", cap: 1, pir: "alta", mods: [
  { t: "Un sistema para buscar seguridad",
    tip: "Bowlby describió el apego como un sistema conductual que se activa ante la amenaza, el cansancio, el dolor o la separación y empuja a acercarse a una persona concreta que protege. No desaparece al crecer: cambian las figuras, los activadores y la forma de buscar cercanía. Conviene separar cuatro significados: sistema, conducta, vínculo y orientación o estilo. Un vínculo fuerte no es necesariamente un vínculo seguro.",
    v: [
      "Sistema de apego=Mecanismo que se activa ante la amenaza y se calma cuando alguien protector responde",
      "Conducta de apego=Lo que se hace para lograr cercanía, como llamar o pedir un abrazo",
      "Vínculo de apego=Lazo duradero con una persona concreta",
      "Orientación o estilo=Diferencias entre personas, como pedir ayuda con facilidad o con recelo",
      "Modelos operativos internos=Expectativas revisables sobre uno mismo y sobre los demás",
      "John Bowlby=Autor que describió el apego como un sistema conductual de origen evolutivo",
      "Función evolutiva=Estar cerca de quien cuida aumenta la probabilidad de sobrevivir",
      "Estrategia de repuesto=Insistir o alejarse cuando la persona buscada no responde"
    ],
    g: [
      "La pregunta central del sistema de apego es si habrá alguien ___ cuando haga falta.|disponible|admirable|enamorado",
      "Cuando la figura responde, llega el alivio y la persona vuelve a ___.|explorar|protestar|vigilar",
      "Los modelos operativos internos son ___ que orientan lo que se espera y se interpreta.|expectativas|recuerdos exactos|guiones cerrados",
      "Pedir un abrazo tras un susto es un ejemplo de ___ de apego.|conducta|orientación|vínculo",
      "Para conocer cómo funciona un vínculo, informa más preguntar por los momentos ___.|difíciles|felices|rutinarios"
    ],
    tf: [
      "A un adulto le puede bastar un mensaje o el recuerdo de alguien para calmar el sistema de apego.|V",
      "Si un adulto pasa el día sin mostrar conductas de apego, se deduce que carece de vínculos.|F|Puede que nada haya activado el sistema: la conducta depende de la situación, y el vínculo es duradero.",
      "Los modelos operativos internos pueden revisarse con experiencias nuevas.|V",
      "Un vínculo muy fuerte con alguien es, por definición, un vínculo seguro.|F|Fuerza y seguridad son cosas distintas: se puede estar muy unido a alguien que responde de manera imprevisible."
    ],
    q: [
      "Tras un accidente leve, Samuel llama a su hermano, aunque este no pueda ayudarle con el coche. ¿Qué ilustra la llamada?|Una conducta de apego|Un modelo operativo interno|Una orientación evitativa|Llamar es lo que se hace para lograr cercanía. El sistema es el mecanismo que se ha activado con el susto.",
      "¿Qué situación activa de forma característica el sistema de apego, según Bowlby?|La separación o el dolor|La novedad o la curiosidad|La atracción o el deseo|El sistema responde a la amenaza, el cansancio, el dolor o la separación, y empuja a buscar protección.",
      "¿Qué cambia en el sistema de apego al llegar a la vida adulta?|Las figuras y la forma de buscarlas|La necesidad de contar con los demás|El papel de la amenaza como señal|Cambian las figuras, las situaciones que lo activan y la forma de buscar cercanía, pero el sistema sigue activo.",
      "Una pareja cocina tranquila un domingo y su apego apenas se nota. ¿Cómo se interpreta?|No hay alarma que lo active|El vínculo se ha debilitado|Ambos están desactivando|El sistema se hace visible con la alarma, por ejemplo ante una enfermedad, una pérdida de trabajo o una marcha."
    ],
    inc: [
      "Sobre los modelos operativos internos|Son copias fieles de lo ocurrido en la infancia|Recogen expectativas sobre uno mismo y los demás|Influyen en lo que se espera y en lo que se hace|No son recuerdos exactos ni guiones cerrados, sino expectativas que orientan y que pueden revisarse."
    ],
    seq: [
      "Recorrido del sistema de apego cuando la figura responde|Aparece una amenaza>Se busca a alguien disponible>La figura responde>Llega el alivio>Se vuelve a explorar"
    ],
    cls: [
      "Significados de «apego»|Conducta: llamar por teléfono; pedir un abrazo; ir a su casa|Vínculo: lazo duradero con una hermana; relación estable con una amiga|Orientación: pedir ayuda con facilidad; pedir ayuda con recelo"
    ] },
  { t: "Refugio, base segura y figuras de apego",
    tip: "Una figura de apego se reconoce por cuatro funciones: búsqueda de proximidad, refugio seguro, base segura y malestar ante la separación. El refugio mira al peligro, porque es a donde se vuelve, y la base segura mira al mundo, porque es desde donde se sale. Entre adultos hay reciprocidad, y el amor de pareja reúne tres sistemas: apego, cuidados y sexual.",
    v: [
      "Figura de apego=Persona concreta y difícil de sustituir a la que se acude en busca de seguridad",
      "Refugio seguro=Función de consuelo cuando hay miedo, dolor o agotamiento",
      "Base segura=Función que da confianza para explorar, estudiar o arriesgarse",
      "Búsqueda de proximidad=Querer tener a alguien cerca o localizable en los momentos difíciles",
      "Malestar ante la separación=Dolor por la ausencia inesperada o la pérdida de quien no es sustituible",
      "Jerarquía de figuras=Unas pocas personas importantes que no pesan igual, con alguna preferida",
      "Reciprocidad=Ambos piden y ambos ofrecen, con papeles que cambian según el día",
      "Sistema de cuidados=Impulso de dar protección y ver lo que necesita el otro"
    ],
    g: [
      "Según Hazan y Zeifman, la función que suele pasar en último lugar a los iguales es la ___.|base segura|proximidad|separación",
      "Consolar a la pareja la tarde en que suspende un examen es hacer de ___.|refugio seguro|base segura|figura principal",
      "La gran diferencia entre el apego adulto y el infantil es la ___.|reciprocidad|exclusividad|duración",
      "Shaver, Hazan y Bradshaw propusieron que el amor de pareja reúne apego, cuidados y sistema ___.|sexual|social|moral",
      "«¿Estarás si te necesito?» es la pregunta propia del sistema de ___.|apego|cuidados|exploración"
    ],
    tf: [
      "Una amiga de décadas o un abuelo pueden cumplir las cuatro funciones de una figura de apego.|V",
      "El refugio seguro es el punto desde el que se sale a explorar con confianza.|F|Esa es la base segura. El refugio es el lugar al que se vuelve cuando hay miedo o dolor.",
      "Una relación puede cumplir bien la función de refugio y fallar en la de base segura.|V",
      "Al formar pareja, las cuatro funciones pasan de los padres a ella de forma simultánea.|F|El paso es gradual: la proximidad pasa antes a los iguales y la base segura suele ser lo último en cambiar."
    ],
    q: [
      "Marcos anima a su novio Álex a pedir una beca en otro país, aunque la idea asuste a los dos. ¿Qué función cumple Marcos?|Base segura|Refugio seguro|Búsqueda de proximidad|Dar confianza para explorar es función de base segura. Sería refugio si le consolara tras un mal momento.",
      "Una pareja se consuela muy bien, pero vive cada proyecto propio del otro como una amenaza. ¿Qué función falla?|La de base segura|La de refugio seguro|La de proximidad|El consuelo funciona, pero falta el apoyo a la exploración, que es lo propio de la base segura.",
      "Rubén y Darío se cuidan y se buscan en los malos momentos, aunque su vida sexual ha perdido peso. ¿Qué lectura es más precisa?|Los sistemas van a ritmos distintos|Ha fallado su sistema de apego adulto|Se ha perdido la reciprocidad|Apego, cuidados y sexualidad pueden evolucionar por separado. Decir que falla el apego sería impreciso.",
      "¿Qué patrón de cuidado entre adultos merece explorarse, según el temario?|Uno consuela siempre y no puede pedir|Uno cuida más si el otro está enfermo|Los papeles se alternan según el día|La pregunta clínica es si el reparto es flexible. Durante una enfermedad, cierto desequilibrio es esperable."
    ],
    inc: [
      "Sobre las figuras de apego en la vida adulta|Hace falta tener pareja para tener un vínculo de apego|Un vecino amable no suele ser una figura de apego|Un progenitor puede seguir siendo figura de apego siempre|Una hermana, una amiga de décadas o un abuelo pueden cumplir las cuatro funciones sin que haya pareja."
    ],
    seq: [],
    cls: [
      "Función de la figura de apego|Refugio seguro: escuchar tras un suspenso; consolar después de un susto; acompañar en el dolor|Base segura: animar a opositar; apoyar un viaje de estudios; respaldar un proyecto propio"
    ] },
  { t: "Dos tradiciones con el mismo nombre",
    tip: "La tradición evolutiva (Bowlby, Ainsworth, Main) usa la entrevista de apego adulto y se fija en cómo se cuenta la relación con los padres. La tradición social parte de Hazan y Shaver (1987), que entendieron el amor romántico como un proceso de apego, y usa cuestionarios sobre las relaciones actuales. Comparten palabras, pero no miden lo mismo. Ante cualquier dato hay que preguntar qué se midió, cómo y respecto a quién.",
    v: [
      "Tradición evolutiva=Línea que estudia con entrevista cómo se habla de la relación con los padres",
      "Tradición social=Línea que estudia con autoinformes las relaciones actuales, sobre todo la de pareja",
      "Mary Ainsworth=Estudió a los bebés con la Situación Extraña",
      "Mary Main=Continuó la línea evolutiva tras Bowlby y Ainsworth, ya con la entrevista a adultos",
      "Hazan y Shaver (1987)=Propusieron entender el amor romántico como un proceso de apego",
      "Mikulincer y Fraley=Autores que desarrollaron después la línea nacida en la psicología social",
      "Seguro en la entrevista=Quien habla de su propia historia con coherencia",
      "Seguro en el cuestionario=Quien se declara cómodo con la cercanía y poco preocupado por el abandono"
    ],
    g: [
      "La tradición evolutiva deduce el estado mental de la persona de ___ cuenta su infancia.|cómo|cuándo|a quién",
      "El instrumento propio de la tradición social es el ___.|cuestionario|experimento|registro fisiológico",
      "Hazan y Shaver reclutaron a sus participantes a través de un ___.|periódico|hospital|instituto",
      "En el estudio de Hazan y Shaver, la descripción más elegida fue la de estilo ___.|seguro|evitativo|ansioso",
      "Hazan y Shaver midieron el estilo de cada participante con ___.|una sola pregunta|una larga entrevista|un registro diario"
    ],
    tf: [
      "Una persona puede resultar segura en la entrevista y puntuar alto en preocupación en un cuestionario.|V",
      "Hazan y Shaver demostraron que el apego del bebé se convierte en el del adulto.|F|Midieron a la vez los recuerdos y el estilo actual. Para probar continuidad hay que seguir a las mismas personas.",
      "Según Verhage et al. (2023), los términos técnicos del apego causan malentendidos también entre profesionales.|V",
      "La tradición social usa la AAI para conocer cómo se siente alguien con su pareja.|F|La AAI es propia de la tradición evolutiva y trata de los padres. La social emplea cuestionarios."
    ],
    q: [
      "Teresa cuenta con serenidad y matices una infancia con un padre frío, pero puntúa alto en preocupación en un cuestionario sobre su nueva pareja. ¿Cómo se entiende?|Se han hecho dos preguntas distintas|El cuestionario ha dado un resultado falso|La entrevista ha idealizado su infancia|La entrevista valora cómo se cuenta la historia, y el cuestionario, cómo se siente en esa relación.",
      "¿Qué aportación hizo célebre el trabajo de Hazan y Shaver (1987)?|Aplicar el apego al amor romántico|Observar a bebés tras una separación|Crear la entrevista de apego adulto|Trasladaron la teoría al amor de pareja. La Situación Extraña es de Ainsworth y la AAI, de George, Kaplan y Main.",
      "¿Qué rasgo del diseño impide que Hazan y Shaver prueben la continuidad desde la infancia?|Midieron recuerdos y estilo a la vez|Usaron una muestra muy reducida|Preguntaron solo por la relación actual|Sin seguimiento en el tiempo, solo se sabe qué recuerda hoy la persona y cómo se describe hoy.",
      "Un titular dice: «Las personas con apego inseguro rinden peor». ¿Qué conviene averiguar primero?|Qué se midió y respecto a quién|Cuántos autores firman el estudio|Qué porcentaje era inseguro|Sin saber qué se midió, cómo y respecto a quién, no se puede comparar ni aplicar la conclusión."
    ],
    inc: [
      "Sobre las dos tradiciones del apego adulto|Sus términos son intercambiables entre sí|Las dos tienen a Bowlby como referencia común|Cada una emplea un instrumento distinto|Comparten origen y vocabulario, pero miden cosas distintas, y «seguro» no significa lo mismo en ambas."
    ],
    seq: [],
    cls: [
      "Tradición de apego adulto|Evolutiva: entrevista AAI; relación con los padres; Mary Main; coherencia del relato|Social: cuestionarios; relación de pareja actual; Hazan y Shaver; autoinforme"
    ] },
  { t: "Lo que el apego no es",
    tip: "El apego no es la intensidad del amor, ni dependencia, ni la personalidad completa, ni un diagnóstico, ni una explicación única. La inseguridad es una variación frecuente y se asocia a peor salud mental, más en la ansiedad de apego que en la evitación, pero son correlaciones. También cuentan la época y la cultura. Conviene distinguir entre dato, modelo clínico útil y eslogan.",
    v: [
      "Inseguridad de apego=Variación muy frecuente en la población que no equivale a un trastorno",
      "Dato=Afirmación que se puede comprobar y tiene límites conocidos",
      "Modelo clínico útil=Hipótesis que se contrasta con la persona en consulta",
      "Eslogan=Frase que suena bien, no se comprueba y cierra la conversación",
      "Desapego contemplativo=Idea de no aferrarse, propia de otras tradiciones",
      "Desapego del DSM-5=Rasgo de un modelo de personalidad, ajeno a la teoría de Bowlby",
      "Zhang et al. (2022)=Revisión que relaciona la inseguridad con indicadores de salud mental",
      "Konrath et al. (2014)=Cambios en el estilo de universitarios de Estados Unidos entre 1988 y 2011"
    ],
    g: [
      "En la revisión de Zhang et al. (2022), los indicadores negativos se asociaban más a la ___.|ansiedad de apego|evitación|edad",
      "El apego describe a quién se busca cuando hay peligro, no cuánto se ___.|quiere|teme|recuerda",
      "Entre 1988 y 2011, los universitarios estudiados que se describían como seguros ___.|disminuyeron|aumentaron|se mantuvieron",
      "Necesitar a otros en los momentos difíciles es un funcionamiento ___ del sistema de apego.|normal|dependiente|inmaduro",
      "«Si no contesta, es evitativo» es un ejemplo de ___.|eslogan|dato|modelo clínico"
    ],
    tf: [
      "Se puede querer mucho a alguien y no acudir a él en busca de consuelo.|V",
      "Zhang et al. (2022) demostraron que la inseguridad de apego causa la mala salud mental.|F|Son correlaciones: el malestar podría aumentar la inseguridad, o ambos depender de otra cosa, como la precariedad.",
      "Ninguna orientación de apego adulto figura como trastorno en las clasificaciones diagnósticas.|V",
      "Según Schmitt et al. (2003), los hombres son más evitativos que las mujeres en todas las culturas.|F|La diferencia no aparece en todas partes y, cuando aparece, suele ser pequeña o moderada."
    ],
    q: [
      "Una terapeuta piensa: «Cuando insiste, quizá está pidiendo seguridad», y decide comentarlo con el paciente. ¿Qué tipo de afirmación maneja?|Un modelo clínico útil|Un dato comprobado|Un eslogan divulgativo|Es una hipótesis que se contrasta con la persona. Es legítima si no se presenta como un dato.",
      "¿Qué limita la generalización de los resultados de Konrath et al. (2014)?|Eran universitarios de un solo país|Eran parejas que pedían tratamiento|Eran estudios sin publicar|La muestra reunida era amplia, pero de universitarios de Estados Unidos que elegían una categoría.",
      "¿Qué relación hay entre el «desapego» del DSM-5 y la teoría de Bowlby?|Pertenecen a marcos distintos|Son los dos polos de un continuo|El primero mide la evitación|Es un falso pariente: comparte la palabra, pero no es lo opuesto al apego de Bowlby.",
      "¿Qué argumento muestra que inseguro no significa enfermo?|Es muy frecuente en población sin riesgo|No guarda ninguna relación con el malestar|Desaparece al llegar a la madurez|Casi la mitad de las madres sin factores de riesgo no se clasifica como segura en la entrevista."
    ],
    inc: [
      "Sobre lo que el apego no es|La orientación de apego resume la personalidad|Madurar no consiste en dejar de necesitar a otros|La época puede influir en la orientación de apego|Describe solo cómo se maneja la necesidad de seguridad. También están el temperamento, los valores o el humor."
    ],
    seq: [],
    cls: [
      "Tipo de mensaje sobre el apego|Dato: la ansiedad de apego se asocia a más malestar; la inseguridad es frecuente|Modelo clínico útil: quizá insiste porque busca seguridad; tal vez calla para protegerse|Eslogan: si no contesta es evitativo; madurar es desapegarse"
    ] }
] },
{ n: 2, t: "Dos dimensiones, no cuatro cajas", cap: 1, pir: "alta", mods: [
  { t: "Ansiedad y evitación",
    tip: "Las diferencias de apego adulto se ordenan en dos dimensiones continuas: la ansiedad de apego, que es miedo al rechazo y al abandono, y la evitación, que es incomodidad con la cercanía y la dependencia. La seguridad no es una tercera dimensión, sino la zona donde ambas son bajas. El análisis taxométrico de Fraley et al. (2015) favoreció las dimensiones frente a los tipos. Es más preciso hablar de grado y de contexto que poner etiquetas.",
    v: [
      "Ansiedad de apego=Miedo al rechazo y al abandono, con vigilancia y necesidad de confirmación",
      "Evitación=Incomodidad con la cercanía y la dependencia, y preferencia por bastarse solo",
      "Seguridad=Zona del mapa donde las dos dimensiones son bajas",
      "Análisis taxométrico=Técnica que examina si los datos forman clases separadas o un continuo",
      "Fraley et al. (2015)=Hallaron en dos muestras apoyo a las dimensiones frente a los tipos",
      "Raby et al. (2022)=Respaldaron dos factores débilmente relacionados en la entrevista AAI",
      "Ansiedad general=Preocupación por el trabajo o la salud, compatible con estar tranquilo en pareja",
      "Punto de corte=Límite artificial que cambia de categoría a quien apenas se ha movido"
    ],
    g: [
      "La seguridad corresponde a la zona con ansiedad baja y evitación ___.|baja|alta|media",
      "El análisis taxométrico de Fraley et al. (2015) favoreció las ___.|dimensiones|clasificaciones|tipologías",
      "Los dos factores que Raby et al. (2022) respaldan en la AAI son distanciamiento y ___.|preocupación|seguridad|desorganización",
      "Valorar mucho bastarse solo y compartir poco lo que se necesita indica una alta ___.|evitación|ansiedad de apego|seguridad",
      "Al partir un continuo en cajas se pierde ___.|información|estabilidad|coherencia"
    ],
    tf: [
      "Una persona puede vivir preocupada por su salud y tener baja ansiedad de apego.|V",
      "La seguridad es la tercera dimensión que miden los cuestionarios de apego adulto.|F|No es una dimensión aparte, sino la zona del mapa en la que ansiedad y evitación son bajas.",
      "Dos personas a ambos lados de una línea divisoria pueden parecerse más que dos de la misma zona.|V",
      "Puntuar alto en evitación equivale a ser tímido o a no tener interés por los demás.|F|La evitación es incomodidad con la cercanía y la dependencia, no timidez ni desinterés."
    ],
    q: [
      "Elisa puntúa justo por debajo del corte en ansiedad y, un mes después, justo por encima. El test dice que ha pasado de segura a preocupada. ¿Qué lectura es mejor?|Apenas ha cambiado de posición|Ha cambiado de tipo de apego|Ha tenido una crisis de pareja|El cambio de categoría es un efecto del corte. En el continuo casi no se ha movido.",
      "¿Qué formulación se ajusta mejor a la evidencia?|Óscar puntúa alto en evitación con su pareja|Óscar pertenece al tipo evitativo de apego|Óscar es un evitativo en todas sus relaciones|La primera añade grado y contexto. Las otras convierten una posición en un continuo en una identidad.",
      "¿Qué puede esperarse de alguien con baja ansiedad y baja evitación?|Que tolere la intimidad sin temer el abandono|Que no sienta celos ni discuta con su pareja|Que apenas necesite a otros en los malos momentos|La seguridad no libra de celos, discusiones ni rupturas, ni consiste en dejar de necesitar a los demás.",
      "¿Qué ventaja se reconoce a las categorías de apego?|Facilitan el recuerdo y la conversación|Conservan mejor la información|Reflejan clases bien separadas en los datos|Son cómodas para enseñar y conversar, a costa de dividir de manera artificial un continuo."
    ],
    inc: [
      "Sobre las dimensiones del apego adulto|Los cuatro nombres marcan fronteras naturales|La ansiedad de apego no es la ansiedad general|En la AAI también se apoyan las dimensiones|Los nombres señalan zonas de un mapa continuo, sin fronteras naturales entre ellas."
    ],
    seq: [],
    cls: [
      "Dimensión que puntúa alto|Ansiedad de apego: vigilar las señales del otro; necesitar confirmaciones; temer el abandono|Evitación: valorar bastarse solo; compartir poco lo que se necesita; incomodarse con la intimidad"
    ] },
  { t: "De los tres estilos a los cuatro prototipos",
    tip: "Hazan y Shaver (1987) trasladaron al amor adulto los tres estilos infantiles. Bartholomew y Horowitz (1991) cruzaron el modelo de sí mismo y el de los demás y obtuvieron cuatro prototipos: seguro (+/+), preocupado (−/+), distanciante (+/−) y temeroso (−/−). El temeroso es alto en ambas dimensiones, no mitad y mitad. Desorganizado, no resuelto y temeroso proceden de medidas distintas y no son equivalentes.",
    v: [
      "Preocupado=Prototipo con modelo negativo de sí mismo y positivo de los demás",
      "Distanciante=Prototipo con modelo positivo de sí mismo y negativo de los demás",
      "Temeroso=Prototipo con modelo negativo de sí mismo y de los demás",
      "Seguro=Prototipo con modelo positivo de sí mismo y de los demás",
      "Bartholomew y Horowitz (1991)=Autores de los cuatro prototipos de apego adulto",
      "Tres estilos=Seguro, evitativo y ansioso-ambivalente, trasladados al amor en 1987",
      "Desorganizado=Conducta contradictoria de algunos bebés al reencontrarse con su figura de apego",
      "No resuelto=Discurso adulto que pierde coherencia al hablar de una pérdida o un trauma"
    ],
    g: [
      "El prototipo distanciante combina ansiedad baja y evitación ___.|alta|baja|media",
      "El prototipo ___ busca en los demás la aprobación que no encuentra en sí mismo.|preocupado|distanciante|temeroso",
      "El prototipo distanciante recibe también el nombre de ___.|rechazante|ambivalente|desorganizado",
      "Los cuatro prototipos surgen de cruzar la imagen de uno mismo con la de ___.|los demás|los padres|la infancia",
      "El término ___ procede de un autoinforme en el que el adulto se describe.|temeroso|no resuelto|desorganizado"
    ],
    tf: [
      "En el grupo evitativo de Hazan y Shaver convivían dos perfiles distintos.|V",
      "El preocupado tiene un modelo positivo de sí mismo y negativo de los demás.|F|Ese es el distanciante (+/−). El preocupado tiene un modelo negativo de sí mismo y positivo de los demás (−/+).",
      "El prototipo temeroso puntúa alto tanto en ansiedad como en evitación.|V",
      "El apego temeroso de un adulto es el mismo patrón que el desorganizado, medido a otra edad.|F|Uno es un autoinforme de un adulto y el otro, conducta observada en bebés. No son categorías equivalentes."
    ],
    q: [
      "Iván escribe a su pareja tres mensajes por miedo a que se haya cansado de él y, cuando ella propone verse, prefiere estar solo porque la cercanía le asusta. ¿A qué prototipo se acerca?|Al temeroso|Al preocupado|Al distanciante|Desea la cercanía y a la vez la teme: ansiedad y evitación altas. El preocupado no evitaría el encuentro.",
      "¿Qué problema de los tres estilos resolvió la propuesta de Bartholomew y Horowitz?|Lo evitativo mezclaba dos perfiles|Lo ambivalente mezclaba dos perfiles|Lo seguro quedaba sin definición|Unos se alejan porque dicen no necesitar a nadie, y otros, porque temen que les hagan daño.",
      "Alguien protege su autoestima quitando importancia a las relaciones. ¿Qué combinación de modelos le corresponde?|Positivo de sí, negativo de los demás|Negativo de sí, positivo de los demás|Negativo de sí, negativo de los demás|Es el prototipo distanciante (+/−). Invertirlo con el preocupado (−/+) es la trampa clásica.",
      "Una web deduce un maltrato infantil a partir de un cuestionario en el que alguien puntúa como temeroso. ¿Qué error comete?|Equipara temeroso con desorganizado y con maltrato|Confunde el modelo de sí mismo con el de los demás|Aplica al adulto un cuestionario pensado para bebés|Son medidas distintas, y ni siquiera en el bebé la desorganización prueba un maltrato (Granqvist et al., 2017)."
    ],
    inc: [
      "Sobre las equivalencias entre vocabularios|El bebé evitativo será un adulto distanciante|«No resuelto» describe una forma de narrar|«Desorganizado» se aplica a conductas de bebés|Las filas paralelas son analogías, no la misma categoría a dos edades, y la continuidad es débil."
    ],
    seq: [],
    cls: [
      "Origen del término|Conducta observada en bebés: desorganizado; reencuentro con la figura de apego|Relato en la entrevista: no resuelto; pérdida de coherencia|Autoinforme del adulto: temeroso; prototipos de Bartholomew y Horowitz"
    ] },
  { t: "Hiperactivar y desactivar",
    tip: "La estrategia primaria ante una amenaza es buscar a alguien. Si no responde o es imprevisible, aparecen dos estrategias secundarias (Mikulincer, Shaver y Pereg, 2003). Hiperactivar es insistir, protestar y vigilar, y se relaciona con la ansiedad de apego. Desactivar es restar importancia, apañarse solo y alejarse, y se relaciona con la evitación. Tienen una función, pero no justifican controlar ni agredir.",
    v: [
      "Estrategia primaria=Buscar a alguien cercano ante la amenaza",
      "Estrategias secundarias=Las dos vías que aparecen cuando pedir no obtiene respuesta fiable",
      "Hiperactivación=Insistir, vigilar y protestar para lograr respuesta",
      "Desactivación=Alejarse, suprimir y restar importancia a la necesidad",
      "Mikulincer, Shaver y Pereg=Propusieron en 2003 el modelo que une dimensiones y estrategias",
      "Collins et al. (2006)=Estudiaron cómo se explican las conductas de la pareja",
      "Sesgo con alta ansiedad=Leer las faltas de la pareja como amenaza para la relación",
      "Sesgo con alta evitación=Interpretar de forma desfavorable incluso lo positivo de la pareja"
    ],
    g: [
      "La hiperactivación se relaciona con la dimensión de ___.|ansiedad|evitación|seguridad",
      "«Si pedir no sirve o tiene un precio, mejor no necesitar» es la lógica de la ___.|desactivación|hiperactivación|protesta",
      "Repasar una y otra vez lo ocurrido con la pareja es propio de la ___.|hiperactivación|desactivación|exploración",
      "Las estrategias secundarias causan problemas cuando se aplican ___.|siempre|a veces|en pareja",
      "Con alta ___, unas flores de la pareja pueden leerse como un intento de pedir algo a cambio.|evitación|ansiedad|seguridad"
    ],
    tf: [
      "Hiperactivar y desactivar son soluciones que tienen o tuvieron una función.|V",
      "Quien desactiva no siente malestar, como confirman los datos fisiológicos.|F|Suele informar de menos malestar del que experimenta, y los datos fisiológicos son variados.",
      "Quien aprendió a no pedir puede seguir sin hacerlo incluso con una pareja atenta.|V",
      "La estrategia primaria ante una amenaza es la desactivación, y la secundaria, la búsqueda de alguien.|F|Lo primario es buscar a alguien. Hiperactivar y desactivar son las secundarias, si no hay respuesta fiable."
    ],
    q: [
      "Andrea se entera de que su padre está ingresado. Llega a casa, dice «nada, lo de siempre» y se pone a ordenar un armario. ¿Qué estrategia muestra?|Desactivación|Hiperactivación|Estrategia primaria|Resta importancia y se ocupa en otra cosa sin pedir consuelo. La estrategia primaria sería buscar a alguien.",
      "Ante un «estoy bien» dicho con prisa, ¿qué respuesta de la pareja es más prudente?|Ofrecerse por si quiere contarlo luego|Aceptarlo y no volver a mencionarlo|Insistirle en que le está ocultando algo|No conviene ni creerlo sin más ni declararlo falso. Se puede dejar una puerta abierta.",
      "Bea teme que su novio se enfade: él le revisa el móvil, la vigila y la amenaza. ¿Qué marco debe guiar primero la valoración?|El del maltrato y la seguridad de Bea|El de la hiperactivación de él|El de la ansiedad de apego de Bea|Con miedo y vigilancia, el apego no basta: hay que valorar el maltrato. Ninguna estrategia justifica controlar.",
      "La pareja olvida una llamada. Según Collins et al. (2006), ¿qué tenderá a pensar alguien con alta ansiedad de apego?|Que peligra la relación|Que no necesita a nadie|Que fue un simple despiste|Con alta ansiedad, las faltas se leían como una amenaza para la relación."
    ],
    inc: [
      "Sobre las dos estrategias secundarias|Son defectos de carácter difíciles de modificar|Surgen si la figura no responde de forma fiable|Afectan a cómo se interpreta a la pareja|No son defectos de carácter, sino soluciones que tienen o tuvieron una función."
    ],
    seq: [],
    cls: [
      "Estrategia secundaria|Hiperactivación: pedir confirmación; protestar; dar vueltas a lo ocurrido; vigilar señales de rechazo|Desactivación: restar importancia; apañarse solo; cambiar de tema; refugiarse en el trabajo"
    ] },
  { t: "Una persona, varios vínculos",
    tip: "Cada persona tiene varios vínculos y no se siente igual en todos: La Guardia et al. (2000) hallaron una amplia variación dentro de la misma persona, ligada a la autonomía, la competencia y la conexión que ofrecía cada relación. Tampoco es fijo en el tiempo: según el modelo de prototipo, hay oscilaciones alrededor de una base estable. En la práctica conviene especificar, buscar excepciones y mirar también cómo se comporta el otro.",
    v: [
      "La Guardia et al. (2000)=Hallaron que la seguridad varía mucho entre las relaciones de una persona",
      "Autonomía=Necesidad de actuar con libertad",
      "Competencia=Necesidad de sentirse capaz",
      "Conexión=Necesidad de sentirse unido al otro",
      "Modelo de prototipo=Idea de una base estable con oscilaciones temporales a su alrededor",
      "Orientación general=Resumen de cómo suele sentirse alguien en sus relaciones cercanas",
      "Orientación específica=Cómo se siente alguien en un vínculo concreto, como el de pareja",
      "Estado del momento=Cómo se ha sentido alguien esta semana con una persona"
    ],
    g: [
      "Según La Guardia et al. (2000), de una relación a otra la seguridad de una misma persona ___.|varía mucho|apenas varía|se mantiene",
      "Según Dugan et al. (2024), la ansiedad con la pareja variaba más en las relaciones ___.|nuevas|largas|a distancia",
      "Había más seguridad donde se satisfacían autonomía, competencia y ___.|conexión|coherencia|jerarquía",
      "En Fraley et al. (2011), las puntuaciones oscilaban alrededor de una base bastante ___.|estable|cambiante|insegura",
      "Al evaluar, conviene preguntar por personas ___.|concretas|ausentes|idealizadas"
    ],
    tf: [
      "Una discusión puede elevar la ansiedad de apego esa semana sin cambiar la tendencia general.|V",
      "La orientación general y la específica de cada relación son idénticas.|F|Se parecen, pero no son idénticas: la seguridad cambia según con quién se relacione la persona.",
      "Quien dice no confiar en nadie puede recordar una excepción que aporte información útil.|V",
      "Como las puntuaciones fluctúan, no existe una tendencia de base en el apego adulto.|F|Ambas ideas son compatibles: hay una base bastante estable y oscilaciones a su alrededor."
    ],
    q: [
      "Gonzalo mide cada palabra con su madre, se lo cuenta todo a un amigo y va confiando en su pareja. ¿Qué pregunta aporta más?|Qué encuentra en su amigo y no en los otros|Cuál de los cuatro estilos es realmente el suyo|Qué hizo su madre para dejarle ese estilo|Preguntar por «su» estilo está mal planteado: la seguridad depende también de lo que ofrece cada relación.",
      "Eva se siente tranquila con sus amigas y su familia, pero vive en alerta con su pareja, que le miente y desaparece durante días. ¿Qué hipótesis es prudente?|Su alerta puede ser una lectura acertada|Su estilo ansioso ha salido por fin a la luz|Su historia familiar explica la alerta|Si la inseguridad aparece solo con una persona, hay que mirar cómo se comporta esa persona.",
      "¿Qué diseño usaron Fraley et al. (2011) para estudiar la fluctuación del apego?|Medidas repetidas, diarias o semanales|Una única encuesta a personas de varias edades|Dos entrevistas separadas por décadas|Siguieron a un grupo a diario durante un mes y a otro cada semana durante un año.",
      "«¿Cómo te sientes con tu pareja actual?» ¿Qué describe la respuesta?|La orientación en un vínculo|La orientación general|El estado mental sobre los padres|La orientación general se explora preguntando cómo suele sentirse en sus relaciones cercanas."
    ],
    inc: [
      "Sobre la variación del apego en una misma persona|La seguridad con la madre fija la de los demás vínculos|La seguridad se relaciona con lo que ofrece cada relación|Existe a la vez una tendencia general y otras específicas|La Guardia et al. (2000) hallaron una amplia variación entre la madre, el padre, la pareja y el mejor amigo."
    ],
    seq: [],
    cls: [
      "Nivel que explora la pregunta|Orientación general: cómo sueles sentirte en tus relaciones; te cuesta confiar en la gente cercana|Vínculo concreto: cómo te sientes con tu pareja actual; confías en tu hermano|Estado del momento: cómo te has sentido esta semana con ella; cómo estáis hoy tras la discusión"
    ] }
] },
{ n: 3, t: "Evaluar el apego adulto", cap: 1, pir: "alta", mods: [
  { t: "La entrevista (AAI)",
    tip: "La AAI, de George, Kaplan y Main (1985), es una entrevista semiestructurada sobre la relación con los padres. No puntúa si la infancia fue feliz, sino la coherencia con que se cuenta: mide un estado mental actual. Sus clasificaciones son seguro-autónomo (F), distanciante (Ds), preocupado (E) y no resuelto (U), que se añade a una de las otras tres. Exige transcripción y formación acreditada, y se usa sobre todo en investigación.",
    v: [
      "AAI=Entrevista semiestructurada que valora la coherencia al hablar de la relación con los padres",
      "Estado mental=Forma actual de pensar y hablar sobre el apego",
      "Seguro-autónomo (F)=Relato coherente que valora las relaciones y admite lo bueno y lo malo",
      "Distanciante (Ds)=Relato que quita importancia al apego o idealiza sin ejemplos",
      "Preocupado (E)=Relato enredado, con enfado o confusión que siguen muy vivos",
      "No resuelto (U)=Pérdidas momentáneas de coherencia al hablar de una pérdida o un trauma",
      "George, Kaplan y Main=Autores que crearon en 1985 la medida clásica de la línea evolutiva",
      "Bakkum et al. (2023)=Hallaron que solo funcionan algunos indicadores de una de las categorías"
    ],
    g: [
      "La AAI puntúa sobre todo la ___ del relato.|coherencia|duración|sinceridad",
      "La clasificación de no resuelto se asigna ___ otra de las categorías.|junto a|en lugar de|antes que",
      "Idealizar a los padres sin poder dar ejemplos orienta hacia la categoría ___.|distanciante|preocupado|seguro-autónomo",
      "En madres norteamericanas sin riesgo, la categoría más frecuente de la AAI es la de ___.|autónomo|distanciante|preocupado",
      "La AAI se aplica a adultos, mientras que con los bebés se usa la ___.|Situación Extraña|escala ECR-RS|prueba CaMir-R"
    ],
    tf: [
      "Una persona puede ser clasificada en la AAI como no resuelta y, además, distanciante.|V",
      "La AAI mide la calidad real de la infancia a partir de los recuerdos.|F|Mide la coherencia del relato actual, es decir, un estado mental. No es un registro de lo que ocurrió.",
      "Hacer en consulta las preguntas de la AAI no equivale a aplicar la AAI.|V",
      "Haber vivido un trauma basta para recibir la clasificación de no resuelto.|F|Depende de que el relato pierda coherencia al hablar de una pérdida o un trauma, no de haberlo vivido."
    ],
    q: [
      "Aurora cuenta que su madre bebía y la dejaba sola, pone dos ejemplos y explica qué comprende hoy y qué le sigue doliendo. ¿Hacia qué clasificación apunta su relato?|Seguro-autónomo|Preocupado y no resuelto|Distanciante|La infancia fue dura, pero el relato es coherente y admite matices. La AAI puntúa la forma de contarlo.",
      "Ramón dice que su madre era «perfecta», no recuerda ningún ejemplo y no ve la importancia de la pregunta. ¿Qué categoría sugiere?|Distanciante|Seguro-autónomo|Preocupado|Idealiza sin ejemplos, insiste en no recordar y quita importancia al tema.",
      "¿Qué cautela plantea la AAI cuando se aplica a personas autistas?|Puede captar una forma distinta de narrar|Puede inducir recuerdos que son falsos|Puede sobrestimar la relación con la pareja|El perfil podría reflejar una manera distinta de contar y no una diferencia de apego.",
      "¿Qué concluyeron Bakkum et al. (2023) sobre la categoría «no resuelto»?|Predice débilmente la desorganización|Predice con fuerza la desorganización|Carece de relación con el bebé|Solo funcionan algunos de sus indicadores y su capacidad de predicción sobre el bebé es débil."
    ],
    inc: [
      "Sobre la AAI|Se puede codificar en consulta sin formación previa|Pregunta por separaciones, pérdidas y experiencias difíciles|Sus perfiles en grupos clínicos no sirven para diagnosticar|Exige transcribir la entrevista y una formación larga, con acreditación, para codificarla."
    ],
    seq: [],
    cls: [
      "Relato en la AAI|Seguro-autónomo: ejemplos y matices; valora las relaciones; admite lo bueno y lo malo|Distanciante: idealiza sin ejemplos; insiste en que no recuerda; quita importancia|Preocupado: enfado muy vivo; relato enredado; confusión actual"
    ] },
  { t: "Los cuestionarios (ECR-S, CaMir-R)",
    tip: "El ECR (Brennan, Clark y Shaver, 1998) tiene 36 ítems y dos escalas, ansiedad y evitación. El ECR-S es su adaptación española (Alonso-Arbiol, Balluerka y Shaver, 2007). El CaMir-R evalúa representaciones de apego y de la familia y se validó con adolescentes. Para leer una puntuación hay que saber a quién se refiere, cuándo se contestó y qué puede ver la persona de sí misma. Las escalas no traen una frontera natural entre seguros e inseguros.",
    v: [
      "ECR=Cuestionario de 36 ítems de Brennan, Clark y Shaver, con ansiedad y evitación",
      "ECR-R=Revisión de 2000 hecha con análisis de respuesta al ítem",
      "ECR-S=Adaptación española de Alonso-Arbiol, Balluerka y Shaver",
      "ECR-RS=Mide por separado el vínculo con madre, padre, pareja y amistad",
      "CaMir-R=Representaciones de apego y de la familia, con validación en adolescentes",
      "RQ=Cuatro párrafos, uno por prototipo, en los que uno se reconoce más o menos",
      "Melero y Cantero (2008)=Cuestionario español que incluye resolución hostil, rencor y celos",
      "Respuesta al ítem=Análisis que estudia qué información aporta cada pregunta"
    ],
    g: [
      "Las dos escalas del ECR son ansiedad y ___.|evitación|coherencia|seguridad",
      "Para comparar el vínculo con la madre, el padre, la pareja y un amigo, resulta útil el ___.|ECR-RS|CaMir-R|ECR-S",
      "El CaMir-R se validó con ___, por lo que hay que ser cauto en otras edades.|adolescentes|universitarios|matrimonios",
      "En el CaMir-R, la escala de ___ parental funciona mal.|permisividad|sobreprotección|autoridad",
      "Una puntuación tomada la semana de una ruptura refleja también ese ___.|momento|prototipo|instrumento"
    ],
    tf: [
      "El ECR-S reproduce los dos factores del original en universitarios y en población general.|V",
      "El CaMir-R mide solo la relación de pareja de los adultos.|F|Evalúa las representaciones del apego y de la familia, y se validó con adolescentes.",
      "Quien resta importancia a sus necesidades puede hacerlo también al responder a un cuestionario.|V",
      "Los test de apego de las redes son evaluaciones válidas si dan cuatro resultados posibles.|F|Suelen carecer de información sobre fiabilidad y muestra. Sirven, como mucho, para iniciar una conversación."
    ],
    q: [
      "Carlos puntúa alto en ansiedad en un cuestionario de apego. ¿Qué forma de comunicárselo es más adecuada?|«Aparece preocupación, ¿la reconoce?»|«Usted tiene un apego ansioso, ¿lo sabía?»|«Su infancia fue insegura, ¿la recuerda?»|Conviene hablar de una tendencia y pedir ejemplos, no convertir una puntuación en una identidad.",
      "Una paciente contesta al cuestionario sin saber si debe pensar en su pareja o en todas sus relaciones. ¿Qué consecuencia tiene?|El dato pierde valor|El dato mide la infancia|El dato gana validez|La primera condición para leer una puntuación es saber a quién se refiere.",
      "¿Qué diferencia al ECR-R del ECR original?|Se revisó con respuesta al ítem|Se adaptó a la población española|Se amplió a cuatro escalas|Fraley, Waller y Brennan (2000) lo revisaron con esa técnica. La adaptación española es el ECR-S.",
      "¿Por qué hay que ser cauto al usar el CaMir-R con adultos?|Se validó con otra población|Exige codificadores acreditados|Mide solo la relación de pareja|Se validó con personas de 13 a 19 años. La acreditación es un requisito de la AAI."
    ],
    inc: [
      "Sobre los cuestionarios de apego|Separan de forma natural a los seguros|Son rápidos y permiten comparar estudios|Recogen lo que la persona sabe y quiere decir|Las escalas son continuas y no traen una frontera natural que separe a seguros de inseguros."
    ],
    seq: [],
    cls: [
      "Instrumento|ECR y versiones: ansiedad y evitación; 36 ítems en el original; relaciones cercanas|CaMir-R: siete factores; representaciones de la familia; validado en adolescentes"
    ] },
  { t: "Por qué no coinciden",
    tip: "Roisman et al. (2007) hallaron una correlación media de solo 0,09 entre la entrevista y los cuestionarios. No es que una sea falsa: difieren en sobre quién preguntan, qué analizan, quién juzga y qué se les escapa. Ninguna sustituye a la otra y se elige según la pregunta. Antes de aceptar una afirmación hay que localizar el instrumento, la relación evaluada y el tipo de muestra.",
    v: [
      "Roisman et al. (2007)=Reunieron los estudios que usaron a la vez entrevista y cuestionario",
      "Correlación de 0,09=Valor entre trivial y pequeño, con menos del 1 % de variación compartida",
      "Forma del relato=Lo que se analiza en la AAI",
      "Contenido de las respuestas=Lo que se analiza en el ECR y similares",
      "Codificador acreditado=Quien juzga el resultado en la entrevista",
      "La propia persona=Quien juzga cómo se siente en el autoinforme",
      "Punto ciego del cuestionario=Lo que alguien no advierte o no quiere decir",
      "Punto ciego de la entrevista=Cómo le va hoy a alguien en su relación"
    ],
    g: [
      "La correlación media entre la AAI y los cuestionarios se sitúa entre trivial y ___.|pequeña|moderada|elevada",
      "En los cuestionarios, quien juzga es ___.|la propia persona|un codificador experto|la pareja",
      "Para seguir si baja el miedo al abandono en una terapia, es más práctico un ___.|cuestionario breve|relato transcrito|test de internet",
      "La AAI pregunta por la relación con ___ en la infancia.|los padres|los amigos|la pareja",
      "Según Roisman et al. (2007), cada medida predice aspectos algo ___ de la relación de pareja.|distintos|idénticos|contrarios"
    ],
    tf: [
      "«Preocupado» aparece en la entrevista y en los cuestionarios, pero no nombra lo mismo.|V",
      "La baja correlación demuestra que los cuestionarios carecen de validez.|F|Demuestra que miden cosas distintas. Cada medida aporta información propia y ninguna invalida a la otra.",
      "Que las medidas no coincidan sugiere que el apego adulto podría ser un conjunto de procesos relacionados.|V",
      "Conocer el resultado de alguien en el ECR permite anticipar bien su clasificación en la AAI.|F|Con una correlación media de 0,09, el resultado de una dice muy poco sobre el de la otra."
    ],
    q: [
      "Julia lee que, en un estudio con la AAI, el apego de los padres se asocia al de los hijos. Como sale preocupada en el ECR, concluye que hará insegura a su hija. ¿Cuál es el primer fallo?|Mezcla dos instrumentos distintos|Usa un cuestionario sin adaptar|Aplica un dato de una muestra pequeña|Además, convierte una asociación en una condena y aplica un dato de grupo a una persona.",
      "¿Qué medida encaja mejor para estudiar cómo se relaciona el discurso de una madre sobre su infancia con el vínculo de su hijo?|La entrevista de apego adulto|El cuestionario ECR-RS de vínculos|El cuestionario RQ de prototipos|La AAI tiene una larga tradición en ese tipo de investigación. La elección depende de la pregunta.",
      "¿Qué puede escapársele a la entrevista de apego adulto?|Cómo le va hoy en su relación|Cómo habla hoy sobre sus padres|Cómo ordena sus recuerdos|La AAI se centra en el relato sobre los padres, no en la relación de pareja actual.",
      "Un artículo resume: «Los estudios sobre apego adulto muestran que…». ¿Qué hay que localizar antes de darlo por bueno?|Instrumento, relación y muestra|Autoría, revista y número de citas|País, idioma y año de la encuesta|La frase puede mezclar entrevistas y cuestionarios, que miden cosas distintas."
    ],
    inc: [
      "Sobre la entrevista y los cuestionarios|Una de las dos medidas ha de ser falsa|Comparten parte de su vocabulario|Se eligen según lo que se quiera saber|La explicación no es que una sea falsa: difieren en sobre quién preguntan, qué analizan y quién juzga."
    ],
    seq: [],
    cls: [
      "Qué corresponde a cada medida|Entrevista AAI: forma del relato; padres en la infancia; codificador acreditado|Cuestionario ECR: contenido de las respuestas; relaciones actuales; juzga la propia persona"
    ] },
  { t: "Usar la evaluación sin etiquetar",
    tip: "Evaluar tiene sentido si ayuda a entender y a decidir. Suelen bastar buenas preguntas sobre episodios recientes y, si conviene, una medida breve. Si hay indicios de miedo, control o violencia, lo primero es valorar la seguridad. Estas pruebas no sirven para custodias, credibilidad, diagnósticos ni predicciones. Al devolver resultados se describe la conducta, se reconoce su función y se señala su coste.",
    v: [
      "Episodio reciente=Hecho concreto que informa más que una descripción general de uno mismo",
      "Medida breve=Prueba que se pasa antes y después para comprobar un cambio",
      "Valorar la seguridad=Lo primero cuando hay indicios de miedo, control o violencia",
      "Describir la conducta=Primer paso al devolver los resultados",
      "Reconocer su función=Segundo paso de la devolución, ver para qué ha servido lo que se hace",
      "Señalar su coste=Tercer paso de la devolución, ver qué se pierde al actuar así",
      "Uso pericial=Decidir una custodia o la credibilidad de alguien, algo que no corresponde",
      "Asociaciones modestas=Motivo por el que un dato de grupo no decide sobre un caso"
    ],
    g: [
      "Los episodios ___ informan más que las descripciones generales.|recientes|infantiles|ajenos",
      "En la práctica clínica habitual, la AAI ___.|no hace falta|es obligatoria|va siempre primero",
      "La responsabilidad de la violencia es de quien la ___.|ejerce|sufre|presencia",
      "Al devolver un resultado conviene empezar por describir la ___.|conducta|categoría|infancia",
      "La devolución se plantea como una ___ que la persona puede corregir.|hipótesis|conclusión|sentencia"
    ],
    tf: [
      "Comparar una medida breve antes y después de una terapia es un uso razonable.|V",
      "Un cuestionario de apego ayuda a decidir qué progenitor es más idóneo para la custodia.|F|Describe tendencias de grupo con asociaciones modestas. No tiene la precisión que exige esa decisión.",
      "«No se lo dije a nadie en una semana» informa más que «soy muy independiente».|V",
      "Con los datos que cuenta un paciente se puede clasificar el apego de su expareja.|F|Clasificar a alguien que no está presente es uno de los usos que no corresponden."
    ],
    q: [
      "Mateo se define como «evitativo de libro» por un test. Habla de todo con sus amigos, pero calla con su mujer desde que ella le dijo que no podía con más. ¿Qué objetivo es más útil?|Hablar de aquella conversación|Dejar de ser evitativo en general|Repasar cómo fue su infancia|La exploración muestra un silencio reciente ligado a una relación y a un episodio, no un rasgo de toda la vida.",
      "En la primera sesión, una mujer cuenta que tiene miedo de su pareja y que él controla su teléfono. ¿Qué corresponde hacer primero?|Valorar el riesgo y la seguridad|Pasarle un cuestionario de apego|Explorar su historia de vínculos|Pasar una prueba de apego sin explorar el peligro desplaza el foco hacia quien sufre la violencia.",
      "¿Qué devolución sigue el orden conducta, función y coste?|«Lo resuelve a solas, le ha servido, ¿y si ella se entera tarde?»|«Le ha ido mal así, es usted evitativo, ¿desde cuándo le ocurre esto?»|«Es distanciante, viene de su infancia, ¿qué recuerda de sus padres?»|Primero lo que hace, luego para qué le ha servido y al final qué le cuesta, sin categorías.",
      "¿Qué pregunta explora mejor qué espera la persona cuando necesita a alguien?|«Antes de llamar, ¿qué pensó que diría?»|«¿Se considera una persona independiente?»|«¿Cuál de los cuatro estilos es el suyo?»|Se apoya en un episodio concreto y explora la expectativa. Las otras piden descripciones generales o etiquetas."
    ],
    inc: [
      "Sobre el uso de la evaluación del apego|Permite saber si una pareja durará|Describe tendencias generales de grupo|Puede apoyarse en preguntas sencillas|Predecir la duración de una relación es un uso que no corresponde, igual que valorar la credibilidad."
    ],
    seq: [
      "Cómo devolver los resultados|Describir la conducta>Reconocer su función>Señalar su coste"
    ],
    cls: [
      "Uso de las medidas de apego|Razonable: seguir un cambio en terapia; abrir una conversación; explorar episodios recientes|No corresponde: decidir una custodia; valorar un testimonio; clasificar a una expareja; deducir un trauma oculto"
    ] }
] },
{ n: 4, t: "¿La infancia es el destino?", cap: 2, pir: "alta", mods: [
  { t: "De la cuna a los veinte años",
    tip: "Que las primeras relaciones dejen modelos operativos internos es una hipótesis razonable. Que el estilo se fije en la cuna se ha puesto a prueba y sale mal parado. Fraley (2002) defendió una estabilidad moderada, pero Pinquart et al. (2013) y Opie et al. (2026) apenas encuentran relación en intervalos largos. Esto no significa que la infancia dé igual, y además de bebé y de adulto no se mide lo mismo.",
    v: [
      "Estabilidad del apego=Grado en que coinciden dos medidas de la misma persona separadas en el tiempo",
      "Sesgo de publicación=Tendencia a difundir más los resultados llamativos, que infla la media",
      "Kappa=Índice de acuerdo que queda tras descontar el azar",
      "Fraley (2002)=Revisión que defendió una continuidad moderada hasta los 19 años",
      "Pinquart et al. (2013)=Revisión sin relación significativa en intervalos de más de 15 años",
      "Opie et al. (2026)=Revisión que comparó la primera infancia con la AAI casi 18 años después",
      "Intervalo que incluye el cero=Señal de que una correlación no es significativa",
      "Situación Extraña=Procedimiento de observación con bebés"
    ],
    g: [
      "Opie et al. (2026) hallaron entre la infancia y la AAI una asociación ___.|no significativa|moderada y estable|elevada",
      "Incluir estudios ___ ayuda a corregir el sesgo de publicación.|no publicados|muy citados|muy conocidos",
      "En Pinquart et al. (2013), la relación dejaba de ser significativa cuando el intervalo era ___.|largo|corto|variable",
      "Ya dentro de la primera infancia, la coincidencia entre dos medidas de apego es ___.|modesta|muy alta|nula",
      "Con los bebés se observa una conducta, y en la AAI se analiza un ___.|relato|dibujo|cuestionario"
    ],
    tf: [
      "Parte de la distancia entre la medida del bebé y la del adulto puede deberse a que miden cosas distintas.|V",
      "Los resultados de Opie et al. (2026) demuestran que lo vivido en la infancia da igual.|F|Solo indican que la clasificación infantil apenas anticipa la de la AAI. El maltrato tiene efectos propios.",
      "La correlación global de Pinquart et al. (2013) mezclaba intervalos cortos y largos.|V",
      "Las tres revisiones coinciden en que el apego infantil predice con fuerza el del adulto.|F|Fraley defendió una estabilidad solo moderada, y las otras dos no hallaron relación significativa a largo plazo."
    ],
    q: [
      "Unos padres temen haber marcado para siempre a su hija porque pasaron una mala época cuando era bebé. ¿Qué respuesta se ajusta a los datos?|Importa el principio y también lo posterior|Importa el principio y fija el apego adulto|Importa lo posterior y el principio da igual|Es la fórmula honrada del temario: evita tanto el determinismo como restar valor a la infancia.",
      "¿Qué explica en parte que Opie et al. (2026) obtengan una relación más débil que otras revisiones?|Incluyeron muchos trabajos sin publicar|Midieron con un cuestionario a los bebés|Estudiaron solo casos de maltrato|Más de la mitad de sus estudios no estaban publicados, lo que corrige parte del sesgo de publicación.",
      "Un metaanálisis obtiene una correlación de 0,08 con un intervalo de confianza de −0,02 a 0,17. ¿Qué se concluye?|Que no es significativa|Que es pequeña pero segura|Que es negativa|El intervalo incluye el cero, de modo que no se puede afirmar que haya asociación.",
      "¿Qué diseño pone a prueba que el apego se fija en la cuna?|Medir dos veces a las mismas personas|Pedir a adultos que recuerden su infancia|Comparar a la vez a bebés y a adultos|Hay que evaluar a las mismas personas de bebés y años después. El recuerdo no prueba el pasado."
    ],
    inc: [
      "Sobre la continuidad del apego desde la infancia|Es un hecho probado que el estilo se fija en la cuna|El maltrato y la negligencia tienen efectos propios|Hoy pesa más la postura escéptica, sin debate cerrado|La relación entre la infancia y la AAI casi 18 años después es muy débil o nula (Opie et al., 2026)."
    ],
    seq: [
      "Revisiones sobre la estabilidad del apego, de la más antigua a la más reciente|Fraley: estabilidad moderada>Pinquart et al.: nada significativo en más de 15 años>Opie et al.: sin asociación significativa con la AAI"
    ],
    cls: [] },
  { t: "Estabilidad y cambio en adultos",
    tip: "En el seguimiento de Fraley et al. (2013), el apego adulto se relacionó de forma modesta con el cuidado recibido, la competencia social y la mejor amistad. En datos longitudinales, ansiedad y evitación tienden a bajar con la edad (Chopik et al., 2019). Algunos sucesos vitales producen cambios, pero la persona media tiende a volver a su línea de partida. La síntesis es una línea base con oscilaciones que a veces se desplaza.",
    v: [
      "Estudio longitudinal=Diseño que sigue a las mismas personas a lo largo del tiempo",
      "Estudio transversal=Diseño que compara edades en un solo momento",
      "Efecto de generación=Influencia de haber nacido en otra época, confundible con la edad",
      "Fraley et al. (2013)=Seguimiento desde el nacimiento hasta los 18 años",
      "Chopik et al. (2019)=Seguimiento entre los 13 y los 72 años en el que las dos dimensiones bajan",
      "Chopik et al. (2013)=Encuesta por internet con la evitación máxima en la mediana edad",
      "Fraley, Gillath y Deboeck=Estudiaron en 2021 el apego tras distintos sucesos vitales",
      "Línea base con oscilaciones=Nivel habitual con fluctuaciones que a veces se desplaza entero"
    ],
    g: [
      "En Chopik et al. (2019), la evitación desciende con la edad de forma ___.|lineal|brusca|cíclica",
      "Un estudio ___ puede confundir el efecto de la edad con el de la generación.|transversal|longitudinal|de seguimiento",
      "Tras un suceso vital, la persona media tendía a ___ su línea de partida.|volver a|alejarse de|perder",
      "En Fraley et al. (2013), el temperamento y casi todos los genes estudiados aportaron ___.|muy poco|la mayor parte|la mitad",
      "Tener pareja se asoció a ___ ansiedad y evitación.|menos|más|igual"
    ],
    tf: [
      "La calidad de la mejor amistad se relacionó, de forma modesta, con el apego adulto.|V",
      "Una muestra de más de 80 000 personas elimina el problema de un diseño transversal.|F|El tamaño no lo arregla: al comparar edades en un solo momento se mezclan edad y generación.",
      "La forma de interpretar un suceso vital influye en cómo cambia el apego.|V",
      "La mayoría de los tipos de suceso vital estudiados dejó cambios duraderos en la persona media.|F|Solo lo hizo cerca de una cuarta parte. La persona media tendía a volver a su línea de partida."
    ],
    q: [
      "Tras una ruptura, Irene nota más ansiedad de apego durante unos meses. Según Fraley, Gillath y Deboeck (2021), ¿qué es lo más esperable en promedio?|Que regrese a su nivel habitual|Que quede fijada en el nuevo nivel|Que siga subiendo cada año|La persona media tendía a volver a su línea de partida, aunque algunos sucesos dejan cambios duraderos.",
      "Las personas con pareja muestran menos ansiedad y evitación. ¿Qué se puede concluir?|Hay asociación, sin saber qué va antes|La pareja da seguridad a quien no la tenía|La seguridad hace más fácil encontrar pareja|La relación puede dar seguridad y la seguridad puede facilitar la relación: el dato no lo aclara.",
      "Un estudio longitudinal y otro transversal discrepan sobre la evitación en la mediana edad. ¿Por qué pesa más el primero para hablar de cambio?|Sigue a las mismas personas|Reúne a más participantes|Compara varias generaciones|El transversal compara a personas distintas y mezcla la edad con la época de nacimiento.",
      "¿Qué imagen del origen del apego adulto deja el seguimiento de Fraley et al. (2013)?|Muchas influencias pequeñas|Una causa genética principal|Un cuidado temprano decisivo|Cuidado, competencia social y amistad aportaron de forma modesta. No aparece una causa única."
    ],
    inc: [
      "Sobre el cambio del apego en adultos|Tener un hijo transforma el apego de forma automática|El estilo mostró bastante estabilidad durante cuatro años|Romper o iniciar relaciones modifica la estabilidad|Stern et al. (2018) observaron estabilidad en los dos primeros años de maternidad de madres primerizas."
    ],
    seq: [],
    cls: [
      "Diseño del estudio|Longitudinal: sigue a las mismas personas; Chopik et al. (2019); Fraley et al. (2013)|Transversal: compara edades en un momento; Chopik et al. (2013); mezcla edad y generación"
    ] },
  { t: "Seguridad ganada",
    tip: "Se llama seguridad ganada al perfil de quien cuenta una infancia difícil con coherencia y equilibrio. Roisman et al. (2002) compararon dos definiciones: quienes la cumplían por su relato no habían tenido más apego inseguro en la infancia que quienes contaban una infancia buena, y quienes la cumplían por medidas tomadas en el tiempo pasaron de la inseguridad a la seguridad. Se puede llegar a la seguridad, pero el relato retrospectivo no prueba el pasado.",
    v: [
      "Seguridad ganada=Relato adulto coherente y equilibrado de una infancia difícil",
      "Definición retrospectiva=Identificar el perfil por lo que el adulto cuenta hoy de su infancia",
      "Definición prospectiva=Identificar el perfil con medidas tomadas de niño y de adulto",
      "Roisman et al. (2002)=Compararon dos formas de definir el perfil con un seguimiento de 23 años",
      "Memoria reconstructiva=Lo que se recuerda se rehace desde el presente y el ánimo actual",
      "Río con afluentes=Metáfora de las muchas influencias que se suman a lo largo de la vida",
      "Molde=Imagen del apego como algo que queda fijado al principio",
      "Metas concretas=Pedir ayuda antes o tolerar una discusión, en lugar de «reparar el apego»"
    ],
    g: [
      "En la AAI, una infancia difícil contada con coherencia recibe la clasificación de ___.|segura|no resuelta|preocupada",
      "El grupo definido de forma ___ pasó de verdad de la inseguridad a la seguridad.|prospectiva|retrospectiva|introspectiva",
      "En consulta, el relato se escucha como el ___ que hoy tiene la historia.|significado|registro|diagnóstico",
      "En la metáfora del río, la terapia es ___.|un afluente más|el nacimiento|el único afluente",
      "Durante un tratamiento, la seguridad puede aumentar sobre todo porque baja la ___.|ansiedad de apego|evitación|coherencia del relato"
    ],
    tf: [
      "Que el relato no pruebe el pasado no significa que la persona mienta.|V",
      "Quienes cuentan hoy una infancia difícil con coherencia habían tenido más apego inseguro de niños.|F|Roisman et al. (2002) no hallaron más apego inseguro infantil en ellos que en quienes contaban una infancia buena.",
      "Se puede llegar a la seguridad desde un comienzo inseguro y tener buenas relaciones de pareja.|V",
      "Muchos ensayos controlados han demostrado ya que la terapia repara el apego.|F|Hay datos de que la seguridad puede aumentar, pero faltan ensayos controlados. Conviene plantear metas concretas."
    ],
    q: [
      "Nadia cuenta con equilibrio que su padre le daba miedo y que también le enseñó a nadar. ¿Qué pregunta resulta más útil para trabajar con ella?|Qué relaciones le ayudaron|Qué apego tenía de bebé|Qué detalles se ha inventado|No hace falta saber cómo se habría clasificado de bebé. Interesa qué vínculos le ayudaron y qué aprendió.",
      "Un hombre relata en la AAI, con coherencia, una infancia muy dura. ¿Qué puede afirmarse?|Que hoy su estado mental es seguro|Que tuvo un apego inseguro de niño|Que idealiza la relación con sus padres|La AAI valora cómo se cuenta hoy la historia y no demuestra cómo fue el apego infantil.",
      "¿Qué permitió a Roisman et al. (2002) poner a prueba la seguridad ganada?|Un seguimiento desde la infancia|Una encuesta a varios miles de adultos|Un ensayo clínico controlado|Disponían de 23 años de datos, así que podían comparar el relato adulto con las medidas de la infancia.",
      "Un paciente pide «reparar su apego». ¿Qué meta se ajusta mejor al temario?|Pedir ayuda antes cuando la necesite|Recuperar los recuerdos de sus primeros años|Lograr un apego seguro en un mes|Se recomiendan metas concretas y evitar promesas amplias o rápidas sobre el apego."
    ],
    inc: [
      "Sobre la seguridad ganada|Recordar una infancia triste prueba inseguridad|El estado de ánimo influye en lo que se recuerda|Las amistades y las parejas también pueden aportar|El relato retrospectivo no prueba el pasado, ni cuando es triste ni cuando es feliz."
    ],
    seq: [],
    cls: [
      "Definición de seguridad ganada|Retrospectiva: se basa en el relato adulto; sin más apego inseguro en la infancia que otros|Prospectiva: se basa en medidas de niño y de adulto; paso real de la inseguridad a la seguridad"
    ] },
  { t: "Transmisión entre generaciones",
    tip: "La transmisión intergeneracional es la relación entre el estado mental del progenitor, medido con la AAI, y el apego de su hijo con él. Sigue en pie, pero Verhage et al. (2016) la encontraron menor de lo que se creía. Una correlación no es un porcentaje de personas. La sensibilidad explica solo una parte, y el resto es la brecha de transmisión. No hay base para culpar a las madres.",
    v: [
      "Transmisión intergeneracional=Relación entre el estado mental del progenitor y el apego de su hijo",
      "Sensibilidad=Percibir las señales del bebé, interpretarlas bien y responder a tiempo",
      "Brecha de transmisión=Parte de la relación entre progenitor e hijo que la sensibilidad no explica",
      "Verhage et al. (2016)=Reunieron 95 muestras y hallaron efectos menores que los antiguos",
      "Granqvist et al. (2017)=Avisaron de cuatro usos incorrectos del apego desorganizado",
      "Madigan et al. (2023)=No hallaron diferencias entre madres y padres en el apego infantil",
      "Variación compartida=Proporción que se obtiene al elevar la correlación al cuadrado",
      "Apego desorganizado=Conducta contradictoria o desorientada de algunos bebés ante su cuidador"
    ],
    g: [
      "El estado mental del progenitor se mide en estos estudios con ___.|la AAI|el ECR|la Situación Extraña",
      "Frente a las estimaciones antiguas, Verhage et al. (2016) hallaron una transmisión ___.|menor|mayor|nula",
      "La parte que la sensibilidad no explica se llama ___ de transmisión.|brecha|sesgo|línea base",
      "Una correlación de 0,31 indica una variación compartida cercana al ___.|10 %|31 %|50 %",
      "El «no resuelto» del adulto se ha relacionado con la ___ en el hijo.|desorganización|evitación|ansiedad general"
    ],
    tf: [
      "Que un efecto se reduzca al acumular estudios más grandes y variados es habitual y no indica fraude.|V",
      "Una correlación de 0,31 significa que uno de cada tres hijos copia el apego de sus padres.|F|Una correlación no es un porcentaje de personas. Al cuadrado indica cerca de un 10 % de variación compartida.",
      "El cuidado depende también de condiciones como el tiempo, el dinero, la salud y el apoyo.|V",
      "La sensibilidad del cuidador explica por completo la transmisión del apego.|F|Explica solo una parte. Lo que queda sin explicar se conoce como brecha de transmisión."
    ],
    q: [
      "Un padre con una infancia difícil pregunta: «¿Le voy a pasar lo mío a mi hijo?». ¿Qué respuesta es más ajustada?|Hay una tendencia, no una condena|Hay un tercio de probabilidades de ello|Hay que evitar cualquier fallo|Lo que más está en su mano es el trato cotidiano, reparar tras los fallos y pedir apoyo para sí mismo.",
      "Un informe judicial presenta el apego desorganizado de un niño como prueba de maltrato. Según Granqvist et al. (2017), ¿qué problema tiene?|No sirve como prueba individual|No puede observarse en los bebés|No se ha estudiado en grupos|No es señal segura de maltrato, ni predictor fuerte de patología, ni rasgo fijo del niño.",
      "¿Qué indica que la transmisión estimada haya pasado de 0,47 a 0,31?|Que lo inicial era optimista|Que hubo un fraude en el inicio|Que los padres han cambiado|Al reunir más estudios, más grandes y más variados, es habitual que un efecto se reduzca.",
      "¿Qué aporta el hallazgo de Madigan et al. (2023) frente a la divulgación que señala a las madres?|No halló diferencias entre ambos|Halló más seguridad con las madres|Halló más inseguridad con los padres|No hallaron diferencias entre madres y padres en la distribución del apego infantil. Los padres también son figuras de apego."
    ],
    inc: [
      "Sobre el apego desorganizado|Es un rasgo fijo en cada niño|Describe conductas de algunos bebés|No predice con fuerza una patología|Entenderlo como un rasgo fijo es uno de los cuatro usos incorrectos que señalan Granqvist et al. (2017)."
    ],
    seq: [],
    cls: [
      "Lectura de la transmisión|Correcta: hay una tendencia; hay espacio para otras influencias; la sensibilidad explica una parte|Errónea: el 31 % de los hijos copia a sus padres; la culpa es de las madres; es una condena"
    ] }
] }
);

// SAIMAP Psicología · Apego adulto · Unidades 05–08
window.COURSE.units.push(
{ n: 5, t: "Neurobiología del vínculo", cap: 2, pir: "baja", mods: [
  { t: "Amor y recompensa",
    tip: "Ver a la persona amada se asocia a más actividad en regiones de motivación y recompensa, como el área tegmental ventral y el núcleo caudado. Por eso el enamoramiento se entiende mejor como un estado de motivación que como una emoción concreta. Los estudios son correlacionales y con muestras de 10 a 20 personas: no muestran que esas zonas produzcan el amor.",
    v: [
      "Área tegmental ventral=Su lado derecho mostró más actividad al ver fotos del ser amado",
      "Núcleo caudado=Región de recompensa que participa también en el movimiento y el aprendizaje",
      "Dopamina=Sustancia abundante en las regiones de motivación y recompensa",
      "Recompensa=Procesos que hacen que algo atraiga, se busque y se aprenda a buscar",
      "Estado de motivación=Impulso mantenido hacia alguien, aunque las emociones vayan cambiando",
      "Aron et al. (2005)=Escanearon a personas con entre 1 y 17 meses de relación",
      "Acevedo et al. (2012)=Escanearon a personas con décadas de matrimonio que seguían enamoradas",
      "Globo pálido=Zona que otros trabajos relacionan con el apego materno"
    ],
    g: [
      "Casi toda la neuroimagen del amor es ___, así que no muestra que una zona lo produzca.|correlacional|experimental|longitudinal",
      "El enamoramiento se parece más a un estado de ___ que a una emoción concreta.|motivación|relajación|alarma",
      "En el estudio de Aron et al. (2005), los participantes miraban ___ de la persona amada.|fotos|cartas|vídeos",
      "Las regiones activadas al ver a la persona amada son ricas en ___.|dopamina|serotonina|adrenalina",
      "En las parejas de larga duración aparecían regiones que otros trabajos relacionan con el apego ___.|materno|ansioso|evitativo"
    ],
    tf: [
      "En el estudio de Acevedo et al. no puede saberse si el patrón cerebral ya estaba presente al inicio de la relación.|V",
      "Cuando se habla del cerebro enamorado, recompensa es sinónimo de placer.|F|Es el conjunto de procesos que hacen que algo atraiga, se busque y se aprenda a buscar.",
      "Una persona enamorada puede sentir alegría, miedo y celos en la misma tarde, mientras se mantiene el impulso hacia la otra.|V",
      "El estudio de Acevedo et al. demuestra que la mayoría de los matrimonios largos conserva el enamoramiento.|F|Los participantes se eligieron por seguir enamorados: no permite saber cuántas parejas son así."
    ],
    q: [
      "Clara lleva dos meses con su novia, duerme menos y mira el móvil cada poco. ¿Qué explicación se ajusta mejor a los datos?|Su novia se ha vuelto muy relevante para ella|Su cerebro funciona como el de alguien drogado|Se ha encendido en ella el centro del amor|La persona amada es un estímulo muy valioso. «Cerebro drogado» es vistoso y poco exacto, y no hay un centro del amor.",
      "¿Cuál es el límite más propio del estudio de Acevedo et al. (2012)?|Se buscó a personas que seguían enamoradas|Se buscó a personas que acababan de casarse|Se buscó a personas que se habían separado|Al elegirlas por ese rasgo, no se puede saber cuántas parejas mantienen el enamoramiento.",
      "¿Qué indica que la recompensa intervenga en el amor?|Que la pareja es un estímulo muy valioso|Que la pareja causa un placer constante|Que el amor tiene un centro cerebral propio|La recompensa participa también ante la comida, el dinero o la música. No es exclusiva del amor ni equivale a placer.",
      "¿Qué comparten los estudios de Aron et al. (2005) y Acevedo et al. (2012)?|La actividad en zonas de recompensa|La duración media de las relaciones|El seguimiento de las mismas parejas|Los dos hallaron actividad en zonas de recompensa, con relaciones de meses en un caso y de décadas en el otro."
    ],
    inc: [
      "Sobre la neuroimagen del amor|Prueba que el área tegmental ventral produce el amor|Se ha hecho casi siempre con muestras muy pequeñas|Muestra qué zonas trabajan más al pensar en la pareja|Los datos son correlacionales: muestran actividad asociada, no que una zona produzca el amor."
    ],
    seq: [],
    cls: [
      "Estudio de neuroimagen|Aron et al. (2005): enamoramiento reciente; relaciones de 1 a 17 meses|Acevedo et al. (2012): matrimonios largos; zonas ligadas al apego materno; elegidos por seguir enamorados"
    ] },
  { t: "Oxitocina: promesa y réplica",
    tip: "Los estudios con topillos de la pradera señalaron a la oxitocina, y en 2005 se publicó que aumentaba la confianza en personas. Después llegaron los matices, el aviso sobre la baja potencia y una réplica registrada que no halló el efecto. En 2023, topillos sin receptor de oxitocina formaron pareja igualmente. Eso no significa que la oxitocina no haga nada, sino que no es imprescindible para esa preferencia.",
    v: [
      "Topillo de la pradera=Roedor que forma parejas estables, modelo animal del vínculo",
      "Oxitocina=Hormona que participa en el parto y la lactancia, con un papel social discutido",
      "Potencia estadística=Capacidad de un estudio para detectar un efecto que existe de verdad",
      "Réplica registrada=Repetición con el plan fijado y evaluado antes de recoger los datos",
      "Kosfeld et al. (2005)=Publicaron más confianza en un juego con dinero tras un aerosol nasal",
      "Bartz et al. (2011)=Revisaron los estudios sociales y hallaron efectos débiles e inconsistentes",
      "Walum et al. (2016)=Concluyeron que la mayoría de hallazgos intranasales probablemente no son reales",
      "Berendzen et al. (2023)=Criaron animales sin un receptor y vieron que se emparejaban igual"
    ],
    g: [
      "En el topillo de la pradera se han estudiado la oxitocina, la dopamina y la ___.|vasopresina|noradrenalina|melatonina",
      "Un estudio con poca ___ tiene poca capacidad para detectar un efecto real.|potencia|validez|fiabilidad",
      "En una réplica registrada, el plan se fija ___ de recoger los datos.|antes|después|al tiempo",
      "Los topillos criados sin receptor de oxitocina ___ preferencia de pareja.|formaron|perdieron|evitaron",
      "Según Bartz et al. (2011), los efectos sociales de la oxitocina dependen de la persona y del ___.|contexto|fármaco|parentesco"
    ],
    tf: [
      "Con muy poca potencia estadística, un resultado positivo tiene muchas posibilidades de ser falso.|V",
      "La réplica de Declerck et al. (2020) confirmó, con más participantes, que la oxitocina aumenta la confianza.|F|Fue una réplica registrada con potencia superior al 95 % y no encontró el efecto.",
      "El estudio de 2023 con topillos demuestra que la oxitocina no interviene en el vínculo.|F|Indica que su receptor no es imprescindible para emparejarse. Otros sistemas podrían compensar su falta.",
      "En el estudio de Ditzen et al. (2013), los efectos de la oxitocina sobre la activación fueron distintos en hombres y mujeres.|V"
    ],
    q: [
      "Una pareja pregunta en consulta si un aerosol de oxitocina les ayudaría a discutir menos. ¿Qué respuesta es más fiel a los datos?|No hay base para recomendarlo como remedio|Hay base para usarlo si se quieren de verdad|Hay base para usarlo solo en las mujeres|Los efectos sociales no son fiables y el estudio con 47 parejas es único: sirve para plantear preguntas, no para recetar.",
      "¿Por qué pesa tanto el resultado de Declerck et al. (2020)?|Fijó su plan antes y tenía mucha potencia|Reunió por primera vez todos los estudios previos|Comparó por primera vez personas y topillos|Una réplica registrada impide cambiar las reglas al ver el resultado, y su potencia superaba el 95 %.",
      "¿Qué sorprendió del trabajo de Berendzen et al. (2023)?|Contradecía lo esperado por los estudios con fármacos|Confirmaba lo publicado sobre la confianza en humanos|Demostraba que la vasopresina basta para el vínculo|Los estudios con fármacos hacían pensar que la oxitocina era central, pero sin su receptor también hubo pareja.",
      "¿Qué afirmación sobre los abrazos se puede defender en consulta?|Que un abrazo deseado puede calmar|Que un abrazo crea apego por la oxitocina|Que un abrazo largo cura la inseguridad|Para defender que un abrazo deseado calma no hace falta recurrir a una hormona."
    ],
    inc: [
      "Sobre la oxitocina|Es la hormona del amor, según las réplicas recientes|Interviene en funciones como el parto y la lactancia|Su papel en el vínculo sigue siendo objeto de debate|Es un mito: sus efectos sociales son débiles, y la réplica de la confianza no halló el efecto."
    ],
    seq: [
      "Historia de la hipótesis de la oxitocina|Se publica que aumenta la confianza>Una revisión halla efectos débiles e inconsistentes>Se avisa de la baja potencia de los estudios>Una réplica registrada no halla el efecto>Topillos sin receptor forman pareja"
    ],
    cls: [] },
  { t: "Calmarse con otros",
    tip: "La presencia de alguien cercano puede reducir la respuesta a la amenaza. En los estudios de la mano, el efecto de la persona cercana se mantuvo con una muestra mayor, y el del extraño desapareció. Parece contar la cercanía más que el tipo de relación. La teoría de la línea base social integra estos datos, pero está en desarrollo. Si la persona cercana es la que asusta, su presencia no calma.",
    v: [
      "Corregulación=Proceso por el que dos personas influyen en el estado emocional de la otra",
      "Línea base social=Teoría que sostiene que el cerebro humano da por supuesta la compañía",
      "Cortisol=Hormona de la respuesta al estrés que sigue un ritmo diario",
      "Coan et al. (2006)=Dieciséis mujeres casadas esperaban una descarga leve en el escáner",
      "Coan et al. (2017)=Repetición con 110 personas en la que el extraño dejó de calmar",
      "Estilo temeroso=Mostró la menor producción hormonal en la cohorte británica",
      "Estilo preocupado=Mostró la mayor producción hormonal y una curva diaria más plana",
      "Contacto ofrecido=El que no se impone, porque una mano puede vivirse como amenaza"
    ],
    g: [
      "En el estudio de 2006, la respuesta a la amenaza fue aún menor cuando la relación era de mayor ___.|calidad|duración|igualdad",
      "En la muestra de 110 personas, la mano del ___ no redujo la respuesta a la amenaza.|extraño|amigo|cónyuge",
      "Según la línea base social, la ___ supondría un esfuerzo añadido para el cerebro.|soledad|compañía|cercanía",
      "En la cohorte de Kidd et al. (2013), el estilo ___ mostró la menor producción de cortisol.|temeroso|preocupado|seguro",
      "Los datos de Coan et al. (2017) apuntan a que cuenta la ___ más que el tipo de relación.|cercanía|convivencia|antigüedad"
    ],
    tf: [
      "En Coan et al. (2017) no se detectaron diferencias según la relación fuera de matrimonio, de pareja o de amistad.|V",
      "Un análisis de cortisol permite deducir la orientación de apego de una persona.|F|Los datos son asociaciones entre grupos: no permiten deducir el apego de nadie.",
      "Necesitar la ayuda de otros para calmarse indica que un adulto regula mal sus emociones.|F|Calmarse con ayuda es una vía normal de regulación, también en la edad adulta.",
      "La teoría de la línea base social integra bien muchos datos, pero todavía necesita más comprobación.|V"
    ],
    q: [
      "A Elena, con alta evitación, la operan mañana y no piensa decírselo a nadie. ¿Qué propuesta encaja mejor con lo estudiado?|Elegir a una persona y pedirle algo concreto|Contárselo a todo su entorno esa misma tarde|Afrontarlo sola, porque así lo ha preferido|Ayuda alguien conocido y de confianza. No hace falta abrirse a todos: basta una persona y una petición concreta.",
      "¿Qué cambió entre el estudio de la mano de 2006 y el de 2017?|El efecto del extraño desapareció|El efecto de la pareja desapareció|El efecto del extraño se duplicó|En 2006 el extraño producía una reducción parcial y en 2017, ninguna. El efecto de la persona cercana se mantuvo.",
      "Una persona sin pareja tiene dos amistades íntimas y fiables. ¿Qué puede decirse de su base segura?|Que puede tenerla en esas amistades|Que carece de ella hasta tener pareja|Que solo puede tenerla en su familia|Las amistades cuentan: en 2017 no se detectaron diferencias entre matrimonios, parejas y amistades.",
      "¿En qué caso no cabe esperar que la presencia de alguien cercano calme?|Cuando esa persona es la que asusta|Cuando esa persona no es la pareja|Cuando esa persona no sabe qué decir|Es el reverso de la corregulación: si quien está cerca es la fuente del miedo, su presencia no calma."
    ],
    inc: [
      "Sobre la corregulación|Funciona igual con cualquier persona que esté presente|Es una vía normal de regulación en la vida adulta|Puede darse con una amistad y no solo con la pareja|La persona importa: ayuda alguien conocido, predecible y de confianza."
    ],
    seq: [],
    cls: [
      "Estudio de la mano|Coan et al. (2006): 16 mujeres casadas; el extraño calma en parte|Coan et al. (2017): 110 personas; el extraño no calma; matrimonios, parejas y amistades"
    ] },
  { t: "Límites de la neurociencia del amor",
    tip: "Una explicación con un escáner parece más científica aunque no añada nada. Conviene vigilar cuatro puntos: la inferencia inversa, el tamaño de la muestra, quiénes participan y el salto del roedor al ser humano. El cerebro triuno está superado. En terapia, la biología sirve si quita culpa sin quitar margen de acción.",
    v: [
      "Inferencia inversa=Deducir un estado mental a partir de la zona cerebral que se activa",
      "Cerebro triuno=Esquema superado de tres capas: reptiliana, emocional y racional",
      "Muestra pequeña=Da resultados inestables y, si acierta, tiende a exagerar el efecto",
      "Preferencia de pareja=En el topillo, se mide por el tiempo que pasa junto a un compañero",
      "Sesgo de participantes=Abundan las personas jóvenes, occidentales y con relaciones satisfactorias",
      "Eslogan de la dopamina=Reparte en dos cajas procesos que están mezclados",
      "Eslogan del recableado=Suena a daño fijo y no se comprueba en consulta",
      "Biología bien usada=Quita culpa sin quitar margen de acción"
    ],
    g: [
      "Una misma región cerebral participa en ___ funciones.|muchas|dos|escasas",
      "Las muestras pequeñas, cuando aciertan, tienden a ___ el efecto.|exagerar|reducir|ocultar",
      "El modelo del cerebro ___ no se sostiene en la neurociencia actual.|triuno|social|plástico",
      "Decir que el trauma «recablea» olvida que también las experiencias ___ modifican el cerebro.|buenas|traumáticas|dolorosas",
      "Al filtrar un titular conviene preguntar si el resultado se ha ___ en otra muestra.|repetido|anunciado|traducido"
    ],
    tf: [
      "El caudado interviene también en el movimiento y en el aprendizaje, así que su activación no basta para deducir amor.|V",
      "El cerebro humano evolucionó añadiendo una capa emocional y otra racional sobre una reptiliana.|F|Es el modelo del cerebro triuno, ya superado: el cerebro no evolucionó apilando pisos.",
      "La preferencia de pareja del topillo equivale al compromiso de una pareja humana.|F|Se mide por el tiempo que pasa junto a un compañero. No equivale a un proyecto de vida.",
      "Saber que una reacción tiene base corporal puede aliviar a algunas personas.|V"
    ],
    q: [
      "Un pódcast afirma: «Se activó la zona de recompensa, luego esa persona siente amor». ¿Qué error comete?|Una inferencia inversa|Un sesgo de publicación|Una réplica sin registrar|Va de la zona activada al estado mental, pero esa región participa en muchas funciones.",
      "Tras una explicación sobre el estrés, un paciente dice: «Mi cerebro es así, no puedo cambiar». ¿Qué ha fallado?|La biología le ha quitado margen de acción|La biología le ha quitado demasiada culpa|La biología no debe mencionarse en terapia|Hablar del cerebro puede ayudar si quita culpa sin transmitir que el cambio es imposible.",
      "¿Qué falla en «el amor es dopamina y el apego es oxitocina»?|Separa en dos cajas procesos mezclados|Atribuye al vínculo sustancias no estudiadas|Confunde un neurotransmisor con una región|Las dos sustancias se estudian en el vínculo. El error es asignar una sola a cada proceso y olvidar las demás.",
      "¿Qué revela mejor que la palabra «cerebro» sobra en un titular?|Que sin ella la frase dice lo mismo|Que con ella la frase resulta más larga|Que sin ella la frase deja de ser cierta|Es la tercera pregunta del filtro: si al quitarla no se pierde nada, la referencia al cerebro no aporta información."
    ],
    inc: [
      "Sobre los límites de esta investigación|Las muestras representan bien a las personas mayores|Las muestras pequeñas ofrecen resultados inestables|El topillo permite estudios imposibles en personas|Abundan participantes jóvenes y occidentales. De las personas mayores se sabe mucho menos."
    ],
    seq: [],
    cls: [
      "Eslóganes sobre el cerebro|Qué hay de cierto: la experiencia modifica el cerebro; hay respuestas rápidas y poco deliberadas|Qué falla: el trauma deja un cableado fijo; el cerebro reptiliano decide; cada sustancia produce una emoción"
    ] }
] },
{ n: 6, t: "Pérdida, ruptura y dependencia", cap: 2, pir: "media", mods: [
  { t: "Qué pasa cuando se rompe un vínculo",
    tip: "Bowlby y Robertson describieron en niños separados de sus cuidadores protesta, desesperación y desapego. En adultos se habla de una última etapa de reorganización. Es una descripción, no un itinerario obligatorio. Ayudan a avanzar un relato coherente y recuperar la claridad de quién se es. Reducir el contacto puede servir, pero «contacto cero» no es una ley.",
    v: [
      "Protesta=Llorar, buscar y reclamar para recuperar la cercanía",
      "Desesperación=Tristeza y retraimiento ante la ausencia",
      "Desapego=Aparente indiferencia del niño separado de su cuidador",
      "Reorganización=La vida vuelve a ordenarse sin la persona perdida",
      "Relato coherente=Contar lo ocurrido con principio y final, sin girar en el mismo punto",
      "Claridad de identidad=Volver a saber qué me gusta, con quién quedo y cómo es mi vida",
      "Contacto cero=Consejo popular con apoyo parcial que se presenta como una ley",
      "Fisher et al. (2010)=Escanearon a 15 personas enamoradas de quien las había rechazado"
    ],
    g: [
      "Escribir de madrugada a quien ha pedido distancia es, en parte, una conducta de ___.|protesta|desapego|desesperación",
      "En O'Hara et al. (2020), más contacto en persona predijo más malestar solo en quienes no tenían ___.|hijos|trabajo|amigos",
      "En adultos se habla de una última etapa de ___, en la que la vida vuelve a ordenarse.|reorganización|desorganización|idealización",
      "Coppola et al. (2023) hallaron peor ___ cuando había más contacto y más ansiedad de apego.|sueño|apetito|memoria",
      "Con hijos en común y sin miedo, control ni violencia, lo razonable es ___ el contacto con la expareja.|organizar|interrumpir|aumentar"
    ],
    tf: [
      "La secuencia de reacciones a la separación es descriptiva: se puede ir y volver o saltarse una parte.|V",
      "La protesta, la desesperación y el desapego forman parte de las cinco etapas atribuidas a Kübler-Ross.|F|Es la secuencia de Bowlby y Robertson, observada en niños separados de sus cuidadores.",
      "Fisher et al. (2010) demostraron que el desamor es una adicción.|F|Compararon los patrones como hipótesis. Compartir zonas no hace iguales dos fenómenos, y eran 15 personas.",
      "La vigilancia o el acoso hacia la expareja son motivo para pedir ayuda profesional.|V"
    ],
    q: [
      "Nerea rompió hace dos meses con su novia tras seis años. Está triste y mira sus redes cada noche, pero trabaja y ve a sus amigas. ¿Qué enfoque inicial encaja mejor?|Silenciar el perfil y cuidar la rutina nocturna|Buscar un trastorno que explique tanta tristeza|Centrarse en averiguar cuál es su estilo de apego|Se empieza por lo concreto. Dos meses de pena tras seis años no son un síntoma, y la pregunta por el estilo puede esperar.",
      "Tras contestar un mensaje de su ex, Óscar cree que ha «reiniciado el contador». ¿Qué conviene explicarle?|Que contestar no anula lo que ha avanzado|Que debe volver a empezar desde el principio|Que el contacto frecuente acelera la mejoría|El «contacto cero» convierte en ley un consejo con apoyo parcial y puede añadir una culpa innecesaria.",
      "¿Qué dos indicadores de buena reorganización proponen Sbarra y Borelli (2019)?|Relato coherente y claridad de identidad|Ausencia de recuerdos y una nueva relación|Contacto amistoso y falta de tristeza|Contar una historia con principio y final y recuperar la claridad de quién se es indican una buena reorganización.",
      "Tras la separación, una persona teme las reacciones de su ex, que la vigila. ¿Qué orientación va primero?|Priorizar su seguridad y pedir ayuda especializada|Acordar con su ex un canal y un horario de contacto|Reducir el contacto unas semanas y ver si se calma|Con miedo, control o violencia no basta con organizar o reducir el contacto: lo primero es la seguridad."
    ],
    inc: [
      "Sobre la ruptura de un vínculo|Para superarla hay que pasar todas las fases en orden|La pena explica las ganas de insistir, pero no autoriza a acosar|Una pareja larga llega a ser parte de la identidad|La secuencia describe reacciones habituales. No es un itinerario obligatorio."
    ],
    seq: [
      "Reacciones del niño a la separación según Bowlby y Robertson|Protesta>Desesperación>Desapego"
    ],
    cls: [
      "Contacto con la expareja|Sin hijos ni asuntos comunes: reducirlo un tiempo puede ayudar; silenciar su perfil unas semanas|Con hijos: acordar un canal; fijar un horario; pactar los temas|Con miedo o violencia: priorizar la seguridad; ayuda especializada"
    ] },
  { t: "Dolor social y dolor físico",
    tip: "Eisenberger et al. (2003) vieron con el Cyberball que la exclusión aumenta la actividad de la corteza cingulada anterior, zona que también participa en el dolor físico. Woo et al. (2014) mostraron que el rechazo y el dolor comparten zonas, pero con patrones distintos. El primer estudio no era falso: el segundo cambia su interpretación. El sufrimiento por el rechazo es real sin necesidad de ser idéntico a una quemadura.",
    v: [
      "Dolor social=Malestar por el rechazo, la exclusión o la pérdida de un vínculo",
      "Cyberball=Juego virtual de pelota que provoca una exclusión leve en el laboratorio",
      "Corteza cingulada anterior=Zona más activa ante la exclusión en el juego de la pelota",
      "Eisenberger et al. (2003)=Primer estudio citado sobre el solapamiento entre rechazo y daño físico",
      "Woo et al. (2014)=Compararon la configuración fina de la actividad y no solo la zona",
      "Compartir una región=No equivale a tener la misma representación cerebral",
      "Explicación evolutiva=Quedar fuera del grupo era peligroso y la señal empuja a recuperar el lazo",
      "Otro refugio=Hermana, amigo o grupo al que acudir tras perder a la figura de apego"
    ],
    g: [
      "En el Cyberball, los otros jugadores dejan de ___ la pelota a la persona.|pasar|robar|pedir",
      "Woo et al. (2014) hallaron que el rechazo y el dolor físico tienen ___ de actividad diferentes.|patrones|regiones|horarios",
      "La exclusión aumentaba la actividad de la corteza ___ anterior.|cingulada|prefrontal|temporal",
      "Si quien rechaza es la figura de apego, se pierde también a quien daría ___.|consuelo|permiso|prestigio",
      "La comparación con el dolor físico puede ___ a quien se avergüenza de estar mal.|validar|curar|diagnosticar"
    ],
    tf: [
      "El trabajo de Woo et al. (2014) mostró que el estudio de Eisenberger et al. (2003) era falso.|F|El solapamiento existe a la resolución con la que se miró. Cambia la interpretación, no el dato.",
      "El dolor social puede aparecer cuando un grupo de amigos deja de avisar a alguien.|V",
      "Como el rechazo comparte zonas con el dolor físico, el desamor debe tratarse con analgésicos.|F|Del hallazgo no se deduce ese tratamiento. Si alguien se medica para anestesiarse, se pregunta y se deriva.",
      "En Woo et al. (2014), el patrón cerebral del dolor no servía para reconocer el del rechazo.|V"
    ],
    q: [
      "Un paciente se avergüenza de sufrir tanto por una ruptura. ¿Qué frase lo valida sin exagerar los datos?|«El rechazo activa, en parte, zonas que también intervienen en el dolor»|«El rechazo activa las mismas zonas y del mismo modo que una quemadura»|«El rechazo activa zonas que no tienen nada que ver con el dolor físico»|Hay zonas comunes, pero patrones distintos. La versión honesta puede ser igual de cálida.",
      "¿Qué novedad metodológica aportaron Woo et al. (2014)?|Miraron el patrón dentro de cada zona|Miraron por primera vez la zona activada|Miraron la actividad durante el Cyberball|Usaron técnicas que reconocen la configuración fina de la actividad, no solo qué zona se activa.",
      "¿Qué ilustra la imagen de dos melodías tocadas en el mismo piano?|Una misma región con patrones distintos|Dos regiones distintas con un mismo patrón|Una misma región con un mismo patrón|El rechazo y el dolor físico comparten las teclas, no la música.",
      "Tras la ruptura, Bruno ha perdido a quien le consolaba. Según el temario, ¿qué tarea suele ir primero?|Encontrar otro refugio en su entorno|Encontrar cuanto antes una nueva pareja|Encontrar una causa en su infancia|Se pierde a la vez a quien hace daño y a quien consolaría. Por eso conviene buscar apoyo en una hermana, un amigo o un grupo."
    ],
    inc: [
      "Sobre el rechazo y el dolor físico|Su patrón de actividad cerebral es el mismo|Comparten algunas zonas del cerebro|Su relación exacta sigue en debate|Woo et al. (2014) hallaron patrones distintos dentro de las zonas comunes."
    ],
    seq: [],
    cls: [
      "Estudio sobre rechazo y dolor|Eisenberger et al. (2003): Cyberball; qué zona se activa|Woo et al. (2014): con qué patrón se activa; foto de la expareja; calor doloroso"
    ] },
  { t: "Apego y duelo",
    tip: "Para Bowlby, el duelo es la respuesta natural a la pérdida de una figura de apego. Se esperaba que el estilo determinara cómo se vive, pero la asociación con el duelo prolongado es pequeña en estudios transversales y poco convincente en los longitudinales. El estilo no permite pronosticar quién se quedará atascado. Mostrar poco no prueba represión, y la meta no es romper el lazo, que puede continuar por dentro.",
    v: [
      "Duelo según Bowlby=Respuesta natural a la pérdida de una figura de apego",
      "Búsqueda=Creer ver entre la gente a quien ha muerto o poner su plato en la mesa",
      "Vínculos continuados=Relación interna con la persona fallecida, que se transforma",
      "Estudio transversal=Mide el apego y el duelo en el mismo momento",
      "Estudio longitudinal=Mide primero el apego y más tarde el duelo",
      "Eisma et al. (2023)=Reunieron los trabajos sobre apego y síntomas de duelo prolongado",
      "Pérdida poco reconocida=La de una pareja de la que nadie sabía o por una demencia avanzada",
      "Poca expresión externa=No prueba por sí sola un duelo aplazado"
    ],
    g: [
      "En los estudios transversales, la relación entre inseguridad y duelo prolongado es ___.|pequeña|intensa|inversa",
      "En los estudios ___, la relación entre apego y duelo resulta mucho menos convincente.|longitudinales|transversales|observacionales",
      "En el duelo por muerte, el vínculo puede ___ por dentro.|continuar|desaparecer|empeorar",
      "El reconocimiento social suele ser mayor en ___.|el duelo por muerte|la ruptura de pareja|la pérdida oculta",
      "Klass, Silverman y Nickman (1996) describieron los vínculos ___.|continuados|traumáticos|desorganizados"
    ],
    tf: [
      "El dolor de una pérdida reciente puede teñir las respuestas de una persona sobre su apego.|V",
      "Quien no llora tras una muerte está reprimiendo un duelo que estallará más tarde.|F|Hay personas con poca expresión externa que se adaptan bien. Se pregunta y se ofrece espacio, sin forzar.",
      "La meta del duelo es romper el lazo con la persona fallecida.|F|La relación interna puede continuar y transformarse: son los vínculos continuados.",
      "El rechazo es frecuente en la ruptura para quien no eligió terminar, y no suele estar presente en el duelo por muerte.|V"
    ],
    q: [
      "Amparo enviudó hace cuatro meses. No llora ante sus hijos, habla con su marido al regar, come con una vecina y duerme bien. ¿Qué conviene hacer?|Explicar a los hijos que hay muchas formas de duelo|Animarla a llorar para que no reprima tanta tristeza|Pedirle que deje de hablar con su marido fallecido|Nada indica un problema: mostrar poco no prueba represión, y hablarle encaja con los vínculos continuados.",
      "¿Qué se puede concluir de Eisma et al. (2023)?|El estilo no permite pronosticar el duelo|El estilo seguro evita el duelo prolongado|El estilo evitativo retrasa siempre el duelo|La asociación es pequeña en los transversales y poco convincente en los longitudinales.",
      "¿Qué ventaja tienen aquí los estudios longitudinales?|Miden el apego antes que el duelo|Miden el apego y el duelo a la vez|Miden el duelo antes que la pérdida|Al medir primero el apego, es menos probable que el dolor de la pérdida tiña la respuesta.",
      "¿Qué diferencia a la ruptura de pareja del duelo por muerte?|La esperanza de volver puede prolongar la espera|La añoranza y la protesta no suelen aparecer en ella|La sociedad ofrece más ritos y más permisos|La otra persona sigue existiendo. La añoranza y la protesta aparecen en los dos casos, y los ritos acompañan a la muerte."
    ],
    inc: [
      "Sobre el apego y el duelo|La alta evitación causa un duelo que estalla después|Las circunstancias de la muerte cuentan al valorar|Cocinar la receta de quien murió puede ser sano|Era una predicción clásica, pero los datos han sido poco generosos con ella."
    ],
    seq: [],
    cls: [
      "Tipo de pérdida|Ruptura de pareja: la otra persona sigue existiendo; puede haber esperanza de volver; reconocimiento social irregular|Duelo por muerte: pérdida definitiva; ritos y permisos; el lazo puede seguir por dentro"
    ] },
  { t: "¿Existe la adicción al amor?",
    tip: "Ni la dependencia emocional ni la adicción al amor son diagnósticos del DSM-5-TR o de la CIE-11. El trastorno de la personalidad dependiente sí es un diagnóstico del DSM-5-TR, y afecta a muchos ámbitos. La regla clínica es preguntar antes por el miedo, el control y la violencia, porque la etiqueta puede ocultar un maltrato. La meta no es dejar de necesitar a los demás.",
    v: [
      "Dependencia emocional=Término clínico no diagnóstico: necesidad afectiva extrema hacia la pareja",
      "Adicción al amor=Propuesta no oficial con saliencia, tolerancia, abstinencia y recaída",
      "Personalidad dependiente=Trastorno del DSM-5-TR con sumisión en muchos ámbitos",
      "Falta de recursos propios=Carecer de ingresos, vivienda o papeles",
      "Alta ansiedad de apego=Temor al abandono sobre todo en la pareja, sin ser un trastorno",
      "Regla clínica=Preguntar por el miedo, el control y la violencia antes de etiquetar",
      "Castelló=Autor a cuyos trabajos se liga el uso del término en España",
      "Cavalli et al. (2025)=Revisaron 27 estudios y vieron prevalencias muy dispares"
    ],
    g: [
      "En la revisión de Cavalli et al. (2025), la adicción al amor se asoció a la ___ de apego.|ansiedad|evitación|seguridad",
      "La dependencia emocional es una descripción clínica extendida, pero no un ___ oficial.|diagnóstico|cuestionario|tratamiento",
      "El trastorno de la personalidad dependiente se manifiesta en ___ ámbitos.|muchos|pocos|dos",
      "Llamar adicta a quien no logra salir de una relación violenta puede ocultar un ___.|maltrato|trastorno|enamoramiento",
      "Hablar de «mono» o «desintoxicación» solo es aceptable como ___.|metáfora|diagnóstico|tratamiento"
    ],
    tf: [
      "La horquilla tan ancha de prevalencias indica que aún no se sabe bien qué se está contando como adicción al amor.|V",
      "La adicción al amor figura en la CIE-11 como trastorno por comportamiento adictivo.|F|No figura ni en la CIE-11 ni en el DSM-5-TR. Es una propuesta en debate.",
      "La adicción al amor se relacionó con la evitación tanto como con la ansiedad de apego.|F|Se asoció a la ansiedad de apego. Con la evitación, la relación fue casi nula.",
      "No se dispone de ensayos sólidos específicos para tratar la dependencia emocional.|V"
    ],
    q: [
      "Aitana pide permiso para salir y contesta al instante a su novio, que revisa su móvil y rompió una puerta. ¿Qué se hace primero?|Explorar el miedo, el control y la seguridad|Pasar un cuestionario de adicción al amor|Iniciar un programa para superar la dependencia|No actúa por exceso de amor, sino por miedo. Etiquetarla de dependiente ocultaría un posible maltrato.",
      "Un hombre se muestra sumiso y necesita que otros decidan por él en el trabajo, la familia y las amistades. ¿Qué convendría valorar?|Un trastorno de la personalidad dependiente|Una alta ansiedad de apego centrada en la pareja|Una adicción al amor según la CIE-11|La necesidad excesiva de ser cuidado en muchos ámbitos orienta a ese diagnóstico. La ansiedad de apego se nota sobre todo en la pareja.",
      "Una mujer sin ingresos ni papeles quiere dejar a su pareja y no puede. Al explorarlo, no aparecen miedo, control ni violencia. ¿Qué necesita sobre todo?|Apoyo social, jurídico y económico|Terapia para su dependencia emocional|Un periodo largo de contacto cero|Depende de recursos, no «emocionalmente». La ayuda debe dirigirse a esa carencia.",
      "¿Cuál de estos es un argumento en contra del término «adicción al amor»?|Puede patologizar una pena normal|Impide poner nombre al sufrimiento|Resta importancia al amor intenso|Puede convertir en enfermedad un amor intenso o una pena normal y ocultar un maltrato."
    ],
    inc: [
      "Sobre la dependencia|La meta del tratamiento es no necesitar a nadie|El enamoramiento no es en sí mismo un problema|Conviene ampliar la vida fuera de la pareja|Aceptar la dependencia cuando hace falta forma parte de un vínculo sano."
    ],
    seq: [],
    cls: [
      "Situaciones que se parecen|Posible maltrato: miedo a la reacción; móvil revisado|Falta de recursos: sin vivienda propia; sin ingresos|Personalidad dependiente: diagnóstico del DSM-5-TR; sumisión en muchos ámbitos"
    ] }
] },
{ n: 7, t: "Las emociones del vínculo", cap: 3, pir: "media", mods: [
  { t: "Miedo y soledad",
    tip: "Para el sistema de apego, la separación es una amenaza en sí misma. Las emociones informan, pero pueden equivocarse: escucharlas no obliga a obedecerlas. La soledad es subjetiva y el aislamiento, objetivo. El miedo a perder a la pareja es distinto del miedo hacia la pareja, que obliga a valorar si hay control o violencia. Sentir celos no autoriza a controlar.",
    v: [
      "Soledad=Sensación de que faltan relaciones o de que las que hay no llegan",
      "Aislamiento=Falta objetiva de contacto social",
      "Miedo a la pérdida=Empuja a acercarse y a buscar pruebas de que todo va bien",
      "Miedo hacia la pareja=Alarma por lo que el otro pueda hacer, que obliga a valorar la violencia",
      "Celos=Mezcla de emociones ante un posible rival",
      "Conductas de control=Revisar el móvil, exigir la ubicación o vetar amistades",
      "Jaak Panksepp=Describió en mamíferos un sistema de pánico y separación",
      "Detector de humo=Imagen de una emoción que avisa, aunque a veces se equivoque"
    ],
    g: [
      "Para el sistema de apego, la ___ es una amenaza en sí misma.|separación|convivencia|rutina",
      "La soledad es una sensación, mientras que el aislamiento es un dato ___.|objetivo|clínico|afectivo",
      "A quien se siente solo entre mucha gente suele ayudarle más ganar ___ en alguna relación.|profundidad|independencia|autoridad",
      "La teoría de Panksepp se apoya sobre todo en estudios con ___.|animales|adolescentes|bebés",
      "Los celos mezclan miedo, rabia y ___ ante un posible rival.|tristeza|culpa|vergüenza"
    ],
    tf: [
      "Una persona puede tener mucho contacto social y sentir mucha soledad.|V",
      "La intensidad de los celos indica cuánto se quiere a la pareja.|F|Los celos mezclan miedo, rabia y tristeza. No miden el cariño ni dan derecho a controlar.",
      "Toda emoción intensa en una relación procede de la infancia.|F|A veces viene de algo que está ocurriendo esta misma semana en la relación.",
      "Que una emoción cumpla una función no garantiza que lo que señala esté pasando de verdad.|V"
    ],
    q: [
      "Omar vive solo, ve a dos amigos por semana y se siente acompañado. ¿Qué describe mejor su situación?|Poco contacto y poca soledad|Poco contacto y mucha soledad|Mucho contacto y poca soledad|El aislamiento es objetivo y la soledad, subjetiva. Pueden ir por separado.",
      "Una paciente dice que tiene miedo de lo que su pareja pueda hacerle si llega tarde. ¿Cómo se entiende?|Como una alarma que obliga a valorar la violencia|Como un miedo a la pérdida que debe regular mejor|Como una señal de celos propia de la relación|El miedo hacia la pareja no es una emoción del vínculo que haya que regular mejor: es una señal de alarma.",
      "¿Cómo conviene presentar el sistema de pánico y separación de Panksepp?|Como una teoría influyente y discutida en humanos|Como un circuito que se localiza en cada paciente|Como una hipótesis ya descartada en animales|Se apoya sobre todo en estudios con animales, y su traslado a la experiencia humana se discute.",
      "Un chico siente celos y exige a su novio que comparta la ubicación. ¿Qué se puede afirmar?|Sentir celos es humano, exigir eso es control|Sentir celos es patológico, exigir eso también|Sentir celos es amor, exigir eso lo demuestra|La emoción no da ningún derecho. De las conductas responde quien las hace."
    ],
    inc: [
      "Sobre las emociones del vínculo|Conviene separarlas en buenas y malas|Escucharlas no obliga a obedecerlas|Casi nunca se presentan de una en una|Todas informan. Dividirlas en buenas y malas es un error frecuente."
    ],
    seq: [],
    cls: [
      "Soledad o aislamiento|Soledad: sensación subjetiva; relaciones que no llegan; ayuda ganar profundidad|Aislamiento: dato objetivo; pocas personas alrededor; ayuda ampliar la red"
    ] },
  { t: "Rabia y protesta",
    tip: "Bowlby (1973) entendió la rabia como parte de la respuesta a la separación. La rabia de esperanza busca recuperar al otro y corregir lo ocurrido. La de desesperación castiga o aleja, aunque el vínculo se rompa. Entender la rabia no justifica la agresión, de la que responde quien agrede. Si hay miedo, no se trabaja la comunicación: se valora la seguridad.",
    v: [
      "Rabia de esperanza=Protesta que busca recuperar al otro y corregir lo ocurrido",
      "Rabia de desesperación=Enfado que castiga o aleja y puede destruir el vínculo",
      "Hiperactivación=Subir el volumen al percibir distancia: insistir, reprochar o poner a prueba",
      "Enfado con alta evitación=Puede tomar la forma de frialdad, ironía o silencio",
      "Paso de la necesidad=Pregunta qué me hace falta del otro o de mí",
      "Paso de la conducta=Pregunta qué hago de hecho",
      "Paso del efecto=Pregunta qué provoco en la otra persona",
      "Rabia bien expresada=Informa de un límite con claridad y respeto, y permite reparar"
    ],
    g: [
      "«Me dolió que no vinieras, te necesitaba» es un ejemplo de rabia de ___.|esperanza|desesperación|indiferencia",
      "La rabia de desesperación ataca a la ___ en lugar de señalar un hecho.|persona|conducta|relación",
      "Con alta ansiedad de apego, el mensaje de fondo de un reproche suele ser «¿sigues ___?».|ahí|igual|enfadado",
      "Bowlby entendió la rabia como parte de la respuesta a la ___.|separación|convivencia|crítica",
      "Quien nunca se enfada puede haber aprendido que ___ sale caro.|protestar|disculparse|olvidar"
    ],
    tf: [
      "Una misma discusión puede pasar en minutos de la rabia de esperanza a la de desesperación.|V",
      "Un empujón de quien se siente abandonado debe entenderse como protesta de apego.|F|Sentirse abandonado puede explicar el enfado, no justificar la agresión. Responde quien agrede.",
      "Con alta evitación, el enfado puede aparecer como un «no me pasa nada».|V",
      "La rabia de esperanza aparece solo en personas con apego seguro.|F|Bowlby distingue las dos formas por lo que buscan, no por el estilo de quien se enfada."
    ],
    q: [
      "Tras un plantón, Sergio grita a su marido: «Eres un egoísta, siempre lo has sido». ¿Qué forma de rabia describe Bowlby en frases así?|De desesperación, porque ataca a la persona|De esperanza, porque pide que no se repita|De esperanza, porque señala un hecho concreto|La frase condena a la persona y aumenta la distancia. La de esperanza señala un hecho y una necesidad.",
      "Irene acusa a Carmen cuando en realidad quería saberse importante, y Carmen se aleja. ¿Qué pasos chocan?|La necesidad y el efecto|La emoción y la necesidad|La emoción y la conducta|Quería cercanía y logró distancia. Entre la necesidad y el efecto se ve dónde probar algo distinto.",
      "¿Cuándo hay que dejar a un lado el ejercicio de los cuatro pasos?|Cuando una persona teme a la otra|Cuando una persona no sabe qué siente|Cuando las dos personas están enfadadas|Si hay miedo, lo que toca es valorar la seguridad, no mejorar la comunicación.",
      "¿Qué busca, según Bowlby (1973), la rabia de esperanza?|Que el otro vuelva y no lo repita|Que el otro reciba un castigo justo|Que el otro se aleje durante un tiempo|Es una protesta dirigida a recuperar el vínculo y a corregir lo ocurrido."
    ],
    inc: [
      "Sobre la rabia en el vínculo|La víctima debe comunicarse mejor para frenar la violencia|La protesta puede ocultar miedo a no ser importante|Quien nunca se enfada puede temer las consecuencias|La persona agredida no tiene que cambiar su forma de hablar. La responsabilidad es de quien agrede."
    ],
    seq: [
      "Cuatro pasos para ordenar una escena de enfado|Emoción: qué siento>Necesidad: qué necesito>Conducta: qué hago>Efecto: qué provoca"
    ],
    cls: [
      "Las dos formas de rabia|De esperanza: busca recuperar al otro; señala un hecho; abre la opción de reparar|De desesperación: busca castigar; ataca a la persona; aumenta la distancia"
    ] },
  { t: "Culpa y vergüenza",
    tip: "La culpa juzga una conducta («he hecho algo malo») y suele empujar a reparar. La vergüenza juzga a toda la persona («soy malo») y suele empujar a esconderse o a atacar. La trampa típica es invertirlas. La culpa no siempre es útil: en el maltrato puede haber sido inculcada por quien ejercía la violencia, y la víctima no tiene nada que reparar.",
    v: [
      "Culpa=Juicio negativo sobre una conducta, que suele empujar a reparar",
      "Vergüenza=Juicio negativo sobre toda la persona, que empuja a esconderse o atacar",
      "June Tangney=Investigadora destacada en la distinción entre estas dos emociones",
      "Autocompasión=Tratarse ante un fallo con comprensión, sin negar lo ocurrido",
      "Terapia centrada en la compasión=Reduce la autocrítica en los ensayos disponibles",
      "Culpa inculcada=La que siembra durante años quien ejerce el maltrato",
      "Devolver la responsabilidad=Situarla en quien hizo daño, sin discutir lo que siente la víctima",
      "Normas del entorno=Pueden hacer que alguien se avergüence de su pobreza o su orientación"
    ],
    g: [
      "«Soy un desastre, con razón nadie confía en mí» expresa ___.|vergüenza|culpabilidad|celos",
      "La diferencia entre culpa y vergüenza está en qué se ___.|juzga|oculta|recuerda",
      "La vergüenza crece en ___, porque su impulso es ocultarse.|secreto|público|compañía",
      "Hablar de la ___ concreta deja más espacio para reparar que hablar del carácter.|conducta|intención|personalidad",
      "La terapia centrada en la compasión reduce la ___ en los ensayos disponibles.|autocrítica|autosuficiencia|autoestima"
    ],
    tf: [
      "Quien siente vergüenza puede contestar mal o evitar el tema, y parecer desde fuera que no le importa.|V",
      "La culpa juzga a toda la persona, y la vergüenza, una conducta concreta.|F|Es al revés: la culpa se centra en la conducta y la vergüenza, en toda la persona.",
      "La culpa es siempre útil, porque indica que hay algo que reparar.|F|Puede ser desproporcionada o caer sobre quien no tiene responsabilidad, como una víctima de maltrato.",
      "Avergonzarse de haberse separado puede reflejar las normas del entorno y no un problema de apego.|V"
    ],
    q: [
      "Lidia olvidó el cumpleaños de su hermano y piensa: «Lo he hecho mal, hoy le llamo y le invito a cenar». ¿Qué siente?|Culpa, porque juzga lo que hizo|Vergüenza, porque busca reparar|Vergüenza, porque juzga lo que hizo|El foco está en una conducta y el impulso es reparar. La vergüenza juzgaría a toda la persona.",
      "Una mujer que sufrió maltrato repite: «Tenía que haberme ido antes». ¿Qué suele ayudar?|Situar la responsabilidad en quien la maltrató|Animarla a reparar el daño que ella pudo causar|Discutirle que sienta culpa hasta que ceda|La víctima no tiene nada que reparar. Se devuelve la responsabilidad a su sitio, sin discutir lo que siente.",
      "En consulta, un paciente cuenta algo que le avergüenza. ¿Qué respuesta suele funcionar mejor?|Reconocer lo que le cuesta contarlo|Decirle enseguida que no hay motivo|Pedirle que lo cuente ya con detalle|Un «no tienes por qué avergonzarte» rápido puede sonar a cierre. La persona decide qué cuenta y a qué ritmo.",
      "«Eres un irresponsable» suele atascar una discusión porque el otro…|oye una condena de quién es|oye una petición de cambio clara|oye un hecho y lo reconoce|Al sentirse juzgado como persona, es más probable que se defienda, contraataque o desaparezca."
    ],
    inc: [
      "Sobre la autocompasión|Consiste en darse permiso para todo|Supone tratarse como a un amigo|No exige negar el fallo cometido|Es tratarse con comprensión ante un fallo, sin negar lo ocurrido. No es permitirse todo."
    ],
    seq: [],
    cls: [
      "Culpa o vergüenza|Culpa: «he hecho algo malo»; foco en la conducta; impulso de reparar|Vergüenza: «no valgo»; foco en toda la persona; impulso de esconderse"
    ] },
  { t: "Regular a solas y con otros",
    tip: "Regular una emoción no es suprimirla, sino influir en cuándo aparece, cuánto dura, su intensidad y su expresión. Con alta evitación se recurre menos a los demás. Con alta ansiedad sí se recurre, pero con menos flexibilidad. La meta es ampliar el repertorio. La seguridad se asocia a más autocompasión, sin que los datos aclaren la causa.",
    v: [
      "Regular una emoción=Influir en cuándo aparece, cuánto dura y cómo se expresa",
      "Regular a solas=Respirar, pasear o pensar la situación de otro modo",
      "Regular con otros=Llamar a alguien, pedir un abrazo o contar lo que ha pasado",
      "Flexibilidad=Poder elegir entre varias opciones para calmarse",
      "Ampliar el repertorio=Añadir recursos nuevos sin sustituir una vía por la otra",
      "Pascuzzo et al. (2013)=Siguieron a 56 participantes de los 14 a los 22 años",
      "Hill et al. (2025)=Reunieron 37 estudios sobre apego y trato a uno mismo",
      "Mosannenzadeh et al. (2024)=Dos muestras sobre cuánto y cómo se recurre a los demás"
    ],
    g: [
      "Con alta ansiedad de apego se recurre a los demás con menos ___.|flexibilidad|perseverancia|frecuencia",
      "Con alta ___ se tiende a restar importancia y a apañarse solo.|evitación|ansiedad|seguridad",
      "En la práctica, la meta es ___ el repertorio de formas de regularse.|ampliar|sustituir|reducir",
      "A más seguridad en el apego, ___ autocompasión.|más|menos|igual",
      "En Pascuzzo et al. (2013) contaba la inseguridad con los padres y también con los ___.|iguales|hermanos|profesores"
    ],
    tf: [
      "Regular una emoción es conseguir que no aparezca ni se note.|F|No es suprimirla: es influir en cuándo aparece, cuánto dura, su intensidad y cómo se expresa.",
      "La ansiedad de apego y la evitación se asocian, las dos, a menos autocompasión.|V",
      "Ser muy duro con uno mismo permite deducir que se tiene un apego inseguro.|F|Es una correlación entre grupos: no permite deducir el apego de una persona concreta.",
      "El estudio de Pascuzzo et al. (2013) ofrece una pista, no una ley, porque su muestra era pequeña.|V"
    ],
    q: [
      "Mateo llama a su novia a la primera inquietud y, si ella no contesta, no sabe qué hacer. ¿Qué objetivo encaja mejor?|Añadir un recurso propio o una segunda persona|Dejar de llamarla y aprender a estar siempre solo|Llamarla más veces hasta que logre calmarse|La meta es ampliar el repertorio, no cambiar una vía por otra. «Aprende a estar solo» suena a reproche.",
      "¿Qué distingue la alta ansiedad de la alta evitación en Mosannenzadeh et al. (2024)?|Se recurre a otros, aunque con poca flexibilidad|Se recurre menos a otros y con más flexibilidad|Se recurre a otros solo cuando fallan los recursos propios|Recurrir menos a los demás es propio de la alta evitación. Con alta ansiedad falla la flexibilidad.",
      "La seguridad y la autocompasión correlacionan de forma positiva. ¿Qué puede concluirse?|Tienden a ir juntas, sin aclarar la causa|La seguridad hace que cada uno se trate mejor|Tratarse mejor acaba dando seguridad|Podría ocurrir en un sentido, en el otro o depender de otros factores.",
      "A Noelia, que nunca llama a nadie cuando está mal, ¿qué puede servirle más?|Una petición pequeña a alguien fiable|Una confesión completa a toda su familia|Una temporada sin apoyarse en nadie|Se añade una vía nueva poco a poco. Decirle «tienes que abrirte» suele dar poco resultado."
    ],
    inc: [
      "Sobre la regulación emocional|Regularse a solas es más maduro que hacerlo con otros|La presencia de alguien cercano puede calmar una amenaza|Con baja ansiedad y baja evitación se alternan recursos|Las dos vías son necesarias. Calmarse con otros es una forma normal de regulación en adultos."
    ],
    seq: [],
    cls: [
      "Tendencias al regular emociones|Alta ansiedad de apego: dar vueltas; pedir confirmación|Alta evitación: restar importancia; apañarse solo; recurrir menos a los demás"
    ] }
] },
{ n: 8, t: "El apego en la pareja", cap: 3, pir: "media", mods: [
  { t: "Satisfacción de ambos",
    tip: "Los diseños de actor y pareja miden a los dos miembros. El efecto actor une mi inseguridad con mi satisfacción. El efecto pareja, mi inseguridad con la satisfacción del otro. Los dos existen, y el efecto actor es mayor. Es una asociación que puede ir en los dos sentidos, y un promedio no predice qué le ocurrirá a una pareja concreta.",
    v: [
      "Efecto actor=Relación entre la inseguridad de alguien y su propia satisfacción",
      "Efecto pareja=Relación entre la inseguridad de uno y la satisfacción del otro",
      "Diseño de dos miembros=Pregunta a las dos personas y separa dos influencias",
      "Vínculo recíproco=Los dos piden y los dos dan, a diferencia del bebé con su cuidador",
      "Candel y Turliuc (2019)=Metaanálisis de 132 estudios sobre inseguridad y satisfacción",
      "Collins et al. (2006)=Estudiaron cómo se interpreta lo que hace el otro",
      "Lectura con alta ansiedad=Las faltas del otro se ven como una amenaza a la relación",
      "Lectura con alta evitación=Se interpreta mal incluso lo positivo"
    ],
    g: [
      "La asociación de mi inseguridad con mi propia satisfacción se llama efecto ___.|actor|pareja|espejo",
      "En Candel y Turliuc (2019), el efecto sobre uno mismo es ___ que el efecto sobre la pareja.|mayor|menor|más tardío",
      "A diferencia del vínculo entre un bebé y su cuidador, el de pareja es ___.|recíproco|estable|jerárquico",
      "El apego sirve para entender una ___ entre dos, no para decidir quién tiene la culpa.|pauta|deuda|rivalidad",
      "La mayoría de los estudios se han hecho con parejas jóvenes, occidentales y de ___.|distinto sexo|un mismo sexo|edad avanzada"
    ],
    tf: [
      "La inseguridad de una persona se asocia a menos satisfacción en los dos miembros de la pareja.|V",
      "El metaanálisis de Candel y Turliuc demuestra que la inseguridad causa la insatisfacción.|F|Es una asociación: una relación poco satisfactoria también puede volver insegura a una persona.",
      "Conocer el estilo de apego de los dos permite predecir si la relación durará.|F|Un promedio no predice un caso: hay parejas con mucha inseguridad que están bien y seguras que se separan.",
      "Horarios, dinero o problemas de salud también pueden influir en la satisfacción de una pareja.|V"
    ],
    q: [
      "La alta evitación de Iker se asocia a una menor satisfacción de su marido, Andoni. ¿Qué efecto es?|Efecto pareja|Efecto actor|Efecto curva|Une la inseguridad de uno con la satisfacción del otro. El efecto actor se refiere a la satisfacción propia.",
      "«Mi mujer es evitativa y por eso estamos mal», dice un paciente. ¿Qué falta en esa formulación?|Lo que siente y hace él mismo|El tipo exacto de evitación de ella|La infancia detallada de su mujer|Falta también qué ocurre entre los dos y qué presiones externas hay. El apego ayuda a entender una pauta, no a buscar culpables.",
      "Tomás llega callado a casa y su pareja piensa: «Se está cansando de mí». ¿Qué lectura ilustra?|Alta ansiedad ante una posible falta|Alta evitación ante un gesto positivo|Baja ansiedad ante una posible falta|Con alta ansiedad de apego, las faltas de la pareja se leen como una amenaza a la relación.",
      "¿Por qué hacen falta diseños que midan a los dos miembros?|Porque cada uno influye en lo que siente el otro|Porque uno de los dos suele mentir en el cuestionario|Porque así se demuestra qué causa la insatisfacción|El vínculo de pareja es recíproco. Estos diseños separan influencias, pero no convierten la asociación en causa."
    ],
    inc: [
      "Sobre apego y satisfacción|El efecto pareja es mayor que el efecto actor|La relación puede darse en los dos sentidos|Falta saber más sobre parejas del mismo sexo|Es al revés: el efecto sobre la propia satisfacción es mayor que sobre la del otro."
    ],
    seq: [],
    cls: [
      "Efecto actor o efecto pareja|Efecto actor: mi ansiedad y mi satisfacción; tu evitación y tu satisfacción; el mayor de los dos|Efecto pareja: mi ansiedad y tu satisfacción; tu evitación y mi satisfacción"
    ] },
  { t: "Pedir y dar apoyo",
    tip: "En la sala de espera de Simpson, Rholes y Nelligan (1992), a mayor malestar, las mujeres más seguras buscaban más apoyo y las de alta evitación, menos. En Collins y Feeney (2000), la evitación predijo pedir de forma poco eficaz, y la ansiedad de apego, cuidar peor. Con alta evitación, el efecto del apoyo práctico es una curva: el malestar sube con apoyo bajo o medio y baja cuando es alto.",
    v: [
      "Simpson, Rholes y Nelligan=Observaron a parejas en una sala de espera antes de algo temido",
      "Collins y Feeney (2000)=Estudiaron a 93 parejas que hablaban de un problema",
      "Jayamaha et al. (2017)=Con alta ansiedad, quien ayuda se siente poco valorado",
      "Girme et al. (2015)=Hallaron que el efecto de ayudar es una curva y no una recta",
      "Apoyo práctico=Ayuda concreta y útil, como asumir una tarea o una gestión",
      "Petición poco eficaz=Insinuar, minimizar o cambiar de tema",
      "Apoyo a medias=Puede confirmar la expectativa de no poder contar con nadie",
      "Pregunta previa=«¿Quieres que lo resolvamos o que te escuche?»"
    ],
    g: [
      "En el estudio de la sala de espera, la diferencia estaba sobre todo en qué se hacía con el ___.|miedo|apoyo|silencio",
      "En Collins y Feeney (2000), la ___ de apego predijo un cuidado peor.|ansiedad|evitación|seguridad",
      "Con alta evitación, el malestar baja cuando el apoyo práctico es ___.|alto|medio|bajo",
      "Con baja evitación, el malestar se mantiene bajo y ___ sea cual sea el apoyo práctico.|estable|variable|creciente",
      "En Jayamaha et al. (2017), al intentar ayudar, la persona con alta ansiedad se sentía poco ___.|valorada|preparada|informada"
    ],
    tf: [
      "En la sala de espera, a mayor malestar, las mujeres con alta evitación tendían a buscar menos apoyo en su pareja.|V",
      "A una persona con alta evitación siempre es mejor dejarla en paz y no ofrecerle ayuda.|F|El efecto es una curva: con apoyo práctico alto y claro, su malestar baja.",
      "Como valora mucho la cercanía, la persona con alta ansiedad de apego suele cuidar mejor.|F|En Collins y Feeney (2000), la ansiedad de apego predijo un cuidado peor.",
      "La curva de Girme et al. describe la forma de una relación. Por qué ocurre es una interpretación.|V"
    ],
    q: [
      "A Darío, con alta evitación, lo operan y dice que no hace falta que nadie vaya. ¿Qué respuesta de su novio encaja mejor con los datos?|«Te llevo, espero fuera y te traigo a casa»|«Ya sabes que estoy aquí para lo que quieras»|«Cuéntame qué sientes y luego te llevo»|Es un apoyo práctico, alto y claro, que no exige a cambio una confesión de vulnerabilidad.",
      "Celia comenta de pasada que está cansada, cambia de tema y luego se queja de que nadie la ayuda. ¿Qué ilustra?|Una búsqueda de ayuda poco eficaz|Un cuidado que resulta muy invasivo|Un apoyo práctico alto y claro|Insinuar o minimizar es lo que la evitación predijo al pedir en Collins y Feeney (2000).",
      "¿Qué hallaron Simpson, Rholes y Nelligan (1992) en las mujeres más seguras?|A mayor malestar, más búsqueda de apoyo|A mayor malestar, menos búsqueda de apoyo|A mayor malestar, igual búsqueda de apoyo|Las mujeres con alta evitación mostraban la tendencia contraria: buscaban menos apoyo.",
      "¿Qué forma tiene la relación entre apoyo práctico y malestar con alta evitación?|Sube y después baja|Baja y después sube|Sube de forma constante|El malestar sube con un apoyo bajo o medio y baja cuando el apoyo es alto: una curva en U invertida."
    ],
    inc: [
      "Sobre el apoyo en la pareja|Un apoyo alto consiste en insistir hasta que el otro se abra|Preguntar antes de ayudar evita buena parte de los malentendidos|El apoyo práctico se nota en ofrecimientos concretos y útiles|Un apoyo alto y claro no significa invadir ni exigir confidencias."
    ],
    seq: [],
    cls: [
      "Tipo de ofrecimiento|Práctico y concreto: «mañana llevo yo a los niños»; «te recojo a las seis»|Vago: «ya sabes que estoy aquí»; «para lo que quieras»"
    ] },
  { t: "Conflicto y parejas que amortiguan",
    tip: "La terapia focalizada en la emoción describe un ciclo en el que uno insiste y el otro se retira. Debajo hay miedos distintos: a no importar, y a fallar o verse atrapado. El modelo solo sirve si no hay miedo a la pareja, control ni violencia. Amortiguar es calmar la inseguridad del otro sin ceder siempre, sin curarlo y sin soportar desprecios.",
    v: [
      "TFE=Terapia focalizada en la emoción",
      "Ciclo de insistir y retirarse=Pauta en la que la presión de uno y la distancia del otro se alimentan",
      "Temor de quien insiste=No importarle ya a la otra persona",
      "Temor de quien se retira=Fallar otra vez o verse atrapado",
      "Amortiguar=Responder de un modo que calma la inseguridad de la pareja",
      "Suavizar el mensaje=Pedir un cambio con aprecio y respeto por la autonomía",
      "Callar por miedo=Forma de protegerse, no un papel en una pauta de dos",
      "Schrage et al. (2026)=Estudio con diarios de 390 parejas sobre actividades compartidas"
    ],
    g: [
      "En el ciclo descrito por la TFE, cuanto más insiste uno, más se ___ el otro.|aleja|acerca|disculpa",
      "Amortiguar es responder de un modo que ___ la inseguridad de la pareja.|calma|ignora|cura",
      "En los diarios de Schrage et al. (2026), lo ___ ayudó más con alta evitación.|novedoso|familiar|rutinario",
      "Quien se retira puede temer fallar otra vez o verse ___.|atrapado|olvidado|sustituido",
      "Para la alta ansiedad de apego suelen ayudar las señales claras de ___.|compromiso|independencia|autoridad"
    ],
    tf: [
      "Hablar de un ciclo de dos cuando hay violencia reparte una responsabilidad que es solo de quien la ejerce.|V",
      "Discutir con frecuencia indica por sí solo que una relación va mal.|F|Discutir no indica que vaya mal. Lo que desgasta es repetir la misma discusión sin salida.",
      "Amortiguar significa ceder siempre para no activar la inseguridad del otro.|F|No es ceder siempre ni vigilar cada palabra. Si solo uno se adapta, el esfuerzo se vuelve carga.",
      "Las recomendaciones para amortiguar la alta ansiedad de apego recogen sobre todo una propuesta clínica coherente con la teoría.|V"
    ],
    q: [
      "Una mujer deja de opinar en casa porque teme cómo reaccionará su marido. ¿Cómo debe entenderse?|Como una señal que obliga a valorar el maltrato|Como la retirada propia de un ciclo entre los dos|Como una evitación que él debería amortiguar|Callar por miedo es protegerse. El modelo del ciclo no se aplica cuando hay miedo, control o violencia.",
      "En una discusión sin violencia, Gael necesita parar y su novia tiene alta ansiedad de apego. ¿Qué frase ayuda más?|«Necesito media hora y a las nueve seguimos»|«Necesito irme y ya hablaremos de esto algún día»|«Necesito que dejes el tema de una vez»|Quien se va obtiene su pausa, y quien se queda sabe que habrá vuelta. La ambigüedad y el silencio suelen encender.",
      "¿Qué observaron Overall et al. (2013) cuando se suavizaba el mensaje?|Menos enfado y retirada con alta evitación|Menos evitación meses después de la charla|Más peticiones de cambio en los dos miembros|Respetar la autonomía y mostrar aprecio se asoció a menos enfado y retirada durante la conversación.",
      "Una pareja dice: «Ya estamos otra vez en lo de siempre». En una relación sin violencia, ¿para qué sirve nombrarlo?|Para ponerse del mismo lado ante el problema|Para decidir cuál de los dos lo ha empezado antes|Para dejar de hablar de lo que les preocupa|Se señala una pauta que los dos sostienen sin querer, en lugar de buscar un culpable."
    ],
    inc: [
      "Sobre el ciclo de insistir y retirarse|Se aplica también cuando uno teme la violencia del otro|La insistencia de uno alimenta la distancia del otro|Debajo de cada conducta suele haber un miedo distinto|Solo sirve si no hay miedo a la pareja, control ni violencia. Por eso se pregunta antes, y a solas."
    ],
    seq: [],
    cls: [
      "Con alta evitación, en relaciones sin violencia|Suele encender: exigencia; reproche global; presión para hablar ya|Suele amortiguar: petición concreta; respeto por su margen; aprecio"
    ] },
  { t: "La paradoja de la dependencia",
    tip: "Feeney (2007) halló que aceptar la dependencia de la pareja cuando hace falta se asocia a más autonomía seis meses después. La clave es la base segura: quien sabe que tendrá ayuda puede explorar. Apoyar una meta no es invadirla. La dependencia impuesta mediante control no es una paradoja, sino una señal para valorar el maltrato.",
    v: [
      "Paradoja de la dependencia=Aceptar que el otro nos necesite se asocia a más autonomía",
      "Base segura=Contar con ayuda permite alejarse, probar y equivocarse",
      "Apoyo sin invasión=Respaldar las metas del otro sin hacer las cosas por él",
      "Invadir=Resolver por el otro, con un mensaje de incapacidad",
      "Desentenderse=«Tú sabrás, es cosa tuya»",
      "Dependencia mutua=Los dos piden, dan y conservan vida propia",
      "Dependencia impuesta=Uno controla el dinero, los contactos o las decisiones",
      "Feeney y Collins (2015)=Modelo sobre cómo las relaciones ayudan a prosperar"
    ],
    g: [
      "En Feeney (2007), aceptar la dependencia se asoció a más ___ seis meses después.|autonomía|ansiedad|distancia",
      "En una dependencia sana, cada persona tiene ___ opciones gracias a la relación.|más|menos|iguales",
      "Un buen vínculo sostiene en la adversidad y anima a aprovechar las ___.|oportunidades|contradicciones|ausencias",
      "La autosuficiencia ___ describe la evitación, no la seguridad.|rígida|flexible|parcial",
      "Que uno controle el dinero y los contactos del otro es una dependencia ___.|impuesta|mutua|pasajera"
    ],
    tf: [
      "Según el modelo de Feeney y Collins (2015), un buen vínculo sirve también para prosperar y no solo para resistir.|V",
      "Una persona con apego seguro se reconoce porque no necesita a nadie.|F|Es la trampa típica: la autosuficiencia rígida describe la evitación, no la seguridad.",
      "Feeney (2007) demuestra que apoyar a la pareja la hará más independiente.|F|Es una asociación observada a los seis meses. No permite prometer ese resultado.",
      "Sentir miedo ante un proyecto del otro es compatible con apoyarlo.|V"
    ],
    q: [
      "A Leire le ofrecen un trabajo de cuatro meses en otra ciudad. ¿Qué respuesta de Samuel combina honestidad y base segura?|«Me da miedo, y creo que tienes que ir»|«Haz lo que quieras, la decisión es solo tuya»|«Si te vas, no sé si esto aguantará»|Reconoce lo que siente, no la retiene con ello y sigue disponible.",
      "Paula prepara una oposición. ¿Qué frase de su pareja es un apoyo sin invasión?|«¿Te viene bien que haga yo la cena?»|«Trae, que el esquema te lo hago yo mejor»|«Tú sabrás, eso es cosa tuya»|Pregunta y alivia una carga sin sustituirla. Hacerle el esquema transmite incapacidad y la última frase se desentiende.",
      "Desde que viven juntos, Marcos ya no puede ver a sus amigos ni usar su sueldo sin permiso. ¿Cómo se entiende?|Como una señal de control que hay que valorar|Como una dependencia mutua propia de la convivencia|Como una paradoja que le dará autonomía después|En la dependencia sana hay más opciones gracias a la relación. En el control hay menos.",
      "¿Por qué la base segura explica la paradoja de la dependencia?|Quien cuenta con ayuda puede explorar más|Quien cuenta con ayuda deja de necesitarla|Quien no tiene ayuda explora con más ganas|Al no tener que comprobar si habrá apoyo, la persona puede alejarse, probar y equivocarse."
    ],
    inc: [
      "Sobre dependencia y autonomía|Son opuestas: cuanto más hay de una, menos de la otra|En un vínculo seguro, las dos se sostienen entre sí|La búsqueda constante de calma puede reflejar ansiedad de apego|Necesitar a otros no es lo contrario de ser autónomo. En un vínculo seguro van juntas."
    ],
    seq: [],
    cls: [
      "Respuesta a la meta de la pareja|Apoyar: preguntar qué necesita; asumir otra tarea para darle tiempo|Invadir: hacerle el trabajo; decidir por ella|Desentenderse: «tú sabrás»; no preguntar nunca"
    ] }
] }
);

// SAIMAP Psicología · Apego adulto · Unidades 09–12
window.COURSE.units.push(
{ n: 9, t: "Vínculos dañinos I: reconocerlos", cap: 4, pir: "baja", mods: [
  { t: "Relación difícil o maltrato",
    tip: "«Tóxica» es una palabra popular que mezcla situaciones muy distintas. Orienta más pensar en tres escalones: relación insatisfactoria, dinámica dañina y maltrato. Lo que distingue al maltrato es el miedo, la pérdida de libertad y la asimetría de poder, no la cantidad de discusiones. El apego no explica ni disculpa la violencia: ante la sospecha, primero se valora el riesgo.",
    v: [
      "Relación insatisfactoria=Hay malestar y conflicto, pero ambos pueden opinar y marcharse sin miedo",
      "Dinámica dañina=Desprecio, chantaje puntual o desequilibrio repetido, sin un patrón claro de dominio",
      "Maltrato=Patrón de dominio con miedo, control, aislamiento o violencia",
      "Relación «tóxica»=Expresión popular, no técnica, que mete en el mismo saco cosas muy distintas",
      "Pregunta sobre el miedo=«¿Mides lo que dices para evitar la reacción de tu pareja?»",
      "Pregunta sobre la libertad=«¿Has dejado de ver a gente o de decidir por no tener problemas?»",
      "Pregunta sobre el poder=«¿Decís que no los dos, o solo uno paga las consecuencias?»",
      "Esquema de tres escalones=Ayuda para pensar, sin puntos de corte ni camino obligatorio"
    ],
    g: [
      "Ante un patrón de dominio con miedo, la prioridad es la ___.|seguridad|comunicación|convivencia",
      "Si ambos discuten mucho, pero los dos ceden y ninguno teme al otro, la relación es ___.|insatisfactoria|de maltrato|de dominio",
      "En una dinámica dañina conviene poner ___, buscar apoyo fuera y observar si va a más.|límites|plazos|excusas",
      "Que solo uno de los dos pague las consecuencias de decir que no indica una asimetría de ___.|poder|apego|afecto",
      "La palabra «tóxica» es una expresión ___ que puede llegar a ocultar un delito.|popular|clínica|jurídica"
    ],
    tf: [
      "Puede haber maltrato en una casa en la que nunca se discute.|V",
      "Una dinámica dañina acaba en maltrato si no se interviene a tiempo.|F|Los escalones no son un camino obligatorio: una dinámica dañina no siempre acaba en maltrato.",
      "El número y el volumen de las discusiones son el mejor indicador para reconocer el maltrato.|F|Orientan más el miedo, la libertad perdida y el poder desigual. El silencio, a veces, preocupa más que el ruido.",
      "Muchas personas hablan primero de «problemas de comunicación» y solo cuentan el miedo si se les pregunta a solas.|V"
    ],
    q: [
      "Elvira dice que en casa «hay paz». Ha dejado la pintura porque su marido se enfadaba y elige con cuidado cuándo hablarle. ¿Qué indica más claramente maltrato?|El miedo y la libertad perdida|La falta de aficiones compartidas|La ausencia de discusiones abiertas|No hay gritos, pero sí miedo, renuncias para evitar enfados y asimetría de poder.",
      "Dos novios discuten a menudo por el reparto de tareas. Los dos se quejan, los dos ceden a veces y ninguno teme al otro. ¿Qué respuesta encaja?|Hablarlo, ir a terapia de pareja o separarse|Activar un plan de seguridad con recursos especializados|Evaluar el estilo de apego antes de nada|Es una relación insatisfactoria: caben la conversación, la terapia de pareja o la separación.",
      "Ante la sospecha de violencia, ¿qué lugar ocupa el cuestionario de apego?|Puede esperar: antes se valora el riesgo|Va primero: ayuda a situar el escalón|Va primero: aclara por qué hay violencia|El apego no sirve para colocar a nadie en un escalón ni explica el maltrato.",
      "¿Qué diferencia a la dinámica dañina del maltrato?|Que no hay un patrón de dominio|Que no hay desprecio ni chantaje|Que no llega a desgastar la relación|En la dinámica dañina puede haber desprecio y desgaste, pero todavía no un patrón de dominio."
    ],
    inc: [
      "Sobre los tres escalones|Tienen puntos de corte que permiten clasificar cada caso|Sus límites no son exactos y sirven sobre todo para orientar|El maltrato puede empezar sin escalones previos|Son un esquema para pensar, no una prueba con puntos de corte."
    ],
    seq: [],
    cls: [
      "Tres escalones|Relación insatisfactoria: aburrimiento; metas distintas; marcharse sin temor|Dinámica dañina: chantaje puntual; desequilibrio repetido sin dominio|Maltrato: miedo; aislamiento; patrón de dominio"
    ] },
  { t: "Control coercitivo y abuso psicológico",
    tip: "El control coercitivo, asociado a Evan Stark, es un patrón y no un episodio: aislar, vigilar, regular la vida diaria y castigar la desobediencia. El abuso psicológico es un término más amplio, que puede darse con ese control o sin él. En la violencia situacional, asociada a Michael Johnson, un conflicto se desborda sin un patrón general de dominio. El control coercitivo se asocia a TEPT y depresión aunque no haya golpes.",
    v: [
      "Control coercitivo=Patrón que aísla, vigila, regula la vida diaria y castiga la desobediencia",
      "Violencia situacional=Agresión ligada a un conflicto concreto, sin un patrón general de dominio",
      "Abuso psicológico=Término amplio que incluye humillaciones, amenazas, desprecios e indiferencia como castigo",
      "Evan Stark=Autor asociado a la descripción del dominio como patrón y no como episodio",
      "Michael Johnson=Autor asociado a separar el conflicto que se desborda de la agresión para dominar",
      "Celos=Emoción humana frecuente que no justifica revisar un teléfono",
      "Control del dinero=Pedir cuentas de cada gasto o impedir trabajar",
      "Lohmann et al. (2024)=Metaanálisis que halló asociaciones moderadas con TEPT y depresión"
    ],
    g: [
      "En el control coercitivo, lo que más daña es el ___ de los gestos, no cada uno por separado.|conjunto|contenido|volumen",
      "Sentir celos es una emoción, y registrar el móvil es una ___ de la que responde quien la realiza.|conducta|reacción|necesidad",
      "Criticar a las amistades y poner a elegir entre ellas y la pareja deja a la persona sin ___.|apoyos|ingresos|horarios",
      "En el control coercitivo, la agresión es una ___ para dominar.|herramienta|consecuencia|excepción",
      "Las preguntas sobre el control se hacen siempre ___.|a solas|en pareja|por escrito"
    ],
    tf: [
      "El abuso psicológico puede darse sin control coercitivo.|V",
      "Si no hay violencia física, el impacto del control coercitivo en la salud mental es leve.|F|Se asocia a TEPT y depresión en una medida similar a la del abuso psicológico en general.",
      "La violencia situacional puede causar lesiones.|V",
      "Preguntar «¿sufres maltrato?» es la forma más eficaz de detectar el control.|F|Suele recibir un no. Funcionan mejor las preguntas concretas, como qué ocurre si llega más tarde de lo previsto."
    ],
    q: [
      "Una discusión por una herencia acaba con empujones entre Raúl y su novio. Valorados por separado, no aparecen miedo, vigilancia ni castigos. ¿A qué se parece más?|A violencia situacional|A control coercitivo inicial|A abuso psicológico|Un conflicto concreto se desborda sin un patrón de dominio. Aun así, exige una evaluación cuidadosa.",
      "Sonia le exige a Irati la ubicación, le revisa los gastos y deja de hablarle si queda con amigas. ¿Qué concepto describe mejor el conjunto?|Control coercitivo|Violencia situacional|Ansiedad de apego alta|Vigila, regula la vida diaria y castiga la desobediencia: es un patrón de dominio.",
      "¿Qué se puede concluir del metaanálisis de Lohmann et al. (2024)?|Que el control se asocia a TEPT y depresión|Que el control causa TEPT, pero no depresión|Que el control daña menos que otros abusos|Son asociaciones moderadas. Los estudios incluidos no permiten probar por sí solos la causa.",
      "¿Qué hueco señalan Lohmann et al. (2024) en la investigación?|El TEPT complejo apenas se ha estudiado|La depresión tras el control no se ha medido|El abuso psicológico no se ha medido|Solo un estudio había analizado el TEPT complejo."
    ],
    inc: [
      "Sobre los celos y el control|Unos celos intensos explican y justifican la vigilancia|Unos celos intensos pueden acompañar a la ansiedad de apego|La emoción se puede comprender y trabajar en consulta|Entre sentir celos y registrar un teléfono hay una decisión, y responde de ella quien la toma."
    ],
    seq: [],
    cls: [
      "Tipo de violencia|Control coercitivo: patrón de dominio; vigilancia cotidiana; castigo de la desobediencia|Violencia situacional: conflicto concreto que se desborda; sin dominio general; pueden agredir uno o ambos"
    ] },
  { t: "Cifras en España y el mundo",
    tip: "Según la Macroencuesta 2024, el control y la violencia emocional son más frecuentes que la física. Las categorías se solapan, así que no se suman: el 30,3 % ha sufrido al menos un tipo. Sardinha et al. (2022) estimaron para el mundo un 27 % de violencia física o sexual a lo largo de la vida, pero no se puede comparar directamente con el dato español. También hay hombres víctimas y violencia en parejas del mismo sexo.",
    v: [
      "Macroencuesta 2024=Principal fuente española, con mujeres de 16 o más años",
      "Sardinha et al. (2022)=Estimación mundial a partir de datos de 161 países",
      "Solape de categorías=Motivo por el que los porcentajes de cada forma de violencia no se suman",
      "Prevalencia de vida=Proporción que ha sufrido algo en algún momento, no solo en el último año",
      "Violencia económica=Su cifra sube si se cuenta el impago de pensiones a los hijos",
      "Violencia de control=Forma más declarada en España dentro de la pareja",
      "Población de referencia=Grupo sobre el que se calcula un porcentaje, como mujeres que han tenido pareja",
      "Ley Orgánica 1/2004=Regula la violencia que ejerce un hombre sobre su pareja o expareja mujer"
    ],
    g: [
      "En la Macroencuesta 2024, la forma de violencia en la pareja más frecuente es ___.|el control|la sexual|la económica",
      "El ___ de las mujeres de la Macroencuesta 2024 ha sufrido al menos un tipo de violencia en la pareja.|30,3 %|12,7 %|78,1 %",
      "Si se incluye el impago de pensiones, la cifra de violencia económica ___.|sube|baja|no varía",
      "La estimación mundial de Sardinha et al. solo cuenta a mujeres que han tenido ___.|pareja|hijos|empleo",
      "Como la definición cambia el resultado, los datos de 2024 no son del todo ___ con los de ediciones anteriores de la Macroencuesta.|comparables|incompatibles|contradictorios"
    ],
    tf: [
      "El porcentaje de violencia «física o sexual» es menor que la suma de ambas porque hay mujeres que han sufrido las dos.|V",
      "Las cifras muestran que en España hay la mitad de violencia de pareja que en el mundo.|F|No son comparables sin más: cambian las edades, los métodos, los años y la población de referencia.",
      "La Macroencuesta pregunta también por el miedo a una pareja como un dato propio.|V",
      "La violencia en parejas del mismo sexo queda sin protección porque no la regula la Ley Orgánica 1/2004.|F|Quedar fuera de esa ley no la hace menos seria ni la deja sin protección: todas las víctimas deben ser atendidas."
    ],
    q: [
      "Una periodista suma los porcentajes de control, violencia emocional, física y económica y anuncia el total de víctimas. ¿Qué error comete?|Cuenta varias veces a la misma mujer|Mezcla los datos de varias encuestas|Confunde parejas actuales y pasadas|Las categorías se solapan. El dato que reúne a quienes han sufrido al menos un tipo se da aparte.",
      "¿Por qué no conviene deducir una subida de la violencia al comparar la edición de 2024 con las anteriores?|Porque han cambiado las definiciones|Porque la muestra es muy pequeña|Porque solo pregunta por el último año|La definición cambia el resultado, así que las ediciones no son del todo comparables.",
      "En la estimación mundial de Sardinha et al. (2022), ¿qué proporción sufrió violencia física o sexual de una pareja alguna vez en la vida?|Algo más de una de cada cuatro|Algo menos de una de cada ocho|Algo más de una de cada dos|Fue el 27 % de las mujeres de 15 a 49 años que habían tenido pareja. En el último año, el 13 %.",
      "Un médico solo pregunta por la violencia si ve un hematoma. Según los datos, ¿qué se le escapará sobre todo?|El control y la violencia emocional|La violencia física de baja intensidad|La violencia sexual del último año|Son las formas más frecuentes. Muchas víctimas consultan por insomnio, ansiedad o tristeza."
    ],
    inc: [
      "Sobre las cifras de violencia en la pareja|Hablan de mujeres porque no hay hombres víctimas|Dependen de lo que cada persona reconoce y cuenta|Cambian según cómo se defina cada forma|Hablan de mujeres porque así se diseñaron los estudios. También hay hombres víctimas."
    ],
    seq: [],
    cls: [] },
  { t: "Narcisismo, gaslighting y otras etiquetas",
    tip: "Las etiquetas populares ayudan a nombrar, pero convierten hipótesis en diagnósticos y desacuerdos en abusos. El narcisismo se asocia débilmente a ejercer violencia en la pareja, y de forma no significativa a la violencia física (Oliver et al., 2024). El gaslighting exige un patrón de dominio, no un simple desacuerdo. Lo útil es traducir las etiquetas a hechos: qué ocurre, con qué frecuencia y si hay miedo.",
    v: [
      "Gaslighting=Hacer dudar a alguien de su memoria o su juicio, dentro de un patrón de dominio",
      "Love bombing=Cubrir a alguien de atenciones al principio, según el vocabulario de redes",
      "Oliver et al. (2024)=Hallaron una relación débil entre narcisismo y ejercer violencia en la pareja",
      "Narcisismo vulnerable=Variante algo más asociada a la violencia de pareja que la grandiosa",
      "Traducir la etiqueta a hechos=Preguntar qué hace el otro, con qué frecuencia y si da miedo",
      "Velotti et al. (2018)=Encontraron bastantes trabajos sin relación entre apego y violencia de pareja",
      "Spencer et al. (2021)=Vincularon la inseguridad tanto a ejercer violencia física como a sufrirla",
      "Explicación por el «encaje»=Error que atribuye la violencia a que uno es ansioso y otro evitativo"
    ],
    g: [
      "La relación entre narcisismo y ejercer violencia en la pareja es ___.|débil|fuerte|nula",
      "Mostrar un ___ narcisista no es lo mismo que tener un trastorno.|rasgo|cuadro|diagnóstico",
      "Dos personas sinceras pueden discrepar sobre un hecho porque la memoria ___ lo vivido.|reconstruye|reproduce fielmente|almacena intacto",
      "Explicar la violencia por el «encaje» de dos apegos convierte un problema de poder en uno de ___.|compatibilidad|personalidad|responsabilidad",
      "Un comienzo muy intenso preocupa más si va unido a prisa, aislamiento y enfado ante un ___.|límite|halago|regalo"
    ],
    tf: [
      "Todo el que maltrata a su pareja tiene un trastorno narcisista.|F|Hay maltrato sin rasgos narcisistas marcados y rasgos narcisistas sin maltrato. La asociación es débil.",
      "En el estudio preliminar de Zhang y van Golde, la mayoría de los desacuerdos sobre recuerdos se vivieron como gaslighting.|F|Los desacuerdos eran habituales, pero solo alrededor de una cuarta parte los vivió así en algún grado.",
      "La asociación entre inseguridad del apego y sufrir violencia no significa que la víctima la provoque.|V",
      "Una etiqueta popular puede dar a alguien la primera palabra para nombrar lo que vive.|V"
    ],
    q: [
      "Óscar afirma que su novia es «una psicópata narcisista». ¿Qué hace primero un buen profesional?|Preguntar qué hace ella y si le da miedo|Confirmar la etiqueta para que se sienta validado|Explicarle que exagera con la etiqueta|Se traduce la etiqueta a hechos: conductas, frecuencia, consecuencias de oponerse y miedo.",
      "Dos amigas recuerdan de forma distinta quién canceló un viaje y se enfadan. ¿Por qué no es gaslighting?|Falta un patrón para dominar a la otra|Falta una relación de pareja entre ellas|Falta comprobar quién de las dos miente|Discrepar en un recuerdo es habitual. El término exige repetición e intención de dominio.",
      "Según Oliver et al. (2024), ¿con qué forma de violencia no fue significativa la relación del narcisismo?|Con la violencia física|Con la violencia psicológica|Con cualquier violencia de pareja|La relación general fue débil, y con la violencia física no alcanzó la significación.",
      "¿Qué inconveniente tiene centrarse en que el agresor «es narcisista»?|Desvía la atención de su conducta|Exagera el riesgo para la víctima|Impide que él pida tratamiento|Para proteger importa lo que hace, como vigilar o amenazar, no su supuesta personalidad."
    ],
    inc: [
      "Sobre las etiquetas de las redes|El love bombing demuestra por sí solo un futuro maltrato|El «contacto cero» tiene poca investigación detrás|Un trastorno no se diagnostica a partir de lo que cuenta otro|Un comienzo intenso no prueba nada por sí solo, y el término procede de las redes."
    ],
    seq: [],
    cls: [
      "¿Desacuerdo o gaslighting?|Desacuerdo sobre un recuerdo: discrepancia puntual; ambos son sinceros; no busca dominar|Gaslighting: patrón repetido; sirve para dominar; hace dudar del propio juicio"
    ] }
] },
{ n: 10, t: "Vínculos dañinos II: por qué cuesta salir", cap: 4, pir: "baja", mods: [
  { t: "Vínculo traumático e intermitencia",
    tip: "El vínculo traumático, propuesto por Dutton y Painter, es un lazo intenso con quien maltrata. Lo favorecen dos ingredientes de la relación, la desigualdad de poder y la intermitencia, no un defecto de quien lo vive. En su estudio, a los seis meses de la ruptura el apego había bajado, pero persistía. No es un diagnóstico, y el ciclo de Walker no aparece en todas las relaciones.",
    v: [
      "Vínculo traumático=Lazo intenso con quien maltrata, nacido de la situación y no de un defecto propio",
      "Intermitencia=Alternancia imprevisible de maltrato y buen trato",
      "Desigualdad de poder=Una persona domina y la otra se siente cada vez menos capaz de valerse sola",
      "Refuerzo intermitente=Premio que llega solo a veces y hace que la conducta resista más la extinción",
      "Ciclo de Walker=Tensión, agresión y arrepentimiento, un esquema que no siempre se cumple",
      "Dutton y Painter (1993)=Estudio con mujeres que acababan de dejar una relación de maltrato",
      "Casassa et al. (2022)=Revisión sobre explotación sexual que no halló cómo romper el lazo",
      "Trauma Bonding Scale=Instrumento para adultos estudiado en Kenia"
    ],
    g: [
      "Según Dutton y Painter, el lazo con quien maltrata nace de la ___.|situación|infancia|personalidad",
      "Una conducta reforzada solo a veces resiste ___ la extinción que una reforzada siempre.|más|menos|igual",
      "Seis meses después de la ruptura, el apego hacia la expareja había ___ en el estudio de Dutton y Painter.|bajado|crecido|desaparecido",
      "El ciclo de la violencia de Walker incluye tensión, agresión y ___.|arrepentimiento|indiferencia mutua|separación",
      "La analogía con el refuerzo intermitente ayuda a entender que se siga ___ afecto.|esperando|rechazando|fingiendo"
    ],
    tf: [
      "Un vínculo traumático puede formarse en personas con una historia de cuidados segura.|V",
      "Si el agresor nunca pidió perdón, no se cumple el ciclo de Walker y se puede descartar el maltrato.|F|El ciclo no aparece en todas las relaciones ni siempre en ese orden: su ausencia no descarta el maltrato.",
      "Echar de menos a la expareja tras salir de un maltrato no significa que irse fuera un error.|V",
      "El vínculo traumático figura como diagnóstico en la CIE-11.|F|No es un diagnóstico. Es un concepto en construcción, con estudios pequeños y escalas recientes."
    ],
    q: [
      "Carla dejó hace tres meses a quien la maltrataba y se avergüenza de añorarlo. ¿Qué respuesta se ajusta mejor a los datos?|El lazo puede durar un tiempo y luego ceder|El lazo indica que aún conviene volver|El lazo revela un apego dañado en la infancia|En Dutton y Painter (1993), el apego persistía a los seis meses, pero la dirección era de bajada.",
      "¿Qué dos ingredientes de la relación favorecen el vínculo traumático?|Desigualdad de poder e intermitencia|Dependencia económica e hijos en común|Aislamiento social y ansiedad de apego|Son los que señalan Dutton y Painter. Los demás pueden pesar en la salida, pero no definen el concepto.",
      "¿Qué explicaba el 55 % de la varianza del apego a los seis meses en Dutton y Painter (1993)?|El abuso, la intermitencia y el poder|La historia de apego con ambos padres|El tiempo pasado desde la ruptura|Son variables de la relación. El otro dato conocido, el 27 %, es lo que bajó el apego.",
      "¿Qué límite tiene el estudio de Dutton y Painter (1993)?|Es una sola muestra, pequeña y antigua|No midió a mujeres que hubieran salido|No volvió a medir el apego tras la ruptura|Por eso no permite asegurar que el proceso sea igual en todas las personas."
    ],
    inc: [
      "Sobre el refuerzo intermitente en una relación de maltrato|Explica por completo por qué alguien permanece|Ayuda a entender que alguien siga esperando afecto|Procede de la psicología del aprendizaje|Es una analogía. En la relación hay también miedo, historia común, proyectos y amor."
    ],
    seq: [
      "Ciclo de la violencia de Walker (no se cumple siempre)|Tensión>Agresión>Arrepentimiento"
    ],
    cls: [] },
  { t: "Dependencia emocional",
    tip: "La dependencia emocional es un término descriptivo, muy usado en España y Latinoamérica, que no figura como diagnóstico en el DSM-5-TR ni en la CIE-11. Usarla como explicación coloca la causa en la víctima, cuando el aislamiento y el control pueden producir esa dependencia. Primero se descartan el miedo, el control y la violencia. Solo después se piensa en la personalidad o en el apego.",
    v: [
      "Dependencia emocional=Necesidad afectiva extrema hacia la pareja, concepto descriptivo y no diagnóstico",
      "Personalidad dependiente=Trastorno con sumisión y necesidad de ser cuidado en casi todas las relaciones",
      "Dependencia económica=Faltan ingresos, vivienda o papeles propios",
      "Ansiedad de apego alta=Temor al abandono, sobre todo con la pareja",
      "Enamoramiento=Pensar mucho en el otro sin perder la libertad",
      "Jorge Castelló=Autor que difundió en español el término para la necesidad afectiva extrema",
      "Dependencia producida=Resultado del aislamiento, el control del dinero y la crítica continua",
      "Primer paso ante la «dependencia»=Descartar el miedo, el control y la violencia"
    ],
    g: [
      "La dependencia emocional es un concepto ___, no un diagnóstico.|descriptivo|jurídico|neurológico",
      "En la personalidad dependiente, la necesidad de ser cuidado aparece en ___ las relaciones.|casi todas|muy pocas|una sola de",
      "Decir que alguien no se va «porque es dependiente» coloca la causa en la ___.|víctima|pareja|familia",
      "La dependencia económica pide sobre todo apoyo social, laboral y ___.|jurídico|clínico|afectivo",
      "La meta del trabajo terapéutico es poder necesitar a otros sin quedarse sin ___.|voz|pareja|dudas"
    ],
    tf: [
      "El aislamiento y la crítica continua dentro de una relación de maltrato pueden producir dependencia.|V",
      "La dependencia emocional figura como trastorno en la CIE-11, pero no en el DSM-5-TR.|F|No figura como tal en ninguna de las dos clasificaciones: es un término descriptivo.",
      "Una persona con ansiedad de apego alta también puede sufrir maltrato, y entonces lo urgente es el maltrato.|V",
      "Hay ensayos sólidos que avalan un tratamiento específico para la dependencia emocional.|F|No se han localizado. Se trabaja lo que hay debajo: ansiedad, soledad, depresión, trauma o pocos apoyos."
    ],
    q: [
      "Rubén quiere «dejar de ser dependiente» de su novio. Cuenta que, cuando sale con amigos, el novio le quita el dinero y no le habla en días. ¿Qué se aborda primero?|El riesgo y el control que sufre|La necesidad excesiva que expresa|El estilo de apego de los dos|Expresar una necesidad tiene un castigo. Tratar solo su «dependencia» reforzaría la idea falsa de que el problema es él.",
      "Una mujer se muestra sumisa y necesita que decidan por ella con amigos, jefes, familia y parejas. ¿Qué conviene evaluar, descartado el maltrato?|Una personalidad dependiente|Una ansiedad de apego alta|Un enamoramiento muy intenso|El patrón aparece en casi todas las relaciones, no solo con la pareja, y pide evaluación clínica.",
      "¿Por qué «es dependiente» no explica que alguien siga en una relación de maltrato?|Porque solo pone nombre a la pregunta|Porque exige antes un diagnóstico oficial|Porque solo se aplica tras la ruptura|Parece una respuesta, pero no aclara nada y sitúa la causa dentro de la víctima.",
      "Alguien piensa todo el día en su nueva pareja, pero mantiene sus planes, sus amistades y sus decisiones. ¿Qué requiere?|Nada: no es un problema clínico|Un trabajo para regular las emociones|Una evaluación de la personalidad|Es enamoramiento: se piensa mucho en el otro sin perder la libertad."
    ],
    inc: [
      "Sobre la dependencia en la pareja|El objetivo terapéutico es no necesitar a nadie|Aceptar la dependencia es compatible con la autonomía|El malestar merece atención aunque no haya maltrato|Lo que se busca es poder necesitar sin quedarse sin voz, no dejar de necesitar."
    ],
    seq: [],
    cls: [
      "Qué pide cada situación|Maltrato: valorar el riesgo; priorizar la seguridad|Dependencia económica: apoyo social y laboral; apoyo jurídico|Ansiedad de apego alta: trabajo sobre regulación; trabajo sobre relaciones"
    ] },
  { t: "Síndrome de Estocolmo",
    tip: "La expresión nació de un secuestro ocurrido en 1973 y debe mucho a los medios. Namnyak et al. (2008) hallaron sobre todo casos y ningún criterio validado, y no es un diagnóstico. Simpatizar con un captor puede ser una forma de sobrevivir. Trasladarlo a la pareja patologiza a la víctima y tapa las barreras reales. El vínculo traumático encaja mejor, aunque tampoco es un diagnóstico.",
    v: [
      "Síndrome de Estocolmo=Expresión popular sin criterios validados, nacida de una toma de rehenes",
      "Norrmalmstorg=Plaza del atraco a un banco que dio origen a la expresión en 1973",
      "Namnyak et al. (2008)=Revisión que encontró 12 artículos, en su mayoría descripciones de casos",
      "Complacer al captor=Conducta que puede aumentar la seguridad cuando la vida depende de otro",
      "Patologizar a la víctima=Presentarla como alguien enfermo que debe curarse",
      "Pérdida de credibilidad=Riesgo de que un testimonio se tome menos en serio por llevar una etiqueta",
      "«Masoquismo» de las maltratadas=Explicación antigua y descartada que no debe figurar en un informe",
      "Foco del vínculo traumático=La desigualdad y la alternancia de trato, no la reacción de quien sufre"
    ],
    g: [
      "En los casos llamados «síndrome de Estocolmo» influyeron mucho los ___.|medios de comunicación|manuales diagnósticos|tribunales de justicia",
      "Agradecer un gesto amable del captor puede entenderse como una forma de ___.|sobrevivir|enfermar|enamorarse",
      "La base del síndrome de Estocolmo son sobre todo ___.|casos descritos|ensayos clínicos|escalas validadas",
      "A diferencia de un secuestro, en una pareja hay una ___ previa.|historia|amenaza|denuncia",
      "El síndrome de Estocolmo pone el foco en la reacción de la ___.|víctima|policía|familia"
    ],
    tf: [
      "Ni el síndrome de Estocolmo ni el vínculo traumático son diagnósticos.|V",
      "Namnyak et al. (2008) propusieron criterios validados para diagnosticar el síndrome de Estocolmo.|F|Concluyeron que no hay criterios validados y que la mayoría de los artículos describían casos.",
      "Desconfiar de una intervención armada puede ser una reacción razonable en un rehén.|V",
      "El síndrome de Estocolmo describe mejor el maltrato en la pareja que el vínculo traumático.|F|Encaja mejor el vínculo traumático, porque fija la atención en el poder y la intermitencia de la relación."
    ],
    q: [
      "Un padre dice que su hija «tiene síndrome de Estocolmo» porque aún quiere al novio que la agredió. ¿Qué respuesta es más adecuada?|Querer a quien daña es una reacción conocida|Es un síndrome y necesita tratamiento propio|Es dependiente y por eso lo sigue queriendo|Se recoge lo que quiere decir y se devuelve con palabras precisas, sin patologizar ni responsabilizar.",
      "¿Qué ventaja tiene el concepto de vínculo traumático frente al síndrome de Estocolmo?|Atiende al poder y a la intermitencia|Cuenta con criterios diagnósticos propios|Explica todos los casos de permanencia|Fija la atención en la relación y se ha medido en mujeres que salían de relaciones de maltrato.",
      "¿Qué problema crea hablar de «síndrome de Estocolmo» en una pareja con maltrato?|Oculta barreras como el miedo o la vivienda|Exagera los años de convivencia de la pareja|Atribuye al agresor un trastorno mental|Al centrarse en la reacción de la víctima, las represalias o la falta de vivienda salen del relato.",
      "¿Cuál es la situación actual del síndrome de Estocolmo en las clasificaciones?|No figura en el DSM-5-TR ni en la CIE-11|Figura en la CIE-11, pero no en el DSM-5-TR|Figura en el DSM-5-TR, no en la CIE-11|Es una expresión popular y no aparece como diagnóstico en ninguna de las dos."
    ],
    inc: [
      "Sobre la simpatía de un rehén hacia su captor|Demuestra un trastorno mental previo del rehén|Se ha observado en algunos casos, no en todos|Puede aumentar la seguridad de quien está retenido|Admite explicaciones sencillas: complacer a quien decide sobre la propia vida puede proteger."
    ],
    seq: [],
    cls: [
      "Dos conceptos que se confunden|Síndrome de Estocolmo: origen en un secuestro; foco en la reacción de la víctima; eco en los medios|Vínculo traumático: investigación sobre relaciones de maltrato; foco en la desigualdad y la intermitencia; escalas recientes"
    ] },
  { t: "Barreras que no son psicológicas",
    tip: "Buena parte de lo que retiene a una persona está fuera de su mente: represalias, dinero, vivienda, hijos o permiso de residencia. El miedo no es una distorsión, porque el riesgo puede aumentar al separarse. Cada clase de barrera pide una respuesta, y por eso la ayuda es interdisciplinar. «Déjalo ya» es un mal consejo: ignora el riesgo y no ofrece medios.",
    v: [
      "Barreras de salida=Obstáculos de seguridad, materiales, legales y emocionales que dificultan irse",
      "Barrera de seguridad=Miedo a represalias contra ella, los hijos u otros familiares",
      "Barreras materiales y legales=Dinero, vivienda, custodia o permiso de residencia",
      "Barreras relacionales y emocionales=Aislamiento, vergüenza, esperanza en el cambio y cariño",
      "Intervención interdisciplinar=Trabajo social, asesoría jurídica, psicología y otros recursos juntos",
      "«Déjalo ya»=Mal consejo que ignora el riesgo, no da medios y puede añadir vergüenza",
      "Washburn-Busk et al. (2020)=Grupos de discusión con jóvenes en relaciones de ida y vuelta",
      "Proceso con idas y vueltas=Forma habitual de la salida, que no debe costarle a nadie la ayuda"
    ],
    g: [
      "Tratar el miedo a represalias como una ___ es un error: responde a un peligro posible.|distorsión|señal de riesgo|barrera de seguridad",
      "Al separarse, el riesgo de la víctima puede ___, y por eso hace falta un plan.|aumentar|desaparecer|estabilizarse",
      "El permiso de residencia ligado al marido es una barrera ___.|legal|emocional|relacional",
      "El dato del 67,7 % de la Macroencuesta solo incluye relaciones ya ___.|terminadas|denunciadas|juzgadas",
      "Como la salida exige recursos muy distintos, la intervención es casi siempre ___.|interdisciplinar|individual|familiar"
    ],
    tf: [
      "El estudio de Washburn-Busk et al. (2020) sobre relaciones de ida y vuelta era un estudio sobre maltrato.|F|No lo era: reunió a 21 jóvenes con relaciones de ida y vuelta, así que solo orienta.",
      "Volver con la pareja no debe hacer que una persona pierda la ayuda profesional.|V",
      "Una buena terapia psicológica compensa por sí sola la falta de vivienda y de ingresos.|F|Una terapia excelente no paga una fianza. Cada clase de barrera pide una respuesta distinta.",
      "Entre quienes sufrieron violencia de una expareja, denunciar o buscar ayuda se asoció a terminar la relación por ese motivo.|V"
    ],
    q: [
      "Milena no se separa porque su permiso de residencia depende de su marido y él la amenaza con quitarle a la niña. ¿Qué respuesta es más adecuada?|Valorar el riesgo y buscar asesoría jurídica|Trabajar primero su autoestima en una terapia|Animarla a irse hoy mismo de casa|Hay barreras de seguridad y legales. Presionarla para irse sin plan ignora que el riesgo puede aumentar.",
      "¿Qué se puede afirmar con el dato del 67,7 % de la Macroencuesta 2024?|Que muchas rompieron con su expareja por la violencia|Que la mayoría de las mujeres maltratadas logra marcharse|Que un tercio sigue conviviendo con quien la maltrata|Solo incluye relaciones ya terminadas: no dice cuántas mujeres siguen con quien las maltrata.",
      "La ruptura por la violencia fue más frecuente entre quienes buscaron ayuda que entre quienes no lo contaron. ¿Qué lectura es correcta?|Quizá quien ya puede irse puede hablarlo|Contarlo provoca por sí mismo la ruptura|Quien no lo contó no quería marcharse|Es una asociación, no una prueba de causa. Aun así, respalda que hablarlo y tener apoyo importa.",
      "Una amiga quiere ayudar a alguien que sufre maltrato. ¿Qué frase abre más camino?|«¿Qué te da miedo que pase si te vas?»|«Si sigues ahí es porque en el fondo quieres»|«Déjalo ya y verás cómo se te pasa»|Las preguntas dibujan un mapa de barreras y apoyos. «Déjalo ya» ignora el riesgo y avergüenza."
    ],
    inc: [
      "Sobre por qué cuesta salir de un maltrato|Quien no se va lo hace porque la relación le compensa|Los obstáculos pesan de forma distinta en cada persona|La esperanza y el cariño también pueden retener|Pesan el miedo, el dinero, los hijos, el poder desigual y la intermitencia, no el gusto por la relación."
    ],
    seq: [],
    cls: [
      "Clase de barrera|De seguridad: amenaza a los hijos; miedo a represalias|Materiales y legales: vivienda; custodia; permiso de residencia|Relacionales y emocionales: vergüenza; aislamiento; esperanza en el cambio"
    ] }
] },
{ n: 11, t: "Vínculos dañinos III: intervenir y prevenir", cap: 4, pir: "baja", mods: [
  { t: "Seguridad primero",
    tip: "La intervención se ordena en seis escalones: seguridad, información, red, síntomas, trauma y futuro. No es una escalera rígida, pero el riesgo se revisa en todos, porque no termina con la relación. La entrevista se hace a solas y el plan de seguridad lo decide la persona con apoyo profesional. La responsabilidad es siempre de quien ejerce la violencia.",
    v: [
      "Valoración del riesgo=Estimar el peligro actual para la víctima y sus hijos, y repetirlo en el proceso",
      "Plan de seguridad=Acuerdo sobre señales, salida, documentos y apoyos, decidido con la persona",
      "016=Servicio español de atención 24 horas a víctimas de violencia contra las mujeres",
      "112=Teléfono al que se llama ante una emergencia, sea quien sea la víctima",
      "Entrevista a solas=Conversación sin la pareja delante ni esperando en la puerta si se puede evitar",
      "Oficinas de Asistencia a Víctimas=Recurso al que también pueden acudir hombres y parejas del mismo sexo",
      "Confrontar al agresor=Error que puede costar caro al revelar lo contado por la víctima",
      "Palabra clave=Señal acordada con alguien de confianza para pedirle ayuda"
    ],
    g: [
      "Creer que el riesgo ___ con la separación es una trampa típica.|termina|persiste|aumenta",
      "Si hace falta un intérprete en la entrevista, no puede ser un ___.|familiar|profesional|desconocido",
      "El plan de seguridad lo decide la ___ con apoyo profesional.|persona|familia|policía",
      "Quien no tenga formación en valoración del riesgo debe saber ___.|derivar|improvisar|esperar",
      "Antes de enviar mensajes o folletos, conviene comprobar si alguien revisa el ___ de la persona.|teléfono|trabajo|historial"
    ],
    tf: [
      "Si la víctima no quiere denunciar, no se puede empezar por la seguridad.|F|La seguridad es el primer escalón y no depende de que haya denuncia: se valora el riesgo y se informa.",
      "Un nuevo aviso de riesgo obliga a volver al primer escalón.|V",
      "Una terapia individual genérica puede sustituir a los programas específicos para quien ejerce violencia.|F|No los sustituye. Su historia de apego puede orientar el trabajo del programa, pero no lo disculpa.",
      "Alguien puede necesitar ayuda para dormir desde el primer día, aunque los síntomas sean un escalón posterior.|V"
    ],
    q: [
      "Pilar cuenta que su marido la empuja, pero no quiere denunciar ni irse. ¿Qué hace la profesional?|Pregunta por el riesgo, informa y la cita pronto|Respeta su decisión y da por cerrado el asunto hoy|Cita al marido para contrastar la versión|Respetar su ritmo no es mirar hacia otro lado. Confrontar al agresor puede ponerla en peligro.",
      "Un paciente dice que ya está a salvo porque se separó de quien lo maltrataba hace un mes. ¿Qué conviene hacer?|Volver a valorar el riesgo|Pasar ya al proyecto de futuro|Dar por cumplida la seguridad|La separación puede ser un momento de mayor peligro, con visitas, juicios o redes como ocasiones de contacto.",
      "¿Por qué el plan de seguridad lo decide la propia persona?|Conoce los horarios y reacciones de quien la maltrata|Así la responsabilidad de protegerse pasa a ser solo suya|La ley impide que intervengan los profesionales|Es quien mejor conoce la situación, y decide con apoyo profesional.",
      "¿Cuándo hay que explicar la confidencialidad y sus límites?|Desde el principio de la entrevista|Cuando la víctima decida denunciar|Al terminar la valoración del riesgo|Se explican desde el principio, igual que los protocolos y obligaciones legales si hay peligro grave o menores."
    ],
    inc: [
      "Sobre la entrevista ante un posible maltrato|Se contrasta el relato con la pareja en la misma sesión|Se pregunta con hechos y se cree lo que se escucha|Se exploran amenazas, armas, acoso y peligro para los hijos|Se hace a solas, y confrontar al agresor con lo que ha contado la víctima puede ser peligroso."
    ],
    seq: [
      "Seis escalones para intervenir|Seguridad>Información>Red>Síntomas>Trauma>Futuro"
    ],
    cls: [] },
  { t: "¿Terapia de pareja?",
    tip: "La terapia de pareja no se recomienda si hay control, miedo o lesiones: la sesión no es segura, el relato es incompleto y se reparte la responsabilidad. Karakurt et al. (2016) la ven viable solo en casos seleccionados de violencia situacional. No es lo mismo que la mediación, que en España está vedada por la ley en los asuntos de violencia sobre la mujer (art. 89.9 de la LOPJ).",
    v: [
      "Artículo 89.9 de la LOPJ=Veda la mediación y otros medios similares en asuntos de violencia sobre la mujer",
      "Artículo 87 ter=Precepto suprimido en 2025 sin que desapareciera la prohibición",
      "Convenio de Estambul (art. 48)=Prohíbe en el plano internacional la conciliación obligatoria",
      "Mediación=Búsqueda de acuerdos con ayuda de un tercero neutral",
      "Terapia de pareja=Desaconsejada por criterio clínico, no por ley, si hay control o miedo",
      "Casos seleccionados=Violencia situacional sin miedo ni control, tras evaluar a cada uno por separado",
      "Karakurt et al. (2016)=Revisión de 6 estudios sobre un formato conjunto en violencia situacional",
      "Relato falseado=Lo que obtiene el terapeuta cuando alguien calla o minimiza por miedo"
    ],
    g: [
      "La terapia de pareja con control o miedo está desaconsejada por criterio ___.|clínico|legal|estadístico",
      "La mediación en asuntos de violencia sobre la mujer está ___ en España.|vedada|aconsejada|subvencionada",
      "En el maltrato, preguntar qué aporta cada uno al problema reparte la ___.|responsabilidad|información clínica|seguridad",
      "El Convenio de Estambul prohíbe los modos alternativos de resolución de conflictos que sean ___.|obligatorios|confidenciales|voluntarios",
      "Un acuerdo justo requiere que ambas partes puedan negociar en ___.|igualdad|secreto|presencia de los hijos"
    ],
    tf: [
      "La Ley Orgánica 1/2025 suprimió el artículo 87 ter de la LOPJ, pero la prohibición de mediar sigue vigente.|V",
      "La regla del artículo 89.9 de la LOPJ es más restringida que la anterior, porque solo menciona la mediación.|F|Es más amplia: alcanza a otros medios de solución de controversias y a la violencia sexual que conocen esos órganos.",
      "Los resultados de Karakurt et al. (2016) pueden extrapolarse al control coercitivo si ambos quieren terapia.|F|Se limitan a casos seleccionados de violencia situacional. No se extrapolan al control ni a la violencia con miedo.",
      "Las confidencias hechas en una terapia de pareja pueden convertirse en un arma para quien domina.|V"
    ],
    q: [
      "Lorena y Aitana piden terapia de pareja. A solas, Aitana cuenta que Lorena le impide salir y le controla el móvil. ¿Qué hace el terapeuta?|No inicia la terapia conjunta y ofrece ayuda a Aitana|Inicia la terapia conjunta y vigila cómo evoluciona|No inicia la terapia conjunta y explica a Lorena el motivo|Hay control: la terapia conjunta no es segura. Revelar el motivo a Lorena expondría a Aitana.",
      "¿Qué diferencia hay entre la mediación y la terapia de pareja cuando existe violencia sobre la mujer?|La ley veda la mediación y la clínica desaconseja la terapia|La ley veda la terapia y la clínica desaconseja la mediación|La ley veda tanto la mediación como la terapia de pareja|La mediación está vedada por la LOPJ. La terapia con control o miedo se desaconseja por criterio clínico.",
      "¿Qué exige seleccionar un caso de violencia situacional para una terapia de pareja?|Entrevistar a cada uno por separado|Reunir a los dos en la primera sesión|Contar con un acuerdo de mediación|También hay que valorar el riesgo, tener formación específica y mantener la vigilancia en todo el proceso.",
      "¿Por qué falla la información en una terapia de pareja con maltrato?|La persona con miedo calla o minimiza|El agresor se niega siempre a acudir|El formato impide hablar de violencia|El terapeuta acaba trabajando con un relato falseado, además de exponer a la víctima."
    ],
    inc: [
      "Sobre la terapia de pareja|Bien aplicada, corrige el maltrato con control|Tiene buena base para parejas en conflicto|Su papel en la violencia situacional se debate|Con control, miedo o lesiones no se recomienda, por buena que sea la técnica."
    ],
    seq: [],
    cls: [
      "Mediación y terapia de pareja|Mediación: tercero neutral; busca acuerdos; vedada por el artículo 89.9 de la LOPJ|Terapia de pareja: mejora la satisfacción de parejas en conflicto; desaconsejada por criterio clínico si hay miedo"
    ] },
  { t: "Qué ayuda después",
    tip: "Según Hameed et al. (2020), las terapias psicológicas probablemente reducen la depresión y pueden reducir la ansiedad, con incertidumbre sobre el TEPT y la nueva exposición a la violencia. La terapia no protege por sí sola. Si hay TEPT, se aplican terapias centradas en el trauma adaptadas a la seguridad, sin esperar a «reparar el apego». Reforzar la autoestima como única intervención es un error.",
    v: [
      "Hameed et al. (2020)=Revisión Cochrane sobre terapias psicológicas para mujeres con violencia de pareja",
      "Efecto sobre la depresión=Las terapias probablemente la reducen, el resultado mejor respaldado",
      "Efecto sobre la ansiedad=Las terapias pueden reducirla, con menos certeza que en el ánimo",
      "Incertidumbre=Lo que hay sobre el TEPT, los planes de seguridad y la nueva exposición a la violencia",
      "Noonan y Pilkington (2020)=Asociaron la exposición de los hijos a la violencia con menos seguridad de apego",
      "Volver a decidir=Recuperar elecciones, desde qué cenar hasta dónde vivir",
      "Permiso al duelo=Poder echar de menos a quien hizo daño sin recibir un reproche",
      "Entender lo que pasó=Saber qué son el control y la intermitencia para aliviar la autoculpa"
    ],
    g: [
      "Según Hameed et al., el resultado con mejor respaldo de las terapias es la reducción de la ___.|depresión|violencia|disociación",
      "Que haya nuevas agresiones depende de quien ejerce la violencia y de las medidas de ___.|protección|exposición|relajación",
      "Decidir por la paciente repite, sin querer, lo que se intenta ___.|reparar|evaluar|predecir",
      "La asociación entre exposición a la violencia de pareja y menor seguridad de apego en los hijos es ___.|pequeña|muy fuerte|nula",
      "Comprobar poco a poco si alguien es de fiar forma parte del trabajo sobre los límites y la ___.|confianza|depresión|custodia"
    ],
    tf: [
      "No se ha demostrado que la terapia evite por sí sola nuevas agresiones.|V",
      "La incertidumbre sobre el TEPT en Hameed et al. (2020) significa que no hay tratamiento para esas mujeres.|F|Si se cumplen criterios de TEPT, se aplican las terapias centradas en el trauma, adaptadas a su seguridad.",
      "Muchos niños expuestos a la violencia de pareja mantienen vínculos seguros.|V",
      "Reforzar la autoestima basta como intervención, porque el maltrato nace de la falta de amor propio.|F|Como única intervención es un error: deja intactos el riesgo, el dinero y los síntomas, y culpa a la víctima."
    ],
    q: [
      "Marcos se separó hace un año de la mujer que lo maltrataba. Duerme, trabaja y sigue una terapia, pero algunos días todavía la echa de menos. ¿Cómo se interpreta?|Como una recuperación en marcha|Como una recaída en la dependencia|Como un fracaso de la terapia|Se puede echar de menos a quien hizo daño. Decirlo sin reproche reduce la vergüenza.",
      "¿Qué se puede decir de las terapias y el TEPT según Hameed et al. (2020)?|Que su efecto es incierto|Que su efecto es casi nulo|Que su efecto es seguro|Hay incertidumbre en esos estudios. Eso no impide aplicar las terapias que recomiendan las guías si hay TEPT.",
      "¿Para qué debe servir el dato de Noonan y Pilkington (2020) sobre los hijos?|Para ofrecer ayuda a la familia|Para explicar por qué ella no se fue|Para predecir el apego de cada hijo|El efecto es pequeño. No debe usarse para acusar a la madre, y proteger a quien cuida es un gran apoyo.",
      "Tras salir de un maltrato, Noa pide a su terapeuta que elija por ella un piso. ¿Qué actitud ayuda más?|Acompañarla mientras ella decide|Decidir por ella hasta que mejore|Aplazar la decisión hasta el alta|Volver a decidir es parte de la recuperación. Decidir por ella repite lo que se intenta reparar."
    ],
    inc: [
      "Sobre la ayuda después del maltrato|Mejorar los síntomas garantiza no sufrir más violencia|Recuperar amistades y familia forma parte de ese trabajo|Los hijos expuestos no son testigos neutrales|La violencia depende de quien la ejerce y de las medidas de protección, no de la mejoría de la paciente."
    ],
    seq: [],
    cls: [
      "Terapias tras la violencia de pareja (Hameed et al., 2020)|Con beneficio probable o posible: depresión; ansiedad|Con incertidumbre: TEPT; nueva exposición a la violencia; planes de seguridad"
    ] },
  { t: "Revictimización sin culpar",
    tip: "La revictimización es frecuente tras el abuso sexual infantil, pero no es un destino, una elección ni algo que permita predecir casos. Se entiende mejor por riesgos acumulados y por agresores que eligen a quien está menos protegido. El apego inseguro se asocia de forma pequeña o moderada a sufrir violencia, sin que se conozca la dirección. Prevenir no consiste en enseñar a las víctimas a elegir mejor.",
    v: [
      "Revictimización=Sufrir otra agresión después de una anterior, sin buscarla ni merecerla",
      "Walker et al. (2019)=Metaanálisis sobre supervivientes de abuso sexual infantil",
      "Cataudella et al. (2023)=Metaanálisis que vinculó inseguridad del apego y sufrir violencia de pareja",
      "Riesgos acumulados=Pobreza, aislamiento, entorno violento y síntomas sin tratar",
      "Programas para agresores=Intervención específica centrada en la responsabilidad de quien ejerce violencia",
      "«Repite relaciones de maltrato»=Frase que coloca el verbo en la víctima",
      "«Ha sido maltratada»=Forma de decirlo que pone la acción donde corresponde",
      "Prueba del «no»=Fijarse en si un límite trae decepción o trae castigo"
    ],
    g: [
      "Según Walker et al. (2019), sufrir otra victimización sexual tras el abuso infantil es ___.|frecuente|excepcional|inevitable",
      "Las asociaciones entre apego inseguro y sufrir violencia de pareja son entre pequeñas y ___.|moderadas|muy grandes|casi nulas",
      "Tras un maltrato, desconfiar puede ser una ___ aprendida y no un «estilo».|lección|debilidad|excusa",
      "Las variables estudiadas por Walker et al. no ___ el resultado, y por eso no permiten predecir casos.|moderaron|midieron|incluyeron",
      "En una relación sana, un «no» puede traer decepción, pero no ___.|castigo|tristeza|sorpresa"
    ],
    tf: [
      "El maltrato puede aumentar la inseguridad del apego de quien lo sufre.|V",
      "Quien sufre maltrato más de una vez busca de forma inconsciente repetir su patrón.|F|No hay base para afirmarlo. Se entiende mejor por riesgos acumulados y agresores que eligen a quien está desprotegido.",
      "Los datos sobre apego y victimización en la pareja proceden sobre todo de estudios longitudinales.|F|Son sobre todo transversales, recogidos en un solo momento, y no indican qué fue antes.",
      "Educar en igualdad y mantener redes amplias son medidas de prevención.|V"
    ],
    q: [
      "Tras una segunda relación violenta, Jimena pregunta qué tiene ella para que siempre le pase esto. ¿Qué respuesta es más ajustada?|Responde quien agredió, y vemos cómo protegerte más|Responde tu patrón, y vemos cómo elegir mejor|Responden los dos, y vemos qué ha aportado cada uno|Separa dos planos: lo primero descarga la culpa y lo segundo devuelve margen de acción.",
      "¿Qué lectura admite la asociación hallada por Cataudella et al. (2023)?|Que haya causas previas comunes|Que el apego permita predecir casos|Que las víctimas elijan a su agresor|Con datos sobre todo transversales caben varias lecturas, también que el maltrato aumente la inseguridad.",
      "Un joven se enfada y castiga con silencio a su novio cada vez que este apaga la ubicación. ¿Qué indica?|Una señal temprana de control|Una muestra intensa de interés|Una decepción propia del inicio|Exigir la ubicación y castigar un límite pequeño es una pista de control, sobre todo en gente joven.",
      "¿Qué enfoque de prevención es más coherente con los datos?|Actuar en varios niveles, también con quien agrede|Enseñar a las víctimas a elegir mejor a sus parejas|Identificar por su apego a las futuras víctimas|Las medidas alcanzan a la sociedad, el entorno, la relación y quien ejerce violencia."
    ],
    inc: [
      "Sobre la revictimización tras el abuso infantil|Permite anticipar quién volverá a sufrirla|Se entiende mejor por riesgos que se acumulan|La responsabilidad es siempre de quien agrede|Describe un riesgo elevado del grupo, no un destino, y no sirve para predecir casos."
    ],
    seq: [],
    cls: [
      "Niveles de prevención|Sociedad: educación afectiva; respuesta firme ante la violencia|Entorno: redes amplias; amistades que no juzgan|Relación: reconocer pronto el control; poder decir que no"
    ] }
] },
{ n: 12, t: "Apego, trauma y TEPT", cap: 5, pir: "media", mods: [
  { t: "Qué se asocia con qué",
    tip: "Woodhouse et al. (2015) hallaron que la seguridad se asocia a menos síntomas de TEPT y que el patrón temeroso es el más ligado a ellos. El distanciante no mostró una relación significativa, pero eso no prueba que proteja: Fraley et al. (2006) vieron a personas muy distanciantes que parecían estables e informaban de bastantes síntomas. Con evitación alta conviene preguntar por los síntomas de uno en uno.",
    v: [
      "Woodhouse et al. (2015)=Metaanálisis de 46 estudios sobre apego y síntomas de TEPT",
      "Patrón temeroso=Combina ansiedad y evitación altas: se necesita a los demás y se los teme",
      "Patrón distanciante=Sin relación significativa con el TEPT, lo que no demuestra que proteja",
      "Patrón seguro=Asociado de forma modesta a menos síntomas postraumáticos",
      "Fraley et al. (2006)=Siguieron a supervivientes del 11-S a los 7 y a los 18 meses",
      "No resuelto por trauma=Categoría de la AAI basada en cómo se narra lo ocurrido",
      "Cloitre et al. (2008)=Propusieron la regulación emocional y la expectativa de apoyo como vías",
      "Rho (ρ)=Estimación de la correlación, entre −1 y 1"
    ],
    g: [
      "En Woodhouse et al. (2015), el patrón más asociado a los síntomas de TEPT fue el ___.|temeroso|preocupado|distanciante",
      "Un resultado no significativo indica que no se ha ___ una asociación.|detectado|estudiado|publicado",
      "Con evitación alta, conviene preguntar por los síntomas ___.|de uno en uno|en términos generales|al final del proceso",
      "Según Cloitre et al., la inseguridad se relaciona con más deterioro por una peor ___ emocional.|regulación|comunicación|memoria",
      "Cloitre et al. señalaron como segunda vía una menor expectativa de ___.|apoyo|mejoría|control"
    ],
    tf: [
      "Hay personas con apego seguro que desarrollan TEPT.|V",
      "Que el patrón distanciante no se asocie de forma significativa al TEPT demuestra que protege frente al trauma.|F|No detectar una asociación no demuestra un beneficio. Tras el 11-S, los muy distanciantes tenían bastantes síntomas.",
      "En el metaanálisis, la relación entre apego inseguro y TEPT cambia según se use entrevista o cuestionario para el TEPT.|V",
      "La categoría «no resuelto por trauma» se vinculó más a la disociación que a la evitación en Stovall-McClough y Cloitre.|F|Fue al revés: se vinculó más a los síntomas de evitación que a la disociación."
    ],
    q: [
      "Tras un rescate con víctimas, un sanitario con alta evitación dice que «está bien» y todos alaban su entereza. ¿Qué conviene hacer?|Preguntar por el sueño y las imágenes|Confiar en la entereza que transmite hoy|Esperar a que pida ayuda él mismo|La impresión de calma puede engañar: conviene preguntar por cada síntoma de forma concreta.",
      "¿Qué hallaron Fraley et al. (2006) en las personas muy distanciantes expuestas al 11-S?|Parecían estables, pero informaban de síntomas|Parecían afectadas, pero no informaban de síntomas|Parecían estables y apenas tenían síntomas|Los demás las veían estables, pero ellas mismas informaban de bastantes síntomas.",
      "¿Qué límite tiene el estudio de Stovall-McClough y Cloitre (2006) sobre la categoría «no resuelto»?|Su muestra era pequeña|No usó la entrevista AAI|No tenía grupo sin TEPT|Procede de 60 mujeres, todas con abuso en la infancia: orienta, no zanja.",
      "¿Qué valor clínico tienen las vías propuestas por Cloitre et al. (2008)?|Señalan objetivos para trabajar en el presente|Obligan a explorar antes la infancia más temprana|Permiten diagnosticar el TEPT sin entrevista|Se puede trabajar el manejo de emociones y el apoyo sin averiguar primero cómo fue la infancia."
    ],
    inc: [
      "Sobre apego y síntomas de TEPT|La inseguridad del apego causa el TEPT tras un trauma|La seguridad del apego se asocia a menos síntomas de TEPT|Hay personas inseguras que no desarrollan TEPT|Los datos muestran asociaciones, no una causa, y la relación con la seguridad es modesta."
    ],
    seq: [],
    cls: [
      "Relación con los síntomas de TEPT (Woodhouse et al., 2015)|Se asocia a más síntomas: temeroso; inseguro en conjunto|Se asocia a menos síntomas: seguro|Relación no significativa: distanciante"
    ] },
  { t: "¿Qué fue antes?",
    tip: "Medir apego y síntomas a la vez no permite saber qué fue antes. En exprisioneros de guerra, Solomon et al. (2008) hallaron que los síntomas predecían el apego posterior mejor que al revés, aunque predecir no es causar y no hubo medida anterior a la guerra. Se propone un ciclo que se retroalimenta. En consulta conviene comparar el antes y el después: un retraimiento puede ser un síntoma reciente.",
    v: [
      "Diseño transversal=Mide todo en un solo momento y no permite saber qué ocurrió antes",
      "Relación bidireccional=Dos variables que se influyen entre sí a lo largo del tiempo",
      "Tercer factor=Causa común, como una infancia adversa, que aumenta dos variables a la vez",
      "Solomon et al. (2008)=Exprisioneros y veteranos evaluados 18 y 30 años después de la guerra",
      "Bachem et al. (2019)=Hallaron varias trayectorias del apego, no una sola, entre 1991 y 2015",
      "Aloni et al. (2020)=Relacionaron el apego del exprisionero con el de sus hijos a través del TEPT",
      "Ciclo que se retroalimenta=Los síntomas dañan la confianza y se pierde un apoyo que ayudaría",
      "Línea temporal=Dibujo del antes y el después que ayuda a distinguir un rasgo de un síntoma"
    ],
    g: [
      "En Solomon et al. (2008), los ___ predijeron el apego posterior mejor que al revés.|síntomas|vínculos|recuerdos",
      "Para empezar a separar qué fue antes hay que medir más de una ___.|vez|persona|variable",
      "El estudio de Solomon et al. no tuvo ninguna medida anterior a la ___.|guerra|liberación|consulta",
      "Un retraimiento que empieza tras una agresión puede ser un síntoma reciente y ___.|tratable|heredado|permanente",
      "En Aloni et al. (2020), la ansiedad de apego del exprisionero se asociaba a la inseguridad de sus hijos a través del ___.|TEPT|divorcio|cautiverio"
    ],
    tf: [
      "Un estudio que mide apego y TEPT el mismo día basta para saber cuál de los dos apareció antes.|F|Es un diseño transversal. Para acercarse a la dirección hay que medir más de una vez.",
      "Que una variable prediga mejor a otra no equivale a que la cause.|V",
      "Bachem et al. (2019) hallaron que la inseguridad de todos los exprisioneros aumentaba con el tiempo.|F|No hubo una trayectoria única: en unos era estable, en otros disminuía y en otros la evitación subía y bajaba.",
      "El recuerdo que una persona tiene de su pasado puede teñirse de su estado de ánimo actual.|V"
    ],
    q: [
      "Tras un atraco, Fermín dice que «siempre ha sido evitativo». Su hermana cuenta que era muy sociable hasta entonces. ¿Qué hipótesis cobra fuerza?|Que el retraimiento sea un síntoma reciente|Que el retraimiento venga de su infancia lejana|Que el retraimiento le proteja del trauma|Comparar el antes y el después, con el testimonio de alguien cercano, ayuda a distinguir rasgo y síntoma.",
      "¿Qué recorrido se asoció al cautiverio, la humillación, la soledad y el TEPT en Bachem et al. (2019)?|Una evitación que subía y luego bajaba|Una inseguridad estable desde el inicio|Una inseguridad que disminuía sin cesar|No hubo una trayectoria única. En otros participantes la inseguridad se mantenía estable o disminuía.",
      "¿Qué limita la generalización de los datos de Solomon et al. (2008)?|La muestra era de hombres militares|El seguimiento duró pocos meses|Faltaba un grupo de veteranos de control|Eran hombres, militares y cautivos. Sí hubo veteranos de control y un seguimiento de muchos años.",
      "Un estudio transversal asocia inseguridad y TEPT. ¿Qué explicación queda abierta?|Cualquiera de las direcciones o un tercer factor|Solo que la inseguridad aumente la vulnerabilidad|Solo que los síntomas aumenten la inseguridad|Con una sola medida caben la inseguridad previa, el efecto del trauma o un factor que aumente las dos cosas."
    ],
    inc: [
      "Sobre la dirección entre apego y TEPT|Está resuelta: el apego previo determina los síntomas|Se propone un ciclo en el que cada uno agrava al otro|El apego adulto puede cambiar décadas después del trauma|Sigue en debate. En exprisioneros, los síntomas predijeron el apego mejor que al revés."
    ],
    seq: [],
    cls: [] },
  { t: "Maltrato infantil y TEPT complejo",
    tip: "El maltrato infantil se asocia a más ansiedad y evitación adultas, con un tamaño entre pequeño y moderado (Li et al., 2026): no permite deducir una infancia ni un estilo. El TEPT complejo es un diagnóstico de la CIE-11, no del DSM-5-TR, y suma síntomas de TEPT y alteraciones de la autoorganización. «Trauma de apego» no es un diagnóstico, y no hay pruebas de que haya que reparar el apego antes de tratar el TEPT.",
    v: [
      "TEPT=Trastorno con reexperimentación, evitación y sensación de amenaza actual",
      "TEPT complejo=Diagnóstico de la CIE-11 que el DSM-5-TR no recoge como propio",
      "Alteraciones de la autoorganización=Dificultad con las emociones, imagen negativa de uno mismo y problemas de relación",
      "«Trauma de apego»=Expresión divulgativa sin valor diagnóstico, de significado cambiante",
      "Trauma interpersonal temprano=Expresión descriptiva preferible, aunque aún mejor es contar los hechos",
      "Li et al. (2026)=Metaanálisis que relacionó maltrato en la infancia e inseguridad adulta",
      "Karatzias et al. (2022)=Relacionaron los patrones de apego con cada bloque de síntomas en 331 pacientes",
      "Markowitz et al. (2015)=Compararon terapia interpersonal, exposición prolongada y relajación"
    ],
    g: [
      "El TEPT complejo figura como diagnóstico propio en ___.|la CIE-11|el DSM-5-TR|la AAI",
      "En Li et al. (2026), la relación con el apego era algo más fuerte para el maltrato ___.|emocional|físico|sexual",
      "En Karatzias et al. (2022), el patrón ___ se asoció a los dos bloques de síntomas del TEPT complejo.|distanciante|temeroso|preocupado",
      "En Markowitz et al. (2015), la terapia ___ trabajaba las relaciones actuales.|interpersonal|de exposición|de relajación",
      "En lugar de «trauma de apego», lo mejor es describir los ___.|hechos|estilos|rasgos"
    ],
    tf: [
      "Muchas personas que sufrieron maltrato en la infancia no tienen un apego inseguro.|V",
      "Los datos obligan a reparar el apego antes de empezar una terapia centrada en el trauma.|F|No hay pruebas que lo exijan, y retrasar sin motivo las terapias centradas en el trauma tiene un coste.",
      "En Markowitz et al. (2015), la terapia interpersonal superó de forma significativa a la exposición prolongada.|F|Las diferencias entre las terapias no fueron significativas. Además, es un solo ensayo.",
      "Los resultados de Karatzias et al. y de Woodhouse et al. sobre los patrones no coinciden del todo.|V"
    ],
    q: [
      "Tras puntuar alto en ansiedad de apego, a Julia le dicen que «seguro que la maltrataron de pequeña». ¿Qué error hay?|Deducir una infancia de un cuestionario|Confundir la ansiedad con la evitación|Usar un cuestionario en una persona adulta|La relación es entre pequeña y moderada, y muchas personas inseguras no fueron maltratadas.",
      "Un paciente presenta reexperimentación, evitación y amenaza actual, y además se ve como alguien despreciable, no regula sus emociones y evita los vínculos. ¿Qué diagnóstico se valora?|TEPT complejo, según la CIE-11|TEPT complejo, según el DSM-5-TR|Trauma de apego, según la CIE-11|Suma síntomas de TEPT y alteraciones de la autoorganización. El DSM-5-TR no lo recoge como diagnóstico propio.",
      "¿Con qué se asociaron los patrones seguro y temeroso en Karatzias et al. (2022)?|Con las alteraciones de la autoorganización|Con los síntomas nucleares de TEPT de la CIE-11|Con ninguno de los dos bloques|No se asociaron a los síntomas nucleares de TEPT. El preocupado no se asoció a ningún bloque.",
      "¿Qué sugiere, con cautela, el ensayo de Markowitz et al. (2015)?|Trabajar los vínculos actuales puede ayudar|La exposición prolongada debería abandonarse|La relajación es la opción más eficaz|Es un solo ensayo sin diferencias significativas y no cambia lo que recomiendan las guías."
    ],
    inc: [
      "Sobre el maltrato infantil y el apego adulto|Una correlación de 0,23 equivale a un 23 % de afectados|El maltrato se asocia a más ansiedad y a más evitación adultas|Hay personas inseguras que nunca fueron maltratadas|Una correlación no es un porcentaje de casos: indica una relación entre pequeña y moderada."
    ],
    seq: [],
    cls: [
      "Bloques del TEPT complejo|Síntomas de TEPT: reexperimentación; evitación; amenaza actual|Alteraciones de la autoorganización: mala regulación emocional; visión muy negativa de uno mismo; problemas en las relaciones"
    ] },
  { t: "El TEPT dentro de la pareja",
    tip: "Los síntomas de TEPT se asocian al malestar de pareja y a la agresión ejercida (Taft et al., 2011), pero la mayoría de las personas con TEPT no es violenta, y el TEPT no disculpa la violencia. La pareja puede mantener la evitación al acomodarse a ella. La terapia conjunta de Monson et al. (2012) redujo el TEPT frente a la lista de espera. No es para parejas con violencia grave, control o miedo.",
    v: [
      "Acomodación de la pareja=Cambios para evitar el malestar del otro que mantienen su evitación",
      "Taft et al. (2011)=Síntesis de 31 estudios sobre TEPT, malestar conyugal y agresión",
      "Monson et al. (2012)=Ensayo con 40 parejas comparado con lista de espera",
      "Terapia conjunta para el TEPT=Formato cognitivo-conductual en el que participan los dos miembros",
      "CAPS=Entrevista de referencia para medir los síntomas postraumáticos",
      "Embotamiento afectivo=Síntoma que la pareja puede confundir con falta de amor",
      "Preguntar por separado=Paso previo para saber si en casa hay miedo, control o agresiones",
      "Interrogar o callar=Bucle de insistir en lo ocurrido o volverlo tabú, que deja solos a los dos"
    ],
    g: [
      "Asumir tareas para que el otro no se angustie puede mantener su ___.|evitación|agresión|exposición",
      "En Monson et al. (2012), la terapia conjunta se comparó con ___.|la lista de espera|la terapia individual|la exposición prolongada",
      "En el ensayo de Monson et al., el efecto más incierto fue el de la ___.|satisfacción|reexperimentación|evitación",
      "Antes de incluir a la pareja en el tratamiento, se pregunta por la violencia a cada uno ___.|por separado|por teléfono|en presencia del otro",
      "La mayoría de las personas con TEPT no es ___.|violenta|evitativa|tratable"
    ],
    tf: [
      "Los síntomas de TEPT se asocian al malestar de pareja.|V",
      "Si una persona con TEPT agrede a su pareja, el trastorno la exime de responsabilidad.|F|El TEPT no disculpa la violencia. Responde quien la ejerce, y la seguridad va primero.",
      "Monson et al. (2012) demostraron que la terapia conjunta supera a la terapia individual para el TEPT.|F|La comparación fue con la lista de espera, no con otro tratamiento, y la muestra era pequeña.",
      "Una sesión informativa con la pareja puede ser útil en un tratamiento individual si el paciente quiere.|V"
    ],
    q: [
      "Desde un accidente, Hugo no conduce. Su mujer lo lleva a todas partes y evita proponer viajes. ¿Qué efecto puede tener?|Alivia hoy y mantiene la evitación|Alivia hoy y acelera la recuperación|Aumenta la angustia de cada día|Es acomodación: reduce el malestar inmediato, pero confirma que el mundo es peligroso.",
      "¿Cómo se interpreta la satisfacción con la relación en Monson et al. (2012), cuyo intervalo iba de 0,04 a 18,83?|Mejora incierta, con un límite cercano a cero|Mejora firme, tan clara como la hallada en el TEPT|Ausencia de mejora, porque incluye el cero|El intervalo no incluye el cero, pero su límite inferior lo roza. El efecto sobre el TEPT es más claro.",
      "Ante una pareja que pide terapia conjunta por el TEPT de él, ella cuenta a solas que le tiene miedo. ¿Qué procede?|Cambiar el plan y valorar el riesgo|Seguir el plan y tratar antes el TEPT|Seguir el plan y hablarlo entre los tres|Este formato no es para parejas con violencia grave, control o miedo. La seguridad va primero.",
      "«Ya no me toca», dice el marido de una paciente con TEPT. ¿Qué bucle puede estar en juego?|Interpretar un síntoma como rechazo|Acomodarse a la evitación de la paciente|Convertir lo ocurrido en un tabú|Puede significar que no soporta que se le acerquen por detrás, no que haya dejado de querer."
    ],
    inc: [
      "Sobre el TEPT y la agresión en la pareja|La correlación hallada indica que casi todos agreden|Presentar como peligrosos a los afectados aumenta el estigma|La seguridad va primero si existe violencia|Una correlación en un grupo no describe a cada uno de sus miembros: la mayoría no es violenta."
    ],
    seq: [],
    cls: [] }
] }
);

// SAIMAP Psicología · Apego adulto · Unidades 13–16
window.COURSE.units.push(
{ n: 13, t: "Disociación, defensas y sistema nervioso", cap: 5, pir: "alta", mods: [
  { t: "Apego desorganizado y disociación",
    tip: "Si quien debe calmar es también quien asusta, el niño vive un «miedo sin solución». Liotti propuso que esa situación favorece la vulnerabilidad a disociar, y los estudios prospectivos encuentran una asociación. Sigue siendo una hipótesis: predecir en un grupo no permite reconstruir la infancia de una persona concreta.",
    v: [
      "Disociación=Interrupción de la integración normal de memoria, conciencia, identidad o percepción",
      "Apego desorganizado=Patrón infantil de conductas contradictorias o desorientadas ante el cuidador",
      "Miedo sin solución=Quien debe calmar al niño es a la vez refugio y fuente de amenaza",
      "Giovanni Liotti=Propuso que la desorganización infantil favorece una vulnerabilidad a disociar",
      "Estudio prospectivo=Diseño que observa al niño y espera años para ver qué ocurre",
      "Línea de Minnesota=Origen común de los trabajos de Ogawa y de Carlson",
      "Dutra et al. (2009)=Destacaron la falta de respuesta materna observada en la infancia",
      "Granqvist et al. (2017)=Advirtieron de cuatro malos usos de la desorganización infantil"
    ],
    g: [
      "Según Hesse y Main, el niño asustado por quien debe calmarlo vive un miedo sin ___.|solución|recuerdo|objeto",
      "La propuesta de Liotti sobre desorganización y disociación sigue siendo una ___.|hipótesis|evidencia|réplica",
      "En adultos, los datos que relacionan la disociación con la ansiedad y la evitación de apego son ___.|mixtos|nulos|sólidos",
      "La medida de la desorganización infantil se validó para comparar ___.|grupos|individuos|terapias",
      "Además de lo terrible que ocurrió, en la disociación parece importar lo que ___.|faltó|se negó|se olvidó"
    ],
    tf: [
      "En Byun et al. (2016), la interacción alterada entre el joven y su progenitor explicaba en parte la relación entre abuso y disociación.|V",
      "Los estudios de Ogawa y de Carlson son dos réplicas independientes que se confirman entre sí.|F|Proceden de la misma línea de investigación, la de Minnesota, y no deben contarse como réplicas independientes.",
      "En Ogawa et al. (1997), predijeron la disociación tanto el trauma como los patrones evitativo y desorganizado.|V",
      "Si un adulto disocia, puede deducirse que de niño tuvo un apego desorganizado.|F|Predecir en un grupo no permite reconstruir el pasado de una persona concreta."
    ],
    q: [
      "Iker, de 31 años, «se va» en las discusiones con su novio y luego no recuerda parte de lo dicho. ¿Qué haría un profesional prudente?|Evaluar la disociación y sus posibles causas|Informarle de su apego desorganizado infantil|Centrarse en los recuerdos con sus cuidadores|Se evalúan la disociación, el sueño, el consumo, el pánico, las causas neurológicas y un posible miedo actual. La infancia es una hipótesis más.",
      "En Dutra et al. (2009), ¿qué tipo de trauma añadió predicción de la disociación?|Solo el abuso verbal|Solo el abuso físico|Ningún tipo de abuso|Lo principal fue la falta de respuesta de la madre. De los traumas, solo el abuso verbal añadió predicción.",
      "Un informe afirma que la desorganización de un niño prueba que sufre maltrato. ¿Qué objeción harían Granqvist et al. (2017)?|Que no es una señal segura de maltrato|Que solo lo prueba si se mantiene estable|Que es un rasgo fijo propio de cada niño|Leerla como señal segura de maltrato es uno de los malos usos. Tampoco es un rasgo fijo ni una prueba individual.",
      "¿Qué límite tiene el estudio de Dutra et al. (2009)?|La muestra era bastante pequeña|La infancia se midió de memoria|El seguimiento duró pocos meses|Fueron 56 participantes de familias con bajos ingresos. El diseño era prospectivo, con seguimiento hasta los 19 años."
    ],
    inc: [
      "Sobre el apego desorganizado y la disociación|Son dos nombres para el mismo fenómeno|Su relación se ha estudiado a lo largo de años|En adultos se asocian de forma consistente|Están asociados, pero no son lo mismo y ninguno de los dos revela al otro."
    ],
    seq: [],
    cls: [
      "Qué predijo la disociación en cada estudio|Ogawa et al. (1997): inicio y cronicidad del trauma; patrón evitativo; patrón desorganizado|Dutra et al. (2009): falta de respuesta materna; abuso verbal"
    ] },
  { t: "Defensas: de Freud a la observación",
    tip: "Un mecanismo de defensa es una operación en gran parte automática que protege de algo difícil de soportar. Anna Freud ordenó las defensas, Vaillant las agrupó según su madurez y Perry permitió puntuarlas con las escalas DMRS. No las confundas con el afrontamiento, que es deliberado, ni la supresión, voluntaria y madura, con la represión, que es inconsciente.",
    v: [
      "Mecanismo de defensa=Operación mental, en gran parte automática, que protege de afectos o ideas difíciles",
      "Afrontamiento=Esfuerzo deliberado para manejar una situación",
      "Regulación emocional=Proceso amplio que abarca tanto lo automático como lo deliberado",
      "Anna Freud=Sistematizó en 1936 lo que su padre había descrito de forma dispersa",
      "George Vaillant=Propuso una jerarquía según el grado de adaptación",
      "DMRS=Escalas de Perry con las que observadores entrenados puntúan una entrevista",
      "Supresión=Apartar algo de la mente a propósito, recurso considerado maduro",
      "Represión=Dejar algo fuera de la conciencia sin saber que se hace"
    ],
    g: [
      "En la jerarquía de Vaillant, el paso al acto es una defensa ___.|inmadura|madura|voluntaria",
      "Las escalas DMRS permiten puntuar las defensas a partir de una ___.|entrevista|encuesta|autobiografía",
      "Frente a la represión, la supresión es una operación ___.|voluntaria|inconsciente|inmadura",
      "Ante una defensa ligada al vínculo, primero se pregunta de qué ___ a la persona.|protegía|privaba|culpaba",
      "Si toda discrepancia del paciente se llama defensa, la interpretación se vuelve ___.|irrefutable|comprobable|provisional"
    ],
    tf: [
      "El humor y la sublimación se sitúan en el extremo maduro de la jerarquía de Vaillant.|V",
      "Babl et al. (2020) demostraron que cambiar las defensas cura la depresión.|F|Hallaron una asociación. También puede ocurrir que, al mejorar el ánimo, uno se defienda mejor.",
      "La supresión es inconsciente, mientras que la represión es voluntaria.|F|Es al revés: la supresión es voluntaria y madura, y la represión es inconsciente.",
      "Complacer, controlar o cuidar en exceso forman un lenguaje clínico útil, no una clasificación validada.|V"
    ],
    q: [
      "Antes de un examen, Candela decide apartar una discusión con su madre y retomarla por la tarde. ¿Qué defensa ilustra?|Supresión|Represión|Proyección|Aparta el problema a propósito y piensa volver a él. En la represión no habría decisión ni conciencia de hacerlo.",
      "¿Qué aportó Christopher Perry al estudio de las defensas?|Unas escalas para observadores|Una jerarquía según la madurez|La primera sistematización teórica|Con las DMRS, las defensas pasaron a ser medibles, al menos en parte. La jerarquía es de Vaillant y la sistematización, de Anna Freud.",
      "Una mujer da la razón en todo a su pareja porque teme su reacción. ¿Cómo debe entenderse?|Se protege ahora y hay que atender su seguridad|Repite una defensa infantil que debe flexibilizar|Emplea una defensa madura que conviene reforzar|Ante un miedo actual no se trabaja la defensa, sino la seguridad. La responsabilidad es de quien atemoriza.",
      "¿Qué distingue al afrontamiento del mecanismo de defensa?|Es un esfuerzo deliberado|Es siempre más saludable|Es ajeno a la regulación|La defensa es sobre todo automática. Ninguno es sano o patológico por definición, y los dos forman parte de la regulación."
    ],
    inc: [
      "Sobre el uso clínico de las defensas|Toda discrepancia del paciente es una defensa|Preguntar de qué protegían reduce la vergüenza|Ser ordenado puede ser una simple preferencia|Discrepar puede ser, sencillamente, tener razón. Llamarlo siempre defensa sirve para no escuchar."
    ],
    seq: [
      "Evolución del estudio de las defensas|Sigmund Freud usa el concepto de forma dispersa>Anna Freud lo sistematiza>Vaillant propone una jerarquía>Perry crea escalas de observación"
    ],
    cls: [
      "Jerarquía de Vaillant|Defensas maduras: humor; sublimación; supresión|Defensas inmaduras: proyección; paso al acto"
    ] },
  { t: "Partes: la metáfora y sus límites",
    tip: "Hablar de «una parte de mí» reduce la vergüenza, da matices y crea distancia. Es una metáfora útil, no una anatomía: no demuestra que la mente contenga personajes separados. Conviene distinguir la metáfora cotidiana, el modelo clínico y el diagnóstico, y mantener siempre la responsabilidad en la persona completa.",
    v: [
      "Lenguaje de partes=Metáfora para nombrar estados y conflictos internos",
      "IFS=Sistemas de la familia interna, llevados a un ensayo pequeño en grupo y en línea",
      "Disociación estructural=Teoría que separa lo volcado en la vida diaria de lo anclado en el trauma",
      "Metáfora cotidiana=Plano que no necesita ensayos, porque es un modo de hablar",
      "Modelo clínico=Plano terapéutico cuyo apoyo es todavía escaso y preliminar",
      "Diagnóstico=Plano con criterios formales, que exige una evaluación especializada",
      "Dar consistencia=Riesgo de convertir en personajes lo que era una forma de expresarse",
      "Volver a integrar=Cerrar con preguntas dirigidas a la persona en su conjunto"
    ],
    g: [
      "Que el lenguaje de partes ayude no demuestra que la mente contenga ___ separados.|personajes|inconscientes|impulsos",
      "La teoría de la disociación estructural ha influido mucho, pero tiene poca comprobación ___.|directa|teórica|didáctica",
      "El ensayo de Joss et al. (2026) mostró que la IFS en grupo y en línea es ___.|viable|superior|ineficaz",
      "Observar un estado como «una parte» crea ___ y ayuda a no quedar arrastrado por él.|distancia|confusión|dependencia",
      "El terapeuta sigue las ___ del paciente y no introduce partes que él no ha mencionado.|palabras|defensas|carencias"
    ],
    tf: [
      "Decir «una parte de mí se enfurece» puede pesar menos que decir «soy un monstruo».|V",
      "Si quien agrede actuó desde su «niño herido», la responsabilidad recae en esa parte.|F|La historia ayuda a entender y a orientar la terapia, pero la responsabilidad es de la persona completa.",
      "Hablar de una parte ilusionada y otra asustada indica un trastorno de identidad disociativo.|F|Es una metáfora cotidiana. El diagnóstico tiene criterios formales y requiere una evaluación especializada.",
      "Si hay lagunas de memoria u objetos que no se reconocen, la metáfora no basta y hay que evaluar la disociación.|V"
    ],
    q: [
      "Unai cuenta que una parte de él quiere mudarse con su novio y otra ya hace las maletas. ¿Qué conviene hacer?|Explorar qué teme esa segunda parte|Preguntar nombre y edad a cada parte|Derivarlo por un trastorno disociativo|La metáfora sirve para explorar el conflicto y volver a la persona completa. No pide tratar personajes ni indica un trastorno.",
      "¿En qué personas es mayor el riesgo de dar consistencia a las partes?|En las más sugestionables|En las más independientes|En las menos angustiadas|El riesgo crece en personas sugestionables, muy angustiadas o deseosas de agradar.",
      "¿Qué permite afirmar el ensayo de Joss et al. (2026) sobre la IFS?|Que el formato se puede llevar a cabo|Que supera a los tratamientos probados|Que la mente está compuesta de partes|Mostró viabilidad con 60 participantes. Es un resultado preliminar y no prueba superioridad ni la existencia de partes.",
      "Tras gritar a su compañera, un paciente dice: «No fui yo, fue mi parte herida». ¿Qué respuesta es adecuada?|Entender la reacción sin restarle responsabilidad|Trabajar con esa parte como única responsable|Pedir a la compañera que sepa comprender a esa parte|«Una parte de ti gritó» no debe significar «no fuiste tú». Comprender una historia no traslada la responsabilidad."
    ],
    inc: [
      "Sobre el lenguaje de partes|Demuestra que la mente está dividida|Ayuda a reconocer deseos opuestos|Invita a la curiosidad, no al combate|Es una metáfora útil para nombrar estados y conflictos. Su utilidad no prueba que existan entidades separadas."
    ],
    seq: [],
    cls: [
      "Los tres planos de las partes|Metáfora cotidiana: modo de hablar; no necesita ensayos|Modelo clínico: sistemas de la familia interna; disociación estructural|Diagnóstico: trastorno de identidad disociativo; criterios formales"
    ] },
  { t: "Teoría polivagal a examen",
    tip: "La teoría polivagal de Porges propone una jerarquía de estados autónomos y la noción de neurocepción. Grossman et al. (2026) consideran insostenibles sus premisas, y Porges responde que critican una versión reconstruida. No debe enseñarse como un hecho probado. La fisiología básica del simpático y el parasimpático no se discute, y en consulta es mejor describir lo que se ve que etiquetarlo.",
    v: [
      "Neurocepción=Según Porges, detección no consciente de seguridad o de peligro",
      "Rama ventral=En la teoría polivagal, vía ligada a la seguridad y a la conexión social",
      "Rama dorsal=En la teoría polivagal, vía más antigua ligada a la inmovilización",
      "División simpática=Parte del sistema nervioso autónomo que moviliza recursos",
      "División parasimpática=Parte del sistema nervioso autónomo que favorece la recuperación y la digestión",
      "Nervio vago=Es la vía parasimpática principal",
      "Arritmia sinusal respiratoria=Variación del ritmo cardiaco al tomar y soltar el aire",
      "Ventana de tolerancia=Esquema didáctico del margen de activación en el que se puede pensar y sentir"
    ],
    g: [
      "Una de las objeciones es que la arritmia sinusal respiratoria no mide de forma ___ el tono vagal.|directa|indirecta|parcial",
      "Las divisiones simpática y parasimpática actúan de forma continua y ___.|combinada|alternante|excluyente",
      "Porges responde que sus críticos discuten una versión ___ de su teoría.|reconstruida|desactualizada|divulgativa",
      "La ventana de tolerancia de Siegel es un esquema ___.|didáctico|diagnóstico|fisiológico",
      "Para Grossman et al. (2026), los elementos psicológicos útiles proceden sobre todo de literatura ___.|anterior|polivagal|posterior"
    ],
    tf: [
      "La acción básica del simpático y el parasimpático es fisiología estándar y no está en discusión.|V",
      "Está demostrado que el núcleo motor dorsal causa la inmovilidad en humanos.|F|No está demostrado. Es una de las tres objeciones principales de Grossman et al. (2026).",
      "Se puede cuidar el tono de voz y orientar al presente sin recurrir a la teoría polivagal.|V",
      "Grossman et al. (2026) concluyen que sentirse seguro no influye en la calma.|F|Critican las premisas neurofisiológicas y evolutivas, no la utilidad de la seguridad, conocida desde antes."
    ],
    q: [
      "En sesión, Martina se queda inmóvil y tarda en contestar. ¿Qué es preferible decirle?|«Te veo muy quieta, ¿qué estás notando?»|«Has entrado en un estado dorsal vagal»|«Tu cuerpo está reviviendo algo de la infancia»|Describir y preguntar deja abiertas todas las opciones. Las otras frases presentan una interpretación como si fuera un dato.",
      "¿Qué objetan los críticos al relato evolutivo de la teoría polivagal?|La anatomía comparada no lo apoya|Los mamíferos carecen de nervio vago|La rama ventral es la única que existe|La anatomía comparada no apoya la secuencia de una rama antigua y otra propia de los mamíferos tal como se cuenta.",
      "¿Cómo se encuentra el debate polivagal en 2026?|Abierto, con críticas y réplica|Cerrado, con las premisas probadas|Cerrado, con la teoría retirada|Grossman et al. consideran insostenibles las premisas y Porges replica. La discusión sigue abierta.",
      "Un paciente pregunta por qué se le acelera el corazón al asustarse. ¿Qué explicación es fisiología estándar?|La división simpática moviliza recursos|La neurocepción desconecta la rama ventral|La rama dorsal antigua toma el control|La división simpática moviliza recursos. Las otras dos respuestas son interpretaciones polivagales discutidas."
    ],
    inc: [
      "Sobre la teoría polivagal en la formación|Conviene enseñarla como un hecho probado|«Estás en dorsal» es una interpretación|Un silencio puede deberse a que hay cansancio|Con objeciones de este calibre, lo prudente es no presentarla como un hecho probado."
    ],
    seq: [],
    cls: [
      "Fisiología y teoría|Fisiología estándar: división simpática; división parasimpática; acción combinada|Propuesta polivagal: neurocepción; jerarquía de estados; colapso dorsal"
    ] }
] },
{ n: 14, t: "PARCUVE y los modelos integradores", cap: 5, pir: "baja", mods: [
  { t: "Qué propone PARCUVE",
    tip: "PARCUVE es un modelo clínico integrador de Manuel Hernández Pacheco. Según el autor, la sigla reúne pánico, ansiedad, rabia, culpa y vergüenza. Propone que unas pocas emociones, aprendidas sobre todo en los primeros vínculos, están en la base de muchos problemas, y que los síntomas fueron estrategias útiles. Sirve como mapa para conversar, y sus caminos deben leerse como hipótesis clínicas.",
    v: [
      "PARCUVE=Sigla de pánico, ansiedad, rabia, culpa y vergüenza",
      "Manuel Hernández Pacheco=Psicólogo y biólogo, autor de «Apego y psicopatología»",
      "Modelo integrador=Propuesta que combina teorías y técnicas de varias tradiciones clínicas",
      "Soledad=En el libro práctico, emoción entendida como necesidad de conexión",
      "Síntoma=Para el modelo, estrategia que sirvió para manejar emociones y ya no sirve",
      "Primeros vínculos=Lugar donde, según el modelo, se aprenden sobre todo las emociones de base",
      "Triángulo del trauma=Gráfico propio del autor sobre los pilares de su trabajo terapéutico",
      "Mapa para conversar=Virtud real de un modelo claro, que no garantiza que sea cierto"
    ],
    g: [
      "En la sigla PARCUVE, la primera letra corresponde al ___.|pánico|perdón|pudor",
      "PARCUVE une apego, memoria, disociación y trabajo corporal, por lo que es un modelo ___.|integrador|conductual|psicométrico",
      "Que la culpa conduzca al perfeccionismo debe leerse como una ___ clínica del modelo.|hipótesis|ley|prueba",
      "El modelo sustituye el «¿qué me pasa?» por un «¿para qué me ___ esto?».|sirvió|dañó|ocurrió",
      "Si de una misma emoción pueden salir conductas opuestas, la propuesta es difícil de ___.|refutar|recordar|divulgar"
    ],
    tf: [
      "En el libro práctico del autor se trabajan la soledad, el miedo, la rabia, la culpa y la vergüenza.|V",
      "El modelo propone que cada problema psicológico tiene una emoción de base exclusiva.|F|Propone que unas pocas emociones están en la base de muchos problemas distintos.",
      "Todo perfeccionismo procede de una culpa antigua.|F|Una persona puede ser perfeccionista sin que haya una culpa antigua detrás. Es una hipótesis clínica, no una ley.",
      "Según el modelo, la terapia combina el alivio del síntoma actual con el acceso a memorias emocionales tempranas.|V"
    ],
    q: [
      "Bruno trabaja hasta la madrugada y se siente culpable al descansar. ¿Cuál sería un buen uso del modelo?|Explorar la culpa y también su situación laboral|Atribuir el exceso de trabajo a una culpa infantil|Descartar una depresión, porque la culpa lo explica|Un buen uso mantiene otras explicaciones sobre la mesa, como una plantilla insuficiente, un jefe exigente o una depresión.",
      "¿Qué ventaja del modelo puede atraer a los profesionales?|Ofrece un vocabulario común|Acumula varios ensayos favorables|Evita formular hipótesis|Ordena un material disperso y da un vocabulario común a paciente y terapeuta. Eso no equivale a tener ensayos.",
      "¿Adónde debe acudir quien quiera citar el modelo con detalle?|A los libros de su autor|A las webs divulgativas|A los triángulos de Malan|Algunas webs dan listas que no coinciden del todo, y los triángulos de Malan son de otra tradición.",
      "¿Cómo entiende PARCUVE los síntomas?|Como estrategias que fueron útiles|Como restos de una lesión cerebral|Como señales seguras de maltrato|Para el modelo, en su momento sirvieron para manejar emociones y han dejado de servir."
    ],
    inc: [
      "Sobre PARCUVE|Las webs divulgativas dan siempre la misma lista|El modelo toma elementos de la teoría del yo|Su autor presenta además un gráfico propio del trauma|Algunas webs dan listas que no coinciden del todo. Para el detalle hay que ir a los libros del autor."
    ],
    seq: [],
    cls: [] },
  { t: "Triángulos en psicoterapia",
    tip: "Malan reunió dos triángulos de tradición psicodinámica. El del conflicto une defensa, ansiedad y sentimiento o impulso. El de las personas une terapeuta, relaciones actuales y pasado. El triángulo dramático de Karpman viene del análisis transaccional y no debe usarse si hay violencia. Ninguno de ellos es el gráfico de PARCUVE, y todos sirven para formular preguntas, no para demostrar respuestas.",
    v: [
      "Triángulo del conflicto=Defensa, ansiedad y sentimiento o impulso",
      "Triángulo de las personas=Terapeuta, relaciones actuales y pasado",
      "Triángulo dramático=Perseguidor, salvador y víctima",
      "David Malan=Reunió los dos esquemas clásicos en la terapia dinámica breve",
      "Análisis transaccional=Tradición de la que procede el esquema de Karpman",
      "Ansiedad=Lo que despierta un sentimiento amenazante en el esquema de Malan",
      "Defensa=Lo que suele verse cuando alguien evita notar un sentimiento",
      "Terapeuta=Vértice que permite observar el patrón en directo"
    ],
    g: [
      "Los esquemas del conflicto y de las personas proceden de la tradición ___.|psicodinámica|transaccional|conductual",
      "En el triángulo del conflicto, el resultado visible suele ser la ___.|defensa|ansiedad|tristeza",
      "En una situación de maltrato, el responsable es quien ___ la violencia.|ejerce|sufre|presencia",
      "Entre los triángulos de Malan y la teoría del apego hay una relación por ___.|analogía|filiación|identidad",
      "Los vértices «perseguidor, salvador y víctima» forman el triángulo ___.|dramático|del conflicto|de las personas"
    ],
    tf: [
      "El triángulo dramático puede dar juego para hablar de discusiones cotidianas entre iguales.|V",
      "Los vértices del triángulo del conflicto son el terapeuta, las relaciones actuales y el pasado.|F|Esos son los del triángulo de las personas. El del conflicto une defensa, ansiedad y sentimiento o impulso.",
      "El «triángulo del trauma» de PARCUVE es otro nombre de los triángulos de Malan.|F|Es un gráfico propio de su autor. Los de Malan son más antiguos y de otra tradición.",
      "Una precaución con el triángulo de las personas es no reducir todo a la infancia.|V"
    ],
    q: [
      "Leire bromea sobre su despido mientras retuerce las manos. Según el triángulo del conflicto, ¿qué papel tendría quizá la broma?|El de defensa|El de ansiedad|El de impulso|La broma podría servir para no notar un enfado o una tristeza. Las manos inquietas apuntarían a la ansiedad.",
      "Un terapeuta sugiere que hay enfado, y el paciente explica que está inquieto porque ha aparcado mal. ¿Qué procede?|Dejar estar la hipótesis|Insistir en el enfado oculto|Interpretar esa negativa|Un triángulo sirve para formular preguntas. No debe darse por cierto un sentimiento que el paciente no reconoce.",
      "¿Por qué es peligroso aplicar el triángulo de Karpman al maltrato?|Sugiere que todos participan por igual|Obliga a investigar la infancia de ambos|Señala al agresor como único responsable|Presenta la violencia como un juego de papeles y puede culpar a la víctima. La responsabilidad es de quien la ejerce.",
      "Aitor evita quejarse ante su jefa, ante su marido y ante su terapeuta, como hacía en casa de niño. ¿Qué triángulo ordena estos datos?|El de las personas|El del conflicto|El triángulo dramático|El mismo patrón aparece con el terapeuta, en las relaciones actuales y en el pasado."
    ],
    inc: [
      "Sobre los triángulos de Malan|Demuestran el origen infantil del patrón|Ayudan a formular preguntas en la terapia|Proceden de autores como Ezriel y Menninger|Son guías para formular hipótesis. Los datos sobre continuidad aconsejan prudencia al trazar la línea hasta el pasado."
    ],
    seq: [
      "Triángulo del conflicto en marcha|Aparece un sentimiento amenazante>Se despierta la ansiedad>La persona recurre a una defensa"
    ],
    cls: [
      "Vértices de cada triángulo|Del conflicto: defensa; ansiedad; sentimiento o impulso|De las personas: terapeuta; relaciones actuales; pasado|Dramático: perseguidor; salvador; víctima"
    ] },
  { t: "Qué evidencia tiene",
    tip: "En diciembre de 2026 no se habían localizado estudios de resultados de PARCUVE revisados por pares. Eso no demuestra que funcione ni que no funcione. El apoyo a una pieza no se transfiere al conjunto, y citar la neurociencia no prueba que un tratamiento reduzca los síntomas. Un modelo así puede servir para formular el caso, pero la intervención se elige por su evidencia.",
    v: [
      "Estudio de resultados=Investigación que mide si los pacientes mejoran con un tratamiento",
      "Grupo de comparación=Permite separar el efecto del modelo de otras causas de mejoría",
      "Apoyo por piezas=Respaldo de componentes sueltos, que no se transfiere al conjunto",
      "Ausencia de ensayos=Situación que no demuestra eficacia ni ineficacia",
      "Carga de la prueba=Corresponde a quien propone la intervención",
      "Revisión por pares=Examen de otros expertos antes de publicar en una revista científica",
      "Evidencia correlacional=La disponible sobre la relación entre apego y salud mental",
      "Lenguaje para formular=Uso razonable de un modelo todavía sin evaluar, si ayuda"
    ],
    g: [
      "En diciembre de 2026, lo que había sobre PARCUVE eran libros, cursos y ___.|divulgación|ensayos|metaanálisis",
      "Que los pacientes mejoren no basta como prueba si falta un grupo de ___.|comparación|supervisión|discusión",
      "La relación entre apego y salud mental está bien documentada, pero es ___.|correlacional|experimental|anecdótica",
      "Si hay un TEPT, se elige un tratamiento centrado en el ___.|trauma|apego|cuerpo",
      "Al valorar un modelo de autor se evalúan afirmaciones, no ___.|personas|resultados|técnicas"
    ],
    tf: [
      "La falta de estudios de resultados demuestra que PARCUVE es ineficaz.|F|La ausencia de estudios no demuestra ineficacia. Tampoco permite afirmar que funcione.",
      "Un paciente puede mejorar por el paso del tiempo o por haber acudido en su peor momento.|V",
      "El trabajo con sillas tiene ensayos propios, que no bastan para probar un modelo que lo incluya.|V",
      "Para saber si una terapia es eficaz hay que conocer antes su mecanismo cerebral.|F|Muchas terapias eficaces se probaron antes de saber cómo actuaban. Hace falta comparar resultados."
    ],
    q: [
      "Una psicóloga sostiene que PARCUVE funciona porque sus pacientes mejoran. ¿Qué falta para poder afirmarlo?|Un grupo de comparación|Una base neurobiológica|Un mayor número de sesiones|Sin comparación no se puede separar qué parte de la mejoría se debe al modelo y cuál al tiempo o a la relación.",
      "Un modelo combina tres técnicas con ensayos favorables por separado. ¿Qué se deduce?|Que el conjunto está por evaluar|Que el conjunto queda demostrado|Que el conjunto supera a cada una|El apoyo a una pieza no se transfiere al conjunto. Hay que evaluar esa combinación, con su orden y su dosis.",
      "¿Qué elemento del modelo choca con los datos a largo plazo de Opie et al. (2026)?|El peso de los primeros años|El papel de la culpa y la vergüenza|El trabajo con sillas en la sesión|La relación directa entre el apego infantil y el adulto es muy débil o nula, lo que cuestiona ese origen de toda la vida.",
      "Un folleto dice que un tratamiento actúa sobre la amígdala y por eso está probado. ¿Qué objeción es correcta?|Citar el cerebro no prueba que alivie|Las terapias nunca influyen en el cerebro|La amígdala no interviene en la emoción|Mencionar la amígdala no dice nada sobre si el tratamiento reduce los síntomas. Para eso hay que comparar resultados."
    ],
    inc: [
      "Sobre la postura razonable ante un modelo sin ensayos|Dejar la medición para el final de la terapia|Emplearlo como lenguaje para formular el caso|Elegir la intervención por su evidencia|Conviene medir la evolución durante el proceso para darse cuenta pronto si la persona no mejora."
    ],
    seq: [],
    cls: [
      "Situación de cada pieza|Con apoyo propio: papel de la culpa y la vergüenza en el trauma; trabajo con sillas; reescritura en imaginación|Cuestionada: neurofisiología polivagal; primeros años como origen de las estrategias de toda la vida"
    ] },
  { t: "Cómo juzgar un modelo de autor",
    tip: "Siete preguntas ayudan a juzgar un modelo: qué predice, qué lo refutaría, quién lo ha evaluado, frente a qué, si registra abandonos y efectos adversos, si hay una alternativa probada y si se le explica al paciente. No dan una nota de corte: muestran dónde están los huecos. Lo más útil es aplicárselas también al modelo propio.",
    v: [
      "Refutabilidad=Posibilidad de que un resultado demuestre que una teoría se equivoca",
      "Réplica independiente=Repetición de un estudio por un equipo ajeno al creador de la propuesta",
      "Predicción concreta=Afirmación que se puede comprobar, a diferencia de una idea vaga",
      "Lista de espera=Rival más fácil de superar que un tratamiento eficaz",
      "Alternativa probada=Si existe, el modelo nuevo debe justificar por qué ocupar su lugar",
      "Consentimiento informado=Derecho del paciente a saber qué respaldo tiene lo que se le ofrece",
      "Señal de alerta=Dar testimonios en lugar de datos o prometer resultados rápidos",
      "Señal de crédito=Reconocer límites y participar en estudios"
    ],
    g: [
      "Si la mejoría confirma el modelo y el empeoramiento se achaca a resistencias, el modelo es ___.|irrefutable|comprobable|replicable",
      "Superar a una lista de ___ es más fácil que superar a un tratamiento eficaz.|espera|síntomas|técnicas",
      "Los estudios del equipo creador son un comienzo, pero pesa más la réplica ___.|independiente|inmediata|parcial",
      "Que un modelo explique cualquier problema es una señal de ___.|alerta|solidez|madurez",
      "Las siete preguntas no son una puntuación con nota de ___.|corte|clase|ingreso"
    ],
    tf: [
      "«El vínculo influye en el malestar» es una predicción concreta y fácil de comprobar.|F|Es demasiado vaga. Una predicción útil compara, por ejemplo, dos técnicas en personas con alta vergüenza.",
      "Un modelo gana crédito cuando define para quién no está indicado.|V",
      "Las siete preguntas valen también para la propia mirada de apego.|V",
      "Un modelo de autor sin ensayos debe rechazarse sin más examen.|F|Rechazarlos todos sería injusto, porque muchas terapias hoy probadas empezaron así."
    ],
    q: [
      "Nahia, psicóloga, vuelve entusiasmada de un curso sobre un modelo sin ensayos y recibe a un hombre con TEPT. ¿Qué debe hacer primero?|Ofrecer un tratamiento probado o derivar|Aplicar el modelo nuevo y medir los síntomas|Esperar a que se publiquen los ensayos|Existen tratamientos probados para el TEPT. Del modelo puede aprovechar una forma cálida de preguntar, sin venderla como terapia probada.",
      "¿Cuál de estas afirmaciones es una predicción comprobable?|Con alta vergüenza, A mejorará más que B|El vínculo influye en todo el malestar humano|La terapia moviliza emociones profundas|Compara dos técnicas en un grupo definido, de modo que el resultado puede desmentirla. Las otras son demasiado vagas.",
      "Un autor responde a las críticas con «no lo has entendido» y ofrece otro curso de pago. ¿Cómo se interpreta?|Como una señal de alerta|Como una réplica científica|Como un límite reconocido|Es una de las señales que deberían encender la alerta, igual que los testimonios en lugar de datos.",
      "Un ensayo solo compara un modelo nuevo con una lista de espera. ¿Qué queda sin saber?|Si iguala a un tratamiento eficaz|Si mejora más que no hacer nada|Si sus autores aplican la técnica|Superar a una lista de espera es más fácil. Falta compararlo con un tratamiento que ya funcione."
    ],
    inc: [
      "Sobre cómo juzgar un modelo de autor|Bastan los estudios del equipo que lo creó|Hay que saber frente a qué se ha comparado|Conviene registrar abandonos y daños|Los estudios del equipo creador son un comienzo, pero la réplica independiente pesa más."
    ],
    seq: [],
    cls: [
      "Señales al valorar un modelo|De alerta: explica cualquier problema; ofrece testimonios en lugar de datos; sugiere abandonar otros tratamientos|De crédito: reconoce límites; define para quién no está indicado; participa en estudios"
    ] }
] },
{ n: 15, t: "Técnicas expresivas, de partes y con defensas", cap: 6, pir: "media", mods: [
  { t: "Proyectivo no es lo mismo que expresivo",
    tip: "El uso proyectivo busca algo oculto y exige un indicador válido y fiable. El uso expresivo ayuda a contar, y el significado lo pone el paciente. Lilienfeld et al. (2000) hallaron apoyo solo para unos pocos índices del Rorschach y del TAT. Ningún indicador proyectivo ha mostrado, de forma replicada, que sirva para detectar abuso sexual.",
    v: [
      "Uso proyectivo=Interpretar una producción ambigua como signo de contenidos ocultos",
      "Uso expresivo=Emplear dibujos, cartas u objetos para contar y ordenar la experiencia",
      "Efecto cajón=Tendencia a no publicar los estudios sin resultados, que infla la validez aparente",
      "Lilienfeld et al. (2000)=Revisaron las técnicas proyectivas más conocidas",
      "Rorschach y TAT=Pruebas proyectivas con apoyo para unos pocos índices",
      "Dibujo de figura humana=Técnica proyectiva con menos respaldo aún que las láminas clásicas",
      "Pregunta sugerente=Parece empática, pero ya contiene la respuesta",
      "Informe correcto=Recoge lo que la persona contó, sin presentar suposiciones como hallazgos"
    ],
    g: [
      "En el uso expresivo, el significado del dibujo lo pone ___.|el paciente|el terapeuta|el manual",
      "El efecto cajón ___ la impresión de validez de las técnicas proyectivas.|infla|reduce|corrige",
      "En el uso proyectivo, el profesional interpreta la producción con un ___.|código|relato|objetivo",
      "«Cuéntame qué hay aquí» es una consigna propia del uso ___.|expresivo|proyectivo|diagnóstico",
      "Una persona que aprendió a ___ tenderá a aceptar la interpretación que se le ofrece.|complacer|discrepar|desconfiar"
    ],
    tf: [
      "Tomar un dibujo como prueba puede llevar a descartar un maltrato real porque «sale normal».|V",
      "Unas manos ausentes en un dibujo son un indicador validado de abuso sexual.|F|Ningún indicador proyectivo ha mostrado, de forma replicada, que sirva para detectar abuso sexual.",
      "El uso expresivo exige demostrar que cada indicador gráfico es válido y fiable.|F|Eso se exige al uso proyectivo. Del expresivo hay que mostrar que ayuda y no hace daño.",
      "La revisión de Lilienfeld et al. (2000) halló menos apoyo para los dibujos de figura humana que para el Rorschach y el TAT.|V"
    ],
    q: [
      "Una paciente dibuja a su familia y se deja fuera. ¿Qué intervención respeta el uso expresivo?|«Cuéntame qué hay en el dibujo»|«¿Te sentías invisible en tu casa?»|«Esto suele indicar baja autoestima»|En el uso expresivo se describe y se pregunta sin interpretar ausencias. Las otras opciones ya aportan un significado.",
      "¿Qué frase puede figurar en un informe clínico?|«Situó lejos a su padre y dijo que lo veía poco»|«El dibujo revela un conflicto con el padre»|«La distancia dibujada confirma el abandono paterno»|Recoge un relato. Las otras dos presentan una suposición como si fuera un hallazgo.",
      "¿Por qué es mala pregunta «¿te has dibujado tan pequeña porque te sentías indefensa?»?|Porque ya contiene la respuesta|Porque exige un código validado|Porque aborda un tema doloroso|Parece empática, pero sugiere el significado. Una persona que quiere agradar tenderá a aceptarla.",
      "¿Qué dos daños puede causar usar un dibujo como prueba de abuso?|Acusar en falso o pasar por alto un caso|Inflar la validez o reducir la fiabilidad|Cansar al niño o alargar la evaluación|Puede acusar a alguien inocente o descartar un maltrato real porque el dibujo parece normal."
    ],
    inc: [
      "Sobre las técnicas proyectivas|Su sentido clínico basta para darlas por válidas|Unos pocos índices del Rorschach tienen apoyo|Los estudios sin resultados tienden a no publicarse|Es la trampa típica: que un indicador gráfico «tenga sentido clínico» no lo hace válido."
    ],
    seq: [],
    cls: [
      "Dos usos de la misma hoja|Uso proyectivo: descubrir algo oculto; el profesional pone el significado; exige indicadores válidos|Uso expresivo: ayudar a contar; la persona pone el significado; exige que ayude sin dañar"
    ] },
  { t: "Cartas, dibujos y objetos",
    tip: "Los recursos expresivos dan un soporte externo cuando hablar cuesta. Lo terapéutico es el marco: objetivo, tiempo, señales para parar, cierre y destino del material. Su base empírica es prometedora e insuficiente. Ninguna técnica expresiva sirve para «recuperar» recuerdos, y el cuidado es mayor si puede haber un proceso judicial.",
    v: [
      "Línea de vida=Ordena sucesos y relaciones, también las buenas",
      "Mapa de vínculos=Muestra a quién se acude y para qué en el presente",
      "Carta que no se envía=Pone palabras a lo que quedó sin decir",
      "Dibujo de la emoción=Ayuda a nombrar algo difuso y a ver cómo cambia",
      "Figuras u objetos=Representan distancias y alianzas en la familia, vistas desde hoy",
      "Yo más joven=Diálogo para practicar la mirada compasiva, salvo si hay desorientación",
      "Arteterapia=Disciplina con formación propia, distinta de usar un dibujo en una sesión",
      "Marco=Objetivo, tiempo, señales para parar, cierre y destino del material"
    ],
    g: [
      "La base empírica de las terapias creativas en trauma es prometedora e ___.|insuficiente|indiscutible|inexistente",
      "Ninguna técnica expresiva sirve para ___ recuerdos olvidados.|recuperar|comentar|ordenar",
      "En Schouten et al. (2015), hubo mejoría significativa en la ___ de los seis estudios controlados.|mitad|totalidad|minoría",
      "Al proponer una carta para decir lo que quedó pendiente, conviene acordar antes que no se ___.|envía|guarda|comenta",
      "La línea de vida no debe convertirse en un inventario de ___.|traumas|logros|amistades"
    ],
    tf: [
      "Empezar una carta emotiva a diez minutos del final de la sesión es una mala idea.|V",
      "El mapa de vínculos permite diagnosticar el estilo de apego de una persona.|F|Describe a quién se acude y para qué en el presente. No diagnostica un estilo.",
      "Si puede haber un proceso judicial, conviene coordinarse antes con los profesionales que intervienen.|V",
      "Las figuras que coloca un paciente muestran lo que ocurrió en su familia.|F|Representan su visión de hoy, no lo que ocurrió."
    ],
    q: [
      "Al hacer su mapa de vínculos, Gael duda dónde colocar a su madre. ¿Qué hace la terapeuta?|Preguntarle por esa duda|Interpretar la distancia elegida|Buscar un recuerdo olvidado|No hay nada que descifrar. Preguntar por la duda puede abrir una conversación, y el significado lo pone él.",
      "Una persona no ha relatado ningún hecho, pero teme que «algo pasara». ¿Qué consigna debe evitarse?|«Dibuja lo que te hicieron»|«Dibuja cómo te sientes hoy»|«Dibuja a quién acudes ahora»|Insinúa que hay algo escondido. Una imagen elaborada en un contexto de confianza puede acabar viviéndose como un recuerdo.",
      "¿En qué situación es mejor esperar antes de usar un recurso expresivo?|Cuando hay un consumo activo|Cuando la emoción es confusa|Cuando la vergüenza frena el relato|La confusión y la vergüenza son motivos para usarlo. Un consumo activo, una crisis o una amenaza actual aconsejan esperar.",
      "¿Qué hace terapéutico a un recurso expresivo?|El marco en que se usa|La calidad de los dibujos|El código de lectura|Lo terapéutico no es el papel, sino el marco: objetivo, tiempo, señales para parar, cierre y destino del material."
    ],
    inc: [
      "Sobre los recursos expresivos|Usar un dibujo en sesión ya es hacer arteterapia|Dan un soporte que se puede mirar, mover y guardar|Se evitan si no hay tiempo para cerrar bien|La arteterapia es una disciplina con formación propia. Un dibujo suelto en una sesión no lo es."
    ],
    seq: [],
    cls: [] },
  { t: "Sillas y reescritura en imaginación",
    tip: "Las técnicas experienciales buscan que la emoción aparezca en sesión en dosis tolerable. La reescritura en imaginación supera a los controles pasivos, y no se han hallado diferencias con otras terapias activas, lo que no demuestra que sean equivalentes. No se sabe cuánto aportan las sillas por sí solas, y los datos de la IFS son preliminares. La abreacción intensa en una sola sesión no se recomienda.",
    v: [
      "Técnicas experienciales=Buscan que la emoción aparezca en sesión, en una dosis tolerable",
      "Reescritura en imaginación=Evocar una escena conocida y darle otro desarrollo para cambiar su significado",
      "Silla vacía=Se habla a alguien ausente sobre un asunto pendiente",
      "Dos sillas=Dialogan dos posturas internas, como la que critica y la criticada",
      "Kip et al. (2023)=Metaanálisis que comparó la reescritura con controles y terapias activas",
      "Ottingerová et al. (2025)=Revisión de ensayos sobre el trabajo con sillas",
      "Christensen et al. (2013)=Ensayo de una sesión única con abreacción intensa",
      "IFS=Terapia de partes cuyo ensayo más reciente mostró buena viabilidad"
    ],
    g: [
      "La reescritura en imaginación no pretende cambiar los hechos, sino su ___.|significado|orden temporal|veracidad",
      "El trabajo con sillas procede de la tradición ___.|gestáltica|conductual|sistémica",
      "La reescritura en imaginación superó a los controles ___.|pasivos|activos|clínicos",
      "Los tamaños del efecto del trabajo con sillas forman un rango muy ___ según la medida.|amplio|estrecho|estable",
      "Revivir algo con la máxima intensidad no equivale a ___.|elaborarlo|recordarlo|sufrirlo"
    ],
    tf: [
      "La reescritura en imaginación parte de un recuerdo doloroso que la persona ya conoce.|V",
      "No hallar diferencias entre la reescritura y el EMDR demuestra que son equivalentes.|F|No hallar diferencias no prueba equivalencia. Es compatible con que ayude, pero nada más.",
      "La IFS ha demostrado superar a los tratamientos probados para el trauma.|F|Su ensayo más reciente indica que el formato es viable. No muestra que supere a otros tratamientos.",
      "En casi todos los ensayos, la silla formaba parte de una terapia más amplia.|V"
    ],
    q: [
      "Con su terapeuta, Adrián evoca una escena dolorosa que recuerda bien e imagina que un adulto protector lo atiende. ¿Qué técnica es?|Reescritura en imaginación|Exposición al recuerdo real|Diálogo con la silla vacía|Se da otro desarrollo a la escena para cambiar su significado. La aplica un profesional formado.",
      "En sesión, Aitana alterna entre la voz que la critica y la que recibe la crítica. ¿Qué técnica es?|Dos sillas|Silla vacía|Línea de vida|En las dos sillas dialogan posturas internas. La silla vacía se dirige a una persona ausente.",
      "¿Qué debilita las conclusiones de Christensen et al. (2013)?|Pocos casos y el equipo creador|Muchos casos y ninguna mejoría clínica|Pocos casos y ningún control|Fueron 30 personas, frente a placebo, y comunicaron mejoría. El estudio lo hizo el equipo que creó la técnica.",
      "¿Por qué no se sabe cuánto aportan las sillas por sí solas?|Porque van dentro de terapias amplias|Porque ningún ensayo halló efectos|Porque solo se han probado en la depresión|Casi siempre la silla formaba parte de una terapia más amplia, de modo que su efecto no se puede aislar."
    ],
    inc: [
      "Sobre la reescritura en imaginación|Es un ejercicio pensado para hacer en casa|Se ha comparado de forma directa con el EMDR|Es la experiencial con mejor apoyo|La aplica un profesional formado. No es un ejercicio para casa."
    ],
    seq: [],
    cls: [
      "Semáforo de técnicas|Verde: reescritura en imaginación|Ámbar: trabajo con sillas; arteterapia; sistemas de la familia interna|Rojo: interpretar dibujos como prueba; buscar recuerdos olvidados; abreacción intensa en una sesión"
    ] },
  { t: "Trabajar con una defensa sin derribarla",
    tip: "Quien pierde de golpe su única protección no queda libre, sino expuesto. La meta es que la persona tenga más opciones, y por eso se busca primero la función de la defensa y después su coste. Si protege de un peligro actual, no se flexibiliza: se valora el riesgo. Ante señales disociativas se orienta al presente, se baja la intensidad y, si hace falta, se para.",
    v: [
      "Función de una defensa=Aquello de lo que protegió o protege a la persona",
      "Coste actual=Cansancio o rencor que hoy provoca la forma de protegerse",
      "Nombrar sin juzgar=Describir una conducta, no un defecto",
      "Meta del trabajo=Que la persona tenga más opciones, sin quitarle la que tenía",
      "Probar poco=Ensayar algo distinto en dosis pequeña y con permiso",
      "Orientar al presente=Atender a dónde estamos, qué día es y qué se ve en la sala",
      "Señales disociativas=Mirada perdida, respuestas que se retrasan o sensación de irrealidad",
      "Relación terapéutica=Lugar de ensayo con riesgo bajo, donde se habla de lo que ocurre"
    ],
    g: [
      "Quien pierde de golpe su única protección no queda libre, sino ___.|expuesto|aliviado|integrado",
      "Los seis pasos para trabajar con una defensa son una propuesta ___.|didáctica|validada|diagnóstica",
      "Que alguien complazca a su jefa, pero no a su hermano, indica que la defensa depende del ___.|contexto|carácter|diagnóstico",
      "Ante señales de desconexión, la intensidad del tema se ___.|reduce|mantiene|aumenta",
      "Llamar «resistencia» a cualquier desacuerdo protege al ___.|terapeuta|paciente|vínculo"
    ],
    tf: [
      "Tras una desconexión en sesión, conviene hablar después de lo ocurrido, sin dramatismo.|V",
      "La meta del trabajo con una defensa es eliminarla cuanto antes.|F|La meta es que la persona tenga más opciones, no que se quede sin la que tenía.",
      "Si el paciente se desconecta, conviene profundizar porque la emoción está a punto de salir.|F|No se profundiza: se orienta al presente, se baja la intensidad y, si hace falta, se para.",
      "La hipótesis de una defensa se contrasta con la persona y se abandona si no encaja.|V"
    ],
    q: [
      "Una mujer calla en casa porque teme la reacción de su marido. ¿Qué se hace primero?|Valorar el riesgo actual|Ensayar respuestas asertivas|Buscar el origen infantil|El silencio puede estar protegiéndola ahora. Flexibilizarlo sin valorar la seguridad podría ponerla en peligro.",
      "Durante la sesión, Hugo pierde el hilo y dice que todo le parece irreal. ¿Qué procede?|Orientarlo al presente y bajar la intensidad|Explicarle que ha entrado en colapso dorsal|Interpretar que evita hablar de lo importante|Ante señales disociativas no se profundiza ni se etiqueta. Si hace falta, se para y después se habla de lo ocurrido.",
      "Carla asiente enseguida a todo lo que propone su terapeuta. ¿Qué frase nombra la defensa sin juzgar?|«Noto que dices que sí muy deprisa»|«Eres demasiado sumisa con la gente»|«Te da miedo que yo te rechace»|Describe una conducta observable. Las otras señalan un defecto o dan por cierta una interpretación.",
      "Un paciente presenta lagunas de memoria frecuentes y cambios bruscos de identidad. ¿Qué hace falta?|Una evaluación especializada|Una exposición más intensa|Una interpretación de su defensa|Esos signos superan el trabajo habitual con defensas y requieren una evaluación especializada."
    ],
    inc: [
      "Sobre el trabajo con defensas|Todo silencio en sesión es una defensa|Un paciente que discrepa puede tener razón|Una defensa puede proteger de algo actual|Quien calla puede estar pensando. La hipótesis se propone y se contrasta con la persona."
    ],
    seq: [
      "Seis pasos para trabajar con una defensa|Nombrarla sin juzgar>Buscar su función>Ver cuándo aparece>Medir su coste hoy>Pedir permiso y probar poco>Revisar qué pasó"
    ],
    cls: [] }
] },
{ n: 16, t: "Terapia con mirada de apego", cap: 6, pir: "media", mods: [
  { t: "El terapeuta como base segura",
    tip: "La mirada de apego no es una terapia concreta, sino una forma de entender la relación y ajustar el tratamiento. El terapeuta puede ser una base segura por analogía, sin sustituir a los padres. El apego del paciente se asocia a la alianza, pero poco: una evitación o una ansiedad altas no la condenan. Resolver las rupturas se asocia a mejores resultados.",
    v: [
      "Mirada de apego=Forma de entender la relación y ajustar el tratamiento, no una terapia concreta",
      "Base segura=Permite explorar porque se sabe que hay adónde volver",
      "Alianza terapéutica=Acuerdo en metas y tareas, junto con el vínculo de trabajo",
      "Apego al terapeuta=Medida que recoge lo que sucede en esa relación concreta",
      "Ruptura abierta=Tropiezo que se expresa con enfado o queja",
      "Ruptura silenciosa=El paciente asiente, se distancia y deja de venir",
      "Reparación=Advertir el tropiezo, preguntar cómo se vivió y reconocer la parte propia",
      "Supervisión=Espacio para revisar cómo influye la historia del propio terapeuta"
    ],
    g: [
      "La asociación entre el apego del paciente y la alianza terapéutica es de tamaño ___.|pequeño|moderado|grande",
      "La idea del terapeuta como base segura es una ___ útil, con límites.|analogía|técnica|prueba",
      "En Marín-Cavestany et al. (2025), la ansiedad del terapeuta se asoció a peor alianza solo si la valoraba el propio ___.|terapeuta|paciente|supervisor",
      "Resolver las rupturas de la alianza se ___ a mejores resultados.|asocia|opone|limita",
      "La relación terapéutica es profesional, ___ y con final.|asimétrica|igualitaria|familiar"
    ],
    tf: [
      "El apego al propio terapeuta se asocia al proceso y al resultado algo más que el apego general a la alianza.|V",
      "Una evitación alta impide formar una alianza de trabajo.|F|Las asociaciones son pequeñas. Una evitación o una ansiedad altas no condenan la alianza.",
      "En una ruptura silenciosa, el paciente expresa su malestar con quejas directas.|F|Eso describe una ruptura abierta. En la silenciosa, asiente, se distancia y deja de venir.",
      "Comprobar que un conflicto puede hablarse es una experiencia nueva para quien espera ser abandonado.|V"
    ],
    q: [
      "Tras una sesión en la que el terapeuta miró dos veces el reloj, Samuel llega distante. ¿Qué frase ayuda a reparar?|«Miré el reloj y entiendo que te molestara»|«Quizá ves en mí a un padre ausente»|«Fue un error imperdonable, estoy desolado»|Reconoce lo ocurrido sin interpretar la infancia ni disculparse en exceso.",
      "¿Qué lugar ocupa la mirada de apego en un tratamiento?|Ajusta la terapia que corresponda|Sustituye a la terapia principal|Precede siempre a las demás terapias|No es una terapia concreta ni un paso previo. Ayuda a entender la relación y a ajustar el tratamiento.",
      "El apego seguro al terapeuta se asocia a mejor resultado. ¿Qué cautela exige este dato?|Quizá quien mejora se siente más seguro|Quizá la seguridad del paciente es innata|Quizá el terapeuta eligió a sus pacientes|Es una correlación y la dirección puede ser la inversa: la mejoría podría aumentar la seguridad con quien atiende.",
      "Un terapeuta anticipa que con un paciente de alta evitación «no habrá vínculo». ¿Qué riesgo corre?|Que su profecía se cumpla sola|Que el paciente dependa mucho de él|Que la alianza sea excesiva|Los datos no apoyan ese pronóstico, y esperarlo puede contribuir a que ocurra."
    ],
    inc: [
      "Sobre el terapeuta como base segura|Ocupa el lugar de una madre o un padre|Facilita acercarse a lo que más asusta|Se apoya en una idea de Bowlby|El terapeuta no es una madre ni un padre sustitutos. La relación es profesional, asimétrica y con final."
    ],
    seq: [],
    cls: [
      "Tipos de ruptura de la alianza|Abierta: enfado; queja|Silenciosa: asentir y distanciarse; dejar de venir"
    ] },
  { t: "Ajustar la distancia",
    tip: "En Mallinckrodt et al. (2015), los pacientes con alta evitación percibían al terapeuta demasiado cerca, y los de alta ansiedad, demasiado lejos. La propuesta es empezar a una distancia tolerable y moverse poco a poco hacia la zona que permite aprender algo distinto. La muestra es pequeña: sirve para formular hipótesis, no para fijar normas.",
    v: [
      "Distancia terapéutica=Cercanía e implicación del profesional tal como las percibe el paciente",
      "Demasiado cerca=Así percibían al terapeuta los pacientes con alta evitación",
      "Demasiado lejos=Así percibían al terapeuta los pacientes con alta ansiedad",
      "Primer tiempo=Empezar de un modo tolerable para que la persona se quede",
      "Segundo tiempo=Moverse poco a poco hacia la zona que permite aprender algo distinto",
      "Previsibilidad=Lo que más ayuda si la ansiedad y la evitación son altas a la vez",
      "Límites explícitos=Horario, contacto entre sesiones y urgencias aclarados desde el principio",
      "Terapias coercitivas=Sujetar a menores por la fuerza o simular un renacimiento, con daños graves"
    ],
    g: [
      "Con alta ansiedad se sugiere empezar con más estructura y favorecer la ___.|autonomía|dependencia|vigilancia",
      "Con alta evitación se sugiere empezar con más ___ y acercarse poco a poco.|espacio|control|contacto",
      "A las personas con alta evitación les ayuda un apoyo práctico alto y ___.|claro|ambiguo|insistente",
      "El estudio de Mallinckrodt et al. (2015) sirve para formular ___.|hipótesis|normas|diagnósticos",
      "Quedarse solo en el primer tiempo con quien evita produce una terapia ___ y distante.|intelectual|confrontativa|directiva"
    ],
    tf: [
      "Una misma persona puede pedir distancia al hablar de su padre y cercanía al hablar de una ruptura.|V",
      "Los pacientes con alta evitación tendían a percibir al terapeuta demasiado lejos.|F|Es al revés: lo percibían demasiado cerca. Demasiado lejos lo percibían los de alta ansiedad.",
      "Las terapias que sujetan a menores por la fuerza son una aplicación de la teoría del apego.|F|No tienen nada que ver con ella y han causado daños graves. El nombre no garantiza el contenido.",
      "Un límite claro y constante da más seguridad que una disponibilidad que un día se ofrece y otro se retira.|V"
    ],
    q: [
      "Darío habla solo de hechos y falta tras una sesión intensa. ¿Qué suele ayudar al inicio?|Metas concretas y ritmo pactado|Llamadas frecuentes entre sesiones|Más intensidad emocional desde el inicio|Son indicios de alta evitación. Se empieza con espacio y claridad, y se avanza poco a poco hacia nombrar emociones.",
      "Noelia pide confirmación constante y vive mal las vacaciones de su terapeuta. ¿Hacia dónde conviene avanzar?|A tolerar la espera y confiar en su criterio|A recibir una respuesta cada vez que la pida|A reducir al mínimo la relación terapéutica|Con alta ansiedad se empieza con estructura y se avanza hacia la autonomía. Calmar siempre no hace crecer.",
      "¿Qué riesgo corre el terapeuta ante un paciente con alta ansiedad de apego?|Rescatar o retirarse por cansancio|Aburrirse o insistir más de la cuenta|Intelectualizar o evitar las emociones|Aburrirse o insistir demasiado es el riesgo descrito ante la alta evitación.",
      "¿Qué implica ser una base segura respecto al contacto entre sesiones?|Fijar reglas claras desde el inicio|Ofrecer una disponibilidad total|Prohibir cualquier tipo de comunicación|Los límites forman parte del cuidado. Una base segura no es una disponibilidad total."
    ],
    inc: [
      "Sobre la distancia terapéutica|Respetar el espacio equivale a desentenderse|La misma conducta puede acoger o agobiar|Las tendencias descritas no son tipos de paciente|Respetar el espacio no significa desentenderse: un apoyo práctico alto y claro reduce el malestar con alta evitación."
    ],
    seq: [],
    cls: [
      "Qué suele ayudar al inicio|Con evitación alta: metas concretas; ritmo pactado; explicar el porqué|Con ansiedad alta: horario estable; avisar de los cambios; reglas claras de contacto"
    ] },
  { t: "Tratamientos con ensayos",
    tip: "Hay ensayos de la TFE para parejas, la mentalización y la terapia centrada en la transferencia en el trastorno límite, y la terapia interpersonal en el TEPT. La TFE no ha demostrado superar a la terapia conductual de pareja. Ninguno prueba que haya que «reparar el apego» antes: primero va el tratamiento eficaz para el problema principal.",
    v: [
      "TFE para parejas=Trabaja el ciclo de insistir y retirarse, y el miedo que hay debajo",
      "Mentalización=Entender la conducta propia y ajena a partir de intenciones o emociones",
      "Terapia interpersonal=Vía sin exposición que se ensayó en personas con TEPT",
      "Centrada en la transferencia=Terapia del trastorno límite con la que aumentó la seguridad en la AAI",
      "Rathgeber et al. (2019)=Metaanálisis sobre las terapias de pareja",
      "Bateman y Fonagy (2009)=Ensayo con menos intentos de suicidio y hospitalizaciones",
      "Taylor et al. (2015)=Revisión en la que la ansiedad de apego baja durante la terapia",
      "Levy et al. (2018)=Asociaron llegar a terapia con más seguridad a un mejor resultado"
    ],
    g: [
      "Rathgeber et al. (2019) no hallaron diferencias significativas entre la TFE y la terapia ___ de pareja.|conductual|sistémica|psicodinámica",
      "La terapia basada en la mentalización se ensayó en el trastorno ___.|límite|bipolar|obsesivo",
      "En Taylor et al. (2015), los datos sobre el cambio de la ___ no son claros.|evitación|ansiedad|satisfacción",
      "La puntuación en un cuestionario de apego puede mejorar solo porque la persona tiene mejor ___.|ánimo|memoria|pareja",
      "A los 12 meses solo había datos de la terapia conductual de pareja, y la mejoría no se ___.|mantenía|medía|buscaba"
    ],
    tf: [
      "En el ensayo de Bateman y Fonagy (2009) mejoraron los dos grupos, y más el de mentalización.|V",
      "En Rathgeber et al. (2019), el efecto conjunto de la terapia de pareja era mayor a los seis meses que al terminar.|F|Era menor: g = 0,60 al terminar y 0,44 a los seis meses, con posible sesgo de publicación.",
      "En Levy et al. (2006), la terapia centrada en la transferencia redujo el trauma no resuelto.|F|Aumentó la seguridad en la AAI, pero no hubo cambios en el trauma no resuelto.",
      "Llegar a terapia con menos seguridad de apego no justifica posponer el tratamiento.|V"
    ],
    q: [
      "Elena tiene un TEPT y alta ansiedad de apego. ¿Qué plan es más adecuado?|Tratar el TEPT y cuidar la relación a la vez|Trabajar el apego antes de empezar con el TEPT|Tratar el TEPT sin atender a la relación|No hay pruebas de que haya que reparar antes el apego, y posponer un tratamiento eficaz tiene un coste.",
      "¿Qué puede afirmarse de la TFE para parejas?|Mejora la satisfacción a corto plazo|Supera a la terapia conductual de pareja|Mantiene sus efectos a los doce meses|No está demostrado que supere a la conductual, y a los 12 meses no había datos de la TFE.",
      "Una pareja pide terapia. Uno vigila el móvil y el dinero del otro, que confiesa tenerle miedo. ¿Qué procede?|Valorar el riesgo y no hacer terapia conjunta|Empezar una TFE para tratar el ciclo de la pareja|Enseñar a los dos a discutir con más calma|Con control y miedo no se recomienda la terapia de pareja. La prioridad es la seguridad de quien sufre el control.",
      "¿Qué cautela exige afirmar que la terapia cambia el apego?|Faltan ensayos controlados|Faltan cuestionarios de apego|Faltan pacientes con ansiedad|Hay indicios de cambio, pero faltan ensayos controlados y un cuestionario puede mejorar solo por el ánimo."
    ],
    inc: [
      "Sobre los tratamientos relacionados con el apego|Prueban que hay que reparar antes el apego|La TFE se inspira en la teoría del apego|No todos comparten la misma teoría de base|Ninguno demuestra que haya que reparar el apego para mejorar. Primero va el tratamiento eficaz del problema principal."
    ],
    seq: [],
    cls: [
      "Problema en que se ensayó cada terapia|Trastorno límite: basada en la mentalización; centrada en la transferencia|TEPT: terapia interpersonal|Malestar de pareja: focalizada en la emoción; conductual de pareja"
    ] },
  { t: "Plan, medida y cierre",
    tip: "El plan sigue cinco preguntas en orden, y la primera es si hay peligro. El eje es el tratamiento probado para el problema principal, y el apego lo afina. Medir protege de creer que todo va bien y de rendirse demasiado pronto. El cierre también es una separación: se anuncia, se habla y deja condiciones claras para volver.",
    v: [
      "Primera pregunta=Si hay violencia, riesgo suicida o menores desprotegidos",
      "Eje del plan=Tratamiento probado para el problema principal",
      "ECR-S=Medida breve de apego que se pasa al principio y al final",
      "PCL-5=Cuestionario que se añade si hay TEPT",
      "Escala de alianza=Se pasa cada pocas sesiones, y un descenso invita a preguntar",
      "Cierre planificado=Final anunciado y hablado, con condiciones para volver",
      "Meta de la terapia=Que la persona tenga a quién acudir y sepa hacerlo",
      "Práctica honesta=Separar lo que se sabe de lo que se supone"
    ],
    g: [
      "La primera pregunta del plan es si hay ___.|peligro|alianza|motivación",
      "El apego no sustituye al tratamiento, sino que lo ___.|afina|retrasa|precede",
      "El cierre de la terapia es también una ___.|separación|recaída|derivación",
      "Un descenso en la escala de alianza es una invitación a ___.|preguntar|terminar|derivar",
      "La mejoría se comprueba con ___ acordados, no solo con impresiones.|indicadores|silencios|diagnósticos"
    ],
    tf: [
      "Medir protege tanto de creer que todo va bien como de rendirse demasiado pronto.|V",
      "La meta de la terapia es que la persona deje de necesitar a los demás.|F|La meta es que tenga a quién acudir y sepa hacerlo, sin necesitar siempre al terapeuta.",
      "Al preparar el cierre conviene dar por hecho que será doloroso.|F|Se habla de lo que supone sin darlo por hecho. También puede despertar alivio.",
      "Ante el final de la terapia puede aparecer el impulso de irse antes de la última sesión.|V"
    ],
    q: [
      "Tras un accidente, Marcos tiene un TEPT confirmado y discute con su novio. No hay violencia ni riesgo suicida. ¿Cuál es el eje del plan?|Una terapia centrada en el trauma|Una terapia para reparar el apego|Una terapia de pareja inmediata|El eje es el tratamiento probado para el problema principal. El apego ayuda a afinarlo.",
      "Una paciente teme decepcionar a su terapeuta y responde siempre «voy bien». ¿Qué medida ayuda?|Revisar en cada sesión qué fue difícil|Aceptar su respuesta y espaciar las citas|Decirle que se está resistiendo a mejorar|Prever cómo aparecerá el patrón en la terapia permite acordar una revisión que dé sitio a lo que no va bien.",
      "En sus notas, una terapeuta escribe: «Calla para no sentirse una carga». ¿A qué pregunta de la práctica honesta corresponde?|¿Qué supongo?|¿Qué mido?|¿A quién consulto?|Es una suposición por contrastar. Lo que se sabe sería, por ejemplo, que cumple criterios de TEPT.",
      "¿Qué cambio de la vida cotidiana interesa medir en este enfoque?|Si ha pedido algo a alguien|Si ha recordado más su infancia|Si ha leído más sobre el apego|También interesa a quién ha llamado y si ha podido estar en desacuerdo, además de los síntomas y la alianza."
    ],
    inc: [
      "Sobre el cierre de la terapia|Conviene anunciarlo en la última sesión|Incluye repasar lo que la persona ha logrado|Prevé los momentos difíciles y los apoyos|Se anuncia con tiempo y se le pone fecha, porque también es una separación."
    ],
    seq: [
      "Las cinco preguntas del plan|Comprobar si hay peligro>Identificar el problema con tratamiento probado>Ver qué hace la persona cuando necesita a alguien>Prever cómo aparecerá eso en la terapia>Acordar cómo se sabrá que mejora"
    ],
    cls: [] }
] }
);

SP.register(window.COURSE);
})({});
