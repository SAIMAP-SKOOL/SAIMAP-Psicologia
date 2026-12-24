(function(window){
// SAIMAP Psicología · Psicología Positiva
// Contenido alineado con el temario SAIMAP «Psicología Positiva» (v1.0, diciembre de 2026).
// Solo educativo: no es consejo médico, no sirve para diagnosticar ni capacita para hacer terapia.
window.COURSE = {
  id: "positiva",
  title: "Psicología Positiva",
  short: "Positiva",
  area: "Personalidad y evaluación",
  rutas: { grado: { curso: 4 }, pir: { bloque: "Evaluación y personalidad" } },
  temario: "Psicologia-Positiva_SAIMAP.pdf",
  capitulos: [
    { n: 1, t: "Una psicología de lo que va bien", from: 1, to: 2 },
    { n: 2, t: "Sentirse bien, y para qué", from: 3, to: 4 },
    { n: 3, t: "Qué es vivir bien", from: 5, to: 8 },
    { n: 4, t: "Lo mejor del carácter", from: 9, to: 12 },
    { n: 5, t: "Estar bien y saber medirlo", from: 13, to: 14 },
    { n: 6, t: "De la idea a la práctica", from: 15, to: 16 }
  ],
  units: []
};

// SAIMAP Psicología · Positiva · Unidades 01–04
window.COURSE.units.push(
{ n: 1, t: "Preguntar por la vida buena", cap: 1, pir: "alta", mods: [
  { t: "Un enfoque, no una escuela",
    tip: "La psicología positiva es el estudio científico de lo que permite que las personas y las comunidades vayan bien. Seligman y Csikszentmihalyi (2000) la organizaron en tres pilares: experiencias subjetivas, rasgos individuales e instituciones positivas. Peterson (2006) añadió las relaciones. Es un enfoque, es decir, una forma de elegir preguntas: no es una escuela con teoría única ni una terapia.",
    v: [
      "Psicología positiva=Estudio científico de lo que permite que personas y comunidades vayan bien",
      "Experiencias subjetivas=Pilar de lo que se siente y de cómo se valora la propia vida",
      "Rasgos individuales=Pilar de las cualidades relativamente estables, como fortalezas o intereses",
      "Instituciones positivas=Pilar de las familias, escuelas o empresas que facilitan el desarrollo",
      "Relaciones interpersonales=Elemento que conecta los tres pilares sin caber del todo en ninguno",
      "Peterson (2006)=Autor que sumó la amistad, la pareja y el compañerismo a los pilares",
      "Enfoque=Forma de elegir preguntas, sin la teoría única de una escuela",
      "Pensamiento positivo=Consejo popular que la investigación puede poner a prueba y desmentir"
    ],
    g: [
      "La satisfacción con la propia vida pertenece al pilar de las ___.|experiencias|instituciones|relaciones",
      "Los talentos y los intereses se incluyen en el pilar de los ___.|rasgos|contextos|estados",
      "Frente a la psicología humanista, la positiva reivindica el método ___.|cuantitativo|introspectivo|biográfico",
      "En la definición del campo, la palabra «___» recuerda que su objeto supera el bienestar privado.|comunidades|experiencias|científico",
      "Decidir qué cuenta como «ir bien» encierra una decisión de ___.|valores|método|diagnóstico"
    ],
    tf: [
      "Un estudio de psicología positiva puede concluir que un consejo popular no funciona.|V",
      "En psicología positiva, «positivo» equivale a agradable.|F|El coraje suele ir con miedo, y criar a un hijo da sentido y quita sueño.",
      "La psicología positiva es una escuela con teoría propia, como lo fue el conductismo.|F|Es un enfoque. Quienes investigan en él proceden de áreas distintas y usan los métodos habituales.",
      "Lo que se considera una vida que va bien puede variar de una cultura a otra.|V"
    ],
    q: [
      "Jacinto trabaja a gusto en una biblioteca porque el ayuntamiento le deja organizar sus propios talleres. ¿A qué pilar apunta esa razón?|A las instituciones|A las experiencias|A los rasgos|El margen para decidir lo da la organización. Su disfrute sería una experiencia, y su curiosidad, un rasgo.",
      "¿Por qué Peterson (2006) consideró aparte las relaciones?|Enlazan los tres pilares sin encajar en uno solo|Sustituyen a las instituciones como tercer pilar|Dependen solo de los rasgos de cada persona|La amistad o la pareja no caben del todo en ningún pilar y, a la vez, los conectan.",
      "¿Qué distingue a la psicología positiva de la autoayuda?|La exigencia de mostrar pruebas|El interés por la vida corriente|La renuncia a ofrecer ejercicios|Un libro de autoayuda puede no citar pruebas. Una investigación tiene que mostrarlas.",
      "Una psicóloga explica el buen ánimo de un cuidador solo por su paciencia. ¿Qué problema tiene la explicación?|Mira un pilar y olvida los demás|Confunde un rasgo con un trastorno|Atribuye al contexto lo que es personal|Con un solo pilar la explicación queda coja: un cambio en sus condiciones podría terminar con ese ánimo."
    ],
    inc: [
      "Sobre el lugar de la psicología positiva dentro de la psicología|Es una terapia con técnicas propias|Ha dado lugar a ejercicios y programas|Usa cuestionarios, experimentos y ensayos|Es un enfoque y no una terapia, aunque de ella hayan salido ejercicios y programas."
    ],
    seq: [],
    cls: [
      "Pilares de Seligman y Csikszentmihalyi (2000)|Experiencias: alegría; calma; satisfacción|Rasgos: fortalezas del carácter; talentos; intereses|Instituciones: escuelas; empresas; servicios públicos"
    ] },
  { t: "De Aristóteles a Maslow",
    tip: "Aristipo situó el bien en el placer, y Aristóteles, en la eudaimonía, que se alcanza ejercitando la virtud. El antecedente más cercano es la psicología humanista de Rogers y Maslow, que comparte preguntas con la psicología positiva y difiere sobre todo en el método. También cambió la idea de salud: la OMS (1946) habló de completo bienestar, y la Carta de Ottawa (1986), de un recurso para la vida cotidiana.",
    v: [
      "Eudaimonía=Vivir y obrar bien mediante el ejercicio de la virtud",
      "Aristipo de Cirene=Filósofo que situó el bien en el placer",
      "Virtud según Aristóteles=Hábito de hallar el punto justo entre dos extremos defectuosos",
      "William James=Llevó a la psicología el interés por la experiencia subjetiva, los hábitos y la religión",
      "Autorrealización=Desarrollo de las propias capacidades, según Maslow",
      "Persona que funciona plenamente=Según Rogers, la abierta a su experiencia y capaz de confiar en ella",
      "Marie Jahoda (1958)=Propuso criterios para definir la salud mental positiva",
      "Carta de Ottawa=Documento de 1986 que ve la salud como un medio y no como el objetivo de la vida"
    ],
    g: [
      "El título «Hacia una psicología positiva» encabezó un capítulo de ___ en 1954.|Maslow|Rogers|Seligman",
      "El adjetivo «hedónico» procede de la postura que sitúa el bien en ___.|el placer|la virtud|la salud",
      "La diferencia principal entre la psicología humanista y la positiva está en ___.|el método|los temas|las preguntas",
      "La Constitución de la OMS define la salud como un estado de ___ bienestar.|completo|suficiente|creciente",
      "Aristóteles expuso su idea de la vida buena en la Ética a ___.|Nicómaco|Lisipo|Aristipo"
    ],
    tf: [
      "La Constitución de la OMS se firmó en 1946 y entró en vigor en 1948.|V",
      "Seligman fue el primero en usar la expresión «psicología positiva», en 1998.|F|Maslow ya la usó en el título de un capítulo de 1954. Seligman la hizo popular.",
      "El contraste entre humanismo y psicología positiva se ha exagerado a veces para que esta parezca más nueva.|V",
      "Una línea de tiempo con los antecedentes demuestra que cada autor influyó en el siguiente.|F|Solo ordena nombres. Aristóteles hablaba de ética, Maslow de motivación y la OMS de política sanitaria."
    ],
    q: [
      "Remedios, de 74 años y con artrosis, dice: «Mi salud me da para llevar la huerta y ver a mis amigas». ¿Qué idea de salud refleja?|La de Ottawa, como recurso|La de la OMS, como plenitud|La de Jahoda, como autonomía|Le importa para qué le sirve la salud. El «completo bienestar» de 1946 le encajaría peor.",
      "¿Qué añadió la Constitución de la OMS a la idea de salud?|Que no basta con no estar enfermo|Que la salud es un medio para vivir|Que la salud depende de la virtud|Habla de completo bienestar físico, mental y social. Ver la salud como un recurso es propio de la Carta de Ottawa.",
      "Un profesor quiere mostrar que la salud mental se definió con criterios propios antes de 1998. ¿Qué obra le sirve más?|La de Jahoda, de 1958|La de Peterson, de 2006|La de James, del siglo XIX|Jahoda propuso criterios de salud mental positiva, como la autonomía o el dominio del entorno.",
      "Según Aristóteles, ¿dónde se sitúa la valentía?|Entre la cobardía y la temeridad|En el extremo opuesto al miedo|En la búsqueda del mayor placer|La virtud consiste en hallar un término medio. Los dos extremos son defectos."
    ],
    inc: [
      "Sobre los antecedentes de la psicología positiva|Rogers propuso los criterios de salud mental positiva|Aristipo y Aristóteles dieron respuestas enfrentadas|La lista de Jahoda influyó en modelos posteriores|Esos criterios son de Jahoda (1958). Rogers describió a la persona que funciona plenamente."
    ],
    seq: [
      "Antecedentes e hitos, del más antiguo al más reciente|Aristóteles y la eudaimonía>William James y la experiencia subjetiva>Capítulo de Maslow>Criterios de Jahoda>Carta de Ottawa>Presidencia de Seligman en la APA"
    ],
    cls: [
      "Quién propuso cada idea|Maslow: autorrealización; capítulo «Hacia una psicología positiva»|Rogers: persona que funciona plenamente; apertura a la experiencia|Jahoda: criterios de salud mental positiva; dominio del entorno como criterio"
    ] },
  { t: "Seligman pone el nombre",
    tip: "Seligman lanzó la psicología positiva como presidente de la APA en 1998. Su discurso se publicó en 1999, y el número especial de American Psychologist llegó en 2000. El relato de las tres misiones acierta al señalar el peso de la financiación, pero simplifica, porque olvida las psicologías humanista, del desarrollo y comunitaria. Las tres olas subrayan lo positivo, el equilibrio y el contexto, y se solapan.",
    v: [
      "1998=Año en que Seligman presidió la APA y lanzó el programa",
      "1999=Año en que se publicó el discurso presidencial de Seligman",
      "2000=Año del número especial de la revista American Psychologist",
      "Mihaly Csikszentmihalyi=Cofundador intelectual conocido por sus estudios sobre el flujo",
      "Christopher Peterson=Cofundador intelectual y coautor del catálogo de fortalezas",
      "Relato fundacional=Historia que transmite una idea pero no sirve como prueba, como la del jardín",
      "Segunda ola=Etapa que estudia el equilibrio entre lo agradable y lo difícil",
      "Tercera ola=Etapa que pone en el centro el contexto, la cultura y los sistemas"
    ],
    g: [
      "Según Seligman, tras la guerra creció la misión de ___.|tratar los trastornos|cuidar el talento|mejorar la vida corriente",
      "El relato de las tres misiones acierta al señalar el peso de la ___.|financiación|filosofía|genética",
      "Wong, junto con Lomas e Ivtzan, se asocia a la ___ ola.|segunda|primera|tercera",
      "Buena parte de las críticas al movimiento se dirige a la ___ ola.|primera|segunda|tercera",
      "El artículo que abría el número especial de 2000 era de Seligman y ___.|Csikszentmihalyi|Peterson|Maslow"
    ],
    tf: [
      "Mientras supuestamente nadie miraba lo positivo, la psicología del desarrollo ya estudiaba el apego.|V",
      "La escena de Seligman con su hija en el jardín es una prueba a favor de su teoría.|F|Es un relato fundacional: explica qué quería transmitir, pero como prueba no vale nada.",
      "La tercera ola sustituyó a las dos anteriores, que ya no producen estudios.|F|Las olas se solapan. Hoy se publican estudios de las tres, y una misma investigadora puede trabajar en varias.",
      "Descubrir y cuidar el talento era una de las tres misiones del relato de Seligman.|V"
    ],
    q: [
      "Un ayuntamiento estudia qué condiciones del barrio, como el ruido o los locales de reunión, facilitan vivir bien. ¿A qué ola se acerca?|A la tercera|A la segunda|A la primera|Pregunta por el contexto y los sistemas. La segunda se ocupa del equilibrio entre lo agradable y lo difícil.",
      "Un colegio ya trabaja las fortalezas y añade un espacio para hablar del duelo y la frustración. ¿Qué ola inspira la novedad?|La segunda, por el equilibrio|La tercera, por los sistemas|La primera, por lo agradable|Dar lugar a lo difícil junto a lo agradable es propio de la segunda ola.",
      "¿Qué objeción principal recibe el relato de las tres misiones?|Olvida corrientes que ya miraban lo positivo|Exagera la influencia que tuvo la financiación|Niega que la psicología clínica llegara a crecer|Rogers, Maslow, el desarrollo y la psicología comunitaria quedan fuera. La financiación sí influyó.",
      "¿Por qué convenía al movimiento presentar un vacío en la psicología anterior?|Realzaba la propuesta de llenarlo|Demostraba la falta de financiación|Confirmaba las ideas de Rogers y Maslow|El hueco hacía más atractiva la novedad. En esos años ya se estudiaban el apego y los recursos de los barrios."
    ],
    inc: [
      "Sobre las tres olas de la psicología positiva|Son etapas cerradas que se suceden|Ayudan a situar a qué se dirigen las críticas|Las dos últimas corrigen puntos ciegos|Se solapan y conviven. Son una forma cómoda de ordenar el campo, no periodos cerrados."
    ],
    seq: [
      "Nacimiento del movimiento|Seligman preside la APA>Se publica su discurso>Aparece el número especial de American Psychologist"
    ],
    cls: [
      "Pregunta típica de cada ola|Primera: qué hace disfrutar del trabajo; qué fortalezas tiene el alumnado|Segunda: si una etapa dura puede dar sentido; cómo conviven frustración y disfrute|Tercera: qué condiciones del barrio ayudan; cómo influyen la cultura y los sistemas"
    ] },
  { t: "Del perro indefenso al control aprendido",
    tip: "El diseño triádico compara un grupo con control, otro acoplado que recibe las mismas descargas sin control y otro sin descargas. En 1978 se añadió el estilo explicativo, con tres dimensiones: interna o externa, estable o inestable, global o específica. En 2016, Maier y Seligman invirtieron la explicación: la pasividad es la respuesta por defecto y lo que se aprende es el control.",
    v: [
      "Diseño triádico=Compara sucesos con control, los mismos sin control y ausencia de sucesos",
      "Grupo acoplado=Recibe las mismas descargas que otro, sin poder detenerlas",
      "Caja de lanzadera=Aparato de la segunda fase, en el que basta saltar para escapar",
      "Estilo explicativo=Forma habitual de dar razones de lo que a uno le ocurre",
      "Dimensión estable=Se refiere al tiempo: la causa del revés seguirá ahí",
      "Dimensión global=Se refiere al número de ámbitos afectados por la causa",
      "Núcleo dorsal del rafe=Estructura que interviene en la pasividad ante lo aversivo prolongado",
      "Corteza prefrontal ventromedial=Zona que frena la respuesta pasiva al detectar control"
    ],
    g: [
      "La reformulación de 1978 se debe a Abramson, Seligman y ___.|Teasdale|Maier|Overmier",
      "En la segunda fase del diseño triádico, muchos animales del grupo ___ no escaparon.|acoplado|con control|sin descargas",
      "«Nunca se me dará bien» expresa sobre todo una causa ___.|estable|global|externa",
      "Según la revisión de 2016, la pasividad ante lo aversivo prolongado es una respuesta ___.|por defecto|aprendida|voluntaria",
      "El «optimismo aprendido» parte de que la manera de explicarse las cosas quizá se pueda ___.|modificar|heredar|ignorar"
    ],
    tf: [
      "El dolor de las descargas no explica por sí solo la diferencia entre el grupo con control y el acoplado.|V",
      "La revisión de 2016 invalidó los resultados de los experimentos de 1967.|F|Los resultados siguen siendo válidos. Lo que cambió fue su explicación.",
      "Atribuir los reveses a causas internas, estables y globales se relaciona con más vulnerabilidad a la depresión.|V",
      "En el estilo explicativo, «global» significa que la causa durará siempre.|F|Eso es «estable», que se refiere al tiempo. «Global» indica cuántos ámbitos quedan afectados."
    ],
    q: [
      "Tras un mal examen de química, Noa piensa: «Lo mío son las letras, y con esto siempre me irá mal». ¿Cómo es su explicación?|Interna, estable y específica|Interna, inestable y global|Externa, estable y específica|La causa está en ella, durará siempre y se limita a una materia. Sería global si afectara a todo.",
      "Una orientadora propone a un parado de larga duración una gestión pequeña cuyo resultado dependa de él. ¿Qué idea de 2016 aplica?|Detectar control frena la pasividad|Discutir ideas basta para actuar|Repetir fracasos enseña a resistir|Importa vivir experiencias en las que la acción tenga efecto. El control ha de ser real.",
      "¿Qué hueco del modelo original quiso cubrir la reformulación de 1978?|Que ante un mismo fracaso unos se hundan y otros no|Que los animales sin descargas también aprendan a escapar|Que la pasividad dependa de una estructura cerebral concreta|El estilo explicativo da cuenta de esas diferencias. Las bases cerebrales se revisaron en 2016.",
      "¿Qué tuvieron en común el grupo con control y el grupo sin descargas?|Aprendieron a escapar|Quedaron inmóviles|Recibieron igual dolor|Ambos escaparon en la caja de lanzadera. Muchos animales del acoplado se quedaron quietos."
    ],
    inc: [
      "Sobre la revisión de Maier y Seligman (2016)|La corteza prefrontal ventromedial genera la pasividad|El animal aprende que hay control sobre lo que ocurre|La interpretación original lo había entendido al revés|Esa corteza frena la pasividad. En la respuesta pasiva interviene el núcleo dorsal del rafe."
    ],
    seq: [
      "Fases del diseño triádico|Se forman tres grupos>Cada grupo pasa la primera fase con su propia condición>Todos los animales pasan a la caja de lanzadera>Se compara quién salta para escapar"
    ],
    cls: [
      "Dimensión del estilo explicativo a la que responde cada idea|Interna o externa: la causa está en mí; la causa está en los demás|Estable o inestable: esto durará siempre; esto es cosa de hoy|Global o específica: afecta a toda mi vida; afecta a una sola tarea"
    ] }
] },
{ n: 2, t: "Promesas, críticas y pruebas", cap: 1, pir: "baja", mods: [
  { t: "¿Existe una psicología de lo malo?",
    tip: "La «psicología negativa» es una caricatura de la clínica: aliviar un trastorno ya mejora una vida. Lazarus (2003) planteó dos objeciones serias: las emociones no se dejan partir en dos montones y los datos eran sobre todo correlacionales. A favor del enfoque está la resiliencia, la trayectoria más frecuente tras un suceso potencialmente traumático, que no significa ausencia de sufrimiento.",
    v: [
      "Psicología negativa=Caricatura de la clínica que no existe como rama",
      "Lazarus (2003)=Objetó la división de las emociones y el peso de los datos correlacionales",
      "Trayectoria resiliente=Funcionamiento bastante estable tras un suceso potencialmente traumático",
      "Galatzer-Levy et al. (2018)=Revisión que situó en torno al 65,7 % los cursos con pocos síntomas",
      "Dato correlacional=Indica que dos cosas van juntas, sin aclarar cuál causa cuál",
      "Emoción mixta=Orgullo y pena sentidos a la vez al despedir a una hija",
      "Función de la ira=Poner un límite justo, aunque resulte desagradable",
      "Pregunta por los recursos=La que se interesa por lo que la persona sigue haciendo pese al problema"
    ],
    g: [
      "La primera objeción de Lazarus la asumió la ___.|segunda ola|primera ola|psicología clínica",
      "En torno a dos de cada tres personas muestran un curso ___ tras un suceso potencialmente traumático.|resiliente|crónico|diferido",
      "Que las personas optimistas enfermen menos es un dato ___.|correlacional|experimental|causal",
      "La pregunta por los recursos ___ a la pregunta por los síntomas.|complementa|sustituye|contradice",
      "En la entrevista, antes de preguntar por lo que va bien conviene ___.|escuchar lo que duele|proponer un ejercicio|corregir las quejas"
    ],
    tf: [
      "Superar una agorafobia puede suponer ganar libertad, además de perder síntomas.|V",
      "Ser resiliente consiste en no sufrir tras un suceso traumático.|F|Describe una trayectoria con pocos síntomas a lo largo del tiempo. No significa que no se sufra.",
      "La segunda objeción de Lazarus se ha respondido solo a medias.|V",
      "Quien desarrolla un trastorno por estrés postraumático se ha esforzado menos que quien no lo desarrolla.|F|Influyen la gravedad, el apoyo, la historia previa y otros factores que nadie elige."
    ],
    q: [
      "Abel lee que las personas optimistas enferman menos y concluye que el optimismo cura. ¿Qué le respondería Lazarus?|Quizá la buena salud favorezca el optimismo|El optimismo carece de interés científico|El optimismo solo cura las dolencias leves|Con datos correlacionales no se sabe qué causa qué. También puede influir una tercera condición.",
      "Una terapeuta empieza la primera sesión pidiendo a un paciente con insomnio tres cosas que le vayan bien. ¿Qué riesgo corre?|Que parezca restar importancia al problema|Que el paciente pierda recursos al nombrarlos|Que los síntomas aumenten por mencionarlos|Preguntar por recursos es útil, pero el orden y el tono cuentan: antes se escucha lo que duele.",
      "Según la objeción de Lazarus, ¿por qué no basta con llamar positiva a la esperanza?|Suele convivir con el miedo a que algo salga mal|Depende de rasgos que la persona no puede elegir|Pierde su utilidad cuando la situación empeora|Las emociones no se dejan partir en dos montones. El amor, por ejemplo, incluye preocupación.",
      "¿Qué argumento a favor del movimiento aporta el estudio de la resiliencia?|Mirar solo los trastornos deja sin explicar a la mayoría|Tratar los trastornos resulta menos útil que prevenirlos|Sufrir un trauma suele mejorar el funcionamiento posterior|Lo más frecuente tras el suceso es un funcionamiento bastante estable, y conviene saber qué protege."
    ],
    inc: [
      "Sobre la relación entre psicología positiva y clínica|La primera nació para reemplazar a la segunda|Varios impulsores de la primera vienen de la clínica|Aliviar un trastorno ya es mejorar una vida|Las dos miradas se complementan. El propio Seligman estudió la depresión durante años."
    ],
    seq: [],
    cls: [] },
  { t: "Nadie puede ser feliz siempre",
    tip: "La psicología positiva académica no promete felicidad permanente: habla de promedios, efectos modestos y excepciones. La frontera se cruza cuando un resultado pequeño se vende como receta. Held (2002) llamó tiranía de la actitud positiva a la presión por mostrarse animado, que culpa a quien sufre. «Positividad tóxica» es un término divulgativo y no un diagnóstico.",
    v: [
      "Tiranía de la actitud positiva=Presión por mostrarse animado que acaba culpando a quien sufre",
      "Barbara Held (2002)=Autora que denunció la obligación de llevar los problemas con una sonrisa",
      "Positividad tóxica=Término divulgativo para la exigencia de optimismo, sin valor diagnóstico",
      "Afirmación prudente=Habla de promedios, de efectos modestos y de excepciones",
      "Afirmación exagerada=Vende como receta un resultado pequeño obtenido en promedio",
      "Reconocer lo que ocurre=Decir «es muy duro, siento que estés pasando por esto»",
      "Ofrecer ayuda concreta=Proponer recoger a los niños el jueves",
      "No aceptar emociones desagradables=Actitud hacia uno mismo que se relaciona con más malestar"
    ],
    g: [
      "La psicología positiva académica trabaja con promedios y con efectos casi siempre ___.|modestos|grandes|duraderos",
      "«Si no te funciona, no lo haces bien» es la frase más dañina porque ___ a quien sufre.|culpa|ignora|distrae",
      "Aplicada a la investigación rigurosa, la crítica de prometer felicidad resulta ___.|injusta|acertada|irrefutable",
      "Valorar en exceso la felicidad puede ___.|volverse en contra|prevenir el malestar|garantizar la calma",
      "Antes de aconsejar a alguien que lo pasa mal, conviene ___.|preguntarle|animarlo|distraerlo"
    ],
    tf: [
      "Algunos libros firmados por personas del propio campo han prometido más de lo que mostraban los datos.|V",
      "La positividad tóxica tiene una definición técnica aceptada por los especialistas.|F|Es un término divulgativo. No figura como diagnóstico ni tiene definición técnica aceptada.",
      "En un duelo pueden darse la risa y el llanto en la misma tarde.|V",
      "La crítica a las promesas exageradas es injusta también con el negocio de la felicidad.|F|Con una parte de la divulgación y del negocio es acertada. Es injusta con la investigación rigurosa."
    ],
    q: [
      "A Inés, que ha perdido a su pareja, le repiten que «todo pasa por algo». ¿Qué respuesta la acompañaría mejor?|«¿Quieres contármelo o prefieres dar un paseo?»|«Piensa en todo lo bueno que todavía te queda»|«Con el tiempo verás que esto te ha hecho fuerte»|Preguntar antes de aconsejar no intenta cambiar su emoción. Las otras dos sugieren que su tristeza molesta.",
      "Un titular dice: «El optimismo alarga la vida». ¿Qué versión sería prudente?|Las personas optimistas tienden a vivir más|Ser optimista retrasa las enfermedades|Quien se vuelve optimista gana años de vida|La primera describe una asociación. No sabemos si el optimismo es la causa.",
      "¿Qué dos cargas describe la idea de Held (2002)?|El problema y el deber de sonreír|El problema y el coste de tratarlo|La tristeza y el miedo a contagiarla|Quien lo pasa mal carga con lo que le ocurre y con la obligación de llevarlo animado.",
      "¿Cuándo se cruza la frontera entre ciencia y mercado?|Cuando un efecto promedio se vende como receta|Cuando un investigador escribe para el público|Cuando un ejercicio no ayuda a todo el mundo|Divulgar es legítimo, y que haya excepciones es normal. El problema es prometer más que los datos."
    ],
    inc: [
      "Sobre la psicología positiva académica|Aconseja sus ejercicios a todo el mundo|Admite que un ejercicio puede sentar mal|No promete una felicidad permanente|Hay situaciones en las que no conviene proponerlos y personas a las que no les ayudan."
    ],
    seq: [],
    cls: [
      "Tipo de afirmación sobre el bienestar|Prudente: mejora un poco en promedio; a algunas personas no les sirve; no sabemos si es la causa|Exagerada: cambiará tu vida; si quieres, puedes; elige ser feliz"
    ] },
  { t: "El contexto también cuenta",
    tip: "La crítica del individualismo sostiene que la industria de la felicidad convierte problemas sociales en tareas personales. Su versión más conocida es Happycracia, de Cabanas e Illouz (2019). La psicología positiva responde que las instituciones son uno de sus pilares y que la tercera ola mira el contexto. Aun así, la mayoría de las intervenciones publicadas son individuales, y ahí la crítica acierta en buena medida.",
    v: [
      "Happycracia=Libro que critica la felicidad convertida en obligación y en producto",
      "Cabanas e Illouz (2019)=Autores de la versión más conocida de la crítica del individualismo",
      "Individualismo=Crítica de que los problemas sociales se convierten en tareas personales",
      "Pérez-Álvarez (2012)=Crítico que habló de «magia simpática»",
      "Vázquez (2013)=Defensor del enfoque en «La psicología positiva y sus enemigos»",
      "Papeles del Psicólogo=Revista española en la que se desarrolló el debate",
      "Tercera ola=Argumento de los defensores: el contexto y los sistemas ya están en el centro",
      "Pilar menos trabajado=El de las instituciones, que existe sobre el papel"
    ],
    g: [
      "La mayor parte de las intervenciones publicadas siguen siendo ___.|individuales|comunitarias|institucionales",
      "El veredicto favorece a los críticos en el ___ del campo.|énfasis|método|origen",
      "Perder el empleo puede dejar una huella ___ en la satisfacción con la vida.|duradera|imperceptible|favorable",
      "Un taller de bienestar debería ofrecerse ___ mejorar las condiciones de trabajo.|además de|en lugar de|antes de",
      "La respuesta de Pérez-Álvarez a Vázquez se publicó en ___.|2013|2012|2019"
    ],
    tf: [
      "La idea de una persona autónoma y siempre en mejora puede ser propia de ciertas culturas y clases sociales.|V",
      "Happycracia defiende que nadie puede hacer nada por su propio bienestar.|F|La crítica, en su mejor versión, admite que se puede hacer algo. Señala que las condiciones de vida dejan de discutirse.",
      "Los programas laborales centrados en el empleado han dado resultados decepcionantes.|V",
      "Las instituciones se añadieron al programa con la tercera ola.|F|Son uno de los tres pilares desde el año 2000. La tercera ola puso el contexto en el centro."
    ],
    q: [
      "Un hospital con plantillas insuficientes ofrece a sus enfermeras un curso de resiliencia y nada más. ¿Qué pregunta clave conviene hacer?|Si el curso sustituye a mejorar las condiciones|Si el curso incluye bastantes ejercicios de gratitud|Si el curso lo imparte alguien de la propia plantilla|El origen del problema sigue donde estaba. El orden de las medidas revela a quién se cree responsable.",
      "¿Por qué abundan las intervenciones individuales?|Resultan más fáciles de estudiar|Han mostrado mayores efectos|Evitan los dilemas culturales|Pedir a cien estudiantes un diario es más fácil que cambiar los horarios de cien empresas.",
      "¿Cuál es el veredicto más equilibrado sobre la crítica del individualismo?|Acierta en el énfasis, pero exagera sobre todo el campo|Es infundada, porque las instituciones ya son un pilar|Es definitiva, porque el campo solo busca adaptar a la gente|El campo ha trabajado poco las instituciones, pero no es solo un instrumento de adaptación.",
      "Una fábrica tiene turnos imprevisibles y su plantilla pide también un taller. ¿Qué orden ataja mejor el origen del problema?|Primero el cuadrante y luego el taller|Primero el taller y luego el cuadrante|Solo el taller, si es voluntario|Actuar en los dos niveles es compatible, pero el problema nace de la organización de los turnos."
    ],
    inc: [
      "Sobre el debate español en torno al enfoque|Vázquez acusó al enfoque de magia simpática|Pérez-Álvarez replicó al texto de Vázquez|Se desarrolló en Papeles del Psicólogo|La expresión es de Pérez-Álvarez (2012). Vázquez (2013) defendió la psicología positiva."
    ],
    seq: [
      "Orden del debate sobre el enfoque|Pérez-Álvarez habla de «magia simpática»>Vázquez defiende el enfoque>Pérez-Álvarez le replica>Cabanas e Illouz publican Happycracia"
    ],
    cls: [
      "Postura en el debate del individualismo|Críticas: los problemas sociales se vuelven tareas personales; la felicidad es una obligación y un producto|Defensas: las instituciones son uno de los pilares; la tercera ola mira el contexto"
    ] },
  { t: "¿Vino nuevo en odres viejos?",
    tip: "La aportación de la psicología positiva es más modesta que un nuevo paradigma: una agenda común, instrumentos y ensayos. La crítica más seria es la de la solidez, por las muestras pequeñas y WEIRD. White et al. (2019) corrigieron el sesgo de los estudios pequeños, y el efecto sobre el bienestar bajó de ,29 a cerca de ,10. La réplica fallida afecta a varias áreas de la psicología.",
    v: [
      "Muestras WEIRD=Personas occidentales, con estudios, de países industrializados, ricos y democráticos",
      "Sesgo de estudios pequeños=Tendencia de las muestras reducidas a mostrar efectos mayores que los reales",
      "White et al. (2019)=Reanalizaron los dos metaanálisis más citados sobre ejercicios positivos",
      "Sin y Lyubomirsky (2009)=Metaanálisis que dio una correlación de ,29 con el bienestar",
      "van Zyl et al. (2024)=Agruparon 117 críticas en 21 categorías y seis temas",
      "Nick Brown=Estudiante de máster que vio que las ecuaciones del 2,9013 no se sostenían",
      "Agenda común=Aportación que reunió temas antes dispersos",
      "Cuestionario VIA=Instrumento de medida de las fortalezas"
    ],
    g: [
      "Al corregir el sesgo, el efecto sobre el bienestar quedó en torno a ___.|,10|,29|,65",
      "En depresión, los resultados de White et al. variaban y en general no eran ___.|significativos|publicables|negativos",
      "La crítica mejor respaldada por los datos es la de la ___.|solidez|novedad|ideología",
      "Una correlación de 0 indica que no hay ninguna relación ___.|lineal|causal|perfecta",
      "Van Zyl et al. incluyeron entre los temas críticos una ideología ___ que olvida el contexto.|neoliberal|humanista|religiosa"
    ],
    tf: [
      "La creatividad y la satisfacción con la vida ya se investigaban antes de 1998.|V",
      "Reunir 117 críticas demuestra que todas están justificadas.|F|Contar críticas indica qué preocupa y con qué insistencia. No demuestra que sean ciertas.",
      "La falta de réplica es un problema exclusivo de la psicología positiva.|F|Ha afectado a varias áreas de la psicología. Lo razonable es exigirles lo mismo a todas.",
      "Hay trabajos posteriores a White et al. (2019) con resultados más favorables.|V"
    ],
    q: [
      "Un estudio con 30 universitarios anuncia un efecto enorme de un ejercicio positivo. ¿Qué cautela es prioritaria?|Una muestra tan pequeña puede inflar el efecto|Un ejercicio positivo no se puede medir con rigor|Un efecto tan grande prueba que hay una causa oculta|Es el sesgo de los estudios pequeños. Además, los universitarios no representan a toda la población.",
      "Un ejercicio probado en estudiantes de una ciudad rica se aplica sin cambios a agricultores bolivianos. ¿Qué crítica recuerda el caso?|La de las muestras WEIRD|La de la falta de novedad|La de la teoría débil|Lo observado en personas occidentales, con estudios y de países ricos puede no valer para otras.",
      "¿Cómo se interpreta una correlación de ,10 entre hacer ejercicios positivos y bienestar?|Mejora algo el promedio, con grupos muy parecidos|Mejora una de cada diez personas que los practican|Mejora un 10 % el bienestar de quien los practica|Es un efecto pequeño. La correlación no es un porcentaje de personas ni de mejora.",
      "¿Qué se debe pedir a los estudios futuros del campo?|Hipótesis registradas de antemano|Muestras con perfiles homogéneos|Conclusiones de alcance universal|También muestras amplias y diversas, buenos grupos de comparación y conclusiones acordes a los datos."
    ],
    inc: [
      "Sobre lo que aporta la psicología positiva|Un paradigma que inauguró el estudio del apego|Ensayos de ejercicios recomendados por intuición|Instrumentos como la Flourishing Scale|El apego ya se investigaba antes de 1998. La aportación real es más modesta que un nuevo paradigma."
    ],
    seq: [],
    cls: [
      "Qué aportó el campo y qué ya existía|Aportación: agenda común; cuestionario VIA; ensayos de ejercicios positivos|Ya se investigaba: apego; motivación; creatividad"
    ] }
] },
{ n: 3, t: "Un mapa de las emociones agradables", cap: 2, pir: "media", mods: [
  { t: "Por qué se estudió antes el miedo",
    tip: "Fredrickson (1998) dio tres razones del retraso: las emociones agradables son menos y más difusas, las teorías se construyeron con el miedo, la ira y el asco como modelo, y la psicología dio prioridad a los problemas. El sesgo de negatividad hace que lo malo pese más que lo bueno de intensidad parecida. «Agradable» y «desagradable» describen cómo se vive una emoción, no si conviene.",
    v: [
      "Tendencia de acción=Lo que una emoción empuja a hacer, como escapar en el miedo",
      "Sesgo de negatividad=Tendencia a que lo malo pese más que lo bueno de intensidad parecida",
      "Fredrickson (1998)=Dio tres razones del estudio tardío de las emociones agradables",
      "Baumeister et al. (2001)=Referencia sobre el mayor peso de lo malo frente a lo bueno",
      "Emoción agradable=Término que se refiere solo a cómo se vive y no a si conviene",
      "Asco=Emoción que prepara para expulsar o apartarse",
      "Ira=Emoción que prepara para atacar",
      "Serenidad=Emoción que no empuja a ninguna acción concreta"
    ],
    g: [
      "Las fronteras entre las emociones agradables son más ___ que las del miedo o el asco.|borrosas|nítidas|rígidas",
      "Las teorías clásicas tomaron como modelo el miedo, la ira y el ___.|asco|orgullo|interés",
      "La falta de una acción típica se trató durante años como un ___ de las emociones agradables.|defecto|síntoma|beneficio",
      "La burla sirve de ejemplo de emoción agradable y ___.|dañina|útil|neutra",
      "El sesgo de negatividad describe una tendencia ___.|media|patológica|invariable"
    ],
    tf: [
      "Pasar por alto un peligro puede salir más caro que pasar por alto una ocasión agradable.|V",
      "En los artículos, «emoción negativa» significa que la emoción es perjudicial.|F|Es un término técnico que se presta a confusión. El miedo es desagradable y puede ser útil.",
      "Fredrickson vio en la ausencia de una acción típica una pista sobre la función de lo agradable.|V",
      "Que una crítica duela más que un elogio revela una actitud pesimista.|F|Es una reacción corriente, propia del sesgo de negatividad. No debe usarse como reproche."
    ],
    q: [
      "Blas recibe doce felicitaciones por su concierto y una queja, y esa noche solo piensa en la queja. ¿Qué lo describe mejor?|Un sesgo de negatividad corriente|Un estilo explicativo interno|Una tendencia de acción típica|Lo malo suele pesar más que lo bueno de intensidad parecida. No indica un problema ni un defecto.",
      "¿Cuál de estas razones pertenece a la explicación de Fredrickson (1998)?|Las emociones agradables son menos y más difusas|Las emociones agradables duran menos que las demás|Las emociones agradables carecen de base corporal|También citó el modelo de las teorías clásicas y la prioridad de los problemas.",
      "¿Por qué se entendió antes la función del miedo que la de la serenidad?|El miedo lleva a una acción concreta|El miedo se siente con más frecuencia|El miedo resulta más fácil de provocar|El vínculo entre sentir miedo y escapar es directo. La serenidad no empuja a nada concreto.",
      "Una divulgadora afirma que «hay que eliminar las emociones negativas». ¿Qué confusión comete?|Toma lo desagradable por inconveniente|Toma la activación por valencia|Toma lo básico por aprendido|El adjetivo indica cómo se vive la emoción. El miedo, por ejemplo, es desagradable y útil."
    ],
    inc: [
      "Sobre el estudio actual de las emociones agradables|Se les puede exigir menos rigor que a las demás|Cuentan con teorías e instrumentos propios|Disponen de clasificaciones más finas que antes|Queda pendiente estudiarlas con el mismo rigor, sin darles crédito porque resulten simpáticas."
    ],
    seq: [],
    cls: [] },
  { t: "Tres maneras de entender una emoción",
    tip: "Las emociones básicas son pocas, heredadas y útiles para sobrevivir: en la lista de seis de Ekman, solo la alegría es claramente agradable, y la sorpresa tiene valencia neutra o variable. Para los enfoques de la valoración, la emoción depende de cómo se interpreta la situación. El construccionista parte de un estado corporal básico, con valencia y activación, y de categorías aprendidas.",
    v: [
      "Emociones básicas=Número reducido de emociones heredadas y útiles para sobrevivir",
      "Paul Ekman=Autor de la lista de seis emociones más conocida",
      "Valoración (appraisal)=Evaluación del significado de una situación, de la que surge la emoción",
      "Lazarus y Scherer=Autores que ponen el acento en cómo se interpreta la situación",
      "Russell y Barrett=Autores representativos del enfoque construccionista",
      "Valencia=Grado en que un estado se vive como agradable o desagradable",
      "Activación=Nivel de energía o movilización del cuerpo que acompaña a un estado",
      "Sorpresa=Emoción básica de carácter neutro o variable"
    ],
    g: [
      "De las seis emociones de Ekman, son claramente desagradables ___.|cuatro|cinco|tres",
      "El miedo y la euforia se parecen en la ___.|activación|valencia|valoración",
      "La calma y la serenidad son agradables y de activación ___.|baja|alta|variable",
      "Para el enfoque ___, hay tantos matices como categorías aprendidas.|construccionista|de la valoración|de las emociones básicas",
      "Barrett et al. (2019) cuestionaron la ___ de las expresiones faciales.|universalidad|existencia|intensidad"
    ],
    tf: [
      "El miedo y la ira quedan cerca en el plano de valencia y activación aunque se vivan de forma distinta.|V",
      "En la lista de Ekman, la sorpresa cuenta como emoción agradable junto a la alegría.|F|Es básica, pero su valencia es neutra o variable. Solo la alegría es claramente agradable.",
      "Un mismo corazón acelerado puede vivirse como miedo o como ganas.|V",
      "Las emociones agradables se distinguen por una activación alta.|F|La euforia y el entusiasmo activan, pero la calma y la serenidad son agradables y de activación baja."
    ],
    q: [
      "Vera consigue una beca. Al pensar en el tutor que la ayudó siente gratitud, y al recordar que casi la pierde, alivio. ¿Qué enfoque lo explica mejor?|El de la valoración|El de las emociones básicas|El de la retroalimentación facial|Un mismo hecho da emociones distintas según el significado. La lista de Ekman las reuniría en la alegría.",
      "¿Cuáles son los dos ingredientes de la emoción en el enfoque construccionista?|Un estado corporal básico y categorías aprendidas|Un gesto facial propio y una tendencia de acción|Una amenaza valorada y unos recursos disponibles|El estado se describe con la valencia y la activación, y las categorías le dan sentido.",
      "Un estudiante sitúa la tristeza en el plano afectivo. ¿Dónde debe colocarla?|Desagradable y de activación baja|Desagradable y de activación alta|Neutra y de activación baja|Comparte la activación baja con la calma, pero su valencia es desagradable.",
      "¿Qué limitación tiene la lista de Ekman para estudiar lo agradable?|Reduce casi todo a la alegría|Confunde valencia y activación|Depende demasiado del idioma|El orgullo, el alivio y la ternura quedan fuera o como versiones de la alegría."
    ],
    inc: [
      "Sobre los tres enfoques de la emoción|El debate se cerró a favor de las emociones básicas|La valoración pregunta quién ha causado lo ocurrido|El construccionista da un papel a las palabras|El desacuerdo sigue abierto. Una de sus partes más discutidas es la universalidad de las expresiones."
    ],
    seq: [],
    cls: [
      "Enfoque de la emoción|Básicas: Ekman; emociones heredadas; número reducido|Valoración: Lazarus y Scherer; interpretación de lo que ocurre|Construccionista: Russell y Barrett; categorías aprendidas; estado corporal básico"
    ] },
  { t: "La alegría y su sonrisa",
    tip: "La sonrisa de Duchenne combina el cigomático mayor, que eleva las comisuras, y el orbicular de los párpados, que sube las mejillas y arruga el contorno de los ojos. Muchas personas pueden producirla a voluntad, así que no sirve como detector de sinceridad. Coles et al. (2022) hallaron que imitar el gesto o mover los músculos aumenta algo la felicidad. Con el bolígrafo no fue concluyente.",
    v: [
      "Cigomático mayor=Músculo que eleva las comisuras de los labios",
      "Orbicular de los párpados=Músculo que sube las mejillas y arruga el contorno de los ojos",
      "Sonrisa de Duchenne=La que combina el movimiento de la boca y el de los ojos",
      "Sonrisa social=La que mueve sobre todo la boca",
      "Retroalimentación facial=Hipótesis de que el gesto influye en la emoción que se siente",
      "Guillaume Duchenne de Boulogne=Médico que estimulaba con electricidad los músculos de la cara",
      "Coles et al. (2022)=Colaboración con 3.878 personas de 19 países",
      "Función social de la alegría=Facilitar las relaciones y animar a compartir"
    ],
    g: [
      "Las arrugas junto a los ojos se deben al músculo ___.|orbicular|cigomático|frontal",
      "En Coles et al. (2022), sostener un bolígrafo con la boca dio un resultado ___.|no concluyente|muy favorable|contraproducente",
      "La figura 32 de Duchenne muestra una contracción ___ de los dos músculos.|voluntaria|espontánea|refleja",
      "El aumento de felicidad por imitar el gesto fue pequeño y ___.|momentáneo|duradero|acumulativo",
      "En una entrevista, la sonrisa es un dato que se ___ con lo que la persona cuenta.|contrasta|confunde|reemplaza"
    ],
    tf: [
      "Una persona puede estar contenta y apenas mover la cara.|V",
      "Si se arrugan los ojos al sonreír, la alegría es auténtica.|F|Muchas personas pueden contraer el orbicular a voluntad. No sirve como detector de sinceridad.",
      "Coles et al. (2022) demostraron que sonreír alivia la depresión.|F|Midieron un cambio pequeño y momentáneo en condiciones controladas. No trataron ninguna depresión.",
      "Mover a propósito los músculos de la cara aumentó algo la felicidad en Coles et al. (2022).|V"
    ],
    q: [
      "Un comercial presume de detectar a los clientes sinceros porque «sonríen con los ojos». ¿Qué objeción es la más sólida?|Ese gesto puede hacerse a voluntad|Ese gesto solo aparece en la infancia|Ese gesto depende solo de la boca|El orbicular acompaña a menudo a la alegría, pero muchas personas lo contraen cuando quieren.",
      "Durante una entrevista, Fidel sonríe al contar la muerte de su hermano. ¿Qué conviene hacer?|Preguntarle por ello con tacto|Anotar que el duelo está resuelto|Señalarle que oculta su tristeza|Puede estar protegiéndose, cuidando al otro o recordando algo tierno. Lo más fiable es preguntárselo.",
      "¿Qué permite a Coles et al. (2022) hablar de efecto con más seguridad?|Que se trata de un estudio experimental|Que participaron personas de 19 países|Que se usaron fotografías de Duchenne|El diseño experimental permite decir más que una simple asociación, dentro de su alcance.",
      "Una encargada ordena a su equipo: «Sonreíd y os sentiréis mejor». ¿Qué error comete respecto a los datos?|Convierte un hallazgo modesto en una orden|Aplica un hallazgo que resultó ser falso|Confunde la sonrisa social con la de Duchenne|El cambio medido fue pequeño y momentáneo. Además, así evita hablar de las condiciones de trabajo."
    ],
    inc: [
      "Sobre la sonrisa de Duchenne|El cigomático mayor forma las arrugas de los ojos|Lleva el nombre de un médico francés del siglo XIX|Incluye la contracción del orbicular de los párpados|El cigomático eleva las comisuras. Las arrugas junto a los ojos son cosa del orbicular."
    ],
    seq: [],
    cls: [
      "Músculo de la sonrisa|Cigomático mayor: eleva las comisuras; destaca en la sonrisa social|Orbicular de los párpados: sube las mejillas; forma arrugas junto a los ojos"
    ] },
  { t: "Ocho familias para veintiocho matices",
    tip: "Graham et al. (2019) ordenaron 28 emociones agradables en ocho familias. El fiero celebra un reto propio, y el naches, el logro de alguien querido. La admiración responde al talento, y la elevación, a la bondad moral. El orgullo auténtico apela al esfuerzo, y la arrogancia, a una cualidad estable. La familia de las peligrosas recuerda que agradable y conveniente son cosas distintas.",
    v: [
      "Fiero=Orgullo triunfal tras superar un reto propio y difícil",
      "Naches=Orgullo agradable por el logro de una persona querida",
      "Admiración=Emoción que responde al talento o a la habilidad de alguien",
      "Elevación=Emoción que despierta presenciar un acto de gran bondad moral",
      "Orgullo auténtico=Atribuye el éxito al esfuerzo, una causa que se puede controlar",
      "Arrogancia=Atribuye el éxito a una cualidad estable y superior a la de los demás",
      "Schadenfreude=Placer ante la desgracia ajena",
      "Graham et al. (2019)=Ordenaron 28 emociones agradables en ocho familias"
    ],
    g: [
      "El perdón, la nostalgia y el alivio forman la familia que mira al ___.|pasado|futuro|presente",
      "La lujuria y la schadenfreude pertenecen a las emociones ___.|peligrosas|afectuosas|inesperadas",
      "La palabra naches procede del ___.|yidis|italiano|alemán",
      "La diversión y el asombro están en la familia que ___.|rompe lo esperado|ensalza a otros|mira al futuro",
      "Fredrickson (2009) destacó ___ emociones agradables frecuentes.|diez|seis|veintiocho"
    ],
    tf: [
      "La gratitud y la inspiración comparten familia con la admiración.|V",
      "La clasificación de Graham et al. usa un único criterio para separar las familias.|F|Los criterios se mezclan: unas familias se definen por el tiempo y otras por el objeto o la activación.",
      "La euforia y la calma forman una misma familia, definida por la activación.|V",
      "Una emoción que sienta bien resulta también conveniente.|F|La schadenfreude agrada y puede alimentar el desprecio. El miedo desagrada y protege."
    ],
    q: [
      "Tras meses de ensayos, Celia toca sin fallos la pieza que se le resistía. Su abuela la escucha y se emociona por ella. ¿Qué siente la abuela?|Naches|Fiero|Elevación|Se enorgullece del logro de alguien querido. El fiero corresponde a Celia, que ha superado su reto.",
      "Nicolás ve a un malabarista mantener nueve bolas en el aire y queda maravillado por su destreza. ¿Qué emoción encaja mejor?|Admiración|Elevación|Gratitud|Responde a la habilidad. La elevación requeriría un acto de bondad moral.",
      "Un nadador dice tras ganar: «He entrenado cada mañana durante un año». ¿Qué emoción refleja esa atribución?|Orgullo auténtico|Arrogancia|Schadenfreude|Atribuye el éxito al esfuerzo, que puede controlar. La arrogancia apelaría a ser mejor que los demás.",
      "¿Cuál es la mayor utilidad de la clasificación de las ocho familias?|Afinar el vocabulario emocional|Diagnosticar la falta de alegría|Medir la intensidad de cada emoción|«Estoy aliviada» informa más que «estoy bien»: habla de un peligro que ha pasado."
    ],
    inc: [
      "Sobre los límites de la clasificación de Graham et al. (2019)|Deja fuera las emociones agradables de activación baja|Una misma vivencia puede encajar en dos familias|Hay dudas sobre si la determinación es una emoción|La calma figura en la familia definida por la activación, junto con la euforia."
    ],
    seq: [],
    cls: [
      "Familia según Graham et al. (2019)|Miran al pasado: perdón; nostalgia; alivio|Miran al futuro: entusiasmo; coraje; determinación|Afectuosas: amor; apego; ternura"
    ] }
] },
{ n: 4, t: "Ampliar, construir y no exagerar", cap: 2, pir: "alta", mods: [
  { t: "La mirada se abre",
    tip: "Según la teoría de la ampliación y construcción de Fredrickson (1998, 2001), las emociones desagradables estrechan el repertorio de pensamiento y acción, y las agradables lo amplían. Fredrickson y Branigan (2005) lo apoyaron con una tarea global-local y una lista de acciones deseadas. Hay una excepción importante: el deseo intenso es agradable y estrecha la atención (Gable y Harmon-Jones, 2008).",
    v: [
      "Ampliación y construcción=Teoría de Fredrickson sobre la utilidad de las emociones agradables",
      "Repertorio de pensamiento y acción=Conjunto de cosas que a uno se le ocurre pensar y hacer",
      "Tarea global-local=Prueba que indica si se atiende más a la forma de conjunto o a los detalles",
      "Anclarse=Quedarse fijado en la primera hipótesis pese a los datos nuevos",
      "Intensidad motivacional=Fuerza con que una emoción empuja hacia una meta",
      "Isen et al. (1991)=Estudiantes de medicina que decidieron antes, sin acertar más",
      "Estrada, Isen y Young (1997)=Médicos que consideraron antes el diagnóstico de una enfermedad hepática",
      "Gable y Harmon-Jones (2008)=Mostraron que el deseo intenso estrecha la atención"
    ],
    g: [
      "Fredrickson y Branigan (2005) indujeron las emociones mediante ___.|películas breves|recuerdos escritos|premios en metálico",
      "Tras las películas agradables, los participantes atendieron más a la forma ___.|global|local|neutra",
      "Las emociones desagradables produjeron ___ ideas de acción que el estado neutro.|menos|más|mejores",
      "En Isen et al. (1991), el estado agradable se indujo con un éxito en ___.|anagramas|diagnósticos|videojuegos",
      "El deseo intenso estrecha la atención por su alta intensidad ___.|motivacional|corporal|expresiva"
    ],
    tf: [
      "En la tarea global-local, ninguna de las dos elecciones es un error.|V",
      "En Isen et al. (1991), los estudiantes de buen ánimo acertaron más diagnósticos.|F|No acertaron más. Decidieron antes y con menos confusión.",
      "Toda emoción agradable amplía la atención.|F|Cuenta la intensidad motivacional. El deseo intenso agrada y estrecha la atención.",
      "Para enhebrar una aguja conviene un foco de atención estrecho.|V"
    ],
    q: [
      "Lucas espera con ansia el móvil que está a punto de recibir y no oye lo que le dice su madre. ¿Qué lo explica?|Una emoción agradable con mucha fuerza hacia una meta|Una emoción desagradable que reduce su repertorio|Una emoción agradable que ha ampliado su atención|El deseo intenso agrada y concentra la mirada en la meta (Gable y Harmon-Jones, 2008).",
      "Una médica recibe una analítica que contradice su primera sospecha y la mantiene sin cambios. ¿Qué fenómeno ilustra?|Anclaje|Deshacer|Ampliación|Se queda fijada en la primera hipótesis. En Estrada et al. (1997), el afecto agradable se asoció a menos anclaje.",
      "En una tarea global-local, el modelo es un círculo hecho de estrellas. ¿Qué elección indica atención a los detalles?|Un cuadrado hecho de estrellas|Un círculo hecho de cuadrados|Un círculo hecho de círculos|Comparte las piezas pequeñas con el modelo. Los otros dos coinciden en la forma global.",
      "¿Por qué sería un estorbo ampliar opciones ante un perro que gruñe?|La urgencia pide una respuesta rápida|El miedo aumenta las ideas de acción|La atención global empeora la visión|Las emociones desagradables estrechan el repertorio, y eso ayuda cuando hay un peligro que atender."
    ],
    inc: [
      "Sobre los estudios de afecto agradable y decisión clínica|Un médico contento acierta siempre más|Los participantes no se volvieron descuidados|Uno se hizo con estudiantes y otro con médicos|El estudio de 1991 no encontró más aciertos. No autorizan esa generalización."
    ],
    seq: [],
    cls: [
      "Efecto propuesto sobre la atención|La amplía: diversión; satisfacción; calma|La estrecha: deseo intenso; ira; ansiedad"
    ] },
  { t: "Lo que queda cuando la emoción pasa",
    tip: "La segunda parte de la teoría propone que las emociones agradables ayudan a construir recursos físicos, intelectuales, sociales y psicológicos que duran más que ellas. Esos recursos favorecen nuevas emociones agradables: es la espiral ascendente. Las pruebas de construir son más débiles que las de ampliar. El afecto positivo se asocia a mejores indicadores de salud, pero la dirección de la causa no está resuelta.",
    v: [
      "Espiral ascendente=Emociones agradables y recursos que se favorecen mutuamente",
      "Recursos físicos=Los que deja el juego activo a quien se mantiene en movimiento",
      "Recursos intelectuales=Los conocimientos en que acaba la curiosidad por un tema",
      "Recursos sociales=Las amistades que nacen de las risas compartidas",
      "Recursos psicológicos=La confianza que queda tras salir de un apuro con ayuda",
      "Afecto positivo=Tendencia a experimentar estados agradables",
      "Pressman et al. (2019)=Revisaron las vías que podrían unir afecto positivo y salud",
      "Vía conductual=Dormir mejor, moverse más o seguir un tratamiento"
    ],
    g: [
      "Las pruebas de construir recursos a largo plazo son más ___ que las de ampliar.|débiles|sólidas|antiguas",
      "Comprobar que se construyen recursos exige meses o años de ___.|seguimiento|tratamiento|aprendizaje",
      "Los cambios en la respuesta del cuerpo ante el estrés forman la vía ___.|biológica|conductual|social",
      "La formulación correcta es que el afecto positivo ___ mejores indicadores de salud.|se asocia a|conduce a|depende de",
      "La idea de construir puede usarse como una ___ razonable para mirar los contextos.|hipótesis|receta|conclusión"
    ],
    tf: [
      "Encontrarse bien de salud facilita estar de buen humor.|V",
      "Está demostrado que la alegría fortalece el sistema inmunitario.|F|Los datos muestran una asociación, y la dirección de la causa no está resuelta.",
      "Construir recursos depende también de disponer de tiempo y de lugares donde hacerlo.|V",
      "La confianza que queda tras salir de un apuro con ayuda es un recurso social.|F|Es un recurso psicológico. Uno social sería, por ejemplo, una amistad nacida de las risas compartidas."
    ],
    q: [
      "Basilio se apunta a un taller de cerámica por curiosidad y al cabo de un año domina varias técnicas. ¿Qué tipo de recurso ilustra ese dominio?|Intelectual|Psicológico|Social|La curiosidad por un tema acaba en conocimientos. Los amigos del taller serían un recurso social.",
      "A una mujer con lupus le dicen que enfermó «por estar siempre triste». ¿Qué falla en esa idea?|Convierte una asociación en una causa|Confunde la vía social con la biológica|Olvida que la tristeza amplía la atención|La relación puede ir en sentido contrario, y la frase carga de culpa a quien enferma.",
      "¿Qué momento representa mejor la espiral ascendente?|Las amistades del coro traen nuevos ratos alegres|Una película divertida amplía la atención un instante|El pulso se normaliza antes tras un susto en la calle|Los recursos construidos favorecen nuevas emociones agradables. Los otros casos son ampliar y deshacer.",
      "Una persona sin tiempo libre ni transporte no se apunta a ninguna actividad. ¿Qué lectura es la más ajustada?|Le faltan condiciones para construir recursos|Le faltan emociones agradables que cultivar|Le falta actitud para iniciar la espiral|Los recursos no dependen solo de la actitud. También hace falta un sitio y un tiempo donde construirlos."
    ],
    inc: [
      "Sobre las vías que revisaron Pressman et al. (2019)|Demuestran que el afecto causa la buena salud|Incluyen el contacto y el apoyo de otras personas|Incluyen conductas como dormir o moverse más|Son vías plausibles que podrían explicar la asociación. No establecen la dirección de la causa."
    ],
    seq: [
      "Ciclo de ampliar y construir|Surge una emoción agradable>Se amplían la atención y las ideas>Se prueban cosas y se crean vínculos>Quedan recursos>Aparecen nuevas emociones agradables"
    ],
    cls: [
      "Vía posible entre afecto positivo y salud|Biológica: respuesta del cuerpo ante el estrés|Conductual: dormir mejor; moverse más; seguir un tratamiento|Social: más contacto con otras personas; más apoyo"
    ] },
  { t: "Recuperarse antes",
    tip: "La función de deshacer propone que un estado agradable ayuda al cuerpo a recuperarse antes tras el estrés. Fredrickson et al. (2000) lo apoyaron con la recuperación cardiovascular en el laboratorio. En el estudio del 11-S (2003), lo medido antes fue la resiliencia, y las emociones agradables posteriores mediaron entre ella y tener menos síntomas depresivos. Eran 46 universitarios: sugiere un camino, no demuestra una causa.",
    v: [
      "Efecto de deshacer=Recuperación cardiovascular más rápida tras el estrés con emociones agradables",
      "Fredrickson et al. (2000)=Estudio de laboratorio sobre la recuperación tras provocar estrés",
      "Fredrickson et al. (2003)=Estudio con 46 universitarios evaluados antes y después del 11-S",
      "Mediador=Variable por la que podría pasar la relación entre otras dos",
      "Resiliencia previa=Lo que se había medido en los universitarios antes de los atentados",
      "Función de ampliar=Se abre la atención y se ocurren más acciones",
      "Función de construir=Quedan recursos que sirven más adelante",
      "Pregunta por los respiros=Interesarse por algún momento más llevadero, sin imponerlo"
    ],
    g: [
      "El efecto de deshacer se refiere a lo que ocurre ___ del estresor.|después|antes|al margen",
      "En el laboratorio, lo que se aceleró fue la recuperación ___.|cardiovascular|inmunitaria|muscular",
      "En el estudio del 11-S, las emociones agradables actuaron como variable ___.|mediadora|independiente|extraña",
      "Entre las emociones que contaron tras los atentados estaban la gratitud y el ___.|interés|orgullo|deseo",
      "El término inglés undoing corresponde a la función de ___.|deshacer|ampliar|construir"
    ],
    tf: [
      "Los universitarios más resilientes presentaron menos síntomas depresivos tras los atentados.|V",
      "El efecto de deshacer significa que la persona se altera menos durante el estrés.|F|Se refiere a una recuperación más rápida después del estresor, no a una menor reacción.",
      "Reírse en un velatorio no anula la tristeza de quien está de duelo.|V",
      "El estudio del 11-S mostró que los más alegres antes del atentado se deprimieron menos.|F|Antes se midió la resiliencia. Las emociones agradables que contaron fueron las posteriores."
    ],
    q: [
      "Tras un frenazo, Marta y Unai tienen el pulso igual de acelerado. Ella oye un chiste ya a salvo y se calma antes. ¿Qué función ilustra?|Deshacer|Ampliar|Construir|La activación sobra cuando pasa la amenaza, y el estado agradable ayudaría a volver antes al punto de partida.",
      "¿Qué impide concluir una causa a partir del estudio de Fredrickson et al. (2003)?|Nadie asignó al azar las emociones|Nadie había medido la resiliencia antes|Nadie presentó síntomas depresivos|Además, eran 46 personas y todas universitarias. El estudio sugiere un camino.",
      "Una paciente responde que esta semana no ha tenido ningún momento llevadero. ¿Qué debe hacer el profesional?|Anotarlo y seguir escuchando|Insistir hasta que recuerde uno|Proponerle que se esfuerce más|La respuesta informa de su estado y no mide su esfuerzo. Los respiros se preguntan sin imponerlos.",
      "¿Cuál es el orden de la mediación propuesta en el estudio del 11-S?|Resiliencia, emociones agradables, menos síntomas|Emociones agradables, resiliencia, menos síntomas|Menos síntomas, resiliencia, emociones agradables|La resiliencia era previa, y las emociones agradables posteriores mediaban en su relación con los síntomas."
    ],
    inc: [
      "Sobre la resiliencia ante la adversidad|Se reduce a sentir emociones agradables|En ella influye el apoyo recibido|En ella influyen los servicios disponibles|También cuentan la gravedad de lo ocurrido, el dinero y la historia previa."
    ],
    seq: [
      "Experimento sobre el efecto de deshacer|Se provoca estrés>Se inducen emociones agradables>El corazón se recupera antes"
    ],
    cls: [
      "Función de las emociones agradables|Ampliar: se ocurren más acciones; se atiende a la forma global|Construir: queda una amistad; quedan conocimientos|Deshacer: el pulso vuelve antes a la normalidad; el cuerpo se recupera tras el estrés"
    ] },
  { t: "Tres a uno: historia de un número",
    tip: "Fredrickson y Losada (2005) propusieron un umbral de 2,9013 emociones positivas por cada negativa, basado en ecuaciones de fluidos. Brown, Sokal y Friedman (2013) mostraron que no tenía base, y ese año se retiró el modelo matemático. La retirada fue parcial: la teoría de ampliar y construir es de 1998 y no depende de ese número. No se conoce ningún umbral que separe a quienes florecen.",
    v: [
      "Cociente 2,9013=Supuesto umbral de emociones positivas por cada negativa, sin base matemática",
      "Fredrickson y Losada (2005)=Autores del artículo que propuso el umbral para florecer",
      "Brown, Sokal y Friedman (2013)=Autores de la refutación del modelo matemático",
      "Ecuaciones de fluidos=Fórmulas aplicadas a las emociones sin justificación",
      "Retirada parcial=Afectó al modelo matemático y no a toda la teoría",
      "Tres a uno=Forma redondeada en que se popularizó la cifra",
      "1998=Año en que se formuló la teoría, siete antes que el cociente",
      "Elogio útil=El sincero y concreto, frente al que cumple una cuota"
    ],
    g: [
      "La retirada de 2013 afectó al ___.|modelo matemático|estudio de atención|efecto de deshacer",
      "Según el artículo de 2005, por debajo del umbral las personas se ___.|estancaban|recuperaban|deprimían",
      "La idea de que las emociones agradables construyen recursos se considera ___.|plausible|descartada|demostrada",
      "Un cociente único obliga a tratar las emociones como unidades ___.|iguales|opuestas|temporales",
      "Cuántas emociones agradables hacen falta para el bienestar es algo ___.|sin demostrar|bien medido|ya calculado"
    ],
    tf: [
      "Los experimentos sobre atención deben juzgarse por su propia calidad, al margen del cociente.|V",
      "La caída del 2,9013 demostró que la teoría de ampliar y construir era un fraude.|F|La teoría es anterior y no depende de ese número. Solo se retiró el modelo matemático.",
      "En un duelo reciente, es esperable que predomine la tristeza.|V",
      "El umbral de tres a uno sigue siendo válido si se redondea.|F|No es un problema de decimales: el umbral carecía de base. No se conoce ninguno que separe a quienes florecen."
    ],
    q: [
      "Un jefe reparte tres elogios antes de cada crítica y su equipo ya no se los cree. ¿Qué sería más razonable?|Elogiar de forma sincera y concreta|Elevar la proporción a cinco elogios|Evitar las críticas durante un tiempo|El reconocimiento funciona mejor cuando es sincero que cuando cumple una cuota sin base científica.",
      "¿Qué mostraron Brown, Sokal y Friedman (2013)?|Que las ecuaciones se aplicaron sin justificación|Que el umbral correcto era menor que el publicado|Que las emociones agradables no amplían la atención|Nada en los datos indicaba que las emociones se comportaran como un fluido. No propusieron otro umbral.",
      "Una web asegura que hacen falta 7,42 abrazos al día para ser feliz. ¿Qué pregunta aprendida del 2,9013 conviene hacer primero?|De dónde sale el número y qué se midió|Cuántas personas comparten la página|Si la cifra resulta fácil de aplicar|También cabe preguntar si tiene sentido tanta precisión y si lo ha comprobado alguien ajeno a los autores.",
      "¿Qué afirmación cuenta con apoyo de laboratorio tras la caída del cociente?|La recuperación más rápida tras el estrés|El umbral que separa florecer de estancarse|La construcción de recursos para toda la vida|Deshacer tiene apoyo de laboratorio. El umbral está descartado, y construir tiene pruebas más débiles."
    ],
    inc: [
      "Sobre los problemas de buscar otro cociente mejor calculado|Impide usar la teoría de ampliar y construir|Ignora el contexto en que se vive la emoción|Hace de cada emoción desagradable una deuda|La teoría no depende de ningún cociente. Los otros dos son problemas de fondo de un número único."
    ],
    seq: [
      "Historia del cociente|Se formula la teoría de ampliar y construir>Se publica el umbral de 2,9013>La cifra se populariza como tres a uno>Brown, Sokal y Friedman revisan las ecuaciones>Se retira el modelo matemático"
    ],
    cls: [
      "Qué cayó en 2013 y qué sigue en pie|Cae: el umbral exacto; el modelo matemático; la receta del tres a uno|Queda: la hipótesis de ampliar; la hipótesis de construir; los experimentos de atención"
    ] }
] }
);

// SAIMAP Psicología · Positiva · Unidades 05–08
window.COURSE.units.push(
{ n: 5, t: "¿Qué acompaña a la felicidad?", cap: 3, pir: "alta", mods: [
  { t: "Monjas, fotos y años de vida",
    tip: "Del archivo de las monjas salieron dos estudios distintos. Snowdon et al. (1996) relacionaron la densidad de ideas con el alzhéimer, y Danner et al. (2001), las emociones agradables con la longevidad. Son estudios observacionales: muestran asociaciones, no causas. Si la felicidad alarga la vida sigue en debate, porque en Liu et al. (2016) la asociación desapareció al ajustar por salud y hábitos.",
    v: [
      "Densidad de ideas=Cantidad de información que contienen las frases de un escrito",
      "Snowdon et al. (1996)=Relacionaron el lenguaje de los escritos de juventud con el alzhéimer",
      "Danner et al. (2001)=Relacionaron las emociones agradables de 180 autobiografías con la mortalidad",
      "Harker y Keltner (2001)=Analizaron los retratos de anuario de un grupo de universitarias",
      "Dufner et al. (2018)=No replicaron el vínculo entre sonreír en la foto y vivir más",
      "Causalidad inversa=El supuesto efecto es en realidad la causa",
      "Razón de riesgos (HR)=Compara la mortalidad entre grupos en el tiempo, y 1 indica igualdad",
      "Estudio observacional=Registra lo que ocurre sin intervenir"
    ],
    g: [
      "En los escritos de las monjas, Snowdon et al. (1996) midieron la densidad de ___.|ideas|emociones|recuerdos",
      "Una razón de riesgos de 0,82 equivale a un riesgo un ___ menor durante el seguimiento.|18 %|82 %|8 %",
      "Las autobiografías que analizaron Danner et al. (2001) se escribieron a los ___ años de media.|22|32|42",
      "Que las monjas vivieran de forma tan parecida facilita comparar, pero complica ___.|generalizar|cuantificar|registrar",
      "Harker y Keltner hallaron la asociación también al tener en cuenta el ___ de las mujeres.|atractivo|salario|neuroticismo"
    ],
    tf: [
      "Chida y Steptoe (2008) hallaron que el bienestar se asociaba a menor mortalidad en población sana.|V",
      "El estudio de las monjas mostró que la alegría de juventud previene el alzhéimer.|F|El alzhéimer se relacionó con la densidad de ideas. Las emociones agradables se asociaron a la longevidad.",
      "Una diferencia modesta de riesgo para una persona puede ser relevante en una población.|V",
      "Sonreír en la foto predice la longevidad de los jugadores de béisbol.|F|Con 13.530 casos, Dufner et al. (2018) no lo replicaron al controlar el año de nacimiento."
    ],
    q: [
      "Amparo lleva meses apagada y luego le detectan una enfermedad cardíaca que ya estaba en marcha. ¿Qué explicación ilustra?|La causalidad inversa|La adaptación hedónica|La comparación social|La enfermedad pudo entristecerla antes de detectarse. El supuesto efecto sería en realidad la causa.",
      "Un titular dice: «Las monjas alegres vivieron más gracias a su alegría». ¿Qué error comete?|Trata una asociación como causa|Confunde el lenguaje con la memoria|Invierte la dirección del resultado|Danner et al. (2001) hallaron menos mortalidad en las que narraban más emociones agradables, sin intervenir ni probar causas.",
      "¿Por qué enfriaron Liu et al. (2016) la idea de que la felicidad alarga la vida?|La asociación desaparecía al ajustar por salud y hábitos|Las mujeres más infelices morían menos que las demás|La muestra era más pequeña que la de otros trabajos|Siguieron a 719.671 mujeres. Las infelices morían más, pero tras el ajuste el riesgo quedaba igualado (RR 0,98).",
      "¿Qué limitación tiene el estudio de los anuarios de Harker y Keltner (2001)?|Partió de una sola universidad femenina|Dejó sin controlar el atractivo físico|Siguió a las mujeres apenas unos meses|La muestra era pequeña y poco diversa. Sí tuvo en cuenta el atractivo y llegó hasta 30 años después."
    ],
    inc: [
      "Sobre los dos estudios de las monjas|Los dos midieron las emociones narradas|Los dos usaron autobiografías de juventud|Los dos son de tipo observacional|Snowdon et al. midieron la densidad de ideas. Solo Danner et al. contaron las emociones agradables."
    ],
    seq: [],
    cls: [
      "Dos análisis de un mismo archivo|Snowdon et al. (1996): densidad de ideas; rendimiento cognitivo en la vejez; alzhéimer|Danner et al. (2001): emociones agradables; mortalidad entre los 75 y los 95 años"
    ] },
  { t: "Las relaciones que nos sostienen",
    tip: "Lyubomirsky, King y Diener (2005) combinaron estudios transversales, longitudinales y experimentales, y hallaron influencias en las dos direcciones entre felicidad y éxito. El estudio de Harvard, iniciado en 1938, destaca la calidad de las relaciones por encima del número. Es correlacional y partió de hombres blancos estadounidenses, así que orienta la atención hacia los vínculos sin probar que causen salud.",
    v: [
      "Estudio transversal=Muestra si dos cosas van juntas en un momento dado",
      "Estudio longitudinal=Permite ver si algo precede a lo que ocurre después",
      "Estudio experimental=Provoca un estado de ánimo y observa la conducta inmediata",
      "Estudio de Harvard=Seguimiento iniciado en 1938 con 724 hombres de dos grupos muy distintos",
      "Robert Waldinger=Difusor del mensaje principal del trabajo de Harvard",
      "Calidad de las relaciones=Lo que importa más que el número de vínculos al envejecer",
      "Lyubomirsky, King y Diener (2005)=Revisaron si la felicidad sigue al éxito o también lo precede",
      "Millennials=Jóvenes de la encuesta sobre querer ser ricos y famosos"
    ],
    g: [
      "Un estudio ___ no aclara si llegó antes la felicidad o el éxito.|transversal|longitudinal|experimental",
      "El estudio de Harvard siguió a universitarios y a chicos de barrios ___ de Boston.|pobres|rurales|ricos",
      "Por su diseño, el estudio de Harvard es ___.|correlacional|experimental|transversal",
      "Los experimentos sobre el ánimo dejan sin resolver si el efecto ___ fuera del laboratorio.|dura|existe|se mide",
      "Con el tiempo, el estudio de Harvard incorporó a las parejas y a los ___ de los participantes.|hijos|vecinos|médicos"
    ],
    tf: [
      "Estar sano también puede facilitar que se conserven las amistades.|V",
      "Al empezar el estudio de Harvard, el 80 % de los participantes quería ser rico.|F|La cifra procede de una encuesta a jóvenes actuales que Waldinger mencionó en una charla.",
      "La felicidad se asocia a mejores resultados laborales y a veces los precede.|V",
      "Un estudio longitudinal descarta que otra variable explique la felicidad y el éxito.|F|Aclara qué va antes, pero deja sin resolver si una tercera variable explica ambas cosas."
    ],
    q: [
      "Unas investigadoras miden el ánimo de una plantilla hoy y sus ascensos cinco años después. ¿Qué podrán saber?|Si el ánimo precede a los ascensos|Si el ánimo es la causa de los ascensos|Si el ánimo inducido cambia la conducta|Es un diseño longitudinal: informa del orden temporal, pero otra variable podría explicar ambas cosas.",
      "Bruno tiene la agenda llena y se siente solo. Pilar tiene dos amigas a las que llamaría de madrugada. ¿Qué idea de Harvard ilustran?|Pesa más la calidad que el número|Pesa más el número que la calidad|Pesa más la personalidad que el trato|El mensaje principal del estudio es que la calidad de las relaciones acompaña a la salud y a la satisfacción.",
      "La infancia pudo influir a la vez en las relaciones y en la salud de los participantes. ¿Qué límite señala esto?|Una tercera variable podría explicar el vínculo|El seguimiento fue demasiado breve para el fin|Los participantes no fueron sinceros al responder|La infancia, el barrio o la personalidad no se eligen y pueden estar detrás de ambas cosas.",
      "¿Qué concluyeron Lyubomirsky, King y Diener (2005) sobre felicidad y éxito?|Hay influencias en ambos sentidos|El éxito precede siempre a la felicidad|La relación solo aparece en el laboratorio|La felicidad se asocia a buenos resultados y a veces los precede. También un buen empleo mejora el ánimo."
    ],
    inc: [
      "Sobre las redes sociales en el Informe Mundial de la Felicidad de 2026|No usarlas se asocia al mayor bienestar|El uso intenso se asocia a peor bienestar juvenil|El patrón es más claro en países anglófonos|Puntúan más alto quienes las usan menos de una hora al día. Son asociaciones, no efectos demostrados."
    ],
    seq: [],
    cls: [
      "Qué permite saber cada tipo de estudio|Transversal: si dos cosas van juntas hoy|Longitudinal: si la felicidad llega antes; qué ocurre años después|Experimental: si un ánimo provocado cambia la conducta; el efecto inmediato en el laboratorio"
    ] },
  { t: "¿Compra algo el dinero?",
    tip: "Dentro de un país, quienes ingresan más se declaran de media más felices, pero el enriquecimiento del país no eleva igual la felicidad media: es la paradoja de Easterlin (1974). Se explica por la comparación social, la adaptación y las aspiraciones. Killingsworth et al. (2023) hallaron que la felicidad sube con el logaritmo de los ingresos, con un techo solo en el grupo menos feliz.",
    v: [
      "Paradoja de Easterlin=El crecimiento de un país no eleva igual su felicidad media",
      "Comparación social=Mecanismo por el que un sueldo satisface menos si los demás ganan más",
      "Aspiraciones=Desear más a medida que se gana más",
      "Posición relativa=Situación económica propia frente a la de los demás",
      "Escalera de Cantril=Evaluación de la propia vida del 0 al 10, usada en los rankings de países",
      "Bienestar emocional=En Kahneman y Deaton, lo sentido el día anterior",
      "Colaboración entre adversarios=Trabajo conjunto de investigadores que discrepaban, con una mediadora",
      "d de 0,13=Mejora muy pequeña del bienestar tras las transferencias de dinero"
    ],
    g: [
      "Cubiertas las necesidades básicas, pesa mucho la posición económica ___.|relativa|absoluta|heredada",
      "La felicidad sube con el ___ de los ingresos, es decir, cuenta el aumento proporcional.|logaritmo|cuadrado|promedio",
      "En la colaboración entre Kahneman y Killingsworth hizo de mediadora ___.|Barbara Mellers|Carol Ryff|Jeanne Tsai",
      "En el grupo más feliz, la felicidad ___ al crecer los ingresos.|acelera|se aplana|desciende",
      "Que un lujo de ayer hoy se dé por hecho ilustra la ___.|adaptación|aspiración|comparación"
    ],
    tf: [
      "Cien euros más al mes se notan más con un sueldo bajo que con uno muy alto.|V",
      "La paradoja de Easterlin indica que el dinero no influye en la felicidad.|F|Dentro de cada país, los ingresos sí se asocian a más felicidad. Es la trampa típica.",
      "En Kahneman y Deaton (2010), la evaluación de la vida seguía subiendo con los ingresos.|V",
      "Que Finlandia encabece el ranking prueba que allí se sienten más emociones alegres.|F|La escalera de Cantril recoge una evaluación de la vida, distinta de las emociones de ayer."
    ],
    q: [
      "Una empresa sube a todos el mismo sueldo. Nieves vive con más holgura, pero no se siente mejor situada. ¿Qué mecanismo lo explica?|La comparación social|La causalidad inversa|La regulación externa|Su posición respecto a los compañeros no ha cambiado. El sueldo se valora mirando el de los demás.",
      "Ernesto atraviesa un duelo y gana cada vez más, pero su ánimo ya no mejora. ¿Qué hallazgo de 2023 encaja con su caso?|El techo del grupo menos feliz|La subida sostenida de la mayoría|La aceleración del grupo más feliz|Hay sufrimientos que el dinero alivia solo hasta cierto punto. Es una lectura tentativa de datos observacionales.",
      "Una encuesta pide a la gente que puntúe su vida del 0 al 10. ¿Qué está midiendo?|Una evaluación de la vida|El bienestar emocional de ayer|La posición económica relativa|Es la lógica de la escalera de Cantril. El bienestar emocional pregunta por las emociones del día anterior.",
      "¿Qué hallaron McGuire et al. (2022) al reunir 45 estudios de transferencias de dinero?|Mejoras muy pequeñas, pero duraderas|Mejoras grandes, pero muy breves|Mejoras solo en países de renta alta|El bienestar mejoró con d de 0,13 unos dos años después, en países de renta baja y media."
    ],
    inc: [
      "Sobre los mecanismos que suelen explicar la paradoja de Easterlin|La heredabilidad fija la felicidad de un país|Al ganar más, también se desea más|Lo que era un lujo se acaba dando por hecho|Los tres mecanismos son la comparación social, la adaptación y las aspiraciones. Los genes no figuran entre ellos."
    ],
    seq: [
      "Estudios sobre dinero y felicidad, del más antiguo al más reciente|Easterlin describe su paradoja>Kahneman y Deaton encuentran un techo emocional>McGuire et al. reúnen estudios de transferencias>Killingsworth et al. sitúan el techo solo en el grupo menos feliz"
    ],
    cls: [] },
  { t: "Genes, circunstancias y el pastel roto",
    tip: "La heredabilidad indica qué parte de las diferencias entre personas, en una población y un momento dados, se asocia a diferencias genéticas. En Bartels (2015) fue del 36 % para el bienestar, y no describe a ningún individuo. El reparto 50-10-40 tiene poca base empírica: Brown y Rohrer (2020) lo criticaron y sus propios defensores aceptaron buena parte de las críticas.",
    v: [
      "Heredabilidad=Parte de las diferencias entre personas asociada a diferencias genéticas",
      "Bartels (2015)=Síntesis con un 36 % para el bienestar y un 32 % para la satisfacción vital",
      "Pastel de la felicidad=Reparto 50-10-40, hoy sin base sólida",
      "Actividad intencional=Porción del 40 % en el modelo de 2005",
      "Circunstancias=Porción del 10 % en el modelo de 2005, apoyada en poca base",
      "Brown y Rohrer (2020)=Autores que desmontaron el reparto 50-10-40",
      "Sheldon y Lyubomirsky (2021)=Respuesta que aceptó muchas de las críticas al reparto",
      "Símil del rectángulo=Explica por qué no cabe repartir en porcentajes la felicidad de uno solo"
    ],
    g: [
      "La heredabilidad se refiere a diferencias dentro de una ___.|población|persona|familia",
      "En el reparto 50-10-40, el 50 % correspondía a los ___.|genes|hábitos|ingresos",
      "El 40 % del modelo se obtuvo en buena parte por ___.|resta|encuesta|experimento",
      "Si cambia el entorno de una población, la heredabilidad ___.|puede cambiar|se mantiene fija|deja de existir",
      "La ___ ilustra que un rasgo con componente genético puede corregirse.|miopía|felicidad|extraversión"
    ],
    tf: [
      "La porción que sobra al restar incluye también lo no medido y los errores de medida.|V",
      "Una heredabilidad del 36 % significa que el 64 % restante depende de la voluntad.|F|El resto no queda en manos de la voluntad: incluye el ambiente y lo que no se ha medido.",
      "El peso de las circunstancias puede variar según qué se mida y en quién.|V",
      "Sheldon y Lyubomirsky (2021) defendieron intacto el reparto de 2005.|F|Aceptaron muchas críticas y admitieron que los efectos de la actividad intencional pueden ser más débiles."
    ],
    q: [
      "Un orientador le dice a Olalla: «El 36 % de tu felicidad viene de tus genes». ¿Qué error comete?|Aplica a una persona un dato de población|Usa la cifra de la satisfacción vital|Toma una cifra genética por ambiental|La heredabilidad habla de diferencias entre personas. No reparte en porciones el bienestar de nadie.",
      "Said trabaja de noche, duerme poco y le proponen escribir un diario porque «el 40 % depende de ti». ¿Qué crítica procede?|Carga sobre él el peso de sus circunstancias|Deja sin mencionar el peso de sus aspiraciones|Exagera el peso que tienen sus genes en su ánimo|Un diario puede sentarle bien, pero un horario compatible con el sueño es otro orden de ayuda.",
      "¿Qué versión sostienen Sheldon y Lyubomirsky tras las críticas?|Lo que se hace a propósito también cuenta|Las circunstancias pesan solo un 10 %|La actividad intencional pesa un 40 %|Es una idea más modesta que encaja con los estudios sobre ejercicios: beneficios en general pequeños.",
      "¿Por qué no tiene sentido decir qué parte del área de un rectángulo se debe a su base?|Base y altura actúan juntas|La base varía más que la altura|El área depende solo de la altura|Lo mismo ocurre con genes y ambiente. Sí cabe estudiar qué explica las diferencias entre muchos rectángulos."
    ],
    inc: [
      "Sobre las objeciones de Brown y Rohrer (2020)|Las porciones del reparto son independientes|El 10 % de las circunstancias tiene poca base|Se lee una varianza como una ración personal|Critican justo lo contrario: genes, circunstancias y actos se influyen entre sí."
    ],
    seq: [
      "Historia del reparto 50-10-40|Lyubomirsky, Sheldon y Schkade proponen el modelo>Brown y Rohrer critican sus fundamentos>Sheldon y Lyubomirsky aceptan muchas críticas"
    ],
    cls: [] }
] },
{ n: 6, t: "Estar satisfecho con la vida", cap: 3, pir: "alta", mods: [
  { t: "Placer o plenitud: una discusión antigua",
    tip: "La tradición hedónica sitúa el bien en el placer y la ausencia de dolor. Aristipo defendía el placer presente y corporal, y Epicuro, un placer sereno y sin excesos. La eudaimónica parte de Aristóteles: desarrollar lo mejor de uno mismo y actuar conforme a la virtud. Sus herederos actuales son Diener y Ryff, aunque en los datos las dos formas de bienestar aparecen muy unidas.",
    v: [
      "Bienestar hedónico=Placer, afecto agradable y satisfacción con la vida",
      "Eudaimonía=Vivir desarrollando lo mejor de uno mismo, con virtud y sentido",
      "Aristipo=Iniciador de la escuela cirenaica, partidario del placer presente",
      "Epicuro=Defensor de un placer sereno, sin dolor ni perturbación",
      "Aristóteles=Referente antiguo de la tradición que centra la vida buena en la virtud",
      "Bienes externos=Amigos o recursos que la virtud por sí sola no reemplaza",
      "Ed Diener=Autor del modelo actual de referencia en la línea hedónica",
      "Carol Ryff=Autora del modelo actual de referencia en la línea eudaimónica"
    ],
    g: [
      "La escuela cirenaica valoraba sobre todo el placer ___.|presente|sereno|virtuoso",
      "Epicuro aconsejaba perder el miedo a la ___.|muerte|pobreza|soledad",
      "Traducir eudaimonía por «felicidad» confunde, porque hoy se entiende como un ___.|sentimiento|deber|proyecto",
      "La pregunta «¿estoy creciendo según lo que valoro?» es propia del bienestar ___.|eudaimónico|hedónico|emocional",
      "Para Aristóteles, el placer ___ a la vida buena sin ser su medida.|acompaña|perjudica|sustituye"
    ],
    tf: [
      "Epicuro rechazaba algunos placeres porque salen caros después.|V",
      "Para Aristóteles, la virtud basta aunque falten amigos y recursos.|F|Admitía que hacen falta ciertos bienes externos, como amigos o recursos.",
      "La satisfacción vital se clasifica como hedónica, pero al juzgar su vida la gente cuenta también sus principios.|V",
      "En los datos, bienestar hedónico y eudaimónico aparecen como dos cosas casi sin relación.|F|Aparecen tan unidos que se discute si los cuestionarios llegan a separarlos."
    ],
    q: [
      "Gael busca una vida tranquila, comidas sencillas, charlas con amigos y ningún exceso. ¿A quién se acerca más?|A Epicuro|A Aristipo|A Aristóteles|Epicuro buscaba un placer sereno. El placer inmediato y corporal es de Aristipo, y la virtud como centro, de Aristóteles.",
      "Miriam dice: «Ha sido un año agotador, pero he hecho algo que merecía la pena». ¿Qué bienestar destaca?|El eudaimónico|El hedónico|El emocional|Habla de sentido y desarrollo. Su año tuvo poco de placentero, así que el placer no lo explica.",
      "Alguien dice en consulta: «No soy feliz». ¿Para qué sirve aquí distinguir las dos tradiciones?|Para averiguar qué echa en falta|Para decidir cuál de las dos es superior|Para descartar que tenga un trastorno|Puede faltarle disfrute, dirección o ambas cosas, y la ayuda sería diferente en cada caso.",
      "¿Qué entendía Aristóteles por eudaimonía?|Una manera de vivir a lo largo de una vida completa|Un sentimiento agradable que aparece tras actuar bien|Un ánimo sin perturbación que se logra con sencillez|No era un sentimiento, sino vivir conforme a la virtud. El ánimo sereno es propio de Epicuro."
    ],
    inc: [
      "Sobre la tradición hedónica|Equivale a buscar el exceso|Incluye posturas muy distintas|Valora la ausencia de dolor|Epicuro corrige ese prejuicio: proponía desear cosas sencillas y rechazar placeres que salen caros."
    ],
    seq: [],
    cls: [
      "Dos tradiciones del bienestar|Hedónica: Aristipo; Epicuro; Diener; placer y ausencia de dolor|Eudaimónica: Aristóteles; Ryff; virtud y desarrollo personal"
    ] },
  { t: "Las tres piezas de Diener",
    tip: "El bienestar subjetivo de Diener (1984) une un juicio, la satisfacción vital, y dos componentes afectivos: afecto positivo frecuente y afecto negativo escaso. La satisfacción es la parte cognitiva, no una emoción. Importa más la frecuencia de los momentos agradables que su intensidad, y a lo largo de los meses los dos afectos son relativamente independientes.",
    v: [
      "Satisfacción vital=Juicio global sobre la propia vida con criterios personales",
      "Afecto positivo frecuente=Alegría, interés, cariño o calma que aparecen a menudo",
      "Afecto negativo escaso=Tristeza, miedo o irritación que aparecen poco",
      "Teoría de abajo arriba=El conjunto sale de sumar los ámbitos, como el trabajo o la salud",
      "Teoría de arriba abajo=La personalidad tiñe la valoración de cada ámbito de la vida",
      "Extraversión=Rasgo vinculado al afecto positivo",
      "Neuroticismo=Rasgo vinculado al afecto negativo",
      "SWLS=Escala con la que se suele medir la satisfacción"
    ],
    g: [
      "La satisfacción vital es el componente ___ del bienestar subjetivo.|cognitivo|afectivo|conductual",
      "Para el bienestar cuenta más la ___ de las emociones agradables que su intensidad.|frecuencia|duración|expresión",
      "El afecto positivo y el negativo se suelen medir con el ___.|PANAS|SWLS|MHC-SF",
      "En un instante concreto, el afecto positivo y el negativo tienden a ___.|excluirse|reforzarse|igualarse",
      "Los datos subjetivos ___ a los objetivos, como la renta o la salud.|completan|reemplazan|corrigen"
    ],
    tf: [
      "Una persona muy triste por una pérdida puede estar satisfecha con su vida en conjunto.|V",
      "El bienestar subjetivo exige que desaparezca el afecto negativo.|F|Exige que sea escaso. Que aparezca poco no significa que deba desaparecer.",
      "Hay personas que viven con mucha frecuencia tanto afecto positivo como negativo.|V",
      "Unas pocas euforias se relacionan más con el bienestar que muchos momentos corrientes.|F|Es al revés: importa más la frecuencia que la intensidad (Diener, Sandvik y Pavot, 1991)."
    ],
    q: [
      "Iker se ríe casi todas las noches con sus amigos, pero cree que lleva años estancado. ¿Qué componente de su bienestar falla?|La satisfacción vital|El afecto positivo|El afecto negativo|Disfruta a menudo, pero su juicio global sobre su vida es desfavorable. Los componentes pueden ir por separado.",
      "Berta dice: «Han mejorado mi salud, mi empleo y mis amistades, y por eso ahora valoro más mi vida». ¿Qué explicación ilustra?|La de abajo arriba|La de arriba abajo|La del punto de referencia|Suma sus ámbitos hasta formar el conjunto. En la de arriba abajo, una tendencia general teñiría cada ámbito.",
      "Tras años de privaciones, un hombre se declara satisfecho con muy poco. ¿Qué límite del enfoque muestra?|La respuesta puede reflejar expectativas rebajadas|La respuesta depende solo de su nivel de ingresos|La respuesta la deciden los expertos desde fuera|Que esté satisfecho no convierte su situación en justa. Por eso se necesitan también datos objetivos.",
      "¿Qué novedad introdujo Diener (1984) al estudiar la buena vida?|Contar con la opinión de quien la vive|Reunir los juicios de varios expertos|Separar seis dimensiones de la vida|Antes se decidía desde fuera, por los ingresos o la vivienda. Las seis dimensiones son de Ryff."
    ],
    inc: [
      "Sobre personalidad y bienestar subjetivo|La introversión impide una alta satisfacción|El neuroticismo se vincula al afecto negativo|La relación con los rasgos es un promedio|Una persona introvertida puede estar muy satisfecha con una vida tranquila. Son tendencias, no condenas."
    ],
    seq: [],
    cls: [
      "Componentes del bienestar subjetivo|Cognitivo: juicio global sobre la vida; valoración con criterios propios|Afectivo: calma a menudo; tristeza pocas veces; alegría frecuente"
    ] },
  { t: "Acostumbrarse a lo bueno y a lo malo",
    tip: "La adaptación hedónica reduce con el tiempo la reacción ante un cambio, agradable o desagradable. Existe, pero es parcial y desigual. En Lucas (2007), tras el matrimonio se vuelve pronto al nivel previo, mientras que el desempleo y la discapacidad grave dejan de media una huella duradera. Es falso que los ganadores de lotería y las personas con lesión medular acaben igual de felices.",
    v: [
      "Adaptación hedónica=Reducción gradual de la reacción emocional ante un cambio",
      "Cinta de correr=Imagen de avanzar sin moverse del sitio, de Brickman y Campbell (1971)",
      "Punto de referencia=Nivel habitual de bienestar al que se tendería a volver",
      "Brickman et al. (1978)=Compararon a ganadores de lotería, controles y personas accidentadas",
      "Lucas (2007)=Mostró que la recuperación depende del suceso que se ha vivido",
      "Variar=Introducir novedades en una experiencia para que no pierda interés",
      "Apreciar=Detenerse de vez en cuando en lo que se tiene",
      "No acumular deseos=Evitar que cada mejora suba el listón"
    ],
    g: [
      "Tras la viudedad, la satisfacción cae mucho y se recupera ___.|despacio|enseguida|por completo",
      "En el estudio de 1978, las personas con lesión medular eran ___ felices que los controles.|menos|igual de|más",
      "La versión fuerte del punto de referencia supone que ningún cambio deja ___.|huella|beneficio|recuerdo",
      "Las curvas de Lucas son ___, y detrás hay trayectorias muy distintas.|promedios|predicciones|excepciones",
      "Las pautas para retrasar la adaptación funcionan mejor con las necesidades básicas ___.|cubiertas|aplazadas|reducidas"
    ],
    tf: [
      "La adaptación hedónica se da ante cambios agradables y también desagradables.|V",
      "Tras el desempleo, la satisfacción media vuelve por completo al nivel anterior.|F|En Lucas (2007), cae y no se recupera del todo. La vuelta rápida es la del matrimonio.",
      "Los apoyos y la vivienda accesible influyen en cómo se vive una discapacidad.|V",
      "El estudio de la lotería siguió a las mismas personas antes y después de ganar.|F|Comparó grupos en un solo momento. Sin datos previos no puede medir una adaptación."
    ],
    q: [
      "A Fátima, que perdió el empleo hace dos años, le dicen «ya te acostumbrarás». ¿Qué objeción se apoya en Lucas (2007)?|El desempleo puede dejar una marca duradera|El desempleo apenas altera la satisfacción|El desempleo afecta menos que una boda|De media, la satisfacción cae y no se recupera del todo. La frase da por seguro algo que no lo es.",
      "Una empresa ofrece un taller de saboreo a una plantilla que sufre abusos de su jefe. ¿Cuál es el problema?|Enseña a apreciar lo que habría que cambiar|Acelera la adaptación a los sucesos buenos|Confunde la adaptación con el afecto ideal|Las pautas para frenar la adaptación funcionan mejor con lo básico cubierto. Hay situaciones que conviene cambiar.",
      "¿Qué debilidad impide al estudio de Brickman et al. (1978) probar la adaptación?|Carecía de medidas previas al suceso|Carecía de un grupo de comparación|Carecía de personas accidentadas|Tenía 22 controles y 29 personas con lesión medular, pero los comparó en un solo momento.",
      "Leire cambia cada domingo de ruta para que el paseo no la aburra. ¿Qué pauta aplica?|Variar|Apreciar|No acumular deseos|Cambiar la experiencia mantiene el interés más que repetirla. Apreciar sería detenerse en lo que ya tiene."
    ],
    inc: [
      "Sobre los sucesos estudiados por Lucas (2007)|El matrimonio sube la satisfacción de forma estable|La discapacidad grave deja un nivel inferior al previo|La viudedad produce una caída grande de satisfacción|Tras el matrimonio sube un poco y vuelve pronto, de media, al nivel previo."
    ],
    seq: [],
    cls: [] },
  { t: "Cuando buscarla la aleja",
    tip: "Desear ser feliz no es dañino, pero tratar el ánimo como un examen continuo puede volverse en contra. En Mauss et al. (2011), valorar mucho la felicidad se relacionó con sentirse peor cuando había poco estrés. Con la depresión solo hay una asociación (Ford et al., 2014). Además, cada cultura enseña a desear unas emociones u otras: es el afecto ideal de Tsai.",
    v: [
      "Afecto ideal=Emociones que una cultura enseña a desear",
      "Jeanne Tsai=Autora que compara los estados de ánimo que se valoran en distintas culturas",
      "Mauss et al. (2011)=Observaron y provocaron el efecto de dar mucho valor a la felicidad",
      "Ford et al. (2014)=Asociaron valorar la felicidad en exceso con síntomas de depresión",
      "Decepción=Reacción que ayudaba a explicar la menor emoción ante la película agradable",
      "Subir el listón=Elevar la expectativa, con lo que es más fácil quedarse por debajo",
      "Vigilarse=Comprobar cómo se está, lo que distrae de lo que se hace",
      "Activación alta=Rasgo de estados agradables como el entusiasmo o la euforia"
    ],
    g: [
      "En Mauss et al. (2011), quienes más valoraban la felicidad se sentían peor si tenían ___ estrés.|poco|mucho|algún",
      "La relación entre valorar en exceso la felicidad y la depresión es ___.|correlacional|causal|inexistente",
      "En Asia oriental se tiende a apreciar más la ___.|calma|euforia|sorpresa",
      "La alternativa a vigilar el ánimo es perseguir actividades y ___.|relaciones|emociones|expectativas",
      "Sentirse mal por estar mal convierte la tristeza en un problema ___.|añadido|resuelto|pasajero"
    ],
    tf: [
      "Un cuestionario centrado en el entusiasmo puede infravalorar a quien vive bien en la serenidad.|V",
      "Desear ser feliz es dañino en sí mismo.|F|El riesgo aparece al tratar el estado de ánimo como un examen continuo.",
      "Las diferencias en afecto ideal no sirven para adivinar qué quiere una persona concreta.|V",
      "En el experimento de Mauss et al., el grupo inducido reaccionó peor ante la película triste.|F|Ante la triste no hubo diferencia. La menor emoción apareció ante la película agradable."
    ],
    q: [
      "En su cumpleaños, Hugo se pregunta cada rato si lo disfruta lo suficiente y acaba amargado. ¿Qué mecanismo se aprecia mejor?|Se vigila y se distrae de la fiesta|Se compara con otros invitados|Se adapta pronto a la celebración|Comprobar cómo se está aparta de lo que se hace. Es una de las formas en que la búsqueda se vuelve en contra.",
      "¿Por qué el efecto de Mauss et al. aparecería cuando todo va bien?|No estar radiante parece un fallo propio|No hay estrés que active las emociones|No queda margen para sentirse mejor|Si todo va mal, el malestar se atribuye a las circunstancias. Si todo va bien, decepciona no sentirse feliz.",
      "Una monitora insiste en «venirse arriba» a un grupo que disfruta en silencio. ¿Qué concepto le ayudaría?|El afecto ideal|El punto de referencia|La autoconcordancia|Las emociones que se desean varían. Animar a la euforia puede incomodar a quien está a gusto en calma.",
      "¿Qué lectura de Ford et al. (2014) es correcta?|La relación podría ir en los dos sentidos|La exigencia de ser feliz causa la depresión|La depresión se debe a desear estar mejor|Es una asociación. Quien ha pasado una depresión puede anhelar más sentirse bien, y nadie tiene la culpa."
    ],
    inc: [
      "Sobre las diferencias culturales en el afecto ideal|Describen lo que siente cada persona|Son promedios de grupos muy diversos|Afectan a la comparación entre países|El afecto ideal son las emociones que se aprende a desear, y pueden diferir de las que se sienten."
    ],
    seq: [],
    cls: [
      "Hallazgos sobre valorar mucho la felicidad|Mauss et al. (2011): experimento con películas; mujeres con poco estrés; papel de la decepción|Ford et al. (2014): síntomas de depresión; antecedentes de depresión"
    ] }
] },
{ n: 7, t: "Crecer y tener motivos", cap: 3, pir: "alta", mods: [
  { t: "Tres necesidades de fondo",
    tip: "La teoría de la autodeterminación de Deci y Ryan propone tres necesidades psicológicas básicas: autonomía, competencia y vinculación. Autonomía no significa independencia, sino actuar con volición, aunque se dependa de otros. Las metas intrínsecas las satisfacen de forma más directa que las extrínsecas. Gran parte de los datos relaciona cuestionarios entre sí y no demuestra causas.",
    v: [
      "Autonomía (Deci y Ryan)=Actuar con volición y de acuerdo con lo que se hace",
      "Competencia=Sentirse capaz de manejar la tarea y notar que se progresa",
      "Vinculación=Sentirse unido a otras personas y saberse tenido en cuenta",
      "Independencia=No necesitar a los demás",
      "Metas intrínsecas=Crecer, cuidar los vínculos y aportar a la comunidad",
      "Metas extrínsecas=Dinero, fama y buena imagen",
      "Autoconcordancia=Grado en que una meta encaja con los propios intereses y valores",
      "Sheldon y Elliot (1999)=Autores del concepto de autoconcordancia"
    ],
    g: [
      "La teoría de la autodeterminación pertenece a la tradición ___.|eudaimónica|hedónica|cirenaica",
      "Las metas extrínsecas dependen más de la ___ ajena.|aprobación|compañía|experiencia",
      "Según Deci y Ryan, las tres necesidades son ___ a todas las culturas.|comunes|ajenas|contrarias",
      "Quien recibe información útil sobre cómo va su tarea ve cubierta sobre todo la ___.|competencia|autonomía|vinculación",
      "Aportar a la comunidad es un ejemplo de meta ___.|intrínseca|extrínseca|introyectada"
    ],
    tf: [
      "Se puede seguir una norma y actuar con autonomía en el sentido de Deci y Ryan.|V",
      "Tener vínculos estrechos resta autonomía.|F|Las necesidades no compiten, salvo que el afecto se dé a cambio de obediencia.",
      "Quien se siente mejor puede percibir más autonomía, y no solo al revés.|V",
      "Para la teoría, querer un sueldo digno es señal de una motivación problemática.|F|El problema surge cuando las metas extrínsecas ocupan casi todo el sitio y desplazan a las demás."
    ],
    q: [
      "Noa vive sola en otra ciudad y estudia la carrera que le impusieron. ¿Cómo se describe según Deci y Ryan?|Independiente y poco autónoma|Autónoma y poco independiente|Autónoma y también independiente|No necesita a los demás en su día a día, pero no actúa con volición. Autonomía e independencia son cosas distintas.",
      "Raúl elige cómo trabaja y se siente capaz, pero come solo y nadie cuenta con él. ¿Qué necesidad está menos cubierta?|La vinculación|La autonomía|La competencia|Le falta sentirse unido a otros y tenido en cuenta. Las otras dos necesidades están cubiertas.",
      "Zoe entrena para un maratón solo porque en su grupo todos corren. ¿Qué característica tiene su meta?|Una baja autoconcordancia|Una alta autoconcordancia|Una alta vinculación|La meta no encaja con sus propios intereses y valores, sino con lo que hace el grupo.",
      "¿Qué cautela exige la investigación sobre necesidades y bienestar?|Muchos datos relacionan cuestionarios entre sí|Muchos datos proceden de experimentos con animales|Muchos datos contradicen el papel de la competencia|La asociación no demuestra por sí sola qué causa qué: estar mejor puede llevar a percibir más autonomía."
    ],
    inc: [
      "Sobre las necesidades psicológicas básicas|Se satisfacen igual en todas partes|El entorno puede alimentarlas o frenarlas|Son tres y no compiten entre ellas|Se consideran comunes a todas las culturas, pero la forma de satisfacerlas cambia mucho de un lugar a otro."
    ],
    seq: [],
    cls: [
      "Contenido de las metas|Intrínsecas: crecer como persona; cuidar los vínculos; aportar a la comunidad|Extrínsecas: ganar dinero; ser famoso; tener buena imagen"
    ] },
  { t: "De «me obligan» a «me gusta»",
    tip: "La teoría ordena las razones para actuar en un continuo, de la desmotivación a la motivación intrínseca. En medio hay cuatro formas extrínsecas, cada vez más propias: externa, introyectada, identificada e integrada. La clave está en qué mueve la conducta: un premio o castigo, la culpa, el valor de la actividad o el encaje con quien uno es. La integrada sigue siendo extrínseca.",
    v: [
      "Desmotivación=No hay intención de actuar",
      "Regulación externa=Actuar por un premio o un castigo de fuera",
      "Regulación introyectada=Actuar por culpa, vergüenza u orgullo",
      "Regulación identificada=Actuar porque se valora la actividad, aunque no divierta",
      "Regulación integrada=Actuar porque la actividad encaja con quien uno es",
      "Motivación intrínseca=Actuar por el interés o el disfrute de la propia actividad",
      "Interiorización=Encontrar sentido a una tarea poco amena y hacerla sin sentirse empujado",
      "Continuo de regulación=Orden de las razones para actuar según lo propias que resulten"
    ],
    g: [
      "La forma más autónoma de la motivación extrínseca es la regulación ___.|integrada|identificada|introyectada",
      "En la regulación externa, la presión viene de ___.|otras personas|uno mismo|los propios valores",
      "Explicar el motivo de lo que se pide facilita la ___ de la tarea.|interiorización|desmotivación|introyección",
      "Las formas de motivación extrínseca del continuo son ___.|cuatro|tres|seis",
      "«Me lo paso bien nadando» refleja una motivación ___.|intrínseca|integrada|identificada"
    ],
    tf: [
      "Una misma persona puede tener a la vez varias razones para hacer una actividad.|V",
      "La regulación integrada es ya una forma de motivación intrínseca.|F|Sigue siendo extrínseca: la actividad se hace por lo que representa, no por el gusto de hacerla.",
      "En la regulación introyectada ya nadie vigila a la persona, pero ella se vigila a sí misma.|V",
      "El continuo describe una escalera que todas las personas suben en orden.|F|Se puede empezar en cualquier punto, retroceder o tener varias razones a la vez."
    ],
    q: [
      "Vera ensaya con el coro porque, si falta, se avergüenza de fallar a su madre, que nunca le dice nada. ¿Qué regulación predomina?|Introyectada|Externa|Identificada|La mueve la vergüenza, que se siente por dentro. La madre aparece en la frase, pero no premia ni castiga.",
      "Pol recicla porque le parece importante para su barrio, aunque le resulta un fastidio. ¿Qué regulación predomina?|Identificada|Introyectada|Intrínseca|Le ve valor a la actividad, aunque no la disfrute. No actúa para evitar la culpa.",
      "Aitana dice: «Cuidar el monte es parte de quien soy, aunque limpiarlo no me divierta». ¿Qué regulación predomina?|Integrada|Intrínseca|Introyectada|Encaja con su identidad, pero no lo hace por disfrute. Por eso es la más autónoma de las extrínsecas.",
      "Un equipo debe rellenar informes tediosos. ¿Qué medida favorece mejor la interiorización?|Explicar su utilidad y dejar elegir el modo|Ofrecer un premio al primero que los entregue|Recordar en público quién se ha retrasado|Dar razones y opciones apoya la autonomía. El premio y la presión pública empujan desde fuera."
    ],
    inc: [
      "Sobre las fronteras entre tipos de regulación|En la introyectada se actúa por el valor de la tarea|En la externa mandan los premios o castigos ajenos|En la identificada la razón ya está dentro de uno|En la introyectada se actúa para no sentirse mal. Ver valor a la tarea es propio de la identificada."
    ],
    seq: [
      "Continuo de regulación, de menos a más propia|Desmotivación>Regulación externa>Regulación introyectada>Regulación identificada>Regulación integrada>Motivación intrínseca"
    ],
    cls: [
      "Razón que mueve la conducta|Externa: evitar una multa; lograr un descuento|Introyectada: no sentirse culpable; no pasar vergüenza|Identificada: ver útil la tarea; valorar lo que aporta"
    ] },
  { t: "Ryff y las seis caras del bienestar",
    tip: "El bienestar psicológico de Ryff (1989) tiene seis dimensiones: autoaceptación, relaciones positivas, autonomía, dominio del entorno, crecimiento personal y propósito en la vida. Aquí la autonomía es, sobre todo, resistir la presión social, y no coincide con la de Deci y Ryan. La estructura de seis factores no siempre se confirma: en España solo ajustó bien la versión de 29 preguntas.",
    v: [
      "Autoaceptación=Reconocer virtudes y defectos y estar en paz con el pasado",
      "Relaciones positivas=Tener vínculos cálidos y de confianza",
      "Autonomía (Ryff)=Mantener el propio criterio frente a la presión social",
      "Dominio del entorno=Organizar la vida diaria y elegir o crear contextos adecuados",
      "Crecimiento personal=Sentir que se sigue aprendiendo y evolucionando",
      "Propósito en la vida=Tener metas y sentir que se avanza en una dirección",
      "PWBS=Cuestionario que mide las seis dimensiones de Ryff",
      "Análisis factorial=Técnica que comprueba qué preguntas se agrupan entre sí"
    ],
    g: [
      "Ryff tomó de ___ la idea de la persona que funciona plenamente.|Rogers|Maslow|Jahoda",
      "En el modelo de Ryff, el propósito en la vida mira a la ___.|dirección|presión|confianza",
      "La adaptación española de las escalas de Ryff se debe a ___.|Díaz et al. (2006)|Brown et al. (2014)|Keyes (2002)",
      "La versión de las escalas que ajustó bien en España tenía ___ preguntas.|29|84|36",
      "Aprender cosas nuevas sin saber hacia dónde se va es crecimiento sin ___.|propósito|autonomía|dominio"
    ],
    tf: [
      "Erikson, Jung y Allport figuran entre las fuentes del modelo de Ryff.|V",
      "La autonomía de Ryff y la de Deci y Ryan son el mismo concepto.|F|En Ryff es resistir la presión social. En Deci y Ryan es actuar con volición. Se parecen, pero no coinciden.",
      "Una persona puede tener alto el dominio del entorno y bajo el propósito en la vida.|V",
      "La versión larga española confirmó las seis dimensiones bajo un factor general.|F|No las confirmó. Solo ajustó bien la versión reducida, con una consistencia de entre ,70 y ,84."
    ],
    q: [
      "En una reunión, todo el equipo aprueba un plan y Candela mantiene con calma su desacuerdo. ¿Qué dimensión de Ryff destaca?|Autonomía|Autoaceptación|Dominio del entorno|Conserva su criterio frente a la presión del grupo. El dominio del entorno sería manejar bien la vida diaria.",
      "Eloy acepta de buen grado el consejo de su grupo. ¿Cómo se interpreta su autonomía?|Alta en Deci y Ryan, quizá no en Ryff|Alta en Ryff, quizá no en Deci y Ryan|Baja en Ryff y también en Deci y Ryan|Actúa con volición, que es lo que piden Deci y Ryan. En Ryff destaca quien resiste la presión social.",
      "Celia lleva treinta años entregada a una causa y apenas ha cambiado de ideas. ¿Qué perfil de Ryff sugiere?|Alto propósito y bajo crecimiento|Alto crecimiento y bajo propósito|Alto dominio y baja autoaceptación|Tiene una dirección clara, pero poca evolución personal. Es la confusión típica entre propósito y crecimiento.",
      "¿Qué objeción planteó Ryff (1989) a los estudios sobre felicidad?|Dejaban fuera qué es funcionar bien|Daban demasiado peso a los vínculos|Prescindían del ánimo y la satisfacción|Medían el ánimo y la satisfacción, y omitían ideas sobre el funcionamiento que la psicología ya defendía."
    ],
    inc: [
      "Sobre la estructura del modelo de Ryff|Los datos prueban seis compartimentos separados|Varias de sus dimensiones se solapan a menudo|Sirve como lista de aspectos que explorar|Tiene raíces teóricas sólidas, pero los seis factores no siempre aparecen en los datos."
    ],
    seq: [],
    cls: [
      "Dimensiones de Ryff en la vida diaria|Autonomía: opinar distinto del grupo; juzgarse con criterios propios|Dominio del entorno: llevar bien las cuentas; elegir un barrio que conviene|Propósito en la vida: tener metas claras; saber hacia dónde se va"
    ] },
  { t: "Dos ideas, casi una medida",
    tip: "En teoría, el bienestar hedónico y el eudaimónico son distintos. En los datos apenas se separan: Disabato et al. (2016) hallaron una correlación latente de ,96. La idea de que cada uno tiene su propia biología tampoco se sostiene, porque Brown et al. (2014) mostraron que era un artefacto estadístico. Conviene usarlos como dos preguntas útiles, no como dos medidas independientes.",
    v: [
      "Correlación latente=Relación estimada entre conceptos tras descontar el error de los cuestionarios",
      "Disabato et al. (2016)=Hallaron un ,96 entre los modelos de Diener y Ryff",
      "Goodman et al. (2018)=Hallaron un ,98 entre bienestar subjetivo y PERMA",
      "Fredrickson et al. (2013)=Anunciaron perfiles de expresión génica distintos en 80 adultos",
      "Brown et al. (2014)=Reanalizaron los datos genéticos y hallaron un fallo del método",
      "Artefacto estadístico=Resultado que produce el método de análisis y no la realidad",
      "Correlación de 1=Relación lineal perfecta",
      "Símil de los brazos=Muestra que dos cosas pueden ir casi a la par sin ser la misma"
    ],
    g: [
      "Una correlación latente de ,96 indica que las personas quedan ___ casi igual con ambas medidas.|ordenadas|motivadas|diagnosticadas",
      "Al sustituir las respuestas por números ___, el método de 2013 seguía hallando «efectos».|al azar|más altos|repetidos",
      "Fredrickson et al. asociaron la eudaimonía a una señal inflamatoria ___.|menor|mayor|idéntica",
      "El bienestar subjetivo y PERMA mostraron una correlación latente de ___.|,98|,31|,69",
      "Parte del parecido entre medidas puede deberse a que responde la misma ___ en el mismo rato.|persona|muestra|pareja"
    ],
    tf: [
      "Una correlación muy alta no convierte dos conceptos en uno.|V",
      "Está demostrado que los genes distinguen la felicidad superficial de la que tiene sentido.|F|El resultado de 2013 era un artefacto del análisis, según Brown et al. (2014).",
      "En una persona concreta, el placer y el sentido pueden ir por separado.|V",
      "Una correlación latente incluye el error de medida de los cuestionarios.|F|Se estima entre los conceptos una vez descontado ese error."
    ],
    q: [
      "Un estudio anuncia que la felicidad con sentido «funciona mejor» que la placentera. ¿Qué conviene mirar primero?|Cómo logró separar las dos medidas|Cuántas dimensiones de Ryff incluyó|Qué genes relacionó con cada una|Las medidas de ambos bienestares se solapan muchísimo, así que separarlas es el punto difícil.",
      "Jacinta cuida de su marido enfermo. Está agotada y dice que merece la pena. ¿Qué conclusión es prudente?|Puede hallar sentido y necesitar descanso|Tiene sentido y por eso no precisa ayuda|Carece de bienestar, porque apenas disfruta|El sentido no demuestra que compense el cansancio. Puede necesitar ayuda y tardes libres.",
      "¿Qué mostraron Brown et al. (2014) sobre la supuesta biología de la eudaimonía?|El método hallaba efectos donde no los había|El efecto solo aparecía en personas jóvenes|La hedonía tenía el perfil más favorable|Con respuestas sustituidas por azar seguían saliendo «efectos». El hallazgo venía del análisis.",
      "¿Qué razón justifica conservar la distinción entre los dos bienestares?|Orientan actividades algo diferentes|Se separan con claridad en encuestas|Tienen perfiles genéticos opuestos|Trabajar las metas o el sentido no lleva a lo mismo que buscar momentos agradables."
    ],
    inc: [
      "Sobre la posición más defendible en este debate|Como medidas de encuesta se separan muy bien|Como preguntas para conversar resultan útiles|Como conceptos no son idénticos por correlacionar|En una encuesta apenas se distinguen. Su utilidad está sobre todo en entender una vida concreta."
    ],
    seq: [],
    cls: [] }
] },
{ n: 8, t: "Del flujo al florecimiento", cap: 3, pir: "media", mods: [
  { t: "Estar bien también es pertenecer",
    tip: "Keyes (1998) añadió al bienestar una cara social con cinco facetas: integración, contribución, aceptación, actualización y coherencia. Su salud mental positiva suma el bienestar emocional, el psicológico y el social. Quien puntúa alto florece y quien puntúa bajo languidece, que no es lo mismo que tener una depresión. En Keyes (2002), la mayoría quedaba en una salud mental moderada.",
    v: [
      "Integración social=Sentir que se pertenece al barrio o al grupo",
      "Contribución social=Sentir que se da algo valioso a los demás",
      "Aceptación social=Confiar en la gente en general",
      "Actualización social=Creer que la sociedad puede mejorar y avanza",
      "Coherencia social=Percibir que la sociedad es comprensible",
      "Florecer=Puntuar alto en el conjunto de la salud mental positiva",
      "Languidecer=Vivir con vacío y estancamiento, sin que equivalga a una depresión",
      "MHC-SF=Cuestionario que mide los tres componentes de Keyes"
    ],
    g: [
      "La salud mental positiva de Keyes une bienestar emocional, psicológico y ___.|social|físico|espiritual",
      "El bienestar psicológico de Keyes recoge las seis dimensiones de ___.|Ryff|Diener|Seligman",
      "En Keyes (2002), la mayoría de la muestra tenía una salud mental ___.|moderada|floreciente|deteriorada",
      "El modelo de Keyes incluye ___ facetas del bienestar social.|cinco|seis|tres",
      "En Keyes (2002), florecía el ___ de la muestra.|17,2 %|56,6 %|14,1 %"
    ],
    tf: [
      "Se puede formar parte de un grupo sin sentir que se le aporta nada.|V",
      "La actualización social de Keyes equivale a la autorrealización de Maslow.|F|Se refiere al progreso de la sociedad, no al desarrollo de uno mismo.",
      "El 14,1 % de Keyes (2002) reúne a todas las personas con un episodio depresivo mayor.|V",
      "Languidecer es otra forma de decir que se tiene una depresión.|F|Es un bajo bienestar, con vacío y estancamiento, exista o no un trastorno."
    ],
    q: [
      "A Vicente, jubilado, lo invitan a todo en la peña, pero no le dejan ayudar en nada. ¿Qué faceta tiene más baja?|Contribución|Integración|Coherencia|Pertenece al grupo, pero no siente que aporte algo valioso. Integración y contribución se confunden a menudo.",
      "Mirta dice: «No entiendo cómo funciona nada de lo que pasa en el país». ¿Qué faceta del bienestar social falla?|Coherencia|Aceptación|Actualización|La coherencia consiste en percibir la sociedad como comprensible. La aceptación sería confiar en la gente.",
      "A Youssef le niegan un piso por su apellido y puntúa bajo en integración. ¿Qué lectura es más adecuada?|Describe bien lo que le está pasando|Refleja un defecto en su actitud|Indica que padece un trastorno|Las facetas sociales dependen en parte de cómo son las cosas fuera. No todo es un rasgo de la persona.",
      "¿Qué cautela piden los porcentajes de Keyes (2002)?|Otro criterio daría otras cifras|La muestra no llegaba a cien personas|Los datos proceden de la España actual|Las categorías se fijan con criterios del investigador. Fueron 3.032 adultos de Estados Unidos."
    ],
    inc: [
      "Sobre la aportación de Keyes|No tener un trastorno equivale a florecer|El bienestar tiene también una cara social|El bienestar emocional sigue la línea de Diener|Su idea más influyente es la contraria: estar libre de trastorno y estar bien son cosas distintas."
    ],
    seq: [],
    cls: [
      "De qué modelo procede cada elemento|Bienestar psicológico (Ryff): autoaceptación; dominio del entorno; crecimiento personal; propósito en la vida|Bienestar social (Keyes): integración; contribución; actualización; coherencia"
    ] },
  { t: "Absortos en la tarea",
    tip: "El flujo, descrito por Csikszentmihalyi, es la absorción completa en una actividad. Lo favorecen un reto y una habilidad equilibrados y altos, unas metas claras y una retroalimentación inmediata. Reto alto con poca habilidad da ansiedad, y ambos bajos, apatía. Su relación con el rendimiento es moderada (,31 en Harris et al., 2021) y se desconoce qué va primero.",
    v: [
      "Flujo=Absorción completa en una tarea con reto y habilidad altos",
      "Mihaly Csikszentmihalyi=Psicólogo que describió la experiencia de absorción en la tarea",
      "Experiencia autotélica=Actividad que vale por sí misma, sin recompensa externa",
      "Metas claras=Saber qué hay que hacer a continuación",
      "Retroalimentación inmediata=La propia tarea dice si va bien",
      "Apatía=Resultado de un reto bajo con poca habilidad",
      "Ansiedad=Resultado de un reto alto con poca habilidad",
      "Harris et al. (2021)=Reunieron 22 estudios sobre rendimiento en deporte y videojuegos"
    ],
    g: [
      "Una actividad que vale por sí misma se llama ___.|autotélica|introyectada|extrínseca",
      "Doblar servilletas equilibra reto y habilidad, pero suele producir ___.|apatía|flujo|ansiedad",
      "La correlación entre flujo y rendimiento en Harris et al. (2021) fue de ___.|,31|,96|,13",
      "Durante el flujo se altera la noción del ___.|tiempo|riesgo|esfuerzo",
      "En el flujo, la satisfacción suele llegar al ___ la actividad.|terminar|empezar|planear"
    ],
    tf: [
      "Una tarea fácil puede equilibrar reto y habilidad sin producir flujo.|V",
      "Entrar en flujo garantiza rendir al máximo.|F|La correlación con el rendimiento es moderada y no aclara qué va primero.",
      "La absorción puede darse en una actividad inútil o que perjudique otras partes de la vida.|V",
      "Mientras dura el flujo, la persona está muy pendiente de lo feliz que se siente.|F|Casi no se piensa en cómo se siente uno. Por eso se diferencia del placer."
    ],
    q: [
      "Gloria lleva diez años tocando el piano y ensaya una pieza para principiantes. Según el modelo, ¿qué es lo más esperable?|Aburrimiento|Ansiedad|Flujo|Tiene mucha habilidad y poco reto. El flujo exige que ambos sean altos para esa persona.",
      "Unai se agobia con un ejercicio de programación que le supera. ¿Qué ajuste sugiere el esquema de reto y habilidad?|Dividirlo en partes más sencillas|Sumarle un límite de tiempo|Sustituirlo por algo mecánico|Bajar la dificultad por un tiempo o practicar más orienta el ajuste, aunque no garantiza el flujo.",
      "Un equipo gana y sus jugadoras dicen haber fluido. ¿Qué se puede concluir según Harris et al. (2021)?|Quizá ir ganando facilitó el flujo|Sin duda el flujo causó la victoria|El flujo y el resultado no guardan relación|La dirección se desconoce. También es posible que ambas cosas dependan de la práctica acumulada.",
      "¿Por qué es difícil fluir en una cadena de montaje con el ritmo impuesto?|Apenas se puede elegir el reto|Faltan recompensas externas|Las tareas exigen demasiada habilidad|No todo el mundo tiene las mismas oportunidades de fluir, por mucho interés que ponga."
    ],
    inc: [
      "Sobre las condiciones que favorecen el flujo|Una recompensa externa elevada|Unas metas que estén claras|Una respuesta inmediata de la tarea|La actividad vale por sí misma y no por lo que se obtiene después. La tercera condición es el equilibrio con reto y habilidad altos."
    ],
    seq: [],
    cls: [
      "Condiciones y vivencia del flujo|Lo favorece: metas claras; retroalimentación inmediata; reto y habilidad altos|Cómo se vive: atención concentrada; noción del tiempo alterada; no estar pendiente de uno mismo"
    ] },
  { t: "De las tres vías a PERMA",
    tip: "En 2002, Seligman distinguió la vida placentera, la comprometida y la significativa, con la satisfacción vital como medida. En 2011 propuso la teoría del bienestar, cuya meta es florecer y que añade relaciones y logro: es PERMA. Su crítica principal es la correlación de ,98 con el bienestar subjetivo. Sirve como mapa para planificar, no como test clínico ni como lista de deberes.",
    v: [
      "Vida placentera=Tener emociones agradables sobre pasado, presente y futuro, y disfrutarlas",
      "Vida comprometida=Poner en juego las propias fortalezas, vía en la que entra el flujo",
      "Vida significativa=Usar las fortalezas al servicio de algo mayor que uno mismo",
      "Felicidad auténtica=Teoría de 2002 medida con la satisfacción con la vida",
      "Teoría del bienestar=Propuesta de 2011 cuya meta es florecer",
      "PERMA=Emociones positivas, implicación, relaciones, sentido y logro",
      "PRISMA=Sigla española de Tarragona para los mismos cinco elementos",
      "Logro=Elemento que se persigue aunque no dé más felicidad ni sentido"
    ],
    g: [
      "La meta de la teoría del bienestar de 2011 es ___.|florecer|disfrutar|adaptarse",
      "En PERMA, la letra M corresponde al ___.|sentido|logro|compromiso",
      "La sigla PRISMA fue propuesta por ___.|Tarragona|Seligman|Goodman",
      "Cada elemento de PERMA debe poder ___ por separado de los demás.|medirse|enseñarse|tratarse",
      "En las tres vías de Seligman, el flujo pertenece a la vida ___.|comprometida|placentera|significativa"
    ],
    tf: [
      "Una misma persona puede recorrer las tres vías de Seligman en una sola mañana.|V",
      "PERMA es un test clínico que ayuda a diagnosticar.|F|No es un test clínico ni sirve para diagnosticar. Es un mapa para conversar o planificar.",
      "Seligman (2018) sostuvo que PERMA describe los componentes del bienestar, no un tipo nuevo.|V",
      "En la teoría de 2011, la satisfacción con la vida pasó a ser la medida principal.|F|Eso era en 2002. En 2011 se usan varios indicadores, uno por elemento."
    ],
    q: [
      "Lucas dedica años a un récord de cálculo mental que no le hace más feliz ni le da sentido. ¿Qué elemento de PERMA lo recoge?|Logro|Sentido|Implicación|Hay quien persigue la maestría por sí misma. El logro es una de las novedades de 2011.",
      "Sole pone su paciencia y su liderazgo al servicio de una asociación vecinal. ¿Qué vía de 2002 refleja mejor?|La significativa|La comprometida|La placentera|Usa sus fortalezas para algo mayor que ella misma. En la comprometida bastaría con ponerlas en juego.",
      "¿Qué condición de los elementos de PERMA cuestiona la correlación de ,98 de Goodman et al. (2018)?|Que se midan de forma separada|Que se busquen por sí mismos|Que contribuyan al bienestar|Si el conjunto casi coincide con el bienestar subjetivo, es difícil defender que mida algo distinto.",
      "Una residencia de mayores usa PERMA para revisar sus actividades. ¿Qué uso es adecuado?|Comprobar si dejan sitio a los vínculos|Detectar a quién le falta un diagnóstico|Exigir a todos cumplir los cinco puntos|Funciona como mapa para planificar. No diagnostica ni impone cinco deberes."
    ],
    inc: [
      "Sobre el paso de la teoría de 2002 a la de 2011|La nueva versión elimina el sentido|La nueva versión incorpora las relaciones|La anterior dependía mucho del ánimo|El placer, el compromiso y el significado se mantienen. Se suman las relaciones y el logro."
    ],
    seq: [
      "De la felicidad auténtica al debate sobre PERMA|Seligman propone las tres vías>Seligman presenta PERMA>Goodman et al. comparan PERMA con el bienestar subjetivo>Seligman responde que describe componentes"
    ],
    cls: [
      "Las tres vías de Seligman (2002)|Placentera: disfrutar del café; saborear un recuerdo|Comprometida: absorberse en una tarea difícil; emplear las fortalezas en el ocio|Significativa: servir a una causa; volcarse en la comunidad"
    ] },
  { t: "Vidas ricas, vidas que florecen",
    tip: "Oishi y Westgate (2022) proponen una tercera forma de buena vida, la psicológicamente rica: experiencias variadas e interesantes que cambian la perspectiva, aunque sean incómodas. Solo una minoría la elige a costa de la feliz o la significativa. El Estudio Global del Florecimiento sigue a más de 200.000 personas de 22 países, aunque comparar países exige prudencia.",
    v: [
      "Riqueza psicológica=Vida de experiencias variadas que cambian la perspectiva",
      "Vida feliz=La que se caracteriza por comodidad, disfrute y estabilidad",
      "Vida significativa=La que se caracteriza por propósito, coherencia y aportación",
      "Oishi y Westgate (2022)=Autores que propusieron una tercera forma de buena vida",
      "Estudio Global del Florecimiento=Seguimiento de más de 200.000 personas de 22 países",
      "VanderWeele et al. (2025)=Autores del gran estudio internacional sobre florecer",
      "Apertura a la experiencia=Rasgo que podría solaparse con la vida rica",
      "Cambio de perspectiva=Efecto propio de las experiencias de una vida rica"
    ],
    g: [
      "La vida psicológicamente rica se define por la ___ de experiencias interesantes.|variedad|comodidad|estabilidad",
      "Al elegir entre las tres vidas, escoge la rica ___.|una minoría|la mitad|casi todo el mundo",
      "El seguimiento previsto del Estudio Global del Florecimiento es de ___ años.|cinco|veinte|dos",
      "El Estudio Global del Florecimiento trabaja con muestras ___.|nacionales|universitarias|clínicas",
      "Comparar países obliga a comprobar que las preguntas ___ lo mismo en todas partes.|significan|cuestan|duran"
    ],
    tf: [
      "Una experiencia triste puede enriquecer una vida sin resultar agradable.|V",
      "Para tener una vida psicológicamente rica hace falta dinero.|F|La riqueza puede venir de los libros, de la música o de tratar con gente distinta.",
      "Seguir a las mismas personas permite ver qué cambia antes, pero no demuestra causas por sí solo.|V",
      "La vida rica propone exigir a quien sufre que saque una lección.|F|Admite experiencias incómodas, pero no invita a buscar desgracias ni a pedir lecciones."
    ],
    q: [
      "Dora ha tenido cuatro oficios y dice de un año muy duro: «Me cambió la forma de ver las cosas». ¿Qué vida ilustra mejor?|La psicológicamente rica|La significativa|La feliz|Destacan la variedad y el cambio de perspectiva. La feliz se apoyaría en la comodidad y la estabilidad.",
      "Mateo resume su vida así: «He estado a gusto, con los míos y sin sobresaltos». ¿Qué tipo de vida describe?|La feliz|La significativa|La psicológicamente rica|Habla de comodidad y estabilidad. No menciona aportación ni experiencias que cambien su perspectiva.",
      "Un país puntúa más bajo que otro en florecimiento. ¿Qué cautela es más pertinente?|Puede variar la forma de responder a encuestas|Puede que el estudio solo incluyera Europa|Puede que se midiera únicamente el ánimo|La diferencia puede reflejar cómo se vive, cómo se responde o ambas cosas. Se estudiaron 22 países.",
      "¿Qué falta por aclarar sobre la riqueza psicológica?|Si añade algo a la felicidad y al sentido|Si admite también experiencias incómodas|Si la elige la mayoría de las personas|Es una propuesta joven. Tampoco se sabe cuánto la explica ya la apertura a la experiencia."
    ],
    inc: [
      "Sobre lo que deja ver cada modelo|Ryff añade el lugar en la sociedad|Diener recoge cómo valora uno su vida|PERMA reparte el bienestar en piezas|Ryff mira cómo funciona la persona. El lugar en la sociedad es la aportación de Keyes."
    ],
    seq: [],
    cls: [
      "Tres formas de buena vida|Feliz: comodidad; disfrute; estabilidad|Significativa: propósito; coherencia; aportación|Rica: variedad; novedad; cambio de perspectiva"
    ] }
] }
);

// SAIMAP Psicología · Positiva · Unidades 09–12
window.COURSE.units.push(
{ n: 9, t: "Un catálogo de lo mejor de nosotros", cap: 4, pir: "alta", mods: [
  { t: "El reverso del DSM",
    tip: "Peterson y Seligman (2004) publicaron una clasificación de cualidades del carácter pensada, en espíritu, como un anti-DSM. Entienden el carácter como plural y gradual, y distinguen las virtudes, categorías amplias, de las fortalezas, vías concretas por las que se notan en la conducta. Las seis virtudes salen de comparar textos de ocho tradiciones (Dahlsgaard et al., 2005), no de un cuestionario.",
    v: [
      "Virtud=Categoría moral amplia que muchas tradiciones han valorado",
      "Fortaleza del carácter=Vía concreta y gradual por la que una virtud se nota en la conducta",
      "Carácter plural=Idea de que alguien puede ser muy generoso y a la vez poco prudente",
      "Carácter gradual=Idea de que las cualidades se tienen en mayor o menor medida",
      "Talento=Capacidad, como el oído musical, que puede desperdiciarse sin fallo moral",
      "Interés=Preferencia por un tema, como la astronomía",
      "Peterson y Seligman (2004)=Autores de la clasificación de cualidades concebida como un anti-DSM",
      "Dahlsgaard et al. (2005)=Compararon textos de ocho tradiciones y hallaron seis grandes temas"
    ],
    g: [
      "La clasificación de 2004 se concibió, en espíritu, como un ___.|anti-DSM|DSM infantil|test proyectivo",
      "Los textos comparados por Dahlsgaard et al. procedían de ___ tradiciones.|ocho|seis|diez",
      "A diferencia de un rasgo como la extraversión, una fortaleza tiene un matiz ___.|moral|clínico|innato",
      "La justicia es una virtud, y la equidad, una ___ que la expresa.|fortaleza|tradición|competencia",
      "La coincidencia entre tradiciones se da en un plano muy ___.|general|concreto|técnico"
    ],
    tf: [
      "Dos culturas pueden elogiar la justicia y discrepar sobre qué es justo en un caso concreto.|V",
      "En esta clasificación, como en un diagnóstico, una fortaleza se tiene o no se tiene.|F|Las fortalezas se entienden como graduales: casi nadie carece del todo de ellas ni las tiene en grado máximo.",
      "Las seis virtudes se obtuvieron a partir de las respuestas a un cuestionario.|F|Proceden de comparar textos filosóficos y religiosos de distintas tradiciones.",
      "Algunas fortalezas se solapan de forma considerable con rasgos de personalidad.|V"
    ],
    q: [
      "Gloria tiene un oído musical excepcional y nunca lo ha cultivado. Nadie se lo reprocha como un fallo moral. ¿De qué se trata?|De un talento|De una fortaleza|De una virtud|Un talento puede desperdiciarse sin que se vea como fallo moral. Las fortalezas sí tienen ese matiz valorativo.",
      "¿Qué límite tiene el método con el que se propusieron las seis virtudes?|Comparar textos exige interpretar|Solo se leyeron obras occidentales|Se partió de muestras de internet|Quien busca parecidos tiende a encontrarlos. Se compararon también tradiciones orientales, como el budismo o el taoísmo.",
      "¿En qué se diferencian el DSM y la clasificación de Peterson y Seligman?|En qué ordenan y en cómo lo expresan|En que solo el DSM aclara las causas|En que solo la segunda evita valorar|El DSM ordena trastornos y la otra, cualidades graduales. Ninguno explica por sí solo la causa.",
      "Un informe afirma que Tomás «es mejor persona» que su hermano porque destaca en más fortalezas. ¿Qué error comete?|Usa la clasificación para ordenar a las personas|Usa una lista de intereses para medir talentos|Usa las virtudes para diagnosticar trastornos|La clasificación describe recursos y sirve para investigarlos. No dice quién es mejor persona."
    ],
    inc: [
      "Sobre los dos niveles de la clasificación de Peterson y Seligman|Cada fortaleza agrupa varias virtudes|Las virtudes son categorías amplias|Las fortalezas se ven en la conducta|Es al revés: cada virtud, más amplia, se expresa a través de varias fortalezas."
    ],
    seq: [],
    cls: [
      "Nivel de la clasificación|Virtudes: sabiduría; humanidad; templanza; trascendencia|Fortalezas: curiosidad; bondad; prudencia; esperanza"
    ] },
  { t: "Qué hace falta para entrar en la lista",
    tip: "Una candidata a fortaleza debía cumplir la mayoría de una serie de criterios: ser valiosa por sí misma, funcionar como un rasgo y reconocerse en la vida social. Dentro de las 24, cada persona tiene unas pocas fortalezas características, que siente propias, usa con facilidad y le dan energía. Hacer algo bien no basta: puede ser solo una competencia.",
    v: [
      "Fortaleza característica=La que se siente propia, se usa con facilidad y da energía",
      "Ubicuidad=Criterio: la cualidad se reconoce y se valora en muchas culturas",
      "Ausencia selectiva=Criterio: hay personas en las que esa cualidad apenas se aprecia",
      "Prodigios=Criterio: hay quien destaca en la cualidad a una edad inesperada",
      "No rebajar a otros=Criterio que excluye cualidades que solo lucen cuando alguien pierde",
      "Valor por sí misma=Criterio: la cualidad se aprecia aunque no produzca beneficio alguno",
      "Competencia=Hacer algo bien sin sentirlo propio ni ganar energía con ello",
      "Apertura mental=Otro nombre que recibe la fortaleza llamada juicio"
    ],
    g: [
      "Para entrar en la lista, una cualidad debía cumplir ___ de los criterios.|la mayoría|la totalidad|al menos uno",
      "En inglés, las fortalezas características se llaman ___ strengths.|signature|character|core",
      "La vitalidad aparece en otros textos como entusiasmo o ___.|vigor|coraje|optimismo",
      "Ver a otra persona ejercer una fortaleza suele provocar ___.|admiración|rivalidad|indiferencia",
      "Que existan instituciones que cultivan la cualidad es un criterio de reconocimiento ___.|social|clínico|estadístico"
    ],
    tf: [
      "Alguien puede terminar cansado tras usar una fortaleza característica y, aun así, sentir energía.|V",
      "La ausencia selectiva indica que una cualidad tiene poco valor moral.|F|No es un requisito de valor. Ayuda a comprobar que hay diferencias reales entre individuos.",
      "Con los mismos criterios, otro equipo podría haber llegado a una lista de distinto tamaño.|V",
      "La puntualidad quedó fuera porque resulta difícil de medir y muy inestable.|F|Se mide bien y es bastante estable. Falla porque se valora por lo que consigue y varía según la cultura."
    ],
    q: [
      "En una tienda, Darío cuadra la caja sin errores y acaba agotado. Cuando un compañero nuevo se atasca, le enseña sin que nadie se lo pida y sale animado. ¿Qué apunta a una fortaleza característica?|Enseñar al compañero|Cuadrar bien la caja|Las dos cosas por igual|La siente propia, surge sin encargo y le da energía. Cuadrar la caja es una competencia.",
      "¿Qué criterio incumple la cualidad de «ganar siempre las discusiones»?|No rebajar a otros|Poder medirse|Tener prodigios|Solo luce cuando alguien pierde. Una fortaleza suele despertar admiración en quien la contempla.",
      "¿Qué pregunta ayuda más a detectar una fortaleza característica?|Qué haces por gusto y te deja con más ganas|Qué se te da mejor según tus compañeros|Qué tarea te ha dado mejores resultados|Las otras dos suelen producir un currículum. La clave está en la iniciativa propia y en la energía que da.",
      "Un niño de cuatro años muestra una equidad que sorprende a sus maestros. ¿Qué criterio ilustra?|El de los prodigios|El de la ubicuidad|El de la ausencia selectiva|Alguien destaca en la cualidad a una edad en la que nadie lo esperaría. La ubicuidad se refiere a muchas culturas."
    ],
    inc: [
      "Sobre los criterios para considerar algo una fortaleza|Se aplican sin que intervenga el juicio|Incluyen la estabilidad en el tiempo|Piden que no se confunda con otra de la lista|Decidir si una cualidad es ubicua o distinta de las demás exige juicio. No es un examen matemático."
    ],
    seq: [],
    cls: [
      "Pregunta a la que responde cada criterio|¿Es valiosa?: contribuye a una vida plena; no rebaja a otros; su contrario se ve como negativo|¿Es un rasgo?: se mantiene en distintas situaciones; se puede medir; no se confunde con otra|¿Se reconoce en la vida social?: aparece en muchas culturas; hay personas que la encarnan; existen instituciones que la cultivan"
    ] },
  { t: "Seis virtudes, veinticuatro fortalezas",
    tip: "El reparto sigue la serie 5 + 4 + 3 + 3 + 4 + 5: sabiduría, coraje, humanidad, justicia, templanza y trascendencia. Las asignaciones que más se confunden son el perdón (templanza), la gratitud y el humor (trascendencia), la vitalidad y la honestidad (coraje) y la inteligencia social (humanidad). Una fortaleza sin el contrapeso de otras puede salir mal.",
    v: [
      "Sabiduría=Virtud que trata de adquirir y usar conocimiento",
      "Coraje=Virtud de perseguir una meta valiosa con dificultades delante",
      "Humanidad=Virtud que cuida los vínculos de tú a tú",
      "Justicia=Virtud que hace posible la vida en común",
      "Templanza=Virtud que protege de los excesos",
      "Trascendencia=Virtud que conecta con algo mayor que uno mismo",
      "Temeridad=A lo que se acerca la valentía cuando le falta prudencia",
      "VIA-IS=Cuestionario con el que se miden las 24 fortalezas"
    ],
    g: [
      "En la clasificación, la vitalidad pertenece ___.|al coraje|a la trascendencia|a la humanidad",
      "Las dos virtudes que reúnen cinco fortalezas son la sabiduría y la ___.|trascendencia|templanza|humanidad",
      "El perdón se sitúa en la templanza porque protege del exceso de ___.|rencor|orgullo|riesgo",
      "Dentro de la clasificación, la perspectiva es una fortaleza de la ___.|sabiduría|trascendencia|templanza",
      "La humanidad atiende a las relaciones cercanas y la justicia, a la ___.|comunidad|pareja|conciencia"
    ],
    tf: [
      "La honestidad se clasifica dentro del coraje.|V",
      "La gratitud pertenece a la humanidad porque se dirige a otra persona.|F|Es trascendencia: al agradecer se reconoce que algo bueno ha llegado desde fuera.",
      "Una misma conducta puede expresar varias fortalezas a la vez.|V",
      "La inteligencia social forma parte de la sabiduría por ser un tipo de conocimiento.|F|Está en humanidad, porque se pone al servicio del trato con los demás."
    ],
    q: [
      "¿Qué trío de fortalezas pertenece por completo a la trascendencia?|Humor, gratitud y esperanza|Humor, gratitud y vitalidad|Humor, perdón y esperanza|La vitalidad es coraje y el perdón, templanza. Completan la trascendencia la belleza y la espiritualidad.",
      "Julia lleva cada tarde la cena a un vecino enfermo, sin contárselo a nadie. ¿Qué virtud expresa sobre todo?|Humanidad|Justicia|Templanza|Es bondad de tú a tú. Sería justicia si organizara con equidad la ayuda en toda la comunidad.",
      "Fermín le dice a un amigo en duelo, sin tacto alguno, todo lo que hizo mal. «Solo soy sincero», alega. ¿Qué ilustra?|Una honestidad sin el contrapeso de la bondad|Una valentía sin el contrapeso de la prudencia|Una equidad sin el contrapeso del liderazgo|Una fortaleza aislada puede hacer daño. La idea recuerda al término medio de Aristóteles.",
      "¿Qué fortaleza está bien emparejada con su virtud?|Autorregulación y templanza|Liderazgo y coraje|Creatividad y trascendencia|El liderazgo es de la justicia y la creatividad, de la sabiduría."
    ],
    inc: [
      "Sobre el reparto de las fortalezas por virtudes|La humildad se incluye en la humanidad|La ciudadanía se incluye en la justicia|El amor por aprender es de la sabiduría|La humildad es de la templanza, con el perdón, la prudencia y la autorregulación."
    ],
    seq: [],
    cls: [
      "Virtud a la que pertenece cada fortaleza|Coraje: vitalidad; honestidad; perseverancia; valentía|Templanza: perdón; humildad; prudencia; autorregulación|Trascendencia: gratitud; humor; esperanza; espiritualidad"
    ] },
  { t: "La lista ante los datos",
    tip: "Las fortalezas que más se atribuye la gente no son las mismas que más se asocian a la satisfacción vital: esperanza, vitalidad, gratitud, amor y curiosidad (Park et al., 2004). Son asociaciones, no causas. Los análisis factoriales no suelen recuperar las seis virtudes, así que el reparto es una propuesta teórica. Un estudio transversal no demuestra que una fortaleza se entrene.",
    v: [
      "Park et al. (2004)=Relacionaron fortalezas y satisfacción vital en 5.299 adultos",
      "Park et al. (2006)=Reunieron respuestas de 117.676 adultos de 54 países",
      "McGrath (2014)=Reunió respuestas de más de un millón de adultos de 75 países",
      "Schutte y Malouff (2019)=Metaanálisis de 14 artículos sobre intervenciones con fortalezas",
      "Análisis factorial=Técnica que estudia qué fortalezas tienden a ir juntas en las respuestas",
      "Tamaño del efecto=Número que expresa cuánto se separan dos grupos",
      "Estudio transversal=Compara grupos en un solo momento, sin demostrar cambio",
      "Modestia=Otro nombre de la humildad en los estudios sobre fortalezas"
    ],
    g: [
      "Un tamaño del efecto en torno a 0,5 suele llamarse ___.|medio|pequeño|grande",
      "Entre las fortalezas menos asociadas a la satisfacción vital está ___.|el juicio|el amor|la gratitud",
      "En McGrath (2014), una de las fortalezas más respaldadas fue la ___.|honestidad|prudencia|modestia",
      "El reparto en seis virtudes es una propuesta ___.|teórica|factorial|clínica",
      "Las muestras de los grandes estudios internacionales eran de ___.|voluntarios de internet|pacientes en terapia|hogares elegidos al azar"
    ],
    tf: [
      "En Park et al. (2004), tener mucho de una fortaleza no se asoció a menor satisfacción.|V",
      "Una cualidad poco asociada a la satisfacción vital carece de valor como fortaleza.|F|El juicio crítico puede ser muy valioso sin hacernos más felices.",
      "El orden en que la gente se atribuye las fortalezas se parecía mucho entre países.|V",
      "El efecto cercano a 0,55 sobre el uso de fortalezas se apoya en decenas de estudios.|F|Schutte y Malouff (2019) lo calcularon con solo dos estudios."
    ],
    q: [
      "Una web anuncia: «Más de un millón de personas prueban que somos, sobre todo, honestos». ¿Qué objeción es la más adecuada?|El dato recoge cómo se ve cada uno|El dato procede de muy pocos países|El dato mide solo a pacientes graves|McGrath (2014) usó autoinformes de voluntarios de internet. Cómo se ve alguien puede no coincidir con cómo actúa.",
      "Quieres saber si la gratitud se entrena. ¿Qué diseño responde mejor a la pregunta?|Entrenar a un grupo y compararlo con otro|Comparar a jóvenes y mayores a la vez|Preguntar a muchos países el mismo día|Para saber si algo se entrena hay que entrenarlo y compararlo con quien no lo hace. Lo demás solo describe diferencias.",
      "Quien pasa una depresión oye que «le falta vitalidad de carácter». ¿Qué problema tiene la frase?|Confunde un síntoma con un rasgo|Confunde una virtud con un talento|Confunde un estado con una emoción|Además añade culpa. Las fortalezas describen recursos y no explican el sufrimiento ni sustituyen un tratamiento.",
      "¿Qué suelen mostrar los análisis factoriales de las 24 fortalezas?|Que los seis grupos no se recuperan|Que los seis grupos se confirman|Que los seis grupos cambian con la edad|El reparto procede de la historia de las ideas. Sirve para ordenar, no como estructura comprobada."
    ],
    inc: [
      "Sobre las fortalezas y la satisfacción con la vida|La creatividad está entre las más asociadas|La esperanza está entre las más asociadas|La modestia está entre las menos asociadas|La creatividad figura entre las cinco con una relación más débil en Park et al. (2004)."
    ],
    seq: [],
    cls: [
      "Asociación con la satisfacción vital en Park et al. (2004)|Entre las más fuertes: esperanza; vitalidad; gratitud; amor; curiosidad|Entre las más débiles: modestia; apreciación de la belleza; creatividad; juicio; amor por aprender"
    ] }
] },
{ n: 10, t: "Saber y atreverse", cap: 4, pir: "media", mods: [
  { t: "Crear y curiosear",
    tip: "La creatividad exige novedad y utilidad, y como fortaleza interesa sobre todo la cotidiana. El pensamiento divergente es solo un ingrediente: después hay que elegir y pulir con el convergente. La curiosidad puede ser diversiva o específica (Berlyne), y Loewenstein la explica por una laguna de información: hace falta saber ya un poco para notar el hueco.",
    v: [
      "Creatividad=Producir ideas o soluciones nuevas y útiles",
      "Little-c=Soluciones nuevas en la vida corriente",
      "Big-C=Obras que transforman un campo",
      "Pensamiento divergente=Generar muchas respuestas distintas ante una pregunta abierta",
      "Pensamiento convergente=Buscar la respuesta más adecuada entre las posibles",
      "Curiosidad diversiva=Búsqueda de estimulación en general, como quien se aburre",
      "Curiosidad específica=Búsqueda de la respuesta a una pregunta concreta",
      "Laguna de información=Distancia entre lo que se sabe y lo que se quiere saber"
    ],
    g: [
      "Una solución eficaz que todos conocen no es creativa: le falta ___.|novedad|utilidad|dificultad",
      "La explicación de la curiosidad por una laguna de información es de ___.|Loewenstein|Berlyne|Kashdan",
      "Elegir, descartar y pulir ideas requiere pensamiento ___.|convergente|divergente|diversivo",
      "Hojear cualquier revista en una sala de espera ilustra la curiosidad ___.|diversiva|específica|eminente",
      "Como fortaleza del carácter interesa sobre todo la creatividad ___.|cotidiana|eminente|artística"
    ],
    tf: [
      "Según Loewenstein, para sentir curiosidad por un tema hace falta saber ya algo de él.|V",
      "El pensamiento divergente equivale a la creatividad.|F|Es un ingrediente. Después hay que seleccionar y pulir las ideas con pensamiento convergente.",
      "Un poema puede cumplir el requisito de utilidad de la creatividad.|V",
      "Curiosidad y creatividad se asocian con la misma fuerza a la satisfacción vital.|F|En Park et al. (2004), la curiosidad estaba entre las cinco más asociadas y la creatividad, entre las cinco menos."
    ],
    q: [
      "Leire llena una libreta con cuarenta ideas para su negocio, pero nunca elige ni desarrolla ninguna. ¿Qué le falta?|Pensamiento convergente|Pensamiento divergente|Curiosidad diversiva|Genera muchas ideas, pero no las selecciona ni las pule. Producir respuestas variadas es lo divergente.",
      "Un profesor empieza con «¿por qué el hielo flota si es agua?» antes de explicar nada. ¿Qué intenta según Loewenstein?|Abrir una laguna de información|Fomentar una curiosidad diversiva|Medir el pensamiento divergente|La pregunta hace notar la distancia entre lo que se sabe y lo que se quiere saber.",
      "¿Qué ejemplo corresponde a la creatividad cotidiana?|Rediseñar un cartel que nadie entendía|Formular una teoría que cambia un campo|Aplicar con soltura un método conocido|El segundo caso es creatividad eminente. El tercero es oficio, porque no aporta novedad.",
      "Bruno lee sin permiso los mensajes de su hermana porque necesita saber qué oculta. ¿Qué ilustra el caso?|Que la curiosidad necesita otras fortalezas|Que la curiosidad específica no es curiosidad|Que la curiosidad siempre acaba en conflicto|Responde a una laguna de información, pero no es virtud. Una fortaleza se aprecia mejor junto a las demás."
    ],
    inc: [
      "Sobre la curiosidad|Aparece más en quien cree saberlo todo|Exige tolerar cierta incertidumbre|Se nota en preguntar y escuchar la respuesta|Quien cree saberlo todo no percibe el hueco, igual que quien no sabe nada del tema."
    ],
    seq: [],
    cls: [
      "Forma de curiosidad según Berlyne|Diversiva: cambiar de canal por aburrimiento; hojear lo que haya en la sala; buscar estimulación en general|Específica: averiguar por qué sonó dos veces un eco; perseguir una respuesta concreta; no dejar de pensar en un enigma"
    ] },
  { t: "Pensar bien, aprender y ver de lejos",
    tip: "El juicio o apertura mental consiste en buscar de forma activa pruebas contra la propia idea, y no equivale a que todo valga. El amor por aprender busca el dominio sistemático, mientras que la curiosidad se mueve por lo nuevo. La perspectiva ve la situación en conjunto y a largo plazo. La edad, por sí sola, no garantiza la sabiduría.",
    v: [
      "Sesgo de confirmación=Tendencia a buscar y recordar lo que encaja con lo que ya se piensa",
      "Juicio=Buscar pruebas contra la propia idea y darles un peso justo",
      "Amor por aprender=Gusto por dominar una materia de forma sistemática",
      "Curiosidad=Interés por lo nuevo que salta de un tema a otro",
      "Perspectiva=Ver una situación en conjunto y a largo plazo, y aconsejar con criterio",
      "Motivación intrínseca=Estudiar porque el propio estudio satisface",
      "Baltes y Staudinger (2000)=Estudiaron la sabiduría como un conocimiento experto",
      "Pragmática fundamental de la vida=Cómo planificar, conducir y comprender la propia existencia"
    ],
    g: [
      "La fortaleza que contrarresta el sesgo de confirmación es ___.|el juicio|la perspectiva|la curiosidad",
      "El amor por aprender avanza de forma ___.|sistemática|dispersa|impulsiva",
      "La fortaleza más cercana a lo que llamamos ser sabio es la ___.|perspectiva|creatividad|prudencia",
      "Baltes y Staudinger describen la sabiduría como un conocimiento ___.|experto|intuitivo|heredado",
      "La persona sabia admite que los demás parten de ___ distintos.|valores|talentos|recuerdos"
    ],
    tf: [
      "Mantener la propia opinión también puede ser una muestra de apertura mental.|V",
      "Tener apertura mental supone dar el mismo crédito a todas las ideas.|F|Supone escuchar antes de descartar, y también descartar cuando las pruebas van en contra.",
      "La sabiduría incluye reconocer lo que no puede saberse.|V",
      "Sacar buenas notas es la mejor señal del amor por aprender.|F|Hay estudiantes brillantes que aborrecen lo que estudian y personas sin título que leen por gusto durante años."
    ],
    q: [
      "Ernesto cree que su equipo rinde mal por el teletrabajo. ¿Qué paso refleja mejor la fortaleza del juicio?|Revisar qué semanas en casa fueron bien|Reunir más ejemplos de días en casa malos|Aceptar cualquier explicación del equipo|Busca datos que podrían contradecirlo. Reunir solo ejemplos a favor alimenta el sesgo de confirmación.",
      "Carmela lleva dos años estudiando los líquenes de su comarca y clasifica cada hallazgo. ¿Qué fortaleza destaca?|El amor por aprender|La curiosidad diversiva|La apertura mental|Profundiza de forma sistemática en una materia. La curiosidad se mueve más por el interés ante lo nuevo.",
      "Un amigo quiere mudarse tras una discusión con su vecino. ¿Qué respuesta muestra más perspectiva?|«¿Cómo lo verás dentro de un año?»|«Múdate, que la salud es lo primero»|«Aguanta, que en todas partes hay roces»|Amplía el horizonte y ayuda a ordenar el problema. Las otras dos son respuestas rápidas.",
      "¿Qué relación hay entre la edad y la sabiduría?|La edad da experiencias, pero hay que reflexionar|La edad trae sabiduría si no hay enfermedad|La edad resta sabiduría al frenar el aprendizaje|Vivir mucho no garantiza ser sabio. Hay mayores que repiten errores y jóvenes con un criterio notable."
    ],
    inc: [
      "Sobre las fortalezas de juicio, amor por aprender y perspectiva|Son lo mismo que la inteligencia de un test|Se complementan y pertenecen a la sabiduría|Dependen en parte de las condiciones de vida|Hay personas muy capaces que solo usan su capacidad para defender lo que ya creían."
    ],
    seq: [],
    cls: [
      "Curiosidad o amor por aprender|Curiosidad: interés por algo nuevo; salta de un tema a otro; mirar qué ave canta hoy|Amor por aprender: gusto por dominar una materia; profundiza de forma sistemática; reconocer cantos durante meses"
    ] },
  { t: "Decir la verdad con miedo",
    tip: "La honestidad reúne veracidad (no engañar) y autenticidad (mostrarse como se es). La valentía pide un acto voluntario, un riesgo real y percibido y un fin valioso. El miedo no es requisito ni la excluye, así que definirla como ausencia de miedo es un error. Puede ser física, moral o psicológica, y nunca se exige desde un lugar seguro.",
    v: [
      "Veracidad=Componente de la honestidad que consiste en no engañar",
      "Autenticidad=Mostrarse como se es y hacerse cargo de lo que uno siente y hace",
      "Valentía física=Arriesgar el cuerpo o la vida por un fin valioso",
      "Valentía moral=Arriesgar la aceptación, el puesto o la reputación",
      "Valentía psicológica=Arriesgar la estabilidad o la imagen de uno mismo",
      "Acto voluntario=Componente de la valentía que falta en quien actúa obligado",
      "Riesgo percibido=Componente de la valentía que falta en quien ignora el peligro",
      "Fin valioso=Componente de la valentía que pregunta para qué se actúa"
    ],
    g: [
      "La valentía consiste en actuar ___ el miedo.|con|sin|tras",
      "La honestidad se sitúa en el coraje porque a menudo tiene un ___.|precio|premio|límite",
      "Contar por primera vez una adicción en consulta es valentía ___.|psicológica|física|moral",
      "Quien ignora el peligro no es valiente porque le falta el riesgo ___.|percibido|voluntario|valioso",
      "Mostrarse como se es corresponde al componente de la honestidad llamado ___.|autenticidad|veracidad|voluntariedad"
    ],
    tf: [
      "Esperar o pedir refuerzos puede ser compatible con la valentía.|V",
      "Una persona valiente se reconoce porque no siente miedo.|F|El miedo es compatible con la valentía y aparece con frecuencia. Lo que cuenta es actuar con él.",
      "Bajar sola a comprar el pan puede ser un acto valiente para alguien con agorafobia.|V",
      "Ser honesto obliga a decir todo lo que se piensa.|F|Entre mentir y soltarlo todo hay espacio para elegir qué se dice, cuándo y con qué tacto."
    ],
    q: [
      "Nadia ríe los chistes que hacen sobre su barrio, aunque le duelen, y no dice nada falso. ¿En qué falla su honestidad?|En la autenticidad|En la veracidad|En las dos por igual|No ha mentido, así que hay veracidad. No se ha mostrado como es, que es la otra parte de la honestidad.",
      "Un turista cruza una zona de aludes sin saber que lo es. ¿Por qué no es un acto valiente?|No percibe el riesgo|No siente miedo|No arriesga la vida|El riesgo debe ser real y percibido. La falta de miedo no bastaría para excluir la valentía.",
      "Un vecino que no sabe nadar se lanza a un río crecido para salvar a un perro. ¿Qué observación es más acertada?|Ser valiente también pide medir el riesgo|Ser valiente exige actuar de inmediato|Ser valiente excluye cualquier cálculo|Puede añadir una víctima. Pedir ayuda o buscar otra vía es compatible con la valentía.",
      "Una testigo de una agresión se quedó callada y ahora la critican. ¿Qué respuesta es más adecuada?|La valentía no se exige desde un lugar seguro|La valentía moral obliga a todo el que presencia algo|La valentía le faltó porque sintió miedo entonces|Pudo quedar bloqueada o calcular con razón que hablar era peligroso. No se le debe reprochar."
    ],
    inc: [
      "Sobre los componentes que suelen pedirse a la valentía|Ausencia de miedo al actuar|Elección voluntaria del acto|Finalidad que merece la pena|El miedo no se exige ni se excluye. El tercer componente es un riesgo real y percibido."
    ],
    seq: [],
    cls: [
      "Tipo de valentía|Física: sacar a un bañista del agua; entrar en una casa en llamas|Moral: denunciar datos falseados en la empresa; defender en público una postura impopular|Psicológica: contar una adicción en consulta; bajar a la calle con agorafobia"
    ] },
  { t: "Insistir con energía",
    tip: "Perseverar no es repetir lo mismo, sino seguir y ajustar el método. El grit une perseverancia en el esfuerzo y constancia de intereses (Duckworth et al., 2007), pero su relación con el rendimiento es moderada y se solapa mucho con la responsabilidad (Credé et al., 2017). Abandonar una meta inalcanzable puede ser adaptativo. La vitalidad es sentirse vivo y con energía, no solo estar activado.",
    v: [
      "Perseverancia=Seguir con algo que importa cuando se tuerce, se alarga o aburre",
      "Terquedad=Repetir lo mismo sin mirar el resultado",
      "Grit=Perseverancia en el esfuerzo más constancia de los intereses",
      "Duckworth et al. (2007)=Definieron el grit con dos componentes",
      "Credé et al. (2017)=Metaanálisis que rebajó las promesas sobre el grit",
      "Responsabilidad=Rasgo de personalidad con el que el grit se solapa muchísimo",
      "Wrosch=Autor que estudió cuándo conviene abandonar una meta inalcanzable",
      "Vitalidad=Sentirse vivo y con energía disponible para lo que se hace"
    ],
    g: [
      "Del grit, la parte que más aporta es la ___.|perseverancia|constancia de intereses|autonomía percibida",
      "La relación del grit con el rendimiento es ___.|moderada|muy fuerte|inexistente",
      "El rasgo de personalidad que más se solapa con el grit es la ___.|responsabilidad|extraversión|amabilidad",
      "La vitalidad se asocia a hacer las cosas porque uno las respalda, es decir, a la ___.|autonomía|activación|constancia",
      "El metaanálisis de Credé et al. reunió ___ muestras.|88|54|145"
    ],
    tf: [
      "Cambiar de método tras un fracaso es compatible con perseverar.|V",
      "Quien cambia de carrera tiene menos posibilidades de rendir por falta de grit.|F|La constancia de los intereses es la parte que menos aporta. Cambiar de afición o carrera no condena a nadie.",
      "La vitalidad está entre las fortalezas más asociadas a la satisfacción vital.|V",
      "Estar muy activado y tener vitalidad son la misma cosa.|F|Una discusión larga gasta mucha energía y no hace que uno se sienta más vivo."
    ],
    q: [
      "Olivia lleva seis años opositando con el mismo método. Dice: «Con lo que ya he invertido, no puedo dejarlo». ¿Qué pregunta le ayuda más a decidir?|Si empezara hoy, ¿elegiría esta meta?|¿Cuántas horas más podría estudiar al día?|¿Quién de su grupo ha insistido más tiempo?|Sigue por lo ya invertido. Preguntar si elegiría hoy esa meta separa una mala racha de un callejón sin salida.",
      "Un centro escolar atribuye los suspensos de Yusuf a su «poco grit». Cuida a sus hermanos cada tarde. ¿Qué falla en ese análisis?|Ignora las condiciones del esfuerzo|Ignora la constancia de sus intereses|Ignora que el grit es algo innato|Dos alumnos igual de tenaces no llegan al mismo sitio con medios distintos. Culpar al tesón es injusto.",
      "Un paciente que siempre tenía ganas lleva semanas sin energía. ¿Qué es lo indicado?|Preguntar y valorar qué le ocurre|Animarlo a poner más entusiasmo|Proponerle metas más exigentes|La pérdida de energía es un síntoma frecuente de la depresión y de muchas enfermedades médicas.",
      "¿Qué debate sigue abierto sobre el grit?|Si añade algo a la responsabilidad|Si su relación con el rendimiento es muy fuerte|Si se solapa con algún rasgo de personalidad|Podría ser sobre todo un nombre nuevo para un rasgo que se conocía desde hacía décadas."
    ],
    inc: [
      "Sobre abandonar una meta|Demuestra que faltó esfuerzo|Puede ser adaptativo si es inalcanzable|Conviene más si se halla otra que importe|No llegar no prueba falta de esfuerzo. También cuentan la capacidad, los medios y las oportunidades."
    ],
    seq: [],
    cls: [] }
] },
{ n: 11, t: "Cuidar, convivir y contenerse", cap: 4, pir: "media", mods: [
  { t: "Querer y ayudar",
    tip: "La humanidad reúne amor, bondad e inteligencia social. La conducta prosocial se define por el beneficio para otro, y la bondad, por el motivo. Ayudar se asocia a algo más de bienestar, pero la correlación es débil (Hui et al., 2020), y en experimentos el efecto es pequeño (Curry et al., 2018). Son actos libres y asumibles: no describen a quien cuida sin relevo.",
    v: [
      "Amor como fortaleza=Mantener relaciones cercanas en las que se da y se recibe",
      "Bondad=Hacer algo por otros sin que la recompensa sea el motivo principal",
      "Conducta prosocial=Acto que beneficia a otra persona, sea cual sea el motivo",
      "Inteligencia social=Captar estados e intenciones, propios y ajenos, y actuar con tacto",
      "Hui et al. (2020)=Hallaron una relación débil entre prosocialidad y bienestar",
      "Curry et al. (2018)=Reunieron 27 estudios en los que se pedía hacer actos amables",
      "Dunn et al. (2008)=Compararon gastar dinero en otros con gastarlo en uno mismo",
      "Aknin et al. (2020)=Réplica registrada sobre el gasto en otras personas"
    ],
    g: [
      "En Hui et al. (2020), la relación era algo mayor con la ayuda ___.|informal|económica|obligada",
      "El efecto de los actos amables sobre quien los hace fue de 0,28, un tamaño ___.|pequeño|medio|grande",
      "Buena parte de la investigación sobre el amor procede de la teoría del ___.|apego|aprendizaje|intercambio",
      "En una réplica registrada, el plan de análisis se fija ___.|de antemano|al terminar|sobre la marcha",
      "En la réplica de Aknin et al., el beneficio es pequeño cuando solo se pide ___ un gasto.|recordar|planear|repetir"
    ],
    tf: [
      "En Dunn et al. (2008), gastar en otros dio más felicidad que gastar en uno mismo.|V",
      "La correlación entre ayudar y bienestar demuestra que ayudar hace feliz.|F|No se sabe qué va antes: estar bien también facilita ayudar.",
      "La inteligencia social incluye captar los propios estados de ánimo, además de los ajenos.|V",
      "La inteligencia social como fortaleza se apoya en las inteligencias múltiples de Gardner.|F|No debe apoyarse en ellas: carecen de respaldo empírico como inteligencias separadas."
    ],
    q: [
      "Una empresa regala entradas a quien dona ropa. Hugo dona por las entradas. ¿Qué se puede afirmar?|Su acto es prosocial, sin saber si hay bondad|Su acto es bondadoso, porque ayuda a otros|Su acto no es prosocial, porque obtiene algo|La conducta prosocial se define por el beneficio para otros. La bondad exige mirar el motivo principal.",
      "Pura cuida de su madre día y noche desde hace años y apenas duerme. Le dicen que ayudar da felicidad. ¿Qué crítica es correcta?|Los datos se refieren a actos libres y asumibles|Los datos se refieren solo a gastar dinero en otros|Los datos indican que cuidar resta bienestar a todos|Extrapolarlos a un cuidado sin relevo es un error y una falta de tacto. Lo que necesita es relevo.",
      "¿Qué diseño permite atribuir a los actos amables un cambio en el bienestar?|El de Curry et al., con actos asignados|El de Hui et al., con 201 correlaciones|Los dos permiten la misma conclusión|En los experimentos se pide hacer los actos y se compara. La correlación no indica la dirección.",
      "Alguien percibe con mucha finura lo que siente un cliente y lo usa para engañarlo. ¿Es la fortaleza de la inteligencia social?|No, porque falta el buen trato|Sí, porque capta estados ajenos|Sí, porque actúa con eficacia|La habilidad puede servir para manipular. Como fortaleza presupone ponerla al servicio de un buen trato."
    ],
    inc: [
      "Sobre el amor entendido como fortaleza|Se limita a la relación de pareja|Puede cambiar de forma con los años|Incluye tanto dar como recibir afecto|Abarca también, por ejemplo, la relación entre padres e hijos."
    ],
    seq: [],
    cls: [
      "Tipo de estudio sobre ayudar y bienestar|Correlacional: Hui et al. (2020); no indica qué va antes; relación débil de ,13|Experimental: Curry et al. (2018); se pide hacer actos amables; efecto de 0,28"
    ] },
  { t: "Lo justo y lo común",
    tip: "La justicia reúne equidad, liderazgo y ciudadanía. La equidad no es dar a todos lo mismo, sino aplicar criterios justos. Kohlberg estudió la orientación hacia la justicia y Gilligan (1982) señaló la del cuidado: hoy se ven como dos orientaciones que cualquiera puede combinar. El liderazgo no es el cargo, y la lealtad no obliga a tapar un abuso.",
    v: [
      "Equidad=Tratar a las personas con criterios justos, sin sesgo por simpatía o interés",
      "Liderazgo=Organizar a un grupo para lograr sus fines y conservar buenas relaciones",
      "Ciudadanía=Une sentido del deber y pertenencia, y defiende lo común",
      "Kohlberg=Describió el desarrollo moral a partir de dilemas sobre justicia",
      "Gilligan (1982)=Autora que reivindicó la voz moral del cuidado",
      "Orientación de justicia=Forma de razonar que atiende a derechos, normas y principios",
      "Orientación de cuidado=Forma de razonar atenta a las relaciones y a las necesidades concretas",
      "Trabajo en equipo=Otro nombre que recibe la ciudadanía"
    ],
    g: [
      "La equidad consiste en aplicar criterios ___.|justos|idénticos|flexibles",
      "Dar más tiempo de examen a una alumna con dislexia es un ejemplo de ___.|equidad|favoritismo|liderazgo",
      "El riesgo del liderazgo, si va solo, es ___ los demás.|decidir por|competir con|depender de",
      "El riesgo de la ciudadanía, si va sola, es callar una crítica por ___.|lealtad|timidez|prudencia",
      "El riesgo de la equidad, si va sola, es aplicar la norma sin ver a ___.|la persona|la mayoría|la autoridad"
    ],
    tf: [
      "Una persona sin ningún cargo puede mostrar liderazgo.|V",
      "La orientación de justicia es propia de los hombres y la de cuidado, de las mujeres.|F|Hoy se consideran dos orientaciones que cualquier persona puede combinar.",
      "Quien señala que algo va mal puede ser un buen miembro del grupo.|V",
      "Que mucha gente se atribuya la equidad demuestra que suele repartir con justicia.|F|El dato informa de cómo se ven esas personas, no de cómo actúan."
    ],
    q: [
      "Una jefa reparte las vacaciones por rotación anual y no atiende a que un empleado acaba de enviudar. ¿Qué orientación le falta?|La del cuidado|La de la justicia|La del liderazgo|Aplica una regla válida para todos sin mirar a quién daña. Gilligan reivindicó esa otra voz moral.",
      "Clara dirige con eficacia un grupo que acosa a un compañero. ¿Por qué no es liderazgo como fortaleza?|Porque el uso que hace rebaja a otros|Porque nadie le ha asignado ese cargo|Porque organizar al grupo no es un rasgo|Un líder puede ser eficaz para una causa dañina. La lista presupone un uso que no rebaja a nadie.",
      "En un almacén, los turnos se dan por favoritismo y la dirección pide «más compañerismo». ¿Qué objeción cabe?|Carga en las personas un fallo organizativo|Premia a las personas con más antigüedad|Exige una virtud que nadie dice tener|Estas fortalezas dependen también del entorno. El problema está en cómo se asignan los turnos.",
      "¿Qué objetó Gilligan al planteamiento de Kohlberg?|Que relegaba la voz del cuidado|Que relegaba las normas y derechos|Que relegaba el papel de la edad|El enfoque de Kohlberg se centraba en la justicia. Gilligan destacó las relaciones y las necesidades concretas."
    ],
    inc: [
      "Sobre las fortalezas de la justicia|Incluyen la bondad y el perdón|Miran al grupo más que al vínculo cercano|Se apoyan a veces en la honestidad|La bondad es de la humanidad y el perdón, de la templanza. La justicia reúne equidad, liderazgo y ciudadanía."
    ],
    seq: [],
    cls: [
      "Virtud a la que pertenece cada fortaleza|Humanidad: amor; bondad; inteligencia social|Justicia: equidad; liderazgo; ciudadanía"
    ] },
  { t: "Perdonar sin olvidar la justicia",
    tip: "Perdonar es un cambio en quien fue dañado: bajan el rencor y el deseo de venganza. No exige olvidar, justificar, reconciliarse ni renunciar a la justicia. El perdón decisional (propósito) y el emocional (sentimiento) no siempre van juntos. Los programas funcionan (Wade et al., 2014), pero el perdón nunca se receta y, ante la violencia, lo primero es la seguridad.",
    v: [
      "Perdón decisional=Propósito de no vengarse y de tratar al otro de cierta manera",
      "Perdón emocional=Descenso del rencor y cambio de lo que se siente hacia quien dañó",
      "Reconciliación=Necesita a dos personas y que se recupere la confianza",
      "REACH=Modelo de cinco pasos propuesto por Worthington",
      "Modelo de Enright=Cuatro fases que empiezan por destapar el daño y la ira",
      "Wade et al. (2014)=Reunieron 54 informes sobre intervenciones para perdonar",
      "Ho et al. (2024)=Probaron en 4.598 personas un cuaderno REACH hecho por cuenta propia",
      "Humildad=Visión ajustada de uno mismo, sin necesitar ser el centro"
    ],
    g: [
      "En el modelo REACH, comprender cómo llegó el otro a actuar así es ___.|empatizar|justificar|reconciliarse",
      "Frente a no recibir ninguna intervención, el efecto hallado por Wade et al. fue ___.|medio|pequeño|nulo",
      "Ho et al. (2024) compararon el cuaderno REACH con ___.|una lista de espera|otra psicoterapia|un fármaco activo",
      "En el modelo de Enright, después de destapar el daño y la ira llega la fase de ___.|decidir|comprender|profundizar",
      "La persona humilde conoce sus límites y también su ___.|valía|rango|culpa"
    ],
    tf: [
      "Se puede perdonar sin volver a tener contacto con quien hizo el daño.|V",
      "Quien no perdona seguirá sufriendo hasta que lo haga.|F|Sufre porque le hicieron daño. No perdonar es una opción legítima y compatible con recuperarse.",
      "Perdonar supone reconocer que hubo un daño.|V",
      "La humildad es una forma leve de baja autoestima.|F|Es una visión ajustada de uno mismo. Creerse inútil es una imagen tan distorsionada como creerse infalible."
    ],
    q: [
      "Berta se ha propuesto no vengarse de su exsocia y la saluda con respeto, pero sigue sintiendo rabia. ¿Qué describe su situación?|Perdón decisional sin perdón emocional|Perdón emocional sin perdón decisional|Reconciliación sin perdón decisional|Ha cambiado su propósito y su trato, no lo que siente. Los dos tipos de perdón no siempre van juntos.",
      "Una mujer que ha sufrido violencia de su pareja pregunta si debería perdonarlo. ¿Qué respuesta profesional es adecuada?|Atender primero a su seguridad, sin presionarla|Animarla al perdón, para que deje de sufrir|Iniciar el modelo REACH, por ser más breve|Presionar puede devolverla al peligro o culparla. En España, el 016 atiende estos casos y el 112, el peligro inmediato.",
      "¿Qué cautela exige el resultado de 0,53 de Ho et al. (2024)?|La lista de espera es fácil de superar|La muestra reunida fue muy pequeña|El programa lo aplicaban terapeutas|El grupo de comparación no hacía nada. Participaron 4.598 personas y cada cual hacía el cuaderno por su cuenta.",
      "¿Qué separa el perdón de la reconciliación?|La segunda requiere a las dos partes|La segunda puede ocurrir sin contacto|La primera exige recobrar la confianza|El perdón es un cambio en quien fue dañado. La reconciliación necesita a dos personas y que vuelva la confianza."
    ],
    inc: [
      "Sobre lo que implica perdonar|Obliga a retirar una denuncia ya puesta|Permite recordar con detalle lo ocurrido|Reduce el deseo de vengarse del daño|Se puede perdonar y mantener una denuncia. El perdón no exige renunciar a la justicia."
    ],
    seq: [
      "Los cinco pasos del modelo REACH de Worthington|Recordar el daño sin minimizarlo>Empatizar con quien lo hizo>Ofrecer el perdón como regalo altruista>Comprometerse con la decisión>Mantenerla cuando vuelva el enfado"
    ],
    cls: [
      "¿Qué supone perdonar?|Forma parte del perdón: baja el rencor; baja el deseo de venganza; se reconoce que hubo un daño|El perdón no lo exige: olvidar lo ocurrido; justificar al otro; reconciliarse; renunciar a la justicia"
    ] },
  { t: "Esperar al segundo malvavisco",
    tip: "La prudencia decide pensando en las consecuencias, y la autorregulación dirige impulsos y conductas según las propias metas. La prueba del malvavisco predice mucho menos de lo contado (Watts et al., 2018, y Sperber et al., 2024). El agotamiento del ego no apareció en dos grandes réplicas. Suele ayudar más organizar el entorno y crear hábitos que resistir a pulso.",
    v: [
      "Prudencia=Decidir pensando en las consecuencias y evitar riesgos que no compensan",
      "Autorregulación=Dirigir impulsos, emociones y conductas de acuerdo con las propias metas",
      "Demora de la gratificación=Renunciar a una recompensa inmediata para lograr otra mejor después",
      "Agotamiento del ego=Hipótesis de que el autocontrol gasta una reserva limitada",
      "Mischel y Ebbesen (1970)=Autores del experimento de la golosina y la espera",
      "Watts et al. (2018)=Hallaron una asociación la mitad de grande que la original",
      "Sperber et al. (2024)=Evaluaron a los 26 años a 702 personas que habían hecho la prueba de niños",
      "Baumeister et al. (1998)=Propusieron la fuerza de voluntad como depósito que se vacía"
    ],
    g: [
      "La prudencia se parece al rasgo de ___ de los Cinco Grandes.|responsabilidad|neuroticismo|introversión",
      "La réplica de Hagger et al. (2016) reunió datos de 23 ___.|laboratorios|colegios|países",
      "Si en casa se incumplen las promesas, comerse la golosina es una decisión ___.|razonable|impulsiva|patológica",
      "Los efectos hallados en las dos réplicas del agotamiento del ego fueron ___.|cercanos a cero|de tamaño medio|contrarios entre sí",
      "Suele dar mejor resultado crear hábitos y organizar ___.|el entorno|las renuncias|los castigos"
    ],
    tf: [
      "A veces la decisión prudente es actuar pronto.|V",
      "Las réplicas del agotamiento del ego demuestran que el cansancio no afecta al autocontrol.|F|No niegan el cansancio. Cuestionan que un esfuerzo breve gaste una reserva general.",
      "Parte de lo que parecía mérito de la espera tenía que ver con el hogar del niño.|V",
      "Sperber et al. (2024) confirmaron que esperar en la infancia predice el éxito adulto.|F|No hallaron una predicción fiable del funcionamiento a los 26 años."
    ],
    q: [
      "Irene quiere comer menos dulces por la noche y falla cada vez que intenta resistirse. ¿Qué consejo tiene más apoyo?|Dejar de tener dulces en casa|Entrenar la voluntad cada día|Aguantar un poco más cada noche|Cambiar la situación pide menos esfuerzo que resistir a pulso. No hay base firme para entrenar la voluntad como un músculo.",
      "Una familia se angustia porque su hija de cuatro años no esperó a la segunda golosina. ¿Qué cabe decirles?|La prueba no predice de forma fiable su futuro|La prueba acierta solo si se repite varias veces|La prueba mide bien la inteligencia temprana|Watts et al. (2018) y Sperber et al. (2024) rebajaron mucho la asociación. Pesan la familia y la capacidad previa.",
      "¿Qué proponía la hipótesis del agotamiento del ego?|Un esfuerzo de autocontrol reduce el siguiente|Un esfuerzo de autocontrol refuerza el siguiente|Un esfuerzo de autocontrol eleva la autoestima|La voluntad sería un depósito que se vacía. Las grandes réplicas no han encontrado ese efecto en el laboratorio.",
      "¿Qué debate sigue abierto tras las réplicas de Hagger y de Vohs?|Si los procedimientos usados eran los adecuados|Si las muestras reunidas eran demasiado pequeñas|Si el autocontrol existe fuera del laboratorio|Unos cuestionan los procedimientos y otros piden abandonar la idea del depósito. Las muestras sumaban miles de personas."
    ],
    inc: [
      "Sobre los estudios de demora de la gratificación|Watts et al. duplicaron la asociación original|La recompensa mejor exigía esperar al adulto|Al principio, esperar se asoció a mejores resultados|Fue la mitad de grande y se redujo en dos tercios al controlar la familia y la capacidad temprana."
    ],
    seq: [],
    cls: [] }
] },
{ n: 12, t: "Mirar más allá de uno mismo", cap: 4, pir: "media", mods: [
  { t: "Quedarse sin palabras",
    tip: "La trascendencia conecta con algo que supera a la persona y no implica religión. La apreciación de la belleza y la excelencia tiene tres fuentes: la belleza física (asombro), el talento (admiración) y la bondad moral (elevación). Keltner y Haidt (2003) definen el asombro por la vastedad y la necesidad de acomodación, que lo separa del simple agrado.",
    v: [
      "Asombro=Emoción ante algo vasto que obliga a ajustar los esquemas",
      "Admiración=Emoción ante la habilidad de otro, que invita a mejorar en algo",
      "Elevación=Emoción cálida ante la bondad moral de otra persona",
      "Vastedad=Percibir algo como mucho mayor que uno mismo",
      "Necesidad de acomodación=Lo percibido no encaja en los esquemas previos y obliga a cambiarlos",
      "Keltner y Haidt (2003)=Definieron el asombro con dos rasgos",
      "Apreciación de la belleza=Facilidad para advertir lo valioso y conmoverse con ello",
      "Anhedonia=Pérdida de la capacidad de disfrutar, que es un síntoma"
    ],
    g: [
      "La emoción que despierta el deseo de ser mejor persona es la ___.|elevación|admiración|gratificación",
      "Lo que separa el asombro del simple agrado es la necesidad de ___.|acomodación|compañía|repetición",
      "Ante un solo de violín muy difícil, la emoción más característica es la ___.|admiración|elevación|compasión",
      "La vastedad puede referirse al tamaño o a la ___ de una idea.|complejidad|utilidad|sencillez",
      "La apreciación de la belleza tiene un vínculo ___ con la satisfacción vital.|débil|fuerte|negativo"
    ],
    tf: [
      "El asombro puede ir acompañado de miedo.|V",
      "La virtud de la trascendencia exige tener creencias religiosas.|F|Lo que se comparte es conectar con algo que supera a la persona: un paisaje, el futuro o una creencia.",
      "Quien se emociona ante un cuadro sin conocer al pintor muestra esta fortaleza.|V",
      "La admiración es la emoción típica ante un acto de gran bondad.|F|Ante la bondad moral se habla de elevación. La admiración responde al talento o la destreza."
    ],
    q: [
      "Salma descubre que su barrio ocupa el fondo de un mar antiguo y siente que debe repensar la idea que tenía del tiempo. ¿Qué rasgo del asombro destaca?|La necesidad de acomodación|La emoción cálida y moral|El deseo de mejorar una destreza|Lo que percibe no encaja en sus esquemas y la obliga a ajustarlos. También hay vastedad temporal.",
      "Ismael ve a una cirujana operar con una precisión increíble y quiere practicar más. ¿Qué emoción siente?|Admiración|Elevación|Gratitud|Responde a la habilidad e invita a mejorar en algo. La elevación respondería a su bondad.",
      "Un paciente con depresión grave no disfruta de nada y le recomiendan «buscar cosas bellas». ¿Qué riesgo tiene el consejo?|Que sienta que también falla en eso|Que confunda la belleza con el talento|Que deje de sentir asombro para siempre|La anhedonia es un síntoma y se trata como tal. No es falta de una fortaleza.",
      "Un experto fecha un retablo al instante, sin conmoverse. ¿Qué muestra?|Conocimiento, sin la fortaleza|La fortaleza en grado elevado|Asombro ante la belleza física|La fortaleza no es erudición. Consiste en advertir lo valioso y conmoverse con ello."
    ],
    inc: [
      "Sobre el asombro|Exige vivir experiencias extraordinarias|Puede surgir ante el alcance de una vida|Obliga a ajustar los esquemas previos|No requiere grandes viajes: puede bastar una bandada de estorninos camino del trabajo."
    ],
    seq: [],
    cls: [
      "Emoción más característica|Asombro: ver la Vía Láctea; contemplar una tormenta en alta mar|Admiración: oír un solo muy difícil; ver a un atleta de gran destreza|Elevación: saber que alguien visita a un preso sin familia; ver un gesto de gran bondad"
    ] },
  { t: "Agradecer lo que llega de fuera",
    tip: "La gratitud nace de reconocer que se ha recibido algo bueno y que su origen está, al menos en parte, fuera de uno. Conviene separar estado, rasgo y práctica al leer los estudios. Los ejercicios tienen un efecto pequeño (0,19 en Choi et al., 2025), que se reduce o desaparece según la comparación. No tratan una depresión ni obligan a agradecer lo malo.",
    v: [
      "Gratitud=Reconocer un beneficio cuyo origen está, al menos en parte, fuera de uno",
      "Gratitud como estado=La emoción concreta, que dura un rato",
      "Gratitud como rasgo=Tendencia a sentirla a menudo y por motivos variados",
      "Gratitud como práctica=Ejercicio deliberado, como anotar algo por la noche",
      "GQ-6=Cuestionario que mide la tendencia de una persona a agradecer",
      "Deuda=Sentimiento que pesa y pide saldarse",
      "Emmons y McCullough (2003)=Compararon anotar gratitud, molestias o sucesos neutros",
      "Choi et al. (2025)=Metaanálisis de 145 artículos con personas de 28 países"
    ],
    g: [
      "Si el mérito se atribuye solo a uno mismo, la emoción propia es el ___.|orgullo|asombro|rencor",
      "El GQ-6 mide la gratitud como ___.|rasgo|estado|práctica",
      "En Emmons y McCullough, las diferencias fueron mayores frente al grupo de ___.|molestias|sucesos neutros|lista de espera",
      "El efecto medio hallado por Choi et al. (2025) fue ___.|pequeño|medio|grande",
      "En Davis et al. (2016), la ventaja desaparece si la comparación es psicológicamente ___.|activa|neutra|pasiva"
    ],
    tf: [
      "Orgullo y gratitud pueden sentirse por un mismo logro.|V",
      "Que las personas agradecidas estén más satisfechas prueba que escribir un diario funciona.|F|Es una asociación con el rasgo. No demuestra el efecto del ejercicio ni la dirección de la influencia.",
      "Se puede agradecer un cuidado y seguir viendo la enfermedad como una desgracia.|V",
      "Un diario de gratitud es un tratamiento eficaz para la depresión.|F|La mejoría en síntomas es modesta (Cregg y Cheavens, 2021). El ejercicio no trata una depresión."
    ],
    q: [
      "Una terapeuta propone un diario de gratitud y, a la semana, Aitor se siente peor porque «debería estar agradecido». ¿Qué es lo sensato?|Dejar el ejercicio|Escribirlo dos veces al día|Añadir una lista de molestias|A algunas personas les sienta bien y a otras no. Si empeora el ánimo, lo sensato es abandonarlo.",
      "¿Qué pudo agrandar la distancia entre los grupos de Emmons y McCullough (2003)?|Que anotar molestias empeore el ánimo|Que anotar sucesos neutros dé alegría|Que anotar gratitud cause sensación de deuda|El grupo de comparación también puede cambiar. Por eso importa con qué se compara.",
      "«Con todo lo que te he ayudado, me debes este favor». ¿Qué convierte esta frase en un problema?|Transforma la gratitud en deuda|Transforma el orgullo en gratitud|Transforma el rasgo en un estado|La gratitud acerca y suele ser agradable. La deuda pesa y pide saldarse.",
      "¿Qué hallaron Cregg y Cheavens (2021) en 27 estudios?|Una mejoría modesta en depresión y ansiedad|Una mejoría amplia que crecía con los meses|Una ausencia total de cambios en los síntomas|El efecto rondaba 0,3 al terminar y era algo menor en el seguimiento."
    ],
    inc: [
      "Sobre los efectos de los ejercicios de gratitud|Son iguales en todos los países|Dependen del grupo de comparación|Son pequeños sobre el bienestar|Choi et al. (2025) hallaron variaciones entre países por razones que todavía no se saben explicar."
    ],
    seq: [],
    cls: [
      "Sentido de la palabra gratitud|Estado: emoción que dura un rato; sentirse agradecido esta tarde|Rasgo: tendencia estable de una persona; lo que mide el GQ-6|Práctica: escribir cada noche un motivo; ejercicio deliberado"
    ] },
  { t: "Tener metas, rutas y ganas",
    tip: "Para Snyder et al. (1991), la esperanza es una forma de pensar sobre las metas que combina vías (puedo encontrar caminos, también alternativos) y agencia (puedo ponerme en marcha y seguir). No es el optimismo de Scheier y Carver, una expectativa general, ni la autoeficacia de Bandura, ligada a una conducta concreta. Habla de caminos percibidos, y no todos tienen los mismos caminos reales.",
    v: [
      "Esperanza de Snyder=Forma de pensar sobre las metas que combina vías y agencia",
      "Vías=Percepción de poder hallar caminos hacia la meta, también alternativos",
      "Agencia=Percepción de poder iniciar y sostener el avance hacia la meta",
      "Optimismo disposicional=Expectativa general de buenos resultados, vengan de donde vengan",
      "Autoeficacia=Creencia de poder ejecutar una conducta concreta en una situación concreta",
      "Scheier y Carver=Autores ligados al optimismo disposicional",
      "Bandura=Autor ligado a la autoeficacia",
      "Snyder et al. (1991)=Autores que dieron a la esperanza un sentido ligado a las metas"
    ],
    g: [
      "«Voy a ponerme con ello y no pararé» expresa sobre todo ___.|agencia|vías|optimismo",
      "«Soy capaz de hablar en público en esta reunión» expresa ___.|autoeficacia|esperanza|optimismo",
      "La expectativa general de que las cosas irán bien es el ___ disposicional.|optimismo|esfuerzo|humor",
      "En Park et al. (2004), la relación de la esperanza con la satisfacción vital fue ___.|de las más fuertes|de las más débiles|casi nula",
      "A quien tiene agencia y le faltan vías le ayuda sobre todo recibir ___.|información|entusiasmo|descanso"
    ],
    tf: [
      "Una persona puede confiar en su habilidad y carecer de un plan para la carrera que desea.|V",
      "En el modelo de Snyder, la esperanza es el deseo de que algo salga bien.|F|Ese es el uso corriente. Snyder la define como pensamiento sobre metas, con vías y agencia.",
      "Mantener la esperanza puede consistir en cambiar de meta.|V",
      "El optimismo disposicional supone que los buenos resultados vendrán del propio esfuerzo.|F|No dice de dónde vendrán: pueden deberse al esfuerzo, a otras personas o a la suerte."
    ],
    q: [
      "Rebeca conoce tres maneras de retomar los estudios, pero no se ve capaz de empezar ninguna. ¿Qué le conviene trabajar primero?|La agencia, con un primer paso pequeño|Las vías, con una lista más larga de cursos|El optimismo, con frases de ánimo diarias|Ya tiene vías y le falta ponerse en marcha. Decirle que no pierda la esperanza no resuelve nada.",
      "«No sé cómo ni gracias a quién, pero seguro que me irá bien». ¿Qué constructo expresa la frase?|Optimismo disposicional|Autoeficacia específica|Esperanza de Snyder|Es una expectativa general, sin rutas, metas ni conducta concreta.",
      "A Moha le deniegan el permiso de trabajo y le aconsejan «tener más esperanza». ¿Qué límite del modelo ilustra?|Los caminos percibidos no siempre son reales|Los caminos reales nunca influyen en la meta|Los caminos alternativos dependen del carácter|Hay puertas que ninguna actitud abre. Ayudar incluye buscar recursos y derechos.",
      "¿Qué distingue la esperanza de Snyder de la autoeficacia?|Está ligada a metas y une rutas y motivación|Está ligada a la suerte y a la ayuda de otros|Está ligada a una sola tarea y a su ejecución|La autoeficacia se refiere a ejecutar una conducta concreta en una situación concreta."
    ],
    inc: [
      "Sobre la relación entre esperanza y satisfacción vital|Prueba que la esperanza causa bienestar|Es una correlación hallada en 5.299 adultos|Puede entenderse en las dos direcciones|Planear puede ayudar a vivir mejor, y vivir con seguridad facilita planear. La correlación no lo decide."
    ],
    seq: [],
    cls: [
      "Constructo que expresa cada frase|Vías: se me ocurren otras rutas; si falla el plan A, tengo un B|Agencia: me pongo hoy mismo; seguiré aunque cueste|Optimismo: en general me irá bien; espero buenos resultados en la vida"
    ] },
  { t: "Reír y encontrar sentido",
    tip: "Martin et al. (2003) distinguen cuatro estilos de humor según a quién se dirige y si es benigno o dañino: afiliativo, de automejora, agresivo y autodescalificador. La risa se asocia a un descenso inmediato del cortisol, con pocos estudios y pequeños, y de ahí no se deduce que proteja de enfermar. La espiritualidad no exige religión y se atiende de forma centrada en la persona.",
    v: [
      "Humor afiliativo=Estilo benigno que se comparte con otros y relaja el ambiente",
      "Humor de automejora=Estilo benigno para animarse y afrontar la adversidad",
      "Humor agresivo=Estilo dañino que ridiculiza a otras personas",
      "Humor autodescalificador=Rebajarse en exceso para agradar u ocultar el malestar",
      "Espiritualidad=Búsqueda de sentido y de conexión con algo mayor que uno mismo",
      "Religión=Añade creencias, ritos y comunidad organizados",
      "Afrontamiento religioso negativo=Vivir la enfermedad como castigo o sentirse abandonado por Dios",
      "Kramer y Leitao (2023)=Reunieron ocho estudios sobre risa espontánea y cortisol"
    ],
    g: [
      "Los estilos de humor se cruzan según el destinatario y si es benigno o ___.|dañino|gracioso|espontáneo",
      "La distinción entre afrontamiento religioso positivo y negativo es de ___.|Pargament|Balboni|Martin",
      "El cambio del cortisol tras la risa se ha medido como un efecto ___.|inmediato|duradero|acumulativo",
      "Balboni et al. (2022) recomiendan atender lo espiritual de forma centrada en ___.|la persona|la doctrina|el diagnóstico",
      "La relación entre comunidad espiritual y salud procede de datos ___.|observacionales|experimentales|genéticos"
    ],
    tf: [
      "Una persona atea puede tener una vida espiritual intensa.|V",
      "Reírse de un despiste propio es ya humor autodescalificador.|F|Puede ser sano y acercar. El autodescalificador implica rebajarse para agradar u ocultar el malestar.",
      "Dos pacientes con la misma religión pueden vivir la enfermedad de forma opuesta.|V",
      "Está demostrado que reír refuerza las defensas y ayuda a curarse.|F|Solo se ha medido un descenso inmediato del cortisol, en ocho estudios con 315 personas en total."
    ],
    q: [
      "En las cenas, Vicente se burla de sí mismo sin parar para gustar, y luego llora en casa. ¿Qué estilo de humor usa?|Autodescalificador|De automejora|Afiliativo|Se rebaja para obtener aprobación y oculta su malestar. El de automejora sirve para animarse.",
      "Un paciente ingresado comenta que cree que Dios lo está castigando con su enfermedad. ¿Qué muestra?|Afrontamiento religioso negativo|Afrontamiento religioso positivo|Falta completa de espiritualidad|Pargament distinguió esta forma de la positiva, como sentirse acompañado por Dios o por la comunidad.",
      "Una enfermera quiere atender la dimensión espiritual de sus pacientes. ¿Qué conducta es la adecuada?|Preguntar si es importante para ellos|Recomendar la fe a quien sufre más|Evitar el tema en cualquier situación|La atención se centra en la persona: se pregunta y se respeta la respuesta, sin recomendar ni corregir la fe.",
      "¿Cómo se explica que participar en una comunidad espiritual se asocie a mejor salud?|Hay varias explicaciones posibles|La creencia es la causa probada|Los datos proceden de ensayos|Pueden influir el apoyo social o los hábitos. No está claro cuánto se debe a la creencia."
    ],
    inc: [
      "Sobre el humor en la atención clínica|Conviene introducirlo aunque se rechace|Puede aliviar una conversación difícil|Funciona mejor si el paciente lo acepta|Impuesto, suena a que no se toma en serio al paciente. Ayuda si lo inicia o lo acepta él."
    ],
    seq: [],
    cls: [
      "Estilos de humor según Martin et al. (2003)|Benignos: afiliativo; de automejora|Dañinos: agresivo; autodescalificador"
    ] }
] }
);

// SAIMAP Psicología · Positiva · Unidades 13–16
window.COURSE.units.push(
{ n: 13, t: "Más que no estar enfermo", cap: 5, pir: "media", mods: [
  { t: "Preguntar por qué seguimos sanos",
    tip: "Jahoda propuso seis criterios de salud mental y la OMS definió la salud como algo más que la ausencia de enfermedad. Antonovsky cambió la pregunta: la salutogénesis estudia qué nos mantiene sanos. Su sentido de coherencia tiene tres componentes: comprensibilidad, manejabilidad y significatividad. Huber et al. (2011) hablan de capacidad de adaptarse y autogestionarse, sin exigir un bienestar «completo».",
    v: [
      "Patogénesis=Estudio de por qué una persona llega a enfermar",
      "Salutogénesis=Estudio de lo que mantiene y genera la salud, según Antonovsky",
      "Comprensibilidad=Sensación de que lo que ocurre se puede entender y ordenar",
      "Manejabilidad=Sensación de disponer de medios para responder, propios o de otras personas",
      "Significatividad=Sensación de que merece la pena implicarse",
      "Recursos generales de resistencia=Medios que ayudan a manejar la tensión, como el dinero o el apoyo social",
      "Integración (Jahoda)=Criterio que consiste en dar unidad a lo vivido y resistir la tensión",
      "Salud según Huber=Capacidad de adaptarse y autogestionarse ante los retos de la vida"
    ],
    g: [
      "Los tres componentes del sentido de coherencia son comprensibilidad, manejabilidad y ___.|significatividad|compromiso|autonomía",
      "Antonovsky entiende la salud y la enfermedad como un ___.|continuo|plano doble|par opuesto",
      "La Carta de Ottawa (1986) presentó la salud como un ___ para la vida diaria.|recurso|derecho|equilibrio",
      "La propuesta de seis criterios de salud mental de Jahoda era de carácter ___.|teórico|experimental|estadístico",
      "En la revisión de Eriksson y Lindström (2007), el sentido de coherencia se asoció a mejor ___.|calidad de vida|tensión arterial|nivel de ingresos"
    ],
    tf: [
      "La integración es un criterio de Jahoda sin equivalente directo en el modelo de Ryff.|V",
      "Compromiso, control y reto son los tres componentes del sentido de coherencia.|F|Son los de la personalidad resistente de Kobasa. Los de Antonovsky son comprensibilidad, manejabilidad y significatividad.",
      "Una persona con diabetes puede tener bastante salud según la formulación de Huber et al. (2011).|V",
      "Eriksson y Lindström (2007) probaron que la falta de sentido de coherencia hace enfermar.|F|Hallaron una asociación con la calidad de vida. No autoriza a decir a nadie que enfermó por falta de sentido."
    ],
    q: [
      "A Fermín le han cambiado la dieta tras el alta. Tiene ayuda en casa y ganas de cuidarse, pero no sabe a qué se debe el cambio. ¿Qué componente le falta?|La comprensibilidad|La manejabilidad|La significatividad|No entiende lo que ocurre. Cuenta con medios para responder y le merece la pena implicarse.",
      "¿Qué crítica a la definición de la OMS motiva la formulación de Huber et al. (2011)?|Exigir un bienestar completo deja fuera a casi todos|Olvidar lo social reduce la salud al buen estado físico|Partir de la enfermedad impide hablar de bienestar|La OMS sí incluye lo social y va más allá de la enfermedad. El problema es la palabra «completo».",
      "¿Qué pregunta guía la salutogénesis?|Qué mantiene sana a la gente entre tantos estresores|Qué estresores explican que ciertas personas enfermen|Qué síntomas separan a las personas sanas de las enfermas|Buscar por qué se enferma es la patogénesis. Antonovsky, además, no separa sanos y enfermos en dos cajones.",
      "Ver las cosas sin deformarlas según el deseo es un criterio de salud mental de Jahoda. ¿Cuál?|Percepción de la realidad|Dominio del entorno|Actitudes hacia uno mismo|El dominio del entorno es desenvolverse en el trabajo y las relaciones. Las actitudes tratan de conocerse y aceptarse."
    ],
    inc: [
      "Sobre las definiciones de salud|La OMS la reduce a la ausencia de enfermedad|Huber destaca la capacidad de autogestión|Jahoda propuso seis criterios en 1958|La Constitución de la OMS dice lo contrario: bienestar físico, mental y social, y no solo ausencia de enfermedad."
    ],
    seq: [
      "Propuestas sobre la salud, de la más antigua a la más reciente|Constitución de la OMS>Criterios de Jahoda>Primera obra de Antonovsky sobre salutogénesis>Carta de Ottawa>Formulación de Huber y su equipo"
    ],
    cls: [
      "Componente del sentido de coherencia|Comprensibilidad: saber para qué sirve cada pastilla; tener claro en qué consiste la enfermedad|Manejabilidad: tener una enfermera a la que llamar; disponer de dinero para el tratamiento|Significatividad: querer seguir con el grupo de senderismo; sentir que vale la pena cuidarse"
    ] },
  { t: "Un programa ambicioso",
    tip: "Seligman (2008) llamó salud positiva a un estado excelente en variables subjetivas, biológicas y funcionales. Formuló la hipótesis de que predeciría una vida más larga, menos coste, mejor salud mental al envejecer y mejor pronóstico. Es un programa de investigación, no un hecho demostrado. Que un rasgo sirva para predecir no garantiza que modificarlo cambie el resultado.",
    v: [
      "Salud positiva=Estado excelente en medidas subjetivas, biológicas y funcionales",
      "Variables subjetivas=Cómo se siente la persona, por ejemplo su vitalidad u optimismo",
      "Variables biológicas=Cómo funciona el organismo, por ejemplo el colesterol o el pulso",
      "Variables funcionales=Qué puede hacer la persona en su casa y en su trabajo",
      "Definición operativa compartida=Acuerdo sobre los indicadores que permite sumar resultados de varios equipos",
      "Valor añadido=Predecir algo que no predijeran ya la tensión, el tabaco o los ingresos",
      "Seligman (2008)=Autor y año de la propuesta que lleva lo positivo a la medicina",
      "Riesgo de exigir excelencia=Que quien tiene dolor crónico quede entre los que no llegan"
    ],
    g: [
      "La tolerancia al esfuerzo es una variable ___ en la propuesta de Seligman.|funcional|subjetiva|biológica",
      "La confianza en el propio cuerpo es una variable ___.|subjetiva|funcional|biológica",
      "Para empezar, Seligman sugirió reanalizar grandes estudios ___ ya existentes.|longitudinales|experimentales|transversales",
      "La salud positiva se entiende mejor como un programa de ___.|investigación|tratamiento|prevención",
      "Que un rasgo permita predecir no garantiza que sirva para ___.|intervenir|describir|comparar"
    ],
    tf: [
      "Una persona con análisis impecables puede puntuar mal en las variables subjetivas de la salud positiva.|V",
      "Si el optimismo predice una vida más larga, queda probado que aumentarlo la alarga.|F|Predecir no es intervenir. Haría falta demostrar que modificar el optimismo cambia el resultado.",
      "Encontrarse bien puede favorecer la salud, y tener buena salud hace que uno se encuentre bien.|V",
      "Registrar si los pacientes recuperan sus actividades solo tiene sentido si así viven más.|F|Vivir con más capacidad y menos malestar ya es un resultado sanitario valioso por sí mismo."
    ],
    q: [
      "Amparo, de 73 años, toma tres medicamentos, camina cada día y se siente con energía. ¿Qué aporta aquí la propuesta de Seligman?|Valora también cómo se siente y qué puede hacer|Demuestra que caminar cada día alargará su vida|Permite prescindir de sus análisis y su medicación|Combina variables subjetivas, biológicas y funcionales. No sustituye los análisis ni demuestra una vida más larga.",
      "Dos equipos llaman «salud positiva» a mezclas distintas de indicadores. ¿Qué paso pendiente ilustran?|Una definición operativa común|Un valor añadido demostrado|Una dirección causal aclarada|Sin acuerdo sobre qué se mide, los resultados de los equipos no se suman bien.",
      "¿Cuál de estos resultados figura en la hipótesis de Seligman sobre la salud positiva?|Un menor coste sanitario|Una menor desigualdad social|Una mayor inteligencia al envejecer|Los cuatro son vida más larga, menor coste, mejor salud mental al envejecer y mejor pronóstico.",
      "¿Por qué la formulación de Huber evita mejor el riesgo de convertir el bienestar en obligación?|No pide excelencia, sino margen para vivir|No incluye retos sociales, solo los físicos|No admite que haya salud con enfermedad|Pregunta con qué margen cuenta alguien para llevar su vida. Incluye retos físicos, emocionales y sociales."
    ],
    inc: [
      "Sobre la salud positiva de Seligman|Sus cuatro predicciones ya se han confirmado|Combina tres tipos de variables|Requiere equipos de varias disciplinas|Es una hipótesis dentro de un programa de investigación. Entre ese plan y un hecho demostrado faltan varios pasos."
    ],
    seq: [],
    cls: [
      "Variables de la salud positiva|Subjetivas: vitalidad; optimismo; confianza en el propio cuerpo|Biológicas: tensión arterial; colesterol; pulso|Funcionales: tolerancia al esfuerzo; encaje con las demandas del trabajo"
    ] },
  { t: "¿Vive más quien espera lo mejor?",
    tip: "El optimismo y el propósito se asocian a menor mortalidad en estudios observacionales, con diferencias modestas. No está probado que cultivarlos alargue la vida. La causalidad inversa es una explicación posible: la mala salud entristece y también mata. Al ajustar por salud y estilo de vida, Liu et al. (2016) no hallaron asociación entre infelicidad y mortalidad.",
    v: [
      "Hazard ratio (HR)=Razón entre grupos en la que el valor 1 indica que no hay diferencia",
      "Intervalo de confianza=Conjunto de valores compatibles con los datos",
      "Causalidad inversa=Situación en la que el supuesto efecto es en realidad la causa",
      "Chida y Steptoe (2008)=Asociaron el bienestar positivo a menor mortalidad en población sana",
      "Cohen et al. (2016)=Reunieron 10 estudios sobre propósito vital y mortalidad",
      "Liu et al. (2016)=Estudiaron infelicidad y mortalidad en mujeres británicas",
      "Krittanawong et al. (2022)=Metaanálisis sobre optimismo, mortalidad y enfermedad cardiovascular",
      "Vías propuestas=Actividad física, menos tabaco, seguir el tratamiento y apoyo social"
    ],
    g: [
      "Un HR de 0,82 indica un riesgo un 18 % menor en términos ___.|relativos|absolutos|causales",
      "Si el intervalo de confianza incluye el ___, no se puede descartar que no haya relación.|1|0|100",
      "En Krittanawong et al. (2022), el optimismo no mostró una relación clara con ___.|el ictus|la mortalidad|la enfermedad cardiovascular",
      "En Liu et al. (2016), la infelicidad dejó de asociarse a la mortalidad al ajustar por ___.|salud y estilo de vida|edad y país de origen|optimismo y propósito",
      "Descontar el ejercicio puede ___ parte de un efecto real del optimismo.|borrar|exagerar|demostrar"
    ],
    tf: [
      "Un HR de 0,87 con un intervalo de 0,82 a 0,92 no incluye el valor de ausencia de diferencia.|V",
      "Un RR de 0,98 con un intervalo de 0,94 a 1,01 demuestra que la infelicidad protege.|F|El intervalo incluye el 1, así que los datos son compatibles con que no haya relación.",
      "Dos análisis serios pueden dar cifras distintas según las variables que descuenten.|V",
      "Un HR de 0,59 con un intervalo de 0,37 a 0,93 es una estimación muy precisa.|F|El intervalo es amplio: los valores compatibles con los datos van de 0,37 a 0,93."
    ],
    q: [
      "Un titular dice: «La tristeza mata». El estudio no tuvo en cuenta que muchos participantes tristes ya estaban enfermos. ¿Qué problema tiene?|Una posible causalidad inversa|Un posible efecto de memoria|Una posible lectura ipsativa|La mala salud entristece y también mata. Sin ajustar por ella, parece que es la tristeza la que mata.",
      "Leonor es optimista y por eso acude a todas las sesiones de rehabilitación cardíaca. ¿Qué lectura es más prudente?|Su optimismo actuaría a través de la conducta|Su optimismo actuaría directamente en el corazón|Su optimismo haría innecesaria la rehabilitación|Seguir el tratamiento es una de las vías propuestas. Lo que ayuda es acudir a las sesiones.",
      "¿Por qué no se contradicen sin más Chida y Steptoe (2008) y Liu et al. (2016)?|Miden exposiciones opuestas|Usan muestras del mismo país|Estudian enfermedades distintas|Uno estudia el bienestar y el otro la infelicidad. Lo comparable es si cada intervalo incluye el 1.",
      "Una enfermera quiere explicar a un paciente los datos sobre propósito y mortalidad. ¿Qué frase es correcta?|Tener propósito se asocia a menor mortalidad|Tener propósito reduce el riesgo de morir|Tener propósito decide cómo acaba la enfermedad|Son datos observacionales. Hablar de reducir o decidir atribuye una causa que no está probada."
    ],
    inc: [
      "Sobre los estudios de bienestar y mortalidad|La mayoría son ensayos que aumentan el optimismo|Suelen seguir a miles de personas durante años|Expresan el resultado como una razón entre grupos|Son casi siempre longitudinales y observacionales: miden el bienestar, no lo modifican."
    ],
    seq: [],
    cls: [
      "Cómo explicar la asociación entre optimismo y mortalidad|Vías por las que podría actuar: más actividad física; menos tabaco; mejor seguimiento del tratamiento; más apoyo social|Explicaciones ajenas al optimismo: mejor salud de partida; más dinero"
    ] },
  { t: "Dos ejes en vez de una línea",
    tip: "Keyes (2002, 2005) propuso un plano con dos ejes: trastorno mental y salud mental positiva, que va de languidecer a florecer. Son dimensiones distintas pero correlacionadas, así que sus casillas no están igual de pobladas. Lo contrario de florecer es languidecer, no la depresión. No tener un trastorno no garantiza el bienestar.",
    v: [
      "Estado completo de salud=Modelo con dos ejes relacionados: trastorno y bienestar",
      "Languidecer=Bienestar bajo, con vacío y estancamiento, haya o no un trastorno",
      "Florecer=Nivel alto de bienestar emocional, psicológico y social",
      "Corey Keyes=Sociólogo que cambió la línea de la salud mental por un plano",
      "Eje del trastorno mental=Dimensión que va de ausente a presente",
      "Iasiello et al. (2020)=Revisión de 83 estudios que apoya, en general, los dos ejes",
      "Mason Stephens et al. (2023)=Hallaron que muy pocas personas tenían a la vez mucho malestar y mucho bienestar",
      "Keyes (2002)=Estudio con 3.032 adultos estadounidenses, en el que florecía el 17,2 %"
    ],
    g: [
      "En el modelo de Keyes, lo contrario de florecer es ___.|languidecer|la depresión|la ansiedad",
      "Según Keyes (2005), salud y trastorno son dimensiones distintas pero ___.|correlacionadas|independientes|equivalentes",
      "En Keyes (2002), la mayoría de los adultos tenía una salud mental ___.|moderada|floreciente|languideciente",
      "El eje de salud mental positiva incluye el bienestar emocional, el psicológico y el ___.|social|económico|físico",
      "En Keyes (2002), el riesgo de episodio depresivo mayor era casi ___ veces mayor al languidecer que al florecer.|seis|dos|quince"
    ],
    tf: [
      "Una persona con un trastorno bipolar estable puede tener un bienestar alto.|V",
      "Que haya dos ejes significa que malestar y bienestar no guardan relación.|F|Están correlacionados: cuando sube el malestar, el bienestar tiende a bajar.",
      "Los datos de Keyes (2002) no indican si languidecer precedió a la depresión.|V",
      "Languidecer es una forma leve de depresión.|F|Es un estado de vacío y estancamiento que puede darse con trastorno o sin él. No es una enfermedad."
    ],
    q: [
      "Tras el tratamiento, Aitor ya no cumple criterios de depresión, pero sigue aislado y sin interés por nada. Según el modelo de Keyes, ¿qué conviene?|Seguir trabajando su bienestar|Dar el alta, porque ya florece|Mantener el diagnóstico inicial|La remisión puede ser una estación intermedia. Sin trastorno, su bienestar sigue siendo bajo.",
      "¿Qué matiz hay que añadir a un dibujo del modelo con cuatro cuadros iguales?|Las casillas no están igual de pobladas|Las casillas mixtas nunca se han observado|Las casillas solo valen para adolescentes|En Mason Stephens et al. (2023), solo un 1,1 % tenía a la vez mucho malestar y mucho bienestar. La casilla existe, pero es poco frecuente.",
      "¿Qué consecuencia tiene el modelo para la evaluación psicológica?|Preguntar por síntomas y por bienestar|Deducir el bienestar de los síntomas|Sustituir los síntomas por el bienestar|Un eje no se deduce del otro, así que hay que explorar los dos.",
      "¿Qué resultado de Keyes (2002) contradice que no tener un trastorno equivalga a buena salud mental?|Un 12,1 % languidecía sin depresión mayor|Un 4,7 % languidecía con depresión mayor|Un 14,1 % había tenido depresión mayor|Ese 12,1 % carecía de episodio depresivo y tenía un bienestar bajo. Los otros datos hablan de personas con depresión."
    ],
    inc: [
      "Sobre languidecer|Requiere cumplir criterios de un trastorno|Suele quedar fuera de las estadísticas|Puede ser un objetivo de la prevención|Puede darse sin ningún diagnóstico. Prevenir no implica convertir la desgana en una enfermedad."
    ],
    seq: [],
    cls: [
      "Eje del modelo de Keyes|Trastorno mental: cumplir criterios de depresión; tener un diagnóstico de trastorno bipolar|Salud mental positiva: languidecer; florecer; bienestar social; bienestar psicológico"
    ] }
] },
{ n: 14, t: "Medir lo que va bien", cap: 5, pir: "media", mods: [
  { t: "Para qué medir y con qué cautela",
    tip: "Medir lo positivo sirve para comprobar cambios, detectar recursos y fijar objetivos. Los cuestionarios son autoinformes, sensibles a la deseabilidad social, al ánimo del momento y a la cultura. Kahneman separó el bienestar experimentado del recordado, en el que pesan el pico y el final. Ninguna de estas escalas ofrece un punto de corte clínico de felicidad.",
    v: [
      "Bienestar experimentado=Lo que se siente mientras ocurre",
      "Bienestar recordado=Balance que se hace después de lo vivido",
      "Muestreo de experiencias=El móvil avisa varias veces al día y se anota qué se hace y cómo se siente uno",
      "Reconstrucción del día=Dividir la jornada anterior en episodios y valorar cada uno",
      "Regla del pico-final=En el balance pesan más el instante más intenso y el último",
      "Deseabilidad social=Tendencia a dar la respuesta que queda bien",
      "Solapamiento entre escalas=Medir casi lo mismo con cuestionarios de nombres distintos",
      "Autoinforme=Prueba en la que la propia persona informa sobre sí misma"
    ],
    g: [
      "El autor que separó el bienestar experimentado del recordado es ___.|Kahneman|Diener|Keyes",
      "En el recuerdo de una experiencia, la ___ cuenta poco.|duración|intensidad|conclusión",
      "El principal coste del muestreo de experiencias es que ___.|interrumpe y cansa|depende del recuerdo|exige un experto",
      "La reconstrucción del día depende algo de la ___.|memoria|cultura|inteligencia",
      "Una puntuación cobra sentido al ___ con la de un grupo parecido.|compararla|sumarla|promediarla"
    ],
    tf: [
      "Una mala noticia recibida esa mañana puede teñir el juicio sobre la vida entera.|V",
      "El bienestar experimentado es la medida verdadera, y el recordado, una distorsión.|F|Ninguna es la «verdadera». La experimentada informa del día a día y la recordada influye en lo que se decide.",
      "Antes de comparar países hay que comprobar que el cuestionario mide lo mismo en todos.|V",
      "Una puntuación baja en satisfacción permite diagnosticar infelicidad clínica.|F|Estas escalas no tienen un punto de corte clínico. Una nota baja es motivo para preguntar."
    ],
    q: [
      "Marcial pasó una semana estupenda en la costa, pero el último día perdió la cartera y ahora dice que fue «un desastre». ¿Qué lo explica?|La regla del pico-final|La deseabilidad social|El solapamiento de medidas|En el recuerdo pesan el momento más intenso y el último. La duración de lo agradable cuenta poco.",
      "Un equipo quiere saber cómo se siente la gente mientras trabaja, con la menor dependencia del recuerdo. ¿Qué método conviene?|El muestreo de experiencias|La reconstrucción del día|El balance de satisfacción vital|Registra en el momento. La reconstrucción se hace al día siguiente y depende algo de la memoria.",
      "Una empresa pide a sus empleados que entreguen al jefe un cuestionario de bienestar firmado. ¿Qué límite del autoinforme se agrava más?|La deseabilidad social|El solapamiento entre escalas|El ánimo del momento|Se tiende a dar la respuesta que queda bien, sobre todo si la lee el jefe.",
      "¿Qué tipo de bienestar influye más en decidir si se repite un viaje?|El recordado|El experimentado|El social|La decisión se apoya en el balance posterior, que no es una media de los momentos vividos."
    ],
    inc: [
      "Sobre medir el bienestar en terapia|Sobra si el cuestionario de síntomas ha mejorado|Permite detectar recursos en los que apoyarse|Ayuda a fijar objetivos más amplios|Tener menos síntomas no informa de si ha aumentado el bienestar. Alguien puede estar tranquilo y aburrido."
    ],
    seq: [],
    cls: [
      "Bienestar experimentado y recordado|Experimentado: muestreo de experiencias; lo que se siente mientras ocurre; cómo se vive el día a día|Recordado: balance posterior; peso del pico y del final; juicio sobre unas vacaciones pasadas"
    ] },
  { t: "Ánimo y satisfacción",
    tip: "El PANAS mide afecto positivo y negativo, dos dimensiones relativamente independientes que no deben restarse. La EVEA evalúa el ánimo actual en cuatro estados: tristeza, ansiedad, ira y alegría. La SWLS recoge el componente cognitivo del bienestar subjetivo con cinco afirmaciones generales y un solo factor. No son intercambiables: se puede estar satisfecho con la vida y triste estos días.",
    v: [
      "PANAS=Cuestionario de 20 palabras que mide afecto positivo y afecto negativo",
      "EVEA=Escala de 16 ítems sobre tristeza, ansiedad, ira y alegría en este momento",
      "SWLS=Escala de cinco afirmaciones sobre la satisfacción global con la propia vida",
      "Afecto positivo del PANAS=Recoge sobre todo entusiasmo, energía e implicación",
      "Watson, Clark y Tellegen (1988)=Creadores del PANAS",
      "Sanz (2001)=Autor de la Escala de Valoración del Estado de Ánimo",
      "Sandín et al. (1999)=Confirmaron en España los dos factores del PANAS",
      "Coeficiente alfa=Se acerca a 1 cuando los ítems de una escala van en la misma dirección"
    ],
    g: [
      "La SWLS mide el componente ___ del bienestar subjetivo.|cognitivo|afectivo|social",
      "En la EVEA, en cada grupo de ítems se calcula ___.|la media|la diferencia|el máximo",
      "La EVEA se pensó para experimentos en los que se ___ un estado de ánimo.|induce|recuerda|oculta",
      "La estructura factorial de la SWLS es de ___.|un factor|dos factores|cuatro factores",
      "Con el PANAS se puede medir un estado o un rasgo si se indica ___.|el plazo|el motivo|el contexto"
    ],
    tf: [
      "Una persona puede puntuar alto en los dos afectos del PANAS la misma semana.|V",
      "Restar el afecto negativo del positivo resume bien los resultados del PANAS.|F|Son dimensiones relativamente independientes. Quedarse con la diferencia hace perder información.",
      "Una puntuación baja en la SWLS no dice en qué ámbito está el problema.|V",
      "La EVEA es adecuada para saber cómo ha sido el ánimo del último año.|F|Evalúa el ánimo actual y es sensible a cambios rápidos. Sirve justo antes y después de una actividad."
    ],
    q: [
      "Un investigador quiere saber si diez minutos de música cambian el ánimo de los participantes. ¿Qué instrumento encaja mejor?|La EVEA|La SWLS|El GQ-6|Mide el ánimo actual y es sensible a cambios rápidos. La SWLS recoge un juicio global sobre la vida.",
      "Berta, monja de clausura, se describe como muy serena y obtiene un afecto positivo discreto en el PANAS. ¿Qué interpretación es correcta?|La escala apenas recoge la calma|La respuesta carece de sinceridad|La vida que lleva no le satisface|El afecto positivo del PANAS refleja entusiasmo, energía e implicación. La satisfacción se mide con la SWLS.",
      "Un artículo usa solo la SWLS y concluye que la gente «es feliz». ¿Qué objeción es más acertada?|Falta una medida de afecto|Falta un punto de corte clínico|Falta un segundo factor cognitivo|El bienestar subjetivo tiene una parte afectiva y otra cognitiva. La SWLS solo cubre la segunda.",
      "¿Qué decisión de diseño es a la vez virtud y límite de la SWLS?|No preguntar por ámbitos concretos|Separar los estados agradables|Pedir respuestas sobre el día de ayer|Cada cual decide qué cuenta y con qué peso, pero una nota baja no señala dónde está el problema."
    ],
    inc: [
      "Sobre la estructura de estos cuestionarios|El PANAS tiene un factor con dos polos opuestos|La EVEA agrupa sus ítems de cuatro en cuatro|La SWLS se responde de 1 a 7|El PANAS tiene dos factores: afecto positivo y afecto negativo. No son extremos de una sola escala."
    ],
    seq: [],
    cls: [
      "Cuestionarios de ánimo y satisfacción|PANAS: diez palabras de cada tipo; dos factores; respuestas de 1 a 5|EVEA: ira y ansiedad; ánimo de este momento; respuestas de 0 a 10|SWLS: componente cognitivo; cinco afirmaciones generales; un solo factor"
    ] },
  { t: "Crecimiento y bienestar completo",
    tip: "Las escalas de Ryff (PWBS) dan un perfil de seis dimensiones. La Flourishing Scale resume el funcionamiento psicosocial en ocho ítems y una puntuación. El MHC-SF añade el bienestar social y sitúa entre languidecer y florecer. El PHI une bienestar recordado y experimentado. No hace falta pasarlos todos: se elige según la pregunta.",
    v: [
      "PWBS=Escalas de Ryff que evalúan seis dimensiones y dan un perfil",
      "Flourishing Scale=Ocho ítems de funcionamiento psicosocial y una única puntuación",
      "MHC-SF=14 ítems de bienestar emocional, psicológico y social, procedentes de Keyes",
      "PHI=21 ítems que unen bienestar recordado y experimentado",
      "Hervás y Vázquez (2013)=Desarrollaron en España el Índice de Felicidad de Pemberton",
      "Díaz et al. (2006)=Adaptación española reducida de las escalas de Ryff, con 29 ítems",
      "Diener et al. (2010)=Autores de la Escala de Florecimiento",
      "Ítems inversos=Los redactados al revés, que se recodifican antes de sumar"
    ],
    g: [
      "La versión española reducida de las escalas de Ryff tiene ___ ítems.|29|14|84",
      "El MHC-SF pregunta con qué ___ se han vivido ciertas experiencias.|frecuencia|intensidad|duración",
      "Los diez ítems de bienestar experimentado del PHI se refieren al ___.|día anterior|último mes|momento actual",
      "De los 14 ítems del MHC-SF, el grupo más numeroso corresponde al bienestar ___.|psicológico|emocional|social",
      "En la adaptación española de Díaz et al. (2006), ajustó bien la versión ___.|reducida|larga|original"
    ],
    tf: [
      "Las diferencias pequeñas entre dos dimensiones de Ryff no merecen interpretación.|V",
      "La Flourishing Scale permite saber qué aspecto del funcionamiento falla.|F|Da una única puntuación. Es rápida, pero no indica qué aspecto concreto va peor.",
      "Obtener el mismo resultado con dos escalas muy solapadas no equivale a confirmarlo por dos vías independientes.|V",
      "Las categorías del MHC-SF, como languidecer, son diagnósticos clínicos.|F|Son categorías descriptivas. No equivalen a un diagnóstico."
    ],
    q: [
      "Fidel, recién jubilado, obtiene buenos resultados en cinco dimensiones y muy bajos en propósito en la vida. ¿Qué instrumento ofrece ese perfil?|El PWBS|El PANAS|El LOT-R|El propósito en la vida es una de las seis dimensiones de Ryff, y sus escalas dan un perfil.",
      "Un ayuntamiento quiere estimar cuántos jóvenes languidecen e incluir el bienestar social. ¿Qué instrumento encaja mejor?|El MHC-SF|La Flourishing Scale|El PWBS|Incluye el bienestar social y sitúa a la persona entre languidecer, una salud moderada y florecer.",
      "Un centro cívico mide el bienestar antes y después de un curso de cerámica y observa una mejoría. ¿Qué falta para atribuirla al curso?|Un grupo que no lo haga|Un segundo cuestionario|Un corte clínico definido|Sin comparación, el cambio puede deberse a otra cosa, como la época del año o la compañía.",
      "¿Qué distingue al PHI de los demás cuestionarios de este apartado?|Reúne el balance vital y las vivencias de ayer|Reúne seis dimensiones en un perfil detallado|Reúne el funcionamiento social en ocho ítems|Tiene once ítems de bienestar recordado y diez de experimentado. El perfil de seis dimensiones es del PWBS."
    ],
    inc: [
      "Sobre las escalas de Ryff|Su estructura de seis factores se confirma siempre|Existen versiones de longitud muy diferente|Incluyen ítems que hay que invertir|La estructura de seis factores se confirma mal en muchos estudios, y por eso el perfil se lee con prudencia."
    ],
    seq: [],
    cls: [
      "Instrumentos de bienestar completo|PWBS: crecimiento personal; perfil de seis dimensiones; autoría de Ryff|MHC-SF: tres ítems emocionales; de languidecer a florecer; procede de Keyes|PHI: vivencias del día anterior; once ítems de bienestar recordado; autoría de Hervás y Vázquez"
    ] },
  { t: "Cualidades, esperanza y saboreo",
    tip: "El VIA-IS ordena 24 fortalezas dentro de la misma persona, así que no sirve para comparar a dos. La escala de esperanza separa agencia y vías. El LOT-R mide el optimismo disposicional, y solo puntúan seis de sus diez ítems. El GQ-6 evalúa la tendencia a la gratitud, y el SBI, la capacidad percibida de disfrutar en tres tiempos.",
    v: [
      "VIA-IS=Inventario de 24 fortalezas que en su versión original tiene 240 ítems",
      "Lectura ipsativa=Ordena rasgos dentro de una persona y no sirve para compararla con otras",
      "LOT-R=Test que evalúa el optimismo disposicional",
      "Ítems de relleno=Los que se incluyen en la prueba pero no puntúan",
      "GQ-6=Seis ítems sobre la tendencia a sentirse agradecido en la vida diaria",
      "SBI=Inventario sobre la capacidad percibida de anticipar, disfrutar y recordar lo agradable",
      "Agencia=Energía para ponerse en marcha hacia una meta",
      "Vías=Capacidad de encontrar rutas hacia una meta"
    ],
    g: [
      "La puntuación del LOT-R se obtiene con ___ de sus diez ítems.|seis|cuatro|ocho",
      "En el LOT-R, los ítems de sentido pesimista se ___ antes de puntuar.|invierten|eliminan|duplican",
      "En la escala de Snyder, la energía para ponerse en marcha corresponde a la ___.|agencia|vía|expectativa",
      "La lectura del VIA-IS que ordena las fortalezas de una misma persona se llama ___.|ipsativa|normativa|clínica",
      "Los tres tiempos del SBI son anticipar, vivir el momento y ___.|recordar|agradecer|compartir"
    ],
    tf: [
      "Sigue en discusión si el LOT-R mide una dimensión o dos.|V",
      "La fortaleza que ocupa el último puesto en el VIA-IS es un defecto que conviene corregir.|F|Solo queda por detrás de las otras 23 en esa persona. El orden no señala un déficit.",
      "En la escala de esperanza disposicional, cuatro de los doce ítems son de relleno.|V",
      "El GQ-6 detecta si un ejercicio de gratitud concreto le ha sentado bien a alguien.|F|Mide la tendencia a sentirse agradecido en la vida diaria, no el efecto de un ejercicio."
    ],
    q: [
      "Jacinto sabe con detalle qué pasos dar para cambiar de trabajo, pero no arranca. ¿Qué perfil se espera en la escala de Snyder y qué ayuda conviene?|Agencia baja y recuperar el motivo|Vías bajas y planificar otras rutas|Optimismo alto y revisar expectativas|Conoce el camino y le falta energía para recorrerlo. Con vías bajas convendría planificar.",
      "En el VIA-IS, la valentía es la segunda fortaleza de Olga y la novena de Bruno. ¿Qué se puede afirmar?|Destaca más dentro del perfil de Olga|Olga es más valiente que Bruno|Bruno tiene un déficit de valentía|La lectura es ipsativa. El puesto ordena las fortalezas de cada persona y no permite compararlas entre sí.",
      "¿Qué diferencia al LOT-R de la escala de esperanza?|Recoge una expectativa general|Recoge las rutas hacia una meta|Recoge la energía para una meta|El LOT-R mide si se espera que las cosas vayan bien. Rutas y energía propias son de la escala de Snyder.",
      "¿Por qué el VIA-IS funciona mal como filtro en una selección de personal?|Por la deseabilidad de las respuestas|Por la escasez de ítems de cada fortaleza|Por la falta de versiones más breves|Quien aspira al puesto tiende a dar la imagen que conviene. Rinde más como punto de partida para conversar."
    ],
    inc: [
      "Sobre lo que mide cada instrumento|El SBI evalúa el reconocimiento de lo recibido|El VIA-IS describe cualidades del carácter|El LOT-R evalúa el optimismo disposicional|El reconocimiento de lo recibido lo mide el GQ-6. El SBI pregunta por la capacidad de disfrutar."
    ],
    seq: [],
    cls: [
      "Instrumentos de disposiciones|Escala de esperanza: subescala de agencia; subescala de vías; autoría de Snyder|LOT-R: optimismo disposicional; diez ítems en total; autoría de Scheier, Carver y Bridges|SBI: anticipar lo que vendrá; vivir el momento; autoría de Bryant"
    ] }
] },
{ n: 15, t: "Ejercicios para el ayer, el hoy y el mañana", cap: 6, pir: "baja", mods: [
  { t: "Volver sobre lo vivido",
    tip: "En Seligman et al. (2005), la visita de gratitud dio el mayor efecto inmediato y luego se desvaneció. Tres cosas buenas y usar una fortaleza de forma nueva mantuvieron la mejoría a los seis meses. En conjunto, el efecto de la gratitud sobre el bienestar es pequeño. La escritura expresiva puede remover al principio, y el trabajo sobre el perdón se propone solo a quien quiere perdonar.",
    v: [
      "Intervención de psicología positiva=Actividad o programa que busca aumentar el bienestar, no solo reducir síntomas",
      "Tres cosas buenas=Anotar cada noche lo que ha ido bien y por qué ocurrió",
      "Visita de gratitud=Leer en persona una carta de agradecimiento a quien la merece",
      "Escritura expresiva=Escribir varios días sobre una experiencia difícil y lo que se sintió",
      "Memoria autobiográfica positiva=Entrenamiento en recuperar recuerdos agradables y específicos",
      "Choi et al. (2025)=Reunieron 145 artículos de 28 países sobre la gratitud",
      "Frattaroli (2006)=Revisó 146 estudios sobre escritura expresiva",
      "Serrano et al. (2004)=Trabajaron los recuerdos con mayores con síntomas depresivos"
    ],
    g: [
      "En el ejercicio de tres cosas buenas se olvida a menudo anotar ___.|por qué ocurrieron|a qué hora fueron|con quién se vivieron",
      "El beneficio de la escritura expresiva en Frattaroli (2006) fue muy ___.|pequeño|grande|duradero",
      "Las personas con depresión tienden a recordar de forma ___.|general|específica|cronológica",
      "La escritura expresiva se asocia al nombre de ___.|Pennebaker|Fordyce|Bryant",
      "El cuaderno autoaplicado de Ho et al. (2024) se basaba en el modelo ___.|REACH|CASIO|SMART"
    ],
    tf: [
      "En Seligman et al. (2005), los participantes se habían apuntado porque querían ser más felices.|V",
      "La visita de gratitud fue el ejercicio cuyo efecto duró más en Seligman et al. (2005).|F|Dio el mayor efecto inmediato y se desvaneció. Duraron tres cosas buenas y el uso nuevo de una fortaleza.",
      "Con un efecto de 0,19, el grupo que practica gratitud y el de comparación se solapan casi por completo.|V",
      "La escritura expresiva exige cuidar el estilo para que sea útil.|F|Se escribe lo que se pensó y se sintió, sin cuidar el estilo."
    ],
    q: [
      "Milagros sigue viviendo con un hermano que la maltrata y le proponen un cuaderno para perdonarlo. ¿Qué es lo primero?|Asegurar su protección|Ayudarla a perdonar|Trabajar la gratitud|Si la persona sigue expuesta a quien le hace daño, el ejercicio de perdón no se plantea.",
      "Un paciente con síntomas depresivos dice: «Las Navidades eran bonitas». ¿Qué le pediría un entrenamiento en memoria autobiográfica positiva?|Que recuerde un día concreto|Que explique lo que ha perdido|Que resuma todas las Navidades|El entrenamiento busca recuerdos agradables y específicos, justo lo que cuesta recuperar en la depresión.",
      "¿Qué precaución pide la escritura expresiva de Pennebaker?|No dejar a la persona sola con lo que salga|No escribir nunca sobre experiencias difíciles|No mencionar en el texto lo que se ha sentido|Puede remover al principio. Escribir sobre algo difícil y lo que se sintió es la propia tarea.",
      "En el metaanálisis de Wade et al. (2014), ¿qué se halló sobre los programas de perdón?|Superaron a no tratar y a otros tratamientos|Superaron a no tratar, pero no a otros tratamientos|Quedaron por debajo de los demás tratamientos|Los efectos fueron de 0,56 frente a no tratar y de 0,45 frente a otros tratamientos."
    ],
    inc: [
      "Sobre el estudio de Serrano et al. (2004) con mayores|Comparó el programa con otra terapia activa|Pedía recuerdos específicos de cada etapa|Halló menos depresión y desesperanza|El grupo de comparación no recibió tratamiento, un control poco exigente. Además, solo participaron 43 personas."
    ],
    seq: [],
    cls: [
      "Tiempo al que mira cada ejercicio|Pasado: carta de gratitud; escritura expresiva; programa de perdón|Presente: actos de amabilidad; mindfulness|Futuro: mejor yo posible; intervención en esperanza"
    ] },
  { t: "Alargar el momento",
    tip: "Saborear es atender a una experiencia agradable para intensificarla o prolongarla, y puede hacerse antes, durante o después. Lo contrario es amortiguar. El mindfulness se distingue en que acoge cualquier experiencia, también la desagradable, sin juzgarla. Los actos de amabilidad tienen un efecto pequeño, y conviene variarlos y elegirlos libremente.",
    v: [
      "Saboreo=Atender a una experiencia agradable para intensificarla o prolongarla",
      "Amortiguar=Restar intensidad a lo agradable con ideas como «no durará»",
      "Mindfulness=Atender a lo que ocurre, con intención y sin juzgarlo",
      "Anticipar=Disfrutar por adelantado de algo agradable que aún no ha llegado",
      "Construir recuerdos=Fijarse en un detalle o guardar una entrada para revivir lo bueno",
      "Actos de amabilidad=Gestos de ayuda que desplazan la atención hacia otra persona",
      "Curry et al. (2018)=Analizaron 27 estudios sobre el bienestar de quien ayuda",
      "Chen et al. (2026)=Reunieron 20 ensayos sobre el saboreo"
    ],
    g: [
      "La definición de saboreo como atención que intensifica o prolonga lo agradable es de ___.|Bryant y Veroff|Lyubomirsky y Layous|Watson y Clark",
      "En Chen et al. (2026), el efecto del saboreo tendía a ser menor si la comparación era ___.|activa|pasiva|más breve",
      "Contar en la cena lo mejor del día es la estrategia de ___.|compartir|construir recuerdos|amortiguar",
      "Para que la amabilidad no se vuelva rutina conviene ___.|variarla|programarla|anotarla",
      "La atención plena se diferencia del saboreo porque acoge también lo ___.|desagradable|agradable|futuro"
    ],
    tf: [
      "Muchas personas amortiguan lo agradable por prudencia, para no llevarse un disgusto.|V",
      "El saboreo solo es posible mientras dura la experiencia agradable.|F|Tiene tres tiempos: anticipar lo que vendrá, vivir el momento y recordar lo pasado.",
      "Una amabilidad impuesta se parece mucho a una tarea pendiente.|V",
      "Van Agteren et al. (2021) hallaron efectos grandes con una calidad de la evidencia alta.|F|Describen efectos moderados en el mejor de los casos y una calidad de la evidencia baja o moderada."
    ],
    q: [
      "Durante una caminata, Ismael nota cansancio, aburrimiento y calor, y los observa sin juzgarlos. ¿Qué practica?|Atención plena|Saboreo|Amortiguación|El saboreo busca lo agradable. La atención plena acoge cualquier experiencia sin juzgarla.",
      "Teresa cuida de dos nietos y de su marido enfermo, y no tiene un rato libre. ¿Qué ejercicio parece más razonable?|Dejar que alguien haga algo por ella|Hacer cinco actos amables por semana|Llevar cada día la compra a un vecino|Más actos de ayuda añadirían peso a quien ya va cargada. Elegir libremente es una de las condiciones.",
      "En la fiesta de su ascenso, Hugo piensa: «No me lo merezco». ¿Qué suele ser más útil?|Detectar que está amortiguando|Insistirle en que disfrute más|Pedirle que anticipe otra fiesta|Restar intensidad a lo bueno es amortiguar. Identificarlo ayuda más que insistir en que la persona disfrute.",
      "¿Cómo debe leerse el efecto medio del saboreo en Chen et al. (2026)?|Con cautela, por su intervalo amplio|Con seguridad, por su muestra enorme|Con rechazo, por carecer de controles|El intervalo iba de 0,26 a 0,77 y la cifra junta resultados distintos. Los ensayos sí tenían grupos de control."
    ],
    inc: [
      "Sobre el saboreo y sus estrategias|Exige aceptar por igual lo bueno y lo malo|Incluye reírse o decir que se está a gusto|Incluye volver a las fotos de un viaje|Acoger cualquier experiencia es propio de la atención plena. El saboreo busca lo agradable."
    ],
    seq: [],
    cls: [
      "Los tres tiempos del saboreo|Anticipar: imaginar el viaje la semana anterior; ilusionarse con la cena de mañana|Vivir: notar el olor del primer bocado; aplaudir en pleno concierto|Recordar: volver a las fotos del verano; contar la fiesta del mes pasado"
    ] },
  { t: "Imaginar y ponerse en marcha",
    tip: "El mejor yo posible (King, 2001) mejora sobre todo el afecto positivo, en grado modesto. El trabajo con la esperanza aplica a Snyder: vías son las rutas hacia la meta, y agencia, la energía y la confianza para recorrerlas. No sirve cualquier meta: en Sheldon et al. (2002) solo mejoraron quienes partían de metas congruentes consigo mismos.",
    v: [
      "Mejor yo posible=Escribir sobre un futuro en que las cosas han ido tan bien como cabía esperar",
      "King (2001)=Autora del ejercicio de 20 minutos durante cuatro días",
      "Meta autoconcordante=Objetivo que encaja con los valores e intereses propios",
      "Metas SMART=Específicas, medibles, alcanzables, relevantes y con plazo",
      "Uso nuevo de una fortaleza=Emplear una cualidad propia de otra forma cada día durante una semana",
      "Carrillo et al. (2019)=Reunieron 29 estudios sobre el mejor yo posible",
      "Cheavens y su equipo=Desarrollaron un programa grupal breve de esperanza",
      "Sheldon et al. (2002)=Probaron un programa para ayudar a estudiantes a lograr sus objetivos"
    ],
    g: [
      "El formato original del mejor yo posible pide escribir 20 minutos durante ___ días.|cuatro|siete|catorce",
      "Buscar una ruta alternativa cuando falla la primera corresponde a las ___.|vías|metas|agencias",
      "Pensar «puedo terminarlo» es un ejemplo de ___.|agencia|vía|meta",
      "Las metas autoconcordantes se apoyan en la teoría de la ___.|autodeterminación|coherencia|ampliación",
      "Dividir el camino en tramos cortos ayuda sobre todo a sostener la ___.|agencia|curiosidad|gratitud"
    ],
    tf: [
      "Decidir de antemano a quién se llamará el día de más desgana es una forma de prever el obstáculo.|V",
      "El programa de metas de Sheldon et al. (2002) funcionó para el conjunto de los estudiantes.|F|Solo mejoraron quienes ya partían de metas congruentes consigo mismos.",
      "Centrarse en las fortalezas no obliga a callar lo que va mal.|V",
      "En el modelo de Snyder, la agencia es la capacidad de encontrar rutas.|F|Encontrar rutas son las vías. La agencia es la energía y la confianza para recorrerlas."
    ],
    q: [
      "Vanesa quiere correr una carrera. Si llueve, entrenará en el gimnasio, y si se lesiona, nadará. ¿Qué componente muestra?|Vías|Agencia|Optimismo|Ha previsto rutas alternativas. La agencia sería sentirse con energía y confianza para seguirlas.",
      "Darío prepara una oposición con un plan perfecto, pero solo porque su padre se empeña. ¿Qué convendría revisar antes?|De quién es la meta|Cuántas vías tiene previstas|Qué plazo ha fijado|Las metas que encajan con los valores propios son las que mejor funcionan. Aquí la meta parece ajena.",
      "¿Cuál de estas formulaciones se acerca más a una meta SMART?|Nadar martes y jueves hasta el 30 de junio|Hacer mucho más deporte a partir de ahora|Sentirme en forma y con más energía|Es específica, medible y tiene plazo. Las otras son deseos generales.",
      "Una persona cuya fortaleza es la amabilidad quiere hacer el ejercicio clásico de fortalezas. ¿Qué debe hacer?|Usarla cada día de un modo distinto|Usarla cada día del mismo modo|Cambiarla cada día por otra fortaleza|El ejercicio pide emplear una fortaleza propia de una forma nueva cada día durante una semana."
    ],
    inc: [
      "Sobre el mejor yo posible|Su mayor beneficio aparece en el optimismo|Suele repartirse por ámbitos de la vida|Pide escribir varios días sobre el futuro|En Carrillo et al. (2019), el efecto fue mayor en el afecto positivo que en el optimismo o el bienestar."
    ],
    seq: [
      "Pasos del trabajo con la esperanza|Concretar la meta>Generar varias vías>Prever el obstáculo>Sostener la agencia"
    ],
    cls: [
      "Componentes de la esperanza de Snyder|Vías: buscar la modalidad a distancia; pedir los apuntes a una compañera; tener un segundo plan|Agencia: pensar «puedo sacarlo»; recordar retos ya superados; sentirse con energía para empezar"
    ] },
  { t: "La pregunta incómoda: ¿comparado con qué?",
    tip: "El tamaño del efecto depende del grupo de comparación. En Davis et al. (2016), la gratitud ayudó frente a solo medir, menos frente a otra actividad y nada frente a una comparación psicológicamente activa. Importa también el ajuste entre persona y actividad. Ante una crisis o ideación suicida no se propone ningún ejercicio: se busca atención urgente (024 o 112).",
    v: [
      "Comparador=Lo que recibe el grupo de control",
      "Davis et al. (2016)=Compararon la gratitud con tres tipos de control",
      "Carr et al. (2021)=Reunieron 347 estudios sobre programas positivos",
      "White et al. (2019)=Reanalizaron dos metaanálisis corrigiendo el sesgo de muestras pequeñas",
      "Folk y Dunn (2023)=Vieron pocos estudios prerregistrados tras los consejos más repetidos",
      "Lyubomirsky y Layous (2013)=Propusieron atender a dosis, variedad, motivación y cultura",
      "Ajuste persona-actividad=Grado en que un ejercicio encaja con quien lo practica",
      "Cregg y Cheavens (2021)=Hallaron un efecto modesto de la gratitud en depresión y ansiedad"
    ],
    g: [
      "Cuanto más exigente es la comparación, ___ es el efecto de la gratitud.|menor|mayor|más estable",
      "Frente a una comparación psicológicamente activa, el efecto de la gratitud fue ___.|no significativo|pequeño pero claro|de tamaño medio",
      "Con una depresión grave, el papel adecuado de estos ejercicios es ___ el tratamiento.|complementar|sustituir|retrasar",
      "Si un ejercicio aumenta la culpa, lo indicado es ___.|parar y cambiar|insistir más|doblar la dosis",
      "En Carr et al. (2021), los beneficios eran mayores en los programas ___.|largos y combinados|breves y sencillos|digitales y anónimos"
    ],
    tf: [
      "Que falte una prueba sólida de un ejercicio no demuestra que sea ineficaz.|V",
      "Los tamaños del efecto de varios metaanálisis permiten ordenar los ejercicios del mejor al peor.|F|Los comparadores y los resultados medidos son distintos, así que las cifras no forman un ranking.",
      "Parte del beneficio de la gratitud puede deberse a las expectativas o a la atención recibida.|V",
      "En Carr et al. (2021), los beneficios de los programas positivos ya habían desaparecido a los tres meses.|F|Los beneficios se mantenían a los tres meses."
    ],
    q: [
      "Una app anuncia que su diario «funciona» porque sus usuarios mejoran más que quienes solo rellenan cuestionarios. ¿Qué falta saber?|Si supera a otra actividad con sentido|Si supera a no hacer absolutamente nada|Si gusta más que rellenar cuestionarios|Solo medir es un control poco exigente. El efecto suele encoger ante una comparación activa.",
      "En una sesión, Rodrigo cuenta que piensa en quitarse la vida. El plan del día era un ejercicio de gratitud. ¿Qué corresponde?|Preguntar de forma directa y buscar ayuda|Hacer una versión más corta del ejercicio|Aplazar la conversación hasta otra sesión|No se propone ningún ejercicio ni se deja sola a la persona. Se acude al 024, o al 112 si el peligro es inmediato.",
      "Zoila perdió a su hermana hace tres días. ¿Por qué no es buen momento para el ejercicio de tres cosas buenas?|Puede sonar a que su dolor molesta|Puede provocarle una depresión grave|Puede borrar los recuerdos de su hermana|Un duelo reciente no es momento para proponerlo. No es que el ejercicio cause una depresión ni borre recuerdos.",
      "¿Qué hallaron White et al. (2019) al corregir el sesgo de las muestras pequeñas?|Un efecto menor en bienestar|Un efecto mayor en depresión|Un efecto idéntico en ambos|El efecto en bienestar quedó en torno a r de 0,10, y el de depresión fue, en general, no significativo."
    ],
    inc: [
      "Sobre cómo interpretar estos ejercicios|Un buen resultado inmediato anuncia un cambio duradero|Una media no indica a quién le irá bien|La cultura puede influir en si un ejercicio encaja|Tomar un resultado inmediato por un cambio duradero es un error frecuente. La visita de gratitud es un ejemplo."
    ],
    seq: [],
    cls: [
      "Decisión sobre un ejercicio|Atención urgente: ideación suicida; crisis|Primero el tratamiento: depresión grave; trauma sin estabilizar|Parar y cambiar: la hoja en blanco le hace sentirse culpable; leer la carta en voz alta le hace pasar un mal rato"
    ] }
] },
{ n: 16, t: "En consulta, en clase y en el trabajo", cap: 6, pir: "media", mods: [
  { t: "Los primeros programas",
    tip: "Fordyce (1977, 1983) enseñó a universitarios sus 14 fundamentales y dejó una idea vigente: practicar funciona mejor que solo informar. Frisch creó la terapia de calidad de vida, que cruza satisfacción e importancia en 16 ámbitos e interviene con el esquema CASIO. Su evidencia es escasa: el estudio de Grant et al. (1995) tenía 16 voluntarios y ningún grupo de control.",
    v: [
      "14 fundamentales=Programa de Fordyce para practicar hábitos ligados a la felicidad",
      "Terapia de calidad de vida=Tratamiento de Frisch sobre 16 ámbitos según satisfacción e importancia",
      "CASIO=Siglas de las cinco puertas de intervención que ofrece Frisch",
      "Circunstancias=Puerta que consiste en cambiar lo que ocurre",
      "Actitudes=Puerta que consiste en revisar cómo se interpreta lo que ocurre",
      "Estándares=Puerta que consiste en ajustar la meta",
      "Otros ámbitos=Puerta que consiste en cuidar áreas que ahora van mejor",
      "Grant et al. (1995)=Aplicaron la propuesta de Frisch a 16 voluntarios con depresión"
    ],
    g: [
      "La terapia de calidad de vida es de base ___.|cognitivo-conductual|psicoanalítica|humanista",
      "En el modelo de Frisch, estar descontento con algo que apenas importa ___.|resta poco|pesa el doble|no es posible",
      "Los participantes en los estudios de Fordyce eran ___.|universitarios|pacientes|trabajadores",
      "La letra «I» de CASIO corresponde a ___.|importancia|implicación|interpretación",
      "En Grant et al. (1995), la propuesta de Frisch se aplicó en grupo y con ___.|un libro de apoyo|medicación añadida|sesiones en línea"
    ],
    tf: [
      "Los estudios de Fordyce son anteriores al nacimiento de la psicología positiva como movimiento.|V",
      "El programa de Fordyce permitió saber cuáles de sus catorce puntos eran eficaces.|F|Con catorce ingredientes a la vez, no hay forma de saber cuáles ayudan.",
      "Muchos episodios depresivos remiten con el tiempo, y por eso hace falta un grupo de comparación.|V",
      "Frisch es el autor de la terapia del bienestar.|F|La terapia del bienestar es de Fava. Frisch creó la terapia de calidad de vida."
    ],
    q: [
      "Nieves puntúa bajo en aprendizaje, que le da igual, y en amistad, que le importa mucho. ¿Por dónde orientaría el trabajo Frisch?|Por la amistad|Por el aprendizaje|Por ambos a la vez|El modelo cruza satisfacción e importancia. Lo que apenas importa resta poco a la satisfacción general.",
      "Agustín esperaba ver a sus nietos cada semana y decide que una visita al mes estaría bien. ¿Qué puerta de CASIO usa?|Estándares|Circunstancias|Importancia|Ajusta la meta. Cambiar las circunstancias sería, por ejemplo, llamar para organizar la visita.",
      "Un folleto dice: «Todos los que completaron la terapia de Frisch superaron su depresión». ¿Qué objeción es más sólida?|No se comparó con otro grupo|No se evaluaron criterios clínicos|No se aplicó de forma grupal|Sin control no se puede separar la mejoría espontánea de la que produjo la terapia. Se aplicó en grupo.",
      "¿Qué idea de Fordyce sigue en pie?|Practicar rinde más que solo informar|Informar rinde más que practicar|Todos deberían ser más sociables|La sociabilidad de su lista suena hoy a pedir que todo el mundo sea extravertido."
    ],
    inc: [
      "Sobre los programas pioneros|El de Fordyce nació en consultas de depresión|El de Frisch trabaja dieciséis ámbitos|El de Fordyce incluía organizarse el tiempo|Fordyce era profesor y trabajó con sus estudiantes. El que procede de la clínica es el de Frisch."
    ],
    seq: [],
    cls: [
      "Programas pioneros|Fordyce: catorce fundamentales; estudios con sus estudiantes; comparar información y práctica|Frisch: dieciséis ámbitos; esquema CASIO; satisfacción cruzada con importancia"
    ] },
  { t: "Fava: cuidar el bienestar para no recaer",
    tip: "La terapia del bienestar de Fava es breve, se apoya en las seis dimensiones de Ryff y suele aplicarse tras un tratamiento inicial. Su paso más original es buscar qué interrumpe los momentos buenos. En sus ensayos hubo muchas menos recaídas que con el manejo clínico, pero el tratamiento era combinado y la muestra, de 40 pacientes.",
    v: [
      "Terapia del bienestar=Intervención breve de Fava basada en Ryff, útil como complemento",
      "Diario de bienestar=Registro de momentos buenos y de la situación en que aparecen",
      "Fase de ampliar=Trabajar las dimensiones más debilitadas con actividades concretas",
      "Fase de interrupciones=Buscar los pensamientos o conductas que cortan los momentos buenos",
      "Fava et al. (1998)=Ensayo con recaídas del 25 % frente al 80 % a los dos años",
      "Fava et al. (2004)=Seguimiento con recaídas del 40 % frente al 90 % a los seis años",
      "Manejo clínico=Tratamiento que recibió el grupo de comparación en los ensayos de Fava",
      "Tratamiento combinado=Paquete en el que no se sabe cuánto aporta cada parte"
    ],
    g: [
      "La terapia del bienestar se apoya en las seis dimensiones de ___.|Ryff|Keyes|Jahoda",
      "La duración habitual de la terapia del bienestar es de unas ___ sesiones.|ocho|catorce|treinta",
      "Los pacientes de los ensayos de Fava tenían depresión ___ y habían respondido a la medicación.|recurrente|bipolar|resistente",
      "Durante los ensayos, el antidepresivo se fue ___.|retirando poco a poco|aumentando poco a poco|cambiando por otro",
      "El fin principal con que se añade la terapia del bienestar es prevenir ___.|recaídas|ingresos|abandonos"
    ],
    tf: [
      "En los ensayos de Fava, las cifras describen recaídas sin medicación de mantenimiento.|V",
      "Los ensayos de Fava muestran que la terapia del bienestar basta por sí sola.|F|Se aplicó junto con terapia cognitivo-conductual y cambios de estilo de vida. No se sabe cuánto aportó cada parte.",
      "Con 40 pacientes, unas pocas recaídas más o menos cambian mucho los porcentajes.|V",
      "La terapia del bienestar suele ser el primer tratamiento de un episodio depresivo.|F|Suele aplicarse después de un tratamiento inicial, para cuidar el bienestar y prevenir recaídas."
    ],
    q: [
      "Lorena anota: «Paseaba tranquila. Duró poco: pensé que perdía el tiempo». ¿Para qué fase de la terapia de Fava sirve sobre todo esa última frase?|Averiguar qué interrumpe el bienestar|Ampliar la dimensión más debilitada|Detectar los momentos de bienestar|El pensamiento cortó el buen momento. Detectar es anotar el momento y la situación, y ampliar viene después.",
      "¿En qué se diferencia este registro del autorregistro clásico?|Pregunta qué cortó el momento bueno|Pregunta qué precedió al momento malo|Pregunta cuánto duró cada síntoma|El registro clásico busca qué se pensó justo antes de sentirse mal.",
      "¿Qué frase resume con rigor Fava et al. (1998)?|Un programa que la incluía se asoció a menos recaídas|La terapia del bienestar redujo las recaídas al 25 %|El manejo clínico previno mejor las recaídas que el programa|El tratamiento era un paquete y la muestra, pequeña. No se puede atribuir el resultado a uno de sus componentes.",
      "Un paciente ya no cumple criterios de depresión. ¿Qué pregunta añadiría el enfoque de Fava?|Qué ha vuelto a hacer y con qué ganas|Qué síntomas tuvo en el primer episodio|Qué antecedentes hay en su familia|Mira la otra mitad de la recuperación: si, además de perder síntomas, la persona vuelve a estar bien."
    ],
    inc: [
      "Sobre los ensayos de Fava|La diferencia desapareció a los seis años|El grupo de comparación recibió manejo clínico|El paquete incluía cambios en el estilo de vida|A los seis años la distancia seguía: 40 % de recaídas frente a 90 %."
    ],
    seq: [
      "Fases de la terapia del bienestar|Detectar los momentos de bienestar en un diario>Averiguar qué pensamientos o conductas los interrumpen>Ampliar las dimensiones más debilitadas"
    ],
    cls: [] },
  { t: "Tratar la depresión sumando lo bueno",
    tip: "La psicoterapia positiva de Rashid y Seligman dura unas 14 sesiones y trabaja emociones agradables, implicación y sentido. Superó a la lista de espera y no se diferenció de los tratamientos establecidos. Otra línea aborda la anhedonia, con el tratamiento del afecto positivo y ADepT. Ante una depresión, se empieza por los tratamientos de primera línea.",
    v: [
      "Psicoterapia positiva=Tratamiento de Rashid y Seligman: emociones, implicación y sentido",
      "Anhedonia=Dificultad para sentir interés o placer",
      "Tratamiento del afecto positivo=Propuesta de Craske, comparada con otra dirigida al afecto negativo",
      "ADepT=Propuesta de Dunn, comparada con la terapia cognitivo-conductual en un piloto",
      "Hoppen y Morina (2021)=Reunieron 20 ensayos sobre psicoterapia positiva",
      "Chaves et al. (2017)=Compararon en España un programa positivo grupal con terapia cognitivo-conductual",
      "Chakhssi et al. (2018)=Hallaron efectos pequeños en muestras clínicas variadas",
      "Zimmerman et al. (2006)=Preguntaron a 535 pacientes qué era para ellos la remisión"
    ],
    g: [
      "La psicoterapia positiva se diseñó para tratar la ___.|depresión|ansiedad|psicosis",
      "La psicoterapia positiva no se diferenció de ___.|los tratamientos establecidos|la lista de espera|la ausencia de tratamiento",
      "En Craske et al. (2019), el tratamiento del afecto positivo aumentó más el ___.|afecto positivo|afecto negativo|sentido vital",
      "En el piloto de Dunn et al. (2023), las diferencias a favor de ADepT ___.|no fueron significativas|fueron muy grandes|desaparecieron al mes",
      "En Chaves et al. (2017), los dos programas se aplicaron en formato ___.|grupal|individual|digital"
    ],
    tf: [
      "La psicoterapia positiva también dedica tiempo a los recuerdos dolorosos y al rencor.|V",
      "En Chaves et al. (2017), el programa positivo redujo más la depresión que la terapia cognitivo-conductual.|F|Las participantes mejoraron con ambos, sin diferencias entre los dos programas.",
      "Un tratamiento puede aliviar la tristeza y dejar intacta la falta de interés.|V",
      "Según Zimmerman et al. (2006), a los pacientes no les importa librarse de los síntomas.|F|La ausencia de síntomas quedó casi a la misma altura que el optimismo o volver a funcionar. Quieren ambas cosas."
    ],
    q: [
      "Tras su tratamiento, Gema ya no está triste, pero nada le interesa ni le agrada. ¿Qué propuesta se dirige a ese problema?|El tratamiento del afecto positivo|El programa de los 14 fundamentales|El tratamiento del afecto negativo|Lo que describe es anhedonia. El tratamiento del afecto positivo y ADepT trabajan en ese terreno.",
      "Un terapeuta trabaja emociones agradables, implicación y sentido, con fortalezas y una carta de gratitud. ¿Qué tratamiento aplica?|La psicoterapia positiva|La terapia del bienestar|La terapia de calidad de vida|Es la propuesta de Rashid y Seligman. Fava parte de las dimensiones de Ryff, y Frisch, de dieciséis ámbitos.",
      "Frente a otros controles activos, Hoppen y Morina (2021) hallaron un efecto de 0,94, con un intervalo de 0,18 a 1,70. ¿Qué indica?|Que la estimación es muy imprecisa|Que el efecto es nulo con seguridad|Que el efecto es grande con seguridad|El intervalo admite desde un efecto pequeño hasta uno enorme, y procede de seis ensayos.",
      "Pablo tiene una depresión y pregunta si puede hacer solo ejercicios positivos. ¿Qué respuesta se ajusta a los datos?|Empezar por la primera línea y, si quiere, añadirlos|Hacer solo ejercicios, porque igualan a la primera línea|Evitar los ejercicios, porque empeoran la depresión|Las técnicas positivas tienen sitio dentro de un tratamiento con seguimiento. No lo reemplazan."
    ],
    inc: [
      "Sobre las pruebas de la psicoterapia positiva|Supera con claridad a la terapia cognitivo-conductual|Los primeros estudios, de 2006, fueron muy preliminares|Ha mostrado ventaja sobre la lista de espera|Los datos apuntan a resultados parecidos, con pocos ensayos. Un seguimiento le dio ventaja, pero con 49 pacientes."
    ],
    seq: [],
    cls: [
      "Tres tratamientos de nombre parecido|Terapia del bienestar: Fava; dimensiones de Ryff; prevención de recaídas|Psicoterapia positiva: Rashid y Seligman; emociones, implicación y sentido; unas catorce sesiones|Terapia de calidad de vida: Frisch; dieciséis ámbitos; satisfacción e importancia"
    ] },
  { t: "Fuera de la consulta",
    tip: "Los programas universales se ofrecen a un grupo entero sin seleccionar a quien está mal, y sus resultados piden calma. En la escuela no hay pruebas de que superen a las alternativas activas (Penn, MYRIAD). En el trabajo, Fleming (2024) no halló ventaja en quienes participaban, salvo en el voluntariado, pero el estudio era transversal. El capital psicológico no sustituye a mejorar las condiciones.",
    v: [
      "Programa universal=Intervención para todo un grupo, sin seleccionar a quien está mal",
      "Programa Penn de Resiliencia=Enseña a adolescentes habilidades cognitivas y sociales para prevenir la depresión",
      "MYRIAD=Ensayo de clases de mindfulness en 84 centros escolares",
      "Capital psicológico=Esperanza, eficacia, resiliencia y optimismo en el trabajo",
      "Luthans=Autor que propuso el capital psicológico",
      "Fleming (2024)=Estudio transversal sobre programas individuales en organizaciones británicas",
      "Brunwasser et al. (2009)=Analizaron 17 evaluaciones del programa Penn",
      "Indicadores de bienestar=Datos que recogen la OCDE y el Informe Mundial de la Felicidad"
    ],
    g: [
      "En el estudio de Fleming (2024), la excepción favorable fue ___.|el voluntariado|el curso de resiliencia|la app de relajación",
      "Frente a no hacer nada, el programa Penn redujo los síntomas depresivos ___.|un poco|a la mitad|por completo",
      "Los indicadores de bienestar ___ al PIB como medida de un país.|completan|sustituyen|contradicen",
      "Frente a otros programas activos, el programa Penn ___.|no mostró superioridad|mostró una gran ventaja|empeoró los síntomas",
      "Uno de los problemas actuales de las intervenciones digitales es su alto ___.|abandono|precio|riesgo"
    ],
    tf: [
      "Fleming (2024) no descarta que se apuntaran a los programas quienes estaban peor.|V",
      "En MYRIAD, el mindfulness superó a la enseñanza socioemocional en bienestar.|F|No la superó ni en riesgo de depresión ni en bienestar.",
      "Un indicador de bienestar informa, pero no decide las prioridades de un país.|V",
      "El capital psicológico de Luthans reúne compromiso, control y reto.|F|Reúne esperanza, eficacia, resiliencia y optimismo. Compromiso, control y reto son de Kobasa."
    ],
    q: [
      "En un hospital faltan enfermeras y la dirección ofrece un taller de respiración. ¿Qué crítica es más acertada?|El taller no compensa la falta de personal|El taller aumentará el malestar de la plantilla|El taller debería durar el doble de sesiones|Los programas individuales tienen interés si acompañan a cambios en la carga o los horarios, no si los reemplazan.",
      "Un instituto ofrece a todas las clases de primero un curso de resiliencia. ¿Qué tipo de programa es?|Un programa universal|Un programa selectivo|Un programa clínico|Se dirige al grupo entero sin seleccionar a quien está mal.",
      "Un colegio quiere saber si su programa de convivencia funciona. ¿Qué evaluación es más adecuada?|Medir antes y después, con un grupo comparable|Medir al terminar a quienes han participado|Preguntar al profesorado si le ha gustado|Hacen falta medidas previas al inicio y un grupo con el que comparar.",
      "¿Por qué Fleming (2024) no demuestra que los cursos de resiliencia sean inútiles?|Se midió una sola vez|Se estudió a poca gente|Se excluyó el voluntariado|Es un estudio transversal, con más de 46.000 trabajadores. No permite saber qué fue antes."
    ],
    inc: [
      "Sobre las tareas pendientes del campo|Comparar los programas solo con listas de espera|Estudiar culturas que no sean occidentales|Averiguar qué sirve a quién y cuándo|Se piden estudios prerregistrados, con muestras grandes y comparados con alternativas activas."
    ],
    seq: [],
    cls: [
      "Ámbito de aplicación|Escuela: Programa Penn de Resiliencia; MYRIAD|Trabajo: capital psicológico; estudio de Fleming|Política pública: Informe Mundial de la Felicidad; indicadores de la OCDE"
    ] }
] }
);

SP.register(window.COURSE);
})({});
