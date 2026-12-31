(function(window){
// SAIMAP Psicología · Abuso sexual en la infancia
// Contenido alineado con el temario SAIMAP «Abuso sexual en la infancia: detectar e intervenir» (v1.0, diciembre de 2026).
// Curso de la ruta de especialización en trauma (no es una asignatura del grado). Solo educativo: no capacita para hacer peritajes ni terapia.
window.COURSE = {
  id: "abuso-infantil",
  title: "Abuso sexual en la infancia: detectar e intervenir",
  short: "Abuso infantil",
  area: "Trauma e intervención especializada",
  rutas: { grado: null, pir: null },
  temario: "Abuso-Sexual-en-la-Infancia_SAIMAP.pdf",
  capitulos: [
    { n: 1, t: "Entender el abuso antes de intervenir", from: 1, to: 3 },
    { n: 2, t: "La trama: manipulación, secreto y revelación", from: 4, to: 6 },
    { n: 3, t: "Los primeros pasos: acoger y proteger", from: 7, to: 8 },
    { n: 4, t: "Evaluar con rigor", from: 9, to: 11 },
    { n: 5, t: "Ayudar a recuperarse", from: 12, to: 15 },
    { n: 6, t: "Prevenir y cuidar", from: 16, to: 16 }
  ],
  units: []
};

// SAIMAP Psicología · Abuso infantil · Unidades 01–04
window.COURSE.units.push(
{ n: 1, t: "Qué llamamos abuso sexual infantil", cap: 1, pir: "baja", mods: [
  { t: "Dos claves: asimetría y uso sexual",
    tip: "Hay abuso cuando se unen una asimetría (de edad, poder, conocimiento o dependencia) y el uso sexual del menor. No hacen falta ni la fuerza ni el contacto físico, y que el menor acepte no equivale a que consienta. Las diferencias de edad de Finkelhor son convenciones de investigación, no límites legales, y también puede abusar otro menor.",
    v: [
      "Abuso sexual infantil=Implicar a un menor en actividad sexual que no comprende o a la que no puede consentir",
      "Asimetría=Desigualdad de edad, poder, conocimiento o dependencia entre las partes",
      "Uso sexual=Tratar al menor como medio para el interés sexual de otra persona",
      "OMS (1999)=Origen de la definición más usada en el ámbito profesional",
      "Criterios de Finkelhor=Coerción o una diferencia de edad amplia, para contar casos en los estudios",
      "Convención de investigación=Regla útil para comparar estudios, sin ser frontera natural ni legal",
      "Cuidados corrientes=Bañar, curar o explorar al niño en respuesta a sus propias necesidades",
      "Abuso entre menores=Se valora mirando el poder, la coacción y la distancia en el desarrollo"
    ],
    g: [
      "Con una desigualdad clara de poder, la aceptación del menor no equivale a un ___.|consentimiento|conocimiento|sometimiento",
      "Finkelhor propuso una diferencia de unos ___ años cuando la víctima tenía menos de 13.|5|10|3",
      "Si la víctima tenía entre 13 y 16 años, el criterio de Finkelhor sube a unos ___ años de diferencia.|10|5|16",
      "El criterio del uso sexual separa el abuso de los ___ corrientes.|cuidados|conflictos|castigos",
      "En la crianza de cualquier niño hay ___ sin que haya abuso.|asimetría|coerción|gratificación"
    ],
    tf: [
      "Puede haber abuso sexual aunque el menor haya aceptado y la otra persona sea amable con él.|V",
      "Las diferencias de edad de Finkelhor coinciden con los límites que fija la ley.|F|Son convenciones para comparar estudios y no coinciden con los límites de la ley.",
      "Dos chicos de la misma edad pueden no estar en igualdad si uno aprovecha la discapacidad intelectual del otro.|V",
      "Para la OMS, el elemento que define el abuso es el uso de la violencia.|F|La definición se apoya en que el menor no comprende o no puede consentir, no en la violencia."
    ],
    q: [
      "Una alumna cuenta que su monitor le pide «fotos especiales» y que ella acepta porque es majo. ¿Cómo debe entenderlo la maestra?|Hay asimetría e indicios de uso sexual|Hay asimetría, pero falta contacto físico|Hay uso sexual, pero ella ha consentido|Un adulto con autoridad y un posible uso sexual bastan para actuar. Ni la amabilidad ni la aceptación cambian el análisis.",
      "¿Qué distingue una exploración pediátrica de un abuso?|Que responde a la necesidad del niño|Que la realiza un adulto conocido|Que no existe desigualdad de poder|En la consulta hay asimetría, pero no uso sexual: la exploración atiende al niño, no al interés del adulto.",
      "¿Para qué sirven sobre todo los criterios de edad de Finkelhor?|Para comparar estudios entre sí|Para decidir si hay delito penal|Para descartar abuso entre iguales|Son convenciones que permiten contar casos de forma parecida en distintas investigaciones.",
      "Dos adolescentes de edad y madurez parecidas tienen conducta sexual sin presión. Según las dos claves, ¿qué falta para hablar de abuso?|La asimetría|El contacto|El parentesco|Las dos claves se necesitan. Sin desigualdad ni presión, la conducta puede no ser abuso."
    ],
    inc: [
      "Sobre la definición de abuso sexual infantil|Requiere que quien abusa sea una persona adulta|Requiere una desigualdad entre las dos partes|Puede darse sin fuerza y sin contacto físico|También puede abusar otro menor. Entonces se miran el poder, la coacción y la distancia en el desarrollo."
    ],
    seq: [],
    cls: [
      "Las dos claves del abuso|Asimetría: más edad; más poder; más conocimiento; dependencia|Uso sexual: menor tratado como medio; gratificación de otra persona"
    ] },
  { t: "Muchas formas, no solo el contacto",
    tip: "El abuso se describe con cuatro ejes no excluyentes: contacto, vínculo, medio y beneficio. Clasificar sirve para hacer preguntas útiles de protección, no para construir una escala de sufrimiento. También importan las palabras: se recomienda «imágenes de abuso sexual infantil» y decir que el niño lo contó o lo reveló, no que lo confesó.",
    v: [
      "Abuso sin contacto=Incluye la exhibición, exponer a material sexual o las peticiones en línea",
      "Incesto=Abuso intrafamiliar, también por quien ejerce de padre sin lazo de sangre",
      "Abuso extrafamiliar=Lo comete alguien de fuera de la familia, a menudo una persona conocida",
      "Explotación sexual=Abuso con intercambio o beneficio, en el que el menor sigue siendo víctima",
      "Función parental=Papel que ocupa un padrastro o un conviviente que ejerce de padre",
      "Eje del medio=Distingue si ocurre en persona, en digital o de ambas formas",
      "Eje del beneficio=Mira si hubo intercambio y orienta la sospecha de explotación",
      "Imágenes de abuso=Expresión que se recomienda en lugar de «pornografía infantil»"
    ],
    g: [
      "Decir que el niño «confesó» es inadecuado, porque confiesa quien ha hecho algo ___.|malo|íntimo|secreto",
      "Saber que el abuso es ___ obliga a preguntar dónde dormirá hoy el niño.|intrafamiliar|extrafamiliar|digital",
      "En la explotación sexual, el menor es siempre ___, aunque diga que lo eligió.|víctima|socio|cómplice",
      "El Código Penal español ___ el término «pornografía infantil».|conserva|prohíbe|sustituye",
      "El eje del ___ es el que cambia la dependencia y el plan de protección.|vínculo|contacto|beneficio"
    ],
    tf: [
      "Un mismo caso suele ocupar un lugar en cada uno de los cuatro ejes.|V",
      "El abuso con contacto es siempre más grave que el abuso sin contacto.|F|La gravedad depende de muchos elementos y no se deduce solo de esa distinción.",
      "En clínica, el término incesto se limita al parentesco de sangre.|F|Incluye a quien ejerce una función parental, como un padrastro o un conviviente.",
      "En la explotación sexual puede beneficiarse una tercera persona distinta de quien abusa.|V"
    ],
    q: [
      "En una reunión describen el caso de un chico de 13 años como «una tontería de internet». ¿Qué debería hacer la psicóloga?|Preguntar por el riesgo actual|Esperar a que haya contacto físico|Clasificarlo como un caso leve|Preguntar si la otra persona es adulta, si hay imágenes o amenazas permite ver el riesgo que el término oculta.",
      "Una adolescente sufre abusos de alguien que le da alojamiento a cambio, y ella lo defiende. ¿Cómo se entiende?|Como explotación, y ella es víctima|Como un acuerdo, porque ella lo eligió|Como un abuso de tipo intrafamiliar|El intercambio no convierte al menor en socio de un trato, aunque defienda a quien le explota.",
      "¿Para qué resulta útil clasificar las formas de abuso?|Para plantear preguntas que protejan|Para ordenar los casos por sufrimiento|Para decidir quién necesita ayuda|Los ejes orientan preguntas útiles. No sirven como escala de sufrimiento ni predicen quién estará peor.",
      "¿Qué frase es más adecuada en un informe?|«La niña lo contó a su tutora»|«La niña lo confesó a su tutora»|«La niña tenía una relación con él»|«Confesar» sugiere culpa y «relación» sugiere reciprocidad. Contar o revelar describen lo que hizo la niña."
    ],
    inc: [
      "Sobre las formas del abuso sexual infantil|Los cuatro ejes son casillas excluyentes entre sí|El abuso sin contacto se minimiza con facilidad|El medio digital puede formar parte de uno presencial|Los ejes se combinan: un mismo caso ocupa un lugar en cada uno de ellos."
    ],
    seq: [],
    cls: [
      "Lenguaje del profesional|Se recomienda: lo contó; lo reveló; imágenes de abuso sexual infantil|Conviene evitar: confesó; consintió; tenía una relación; pornografía infantil"
    ] },
  { t: "Juego sexual, conducta problemática y abuso",
    tip: "El juego sexual esperable se da entre niños de edad parecida, es espontáneo y esporádico, no hay presión y cesa al redirigir. Si la conducta insiste, coacciona o es impropia de la edad, conviene evaluar. Una conducta sexual inusual obliga a evaluar, pero no prueba abuso. El CSBI mide conducta sexual, no abuso.",
    v: [
      "Juego sexual esperable=Curiosidad entre iguales, espontánea y sin presión, que cesa al redirigir",
      "Conducta sexual problemática=Conducta insistente, coactiva o impropia de la edad que conviene evaluar",
      "CSBI=Inventario de 38 ítems que responde el cuidador sobre niños de 2 a 12 años",
      "Friedrich et al. (1998)=Hallaron una gama amplia de conductas sexuales en niños sin sospecha de abuso",
      "Respuesta al redirigir=Lo que hace el niño cuando un adulto le propone otra actividad",
      "Conducta sexual inusual=Obliga a evaluar, pero también se asocia a estrés familiar o a violencia",
      "Evaluar a los dos=Medida prudente si hay desigualdad, porque el mayor también puede necesitar ayuda",
      "Describir sin interpretar=Anotar lo observado con palabras concretas, sin sacar conclusiones"
    ],
    g: [
      "El CSBI lo responde el ___.|cuidador|niño|docente",
      "El término «problemática» describe la ___, no al niño.|conducta|familia|intención",
      "El CSBI diferenciaba peor a los niños con abuso de los atendidos en ___.|psiquiatría|pediatría|logopedia",
      "Las conductas sexuales observadas en niños sin sospecha de abuso variaban con ___.|la edad|la clase social|el colegio",
      "Ante una escena que deja dudas, lo primero es ___ con calma.|parar|anotar|interrogar"
    ],
    tf: [
      "La exposición a contenidos sexuales puede asociarse a una conducta sexual inusual en un niño.|V",
      "Una puntuación alta en el CSBI permite afirmar que el niño ha sufrido abuso.|F|El cuestionario mide conducta sexual, que también se altera en niños con otros problemas.",
      "Alarmarse ante cualquier conducta sexual infantil puede restar atención a otros casos que la necesitan.|V",
      "A un niño de 7 años con conducta sexual problemática conviene llamarlo «agresor».|F|Se describe la conducta y no se etiqueta al niño, que también puede necesitar ayuda."
    ],
    q: [
      "Dos niños de 4 años se enseñan el cuerpo entre risas y se van a pintar cuando la educadora lo propone. ¿Qué respuesta basta?|Educar sobre la intimidad|Comunicarlo a la fiscalía|Derivar a los dos a evaluación|Edad similar, espontaneidad y buena respuesta al redirigir corresponden al juego esperable.",
      "Un niño de 9 años busca a solas a uno de 5, le pide que no lo cuente y repite pese a los avisos. ¿Qué procede?|Proteger al pequeño y evaluar a ambos|Castigar al mayor y observar al pequeño|Hablar de la intimidad con toda la clase|Hay diferencia de edad, secreto e insistencia: se pasa al circuito de protección. El mayor también puede necesitar ayuda.",
      "Al descubrir que un niño con conducta sexualizada vio contenidos sexuales, ¿qué error conviene evitar?|Dejar de explorar un posible abuso|Preguntar por el acceso a pantallas|Hablar con la familia de lo observado|Encontrar otra explicación no descarta el abuso. Se puede errar en los dos sentidos.",
      "¿Qué rasgo aconseja evaluar una conducta sexual entre niños?|Que persista pese a los límites|Que surja entre niños conocidos|Que aparezca de forma esporádica|La insistencia ante el límite es propia de la conducta problemática. Lo demás encaja con el juego esperable."
    ],
    inc: [
      "Sobre el CSBI|Valora la credibilidad del relato del niño|Se aplica a niños de entre 2 y 12 años|Recoge la conducta observada por el cuidador|El CSBI mide conducta sexual. No valora relatos ni detecta por sí solo el abuso."
    ],
    seq: [
      "Orden prudente ante una escena que deja dudas|Parar con calma>Describir lo observado sin interpretarlo>Preguntarse por edad, presión, secreto y frecuencia>Hablar con las familias y observar si se repite>Pasar al circuito de protección si hay presión o relato"
    ],
    cls: [
      "Juego y conducta sexual|Juego esperable: edad parecida; espontáneo y esporádico; cesa al redirigir|Conviene evaluar: insiste pese al límite; hay coacción; conocimientos impropios de la edad"
    ] },
  { t: "Las palabras y la ley en España",
    tip: "En España, desde la LO 10/2022, todo acto sexual con un menor de 16 años se considera agresión sexual (artículo 181), con la excepción por proximidad del artículo 183 bis. «Abuso» sigue siendo un término clínico y no indica menor gravedad. En un informe se describen los hechos conocidos y la calificación penal se deja al juzgado. Datos comprobados el 31 de diciembre de 2026.",
    v: [
      "Ley Orgánica 10/2022=Norma española que suprimió el abuso como delito separado",
      "Artículo 181=Precepto penal español sobre la agresión sexual a menores de 16 años",
      "Artículo 183 bis=Excepción penal española por proximidad de edad y de desarrollo o madurez",
      "Artículo 182=Castiga en España hacer que un menor de 16 años presencie actos sexuales",
      "Artículo 183=Castiga en España ciertos contactos por internet con menores de 16 años",
      "Artículo 189=Se ocupa en España del material de abuso, incluidas las «imágenes realistas»",
      "Convenio de Lanzarote=Texto europeo de 2007 para prevenir, proteger y perseguir estos delitos",
      "Dieciséis años=Edad de consentimiento sexual en España"
    ],
    g: [
      "En España, la edad de consentimiento sexual es de ___ años.|16|14|18",
      "La Ley Orgánica ___ retocó después el artículo 181 del Código Penal español.|4/2023|10/2022|8/2021",
      "En un informe, la calificación ___ de los hechos se deja al juzgado.|penal|clínica|social",
      "El Convenio de Lanzarote se elaboró en el marco del ___.|Consejo de Europa|Parlamento Europeo|Defensor del Pueblo",
      "El artículo 183 bis exige proximidad en edad y en desarrollo o ___.|madurez|parentesco|convivencia"
    ],
    tf: [
      "En España, el artículo 183 bis fija una diferencia máxima de dos años entre las dos personas.|F|La ley no fija un número de años: hay que valorar cada caso.",
      "Que un caso se archive no significa por sí mismo que el niño mintiera.|V",
      "Usar el término clínico «abuso» indica que los hechos son menos graves que una agresión.|F|Es el término clínico, social y de la investigación internacional y no indica menor gravedad.",
      "En España, la convivencia, el parentesco o la superioridad pueden agravar la pena.|V"
    ],
    q: [
      "Un trabajador social duda entre escribir «abuso» o «agresión sexual» en su informe. ¿Qué es lo más útil?|Anotar lo que dijo la niña y el riesgo actual|Elegir el tipo penal que mejor encaje|Esperar a que el juzgado califique los hechos|Describir lo dicho, a quién y cuándo, junto con el riesgo, permite proteger ya y calificar después.",
      "En España, ¿qué excluye la aplicación del artículo 183 bis?|El abuso de superioridad|La proximidad de madurez|La cercanía en la edad|La excepción no se aplica si hubo violencia, intimidación o abuso de superioridad o de la vulnerabilidad.",
      "¿Qué muestran en España los artículos 182, 183 y 189?|Que puede haber delito sin contacto|Que el abuso es un delito separado|Que la violencia es imprescindible|Recogen conductas como hacer presenciar actos sexuales, el contacto por internet o el material de abuso.",
      "Una investigación penal sigue abierta y el niño no presenta síntomas. ¿Qué se deduce de ello?|Que ley y clínica no siempre coinciden|Que la denuncia carece de fundamento|Que el daño aparecerá más adelante|Puede haber investigación sin síntomas y daño sin condena. Que esté bien no significa que no ocurriera nada."
    ],
    inc: [
      "Sobre la ley española comprobada el 31 de diciembre de 2026|A partir de los 16 años ya no hay protección penal|Un acto sexual con un menor de 16 es, como regla, agresión|La excepción por proximidad exige valorar cada caso|Cumplir 16 años no deja sin protección frente a la violencia, el abuso de poder o la explotación."
    ],
    seq: [],
    cls: [
      "Función de cada ámbito|Clínica: entender; ayudar|Derecho penal: definir conductas; fijar penas"
    ] }
] },
{ n: 2, t: "Cuánto ocurre, a quién y por parte de quién", cap: 1, pir: "baja", mods: [
  { t: "Las cifras del mundo y por qué bailan",
    tip: "La cifra depende de qué se llama abuso, cómo se pregunta y quién responde. En Stoltenborgh et al. (2011), el autoinforme daba un 12,7 % y los informantes un 0,4 %: lo vivido frente a lo que llegó a conocerse. El problema es frecuente en ambos sexos y las mujeres lo declaran más. Sigue en debate cuántos chicos lo sufren.",
    v: [
      "Prevalencia=Proporción de personas que han vivido un problema en un periodo determinado",
      "Autoinforme=Dato que da la propia persona y que recoge casos que nadie más conoce",
      "Informantes=Terceros, como los profesionales, que solo cuentan lo que llegó a conocerse",
      "Efecto iceberg=Distancia entre los casos que ocurren y los que llegan a conocerse",
      "Metaanálisis=Trabajo que combina los resultados de varios estudios",
      "Modelo estadístico=Estima valores también donde hay pocos datos, como en Cagney et al. (2025)",
      "Stoltenborgh et al. (2011)=Reunieron 217 publicaciones y casi 10 millones de participantes",
      "Barth et al. (2013)=Mostraron que la cifra cambia según el tipo de abuso, en 24 países"
    ],
    g: [
      "En Stoltenborgh et al. (2011), el autoinforme situaba el abuso sexual infantil en el ___.|12,7 %|0,4 %|28,9 %",
      "Cagney et al. (2025) estiman un 14,8 % en ___, con un margen amplio.|hombres|mujeres|adolescentes",
      "Contar solo las formas más graves ___ la cifra de prevalencia.|baja|sube|estabiliza",
      "Preguntar por ___ concretas recoge más respuestas que usar la palabra «abusos».|situaciones|etiquetas|personas",
      "En los tres grandes trabajos internacionales, quienes más lo declaran son las ___.|mujeres|familias|minorías"
    ],
    tf: [
      "El 12,7 % y el 0,4 % de Stoltenborgh et al. (2011) se contradicen, y uno de los dos es falso.|F|El primero recoge lo vivido, y el segundo, lo que llegó a conocerse por otros.",
      "Que un colegio nunca haya tenido un caso conocido no significa que no lo haya.|V",
      "La cifra de Cagney et al. (2025) demuestra que el abuso a los chicos ha aumentado.|F|Usa otro método, y el mismo trabajo apenas encuentra cambios desde 1990.",
      "Pereda et al. (2009a) y Stoltenborgh et al. (2011) son metaanálisis.|V"
    ],
    q: [
      "Para una charla con familias, Lidia encuentra dos cifras, 18 % y 0,4 %. ¿Qué es lo más riguroso?|Explicar qué mide cada una|Usar la más alta para alertar|Calcular la media de las dos|Las dos son válidas: una procede de preguntar a las personas y otra de los casos conocidos por terceros.",
      "¿Qué cambio en una encuesta haría subir la prevalencia?|Incluir las formas sin contacto|Contar solo los hechos graves|Preguntar solo a profesionales|Una definición más amplia sube la cifra. Contar solo lo grave o preguntar a informantes la baja.",
      "¿Qué representa la parte sumergida del iceberg?|Los casos que no llegan a conocerse|Los casos que se archivan sin condena|Los casos que se comunican sin base|La parte visible son los casos que llegan a un servicio, y la mayor parte queda debajo.",
      "¿Qué distingue a Cagney et al. (2025) de los metaanálisis clásicos?|Que es un modelo estadístico|Que es una encuesta directa|Que es un registro policial|Estima valores para 204 países, incluidos los que tienen pocos datos, y sus márgenes son amplios."
    ],
    inc: [
      "Sobre las cifras internacionales de abuso sexual infantil|Afecta a chicas y es excepcional en los chicos|La cifra depende de la definición empleada|El autoinforme supera a los informantes|Es frecuente en los dos sexos, aunque las mujeres lo declaran más."
    ],
    seq: [],
    cls: [
      "Efecto sobre la cifra|Tiende a subirla: incluir formas sin contacto; preguntar por situaciones concretas; preguntar a la propia persona|Tiende a bajarla: contar solo lo más grave; preguntar a informantes"
    ] },
  { t: "Lo que sabemos de España",
    tip: "La encuesta del Defensor del Pueblo (2023) halló un 11,7 % de adultos con abusos antes de los 18 años. La del Ministerio (2025) halló un 28,9 % de jóvenes con alguna violencia sexual, un concepto más amplio. No son comparables y no muestran un aumento. Solo el 47,5 % recibió algún tipo de ayuda.",
    v: [
      "Félix López=Autor, con sus colaboradores, del estudio pionero español de los años noventa",
      "Defensor del Pueblo (2023)=Encuesta a 8.013 adultos, con un 11,7 % de abusos antes de los 18 años",
      "Ministerio de Juventud (2025)=Encuesta a 9.037 jóvenes, con un 28,9 % de violencia sexual",
      "Respuesta múltiple=Pregunta que admite varias respuestas y cuyos porcentajes no suman 100",
      "Violencia sexual=Concepto más amplio que el de abuso, usado en la encuesta de 2025",
      "Pareja=Autor más citado en la encuesta de 2025, que abarca toda la adolescencia",
      "Entorno familiar=Lugar de la violencia más mencionado en 2025, con un 46,6 %",
      "Encuestas comparables=Las que repiten la misma medida con el mismo método"
    ],
    g: [
      "En la encuesta del Ministerio (2025), la cifra pasa del 6,3 % en la infancia al ___ en la adolescencia.|26,0 %|11,7 %|47,5 %",
      "La encuesta de 2025 entrevistó a personas de ___ años.|18 a 30|13 a 17|16 a 65",
      "Según la encuesta de 2025, el ___ de las víctimas recibió algún tipo de ayuda.|47,5 %|28,9 %|66,3 %",
      "El estudio de López situó el abuso alrededor del ___ de las mujeres.|22 %|15 %|32 %",
      "En la encuesta de 2025, el autor más citado fue ___.|la pareja|el padre|un desconocido"
    ],
    tf: [
      "Entre 2023 y 2025, el abuso sexual infantil en España pasó del 11,7 % al 28,9 %.|F|Las encuestas miden conceptos y edades distintos con métodos distintos, así que no se restan.",
      "En la encuesta de 2025, una de cada cuatro víctimas citó a un adulto desconocido.|V",
      "Que la pareja sea el autor más citado en 2025 describe bien lo que ocurre a los niños pequeños.|F|Se explica probablemente porque la encuesta abarca toda la adolescencia.",
      "El 11,7 % del Defensor del Pueblo se refiere a abusos sufridos antes de los 18 años.|V"
    ],
    q: [
      "En un claustro, un profesor afirma que en España se han triplicado los abusos. ¿Qué debe aclarar la orientadora?|Que las encuestas miden cosas distintas|Que la encuesta más antigua es errónea|Que solo han aumentado entre iguales|Cambian el concepto, las edades y la forma de preguntar. Eso no resta gravedad al problema.",
      "¿Por qué los autores citados en 2025 no suman 100 %?|Porque se podía señalar a varios|Porque muchos no respondieron|Porque se excluyó a los hombres|Era una pregunta de respuesta múltiple: cada persona podía señalar a más de un autor.",
      "¿Qué haría falta para afirmar que la violencia sexual ha subido en España?|Repetir la medida con igual método|Reunir encuestas de varias fuentes|Ampliar la definición de violencia|Solo la misma medida con el mismo método permite hablar de una evolución.",
      "¿Qué proporción de encuestados situó el abuso en el ámbito familiar en el estudio del Defensor del Pueblo?|El 3,36 %|El 0,6 %|El 11,7 %|El 0,6 % señalaba a un sacerdote o religioso católico, y el 11,7 % es el total de abusos antes de los 18."
    ],
    inc: [
      "Sobre la encuesta española de 2025|La mayoría de las víctimas recibió alguna ayuda|Halló cifras mayores en la adolescencia|El entorno familiar fue el lugar más citado|Solo el 47,5 % recibió algún tipo de ayuda: más de la mitad se quedó sin ella."
    ],
    seq: [],
    cls: [
      "Encuestas españolas|Defensor del Pueblo (2023): 8.013 entrevistas; adultos de todas las edades; 11,7 %|Ministerio (2025): 9.037 personas; jóvenes de 18 a 30 años; 28,9 %"
    ] },
  { t: "Riesgo no es causa ni culpa",
    tip: "Un factor de riesgo aparece más entre quienes sufren un problema, pero no explica un caso, no predice el siguiente ni señala culpables. En Assink et al. (2019) las asociaciones son pequeñas o moderadas, y la mayor es la de otras victimizaciones. Los factores de riesgo orientan recursos, no acusaciones. La responsabilidad es de quien abusa.",
    v: [
      "Factor de riesgo=Característica asociada a más probabilidad de un problema, sin ser causa ni culpa",
      "Polivictimización=Haber sufrido varias formas distintas de violencia",
      "Assink et al. (2019)=Metaanálisis sobre los factores asociados a sufrir abuso en la infancia",
      "Valor r=Va de 0, ninguna relación, a 1, relación perfecta",
      "Aislamiento familiar=Deja menos ojos alrededor y menos personas a quien pedir ayuda",
      "Jones et al. (2012)=Hallaron más violencia sexual en niños con discapacidad",
      "Error de atribución=Dar por explicado un cambio brusco del niño por su discapacidad",
      "Friedman et al. (2011)=Hallaron más abuso previo en menores de minorías sexuales"
    ],
    g: [
      "En Assink et al. (2019), el factor con mayor asociación son otras ___.|victimizaciones|enfermedades|separaciones",
      "Los valores r de los factores de riesgo del abuso son ___.|pequeños o moderados|moderados o grandes|casi perfectos",
      "El factor más débil de la selección es la familia ___.|no nuclear|aislada|numerosa",
      "En una odds ratio, el valor ___ indica igualdad entre los grupos.|1|0|2,88",
      "Los factores de riesgo sirven para orientar ___, no acusaciones.|recursos|denuncias|condenas"
    ],
    tf: [
      "Muchos niños con varios factores de riesgo nunca sufrirán abuso.|V",
      "Que una madre fuera maltratada en su infancia la convierte en corresponsable del abuso.|F|Ese dato puede indicar que necesita más apoyo. No la hace sospechosa ni responsable.",
      "El dato de Friedman et al. (2011) demuestra que el abuso causa la orientación sexual.|F|Habla de vulnerabilidad y falta de protección, no de una causa de la orientación sexual.",
      "El abuso ocurre en todas las clases sociales, lo que no equivale a decir que el riesgo se reparta por igual.|V"
    ],
    q: [
      "Un equipo quiere puntuar los factores de riesgo de los alumnos y entrevistar a los de más puntos. ¿Qué alternativa es mejor?|Proteger a todos y reforzar apoyos|Entrevistar solo a los más pequeños|Avisar a las familias con más puntos|La puntuación señalaría a muchos sin abuso y daría falsa tranquilidad sobre otros que sí lo sufren.",
      "Un niño con discapacidad cambia de conducta de forma brusca. ¿Qué error conviene evitar?|Atribuir el cambio a su discapacidad|Ofrecerle otro sistema de comunicación|Preguntar quién le presta los cuidados|No hay que dar por explicado un cambio brusco. Conviene explorar y darle medios para comunicarse.",
      "Tener un padrastro en casa se asocia débilmente con el riesgo. ¿Qué se deduce?|Que la estructura familiar explica poco|Que conviene vigilar a los padrastros|Que las familias nucleares protegen|Sospechar de todos los padrastros sería injusto e inútil.",
      "¿Qué aconseja que el factor con mayor asociación sean otras victimizaciones?|Preguntar por más de una violencia|Buscar una causa única del abuso|Predecir qué niño lo sufrirá|La violencia se acumula, por lo que conviene explorar otros malos tratos."
    ],
    inc: [
      "Sobre los factores de riesgo|Permiten predecir qué niño sufrirá abuso|Indican dónde conviene poner más protección|Son asociaciones y no señalan a un culpable|Un factor de riesgo es una asociación de grupo: no predice el caso concreto."
    ],
    seq: [],
    cls: [
      "Qué permite un factor de riesgo|Sí permite: orientar recursos; reforzar apoyos; decidir dónde proteger más|No permite: señalar a un culpable; explicar un caso concreto; predecir el siguiente caso"
    ] },
  { t: "Quién abusa",
    tip: "No existe un perfil que permita reconocer a quien abusa. Suele ser alguien conocido y, a menudo, otro menor. La pedofilia es un interés y el abuso una conducta, así que no son sinónimos. El modelo de las cuatro precondiciones de Finkelhor (1984) señala cuatro puntos donde frenar el abuso, y la tarea corresponde a los adultos.",
    v: [
      "Pedofilia=Interés sexual por niños, que no equivale a la conducta de abusar",
      "Cuatro precondiciones=Modelo de Finkelhor (1984) con pasos previos al abuso y sus posibles frenos",
      "Barreras externas=Supervisión, normas y espacios visibles que dificultan el abuso",
      "Frenos internos=Se refuerzan con mensajes sociales claros, sin excusas",
      "Motivación para abusar=Primera precondición, que se frena con tratamiento y ayuda temprana",
      "Resistencia del niño=Se apoya con información y con adultos que escuchan",
      "Gewirtz-Meydan y Finkelhor (2020)=Hallaron que muchos episodios los cometen otros menores",
      "Seto et al. (2015)=Compararon a agresores intrafamiliares y extrafamiliares"
    ],
    g: [
      "La pedofilia es un interés, y el abuso, una ___.|conducta|enfermedad|atracción",
      "En las víctimas de 10 a 17 años, el ___ de los episodios no se contó a los padres ni a otro adulto.|66,3 %|19,1 %|45,6 %",
      "Los agresores intrafamiliares tenían, de media, ___ rasgos antisociales que los extrafamiliares.|menos|más|los mismos",
      "La supervisión y los espacios visibles refuerzan las barreras ___.|externas|internas|emocionales",
      "La mayoría de las víctimas ___ a la persona que abusa.|conoce|desconoce|denuncia"
    ],
    tf: [
      "Hay personas que abusan de menores y no tienen pedofilia.|V",
      "La cuarta precondición de Finkelhor significa que el niño debe impedir el abuso.|F|Un niño puede saberlo todo y no poder frenar a un adulto. Hace falta que alguien le escuche.",
      "El estudio de Gewirtz-Meydan y Finkelhor demuestra que los adultos apenas abusan.|F|Incluye agresiones entre iguales, un concepto más amplio, y no permite esa conclusión.",
      "Tener buena reputación, pareja y trato encantador no descarta que una persona abuse.|V"
    ],
    q: [
      "Una familia se queja de un entrenador que lleva a niños en su coche y la directiva dice que lo conoce desde hace veinte años. ¿Qué es mejor?|Aplicar a todos la norma y escuchar|Confiar en su larga trayectoria|Comunicar a todos que es sospechoso|Conocer a alguien no protege. Se aplica la norma, se escucha, se deja constancia y, si hay indicios, se comunica.",
      "¿Qué coste tiene confundir pedofilia y abuso?|Dejar de sospechar de quien tiene familia|Exagerar la proporción de autores menores|Atribuir la responsabilidad al niño|Además, aleja de la ayuda a quien tiene ese interés y quiere evitar hacer daño.",
      "¿Qué precondición se frena con normas y supervisión?|Superar las barreras externas|Superar los frenos internos|La motivación para abusar|Normas, supervisión y espacios visibles forman parte de las barreras externas.",
      "Según Seto et al. (2015), ¿qué caracteriza de media a los agresores intrafamiliares?|Más antecedentes de abuso y mal apego|Más intereses sexuales atípicos|Más rasgos de tipo antisocial|Son diferencias entre grupos de personas detectadas: no describen a cada individuo ni disculpan a nadie."
    ],
    inc: [
      "Sobre quien abusa|Tiene un perfil psicológico reconocible|Puede ser otro menor conocido por la víctima|Puede no tener interés sexual por los niños|No existe un perfil psicológico ni un aspecto que permita reconocer a quien abusa."
    ],
    seq: [
      "Las cuatro precondiciones de Finkelhor|Motivación para abusar>Superar los frenos internos>Superar las barreras externas>Superar la resistencia del niño"
    ],
    cls: [] }
] },
{ n: 3, t: "Las huellas", cap: 1, pir: "media", mods: [
  { t: "No existe un síndrome del abuso",
    tip: "Ningún síntoma prueba el abuso y no tener síntomas no lo descarta. En Kendall-Tackett et al. (1993), cerca de un tercio de los niños no tenía síntomas, ninguno aparecía en la mayoría y unos dos tercios mejoraban en 12–18 meses. El abuso es un acontecimiento, no un diagnóstico, y la trampa típica es el síntoma «patognomónico».",
    v: [
      "Síntoma inespecífico=El que aparece en muchos problemas y no permite deducir una causa concreta",
      "Síntoma patognomónico=El que sería exclusivo de un problema, algo que no existe en el abuso",
      "Kendall-Tackett et al. (1993)=Revisión de referencia con 45 estudios sobre los síntomas en la infancia",
      "Un tercio=Proporción aproximada de niños sin síntomas al ser evaluados",
      "Dos tercios=Proporción aproximada de niños que mejoraban en 12–18 meses",
      "Acontecimiento=Lo que es el abuso, en lugar de un diagnóstico o una enfermedad",
      "Seguimiento=Revisar la evolución del niño sin alarmar ni imponer una terapia",
      "Apoyo del cuidador=Factor modificable cuya falta se asocia a más síntomas en el niño"
    ],
    g: [
      "Las pesadillas o la irritabilidad son síntomas ___.|inespecíficos|patognomónicos|probatorios",
      "El abuso explicaba entre el 15 y el ___ de las diferencias en síntomas.|45 %|75 %|95 %",
      "Unos dos tercios de los niños mejoraban en ___.|12–18 meses|3–6 semanas|5–10 años",
      "En la revisión de 1993, ningún síntoma aparecía en la ___ de los niños.|mayoría|minoría|muestra",
      "La trampa típica es presentar la conducta ___ como signo exclusivo del abuso.|sexualizada|agresiva|regresiva"
    ],
    tf: [
      "Como grupo, los niños que habían sufrido abuso tenían más síntomas que los demás.|V",
      "Si un niño duerme bien y saca buenas notas, el relato de abuso pierde credibilidad.|F|Cerca de un tercio no tenía síntomas. Estar bien no desmiente lo que contó.",
      "El tercio sin síntomas y los dos tercios que mejoran son partes de un mismo total.|F|Son datos aproximados de grupos distintos de estudios, no partes de un mismo total.",
      "La gravedad, la duración y la cercanía con el agresor se relacionan con tener más síntomas.|V"
    ],
    q: [
      "Hugo contó que un vecino abusaba de él. Ya está a salvo, duerme y juega contento. ¿Qué hace la psicóloga?|Dar valor al relato y fijar revisión|Iniciar una terapia centrada en el trauma|Interrogarle para aclarar si ocurrió|Verlo bien no desmiente el relato ni obliga a hacer terapia, pero aconseja seguimiento.",
      "¿Cuál es la lectura correcta del dato sobre la falta de apoyo materno?|Que ese apoyo se puede reforzar|Que la madre causa los síntomas|Que sin él no hay recuperación|El apoyo del cuidador que no ha abusado es algo modificable, no un motivo de reproche.",
      "Un informe concluye que hubo abuso porque el niño presenta conducta sexualizada. ¿Qué error comete?|Tratar como exclusivo lo inespecífico|Confundir un acontecimiento con un juicio|Olvidar que hacen falta varios síntomas|Ningún síntoma ni suma de síntomas prueba el abuso. Obligan a preguntar qué pasa.",
      "¿Por qué no se debe decir que un niño «tiene un abuso»?|Porque es un acontecimiento vivido|Porque es un diagnóstico provisional|Porque es un síntoma inespecífico|Después puede haber un trastorno, varios o ninguno."
    ],
    inc: [
      "Sobre los síntomas tras el abuso sexual|Un conjunto fijo de cinco síntomas lo confirma|La ausencia de síntomas no permite descartarlo|La mayoría de los niños mejoraba en 12–18 meses|No existe un síndrome del abuso: ninguna lista de síntomas lo demuestra."
    ],
    seq: [],
    cls: [
      "Qué se puede deducir|Deducción correcta: un síntoma obliga a preguntar; estar bien no desmiente el relato; conviene el seguimiento|Deducción errónea: un síntoma prueba el abuso; estar bien lo descarta; siempre hace falta terapia"
    ] },
  { t: "Cómo se manifiesta según la edad",
    tip: "El malestar se expresa con los recursos de cada edad: regresiones en preescolares, bajón escolar y quejas físicas en la edad escolar, y autolesión, consumo o huidas en la adolescencia. Todas estas manifestaciones pueden tener otras causas. El TEPT es posible, no obligatorio. Su frecuencia baja aproximadamente a la mitad entre el primer y el sexto mes y después cambia poco.",
    v: [
      "Regresión=Vuelta a conductas ya superadas, como mojar la cama, ante el malestar",
      "Etapa preescolar=Ansiedad, pesadillas, vuelta a conductas superadas o conducta sexualizada",
      "Etapa escolar=Miedos, bajón en las notas, agresividad o quejas físicas",
      "Adolescencia=Depresión, autolesión, consumo o huidas como manifestaciones posibles",
      "Alisic et al. (2014)=Calcularon un 15,9 % de TEPT tras un trauma infantil de cualquier tipo",
      "Hiller et al. (2016)=Estudiaron cómo cambia la frecuencia del TEPT infantil con los meses",
      "Trauma interpersonal=El causado por otra persona, a diferencia de un accidente",
      "Maikovich-Fong y Jaffee (2010)=No hallaron que el sexo cambiara la relación entre abuso y problemas"
    ],
    g: [
      "Entre el primer y el sexto mes, la frecuencia del TEPT infantil baja aproximadamente a ___.|la mitad|un tercio|cero",
      "En Alisic et al. (2014), la cifra de TEPT en chicas con trauma interpersonal era del ___.|32,9 %|8,4 %|15,9 %",
      "Ante unas quejas físicas repetidas, conviene atender al cambio y al ___ en que aparecen.|contexto|diagnóstico|temperamento",
      "Ante ideas de suicidio se pregunta de forma ___ y se actúa el mismo día.|directa|indirecta|escrita",
      "Las cifras de Alisic et al. (2014) se refieren a ___ tipo de trauma.|cualquier|un solo|el peor"
    ],
    tf: [
      "En el grupo con la cifra más alta de Alisic et al. (2014), la mayoría no presenta un TEPT.|V",
      "El abuso sexual afecta menos a los chicos que a las chicas.|F|No tiene apoyo. Puede variar cómo se expresa el malestar y cómo lo interpretan los adultos.",
      "El 15,9 % de Alisic et al. (2014) es la frecuencia del TEPT tras el abuso sexual.|F|Es la cifra para un trauma de cualquier tipo, no específica del abuso sexual.",
      "Un dolor de barriga antes de ir a un sitio concreto puede expresar que el niño no quiere ir.|V"
    ],
    q: [
      "Aitana, de 10 años, ha dejado de participar y se duerme en clase. Alguien asegura que es abuso. ¿Qué hace la orientadora?|Explorar varias causas con preguntas abiertas|Dar por cierto el abuso y tranquilizarla|Descartar el abuso y vigilar las notas|Mantener abierta la hipótesis del abuso no es lo mismo que darla por cierta.",
      "Un niño sigue con síntomas intensos de TEPT ocho meses después. ¿Qué indican los datos de Hiller et al.?|Que esperar más no es un plan|Que remitirán en pocas semanas|Que el diagnóstico es erróneo|La mejoría se concentra en los primeros seis meses, y después la frecuencia cambia poco.",
      "¿Por qué no puede atribuirse solo al sexo la diferencia entre el 32,9 % y el 8,4 %?|Porque cambia también el tipo de trauma|Porque los chicos ocultan los síntomas|Porque son cifras de estudios antiguos|Son los dos extremos: chicas con trauma interpersonal y chicos con trauma no interpersonal.",
      "Un adolescente se escapa de casa y consume. ¿Qué actitud ayuda más a comprenderlo?|Preguntar de qué se protege|Sancionar la mala conducta|Suponer un abuso no contado|Parte de lo que se ve son intentos de soportar el malestar, que pueden tener causas distintas."
    ],
    inc: [
      "Sobre las manifestaciones según la edad|Estas manifestaciones sirven como lista de comprobación|Las regresiones son frecuentes en preescolares|La rabia de un chico puede acabar en una sanción|Todas las manifestaciones pueden tener otras causas, así que no son una lista de comprobación."
    ],
    seq: [],
    cls: [
      "Manifestaciones frecuentes por etapa|Preescolar: regresiones; pesadillas|Escolar: bajón en las notas; quejas físicas|Adolescencia: consumo; huidas; autolesión"
    ] },
  { t: "A largo plazo: riesgo, no destino",
    tip: "El abuso se asocia a más problemas años después, pero es un factor de riesgo inespecífico y la evolución varía mucho de una persona a otra. Las revisiones de alta calidad de Hailes et al. (2019) se limitaban a TEPT, esquizofrenia y consumo de sustancias. La media de un grupo no predice a una persona, y de la revictimización responde siempre el nuevo agresor.",
    v: [
      "Revisión paraguas=Revisión de las revisiones ya existentes sobre un tema",
      "Riesgo inespecífico=Aumenta la probabilidad de problemas muy variados, no de uno propio",
      "Revictimización=Sufrir una nueva violencia tiempo después, de la que responde el nuevo agresor",
      "Hailes et al. (2019)=Hallaron pruebas de alta calidad solo para tres problemas",
      "Hillberg et al. (2011)=Describieron el abuso como factor de riesgo no específico",
      "Trickett et al. (2011)=Siguieron 23 años a mujeres con abuso intrafamiliar en la infancia",
      "Walker et al. (2019)=Calcularon que, de media, el 47,9 % sufría una nueva violencia sexual",
      "Riesgo de grupo=Dato de la media, que no dice qué le pasará a una persona concreta"
    ],
    g: [
      "Las revisiones de alta calidad se limitaban a TEPT, consumo de sustancias y ___.|esquizofrenia|obesidad|anorexia",
      "Trickett, Noll y Putnam siguieron durante ___ años a mujeres con abuso intrafamiliar.|23|12|45",
      "Walker et al. (2019) calcularon una media del ___ de revictimización sexual.|47,9 %|15,9 %|32,9 %",
      "El estudio de Trickett destaca la gran ___ entre las mujeres seguidas.|variabilidad|semejanza|estabilidad",
      "La responsabilidad de una nueva violencia es siempre del ___.|nuevo agresor|entorno familiar|primer agresor"
    ],
    tf: [
      "Un suspenso o una ruptura no son necesariamente huellas del abuso.|V",
      "Hailes et al. (2019) hallaron pruebas de igual calidad para todos los problemas estudiados.|F|Las de alta calidad se limitaban al TEPT, la esquizofrenia y el consumo de sustancias.",
      "Una cifra media alta de revictimización indica que algo de la víctima la provoca.|F|La responsabilidad es siempre del nuevo agresor, y el promedio no fija el futuro de nadie.",
      "Es difícil separar el peso del abuso del de otras violencias, la pobreza o la falta de apoyo.|V"
    ],
    q: [
      "Claudia, de 16 años, ha leído que las personas como ella «acaban mal». ¿Qué respuesta es más adecuada?|Explicarle qué es un riesgo de grupo|Asegurarle que a ella no le pasará|Confirmarle que necesitará terapia|Se reconoce que hay más dificultades de media y se mira qué le cuesta y qué le ayuda a ella.",
      "Una madre pregunta si su hijo quedará marcado. ¿Qué frase es más fiel a los datos?|«Algunos tienen dificultades y otros no»|«Tranquila, los niños lo olvidan todo»|«Con el tiempo necesitará terapia»|Ni condena ni falsa tranquilidad: se explica que las evoluciones varían y que se estará atento.",
      "Que el abuso sea un factor de riesgo inespecífico significa que…|se asocia a problemas muy variados|carece de efectos a largo plazo|produce un trastorno característico|Aumenta la probabilidad de muchos problemas distintos, sin uno que le sea propio.",
      "¿Qué efecto puede tener que una persona se crea «estropeada»?|Que deje de pedir ayuda|Que olvide lo que vivió|Que retire lo que contó|También puede leer cualquier dificultad normal como prueba de su daño. Por eso importa el lenguaje."
    ],
    inc: [
      "Sobre los efectos a largo plazo|La media del grupo indica el futuro de cada persona|El abuso se asocia a más problemas en la vida adulta|Las evoluciones descritas son muy distintas entre sí|La media informa del grupo. No permite saber qué le pasará a una persona concreta."
    ],
    seq: [],
    cls: [
      "Cómo hablar con la familia|Frases que ayudan: algunos tienen dificultades y otros no; valoraremos qué necesita ahora; creerle y protegerle ayuda|Frases que cierran puertas: quedará marcado; los niños lo olvidan todo; tranquila, no será nada"
    ] },
  { t: "Cuatro dinámicas y la resiliencia",
    tip: "Finkelhor y Browne (1985) propusieron cuatro dinámicas traumatogénicas: sexualización traumática, traición, estigmatización e indefensión. Sirven para formular un caso conocido y orientar la respuesta, no para demostrar uno dudoso. La resiliencia no es un rasgo fijo ni una obligación, y entre sus factores protectores destaca el apoyo familiar y social.",
    v: [
      "Dinámicas traumatogénicas=Procesos por los que el abuso cambia cómo el niño se ve a sí mismo y al mundo",
      "Sexualización traumática=Aprendizaje sobre la sexualidad impropio de la edad y ligado al interés de otro",
      "Traición=Descubrir que daña, o no protege, alguien de quien se dependía",
      "Estigmatización=Interiorizar mensajes de culpa, suciedad o vergüenza",
      "Indefensión=Experiencia de que la propia voluntad no cuenta y no se puede parar el daño",
      "Resiliencia=Mantener o recuperar un buen funcionamiento tras la adversidad",
      "Domhardt et al. (2015)=Hallaron entre un 10 y un 53 % de supervivientes con funcionamiento normal",
      "Oaksford y Frude (2003)=Vieron que las formas de afrontar cambian con el tiempo"
    ],
    g: [
      "Las cuatro dinámicas traumatogénicas las propusieron Finkelhor y ___ en 1985.|Browne|Kilcoyne|Friedrich",
      "Frente a la ___, ayuda ofrecer opciones reales para elegir.|indefensión|traición|estigmatización",
      "Prometer un secreto que no se guardará repite la dinámica de ___.|traición|indefensión|sexualización",
      "La horquilla del 10 al 53 % es amplia porque cada estudio ___ a su manera el buen funcionamiento.|define|mejora|predice",
      "Las dinámicas sirven para ___ un caso conocido.|formular|demostrar|descartar"
    ],
    tf: [
      "Tras la traición, un niño puede desconfiar de todos o aferrarse a quien le trata bien.|V",
      "Que un adolescente encaje en dos de las dinámicas indica que ha sufrido abuso.|F|Son un marco para comprender un caso conocido, no una prueba de abuso.",
      "Los mensajes que estigmatizan pueden venir de la reacción del entorno y no solo del agresor.|V",
      "La resiliencia es un rasgo estable que unos niños tienen y otros no.|F|No es un rasgo que se tiene o no se tiene, y las formas de afrontar cambian con el tiempo."
    ],
    q: [
      "Una niña no se fía de nadie desde que supo que quien debía cuidarla era quien la dañaba. ¿Qué dinámica lo describe mejor?|Traición|Indefensión|Estigmatización|La traición aparece cuando daña o no protege alguien de quien se dependía.",
      "Marcos, de 12 años, cancela citas y se enfada si le cambian la hora. ¿Qué cambio propone su formulación?|Avisar antes y dejarle elegir horario|Señalarle su resistencia al trabajo|Fijar un horario cerrado y firme|Pensar en la traición y la indefensión lleva a cumplir lo prometido y ofrecer opciones reales.",
      "Una chica se siente distinta y se esconde por culpa y vergüenza. ¿Qué dinámica predomina?|Estigmatización|Sexualización traumática|Indefensión|Interiorizar mensajes de culpa, suciedad o secreto es propio de la estigmatización.",
      "¿Por qué no conviene decir a un niño «tienes que ser fuerte»?|Porque convierte su malestar en fracaso|Porque le recuerda lo que ocurrió|Porque reduce el apoyo de la familia|La resiliencia no es una obligación. Exigirla le añade una tarea."
    ],
    inc: [
      "Sobre las cuatro dinámicas traumatogénicas|Constituyen una prueba clínica del abuso|Cada una sugiere un tipo de respuesta|Los servicios pueden repetirlas sin querer|Son un marco para comprender y formular. No demuestran un caso dudoso."
    ],
    seq: [],
    cls: [
      "Respuesta a cada dinámica|Frente a la traición: cumplir lo que se dice; no prometer lo imposible|Frente a la estigmatización: trabajar la culpa; trabajar la vergüenza|Frente a la indefensión: dar opciones reales; explicar las decisiones"
    ] }
] },
{ n: 4, t: "Cómo se construye el abuso", cap: 2, pir: "baja", mods: [
  { t: "El modelo de grooming en cinco fases",
    tip: "El grooming es el acercamiento manipulador a un menor con fin sexual, en persona o en línea. Winters, Jeglic y Kaylor (2020) describen cinco fases, útiles porque señalan dónde puede intervenir un adulto. El modelo tiene validez de contenido, no predictiva, y no todo abuso va precedido de grooming. Las fases se reconocen mejor después que durante.",
    v: [
      "Grooming=Acercamiento manipulador a un menor con fin sexual, en persona o en línea",
      "Selección=Primera fase: el adulto se fija en un menor al que cree más accesible",
      "Acceso y aislamiento=Segunda fase, que se dificulta si no se permiten encuentros a solas sin motivo",
      "Ganar la confianza=Tercera fase, que también puede parecer una buena relación a la familia",
      "Desensibilización=Cuarta fase, en la que los límites se van corriendo poco a poco",
      "Mantenimiento=Quinta fase, en la que se busca el silencio y la continuidad",
      "Validez de contenido=Los expertos ven representado el concepto, sin que prediga conductas",
      "Elliott et al. (1995)=Entrevistaron a 91 agresores detectados, lo que limita sus datos"
    ],
    g: [
      "El modelo se validó con el juicio de 18 ___.|expertos|agresores|supervivientes",
      "De las 77 conductas reunidas para el modelo se conservaron ___.|42|18|91",
      "Una familia que pregunta con naturalidad por los regalos dificulta la ___ fase del modelo.|tercera|primera|quinta",
      "Saber que un secreto incómodo se puede contar ayuda a romper la fase de ___.|mantenimiento|selección|acceso",
      "La obligación de frenar el proceso es de los ___.|adultos|iguales|menores"
    ],
    tf: [
      "El grooming puede darse en familias, clubes o centros educativos, y no solo en internet.|V",
      "Si no se encuentran las cinco fases, el relato de abuso pierde valor.|F|No todo abuso va precedido de grooming, y el relato conserva su valor sin esas fases.",
      "El modelo de cinco fases permite predecir qué adultos abusarán.|F|Tiene validez de contenido, no predictiva: no sirve para adivinar quién abusará.",
      "Explicar a la víctima que fue manipulada ayuda a trabajar su sentimiento de culpa.|V"
    ],
    q: [
      "Un profesional pregunta a unos padres: «¿Cómo no os disteis cuenta?». ¿Por qué es injusto?|Porque las fases se ven mejor después|Porque el grooming no afecta a familias|Porque solo el niño podía detectarlo|Mientras ocurren, casi todas las conductas tienen una explicación inocente.",
      "Un centro prohíbe los encuentros a solas sin motivo ni registro. ¿Qué fase dificulta sobre todo?|Acceso y aislamiento|Selección de la víctima|Desensibilización|La medida reduce las situaciones en las que no hay otros adultos presentes.",
      "¿Qué limita las conclusiones de Elliott, Browne y Kilcoyne (1995)?|Que estudiaron a agresores detectados|Que se basaron en el juicio de expertos|Que solo analizaron casos de internet|Puede que los agresores no detectados actúen de otra manera.",
      "Una adolescente se siente culpable por haber aceptado regalos y guardado el secreto. ¿Qué conviene explicarle?|Que fue objeto de una manipulación|Que debió contarlo mucho antes|Que lo ocurrido no tuvo importancia|La manipulación buscaba justo que se sintiera partícipe. La responsabilidad es de quien abusó."
    ],
    inc: [
      "Sobre el modelo de cinco fases|Sus fases se dan siempre y en el mismo orden|Señala momentos en que un adulto puede intervenir|Se apoya en el juicio de expertos en el tema|No siempre se dan todas las fases ni en este orden."
    ],
    seq: [
      "Las cinco fases del modelo de grooming|Selección de la víctima>Acceso y aislamiento>Ganar la confianza>Desensibilización>Mantenimiento"
    ],
    cls: [
      "Qué dice la validez del modelo|Validez de contenido, sí la tiene: 18 expertos; conductas representativas del concepto|Validez predictiva, no la tiene: adivinar quién abusará; señalar a una persona concreta"
    ] },
  { t: "También se manipula al entorno",
    tip: "La manipulación alcanza también a familiares, docentes y vecinos. Sus efectos son una confianza que sustituye a la norma, una deuda que dificulta poner pegas y el descrédito del menor. La mejor respuesta es aplicar la misma regla a todos antes de saber. Haber sido engañado no equivale a haber consentido: la responsabilidad es de quien engañó.",
    v: [
      "Adulto imprescindible=Persona cuya utilidad para la familia o el centro le consigue excepciones",
      "Descrédito del menor=Fama de fantasioso o conflictivo que predispone a dudar de lo que cuente",
      "Deuda con el adulto=Dificultad para poner pegas a quien hace favores",
      "Confianza sin norma=«Con él no hace falta, lo conocemos de siempre»",
      "Negación del entorno=Pensar que el niño se equivoca, por vergüenza de haber confiado",
      "Regla general=La que se aplica a todo el mundo, sin decidir quién parece de fiar",
      "Repartir tareas=Medida para que el centro no dependa de una sola persona",
      "Opinión sobre el menor=Se anota como tal, con su autor y su fecha"
    ],
    g: [
      "El problema surge cuando la utilidad de una persona compra ___ a las normas.|excepciones|elogios|sanciones",
      "Conviene escuchar lo que el menor dice, no la ___ que tiene.|fama|edad|familia",
      "La norma se aplica ___ de saber si hay algo que reprochar.|antes|después|en lugar",
      "Haber sido engañado no equivale a haber ___.|consentido|confiado|sospechado",
      "En el modelo de Finkelhor, la supervisión y las normas son barreras ___.|externas|internas|personales"
    ],
    tf: [
      "Ser servicial con las familias es, por sí mismo, un indicio sospechoso.|F|La gran mayoría ayuda sin más intención. El problema es que las normas no valgan para todos.",
      "La vergüenza por haber confiado puede llevar a la familia a negar lo ocurrido.|V",
      "Un entorno que solo reacciona cuando tiene certeza llega tarde.|V",
      "Los padres que confiaron en quien abusó comparten la responsabilidad del abuso.|F|Fueron engañados. La responsabilidad es de quien engañó."
    ],
    q: [
      "Un monitor voluntario muy querido lleva a casa a un solo menor, algo que el reglamento no permite. ¿Qué hace la coordinadora?|Recordar la norma y organizar turnos|Investigar por su cuenta sus trayectos|Hacer una excepción por su dedicación|No acusa ni investiga: aplica la norma, informa del cambio a las familias y deja constancia escrita.",
      "Una niña cuenta algo grave y un compañero advierte de que «se inventa cosas». ¿Cómo tratar ese comentario?|Anotarlo como opinión, con autor y fecha|Usarlo para valorar si dice la verdad|Omitirlo para no perjudicar a la niña|Se registra como lo que es. Alguien puede haber difundido esa fama y preparado al entorno para dudar.",
      "Una familia niega el abuso porque confiaba mucho en el autor. ¿Cómo conviene trabajar con ella?|Sin reproches, entendiendo su vergüenza|Con firmeza, señalando su descuido|Con distancia, hasta que lo admita|A veces resulta más soportable pensar que el niño se equivoca que admitir el engaño.",
      "¿Qué ventaja tiene proteger mediante reglas generales?|Evita decidir a ojo quién es de fiar|Permite identificar a quien abusará|Sustituye la escucha de los menores|Si la persona es honesta no pierde nada, y si no lo fuera, se ha cerrado una oportunidad."
    ],
    inc: [
      "Sobre la manipulación del entorno|Quien ayuda mucho debe quedar exento de la norma|Puede hacer que se dude del menor cuando hable|Puede afectar a docentes, vecinos y entrenadores|La norma se aplica igual a todo el mundo, también a quien resulta más útil."
    ],
    seq: [],
    cls: [
      "Efecto en los adultos y qué ayuda|Confianza que sustituye a la norma: lo conocemos de siempre; aplicar la misma regla a todos|Deuda o dependencia: cuesta poner pegas; repartir las tareas|Descrédito del menor: fama de fantasioso; escuchar lo que dice"
    ] },
  { t: "Cuando ocurre en internet",
    tip: "El abuso facilitado por la tecnología reúne situaciones distintas que se solapan, por lo que sus cifras no se suman. Los autores suelen ser parejas, amigos y conocidos, y la edad de mayor riesgo fue de 13 a 17 años. Según Wolak et al. (2008), el caso típico es el de un adulto que seduce a un adolescente que sabe que habla con un adulto. El profesional no copia, reenvía ni guarda las imágenes.",
    v: [
      "Abuso basado en imágenes=Obtener, crear o difundir material sexual de alguien sin su consentimiento",
      "Sextorsión=Chantaje con imágenes sexuales de la víctima",
      "Finkelhor et al. (2022)=Encuesta de Estados Unidos sobre abuso facilitado por la tecnología",
      "Fry et al. (2025)=Metaanálisis mundial con cifras orientativas y alta heterogeneidad",
      "Wolak et al. (2008)=Corrigieron la imagen del adulto que se hace pasar por niño",
      "Categorías solapadas=Una misma persona pudo vivir varias situaciones, así que no se suman",
      "Trece a diecisiete años=Edad de mayor riesgo en la encuesta de Finkelhor et al. (2022)",
      "Imágenes realistas=Material que también recoge en España el artículo 189 del Código Penal"
    ],
    g: [
      "En Finkelhor et al. (2022), la forma más frecuente fue el abuso basado en imágenes, con un ___.|11,0 %|5,4 %|1,7 %",
      "En la mayoría de las categorías, los autores eran parejas, amigos y ___.|conocidos|extraños|docentes",
      "En España, el artículo 183 protege en el entorno digital a los menores de ___ años.|16|18|14",
      "La edad de mayor riesgo en Finkelhor et al. (2022) se situó entre los 13 y los ___ años.|17|15|20",
      "El miedo a quedarse sin ___ puede ser un motivo para que el menor calle.|móvil|amigos|estudios"
    ],
    tf: [
      "El caso típico descrito por Wolak et al. (2008) es el de un adulto que finge ser un niño.|F|Era el de un adulto que seduce a un adolescente que sabe que habla con un adulto.",
      "La pantalla puede ser una vía más de un abuso que ya ocurre fuera de ella.|V",
      "Conviene que el profesional guarde copia de las imágenes por si las pide el juzgado.|F|El profesional no copia, no reenvía ni guarda las imágenes. Busca los canales especializados.",
      "Una imagen sexual fabricada con inteligencia artificial causa un daño real a quien aparece en ella.|V"
    ],
    q: [
      "Un alumno cuenta a su tutor que le amenazan con difundir imágenes suyas. ¿Qué debe hacer el tutor?|Acogerle y acudir a canales especializados|Pedirle las imágenes para valorarlas|Retirarle el móvil para protegerle|Sin reproches y sin copiar imágenes. Además, ya hay un relato: se comunica y se denuncia. Los canales especializados no lo sustituyen.",
      "¿Por qué se queda corto el mensaje «no hables con desconocidos»?|El chico puede creer que hay una relación|Los menores no hablan con desconocidos|Los adultos siempre ocultan su edad|Hace falta hablar de diferencia de edad, de poder y de qué busca un adulto en un adolescente.",
      "¿Por qué no se suman el 11,0 %, el 7,2 % y el 5,4 % de Finkelhor et al. (2022)?|Porque las categorías se solapan|Porque proceden de países distintos|Porque miden edades diferentes|Una misma persona puede haber vivido varias de esas situaciones.",
      "¿Cómo deben leerse las cifras mundiales de Fry et al. (2025)?|Como una orientación general|Como una medida muy precisa|Como un aumento demostrado|La heterogeneidad entre los estudios reunidos es alta."
    ],
    inc: [
      "Sobre el abuso facilitado por la tecnología|Lo cometen casi siempre personas desconocidas|Incluye la difusión de imágenes sin permiso|Puede coincidir con un abuso presencial|En la mayoría de las categorías los autores eran parejas, amigos y conocidos."
    ],
    seq: [],
    cls: [
      "Actuación del profesional ante un caso digital|Adecuado: acoger al menor; buscar canales especializados|Inadecuado: copiar las imágenes; reenviarlas; reprochar lo ocurrido"
    ] },
  { t: "Señales de alarma y sus límites",
    tip: "Las señales de alarma en un adulto sirven para mirar mejor, no para diagnosticar. Aisladas tienen poco valor, y pesan más si se repiten, se acumulan y siguen tras recordar la norma. La regla es responder a la conducta sin acusar a la persona. Si hay indicios de que un menor sufre abuso, existe el deber de comunicarlo, sin necesidad de certeza.",
    v: [
      "Señal de alarma=Conducta que pide atención y respuesta, pero que aislada no prueba nada",
      "Responder a la conducta=Nombrar el hecho y aplicar la norma, sin acusar a la persona",
      "Dejar constancia=Anotar fecha, hecho, quién lo vio y qué se respondió, sin adjetivos",
      "Coordinador de bienestar=Persona a quien se comunica la señal en un centro educativo",
      "Acumulación de señales=Repetición y suma de conductas, que les da más peso",
      "Error de callar=No actuar por miedo a ofender o por falta de pruebas",
      "Error de acusar=Partir de una impresión, con riesgo de dañar a un inocente o alertar al autor",
      "Indicios de abuso=Obligan a comunicar a las autoridades, sin necesidad de certeza"
    ],
    g: [
      "Tomada de forma aislada, una señal de alarma tiene ___ valor.|poco|mucho|igual",
      "Al dejar constancia se anotan los hechos sin ___.|adjetivos|fechas|testigos",
      "Una señal gana peso si la conducta continúa después de recordar la ___.|norma|sospecha|denuncia",
      "Ante indicios de que un menor sufre abuso, comunicarlo a las autoridades es un ___.|deber|favor|último recurso",
      "Al menor se le escucha con preguntas ___, sin interrogarle.|abiertas|cerradas|sugestivas"
    ],
    tf: [
      "Si una conducta es frecuente en personas que nunca abusarán, apenas permite distinguir.|V",
      "Para comunicar indicios de abuso hay que tener antes la certeza de que ocurrió.|F|Existe el deber de comunicar los indicios, y no es necesario tener certeza.",
      "Fijarse en quien «parece raro» es una forma útil de proteger a los menores.|F|Estigmatiza a quien no ha hecho nada y tranquiliza respecto a quien cae bien.",
      "Acusar a alguien por una impresión puede entorpecer la protección del menor.|V"
    ],
    q: [
      "Una profesora ve que un compañero queda con un alumno en el aula cerrada. ¿Qué frase es más adecuada?|«He visto que quedas con él a puerta cerrada»|«Me das mala espina cuando estás con él»|«Prefiero no saber por qué quedas con él»|Se nombra el hecho, no la impresión, y después se aplica la norma común y se deja constancia.",
      "Un menor cuenta que alguien del centro abusa de él. ¿Qué procede?|Comunicarlo a las autoridades|Recordar la norma al adulto|Observar si la conducta se repite|Con indicios de abuso no basta con la norma interna: existe el deber de comunicarlo.",
      "Un entrenador insiste en escribir en privado a una jugadora tras recordarle la norma. ¿Cómo se valora?|La señal gana peso y pide más atención|La señal prueba que hay abuso|La señal carece de interés por ser aislada|Repetirse y seguir tras el recordatorio da peso a la señal, aunque no demuestra un abuso.",
      "Un niño no detectó que lo estaban manipulando. ¿Qué lectura es correcta?|Que detectarlo corresponde a los adultos|Que le faltó formación en prevención|Que las señales no eran importantes|La manipulación está diseñada para que no la vea. Si no la reconoció, no falló él."
    ],
    inc: [
      "Sobre las señales de alarma en un adulto|Una sola conducta basta para acusar a la persona|Un regalo sorpresa puede ser del todo inocente|Conviene comunicarlas a quien corresponda en el centro|Una conducta aislada tiene poco valor: se responde a ella con la norma, sin acusar."
    ],
    seq: [
      "Responder a la conducta sin acusar|Nombrar el hecho>Aplicar la norma>Dejar constancia>Comunicarlo a quien corresponda>Escuchar al menor si hay motivo"
    ],
    cls: [
      "Señal de alarma o indicio de abuso|Señal, se responde con la norma: trato de favorito; regalo ocultado a la familia; mensajes privados|Indicio, se comunica a las autoridades: el menor cuenta que sufre abuso"
    ] }
] }
);

// SAIMAP Psicología · Abuso infantil · Unidades 05–08
window.COURSE.units.push(
{ n: 5, t: "Incesto: vínculos y mensajes que confunden", cap: 2, pir: "baja", mods: [
  { t: "Depender de quien hace daño",
    tip: "El incesto es el abuso sexual dentro de la familia e incluye a quien ejerce una función parental, aunque no haya consanguinidad. Lo que lo distingue es la dependencia afectiva, económica y moral. Por eso un niño puede querer a quien abusa de él y desear solo que pare, sin que ese afecto reste credibilidad a su relato. No hay un perfil único de familia y la responsabilidad es de quien abusa.",
    v: [
      "Incesto=Abuso sexual de un menor por alguien con parentesco o función parental",
      "Función parental=Papel de padre o madre que puede ejercer un conviviente sin consanguinidad",
      "Dependencia afectiva=El adulto es una de las personas que cuidan, consuelan y conocen al niño",
      "Dependencia económica=La casa, la comida y la estabilidad del hogar pueden venir de ese adulto",
      "Dependencia moral=El adulto es quien enseña al niño qué está bien y qué está mal",
      "Assink et al. (2019)=Metaanálisis que asocia otras violencias en casa con mayor riesgo de abuso sexual",
      "Afecto hacia el agresor=Sentimiento compatible con el abuso, que no mide su verdad ni su gravedad",
      "Familia incestuosa=Supuesto tipo que la investigación no respalda: no hay un perfil único"
    ],
    g: [
      "Lo que distingue al abuso intrafamiliar es, sobre todo, la ___ del niño respecto al adulto.|dependencia|desconfianza|indiferencia",
      "Un padrastro que abusa de un menor entra en el concepto de incesto por su función ___.|parental|biológica|legal",
      "Que el adulto enseñe al niño qué está bien y qué está mal corresponde al plano ___ de la dependencia.|moral|afectivo|económico",
      "En Assink et al. (2019), haber sufrido otras formas de maltrato en casa era ___ del abuso sexual.|un factor asociado|una causa probada|un efecto directo",
      "Explicar el abuso por el fallo de toda la familia convierte la decisión de un adulto en un problema ___.|colectivo|clínico|heredado"
    ],
    tf: [
      "Un niño puede echar de menos a quien abusa de él y desear solo que el abuso pare.|V",
      "Para hablar de incesto tiene que haber consanguinidad entre el adulto y el menor.|F|Incluye a padrastros y convivientes con función parental, aunque no haya consanguinidad.",
      "El afecto del niño hacia la persona señalada indica que el abuso fue leve.|F|Ese afecto no informa de la gravedad ni resta credibilidad al relato.",
      "Ante un abuso intrafamiliar está justificado preguntar siempre por otras violencias en casa.|V"
    ],
    q: [
      "Una niña que ha revelado un abuso de su padre quiere hacerle una tarjeta de cumpleaños. ¿Qué respuesta de la psicóloga es más adecuada?|Aceptar que puede quererle y estar enfadada|Explicarle que no debería sentir cariño por él|Proponerle una visita para entregar la tarjeta|Validar la ambivalencia no aprueba un contacto, que depende de la decisión de protección.",
      "¿Por qué conviene usar con cuidado la palabra «incesto» en el habla común?|Puede sugerir una relación entre iguales|Excluye a los padres con consanguinidad|Equivale a un diagnóstico de la CIE-11|Con un menor nunca es una relación entre iguales: es abuso.",
      "Un informe describe a la madre como distante para explicar por qué el padre abusó. ¿Cuál es el error?|Repartir la responsabilidad del abuso|Describir el funcionamiento familiar|Recoger información sobre la madre|Describir a la familia puede servir para ayudarla. Usarlo para repartir la responsabilidad del abuso es un error.",
      "En Assink et al. (2019), ¿qué se asociaba con más fuerza al abuso sexual?|Otras formas de maltrato en casa|La violencia dentro de la pareja|Ambas por igual, con la misma r|La correlación era de 0,267 con otras formas de maltrato y de 0,188 con la violencia en la pareja."
    ],
    inc: [
      "Sobre el abuso intrafamiliar|Existe un perfil de familia que permite identificarlo|El niño puede defender a la persona que le hace daño|La responsabilidad corresponde a la persona que abusa|No hay un perfil único de familia. Las explicaciones que reparten la culpa entre sus miembros no están apoyadas."
    ],
    seq: [],
    cls: [
      "Plano de la dependencia|Afectivo: le cuida; le consuela; le conoce|Económico: vivienda; comida; estabilidad de la familia|Moral: enseña qué está bien; define qué es normal"
    ] },
  { t: "Mensajes que confunden",
    tip: "En el abuso intrafamiliar el adulto también explica lo que pasa, y su explicación suele ser falsa. Sus mensajes contradicen, renombran, niegan, responsabilizan o anuncian un desastre, y hacen que el niño dude de su propia percepción. Que en una familia haya mensajes confusos no permite deducir un abuso. El profesional debe hablar de la forma opuesta: claro, coherente y sin prometer lo que no depende de él.",
    v: [
      "Mensaje confuso=Comunicación que contradice, niega o renombra lo que ocurre",
      "Mensaje contradictorio=El tono y el contenido se oponen y el niño no sabe si está a salvo",
      "Cambio de nombre=Presentar el abuso como otra cosa, lo que deja al niño sin palabras para contarlo",
      "Negación de lo evidente=Hace que el niño dude de su memoria y de sus sentidos",
      "Mensaje que responsabiliza=Atribuye al niño lo ocurrido y le genera culpa y vergüenza",
      "Anuncio de un desastre=Lleva al niño a creerse guardián de la familia",
      "Roles alterados=El niño pasa a ser confidente del adulto o a asumir tareas que no le corresponden",
      "Doble vínculo=Concepto sistémico sobre mensajes contradictorios de los que no se puede salir"
    ],
    g: [
      "El efecto común de los mensajes confusos es la duda sobre la propia ___.|percepción|identidad|capacidad",
      "Cuando el adulto cambia el nombre de lo que ocurre, al niño le faltan ___ para contarlo.|palabras|testigos|motivos",
      "Un mensaje que anuncia un desastre si el niño habla le hace sentirse ___ de la familia.|guardián|enemigo|extraño",
      "El doble vínculo es un concepto que nació para describir ___.|comunicaciones|diagnósticos|delitos",
      "Los celos de un hermano ante un supuesto trato de favor pueden dejar al niño más ___.|solo|tranquilo|protegido"
    ],
    tf: [
      "Un niño despierto puede no saber que lo que ocurría estaba mal, porque se lo explicaba quien le enseñaba el mundo.|V",
      "Detectar un doble vínculo en una familia permite deducir que hay abuso sexual.|F|Los mensajes confusos son muy frecuentes en familias sin ninguna violencia sexual.",
      "Un niño puede creer que ya ha contado el abuso aunque el adulto no haya entendido nada.|V",
      "Para no perder la confianza del niño, el profesional debe responder a todo, aunque no conozca la respuesta.|F|Conviene reconocer lo que no se sabe y decir que se le informará cuando se sepa."
    ],
    q: [
      "Un alumno dice a su maestra que «ya no quiere jugar más» con un familiar. ¿Qué respuesta es mejor?|«Cuéntame qué juego es ese»|«Hay que ser cariñoso con él»|«¿Es que te hace algo malo?»|La pregunta abierta y tranquila deja la puerta abierta sin sugerir la respuesta.",
      "¿Qué produce sobre todo en el niño un mensaje que niega lo evidente?|Duda de su memoria y sus sentidos|Culpa por haber aceptado regalos|Alivio porque nada ha ocurrido|Negar lo que ha pasado hace que el niño desconfíe de lo que recuerda y de lo que siente.",
      "Un niño nota que algo va mal, pero el adulto le asegura que no. ¿Por qué suele imponerse la palabra del adulto?|Porque a su edad lo normal es fiarse|Porque es más crédulo que los demás|Porque su memoria aún no es estable|No es un defecto del niño: confiar en quien le enseña a interpretar el mundo es lo esperable a su edad.",
      "¿Qué frase del profesional da valor a la percepción del niño?|«Notaste que algo no estaba bien»|«Te prometo que todo se arreglará»|«Seguro que él no quería asustarte»|Reconocer lo que notó le ayuda a volver a confiar en lo que siente. Las promesas y las excusas no lo hacen."
    ],
    inc: [
      "Sobre cómo debe hablar el profesional|Asegurar un buen final para tranquilizar al niño|Usar palabras claras que el niño pueda entender|Decir lo mismo con el tono, la cara y las palabras|No se promete lo que no depende de uno. Lo honrado es decir qué se sabe y qué no se sabe todavía."
    ],
    seq: [],
    cls: [
      "Efecto del mensaje en el niño|Mensaje que cambia el nombre: le faltan palabras; cree que ya lo ha contado|Mensaje que niega: duda de su memoria; duda de sus sentidos|Mensaje que responsabiliza: culpa; vergüenza"
    ] },
  { t: "Secreto, pacto y lealtades",
    tip: "La intimidad es elegida y el secreto impuesto lo decide otro. Perrone y Nannini (1997), conocidos aquí por fuentes secundarias, separan el secreto, que es lo que no se comunica, del pacto, que es el acuerdo familiar de no revelarlo. Se puede romper el secreto y que el pacto siga en pie, así que contarlo no basta: hay que comprobar quién protege desde hoy. Al cuidador no agresor se le valora por lo que hace.",
    v: [
      "Intimidad=Lo que una persona elige no contar y está en su derecho de guardar",
      "Secreto impuesto=Silencio que decide otro, protege a quien daña y pesa a quien lo guarda",
      "Secreto=En Perrone y Nannini, aquello que no se comunica y se rompe cuando alguien habla",
      "Pacto=Acuerdo familiar de no revelar, que puede seguir en pie después de que se sepa",
      "Lealtades divididas=Tensión de querer proteger a la vez a personas con intereses opuestos",
      "Elliott y Carnes (2001)=Revisión que indica que las madres suelen creer a sus hijos, en todo o en parte",
      "Madre cómplice=Tópico sin apoyo como explicación general, que además hace daño",
      "Bolen y Gergely (2015)=Hallaron asociaciones débiles entre apoyo del cuidador y evolución del niño"
    ],
    g: [
      "Un adolescente que no enseña su diario ejerce su derecho a la ___.|intimidad|lealtad|retractación",
      "Si todos conocen el abuso y la familia actúa como si nada, sigue en pie el ___.|pacto|secreto|hechizo",
      "Querer proteger a la vez a la madre, a los hermanos y a quien abusa es un ejemplo de lealtades ___.|divididas|invisibles|heredadas",
      "Al cuidador no agresor se le valora por sus ___ de protección.|conductas|emociones|intenciones",
      "Las asociaciones débiles de Bolen y Gergely (2015) quizá se deban a la forma de ___ el apoyo del cuidador.|medir|ofrecer|enseñar"
    ],
    tf: [
      "Se puede romper el secreto y que el pacto familiar siga en pie.|V",
      "Todo lo que un menor decide no contar es un secreto dañino.|F|La intimidad es elegida y legítima. El secreto dañino es el impuesto, que protege a quien daña.",
      "Una madre que duda y llora por su pareja no puede ser una cuidadora protectora.|F|La ambivalencia es frecuente. Se valora lo que hace para proteger, no si sus emociones son impecables.",
      "Preguntar quién se queda tranquilo si algo no se cuenta ayuda a los niños a reconocer un secreto dañino.|V"
    ],
    q: [
      "Un chico contó un abuso de su abuelo. Su madre le creyó, pero dos meses después comen todos juntos «para no montar un drama». ¿Qué concluye la trabajadora social?|Que el menor hoy no está protegido|Que la madre mintió al decir que le creía|Que el relato del menor pierde fuerza|El secreto se rompió, pero el pacto sigue. Toca comunicar, valorar el riesgo y buscar apoyos con la madre.",
      "¿Qué pregunta orienta mejor sobre si el pacto familiar continúa?|¿Puedes volver a hablar de esto en casa?|¿Estás seguro de lo que nos contaste?|¿Por qué no se lo dijiste antes a tu madre?|Interesa saber si algo ha cambiado desde que habló, no poner a prueba el relato ni reprochar la demora.",
      "¿Qué indica la revisión de Elliott y Carnes (2001) sobre las madres?|Suelen creer a sus hijos, al menos en parte|Suelen conocer el abuso antes de la revelación|Suelen apoyar al hijo sin ninguna ambivalencia|Muchas apoyan a sus hijos, a veces con ambivalencia. La idea de que siempre lo sabían no está apoyada.",
      "Tras la revelación, ¿qué conviene decir al niño?|Qué va a pasar y qué no se sabe aún|Que ya está todo arreglado en casa|Que olvidarlo ayudará a la familia|La frase «ya está todo arreglado» casi nunca es cierta. También debe saber a quién acudir si le piden callar."
    ],
    inc: [
      "Sobre el secreto y el pacto|Cuando el niño habla, el pacto familiar queda anulado|El secreto se rompe cuando alguien cuenta lo ocurrido|Entender las lealtades no obliga a aceptar sus efectos|El pacto puede mantenerse después de la revelación: la familia sabe lo ocurrido y actúa como si nada."
    ],
    seq: [],
    cls: [
      "Intimidad o secreto impuesto|Intimidad: es elegida; un diario personal; es un derecho|Secreto impuesto: lo decide otro; protege a quien daña; pesa a quien lo guarda"
    ] },
  { t: "El modelo del hechizo",
    tip: "Perrone y Nannini (1997) llamaron hechizo a una relación de influencia extrema dentro de una complementariedad rígida. Describen tres procesos: efracción, captación y programación. Es una metáfora clínica conocida aquí por fuentes secundarias, sin ensayos localizados. No es magia, hipnosis demostrada, diagnóstico ni prueba de un abuso.",
    v: [
      "Hechizo=Metáfora clínica de una relación de influencia extrema que anula el sentido crítico",
      "Efracción=Irrupción en el territorio íntimo del niño",
      "Captación=Atraer y retener la atención con la mirada, el tacto y la palabra",
      "Programación=Guiones repetidos que mantienen el dominio",
      "Complementariedad rígida=Uno está siempre arriba y el otro siempre abajo, sin posibilidad de cambio",
      "Perrone y Nannini=Terapeutas sistémicos que publicaron el modelo en 1997",
      "Efectos descritos=Conciencia estrechada, perplejidad, culpa, vergüenza y retractaciones",
      "Resistencia discreta=Evitar una habitación, buscar compañía o quedarse despierto"
    ],
    g: [
      "La palabra ___ significa entrar rompiendo.|efracción|captación|programación",
      "El modelo del hechizo procede de la ___.|observación clínica|investigación genética|psicometría forense",
      "Según el modelo, el abuso puede ocurrir sin ___ aparente.|violencia|influencia|confusión",
      "Los autores del modelo del hechizo tienen una orientación ___.|sistémica|conductual|psicoanalítica",
      "Un riesgo del modelo es presentar a la víctima como un ser ___.|pasivo|hostil|calculador"
    ],
    tf: [
      "Los tres procesos del hechizo son, por orden, efracción, captación y programación.|V",
      "El hechizo es un trastorno relacional recogido en la CIE-11 y ausente del DSM-5-TR.|F|No lo recoge ninguno de los dos manuales. Es una metáfora clínica y no debe figurar como diagnóstico.",
      "Está demostrado que las víctimas descritas por el modelo se encuentran en un trance hipnótico.|F|Algunos textos hablan de «trance», pero no está demostrado.",
      "El modelo comparte ideas con las fases del grooming y con la indefensión de Finkelhor y Browne.|V"
    ],
    q: [
      "Una adolescente dice en consulta: «No sé por qué no me fui». ¿Qué pregunta propone el modelo del hechizo?|Qué se le hizo para que no pudiera irse|Qué rasgos suyos explican que no se fuera|Qué trastorno previo le impidió marcharse|El foco pasa de lo que le ocurre a la víctima a lo que se hizo para impedirle salir.",
      "Un psicólogo escribe en un informe: «La menor presenta un hechizo». ¿Cuál es el principal error?|Usar como diagnóstico una metáfora|Omitir cuál de las tres fases predomina|Utilizar un modelo sin autores conocidos|El modelo no es un diagnóstico ni una prueba y no debe figurar como tal en un informe.",
      "¿Cuál es la cautela principal ante el modelo del hechizo?|No se han localizado ensayos sobre él|Los ensayos han demostrado que perjudica|Solo se ha estudiado con víctimas adultas|Procede de la observación clínica. No hay ensayos localizados que lo pongan a prueba, ni a favor ni en contra.",
      "¿Qué proceso del modelo se refiere a los guiones repetidos que mantienen el dominio?|Programación|Captación|Efracción|La efracción irrumpe en la intimidad, la captación retiene la atención y la programación mantiene el dominio."
    ],
    inc: [
      "Sobre el modelo del hechizo|Que un menor parezca paralizado demuestra un abuso|Puede servir como lenguaje para describir la confusión|A un niño nunca se le dice que está bajo un hechizo|El modelo no es una prueba: la confusión o la parálisis de un menor no demuestran que haya habido abuso."
    ],
    seq: [
      "Procesos del modelo del hechizo|Efracción>Captación>Programación"
    ],
    cls: [
      "El modelo del hechizo|Lo que es: metáfora clínica; descripción sin ensayos; lenguaje para la confusión|Lo que no es: diagnóstico; hipnosis demostrada; prueba de un abuso"
    ] }
] },
{ n: 6, t: "Contarlo", cap: 2, pir: "baja", mods: [
  { t: "La revelación es un proceso",
    tip: "La revelación no suele ser un acto único, sino un proceso iterativo e interactivo que depende de quien escucha (Alaggia et al., 2019). Puede ser verbal o no, directa o indirecta, accidental, provocada o parcial. Lo habitual es tardar: en Hébert et al. (2009) solo el 21,2 % lo contó en el primer mes y el 57,5 % tardó más de cinco años. Ni siquiera en una entrevista forense hablan todos.",
    v: [
      "Revelación=Proceso por el que la víctima da a conocer el abuso, con palabras o sin ellas",
      "Carácter iterativo=El niño prueba, se detiene y vuelve a intentarlo",
      "Carácter interactivo=Lo que cuenta el niño depende de cómo reacciona quien escucha",
      "Revelación parcial=Contar solo una parte, a menudo para comprobar la reacción del otro",
      "Revelación accidental=Alguien descubre el abuso sin que el niño haya decidido contarlo",
      "Revelación indirecta=Decir, por ejemplo, que no se quiere ir a casa de una persona",
      "Hébert et al. (2009)=Encuesta a 804 adultos de Quebec sobre el tiempo que tardaron en contarlo",
      "Azzopardi et al. (2019)=Metaanálisis que situó en el 64,1 % la revelación en entrevista forense"
    ],
    g: [
      "En Hébert et al. (2009), el ___ de quienes sufrieron abuso tardó más de cinco años en contarlo.|57,5 %|21,2 %|64,1 %",
      "En Hébert et al. (2009), solo el ___ lo contó durante el primer mes.|21,2 %|57,5 %|23,1 %",
      "Contar un abuso como si le hubiera ocurrido a «una amiga» es una forma de revelación ___.|parcial|accidental|forense",
      "En Hébert et al. (2009), que el agresor fuera ajeno a la familia inmediata se asociaba a contarlo ___.|antes|después|a medias",
      "En las entrevistas forenses, la revelación era más frecuente en los niños ___.|mayores|más pequeños|de edad media"
    ],
    tf: [
      "En Hébert et al. (2009), cerca de una de cada cinco víctimas no lo había contado nunca hasta la encuesta.|V",
      "Si un niño añade información en una segunda conversación, lo más probable es que esté inventando.|F|La revelación parcial es frecuente: muchos niños comprueban primero si es seguro seguir.",
      "En una entrevista forense, un «no» del menor permite descartar el abuso.|F|No cierra la cuestión: entre quienes no revelan hay menores abusados que callan y menores no abusados.",
      "La revelación en entrevista forense era más frecuente en las chicas y en quienes ya lo habían contado antes.|V"
    ],
    q: [
      "Un niño cuenta a su orientadora una parte de lo ocurrido y añade datos días después. ¿Cómo debe entenderlo ella?|Como algo frecuente al revelar un abuso|Como indicio de que alguien le aleccionó|Como prueba de que el relato es inventado|La revelación va y viene, y el niño suele comprobar si es seguro continuar.",
      "¿Qué objetivo tiene la primera conversación si la revelación se entiende como un proceso?|Que el niño quiera volver a hablar|Que el niño complete su relato|Que el niño repita la misma versión|No se trata de obtenerlo todo, sino de que el niño salga con ganas de poder hablar de nuevo.",
      "¿Qué significa que la revelación sea «interactiva»?|Que depende de la respuesta de quien escucha|Que siempre comienza con una pregunta directa|Que exige la presencia de dos profesionales|La cara y las palabras de quien escucha influyen en lo que el niño contará después.",
      "Un menor hace un dibujo que inquieta a su profesora. ¿Qué valor tiene?|Invita a preguntar, pero no prueba nada|Equivale a una revelación verbal directa|Carece de interés si el niño no habla|Las señales no verbales invitan a preguntar. Por sí solas no demuestran un abuso."
    ],
    inc: [
      "Sobre la revelación del abuso|La mayoría de las víctimas lo cuenta en el primer mes|Puede surgir porque un adulto pregunta con calma|La edad y el género influyen en cómo se produce|En Hébert et al. (2009), solo el 21,2 % lo contó en el primer mes. Lo habitual es tardar."
    ],
    seq: [],
    cls: [
      "Dato y estudio|Hébert et al. (2009): 804 adultos de Quebec; 57,5 % tardó más de cinco años|Azzopardi et al. (2019): entrevista forense; 64,1 % de revelación; 45 muestras|Alaggia et al. (2019): 33 estudios; proceso iterativo e interactivo"
    ] },
  { t: "Por qué se calla",
    tip: "Desde el punto de vista del niño, hablar tiene costes inmediatos y un beneficio dudoso. Frenan el miedo a no ser creído, la culpa, las amenazas, la lealtad, no saber que es abuso y la falta de palabras. Facilitan que alguien pregunte, un adulto de confianza, la información y la seguridad, que dependen de los adultos. Una mala reacción puede cerrar la revelación.",
    v: [
      "Barrera=Lo que frena contarlo: miedo, culpa, lealtad, amenazas o falta de palabras",
      "Facilitador=Lo que ayuda a contarlo: que pregunten, confianza, información y seguridad",
      "Lealtad=Callar porque la madre u otra persona querida podría quedarse sola",
      "Falta de palabras=Barrera de quien es pequeño o no ha oído hablar del cuerpo",
      "Normas de género=Hacen temer a los chicos parecer débiles o que se cuestione su masculinidad",
      "Easton (2014)=Estudio con hombres que sufrieron abuso en la infancia y su malestar posterior",
      "Discapacidad comunicativa=Puede hacer depender al menor, para hacerse entender, de quien le daña",
      "Respuesta recibida=Reacción de quien escucha, que puede abrir o cerrar la revelación"
    ],
    g: [
      "La pregunta «¿por qué no lo contaste antes?» casi siempre se oye como un ___.|reproche|consuelo|elogio",
      "Los facilitadores de la revelación dependen sobre todo de los ___ y del entorno.|adultos|síntomas|peritos",
      "Creer que «en todas las casas era así» es la barrera de no saber que es ___.|abuso|secreto|delito leve",
      "En Easton (2014), la adhesión a normas ___ se asociaba al malestar de los hombres estudiados.|masculinas|religiosas|escolares",
      "Ante una revelación, a la persona señalada no se la debe ___.|confrontar|registrar|mencionar"
    ],
    tf: [
      "Que un adulto pregunte con calma y sin dar por hecha la respuesta facilita la revelación.|V",
      "Para que el niño hable conviene prometerle que nadie más lo sabrá.|F|No se promete secreto: se le explica que habrá que hablar con personas que pueden ayudarle.",
      "En Easton (2014), la respuesta recibida al revelarlo se asociaba al malestar de los hombres estudiados.|V",
      "El silencio se explica sobre todo por falta de valor del niño, y por eso hay que esperar a que lo reúna.|F|Depende mucho del entorno: los adultos pueden hacer que hablar resulte más fácil."
    ],
    q: [
      "Un alumno pregunta a su profesor: «¿Y si alguien te hace algo y luego dice que es culpa tuya?». Hoy no quiere contar más. ¿Qué hace el profesor?|Agradecerle la pregunta y ver si corre peligro|Insistir hasta saber quién, cuándo y qué pasó|Esperar sin avisar a nadie hasta que hable|No interroga. Comprueba el peligro, anota las frases literales, avisa a la coordinadora y, si hay indicios, se asegura de que se comuniquen.",
      "Un chico teme que se cuestione su orientación si cuenta un abuso. ¿Qué barrera refleja?|Las normas de género|La falta de palabras|No saber que es abuso|Las normas de género pesan sobre los chicos, que temen parecer débiles o que se cuestione su masculinidad.",
      "¿Cuál de estos elementos es un facilitador de la revelación?|Tener información sobre los secretos|Sentir lealtad hacia la familia|Temer lo que pasará después|La información sobre el cuerpo, los límites y los secretos ayuda. La lealtad y el temor a las consecuencias frenan.",
      "Una menor revela un abuso y su tía quiere llamar enseguida al señalado para pedirle explicaciones. ¿Qué se le aconseja?|No confrontarlo y comunicar los indicios|Hablar con él, pero sin la niña delante|Pedir a la niña más datos antes de actuar|Confrontar puede aumentar el riesgo. En España, toda persona debe comunicar los indicios y, si hay relato, el profesional además lo denuncia."
    ],
    inc: [
      "Sobre la respuesta a una revelación|Conviene preguntar al niño por qué tardó en contarlo|Conviene agradecerle que haya decidido contarlo|Conviene decirle pronto que la culpa no es suya|Preguntar por la demora suena a reproche. Se escucha, se agradece y se pregunta lo mínimo para proteger."
    ],
    seq: [],
    cls: [
      "Barrera o facilitador|Barrera: miedo a no ser creído; culpa y vergüenza; lealtad; falta de palabras|Facilitador: que alguien pregunte; adulto de confianza; información; sentirse seguro"
    ] },
  { t: "Summit: utilidad y abuso de un modelo",
    tip: "Summit (1983) describió cinco elementos: secreto, indefensión, acomodación, revelación tardía y retractación. El modelo desmonta la imagen de la víctima perfecta y explica por qué se calla o se tarda. Pero «compatible con» no equivale a «demuestra»: no es un diagnóstico, ni un test, ni una prueba. Su base científica sigue en debate, aunque la demora sí está bien documentada.",
    v: [
      "Roland Summit=Psiquiatra que en 1983 describió la acomodación al abuso sexual infantil",
      "Secreto=El abuso ocurre a solas y se acompaña de la exigencia de callar",
      "Indefensión=El niño depende del adulto y no puede frenarlo, lo que no significa que acepte",
      "Acomodación=Adaptación del niño a una situación de la que no puede escapar",
      "Revelación tardía=Cuarto elemento de Summit, que puede ser conflictiva y poco convincente",
      "Retractación=Quinto elemento: desdecirse ante las consecuencias y la presión",
      "Compatible con=Que puede darse si hubo abuso, sin que eso demuestre que lo hubo",
      "London et al. (2020)=Autores que discuten la base empírica del modelo de Summit"
    ],
    g: [
      "Summit publicó su descripción en ___.|1983|1997|2007",
      "El modelo de Summit sirve para ___ el silencio de la víctima.|comprender|acreditar|puntuar",
      "Si el silencio, la negación y la retractación se toman como señales de abuso, cualquier respuesta ___ la sospecha.|confirma|descarta|debilita",
      "En el debate sobre el modelo, ___ lo defiende en parte.|Lyon|Bruck|Ceci",
      "De los elementos de Summit, los datos son más sólidos para la ___.|demora|negación|retractación"
    ],
    tf: [
      "Un niño que no ha sufrido abuso y al que se le atribuye uno por error también lo negaría.|V",
      "La palabra «síndrome» indica que el modelo de Summit es un cuadro diagnóstico con síntomas comprobables.|F|Es una descripción clínica. El término confunde, porque no es un diagnóstico ni un test.",
      "Que contar tarde sea frecuente valida el conjunto de los cinco elementos.|F|Que un elemento esté apoyado no valida el conjunto ni una secuencia fija por la que pase toda víctima.",
      "Según Summit, que el niño no se resista no significa que acepte.|V"
    ],
    q: [
      "Un informe dice: «La menor presenta el síndrome de acomodación, lo que acredita el abuso». ¿Qué error comete?|Usar una descripción como prueba|Omitir el resto de los elementos|Aplicar un test a una menor de edad|El modelo ayuda a comprender el silencio. Que algo sea compatible con el abuso no lo demuestra.",
      "¿Qué frase refleja un uso correcto del modelo de Summit?|«La demora no permite descartar el abuso»|«La demora permite confirmar el abuso»|«La demora permite cuestionar el relato»|Tardar es frecuente entre las víctimas: ni prueba el abuso ni resta credibilidad.",
      "¿Qué imagen desmonta el modelo de Summit?|La de la víctima que resiste y lo cuenta ya|La del agresor que pertenece a la familia|La del cuidador que apoya desde el inicio|Muchos adultos esperaban que la víctima gritara, se resistiera y lo contara enseguida.",
      "¿Por qué no informa de nada un razonamiento en el que callar, negar y desdecirse indican abuso?|Porque no puede resultar falso nunca|Porque se basa en muestras pequeñas|Porque solo sirve con adolescentes|Si cualquier respuesta confirma la sospecha, el razonamiento no distingue entre que haya abuso y que no lo haya."
    ],
    inc: [
      "Sobre el modelo de Summit|Toda víctima pasa por sus cinco elementos en orden|Algunas víctimas hablan pronto y con claridad|Su base empírica sigue siendo objeto de debate|No es una secuencia fija. Muchas víctimas no se retractan y algunas hablan pronto."
    ],
    seq: [
      "Los cinco elementos de Summit (1983)|Secreto>Indefensión>Atrapamiento y acomodación>Revelación tardía y poco convincente>Retractación"
    ],
    cls: [
      "Uso del modelo de Summit|Uso correcto: explicar el silencio; entender la demora; desmontar el mito de la víctima perfecta|Uso incorrecto: acreditar el abuso; diagnosticar un síndrome; clasificar a un menor"
    ] },
  { t: "Desdecirse no es haber mentido",
    tip: "Retractarse es negar o retirar lo contado. En Malloy, Lyon y Quas (2007) lo hizo el 23,1 % de la muestra, con más frecuencia los más pequeños, quienes señalaban a una figura parental y quienes no tenían apoyo del cuidador. Una retractación no demuestra que el relato fuera falso, pero tampoco prueba el abuso. Se registra literalmente, se informa y no se presiona al niño.",
    v: [
      "Retractación=Negar o retirar lo que antes se había contado",
      "Malloy, Lyon y Quas (2007)=Estudio en el que el 23,1 % de los menores se retractó en algún momento",
      "Presión familiar=Influencia a la que apuntan los tres factores asociados a desdecirse",
      "Figura parental señalada=Factor ligado al agresor que aumentaba la probabilidad de desdecirse",
      "Falta de apoyo=Situación del cuidador no agresor asociada a más retractaciones",
      "Registro literal=Anotar las palabras exactas, el momento y el contexto",
      "Circunstancias=Lo que se estudia ante una retractación en lugar de tomarla como veredicto",
      "Puerta abierta=Hacer saber al niño que no ha gastado su única oportunidad de hablar"
    ],
    g: [
      "En Malloy et al. (2007), se retractó en algún momento el ___ de los menores.|23,1 %|57,5 %|64,1 %",
      "En Malloy et al. (2007) se retractaban más los niños ___.|más pequeños|mayores|de edad media",
      "Presionar al niño para que vuelva a su primera versión puede ___ lo que diga.|contaminar|acreditar|completar",
      "La tasa de retractación ___ según la muestra estudiada.|varía mucho|apenas cambia|es idéntica",
      "Ante una retractación, el adulto evita mostrar enfado y también ___.|alivio|calma|interés"
    ],
    tf: [
      "En Malloy et al. (2007), la hipótesis de que las retractaciones se debían a denuncias falsas no se sostuvo.|V",
      "Una retractación prueba que el abuso existió, porque revela presión familiar.|F|Tampoco lo prueba: hay alegaciones falsas o equivocadas y malentendidos que un niño puede corregir.",
      "Si el niño se desdice, la protección queda sin efecto hasta que vuelva a hablar.|F|Una retractación no cierra el caso por sí sola ni deja sin efecto la protección.",
      "Un niño puede desdecirse sin que nadie le presione abiertamente, al ver el sufrimiento que cree haber causado.|V"
    ],
    q: [
      "Una niña que reveló un abuso dice a su orientadora: «Me lo inventé». ¿Qué hace la orientadora?|La acoge, lo anota literalmente e informa|Le pide que confirme su primera versión|Da el caso por cerrado y avisa a la familia|Ni la fuerza ni cierra el caso: registra las palabras exactas e informa ese mismo día a los servicios.",
      "¿En qué menor es más probable una retractación, según Malloy et al. (2007)?|Pequeño, sin apoyo, señala a su padre|Mayor, con apoyo, señala a un vecino|Mayor, sin apoyo, señala a un extraño|Influían tener menos edad, señalar a una figura parental y no contar con el apoyo del cuidador no agresor.",
      "Al estudiar una retractación, ¿por qué se revisa cómo se obtuvo la primera información?|Por si hubo preguntas sugestivas|Por si el niño tardó en contarlo|Por si el relato era incompleto|Protege al niño que dijo la verdad y también a quien pudiera haber sido señalado por error.",
      "Tras una retractación, ¿sobre qué se puede influir más?|El apoyo al niño y a su cuidador|La edad a la que habló el menor|La relación con la persona señalada|La falta de apoyo se asocia a la retractación, y reforzarlo es donde más margen tiene el profesional."
    ],
    inc: [
      "Sobre la retractación|Demuestra que el primer relato del niño era falso|Obliga a preguntarse qué ha cambiado en la familia|Es más probable si falta el apoyo del cuidador|Desdecirse no es haber mentido. No es un veredicto en ningún sentido y hay que estudiar las circunstancias."
    ],
    seq: [],
    cls: [
      "Ante una retractación|Conviene: anotar literalmente; informar a los servicios; reforzar el apoyo; dejar la puerta abierta|Se evita: castigar; celebrar; presionar para que vuelva a la primera versión"
    ] }
] },
{ n: 7, t: "Detectar y acoger", cap: 3, pir: "baja", mods: [
  { t: "Qué pesa cada indicador",
    tip: "Un indicador hace pensar en un posible abuso, pero no lo demuestra, y no todos pesan lo mismo. La revelación y algunos hallazgos médicos pesan mucho, otros signos obligan a preguntar y los síntomas inespecíficos no dicen el porqué. Tres señales inespecíficas juntas siguen siendo inespecíficas. La ausencia de señales tampoco descarta el abuso.",
    v: [
      "Indicador=Dato que hace pensar en un posible abuso, sin demostrarlo",
      "Indicador inespecífico=Señal que aparece en muchos problemas y no aclara la causa",
      "Revelación=Comunicación del abuso por el niño, de lo que más pesa",
      "Conducta sexual impropia=Señal de nivel medio, que obliga a preguntar sin demostrar un abuso",
      "Protocolo del SNS=Documento sanitario de 2024 que distingue indicadores más y menos específicos",
      "Kendall-Tackett et al. (1993)=Cerca de un tercio de las víctimas estudiadas no presentaba síntomas",
      "Lo observado=Lo que se ve u oye, que debe anotarse separado de su interpretación",
      "Falsa señal tranquilizadora=Creer que no hay abuso porque el niño es cariñoso con el señalado"
    ],
    g: [
      "Las pesadillas y el descenso del rendimiento son indicadores ___.|inespecíficos|concluyentes|específicos",
      "Los regalos o el dinero de origen poco claro ___.|obligan a preguntar|acreditan un abuso|carecen de interés",
      "En Kendall-Tackett et al. (1993), cerca de ___ de las víctimas no presentaba síntomas.|un tercio|la mitad|un décimo",
      "Un cambio de conducta ___ preguntas.|abre|cierra|responde",
      "«Tiene miedo a su padre» es una ___, y debe separarse de los hechos.|interpretación|observación|revelación"
    ],
    tf: [
      "La revelación conserva su valor aunque el relato sea incompleto o tenga incoherencias.|V",
      "La suma de tres indicadores inespecíficos permite afirmar que hay abuso.|F|Tres señales inespecíficas juntas siguen siendo inespecíficas: no se suman como puntos.",
      "Si un niño se muestra cariñoso con la persona señalada, el abuso es poco probable.|F|Es una falsa señal tranquilizadora: puede quererla o depender de ella y no mostrar rechazo.",
      "Un embarazo o ciertas infecciones de transmisión sexual pesan mucho, según el contexto.|V"
    ],
    q: [
      "Una alumna de 8 años lleva un mes con dolor de tripa los lunes y ya no juega en el patio. ¿Qué hace su tutora?|Anotar lo que ve y preguntarle cómo está|Comunicar que está sufriendo un abuso|Esperar a que aparezca una señal clara|Son señales inespecíficas: se interesa por la niña y valora varias causas, sin alarmarse ni dejarlo pasar.",
      "¿Cuál de estas anotaciones recoge un hecho observado?|«Se ha escondido bajo la mesa al ver llegar a su tío»|«Parece tener mucho miedo de su tío y de su familia»|«Muestra rechazo por algo que le ha hecho su tío»|Las otras interpretan. Lo observado ayuda a otros profesionales y lo interpretado puede confundirlos.",
      "¿Qué indicador tiene más peso según el protocolo sanitario de 2024?|Que el niño cuente el abuso|Que el niño vuelva a mojar la cama|Que tenga conducta sexual impropia|La revelación es uno de los indicadores más potentes. La conducta sexual obliga a preguntar y la enuresis no dice el porqué.",
      "¿Qué dos errores opuestos evita una buena detección?|Alarmarse por todo y no ver sin pruebas|Preguntar en abierto y anotar los datos|Consultar al equipo y hablar con la familia|Ni todo síntoma indica abuso ni hace falta una prueba para prestar atención."
    ],
    inc: [
      "Sobre los indicadores de abuso|La falta de síntomas permite descartar el abuso|La conducta sexual llamativa puede tener otras causas|La enuresis puede deberse a un duelo o a un abuso|Cerca de un tercio de las víctimas estudiadas no presentaba síntomas, así que su ausencia no descarta."
    ],
    seq: [],
    cls: [
      "Peso del indicador|Pesa mucho: revelación; muestras biológicas; embarazo|Obliga a preguntar: conducta sexual impropia de la edad; lesión genital sin explicación; regalos de origen poco claro|No dice el porqué: pesadillas; tristeza; enuresis; bajada de notas"
    ] },
  { t: "La primera conversación",
    tip: "Quien recibe una revelación no necesita ser especialista: necesita calma, no estropear lo que viene después y activar la protección. Los seis pasos son escuchar, creer, descargar de culpa, no prometer, anotar y actuar el mismo día. Creer es una actitud de acogida, no un dictamen. No se confronta al señalado ni se hace repetir el relato.",
    v: [
      "Primera acogida=Respuesta asistencial inicial: escuchar, creer, anotar y proteger",
      "Escuchar=Dejar hablar en un lugar tranquilo, sin interrumpir ni completar las frases",
      "Creer=Actitud de tomar en serio al niño, que no equivale a un dictamen",
      "Descargar=Decir pronto y con sencillez que la culpa no es del niño",
      "No prometer=No garantizar ni el secreto ni un final determinado",
      "Registro literal=Anotación con las palabras exactas del niño y las preguntas que se le hicieron",
      "Actuar=Valorar el peligro inmediato y comunicar el caso ese mismo día",
      "Confrontar al señalado=Error que puede aumentar el riesgo y la presión sobre el niño"
    ],
    g: [
      "Creer al niño es una actitud de ___, no un dictamen.|acogida|sospecha|peritaje",
      "La comunicación por el circuito correspondiente se hace ___.|ese mismo día|en una semana|tras confirmar",
      "Al anotar, el vocabulario del niño ___.|se mantiene igual|se hace técnico|se corrige",
      "El orden de los seis pasos de la acogida es ___.|orientativo|obligatorio|indiferente",
      "Una respuesta torpe pero ___ es mejor que un silencio correcto.|protectora|insistente|acusadora"
    ],
    tf: [
      "Una cara de espanto puede hacer que el niño se calle para no hacer daño a quien escucha.|V",
      "Para saber si el relato es firme, conviene que el niño lo repita ante la orientadora y la dirección.|F|No debe repetirlo: quien lo ha escuchado lo transmite a los demás.",
      "Si el adulto reacciona mal unos segundos, puede repararlo explicándoselo al niño.|V",
      "En todos los casos lo primero es avisar a la familia, sea quien sea la persona señalada.|F|Antes hay que pensar quién vive en casa y quién es el señalado."
    ],
    q: [
      "Un niño cuenta a su monitora que un familiar abusa de él y que esa persona está hoy en su casa. ¿Qué hace ella?|Se queda con él y avisa para pedir ayuda|Lo acompaña a casa y habla con el familiar|Le pide detalles y avisa al día siguiente|Hay peligro inmediato: no lo deja marcharse como si nada, avisa y después escribe la conversación.",
      "Una alumna pide a su profesor que guarde el secreto. ¿Qué respuesta es adecuada?|«Buscaré ayuda y te iré contando»|«No se lo contaré a nadie, confía en mí»|«Cuéntamelo y luego decidimos si aviso»|No se promete un secreto que no se podrá guardar, y se le explica qué va a ocurrir.",
      "¿Qué debe recoger la anotación de la conversación?|Lo que dijo el niño y lo que se le preguntó|Lo que dijo el niño, en términos técnicos|Lo que el adulto cree que ha podido pasar|Se anotan las palabras literales y también las preguntas, con fecha, hora, lugar y personas presentes.",
      "¿Qué frase descarga de culpa sin prometer de más?|«Lo que ha pasado no es culpa tuya»|«Esa persona irá pronto a la cárcel»|«Ya verás como todo se arregla en casa»|No se garantiza un final. Decir pronto que no tiene la culpa sí es adecuado."
    ],
    inc: [
      "Sobre la primera conversación|Quien escucha debe comprobar si el relato es cierto|Quien escucha respeta los silencios sin interrumpir|Quien escucha evita mostrar dudas ante el niño|No corresponde a quien escucha comprobar los hechos. Su tarea es acoger, anotar y activar la protección."
    ],
    seq: [
      "Seis pasos de la primera acogida|Escuchar>Creer>Descargar de culpa>No prometer>Anotar las palabras exactas>Actuar el mismo día"
    ],
    cls: [
      "Al recibir una revelación|Conviene: dar las gracias; respetar los silencios; anotar literalmente; valorar el peligro de hoy|Se evita: prometer secreto; confrontar al señalado; hacer repetir el relato"
    ] },
  { t: "Preguntar sin contaminar",
    tip: "La primera conversación tiene un objetivo asistencial: saber lo imprescindible para proteger. Las preguntas abiertas dan información de más calidad que las cerradas o sugestivas, y cada pregunta de más puede introducir datos. A veces bastan cuatro: qué, quién, cuándo fue la última vez y si hoy hay peligro. Con discapacidad, adaptar la comunicación es una obligación.",
    v: [
      "Pregunta abierta=La que invita a contar sin aportar información nueva",
      "Pregunta sugestiva=La que introduce datos o apunta a la respuesta esperada",
      "Pregunta múltiple=La que plantea varias cuestiones a la vez y no aclara a cuál se responde",
      "Pregunta de continuación=Amplía el relato sin añadir datos, como «¿Y después?»",
      "Aquiescencia=Tendencia a responder que sí para agradar o para terminar",
      "Objetivo asistencial=Saber lo imprescindible para proteger, sin reconstruir los hechos",
      "Comunicación aumentativa=Apoyo para expresarse que se usa cuando el menor tiene una discapacidad",
      "Entrevista forense=La que reconstruye los hechos con un protocolo y personal formado"
    ],
    g: [
      "«Cuéntame qué pasó» es una pregunta ___.|abierta|sugestiva|múltiple",
      "Las preguntas de sí o no favorecen la ___.|aquiescencia|precisión|narración",
      "Saber cuándo fue la última vez importa porque de ello depende la urgencia ___.|médica|escolar|económica",
      "Una pregunta que empieza por «¿por qué?» suele sonar a ___.|culpa|apoyo|juego",
      "Reconstruir los hechos corresponde a la ___.|entrevista forense|primera acogida|tutoría escolar"
    ],
    tf: [
      "También se puede preguntar cuando solo hay sospecha, desde lo observado y sin nombrar lo que se teme.|V",
      "«¿Te lo hizo tu tío?» es una pregunta adecuada porque ayuda al niño a concretar.|F|Es sugestiva: introduce el hecho y la persona. Conviene una pregunta abierta.",
      "La dificultad para expresarse de un menor con discapacidad reduce la credibilidad de su relato.|F|No la reduce. Exige adaptar la comunicación y que le entreviste alguien preparado.",
      "Anotar las propias preguntas permite saber qué dijo el niño por sí mismo.|V"
    ],
    q: [
      "Una niña de 6 años dice que no quiere que venga la persona que la cuida. ¿Qué pregunta la enfermera escolar?|«Cuéntame qué pasa cuando viene»|«¿Te hace daño cuando estáis solas?»|«¿Por qué no se lo has dicho a mamá?»|Es abierta y parte de lo que la niña ha dicho, sin introducir hechos ni reprochar.",
      "El niño ya ha dicho qué ha pasado, quién fue, cuándo fue la última vez y que hoy volverá a verlo. ¿Qué hace el adulto?|No repetirle las preguntas y protegerlo|Volver a preguntarle para confirmar datos|Pedirle una descripción más completa|Los datos ya dados no se vuelven a pedir. Reconstruir los hechos corresponde a la entrevista forense.",
      "Un niño con discapacidad responde que sí a todo lo que se le pregunta. ¿Qué conviene hacer?|Pedirle que lo diga a su manera|Hacer más preguntas de sí o no|Considerar confirmado el relato|Puede haber aquiescencia. Se comprueba qué ha entendido y se evitan las preguntas de sí o no.",
      "Un adulto pregunta desde lo que ha observado y el niño responde otra cosa. ¿Qué debe hacer?|Aceptarlo y dejar la puerta abierta|Insistir hasta que diga la verdad|Decirle lo que sospecha que ocurre|Insistir hasta obtener la respuesta esperada es justo lo que contamina."
    ],
    inc: [
      "Sobre cómo preguntar|Hacer más preguntas siempre mejora la protección|Conviene usar las palabras que emplee el propio niño|Con niños pequeños ayuda una sola idea por pregunta|Cada pregunta de más cansa y puede introducir información que el niño no había dado."
    ],
    seq: [],
    cls: [
      "Tipo de pregunta|Abierta o de continuación: «Cuéntame qué pasó»; «¿Y después?»; «¿A quién llamas yayo?»|Sugestiva: «¿Fue tu tío?»; «¿Verdad que te asustó?»|De por qué: «¿Por qué no te fuiste?»; «¿Por qué no lo dijiste antes?»"
    ] },
  { t: "La exploración médica",
    tip: "La exploración sirve ante todo para cuidar la salud del niño, no para dictar un veredicto. Lo más habitual es que sea normal: lo fue en el 96,3 % de los menores de Heger et al. (2002). Un resultado normal no descarta ni confirma el abuso. Nunca se fuerza al niño, y los equipos se coordinan para hacer una sola exploración.",
    v: [
      "Exploración médica=Atención que cuida la salud del niño y rara vez confirma o descarta un abuso",
      "Heger et al. (2002)=Estudio de 2.384 menores derivados, con un 96,3 % de exploraciones normales",
      "Kellogg et al. (2004)=Estudio con hallazgos definitivos en 2 de 36 adolescentes embarazadas",
      "Kellogg, Farst y Adams (2023)=Guía actualizada para interpretar los hallazgos físicos",
      "72 horas=Plazo general para la recogida de muestras forenses según el SNS (2024)",
      "Resultado normal=El hallazgo más habitual, que ni confirma ni descarta el abuso",
      "Tranquilizar=Objetivo que se olvida: que el niño oiga que su cuerpo está sano",
      "Exploración única=Evita repetir la prueba gracias a la coordinación sanitaria y forense"
    ],
    g: [
      "En Heger et al. (2002), la exploración fue normal en el ___ de quienes relataban un abuso.|95,6 %|57,5 %|23,1 %",
      "En España, las muestras forenses se recogen en general hasta las ___ horas.|72|24|120",
      "Un examen normal ___ el abuso.|no descarta|descarta|confirma",
      "Ante la duda sobre los plazos de recogida, se consulta con el Instituto de ___.|Medicina Legal|Salud Pública|la Seguridad Social",
      "Los equipos sanitario y forense se coordinan para hacer ___ exploración.|una sola|una segunda|más de una"
    ],
    tf: [
      "En Kellogg et al. (2004), solo 2 de 36 adolescentes embarazadas tenían hallazgos definitivos.|V",
      "Pasados los plazos de recogida de muestras, la exploración deja de tener sentido.|F|Siguen existiendo motivos de salud para explorar, aunque ya no urjan las muestras.",
      "Si el niño se niega, se le puede sujetar un momento cuando la exploración es importante.|F|Nunca se le fuerza ni se le sujeta: repetiría la experiencia de no poder decidir sobre su cuerpo.",
      "El riesgo suicida y la desprotección son motivos de atención urgente.|V"
    ],
    q: [
      "Una madre sale de urgencias y dice: «El médico ha visto que está bien, así que no pasó». ¿Qué se le explica?|Que lo normal no descarta el abuso|Que hará falta repetir la exploración|Que el relato pierde credibilidad|La exploración normal es lo más frecuente, también en niños que han sufrido abusos.",
      "¿Qué redacción es más útil en el informe de una exploración normal?|«El resultado no confirma ni descarta el abuso»|«La menor no presenta ningún signo de abuso»|«El resultado es incompatible con el abuso»|Las otras frases pueden leerse como una negación del abuso, y el dato no permite afirmarla.",
      "¿Cuál es la finalidad principal de la exploración?|Cuidar la salud del menor|Verificar el relato del menor|Identificar a la persona señalada|Atiende lesiones, valora infecciones, recoge muestras si es posible y tranquiliza. No dicta un veredicto.",
      "Un abuso pudo ocurrir hace varios días y la familia duda si es tarde para ir al médico. ¿Qué se aconseja?|Llamar y preguntar sin decidir por su cuenta|Esperar a que se presente la denuncia|Renunciar, porque ya no habrá muestras|Quien acompaña no decide si es tarde: en algunos casos el plazo de muestras llega a 7–10 días, y siempre hay motivos de salud para explorar."
    ],
    inc: [
      "Sobre la exploración médica|Un resultado normal indica que no hubo contacto|El menor puede pedir una pausa durante la prueba|Interpretar los hallazgos exige formación específica|Muchas formas de abuso no dejan lesión y los tejidos pueden curar: un resultado normal no permite concluir eso."
    ],
    seq: [],
    cls: [
      "Requiere atención urgente|Motivo de urgencia: abuso reciente; riesgo vital; riesgo suicida; desprotección|No basta como urgencia: bajada de notas; irritabilidad; deseo de confirmar el relato"
    ] }
] },
{ n: 8, t: "Trabajo social y protocolos", cap: 3, pir: "baja", mods: [
  { t: "El deber de comunicar",
    tip: "En España, la LO 8/2021 (LOPIVI) obliga a toda persona a comunicar los indicios de violencia sobre un menor (art. 15) y refuerza ese deber en quienes trabajan con menores (art. 16). Bastan indicios: comunicar no es acusar, y el secreto profesional no exime. Si ya hay un relato de abuso, se denuncia además a la fiscalía, el juzgado o la policía. Son datos comprobados el 31 de diciembre de 2026.",
    v: [
      "LOPIVI=Ley Orgánica 8/2021, de protección de la infancia frente a la violencia",
      "Deber general=Obligación de cualquier persona que advierta indicios de violencia (art. 15)",
      "Deber cualificado=Obligación reforzada para quienes trabajan con menores (art. 16)",
      "Indicios=Lo que basta para comunicar en España, sin pruebas ni certeza",
      "Coordinador de bienestar=Figura escolar que orienta y canaliza la protección (art. 35)",
      "Artículo 262 LECrim=Obliga a denunciar los delitos públicos conocidos por razón de la profesión",
      "Derecho a ser escuchado=Se reconoce a los menores sin límite de edad (art. 11)",
      "116 111=Teléfono de ANAR para menores, disponible las 24 horas"
    ],
    g: [
      "En España, para comunicar una sospecha hacen falta ___.|indicios|pruebas|testigos",
      "El deber cualificado de comunicar figura en el artículo ___ de la LO 8/2021.|16|15|35",
      "El secreto profesional ___ de comunicar los indicios.|no exime|exime|dispensa en parte",
      "Los límites de la confidencialidad se explican ___.|al empezar|tras la revelación|al terminar",
      "El teléfono del INCIBE para problemas en internet es el ___.|017|024|112"
    ],
    tf: [
      "En España, los menores pueden comunicar por sí mismos la violencia que sufren.|V",
      "Si el colegio tiene coordinador de bienestar, el resto del personal queda liberado de comunicar.|F|El coordinador orienta y ayuda, pero quien conoce los indicios sigue obligado.",
      "Con un relato de abuso, un profesional cumple avisando solo a servicios sociales.|F|En España debe además denunciarlo a la fiscalía, el juzgado o la policía (art. 262 LECrim).",
      "La LO 8/2021 impide tomar en consideración el llamado síndrome de alienación parental.|V"
    ],
    q: [
      "En España, una chica de 13 años cuenta a su psicólogo un abuso ocurrido el verano pasado y le pide silencio. ¿Qué hace él?|Le explica que debe comunicarlo y lo hace hoy|Respeta su petición porque no hay peligro|Espera a reunir pruebas antes de comunicarlo|Bastan los indicios. Comunica a servicios sociales y a la fiscalía, y acuerda con ella cómo contárselo a su madre.",
      "¿Qué significa comunicar un indicio a servicios sociales?|Trasladar información a quien puede valorarla|Acusar formalmente a la persona señalada|Acreditar que se ha cometido un delito|Comunicar no equivale a acusar ni a probar. La valoración y la investigación corresponden a otros.",
      "En España, un menor corre peligro hoy mismo. ¿A quién se avisa?|Al 112, a la policía o a la fiscalía|A una línea de ayuda, como única medida|A servicios sociales, solo por escrito|Con peligro inmediato se avisa a emergencias, policía o fiscalía, además de a servicios sociales.",
      "Una profesora llama a ANAR para pedir orientación. ¿Qué efecto tiene en su obligación legal en España?|La mantiene: debe comunicar igualmente|La cumple: ANAR se encarga del resto|La aplaza hasta que ANAR confirme|Llamar a una línea de ayuda orienta, pero no sustituye la comunicación obligatoria."
    ],
    inc: [
      "Sobre el deber de comunicar en España|Exige la autorización previa de la familia del menor|Alcanza también a quien no trabaja con menores|Es más exigente en la sanidad y en la educación|La ley no pide permiso de la familia, pruebas ni certeza: bastan los indicios."
    ],
    seq: [],
    cls: [
      "Artículos de la LO 8/2021|Quién comunica: art. 15, toda persona; art. 16, quienes trabajan con menores; art. 17, los propios menores|Centros educativos: art. 34, protocolos; art. 35, coordinador de bienestar"
    ] },
  { t: "Valorar riesgo y protección",
    tip: "El trabajo social no averigua si hubo delito ni si el niño dice la verdad: pregunta si está protegido y qué falta para que lo esté. En el riesgo, el menor sigue con su familia, que recibe apoyo. En el desamparo, la entidad pública asume la tutela. Es preferible alejar al agresor antes que al niño, y la valoración acaba en un plan escrito con responsables y plazos.",
    v: [
      "Riesgo=Situación en la que el menor sigue con su familia y esta recibe intervención",
      "Desamparo=Desprotección grave en la que la entidad pública asume la tutela",
      "Ley Orgánica 1/1996=Norma española que recoge las dos situaciones de desprotección",
      "Plan escrito=Documento que concreta quién hace qué y cuándo",
      "Genograma=Mapa de la familia",
      "Ecomapa=Mapa de los apoyos y servicios con que cuenta la familia",
      "Valoración=Parte del informe que interpreta, como «se aprecia miedo a esa persona»",
      "Propuesta=Parte del informe que pide una medida, como suspender las visitas"
    ],
    g: [
      "En el ___, la entidad pública asume la tutela del menor.|desamparo|riesgo|seguimiento",
      "Como criterio general, es preferible alejar antes al ___.|agresor|niño|cuidador",
      "El mapa de los apoyos y servicios de una familia se llama ___.|ecomapa|genograma|informe",
      "La pregunta más práctica, y la que más se olvida, es dónde va a ___ hoy el niño.|dormir|estudiar|declarar",
      "«La niña dijo a su maestra: “No quiero ir con él”» es ___ en un informe.|un hecho|una valoración|una propuesta"
    ],
    tf: [
      "Un cuidador que llora y duda, pero cambia la cerradura, está protegiendo.|V",
      "Un abuso sexual confirmado lleva automáticamente a declarar el desamparo.|F|No por sí solo: si hay un cuidador que protege y el agresor no tiene acceso, puede seguir en casa.",
      "La primera tarea del trabajo social es dictaminar si el niño dice la verdad.|F|Su pregunta es otra: si está protegido y qué falta para que lo esté.",
      "Sacar al menor de su casa puede vivirse como un castigo por haber hablado.|V"
    ],
    q: [
      "Una niña ha revelado un abuso de la pareja de su madre. La madre la cree y él ya no tiene acceso. ¿Qué situación encaja mejor en España?|Riesgo, con apoyo a la familia|Desamparo, con tutela pública|Ninguna, porque ya no hay contacto|Hay una cuidadora que protege. La niña puede seguir en casa con intervención y seguimiento.",
      "¿Qué plan de protección está mejor formulado?|«Hoy, la madre y la tutora acuerdan la recogida»|«Se hará un seguimiento estrecho de la familia»|«Convendría evitar el contacto en lo posible»|Un plan concreta quién hace qué y cuándo. Las otras frases no asignan responsable ni plazo.",
      "Una madre depende económicamente de la persona señalada. ¿Qué conviene incluir en el plan?|Apoyo con el dinero y la vivienda|Una prueba de su compromiso inicial|La retirada inmediata del menor|La protección también es material: sin apoyos es más difícil sostener la decisión de proteger.",
      "¿Por qué separa el informe hechos, fuentes, valoración y propuesta?|Para saber en qué se apoya cada frase|Para que la familia no pueda leerlo|Para probar que se ha cometido un delito|Si se mezclan, quien decide no puede distinguir lo ocurrido de la interpretación."
    ],
    inc: [
      "Sobre la valoración de la protección|La ambivalencia del cuidador equivale a desprotección|Hay que preguntar si otros menores están expuestos|Interesa saber si la persona señalada puede escribirle|La conmoción y las dudas iniciales son frecuentes. Se valora lo que el cuidador hace para proteger."
    ],
    seq: [],
    cls: [
      "Partes del informe|Hecho: «Dijo que no quería ir con él»; «Se escondió al ver entrar a su tío»|Valoración: «Se aprecia miedo a esa persona»; «La madre muestra capacidad de protección»|Propuesta: «Suspender las visitas»; «Tramitar una ayuda de vivienda»"
    ] },
  { t: "Un caso, muchos servicios",
    tip: "Un caso puede movilizar a escuela, sanidad, servicios sociales, protección, policía, fiscalía y juzgado. Si no se coordinan aparece la victimización secundaria, el daño que añade la propia respuesta sin que haga falta mala intención. Ayudan un profesional de referencia, compartir solo la información necesaria y explicar cada paso. Cada profesional se mantiene en su papel.",
    v: [
      "Victimización secundaria=Daño añadido por la respuesta de personas e instituciones",
      "Profesional de referencia=Persona que informa a la familia y a quien esta puede llamar",
      "Información necesaria=La que se comparte según para qué le hace falta a cada persona",
      "Escuela=Detecta, comunica y da apoyo diario y normalidad",
      "Sanidad=Atiende la salud física y mental, comunica y registra",
      "Servicios sociales=Valoran el riesgo, apoyan a la familia y coordinan el plan",
      "Entidad de protección=Adopta medidas si la familia no puede proteger",
      "Juzgado=Acuerda medidas y dirige la instrucción"
    ],
    g: [
      "Investigar e impulsar la acción penal corresponde a la policía y a la ___.|fiscalía|escuela|sanidad",
      "Entre servicios se comparte la información ___.|necesaria|completa|íntima",
      "Conviene conocer el protocolo local ___ de necesitarlo.|antes|después|en lugar",
      "La valoración del riesgo corresponde a ___.|servicios sociales|la escuela|la policía",
      "Los nombres y los circuitos cambian según la ___.|comunidad autónoma|edad del menor|gravedad del delito"
    ],
    tf: [
      "La victimización secundaria puede surgir de actuaciones correctas por separado.|V",
      "Una buena coordinación exige que todos los profesionales conozcan todo lo ocurrido.|F|Se comparte lo necesario: la pregunta es para qué le hace falta ese dato a esa persona.",
      "La escuela debe investigar los hechos antes de pasar el caso a servicios sociales.|F|La escuela detecta, comunica y apoya, pero no investiga.",
      "Avisar de que aún no hay noticias alivia más que un largo silencio.|V"
    ],
    q: [
      "Tres profesionales descubren que han preguntado al mismo niño por el abuso y que nadie ha valorado a su hermana. ¿Qué hacen?|Repartir tareas y no volver a preguntarle|Comparar entre sí las tres versiones|Pedirle un último relato ante las tres|Se nombra una referencia para la familia, se valora a la hermana y se evita que el niño repita el relato.",
      "El profesor de Educación Física de un niño que ha sufrido abuso pregunta qué ocurrió. ¿Qué se le dice?|Que puede no querer cambiarse ante otros|Que un familiar abusó de él y cómo fue|Que no hay nada que deba tener en cuenta|Necesita saber lo que afecta a su clase y quién puede recogerlo, no lo ocurrido.",
      "Un terapeuta se ofrece a actuar también como perito para ahorrar una entrevista. ¿Qué problema plantea?|Mezcla papeles que deben ir separados|Reduce la victimización secundaria|Invade las tareas propias de la escuela|El terapeuta no actúa como perito: ocupar el papel de otro puede perjudicar el proceso y la confianza.",
      "¿Cuál es un ejemplo de victimización secundaria?|Repetir el relato ante cada profesional|Sufrir otro abuso por la misma persona|Sentir culpa antes de contar lo ocurrido|Es el daño que añade la respuesta de personas e instituciones, no la repetición del abuso."
    ],
    inc: [
      "Sobre la victimización secundaria|Requiere mala intención por parte del profesional|Se reduce si alguien informa de cada paso a la familia|Puede producirse por pasar meses sin noticias|No exige mala intención: suele venir de actuaciones correctas que, sumadas, agotan."
    ],
    seq: [],
    cls: [
      "Función de cada servicio|Escuela: detectar; apoyo diario; normalidad|Servicios sociales: valorar el riesgo; apoyar a la familia; coordinar el plan|Policía y fiscalía: investigar; impulsar la acción penal"
    ] },
  { t: "La justicia y la casa Barnahus",
    tip: "En España, si la víctima es menor basta la denuncia del Ministerio Fiscal, y el perdón no extingue la acción penal. El plazo de prescripción empieza a contar a los 35 años de la víctima, que no son una fecha límite para denunciar. La prueba preconstituida evita que el niño repita su declaración. Barnahus reúne los servicios en un lugar: sus datos judiciales son favorables, pero no proceden de un ensayo aleatorizado.",
    v: [
      "Barnahus=Modelo que reúne justicia, salud, protección y terapia en un mismo lugar",
      "Prueba preconstituida=Declaración grabada antes del juicio para evitar que el niño la repita",
      "Los 35 años=Edad de la víctima en la que empieza a contar el plazo de prescripción en España",
      "Islandia=País donde nació la «casa de los niños» a finales de los años noventa",
      "Tarragona=Ciudad donde abrió la primera casa de este modelo en España",
      "Child Advocacy Centers=Modelo cercano con mejoras judiciales modestas y pocos datos sobre el niño",
      "Herbert y Bromfield (2016)=Revisión de la evidencia sobre los centros de servicios integrados",
      "Ley Orgánica 1/2025=Prevé secciones judiciales de violencia contra la infancia y la adolescencia"
    ],
    g: [
      "En España, la prueba preconstituida es obligatoria en estos delitos con testigos menores de ___ años.|14|18|16",
      "En España, el perdón ___ la acción penal en estos delitos.|no extingue|extingue|suspende",
      "La comparación española de territorios con y sin Barnahus ___.|no fue aleatorizada|fue un ensayo clínico|no halló diferencias",
      "En el estudio español, el proceso duró de media ___ años con Barnahus.|1,27|2,98|5,10",
      "En el modelo Barnahus, ___ acuden al niño.|los servicios|las familias|los testigos"
    ],
    tf: [
      "En España, si la víctima es menor, el delito puede perseguirse aunque la familia no denuncie.|V",
      "En España, una víctima de abuso infantil solo puede denunciar hasta que cumple 35 años.|F|A los 35 años empieza a contar el plazo de prescripción, que dura 5, 10, 15 o 20 años según la pena.",
      "Las condenas más frecuentes con Barnahus demuestran un mayor bienestar de los niños.|F|Más condenas no significa por fuerza más bienestar, y falta medir mejor la recuperación.",
      "En España, los plazos actuales de prescripción pueden no aplicarse a hechos anteriores a la LO 8/2021.|V"
    ],
    q: [
      "En España, una mujer de 37 años que sufrió abuso de niña pregunta si aún puede denunciar. ¿Qué le conviene al profesional?|Derivarla a un abogado para que lo valore|Decirle que el plazo terminó a los 35 años|Asegurarle que su caso no ha prescrito|Los 35 años son el inicio del plazo, pero a hechos anteriores a 2021 puede aplicárseles una norma más corta.",
      "¿Para qué sirve la prueba preconstituida?|Para que el niño no repita su declaración|Para que el niño declare ante el investigado|Para que la familia pueda retirar la denuncia|La declaración se toma y se graba antes del juicio, y se evita que el niño vea al investigado.",
      "¿Qué puede concluirse del estudio español sobre Barnahus?|Son datos alentadores, no concluyentes|Prueban que la terapia es más eficaz allí|Indican que los procesos se alargan más|Hubo procesos más cortos y más condenas, pero los territorios comparados pueden diferir en otras cosas.",
      "Un equipo trabaja en una zona sin Barnahus. ¿Qué puede hacer?|Aplicar sus principios con los medios que tenga|Aplazar la entrevista hasta que abran un centro|Repartir las entrevistas entre varios servicios|Una sala tranquila, una sola entrevista, una persona de referencia e información clara no exigen un edificio."
    ],
    inc: [
      "Sobre la justicia en estos casos en España|El plazo de prescripción es igual en todos los casos|La denuncia de la fiscalía basta si la víctima es menor|La prueba preconstituida se graba antes del juicio|Dura 5, 10, 15 o 20 años, según la pena del delito, y empieza a contar cuando la víctima cumple 35 años."
    ],
    seq: [],
    cls: [
      "Datos del estudio español|Con Barnahus: 1,27 años de proceso; 84,5 % de condenas|Sin Barnahus: 2,98 años de proceso; 65,9 % de condenas"
    ] }
] }
);

// SAIMAP Psicología · Abuso infantil · Unidades 09–12
window.COURSE.units.push(
{ n: 9, t: "La evaluación clínica infantil", cap: 4, pir: "media", mods: [
  { t: "Clínica y forense no se mezclan",
    tip: "La evaluación clínica busca ayudar y la forense responde a una pregunta de un juez. El clínico construye una alianza con el niño y el perito debe ser imparcial, así que los dos papeles no se mezclan con el mismo niño. El clínico puede informar del estado, la evolución y lo que el niño refirió, pero no certifica el abuso. En España, el deber de comunicar los indicios no depende del papel que se ocupe.",
    v: [
      "Evaluación clínica=Busca conocer el estado y las necesidades del niño para ayudarle",
      "Evaluación forense=Responde con imparcialidad a una pregunta planteada en un proceso judicial",
      "Alianza terapéutica=Relación en la que el clínico está de parte del niño y de lo que necesita",
      "Imparcialidad del perito=Mantener abiertas varias hipótesis hasta el final",
      "Informe clínico=Recoge estado, evolución, intervención y límites, sin valorar credibilidad",
      "Lo observado=Miedo intenso o problemas de sueño que constata el profesional",
      "Lo referido=Palabras del niño, anotadas con el contexto en que las dijo",
      "Deber de comunicar=Obligación de avisar de los indicios sin esperar a tener pruebas"
    ],
    g: [
      "Cuando un caso necesita atención clínica y pericial, las realizan profesionales ___.|distintos|voluntarios|privados",
      "El perito debe ser imparcial, mientras que el clínico construye una ___ con el niño.|alianza|hipótesis|coartada",
      "En España, la Ley Orgánica ___ obliga a comunicar los indicios sin esperar a tener pruebas.|8/2021|1/1996|3/2018",
      "Un buen informe clínico separa lo observado de lo ___.|referido|probado|juzgado",
      "En España, el secreto profesional no ___ del deber de comunicar los indicios.|exime|deriva|informa"
    ],
    tf: [
      "Un clínico puede ser llamado a declarar y explicar lo que sabe desde su lugar.|V",
      "Si la terapeuta conoce bien al niño, es la persona idónea para actuar también como su perito.|F|Mezclar los papeles perjudica la terapia y resta neutralidad al informe.",
      "Negarse a certificar el abuso equivale a poner en duda lo que cuenta el niño.|F|El clínico puede acoger, creer y ayudar sin convertirse en juez.",
      "El informe clínico debe indicar que no se trataba de una evaluación pericial.|V"
    ],
    q: [
      "El abogado de una madre pide a la psicóloga que trata a su hijo un certificado de que el niño dice la verdad. ¿Qué respuesta es más adecuada?|Ofrecer un informe clínico por el cauce adecuado|Emitir el certificado si la madre da su permiso|Negarse a dar cualquier información del tratamiento|La clínica no valora credibilidad, pero sí puede informar del estado y del tratamiento del niño.",
      "¿Qué frase es adecuada en un informe clínico?|«Presenta miedo intenso y refirió que su tío abusaba de él»|«Los síntomas confirman que el menor fue víctima de abuso»|«El relato es creíble y demuestra que los hechos ocurrieron»|Separa lo observado de lo referido. Ningún síntoma demuestra el abuso y la credibilidad no le corresponde.",
      "Durante una terapia, un niño cuenta algo que hace sospechar un abuso. En España, ¿qué debe hacer la psicóloga?|Comunicar los indicios aunque no tenga pruebas|Esperar a confirmar los hechos con más sesiones|Guardar silencio por el secreto profesional|El deber de comunicar exige indicios, no pruebas, y el secreto profesional no exime.",
      "¿Qué rasgo distingue a la evaluación forense de la clínica?|Mantiene una posición imparcial|Establece una alianza con el niño|Se orienta a planificar la ayuda|El perito responde a una pregunta judicial con imparcialidad. La alianza y la ayuda son propias de la clínica."
    ],
    inc: [
      "Sobre el papel del clínico|Puede certificar el abuso si los síntomas son graves|Puede informar de las necesidades que ha detectado|Puede recoger lo que dijo el niño con sus palabras|Ningún síntoma, por grave que sea, demuestra el abuso."
    ],
    seq: [],
    cls: [
      "Papel clínico o papel forense|Clínico: construir una alianza; conocer las necesidades del niño; planificar la ayuda|Forense: responder a la pregunta de un juez; actuar con imparcialidad; mantener varias hipótesis"
    ] },
  { t: "El recorrido de la evaluación",
    tip: "La evaluación sigue siete pasos orientativos y el primero, motivo y seguridad, nunca se salta: si hay peligro, se protege y la evaluación espera. Después se ve al cuidador a solas y al niño a solas, con un encuadre que aclara qué no puede guardarse en secreto. No se pide al niño que repita lo que ya contó a otro profesional. También se exploran otras violencias y lo que va bien.",
    v: [
      "Motivo y seguridad=Primer paso: quién consulta, por qué ahora y si hay peligro",
      "Cuidador a solas=Paso para recoger la historia de desarrollo sin que el niño oiga versiones ajenas",
      "Encuadre=Explicación inicial de quién es el profesional, para qué se reúnen y qué límites hay",
      "Otras fuentes=Escuela y pediatría, con permisos y compartiendo solo lo necesario",
      "Devolución=Explicar lo encontrado a la familia y al niño, cada uno en su lenguaje",
      "Polivictimización=Haber sufrido varias formas distintas de violencia",
      "Segura et al. (2016)=Estudiaron varias violencias en adolescentes en acogimiento residencial",
      "Domhardt et al. (2015)=Asociaron el apoyo y las competencias del niño a una mejor evolución"
    ],
    g: [
      "Si la persona señalada tiene acceso al niño y hay peligro, la ___ espera.|evaluación|protección|comunicación",
      "Los instrumentos se eligen según la edad y la ___, no por costumbre.|pregunta|versión|sospecha",
      "Haber vivido maltrato, acoso escolar y agresiones en la calle se llama ___.|polivictimización|retractación|sugestionabilidad",
      "Prometer secreto ___ para ganar confianza puede hacer que el niño se sienta engañado.|total|parcial|limitado",
      "La formulación ofrece una explicación ___ de lo que ocurre y de lo que mantiene el malestar.|provisional|definitiva|pericial"
    ],
    tf: [
      "Al cuidador se le entrevista sin el niño delante para que este no se sienta responsable del malestar adulto.|V",
      "Para completar la historia clínica conviene que el niño repita lo que ya contó a otro profesional.|F|No se le pide que lo repita: se leen los informes y se le pregunta cómo está.",
      "Preguntar por amistades y aficiones es un complemento amable, sin utilidad para el tratamiento.|F|Lo que va bien será el punto de apoyo del tratamiento y se asocia a mejor evolución.",
      "Algunos niños con discapacidad tienden a responder que sí para agradar.|V"
    ],
    q: [
      "Una niña de 9 años pregunta si lo que cuente quedará en secreto. ¿Qué contestación es adecuada?|«Sí, salvo que alguien te haga daño o corras peligro»|«Sí, nadie más sabrá nunca lo que hablemos aquí»|«No, tus padres tienen que saber todo lo que digas»|La confidencialidad se explica con su límite: si hay daño o peligro, se avisará para protegerla.",
      "En la primera llamada, una madre dice que la persona señalada recoge a su hijo cada tarde. ¿Qué va primero?|Activar la protección del niño|Aplicarle un cribado de síntomas|Pedir informes a su escuela|El primer paso es la seguridad. Si hay peligro, se protege y la evaluación espera.",
      "Un niño ya relató lo sucedido a su doctora. ¿Qué debe interesar sobre todo en la evaluación clínica?|Su sueño, su miedo y sus relaciones|Las fechas y el orden de los hechos|Las contradicciones de su relato|La evaluación clínica busca saber cómo está, no reconstruir de nuevo lo ocurrido.",
      "¿Qué riesgo corre quien solo pregunta por el abuso?|Desatender lo que más pesa hoy|Descartar un abuso verdadero|Convertirse en perito del caso|Muchos menores han vivido varias violencias, y otra distinta puede ser la que más pese hoy."
    ],
    inc: [
      "Sobre el recorrido de la evaluación|Los siete pasos deben seguirse siempre de forma lineal|La escuela informa sobre el funcionamiento del niño|El encuadre se hace al empezar a ver al niño a solas|El recorrido es una guía y no siempre es lineal, aunque el primer paso nunca se salta."
    ],
    seq: [
      "Pasos de la evaluación clínica|Motivo y seguridad>Cuidador a solas>Niño a solas>Instrumentos>Otras fuentes>Formulación>Devolución y plan"
    ],
    cls: [] },
  { t: "Instrumentos y lo que no miden",
    tip: "Los cuestionarios miden síntomas o experiencias comunicadas, nunca si hubo abuso ni cuál es la causa. Un cribado como el CATS orienta la exploración, pero no diagnostica. Por la tasa base, un síntoma frecuente en muchos problemas apunta poco hacia uno concreto. Tampoco la ausencia de síntomas descarta nada: cerca de un tercio de las víctimas no los presentaba al ser evaluadas (Kendall-Tackett et al., 1993).",
    v: [
      "CATS=Cribado de exposición a traumas y síntomas de TEPT según el DSM-5",
      "CRIES-8=Medida breve de reacciones postraumáticas, que orienta y no diagnostica",
      "CAPS-CA-5=Entrevista clínica de referencia para el TEPT, que exige formación",
      "CSBI=Inventario de conducta sexual de 2 a 12 años que contesta el cuidador",
      "CBCL=Visión amplia de problemas emocionales y de conducta, no específica de trauma",
      "TSCC=Autoinforme de síntomas asociados al trauma, de 8 a 16 años",
      "JVQ=Recoge distintas formas de victimización",
      "Tasa base=Frecuencia de un problema o síntoma en el grupo del que procede la persona"
    ],
    g: [
      "El CSBI lo contesta el ___.|cuidador|niño|maestro",
      "Para detectar polivictimización resulta útil el ___.|JVQ|CBCL|CSBI",
      "Sachser et al. (2017) hallaron en el CATS una consistencia interna ___.|alta|media|baja",
      "Cuando un síntoma aparece en muchos problemas, su valor para señalar uno concreto es ___.|escaso|elevado|decisivo",
      "La entrevista de referencia para evaluar el TEPT infantil es la ___.|CAPS-CA-5|CRIES-8|CBCL"
    ],
    tf: [
      "Que el niño y su madre discrepen en un cuestionario es información, no un fallo.|V",
      "El CSBI separa con claridad a los niños con abuso de los que consultan por otros problemas.|F|En Friedrich et al. (2001) los separaba peor. Una conducta inusual pide evaluar el contexto.",
      "Conviene repetir las medidas durante el tratamiento.|V",
      "Una puntuación alta en el CATS basta para diagnosticar un TEPT.|F|Es un cribado: indica que hay que explorar un posible TEPT, sin diagnosticarlo ni señalar la causa."
    ],
    q: [
      "Un niño obtiene una puntuación elevada en el CATS. ¿Qué debe concluir la psicóloga?|Que debe explorar un posible TEPT|Que ha identificado el tipo de trauma|Que cumple los criterios del TEPT|El CATS es un cribado: orienta la exploración, pero no diagnostica ni aclara la causa.",
      "En una consulta ficticia, las pesadillas son más frecuentes entre las víctimas, pero la mayoría de quienes las tienen no lo son. ¿Qué lo explica?|La tasa base del problema|La baja fiabilidad del test|La sugestión del informante|Un síntoma común en muchos problemas apunta poco hacia uno concreto si las víctimas son minoría.",
      "Una niña evaluada tras revelar un abuso no presenta síntomas. ¿Qué puede afirmarse?|Que la ausencia de síntomas no lo descarta|Que el abuso probablemente no ha ocurrido|Que el cuestionario elegido no era válido|Cerca de un tercio de las víctimas no tenía síntomas al ser evaluadas (Kendall-Tackett et al., 1993).",
      "¿Qué instrumento ofrece una visión general, no específica de trauma?|El CBCL|El TSCC|El CATS|El CBCL mide problemas emocionales y de conducta en general."
    ],
    inc: [
      "Sobre los cuestionarios|Con puntuaciones altas permiten confirmar el abuso|Sus baremos deben ajustarse a la edad y al idioma|Miden síntomas o experiencias que se comunican|Ningún cuestionario detecta el abuso. Miden síntomas o experiencias, y la causa queda fuera de su alcance."
    ],
    seq: [],
    cls: [
      "Quién responde o cómo se aplica|Lo contesta el cuidador: CSBI|Autoinforme del menor: TSCC|Entrevista clínica: CAPS-CA-5"
    ] },
  { t: "La familia y la formulación del caso",
    tip: "El abuso es un acontecimiento, no un trastorno, así que la evaluación termina con una formulación y no con una etiqueta. La formulación es una hipótesis breve y revisable que separa lo que inició el malestar de lo que lo mantiene hoy. Del cuidador no agresor se valoran apoyo, seguridad, historia propia y recursos, para saber qué ayuda necesita y no para examinarle.",
    v: [
      "Formulación del caso=Explicación breve y revisable de qué ocurre, qué lo mantiene y qué puede ayudar",
      "Factor mantenedor=Lo que sostiene el malestar hoy, aunque no fuera su origen",
      "Apoyo del cuidador=Si cree al niño y qué hace, además de lo que dice",
      "Seguridad en casa=Si el cuidador puede impedir el contacto con la persona señalada",
      "Historia propia=Traumas anteriores que el cuidador puede revivir ahora",
      "Recursos familiares=Dinero, vivienda, red familiar, horarios y energía para acudir a las citas",
      "Hipótesis de trabajo=Carácter provisional de la formulación, que se revisa si no hay mejoría",
      "Bolen y Gergely (2015)=Hallaron asociaciones débiles entre apoyo del cuidador y evolución"
    ],
    g: [
      "El abuso sexual es un ___, no un trastorno.|acontecimiento|diagnóstico|síndrome",
      "Los factores ___ son el terreno de la intervención, porque el pasado no se puede cambiar.|mantenedores|desencadenantes|hereditarios",
      "La duda inicial del cuidador no equivale a falta de ___.|protección|información|formación",
      "Un cuidador con traumas anteriores puede revivirlos y necesitará ___.|apoyo|reproches|sanciones",
      "Bolen y Gergely (2015) hallaron asociaciones con un máximo de ___.|0,170|0,570|0,870"
    ],
    tf: [
      "Un niño que ha sufrido abuso puede no tener ningún trastorno.|V",
      "La formulación es una conclusión cerrada que orienta todo el tratamiento sin cambios.|F|Es una hipótesis de trabajo: si el niño no mejora, se revisa.",
      "Si no hay síntomas que requieran terapia, la evaluación no tiene nada que ofrecer.|F|Información, apoyo y una cita de seguimiento pueden ser un buen plan.",
      "El apoyo del cuidador se evalúa siempre, sin convertirlo en un pronóstico.|V"
    ],
    q: [
      "Una niña contó un abuso hace meses y ya no tiene contacto con esa persona. Ha dejado natación y se culpa de la ruptura familiar. ¿Qué son esa evitación y esa culpa?|Factores que mantienen el malestar|Pruebas indirectas de lo ocurrido|Causas iniciales de su malestar|El abuso inició el malestar. La evitación y la culpa lo sostienen hoy y pueden trabajarse.",
      "Una madre se muestra ambivalente tras la revelación de su hijo, pero impide todo contacto con la persona señalada. ¿Cómo se interpreta?|La ambivalencia no implica desprotección|La ambivalencia prueba que no le cree|La ambivalencia exige separarlos ya|Importa lo que hace, además de lo que dice. La duda inicial no equivale a falta de protección.",
      "¿Con qué termina una buena evaluación clínica?|Con una formulación revisable|Con un diagnóstico de abuso|Con un dictamen de credibilidad|El abuso no es un diagnóstico y la credibilidad no es tarea del clínico.",
      "¿Qué se debate sobre el apoyo del cuidador?|Cuánto pesa en la evolución del niño|Si debe explorarse en la evaluación|Si es compatible con dudas iniciales|Suele considerarse clave, pero Bolen y Gergely (2015) hallaron asociaciones débiles. Se evalúa siempre."
    ],
    inc: [
      "Sobre la familia en la evaluación|Se la entrevista para decidir quién tuvo la culpa|Se pregunta por los hermanos, a menudo olvidados|Se le explica lo encontrado y lo que no se sabe|Preguntar a la familia sirve para averiguar qué ayuda necesita, no para examinarla ni culparla."
    ],
    seq: [],
    cls: [
      "Formulación de un caso ficticio|Lo que mantiene el malestar: evitar lo que recuerda lo ocurrido; atribuirse la ruptura familiar; restricciones por miedo|Con qué cuenta: una madre que la cree; dos amigas cercanas; gusto por el dibujo"
    ] }
] },
{ n: 10, t: "Testimonio y entrevista forense", cap: 4, pir: "media", mods: [
  { t: "Memoria infantil y sugestión",
    tip: "La memoria es reconstructiva en niños y en adultos, así que un recuerdo puede ser verdadero en lo esencial y tener errores de detalle. Los preescolares son, como grupo, más sugestionables, pero pueden recordar mucha información de valor forense (Ceci y Bruck, 1993). La calidad del relato depende en buena parte de cómo pregunta el adulto. Por eso se anotan literalmente las palabras del niño y también las preguntas.",
    v: [
      "Memoria reconstructiva=Recordar es recomponer lo vivido, no reproducir una grabación",
      "Sugestionabilidad=Grado en que alguien incorpora a su relato información o presiones externas",
      "Ceci y Bruck (1993)=Revisión que halló diferencias de edad fiables en la sugestión",
      "Preguntas cerradas repetidas=Pueden hacer creer al niño que su primera respuesta era incorrecta",
      "Información nueva=Dato que introduce el entrevistador y nadie había mencionado",
      "Hipótesis única=Lleva al entrevistador a buscar confirmaciones y no oír lo demás",
      "Guion general=Fusión de varios episodios en un «siempre pasaba así»",
      "Registro literal=Anotar las palabras del niño y las preguntas que se le hicieron"
    ],
    g: [
      "Como grupo, los niños ___ son más vulnerables a la sugestión.|preescolares|escolares|adolescentes",
      "Una omisión en el relato de un niño no es una ___.|mentira|laguna|carencia",
      "Preguntar a un niño de 4 años «¿cuántas veces?» suele producir una cifra ___.|al azar|exacta|a la baja",
      "Ante hechos ___, los recuerdos tienden a fundirse en un guion general.|repetidos|recientes|aislados",
      "En la sugestión intervienen factores cognitivos, ___ y biológicos.|sociales|legales|morales"
    ],
    tf: [
      "Un recuerdo puede ser verdadero en lo esencial y contener errores en los detalles.|V",
      "Según Ceci y Bruck, los preescolares no pueden aportar información de valor forense.|F|Son más sugestionables como grupo, pero pueden recordar mucha información de valor forense.",
      "Que un niño diga «siempre pasaba así» indica que se ha inventado el relato.|F|Ante hechos repetidos, la memoria forma un guion general. Es normal y no indica engaño.",
      "La sugestión no depende solo de la edad del niño.|V"
    ],
    q: [
      "Una maestra escucha a un alumno y anota solo que él dijo «sí». ¿Qué falta para poder interpretar esa respuesta?|La pregunta que se le hizo|La opinión de la maestra|El diagnóstico del alumno|Un «sí» significa cosas distintas según la pregunta. Se registran las palabras y las preguntas.",
      "Un entrevistador pregunta «¿y eso fue en el garaje?» sin que el niño haya hablado de ningún garaje. ¿Qué error comete?|Introducir información nueva|Repetir una pregunta cerrada|Premiar una respuesta concreta|Ha añadido un lugar que nadie había mencionado y que puede mezclarse con el recuerdo.",
      "¿Por qué hay que enseñar al niño que puede decir «no lo sé»?|Porque en clase aprende a contestar siempre algo|Porque así se acorta mucho la entrevista forense|Porque los niños pequeños apenas recuerdan nada|El adulto suele preguntar cosas que ya sabe y el niño se acostumbra a dar siempre una respuesta.",
      "¿Cómo conviene ayudar a un niño pequeño a situar un hecho en el tiempo?|Anclándolo en algo que conoce|Pidiéndole una fecha concreta|Ofreciéndole varias opciones|El colegio, un cumpleaños o un lugar conocido ayudan más que pedir días o cifras."
    ],
    inc: [
      "Sobre la memoria infantil|La edad del niño determina por sí sola la sugestión|El entrevistador influye en la calidad del relato|La memoria adulta también es reconstructiva|En la sugestión intervienen factores cognitivos, sociales y biológicos, no solo la edad."
    ],
    seq: [],
    cls: [
      "Efecto de la conducta del entrevistador|Contamina el relato: repetir preguntas cerradas; premiar una respuesta; partir de una única hipótesis|Protege el relato: permitir el «no lo sé»; anotar las preguntas; anclar en lo que el niño conoce"
    ] },
  { t: "El protocolo NICHD",
    tip: "El protocolo NICHD, de Lamb y su equipo, es una entrevista forense estructurada que da prioridad al relato libre. Pasa por reglas, rapport y práctica narrativa antes de llegar al recuerdo libre, y deja las preguntas directas para aclarar lo ya mencionado. Aumenta las invitaciones y los detalles centrales y reduce las preguntas sugestivas, aunque en preescolares el beneficio no fue igual (Benia et al., 2015). Exige formación y supervisión continuadas.",
    v: [
      "Protocolo NICHD=Entrevista forense estructurada que da prioridad al relato libre del niño",
      "Michael Lamb=Desarrolló con su equipo la guía estructurada de entrevista forense",
      "Invitación=Pregunta abierta que pide un relato libre: «cuéntame todo lo que pasó»",
      "Práctica narrativa=El niño cuenta un hecho neutro reciente, como una excursión",
      "Rapport=Conversación breve sobre lo que le gusta para crear un clima cómodo",
      "Benia et al. (2015)=Metaanálisis de cinco estudios frente a la entrevista habitual",
      "NICHD revisado=Versión con más apoyo emocional y más revelaciones que la estándar",
      "Prueba preconstituida=Declaración grabada antes del juicio para que el niño no la repita"
    ],
    g: [
      "Tras una pregunta más cerrada, conviene volver a ___.|abrir|cerrar|repetir",
      "En Benia et al. (2015), las preguntas sugestivas ___ con el protocolo NICHD.|disminuyeron|aumentaron|se mantuvieron",
      "Hershkowitz et al. (2014) compararon la versión revisada con la ___ en 426 niños.|estándar|abreviada|clínica",
      "En España, la prueba preconstituida es obligada en estos delitos si el testigo tiene menos de ___ años.|14|16|18",
      "En los ___ el beneficio del protocolo NICHD no fue igual.|preescolares|adolescentes|escolares"
    ],
    tf: [
      "En el protocolo NICHD, las preguntas directas llegan después del recuerdo libre.|V",
      "Un valor negativo en preguntas sugestivas indica que el protocolo NICHD empeora la entrevista.|F|El signo indica que disminuyen, y eso es un buen resultado.",
      "Para mantener la calidad de la entrevista basta con leer bien el protocolo.|F|Hace falta formación y supervisión continuadas: los entrevistadores vuelven a las preguntas cerradas.",
      "Con la versión revisada hubo más revelaciones que con la estándar.|V"
    ],
    q: [
      "En una entrevista forense, un niño dice: «Entró en mi cuarto». ¿Qué pregunta conviene más?|«Has dicho que entró. Cuéntame más de eso»|«¿Era alguien de tu familia o era un vecino?»|«Eso te dio mucho miedo, ¿no es verdad?»|Retoma sus palabras y abre el relato. Las otras le dan opciones o le sugieren la respuesta.",
      "Una niña se queda callada en la entrevista. ¿Qué frase la apoya sin sugerir?|«Veo que te cuesta. Tómate tu tiempo»|«Sé que te hizo algo malo, dímelo»|«Tus amigos ya me lo han contado»|Apoyar no es sugerir. Las otras dan la respuesta o presionan hacia ella.",
      "¿Para qué sirve la práctica narrativa?|Para que aprenda que se espera un relato|Para comprobar si el niño suele mentir|Para medir su memoria con una prueba|Contar un hecho neutro le enseña que se le pide un relato, no un sí o un no.",
      "¿Qué cambió con el protocolo NICHD en Benia et al. (2015)?|Hubo más detalles centrales|Hubo más preguntas de opción|Hubo menos invitaciones|Aumentaron las invitaciones y los detalles centrales, y bajaron las preguntas de opción y sugestivas."
    ],
    inc: [
      "Sobre la entrevista a menores en España|El investigado debe estar a la vista del menor|La declaración como prueba preconstituida se graba|Puede realizarse a través de equipos psicosociales|En España se practica sin confrontación visual con el investigado (artículos 449 bis y 449 ter de la LECrim)."
    ],
    seq: [
      "Fases del protocolo NICHD|Introducción y reglas>Rapport>Práctica narrativa>Transición>Recuerdo libre>Preguntas directas>Pausa>Información no mencionada>Cierre"
    ],
    cls: [
      "Tipo de pregunta|Abierta: «Cuéntame todo lo que pasó»; «Cuéntame más de esa noche»; «Háblame de tu dibujo»|Sugestiva o que presiona: «Te dio mucho miedo, ¿verdad?»; «Sé que te hizo algo malo, dímelo»"
    ] },
  { t: "Credibilidad: CBCA y SVA",
    tip: "La SVA es el procedimiento completo: entrevista grabada, CBCA y lista de validez. El CBCA analiza el contenido con 19 criterios y se apoya en la hipótesis de Undeutsch. Distingue por encima del azar, pero con enorme heterogeneidad, sin punto de corte y sin garantía en el caso individual (Oberlader et al., 2016). Credibilidad, exactitud y capacidad para testificar son cosas distintas, y quien valora la prueba es el tribunal.",
    v: [
      "SVA=Método que une entrevista, análisis de contenido y lista de validez",
      "CBCA=Análisis del contenido de una declaración mediante 19 criterios",
      "Steller y Köhnken (1989)=Propusieron el análisis de contenido con 19 criterios",
      "Hipótesis de Undeutsch=El relato de lo vivido difiere del inventado en contenido y calidad",
      "Lista de validez=Revisa aspectos externos al texto, como la entrevista o las motivaciones",
      "Credibilidad=Si el relato tiene características propias de lo vivido",
      "Exactitud=Si cada detalle coincide con lo que ocurrió",
      "Capacidad para testificar=Poder percibir, recordar y comunicar lo suficiente"
    ],
    g: [
      "El CBCA consta de ___ criterios.|19|12|8",
      "La base teórica del CBCA es la hipótesis de ___, de 1967.|Undeutsch|Steller|Köhnken",
      "Oberlader et al. (2016) hallaron un efecto medio grande y una heterogeneidad ___.|enorme|escasa|nula",
      "En el CBCA, dudar o corregirse de forma espontánea ___.|suma|resta|se ignora",
      "La prueba en su conjunto la valora el ___.|tribunal|perito|clínico"
    ],
    tf: [
      "Un niño pequeño puede puntuar bajo en el CBCA aunque diga la verdad.|V",
      "El CBCA y la SVA son dos nombres del mismo procedimiento.|F|El CBCA es una parte. La SVA es el procedimiento completo, con entrevista y lista de validez.",
      "Un relato puede ser creíble y contener errores en algunos detalles.|V",
      "A partir de cierto número de criterios del CBCA, el relato se considera verdadero.|F|No hay punto de corte: ninguna cifra de criterios separa lo verdadero de lo falso."
    ],
    q: [
      "Un informe pericial concluye: «El menor dice la verdad». ¿Qué problema tiene?|Afirma más de lo que permite el método|Emplea un lenguaje demasiado técnico|Omite el diagnóstico clínico del menor|El perito indica qué apoyan los datos y con qué límites. Valorar la prueba corresponde al tribunal.",
      "La entrevista a una niña se hizo con preguntas cerradas y se quiere aplicar el CBCA. ¿Qué debe advertir el perito?|Que habrá poco contenido que analizar|Que el CBCA corregirá la entrevista|Que bastará con bajar el punto de corte|El CBCA no arregla una mala entrevista, y no existe punto de corte que ajustar.",
      "Un adolescente con discapacidad intelectual relata bien lo ocurrido, pero no sabe fecharlo. ¿Qué se deduce?|Que puede tener capacidad para testificar|Que su relato debe considerarse inventado|Que su testimonio carece de todo valor|Tener dificultades para fechar los hechos es compatible con ser perfectamente capaz de contarlos.",
      "¿Qué significa que el CBCA discrimine por encima del azar?|Que hay diferencias medias entre grupos|Que acierta siempre en el caso individual|Que tiene un punto de corte seguro|Un efecto de grupo no permite clasificar con seguridad un relato concreto."
    ],
    inc: [
      "Sobre las hipótesis alternativas en un peritaje|Expresan desconfianza hacia el menor|Incluyen un posible malentendido|Dan solidez a las conclusiones|Considerar otras explicaciones no es desconfiar del menor: es lo que da solidez al informe."
    ],
    seq: [],
    cls: [
      "Concepto al que apunta la pregunta|Credibilidad: rasgos propios de lo vivido|Exactitud: coincidencia de cada detalle con lo ocurrido|Capacidad para testificar: percibir lo suficiente; recordar y comunicar lo suficiente"
    ] },
  { t: "Muñecos, dibujos y denuncias falsas",
    tip: "Los muñecos y diagramas no mejoran de forma consistente la entrevista y añaden riesgo de error (Poole et al., 2011). Un dibujo o el juego no prueban un abuso. La gran mayoría de las denuncias son verdaderas, las falsas existen y su tasa exacta se desconoce. «No confirmado» significa que faltó información, no que la denuncia fuera falsa, y retractarse tampoco equivale a haber mentido.",
    v: [
      "Poole et al. (2011)=Revisión crítica del uso de muñecos y diagramas corporales",
      "Dibujo en la entrevista=Ayuda a relajarse y a hablar, pero no sirve para diagnosticar",
      "Caso confirmado=Aquel en que se reunió información suficiente",
      "Caso no confirmado=Aquel sin información suficiente, que puede haber ocurrido o no",
      "Caso falso=Aquel en que hay datos de que los hechos no ocurrieron",
      "Trocmé y Bala (2005)=Datos canadienses de maltrato en general, con un 4 % intencionadamente falso",
      "O'Donohue et al. (2018)=Revisión que ve verdadera la gran mayoría de las denuncias",
      "Alienación parental=Supuesto síndrome sin aval científico que la LO 8/2021 rechaza"
    ],
    g: [
      "En Trocmé y Bala (2005), los casos intencionadamente falsos con disputa de custodia subían al ___.|12 %|33 %|60 %",
      "La forma de maltrato más fabricada en los datos canadienses era la ___.|negligencia|agresión física|violencia sexual",
      "Si un dibujo llama la atención, la pregunta útil es ___.|abierta|cerrada|sugestiva",
      "Los datos de Trocmé y Bala se refieren al maltrato ___.|en general|sexual|escolar",
      "En los datos canadienses, más de un tercio de los casos quedó no ___.|confirmado|denunciado|registrado"
    ],
    tf: [
      "Los muñecos aumentan el riesgo de que el niño señale hechos que no ocurrieron.|V",
      "Una figura sin manos dibujada con trazo fuerte es un indicador fiable de abuso.|F|Ningún rasgo de un dibujo demuestra un abuso. Se registra lo que el niño dice de él.",
      "Un caso no confirmado equivale a una denuncia falsa.|F|Significa que no hubo información suficiente: puede haber ocurrido o no.",
      "Los custodios y los niños figuraban entre quienes menos fabricaban, según Trocmé y Bala.|V"
    ],
    q: [
      "Un padre separado cuenta a la orientadora que su hija de 6 años ha dicho algo preocupante sobre la pareja de la madre. ¿Qué debe hacer ella?|Anotar lo que él refiere y comunicarlo|Interrogar a la niña antes de avisar|Descartarlo por el conflicto de custodia|Registra y comunica los indicios sin interrogar a la niña. Investigar corresponde a otros.",
      "Una investigación termina como «no confirmada». ¿Qué conclusión es correcta?|Faltó información suficiente|El niño se ha retractado|La denuncia era inventada|No confirmado no equivale a falso ni a retractado.",
      "¿Qué concluyeron Poole et al. (2011) sobre muñecos y diagramas?|Que no mejoran la información de forma consistente|Que son imprescindibles con los niños en edad preescolar|Que permiten detectar lo que el niño no puede contar|Además, aumentan el riesgo de que el niño señale tocamientos que no ocurrieron.",
      "En España, ¿qué ocurre con el llamado síndrome de alienación parental?|La ley prohíbe tomarlo en consideración|La ley exige descartarlo en cada caso|La ley lo admite si lo avala un perito|El artículo 11 de la LO 8/2021 lo rechaza. Una influencia concreta se valora con datos, no con etiquetas."
    ],
    inc: [
      "Sobre las denuncias falsas|En las separaciones son la situación habitual|Existen, pero son una minoría de las denuncias|Se desconoce su tasa exacta en el abuso sexual|En Canadá, con datos de maltrato en general, fueron el 12 % con disputa de custodia, muy lejos de ser lo habitual."
    ],
    seq: [],
    cls: [
      "Resultado de una investigación|Confirmado: se reunió información suficiente|No confirmado: puede haber ocurrido o no; faltó información|Falso: hay datos de que no ocurrió"
    ] }
] },
{ n: 11, t: "Evaluar a adolescentes", cap: 4, pir: "media", mods: [
  { t: "Una entrevista distinta",
    tip: "Los adolescentes tienen más autonomía y más que perder al hablar, y a menudo se lo cuentan antes a una amiga que a un adulto. La entrevista reserva siempre una parte a solas, anunciada con la familia delante. Los límites de la confidencialidad se explican al principio, antes de que hayan contado nada. Ayudan el lenguaje directo, la colaboración y las preguntas abiertas sin sermón.",
    v: [
      "Límites de la confidencialidad=Situaciones de peligro o daño en las que hay que informar a otros",
      "Parte a solas=Tramo de la entrevista sin la familia, anunciado como norma para todos",
      "Primera confidente=A menudo una amiga, antes que un adulto",
      "Agresiones de iguales=Pesan más en la adolescencia, junto con las de la pareja",
      "Actitud de colaboración=Dejar que elija por dónde empezar",
      "Pregunta de rutina=Se presenta como algo que se plantea a todo el mundo, sin señalar",
      "Terrenos menos cargados=Casa, instituto, amistades, sueño, consumo y redes",
      "Autoinforme=Permite marcar una casilla cuando cuesta decirlo, sin sustituir la conversación"
    ],
    g: [
      "En Gewirtz-Meydan y Finkelhor (2020), el ___ de los episodios no se había contado a ningún adulto.|66,3 %|14,8 %|27,4 %",
      "Informar tarde de los límites de la confidencialidad es una forma de ___.|engaño|cuidado|respeto",
      "La parte a solas se explica con la familia ___.|delante|ausente|dividida",
      "Ayuda un lenguaje directo, sin jerga juvenil ___.|impostada|cotidiana|espontánea",
      "La pregunta «¿Por qué fuiste a su casa?» suena a ___.|acusación|invitación|colaboración"
    ],
    tf: [
      "Creer que «participaron» lleva a algunos adolescentes a pensar que lo ocurrido no cuenta como abuso.|V",
      "Los límites de la confidencialidad se explican cuando surge algo que haya que comunicar.|F|Se explican al principio, antes de que haya contado nada.",
      "Preguntar a todos por la violencia sexual como parte de la rutina evita señalar a nadie.|V",
      "Un buen cuestionario puede sustituir la conversación, sobre todo si aparece riesgo.|F|Nunca la sustituye, y menos si hay riesgo. Las respuestas se comentan con la persona."
    ],
    q: [
      "Una chica de 15 años dice a solas: «Pasó algo en una fiesta, pero fue culpa mía». ¿Qué conviene decirle primero?|«Gracias por contármelo. ¿Estás a salvo ahora?»|«Claro que no fue culpa tuya, olvídalo ya»|«Cuéntame con detalle qué pasó en la fiesta»|Acoge y pregunta por la seguridad, sin pedir detalles ni cerrar el tema de la culpa. Si hay indicios de violencia, se comunican.",
      "Unos padres preguntan por qué su hijo hablará a solas con la psicóloga. ¿Qué explicación es adecuada?|«Lo hago con todas las personas de su edad»|«Creo que puede estar ocultando algo grave»|«Así me contará lo que a ustedes les calla»|Presentarlo como norma general evita que nadie lo viva como una sospecha.",
      "¿Qué cambia en la adolescencia respecto a quién causa el daño?|Pesan más los iguales y la pareja|Desaparecen los adultos conocidos|Predominan las personas extrañas|Junto al abuso cometido por adultos, ganan peso las agresiones de iguales y de la pareja.",
      "¿Qué formulación invita más a hablar a un adolescente?|«Cuéntame cómo fue esa tarde»|«¿Por qué no avisaste a nadie?»|«¿Sabían tus padres dónde estabas?»|La pregunta abierta y sin reproche facilita el relato. Las otras pueden sonar a acusación."
    ],
    inc: [
      "Sobre la entrevista con adolescentes|Conviene empezar por la violencia sexual para no perder tiempo|Se mantienen las preguntas abiertas y el registro literal|Se les pide solo lo mínimo necesario sobre lo ocurrido|Es mejor empezar por terrenos menos cargados, como el instituto, las amistades o el sueño."
    ],
    seq: [],
    cls: [
      "Efecto de la frase|Invita a hablar: «Cuéntame cómo fue esa tarde»; «Aquí no vengo a echarte la bronca»|Suena a reproche: «¿Por qué fuiste a su casa?»; «¿Por qué no lo dijiste antes?»"
    ] },
  { t: "Edad, consentimiento y poder",
    tip: "Hay que separar el plano legal del clínico. En España, la edad de consentimiento sexual es de 16 años, con una excepción por proximidad de edad y de desarrollo o madurez (artículo 183 bis) que no fija un número de años. Tener 16 o 17 años no hace válido lo obtenido con presión o abuso de superioridad. No resistirse no es consentir, y querer a quien hace daño no traslada la responsabilidad a la víctima.",
    v: [
      "Edad de consentimiento sexual=En España, 16 años, con una excepción por proximidad",
      "Artículo 181=En el Código Penal español, agresión sexual a menores de 16 años",
      "Artículo 183 bis=Excepción por proximidad de edad y de desarrollo o madurez",
      "Abuso de superioridad=Aprovechar una posición de poder o autoridad para obtener un acto sexual",
      "Inmovilidad ante la amenaza=Quedarse paralizado en una situación de peligro",
      "Plano legal=El que se ocupa de edades y artículos",
      "Plano clínico=Mira si hubo libertad real y qué efecto ha tenido",
      "Asimetría encubierta=Lo que se oculta al llamar «novio» a un adulto que controla a una menor"
    ],
    g: [
      "En España, la edad de consentimiento sexual está en los ___ años.|16|14|18",
      "La excepción del artículo 183 bis exige proximidad en edad y en ___.|madurez|estudios|residencia",
      "Sobre la diferencia de edad de la excepción, la ley española ___ un número de años.|no fija|sí concreta|recomienda",
      "Quedarse paralizado es una reacción posible ante la ___.|amenaza|confianza|indiferencia",
      "Ante la duda sobre la excepción legal, el profesional consulta y ___.|comunica|sentencia|archiva"
    ],
    tf: [
      "En España, la excepción por proximidad no se aplica si hubo intimidación.|V",
      "En España, al cumplir 16 años cualquier consentimiento sexual es válido.|F|No lo es lo obtenido con violencia, presión, explotación o abuso de superioridad.",
      "El profesional decide si se aplica la excepción de proximidad de edad.|F|No le corresponde: ante la duda, consulta y comunica.",
      "Haber dicho que sí una vez no obliga a la siguiente.|V"
    ],
    q: [
      "Una chica de 17 años cuenta a su psicóloga que su entrenador la presionó para tener un acto sexual. En España, ¿qué es correcto?|Puede haber delito por abuso de superioridad|No hay delito, porque ya ha cumplido 16 años|Solo hay delito si ella se resistió físicamente|Con 16 y 17 años se puede consentir, pero no es válido lo obtenido abusando de una posición de autoridad.",
      "Una adolescente se reprocha: «No hice nada, así que algo quería». ¿Qué conviene explicarle?|Que quedarse paralizada es posible ante la amenaza|Que la próxima vez deberá resistirse con más fuerza|Que es mejor no pensar en ello hasta estar tranquila|No resistirse no es consentir, y explicarlo puede aliviar mucha culpa.",
      "Una chica de 14 años llama «mi novio» a un hombre de 30 que la controla. ¿Qué respuesta es más adecuada?|«Tú lo llamas tu novio. Háblame de él»|«Eso no es amor, es un delito, y lo sabes»|«Me alegra que tengas novio, cuéntame»|Respeta su palabra sin hacerla propia y mantiene abierta la conversación. La protección no se negocia: hay que comunicarlo.",
      "¿Qué sentido tiene la excepción del artículo 183 bis en España?|No castigar relaciones libres entre iguales|Rebajar la edad general de consentimiento|Permitir relaciones con adultos conocidos|Evita tratar como delito una relación libre entre adolescentes próximos en edad y madurez."
    ],
    inc: [
      "Sobre el consentimiento, en España|La ley exige haberse resistido para que haya delito|Por debajo de los 16 años rige la regla general de delito|A los 16 y 17 años se conserva la protección como menor|La resistencia física no es un requisito: no resistirse no equivale a consentir."
    ],
    seq: [],
    cls: [
      "Plano de la pregunta|Plano legal: qué edad tiene; qué artículo se aplica; si cabe la excepción de proximidad|Plano clínico: si podía decir que no; si había dependencia; qué efecto ha tenido"
    ] },
  { t: "Imágenes, sexting y sextorsión",
    tip: "El sexting entre iguales es voluntario y no es por sí mismo violencia. La difusión sin permiso y la sextorsión sí causan un daño del que responde quien difunde o amenaza. Ante una sextorsión: no pagar ni enviar más, guardar las pruebas antes de bloquear y contarlo cuanto antes. El profesional no pide ver las imágenes ni las copia, reenvía o guarda.",
    v: [
      "Sexting=Envío voluntario de mensajes o imágenes íntimas propias",
      "Difusión sin consentimiento=Reenviar o publicar una imagen íntima ajena sin permiso",
      "Sextorsión=Amenazar con difundir imágenes para obtener dinero, más imágenes u otra cosa",
      "Madigan et al. (2018)=Estimaron que el 14,8 % de jóvenes había enviado imágenes o mensajes íntimos",
      "017=Línea de ayuda de INCIBE en España",
      "Canal prioritario=Vía de la AEPD para pedir la retirada urgente de imágenes",
      "116 111=Teléfono de ANAR que atiende a menores en España",
      "Imágenes generadas con IA=Aunque sean falsas, circulan, humillan y causan un daño real"
    ],
    g: [
      "Ante una sextorsión, los mensajes y perfiles se guardan antes de ___.|bloquear|contarlo|parar",
      "Madigan et al. (2018) estimaron que el ___ había reenviado algún contenido sin consentimiento.|12,0 %|27,4 %|66,3 %",
      "Finkelhor et al. (2022) sitúan la sextorsión en el ___.|3,5 %|12,5 %|27,4 %",
      "En la mayoría de las categorías de abuso en línea, los autores eran ___.|conocidos|extraños|familiares",
      "Si las imágenes han de conservarse como prueba, quedan en el ___.|dispositivo|expediente|despacho"
    ],
    tf: [
      "Cuando se reenvía una imagen sin permiso, el daño lo causa quien la difunde.|V",
      "Pagar una vez suele poner fin a las amenazas de una sextorsión.|F|Ceder no garantiza que las amenazas terminen. No se paga ni se envía nada más.",
      "El profesional necesita ver las imágenes para valorar la gravedad.|F|No pide verlas: le basta saber que existen, quién las tiene y si hay amenazas.",
      "Según los datos de Madigan et al. (2018), la mayoría de los jóvenes no envía sexts.|V"
    ],
    q: [
      "Un alumno de 16 años cuenta a su tutor que le piden dinero para no difundir una foto íntima. ¿Qué respuesta es mejor?|«No pagues ni borres nada. Vamos a llamar»|«Enséñame la foto y veremos si es grave»|«Borra la conversación y cambia de móvil»|Hay que parar, conservar las pruebas y pedir ayuda. El tutor no necesita ver la imagen.",
      "Dos adolescentes de edad parecida se envían imágenes propias de forma voluntaria. ¿Cómo se denomina?|Sexting entre iguales|Difusión sin permiso|Sextorsión digital|El envío voluntario de imágenes propias es sexting. Tiene riesgos, pero no es por sí mismo violencia.",
      "¿Por qué es mala idea castigar con la retirada del móvil a quien pide ayuda?|Porque enseña que contarlo sale mal|Porque el móvil es un derecho legal|Porque impide seguir negociando|La reacción adulta decide mucho: el castigo hace menos probable que vuelva a pedir ayuda.",
      "¿Qué víctimas pasan inadvertidas si solo se pregunta por «desconocidos de internet»?|Las dañadas por parejas y amigos|Las que nunca han usado redes|Las contactadas desde el extranjero|En Finkelhor et al. (2022), los autores eran parejas, amigos y conocidos en la mayoría de las categorías."
    ],
    inc: [
      "Sobre la sextorsión|Hay que terminar los demás pasos antes de contarlo|Conviene conservar los nombres de perfil y las fechas|Hay que preguntar a la víctima cómo se encuentra|Contarlo a un adulto puede hacerse en cualquier momento, cuanto antes mejor."
    ],
    seq: [
      "Cinco pasos ante una sextorsión (contarlo puede adelantarse)|Parar>Guardar pruebas>Bloquear>Contarlo a un adulto de confianza>Pedir ayuda especializada"
    ],
    cls: [
      "Situación con imágenes|Sexting entre iguales: envío voluntario de imágenes propias|Difusión sin permiso: reenvío no autorizado; publicación de una foto recibida en confianza|Sextorsión: exigir dinero para no difundir; exigir más imágenes con amenazas"
    ] },
  { t: "Riesgo suicida, chicos y explotación",
    tip: "El riesgo suicida se pregunta siempre y de forma directa, porque preguntar no mete la idea en la cabeza. A los chicos se les pregunta menos y lo cuentan menos, pero no les afecta menos, y una respuesta corporal es un reflejo, no deseo ni consentimiento. El abuso no causa la orientación sexual. Un menor explotado es víctima aunque no se reconozca como tal, y las señales obligan a preguntar y a coordinarse.",
    v: [
      "Plan de seguridad=Acuerdo con señales de aviso, apoyos, contactos y retirada de medios peligrosos",
      "Explotación sexual=Obtener sexo de un menor a cambio de dinero, bienes o protección",
      "Respuesta corporal=Reflejo que no indica deseo ni consentimiento",
      "024=Línea española que atiende la conducta suicida",
      "Clarke et al. (2023)=Estudiaron a adolescentes atendidos en Londres tras una agresión sexual",
      "Friedman et al. (2011)=Hallaron 3,8 veces más probabilidad de abuso en minorías sexuales",
      "Maikovich-Fong y Jaffee (2010)=Hallaron que el sexo no moderaba la relación entre abuso y problemas",
      "Normas de masculinidad=Ideas como «un chico sabe defenderse» que dificultan contarlo"
    ],
    g: [
      "Preguntar directamente por el suicidio da ___ para hablar de ello.|permiso|motivos|miedo",
      "Si el riesgo suicida es ___, no se deja sola a la persona.|inmediato|pasado|incierto",
      "En España, el ___ atiende la conducta suicida.|024|017|016",
      "Un menor explotado es ___, aunque no se reconozca como tal.|víctima|cómplice|culpable",
      "En Clarke et al. (2023), la vulnerabilidad seguía siendo alta más de ___ después de la agresión.|un año|cinco años|diez años"
    ],
    tf: [
      "Preguntar por el suicidio a un adolescente puede darle la idea.|F|Preguntar no mete la idea en la cabeza: da permiso para hablar de ella.",
      "El abuso cometido por una mujer también daña y se atiende con la misma seriedad.|V",
      "Conviene esperar a que un chico pregunte por su respuesta corporal para explicársela.|F|Se explica con naturalidad, sin esperar a que pregunte: es un reflejo, no deseo ni consentimiento.",
      "Un menor explotado puede defender a quien le explota y rechazar la ayuda.|V"
    ],
    q: [
      "Un chico cuenta que su cuerpo reaccionó durante el abuso y teme que eso signifique algo. ¿Qué conviene explicarle?|Que es un reflejo, no deseo ni consentimiento|Que indica unos sentimientos contradictorios|Que ya lo entenderá cuando sea más mayor|Decirlo con naturalidad puede cambiar lo que piensa de sí mismo y aliviar la culpa.",
      "Una adolescente dice que ha pensado en quitarse la vida. ¿Qué debe explorar la psicóloga a continuación?|Plan, medios, intentos previos y apoyos|Causas familiares y rendimiento escolar|Si lo dice en serio o llama la atención|Si la respuesta es afirmativa, se exploran plan, medios, intentos y personas cercanas, y se acuerda un plan.",
      "Una menor tutelada tiene regalos caros y pasa noches fuera del centro. ¿Qué debe hacer su educadora?|Comunicar las señales y cuidar el vínculo|Sancionar las salidas para que no se repitan|Esperar a que ella cuente lo que sucede|Las señales no prueban la explotación, pero obligan a preguntar, coordinarse y mantener el vínculo.",
      "¿Cómo se interpreta el dato de Friedman et al. (2011) sobre minorías sexuales?|Como mayor exposición a la violencia|Como origen de la orientación sexual|Como mayor facilidad para contarlo|Es un dato sobre exposición a la violencia. El abuso no causa la orientación sexual."
    ],
    inc: [
      "Sobre adolescentes LGTBIQ+|Conviene informar a la familia de su orientación|Conviene no dar por supuesto el género de la pareja|Conviene proteger su intimidad en la entrevista|Revelar su orientación a la familia sin su permiso puede ponerles en peligro."
    ],
    seq: [],
    cls: [
      "Qué se está valorando|Riesgo suicida: plan; medios disponibles; intentos previos|Señales de posible explotación: dinero sin explicación; noches fuera del centro; adulto que controla su teléfono"
    ] }
] },
{ n: 12, t: "Tratamientos: qué funciona", cap: 5, pir: "media", mods: [
  { t: "Antes de tratar, proteger",
    tip: "La primera pregunta es si el niño está a salvo hoy: no se procesa un trauma mientras hay contacto sin protección con quien abusó. Mientras tanto se puede escuchar, informar y apoyar al cuidador. No todo niño necesita psicoterapia, pero sí evaluación, información, apoyo y seguimiento. Por norma no hay que esperar al juicio, aunque conviene coordinarse. El terapeuta no investiga ni valora la credibilidad.",
    v: [
      "Seguridad actual=Primera cuestión que se resuelve, antes de elegir una terapia",
      "Contacto sin protección=Situación en la que no se trabaja el recuerdo del trauma",
      "Miedo ante peligro real=Respuesta adecuada, no un síntoma que haya que reducir",
      "Seguimiento=Se ofrece a todos, porque las dificultades pueden aparecer más tarde",
      "Coordinación=Saber quién más interviene y quién informa a la familia de cada paso",
      "Vida diaria=Dónde duerme, quién le lleva al colegio y qué rutinas conserva",
      "Registro del terapeuta=Anota lo espontáneo, lo preguntado, lo trabajado y la fecha",
      "Indicación de tratamiento=Presencia de síntomas o malestar que interfieren en su vida"
    ],
    g: [
      "Mientras la situación no es segura, lo que espera es el trabajo directo con el ___.|recuerdo|cuidador|sueño",
      "El tratamiento se propone cuando hay síntomas o malestar que ___ en la vida del niño.|interfieren|participan|influyeron",
      "Por norma, para tratar a un niño que sufre ___ esperar al juicio.|no hay que|conviene|es obligado",
      "Si durante el tratamiento surgen indicios nuevos, el terapeuta los ___.|comunica|investiga|descarta",
      "A todos los niños se les ofrece evaluación, información, apoyo y ___.|seguimiento|psicoterapia|medicación"
    ],
    tf: [
      "Si el niño sigue expuesto, enseñarle a relajarse para soportar la situación sería un error grave.|V",
      "Todo niño que ha sufrido abuso necesita psicoterapia.|F|Necesita evaluación, apoyo y seguimiento. La terapia se propone si hay síntomas o malestar que interfieren.",
      "Hasta que el niño esté protegido, el profesional no puede ofrecer ninguna ayuda.|F|Puede escuchar, informar, apoyar al cuidador y cuidar el sueño y las rutinas.",
      "En España conviene saber si ya se ha grabado la declaración del niño y coordinar los tiempos.|V"
    ],
    q: [
      "Una niña tiene pesadillas y sigue coincidiendo cada domingo con el familiar al que ha señalado. ¿Qué va primero?|Lograr que ese contacto termine|Empezar la narración del trauma|Entrenar la relajación en casa|Se comunica y se actúa con otros servicios. No se procesa el trauma ni se entrena la tolerancia mientras hay contacto sin protección.",
      "Un niño de 8 años no presenta síntomas tras revelar un abuso y está protegido. ¿Qué plan es razonable?|Informar, apoyar y hacer seguimiento|Iniciar una terapia larga preventiva|Cerrar el caso sin nuevas citas|No todos necesitan psicoterapia, pero las dificultades pueden aparecer más tarde.",
      "Una familia pregunta si debe aplazar la terapia hasta que acabe el juicio. ¿Qué respuesta es adecuada?|No por norma, pero hay que coordinarse|Sí, porque la terapia anula la declaración|Sí, porque solo el juez puede autorizarla|Negar ayuda a un niño que sufre añade daño. Conviene coordinarse con el juzgado o con el abogado.",
      "¿Qué función no corresponde al terapeuta?|Dictaminar sobre la credibilidad|Registrar lo que dice el niño|Apoyar al cuidador protector|El terapeuta mantiene su papel: ni investiga el delito ni emite dictámenes de credibilidad."
    ],
    inc: [
      "Sobre las condiciones para empezar|El miedo debe reducirse aunque el peligro continúe|El riesgo suicida se atiende antes que el recuerdo|Hace falta un adulto que crea al niño y actúe|Ante un peligro real, el miedo es una respuesta adecuada, y lo primero es proteger."
    ],
    seq: [],
    cls: [
      "Si la situación aún no es segura|Puede hacerse ya: escuchar e informar; apoyar al cuidador; cuidar el sueño y las rutinas|Debe esperar: narración del trauma; trabajo directo con el recuerdo"
    ] },
  { t: "La TF-CBT por dentro",
    tip: "La TF-CBT, de Cohen, Mannarino y Deblinger, dura unas 12–16 sesiones e incluye al cuidador no agresor. Sus componentes, resumidos en PRACTICE, se ordenan en tres tramos: estabilizar, narrar e integrar. El orden se adapta a cada niño. Dos desviaciones frecuentes son quedarse en la estabilización y pedir el relato en la primera sesión, y la exposición gradual evita ambas.",
    v: [
      "TF-CBT=Terapia cognitivo-conductual centrada en el trauma para menores y su cuidador",
      "PRACTICE=Acrónimo inglés de los componentes de la TF-CBT",
      "Psicoeducación=Explicar qué es el abuso, las reacciones frecuentes y de quién es la responsabilidad",
      "Estabilización=Primer tramo: información, pautas parentales, regulación y afrontamiento",
      "Relato del trauma=Componente central, que el niño construye poco a poco revisando ideas dañinas",
      "Exposición in vivo=Acercamiento a situaciones seguras que se evitan porque recuerdan lo ocurrido",
      "Exposición gradual=Acercarse al recuerdo poco a poco, de menor a mayor dificultad",
      "Cuidador no agresor=Adulto de referencia que no cometió el abuso y puede proteger y apoyar"
    ],
    g: [
      "La TF-CBT suele durar unas ___ sesiones, y algo más si el trauma es complejo.|12–16|4–6|30–40",
      "La TF-CBT fue desarrollada por Cohen, Mannarino y ___.|Deblinger|Hershkowitz|Trowell",
      "Si el problema principal es de conducta, ganan peso las pautas ___.|parentales|escolares|cognitivas",
      "La exposición in vivo se dirige a situaciones ___ que el niño evita.|seguras|peligrosas|imaginadas",
      "Las sesiones conjuntas de niño y cuidador pertenecen al tramo de ___.|integración|estabilización|narración"
    ],
    tf: [
      "Si no hay un cuidador protector, puede participar otro adulto estable, como un educador de referencia.|V",
      "La TF-CBT es una terapia dirigida solo al niño, sin participación de los adultos.|F|Incluye al cuidador no agresor como parte del tratamiento. Es la trampa típica.",
      "En la TF-CBT se habla del abuso por su nombre desde el principio, con intensidad creciente.|V",
      "Prolongar meses la relajación y el juego es la opción más prudente antes de abrir el tema.|F|Es una desviación: el niño puede entender que ni el adulto se atreve a nombrarlo."
    ],
    q: [
      "Tras cuatro meses de relajación y juego, un terapeuta sigue sin nombrar lo ocurrido por miedo a dañar al niño. ¿Qué desviación comete?|Quedarse en la estabilización|Precipitar la narración|Saltarse la psicoeducación|Quedarse en la estabilización transmite que lo ocurrido es tan terrible que no puede nombrarse.",
      "Una niña protegida evita la piscina, un lugar seguro que le recuerda lo ocurrido. ¿Qué componente de la TF-CBT lo aborda?|La exposición in vivo|La seguridad futura|La psicoeducación|Es el acercamiento gradual a situaciones seguras que se evitan porque recuerdan lo ocurrido.",
      "¿Cómo debe trabajarse la seguridad futura?|Sin sugerir que debió usarla entonces|Señalando qué errores cometió el niño|Como primer componente del tratamiento|Se enseñan habilidades para pedir ayuda sin culpar. En PRACTICE es el último componente.",
      "¿Por qué el cuidador tiene un tiempo propio en paralelo?|Para expresar su malestar sin cargar al niño|Para relatar lo ocurrido en lugar del niño|Para evaluar si es apto para la custodia|Puede hablar de su rabia o su culpa sin que el niño tenga que consolarle, y ensaya cómo responder."
    ],
    inc: [
      "Sobre los componentes de la TF-CBT|La narración se pide en la primera sesión|Las sesiones conjuntas se preparan antes|La seguridad se adelanta si surge un peligro|La narración llega tras la estabilización. Pedirla sin vínculo ni recursos es una desviación."
    ],
    seq: [
      "Componentes PRACTICE|Psicoeducación y pautas parentales>Relajación>Afecto>Cognición>Relato del trauma>Exposición in vivo>Sesiones conjuntas>Seguridad futura"
    ],
    cls: [
      "Tramo de la TF-CBT|Estabilizar: psicoeducación; relajación; manejo del afecto|Narrar: relato del trauma; revisión de ideas dañinas|Integrar: exposición in vivo; sesiones conjuntas; seguridad futura"
    ] },
  { t: "Qué dice la evidencia",
    tip: "La TF-CBT es el tratamiento con más ensayos en el TEPT infantil. Caro et al. (2023) hallan certeza muy baja al limitarse al abuso sexual y Hoppen et al. (2025) apoyan con claridad la TF-CBT en cualquier trauma. No se contradicen: responden a preguntas distintas con muestras distintas. «Certeza muy baja» no significa ineficaz. Y más largo no siempre es mejor (Deblinger et al., 2011).",
    v: [
      "Cohen et al. (2004)=Compararon la TF-CBT con la terapia centrada en el niño en 229 menores",
      "Deblinger et al. (2011)=Variaron la duración y la narración en 210 niños de 4 a 11 años",
      "Caro et al. (2023)=Revisión Cochrane en red limitada a tratamientos tras abuso sexual",
      "Hoppen et al. (2025)=Reunieron 70 ensayos de TEPT infantil tras cualquier trauma",
      "Macdonald et al. (2012)=Revisión Cochrane previa con mejoras moderadas en TEPT y evidencia limitada",
      "Certeza de la evidencia=Confianza en que el efecto estimado se acerque al efecto real",
      "Metaanálisis en red=Compara varios tratamientos a la vez, de forma directa e indirecta",
      "Comparación activa=Grupo de control que recibe otra terapia, no una lista de espera"
    ],
    g: [
      "Caro et al. (2023) calificaron la certeza de ___ en todas las comparaciones.|muy baja|moderada|muy alta",
      "En Deblinger et al. (2011), ocho sesiones ___ narración fue lo más eficaz para el miedo y la ansiedad.|con|sin|tras",
      "En Hoppen et al. (2025), con participación de los padres, la TF-CBT ___ a las terapias no centradas en el trauma.|superaba|igualaba|cedía",
      "Al limitar los ensayos al abuso sexual, la estimación pierde ___.|precisión|validez|interés",
      "En Cohen et al. (2004), el grupo de comparación recibía una terapia ___.|activa|grupal|farmacológica"
    ],
    tf: [
      "En Deblinger et al. (2011) mejoraron los cuatro grupos.|V",
      "Una certeza muy baja demuestra que el tratamiento no funciona.|F|Significa que el efecto real podría ser bastante distinto del estimado, no que sea nulo.",
      "Caro et al. (2023) y Hoppen et al. (2025) se contradicen sobre la misma pregunta.|F|Preguntan cosas distintas: tratamientos tras abuso sexual y tras cualquier trauma.",
      "Aplicar al abuso sexual lo hallado con otros traumas es una suposición razonable, no una demostración.|V"
    ],
    q: [
      "Una madre pregunta si la terapia propuesta curará a su hijo. ¿Qué respuesta se ajusta a la evidencia?|«Es la mejor estudiada, y mediremos si avanza»|«Funciona siempre, solo hay que terminarla»|«No hay pruebas de que sirva, pero probaremos»|Informa sin exagerar ni desanimar: muchos niños mejoran, no se garantiza el resultado y se mide.",
      "¿En qué destacaron las dieciséis sesiones sin narración en Deblinger et al. (2011)?|En conducta y pautas parentales|En los síntomas de ansiedad|En el miedo a los recuerdos|Para el miedo y la ansiedad destacaron las ocho sesiones con narración.",
      "¿Por qué tiene valor la ventaja de la TF-CBT en Cohen et al. (2004)?|Porque se comparó con otra terapia|Porque se comparó con no hacer nada|Porque se midió solo en los padres|El grupo de comparación recibía una terapia centrada en el niño, no una lista de espera.",
      "¿Qué hallaron Caro et al. (2023) al terminar dos de las terapias?|Una posible reducción del TEPT|Una reducción segura del TEPT|Un aumento claro del TEPT|Dos terapias podrían reducir el TEPT, con certeza muy baja. En otros resultados no había pruebas claras."
    ],
    inc: [
      "Sobre la evidencia de los tratamientos|Duplicar las sesiones duplica la mejoría|La TF-CBT reúne más ensayos que otras opciones|El componente prioritario depende del problema|En Deblinger et al. (2011) mejoraron los grupos de 8 y de 16 sesiones: más largo no siempre es mejor."
    ],
    seq: [],
    cls: [
      "Revisión o metaanálisis|Caro et al. (2023): solo abuso sexual; 22 ensayos; certeza muy baja|Hoppen et al. (2025): cualquier trauma; 70 ensayos; apoyo claro a la TF-CBT"
    ] },
  { t: "EMDR y otras opciones",
    tip: "EMDR redujo los síntomas de forma similar a la TF-CBT en Diehle et al. (2015), pero no hallar diferencias no demuestra equivalencia y hay pocos estudios centrados en el abuso sexual. La exposición prolongada y Letting the Future In tienen apoyos más limitados. Los fármacos no son primera línea para el TEPT infantil. No deben usarse la recuperación de recuerdos, la abreacción forzada, el contacto físico impuesto ni los careos.",
    v: [
      "Diehle et al. (2015)=Compararon TF-CBT y EMDR sin hallar diferencias significativas",
      "Foa et al. (2013)=Probaron la exposición prolongada con 61 chicas adolescentes",
      "Letting the Future In=Intervención británica para menores que han sufrido abuso sexual",
      "Carpenter et al. (2016)=Evaluaron un programa británico con 242 participantes de 6 a 16 años",
      "Trowell et al. (2002)=Compararon terapia individual y de grupo en 71 chicas",
      "Fármacos en TEPT infantil=No son la primera línea y se valoran siempre desde psiquiatría",
      "Recuperar recuerdos=Práctica desaconsejada que puede crear recuerdos falsos",
      "Abreacción=Descarga emocional forzada, que no debe usarse"
    ],
    g: [
      "En Trowell et al. (2002), la terapia ___ fue mejor para el TEPT.|individual|de grupo|familiar",
      "Letting the Future In produjo poco cambio en los menores de ___ años.|8|12|14",
      "En Foa et al. (2013), la ventaja de la exposición prolongada se mantenía a los ___ meses.|12|24|36",
      "En Hoppen et al. (2025), EMDR superó a los controles ___.|pasivos|activos|clínicos",
      "Contar solo a quienes terminan un programa suele ___ al tratamiento.|favorecer|perjudicar|invalidar"
    ],
    tf: [
      "No encontrar diferencias entre dos terapias en un ensayo demuestra que son equivalentes.|F|No lo demuestra. En Diehle et al. (2015) no hubo diferencias significativas, y eso es distinto.",
      "Enfrentar al niño en un careo con la persona señalada es una práctica que no debe usarse.|V",
      "La medicación es la primera línea para el TEPT infantil.|F|No lo es. Puede valorarse por otros motivos, como una depresión grave, desde psiquiatría.",
      "La preferencia del menor y de su cuidador cuenta al elegir el tratamiento.|V"
    ],
    q: [
      "Un adolescente protegido con TEPT rechaza escribir, pero acepta hablar. ¿Qué debe hacer su terapeuta?|Ofrecerle opciones con apoyo y medir síntomas|Aplazar la ayuda hasta que acepte escribir|Derivarlo a psiquiatría para medicarlo|Se cuenta con su preferencia, se explican las opciones y se mide al inicio y cada pocas semanas.",
      "A mitad del tratamiento, una adolescente no mejora. ¿Qué conviene revisar antes de pensar que «no colabora»?|La seguridad, el vínculo y la formulación|La veracidad de todo lo que ha contado|La necesidad de confrontar a la familia|Antes de atribuirlo a la adolescente, se revisan la seguridad, el vínculo y la formulación.",
      "Un centro propone abrazar a los niños aunque no quieran, como técnica «reparadora». ¿Cómo se valora?|No debe usarse: es contacto impuesto|Es válida si la familia lo autoriza|Es útil al terminar el tratamiento|El contacto físico impuesto no debe usarse, aunque se presente como reparador.",
      "¿Qué limita las conclusiones de Trowell et al. (2002)?|No tener un grupo sin tratamiento|No incluir a chicas en la muestra|No medir los síntomas del TEPT|Sin ese grupo no se sabe qué parte de la mejoría se debió al paso del tiempo."
    ],
    inc: [
      "Sobre EMDR en menores|Ha demostrado ser superior a la TF-CBT|Es razonable si el profesional está formado|Cuenta con pocos estudios sobre abuso sexual|Diehle et al. (2015) hallaron reducciones similares, sin diferencias significativas."
    ],
    seq: [],
    cls: [
      "Lugar en la práctica|Opciones estudiadas: EMDR; exposición prolongada; Letting the Future In|No deben usarse: hipnosis para recuperar recuerdos; descarga emocional forzada; careos con la persona señalada"
    ] }
] }
);

// SAIMAP Psicología · Abuso infantil · Unidades 13–16
window.COURSE.units.push(
{ n: 13, t: "En la consulta con niños y adolescentes", cap: 5, pir: "baja", mods: [
  { t: "Vínculo y regulación",
    tip: "La consulta ofrece lo contrario de lo vivido: claridad, elección y ausencia de secretos impuestos. El vínculo se apoya en la previsibilidad, el permiso, los límites claros y la distancia corporal. La fase de regulación es breve: su meta es poder seguir, no eliminar toda la ansiedad antes de avanzar.",
    v: [
      "Encuadre=Reglas claras de la consulta: tiempos, objetivos, confidencialidad y derecho a parar",
      "Previsibilidad=Decir cuánto dura la sesión, qué se hará y cuándo termina, y avisar de los cambios",
      "Permiso y elección=Ofrecer opciones reales y detenerse de verdad cuando el menor lo pide",
      "Límites de la confidencialidad=Qué queda entre los dos y qué habrá que contar para protegerle",
      "Termómetro emocional=Escala de 0 a 10 para medir la intensidad de lo que se siente y decidir qué hacer",
      "Orientación al presente=Mirar alrededor, decir dónde está, qué día es y quién le acompaña",
      "Aquiescencia=Decir que sí a todo para agradar",
      "Evitación compartida=Riesgo de alargar sin fin la fase de regulación"
    ],
    g: [
      "La respiración lenta se practica cuando el niño está ___, no solo en plena crisis.|tranquilo|alterado|cansado",
      "Entre los 2 y los 5 años, el papel del cuidador en la terapia es ___.|central|pactado|secundario",
      "Con adolescentes, lo que se comparte con el cuidador se ___.|pacta|oculta|impone",
      "Con un niño con discapacidad se parte de su nivel de ___.|comprensión|escolaridad|edad",
      "Con un niño de 6 a 11 años se proponen sesiones ___ con el cuidador y algunas conjuntas.|paralelas|únicas|nocturnas"
    ],
    tf: [
      "Preguntar «¿quieres parar?» solo sirve si, cuando el niño dice que sí, de verdad se para.|V",
      "La regulación debe prolongarse hasta que desaparezca toda la ansiedad del niño.|F|Es una fase breve. Su meta es poder seguir, y si dura indefinidamente se convierte en evitación compartida.",
      "Desde el principio conviene explicar al menor para qué viene a la consulta.|V",
      "Al empezar conviene decir a los niños pequeños que solo se viene a jugar, para no asustarlos.|F|Fingir que se trata solo de jugar confunde. Se explica el motivo con palabras sencillas y sin exigir que lo cuente."
    ],
    q: [
      "Un niño de diez años contesta «me da igual» a todo. ¿Qué respuesta del terapeuta encaja mejor con el encuadre propuesto?|Darle un modo de cambiar de tema|Anotar que no tiene interés en venir|Insistir hasta que elija una respuesta|Una tarjeta para cambiar de tema, respetada siempre, le permite comprobar que en esa sala su «no» cuenta.",
      "Un niño busca un abrazo de su terapeuta al despedirse. ¿Qué respuesta es más adecuada?|Responder con calidez y una alternativa|Rechazarlo y explicarle que no es correcto|Aceptarlo siempre para reforzar el vínculo|El contacto físico no es necesario. Se responde con calidez y una alternativa, sin rechazo ni reproche.",
      "Tras explicar una tarea, una niña con discapacidad intelectual contesta «sí, sí». ¿Cómo se comprueba que la ha entendido?|Pedirle que explique lo entendido|Dar por bueno que está de acuerdo|Repetirle varias instrucciones juntas|Puede haber aquiescencia. Se le pide que explique con sus medios lo que ha entendido y se da una instrucción cada vez.",
      "¿Qué debe saber un adolescente sobre la confidencialidad?|Qué habrá que contar para protegerle|Que todo lo que diga quedará en secreto|Que sus padres leerán todas las notas|Los límites claros incluyen explicar qué queda entre los dos y qué habrá que comunicar para protegerle."
    ],
    inc: [
      "Sobre el vínculo en la consulta|Es un preámbulo amable previo a la terapia|Se apoya en opciones reales y en poder parar|Incluye avisar de los cambios con antelación|Ofrecer claridad, elección y ausencia de secretos impuestos no es un preámbulo: ya forma parte de la terapia."
    ],
    seq: [],
    cls: [
      "Método de trabajo según la edad|2–5 años: juego y cuentos; sesiones breves; cuidador central|6–11 años: dibujo y cómic; práctica en casa; sesiones paralelas|12–17 años: conversación directa; objetivos acordados; formatos digitales"
    ] },
  { t: "Culpa y vergüenza",
    tip: "Decir «no fue culpa tuya» es verdad y hay que decirlo, pero no suele bastar. Primero se explora por qué el niño cree lo contrario y después se separa lo que desearía haber hecho de la responsabilidad de quien tenía el poder. La culpa dice «hice algo malo» y la vergüenza dice «soy malo».",
    v: [
      "Culpa=Sentirse responsable de un acto: «hice algo malo»",
      "Vergüenza=Sentirse defectuoso como persona: «estoy estropeado»",
      "Tarta de responsabilidad=Técnica cognitiva que reparte y revisa lo que el niño se atribuye",
      "Deseo retrospectivo=«Ojalá lo hubiera contado antes», formulado con lo que se sabe hoy",
      "Criterio de responsabilidad=Quién tenía el poder, quién sabía que estaba mal y quién decidió hacerlo",
      "Función de la culpa=Creer que se podrá evitar que se repita, menos aterrador que la indefensión",
      "Inmovilidad=Respuesta posible ante el miedo que no supone consentimiento",
      "Cohen et al. (2004)=Ensayo en que la TF-CBT mejoró vergüenza y atribuciones más que otra terapia"
    ],
    g: [
      "En la tarta de responsabilidad, los trozos los revisa el ___ a partir de preguntas.|niño|terapeuta|cuidador",
      "«Soy malo» o «estoy estropeado» son frases propias de la ___.|vergüenza|culpa|ambivalencia",
      "Sentirse culpable puede resultar menos aterrador que la ___.|indefensión|tristeza|soledad",
      "Una mueca del profesional puede ___ la idea de que aquello no se puede decir.|confirmar|corregir|aliviar",
      "En el ensayo de Cohen et al. (2004), la TF-CBT se comparó con una terapia centrada en ___.|el niño|la familia|el cuerpo"
    ],
    tf: [
      "Echar de menos a quien abusó y estar enfadado con él son sentimientos compatibles.|V",
      "Para aliviar la culpa conviene asegurar al niño que no pudo hacer nada en absoluto.|F|Ese extremo puede dejarlo más indefenso. Hizo lo que pudo con lo que sabía, y contarlo fue una acción valiente.",
      "La culpa y la vergüenza son dos nombres de la misma emoción.|F|La culpa se refiere a un acto, «hice algo malo». La vergüenza afecta a la persona entera, «soy malo».",
      "A veces la idea de culpa procede de lo que le hizo creer quien abusó.|V"
    ],
    q: [
      "Un niño dice: «Fue culpa mía porque volví a su casa». ¿Cuál es la respuesta terapéutica más completa?|Explorar por qué lo cree y revisarlo con él|Repetirle que no fue culpa suya y cambiar de tema|Pedirle que explique por qué decidió volver|Tranquilizar es necesario, pero no basta. Pedir explicaciones por haber vuelto puede aumentar la culpa.",
      "¿Qué pregunta ayuda mejor a revisar la tarta de responsabilidad?|«¿Qué trozo le pondrías a una amiga?»|«¿Por qué no lo contaste enseguida?»|«¿No ves que tu trozo es demasiado grande?»|Pensar en una amiga de su edad le permite revisar el reparto sin que el terapeuta lo corrija ni lo cuestione.",
      "Una niña cuenta que echa de menos a su abuelo, que abusó de ella. ¿Qué conviene responder?|Que puede quererle y saber que obró mal|Que ese cariño irá pasando con la terapia|Que echarle de menos indica que no fue grave|El afecto se acoge sin escandalizarse: se puede querer a alguien y saber que lo que hizo estuvo mal.",
      "Un niño baja la mirada y cambia de tema al hablar de lo ocurrido. ¿Qué conviene decirle?|«A muchos les da vergüenza. ¿Y a ti?»|«Mírame cuando hablamos de esto»|«No tienes motivos para sentir eso»|Se da nombre a la vergüenza con un tono sereno, sin exigirle nada ni negar lo que siente."
    ],
    inc: [
      "Sobre el trabajo con la culpa|Quien no escuchó tiene la misma responsabilidad que quien abusó|«Ojalá lo hubiera contado» es un deseo legítimo|Se pregunta desde cuándo lo piensa y si alguien se lo dijo|Hay sitio para el enfado con quien no escuchó, pero sin igualar su papel con el de quien abusó."
    ],
    seq: [],
    cls: [
      "Emoción que expresa la frase|Culpa: «hice algo malo»; «no dije nada»; «acepté el regalo»|Vergüenza: «soy malo»; «estoy estropeado»"
    ] },
  { t: "Narrar lo ocurrido",
    tip: "La narración es un relato propio y gradual que busca que el recuerdo deje de mandar. No es un interrogatorio, no busca datos nuevos y no sirve como prueba. Se comparte con el cuidador solo si es protector, está preparado y el niño quiere. La exposición in vivo usa recordatorios seguros, nunca peligros reales.",
    v: [
      "Narración del trauma=Relato gradual de lo vivido, con emociones e ideas, con fin terapéutico",
      "Exposición in vivo=Afrontar paso a paso cosas inofensivas que se evitan por asociarlas a lo ocurrido",
      "Recordatorio seguro=Señal inofensiva que evoca lo ocurrido y puede afrontarse sin peligro",
      "Procesar=Releer el relato y detenerse en frases como «debí darme cuenta»",
      "Crisis suicida=Contraindicación temporal, no definitiva, para narrar",
      "Preparar al cuidador=Hablarlo antes con él, a solas, para que escuche sin derrumbarse",
      "Documentar el método=Cautela para que nadie confunda el relato terapéutico con una declaración",
      "Deblinger et al. (2011)=Estudio en que mejoraron también los grupos sin narración"
    ],
    g: [
      "El peligro actual es una contraindicación ___ de la narración.|temporal|definitiva|dudosa",
      "En la narración se avanza por capítulos, de lo ___ difícil a lo más difícil.|menos|más|igual de",
      "Evitar a la persona que abusó es una forma de ___, no un síntoma que haya que corregir.|protección|disociación|sugestión",
      "Para que el recuerdo deje de mandar, las ideas dañinas salen a la luz y se ___.|revisan|evitan|prohíben",
      "Si hay un procedimiento judicial abierto, el momento de la narración se ___.|coordina|suprime|adelanta"
    ],
    tf: [
      "Es normal que falten partes en la narración, y no hace falta contarlo todo.|V",
      "Si el niño se pone nervioso al hablar de lo ocurrido, hay que renunciar a la narración.|F|El nerviosismo o la tristeza no bastan por sí solos. Se aplaza ante un peligro actual o una crisis suicida.",
      "Hablar del abuso en terapia retraumatiza al niño.|F|Los tratamientos con narración mejoran los síntomas. Daña obligar a contar, repetirlo ante muchos adultos o hacerlo sin protección.",
      "Está en debate si la narración detallada es necesaria para todos los niños.|V"
    ],
    q: [
      "¿Cuál es el fin de la narración del trauma?|Procesar el recuerdo y sus ideas dañinas|Obtener detalles que sirvan como prueba|Comprobar si el relato se mantiene igual|Tiene un fin terapéutico, no de prueba ni de comprobación del relato.",
      "Una chica de doce años ha grabado su relato y quiere que su madre oiga solo el último episodio. La madre es protectora y está preparada. ¿Qué se hace?|Se respeta lo que ella ha decidido|Se le pide que comparta el relato entero|Se entrega el relato completo a la madre|El relato se comparte si el cuidador es protector, está preparado y el menor quiere. Ella decide qué parte.",
      "¿Qué actividad es una exposición in vivo adecuada?|Volver a usar un ascensor seguro|Saludar a quien abusó en una reunión|Ir a la casa donde vive esa persona|Solo se practica con recordatorios seguros, nunca con peligros reales ni con la persona que abusó.",
      "Durante la narración, un niño cuenta algo que indica un riesgo nuevo para su primo. ¿Qué corresponde hacer?|Comunicarlo para proteger al primo|Guardarlo hasta acabar la narración|Interrogarle hasta tener una prueba|Si aparece un riesgo nuevo para él o para otros, se comunica. No se investiga desde la terapia."
    ],
    inc: [
      "Sobre la narración del trauma|El terapeuta rellena los huecos del relato|Puede hacerse como cuento, cómic o audio|Cada sesión procura terminar en calma|El terapeuta no presiona para obtener detalles ni rellena huecos. Es normal que falten partes."
    ],
    seq: [
      "Secuencia de la narración|Explicar el porqué con una imagen>Elegir el formato>Empezar por lo fácil>Avanzar por capítulos>Procesar lo relatado>Cerrar mirando adelante"
    ],
    cls: [
      "¿Con qué se practica la exposición in vivo?|Recordatorio seguro: una colonia; un tipo de coche; dormir con la luz apagada|Peligro real que se evita: la persona que abusó; la casa donde vive esa persona"
    ] },
  { t: "Cuerpo, límites y sexualidad",
    tip: "Callar sobre el cuerpo no protege: el tratamiento incluye educación acorde a la edad. La conducta sexualizada obliga a evaluar, pero no prueba un abuso ni convierte al niño en un peligro. Lo que se asocia a mejores resultados es formar a los cuidadores en el manejo de la conducta (St. Amand et al., 2008).",
    v: [
      "Conducta sexualizada=Gestos o juegos insistentes o impropios de la edad que obligan a evaluar",
      "St. Amand et al. (2008)=Análisis de 11 estudios con 18 tratamientos para problemas de conducta sexual",
      "Formar a los cuidadores=Elemento ligado a mejores resultados en niños con conducta sexual problemática",
      "Privacidad=Saber qué se hace a solas, cerrar puertas y respetar turnos en el baño",
      "Reglas sobre el tacto=Se pide permiso, se puede decir que no y el no se respeta",
      "Redirigir=Llevar al niño a otra actividad tras recordarle la norma",
      "Reconocer=Decir en voz alta que el niño ha respetado los límites",
      "Nombres correctos=Llamar a las partes del cuerpo por su término, con el mismo tono que codo"
    ],
    g: [
      "Una conducta sexualizada ___ por sí misma un abuso.|no prueba|demuestra|descarta",
      "La norma se recuerda al niño en ___, sin sermón ni castigo humillante.|una frase|una charla|un escrito",
      "Trasladar a un niño técnicas pensadas para un agresor adulto puede ___.|estigmatizarlo|protegerlo|regularlo",
      "El abuso ___ la orientación sexual.|no causa|determina|modifica",
      "Los límites se enseñan para ganar ___, no porque su falta explicara el abuso.|libertad|obediencia|prudencia"
    ],
    tf: [
      "Las reglas sobre pedir permiso valen también para los adultos de la familia.|V",
      "Los componentes copiados de programas para agresores adultos son los que mejor funcionan en niños.|F|St. Amand et al. (2008) ligaron los mejores resultados a formar a los cuidadores en el manejo de la conducta.",
      "Tras un abuso conocido, la conducta sexualizada puede ser una forma de calmarse o de buscar atención.|V",
      "Tras un abuso es mejor no hablar de sexualidad con el menor, para protegerlo.|F|Callar no protege: lo deja a solas con lo que aprendió de quien abusó. Se ofrece educación acorde a la edad."
    ],
    q: [
      "Unos abuelos cuentan alarmados que su nieto de seis años hace en el salón algo que es privado. No hay coacción ni otros niños implicados. ¿Qué se acuerda?|Una frase común, calma y registro|Un castigo firme cada vez que ocurra|Una denuncia, porque prueba un abuso|Se acuerda una frase única, no reírse ni gritar y anotar la frecuencia. La conducta por sí sola no prueba un abuso.",
      "Al practicar límites con una niña, ¿qué mensaje conviene añadir?|«Es para que tengas más opciones»|«Así no te habría pasado aquello»|«Desde ahora te proteges tú sola»|Se aclara que lo ocurrido no fue por no saber decir que no. El entrenamiento es para ganar libertad.",
      "Un adolescente pregunta si se nota al mirarle lo que vivió. ¿Qué respuesta se ajusta al temario?|Decirle con claridad que no se nota|Derivarle a un estudio psicológico|Decirle que depende de cada persona|Las preguntas inesperadas se contestan con información clara: no se nota al mirarle.",
      "¿Qué se hace primero ante una conducta sexualizada de un niño?|Parar la conducta con calma|Reconocer que respeta límites|Vigilar mejor el sueño y el baño|Primero se para con calma. Después se recuerda la norma, se redirige, se supervisa y se reconoce el avance."
    ],
    inc: [
      "Sobre la educación tras un abuso|Lo vivido decide la vida sexual futura|Nadie debería pedirle un secreto que pesa|Con adolescentes incluye el consentimiento|Muchos se preguntan si podrán tener una vida sexual satisfactoria. Lo vivido no lo determina."
    ],
    seq: [
      "Respuesta ante la conducta sexualizada|Parar con calma>Recordar la norma>Redirigir a otra actividad>Supervisar más>Reconocer cuando respeta los límites"
    ],
    cls: [] }
] },
{ n: 14, t: "La familia después de la revelación", cap: 5, pir: "baja", mods: [
  { t: "El cuidador no agresor",
    tip: "Es el adulto que cuida del niño y no ha participado en el abuso. Necesita información, apoyo emocional, atención a su propia victimización y ayuda en la crianza (van Toledo y Seymour, 2013). La ambivalencia no equivale a desproteger: lo que se valora son las conductas.",
    v: [
      "Cuidador no agresor=Adulto que cuida del niño y no ha participado en el abuso",
      "Ambivalencia=Sentimientos opuestos a la vez que no equivalen por sí solos a desproteger",
      "Conducta protectora=Lo que se hace para impedir el daño, más allá de lo que se siente",
      "Van Toledo y Seymour (2013)=Revisión que agrupa en cuatro las necesidades de estos adultos",
      "Elliott y Carnes (2001)=Señalan que las madres suelen creer a sus hijos, del todo o en parte",
      "Bolen y Gergely (2015)=Hallaron asociaciones débiles entre el apoyo y la evolución del niño",
      "Hoppen et al. (2025)=Red de ensayos favorable a la TF-CBT con participación de los padres",
      "Trauma propio reactivado=Experiencia anterior del cuidador que la revelación puede despertar"
    ],
    g: [
      "Las necesidades del cuidador se atienden en un espacio suyo, ___ el niño delante.|sin|con|tras",
      "En Hoppen et al. (2025), la TF-CBT con padres superó a las terapias no centradas en el trauma con una g de ___.|0,35|0,17|0,82",
      "Conviene que el cuidador se desahogue con otro ___, no con el niño.|adulto|hijo|menor",
      "Tras la revelación conviene mantener los ___ de siempre, con calma.|límites|secretos|silencios",
      "Si el cuidador no protege, primero se pregunta qué lo dificulta y después se ___.|actúa|espera|castiga"
    ],
    tf: [
      "Muchas madres apoyan a sus hijos aunque duden o sientan pena por el agresor.|V",
      "Permitirle todo por pena ayuda al niño a recuperarse en las primeras semanas.|F|Conviene mantener los límites de siempre, con calma, junto con horarios, colegio y juegos.",
      "El peso exacto del apoyo del cuidador en la evolución del niño es un punto en debate.|V",
      "Conviene prometer al niño un buen resultado judicial para que esté tranquilo.|F|Es una de las cosas que conviene evitar. En su lugar, se le avisa de lo que va a pasar."
    ],
    q: [
      "Una madre cree a su hija, pero dice que siente pena por su marido. ¿Qué conviene hacer?|Valorar qué hace para proteger a la niña|Considerar probado que no la protege|Esperar a que desaparezca la ambivalencia|La ambivalencia es frecuente. Lo que se valora son las conductas de protección.",
      "Una madre repite: «Tendría que haberme dado cuenta». Ya se ha comprobado que la niña está a salvo. ¿Qué respuesta es mejor?|La responsabilidad es de quien abusó|Era del todo imposible haberlo visto|Conviene pensar por qué no lo vio|No se le asegura que era imposible verlo ni se le reprocha. Se sitúa la responsabilidad y se mira lo que haga hoy.",
      "¿Cuál es una de las cuatro necesidades que describen van Toledo y Seymour (2013)?|Ayuda en la crianza|Asesoría laboral|Mediación familiar|Son información, apoyo emocional, atención a su propia victimización y ayuda en la crianza.",
      "Un padre protector no sabe qué hacer en casa tras la revelación. ¿Qué se le aconseja?|Mantener colegio, horarios y juegos|Permitirlo todo durante unos meses|Pedir detalles para poder ayudarle|Conviene mantener la vida normal y los límites, y evitar interrogar, permitirlo todo o hablar del caso delante del niño."
    ],
    inc: [
      "Sobre el cuidador no agresor|Debe desahogarse con el niño para darle confianza|Puede ser la madre, el padre, una abuela o un acogedor|Puede sufrir pérdidas materiales, como una mudanza|Conviene que se desahogue con otro adulto, sin convertir al niño en su consuelo."
    ],
    seq: [],
    cls: [
      "Pautas para las primeras semanas|Conviene: decir «te creo»; mantener el colegio y los juegos; avisar de lo que va a pasar|Conviene evitar: pedir detalles; prometer un resultado judicial; hablar del caso ante el niño"
    ] },
  { t: "Los hermanos",
    tip: "Un hermano puede ser víctima, testigo, estar enfadado, sentirse culpable, tener celos o ser leal al agresor, incluso a la vez. Primero se evalúa su seguridad, después se le informa con una explicación verdadera y breve, y luego se cuida la relación entre ellos. Vigilar es tarea de los adultos.",
    v: [
      "Hermano testigo=Ha visto u oído algo que quizá no supo interpretar",
      "Hermano enfadado=Culpa a la víctima de que la familia se haya roto",
      "Hermano culpable=Cree que debió darse cuenta o avisar",
      "Hermano celoso=Percibe que toda la atención va a otro",
      "Hermano leal=Echa de menos a quien abusó y no sabe si puede decirlo",
      "Evaluar a los hermanos=Primer paso: empieza por su seguridad y usa preguntas abiertas",
      "Explicación a los hermanos=Verdadera, breve, acorde con la edad y respetuosa con la víctima",
      "Discreción=Lo que se pide a abuelos y tíos junto con no llevar recados"
    ],
    g: [
      "Si el señalado tuvo acceso a los hermanos, el ___ también es suyo.|riesgo|secreto|delito",
      "A los hermanos se les ofrece una conversación ___, con preguntas abiertas.|a solas|en grupo|con la víctima",
      "Un reproche a la víctima se corrige sin castigar la ___ que hay debajo.|emoción|mentira|culpa",
      "En el plan escrito, cada hermano debería tener su propia ___.|línea|denuncia|terapia",
      "El primer paso con los hermanos es ___.|evaluarlos|informarlos|separarlos"
    ],
    tf: [
      "Que un hermano eche de menos a quien abusó no lo convierte en mal hermano.|V",
      "Encargar al hermano mayor que vigile a la pequeña le ayuda a sentirse útil.|F|Vigilar es tarea de los adultos. No conviene nombrar al mayor guardián del pequeño.",
      "Explicar a los hermanos lo ocurrido exige darles los detalles para que comprendan.|F|No necesitan detalles, sino saber dónde dormirán, si seguirán en su colegio y a quién pueden preguntar.",
      "Un mismo hermano puede ocupar varias posiciones a la vez, como testigo y enfadado.|V"
    ],
    q: [
      "El hermano de una víctima está enfadado con ella. ¿Qué es lo más adecuado?|Escucharlo a solas, evaluarlo e informarle|Pedirle que la cuide para que se sienta útil|Dejarlo al margen hasta que termine el juicio|Puede ser víctima o testigo y necesita su propio espacio. Vigilar corresponde a los adultos.",
      "Un chico de 12 años se siente «un traidor» por echar de menos a su abuelo, que abusó de su hermana. ¿Qué hace bien el profesional?|Valida la pena y pregunta cómo ha estado él|Le explica que no debería sentir esa pena|Le pide que se disculpe con su hermana|Valida la pena, separa los buenos recuerdos de lo que hizo el abuelo y explora también la seguridad del chico.",
      "Al hablar con los hermanos aparecen indicios de que uno también sufrió abuso. ¿Qué procede?|Acoger, no interrogar y comunicar|Preguntarle detalles antes de avisar|Esperar a que lo cuente a sus padres|Se aplica lo mismo que ante cualquier indicio: acoger, no interrogar y comunicar.",
      "¿Qué se pide a la familia extensa?|Que ayude sin llevar recados|Que ayude a aclarar versiones|Que medie entre las dos partes|Pueden ofrecer comida, transporte y compañía, sin obligar al niño a escuchar versiones, tomar partido o recibir recados."
    ],
    inc: [
      "Sobre los hermanos tras la revelación|«El resto de los hijos, bien» ya es una valoración|Pueden haber sufrido abuso y no haberlo contado|Se evalúan sin dar por hecho que ha ocurrido algo|Esa frase no es una valoración. Cada hermano necesita que conste qué necesita, quién se ocupa y cuándo se revisa."
    ],
    seq: [
      "Pasos con los hermanos|Evaluarlos empezando por su seguridad>Informarles con una explicación breve>Cuidar la relación entre ellos"
    ],
    cls: [] },
  { t: "Contacto, perdón y reunificación",
    tip: "El contacto depende de la seguridad y de la decisión judicial o de protección, no de un pacto familiar ni del terapeuta. El perdón no es un objetivo terapéutico y la reunificación no es la meta por defecto. En Hanson y Morton-Bourgon (2005), negar el delito o mostrar poca empatía predijeron poco o nada la reincidencia.",
    v: [
      "Contacto=Todo trato con quien abusó: visitas, llamadas, regalos o recados",
      "Reunificación=Volver a convivir, decisión de protección y nunca meta por defecto",
      "Perdón=Decisión personal que puede aliviar, pero no es un objetivo terapéutico",
      "Interés sexual atípico=Uno de los principales predictores de reincidencia sexual",
      "Orientación antisocial=Junto al interés atípico, predice mejor que se vuelva a delinquir",
      "Hanson y Morton-Bourgon (2005)=Reunieron 82 estudios con 29.450 agresores sexuales",
      "Tratamiento del agresor=Propio, especializado y separado del que recibe el niño",
      "Terapia conjunta=Descartada si hay negación, riesgo o falta de decisión judicial"
    ],
    g: [
      "Los recados a través de una tía ___ contacto con quien abusó.|también son|dejan de ser|apenas son",
      "Negar el delito predijo ___ la reincidencia sexual.|poco o nada|en gran parte|casi siempre",
      "Que el niño diga «quiero verlo» se escucha, pero no elimina el ___.|riesgo|perdón|vínculo",
      "La decisión sobre la reunificación y su peso corresponden a los ___.|adultos|niños|hermanos",
      "La negación sigue contando porque ___ un trabajo conjunto honesto.|impide|garantiza|sustituye"
    ],
    tf: [
      "El niño puede cambiar de opinión sobre ver o no a quien abusó.|V",
      "Que alguien pida perdón llorando demuestra que ha dejado de ser peligroso.|F|Mostrar poca empatía o negar predijo poco o nada. Los principales predictores son el interés atípico y la orientación antisocial.",
      "Hay personas que se recuperan sin haber perdonado.|V",
      "El terapeuta de la víctima decide si puede retomarse el contacto con quien abusó.|F|Depende de la seguridad y de lo que decidan el juzgado o la entidad de protección. No lo decide él por su cuenta."
    ],
    q: [
      "La familia de una niña propone que su tío le pida disculpas en Navidad. Ella dice que irá si así su madre deja de discutir. ¿Cómo se entiende?|Como otra carga, no una elección libre|Como un deseo claro de reconciliación|Como señal de que el riesgo ha pasado|Acepta para que cese el conflicto. Se trabaja con la madre y la niña no tiene que dar explicaciones.",
      "Según Hanson y Morton-Bourgon (2005), ¿qué predice mejor la reincidencia sexual?|Interés atípico y orientación antisocial|Negación del delito y falta de empatía|Ausencia de una petición de perdón|La negación y la falta de empatía predijeron poco o nada.",
      "¿Cuándo queda descartada la terapia conjunta con quien abusó?|Cuando niega los hechos|Cuando la víctima es adolescente|Cuando sigue su propio tratamiento|También se descarta si existe riesgo o si no hay una decisión judicial que lo permita.",
      "Un niño oye repetidamente en casa: «Es tu padre, tienes que perdonarle». ¿Qué puede decirle el profesional?|Que no hace falta perdonar para estar bien|Que perdonar es el último paso del proceso|Que cuanto antes perdone, antes mejorará|Lo que daña es la presión. Si algún día quiere pensar en el perdón, lo decidirá él."
    ],
    inc: [
      "Sobre la reunificación|Es el premio a una terapia terminada|Exige un adulto que proteja y sepa parar|Se pregunta al niño a solas y sin presión|Es una decisión de protección, no la meta por defecto ni el premio a una terapia terminada."
    ],
    seq: [],
    cls: [
      "Predictores de reincidencia (Hanson y Morton-Bourgon, 2005)|Principales predictores: interés sexual atípico; orientación antisocial|Predicen poco o nada: negación del delito; poca empatía"
    ] },
  { t: "Cuando quien daña es otro menor",
    tip: "Hay dos errores opuestos: minimizar, «son cosas de niños», y etiquetar de por vida. Se habla de menor con conducta sexual dañina. La reincidencia sexual detectada fue del 4,92 % (Caldwell, 2016), baja pero no nula. Ante un abuso entre hermanos se separa, se comunica y se atiende a cada uno por su lado.",
    v: [
      "Conducta sexual dañina=La de un menor que coacciona o daña a otra persona",
      "Reincidencia detectada=Nuevos delitos que llegan a conocerse, sin incluir los ocultos",
      "Terapia multisistémica=Intervención con el joven, la familia, la escuela y el entorno",
      "Caldwell (2016)=Reunió 106 estudios con 33.783 menores juzgados por delitos sexuales",
      "Seto y Lalumière (2010)=Compararon en 59 estudios adolescentes con delitos sexuales y con otros",
      "Letourneau et al. (2009)=Ensayo favorable a trabajar con familia, escuela y entorno",
      "Minimizar=Error de decir «son cosas de niños» cuando hay coacción o insistencia",
      "Etiquetar=Error de llamar «agresor sexual» a un chico y dar su futuro por escrito"
    ],
    g: [
      "En los estudios de 2000 a 2015, la reincidencia sexual detectada fue del ___.|2,75 %|4,92 %|10,30 %",
      "En los estudios de 1980 a 1995, la reincidencia sexual detectada fue del ___.|10,30 %|4,92 %|2,75 %",
      "Haber sufrido abuso sexual distinguía a estos adolescentes, lo que invita a evaluar su propia ___.|victimización|inteligencia|credibilidad",
      "Si uno de los hermanos debe salir de casa, se procura que no sea ___.|la víctima|el mayor|el autor",
      "El deber legal de comunicar ___ cuando el autor es menor.|también rige|queda en pausa|no se aplica"
    ],
    tf: [
      "La expresión «menor con conducta sexual dañina» nombra lo que ha hecho sin reducirlo a eso.|V",
      "Un menor que ha abusado será un agresor sexual de adulto.|F|La reincidencia sexual detectada fue del 4,92 %. La mayoría no vuelve a ser detectada por un delito sexual.",
      "Como la reincidencia detectada es baja, no hace falta supervisar.|F|Bajo no significa cero, y lo que no se denuncia no aparece. La seguridad sigue siendo necesaria.",
      "Los padres pueden querer a ambos hijos y proteger a uno del otro.|V"
    ],
    q: [
      "Un chico de 14 años ha abusado de su hermana de 8. ¿Qué respuesta es correcta?|Separar, comunicar y atender a cada uno|Reunirlos en terapia para que se disculpe|Dejarlo estar si los padres lo castigaron|Primero la seguridad y comunicarlo a servicios sociales y a la fiscalía de menores. Después, evaluaciones y ayudas separadas.",
      "¿Cómo debe entenderse el 4,92 % de Caldwell (2016)?|Como la detectada en menores juzgados|Como la proporción real de nuevos abusos|Como prueba de que no hay que supervisar|Solo recoge lo que llega a conocerse en menores juzgados. Lo que no se denuncia no aparece.",
      "En el ensayo de Letourneau et al. (2009), ¿con qué se comparó la terapia multisistémica?|Con el tratamiento habitual|Con la terapia individual|Con una lista de espera|La multisistémica, con 67 jóvenes, obtuvo mejores resultados que el tratamiento habitual, con 60.",
      "Unos padres dicen que lo ocurrido entre sus hijos «son cosas de niños». Consta que hubo coacción. ¿Qué indica ese dato?|Que ya no se trata de un juego|Que será un agresor de adulto|Que no hace falta comunicarlo|Con coacción, insistencia o gran diferencia de edad o desarrollo ya no es juego. Tampoco es un destino."
    ],
    inc: [
      "Sobre los menores con conducta sexual dañina|Haber sufrido abuso implica que dañarán a otros|Pueden ser un compañero, un primo o un hermano|Se les hace responsables sin humillarlos|Seto y Lalumière invitan a evaluar su victimización, pero eso no significa que toda víctima vaya a dañar."
    ],
    seq: [
      "Orden de trabajo ante un abuso entre hermanos|Separar y supervisar>Comunicar>Atender a los dos por separado>Apoyar a los padres>Responsabilizar sin humillar"
    ],
    cls: [] }
] },
{ n: 15, t: "La terapia del hechizo y las huellas en la edad adulta", cap: 5, pir: "baja", mods: [
  { t: "Del dominio a la ayuda",
    tip: "Perrone y Nannini (1997) describen el abuso intrafamiliar como una influencia extrema con tres procesos: efracción, captación y programación. «Hechizo» es una metáfora clínica, no un diagnóstico ni una hipnosis demostrada. Los objetivos de ayuda son una propuesta de este temario y van en dirección contraria: recuperar el territorio, recuperar el sentido crítico y desactivar el programa.",
    v: [
      "Hechizo=Metáfora clínica de una influencia extrema, sin valor de diagnóstico",
      "Efracción=Proceso por el que el adulto irrumpe en el territorio del niño",
      "Captación=Proceso por el que el adulto atrae al niño y lo retiene",
      "Programación=Proceso que deja guiones que mantienen el dominio",
      "Recuperar el territorio=Volver a tener límites, intimidad y capacidad de decidir",
      "Recuperar el sentido crítico=Nombrar las trampas y separar lo propio de lo impuesto",
      "Desactivar el programa=Localizar señales y guiones que aún paralizan y restarles fuerza",
      "Doble mensaje=Comunicación que dice una cosa y transmite la contraria"
    ],
    g: [
      "Una persona que vivió mensajes dobles necesita, ante todo, ___.|claridad|autoridad|discreción",
      "Lo que este temario sabe del modelo del hechizo procede de fuentes ___.|secundarias|primarias|judiciales",
      "Donde hubo confusión, la ayuda busca recuperar el ___.|sentido crítico|territorio|vínculo",
      "Un terapeuta ___ puede ayudar más que uno fascinante que adivina y ordena.|previsible|enérgico|enigmático",
      "Según las fuentes secundarias, los autores advierten contra convertir a quien abusó en un ___.|monstruo|enfermo|extraño"
    ],
    tf: [
      "Los objetivos de ayuda de esta unidad son una propuesta del temario coherente con el modelo.|V",
      "El hechizo es un estado hipnótico demostrado en investigaciones.|F|Es una metáfora clínica: no designa magia, ni una hipnosis demostrada, ni un diagnóstico.",
      "Interpretar un desacuerdo como «resistencia» puede repetir el dominio.|V",
      "Comprender cómo se comunicaba quien abusó equivale a disculparlo.|F|Comprender no es disculpar. Se puede reconocer el cariño de algunos momentos y mantener que la responsabilidad es suya."
    ],
    q: [
      "Una adolescente baja la voz cada vez que nombra a su padre. ¿Qué hace la terapeuta en coherencia con deshacer el dominio?|Comenta lo que ve y le deja elegir|Le explica lo que significa el gesto|Le pide que lo repita en voz alta|No interpreta el gesto: comenta lo que observa y le pregunta si quiere seguir, cambiar de tema o parar.",
      "Una persona pregunta qué se escribirá en su informe. ¿Qué mensaje es claro?|«Te cuento qué escribiré y quién lo lee»|«No te preocupes, eso es asunto nuestro»|«Confía en mí, es por tu propio bien»|Se explica qué se va a hacer y por qué. Los otros mensajes repiten el dominio.",
      "En la propuesta de este temario, ¿qué objetivo responde a la efracción?|Recuperar el territorio|Desactivar el programa|Recuperar el sentido crítico|Donde hubo invasión se recupera el territorio: límites, intimidad y capacidad de decidir.",
      "¿Por qué puede perjudicar presentar a quien abusó como un monstruo?|Deja sola a la víctima que lo quería|Aumenta el riesgo de que reincida|Impide que la denuncia prospere|El monstruo resulta tan ajeno que impide entender cómo se comunicaba y aísla a la víctima que además lo quería."
    ],
    inc: [
      "Sobre el modelo del hechizo|El temario describe la técnica original de sus autores|Presenta el abuso intrafamiliar como influencia extrema|Sostiene que el adulto debilita el sentido crítico|El temario no ha consultado ese capítulo de la obra. Propone objetivos propios, coherentes con el modelo."
    ],
    seq: [],
    cls: [
      "Mensajes del profesional|Repite el dominio: «yo sé lo que te pasa»; «eso es una resistencia»; «si no hablas, no te curarás»|Mensaje claro: «dime si encaja o no»; «vamos a revisarlo»; «hoy podemos parar»"
    ] },
  { t: "Objetivos traducidos a la práctica",
    tip: "Un objetivo como «salir del hechizo» se traduce a tareas concretas y, siempre que se pueda, con apoyo empírico. La correspondencia es una propuesta de este temario. El territorio se trabaja con el encuadre y los límites, el juicio propio con psicoeducación y revisión de la culpa, y los guiones que paralizan con narración y exposición a recordatorios seguros. El progreso se mide en la vida de la persona.",
    v: [
      "Entrenar límites=Practicar en situaciones de ahora, empezando por lo fácil y seguro",
      "Psicoeducación=Explicar cómo funciona la manipulación: el secreto, el regalo con deuda",
      "Ejercicio de tres columnas=Lo que me decía, para qué le servía y lo que pienso yo ahora",
      "Guion que paraliza=Señal, como un tono de voz, que bloquea a alguien años después",
      "Exposición a recordatorios seguros=Práctica que se usa para restar fuerza a los guiones",
      "Vocabulario del modelo=Opcional: se pregunta y se emplean las palabras de la persona",
      "Medida del progreso=Menos síntomas, más actividades recuperadas y decisiones propias",
      "Tercera columna=La rellena la persona, nunca el terapeuta"
    ],
    g: [
      "La correspondencia entre procesos del modelo y prácticas es una propuesta de ___.|este temario|los autores|la CIE-11",
      "El entrenamiento en límites sirve para el ___.|presente|pasado|juicio",
      "Si la persona aún escribe «algo de culpa tuve», eso se ___.|explora|tacha|castiga",
      "El juicio propio se trabaja con ___ y con la revisión de la culpa.|psicoeducación|hipnosis|mediación",
      "El orden de los tres objetivos ___ obligatorio.|no es|debe ser|es siempre"
    ],
    tf: [
      "La imagen del hechizo alivia a algunas personas y a otras les hace sentirse débiles.|V",
      "Entrenar límites demuestra que en el pasado habría bastado con decir que no.|F|El entrenamiento sirve para el presente. Nunca sugiere que en el pasado bastaba con haber dicho que no.",
      "El progreso se mide por cuánto acepta la persona la teoría del hechizo.|F|Se mide en su vida: menos síntomas, más actividades recuperadas y decisiones que siente como suyas.",
      "La narración gradual y la exposición a recordatorios seguros son componentes de la TF-CBT.|V"
    ],
    q: [
      "Un chico se bloquea cuando su entrenador usa una expresión que también usaba quien abusó de él. ¿Qué trabajo es adecuado?|Distinguir a las personas y practicar|Dejar el deporte para evitar la frase|Explorar si el entrenador es peligroso|Se identifica la señal, se distingue a las dos personas, se preparan respuestas y se practica con permiso para parar.",
      "Una joven no quiere usar la palabra «hechizo» porque le parece infantil. ¿Qué hace la terapeuta?|Emplea las palabras de la joven|Insiste, porque el modelo lo exige|Interpreta el rechazo como dominio|No es obligatorio usar el vocabulario del modelo. La regla es preguntar y emplear sus palabras.",
      "En el ejercicio de tres columnas, ¿qué recoge la segunda ante «es nuestro secreto»?|Que nadie pudiera ayudarme|Que los secretos se pueden contar|Que el daño lo hizo él, no yo|La segunda columna indica para qué le servía el mensaje a quien abusó. Las otras opciones son ideas de la tercera.",
      "Aparecen síntomas disociativos graves durante el trabajo con los guiones. ¿Qué indica el temario?|Acudir a un marco más completo|Acelerar la exposición prevista|Volver al vocabulario del hechizo|Ante problemas graves de regulación o síntomas disociativos, la asignatura de TEPT ofrece un marco más completo."
    ],
    inc: [
      "Sobre la traducción de objetivos a tareas|La exposición incluye a la persona que abusó|Se empieza por límites fáciles y seguros|Las tareas procuran tener apoyo empírico|«Seguros» es la palabra esencial: nadie se expone a un peligro real ni a la persona que abusó."
    ],
    seq: [],
    cls: [
      "Del objetivo a la práctica|Territorio: pedir permiso; cerrar la puerta del cuarto; respetar un no|Juicio propio: psicoeducación; ejercicio de tres columnas; revisar la culpa|Guiones que paralizan: narración gradual; exposición a recordatorios seguros"
    ] },
  { t: "Valorar el modelo con ojo crítico",
    tip: "El modelo da palabras a la confusión y explica el abuso sin violencia visible, pero se apoya en la observación clínica y no se han localizado ensayos de una terapia basada en él. Si hay TEPT, se ofrece primero una terapia con ensayos, como la TF-CBT. El modelo puede acompañar como lenguaje, nunca como diagnóstico ni como prueba.",
    v: [
      "Observación clínica=Base en la que se apoya el modelo, a falta de ensayos localizados",
      "Trance=Término poco preciso del modelo, difícil de medir y de distinguir del miedo",
      "Aportación del modelo=Da lenguaje a la experiencia de quedar confuso ante alguien querido",
      "Riesgo de pasividad=Olvidar que muchos niños resisten como pueden",
      "Riesgo sistémico=Repartir entre toda la familia una responsabilidad de quien abusa",
      "Riesgo de sonar mágico=Esperar a un experto que rompa lo ocurrido con un solo acto",
      "Idea que no puede fallar=La que confirman tanto contar como desdecirse, y por eso no informa",
      "Honestidad con el paciente=Aclarar que la imagen no es diagnóstico y qué tratamiento tiene ensayos"
    ],
    g: [
      "El hechizo ___ como diagnóstico en el DSM-5-TR ni en la CIE-11.|no figura|está recogido|se propone",
      "En niños y adolescentes con TEPT se ofrece primero una terapia con ensayos, como la ___.|TF-CBT|hipnosis|mediación",
      "El modelo puede completar, nunca ___, un tratamiento con ensayos.|sustituir|acompañar|describir",
      "Evitar, callar o proteger a un hermano son formas de ___ de muchos niños.|resistencia|sumisión|sugestión",
      "No poder negarse no equivale a ___.|consentir|temer|disociar"
    ],
    tf: [
      "Un modelo puede no estar probado y, aun así, contener ideas útiles.|V",
      "Una retractación prueba ante el juez que existió un hechizo.|F|Con esa lógica, contar y desdecirse confirmarían lo mismo. Una idea que no puede fallar no informa.",
      "Está demostrado en ensayos que la terapia del hechizo es eficaz para el TEPT.|F|No se han localizado ensayos de esa terapia. Si hay TEPT, se ofrece antes un tratamiento que sí los tenga.",
      "El modelo ayuda a explicar que el dominio puede darse sin fuerza visible.|V"
    ],
    q: [
      "Una adolescente con TEPT se siente identificada con la idea del hechizo. ¿Qué es lo más adecuado?|Usar la imagen y ofrecer una terapia con ensayos|Sustituir la TF-CBT por una terapia del hechizo|Prohibirle la palabra por no ser un diagnóstico|La imagen puede ayudar a entender, pero no sustituye a un tratamiento con ensayos.",
      "Un colega quiere aplazar un tratamiento eficaz hasta «romper el hechizo». ¿Qué objeción es más sólida?|El modelo no justifica ese retraso|El modelo solo vale para adultos|El modelo exige orden judicial previa|El modelo no sirve para justificar que se retrase un tratamiento eficaz. Puede acompañar como lenguaje.",
      "¿Qué límite tiene el término «trance» en este modelo?|No se sabe bien cómo medirlo|Exige una hipnosis previa|Solo describe a los adultos|Es poco preciso: no está claro cómo se mide ni cómo se distingue de la disociación o del miedo.",
      "¿Qué error puede cometer una lectura sistémica descuidada del modelo?|Repartir la culpa entre todos|Negar que exista manipulación|Exigir pruebas de violencia|La responsabilidad es de quien abusa y no debe repartirse entre la familia."
    ],
    inc: [
      "Sobre el balance del modelo|Permite diagnosticar «hechizo» en un informe|Leído como aquí, invita a revisar cómo habla el terapeuta|Explica el abuso sin violencia visible|No es un diagnóstico. Se describe lo que la persona siente, sin diagnosticar «hechizo»."
    ],
    seq: [],
    cls: [
      "Balance del modelo|Lo que aporta: palabras para la confusión; idea de que no hace falta fuerza; atención a cómo se comunica el terapeuta (lectura del temario)|Lo que le falta: ensayos; precisión en los términos; cautelas de uso"
    ] },
  { t: "Adultos supervivientes y memoria",
    tip: "Muchos adultos consultan por otro motivo, y se pregunta con tacto y sin exigir detalles. Ningún síntoma demuestra un abuso olvidado, y las técnicas sugestivas pueden crear recuerdos falsos vividos con sinceridad. En España, el plazo de prescripción empieza a contar a los 35 años de la víctima, no termina en esa edad. Esa regla rige desde junio de 2021: a hechos anteriores puede aplicárseles un plazo más corto, y se consulta a un jurista.",
    v: [
      "Superviviente=Término que algunas personas prefieren a «víctima», por lo que se pregunta",
      "Recuerdo falso=El que se vive con sinceridad aunque aquello no ocurrió",
      "Prescripción=Fin del plazo para perseguir un delito",
      "Represión=Creencia muy extendida en que la mente entierra sin más lo vivido",
      "Hébert et al. (2009)=Encuesta en que una de cada cinco personas no lo había revelado antes",
      "Easton (2014)=Estudio sobre el malestar en hombres y la respuesta que recibieron",
      "Widom y Massey (2015)=Estudio prospectivo sin asociación significativa con detenciones sexuales",
      "Glasser et al. (2001)=Hallaron antecedentes de abuso en el 35 % de los varones agresores"
    ],
    g: [
      "En España, desde junio de 2021, el plazo de prescripción de estos delitos empieza a contar a los ___ años de la víctima.|35|18|30",
      "En Otgaar et al. (2019), la creencia en la represión alcanzaba el ___.|58 %|35 %|11 %",
      "Entre los varones no agresores, Glasser et al. (2001) hallaron antecedentes de abuso en el ___.|11 %|35 %|58 %",
      "El dato de Glasser et al. (2001) es ___: parte de quienes agredieron.|retrospectivo|prospectivo|experimental",
      "Papalia et al. (2018) hallaron más delitos sobre todo cuando se acumulaban otros ___.|riesgos|síntomas|recuerdos"
    ],
    tf: [
      "En España, la regla de los 35 años se aplica con seguridad a los abusos de hace décadas.|F|Rige desde junio de 2021. A hechos anteriores puede aplicárseles un plazo más corto: se consulta a un jurista.",
      "Puede ser normal no haber pensado en ello durante años y que una noticia lo traiga de vuelta.|V",
      "Como muchos agresores fueron víctimas, la mayoría de las víctimas agredirá.|F|Ese dato mira hacia atrás desde los agresores. La mayoría de quienes sufrieron abuso no abusa de nadie.",
      "Si la persona señalada tiene hoy acceso a menores, hay que valorar su protección y el deber de comunicar.|V"
    ],
    q: [
      "Una mujer pide hipnosis para averiguar si sufrió un abuso que no recuerda. ¿Qué respuesta es correcta?|Explicar el riesgo y tratar su malestar|Aceptar si sus síntomas están en una lista|Asegurarle que ese abuso nunca ocurrió|Ningún síntoma prueba un abuso olvidado y la hipnosis puede crear recuerdos. Tampoco se puede asegurar que no ocurrió.",
      "Un adulto consulta por insomnio y, al preguntarle, cuenta un abuso en la infancia. ¿Qué conviene hacer?|Agradecerlo y preguntar qué necesita|Pedir detalles para valorar el relato|Insistir en que denuncie cuanto antes|No se exigen detalles ni se obliga a denunciar. Se informa y se pregunta si esa persona tiene hoy acceso a menores.",
      "¿Cómo se interpreta la AOR de 2,13 con intervalo de 0,83 a 5,47 en Widom y Massey (2015)?|No es significativa, pero es imprecisa|Demuestra que el riesgo se duplica|Demuestra que el riesgo es idéntico|El intervalo incluye el 1 y es ancho: no prueba que el riesgo sea igual, pero nada permite hablar de un destino.",
      "Un hombre dice en consulta: «Un hombre lo habría evitado». ¿Cómo se trabaja esa frase?|Se examina como cualquier otra culpa|Se acepta como una opinión personal|Se evita para no aumentar el malestar|Las normas de masculinidad se asociaron con el malestar (Easton, 2014). La idea se revisa igual que cualquier culpa."
    ],
    inc: [
      "Sobre la memoria en adultos supervivientes|Una lista de síntomas revela un abuso olvidado|Pueden aceptarse huecos en lo que se recuerda|El profesional puede decir «no lo sé»|Ningún síntoma demuestra un abuso olvidado. Buscarlo con listas, hipnosis o sueños puede crear recuerdos falsos."
    ],
    seq: [],
    cls: [
      "Trabajar con la memoria|Sí se hace: escuchar lo que recuerda; aceptar los huecos; anotar sus palabras|No se hace: hipnosis; interpretación de sueños; imaginación guiada"
    ] }
] },
{ n: 16, t: "Prevenir sin cargar al niño", cap: 6, pir: "baja", mods: [
  { t: "Lo que consigue la escuela",
    tip: "La prevención puede ser universal, selectiva o indicada. Los programas escolares mejoran conocimientos y habilidades y no se ha encontrado más ansiedad, pero no está demostrado que reduzcan los abusos (Walsh et al., 2015). Los niños no son responsables de evitar el abuso, y ningún taller debería darse sin adultos preparados.",
    v: [
      "Prevención universal=La que se dirige a toda la población, sin seleccionar por riesgo",
      "Prevención selectiva=La que se dirige a grupos con un riesgo mayor que la media",
      "Prevención indicada=La que actúa con personas que ya muestran señales de problema",
      "Walsh et al. (2015)=Revisión Cochrane de 24 ensayos con 5.802 niños",
      "Gubbels et al. (2021)=Más efecto en conocimientos con habilidades socioemocionales, marionetas o juegos",
      "Ozcevik Subasi et al. (2024)=Metaanálisis de siete estudios en niños con discapacidad",
      "Límite del «di no»=Quien queda paralizado puede concluir que falló",
      "Red de adultos=Personas de confianza, de casa y de fuera, a quienes acudir"
    ],
    g: [
      "Un taller para toda una clase es un ejemplo de prevención ___.|universal|selectiva|indicada",
      "Un programa para menores que viven en centros de protección es prevención ___.|selectiva|indicada|universal",
      "La mayor probabilidad de revelar en los grupos con programa procede de solo ___ estudios.|tres|siete|veinticuatro",
      "Los estudios no dan respuesta sobre si los programas reducen los ___.|abusos|miedos|errores",
      "En Gubbels et al. (2021), ningún componente destacó en la mejora de las ___.|habilidades|actitudes|revelaciones"
    ],
    tf: [
      "Los programas escolares mejoran la respuesta de los niños en situaciones simuladas.|V",
      "Está demostrado que los programas escolares reducen la incidencia del abuso.|F|Es la trampa típica. Lo demostrado es que mejoran conocimientos y habilidades. Sobre la incidencia faltan datos.",
      "Hablar de prevención asusta a los niños.|F|Walsh et al. (2015), con 24 ensayos, no encontraron un aumento de la ansiedad o el miedo en los participantes.",
      "La culpa que el niño puede atribuirse es un contenido asociado a más efecto sobre los conocimientos.|V"
    ],
    q: [
      "¿Por qué hay que ser prudente con la OR de 3,56 en revelaciones?|Pocos estudios e intervalo muy ancho|Mide conocimientos, no revelaciones|Se obtuvo solo con población adulta|Procede de tres estudios, el intervalo va de 1,13 a 11,24 y se asignaron clases o centros completos.",
      "Tras un taller, un alumno dice a su tutora que tiene «un secreto de los que pesan». ¿Qué debe hacer ella?|Escucharlo ahora y avisar al coordinador|Citarlo mañana, con más calma y tiempo|Preguntarle hasta tener todos los datos|Se sienta, escucha, anota sus palabras y avisa al coordinador de bienestar, sin aplazarlo ni interrogar.",
      "Un centro interviene con un alumno que ya muestra señales de problema. ¿Qué tipo de prevención es?|Indicada, por señales individuales|Selectiva, por grupo de riesgo|Universal, por llegar a todos|La indicada parte de señales individuales. La selectiva parte de un grupo con más riesgo.",
      "¿Qué contenido corrige el límite del «di no»?|Que no es culpa suya aunque calle|Que debe negarse siempre con firmeza|Que hay que desconfiar de extraños|Si solo aprende que debía negarse, puede concluir que falló. No es culpa suya aunque no dijera que no o tardara."
    ],
    inc: [
      "Sobre los programas escolares|Cargan en el niño el deber de evitar el abuso|Exigen que los adultos del centro sepan actuar|Pueden adaptarse a niños con discapacidad|Los niños no son responsables de evitar el abuso. La responsabilidad de prevenir es de los adultos."
    ],
    seq: [],
    cls: [
      "Resultados de los programas escolares|Demostrado: más conocimientos; mejores habilidades en simulaciones|Incierto o sin datos: aumento de revelaciones; reducción de los abusos"
    ] },
  { t: "Hablar en casa",
    tip: "Funcionan mejor las conversaciones cortas y repetidas que «la gran charla». El permiso se aprende en lo cotidiano, los secretos se explican con ejemplos y conviene hablar de conductas más que de personas. Enseñar a pedir ayuda es dar una herramienta: la supervisión sigue siendo de los adultos.",
    v: [
      "Mendelson y Letourneau (2015)=Defienden que los padres sean un destinatario principal",
      "Secreto que pesa=El que da miedo o tristeza, no tiene final y alguien exige guardar",
      "Sorpresa=Termina pronto y pone contento, como un regalo de cumpleaños",
      "ANAR 116 111=Teléfono para menores en España",
      "ANAR 600 50 51 52=Teléfono para familias y centros en España",
      "112=Teléfono en España para un peligro inmediato",
      "Permiso cotidiano=No obligar a besar a un familiar y parar las cosquillas si dice «para»",
      "Educación afectivo-sexual=Da palabras para contar y no adelanta la actividad sexual"
    ],
    g: [
      "El tono para hablar de prevención es el mismo que para enseñar a ___.|cruzar la calle|guardar silencio|temer a extraños",
      "Es mejor hablar de ___ que de personas.|conductas|sospechas|desconocidos",
      "Desde los 12 años se habla sobre todo de ___, presión, imágenes y pareja.|consentimiento|sorpresas|cosquillas",
      "Un secreto que pesa se cuenta ___.|siempre|a veces|más tarde",
      "Interesarse por con quién juega abre más puertas que ___ el móvil a escondidas.|registrar|compartir|regalar"
    ],
    tf: [
      "Un niño con discapacidad intelectual puede necesitar más repetición y tiene el mismo derecho a esta información.|V",
      "«No hables con extraños» es la norma que mejor protege frente al abuso.|F|Se queda muy corta: quien abusa suele ser alguien conocido y a menudo otro menor.",
      "La educación afectivo-sexual adelanta la actividad sexual de los adolescentes.|F|Acorde con la edad, no la adelanta. Da palabras, y las palabras permiten contar.",
      "Conviene que el niño sepa que no le quitarán el teléfono por contar que alguien le amenaza.|V"
    ],
    q: [
      "Una familia quiere empezar a hablar de prevención con su hijo de 5 años. ¿Qué se le aconseja?|Charlas breves sobre cuerpo y permiso|Una única charla sobre desconocidos|Esperar para no asustarlo antes de tiempo|Lo breve y repetido funciona mejor, y centrarse en extraños deja fuera la mayoría de los casos.",
      "Un niño cuenta en casa que un familiar le hizo daño. ¿Cuál es la mejor primera reacción?|Escucharlo, creerlo y agradecérselo|Preguntarle todo antes de pedir ayuda|Ir a hablar enseguida con el señalado|No se interroga ni se va a enfrentarse con el señalado. Después se pide ayuda.",
      "En una reunión, un padre teme que hablar de esto «quite la inocencia». ¿Qué responde la orientadora?|Que no hace falta contar nada crudo|Que es mejor que lo haga la escuela|Que los niños ya lo saben por internet|Propone pasos sencillos: nombres del cuerpo, elegir tres adultos de confianza y dejar que salude como quiera.",
      "Una niña no quiere dar un beso a su tío al llegar. ¿Qué enseña mejor el permiso?|Dejar que salude con la mano|Pedirle el beso por educación|Explicarle que el tío se enfada|Se puede ser educado con la mano o con un «hola». No obligar enseña más que un discurso."
    ],
    inc: [
      "Sobre la prevención en casa|El niño bien informado debe protegerse solo|Los padres han quedado desatendidos|Las edades para cada tema son orientativas|Encargar al niño que se proteja solo es descargar sobre él una tarea ajena. La supervisión es de los adultos."
    ],
    seq: [],
    cls: [
      "Sorpresa o secreto que pesa|Sorpresa: termina pronto; pone contento|Secreto que pesa: no tiene final; da miedo o tristeza; alguien exige guardarlo"
    ] },
  { t: "Entornos seguros y prevención de la conducta de abusar",
    tip: "En un entorno seguro la protección depende de normas iguales para todos, no de la intuición sobre quién parece de fiar. El certificado negativo es necesario e insuficiente. La prevención dirigida a quien podría abusar tiene una lógica sólida, pero sus primeros resultados son modestos y algunos estudios no tienen asignación aleatoria.",
    v: [
      "Código de conducta=Normas escritas sobre el trato con menores, iguales para todo el equipo",
      "Certificado negativo=Requisito necesario e insuficiente: solo detecta a quien ya fue condenado",
      "Visibilidad=Puertas con cristal y tutorías en espacios a la vista",
      "Persona de referencia=Los niños saben quién es y dónde encontrarla",
      "Participación infantil=Preguntar a los alumnos en qué lugares no se sienten seguros",
      "Prevención de la perpetración=Ayuda a quien podría abusar, antes de que haya una víctima",
      "Dunkelfeld=Piloto alemán no aleatorizado que mejoró algunos factores de riesgo",
      "Prevent It=Programa en línea de Lätth et al. (2022), con efecto pequeño, d de 0,18"
    ],
    g: [
      "En España, el artículo ___ de la LO 8/2021 exige el certificado negativo para el contacto habitual con menores.|57|35|34",
      "En España, el artículo ___ de la LO 8/2021 prevé el coordinador de bienestar y protección.|35|34|57",
      "En España, el programa ___ se orienta a prevenir la conducta de abusar.|Prevensi|Dunkelfeld|Prevent It",
      "El piloto escolar de Letourneau et al. (2024) incluyó ___ alumnos.|160|24|600",
      "Si durante la atención aparece un menor en riesgo, prevalece su ___.|protección|silencio|consentimiento"
    ],
    tf: [
      "Sentir interés sexual por menores no es lo mismo que abusar.|V",
      "Con el certificado negativo, un centro garantiza que su personal es de fiar.|F|El certificado es necesario e insuficiente: solo detecta a quien ya fue condenado.",
      "Dunkelfeld es una solución probada para prevenir el abuso.|F|Fue un piloto no aleatorizado. Mejoraron algunos factores de riesgo, pero muchos mantuvieron conductas ilegales.",
      "La formación en protección incluye también a conserjes, monitores de comedor y voluntariado.|V"
    ],
    q: [
      "Un monitor muy apreciado incumple la norma sobre mensajes privados, sin otros indicios. ¿Qué es lo adecuado?|Aplicar la norma y dejar constancia|Esperar, porque no prueba nada|Avisar de que podría ser un agresor|Se responde a la conducta con la norma, sin acusar ni mirar a otro lado, y se comprueba que se cumple.",
      "En España, según la LO 8/2021, ¿qué prevé el artículo 34?|Protocolos en los centros educativos|Un coordinador de bienestar|El certificado negativo|El artículo 34 prevé los protocolos, el 35 el coordinador de bienestar y protección y el 57 exige el certificado.",
      "¿Qué se observó en el piloto escolar de Letourneau et al. (2024)?|Mejoras modestas en conocimiento|Una fuerte bajada de los abusos|Menos tiempo de visionado en línea|Mejoraron conocimiento e intención, con efectos modestos. El tiempo de visionado se midió en Prevent It.",
      "Además de incumplir la norma de los mensajes, hay indicios de abuso por parte de un entrenador. ¿Qué cambia?|Hay que comunicarlo, no basta corregir|Basta con recordarle la norma por escrito|Se espera a tener una prueba del delito|Sin indicios bastaba con aplicar la norma. Con indicios de abuso hay que comunicarlo."
    ],
    inc: [
      "Sobre los entornos seguros|Las normas se aplican solo cuando hay sospecha|El canal de comunicación es sencillo y conocido|La selección incluye pedir referencias|Las normas se aplican a todos, sin esperar a tener una sospecha, y se corrige siempre a quien las incumple."
    ],
    seq: [],
    cls: [
      "Programas de prevención de la perpetración|Piloto escolar: 160 alumnos; estudio aleatorizado|Dunkelfeld: Alemania; piloto no aleatorizado|Prevent It: en línea; menos tiempo de visionado"
    ] },
  { t: "Cuidar a quien cuida",
    tip: "Escuchar historias de abuso afecta, y no indica debilidad ni falta de vocación. Se distinguen trauma vicario, fatiga por compasión y desgaste laboral, que pueden aparecer a la vez. La responsabilidad es compartida, y no a partes iguales: la institución debe garantizar una carga razonable y supervisión en horario laboral.",
    v: [
      "Trauma vicario=Cambio en la visión del mundo por el contacto continuado con trauma ajeno",
      "Fatiga por compasión=Agotamiento de la capacidad de acompañar: frialdad, impaciencia o ausencia",
      "Desgaste laboral=Cansancio ligado a demasiados casos, poco control y falta de apoyo",
      "Supervisión=Espacio regular para revisar decisiones, dudas y reacciones personales",
      "Papel de la institución=Carga razonable, relevos y protocolos claros",
      "Papel del equipo=Decidir juntos los casos difíciles y repartirlos",
      "Papel del profesional=Reconocer sus señales, pedir ayuda y mantener límites y descanso",
      "Límite perdido=Dar el número personal y contestar de madrugada"
    ],
    g: [
      "Empezar a desconfiar de todo adulto que juega con un niño es un ejemplo de ___.|trauma vicario|fatiga por compasión|desgaste laboral",
      "La responsabilidad de cuidar al equipo es compartida, ___ a partes iguales.|y no|y siempre|casi",
      "La supervisión debe tener lugar en horario ___.|laboral|nocturno|libre",
      "Cuidar al equipo es también una medida de ___ del niño.|protección|evaluación|selección",
      "El desgaste laboral se vincula sobre todo a las ___ de trabajo.|condiciones|historias|vocaciones"
    ],
    tf: [
      "También puede verse afectada la administrativa que transcribe un informe.|V",
      "Dar el número personal y contestar de madrugada es señal de una buena dedicación.|F|No es dedicación extra. Suele indicar que se ha perdido el límite.",
      "La supervisión es un control del trabajo o un desahogo ocasional.|F|Es un espacio regular para revisar decisiones, dudas y reacciones personales.",
      "Un profesional que vivió un abuso no está obligado a contarlo en su equipo.|V"
    ],
    q: [
      "Un equipo está agotado por exceso de casos. ¿Qué medida va a la raíz del problema?|Ajustar la carga y dar supervisión|Recomendar técnicas de relajación|Evitar hablar de los casos entre sí|El desgaste depende también de la organización. Relajarse no reduce el número de casos.",
      "Un psicólogo se despierta de noche y llama a una familia los domingos «por si acaso». ¿Qué conviene acordar en supervisión?|Quién cubre el fin de semana|Que aprenda a ser más fuerte|Que deje de atender a menores|Se cubren las urgencias, se reparte un caso, se fija una revisión y se informa a la dirección de la carga.",
      "Una terapeuta se nota fría, impaciente y ausente con las familias. ¿Qué término lo describe mejor?|Fatiga por compasión|Trauma vicario|Desgaste laboral|La fatiga por compasión es el agotamiento de la capacidad de acompañar. El trauma vicario cambia la visión del mundo.",
      "En un caso intrafamiliar, medio equipo está «con la madre» y el otro medio «con el padre». ¿Qué ayuda a verlo?|La supervisión regular|El certificado negativo|La formación escolar|La supervisión detecta cómo el secreto o la división en bandos se cuela en el equipo y nadie mira al niño."
    ],
    inc: [
      "Sobre el cuidado de los profesionales|Verse afectado indica falta de vocación|Un profesional saturado puede acortar la escucha|Conviene cerrar las notas antes de irse|Escuchar historias de abuso afecta. No indica debilidad ni falta de vocación."
    ],
    seq: [],
    cls: [
      "¿A quién corresponde?|Institución: carga razonable; supervisión en horario laboral; relevos|Equipo: decidir juntos los casos difíciles; repartir los casos|Profesional: reconocer sus señales; pedir ayuda; mantener límites"
    ] }
] }
);

SP.register(window.COURSE);
})({});
