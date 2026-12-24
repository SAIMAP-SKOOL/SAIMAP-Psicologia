(function(window){
// SAIMAP Psicología · Inteligencia Emocional
// Contenido alineado con el temario SAIMAP «Inteligencia Emocional» (v1.0, diciembre de 2026).
// Solo educativo: no es consejo médico, no sirve para diagnosticar ni capacita para hacer terapia.
window.COURSE = {
  id: "inteligencia-emocional",
  title: "Inteligencia Emocional",
  short: "Emocional",
  area: "Personalidad y evaluación",
  rutas: { grado: { curso: 4 }, pir: { bloque: "Evaluación y personalidad" } },
  temario: "Inteligencia-Emocional_SAIMAP.pdf",
  capitulos: [
    { n: 1, t: "Una idea con mucha fama", from: 1, to: 2 },
    { n: 2, t: "Cómo aprendemos a sentir con otros", from: 3, to: 4 },
    { n: 3, t: "Dentro de una emoción", from: 5, to: 8 },
    { n: 4, t: "Definirla y medirla", from: 9, to: 12 },
    { n: 5, t: "Salud, consulta y trabajo", from: 13, to: 14 },
    { n: 6, t: "Aprender emociones, y para qué", from: 15, to: 16 }
  ],
  units: []
};

// SAIMAP Psicología · Emocional · Unidades 01–04
window.COURSE.units.push(
{ n: 1, t: "Un nombre para dos ideas", cap: 1, pir: "media", mods: [
  { t: "Capacidad o forma de ser",
    tip: "«Inteligencia emocional» (IE) nombra dos cosas. Como capacidad, es lo que alguien sabe hacer con la información emocional y se mide con problemas. Como rasgo, es cómo dice alguien que es y se mide preguntando. Ante cualquier afirmación sobre la IE hay que averiguar de cuál se habla y cómo se midió.",
    v: [
      "IE capacidad=Lo que alguien sabe hacer con la información emocional",
      "IE rasgo=Cómo dice alguien que es y que suele sentirse",
      "Modelo mixto=Propuesta que junta habilidades y rasgos en una misma lista",
      "Cuatro ramas=Percibir emociones, aprovecharlas para pensar, comprenderlas y regularlas",
      "Empatía=Compartir o comprender lo que siente otra persona",
      "Habilidades sociales=Conductas eficaces en el trato, como pedir algo o decir que no",
      "Educación emocional=Proceso que enseña a tratar con lo que se siente",
      "Brackett et al. (2006)=Hallaron poca relación entre la IE atribuida y la mostrada en una prueba"
    ],
    g: [
      "En la IE como ___, unas respuestas son mejores que otras.|capacidad|rasgo|autoimagen",
      "La inteligencia social es más ___ que la IE, porque abarca intenciones, normas y papeles.|amplia|precisa|estable",
      "En la definición de 1990, las emociones sirven también para motivarse, planificar y ___.|lograr objetivos|evitar conflictos|ganar autoestima",
      "Por su contenido y su forma de medirse, la IE rasgo se parece a la ___.|personalidad|inteligencia|motivación",
      "Las habilidades sociales pueden apoyarse en la IE o aprenderse como ___.|técnica|rasgo|emoción"
    ],
    tf: [
      "La empatía se considera una parte de la IE o una consecuencia de ella, según el modelo que se siga.|V",
      "La educación emocional es una variable psicológica que se mide con un test.|F|Es una intervención. La variable psicológica que se intenta medir o mejorar es la IE.",
      "Una persona puede notar enseguida que un amigo está dolido y no saber qué decirle.|V",
      "En la IE como rasgo, se da por correcta la respuesta que elige la mayoría.|F|El rasgo no tiene respuestas correctas: se pregunta a la persona cómo es."
    ],
    q: [
      "Amparo se pone un diez en comprender a los demás y falla casi todos los problemas sobre lo que sienten otras personas. ¿Qué perfil muestra?|Rasgo alto y capacidad baja|Rasgo bajo y capacidad alta|Rasgo alto y capacidad alta|La nota que se pone informa del rasgo, y los problemas, de la capacidad. Es habitual que vayan por separado.",
      "Un camarero borda su guion de atención y no advierte que un cliente está abatido. ¿Qué le ha fallado?|La percepción emocional|La habilidad social|La educación emocional|Domina las conductas de trato que pide su trabajo. Lo que no ha hecho es captar la emoción del cliente.",
      "Un titular dice que «la IE mejora la convivencia». ¿Qué conviene averiguar antes de nada?|De qué IE habla y cómo se midió|Qué autor usó antes el término|Cuántos lectores tiene el estudio|El mismo nombre cubre una capacidad y un rasgo, que se miden de forma distinta y se relacionan poco.",
      "¿Qué comparten las propuestas de Salovey y Mayer de 1990 y de 1997?|Ven la IE como algo que se hace mejor o peor|Ordenan la IE en las mismas cuatro capacidades|Equiparan la IE a la imagen que uno tiene de sí|Las cuatro capacidades se ordenaron en 1997. La imagen de uno mismo corresponde a la IE rasgo."
    ],
    inc: [
      "Sobre la IE tal como se definió en 1990|Incluye el optimismo y la autoestima|Incluye valorar las emociones ajenas|Incluye regular las emociones propias|El optimismo, la sociabilidad o la autoestima se mezclaron con el término después."
    ],
    seq: [],
    cls: [
      "Uso de la IE que refleja cada tarea|Capacidad: decir qué siente un rostro de una foto; elegir qué calmaría a un personaje|Rasgo: describirse como optimista; ponerse nota en empatía"
    ] },
  { t: "Los que abrieron camino",
    tip: "Antes de 1990 ya se había propuesto que hay más de una manera de ser inteligente. Thorndike habló de inteligencia social, Wechsler insistió en los factores no intelectivos, Gardner distinguió la interpersonal y la intrapersonal, y Sternberg propuso la práctica. El término también circulaba, pero una etiqueta no es todavía un concepto científico.",
    v: [
      "Inteligencia social=Tercer uso de la inteligencia en Thorndike: comprender y tratar bien a los demás",
      "Factores no intelectivos=Motivación, perseverancia y afecto, en los que insistió Wechsler",
      "Inteligencia interpersonal=Entender los deseos, las intenciones y el humor de otras personas",
      "Inteligencia intrapersonal=Conocerse por dentro y usarlo para orientar la propia conducta",
      "Teoría triárquica=Propuesta de Sternberg con tres vertientes",
      "Inteligencia práctica=Vertiente que se ocupa de los problemas de la vida diaria",
      "Michael Beldoch (1964)=Estudió la sensibilidad a la expresión de emociones",
      "Wayne Payne (1985)=Usó el término «inteligencia emocional» en una tesis doctoral"
    ],
    g: [
      "Thorndike distinguió entre manejar ideas, manejar ___ y manejar personas.|objetos|números|palabras",
      "La inteligencia social era difícil de medir sin volver a medir la capacidad ___.|verbal|espacial|motora",
      "En 1966, Leuner empleó el término en un artículo en ___.|alemán|francés|inglés",
      "Las pruebas de capacidades distintas suelen ___ entre sí, algo que encaja mal con inteligencias separadas.|correlacionar|discrepar|anularse",
      "Según Wechsler, un test de capacidad deja fuera parte de lo que ayuda a ___.|desenvolverse bien|razonar deprisa|hablar con precisión"
    ],
    tf: [
      "La idea de que comprender a las personas es una forma de inteligencia es anterior a Gardner.|V",
      "La inteligencia práctica de Sternberg se centraba en las emociones.|F|Trataba de los problemas cotidianos. Ensanchó la conversación, pero no se ocupaba de emociones.",
      "Los trabajos que usaron el término antes de 1990 abrieron una línea de investigación continuada.|F|Ninguno lo hizo. La expresión apareció, se leyó poco y quedó en las bibliotecas.",
      "Gardner defendió varias inteligencias relativamente independientes.|V"
    ],
    q: [
      "Rosalía sabe qué situaciones la alteran y organiza la semana teniéndolo en cuenta. ¿Qué inteligencia refleja mejor?|La intrapersonal|La interpersonal|La social|Se conoce y usa ese conocimiento para guiarse. Las otras dos se refieren a comprender a los demás.",
      "¿Qué valoración de la teoría de Gardner es más ajustada?|Inspiró el campo con un apoyo empírico débil|Quedó demostrada y tuvo escasa influencia|Se abandonó antes de llegar a ser conocida|Haber inspirado un campo y haber quedado demostrada son dos méritos distintos.",
      "¿Por qué la aportación de Wechsler no equivale todavía a una IE?|Señala un hueco sin definir esa inteligencia|Niega que el afecto influya en la conducta|Reduce la inteligencia al trato con personas|Avisó de que los tests no lo recogían todo. No llegó a proponer una inteligencia de las emociones.",
      "Un divulgador sostiene que Payne fundó el campo porque usó el término en 1985. ¿Qué distinción olvida?|La que hay entre etiqueta y concepto|La que hay entre teoría y tecnología|La que hay entre rasgo y conducta|Usar una palabra no basta. Falta definirla, conectarla con datos y proponer cómo estudiarla."
    ],
    inc: [
      "Sobre los precursores de la IE|Sternberg propuso las inteligencias múltiples|Thorndike escribió sobre tres usos de la inteligencia|Wechsler fue autor de escalas de inteligencia|Las inteligencias múltiples son de Gardner (1983). Sternberg propuso la teoría triárquica."
    ],
    seq: [
      "Precursores, del más antiguo al más reciente|Thorndike y la inteligencia social>Beldoch usa el término>Leuner usa el término>Gardner y las inteligencias múltiples>Tesis de Payne"
    ],
    cls: [
      "Autor de cada propuesta|Thorndike: inteligencia social; manejar ideas|Gardner: inteligencia interpersonal; inteligencia intrapersonal|Sternberg: vertiente analítica; vertiente creativa; vertiente práctica"
    ] },
  { t: "1990 y 1995: el artículo y el superventas",
    tip: "Salovey y Mayer formularon el concepto en un artículo académico de 1990: las emociones contienen información y se puede razonar con ella. Goleman lo hizo famoso con su libro de 1995, en el que citó a los autores y amplió mucho el contenido. La fama trajo recursos y también promesas que se adelantaron a los datos.",
    v: [
      "Peter Salovey=Psicólogo de Yale, coautor del artículo de 1990",
      "John Mayer=Psicólogo de New Hampshire, coautor del artículo de 1990",
      "Daniel Goleman=Psicólogo y periodista científico que hizo famosa la IE",
      "Imagination, Cognition and Personality=Revista que publicó el artículo fundacional de la IE",
      "The Bell Curve=Libro de 1994 que reavivó la discusión sobre el CI y la desigualdad",
      "Ignorar un enfado=Perder el dato de que algo se ha vivido como injusto",
      "Obedecer un enfado sin más=Usar mal la información que aporta la emoción",
      "Utilidad aparente=Dar vocabulario a lo que ya preocupaba a docentes y empresas"
    ],
    g: [
      "El artículo de 1990 reunía trabajos dispersos sobre expresión, empatía y ___.|regulación|liderazgo|memoria",
      "Al emplear el término, Goleman ___ a Salovey y Mayer.|citó|omitió|refutó",
      "El mensaje de Goleman resultaba alentador porque decía que lo decisivo se puede ___.|aprender|heredar|medir",
      "Goleman relacionó la IE con la escuela, la pareja y la ___.|empresa|política|justicia",
      "El artículo de 1990 tenía el tono de una ___.|propuesta por comprobar|promesa de mejora|verdad demostrada"
    ],
    tf: [
      "Las razones que se dan del éxito del libro de 1995 no proceden de ningún experimento.|V",
      "El artículo de 1990 tuvo un eco inmediato entre el público general.|F|Interesó a los especialistas. Fuera de ese círculo, casi nadie lo conoció hasta el libro de 1995.",
      "Muchas personas conocieron la IE por su versión más amplia y menos comprobada.|V",
      "La perseverancia y el entusiasmo formaban parte de la IE en el artículo de 1990.|F|Los añadió Goleman (1995). El artículo hablaba de habilidades para tratar con emociones."
    ],
    q: [
      "Fausto llama IE a ser constante y tener don de gentes. Su compañera Inma, a reconocer una emoción y su causa. ¿Qué les ocurre?|Dan dos significados al mismo término|Confunden la IE con el cociente intelectual|Citan dos artículos de los mismos autores|Fausto usa la versión amplia que difundió Goleman, e Inma, la de la capacidad.",
      "Jimena recibe un correo que la enfurece. ¿Qué haría con su enfado según la tesis de 1990?|Examinarlo como un dato|Apartarlo para pensar en frío|Seguirlo como guía segura|Las emociones contienen información. Ignorarla es perder el dato, y obedecerla sin más, usarlo mal.",
      "¿Cómo pudo favorecer The Bell Curve al libro de Goleman?|Predispuso a leer algo que restara peso al CI|Difundió el término «inteligencia emocional»|Aportó datos sobre la eficacia de los cursos|Es una explicación razonable, no probada: la discusión sobre el CI y la desigualdad estaba reciente.",
      "¿Qué consecuencia tuvo la fama de la IE para su medida?|Pruebas muy distintas usaron la misma etiqueta|Los cuestionarios quedaron fuera de uso|Los investigadores pactaron una definición|Unos construyeron pruebas de capacidad y otros, cuestionarios que incluían hasta la felicidad."
    ],
    inc: [
      "Sobre la aportación de Goleman|Formuló el concepto científico de la IE|Escribió para lectores en general|Mezcló la vida diaria con hallazgos sobre el cerebro|El concepto científico es de Salovey y Mayer (1990). Goleman lo difundió y lo amplió."
    ],
    seq: [],
    cls: [
      "A qué texto corresponde cada rasgo|Artículo de 1990: revista académica; dirigido a investigadores; solo habilidades|Libro de 1995: divulgación; dirigido al público general; también rasgos de carácter"
    ] },
  { t: "Tres décadas en cuatro pasos",
    tip: "La historia del campo suele contarse en cuatro pasos: modelos, instrumentos, relaciones e intervención. Es un esquema didáctico, sin fechas acordadas y con pasos que se solapan. Hay miles de publicaciones, pero el respaldo depende de qué midió cada estudio, en quién y con qué comparación.",
    v: [
      "Paso de los modelos=Se pregunta qué es la IE",
      "Paso de los instrumentos=Se pregunta cómo se mide la IE",
      "Paso de las relaciones=Se pregunta con qué se asocia la IE",
      "Paso de la intervención=Se pregunta si la IE se puede mejorar",
      "Metaanálisis=Combina los resultados numéricos de muchas investigaciones",
      "EQ-i=Inventario de Bar-On, representante de los modelos mixtos",
      "Petrides y Furnham (2001)=Dieron nombre a la IE rasgo",
      "MSCEIT 2=Versión de 2025, con 83 ítems y una muestra normativa de 3.000 personas"
    ],
    g: [
      "El MSCEIT plantea ___ a la persona, como un test de inteligencia.|tareas|opiniones|entrevistas",
      "La mayoría de los estudios que relacionan la IE con otras variables son ___.|correlacionales|experimentales|longitudinales",
      "El cuestionario ___ se publicó en 1995, antes que varios de los modelos más citados.|TMMS|EQ-i|MSCEIT",
      "En la revisión de 2016, la IE quedó junto a la inteligencia personal y la ___.|social|práctica|verbal",
      "Un metaanálisis permite calcular un valor ___.|medio|máximo|definitivo"
    ],
    tf: [
      "El modelo de cuatro ramas y el EQ-i aparecieron el mismo año.|V",
      "Que hoy se publiquen modelos e instrumentos nuevos contradice el esquema de los cuatro pasos.|F|Los pasos se solapan. Es un esquema didáctico y no una sucesión de etapas cerradas.",
      "El MSCEIT 2 necesita todavía estudios independientes de sus autores.|V",
      "Los miles de publicaciones sobre la IE demuestran que está bien respaldada.|F|Prueban que el tema interesa. El respaldo depende de qué se midió, en quién y con qué comparación."
    ],
    q: [
      "Un estudio mide la IE y las notas de 300 alumnos y ve que varían juntas. ¿Qué permite afirmar?|Que las dos variables se asocian|Que la IE influye en las notas|Que las notas influyen en la IE|Un dato correlacional no aclara cuál influye en cuál, ni descarta que intervenga otra variable.",
      "Berta imparte un curso sobre emociones y compara a sus alumnos antes y después. ¿Qué le falta para valorar el efecto?|Un grupo sin el curso|Una muestra normativa|Un modelo de la IE rasgo|Sin comparación no se sabe si el cambio se debe al curso o habría ocurrido igual.",
      "Cien estudios preguntan a cada persona por su IE y por su felicidad. ¿Qué cautela merece el conjunto?|Puede repetir un mismo punto débil|Puede reunir demasiados participantes|Puede medir la IE solo como capacidad|En todos responde la misma persona a las dos cosas. Sumar trabajos no corrige ese problema.",
      "¿En qué paso encaja un trabajo que discute si la IE pertenece a la personalidad?|Modelos|Instrumentos|Relaciones|Es una pregunta sobre qué es la IE, como la que plantearon Petrides y Furnham."
    ],
    inc: [
      "Sobre la cronología de los instrumentos|El MSCEIT apareció antes que el EQ-i|El TMMS es anterior a la IE rasgo|El MSCEIT 2 es posterior a la revisión del modelo|El EQ-i es de 1997, y el MSCEIT, de 2002."
    ],
    seq: [
      "Hitos posteriores al libro de Goleman|Modelo de cuatro ramas>IE rasgo>MSCEIT>Revisión del modelo de cuatro ramas>MSCEIT 2"
    ],
    cls: [
      "Paso al que pertenece cada ejemplo|Instrumentos: TMMS; MSCEIT; EQ-i|Relaciones: estudios sobre IE y salud; estudios sobre IE y trabajo|Intervención: programas escolares; cursos para adultos"
    ] }
] },
{ n: 2, t: "Lo que se prometió de más", cap: 1, pir: "media", mods: [
  { t: "¿Merece llamarse inteligencia?",
    tip: "Locke (2005) considera inválido el concepto: sería la inteligencia de siempre aplicada a las emociones, definida con demasiada amplitud. Mayer y sus colaboradores proponen tres criterios: conceptual, correlacional y evolutivo. La IE capacidad los cumple de forma razonable, con dudas sobre cómo se decide el acierto. La IE rasgo no pretende cumplirlos.",
    v: [
      "Criterio conceptual=Consistir en resolver problemas con soluciones mejores y peores",
      "Criterio correlacional=Relacionarse con otras inteligencias sin ser idéntica a ellas",
      "Criterio evolutivo=Desarrollarse con la edad y la experiencia",
      "Edwin Locke (2005)=Autor de la objeción más radical: el concepto es inválido",
      "Inteligencia general (g)=Lo que comparten las distintas pruebas de capacidad intelectual",
      "Aptitud amplia=Nivel en que se sitúan el razonamiento fluido o el conocimiento adquirido",
      "Puntuación por consenso=Da por buena la respuesta de la mayoría",
      "Roberts et al. (2001)=Compararon dos formas de decidir el acierto en 704 personas"
    ],
    g: [
      "En MacCann et al. (2014), la relación de la IE con g fue de ___.|,80|,28|,24",
      "Para Locke, la IE sería la inteligencia de siempre aplicada a ___.|las emociones|las relaciones|los hábitos",
      "Si una prueba de IE coincidiera por completo con las de otras inteligencias, ___.|sobraría|mejoraría|convencería",
      "Además de la mayoría, las primeras pruebas tomaron como árbitros a ___.|los expertos|los docentes|los familiares",
      "Los defensores de la IE rasgo la sitúan en ___.|la personalidad|la inteligencia|la motivación"
    ],
    tf: [
      "Que la IE guarde relación con el vocabulario va a favor de llamarla inteligencia.|V",
      "MacCann et al. (2014) situaron la IE al mismo nivel que la inteligencia general.|F|La IE encajó como una aptitud amplia más, por debajo de la inteligencia general.",
      "El criterio evolutivo exige que la IE sea estable desde la infancia.|F|Exige que se desarrolle con la edad y la experiencia.",
      "La crítica de que la IE se ha definido con excesiva amplitud sigue teniendo fuerza.|V"
    ],
    q: [
      "Tras leer un cuestionario que pregunta por el optimismo, Saúl concluye que «eso no es una inteligencia». ¿Cómo se valora su juicio?|Acierta con esa medida|Acierta con toda medida de IE|Se equivoca con esa medida|Un cuestionario así recoge un rasgo. Ante una prueba con problemas, la frase sería discutible.",
      "Una persona puntúa alto si deciden los expertos y bajo si decide la mayoría. ¿Dónde está el problema?|En la medida|En la persona|En su desarrollo|La puntuación cambia con el árbitro. Es la dificultad que mostraron Roberts et al. (2001).",
      "¿Cómo usaría un partidario de Locke los datos de MacCann et al. (2014)?|Diría que queda poco de emocional tras contar con g|Diría que la IE no guarda relación alguna con g|Diría que la IE pertenece a la personalidad|Un vínculo tan fuerte apoya que sea una inteligencia, pero también deja poco margen propio.",
      "Un equipo compara cómo resuelven problemas emocionales niños de 6, 9 y 12 años. ¿Qué criterio examina?|El evolutivo|El correlacional|El conceptual|Mira si el rendimiento cambia con la edad. El correlacional compararía la IE con otras aptitudes."
    ],
    inc: [
      "Sobre la objeción de Locke (2005)|Propone medir la IE con cuestionarios|Rechaza una inteligencia para cada asunto|Critica que la definición abarque casi todo|Locke no pide otra forma de medir: considera que el propio concepto es inválido."
    ],
    seq: [],
    cls: [
      "Criterio que se pone a prueba|Conceptual: ver si hay respuestas mejores y peores; ver si se puede fallar un problema|Correlacional: comparar la IE con el vocabulario; comparar la IE con el razonamiento|Evolutivo: comparar edades; estudiar el papel de la experiencia"
    ] },
  { t: "Demasiadas cosas bajo una etiqueta",
    tip: "Bajo el nombre de IE se reunieron capacidad, rasgos y listas mixtas. La falacia jingle iguala cosas distintas que se llaman igual, y la jangle separa cosas iguales que se llaman distinto. La IE medida preguntando se solapa mucho con el factor general de personalidad, y la medida con problemas, poco. Por eso conviene rotular siempre de qué IE se habla.",
    v: [
      "Falacia jingle=Creer que dos cosas son iguales porque comparten nombre",
      "Falacia jangle=Creer que dos cosas son distintas porque no se llaman igual",
      "Factor general de personalidad=Dimensión que resume lo común a los rasgos socialmente deseables",
      "Mayer et al. (2008)=Pidieron separar la capacidad de una mezcla de rasgos agradables",
      "Davies et al. (1998)=Examinaron los primeros instrumentos de IE en 530 personas",
      "Van der Linden (2017)=Trabajo que comparó IE y personalidad con 142 fuentes",
      "Prueba poco fiable=La que da puntuaciones demasiado inestables",
      "Correlación (r)=Grado en que dos variables varían juntas"
    ],
    g: [
      "La IE capacidad y el factor general de personalidad se relacionan en torno a ___.|,28|,85|,50",
      "En Davies et al. (1998) solo se sostenía un factor relacionado con ___ emociones.|percibir|regular|comprender",
      "Como orientación, una correlación de ,30 se considera ___.|media|pequeña|grande",
      "La postura de aceptar varios enfoques de la IE exige ___.|rotularlos bien|puntuarlos igual|reunirlos en uno",
      "La crítica de la mezcla acierta sobre todo con los modelos ___.|mixtos|de capacidad|de rasgo"
    ],
    tf: [
      "Que la empatía y la felicidad sean deseables justifica incluirlas en un mismo concepto.|F|Ser deseables no las convierte en partes de una misma cosa.",
      "Los resultados de Davies et al. (1998) describen los instrumentos de su época.|V",
      "Una correlación con signo negativo indica que no hay relación.|F|Indica que una variable baja cuando la otra sube. La falta de relación sería 0.",
      "Los propios creadores del concepto denunciaron que se reuniera demasiado bajo su nombre.|V"
    ],
    q: [
      "Una revisión promedia pruebas con problemas y cuestionarios porque en todos pone «IE». ¿En qué error cae?|La falacia jingle|La falacia jangle|La causalidad inversa|Trata como iguales dos cosas distintas que comparten nombre. La jangle sería el error contrario.",
      "¿Qué inconveniente tiene quedarse solo con la IE como capacidad?|Deja fuera la conducta habitual|Mantiene varios significados|Obliga a usar listas mixtas|Gana en precisión, pero descarta los estudios de rasgo y lo que la persona suele hacer.",
      "¿Qué responde la lectura favorable ante el solapamiento de la IE rasgo con la personalidad?|Que nadie prometió que fueran ajenas|Que el dato se debe a un error de cálculo|Que la personalidad depende de la IE|Defiende que agrupar las facetas emocionales de la personalidad es útil, aunque no sean nuevas.",
      "Eladio repite una prueba a los pocos días y, sin motivo aparente, sus resultados son muy dispares. ¿Qué falla?|La fiabilidad|La correlación|El consenso|Una prueba fiable da puntuaciones estables. Era un problema de las primeras pruebas con problemas."
    ],
    inc: [
      "Sobre la postura de rechazar el concepto de IE|Permite entender lo ya publicado|Evita la confusión de significados|Descarta también lo que funciona|Para entender lo publicado conviene aceptar varios enfoques, bien rotulados."
    ],
    seq: [],
    cls: [
      "Qué hay dentro de la caja de la IE|Razonar con emociones: percibir una emoción; comprender qué la causa|Rasgos agradables: optimismo; autoestima; felicidad"
    ] },
  { t: "La cuenta del 80 %",
    tip: "La frase «el 80 % del éxito es inteligencia emocional» es una resta mal interpretada. Que el CI explique un 20 % de las diferencias deja el resto sin explicar por el CI, y no se lo asigna a la IE. En las notas, la IE añade entre un 0,7 % y un 2,3 % de varianza tras descontar la inteligencia y la personalidad.",
    v: [
      "Varianza explicada=Parte de las diferencias entre personas que otra variable ayuda a prever",
      "Varianza añadida=Lo que aporta una variable tras descontar las demás",
      "Falacia del 80 %=Atribuir a la IE todo lo que el CI deja sin explicar",
      "Otras fuerzas=Expresión de Goleman para lo que no aportaba el CI",
      "Cociente emocional=Puntuación que, según una afirmación sin apoyo, reemplazaría al CI",
      "Responsabilidad=Rasgo de quien es ordenado y constante",
      "MacCann et al. (2020)=Metaanálisis sobre IE y notas con 42.529 estudiantes",
      "Éxito en la vida=Variable poco clara: puede ser ingresos, salud o tiempo libre"
    ],
    g: [
      "Según Goleman (1995), el CI aportaba, ___, alrededor de un 20 % a los factores del éxito.|como mucho|como mínimo|con exactitud",
      "Medida como capacidad, la IE añadía un ___ de varianza a las notas.|1,7 %|17 %|20 %",
      "Entre los predictores de las notas, la IE quedó en ___ lugar.|tercer|primer|segundo",
      "Aunque el 20 % fuera exacto, el resto quedaría sin explicar por ___.|el CI|la IE|la suerte",
      "La frase sobre las competencias de los mejores directivos se refiere a un grupo ya ___.|seleccionado|entrenado|jubilado"
    ],
    tf: [
      "El peso del CI cambia según lo que se entienda por éxito.|V",
      "Si el CI explica un 20 % de las diferencias, cada persona debe a su CI una quinta parte de su carrera.|F|Un porcentaje de varianza se refiere a un grupo. No se puede aplicar a una persona.",
      "Lo que el CI deja sin explicar puede incluir la familia, la salud y la suerte.|V",
      "Goleman escribió que la IE explica el 80 % del éxito.|F|Habló de «otras fuerzas» y ha desmentido la lectura popular."
    ],
    q: [
      "«El riego explica el 30 % de la cosecha, luego el abono explica el 70 %». ¿Qué falla en la frase?|Asigna a una variable todo lo no explicado|Aplica a una sola planta un dato de grupo|Toma una correlación por un porcentaje|Faltan el suelo, las plagas o el clima. Es el mismo error que sostiene la cuenta del 80 %.",
      "A Gregorio lo despiden al cerrar la fábrica, y en un curso oye que el 80 % depende de sus emociones. ¿Qué riesgo tiene el mensaje?|Que se culpe de algo ajeno a él|Que confíe demasiado en su CI|Que atribuya todo a la suerte|La cifra carece de base y desvía la mirada de la causa real, que fue el cierre.",
      "En MacCann et al. (2020), ¿con qué medida añadía la IE más varianza a las notas?|Con cuestionarios mixtos|Con pruebas de capacidad|Con autoevaluaciones de IE|Añadía un 2,3 % con cuestionarios mixtos, un 1,7 % como capacidad y un 0,7 % autoevaluada.",
      "¿Qué dato contradice que el cociente emocional pueda sustituir al intelectual?|La inteligencia predice mejor las notas|La IE no tiene relación con las notas|El CI explica por entero las notas|La IE quedó por detrás de la inteligencia y de la responsabilidad, aunque algo añadía."
    ],
    inc: [
      "Sobre la aportación de la IE a las notas según MacCann et al. (2020)|Desaparecía al descontar la personalidad|Cambiaba según la forma de medir la IE|Se calculó a partir de 158 trabajos|Era pequeña, pero se mantenía al descontar la inteligencia y los cinco grandes rasgos."
    ],
    seq: [],
    cls: [
      "Lectura de «el CI explica un 20 %»|Correcta: ayuda a prever parte de las diferencias; se refiere a un grupo|Incorrecta: el resto pertenece a la IE; cada cual debe un 20 % a su CI"
    ] },
  { t: "Qué queda en pie",
    tip: "Queda un resultado modesto y bastante estable: Gong y Jiao (2019) hallaron una relación media de ,24 entre la IE y los resultados estudiados, en torno a un 6 % de varianza compartida. La IE se asocia al bienestar, y las puntuaciones mejoran de forma moderada con entrenamiento. El balance evita tanto el entusiasmo como el desprecio.",
    v: [
      "Metametaanálisis=Estudio que combina metaanálisis ya publicados",
      "Gong y Jiao (2019)=Reunieron nueve metaanálisis con 102.579 participantes",
      "Sánchez-Álvarez et al. (2016)=Resumieron 25 estudios sobre IE y bienestar",
      "Hodzic et al. (2018)=Referencia sobre el efecto del entrenamiento en las puntuaciones",
      "Joseph et al. (2015)=Referencia sobre la IE mixta y el desempeño laboral",
      "Varianza compartida=Se obtiene al elevar al cuadrado la correlación",
      "Entusiasmo=Postura que presenta la IE como remedio para casi todo",
      "Desprecio=Postura que descarta la IE entera porque se ha abusado de ella"
    ],
    g: [
      "Una correlación de ,40 equivale a un ___ de varianza compartida.|16 %|40 %|4 %",
      "La relación entre IE y bienestar era más alta con ___.|cuestionarios mixtos|pruebas con problemas|observadores externos",
      "Según Gong y Jiao, los primeros trabajos con medidas mixtas ___ los efectos.|exageraron|ocultaron|invirtieron",
      "La crítica de que la IE no se mide bien está ___, pero viva.|atenuada|refutada|olvidada",
      "La asociación de la IE con las notas y las relaciones personales es de tamaño ___.|pequeño o medio|medio o grande|casi nulo"
    ],
    tf: [
      "Una relación media de ,24 permite adivinar a qué alumno de una clase le irá bien.|F|Equivale a un 6 % de varianza compartida. Tiene interés en grupos grandes, no para acertar con uno.",
      "Falta saber mejor cuánto se nota el entrenamiento en la vida diaria.|V",
      "La IE mixta conserva su ventaja en el trabajo al tener en cuenta la personalidad y la inteligencia.|F|Esa ventaja desaparece al contar con esas y otras variables (Joseph et al., 2015).",
      "Hay diferencias medibles entre personas al resolver problemas emocionales.|V"
    ],
    q: [
      "Un folleto promete «triplicar las ventas con IE» y solo muestra testimonios. ¿Qué debería pedir Casilda?|Una evaluación publicada|Testimonios más recientes|Una lista de empresas clientes|Los testimonios no dicen qué se midió, con qué comparación ni de qué tamaño fue el efecto.",
      "En un estudio, cada empleado valora su propia IE y su propio rendimiento. ¿Qué pregunta saca a la luz el problema?|Quién valoró el resultado|De qué tamaño fue el efecto|Si se midió la inteligencia|La misma persona informa de las dos cosas. Una fuente distinta daría más garantías.",
      "De las críticas a la IE, ¿cuál se considera acertada del todo?|Que se ha vendido de más|Que no es una inteligencia|Que no se mide bien|Que no sea una inteligencia es discutible para la capacidad, y la crítica a la medida se ha atenuado.",
      "Un periodista lee una correlación de ,32 y escribe que la IE «explica el 32 % del bienestar». ¿Qué error comete?|Toma la correlación por un porcentaje|Mezcla la capacidad con el rasgo|Confunde un grupo con una persona|Hay que elevarla al cuadrado: sale en torno a un 10 %. Tampoco indica que la IE sea la causa."
    ],
    inc: [
      "Sobre la IE y el bienestar en Sánchez-Álvarez et al. (2016)|La relación se anulaba con pruebas de problemas|El resultado dependía de la forma de medir|Participaron más de 8.000 personas|Con problemas bajaba a ,22, sin anularse. Con cuestionarios mixtos subía a ,38."
    ],
    seq: [],
    cls: [
      "Afirmaciones sobre la IE|Con apoyo: se asocia al bienestar; las puntuaciones mejoran con entrenamiento|Sin apoyo: explica el 80 % del éxito; puede sustituir al CI"
    ] }
] },
{ n: 3, t: "De Darwin a la guardería", cap: 2, pir: "media", mods: [
  { t: "Emociones que ayudaban a sobrevivir",
    tip: "Darwin defendió la continuidad entre la expresión humana y la de otras especies. De ahí viene la pregunta clásica: para qué sirve cada emoción. Las funciones describen lo que una emoción suele aportar y no garantizan que acierte. La utilidad actual no prueba el origen, y un relato convincente no es una prueba.",
    v: [
      "Función adaptativa=Problema que una emoción ayuda a resolver",
      "Continuidad=Idea de Darwin que enlaza la expresión humana con la de otras especies",
      "Miedo=Emoción que protege al apartarnos de un posible daño",
      "Ira=Emoción que mueve a defenderse ante algo vivido como injusto",
      "Asco=Emoción que lleva a rechazar lo que puede contaminar",
      "Tristeza=Emoción que frena, pide apoyo y ayuda a recolocarse tras una pérdida",
      "Alegría=Emoción que une a la gente",
      "Sorpresa=Emoción que orienta la atención hacia lo inesperado"
    ],
    g: [
      "Darwin publicó su libro sobre la expresión de las emociones en ___.|1872|1920|1964",
      "Darwin reunió observaciones de bebés, de personas de lugares distintos y de animales ___.|domésticos|marinos|extintos",
      "Que un rasgo sea útil hoy no prueba que la evolución lo ___ para eso.|seleccionara|descartara|debilitara",
      "Las funciones adaptativas indican lo que una emoción ___ aportar.|suele|debe|logra",
      "Que manejar bien las emociones sirviera para atraer pareja es una ___.|conjetura|certeza|ley"
    ],
    tf: [
      "El asco puede actuar antes de que la persona razone sobre el peligro.|V",
      "Si dos especies comparten un gesto, sienten lo mismo.|F|Compartir un gesto no asegura que vivan lo mismo por dentro.",
      "Como las emociones evolucionaron, la IE es también una adaptación.|F|Lo primero no implica lo segundo. No hay prueba directa de que la IE se seleccionara.",
      "Tratar las emociones como simples averías del pensamiento es un error.|V"
    ],
    q: [
      "Ernesto retrasa una revisión médica necesaria por miedo al resultado. ¿Qué muestra su caso?|Que una emoción útil puede fallar|Que el miedo carece de función|Que el miedo es una avería|El miedo suele proteger, pero sus funciones no garantizan que acierte en cada situación.",
      "Una niña ve a su abuela apartar un guiso con una mueca y decide no probarlo. ¿Qué ilustra?|Que la emoción informa a quien la observa|Que la emoción se hereda de los abuelos|Que la emoción pide apoyo tras una pérdida|La mueca de asco avisa también a los demás. No hace falta que la niña pruebe el guiso.",
      "Un divulgador explica una conducta con una historia prehistórica muy creíble y sin datos. ¿Qué se le objeta?|Que un buen relato no es una prueba|Que las conductas no evolucionan|Que la historia resulta inverosímil|Casi cualquier conducta admite una historia ancestral verosímil. Hacen falta pruebas.",
      "Vemos el labio adelantado de un chimpancé y decimos «está enfadado». ¿Qué hemos hecho?|Una interpretación nuestra|Una observación directa|Una prueba de continuidad|Vemos el gesto. El paso a lo que siente el animal lo ponemos nosotros."
    ],
    inc: [
      "Sobre las funciones de las emociones|La tristeza dirige la atención a lo inesperado|El miedo aleja de un posible daño|La alegría favorece la unión con otros|Esa función es de la sorpresa. La tristeza frena, pide apoyo y ayuda tras una pérdida."
    ],
    seq: [],
    cls: [
      "Emoción que cumple su función en cada caso|Miedo: apartarse de un precipicio; alejarse de un incendio|Asco: apartar la leche agria; no tocar comida en mal estado|Tristeza: buscar consuelo tras una pérdida; recolocarse tras una despedida"
    ] },
  { t: "Sentir con los demás",
    tip: "Lo que llamamos empatía reúne tres procesos. En el contagio, el estado del otro se nos pega. En la preocupación empática, queremos aliviarlo. En la toma de perspectiva, comprendemos qué siente desde su situación. De Waal (2008) los ordenó en capas. La envidia o la gratitud muestran que cada emoción puede aportar algo y cobrarse un precio.",
    v: [
      "Contagio emocional=El estado de otro se nos pega sin necesidad de entender por qué",
      "Preocupación empática=Interés por el malestar ajeno, con deseo de aliviarlo",
      "Toma de perspectiva=Comprender qué siente o necesita otra persona desde su situación",
      "Modelo de capas=Ordena los procesos empáticos como unas muñecas rusas",
      "Arrepentimiento=Lleva a revisar una decisión, disculparse o reparar",
      "Nostalgia=Da sensación de continuidad con la propia historia",
      "Envidia=Señala lo que se desea y tiene otra persona",
      "Gratitud=Reconoce la ayuda recibida y refuerza el vínculo"
    ],
    g: [
      "El modelo de capas de la empatía lo propuso el ___ Frans de Waal.|primatólogo|neurólogo|pedagogo",
      "Las capas exteriores del modelo se ___ en las interiores.|apoyan|disuelven|convierten",
      "La nostalgia puede llevar a comparar el presente con un pasado ___.|idealizado|olvidado|desconocido",
      "Percibir y comprender lo ajeno es una parte de la IE, y manejar las emociones ___, otra.|propias|intensas|agradables",
      "Exigir gratitud puede servir para silenciar una ___ legítima.|queja|alegría|disculpa"
    ],
    tf: [
      "Quien se contagia demasiado del malestar ajeno puede acabar ayudando peor.|V",
      "Comprender muy bien a una persona asegura que se la trate bien.|F|Esa comprensión también puede utilizarse para hacerle daño.",
      "Para tomar la perspectiva de otro hace falta sentir lo mismo que él.|F|Se comprende su situación, que puede ser distinta de la propia, sin compartir su estado.",
      "El arrepentimiento puede quedarse en dar vueltas a lo que ya no tiene arreglo.|V"
    ],
    q: [
      "Lidia oye llorar a un desconocido en el tren y se le saltan las lágrimas sin saber qué le pasa. ¿Qué proceso muestra?|Contagio emocional|Preocupación empática|Toma de perspectiva|El estado del otro se le ha pegado sin entender el motivo ni tratar de aliviarlo.",
      "Un profesor sereno deduce que una alumna teme exponer porque acaba de llegar al centro. ¿Qué proceso muestra?|Toma de perspectiva|Preocupación empática|Contagio emocional|Comprende lo que siente ella desde su situación, y él no está asustado.",
      "Víctor pierde un premio frente a una colega, le escuece y le pide que le enseñe su técnica. ¿Qué ilustra?|Una envidia que empuja a mejorar|Un arrepentimiento que repara|Una gratitud que crea deuda|La misma emoción podría haberle llevado a restar mérito a su colega. Cuenta la dirección que toma.",
      "¿Por qué resulta poco útil dividir las emociones en buenas y malas?|Cada una puede aportar y también costar|Todas acaban siendo agradables con el tiempo|Ninguna influye en el trato con los demás|Hasta la gratitud, que tiene buena prensa, puede llevar a callar ante un trato injusto."
    ],
    inc: [
      "Sobre la preocupación empática|Consiste en sentir lo mismo que el otro|Incluye el deseo de aliviar al otro|Es algo más que contagiarse de su estado|Sentir lo mismo describe el contagio. Aquí importa cómo está el otro y se le quiere aliviar."
    ],
    seq: [
      "Capas de la empatía, del centro hacia fuera|Contagio emocional>Preocupación por el otro>Toma de perspectiva"
    ],
    cls: [
      "Lo que aporta y lo que cuesta una emoción|Aporta: pedir perdón por arrepentimiento; aprender del rival por envidia|Cuesta: sentirse en deuda por gratitud; intentar perjudicar al otro por envidia"
    ] },
  { t: "De la primera sonrisa a la adolescencia",
    tip: "La sonrisa social llega hacia los 2 meses, la referencia social hacia los 12, y las emociones autoconscientes entre los 2 y los 3 años, porque exigen cierta idea de uno mismo. La comprensión avanza de lo externo a lo mental y lo reflexivo. La corregulación deja paso, poco a poco y nunca del todo, a la autorregulación.",
    v: [
      "Sonrisa social=Gesto dirigido a las personas que aparece hacia los 2 meses",
      "Referencia social=Mirar la cara del cuidador para interpretar algo dudoso",
      "Emociones autoconscientes=Vergüenza, culpa y orgullo, que exigen cierta idea de uno mismo",
      "Periodo externo=Se reconocen expresiones y se relacionan con causas visibles",
      "Periodo mental=Se entiende que la emoción depende de deseos y creencias",
      "Periodo reflexivo=Se comprende que pensar de otro modo cambia lo que se siente",
      "Corregulación=Manejo de la emoción con la ayuda de otra persona",
      "Estudio transversal=Compara a personas distintas en un mismo momento"
    ],
    g: [
      "La referencia social surge en torno a los ___.|12 meses|2 meses|3 años",
      "Las emociones mixtas suelen entenderse entre los ___ años.|8 y los 11|3 y los 5|2 y los 3",
      "En Cabello et al. (2016), la puntuación en el MSCEIT según la edad dibujaba una ___.|U invertida|línea recta|curva en U",
      "Vaish et al. (2008) describieron en los niños pequeños un sesgo de ___.|negatividad|optimismo|memoria",
      "En Khan et al. (2021), la puntuación total de IE rasgo ___ entre los universitarios.|no varió|bajó|subió"
    ],
    tf: [
      "La vergüenza y la culpa aparecen ya en el primer año de vida.|F|Requieren conciencia de uno mismo y llegan entre los 2 y los 3 años.",
      "Los adultos también recurren a otras personas para calmarse.|V",
      "Khan et al. (2021) demostraron que los móviles redujeron el autocontrol de los universitarios.|F|El autocontrol declarado bajó, pero ese trabajo no permite afirmar que la causa sean los móviles.",
      "En Cabello et al. (2016), la comprensión emocional no siguió la misma curva que el resto.|V"
    ],
    q: [
      "Un niño explica: «Mi prima está contenta porque cree que hoy hay fiesta, pero no la hay». ¿Qué periodo de comprensión refleja?|El mental|El externo|El reflexivo|Entiende que la emoción depende de lo que ella cree, y no solo de una causa visible.",
      "Un padre mece a su hija, le habla bajito y retira el juguete que la asusta. ¿Qué proceso ilustra?|Corregulación|Autorregulación|Referencia social|El adulto hace parte del trabajo de regular. La niña irá asumiéndolo con los años.",
      "Un hombre de 45 años lee a Cabello et al. (2016) y concluye que su IE bajará. ¿Qué falla?|El estudio comparó a personas distintas|El estudio midió la IE como rasgo|El estudio tenía una muestra pequeña|Es un diseño transversal: no separa edad y generación ni predice cómo cambiará alguien concreto.",
      "¿Qué caracteriza la vida emocional en la adolescencia?|Más intensidad y más peso de los iguales|Más calma y más peso de los padres|Más corregulación y menos comprensión|Las emociones se viven con más intensidad, y los iguales ganan importancia."
    ],
    inc: [
      "Sobre el estudio de Khan et al. (2021)|Midió la IE con problemas emocionales|Reunió respuestas de distintos años|Halló un descenso en la emocionalidad|Los universitarios respondieron a un cuestionario de IE rasgo."
    ],
    seq: [
      "Hitos del desarrollo emocional|Sonrisa social>Referencia social>Emociones autoconscientes>Comprensión de causas visibles>Comprensión de emociones mixtas"
    ],
    cls: [
      "Periodo de comprensión según Pons et al. (2004)|Externo: reconocer una cara triste; saber que llora por un juguete roto|Mental: saber que alguien oculta su enfado; ver que la emoción depende de un deseo|Reflexivo: aceptar dos emociones a la vez; ver que otro pensamiento cambia la emoción"
    ] },
  { t: "Lo que se aprende en casa",
    tip: "La socialización emocional pasa por cómo se reacciona a la emoción del niño, cómo se habla de emociones y cuáles se expresan en casa. Entrenar la emoción consiste en reconocerla y nombrarla, con límites a la conducta. Muchos estudios son correlacionales, y la influencia va en los dos sentidos. La heredabilidad describe diferencias en una población, no a una persona.",
    v: [
      "Socialización emocional=Aprender con otros a expresar, entender y manejar lo que se siente",
      "Eisenberg et al. (1998)=Describieron tres vías de influencia dentro de la familia",
      "Entrenar la emoción=Advertirla, nombrarla y limitar la conducta si hace falta",
      "Descartar la emoción=Transmitir al niño que lo que siente no cuenta",
      "Castigar la emoción=Transmitir al niño que sentirla está mal",
      "Vygotsky=Destacó las capacidades que aparecen primero en el trato con otros",
      "Heredabilidad=Parte de las diferencias de una población asociada a los genes",
      "Vernon et al. (2008)=Compararon gemelos idénticos y mellizos en IE"
    ],
    g: [
      "La idea de entrenar la emoción fue propuesta por ___ y sus colaboradores.|Gottman|Eisenberg|Vernon",
      "La heredabilidad de la IE rasgo se estimó en torno al ___.|42 %|58 %|80 %",
      "Los mellizos comparten, de media, ___ de lo que varía entre personas.|la mitad|un cuarto|casi todo",
      "Entrenar supone tomar la emoción del niño como una ocasión para ___.|acercarse|corregirlo|distraerlo",
      "Para Vygotsky, la herramienta principal de ese aprendizaje con otros es ___.|el lenguaje|el castigo|la herencia"
    ],
    tf: [
      "Un niño que se altera con facilidad también cambia la forma de responder de sus cuidadores.|V",
      "Vygotsky formuló la primera teoría de la IE.|F|No formuló ninguna. Su obra ayuda a entender que muchas capacidades nacen en el trato con otros.",
      "Aceptar el enfado de un niño impide poner límites a su conducta.|F|Es compatible: la emoción cabe y la conducta tiene límites.",
      "Preguntar a un niño qué causó su enfado es una vía de socialización emocional.|V"
    ],
    q: [
      "Mateo llora porque se cancela la excursión, y su tío le dice: «Bah, qué tontería, ya habrá otra». ¿Qué actitud muestra?|Descartar la emoción|Castigar la emoción|Entrenar la emoción|Le da a entender que lo que siente no cuenta. Castigar sería amenazarlo por llorar.",
      "Una pareja discute, se calma y se reconcilia ante su hija, sin comentarle nada. ¿Qué vía de aprendizaje actúa?|Las emociones que se expresan en casa|La conversación sobre las emociones|La reacción a la emoción de la hija|Los adultos hacen de modelo aunque no lo pretendan.",
      "Un estudio correlacional halla que los hijos de padres que consuelan se calman mejor. ¿Qué lectura es prudente?|No se sabe qué influye en qué|El consuelo es la causa de esa calma|Los genes explican toda la relación|La influencia puede ir en los dos sentidos: también es más fácil consolar a quien se calma pronto.",
      "¿Qué se deduce de la heredabilidad de la IE rasgo sobre la posibilidad de aprender?|Que no queda descartada|Que se limita a la infancia|Que depende solo de la madre|La cifra describe diferencias entre personas de una población. No indica que no se pueda aprender."
    ],
    inc: [
      "Sobre el estudio de gemelos de Vernon et al. (2008)|Su cifra vale también para la IE capacidad|Empleó un cuestionario de IE rasgo|Su lógica parte del mayor parecido entre idénticos|Se obtuvo preguntando, así que no puede trasladarse sin más a la capacidad medida con problemas."
    ],
    seq: [],
    cls: [
      "Actitud que refleja cada frase|Descartar: «no es para tanto»; «si no ha pasado nada»|Castigar: «si lloras, nos vamos»; «como sigas así, a tu cuarto»|Entrenar: «te hacía mucha ilusión, ¿verdad?»; «estás enfadado, y aun así no se pega»"
    ] }
] },
{ n: 4, t: "Cada cultura tiene sus normas", cap: 2, pir: "media", mods: [
  { t: "Mostrar, disimular, exagerar",
    tip: "Las reglas de expresión son normas aprendidas, casi siempre tácitas, sobre qué emociones mostrar, cuánto, a quién y cuándo. Hay cuatro operaciones: exagerar, atenuar, neutralizar y enmascarar. La trampa típica es confundir neutralizar, que es no mostrar nada, con enmascarar, que es mostrar otra emoción. Sentir y mostrar son planos distintos.",
    v: [
      "Reglas de expresión=Normas aprendidas sobre qué emociones mostrar, cuánto, a quién y cuándo",
      "Exagerar=Mostrar más de lo que se siente",
      "Atenuar=Mostrar menos de lo que se siente",
      "Neutralizar=No dejar ver ninguna emoción, aunque se sienta",
      "Enmascarar=Enseñar una emoción distinta de la que se siente",
      "Individualismo=Orientación cultural que subraya la autonomía personal",
      "Mianzi=Imagen social o «cara» en la cultura china",
      "Propio grupo=Familia y amistades, frente a los extraños"
    ],
    g: [
      "La noción de reglas de expresión se debe a Ekman y ___.|Friesen|Matsumoto|Barrett",
      "Las reglas de expresión son normas casi siempre ___.|tácitas|escritas|innatas",
      "Matsumoto et al. (2008) recogieron normas ___.|declaradas|observadas|legales",
      "Los países más individualistas respaldaban una expresividad general ___.|mayor|menor|idéntica",
      "Una crítica en público puede hacer que alguien ___ mianzi.|pierda|gane|exprese"
    ],
    tf: [
      "Si una persona muestra poca emoción, puede deducirse que siente poco.|F|Sentir y mostrar son dos planos distintos. Las reglas de expresión actúan sobre el segundo.",
      "En todas las culturas se expresan emociones y en todas se moderan.|V",
      "Ekman defendió que todo es innato en la expresión de las emociones.|F|Él mismo describió normas culturales de expresión.",
      "Las normas sobre qué mostrar dependen también de la emoción concreta.|V"
    ],
    q: [
      "Ramiro tiene miedo en una discusión y pone cara de enfado. ¿Qué regla aplica y por qué?|Enmascarar, porque enseña otra emoción|Neutralizar, porque oculta la que siente|Atenuar, porque rebaja la que siente|Neutralizar dejaría la cara sin expresión, y atenuar mostraría un miedo menor.",
      "Un directivo lee que un país aprueba mucho la expresividad y espera que cada empleado de allí sea expresivo. ¿Qué error comete?|Aplica a personas un promedio de países|Confunde neutralizar con enmascarar|Toma una conducta por una norma escrita|Los datos describen promedios. No permiten adivinar cómo actuará alguien por su pasaporte.",
      "Una encargada que cuida el mianzi de su equipo tiene un reproche que hacer. ¿Qué opción es compatible con ello?|Hacerlo a solas y con franqueza|Renunciar a expresarlo siempre|Hacerlo delante de la plantilla|Cuidar la cara lleva a no avergonzar en público. No obliga a reprimirlo todo.",
      "Noor empieza en una oficina y nadie comenta su primer trabajo. ¿Qué le ayudará más a entender ese silencio?|Preguntar a una compañera|Leer una guía sobre el país|Suponer que hay hostilidad|Manejar bien una emoción incluye conocer las reglas del sitio en el que se está."
    ],
    inc: [
      "Sobre el estudio de Matsumoto et al. (2008)|Halló más aceptación de la expresión con extraños|Preguntó a personas de 32 países|Halló normas que variaban según quién estuviera delante|En todas partes se consideró más apropiado expresar emociones con el propio grupo."
    ],
    seq: [],
    cls: [
      "Regla de expresión en cada caso|Exagerar: aplaudir a rabiar una obra que gustó a medias; dar saltos por un regalo que apenas gusta|Atenuar: sonreír apenas estando eufórico; mostrar solo un leve fastidio con mucha rabia|Neutralizar: cara inmóvil con buenas cartas; rostro sin expresión ante una gran noticia"
    ] },
  { t: "¿Se lee igual una cara en todas partes?",
    tip: "Hay una base compartida: las caras de otras culturas se reconocen por encima del azar. Hay también ventaja del propio grupo y mucha variación. Los estudios se contradicen menos de lo que parece, porque no miden lo mismo: elegir una palabra de una lista es más fácil que agrupar caras sin etiquetas. Una expresión es una pista que se contrasta con el contexto.",
    v: [
      "Ventaja del propio grupo=Mayor acierto al reconocer expresiones de la misma cultura",
      "Ekman et al. (1969)=Mostraron fotografías de caras también en sociedades sin escritura",
      "Elfenbein y Ambady (2002)=Metaanálisis del reconocimiento de caras entre culturas",
      "Gendron et al. (2014)=Pidieron a los himba de Namibia que agruparan caras",
      "Barrett et al. (2019)=Revisaron la relación entre gestos y emociones",
      "Cowen et al. (2021)=Analizaron 6 millones de vídeos de 144 países",
      "Cordaro et al. (2018)=Pidieron a personas de cinco países que expresaran 22 emociones",
      "Jackson et al. (2019)=Compararon los conceptos emocionales de 2.474 lenguas"
    ],
    g: [
      "Las variaciones locales de la expresión se han comparado con los ___ de una lengua.|acentos|verbos|alfabetos",
      "La organización común de las lenguas depende de si la emoción es agradable y de cuánto ___.|activa|dura|se oculta",
      "Los grabados a partir de ___ asignaban a cada pasión un rostro convencional.|Le Brun|Gardner|Wechsler",
      "La asociación entre expresión y contexto se conservó en un ___ entre 12 regiones del mundo.|70 %|96 %|24 %",
      "Elegir entre seis palabras la que mejor encaja con una foto posada es ___.|bastante fácil|muy exigente|casi imposible"
    ],
    tf: [
      "La ventaja del propio grupo podría deberse a la práctica.|V",
      "Un ceño fruncido basta para saber que la persona está enfadada.|F|También se frunce al concentrarse o por el sol, y muchos enfados no llevan ese gesto.",
      "Cowen et al. (2021) averiguaron qué sentía cada persona grabada.|F|Observaron en qué situaciones aparecía cada expresión. Eso no informa de lo que sentía cada cual.",
      "Al comparar familias de lenguas, los significados emocionales variaban bastante.|V"
    ],
    q: [
      "Una empresa vende un programa que dice saber qué siente un candidato solo con ver su cara. ¿Qué objeción es la mejor?|Una cara es una pista y no basta|Las caras carecen de base compartida|Solo un experto puede leer una cara|La expresión se contrasta con el contexto y, si se puede, con una pregunta. Vale también para expertos.",
      "¿Por qué los estudios sobre expresiones se contradicen menos de lo que parece?|Miden cosas distintas|Usan las mismas fotos|Evitan los metaanálisis|Elegir una palabra, agrupar caras o analizar vídeos son tareas que responden a preguntas diferentes.",
      "Un equipo busca una tarea de reconocimiento que dé las menos pistas posibles. ¿Cuál le conviene?|Agrupar caras sin etiquetas|Elegir una palabra de una lista|Unir cada foto con su nombre|Las palabras orientan la respuesta. Sin ellas, los himba no reprodujeron el patrón esperado.",
      "En español, «querer» nombra el cariño por alguien y el deseo de tener algo. ¿Qué ilustra?|Dos conceptos con una misma palabra|Dos palabras para un mismo concepto|Una emoción sin palabra que la nombre|Es el tipo de coincidencia que Jackson et al. (2019) examinaron en miles de lenguas."
    ],
    inc: [
      "Sobre lo que permiten sostener estos estudios|Cada emoción tiene un gesto exclusivo|Hay una base compartida entre culturas|Hay variaciones propias de cada lugar|La relación entre gestos y emociones supera al azar, pero con mucha variación."
    ],
    seq: [],
    cls: [
      "Postura en el debate sobre la universalidad|A favor de una base amplia: Ekman et al. (1969); Cowen et al. (2021)|Subrayan la variación: Gendron et al. (2014); Barrett et al. (2019)"
    ] },
  { t: "Hombres y mujeres: cuánto se diferencian",
    tip: "Primero hay que preguntar qué se compara: capacidad, expresión o regulación. En el MSCEIT, las mujeres puntúan algo más alto de media, y varias diferencias se reducen al contar con la edad. En la expresión infantil, las diferencias rondan una g de 0,1 y cambian con la edad y el contexto. En los cuestionarios, ellos declaran más supresión, y ellas, más rumiación.",
    v: [
      "Tamaño del efecto g=Distancia entre dos medias en desviaciones típicas",
      "Supresión expresiva=Ocultar lo que se siente",
      "Rumiación=Dar vueltas una y otra vez al malestar",
      "Emociones internalizantes=Las del tipo de la tristeza o la ansiedad",
      "Emociones externalizantes=Las del tipo de la ira",
      "Chaplin y Aldao (2013)=Reunieron 166 estudios sobre lo que expresan niñas y niños",
      "Fernández-Berrocal et al. (2012)=Vieron cambiar las diferencias de género al contar con la edad",
      "Susan Nolen-Hoeksema=Encabezó la línea de trabajo sobre dar vueltas al malestar"
    ],
    g: [
      "Como orientación, una g de 0,5 se considera ___.|media|pequeña|grande",
      "Dos curvas normales separadas por una g de 0,10 se solapan en torno al ___.|96 %|10 %|50 %",
      "En la infancia, las niñas expresan algo más las emociones agradables y las ___.|internalizantes|externalizantes|mixtas",
      "En la adolescencia, quienes muestran más emociones externalizantes son ___.|las chicas|los chicos|los dos por igual",
      "En Gross y John (2003), los hombres declaraban algo más de ___.|supresión|rumiación|expresión"
    ],
    tf: [
      "En el MSCEIT, las mujeres obtienen de media puntuaciones más altas que los hombres.|V",
      "La mayor rumiación de las mujeres se ha comprobado observando su conducta.|F|Son tendencias de promedio que proceden de cuestionarios.",
      "Los datos sobre expresión infantil demuestran que la biología no influye.|F|Hacen pensar en normas aprendidas, pero no permiten separar su peso del de la biología.",
      "Al contestar sobre cómo se regula, una persona puede guiarse por lo que cree que se espera de ella.|V"
    ],
    q: [
      "En un estudio, las mujeres puntúan más en IE capacidad y son también de otra edad que los hombres. ¿Qué conviene hacer?|Tener en cuenta la edad|Usar una prueba de rasgo|Atribuirlo al género|Parte de lo que se atribuye al género puede deberse a los años (Fernández-Berrocal et al., 2012).",
      "Un titular dice: «Ellas son más emocionales, según el MSCEIT». ¿Qué confunde?|La capacidad con la emocionalidad|La expresión con la regulación|La supresión con la rumiación|El MSCEIT plantea problemas. Resolver mejor algunos no significa ser más emocional.",
      "Tras una muerte en la familia, las visitas consuelan a Pilar, y a su hermano Aurelio le hablan de fútbol. Él apenas muestra pena. ¿Qué error es fácil cometer?|Tomar lo que muestra por lo que siente|Tomar su tristeza por rumiación|Tomar un hábito por una capacidad|Los dos pueden sentir lo mismo. Lo que se muestra depende también de lo que los demás preguntan.",
      "¿Qué sugiere que el patrón de expresión cambie con la edad y el contexto?|Que una esencia fija encaja mal|Que la diferencia es grande|Que las niñas sienten menos|Unas diferencias tan variables hacen pensar en normas aprendidas y situaciones concretas."
    ],
    inc: [
      "Sobre el trabajo de Chaplin y Aldao (2013)|Midió la IE como capacidad|Se centró en menores de edad|Halló diferencias muy pequeñas|Estudió las emociones que se expresan, no la capacidad de resolver problemas emocionales."
    ],
    seq: [],
    cls: [
      "Qué se compara en cada dato|Capacidad: puntuación en el MSCEIT; aciertos en problemas emocionales|Expresión: ira que se muestra; tristeza que se deja ver|Regulación: supresión; rumiación"
    ] },
  { t: "El precio de los estereotipos",
    tip: "Un mismo gesto se juzga de forma distinta según quién lo haga. En Brescoll y Uhlmann (2008), el enfado daba estatus a los hombres y se lo quitaba a las mujeres, salvo si se explicaba una causa externa. Al evaluar la IE, la respuesta correcta tiene cultura, hacen falta baremos propios y el evaluador forma parte de la medida.",
    v: [
      "Brescoll y Uhlmann (2008)=Tres estudios sobre cómo se juzga la ira de profesionales",
      "Causa externa=Motivo ajeno a la persona, como un plazo incumplido por otro",
      "Baremo=Puntuaciones de un grupo de referencia con las que se compara a una persona",
      "Estereotipo nacional=Convierte una posible diferencia de normas en un rasgo de carácter",
      "Atribución a la persona=Explicar un enfado diciendo «es una descontrolada»",
      "Atribución a las circunstancias=Explicar un enfado diciendo «ha pasado algo grave»",
      "Acierto por mayoría=Recoge las normas del grupo que elige la respuesta",
      "Evaluador=Quien puntúa y forma parte de la medida"
    ],
    g: [
      "En Brescoll y Uhlmann (2008), expresar ira ___ estatus a las mujeres.|quitaba|daba|devolvía",
      "El enfado de los hombres tendía a atribuirse a ___.|las circunstancias|su carácter|su cultura",
      "Los estudios de Brescoll y Uhlmann no dicen nada sobre ___ en el trabajo.|llorar|enfadarse|tener estatus",
      "Traducir los ítems de una prueba no evita la necesidad de ___.|baremos propios|más preguntas|respuestas abiertas",
      "Si se espera que un hombre no muestre miedo, a los demás les cuesta ver que necesita ___.|ayuda|estatus|autonomía"
    ],
    tf: [
      "Unas diferencias pequeñas pueden convivir con creencias de consecuencias importantes.|V",
      "La mejor solución al sesgo es que las mujeres justifiquen siempre su enfado.|F|Sería un mal arreglo. Quien evalúa puede preguntarse qué ha pasado antes de juzgar.",
      "Presumir de controlar las emociones puede verse como arrogancia según las normas del grupo.|V",
      "Con una buena traducción, la respuesta correcta de una prueba vale para cualquier cultura.|F|Si el acierto lo fijan la mayoría o los expertos, recoge las normas de ese grupo."
    ],
    q: [
      "Una directiva alza la voz en una reunión. ¿Qué pregunta ayuda más a quien la evalúa a evitar el sesgo?|«¿Qué ha ocurrido?»|«¿Será siempre así?»|«¿Sabe controlarse?»|Dirige la mirada a las circunstancias. Las otras dos buscan la explicación en su carácter.",
      "Un chico obtiene una puntuación baja al compararlo con una muestra de otro país. ¿Qué duda es prioritaria?|Si el grupo de referencia es adecuado|Si el chico se esforzó lo suficiente|Si la prueba tenía bastantes ítems|Un baremo ajeno puede hacerle parecer peor o mejor de lo que es.",
      "Una entrevistada responde sin mirar a los ojos. ¿Qué hace un buen evaluador?|Considera varias explicaciones|Anota un déficit emocional|Da por hecho que es timidez|Puede ser respeto, timidez, cansancio o una norma distinta. El déficit no debe ser la primera hipótesis.",
      "Un informe escolar dice: «No expresa emociones y tiene un problema», y se basa solo en lo visto en clase. ¿Qué falla?|La conclusión supera a los datos|La observación en clase es inútil|El informe olvida puntuar la ira|Convendría hablar con la familia y observarlo en otros contextos antes de concluir."
    ],
    inc: [
      "Sobre los estudios de Brescoll y Uhlmann (2008)|Midieron cuánto se enfada cada sexo|Situaron el enfado en un contexto laboral|Hallaron que explicar la causa cambiaba el juicio|Estudiaron cómo se valora a quien expresa enfado, no la frecuencia con que se enfada."
    ],
    seq: [],
    cls: [
      "A qué se atribuye el enfado|A la persona: «tiene mal carácter»; «no sabe controlarse»|A las circunstancias: «el proveedor incumplió el plazo»; «le han cambiado el turno sin avisar»"
    ] }
] }
);

// SAIMAP Psicología · Emocional · Unidades 05–08
window.COURSE.units.push(
{ n: 5, t: "Qué ocurre cuando nos emocionamos", cap: 3, pir: "media", mods: [
  { t: "Una respuesta en varios frentes",
    tip: "Una emoción es una respuesta breve y coordinada ante algo que la persona valora como relevante. Scherer distingue cinco componentes, que otros esquemas agrupan en tres frentes: cognitivo, neurofisiológico y conductual. No siempre van a la par, y cada uno ofrece una vía para regular. La expresión «lucha o huida» se debe a Cannon, no a Darwin.",
    v: [
      "Emoción=Respuesta breve y coordinada ante algo que se considera relevante",
      "Valoración=Juicio, a menudo muy rápido, sobre lo que una situación significa para uno",
      "Tendencia de acción=Impulso a comportarse de cierta manera, como las ganas de no descolgar",
      "Sentimiento subjetivo=Componente que recoge la vivencia, como notar miedo",
      "Fisiología=Componente corporal, como el pulso rápido o las manos frías",
      "Expresión=Componente visible, como los ojos muy abiertos o la voz tensa",
      "Lucha o huida=Reacción que prepara para un esfuerzo, con más pulso y más glucosa",
      "Congelación=Quedarse inmóvil y atento"
    ],
    g: [
      "Scherer distingue ___ componentes en la emoción.|cinco|tres|ocho",
      "La reacción de lucha o huida fue descrita por ___.|Cannon|Darwin|Scherer",
      "La reacción de lucha o huida depende del sistema nervioso ___.|simpático|parasimpático|somático",
      "Durante la reacción de lucha o huida, la digestión ___.|disminuye|aumenta|se mantiene",
      "Acercarse poco a poco a lo que se teme es regular desde ___.|la conducta|el cuerpo|el pensamiento"
    ],
    tf: [
      "Una señal puede desatar una emoción antes de que se conozca la noticia que anuncia.|V",
      "El esquema de tres frentes contradice el de Scherer.|F|Son dos niveles de detalle para describir lo mismo.",
      "El mismo suceso puede emocionar a una persona y dejar indiferente a otra.|V",
      "La reacción de lucha o huida resume el conjunto de la vida emocional.|F|La tristeza, el asco o la ternura empujan a cosas distintas de pelear o correr."
    ],
    q: [
      "Elsa oye un golpe en casa, se queda quieta y escucha sin moverse. ¿Qué reacción muestra?|La congelación|La lucha|La huida|Es quedarse inmóvil y atento, una respuesta que la fórmula «lucha o huida» deja fuera.",
      "Antes de una entrevista, Bruno piensa: «Si sale mal, pierdo la plaza». ¿Qué componente describe la frase?|La valoración|La expresión|La tendencia de acción|Juzga lo que la situación significa para él. La tendencia de acción serían las ganas de marcharse.",
      "Teo teme volar y se recuerda que las turbulencias son habituales. ¿Por qué vía está regulando?|El pensamiento|La conducta|El cuerpo|Revisa la interpretación inicial. Por el cuerpo sería respirar más despacio y por la conducta, acercarse a lo temido.",
      "Un equipo registra solo el pulso para estudiar las emociones. ¿Qué objeción procede?|Los componentes no siempre van a la par|El pulso cambia solo en el miedo intenso|La fisiología aparece siempre al final|Se puede tener el pulso disparado y la cara tranquila. Medir un solo frente da una imagen incompleta."
    ],
    inc: [
      "Sobre la definición de emoción|Existe una definición única y aceptada|Se discute qué componentes son imprescindibles|Suele incluir cambios en la atención|No hay una definición única. Muchas comparten lo esencial, y se debate cuántos componentes hacen falta."
    ],
    seq: [],
    cls: [
      "Los componentes en el esquema de tres frentes|Cognitivo: valoración; sentimiento subjetivo|Neurofisiológico: pulso rápido; manos frías|Conductual: expresión; tendencia de acción"
    ] },
  { t: "Tres trabajos para una emoción",
    tip: "Siguiendo a Reeve, se distinguen tres funciones: adaptativa (ajustarse a la situación), social (informar a los demás) y motivacional (dar energía y dirección). Una sola emoción puede cumplir las tres a la vez. Que tenga una función no significa que acierte siempre, así que conviene leer la información que da y también comprobarla.",
    v: [
      "Función adaptativa=Prepara al organismo para ajustarse a la situación",
      "Función social=Informa a los demás e influye en su conducta",
      "Función motivacional=Da energía y rumbo a lo que se hace",
      "Reeve=Autor al que se sigue para distinguir las tres funciones",
      "Función de una emoción=Lo que esa respuesta ayuda a conseguir",
      "Facilitar el pensamiento=Rama que aprovecha las emociones al razonar",
      "Alarma con las tostadas=Símil de una señal que funciona, pero que conviene comprobar",
      "Miedo a volar=Ejemplo de emoción que puede llevar a hacer el mismo viaje por carretera"
    ],
    g: [
      "«¿Hacia dónde empuja?» es la pregunta propia de la función ___.|motivacional|adaptativa|social",
      "Que las emociones ayuden a crear, mantener o romper vínculos corresponde a la función ___.|social|adaptativa|motivacional",
      "Quien repasa un contrato ___ quizá lea la letra pequeña tres veces.|inquieto|ilusionado|eufórico",
      "Usar las emociones para facilitar el pensamiento es una rama del modelo de ___.|habilidad|rasgo|personalidad",
      "Las normas sobre qué emociones mostrar cambian según el grupo y la ___.|cultura|herencia|fisiología"
    ],
    tf: [
      "Una misma emoción puede cumplir a la vez las tres funciones.|V",
      "La función social exige expresar la emoción con palabras.|F|Un gesto basta: una niña que se esconde detrás de su padre ya ha informado a los demás.",
      "Los demás pueden leer como desinterés la seriedad de quien está enfadado.|V",
      "Si una emoción tiene una función, orienta bien en cada situación.|F|El enfado puede ayudar a poner un límite o acabar en un portazo que quite la razón."
    ],
    q: [
      "Irene lleva meses aplazando una queja. Tras otro abuso se enfada y por fin se pone a reunir pruebas. ¿Qué función destaca?|La motivacional|La social|La adaptativa|El enfado le da energía y dirección. La social se vería si su gesto informara a otra persona.",
      "Darío disimula tan bien su malestar que el equipo sigue cargándole tareas. ¿Qué función no llega a cumplirse?|La social|La adaptativa|La motivacional|Nadie recibe la información de que algo va mal, así que los demás no pueden rectificar.",
      "Si las emociones llevan información, ¿qué actitud resulta más inteligente?|Leerla y comprobar si es acertada|Seguirla, porque siempre avisa bien|Apartarla, porque estorba al razonar|La información puede ser anticuada o exagerada. Por eso se aprende a leerla y también a comprobarla.",
      "¿Qué efecto del enfado corresponde a su función adaptativa?|Responder rápido a un perjuicio|Avisar al otro de que cruzó un límite|Lograr que alguien pregunte qué pasa|Prepara al organismo para responder a lo que le perjudica. Las otras dos opciones son efectos sociales."
    ],
    inc: [
      "Sobre lo que una persona hace después de emocionarse|Lo decide la emoción por sí sola|Depende también de sus metas|Depende de lo que permita la situación|La emoción avisa y empuja, pero cuentan también los recursos, las metas y la situación."
    ],
    seq: [],
    cls: [
      "Funciones de la tristeza y del enfado|Adaptativa: concentrar la atención en el agravio; dar tiempo para asumir una pérdida|Social: mostrar que se ha cruzado un límite; señalar que se necesita compañía|Motivacional: pedir por fin una reunión; ir en busca de quien puede consolar"
    ] },
  { t: "Ni ánimo ni temperamento",
    tip: "Los fenómenos afectivos se ordenan por su duración y por si tienen un desencadenante reconocible. La emoción es breve y va dirigida a algo, el estado de ánimo dura horas o días y es difuso, y el rasgo afectivo es una tendencia de años. Los plazos son orientativos. La labilidad emocional no equivale al trastorno bipolar.",
    v: [
      "Episodio emocional=Cadena de emociones ligadas a un mismo suceso",
      "Estado de ánimo=Estado afectivo difuso, más largo que una emoción y sin objeto claro",
      "Rasgo afectivo=Tendencia estable a sentir ciertas emociones con más facilidad",
      "Temperamento=Diferencias de reactividad que se observan ya en la infancia",
      "Sentimiento (uso frecuente)=Vivencia consciente de la emoción, la parte que uno puede contar",
      "Sentimiento (Bisquerra)=Emoción hecha consciente que se puede prolongar o acortar a voluntad",
      "Labilidad emocional=Cambios rápidos y poco proporcionados con lo que ocurre",
      "Fenómenos afectivos=Conjunto que se ordena por su duración y su desencadenante"
    ],
    g: [
      "La duración de un rasgo afectivo se cuenta en ___.|años|días|semanas",
      "Frente a la emoción, el estado de ánimo suele ser menos ___.|intenso|duradero|difuso",
      "Un ánimo irritable ___ que surja un enfado por una tontería.|facilita|impide|retrasa",
      "Ante un ánimo bajo sin causa evidente, ayuda más revisar el ___ y la actividad.|sueño|carácter|pasado",
      "La labilidad puede aparecer en problemas neurológicos o psicológicos y en épocas de ___.|agotamiento|entusiasmo|aprendizaje"
    ],
    tf: [
      "Ante una emoción con un motivo identificable, suele tener sentido mirar ese motivo.|V",
      "Cambiar de humor varias veces en una tarde es propio del trastorno bipolar.|F|Sus episodios duran varios días, semanas o incluso meses. Usar así el término banaliza un trastorno serio.",
      "Varios disgustos seguidos pueden estropear el ánimo de la semana.|V",
      "La propuesta de Bisquerra sobre el sentimiento cuenta con acuerdo general.|F|Es una propuesta. El término se usa con significados distintos según el autor."
    ],
    q: [
      "Por un traslado recién confirmado, Marcos pasa varios días entre la ilusión, los nervios y la pena. ¿Cómo se llama?|Episodio emocional|Estado de ánimo|Rasgo afectivo|Son varias emociones ligadas al mismo suceso. El estado de ánimo sería difuso y sin un origen claro.",
      "Vera se enfada con un conductor imprudente y se le pasa en diez minutos. ¿Qué indica que es una emoción?|El objeto claro y la brevedad|El origen difuso y la brevedad|El objeto claro y la estabilidad|La emoción es breve y se dirige a algo. Un estado de ánimo duraría más y sería difuso.",
      "Samuel se entusiasma con facilidad desde niño y sigue igual a los cuarenta años. ¿Qué describe mejor su caso?|Un rasgo afectivo|Un estado de ánimo|Un episodio emocional|Es una tendencia estable durante años, relacionada con el temperamento.",
      "Gloria lleva semanas con un malestar intenso que le complica la vida diaria. ¿Qué es lo indicado?|Consultar con un profesional|Esperar a que se pase solo|Buscar un único culpable|Cuando el malestar intenso se mantiene durante semanas y afecta a la vida diaria, conviene consultar."
    ],
    inc: [
      "Sobre cómo distinguir emoción y estado de ánimo|El plazo que los separa es una frontera exacta|Tener o no un objeto ayuda a diferenciarlos|La intensidad sirve también como pista|La duración es una pista orientativa: un susto dura un instante y una indignación, toda una mañana."
    ],
    seq: [
      "Fenómenos afectivos, de menor a mayor duración orientativa|Emoción>Estado de ánimo>Rasgo afectivo"
    ],
    cls: [
      "¿De qué fenómeno se trata?|Emoción: asustarse de un ruido; enfadarse con alguien por un comentario|Estado de ánimo: estar irritable desde el lunes sin saber por qué; pasar dos días apagado sin motivo claro|Rasgo afectivo: ser una persona alegre; tender a la irritación desde hace años"
    ] },
  { t: "Personas más y menos emocionales",
    tip: "Las personas difieren en la facilidad, la fuerza, la duración y la expresión de sus emociones. El neuroticismo se liga al afecto negativo y la extraversión, al positivo. La IE rasgo, medida preguntando, se solapa mucho con la personalidad, y la IE capacidad, medida con problemas, bastante menos (Van der Linden et al., 2017). Sentir mucho no implica entender poco.",
    v: [
      "Neuroticismo=Rasgo ligado a la tendencia al afecto negativo",
      "Extraversión=Rasgo ligado a la tendencia al afecto positivo",
      "Responsabilidad=Rasgo que lleva a preparar con antelación lo que preocupa",
      "Amabilidad=Rasgo que facilita que los roces con los demás no vayan a más",
      "IE rasgo=Se mide preguntando a la persona cómo se ve",
      "IE capacidad=Se mide con problemas que hay que resolver",
      "Factor general de personalidad=Elemento común a los rasgos socialmente deseables",
      "Van der Linden (2017)=Metaanálisis con 142 fuentes sobre IE y personalidad"
    ],
    g: [
      "La correlación entre la IE rasgo y el factor general de personalidad rondó ___.|,85|,28|,15",
      "Los rasgos más ligados a la vida emocional pertenecen al modelo de los ___ grandes.|cinco|tres|ocho",
      "Una correlación puede ir de −1 a ___.|1|0|100",
      "Las personas difieren en la fuerza con que viven la emoción y en cuánto tarda en ___.|apagarse|nombrarse|aprenderse",
      "Antes de atribuir una reacción a la forma de ser, conviene examinar la ___.|situación|genética|puntuación"
    ],
    tf: [
      "Una persona puede puntuar alto en neuroticismo y en extraversión a la vez.|V",
      "Puntuar alto en neuroticismo equivale a tener un diagnóstico.|F|Es un rasgo de la población general y no constituye un diagnóstico.",
      "Se puede sentir una emoción con mucha fuerza y mostrar casi nada.|V",
      "Estar siempre tranquilo demuestra una buena comprensión emocional.|F|La calma no prueba comprensión. Son aspectos distintos."
    ],
    q: [
      "Rocío se desborda con facilidad, pero resuelve muy bien un test de problemas emocionales. ¿Qué combinación muestra?|Reactividad alta y buena IE capacidad|Reactividad baja y buena IE capacidad|Reactividad alta y buena IE rasgo|Sentir mucho no implica entender poco. La IE rasgo se mediría preguntándole cómo se ve.",
      "Un cuestionario pide a Jaime que valore si se le da bien calmar a otros. ¿Qué está midiendo?|La IE rasgo|La IE capacidad|El estado de ánimo|Recoge cómo se ve él mismo. La IE capacidad se mide con problemas que hay que resolver.",
      "¿Qué indica una correlación muy alta entre la IE rasgo y el factor general de personalidad?|Que ordenan a las personas casi igual|Que una es la causa directa de la otra|Que las dos se miden con problemas|Una correlación habla de cómo se ordenan las personas en dos medidas. No demuestra causa.",
      "Olga, muy introvertida, vuelve entusiasmada de un concierto. ¿Contradice lo que se sabe de la extraversión?|No, los rasgos son tendencias medias|Sí, el afecto positivo exige extraversión|No, la extraversión es ajena al afecto|La extraversión se liga al afecto positivo de media. Eso no impide el entusiasmo a una persona introvertida."
    ],
    inc: [
      "Sobre la IE rasgo y la personalidad|Está resuelto que la IE rasgo aporta algo nuevo|Sus preguntas recuerdan a las de personalidad|Se discute si renombra rasgos ya conocidos|Sigue en debate si añade algo nuevo o da otro nombre a rasgos conocidos."
    ],
    seq: [],
    cls: [
      "¿Con qué rasgo se relaciona cada vivencia?|Neuroticismo: preocupación; tristeza; irritación|Extraversión: entusiasmo; alegría; ganas de compañía"
    ] }
] },
{ n: 6, t: "Poner orden y poner nombre", cap: 3, pir: "alta", mods: [
  { t: "Un puñado o una rueda entera",
    tip: "La tradición categorial responde con una lista de emociones básicas. Ekman propuso seis y Plutchik, ocho en una rueda de parejas opuestas. Las autoconscientes (vergüenza, culpa y orgullo) exigen compararse con una norma. La culpa juzga una conducta y empuja a reparar, y la vergüenza juzga a la persona entera y empuja a esconderse.",
    v: [
      "Tradición categorial=Responde con una lista de emociones distintas entre sí",
      "Paul Ekman=Autor de la lista clásica de seis emociones básicas",
      "Carroll Izard=Defendió un conjunto de emociones fundamentales algo distinto del de seis",
      "Robert Plutchik=Colocó ocho emociones en una rueda",
      "Emociones autoconscientes=Exigen una idea de uno mismo y compararse con una norma",
      "Culpa=Pone el foco en una conducta propia",
      "Vergüenza=Pone el foco en la persona entera",
      "June Tangney=Autora asociada a distinguir entre juzgar el acto y juzgarse a uno mismo"
    ],
    g: [
      "En la rueda de Plutchik, lo opuesto al miedo es la ___.|ira|sorpresa|confianza",
      "Para Plutchik, el amor combina alegría y ___.|confianza|sorpresa|anticipación",
      "Cowen y Keltner (2017) identificaron ___ variedades de experiencia.|27|14|8",
      "El enojo, la ira y la furia son grados de ___.|intensidad|valencia|mezcla",
      "La lista clásica de Ekman reúne alegría, tristeza, miedo, ira, asco y ___.|sorpresa|vergüenza|confianza"
    ],
    tf: [
      "Un bebé puede asustarse antes de poder avergonzarse.|V",
      "Cowen y Keltner (2017) fijaron el número de emociones humanas.|F|Recogieron lo que la gente dice sentir ante vídeos breves. Eso no cierra la cuenta.",
      "Una lista de emociones básicas resulta útil como vocabulario inicial.|V",
      "Las mezclas de emociones de Plutchik están demostradas una a una.|F|Son una propuesta teórica, sin una prueba que las demuestre una a una."
    ],
    q: [
      "Mario rompe un jarrón de su tía y piensa: «Tendría que haberlo apartado». ¿Qué es más esperable?|Culpa y ganas de repararlo|Vergüenza y ganas de repararlo|Culpa y ganas de esconderse|Juzga lo que hizo, no a sí mismo. La culpa suele empujar a reparar o a pedir perdón.",
      "Tras un error en el trabajo, Julia se dice: «No valgo para nada». ¿Qué cambio de foco facilita arreglarlo?|De la persona a la conducta|De la conducta a la persona|De la conducta a la intensidad|Pasar de «soy un desastre» a «hice algo mal» abre la posibilidad de reparar.",
      "¿Qué emoción está en la rueda de Plutchik y falta en la lista clásica de Ekman?|La anticipación|La sorpresa|La tristeza|Plutchik la opone a la sorpresa. Sorpresa y tristeza figuran en las dos propuestas.",
      "¿Qué hallazgo de Cowen y Keltner (2017) complica las divisiones tajantes?|Las fronteras borrosas|Las parejas opuestas|Las señales faciales|Se pasaba de unas variedades a otras de forma gradual. Las parejas opuestas son de Plutchik."
    ],
    inc: [
      "Sobre las parejas opuestas de Plutchik|Culpa y orgullo|Alegría y tristeza|Confianza y aversión|La rueda opone alegría y tristeza, confianza y aversión, miedo e ira, y sorpresa y anticipación."
    ],
    seq: [],
    cls: [
      "Tipos de emociones|Básicas según Ekman: miedo; asco; alegría|Autoconscientes: vergüenza; culpa; orgullo"
    ] },
  { t: "Un mapa con dos ejes",
    tip: "El circumplejo de Russell (1980) sitúa las emociones según su valencia y su activación. Permite describir un estado sin conocer su nombre, pero junta emociones que la conducta separa, como el miedo y la ira, pierde el significado y recoge mal las mezclas. El PANAS procede de un modelo emparentado con los ejes girados, y el POMS es anterior y categorial.",
    v: [
      "Circumplejo=Mapa circular de emociones con dos ejes que se cruzan",
      "James Russell=Autor que propuso en 1980 el mapa de las emociones",
      "Valencia=Grado en que una vivencia resulta agradable o desagradable",
      "Activación=Cantidad de energía de un estado, de baja a alta",
      "Tradición dimensional=Renuncia a la lista de emociones y dibuja un mapa",
      "Mood Meter=Cuadrícula de colores del programa RULER para señalar cómo se está",
      "PANAS=Cuestionario de 20 adjetivos sobre afecto positivo y negativo",
      "POMS=Instrumento que mide por categorías la tensión o la fatiga"
    ],
    g: [
      "El eje horizontal del circumplejo representa la ___.|valencia|activación|intensidad",
      "El PANAS procede de un modelo emparentado que tiene los ejes ___.|girados|paralelos|graduados",
      "Puntuar bajo en el afecto positivo del PANAS describe a alguien ___.|apagado|angustiado|enfadado",
      "El POMS es ___ al circumplejo.|anterior|posterior|equivalente",
      "Un buen registro pregunta primero por la energía y el agrado, y después por el ___.|nombre|culpable|remedio"
    ],
    tf: [
      "El mapa permite describir un estado aunque falte la palabra.|V",
      "El miedo y la ira quedan en zonas opuestas del circumplejo.|F|Caen casi en el mismo punto, porque ambos son desagradables y muy activados.",
      "Las dos dimensiones aparecen con regularidad en vocabularios de lenguas muy distintas.|V",
      "El Mood Meter mide el afecto mediante una lista de adjetivos.|F|Es una cuadrícula de colores que aplica los dos ejes. Los adjetivos son propios del PANAS."
    ],
    q: [
      "En la boda de su hija, Amelia está contenta y triste a la vez y marca el centro del mapa. ¿Qué error produce ese punto?|Parece que está neutra|Parece que está eufórica|Parece que está ansiosa|Un solo punto recoge mal las mezclas. El centro sugiere neutralidad, justo lo contrario de lo que vive.",
      "Ander dice que lo está pasando mal y que no puede parar quieto. ¿Dónde se sitúa en el circumplejo?|Desagradable y con activación alta|Desagradable y con activación baja|Agradable y con activación alta|Es la zona de la ansiedad. La tristeza también es desagradable, pero de activación baja.",
      "Dos alumnas marcan la misma casilla. Una siente vergüenza y la otra, decepción. ¿Qué límite se aprecia?|El mapa pierde el significado|El mapa pierde la valencia|El mapa pierde la activación|Pueden coincidir en agrado y energía y contar historias muy distintas. Para eso hace falta la palabra.",
      "¿Qué indica que dos estados estén muy cerca en el círculo?|Se parecen en agrado y energía|Se parecen en causa y significado|Llevan a la misma conducta|La cercanía se refiere solo a las dos propiedades del mapa. No informa del motivo ni de la acción."
    ],
    inc: [
      "Sobre la combinación de categorías y dimensiones|La coordenada aporta el motivo|La coordenada da el tono general|Las dos pueden usarse en un aula|El motivo lo aporta la palabra. La coordenada da solo el tono general."
    ],
    seq: [],
    cls: [
      "Sitúa cada emoción según su activación|Activación alta: euforia; ansiedad; ira|Activación baja: calma; tristeza"
    ] },
  { t: "El problema de llamarlas positivas",
    tip: "La etiqueta «positiva» mezcla tres preguntas: si la emoción es agradable (valencia), si sirve de algo (utilidad) y si está bien lo que se hace (valor moral). La ley de asimetría hedónica, de Frijda (1988), dice que el placer repetido se apaga y que el malestar puede persistir mientras siga su causa. No es un equilibrio entre placer y dolor.",
    v: [
      "Utilidad=Si la emoción sirve de algo en esa situación",
      "Valor moral=Juicio que se aplica a la conducta y no a la emoción",
      "Asimetría hedónica=El placer repetido se apaga y el malestar puede persistir",
      "Nico Frijda=Formuló en 1988 varias leyes de la emoción",
      "Adaptación hedónica=Reducción parcial de la reacción ante un cambio, bueno o malo",
      "Regresión a la media=Tras una medida extrema suele venir otra más cercana al promedio",
      "Criterio de Lazarus=Distingue emociones según la situación favorezca o no las propias metas",
      "Nostalgia=Caso ambiguo, con algo de agradable y algo de desagradable"
    ],
    g: [
      "La regresión a la media es un fenómeno ___.|estadístico|psicológico|fisiológico",
      "La ___ puede ser buena o mala según lo que venga detrás.|sorpresa|tristeza|ira",
      "La ira ante una injusticia es un ejemplo de emoción desagradable y ___.|útil|inmoral|neutra",
      "De media, la discapacidad grave deja una huella ___.|duradera|pasajera|inapreciable",
      "«El tiempo todo lo cura» es un ___.|refrán|hallazgo|principio"
    ],
    tf: [
      "Disfrutar con la humillación ajena es agradable y, a la vez, poco defendible.|V",
      "El placer y el dolor se acaban compensando a largo plazo.|F|Ninguna ley garantiza que después de una mala racha llegue una buena que la iguale.",
      "La asimetría hedónica es una regularidad general que admite excepciones.|V",
      "Una emoción desagradable es, por eso mismo, inútil.|F|La valencia y la utilidad son preguntas distintas."
    ],
    q: [
      "Tomasa anota su peor puntuación del año y al día siguiente otra más corriente, sin cambiar nada. ¿Qué lo explica mejor?|La regresión a la media|La adaptación hedónica|La asimetría hedónica|Tras un valor extremo, lo habitual es otro menos extremo. No hace falta ningún proceso psicológico.",
      "A Sergio ya no le ilusiona su coche nuevo, pero la obra de enfrente le molesta igual que el primer día. ¿Qué ley refleja?|La asimetría hedónica|La congruencia con las metas|La regresión a la media|El placer se apaga con la repetición y el malestar sigue mientras dura su causa (Frijda, 1988).",
      "Nadia se enfada por un abuso y acaba insultando a su jefe. ¿A qué se aplica el juicio moral?|A los insultos|Al enfado|A la valencia|La emoción en sí no es buena ni mala. Se juzga la conducta: denunciar sería justo, insultar no.",
      "A Fermín, que sufre acoso laboral, le aconsejan dejar pasar el tiempo. ¿Qué objeción procede?|Si la causa sigue, esperar no la resuelve|Si pasa el tiempo, el malestar se duplica|Si hay adaptación, el acoso deja de doler|Esperar deja intacto el problema cuando la causa del malestar continúa."
    ],
    inc: [
      "Sobre la división entre emociones positivas y negativas|Aclara si la conducta es justa|Mezcla preguntas diferentes|Tiene un uso técnico en el PANAS|La etiqueta confunde agrado, utilidad y valor moral. La conducta se juzga aparte."
    ],
    seq: [],
    cls: [
      "¿Qué se está valorando en cada frase?|Valencia: el enfado resulta desagradable; la calma es grata|Utilidad: el enfado ayudó a pedir un cambio; el miedo sirvió para apartarse a tiempo|Valor moral: insultar no está bien; denunciar un abuso es justo"
    ] },
  { t: "Del «estoy mal» a la palabra justa",
    tip: "La granularidad o diferenciación emocional es la capacidad de distinguir entre estados parecidos. Se refiere a la precisión y no a la intensidad. Se asocia a menos conductas desadaptativas, pero la relación es pequeña y correlacional (Seah y Coifman, 2022). Etiquetar puede ayudar a modular la reacción, sin que eso signifique que nombrar cure.",
    v: [
      "Granularidad emocional=Capacidad de distinguir entre estados afectivos parecidos",
      "Alexitimia=Dificultad marcada para identificar y describir los propios sentimientos",
      "Etiquetar=Poner nombre a una emoción",
      "Seah y Coifman (2022)=Metaanálisis de 17 estudios sobre diferenciación y conducta",
      "Kalokerinos et al. (2019)=Estudiaron la regulación en la vida diaria",
      "Lieberman et al. (2007)=Estudio de neuroimagen con caras que expresaban emociones",
      "Comprender emociones=Rama del modelo de habilidad cercana a la granularidad",
      "Decepción=Palabra más ajustada que «mal» cuando se incumple una promesa"
    ],
    g: [
      "En Lieberman et al. (2007), al nombrar la emoción, la respuesta de la amígdala ___.|disminuyó|aumentó|se mantuvo",
      "Al etiquetar aumentó la actividad de la corteza prefrontal ventrolateral ___.|derecha|izquierda|bilateral",
      "En Seah y Coifman (2022), la correlación con las conductas desadaptativas fue de ___.|−,15|−,51|,15",
      "Si el cuerpo pide esconderse, la pista apunta a la ___.|vergüenza|ira|decepción",
      "Quien usa la palabra «mal» para todo muestra poca ___ emocional.|granularidad|intensidad|labilidad"
    ],
    tf: [
      "En Seah y Coifman (2022), la relación se reducía al descontar la cantidad de afecto negativo.|V",
      "Tener mucha granularidad significa sentir las emociones con más fuerza.|F|Se refiere a la precisión con que se describen, no a su intensidad.",
      "Se puede estar aliviado y culpable al mismo tiempo.|V",
      "El estudio de Lieberman et al. prueba que decir «estoy triste» cura la tristeza.|F|Se nombraban emociones de caras ajenas, en un escáner y durante unos segundos."
    ],
    q: [
      "Cristina dice «estoy fatal» y, al pensarlo, precisa que siente envidia por el ascenso de un amigo. ¿Qué ha ejercido?|La diferenciación emocional|La labilidad emocional|La adaptación hedónica|Ha separado un estado de otros parecidos. Es otro nombre de la granularidad.",
      "En Kalokerinos et al. (2019), ¿con qué se relacionó sobre todo diferenciar mejor las emociones?|Con que las estrategias funcionaran|Con que se eligieran otras estrategias|Con que se usaran menos estrategias|Importaba más la eficacia que la elección. Saber qué se siente quizá facilita ajustar el remedio.",
      "Un alumno que aún aprende la lengua dice que se siente «raro». ¿Qué hace mejor su maestra?|Ofrecerle varias palabras para que elija|Decirle qué emoción tiene en realidad|Corregirle la palabra ante la clase|Es preferible ofrecer opciones. Imponer una etiqueta desde fuera rara vez ayuda.",
      "Un curso asegura que ampliar el vocabulario emocional reduce las conductas dañinas. ¿Qué dicen los datos?|La relación es pequeña y correlacional|La relación es grande, aunque pasajera|La relación es nula en los 17 estudios|Una asociación pequeña no permite afirmar que aprender palabras reduzca esas conductas."
    ],
    inc: [
      "Sobre afinar el nombre de lo que se siente|Conviene hacerlo siempre en plena discusión|Puede empezar por situarse en el mapa|Es distinto de rendir bien en un test de IE|En plena discusión quizá baste con reconocer «estoy muy alterado» y dejar los matices para después."
    ],
    seq: [],
    cls: [] }
] },
{ n: 7, t: "Explicaciones para un sobresalto", cap: 3, pir: "alta", mods: [
  { t: "Primero el cuerpo, o todo a la vez",
    tip: "Para James-Lange, el estímulo provoca cambios corporales y la emoción es la percepción de esos cambios. Cannon objetó que las vísceras son lentas y poco específicas, y que provocar los cambios no basta. En Cannon-Bard, la vivencia y el cambio corporal ocurren simultáneamente. Ninguna de las dos teorías quedó confirmada por completo.",
    v: [
      "Teoría de James-Lange=La emoción es la percepción de los cambios corporales",
      "Teoría de Cannon-Bard=Vivencia y cambio corporal surgen a la vez",
      "Interocepción=Percepción del estado interno del cuerpo",
      "Tálamo=Estación de relevo situada en el centro del cerebro",
      "William James=Publicó su propuesta en 1884, en Estados Unidos",
      "Carl Lange=Publicó una idea parecida en 1885, en Dinamarca",
      "Walter Cannon=Formuló en 1927 las críticas a la teoría que partía del cuerpo",
      "Philip Bard=Defendió junto a Cannon una explicación alternativa"
    ],
    g: [
      "Cannon objetó que las vísceras son demasiado ___ para originar la emoción.|lentas|rápidas|sensibles",
      "Según Cannon, una inyección de ___ altera el cuerpo sin producir una emoción completa.|adrenalina|serotonina|dopamina",
      "La teoría de James-Lange predice un ___ corporal para cada emoción.|patrón|relevo|umbral",
      "En la teoría de Cannon-Bard, la vivencia surge en la ___.|corteza|amígdala|médula",
      "Para Cannon y Bard, el cambio corporal ___ a la emoción.|acompaña|origina|reemplaza"
    ],
    tf: [
      "James y Lange llegaron por separado a una idea parecida.|V",
      "Se ha confirmado que el tálamo es el centro de la emoción.|F|El procesamiento está mucho más repartido de lo que imaginaban Cannon y Bard.",
      "La percepción del interior del cuerpo sigue siendo importante en teorías actuales.|V",
      "Que respirar despacio calme demuestra que James acertó en el orden.|F|Muestra que el cuerpo influye en la emoción, no que vaya siempre primero."
    ],
    q: [
      "Raquel oye un estallido. Siente miedo y se le acelera el pulso simultáneamente, sin que una cosa cause la otra. ¿Qué teoría lo describe?|La de Cannon-Bard|La de James-Lange|La de Schachter-Singer|La clave es la simultaneidad. En James-Lange, el cambio corporal iría antes y daría lugar a la emoción.",
      "Si alguien dejara de percibir los cambios de su cuerpo, ¿qué esperaría James ante un peligro?|Un juicio frío, sin emoción|Un miedo igual de intenso|Un miedo más duradero|Para James, la emoción es la percepción de esos cambios. Sin ellos quedaría «ahí hay un perro».",
      "Lidia sube una cuesta, se le dispara el corazón y no siente miedo. ¿Qué objeción de Cannon ilustra?|Las vísceras son poco específicas|Las vísceras cambian con lentitud|El tálamo reparte la información|El corazón se acelera en situaciones muy distintas, así que el pulso no basta para distinguir emociones.",
      "¿Qué balance del debate entre James y Cannon es correcto?|Ninguna teoría se confirmó del todo|La de Cannon se confirmó del todo|La de James se confirmó del todo|Ni el tálamo resultó ser el centro emocional ni se halló un patrón nítido para cada emoción."
    ],
    inc: [
      "Sobre la teoría de James-Lange|La vivencia precede a los cambios del cuerpo|El estímulo provoca directamente cambios corporales|Su orden invierte el del sentido común|Para James y Lange, el cuerpo cambia primero y la emoción es la percepción de ese cambio."
    ],
    seq: [
      "Secuencia de la emoción según James-Lange|Estímulo>Cambios corporales>Percepción de esos cambios como emoción"
    ],
    cls: [] },
  { t: "El peso de la interpretación",
    tip: "Schachter y Singer (1962) proponen dos ingredientes: una activación general, que da la intensidad, y una etiqueta cognitiva, que da el tipo de emoción. Lazarus (1991) sitúa la valoración en el origen. La primaria pregunta si algo me afecta, y la secundaria, qué puedo hacer. Valorar no significa deliberar: puede ser rápido y automático.",
    v: [
      "Teoría bifactorial=Emoción como activación más etiqueta",
      "Etiqueta cognitiva=Explicación que se da a la propia activación",
      "Valoración primaria=Juicio sobre si lo que ocurre afecta a lo que me importa",
      "Valoración secundaria=Juicio sobre las opciones y los recursos para afrontar algo",
      "Reevaluación (Lazarus)=Nuevo juicio de la situación conforme cambia",
      "Tema relacional=Significado de lo que está en juego entre la persona y su entorno",
      "Atribución equivocada=Achacar la activación a una causa que no es la suya",
      "Cómplice=En el experimento de 1962, actuaba con euforia o con enfado"
    ],
    g: [
      "En la teoría bifactorial, la activación aporta la ___ de la emoción.|intensidad|valencia|causa",
      "En el experimento de Schachter y Singer, unos recibieron adrenalina y otros, ___.|una sustancia inactiva|un calmante suave|una dosis doble",
      "Para Lazarus, el tema relacional de la ira es una ___.|ofensa|pérdida|duda",
      "Las réplicas del experimento de Schachter y Singer han sido ___.|débiles o parciales|sólidas y repetidas|nulas o contrarias",
      "Para Lazarus, la valoración puede ser rápida y ___.|automática|deliberada|verbal"
    ],
    tf: [
      "En el experimento de Schachter y Singer, algunos participantes activados sabían qué efectos iban a notar.|V",
      "La valoración secundaria es menos importante que la primaria.|F|El nombre engaña: ni es menos importante ni tiene que llegar siempre después.",
      "Según Lazarus, un mismo hecho puede producir emociones diferentes.|V",
      "Si una emoción depende de una interpretación, se trata de un error.|F|Muchas valoraciones son acertadas, como tener cuidado ante un perro desconocido que gruñe."
    ],
    q: [
      "Óscar corre para coger el tren, nota el pulso alto y cree que le inquieta su vecino de asiento. ¿Qué ilustra?|Una atribución equivocada|Una valoración secundaria|Un tema relacional|Achaca a otra persona una activación que viene de la carrera. Es la observación útil de Schachter y Singer.",
      "Carla se asusta por un ruido, ve que era su gato y el miedo afloja. ¿Qué concepto de Lazarus lo recoge?|La reevaluación|La valoración secundaria|El tema relacional|Vuelve a juzgar la situación con los datos nuevos. La secundaria preguntaría qué puede hacer.",
      "Blas nota que está agitado, se pregunta «¿por qué estoy así?» y busca una causa alrededor. ¿Qué teoría encaja?|La de Schachter y Singer|La de Lazarus|La de Cannon y Bard|Interpreta una activación ya presente. En Lazarus, la pregunta sería qué supone la situación para él.",
      "Al anunciarse despidos, Inés piensa: «Esto pone en peligro mi sueldo». ¿Qué tipo de valoración hace?|Primaria|Secundaria|Bifactorial|Juzga si la situación amenaza algo que le importa. La secundaria sería pensar qué puede hacer."
    ],
    inc: [
      "Sobre Schachter y Singer frente a Lazarus|Ambos sitúan la interpretación tras notar el cuerpo|Ambos dan un papel a la interpretación en la emoción|Difieren en qué es lo que se interpreta|Lazarus coloca la valoración al comienzo. Schachter y Singer, después de notar la activación."
    ],
    seq: [
      "Secuencia de la emoción según Schachter y Singer|Se nota la activación>Se busca una explicación alrededor>Se aplica una etiqueta>Se siente una emoción concreta"
    ],
    cls: [
      "Primaria o secundaria, según Lazarus|Primaria: «me juego la plaza»; «esto me perjudica»|Secundaria: «puedo pedir ayuda»; «me falta tiempo para prepararlo»; «sé cómo manejarlo»"
    ] },
  { t: "¿Emociones de serie o hechas a medida?",
    tip: "Para Ekman (1992), las emociones básicas son programas heredados con una señal facial propia. Para Barrett (2017), el cerebro construye cada emoción con interocepción, predicción y conceptos aprendidos. Siegel et al. (2018) hallaron cambios corporales, pero sin un patrón claro por emoción. Encaja mejor con Barrett, aunque no cierra el debate.",
    v: [
      "Emociones básicas (Ekman)=Respuestas heredadas con una señal facial característica",
      "Emoción construida=Se compone en el momento con materiales más generales",
      "Lisa Feldman Barrett=Autora que en 2017 defendió que el cerebro compone cada episodio",
      "Predicción=Lo que la experiencia previa hace esperar en una situación",
      "Conceptos aprendidos=Categorías como «susto» o «respeto»",
      "Programa del miedo=Para Ekman, coordina cara, cuerpo y conducta",
      "Siegel et al. (2018)=Reunieron 202 estudios de laboratorio sobre el cuerpo y la emoción",
      "Metaanálisis=Análisis conjunto de investigaciones previas"
    ],
    g: [
      "En Siegel et al. (2018), la activación media cambió en el ___ de las variables corporales.|59,4 %|20,2 %|95,4 %",
      "Para Ekman, la cultura enseña cuándo mostrar la emoción, sin ___.|crearla|disimularla|modularla",
      "Entre las posturas de Ekman y Barrett se discute cuánto viene organizado de ___.|antemano|improviso|repente",
      "Los estudios que reunieron Siegel et al. (2018) no midieron la ___.|inteligencia emocional|respuesta fisiológica|activación corporal",
      "Si las señales varían con el contexto, percibir bien exige estar dispuesto a ___.|preguntar|memorizar|imitar"
    ],
    tf: [
      "Tanto Ekman como Barrett admiten que la biología cuenta y que el aprendizaje modula lo que se siente.|V",
      "Para Barrett, una emoción construida es una emoción falsa.|F|Un billete también es una construcción social y con él se paga la compra.",
      "Los defensores de los programas básicos alegan que las emociones de laboratorio son suaves.|V",
      "Siegel et al. (2018) hallaron una huella corporal exclusiva de la ira.|F|Las respuestas variaron mucho según la persona y la situación."
    ],
    q: [
      "Una pulsera promete distinguir la ira del entusiasmo a partir del pulso. ¿Qué objeción procede?|El pulso solo indica activación|El pulso solo indica valencia|El pulso apenas cambia al emocionarse|Para saber qué emoción hay, hacen falta el contexto y lo que cuenta la persona.",
      "Una niña aprende la palabra «nostalgia» y con ella da sentido a lo que nota en el cuerpo. ¿Qué teoría lo explica mejor?|La de la emoción construida|La de las emociones básicas|La de Cannon y Bard|Los conceptos adquiridos con el lenguaje y la cultura son uno de los materiales que propone Barrett.",
      "¿Qué lectura de Siegel et al. (2018) es más prudente?|Encaja mejor con Barrett, sin zanjar|Encaja mejor con Ekman, sin zanjar|Da la razón a Barrett y zanja el tema|El patrón podría estar en la combinación de cara, cuerpo y conducta, según los defensores de Ekman.",
      "Un formador dice que basta con aprender un código de gestos para saber qué sienten los demás. ¿Qué da por hecho?|Que las señales son fijas|Que las señales son aprendidas|Que las señales son ambiguas|Si las señales varían, hay que conocer además a la persona y atender a la situación."
    ],
    inc: [
      "Sobre los materiales de la emoción según Barrett|Un programa facial heredado|Las sensaciones del interior del cuerpo|Las categorías ligadas al lenguaje|El programa heredado es de Ekman. Barrett habla de interocepción, predicción y conceptos aprendidos."
    ],
    seq: [],
    cls: [
      "¿A qué postura corresponde cada idea?|Emociones básicas (Ekman): el miedo viene preparado por la evolución; cada emoción tiene su señal facial|Emoción construida (Barrett): el cerebro anticipa y da sentido; los conceptos forman parte de la emoción"
    ] },
  { t: "Qué se lleva cada teoría a la práctica",
    tip: "LeDoux (2012) separa los circuitos de supervivencia, que organizan defensas, del miedo sentido de forma consciente. Cada teoría ilumina una habilidad: atender al cuerpo, preguntarse de dónde viene la activación, revisar la interpretación o ampliar el vocabulario. Combinarlas no las hace compatibles, y revisar la valoración solo ayuda si hay otra lectura razonable.",
    v: [
      "Joseph LeDoux=En 2012 separó la reacción defensiva del miedo sentido",
      "Circuitos de supervivencia=Detectan amenazas y organizan defensas",
      "Aportación de James-Lange=Atender a las señales corporales",
      "Aportación de Cannon-Bard=No deducir la emoción solo del pulso",
      "Aportación de Schachter-Singer=Preguntarse de dónde viene la activación",
      "Aportación de Lazarus=Revisar la interpretación y los recursos",
      "Aportación de Ekman=Prestar atención a las señales de los demás",
      "Aportación de Barrett=Ampliar el vocabulario emocional"
    ],
    g: [
      "Que se active una defensa no equivale a ___ miedo de forma consciente.|sentir|mostrar|provocar",
      "Revisar la interpretación es el antecedente de la estrategia llamada ___.|reevaluación|supresión|distracción",
      "Disponer de más palabras para lo que se siente conecta con la ___ emocional.|granularidad|labilidad|asimetría",
      "Los animales, ___ los humanos, tienen circuitos de supervivencia.|incluidos|excepto|frente a",
      "Revisar la valoración ayuda cuando hay margen para otra lectura ___.|razonable|agradable|inmediata"
    ],
    tf: [
      "Quedarse inmóvil puede ser una defensa organizada por los circuitos de supervivencia.|V",
      "Tomar una idea útil de cada teoría las hace compatibles.|F|Las teorías se contradicen en puntos importantes, aunque cada una ilumine una habilidad.",
      "En un mismo episodio se puede atender al cuerpo, a las palabras y a la valoración.|V",
      "Todos los autores usan la palabra «miedo» con el mismo significado.|F|Unos hablan de la reacción defensiva y otros, de la vivencia consciente."
    ],
    q: [
      "Un ratón se queda inmóvil ante una amenaza. Según LeDoux (2012), ¿qué se puede afirmar?|Que se activó un circuito defensivo|Que siente miedo de forma consciente|Que aprendió el concepto de miedo|La defensa se observa. De ella no se deduce que haya una vivencia consciente de miedo.",
      "Hugo sufre burlas continuas en clase y le proponen «verlo de otra manera». ¿Qué necesita sobre todo?|Que cambie la situación|Que amplíe su vocabulario|Que atienda más a su pulso|No hay otra lectura razonable de unas burlas continuas. Hace falta la ayuda del centro.",
      "Marga cree que está enfadada, pero repara en que no ha comido ni dormido. ¿Qué teoría inspira ese paso?|La de Schachter y Singer|La de Barrett|La de Ekman|Se pregunta de dónde viene su activación antes de ponerle una etiqueta.",
      "Eva pasa de decir «estoy fatal» a decir «me siento humillada». ¿Qué teoría inspira ese paso?|La de Barrett|La de Ekman|La de James-Lange|Afinar las palabras es la aportación práctica de la emoción construida."
    ],
    inc: [
      "Una mujer se topa con un perro suelto. Sobre cómo lo explica cada teoría|Para Barrett, se dispara un programa heredado|Para Lazarus, juzga que hay peligro|Para Cannon-Bard, se asusta y se activa a la vez|El programa heredado es de Ekman. Para Barrett, da sentido a lo que nota con el concepto de miedo."
    ],
    seq: [
      "Teorías de la emoción, de la más antigua a la más reciente|James-Lange>Cannon-Bard>Schachter y Singer>Lazarus>Emoción construida de Barrett"
    ],
    cls: [] }
] },
{ n: 8, t: "El cerebro sin leyendas", cap: 3, pir: "media", mods: [
  { t: "De tres cerebros a una red",
    tip: "Papez (1937) propuso un circuito y MacLean lo amplió. De MacLean proceden el sistema límbico y el cerebro triuno, hoy superado: la evolución no apiló capas ni repartió las funciones entre ellas (Cesario et al., 2020). La neuroimagen apunta a redes comunes a varias emociones, y no a una región por emoción.",
    v: [
      "Circuito de Papez=Propuesta de 1937 con estructuras conectadas para la emoción",
      "Sistema límbico=Etiqueta tradicional del «cerebro emocional»",
      "Cerebro triuno=Modelo de tres capas superpuestas, hoy superado",
      "Paul MacLean=Recuperó y amplió en 1949 la propuesta de Papez",
      "Cesario et al. (2020)=Recuerdan que la neurobiología descartó las capas añadidas",
      "Lindquist et al. (2012)=Hallaron poca evidencia de una región propia por emoción",
      "Hamann (2012)=Defiende que hay correlatos cerebrales, aunque no uno a uno",
      "Neocórtex=Parte dedicada a razonar en el modelo de MacLean"
    ],
    g: [
      "El circuito de Papez unía el hipocampo, el hipotálamo, el tálamo anterior y la corteza ___.|cingulada|prefrontal|parietal",
      "Varias piezas del circuito de Papez resultaron más importantes para la ___.|memoria|emoción|visión",
      "En el cerebro triuno, la parte reptiliana se dedicaría a la ___.|supervivencia|emoción|memoria",
      "Los lagartos y los humanos comparten ___.|antepasados|conceptos|normas",
      "Las redes que describen Lindquist et al. (2012) son ___ a varias emociones.|comunes|ajenas|opuestas"
    ],
    tf: [
      "Los demás vertebrados tienen regiones cerebrales comparables a las nuestras.|V",
      "Los autores coinciden en qué estructuras forman el sistema límbico.|F|Ni siquiera hay acuerdo sobre cuáles incluir, aunque la etiqueta se siga usando.",
      "La corteza participa en las emociones.|V",
      "Como salen más fibras hacia la corteza que en sentido contrario, la emoción manda.|F|El número de fibras no dice quién influye más, y las conexiones van en los dos sentidos."
    ],
    q: [
      "Un ponente explica una pelea diciendo que «el reptil de dentro tomó el mando». ¿Qué error comete?|Reparte las funciones por capas|Confunde el tálamo con la amígdala|Deduce la emoción de una imagen|Sugiere que una parte primitiva se impuso a la persona. Las regiones trabajan juntas y no por pisos.",
      "¿Qué idea de Papez dejó huella?|La emoción depende de estructuras conectadas|La emoción se localiza en un punto aislado|La emoción es ajena a las respuestas del cuerpo|Su circuito conectaba la vivencia con las respuestas corporales, aunque varias piezas sirvan más a la memoria.",
      "¿En qué coinciden Lindquist et al. (2012) y Hamann (2012)?|En negar una zona única por emoción|En negar todo correlato cerebral|En asignar una capa a cada emoción|Hamann defiende que hay correlatos, pero sin correspondencia de una emoción con una sola zona.",
      "Tras un día agotador, Tomás grita a su hermana por una tontería. ¿Qué explicación encaja con la visión en red?|Varias influencias actúan a la vez|Una parte primitiva vence a otra|Una sola región decide la respuesta|Trabajan a la vez la memoria, el cansancio, la lectura de la situación y el cuerpo activado."
    ],
    inc: [
      "Sobre la evolución del cerebro|Fue añadiendo capas nuevas a las antiguas|Modificó las regiones según el linaje|Siguió actuando también en los reptiles|Las regiones se modificaron de maneras distintas en cada linaje. No hubo pisos superpuestos."
    ],
    seq: [
      "Historia del cerebro emocional|Papez propone un circuito>MacLean lo recupera y lo amplía>MacLean da forma al cerebro triuno>Cesario et al. recuerdan que las capas están descartadas"
    ],
    cls: [] },
  { t: "Lo que hace la amígdala",
    tip: "La amígdala está en el lóbulo temporal medial, delante del hipocampo, y contribuye a detectar y aprender lo relevante, sea bueno o malo. No es la sede única del miedo. La vía rápida va del tálamo a la amígdala y la lenta pasa por la corteza, pero su peso en humanos se discute. La respuesta a la amenaza se distingue del miedo consciente.",
    v: [
      "Amígdala=Núcleos con forma de almendra, presentes en los dos hemisferios",
      "Caso SM=Mujer con una lesión bilateral que no buscaba la información de los ojos",
      "Adolphs et al. (2005)=Estudiaron cómo miraba las caras una paciente",
      "Vía rápida=Ruta que va directamente del tálamo a la amígdala",
      "Vía lenta=Ruta que analiza la información con más detalle",
      "LeDoux y Pine (2016)=Separan la respuesta a la amenaza del miedo consciente",
      "Pessoa y Adolphs (2010)=Sostienen que la información se reparte por muchas rutas",
      "Secuestro de la amígdala=Expresión popularizada por Goleman"
    ],
    g: [
      "La amígdala se sitúa justo ___ del hipocampo.|delante|detrás|encima",
      "La amígdala se encuentra en la parte medial del lóbulo ___.|temporal|frontal|parietal",
      "El esquema de las dos vías se apoya sobre todo en estudios con ___.|roedores y sonidos|primates e imágenes|humanos y palabras",
      "La información que lleva la vía rápida es ___.|tosca|detallada|consciente",
      "El miedo consciente se estudia a partir de ___.|lo que cuenta la persona|lo que se mide en sangre|lo que hace el cuerpo"
    ],
    tf: [
      "La amígdala responde también a lo novedoso y a la recompensa.|V",
      "La lesión de SM le impedía interpretar la expresión de miedo en cualquier circunstancia.|F|La reconocía con normalidad cuando le indicaban que mirase a los ojos.",
      "La respuesta a la amenaza puede activarse sin que la persona se dé cuenta.|V",
      "Al perder los nervios, la amígdala manda mientras el resto del cerebro queda apagado.|F|Intervienen muchas regiones, y cuentan también el cansancio, el alcohol o una discusión anterior."
    ],
    q: [
      "Tras un tratamiento, a Félix ya no se le dispara el pulso ante los perros, pero siente el mismo miedo. ¿Qué distinción lo explica?|Respuesta defensiva y miedo consciente|Información tosca e información detallada|Emoción básica y emoción construida|LeDoux y Pine (2016) separan ambos sistemas. Un tratamiento puede cambiar uno más que el otro.",
      "Paula salta ante una cuerda que parecía una serpiente y enseguida se ríe. Según LeDoux, ¿qué permite la corrección?|La vía lenta|La vía rápida|La vía refleja|Pasa por la corteza y analiza mejor la información. La rápida explicaría el salto inicial.",
      "¿Qué cautela exige el caso SM?|Procede de una sola persona|Procede de estudios con roedores|Procede de una lesión unilateral|Es valioso por su detalle, pero hay que generalizar con prudencia. La lesión afectaba a las dos amígdalas.",
      "Álvaro insulta a un compañero y se excusa: «Fue mi amígdala». ¿Qué respuesta es más adecuada?|La responsabilidad sigue siendo suya|La amígdala solo interviene en el miedo|La corteza no participa en un enfado|La expresión «secuestro» no sirve como excusa. La conducta implica a muchas regiones y a la persona."
    ],
    inc: [
      "Sobre las funciones de la amígdala|Es la sede única del miedo|Interviene al aprender qué anuncia dolor|Ayuda a dirigir la atención|Contribuye a detectar lo relevante, sea bueno o malo. En el miedo consciente influye, pero no basta."
    ],
    seq: [
      "Recorrido de la vía lenta|Tálamo>Corteza>Amígdala"
    ],
    cls: [
      "Dos sistemas que suelen confundirse|Respuesta a la amenaza: defensas; cambios corporales; papel central de la amígdala|Miedo consciente: vivencia de tener miedo; procesos ligados a la consciencia"
    ] },
  { t: "Frenar, mirar de otra manera",
    tip: "Al reevaluar aumenta la actividad en regiones de control cognitivo y en la corteza temporal lateral, y se modula la amígdala (Buhle et al., 2014). La resonancia funcional da una señal indirecta, y deducir una emoción de una región activa es una inferencia inversa. En Barbey et al. (2014), la IE capacidad compartía buena parte de su red con la inteligencia general.",
    v: [
      "Reevaluación=Estrategia que moviliza regiones de control y modula la amígdala",
      "Buhle et al. (2014)=Combinaron 48 estudios de neuroimagen",
      "Barbey et al. (2014)=Estudiaron a 152 pacientes con lesiones localizadas",
      "Inferencia inversa=Deducir qué siente alguien a partir de una región activa",
      "Resonancia magnética funcional=Registra cambios en la oxigenación de la sangre",
      "Corteza temporal lateral=Región relacionada con el significado",
      "Corteza prefrontal ventromedial=Supuesto eslabón que no se activó de forma consistente",
      "Inteligencia general=Comparte buena parte de su red cerebral con la IE capacidad"
    ],
    g: [
      "La resonancia funcional ofrece una señal ___ de la actividad neuronal.|indirecta|directa|eléctrica",
      "Las manchas de color indican dónde una comparación superó un umbral ___.|estadístico|emocional|clínico",
      "Barbey et al. (2014) midieron la inteligencia emocional con el ___.|MSCEIT|TMMS|TEIQue",
      "En Barbey et al. (2014), una IE baja se asoció a daños en una red frontal, temporal y ___.|parietal|occipital|cerebelosa",
      "Al reevaluar aumentaba la actividad en regiones asociadas al control ___.|cognitivo|motor|hormonal"
    ],
    tf: [
      "Al reevaluar se modulaba la respuesta de la amígdala en ambos hemisferios.|V",
      "En una imagen de resonancia, las zonas sin color están apagadas.|F|El resto del cerebro sigue trabajando mientras se hace la tarea.",
      "Compartir una red cerebral no convierte dos capacidades en la misma.|V",
      "Los resultados de Barbey et al. (2014) valen también para la IE medida con cuestionarios.|F|Midieron la IE con problemas. Un cuestionario recoge cómo se ve la persona a sí misma."
    ],
    q: [
      "Un amigo no contesta a Sonia. Cree que la ignora y después piensa que irá conduciendo. ¿Qué ha hecho?|Una reevaluación|Una supresión|Una inferencia inversa|Cambia la interpretación y con ella el efecto emocional. No oculta lo que siente.",
      "Una región aparece activa cuando alguien se regula. ¿Qué datos ayudan más a saber si es necesaria?|Los de personas con lesiones|Los de otras tareas de resonancia|Los de cuestionarios de emoción|Que una zona participe no prueba que haga falta. Ver qué ocurre cuando está dañada informa más.",
      "Gema, sin ninguna lesión, puntúa bajo en el MSCEIT. ¿Qué cabe deducir sobre su cerebro?|Nada que apunte a un daño|Un daño en la red frontal|Una amígdala poco activa|El estudio partió de pacientes con lesiones. Una puntuación baja no autoriza a sospechar un daño.",
      "¿Qué descripción de la reevaluación es más fiel a los datos?|Buscar otra versión de la historia|Someter a una amígdala irracional|Desconectar las regiones emocionales|El relato de una corteza que aplasta a la amígdala traslada el cerebro triuno a un vocabulario moderno."
    ],
    inc: [
      "Sobre lo que sugiere el estudio de Barbey et al. (2014)|Razón y emoción usan cerebros separados|La personalidad guarda también relación|Un problema emocional exige comprender lenguaje|La red coincidía en buena parte con la de la inteligencia general, lo que contradice esa separación."
    ],
    seq: [
      "Una reevaluación paso a paso, mientras se espera una nota|Pensar que la demora significa un suspenso>Sentir angustia>Encontrar otra explicación de la demora>Notar que la angustia baja un poco"
    ],
    cls: [] },
  { t: "Neurociencia en el aula, con cuidado",
    tip: "La neuroeducación busca unir neurociencia, psicología y práctica docente. Una imagen cerebral no demuestra que un método funcione: hay que probarlo en clase con un grupo de comparación. Entre los neuromitos figuran el 10 % del cerebro, los estilos de aprendizaje y las personas de un solo hemisferio. Ninguna molécula equivale a una emoción.",
    v: [
      "Neuroeducación=Puente entre la neurociencia, la psicología y la práctica docente",
      "Neuromito=Idea falsa o exagerada sobre el cerebro que suena a ciencia",
      "Kurt Fischer=Impulsó el diálogo entre cerebro y aula con un programa universitario",
      "Howard-Jones (2014)=Advirtió de la difusión de ideas falsas sobre el cerebro",
      "Dopamina=Se relaciona con la motivación, la anticipación y las recompensas",
      "Serotonina=Participa en funciones diversas, como el sueño o el apetito",
      "Endorfinas=Contribuyen a aliviar el dolor",
      "Grupo de comparación=Permite saber si un método mejora lo que se habría logrado sin él"
    ],
    g: [
      "La revista que impulsó Kurt Fischer se titula Mind, Brain, and ___.|Education|Emotion|Behavior",
      "Howard-Jones (2014) advirtió de los neuromitos extendidos entre el ___ de distintos países.|profesorado|alumnado|personal sanitario",
      "Según un neuromito, adaptar la clase al estilo de cada alumno ___ el aprendizaje.|mejora|empeora|retrasa",
      "En el cerebro, la serotonina actúa como ___.|neurotransmisor|hormona|receptor",
      "Un buen programa de educación emocional se defiende con resultados ___.|educativos|cerebrales|hormonales"
    ],
    tf: [
      "El alumnado puede tener preferencias sobre la forma de aprender.|V",
      "Buena parte de un cerebro sano permanece sin usar.|F|Se usa todo: ninguna zona sana espera desocupada.",
      "Una misma sustancia hace cosas distintas según dónde y cuándo actúe.|V",
      "Si un folleto exagera con el cerebro, la actividad que anuncia es inútil.|F|La exageración no prueba que sea inútil. Significa que todavía hay que comprobarlo."
    ],
    q: [
      "Una academia muestra imágenes cerebrales para avalar su método. ¿Qué prueba debería pedir el colegio?|Mejoras frente a otro grupo de alumnos|Imágenes de más regiones cerebrales|Opiniones de quienes imparten el curso|Una imagen cerebral no demuestra que un método docente funcione. Hay que probarlo en clase.",
      "Un tutor quiere «subir la serotonina» para que su clase esté feliz. ¿Qué objeción es más adecuada?|Iguala una molécula con una emoción|Confunde la serotonina con la dopamina|Olvida que la serotonina alivia el dolor|Ninguna molécula equivale a una emoción. Aliviar el dolor es propio de las endorfinas.",
      "A Leo le dicen que es «de hemisferio derecho» y que por eso no se le dan los números. ¿Qué error hay?|Exagera la lateralización de funciones|Niega que haya funciones lateralizadas|Confunde un hemisferio con una capa|Algunas funciones están lateralizadas, pero ambos hemisferios cooperan. No hay personas de uno solo.",
      "¿Para qué sirve quitar la palabra «neuro» al valorar un curso?|Para ver si la propuesta se sostiene|Para saber si es apto para esa edad|Para calcular cuánto dura la mejora|Los nombres de regiones cerebrales no mejoran un programa. Lo que cuenta es qué se hace y qué logra."
    ],
    inc: [
      "Sobre la distancia entre el laboratorio y el aula|Un cambio cerebral prueba que se aprende más|Hay muchos escalones entre neurona y clase|Conviene saber cuánto duran las mejoras|Que una tarea cambie la actividad de una región no revela si el método mejora el aprendizaje."
    ],
    seq: [],
    cls: [] }
] }
);

// SAIMAP Psicología · Emocional · Unidades 09–12
window.COURSE.units.push(
{ n: 9, t: "Cuatro cosas que se pueden hacer bien", cap: 4, pir: "alta", mods: [
  { t: "Percibir, usar, comprender y manejar",
    tip: "Mayer y Salovey (1997) entienden la inteligencia emocional como una capacidad mental: razonar sobre las emociones y servirse de ellas para pensar mejor. La reparten en cuatro ramas, de la más básica a la más compleja. La segunda consiste en facilitar el pensamiento, no en facilitar emociones, y la cuarta no equivale a estar siempre en calma.",
    v: [
      "Modelo de habilidad=Entiende la IE como una capacidad mental que se evalúa con problemas",
      "Percibir emociones=Reconocerlas en una cara, una voz, una obra artística o el propio cuerpo",
      "Facilitar el pensamiento=Tener en cuenta lo que se siente para dirigir la atención o juzgar",
      "Comprender emociones=Ponerles nombre, conocer sus causas y prever cómo se transforman",
      "Manejar emociones=Regular las propias e influir en las ajenas para alcanzar un fin",
      "Rama=Cada una de las cuatro partes en que se reparte la capacidad",
      "Mayer y Salovey (1997)=Propusieron cuatro habilidades ordenadas por su complejidad",
      "Lectura como hipótesis=Tratar lo que creemos que siente otro como algo por confirmar"
    ],
    g: [
      "El modelo parte de que las emociones contienen ___.|información|motivación|energía",
      "La rama más compleja del modelo es la de ___ las emociones.|manejar|comprender|percibir",
      "Expresar con precisión lo que uno siente pertenece a la rama de ___.|percibir|manejar|comprender",
      "Distinguir una mezcla de pena y alivio corresponde a la rama de ___.|comprender|percibir|manejar",
      "La segunda rama consiste en facilitar ___.|el pensamiento|las emociones|las relaciones"
    ],
    tf: [
      "Avivar una emoción desagradable puede ser una forma de manejarla.|V",
      "La motivación y el optimismo forman parte de la rama de manejo.|F|Son propios de los modelos mixtos y de rasgo. El modelo de habilidad se limita a cuatro capacidades.",
      "Razonar bien sobre emociones incluye buscar datos que puedan corregir la primera impresión.|V",
      "Las ramas se ordenan según el momento en que intervienen durante una emoción.|F|El orden va de lo más básico a lo más complejo. No describe las fases de una emoción."
    ],
    q: [
      "Elsa se nota algo inquieta y decide corregir erratas, porque así repasa mejor. Deja el diseño del cartel para otro día. ¿Qué rama destaca?|Facilitar el pensamiento|Comprender las emociones|Expresar las emociones|Ajusta la tarea al estado en que se encuentra. Usa la emoción para pensar mejor, no para explicarla.",
      "Rocío recuerda que a su compañero le dan hoy una nota importante y piensa que sus nervios acabarán pronto en alivio. ¿Qué rama destaca?|Comprender|Percibir|Manejar|Busca la causa y prevé cómo cambiará la emoción. Aún no ha hecho nada para influir en ella.",
      "¿Qué se deriva de entender la IE como una capacidad mental?|Que hay respuestas mejores y peores|Que se confunde con la capacidad verbal|Que cada persona es su mejor juez|Por eso se evalúa con problemas. Las diferencias entre personas están en la destreza para usar la información emocional.",
      "Darío conserva parte de su enfado para defender con firmeza una queja justa, sin insultar a nadie. ¿Qué muestra?|Un manejo orientado a un fin|Un fallo por no calmarse|Una percepción poco precisa|Manejar puede ser reducir, mantener o aumentar una emoción, según lo que convenga."
    ],
    inc: [
      "Sobre el manejo de las emociones|Su meta es recuperar siempre la calma|Puede dirigirse a emociones de otras personas|Procura no perder la información que traen|Según lo que convenga, manejar puede ser también mantener o aumentar una emoción."
    ],
    seq: [
      "Ramas del modelo de Mayer y Salovey, de la más básica a la más compleja|Percibir emociones>Facilitar el pensamiento>Comprender emociones>Manejar emociones"
    ],
    cls: [
      "Rama que se pone en juego|Percibir: notar la tensión en una voz; captar la tristeza de un cuadro; advertir el enfado en el propio cuerpo|Comprender: deducir de dónde viene un disgusto; poner nombre a una mezcla; prever en qué se convertirá|Manejar: calmar a un amigo; animar a un equipo abatido; esperar para hablar en privado"
    ] },
  { t: "Dos áreas y una escalera",
    tip: "Percibir y facilitar forman el área experiencial. Comprender y manejar, la estratégica. Joseph y Newman (2010) convirtieron la jerarquía de 1997 en el modelo en cascada, sin facilitación, y asociaron cada eslabón con una característica conocida. Es un modelo teórico apoyado en asociaciones: no demuestra que mejorar un eslabón arrastre a los siguientes.",
    v: [
      "Área experiencial=Captar la emoción y ponerla en relación con lo que se piensa",
      "Área estratégica=Razonar sobre la emoción y decidir qué hacer con ella",
      "Modelo en cascada=Secuencia de eslabones emocionales que termina en el rendimiento",
      "Joseph y Newman (2010)=Dieron forma de secuencia más precisa a la jerarquía de 1997",
      "Trabajo emocional=Regular lo que se siente o se muestra porque el puesto lo exige",
      "Responsabilidad=Rasgo de quien es cuidadoso y constante",
      "Neuroticismo=Tendencia a vivir emociones desagradables con frecuencia",
      "Jerarquía=Organización en la que lo superior se sirve de lo inferior"
    ],
    g: [
      "En el modelo en cascada, la percepción se asocia con la ___.|responsabilidad|capacidad cognitiva|extraversión",
      "La regulación se asocia con el neuroticismo en sentido ___.|inverso|directo|variable",
      "El metaanálisis de Joseph y Newman reunió datos sobre la IE en ___.|el trabajo|la escuela|la familia",
      "La rama que Joseph y Newman dejaron fuera de su secuencia es la ___.|facilitación|percepción|comprensión",
      "Advertir de un vistazo que alguien llega disgustado depende del área ___.|experiencial|estratégica|cognitiva"
    ],
    tf: [
      "En la vida diaria, comprender mejor a alguien puede cambiar lo que se percibe en su cara.|V",
      "Que los datos encajen con la cascada demuestra que entrenar la percepción lleva a regular mejor.|F|Son asociaciones entre variables. Hacen verosímil el modelo, sin probar que un eslabón arrastre a otros.",
      "Quien detecta bien las emociones ajenas acierta también al explicar sus causas.|F|Pueden ir por separado: se puede captar un disgusto sin entender de dónde viene.",
      "El modelo de 1997 ya planteaba que unas habilidades se apoyan en otras.|V"
    ],
    q: [
      "Vera ve que un cliente tiembla y habla deprisa. Lo toma por mala educación y le contesta mal. ¿En qué eslabón está el fallo?|En la comprensión|En la percepción|En la regulación|Ha advertido las señales, pero las interpreta mal. El error está en la causa que atribuye.",
      "Hugo sabe que un usuario grita por miedo y qué convendría hacer. Tras doce horas de turno, le grita también. ¿Qué conviene mirar?|Su regulación y sus condiciones|Su percepción y su vocabulario|Su comprensión y sus estudios|Percibe y entiende, pero no regula. También cuentan las exigencias del puesto.",
      "Amaya tarda en captar los gestos, pero, si le cuentan lo sucedido, explica con finura qué siente cada uno. ¿Qué área destaca en ella?|La estratégica|La experiencial|Las dos por igual|Razona bien sobre las emociones aunque le cueste captarlas. Las dos áreas pueden estar desniveladas.",
      "¿Qué añadió el modelo en cascada a la jerarquía de 1997?|Una característica ligada a cada eslabón|Una quinta rama dedicada a la motivación|Una forma nueva de puntuar los problemas|Vinculó cada eslabón con la responsabilidad, la capacidad cognitiva o el neuroticismo."
    ],
    inc: [
      "Sobre la IE capacidad y el desempeño según Joseph y Newman (2010)|Ayudaba más con poco trabajo emocional|Ayudaba en puestos como la atención al público|Se estudió con datos correlacionales|Se asociaba a rendir mejor si el trabajo emocional era alto, como en la atención al público, y a rendir peor si era bajo."
    ],
    seq: [
      "Eslabones del modelo en cascada|Percepción>Comprensión>Regulación>Desempeño"
    ],
    cls: [
      "Área del modelo a la que pertenece cada habilidad|Experiencial: percibir emociones; facilitar el pensamiento; elegir tarea según el ánimo|Estratégica: comprender emociones; manejar emociones; explicar la causa de un enfado"
    ] },
  { t: "El modelo se revisa",
    tip: "La revisión de 2016 conserva las cuatro ramas, ordena la postura en siete principios y sitúa la IE entre las inteligencias calientes. Medida como capacidad, se relaciona con la inteligencia, sobre todo en la rama de comprender (,43), y de forma modesta en las demás (Olderbak et al., 2019). La división entre lo fluido y lo cristalizado sigue siendo una hipótesis.",
    v: [
      "Siete principios=Forma en que la revisión de 2016 ordenó la postura de sus autores",
      "Inteligencias calientes=Las que razonan sobre asuntos que nos importan y nos afectan",
      "Inteligencia personal=Razona sobre la personalidad propia y ajena",
      "Inteligencia social=Se ocupa de los grupos y las relaciones",
      "Anticipación afectiva=Prever cómo se sentirá alguien en una situación futura",
      "Componente fluido=Procesa información emocional con rapidez",
      "Componente cristalizado=Lo que se sabe de las emociones por la experiencia y la cultura",
      "Olderbak et al. (2019)=Metaanálisis sobre la relación de cada rama con la inteligencia"
    ],
    g: [
      "La revisión de 2016 describe la IE como una inteligencia ___.|amplia|secundaria|general",
      "La división de la IE en fluida y cristalizada es una propuesta de ___.|Fiori y Vesely-Maillefer|Extremera y Fernández-Berrocal|Joseph y Newman",
      "En psicología, una correlación cercana a ,20 suele considerarse ___.|modesta|apreciable|nula",
      "Los números no son objeto de una inteligencia caliente porque, en principio, nos resultan ___.|indiferentes|complicados|desconocidos",
      "En Olderbak et al. (2019), la correlación está corregida por los errores de ___.|medida|traducción|memoria"
    ],
    tf: [
      "La revisión de 2016 mantuvo las cuatro ramas.|V",
      "Según los autores del modelo, resolver bien un problema emocional garantiza actuar bien.|F|Uno de sus principios advierte de lo contrario: acertar no garantiza actuar bien en la vida diaria.",
      "El metaanálisis de 2019 confirmó que unas ramas son fluidas y otras, cristalizadas.|F|Dentro de cada rama, la relación con ambas inteligencias era equivalente. No apareció ese reparto.",
      "Comprender emociones exige saber que se muestran de forma distinta según el lugar.|V"
    ],
    q: [
      "Marcos duda si invitar a su madre, viuda reciente, a una fiesta en el salón donde ella se casó. Trata de imaginar cómo lo vivirá. ¿Qué pone en juego?|La anticipación afectiva|La inteligencia personal|El componente fluido|Intenta prever un sentimiento futuro. Es una de las novedades que incorporó la revisión de 2016.",
      "Inés destaca en un test de inteligencia general. ¿Qué cabe esperar de su IE medida como capacidad?|Cierta ventaja, sobre todo al comprender|Cierta ventaja, sobre todo al percibir|Una puntuación alta en las cuatro ramas|La comprensión pide vocabulario, conocimientos y razonamiento sobre causas. Con las otras ramas la relación es modesta.",
      "¿Qué ejemplo ilustra mejor el componente fluido de la IE?|Captar al vuelo una expresión fugaz|Saber qué se suele sentir en un duelo|Conocer las normas de otra cultura|Los otros dos son conocimientos acumulados, propios del componente cristalizado.",
      "¿Cómo se había medido la IE en los estudios que reunieron Olderbak et al. (2019)?|Con pruebas de capacidad|Con cuestionarios de rasgo|Con los dos tipos de medida|El metaanálisis incluyó solo medidas de capacidad. No informa sobre la IE rasgo."
    ],
    inc: [
      "Sobre las inteligencias calientes|La espacial es uno de sus ejemplos|La emocional se incluye entre ellas|Tratan asuntos que nos afectan|Las figuras geométricas nos dejan en principio indiferentes. Son calientes la emocional, la personal y la social."
    ],
    seq: [],
    cls: [] },
  { t: "¿Sobra una rama?",
    tip: "Las tareas de facilitación se mezclan a menudo con las de otras ramas, y por eso muchos investigadores trabajan con tres. El MSCEIT 2 mantiene cuatro dominios y no ha cerrado el debate. El modelo recibe otras dos críticas: que es restringido y que hay distancia entre saber y hacer, porque un test recoge el rendimiento máximo y la vida pide conducta típica.",
    v: [
      "Modelo de tres ramas=Versión que conserva percepción, comprensión y manejo",
      "Conectar=Nombre que recibe el segundo dominio en el MSCEIT 2",
      "Fiabilidad=Grado en que los ejercicios de una escala funcionan de forma coherente",
      "Modelo restringido=Crítica al enfoque de habilidad por lo que deja fuera",
      "Rendimiento máximo=Lo mejor que alguien responde cuando se concentra y se sabe evaluado",
      "Conducta típica=Lo que se hace un día cualquiera, con prisa y con sueño",
      "MacCann et al. (2014)=Trabajo en el que la segunda rama no se separó bien de las demás",
      "Habilidades sociales=Iniciar una conversación o negociar, ausentes en las cuatro ramas"
    ],
    g: [
      "En el MSCEIT 2, la correlación de ,91 se da entre comprender y ___.|manejar|percibir|conectar",
      "Servirse de una emoción para pensar mejor se parece mucho a ___.|manejarla|percibirla|expresarla",
      "Para sus defensores, un concepto acotado tiene la ventaja de que se puede ___.|poner a prueba|medir sin error|aplicar a todo",
      "Saber la respuesta y no aplicarla a última hora del día separa el rendimiento máximo de la conducta ___.|típica|ideal|experta",
      "Si las cuatro habilidades fueran distintas, sus pruebas deberían formar cuatro ___ reconocibles.|grupos|niveles|fases"
    ],
    tf: [
      "El MSCEIT 2 ha zanjado el debate a favor de las cuatro ramas.|F|Conserva cuatro dominios, pero están muy relacionados y el segundo tiene una fiabilidad baja.",
      "Que la facilitación no se separe bien puede deberse a la medida y no solo al concepto.|V",
      "En el MSCEIT 2, un solo factor simple describía los datos mejor que cuatro dominios.|F|Encajaban mejor cuatro dominios, aunque muy relacionados entre sí.",
      "Una buena puntuación indica que se dispone del conocimiento, aunque no siempre se aplique.|V"
    ],
    q: [
      "Una enfermera elige en un test la mejor respuesta ante un familiar airado. En plena guardia le contesta con sarcasmo. ¿Qué conclusión es más razonable?|Lo sabe, pero no lo aplicó a tiempo|El test falló al medir lo que sabe|No lo sabe, pues actuó de otro modo|Su conocimiento es real. En aplicarlo influyen la práctica, el cansancio, los hábitos y el contexto.",
      "Un equipo diseña un ejercicio de facilitación y los participantes lo resuelven regulando su ánimo. ¿Qué dificultad ilustra?|Cuesta captar esa rama sin pedir otra|Cuesta puntuar esa rama sin expertos|Cuesta explicar esa rama a los adultos|Es una de las razones por las que la facilitación no se separa bien: también puede fallar la medida.",
      "Quieres saber qué suele hacer Leo con lo que demuestra en un test de capacidad. ¿Qué necesitas?|Otras fuentes de información|Más ejercicios del mismo test|Un criterio de corrección nuevo|El test informa de lo que puede razonar en buenas condiciones, no de su conducta habitual.",
      "¿Qué dato apoya que se mantengan cuatro dominios en el MSCEIT 2?|El ajuste de los modelos comparados|La fiabilidad del segundo dominio|La relación entre comprender y manejar|Cuatro dominios relacionados ajustaban mejor que un factor simple. Los otros dos datos juegan en contra."
    ],
    inc: [
      "Sobre la distancia entre saber y hacer|Invalida el modelo de habilidad|Se nota más con prisa y cansancio|Depende también de los hábitos|No lo invalida: señala qué puede decir una buena puntuación y qué queda fuera."
    ],
    seq: [],
    cls: [
      "Qué refleja cada situación|Rendimiento máximo: elegir con calma la mejor opción de un test; resolver un caso escrito sabiéndose evaluado|Conducta típica: reaccionar un martes con sueño; contestar con prisa a un correo; responder a un alumno a última hora"
    ] }
] },
{ n: 10, t: "Una mezcla de rasgos y talentos", cap: 4, pir: "alta", mods: [
  { t: "La lista de Goleman",
    tip: "Goleman ensanchó en 1995 las ideas de Salovey y Mayer con elementos como la motivación y las relaciones. Por eso su modelo es mixto: combina capacidades con rasgos, motivos y habilidades sociales. Se le reconoce el mérito de la divulgación y se le critican la amplitud, el solapamiento con rasgos conocidos y unas promesas que van por delante de las pruebas.",
    v: [
      "Modelo mixto=Combina capacidades emocionales con rasgos, motivos y habilidades sociales",
      "Autoconciencia=Dominio de advertir lo que le ocurre a uno mismo",
      "Autogestión=Dominio de actuar sobre lo que le ocurre a uno mismo",
      "Conciencia social=Dominio de advertir lo que les ocurre a los demás",
      "Gestión de relaciones=Dominio de actuar en el trato con los demás",
      "Richard Boyatzis=Colaboró con Goleman en la lista de doce competencias",
      "Demora de la gratificación=Renunciar a una recompensa inmediata para obtener otra mejor después",
      "Solapamiento=Crítica por el parecido de varias competencias con rasgos ya conocidos"
    ],
    g: [
      "El libro con el que la mayoría de la gente conoció la IE se publicó en ___.|1995|1990|1997",
      "Goleman partió de las ideas de ___.|Salovey y Mayer|Petrides y Furnham|Reuven Bar-On",
      "La propuesta inicial de Goleman reunía ___ elementos.|cinco|cuatro|doce",
      "La reorganización en cuatro dominios se pensó sobre todo para ___.|las empresas|las escuelas|las familias",
      "Al tener en cuenta la familia y la capacidad temprana, la asociación de la prueba de la golosina se reducía en ___.|dos tercios|un tercio|un cuarto"
    ],
    tf: [
      "Incluir la motivación propia aleja la lista de Goleman del modelo de habilidad.|V",
      "Un concepto que abarca casi todo lo deseable gana capacidad para explicar.|F|Explica poco, porque cuesta decir qué queda fuera. Es la crítica de la amplitud.",
      "Watts et al. (2018) hallaron una asociación menor que la del estudio original de la golosina.|V",
      "Reconocer el mérito divulgativo de Goleman obliga a dar por probadas sus afirmaciones.|F|Se puede apreciar el libro como divulgación y buscar otras fuentes cuando se necesite evidencia."
    ],
    q: [
      "En un turno de urgencias todos notan la tensión entre dos compañeros, pero nadie sabe qué hacer con ella. ¿Qué dominio falla?|La gestión de relaciones|La conciencia social|La autoconciencia|La tensión se ha reconocido. Falta actuar sobre lo que ocurre entre los demás.",
      "En Joseph et al. (2015), la IE mixta correlacionaba ,29 con el desempeño. Al controlar otras variables, su peso quedaba en −,02. ¿Qué indica?|Que recogía rasgos útiles ya conocidos|Que medía una capacidad independiente|Que perjudicaba de hecho al desempeño|El peso propio era prácticamente nulo. Personalidad, inteligencia y autoeficacia explicaban la relación.",
      "Un curso de IE anuncia que trabaja iniciativa, liderazgo, empatía, autocontrol y perseverancia. ¿Qué crítica le corresponde mejor?|La amplitud del concepto|La circularidad del diseño|La falta de baremos propios|Si casi todo lo deseable es IE, cuesta decir qué no lo es.",
      "¿Qué elemento de la primera lista de Goleman recuerda más al modelo de habilidad?|Captar lo que sienten otros|Encontrar motivación propia|Llevar bien las relaciones|También lo recuerdan darse cuenta de lo que uno siente y manejarlo. Los otros dos abren la puerta a rasgos y trato social."
    ],
    inc: [
      "Sobre los estudios que reunieron Joseph et al. (2015)|Medían la IE con problemas|Usaban la valoración de supervisores|Permitían controlar la autoeficacia|La IE se midió con cuestionarios mixtos, es decir, preguntando."
    ],
    seq: [],
    cls: [
      "Los cuatro dominios según su función|Reconocer: autoconciencia; conciencia social|Gestionar: autogestión; gestión de relaciones"
    ] },
  { t: "Bar-On y el bienestar incluido",
    tip: "Bar-On (1997) propuso la inteligencia emocional y social, un modelo mixto con cinco componentes. El último, el estado de ánimo general, incluye felicidad y optimismo. Si con un instrumento así se predice el bienestar, hay circularidad: predictor y resultado comparten contenido. Puede quedar una relación genuina, pero con ese diseño no se sabe cuánta.",
    v: [
      "Inteligencia emocional y social=Suma de destrezas que ayudan a responder a las demandas de la vida",
      "Componente intrapersonal=Relación con uno mismo",
      "Componente interpersonal=Relación con los demás",
      "Adaptabilidad=Ajuste a los cambios",
      "Manejo del estrés=Respuesta a la presión",
      "Estado de ánimo general=Disposición afectiva de la persona",
      "Circularidad=El predictor incluye parte de lo que se quiere predecir",
      "Sánchez-Álvarez et al. (2016)=Metaanálisis de 25 estudios sobre IE y bienestar subjetivo"
    ],
    g: [
      "En el modelo de Bar-On, la asertividad pertenece al componente ___.|intrapersonal|interpersonal|de adaptabilidad",
      "Para Bar-On, la solución de problemas forma parte de ___.|la adaptabilidad|el manejo del estrés|lo intrapersonal",
      "Bar-On se preguntó por qué unas personas ___ mejor que otras las demandas de la vida.|afrontan|comprenden|recuerdan",
      "Si la misma persona contesta los dos cuestionarios, comparte en ambos su ___.|estilo de respuesta|nivel de inteligencia|grupo de referencia",
      "En Sánchez-Álvarez et al. (2016), los cuestionarios de habilidades daban con el bienestar una relación de ___.|,32|,22|,38"
    ],
    tf: [
      "El modelo de Bar-On se clasifica entre los mixtos.|V",
      "La circularidad demuestra que la IE y el bienestar no guardan relación.|F|Puede haber un componente genuino. Lo que no se puede saber con ese diseño es cuánto pesa.",
      "Un inventario amplio puede servir para hablar de cómo se percibe alguien en varios ámbitos.|V",
      "Cuanto más se relaciona un cuestionario de IE con la felicidad, mejor mide la IE.|F|La cifra puede ser alta porque su contenido ya se parece al bienestar."
    ],
    q: [
      "Una tesis mide la IE con frases sobre optimismo y luego la satisfacción vital. La correlación es alta. ¿Qué conviene hacer antes de interpretarla?|Comparar lo que preguntan ambos|Reunir una muestra mucho mayor|Repetir los mismos cuestionarios|Si comparten contenido, parte de la relación estaba asegurada. Más participantes no lo corrigen.",
      "En un inventario, Teo se ve capaz con la gente e inseguro al decidir solo. ¿Qué uso del resultado es razonable?|Abrir una conversación sobre ello|Demostrar que le falta una capacidad|Predecir si será feliz en su empleo|El inventario refleja cómo se ve. Esa diferencia da pie a conversar en una orientación.",
      "¿Qué relación entre IE y bienestar cuesta más atribuir a la circularidad?|La hallada con pruebas de rendimiento|La hallada con cuestionarios mixtos|La hallada con autoinformes de habilidad|Es más pequeña (,22), pero no nace de preguntar dos veces algo parecido a la misma persona.",
      "Con tres entregas a la vez, Lidia aguanta la presión y no toma decisiones impulsivas. ¿Qué componente de Bar-On describe mejor el caso?|Manejo del estrés|Adaptabilidad|Estado de ánimo general|Reúne la tolerancia al estrés y el control de impulsos. La adaptabilidad trata del ajuste a los cambios."
    ],
    inc: [
      "Sobre el modelo de Bar-On|Deja fuera el estado de ánimo|Incluye destrezas personales y sociales|Dio origen a un cuestionario muy usado|El estado de ánimo general es su quinto componente y uno de los rasgos que lo distinguen."
    ],
    seq: [],
    cls: [
      "Componente del modelo de Bar-On|Interpersonal: empatía; responsabilidad social|Manejo del estrés: tolerancia a la presión; control de impulsos|Estado de ánimo general: felicidad; optimismo"
    ] },
  { t: "Petrides: la imagen propia",
    tip: "Petrides y Furnham (2001) separaron la IE capacidad de la IE rasgo o autoeficacia emocional: percepciones sobre uno mismo situadas dentro de la personalidad. No es un modelo mixto, aunque use cuestionarios. Sus cuatro factores son bienestar, autocontrol, emocionalidad y sociabilidad. Aporta algo sobre los cinco grandes, pero poco, y se solapa mucho con la personalidad.",
    v: [
      "IE rasgo=Percepciones sobre las propias emociones situadas en la personalidad",
      "Cinco grandes=Factores de personalidad con los que se compara lo que añade esta teoría",
      "Factor de bienestar=En el TEIQue, el que incluye el optimismo",
      "Factor de autocontrol=En el TEIQue, el que incluye el manejo del estrés",
      "Factor de emocionalidad=En el TEIQue, el que incluye la empatía",
      "Factor de sociabilidad=En el TEIQue, el que incluye la asertividad",
      "Factor general de personalidad=Parte común a los rasgos socialmente deseables",
      "Automotivación y adaptabilidad=Facetas que contribuyen directamente a la puntuación global"
    ],
    g: [
      "El modelo completo de la IE rasgo tiene ___ facetas.|quince|trece|cuatro",
      "Petrides sitúa la IE rasgo en los niveles ___ de la jerarquía de la personalidad.|bajos|altos|centrales",
      "La correlación entre la IE rasgo y el factor general de personalidad rondaba ___.|,85|,28|,43",
      "En un cuestionario de rasgo no existen respuestas ___.|correctas|sinceras|graduadas",
      "En esta teoría se espera que la IE rasgo tenga con el CI una relación ___.|escasa|notable|inversa"
    ],
    tf: [
      "La IE rasgo incluye percepciones sobre la propia forma de relacionarse.|V",
      "Usar cuestionarios convierte a un modelo de IE en mixto.|F|Petrides pregunta y su modelo es de rasgo. Lo mixto es combinar capacidades con rasgos y motivos.",
      "Para sus defensores, la cercanía de la IE rasgo a la personalidad es coherente con la teoría.|V",
      "Petrides et al. (2007) hallaron que la IE rasgo no añadía nada a los cinco grandes.|F|Mejoró la predicción en cinco de los seis criterios estudiados, con 274 participantes."
    ],
    q: [
      "Gael recibe un informe de IE rasgo con una puntuación baja en sociabilidad. ¿Qué se puede afirmar?|Que se ve poco sociable|Que carece de habilidad|Que tratará mal a otros|El informe recoge cómo se percibe. No demuestra falta de capacidad ni anuncia su conducta.",
      "Nerea puntúa bajo en emocionalidad y trabaja a gusto en una tarea que pide distancia. ¿Qué idea de la teoría ilustra?|La ventaja depende del contexto|La puntuación alta es preferible|El perfil funciona como una nota|Puntuar alto no siempre es mejor, y tampoco lo es puntuar bajo. Hay que mirar la situación.",
      "¿Qué objeción plantea que la IE rasgo se parezca tanto a la personalidad?|Que renombra algo ya conocido|Que mide una capacidad oculta|Que sus factores son demasiados|Quien puntúa alto en una medida casi siempre puntúa alto en la otra. Los defensores ven práctico agrupar esas facetas.",
      "¿En qué se basaron Petrides y Furnham (2001) para separar dos conceptos de IE?|En la forma de medirla|En la edad de la persona|En la rama que interviene|Con problemas se mide una capacidad. Preguntando se recogen percepciones, es decir, la IE rasgo."
    ],
    inc: [
      "Sobre los factores de la IE rasgo|El estado de ánimo general es uno|La emocionalidad es uno de ellos|El autocontrol es uno de ellos|El estado de ánimo general es un componente de Bar-On. Los otros factores son bienestar y sociabilidad."
    ],
    seq: [],
    cls: [] },
  { t: "Saber, poder y soler",
    tip: "Mikolajczak et al. (2009) distinguen tres niveles: lo que se sabe, lo que se puede hacer y lo que se suele hacer. Se conectan de manera floja y cada uno pide su medida. Comparar los modelos exige mirar quién los propone, qué entienden por IE y cómo la miden, porque dos medidas con el mismo nombre no son intercambiables.",
    v: [
      "Conocimiento=Nivel de lo que una persona sabe sobre las emociones",
      "Habilidad=Nivel de lo que se puede hacer cuando uno se lo propone",
      "Disposición=Nivel de lo que se suele hacer en la vida cotidiana",
      "Mikolajczak et al. (2009)=Autores del esquema de tres niveles",
      "Niveles de inversión=Propuesta de Zeidner et al. (2003) sobre el desarrollo de la IE",
      "Doble proceso=Diferencia lo que se hace de forma automática de lo deliberado",
      "Modelo de habilidad=Su punto débil es que acertar no asegura actuar",
      "Modelo de rasgo=Su punto débil es que añade poco a los cinco grandes"
    ],
    g: [
      "La idea de doble proceso la aplicó a la IE ___.|Fiori|Zeidner|Goleman",
      "El conocimiento y la habilidad se examinan mejor con ___.|problemas o tareas|cuestionarios|opiniones de cercanos",
      "El modelo con mayor relación con la personalidad es el ___.|de rasgo|de habilidad|mixto",
      "El punto débil de los modelos mixtos es que resultan demasiado ___.|amplios|breves|teóricos",
      "Las propuestas integradoras recuerdan que buena parte de la conducta emocional ocurre ___.|sin pensarla|tras razonarla|por obligación"
    ],
    tf: [
      "Quien tiene la habilidad de regularse acaba teniendo también el hábito.|F|Los niveles se conectan de manera floja: poder hacerlo no asegura que se haga a diario.",
      "La opinión de personas cercanas puede informar sobre la disposición.|V",
      "Dos noticias sobre la IE pueden contradecirse solo en apariencia.|V",
      "Los modelos mixtos evalúan la IE sobre todo con problemas.|F|La evalúan sobre todo preguntando. Los problemas son propios del modelo de habilidad."
    ],
    q: [
      "Sergio explica muy bien cómo calmar una rabieta. Cuando lo intenta en un taller, con tiempo y apoyo, no lo consigue. ¿Qué nivel falla?|La habilidad|El conocimiento|La disposición|Sabe qué hacer, pero no puede aplicarlo ni en buenas condiciones. Aún no se trata de falta de hábito.",
      "Olga sabe pedir las cosas sin reproches y lo hace si alguien media, pero no en casa por la noche. ¿Qué ayuda encaja mejor?|Practicar en las condiciones en que falla|Estudiar más teoría sobre las emociones|Repetir el ejercicio con la mediadora|Sabe y puede, pero no suele. También serviría elegir otra hora para hablar.",
      "Un titular afirma que «la IE no tiene nada que ver con la inteligencia». ¿Qué dato hace falta para valorarlo?|Qué modelo había detrás de la medida|Qué autor popularizó el concepto|Cuántos idiomas tenía el estudio|La relación con el CI es escasa si se pregunta y modesta, mayor al comprender, si se mide como capacidad.",
      "¿Qué pareja de autor y definición de la IE es correcta?|Petrides y autopercepciones|Goleman y capacidad mental|Bar-On y pruebas con problemas|La capacidad mental corresponde a Mayer y Salovey. Bar-On propone un modelo mixto y se apoya en preguntar."
    ],
    inc: [
      "Sobre cómo leer un estudio de IE|Basta con que la muestra sea grande|Conviene ver si usó tarea o cuestionario|Conviene ver si descontó la personalidad|El tamaño no aclara qué se midió: lo que la gente sabe, lo que puede o lo que suele hacer."
    ],
    seq: [
      "Desarrollo de la IE según Zeidner et al. (2003)|Temperamento inicial>Reglas sencillas aprendidas>Regulación consciente"
    ],
    cls: [
      "Modelo al que corresponde cada elemento|Habilidad: Mayer y Salovey; facilitar el pensamiento|Mixto: Goleman; Bar-On; estado de ánimo general|Rasgo: Petrides y Furnham; factor de emocionalidad; factor de sociabilidad"
    ] }
] },
{ n: 11, t: "Preguntar a la propia persona", cap: 4, pir: "media", mods: [
  { t: "Lo que recoge un cuestionario",
    tip: "Un autoinforme recoge la imagen que la persona tiene de cómo se maneja con sus emociones: la IE percibida. No tiene respuestas correctas. Es barato, da acceso a lo privado y pregunta por la conducta típica, pero depende de la introspección, de la deseabilidad social y del estado de ánimo, y se solapa con la personalidad. No es la versión corta de un test de capacidad.",
    v: [
      "Autoinforme=La persona se describe eligiendo su grado de acuerdo con unas afirmaciones",
      "IE percibida=Idea que alguien tiene de sus propias destrezas emocionales",
      "Deseabilidad social=Tendencia a responder de forma que se dé buena imagen",
      "Límite de introspección=Hay que conocerse bien para describirse bien",
      "Acceso a lo privado=Ventaja de preguntar por lo que nadie ve desde fuera",
      "Correlación=Indica cuánto varían juntas dos medidas, entre −1 y 1",
      "Solape con la personalidad=Límite por el que parte de lo medido ya tenía otro nombre",
      "Brackett et al. (2006)=Compararon en tres estudios la autoevaluación con el MSCEIT"
    ],
    g: [
      "Desde el modelo de rasgo, la IE percibida se llama también ___ emocional.|autoeficacia|autoestima|autogestión",
      "Un autoinforme pregunta por la conducta ___.|típica|máxima|ideal",
      "Entre la IE autoevaluada y el rendimiento en el MSCEIT se halló ___ relación.|poca|mucha|perfecta",
      "En una oferta de empleo, el sesgo que más cabe temer es ___.|la deseabilidad social|la falta de introspección|el estado de ánimo",
      "La puntuación de un cuestionario de IE habla de una ___.|percepción|capacidad|emoción"
    ],
    tf: [
      "Para conocer cómo vive un grupo lo que siente, preguntar es un método razonable.|V",
      "Un cuestionario breve puede sustituir a un test de capacidad si es fiable.|F|Responde a otra pregunta: recoge cómo se ve la persona, no lo que sabe resolver.",
      "Una correlación alta aclara cuál de las dos variables influye en la otra.|F|Solo indica que varían juntas. No informa de la causa ni de su dirección.",
      "Un cuestionario no detecta por sí solo si la imagen que alguien da de sí es acertada.|V"
    ],
    q: [
      "Un instituto quiere averiguar si su alumnado distingue la culpa de la vergüenza. ¿Qué procedimiento conviene?|Poner ejemplos y ver qué contestan|Preguntarles si creen distinguirlas|Pedirles que valoren su empatía|Se quiere saber qué distinguen, no qué creen distinguir. Hace falta una tarea.",
      "Álvaro rellena un cuestionario de IE tras una noche sin dormir y se ve peor que nunca. ¿Qué límite se aprecia?|El peso del estado de ánimo|El peso de la buena imagen|El solape con la personalidad|El día influye en la respuesta. La deseabilidad social empujaría a dar mejor imagen, no peor.",
      "Un estudio atribuye a la IE de un cuestionario que algunas personas se calmen antes. ¿Qué hay que comprobar primero?|Si ya lo explicaba la personalidad|Si las respuestas eran correctas|Si la muestra era universitaria|Quien se preocupa poco se ve también más capaz de calmarse. En un autoinforme no hay respuestas correctas.",
      "¿Qué información da mejor un cuestionario que un observador externo?|Si alguien rumia un comentario durante horas|Si alguien alza la voz durante una discusión|Si alguien acierta la emoción de una fotografía|Es una experiencia privada. Alzar la voz se observa, y acertar una emoción requiere una tarea."
    ],
    inc: [
      "Sobre las razones para usar cuestionarios de IE|Evitan que se cuide la imagen propia|Permiten estudiar a muchas personas|Se responden en poco tiempo|La tendencia a dar buena imagen es uno de sus límites, sobre todo si hay algo en juego."
    ],
    seq: [],
    cls: [
      "Ventaja o límite del autoinforme|Ventaja: bajo coste; rapidez; acceso a experiencias privadas|Límite: deseabilidad social; influencia del día; solape con la personalidad"
    ] },
  { t: "Atención, claridad y reparación",
    tip: "El TMMS-24 mide tres percepciones sobre las propias emociones: atención, claridad y reparación. No es una prueba de capacidad ni informa de habilidades con los demás. Sus escalas no se suman, porque una atención muy alta no es la mejor posible. El vocabulario de un instrumento no decide lo que mide: lo decide la tarea que propone.",
    v: [
      "Atención emocional=Cuánto cree uno que se fija en lo que siente",
      "Claridad emocional=Grado en que uno cree que entiende e identifica lo que siente",
      "Reparación emocional=Creencia de que se puede salir de un mal ánimo o conservar uno agradable",
      "TMMS-24=Versión española abreviada, con tres escalas de ocho ítems",
      "WLEIS=Cuestionario de Wong y Law, de 16 ítems, frecuente en el trabajo",
      "SSRI=Autoinforme de Schutte et al., de 33 ítems, inspirado en el modelo de 1990",
      "PEC=Cuestionario de 50 ítems de Brasseur et al. (2013)",
      "Consistencia interna=Indica si los ítems de una escala van en la misma dirección"
    ],
    g: [
      "Las tres escalas del TMMS-24 se refieren a las emociones ___.|propias|ajenas|básicas",
      "La estabilidad del TMMS-24 se comprobó al repetir la prueba a las ___.|cuatro semanas|dos semanas|doce semanas",
      "El perfil que suele verse como favorable une claridad y reparación altas con una atención ___.|moderada|muy alta|muy baja",
      "El cuestionario que separa cinco competencias en lo propio y lo ajeno es el ___.|PEC|SSRI|TMMS-24",
      "El TMMS-24 se estudió con 292 ___ españoles.|universitarios|adolescentes|trabajadores"
    ],
    tf: [
      "El resultado del TMMS-24 se resume en una puntuación total.|F|Se leen tres puntuaciones por separado. En la atención, más no equivale a mejor.",
      "Un cuestionario puede hablar de percibir y regular y, aun así, no medir una capacidad.|V",
      "Extremera y Fernández-Berrocal (2006) probaron que atender a lo que se siente causa ansiedad.|F|Es una asociación. Quizá quien está mal se fije más en cómo se encuentra.",
      "Alguien puede entender bien a sus amistades y perderse con lo que siente él mismo.|V"
    ],
    q: [
      "Noa está muy pendiente de su malestar, no sabe nombrarlo y cree que no puede aliviarlo. ¿Qué ayuda encaja mejor?|Aprender a distinguir lo que siente|Prestar más atención a lo que siente|Olvidarse por completo de lo que siente|Su atención ya es alta. Le faltan claridad y alguna estrategia para manejar el malestar.",
      "¿Qué hipótesis sugiere un perfil con una atención muy baja?|Puede tardar en notar su irritación|Puede dar muchas vueltas a su enfado|Puede interpretar mal los gestos ajenos|Repara poco en lo que siente. El TMMS-24 no informa sobre cómo se entiende a los demás.",
      "¿Qué tienen en común el WLEIS, el SSRI y el PEC?|Recogen autopercepciones|Plantean problemas|Constan de tres escalas|Usan palabras del modelo de habilidad, pero preguntan a la persona cómo se ve.",
      "Un informe dice: «Tiene alta la reparación, así que sabe animar a sus amigos». ¿Qué error comete?|Toma lo intrapersonal por interpersonal|Toma la claridad emocional por atención|Toma la estabilidad por consistencia|La escala recoge lo que uno cree poder hacer con su propio ánimo, no con el de otros."
    ],
    inc: [
      "Sobre la interpretación de un perfil del TMMS-24|Equivale a un diagnóstico|Da hipótesis para conversar|Se hace escala por escala|Ningún perfil es un diagnóstico. Son hipótesis que se comentan con la persona."
    ],
    seq: [],
    cls: [] },
  { t: "Dos inventarios amplios",
    tip: "El EQ-i procede del modelo mixto de Bar-On y el TEIQue, de la IE rasgo de Petrides y Furnham. Los dos preguntan. El primero incluye felicidad y optimismo, lo que complica predecir el bienestar, y el segundo se solapa mucho con la personalidad. Antes de leer una conclusión sobre IE hay que buscar en el método con qué instrumento se midió.",
    v: [
      "EQ-i=Inventario de 133 ítems que desarrolla la propuesta de Bar-On",
      "TEIQue=Inventario de 153 ítems que parte de la IE rasgo",
      "TEIQue breve=Forma corta de 30 ítems",
      "Medida mixta=Reúne destrezas emocionales con rasgos y estados",
      "Validez incremental=Lo que una medida añade a otras que ya se conocían",
      "Andrei et al. (2015)=Revisaron 24 artículos sobre lo que añade la IE rasgo",
      "Bru-Luna et al. (2021)=Localizaron 40 instrumentos distintos de IE",
      "Apartado de método=Parte del artículo donde se busca el nombre del instrumento"
    ],
    g: [
      "El EQ-i se organiza en ___ grandes áreas.|cinco|cuatro|quince",
      "Al incorporar la IE rasgo se explicaba alrededor de un ___ más de las diferencias entre personas.|6 %|16 %|24 %",
      "Además de destrezas, el EQ-i incluye estados como el optimismo o la ___.|felicidad|nostalgia|sorpresa",
      "El TEIQue ofrece cuatro factores y 15 ___.|facetas|áreas|ramas",
      "Frente a una forma breve, un inventario largo suele dar escalas más ___.|fiables|rápidas|objetivas"
    ],
    tf: [
      "El EQ-i es el equivalente emocional de un test de CI.|F|El parecido está en el nombre. El CI sale de resolver problemas y el EQ-i, de describirse.",
      "Preguntar a la persona es una forma coherente de medir la IE rasgo.|V",
      "Para una investigación con muchas variables puede bastar una forma breve.|V",
      "Dos estudios sobre inteligencia emocional y estrés pueden juntarse sin más.|F|Pueden haber medido cosas diferentes. Antes hay que ver qué instrumento usó cada uno."
    ],
    q: [
      "Un artículo dice que «se midió la inteligencia emocional» y nada más. ¿Qué falta ante todo?|El nombre del instrumento|El número de participantes|El país de los autores|Con el nombre se sabe si se habla de capacidad, de rasgo o de una mezcla.",
      "Una orientadora con tiempo quiere un perfil detallado de la IE rasgo de un adulto. ¿Qué elegiría?|El TEIQue completo|El EQ-i original|El TMMS-24|El TEIQue nace de la teoría de la IE rasgo. En una orientación individual puede compensar la versión larga.",
      "¿Qué cautela es propia del TEIQue?|Se solapa mucho con la personalidad|Mezcla capacidades, motivos y rasgos|Depende del criterio de los expertos|Mezclar es lo propio de una medida mixta, como el EQ-i. En un autoinforme no hay expertos que corrijan.",
      "Un test nuevo de IE predice las notas. Añadido a la inteligencia y la personalidad, la predicción no cambia. ¿Qué le falta?|Validez incremental|Consistencia interna|Estabilidad temporal|No añade nada a lo que ya se sabía por otras medidas, aunque sus escalas sean coherentes."
    ],
    inc: [
      "Sobre la revisión de Bru-Luna et al. (2021)|Los más usados son casi todos de capacidad|El EQ-i figura entre los más empleados|El WLEIS figura entre los más empleados|De los seis más empleados, solo el MSCEIT plantea problemas. Los otros cinco preguntan."
    ],
    seq: [],
    cls: [] },
  { t: "Cuando el evaluado se equivoca",
    tip: "Quienes peor rinden en IE capacidad tienden a sobrestimarse, y no por mala fe. Además, medirlo todo con la misma persona infla las relaciones: es la varianza de método común. La evaluación de 360 grados, la observación, la entrevista conductual, el autorregistro y el muestreo de experiencias ayudan, pero ninguno sustituye a los demás. Lo útil es combinar fuentes.",
    v: [
      "Varianza de método común=Relación inflada por medir varias cosas con la misma fuente",
      "Evaluación de 360 grados=Opinan superiores, compañeros, personas a cargo y el interesado",
      "Observación=Mirar qué hace la persona en una situación real o simulada",
      "Entrevista conductual=Pide un episodio concreto: qué pasó, qué se hizo y cómo acabó",
      "Autorregistro=Anotar situación, emoción, intensidad y respuesta poco después",
      "Muestreo de experiencias=El móvil pregunta varias veces al día cómo se está",
      "Sheldon et al. (2014)=Compararon el rendimiento en IE con la estimación propia",
      "Harms y Credé (2010)=Metaanálisis sobre IE y liderazgo transformacional"
    ],
    g: [
      "Quienes peor rendían en IE capacidad tendían a ___.|sobrestimarse|infravalorarse|describirse bien",
      "Si IE y liderazgo los valoran personas distintas, la correlación baja de ,59 a ___.|,12|,29|,38",
      "En una evaluación de 360 grados, la concordancia entre fuentes suele ser ___.|baja|media|alta",
      "El procedimiento que menos depende de lo que alguien cuenta es ___.|la observación|el autorregistro|la entrevista",
      "Una limitación del autorregistro es que exige ___.|constancia|un observador|varios jefes"
    ],
    tf: [
      "Sobrestimar la propia IE indica mala fe.|F|Para notar que se interpretan mal las emociones hace falta, en parte, la habilidad que falta.",
      "En las opiniones de compañeros y superiores pueden pesar las simpatías y los conflictos.|V",
      "Una discrepancia grande entre fuentes obliga a descartar la evaluación.|F|Merece atención: puede ser un buen comienzo para conversar con la persona.",
      "Un mismo cuestionario puede servir en una investigación anónima y ser mala idea en una selección.|V"
    ],
    q: [
      "Un estudio halla una relación muy alta entre IE y satisfacción laboral. Cada empleado contestó a todo. ¿Qué comprobación ayuda más?|Medir una de las dos con otra fuente|Repetir los cuestionarios al mes|Añadir preguntas a los cuestionarios|Con una sola fuente se comparten estilo de respuesta, ánimo y deseo de quedar bien.",
      "Una terapeuta quiere saber cómo reacciona Iván en sus discusiones sin fiarlo todo al recuerdo de la semana. ¿Qué le propone?|Un autorregistro|Una entrevista conductual|Un cuestionario único|Anotar poco después reduce los fallos de memoria. La entrevista depende de lo que se recuerde.",
      "En una entrevista, ¿qué petición informa más sobre cómo maneja alguien un conflicto?|Que cuente el último que tuvo|Que puntúe su paciencia de 1 a 5|Que diga cómo suele reaccionar|Un episodio detallado informa más que una descripción general de uno mismo.",
      "Una directiva rinde mal en un test de IE y le dan el resultado. Según Sheldon et al. (2014), ¿qué reacción era más propia de quienes rendían peor?|Desacreditar el resultado|Pedir ayuda para mejorar|Aceptar el dato sin más|Eran más propensos a desacreditarlo y mostraban menos interés en mejorar."
    ],
    inc: [
      "Sobre cómo compensar los sesgos|Basta con elegir la fuente más fiable|Conviene reunir fuentes distintas|Saberse observado cambia la conducta|Ningún procedimiento sustituye a los demás. Se combinan porque tienen puntos débiles diferentes."
    ],
    seq: [],
    cls: [] }
] },
{ n: 12, t: "Resolver problemas emocionales", cap: 4, pir: "media", mods: [
  { t: "Del MEIS al MSCEIT 2",
    tip: "Las pruebas de capacidad piden resolver problemas con respuestas mejores y peores. La serie de Mayer, Salovey y Caruso evalúa las cuatro ramas: MEIS (1999), MSCEIT (2002) y MSCEIT 2 (2025). Esta última tiene una fiabilidad total buena, una escala floja y ramas muy pegadas. Sus autores son los del test y no aporta baremos españoles.",
    v: [
      "Prueba de capacidad=Plantea problemas emocionales con respuestas mejores y peores",
      "MEIS=Versión preliminar de la serie, publicada en 1999",
      "MSCEIT=Test de 2002 con 141 ítems",
      "MSCEIT 2=Versión de 2025, reducida a 83 ítems",
      "Baremo=Tabla que compara una puntuación con las de un grupo de referencia",
      "Coeficiente α=Resume la coherencia interna de una puntuación, con máximo en 1",
      "Muestra normativa=Personas cuyas puntuaciones sirven de referencia",
      "Extremera y Fernández-Berrocal=Autores de la adaptación española del MSCEIT (TEA, 2009)"
    ],
    g: [
      "El MSCEIT dedica ___ tareas a cada rama.|dos|cuatro|ocho",
      "En el MSCEIT 2, la fiabilidad más baja es la del dominio ___.|conectar|percibir|manejar",
      "Una escala poco fiable tiende a ___ las relaciones que se observan con otras variables.|rebajar|inflar|invertir",
      "Juzgar qué emociones transmiten rostros e imágenes evalúa la rama de ___.|percibir|facilitar|comprender",
      "La mayor parte de la muestra normativa del MSCEIT 2 procede de ___.|Estados Unidos|Reino Unido|Canadá"
    ],
    tf: [
      "Que los autores del estudio sean los del test aconseja esperar a que otros lo repitan.|V",
      "El MEIS es la forma abreviada del MSCEIT.|F|Es su antecesor: una versión preliminar que ya no se usa.",
      "El MSCEIT 2 eliminó el dominio que ocupaba la antigua facilitación.|F|Ese lugar lo ocupa ahora «conectar». Los dominios siguen siendo cuatro.",
      "Reconocer cómo se combinan las emociones corresponde al área estratégica del MSCEIT.|V"
    ],
    q: [
      "Una psicóloga de Soria aplica el MSCEIT 2 y compara a su cliente con la muestra del estudio original. ¿Qué problema hay?|El grupo de referencia no es adecuado|La prueba carece de fiabilidad total|Los ítems recogen autopercepciones|No hay baremos españoles en ese trabajo. La cifra parecería exacta y sería difícil de interpretar.",
      "¿Qué pregunta es propia de una prueba de capacidad?|¿Qué sentirá Raúl si anulan su multa?|¿Te cuesta notar cuándo te enfadas?|¿Entiendes bien a tus compañeros?|Se puede fallar. Las otras dos piden una opinión sobre uno mismo.",
      "En el MSCEIT, ¿qué se pide para evaluar la rama de facilitar?|Relacionar emociones con sensaciones|Reconocer cómo cambian las emociones|Valorar qué acciones convienen|Los cambios pertenecen a comprender, y valorar acciones, a manejar.",
      "Un estudiante obtiene una puntuación muy alta en el MSCEIT. ¿Qué se puede afirmar?|Que resuelve bien esos problemas|Que actúa siempre con acierto|Que se ve hábil con las emociones|Es rendimiento máximo: lo que logra cuando se esfuerza. No informa de su conducta diaria ni de su autoimagen."
    ],
    inc: [
      "Sobre el MSCEIT|Pide valorar la propia destreza|Evalúa las cuatro ramas del modelo|Existe una adaptación para España|No pregunta cómo se ve la persona. Pide resolver tareas que se puntúan como mejor o peor."
    ],
    seq: [
      "Pruebas de Mayer, Salovey y Caruso, de la más antigua a la más reciente|MEIS>MSCEIT>MSCEIT 2"
    ],
    cls: [] },
  { t: "¿Y quién tiene la respuesta correcta?",
    tip: "Hay tres maneras de decidir qué respuesta vale más: el consenso de una muestra, el juicio de expertos y la respuesta verídica, basada en investigación publicada. Cada una tiene ventajas y riesgos. Los estudios no siempre coinciden sobre si llevan al mismo sitio. Una puntuación baja puede indicar mala interpretación, pero también otro contexto cultural.",
    v: [
      "Criterio de consenso=Vale más la respuesta que elige la mayoría de una muestra",
      "Criterio de expertos=Vale más la respuesta que eligen especialistas en emociones",
      "Respuesta verídica=Solución fundamentada en la investigación publicada",
      "Norma cultural=Costumbres del grupo que sirvió de muestra",
      "Punto ciego compartido=Riesgo de un comité con un mismo país y una misma tradición",
      "Mayer et al. (2003)=Compararon las respuestas de 21 expertos con las de 2.112 personas",
      "Roberts et al. (2001)=Obtuvieron conclusiones distintas según el criterio de puntuación",
      "Lenguaje compartido=Visión de las emociones en la que se apoya puntuar por mayoría"
    ],
    g: [
      "En el MSCEIT 2, ocho doctores trabajaron con manuales de estudios para fijar la respuesta ___.|verídica|mayoritaria|intuitiva",
      "Con el criterio de consenso cuesta crear preguntas muy ___.|difíciles|breves|fáciles",
      "Las preguntas que más valores y costumbres llevan dentro son las de ___ emocional.|manejo|percepción|comprensión",
      "En Mayer et al. (2003), expertos y muestra general coincidieron ___.|en gran parte|muy poco|por completo",
      "La respuesta verídica depende de que haya buenos ___ sobre cada pregunta.|estudios|acuerdos|especialistas"
    ],
    tf: [
      "Que expertos y muestra general coincidan demuestra que los expertos aciertan.|F|Cabe otra lectura: que los expertos se limiten a compartir la opinión común.",
      "Una puntuación baja puede deberse a que la persona entendió el enunciado de otra manera.|V",
      "Si dos plantillas ordenan distinto a las mismas personas, alguna mide algo no pretendido.|V",
      "La investigación suele dar una respuesta única a los conflictos entre amigos.|F|Rara vez la da. Es un límite de la respuesta verídica."
    ],
    q: [
      "Un test se corrige según lo que contestó la mayoría de un país. Aplicado en otro, muchos puntúan bajo. ¿Qué conviene valorar antes?|Que se premie la norma del primer país|Que falte capacidad en el segundo país|Que el segundo país responda sin interés|El consenso premia coincidir con el grupo que sirvió de muestra.",
      "Una empresa forma un comité con siete especialistas de la misma escuela para fijar las respuestas. ¿Qué cambio reduce más su principal riesgo?|Incluir especialistas de otras tradiciones|Pedirles que respondan con más rapidez|Quedarse con la opinión del más veterano|Un comité homogéneo puede compartir puntos ciegos. La diversidad ayuda a detectarlos.",
      "¿En qué pregunta hay más base para decidir la respuesta correcta?|Qué se siente ante una fiesta inesperada|Cómo tratar a un cuñado que bebe demasiado|Qué decir a un amigo que ocultó algo|Las otras dependen de la historia, los riesgos y los valores de cada familia o relación.",
      "Mei puntúa bajo en varias escenas familiares de un test. ¿Qué paso ayuda más a interpretarlo?|Preguntarle por qué eligió cada opción|Repetirle la prueba hasta que mejore|Concluir que comprende mal las emociones|Puede proceder de otro contexto o haber pensado en un caso que el autor no previó."
    ],
    inc: [
      "Sobre el criterio de consenso|Distingue el error del matiz sutil|Se apoya en una muestra amplia|Penaliza apartarse de la mayoría|Quien se aparta pierde puntos tanto si no ha entendido nada como si ha visto lo que casi nadie ve."
    ],
    seq: [],
    cls: [
      "Criterio de corrección al que corresponde cada rasgo|Consenso: decide la mayoría; ve las emociones como un lenguaje compartido|Expertos: decide un grupo de especialistas; abre la duda de a quién elegir|Respuesta verídica: se basa en investigación publicada; se parece a un examen de conocimientos"
    ] },
  { t: "Situaciones, vídeos y móviles",
    tip: "Junto al MSCEIT hay pruebas más breves o más cercanas a la vida diaria, muchas de juicio situacional. El STEU evalúa la comprensión y el STEM, el manejo. El GERT usa vídeos con rostro, voz y cuerpo, y el GECo sitúa los problemas en el trabajo. Todas comparten un límite: recogen lo que la persona sabe responder.",
    v: [
      "Juicio situacional=Formato que describe un episodio y ofrece varias opciones",
      "STEU=Comprensión emocional con situaciones escritas",
      "STEM=Manejo de las emociones con situaciones escritas",
      "GERT-S=Reconocimiento de 14 emociones en vídeos",
      "GECo=Reconocimiento, comprensión, regulación y manejo en el trabajo",
      "TIEFBA=IE de adolescentes españoles, con situaciones propias de su edad",
      "MEIT=IE capacidad con una aplicación para el teléfono",
      "TIE=Problemas emocionales descritos por escrito, de Śmieja et al. (2014)"
    ],
    g: [
      "La U de STEU viene de understanding y la M de STEM, de ___.|management|measurement|motivation",
      "La «S» de GERT-S indica que se trata de la forma ___.|corta|social|española",
      "En un metaanálisis de 133 muestras, reconocer emociones e inteligencia tenían una relación ___.|pequeña|grande|nula",
      "Los autores del STEU y del STEM son ___.|MacCann y Roberts|Schlegel y Scherer|Wong y Law",
      "La velocidad de respuesta podría informar del componente más ___.|automático|cultural|reflexivo"
    ],
    tf: [
      "Una foto posada se aleja más de una conversación real que un vídeo con voz y cuerpo.|V",
      "En estas pruebas conviene premiar siempre a quien responde más rápido.|F|A veces esperar forma parte de una buena respuesta, como ante un correo ofensivo.",
      "El MEIT es la única prueba de IE en formato digital.|F|GERT, GECo y MSCEIT 2 se aplican por ordenador.",
      "La protección de datos es una de las exigencias de evaluar con el móvil.|V"
    ],
    q: [
      "Un equipo quiere saber si unos cuidadores captan emociones con la cara en movimiento y la voz alterada. ¿Qué prueba encaja?|El GERT-S|El STEU|El STEM|Muestra vídeos breves con rostro, voz y cuerpo. Las otras dos usan situaciones escritas.",
      "Una consultora quiere que los ejemplos de la prueba resulten cercanos a su plantilla. ¿Cuál elegiría?|El GECo|El TIEFBA|El GERT-S|Sus preguntas se sitúan en el trabajo. El TIEFBA está pensado para adolescentes.",
      "¿Qué pregunta sería propia del STEM y no del STEU?|Qué conviene hacer ante una burla|Qué emoción sigue a una pérdida|Qué causa el enfado de un vecino|El STEM evalúa el manejo. Nombrar emociones y explicar sus causas es comprensión.",
      "¿Qué ventaja ofrece aplicar una prueba en formato electrónico?|Registrar cuánto se tarda|Evitar las interrupciones|Eliminar el peso cultural|También permite corregir al instante e incluir vídeo. Las interrupciones son uno de sus problemas."
    ],
    inc: [
      "Sobre las pruebas de este apartado|Muestran lo que cada uno suele hacer|Muchas ofrecen opciones de respuesta|Algunas son más breves que el MSCEIT|Recogen lo que la persona sabe responder. Contestar en calma difiere de actuar alterado."
    ],
    seq: [],
    cls: [] },
  { t: "Elegir bien la prueba",
    tip: "No hay un mejor test de IE sin saber para qué, para quién y con qué consecuencias. Conviene preguntarse qué se quiere saber, qué aspecto interesa, si la escala es fiable, si hay baremo, si añade algo y qué pasará con el resultado. No sirve para diagnosticar, etiquetar a un menor ni decidir por sí sola una contratación. Comunicar el resultado forma parte de la evaluación.",
    v: [
      "Pregunta de partida=Qué quiero saber: cómo se ve la persona o qué sabe resolver",
      "Batería completa=Conjunto amplio de pruebas que puede sobrar si interesa un solo aspecto",
      "Margen de error=Imprecisión de cualquier puntuación que conviene comunicar",
      "Baremo adecuado=El que parte de personas de edad, país e idioma similares",
      "Selección de personal=Decisión que no debe tomarse con una sola puntuación de IE",
      "Diagnóstico=Uso indebido del MSCEIT, que no identifica ningún trastorno",
      "Etiqueta escolar=Uso indebido que puede acompañar a un menor durante años",
      "Comunicación del resultado=Parte de la evaluación en la que se escucha cómo lo ve la persona"
    ],
    g: [
      "Cuanto más grave es la decisión, más pruebas ___ se necesitan.|independientes|informatizadas|abreviadas",
      "Si interesa cómo se ve a sí misma una persona, lo adecuado es ___.|preguntarle|observarla|examinarla",
      "Para saber si una prueba añade algo, se compara con medidas de inteligencia y ___.|personalidad|memoria|bienestar",
      "En consulta, una prueba de IE puede sugerir ___ para formular el caso.|preguntas|diagnósticos|tratamientos",
      "Para preparar un curso de atención al público, el GECo se completa con ___.|observación|un autoinforme|un diagnóstico"
    ],
    tf: [
      "La pregunta por el mejor test de IE no tiene respuesta sin saber para qué y para quién.|V",
      "Si el total de una prueba es fiable, todas sus escalas también lo son.|F|La fiabilidad del total no se contagia a sus partes. Hay que mirar la escala que se va a interpretar.",
      "Quien ofrece una prueba para contratar debería demostrar que no perjudica por género o cultura.|V",
      "Una puntuación baja en IE explica que alguien se haya quedado sin empleo.|F|Una puntuación no justifica una desgracia, ni un suspenso ni el sufrimiento."
    ],
    q: [
      "Una investigadora estudia si creerse capaz de salir de un mal ánimo va unido a hacer deporte. ¿Qué instrumento encaja?|El TMMS-24|El STEM|El MSCEIT|La pregunta trata de una percepción sobre las propias emociones. Los otros dos miden capacidad.",
      "Un instituto de Murcia usa un autoinforme para saber qué comprende de emociones su alumnado de 15 años. ¿Qué cambio propones?|Una prueba de capacidad para su edad|Un autoinforme más largo y fiable|Una prueba de capacidad para adultos|Lo que comprenden se examina con problemas. El TIEFBA se pensó para adolescentes españoles.",
      "Una orientadora comenta a Hamid un resultado bajo. ¿Qué forma de decirlo es más adecuada?|«En esta prueba te costaron unas escenas»|«Tu comprensión de las emociones es baja»|«Tienes poca inteligencia emocional»|Se limita a lo ocurrido en la prueba y deja sitio para preguntarle cómo lo ve él.",
      "Una empresa propone un autoinforme de IE para elegir a su personal. ¿Qué problema añade ese formato?|Es fácil adornarse al responder|Es difícil entender las preguntas|Es lento de aplicar y corregir|Se suma a los demás requisitos: validez incremental, baremos adecuados y ausencia de perjuicio."
    ],
    inc: [
      "Sobre lo que hace falta para leer una cifra de IE|Basta con saber si es alta o baja|Importa con qué prueba se obtuvo|Importa con quién se compara|También hay que conocer el error que arrastra. Sin esos datos, la cifra dice muy poco."
    ],
    seq: [],
    cls: [
      "Tipo de instrumento|Autoinforme: EQ-i; TEIQue; WLEIS; PEC|Prueba de capacidad: MSCEIT; STEU; GECo; TIEFBA"
    ] }
] }
);

// SAIMAP Psicología · Emocional · Unidades 13–16
window.COURSE.units.push(
{ n: 13, t: "Regular lo que sentimos", cap: 5, pir: "alta", mods: [
  { t: "Cinco momentos para intervenir",
    tip: "El modelo de proceso de Gross ordena la regulación en cinco familias según el momento en que intervienen. Las cuatro primeras se centran en los antecedentes y la quinta, en la respuesta. Para clasificar una estrategia hay que preguntar cuándo actúa y sobre qué. La trampa típica es colocar la supresión expresiva entre las primeras.",
    v: [
      "Modelo de proceso=Esquema de Gross que ordena la regulación según el momento en que se interviene",
      "Selección de la situación=Acercarse a algo o evitarlo en función de lo que hará sentir",
      "Modificación de la situación=Cambiar algo de lo que hay alrededor para alterar la emoción",
      "Despliegue atencional=Decidir en qué se fija uno y qué deja de vigilar",
      "Cambio cognitivo=Dar otro significado a lo que ocurre",
      "Modulación de la respuesta=Actuar sobre la emoción ya desplegada",
      "Estrategias centradas en los antecedentes=Las que actúan antes de que la emoción se desarrolle del todo",
      "Supresión expresiva=Ocultar los signos externos de una emoción en marcha"
    ],
    g: [
      "La reevaluación es la estrategia más estudiada de la familia de ___.|cambio cognitivo|despliegue atencional|modulación de la respuesta",
      "En la ampliación de Gross (2015), antes de seleccionar una estrategia hay que ___ que la emoción necesita regulación.|identificar|comunicar|justificar",
      "De las cinco familias de Gross, ___ actúan antes de que la respuesta se desarrolle del todo.|cuatro|tres|dos",
      "Según Peña-Sarrionandia et al. (2015), las personas con más IE tienden a intervenir ___ en el proceso emocional.|antes|después|menos",
      "Respirar despacio cuando el miedo ya ha aparecido es un ejemplo de ___.|modulación de la respuesta|modificación de la situación|despliegue atencional"
    ],
    tf: [
      "Un padre que baja la voz para tranquilizar a su hija está regulando una emoción ajena.|V",
      "La supresión expresiva es una estrategia centrada en los antecedentes.|F|Actúa cuando la emoción ya está en marcha, así que está centrada en la respuesta.",
      "Una misma conducta puede pertenecer a familias distintas según el momento en que se haga.|V",
      "El modelo de Gross sirve para obtener una puntuación de la IE de cada persona.|F|Describe procesos de regulación y no mide la IE de nadie."
    ],
    q: [
      "Bruno acepta dar un discurso en una boda, pero pide que bajen la música y que le dejen leer sentado. ¿Qué familia de Gross utiliza con esas peticiones?|Modificación de la situación|Modulación de la respuesta|Selección de la situación|Sigue en la situación y cambia algo de ella. Seleccionar habría sido aceptar o rechazar el encargo.",
      "Celia sale a pasear en plena discusión con su hermano para que no vaya a más. ¿Por qué no es selección de la situación?|Porque la discusión ya está en marcha|Porque la emoción aún no ha aparecido|Porque el paseo no cambia la situación|La selección se decide antes. Con la discusión empezada, el paseo la modifica o la interrumpe.",
      "Ramón sabe que le convendría esperar antes de contestar un correo hiriente, pero nunca lo consigue. ¿Qué paso falla, según Gross (2015)?|La implementación|La identificación|La selección|Ha notado su enfado y sabe qué estrategia le conviene. Lo que no logra es ponerla en práctica.",
      "¿Qué conclusión permite el metaanálisis de Peña-Sarrionandia et al. (2015)?|Más IE se asocia a mayor flexibilidad|Más IE produce una mejor regulación|Más IE supone usar menos estrategias|Son asociaciones. No aclaran si la IE produce esa forma de regular o si ambas describen en parte lo mismo."
    ],
    inc: [
      "Sobre la regulación emocional|Regular equivale siempre a calmarse|El ciclo se repite cuando la situación cambia|Cada paso de la regulación puede fallar por su cuenta|También se regula para avivar una emoción, como una entrenadora que entusiasma a su equipo antes de un partido."
    ],
    seq: [
      "Las cinco familias del modelo de proceso, de la más temprana a la más tardía|Selección de la situación>Modificación de la situación>Despliegue atencional>Cambio cognitivo>Modulación de la respuesta"
    ],
    cls: [
      "Momento en que actúa la estrategia|Centrada en los antecedentes: elegir el primer turno para exponer; pedir a una amiga que se siente delante; mirar solo a quien asiente; ver las preguntas como interés|Centrada en la respuesta: disimular el temblor de la voz; poner cara neutra estando furioso"
    ] },
  { t: "Qué estrategias funcionan",
    tip: "En el laboratorio, reinterpretar y distraerse ayudan de forma modesta, y concentrarse en la emoción empeora el resultado. Ocultar la expresión logra que se note menos, pero intentar no sentir apenas cambia nada. Como hábito, la rumiación es lo que más se asocia a los síntomas. La clave es la flexibilidad: ajustar la estrategia a la intensidad, el control y la meta.",
    v: [
      "Estadístico d=Diferencia entre dos grupos expresada en desviaciones típicas",
      "Rumiación=Dar vueltas de forma repetitiva y pasiva al malestar y a sus causas",
      "Flexibilidad reguladora=Ajustar la estrategia a la intensidad, la situación y la meta",
      "Reevaluación cognitiva=Cambiar el significado de una situación para modificar la emoción",
      "Webb et al. (2012)=Reunieron 306 comparaciones experimentales de estrategias",
      "Aldao et al. (2010)=Relacionaron estrategias y psicopatología en 114 estudios",
      "Gross y John (2003)=Preguntaron con qué frecuencia se reevalúa y se suprime",
      "Sheppes et al. (2011)=Estudiaron qué estrategia se prefiere según la intensidad de la emoción"
    ],
    g: [
      "En Webb et al. (2012), concentrarse en la emoción ___ el resultado.|empeoró|mejoró|no cambió",
      "Ante una emoción muy intensa, la gente suele preferir ___.|distraerse|reevaluarla|analizarla",
      "En Aldao et al. (2010), la relación más fuerte con los síntomas fue la de la ___.|rumiación|supresión|evitación",
      "Una d de 0,5 se considera un efecto ___.|medio|pequeño|grande",
      "Tomado en bloque, el despliegue atencional tuvo en Webb et al. (2012) un efecto ___.|nulo|moderado|perjudicial"
    ],
    tf: [
      "En el laboratorio, ocultar la expresión de una emoción consigue que se note menos.|V",
      "En Gross y John (2003), quienes más suprimían declaraban mejores relaciones.|F|Mostraban el patrón contrario al de quienes más reevaluaban: peores relaciones y menos bienestar.",
      "Estar deprimido puede facilitar que se dé vueltas a los problemas.|V",
      "Los efectos de Webb et al. (2012) muestran lo que ocurre al usar una estrategia durante años.|F|Son efectos inmediatos, obtenidos en tareas breves de laboratorio."
    ],
    q: [
      "A Noelia le asignan todos los festivos sin motivo y su jefe le aconseja «verlo como una oportunidad». ¿Qué aspecto de la flexibilidad ignora el consejo?|El control sobre la causa|La intensidad del malestar|La precisión al nombrarlo|Si la causa puede cambiarse, conviene actuar sobre ella. Reinterpretar un reparto abusivo no lo hace justo.",
      "En un experimento piden a Pau que intente no sentir asco ante unas imágenes. ¿Qué cabe esperar, según Webb et al. (2012)?|Casi ningún cambio|Una mejora moderada|Un claro empeoramiento|Suprimir la vivencia dio una d de −0,04. Es distinto de ocultar la expresión, que alcanzó 0,32.",
      "Durante una cura muy dolorosa, un enfermero propone a Jaime hablar de su último viaje. ¿Qué justifica mejor esa elección?|Reinterpretar exige recursos que ahora escasean|Distraerse da mayor efecto medio que reinterpretar|Atender al dolor facilita aceptarlo más tarde|Con mucha activación, lo sencillo es más viable. En promedio, reinterpretar (0,36) supera a distraerse (0,27).",
      "Álvaro disimula su enfado en una reunión con clientes y también, cada noche, con su pareja. ¿Qué hace que la misma estrategia sea razonable solo en el primer caso?|La meta que persigue en cada situación|La familia de Gross a la que pertenece|El esfuerzo que le cuesta disimularlo|En la reunión puede ser prudente. Repetida cada noche, puede impedir que el conflicto se resuelva."
    ],
    inc: [
      "Sobre las estrategias habituales y los síntomas en Aldao et al. (2010)|La aceptación se asoció a más síntomas|La evitación se asoció a más síntomas|La solución de problemas se asoció a menos síntomas|La aceptación, igual que la reevaluación, se asoció a menos síntomas, con un tamaño pequeño o medio."
    ],
    seq: [],
    cls: [] },
  { t: "Ánimo, ansiedad y alexitimia",
    tip: "La IE se relaciona con la salud mental más cuando se pregunta que cuando se resuelven problemas, y la influencia puede ir en los dos sentidos. La alexitimia es una dificultad para identificar y describir lo que se siente, con un pensamiento orientado al exterior. No es ausencia de emociones ni un diagnóstico. Los datos sobre IE y suicidio no prueban prevención y exigen mucha prudencia.",
    v: [
      "Afrontamiento centrado en el problema=Intenta cambiar la situación que genera el estrés",
      "Afrontamiento centrado en la emoción=Intenta manejar el malestar que produce una situación",
      "Alexitimia=Dificultad para identificar y describir los propios sentimientos",
      "Pensamiento orientado al exterior=Atención a los hechos más que a la vida interior",
      "TAS-20=Autoinforme con el que suele evaluarse la alexitimia",
      "Moderación=La relación entre dos variables cambia según el nivel de una tercera",
      "Sifneos=Autor que introdujo el término «alexitimia»",
      "Lazarus y Folkman (1984)=Distinguieron dos formas de afrontar el estrés"
    ],
    g: [
      "En Martins et al. (2010), la relación con la salud fue mayor con la IE ___.|rasgo|capacidad|estratégica",
      "La alexitimia se entiende como una característica ___.|gradual|categórica|transitoria",
      "En la muestra finlandesa de Mattila et al. (2006), la alexitimia era más frecuente en ___.|hombres|mujeres|jóvenes",
      "La TAS-20 encierra una paradoja: pide ___ a quien le cuesta hacerlo.|informar de lo que siente|leer emociones ajenas|resolver problemas",
      "Pedir una tutoría tras un suspenso es un afrontamiento centrado en ___.|el problema|la emoción|la evitación"
    ],
    tf: [
      "Una persona con alexitimia puede notar en el cuerpo una emoción que no sabe nombrar.|V",
      "La alexitimia se define por la dificultad para leer las emociones de los demás.|F|Se define por lo propio. La dificultad con los demás puede acompañarla, pero no la define.",
      "Quien está deprimido puede juzgar con dureza su propia comprensión de las emociones.|V",
      "El afrontamiento centrado en la emoción es siempre peor que el centrado en el problema.|F|Su utilidad depende de lo que se pueda cambiar, y ambos pueden convivir."
    ],
    q: [
      "Elías relata con detalle el traslado de su madre a una residencia. Al preguntarle cómo lo lleva, contesta que tiene el estómago cerrado. ¿Qué hipótesis es más razonable?|Le cuesta reconocer lo que siente|Carece de respuesta emocional|Padece un trastorno del DSM|Hay emoción, y se nota en el cuerpo. Lo difícil es identificarla y ponerla en palabras. Tampoco es un diagnóstico.",
      "¿Qué puede inflar la relación entre la salud mental y la IE medida con cuestionarios?|Que el ánimo tiña ambas respuestas|Que los problemas sean muy difíciles|Que la muestra sea poco numerosa|Quien está mal tiende a valorarse peor en todo. Martins et al. (2010) sumaron cerca de 20.000 personas.",
      "En Cha y Nock (2009), el abuso sexual infantil se asociaba a la conducta suicida en adolescentes con baja IE, pero no en los de IE alta. ¿Qué papel tenía la IE?|Moderaba la asociación|Causaba la ideación|Prevenía los intentos|La relación cambiaba según el nivel de IE. Eran 54 adolescentes evaluados una vez: no prueba causa ni prevención. Si necesitas ayuda, 024 (gratuito, 24 h).",
      "Un informe afirma: «Su depresión se debe a una baja IE». ¿Qué objeción es correcta?|La asociación no indica la dirección|La relación hallada fue inexistente|La IE solo se vincula a la ansiedad|El malestar también puede bajar la puntuación. No se sigue que alguien enferme por gestionar mal lo que siente."
    ],
    inc: [
      "Sobre la alexitimia|Figura como trastorno en la CIE|Incluye dificultad para describir sentimientos|Aumentaba con la edad en el estudio finlandés|No figura como trastorno ni en el DSM ni en la CIE."
    ],
    seq: [],
    cls: [
      "Tipo de afrontamiento|Centrado en el problema: negociar un plazo de entrega; reorganizar el horario de estudio; reclamar un cobro indebido|Centrado en la emoción: desahogarse con un amigo; respirar despacio para calmarse; distraerse un rato del disgusto"
    ] },
  { t: "Del ánimo al cuerpo",
    tip: "La IE rasgo se asocia con la salud física. Entre las vías posibles, las asociaciones más fuertes son con el apoyo social, el sueño y la respuesta hormonal ante un reto. Predecir no es causar: la salud también puede influir en la IE, y una tercera variable, en ambas. Ningún dato permite presentar la IE como tratamiento médico, pero tampoco hay que descartar la relación por ser correlacional.",
    v: [
      "Eje hipotálamo-hipófiso-adrenal=Sistema hormonal que, entre otras funciones, regula la liberación de cortisol",
      "Vía social=Posible camino entre IE y salud a través del apoyo de otras personas",
      "Vía de hábitos=Posible camino que pasa por la dieta, el ejercicio y el consumo de sustancias",
      "Indicadores objetivos de salud=Medidas que no dependen de cómo se ve la propia persona",
      "Predecir en estadística=Que una variable ayude a estimar otra, sin implicar causa",
      "Tercera variable=Factor que puede influir en las dos que aparecen asociadas",
      "Sarrionandia y Mikolajczak (2020)=Revisión sobre IE y salud física con 45.262 participantes",
      "Mikolajczak et al. (2015)=Estudio de competencia emocional y salud con dos muestras belgas"
    ],
    g: [
      "La vía biológica se refiere a cómo responde el eje hormonal ante ___.|un reto|el descanso|la dieta",
      "Que se libere cortisol ante una exigencia es una respuesta ___.|necesaria|patológica|infrecuente",
      "Usar medidas objetivas de salud evita que ___ tiña las dos respuestas.|un mal día|el sueldo|la edad",
      "En Sarrionandia y Mikolajczak (2020), la IE analizada era la que se mide con ___.|preguntas|problemas|observación",
      "Para saber si mejorar la IE mejora la salud harían falta ___.|ensayos con grupo de control|encuestas con más participantes|correlaciones más elevadas"
    ],
    tf: [
      "Quien se percibe competente con sus emociones tiende a declarar más apoyo social.|V",
      "Como la relación entre IE y salud es correlacional, lo correcto es descartarla.|F|Que muchos estudios apunten en la misma dirección justifica investigar más.",
      "En las muestras belgas, la competencia emocional solo predecía la salud percibida.|F|También predecía indicadores objetivos, después de tener en cuenta otros factores.",
      "Las condiciones de trabajo podrían explicar parte de la relación entre IE y salud.|V"
    ],
    q: [
      "Un folleto asegura que su taller de IE «evita infartos» y cita a Sarrionandia y Mikolajczak (2020). ¿Qué error comete?|Convierte una asociación en causa|Se apoya en un estudio pequeño|Confunde salud física y mental|La revisión halló asociaciones en más de 45.000 participantes. No probó que mejorar la IE evite enfermedades.",
      "Germán, hipertenso y con turnos de noche, aprende a manejar la tensión con su jefe. ¿Qué plan es más sensato?|Sumarlo al control médico y revisar los turnos|Dejar la medicación mientras dure el aprendizaje|Medir su IE para saber si sufrirá un infarto|Puede hacerle la jornada más llevadera, pero no trata la hipertensión, y los horarios dependen de la empresa.",
      "Desde que padece dolor crónico, Rosa pierde la paciencia con facilidad y se ve torpe con sus emociones. ¿Qué lectura de la asociación ilustra?|De la salud a la IE|De la IE a la salud|De un tercer factor a ambas|El dolor agota y deja menos recursos para regularse. La flecha va aquí del cuerpo a las emociones.",
      "¿Cuál de estas variables tuvo una asociación más débil con la IE rasgo en Sarrionandia y Mikolajczak (2020)?|La actividad física|El apoyo social|La calidad del sueño|Los hábitos mostraron una fuerza media. El apoyo social, el sueño y la respuesta hormonal, una fuerza alta."
    ],
    inc: [
      "Sobre los datos actuales de IE y salud física|Bastan para dar consejo médico individual|Sirven para orientar programas de promoción|Proceden en buena parte de autoinformes|Son útiles para la promoción de la salud, pero insuficientes como consejo médico para una persona concreta."
    ],
    seq: [],
    cls: [] }
] },
{ n: 14, t: "En la consulta y en la oficina", cap: 5, pir: "media", mods: [
  { t: "Emociones en terapia",
    tip: "Saber cómo una persona identifica y regula sus emociones ayuda a formular su caso, pero ni un cuestionario de IE ni el MSCEIT diagnostican. Las técnicas que trabajan con emociones tienen apoyo propio y no son méritos de la IE. En la depresión se examinan los pensamientos sin imponer optimismo, y en el pánico se pone a prueba la interpretación catastrófica.",
    v: [
      "MSCEIT=Prueba de capacidad que muestra cómo se resuelven problemas emocionales",
      "Autorregistro=Anotar situación, emoción, pensamientos y conducta para descubrir patrones",
      "Psicoeducación emocional=Explicar para qué sirve una emoción y qué la mantiene",
      "Aceptación=Dejar espacio a una emoción sin luchar contra ella ni obedecerla",
      "Protocolo unificado=Tratamiento de procesos emocionales comunes a varios trastornos",
      "Interpretación catastrófica=Leer sensaciones corporales inofensivas como un peligro inminente",
      "Terapia dialéctica conductual=Entrena, entre otras, la regulación emocional y la tolerancia al malestar",
      "Formular un caso=Explicar el problema de una persona concreta para orientar la ayuda"
    ],
    g: [
      "En Peter et al. (2018), el grupo con TLP mostró un déficit solo en la rama de ___.|comprensión|percepción|facilitación",
      "La información sobre las emociones de un paciente sale sobre todo de ___, la observación y los autorregistros.|la entrevista|el MSCEIT|el TMMS-24",
      "En el pánico, el trabajo terapéutico se dirige a la ___ de las sensaciones.|interpretación|intensidad|frecuencia",
      "Un cuestionario de IE recoge cómo se ___ la persona.|percibe|regula|comporta",
      "Además de los controles, Peter et al. (2018) incluyeron pacientes con trastornos de la personalidad ___.|del grupo C|del grupo A|sin especificar"
    ],
    tf: [
      "Un paciente puede mejorar mucho en terapia sin subir su puntuación en un test de IE.|V",
      "Los buenos resultados de la terapia dialéctica conductual demuestran la eficacia de la «terapia de inteligencia emocional».|F|Se desarrolló en su propia tradición. Atribuir sus resultados a la IE es darle a esta un mérito ajeno.",
      "Una puntuación muy baja en el MSCEIT permite diagnosticar un trastorno emocional.|F|El MSCEIT muestra cómo se resuelven problemas emocionales. No diagnostica ningún trastorno.",
      "Al examinar un pensamiento depresivo también cuentan los hechos externos, como una subida del alquiler.|V"
    ],
    q: [
      "Desde que cerró su bar, Tomás repite «soy un fracaso». ¿Qué haría una terapeuta cognitivo-conductual?|Buscar con él pruebas a favor y en contra|Cambiar esa idea por otra más optimista|Explicarle que su IE es demasiado baja|Se examina el pensamiento y se planifican actividades valiosas. Imponer una idea positiva puede hacerle sentir incomprendido.",
      "Nadia nota mareo y está segura de que se va a desmayar. Ya se ha descartado una causa médica. ¿Qué meta es realista?|Llegar a una lectura más ajustada|Eliminar toda sensación de mareo|Convertir el mareo en algo grato|Basta con una interpretación más ajustada, aunque las sensaciones sigan siendo desagradables.",
      "Una persona con TLP contesta bien, en un test, cómo manejar una discusión, pero estalla en las reales. ¿Qué lo explica mejor?|Saber responder no equivale a regularse|El test se ha corregido con otro baremo|El diagnóstico previo era equivocado|Una prueba tranquila es distinta de una discusión real. Acertar en el papel no garantiza la conducta.",
      "Una psicóloga explica a su paciente que el miedo prepara para huir y que evitar las situaciones lo mantiene. ¿Qué técnica usa?|Psicoeducación|Reevaluación|Autorregistro|Explica la función de la emoción y lo que la mantiene. No le pide que anote ni que busque otra interpretación."
    ],
    inc: [
      "Sobre la IE en la evaluación clínica|Todo paciente necesita un test de IE|Saber cómo se regula ayuda a entender el caso|Una puntuación baja no explica por sí sola el sufrimiento|Que casi todos los problemas incluyan emociones difíciles no significa que haya que pasar un test de IE a cada persona."
    ],
    seq: [],
    cls: [
      "Dos maneras de trabajar una emoción|Reevaluación: buscar otra lectura compatible con los hechos; cuestionar la idea de que todo fue culpa propia|Aceptación: notar la ansiedad sin pelear con ella; hacer sitio a la tristeza sin dejar que decida"
    ] },
  { t: "El terapeuta también siente",
    tip: "La empatía del terapeuta se asocia al resultado del tratamiento con un efecto medio, pero lo que se midió fue empatía, no IE, y la relación es correlacional. La alianza suma acuerdo en metas, acuerdo en tareas y vínculo. Ante una crisis suicida hay que escuchar, preguntar de forma directa, acompañar y derivar. En España, el 024 atiende la conducta suicida a cualquier hora y, ante un peligro inmediato, hay que llamar al 112.",
    v: [
      "Alianza terapéutica=Acuerdo en metas y tareas, y vínculo entre paciente y profesional",
      "Elliott et al. (2018)=Relacionaron empatía del terapeuta y resultado en 82 muestras",
      "Intervalo de confianza=Margen de valores que acompaña a un dato, como el de ,23 a ,33",
      "Supervisión=Apoyo profesional que ayuda a sostener la disponibilidad del terapeuta",
      "Validar=Reconocer el sufrimiento sin discutirlo ni restarle importancia",
      "Derivar y seguir=Conectar con los servicios sanitarios y comprobar que hubo contacto",
      "024=Línea gratuita de atención a la conducta suicida, a cualquier hora",
      "112=Teléfono al que llamar ante un peligro inmediato"
    ],
    g: [
      "La relación entre la empatía del terapeuta y el resultado fue de tamaño ___.|medio|pequeño|grande",
      "En la alianza terapéutica cuenta mucho cómo la percibe ___.|el paciente|el terapeuta|el supervisor",
      "Preguntar de forma directa por el suicidio no induce la idea y permite ___.|valorar el riesgo|evitar la derivación|dar por cerrada la crisis",
      "Ser empático no obliga a ___ al paciente.|dar la razón|escuchar|comprender",
      "Quien se inunda con el dolor ajeno ___ capacidad de ayudar.|pierde|gana|conserva"
    ],
    tf: [
      "Elliott et al. (2018) probaron que los terapeutas con más IE curan más.|F|Midieron empatía, no IE, y la relación hallada es correlacional.",
      "Un número razonable de casos sostiene la empatía mejor que la mera fuerza de voluntad.|V",
      "En una crisis, decir a la persona que tiene mucho por lo que vivir es la mejor forma de validarla.|F|Validar es reconocer su sufrimiento. «Entiendo que estás agotado» ayuda más.",
      "En una crisis, consultar con el equipo forma parte de una buena práctica.|V"
    ],
    q: [
      "Íñigo critica todas las propuestas y su terapeuta nota ganas de defenderse. ¿Qué respuesta es más útil?|Preguntarse qué ocurre en la sesión|Ocultar la irritación y acabar antes|Defender con firmeza sus propuestas|Advertir la irritación permite pensar: quizá él teme fracasar o quizá las propuestas no eran buenas.",
      "Una paciente dice que ya no quiere seguir viviendo. Tras escucharla y validar su sufrimiento, ¿qué corresponde hacer?|Preguntarle si ha pensado en suicidarse|Cambiar de tema para que se tranquilice|Esperar a la próxima cita para valorarlo|La pregunta directa permite valorar el riesgo. Después se acompaña, se deriva y se hace seguimiento.",
      "Paciente y terapeuta quieren lo mismo y se llevan bien, pero él no ve sentido a los ejercicios que ella propone. ¿Qué parte de la alianza falla?|El acuerdo en las tareas|El acuerdo en las metas|El vínculo entre ambos|Comparten el objetivo y la relación es buena. La discrepancia está en cómo trabajar.",
      "¿Por qué la correlación entre empatía y resultado no demuestra que la empatía cure?|La mejoría puede facilitar la empatía|La muestra de pacientes era pequeña|La relación encontrada fue negativa|Resulta más fácil ser empático con quien progresa y colabora. Participaron 6.138 pacientes y r fue de ,28."
    ],
    inc: [
      "Sobre la actuación ante una crisis suicida|Basta con que el profesional mantenga la calma|Conviene implicar a personas de confianza|Hay que comprobar que la derivación se ha producido|La calma facilita los pasos, pero no los reemplaza. Olvidar preguntar por el riesgo es atender peor."
    ],
    seq: [
      "Actuación básica ante una crisis suicida, en orden|Escuchar y validar>Preguntar de forma directa>No dejar sola a la persona si hay peligro>Derivar y seguir"
    ],
    cls: [] },
  { t: "¿Trabaja mejor quien regula mejor?",
    tip: "La IE correlaciona con el desempeño, pero lo decisivo es la validez incremental: lo que añade a lo ya conocido. La IE mixta pierde su peso propio al controlar personalidad, inteligencia y autoeficacia. La IE capacidad ayuda en puestos con mucho trabajo emocional. En la actuación superficial cambia lo que se muestra y en la profunda, lo que se siente.",
    v: [
      "Desempeño de tarea=Cumplimiento de las funciones propias del puesto",
      "Desempeño contextual=Conductas que mejoran el entorno laboral más allá de las funciones",
      "Conductas contraproducentes=Acciones que dañan a la organización o a sus miembros",
      "Validez incremental=Lo que añade una medida al pronóstico cuando ya se conocen otras",
      "Trabajo emocional=Gestionar lo que uno siente para mostrar lo que exige el puesto",
      "Actuación superficial=Cambiar lo que se muestra sin modificar lo que se siente",
      "Actuación profunda=Modificar el propio sentimiento para ajustarlo a lo que pide el puesto",
      "Arlie Hochschild=Socióloga que en 1983 describió la gestión de emociones como parte del sueldo"
    ],
    g: [
      "La actuación superficial se parece a la ___.|supresión expresiva|reevaluación cognitiva|aceptación emocional",
      "Al tener en cuenta la personalidad y otras variables, el peso propio de la IE mixta quedó ___.|casi en cero|en un valor medio|en un valor alto",
      "En Joseph y Newman (2010), la IE capacidad ayudaba en puestos con mucho ___.|trabajo emocional|trabajo en equipo|esfuerzo intelectual",
      "O'Boyle et al. (2011) hallaron correlaciones con el desempeño ___ en las tres corrientes de IE.|parecidas|opuestas|nulas",
      "Ayudar a un compañero nuevo, sin que sea función propia, es desempeño ___.|contextual|de tarea|incremental"
    ],
    tf: [
      "La actuación profunda no exige esfuerzo porque la emoción acaba siendo auténtica.|F|En las dos actuaciones hay esfuerzo, aunque rara vez aparezca en la descripción del puesto.",
      "Una medida puede pronosticar el desempeño y, aun así, no añadir información.|V",
      "La IE capacidad mostró una relación positiva con el desempeño en todos los puestos.|F|En los que exigían poco trabajo emocional la relación se volvía negativa.",
      "Perder un empleo no permite deducir la IE de una persona.|V"
    ],
    q: [
      "Ante un cliente grosero, Lola sonríe por fuera y sigue indignada. Raúl piensa que ese hombre ha tenido un mal día y se ablanda. ¿En qué se diferencian?|En si cambia lo que sienten|En si atienden con amabilidad|En si hacen trabajo emocional|Lola hace una actuación superficial y Raúl, una profunda. Los dos gestionan su emoción por exigencia del puesto.",
      "Una empresa va a comprar un cuestionario de IE para contratar. Ya mide personalidad e inteligencia. ¿Qué debe pedir al proveedor?|Pruebas de validez incremental|Una correlación con la simpatía|Opiniones de otras empresas|Interesa saber si el cuestionario añade algo a lo que ya se mide. También hacen falta baremos y análisis de sesgos.",
      "¿Cuál es la interpretación más sencilla de que la IE mixta pierda su peso al controlar otras variables?|Reúne ingredientes ya conocidos|Mide una capacidad independiente|Contiene errores de corrección|Esos cuestionarios mezclan rasgos que ya recogían la personalidad y la autoeficacia. Pronostican sin añadir.",
      "¿Qué problema tiene usar un autoinforme de IE con candidatos muy motivados?|Saben qué respuestas quedan bien|Desconocen las tareas del puesto|Muestran una capacidad más baja|En una selección, el interés por el puesto empuja a dar buena imagen. Una sola puntuación no debe decidir."
    ],
    inc: [
      "Sobre la IE en la selección de personal|Una nota alta en IE basta para contratar|Los baremos deben ser adecuados|Hay que revisar los sesgos por género o cultura|Una sola puntuación de IE nunca debería decidir una contratación."
    ],
    seq: [],
    cls: [
      "Tipo de conducta en el trabajo|Desempeño de tarea: tramitar los expedientes asignados; cuadrar la caja al cierre|Desempeño contextual: animar a un equipo desbordado; enseñar un truco a un recién llegado|Conducta contraproducente: falsear un registro; sabotear a un colega"
    ] },
  { t: "Jefes, satisfacción y desgaste",
    tip: "La relación entre IE y satisfacción laboral es muy pequeña con pruebas de capacidad y moderada con cuestionarios. Con el liderazgo, cae mucho cuando valoran personas distintas, lo que apunta a la varianza de método común. El desgaste, según Maslach, tiene tres dimensiones: agotamiento, cinismo y baja realización. Se previene ante todo con carga, control, apoyo y justicia.",
    v: [
      "Contagio emocional=Transmisión del estado de ánimo entre personas que interactúan",
      "Desgaste profesional=Problema ligado al trabajo, conocido en inglés como burnout",
      "Cinismo=Trato distante hacia las personas atendidas, también llamado despersonalización",
      "Agotamiento emocional=Sentirse vacío al terminar la jornada",
      "Baja realización personal=Dudar de que el propio trabajo sirva para algo",
      "Varianza de método común=Relación inflada porque todo procede de la misma fuente",
      "Christina Maslach=Investigadora que estudió las tres dimensiones del desgaste",
      "Barsade (2002)=Experimento con un actor que mostraba distintos estados de ánimo"
    ],
    g: [
      "En Miao et al. (2017), la relación más baja con la satisfacción laboral fue la de ___.|la IE capacidad|la IE autoinformada|la IE mixta",
      "Cuando valoraban personas distintas, la relación entre IE y liderazgo transformacional bajaba de ,59 a ___.|,12|,34|,45",
      "En Barsade (2002), el contagio de un ánimo agradable ___ el conflicto del grupo.|redujo|aumentó|mantuvo",
      "Quienes declaraban más IE mostraban una intención de dejar la empresa ___.|menor|mayor|idéntica",
      "Ajustar plantillas y plazos es una medida que actúa sobre ___.|la carga|el control|la justicia"
    ],
    tf: [
      "El experimento de Barsade (2002) demostró que los líderes con más IE contagian mejor ánimo.|F|Demostró contagio emocional. La IE de los líderes no se midió.",
      "Un docente agotado puede verse menos capaz de manejar sus emociones.|V",
      "Un taller emocional bien diseñado compensa la falta de personal.|F|Ningún taller cubre los turnos que faltan. La formación puede acompañar a los cambios, no sustituirlos.",
      "Quien tiende a verse bien puntuará alto en IE autoinformada y en satisfacción laboral.|V"
    ],
    q: [
      "Rebeca, trabajadora social, ha empezado a llamar «expedientes» a las personas que atiende y a hablar de ellas con frialdad. ¿Qué dimensión del desgaste muestra?|Cinismo|Agotamiento|Baja realización|El trato distante corresponde al cinismo o despersonalización. No dice sentirse vacía ni inútil.",
      "Un gerente puntúa su propia IE y su propio liderazgo, y las dos notas salen altísimas. ¿Qué puede explicarlo en parte?|La varianza de método común|La validez incremental de la IE|El contagio entre evaluadores|La misma persona responde a todo con el mismo sesgo. Con fuentes distintas, la relación cae mucho.",
      "En un hospital los turnos buenos se dan por amistad y hay mucho desgaste. ¿Qué medida ataca el problema descrito?|Repartir con criterios claros|Dar un curso de regulación|Ampliar la sala de descanso|Es un problema de justicia. La formación emocional puede acompañar, pero no corrige un reparto arbitrario.",
      "¿Qué limita más las conclusiones de Wang y Wang (2022) sobre IE y desgaste en profesores de idiomas?|Datos de un solo momento|Muy pocos participantes|Uso de tests de capacidad|Casi todo era transversal y de autoinforme, con 5.665 docentes. No se sabe en qué sentido va la relación."
    ],
    inc: [
      "Sobre la IE y el liderazgo|Los datos ponen la IE en primer lugar|Dirigir exige también conocer el trabajo|La cifra cambia según quién valore|Los datos no permiten colocar la IE por delante de decidir con criterio, conocer el trabajo o tener recursos."
    ],
    seq: [],
    cls: [
      "Dimensiones del desgaste según Maslach|Agotamiento: acabar el turno sintiéndose vacía; no tener fuerzas para otra jornada|Cinismo: hablar de «la cama doce»; tratar a los pacientes como números|Baja realización: dudar de hacer algo útil; creer que el propio esfuerzo no sirve"
    ] }
] },
{ n: 15, t: "Emociones en el aula", cap: 6, pir: "baja", mods: [
  { t: "¿Sube las notas?",
    tip: "La IE guarda una relación modesta con las notas: ,20 de media en MacCann et al. (2020). La correlación es mayor con pruebas de capacidad que con autoevaluación. La IE añade algo a la predicción, por detrás de la inteligencia y la responsabilidad. Son asociaciones, y un suspenso no permite deducir la IE de nadie.",
    v: [
      "MacCann et al. (2020)=Metaanálisis de 158 trabajos sobre IE y rendimiento académico",
      "Varianza añadida=Lo que mejora la predicción cuando ya se conocen otras variables",
      "Correlación=Índice que va de 0 a 1 en valor absoluto y expresa una relación lineal",
      "Prueba de capacidad=Mide la IE pidiendo resolver problemas emocionales",
      "Autoevaluación de la IE=Preguntar a la persona cómo de hábil se ve con las emociones",
      "Cuestionario mixto=Autoinforme amplio que combina la IE con otros rasgos",
      "Emociones académicas=Nervios, aburrimiento o vergüenza ligados a las clases y los exámenes",
      "Responsabilidad=Rasgo de personalidad que predice las notas mejor que la IE"
    ],
    g: [
      "En MacCann et al. (2020), la correlación media entre IE y notas fue de ___.|,20|,45|,60",
      "En conjunto, la IE quedó como ___ predictor de las notas.|tercer|primer|segundo",
      "La medida de IE que más varianza añadió a la predicción de las notas fue la ___.|mixta|de capacidad|autoevaluada",
      "La vía de coincidir con los contenidos ayuda más en ___.|humanidades|matemáticas|ciencias",
      "La correlación más baja con las notas fue la de ___.|la autoevaluación|las pruebas de capacidad|los cuestionarios mixtos"
    ],
    tf: [
      "La IE seguía aportando algo a la predicción tras controlar inteligencia y personalidad.|V",
      "Una correlación de ,20 significa que el 20 % de la nota depende de la IE.|F|Indica una tendencia modesta, con muchas excepciones. No es un porcentaje de la nota.",
      "Sacar buenas notas puede dar confianza y mejorar el trato con el profesorado.|V",
      "Un suspenso es un indicio fiable de poca IE.|F|La relación es modesta. Un suspenso no permite deducir nada sobre la IE de un alumno."
    ],
    q: [
      "Leire domina la Química en casa, pero se queda en blanco en los controles. ¿Qué vía entre IE y notas le resulta más pertinente?|Regular las emociones académicas|Construir relaciones en el aula|Coincidir con los contenidos|Sabe la materia, pero los nervios consumen su atención. Aprender a manejarlos puede servirle.",
      "¿Por qué es lógico que las pruebas de capacidad se relacionen más con las notas que la autoevaluación?|Exigen razonar, como un examen|Recogen lo que opina el alumno|Incluyen preguntas del temario|Ambas piden leer con atención, razonar y elegir la mejor respuesta. Describirse como hábil es otra cosa.",
      "Un colegio halla mejores notas en los alumnos con más IE. ¿Qué haría falta para saber si enseñar habilidades emocionales las cambia?|Dar un programa a unos y a otros no|Repetir el cuestionario cada trimestre|Ampliar la muestra a más colegios|Una asociación no indica la dirección. Hace falta comparar a quienes reciben un programa con quienes no.",
      "Nico no entiende las ecuaciones y su familia quiere apuntarlo a un taller de emociones para que apruebe. ¿Qué necesita sobre todo?|Que le expliquen bien la materia|Que midan su IE con una prueba|Que aprenda a pedir disculpas|Su problema es de comprensión de la materia. La IE no sustituye una buena explicación."
    ],
    inc: [
      "Sobre la IE y el rendimiento académico|La IE predice más que la inteligencia|La cifra cambia según cómo se mida|Abundan las excepciones en los dos sentidos|La inteligencia y la responsabilidad predicen las notas mejor que la IE."
    ],
    seq: [],
    cls: [
      "Vías propuestas entre la IE y las notas|Regular emociones académicas: calmarse antes de un control; vencer la vergüenza de preguntar|Construir relaciones: llevarse bien con los compañeros de grupo; tener confianza con una profesora|Coincidir con los contenidos: entender los motivos de un personaje; explicar el descontento antes de una revolución"
    ] },
  { t: "Qué hace un buen programa",
    tip: "El aprendizaje socioemocional (SEL) es más amplio que la IE, y CASEL lo ordena en cinco competencias. De media funciona: Durlak et al. (2011) hallaron una ventaja de 11 puntos percentiles en rendimiento, que no equivalen a un 11 % más de nota. Rinden más los programas SAFE y bien aplicados. La heterogeneidad entre estudios es grande.",
    v: [
      "SEL=Siglas inglesas del aprendizaje socioemocional",
      "CASEL=Organización estadounidense que ordena este campo en cinco competencias",
      "SAFE=Sigla de los programas secuenciados, activos, focalizados y explícitos",
      "Percentil=Posición en un grupo según el porcentaje de personas superadas",
      "Heterogeneidad=Variación de los resultados de un estudio a otro",
      "Programa focalizado=El que reserva un tiempo propio para estas habilidades",
      "Programa explícito=Aquel en el que el alumnado sabe qué está aprendiendo",
      "Taylor et al. (2017)=Metaanálisis de 82 programas centrado en los seguimientos"
    ],
    g: [
      "Un alumno medio que gana 11 puntos percentiles pasaría a superar al ___ de sus compañeros sin programa.|61 %|11 %|89 %",
      "Taylor et al. (2017) hallaron beneficios en seguimientos que iban de 6 meses a ___.|18 años|2 años|18 meses",
      "Un programa en el que cada actividad se apoya en la anterior es ___.|secuenciado|activo|explícito",
      "Los programas de Durlak et al. (2011) rendían más cuando su ___ era buena.|aplicación|publicidad|financiación",
      "Organizar el estudio y esperar el turno de palabra son ejemplos de ___.|autogestión|autoconciencia|conciencia social"
    ],
    tf: [
      "El propio profesorado del centro puede impartir con éxito estos programas.|V",
      "SEL es solo el nombre escolar del entrenamiento de la IE.|F|Es un campo más amplio, que incluye valores, convivencia y toma de decisiones.",
      "Una buena media es compatible con programas que apenas consiguen nada.|V",
      "Las mejoras halladas demuestran que el SEL aumenta la IE como capacidad.|F|La mayoría de los estudios no usó pruebas de capacidad, y muchos recogen lo que cuentan alumnos o docentes."
    ],
    q: [
      "Un director anuncia que, con un programa de SEL, las notas subirán un 11 %. Cita a Durlak et al. (2011). ¿Qué confunde?|Una posición con una nota|Una media con una mediana|Un ensayo con una encuesta|Los 11 puntos son percentiles: indican el puesto en el grupo. Las décimas que suponga dependen de cada clase.",
      "Un taller semanal bien encadenado y con objetivos claros se limita a que el alumnado escuche y tome apuntes. ¿Qué rasgo de SAFE le falta?|Ser activo|Ser secuenciado|Ser focalizado|Tiene horario propio, orden y objetivos, pero no se practica. Harían falta ensayos.",
      "Antes de reenviar la foto de una compañera, Unai piensa en lo que podría ocurrirle a ella. ¿Qué competencia de CASEL ejerce?|Decisiones responsables|Habilidades de relación|Autoconciencia|Valora las consecuencias antes de actuar. Las habilidades de relación son pedir ayuda, escuchar o resolver un roce.",
      "Dos metaanálisis dan medias parecidas, pero en uno los estudios difieren mucho entre sí. ¿Qué debe concluir un centro antes de elegir programa?|Que debe mirar los datos de cada uno|Que todos rendirán cerca de la media|Que ninguno servirá con sus alumnos|Con mucha heterogeneidad, la media esconde programas muy distintos. Interesa saber qué distingue a los mejores."
    ],
    inc: [
      "Sobre el metaanálisis de Durlak et al. (2011)|Solo encontró mejoras en las notas|Incluyó 213 programas escolares|Comparó con alumnado sin programa|Halló mejoras en habilidades, actitudes, conducta y rendimiento."
    ],
    seq: [],
    cls: [
      "Competencias de CASEL|Autoconciencia: notar que uno está nervioso antes de exponer; reconocer el propio enfado|Conciencia social: entender por qué un compañero nuevo se queda aparte; captar que la clase está incómoda|Habilidades de relación: pedir ayuda; resolver un roce; escuchar a un amigo"
    ] },
  { t: "Cuatro programas de cerca",
    tip: "Cada programa se juzga por lo que se ha comprobado con él, a qué edades y quién lo evaluó. RULER mejoró el clima de aula y lo evaluaron sus creadores. INTEMO redujo la agresión y la ira declaradas. Second Step redujo la agresión física declarada, pero no el acoso verbal. PATHS dio en Inglaterra mejoras muy pequeñas que no se mantuvieron.",
    v: [
      "RULER=Programa nacido en Yale que se integra en las asignaturas",
      "INTEMO=Programa para adolescentes desarrollado en Málaga",
      "Second Step=Combina empatía, comunicación, resolución de problemas y prevención de la violencia",
      "PATHS=Programa de primaria que trabaja comprensión emocional y autocontrol",
      "PEHIS=Programa de Monjas sobre interacción social",
      "SEA=Propuesta para jóvenes sobre atención, comprensión y regulación emocional",
      "CRECIENDO=Propuesta dirigida a docentes que empiezan",
      "Vega et al. (2022)=Revisión de 17 estudios sobre IE y agresión en adolescentes"
    ],
    g: [
      "Las evaluaciones de RULER se centraron en ___.|el clima del aula|la IE del alumnado|las notas finales",
      "En INTEMO, la ventaja en empatía apareció sobre todo en ___.|los chicos|las chicas|los docentes",
      "En Second Step, el dato de agresión física procedía de lo que ___ los alumnos.|declaraban|sufrían|grababan",
      "En el ensayo inglés de PATHS, las pequeñas mejoras ___ en el seguimiento.|no se mantuvieron|siguieron iguales|fueron mayores",
      "En el ensayo de RULER con 62 escuelas, el reparto se hizo por ___.|centros completos|alumnos sueltos|clases separadas"
    ],
    tf: [
      "RULER e INTEMO se inspiran en el modelo de capacidad de cuatro ramas.|V",
      "Los resultados de INTEMO proceden de la observación directa en clase.|F|Proceden de autoinformes, es decir, de lo que los adolescentes decían de sí mismos.",
      "Los datos de RULER los obtuvo un equipo ajeno al programa.|F|Lo evaluaron sus propios creadores, y conviene tenerlo en cuenta.",
      "Que un programa esté muy difundido en España no equivale a que se haya probado su eficacia.|V"
    ],
    q: [
      "Un instituto quiere acabar con los insultos en los grupos de mensajería y piensa comprar Second Step sin tomar otras medidas. ¿Qué dato aconseja prudencia?|No cambió el acoso verbal|No cambió la agresión física|No se probó con alumnado|En 36 centros bajó la agresión física declarada, pero no el acoso verbal. Hacen falta normas, vigilancia y protección.",
      "¿Por qué el estudio de INTEMO informa más que la revisión de Vega et al. (2022) sobre lo que pasa al intervenir?|Compara con un grupo de control|Reúne un número mayor de datos|Usa solo pruebas de capacidad|Vega et al. describen una asociación. INTEMO aplicó un programa a unos alumnos y los comparó con otros.",
      "Una maestra de primaria lee que PATHS «funciona» y quiere llevarlo a su escuela rural. ¿Qué debería buscar antes?|Evaluaciones en un contexto parecido|Opiniones de quienes lo distribuyen|Estudios hechos con adolescentes|El resultado depende de la edad y del lugar. En el ensayo inglés las mejoras fueron muy pequeñas y dudosas.",
      "Al comentar un cuento en clase de Lengua, una profesora pide reconocer, nombrar y regular lo que sienten los personajes. ¿A qué programa se parece más?|RULER|CRECIENDO|PEHIS|RULER se integra en las asignaturas. PEHIS enseña interacción social y CRECIENDO se dirige a docentes."
    ],
    inc: [
      "Sobre los programas y la agresión|Second Step redujo la victimización|A más IE correspondía menos agresión|INTEMO redujo la ira declarada|En Second Step no cambiaron la victimización, el acoso verbal o relacional ni los insultos homófobos."
    ],
    seq: [
      "Las cinco habilidades de RULER, en el orden de sus siglas|Reconocer>Comprender>Etiquetar>Expresar>Regular"
    ],
    cls: [] },
  { t: "Cuando un programa no ayuda",
    tip: "La educación emocional no siempre viene bien. En Harvey et al. (2023), tras ocho sesiones para toda la clase, el alumnado no mejoró y puntuó peor en varias medidas a corto plazo, aunque el reparto no fue aleatorio. En MYRIAD, la atención plena no superó a la enseñanza habitual. Importan la práctica, la edad, el profesorado, la familia y el contexto.",
    v: [
      "Programa universal=El que se aplica a toda la clase, sin seleccionar por riesgo",
      "Clase prosocial=Modelo que parte del bienestar y la competencia emocional del docente",
      "MYRIAD=Ensayo británico sobre atención plena en 84 centros",
      "Harvey et al. (2023)=Estudio australiano que adaptó habilidades de la DBT para el aula",
      "Reparto no aleatorio=Asignación en la que los grupos pueden diferir desde el principio",
      "Jennings y Greenberg (2009)=Autores del modelo que vincula bienestar docente y clima del aula",
      "Belfield et al. (2015)=Analizaron costes y beneficios de cuatro programas de SEL",
      "Papel de las familias=Dar continuidad en casa a lo que se practica en el colegio"
    ],
    g: [
      "En Harvey et al. (2023), persistió en el seguimiento una peor relación con ___.|los padres|los docentes|los amigos",
      "En MYRIAD se midieron el bienestar y el riesgo de ___.|depresión|acoso|abandono",
      "En el estudio australiano, a quienes más ___ en casa les fue mejor.|practicaron|descansaron|conversaron",
      "Belfield et al. (2015) estimaron que los beneficios ___ los costes.|superaban|igualaban|no cubrían",
      "Un programa para toda la clase puede quedarse ___ para quien sufre mucho.|corto|largo|anticuado"
    ],
    tf: [
      "El estudio de Harvey et al. (2023) prueba que hablar de emociones daña a los adolescentes.|F|El reparto no fue aleatorio y la mayoría de las diferencias desapareció en el seguimiento.",
      "El modelo de la clase prosocial es una propuesta teórica.|V",
      "El análisis de Belfield et al. (2015) avala la rentabilidad de cualquier taller emocional.|F|Se refiere a cuatro programas de Estados Unidos y depende de muchos supuestos.",
      "Las explicaciones de por qué fallan algunos programas son todavía hipótesis.|V"
    ],
    q: [
      "En una dinámica, Daniela, de 12 años, tiene que contar ante todos su peor recuerdo del curso. ¿Qué criterio de prudencia se incumple?|Evitar las confesiones públicas|Reservar tiempo para la práctica|Formar antes a las familias|Un diseño prudente permite no participar, evita confesiones ante el grupo y prevé a quién avisar.",
      "¿Qué resultado obtuvo MYRIAD?|No superó a la enseñanza habitual|Empeoró el bienestar del alumnado|Ayudó solo a quienes estaban peor|La atención plena no fue mejor que la enseñanza socioemocional habitual ni en riesgo de depresión ni en bienestar.",
      "Una dirección quiere añadir un programa a una plantilla agotada, sin horas ni formación. ¿Qué objeción plantea la clase prosocial?|El estado del docente influye en el aula|El alumnado aprende mejor con expertos|El clima depende sobre todo de la familia|Según el modelo, el bienestar y la competencia del docente favorecen la relación, la gestión del aula y el clima.",
      "Se plantea que pedir a toda la clase que vigile sus emociones lleve a algunos a darles vueltas. ¿Qué dato de laboratorio encaja con esa hipótesis?|Concentrarse en la emoción no ayudó|Ocultar la expresión no funcionó|Distraerse empeoró el resultado|En los experimentos, atender a la propia emoción empeoraba el resultado. Distraerse y ocultar la expresión sí daban efecto."
    ],
    inc: [
      "Sobre cómo elegir un programa escolar|Basta con que trate de las emociones|Conviene saber quién lo va a impartir|Hay que prever qué hacer si alguien empeora|También importan el problema que se quiere cambiar, la evaluación independiente y el alumnado con que se probó."
    ],
    seq: [],
    cls: [
      "Dos estudios que invitan a la cautela|Harvey et al. (2023): habilidades de la DBT; ocho sesiones; Australia|MYRIAD: atención plena; más de 8.000 alumnos; Reino Unido"
    ] }
] },
{ n: 16, t: "Fuera del laboratorio", cap: 6, pir: "baja", mods: [
  { t: "Vivir y convivir",
    tip: "La IE se asocia al bienestar, con cifras más altas en los cuestionarios que en las pruebas de rendimiento. Parte de esa ventaja es circular si el cuestionario ya pregunta por la felicidad. En la pareja importa qué emoción se capta: con la ira pesa más su intensidad que la precisión. Son asociaciones pequeñas o medias, y el malestar puede responder a un problema real.",
    v: [
      "Parte afectiva del bienestar=Cómo se siente la persona",
      "Parte cognitiva del bienestar=Juicio que hace la persona sobre su vida",
      "Circularidad=Predecir algo con un cuestionario que ya lo incluye entre sus preguntas",
      "Precisión empática=Grado de acierto al inferir lo que siente otra persona",
      "Pronóstico afectivo=Predicción de cómo nos sentiremos ante un hecho futuro",
      "Emociones de apaciguamiento=Grupo al que pertenece la vergüenza en Le et al. (2020)",
      "Emociones de dominancia=Grupo al que pertenece la ira en Le et al. (2020)",
      "Lopes et al. (2004)=Estudiaron IE y relaciones en universitarios con el MSCEIT"
    ],
    g: [
      "En Sánchez-Álvarez et al. (2016), la relación más baja con el bienestar fue la de ___.|las pruebas de rendimiento|los cuestionarios mixtos|los autoinformes de habilidad",
      "En adolescentes, la IE se relacionó más con la parte ___ del bienestar.|afectiva|cognitiva|social",
      "En Malouff et al. (2014), la satisfacción de pareja se relacionó con la IE ___.|rasgo|capacidad|estratégica",
      "En Le et al. (2020), con emociones como la ira lo que pesó fue su ___.|intensidad|detección|duración",
      "En Hoerger et al. (2012), la IE se asoció a acertar más sobre las ___ reacciones futuras.|propias|ajenas|peores"
    ],
    tf: [
      "En Lopes et al. (2004), la relación se mantenía al controlar los cinco grandes rasgos.|V",
      "Una correlación de ,32 entre IE y satisfacción de pareja prueba que la IE mejora la relación.|F|Es una asociación. También puede ir en sentido contrario o deberse a otra variable.",
      "En la muestra alemana de Lopes et al. (2004), la ventaja apareció con personas del otro sexo.|V",
      "Sentirse angustiado meses después de un despido revela una mala regulación emocional.|F|La angustia puede informar de un problema real, como la falta de ingresos o de apoyo."
    ],
    q: [
      "Un cuestionario mixto de IE predice muy bien la felicidad. ¿Qué habría que revisar primero?|Si sus ítems ya hablan de felicidad|Si la muestra incluía adolescentes|Si se respondió en poco tiempo|Si incluye felicidad u optimismo, parte de la relación está asegurada de antemano. Es un problema de circularidad.",
      "Mientras hablan de un cambio que él pide, Olga nota que su pareja siente vergüenza. Según Le et al. (2020), ¿a qué se asocia captarlo con precisión?|A una relación mejor|A una relación peor|A nada en particular|La precisión con emociones de apaciguamiento se asoció a una relación mejor. Con las de dominancia no fue así.",
      "Cierra una tienda. Saúl encuentra trabajo pronto. Pilar, sin ahorros y con su padre a cargo, duerme mal. ¿Qué se puede concluir sobre su IE?|Nada, porque faltan datos|Que la de Saúl es más alta|Que la de Pilar ha bajado|Las circunstancias son muy distintas. Pilar puede regularse bien y seguir angustiada porque su situación lo es.",
      "¿Qué da más solidez al resultado estadounidense de Lopes et al. (2004)?|Las amistades lo confirmaban|Se siguió a la muestra años|Se usó un autoinforme de IE|No dependía solo de lo que decía cada estudiante. La IE se midió con una prueba de capacidad."
    ],
    inc: [
      "Sobre la IE y la vida cotidiana|Las asociaciones halladas son muy grandes|El modo de medir la IE cambia las cifras|También se ha estudiado la toma de decisiones|Son asociaciones de tamaño pequeño o medio, y resulta fácil abusar de ellas."
    ],
    seq: [],
    cls: [] },
  { t: "La cara menos amable",
    tip: "Leer bien una emoción sirve para ayudar o para aprovecharse. En Côté et al. (2011), saber regular emociones reforzó la conducta generosa ligada a la identidad moral y la dañina ligada al maquiavelismo. La relación entre IE y manipulación es muy pequeña y cambia de signo según la medida. Tener mucha IE no equivale a ser buena persona.",
    v: [
      "Identidad moral=Importancia de ser buena persona en la imagen de uno mismo",
      "Maquiavelismo=Disposición a utilizar a los demás en beneficio propio",
      "Interacción entre variables=El efecto de una depende del nivel de otra",
      "Conocimiento sobre regulación emocional=Saber qué estrategias funcionan con las emociones",
      "Côté et al. (2011)=Compararon su hallazgo con la historia de Jekyll y Hyde",
      "Ngoc et al. (2020)=Metaanálisis sobre IE y manipulación con 5.687 participantes",
      "Davis y Nichols (2016)=Revisión sobre los posibles inconvenientes de la IE",
      "Influencia honesta=La que la otra persona aceptaría si se le explicara abiertamente"
    ],
    g: [
      "En Côté et al. (2011), la habilidad emocional ___ la motivación previa.|amplificaba|anulaba|invertía",
      "Con la IE rasgo, la relación con la manipulación fue pequeña y ___.|negativa|positiva|inestable",
      "En el estudio sobre identidad moral, la generosidad se observó en un ___ de laboratorio.|dilema|examen|debate",
      "La variable que midieron Côté et al. (2011) está más cerca de la IE ___.|capacidad|rasgo|mixta",
      "Según Davis y Nichols (2016), los perfiles de IE ___ salen peor parados.|desiguales|equilibrados|moderados"
    ],
    tf: [
      "Una puntuación alta en IE garantiza la integridad de un candidato.|F|La integridad hay que valorarla por otras vías. La IE dice poco sobre la ética de una persona.",
      "Notar el miedo de alguien puede servir tanto para calmarlo como para presionarlo.|V",
      "Según Ngoc et al. (2020), conviene desconfiar de quien entiende bien a los demás.|F|Las relaciones halladas son demasiado pequeñas para justificar esa desconfianza.",
      "Que más IE no siempre sea mejor es una propuesta todavía tentativa.|V"
    ],
    q: [
      "Un vendedor capta que Aurelio teme quedarse desprotegido y le dice, sin ser cierto, que el seguro caduca hoy. ¿Qué es lo criticable?|El uso que hace de la habilidad|La falta de lectura emocional|El desconocimiento de estrategias|Ha leído bien la emoción. El problema es que la aprovecha para engañar.",
      "Marc sabe muy bien cómo calmar o irritar a los demás y es muy maquiavélico. ¿Qué cabe esperar en su oficina, según Côté et al. (2011)?|Más conductas dañinas|Más gestos generosos|Menos maquiavelismo|El conocimiento sobre regulación reforzaba la relación entre maquiavelismo y daño a los compañeros. No lo reducía.",
      "Una enfermera muy sensible al miedo de las familias acaba exhausta tras encadenar guardias. ¿Qué respuesta es más completa?|Revisar turnos y apoyo del equipo|Enseñarle a no captar emociones|Confiar en su fuerza de voluntad|Su sensibilidad mejora el trato y también cansa. La solución depende del trabajo tanto como de sus recursos.",
      "¿Qué no debería faltar en un curso que enseña a influir en las emociones ajenas?|Consentimiento, honestidad y límites|Un test de maquiavelismo al empezar|Técnicas para disimular la intención|Sin esos temas, la formación deja el trabajo a medias. Influir no es lo mismo que manipular."
    ],
    inc: [
      "Sobre la relación entre IE y ética|La habilidad vuelve generosa a la gente|El resultado depende de lo que se quiere hacer|Los valores deben valorarse aparte|Es una interacción entre habilidad y motivación. La IE no vuelve a nadie bueno ni malo."
    ],
    seq: [],
    cls: [
      "Qué se hace con la emoción que se ha leído|Influencia honesta: calmar con información fiable; explicar para qué se pregunta|Manipulación: inventar que solo queda una plaza; exagerar un peligro para vender"
    ] },
  { t: "¿Se puede entrenar?",
    tip: "Las puntuaciones de IE suben con entrenamiento, pero falta saber si cambia la vida o solo el test. Muchos estudios tienen fallos de método, y el sesgo de publicación infla la media. Sin grupo de comparación, la repetición, las expectativas o el deseo de agradar podrían explicar la mejora. Un curso tampoco sustituye a un tratamiento.",
    v: [
      "Sesgo de publicación=Los resultados favorables salen más a la luz y la media queda inflada",
      "Grupo de control activo=Personas que hacen otra actividad equivalente, para comparar mejor",
      "Efecto de la repetición=Responder con más soltura la segunda vez",
      "Deseo de agradar=Elegir la respuesta que queda bien tras saber qué se espera",
      "Expectativas=Tendencia a notar cambios después de haber invertido tiempo",
      "Hodzic et al. (2018)=Metaanálisis de 24 estudios de entrenamiento con adultos sanos",
      "Nelis et al. (2011)=Dos estudios controlados con 18 horas de formación",
      "Powell et al. (2024)=Revisión de 17 estudios con personal sanitario"
    ],
    g: [
      "Mattingly y Kraiger (2019) hallaron ___ efecto en los estudios publicados que en las tesis.|más|menos|idéntico",
      "El segundo estudio de Nelis et al. (2011) encontró cambios también en ___.|la empleabilidad|la inteligencia|la personalidad",
      "Según indicios preliminares, rinde más ___ que la lección magistral.|practicar con comentarios|escuchar a un experto|leer un buen manual",
      "Kotsou et al. (2019) hablaron de cierto apoyo, con ___ importantes en la mayoría de los trabajos.|limitaciones|garantías|beneficios",
      "En Hodzic et al. (2018), el cambio entre el antes y el después fue ___.|moderado|nulo|enorme"
    ],
    tf: [
      "Un curso puede aumentar la confianza sin cambiar lo que la persona sabe hacer.|V",
      "Si todos los estudios muestran mejoras, sus fallos de método dejan de importar.|F|En Powell et al. (2024) la IE subía en todos, y aun así avisaron de una probable sobrestimación.",
      "Que evalúe el curso alguien sin interés en venderlo es una señal favorable.|V",
      "Quien sabe qué conviene decir en una discusión ya sabe decirlo cuando llega.|F|Son cosas distintas. Por eso conviene practicar además de escuchar."
    ],
    q: [
      "Una empresa pasa un cuestionario el viernes y otro el domingo, y anuncia que su taller sube la IE un 20 %. ¿Qué falta para atribuirlo al taller?|Un grupo de comparación|Un cuestionario más breve|Una plantilla más joven|Sin otro grupo, la repetición, las expectativas o el deseo de agradar explicarían la subida.",
      "¿Qué anuncio de un curso de IE merece más confianza?|Pruebas prácticas repetidas a los seis meses|Encuesta de satisfacción al acabar la última clase|Promesa de cambiar de vida en una semana|Mide con algo más que autoinformes y con seguimiento. La satisfacción no indica que se haya aprendido.",
      "Un metaanálisis reúne solo artículos publicados y halla un efecto notable. ¿Qué sospecha es razonable?|Que la media esté inflada|Que la media quede corta|Que la muestra se repita|Los resultados flojos suelen quedarse en un cajón. Al faltar, el promedio parece mayor de lo que es.",
      "Jana lleva un mes casi sin levantarse de la cama y pregunta por un curso de IE. ¿Qué es lo indicado?|Consultar con un sanitario|Buscar un curso intensivo|Practicar las técnicas en casa|Un entrenamiento no sustituye a un tratamiento. Ese malestar necesita valoración profesional."
    ],
    inc: [
      "Sobre el entrenamiento de la IE en adultos|Toda subida refleja más capacidad|Hodzic et al. (2018) hallaron mejoras en el seguimiento|Nelis et al. (2011) usaron correos de seguimiento|Puede subir la imagen propia o el dominio del test sin que cambie la capacidad."
    ],
    seq: [],
    cls: [
      "Señales al leer el anuncio de un curso|Favorable: medir también meses después; usar observación o terceros; prometer mejoras concretas|Desfavorable: comparar solo el antes y el después; medir solo con autoinformes; prometer una vida nueva"
    ] },
  { t: "Máquinas que aciertan el examen",
    tip: "Seis modelos de lenguaje acertaron de media el 81 % en cinco pruebas de IE, frente al 56 % de las personas. Eso muestra respuestas coherentes con lo que se sabe de las emociones, no que sientan ni que cuiden. También indica que esas pruebas miden sobre todo conocimiento. El decálogo final resume lo que se puede sostener hoy.",
    v: [
      "Modelo de lenguaje=Programa que genera texto a partir de grandes cantidades de ejemplos",
      "Schlegel et al. (2025)=Presentaron cinco pruebas de IE a seis programas de IA",
      "Privacidad emocional=Cuidado con quién guarda lo que se cuenta a un programa y para qué",
      "Detección facial de emociones=Intento de deducir por la cara lo que alguien siente",
      "Confundir fluidez con cuidado=Tomar una respuesta cálida por un interés real",
      "Equipo independiente=El que evalúa algo sin haberlo creado",
      "Medidas de conducta real=Datos sobre lo que se hace, más allá de lo que se responde",
      "Decálogo final=Diez ideas para leer con criterio las noticias sobre IE"
    ],
    g: [
      "Que un programa sin cuerpo supere estas pruebas indica que miden sobre todo ___.|conocimiento|sentimiento|experiencia",
      "Uno de los modelos redactó preguntas con una dificultad ___ a la de las originales.|equivalente|superior|inferior",
      "Según el decálogo, toda emoción informa, pero no toda emoción ___.|manda|importa|engaña",
      "Según el decálogo, ___ decide parte de lo que se considera correcto.|la cultura|la genética|la edad",
      "En Schlegel et al. (2025), los aciertos de las personas se tomaron de ___.|los estudios originales|una muestra reclutada aparte|los creadores de los modelos"
    ],
    tf: [
      "Que un modelo de lenguaje apruebe un test de IE demuestra que siente empatía.|F|Muestra respuestas coherentes con lo que se sabe de las emociones. No permite concluir que sienta.",
      "Una respuesta cálida de un programa puede ser errónea.|V",
      "La investigación sobre IE ya cuenta con suficientes muestras de culturas no occidentales.|F|Es una tarea pendiente, junto con los estudios largos y las medidas de conducta real.",
      "Según el decálogo, un efecto modesto también puede tener valor.|V"
    ],
    q: [
      "Un titular dice: «Las empresas buscan personas con alta IE». ¿Qué conviene preguntar primero, según el decálogo?|De qué IE se habla y cómo se midió|Cuántas empresas han respondido|Qué cursos la aumentan más rápido|Es el primer punto del decálogo. Después habrá que recordar que una correlación no demuestra una causa.",
      "Inés cuenta cada noche sus problemas a un asistente de IA. ¿Qué riesgo debería tener presente?|Que lo contado quede almacenado|Que el programa se canse de ella|Que deje de reconocer emociones|Es una cuestión de privacidad emocional: conviene saber quién guarda esos datos y para qué.",
      "Un colegio quiere instalar cámaras que deduzcan cómo se siente cada alumno. ¿Qué objeción es más sólida?|Las expresiones varían mucho|Las emociones no dejan señales|Las cámaras miden conocimiento|Deducir lo que alguien siente por su cara tiene una base discutible. Usarlo puede perjudicar a personas concretas.",
      "Un modelo acierta cómo consolar a un amigo en un test. ¿Qué queda sin comprobar?|Cómo trataría a alguien durante meses|Si conoce estrategias de regulación|Si produce respuestas coherentes|El test evalúa respuestas. Saber, poder y soler hacer son cosas distintas."
    ],
    inc: [
      "Sobre el decálogo final|La habilidad garantiza la bondad|El contexto pesa tanto como la persona|Poner nombre a lo que se siente suele ayudar|El noveno punto dice lo contrario: la habilidad no garantiza la bondad."
    ],
    seq: [],
    cls: [
      "Usos y riesgos de los modelos de lenguaje|Uso razonable: ensayar una conversación difícil; redactar preguntas nuevas para una prueba|Riesgo: guardar confidencias sin control; creer que un tono cálido implica interés; juzgar a un candidato por su cara"
    ] }
] }
);

SP.register(window.COURSE);
})({});
