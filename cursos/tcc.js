(function(window){
// SAIMAP Psicología · Tratamientos Cognitivo-Conductuales
// Contenido alineado con el temario SAIMAP «Tratamientos Cognitivo-Conductuales» (v1.0, diciembre de 2026).
// Solo educativo: no es consejo médico, no sirve para diagnosticar ni capacita para tratar.
window.COURSE = {
  id: "tcc",
  title: "Tratamientos Cognitivo-Conductuales",
  short: "TCC",
  area: "Psicopatología, clínica y salud",
  rutas: { grado: { curso: 4 }, pir: { bloque: "Clínica, salud e intervención" } },
  temario: "Tratamientos-Cognitivo-Conductuales_SAIMAP.pdf",
  capitulos: [
    { n: 1, t: "Raíces, modelo y motores del cambio", from: 1, to: 3 },
    { n: 2, t: "Conocer a la persona: relación, evaluación y formulación", from: 4, to: 6 },
    { n: 3, t: "Del papel a la práctica: sesiones, técnicas y cambios que duran", from: 7, to: 11 },
    { n: 4, t: "Con las pruebas en la mano", from: 12, to: 12 },
    { n: 5, t: "Personas adultas: el ánimo, el miedo y la duda", from: 13, to: 15 },
    { n: 6, t: "Cuando quien consulta está creciendo", from: 16, to: 16 }
  ],
  units: []
};

// SAIMAP Psicología · TCC · Unidades 01–04
window.COURSE.units.push(
{ n: 1, t: "De dónde viene la TCC", cap: 1, pir: "alta", mods: [
  { t: "Del laboratorio a la consulta",
    tip: "La primera terapia de conducta aplicó a la clínica los principios del aprendizaje. El condicionamiento clásico se entiende hoy como aprender qué anuncia qué, y el operante, como el efecto de las consecuencias. En el refuerzo la conducta sube y en el castigo baja. «Positivo» es añadir y «negativo», retirar. Mowrer (1947) unió ambas piezas: el miedo se condiciona y la evitación se mantiene por refuerzo negativo.",
    v: [
      "Refuerzo negativo=Se retira algo molesto y la conducta aumenta",
      "Castigo negativo=Se retira algo valioso y la conducta disminuye",
      "Castigo positivo=Aparece algo desagradable tras la conducta y esta disminuye",
      "Extinción=Descenso de una conducta cuando deja de llegar lo que la mantenía",
      "Teoría bifactorial=El miedo se adquiere por vía clásica y la evitación se mantiene por la operante",
      "Estímulo condicionado=Señal al principio neutra que provoca respuesta al anunciar otra importante",
      "Incubación=Idea de Eysenck: exposiciones muy breves podrían aumentar el miedo",
      "Razón variable=Programa en el que cambia el número de respuestas exigido, como en una tragaperras"
    ],
    g: [
      "Según Rescorla (1988), en el condicionamiento clásico se aprende una relación de ___.|predicción|imitación|compensación",
      "En los programas de ___, el refuerzo depende del tiempo transcurrido.|intervalo|razón|extinción",
      "Joseph Wolpe desarrolló su trabajo sobre la inhibición recíproca en ___.|Sudáfrica|Inglaterra|Estados Unidos",
      "Según Mowrer, la evitación se mantiene por ___ negativo.|refuerzo|castigo|contraste",
      "La economía de fichas de los años sesenta se asocia con Ayllon y ___.|Azrin|Shapiro|Rachman"
    ],
    tf: [
      "Mary Cover Jones redujo el miedo de Peter acercándole poco a poco un conejo mientras comía.|V",
      "Watson y Rayner eliminaron el miedo de Albert a la rata blanca antes de terminar su estudio.|F|Provocaron el miedo y nadie se lo quitó. Quien redujo el miedo de un niño, Peter, fue Mary Cover Jones (1924).",
      "Hay fobias en las que no se recuerda ningún trauma, lo que supone un límite para la teoría bifactorial.|V",
      "El refuerzo negativo hace que una conducta disminuya porque retira algo agradable.|F|Eso es castigo negativo. En el refuerzo negativo se retira algo molesto y la conducta aumenta."
    ],
    q: [
      "Rubén sale del supermercado en cuanto nota angustia, se alivia y cada semana se marcha antes. ¿Qué mantiene su huida?|Un refuerzo negativo|Un castigo negativo|Un refuerzo positivo|Al irse desaparece algo molesto, la angustia, y la conducta de huir aumenta.",
      "Una adolescente llega tarde, pierde el rato de consola y empieza a llegar puntual. ¿Qué ha reducido sus retrasos?|Un castigo negativo|Un refuerzo negativo|Una extinción operante|Se retira algo valioso y la conducta de llegar tarde baja: es castigo negativo.",
      "Un vendedor cobra una prima exacta por cada diez contratos firmados. ¿Qué programa de refuerzo es?|Razón fija|Razón variable|Intervalo fijo|Cuenta el número de respuestas, no el tiempo, y ese número es siempre el mismo.",
      "¿Qué autor sostuvo en 1952 que la psicoterapia no superaba a la mejoría espontánea?|Hans Eysenck|Joseph Wolpe|Ogden Lindsley|Las cuentas de Eysenck recibieron muchas críticas, pero su reto obligó a hacer ensayos."
    ],
    inc: [
      "Sobre los programas de refuerzo|La razón variable produce una conducta fácil de extinguir|En los programas de razón cuenta el número de respuestas|Los programas de intervalo pueden ser fijos o variables|La razón variable produce una conducta frecuente y difícil de extinguir, como ocurre con una tragaperras."
    ],
    seq: [
      "La trampa de evitar|Aparece el miedo>Se evita o se huye>Llega un alivio inmediato>El miedo vuelve con más fuerza la próxima vez"
    ],
    cls: [
      "Focos iniciales de la terapia de conducta|Sudáfrica: Joseph Wolpe; inhibición recíproca|Londres: Hans Eysenck; Monte Shapiro; hospital Maudsley|Estados Unidos: B. F. Skinner; Ogden Lindsley; economía de fichas"
    ] },
  { t: "Aprender mirando",
    tip: "Bandura mostró que se aprende mucho observando a otros. Adquirir una conducta no es ejecutarla, y el refuerzo vicario influye en las ganas de ponerla en práctica. La autoeficacia es la creencia de poder realizar una conducta concreta, y su fuente más potente son los logros propios. La expectativa de eficacia dice «puedo hacerlo» y la de resultado, «si lo hago, servirá».",
    v: [
      "Autoeficacia=Creencia de poder llevar a cabo una conducta concreta (Bandura, 1977)",
      "Expectativa de resultado=Creencia de que, si se hace algo, servirá",
      "Refuerzo vicario=Ver que otra persona obtiene una consecuencia favorable",
      "Determinismo recíproco=Persona, conducta y ambiente se influyen mutuamente",
      "Modelo experto=Persona observada que lo hace bien y con soltura (mastery)",
      "Modelo que se las arregla=Persona observada que pasa apuros, los nombra y sigue adelante (coping)",
      "Modelado participante=Primero actúa la terapeuta, luego ambos y al final la persona sola",
      "Retención=Proceso por el que lo observado se guarda en la memoria"
    ],
    g: [
      "La fuente más potente de autoeficacia son los ___.|logros propios|consejos ajenos|modelos expertos",
      "«Tu instructora cree que estás listo» es un ejemplo de persuasión ___.|verbal|vicaria|fisiológica",
      "En los estudios del muñeco Bobo, los niños ___ gestos concretos que habían visto hacer a una persona adulta.|imitaban|evitaban|corregían",
      "El refuerzo vicario influye sobre todo en la ___ de lo ya aprendido.|ejecución|atención|retención",
      "En los miedos suele recomendarse un modelo que ___.|se las arregla|nunca se altera|actúa sin errores"
    ],
    tf: [
      "Una persona puede haber aprendido una conducta por observación y no realizarla nunca.|V",
      "La autoeficacia equivale a una autoestima alta y estable.|F|La autoeficacia se refiere a una conducta concreta. No equivale a la autoestima ni al optimismo.",
      "Creer que un esfuerzo daría fruto, pero no verse capaz de hacerlo, indica una expectativa de eficacia baja.|V",
      "Para reducir un miedo suele preferirse el modelo experto, porque su soltura contagia seguridad.|F|Suele recomendarse el modelo que se las arregla, porque se parece más a quien mira."
    ],
    q: [
      "Elena se ve capaz de reclamar una factura, pero está convencida de que nadie le hará caso. ¿Qué expectativa tiene baja?|La de resultado|La de eficacia|La de autoestima|Cree que puede hacerlo, pero no que vaya a servir. Le falta expectativa de resultado, no de eficacia.",
      "«Mi primo tenía el mismo miedo a nadar y ya se mete en la piscina». ¿Qué fuente de autoeficacia es?|Experiencia vicaria|Persuasión verbal|Logro propio|La confianza procede de ver que alguien parecido lo ha conseguido, no de un éxito propio ni de un mensaje de ánimo.",
      "Una terapeuta acaricia a un perro, después lo hacen juntas y al final la paciente lo hace sola. ¿Qué procedimiento usa?|Modelado participante|Moldeamiento gradual|Refuerzo vicario|En el modelado participante se pasa de observar a hacerlo acompañada y, por último, sola.",
      "¿Qué dos conceptos separó Bandura al estudiar el aprendizaje por observación?|Adquisición y ejecución|Extinción e incubación|Esquema y creencia|Lo aprendido al mirar puede no ponerse en práctica si no se espera nada bueno."
    ],
    inc: [
      "Sobre las fuentes de la autoeficacia|La persuasión verbal es la más potente de todas|El estado fisiológico es una de las cuatro fuentes|La experiencia vicaria consiste en ver a otra persona|Los logros propios son la fuente más potente, por encima de la persuasión verbal."
    ],
    seq: [
      "Procesos del aprendizaje por observación|Atención>Retención>Reproducción motora>Motivación"
    ],
    cls: [
      "Tipo de expectativa|Eficacia: «puedo hacerlo»; «me veo capaz de llamar»|Resultado: «si lo hago, servirá»; «llamar arreglará el problema»"
    ] },
  { t: "El giro cognitivo",
    tip: "Ellis y Beck pusieron el pensamiento en primera línea por caminos distintos. Ellis debate de forma directa un núcleo común de exigencias con su esquema ABCDE. Beck pregunta y comprueba con datos, y busca contenidos distintos en cada trastorno: es el empirismo colaborativo. Los constructivistas van aparte, porque no corrigen el pensamiento frente a una realidad única, sino que estudian cómo se construye el significado.",
    v: [
      "Empirismo colaborativo=Terapeuta y paciente ponen a prueba las ideas juntos (Beck)",
      "Constructos personales=Forma propia de interpretar el mundo, según George Kelly (1955)",
      "TREC=Terapia de Ellis centrada en debatir exigencias y creencias irracionales",
      "Condena global=Valoración total de uno mismo o de los demás, derivada de una exigencia",
      "Inoculación de estrés=Método de Meichenbaum en tres fases, de la conceptualización a la aplicación",
      "BASIC-ID=Perfil de la terapia multimodal de Arnold Lazarus",
      "Solución de problemas=Propuesta de D'Zurilla y Goldfried (1971)",
      "Constructivismo=Enfoque interesado en cómo la persona da significado a lo que vive"
    ],
    g: [
      "En el esquema de Ellis, la letra B corresponde a la ___.|creencia|conducta|consecuencia",
      "Para Ellis, el núcleo del malestar son las ___.|exigencias|pérdidas|imágenes",
      "Beck se había formado en el ___ antes de estudiar el pensamiento en la depresión.|psicoanálisis|conductismo|constructivismo",
      "Vittorio Guidano y Óscar Gonçalves se sitúan entre los autores ___.|constructivistas|conductistas|racionalistas",
      "El manual de la depresión de Beck, con Rush, Shaw y Emery, se publicó en ___.|1979|1963|1955"
    ],
    tf: [
      "Para Beck, cada trastorno tiende a mostrar contenidos de pensamiento distintos.|V",
      "En el modelo de Ellis, el acontecimiento carece de importancia porque solo cuenta la creencia.|F|El acontecimiento no causa la consecuencia de forma directa, pero eso no lo convierte en irrelevante.",
      "Michael Mahoney evolucionó desde el estudio de la cognición y el cambio hacia el constructivismo.|V",
      "Los constructivistas corrigen los pensamientos comparándolos con una realidad objetiva única.|F|No buscan eso. Se interesan por cómo construye la persona el significado de lo que vive."
    ],
    q: [
      "Un terapeuta pregunta: «¿Dónde está escrito que tus hijos tengan que obedecerte siempre?». ¿A qué autor recuerda su estilo?|A Ellis|A Beck|A Kelly|Es un debate directo y filosófico de una exigencia, típico de Ellis. Beck preguntaría por los datos.",
      "Inés suspende un examen, piensa «debo aprobar siempre» y se hunde. En el ABCDE de Ellis, ¿qué es «debo aprobar siempre»?|La B, su creencia|La A, el acontecimiento|La C, su consecuencia|El suspenso es A, la exigencia es B y el hundimiento es C.",
      "¿Quién desarrolló la terapia multimodal?|Arnold Lazarus|Donald Meichenbaum|Michael Mahoney|Lazarus propuso la terapia multimodal, con el perfil BASIC-ID.",
      "¿Qué diferencia a Beck de Ellis?|Comprueba las ideas con datos|Busca un núcleo común de exigencias|Debate de forma directa y filosófica|Beck trabaja con preguntas y comprobación conjunta. Las otras dos opciones describen a Ellis."
    ],
    inc: [
      "Sobre los autores del giro cognitivo|Harry Procter creó la terapia racional emotivo-conductual|George Kelly comparó a la persona con una científica|Donald Meichenbaum desarrolló las autoinstrucciones|La TREC es de Albert Ellis. Harry Procter pertenece al grupo de los constructivistas."
    ],
    seq: [
      "Esquema ABCDE de Ellis|Acontecimiento>Creencia>Consecuencia emocional y conductual>Debate de la creencia>Nuevo efecto o nueva filosofía"
    ],
    cls: [
      "Ellis o Beck|Ellis: debate directo; creencia irracional; núcleo común de exigencias|Beck: empirismo colaborativo; pensamiento automático; contenidos propios de cada trastorno"
    ] },
  { t: "Tres generaciones y un mapa",
    tip: "La primera generación cambia la conducta, la segunda añade el contenido del pensamiento y la tercera trabaja la relación con él, el contexto y la función. No son relevos: conviven, incluso en un mismo tratamiento. La TCC es una familia de tratamientos estructurados, colaborativos, activos y con medidas. No equivale a la terapia cognitiva de Beck ni a pensar en positivo.",
    v: [
      "Primera generación=Cambiar la conducta con los principios del aprendizaje",
      "Segunda generación=Cambiar también el contenido del pensamiento",
      "Tercera generación=Cambiar la relación con el pensamiento y atender al contexto y la función",
      "Steven Hayes=Autor que popularizó en 2004 la expresión «tercera ola»",
      "TCC=Familia de tratamientos estructurados que comprueban con datos si ayudan",
      "Eficacia=Pregunta por si un tratamiento funciona, siempre frente a una comparación",
      "Mecanismo=Pregunta por la razón de que un tratamiento funcione",
      "Terapia cognitiva de Beck=Una de las formas concretas que adopta la familia cognitivo-conductual"
    ],
    g: [
      "La psicoterapia analítica funcional suele incluirse en la ___ generación.|tercera|segunda|primera",
      "La TCC se centra sobre todo en lo que ___ hoy el problema.|mantiene|originó|clasifica",
      "Beck y Ellis se sitúan en la ___ generación.|segunda|primera|tercera",
      "La eficacia de un tratamiento depende siempre de con qué se ___.|compare|combine|explique",
      "La metáfora de las olas engaña porque sugiere que cada una ___ la anterior.|borra|amplía|prueba"
    ],
    tf: [
      "En un mismo tratamiento pueden combinarse actividades programadas, revisión de creencias y toma de distancia de un pensamiento.|V",
      "La tercera generación ha sustituido a las dos anteriores en la práctica clínica.|F|Las tres conviven. La imagen de las olas engaña porque sugiere un relevo que no se ha producido.",
      "Que un tratamiento tenga buena eficacia no significa que se conozca bien su mecanismo.|V",
      "TCC y terapia cognitiva de Beck son dos nombres del mismo tratamiento.|F|La terapia cognitiva de Beck es una de las formas de la TCC, que es una familia más amplia."
    ],
    q: [
      "Tomás ha perdido el empleo y teme no pagar el alquiler. ¿Qué respuesta encaja mejor con la TCC?|«Es un problema real, veamos qué hacer»|«Intenta verlo todo por el lado bueno»|«Lo que te daña es solo tu forma de pensar»|TCC no es pensar en positivo. A veces el pensamiento más ajustado es que hay un problema real que resolver.",
      "¿Qué pone en primer plano la tercera generación?|La relación con el pensamiento|El contenido de las creencias|El origen infantil del conflicto|Atiende a cómo se relaciona la persona con lo que piensa, al contexto y a la función.",
      "Un equipo mide si el cambio en la evitación explica la mejoría. ¿Qué pregunta investiga?|Por qué funciona|Si funciona o no|Qué hacer con este caso|Es la pregunta por el mecanismo, mucho menos clara que la de la eficacia.",
      "¿Qué rasgo es habitual en la TCC?|Revisar los avances con medidas|Dejar sin límite la duración|Practicar solo dentro de la sesión|Usa registros, cuestionarios o conductas observables, tiene un tiempo limitado y se practica también fuera."
    ],
    inc: [
      "Sobre los rasgos de la TCC|Prescinde de la historia de la persona|Las decisiones se explican y se acuerdan|Se practica en la sesión y fuera de ella|Se centra sobre todo en lo que mantiene hoy el problema, pero sin ignorar la historia."
    ],
    seq: [],
    cls: [
      "Generación de la TCC|Primera: Wolpe; Skinner; cambiar la conducta|Segunda: Beck; Ellis; cambiar el contenido del pensamiento|Tercera: aceptación y compromiso; dialéctica conductual; cambiar la relación con el pensamiento"
    ] }
] },
{ n: 2, t: "Cómo se enlazan ideas, emociones y actos", cap: 1, pir: "alta", mods: [
  { t: "Tres niveles de pensamiento",
    tip: "La terapia cognitiva distingue pensamientos automáticos, ligados a una situación, creencias intermedias, con reglas y supuestos del tipo «si… entonces…», y creencias nucleares, globales y absolutas. La tríada cognitiva es la visión negativa de uno mismo, del mundo y del futuro, no «pasado, presente y futuro». Se suele empezar por los pensamientos automáticos, más accesibles y rápidos de cambiar.",
    v: [
      "Pensamiento automático=Idea o imagen rápida, breve y creíble ligada a una situación",
      "Supuesto=Regla condicional del tipo «si… entonces…»",
      "Creencia nuclear=Idea global y absoluta sobre uno mismo, los demás o el mundo",
      "Esquema=Estructura que organiza la información",
      "Tríada cognitiva=Visión negativa de uno mismo, del mundo y del futuro",
      "Especificidad de contenido=Cada trastorno tiende a girar en torno a un tema propio",
      "Productos cognitivos=Lo que se acaba pensando, según Kendall e Ingram",
      "Procesos cognitivos=Cómo se trata la información, según Kendall e Ingram"
    ],
    g: [
      "«Soy incapaz» es un ejemplo de creencia ___.|nuclear|intermedia|condicional",
      "El tema más frecuente en la ansiedad es la ___.|amenaza|pérdida|culpa",
      "En el trastorno obsesivo-compulsivo suele destacar el tema de la ___.|responsabilidad|evaluación social|catástrofe corporal",
      "Los pensamientos automáticos son los más accesibles y suelen cambiar ___ que las creencias profundas.|antes|después|menos",
      "Judith Beck agrupa las creencias nucleares sobre uno mismo en incapacidad, no ser querible y no ___.|valer|poder|confiar"
    ],
    tf: [
      "Los pensamientos automáticos pueden presentarse en forma de imagen.|V",
      "La tríada cognitiva de Beck está formada por el pasado, el presente y el futuro.|F|Está formada por uno mismo, el mundo y el futuro. La otra versión es la trampa clásica de examen.",
      "Muchos textos usan «esquema» y «creencia nuclear» como sinónimos, aunque puede distinguirse estructura y contenido.|V",
      "Según la especificidad de contenido, una persona con depresión no se preocupa por amenazas futuras.|F|Son tendencias, no reglas: una persona con depresión también puede preocuparse por el futuro."
    ],
    q: [
      "Carla piensa: «Si digo que no lo entiendo, creerán que soy tonta». ¿Qué nivel de pensamiento refleja mejor esa regla?|Creencia intermedia|Creencia nuclear|Esquema como estructura|Tiene forma condicional, «si… entonces…», propia de los supuestos y las creencias intermedias.",
      "Ante unas palpitaciones, Darío piensa «me está dando un infarto». ¿De qué problema es típico este contenido?|Del pánico|De la depresión|De la ansiedad social|La catástrofe corporal es el tema frecuente en el pánico.",
      "En la distinción de Kendall e Ingram, ¿a qué corresponde el esquema?|A las estructuras|A los procesos|A los productos|El esquema es estructura. Los procesos son cómo se trata la información y los productos, lo que se acaba pensando.",
      "¿Por dónde suele empezar el trabajo cognitivo?|Por los pensamientos automáticos|Por las creencias nucleares de la infancia|Por los esquemas sobre los demás|Son más accesibles. Las creencias profundas se trabajan si hace falta y cuando ya hay confianza."
    ],
    inc: [
      "Sobre los niveles de pensamiento|Las creencias nucleares se limitan a una situación|Los supuestos tienen una forma condicional|Los pensamientos automáticos a menudo ni se notan|Las creencias nucleares son globales y absolutas. Lo ligado a una situación es el pensamiento automático."
    ],
    seq: [
      "Niveles de pensamiento, del más accesible al más profundo|Pensamientos automáticos>Creencias intermedias>Creencias nucleares"
    ],
    cls: [
      "Nivel de pensamiento|Automático: «se han reído de mí»; «ahora mismo se aburren»|Creencia intermedia: «si pido ayuda, pensarán que no valgo»; «si no destaco, sobro»|Creencia nuclear: «soy incapaz»; «no soy querible»"
    ] },
  { t: "Distorsiones sin abusar",
    tip: "Las distorsiones cognitivas son saltos habituales de un dato a una conclusión que no sostiene. Sobregeneralizar va de un caso a todos, y la abstracción selectiva, de un detalle a toda la escena. En la inferencia arbitraria faltan pruebas, y en la personalización, además, el protagonista es uno mismo. No sirven para diagnosticar, y antes de buscarlas hay que preguntarse si el pensamiento es verdad.",
    v: [
      "Distorsión cognitiva=Salto habitual de un dato a una conclusión que ese dato no sostiene",
      "Sobregeneralización=Pasar de un solo caso a todos los casos",
      "Abstracción selectiva=Un detalle negativo tapa el resto de la escena",
      "Inferencia arbitraria=Conclusión a la que se llega sin pruebas",
      "Personalización=Atribuirse la causa de algo ajeno",
      "Razonamiento emocional=Tomar lo que se siente como prueba de que algo es verdad",
      "Etiquetado=Convertir un acto en una identidad",
      "Pensamiento todo o nada=Valorar las cosas solo en los extremos"
    ],
    g: [
      "Leer la mente es una forma de ___.|inferencia arbitraria|abstracción selectiva|personalización",
      "«Lo del premio fue suerte» es un ejemplo de ___ de lo bueno.|minimización|magnificación|sobregeneralización",
      "El etiquetado y el razonamiento emocional se popularizaron con los libros de David ___.|Burns|Barlow|Bordin",
      "Poner nombre a una distorsión sirve para detenerse y buscar ___.|datos|culpables|diagnósticos",
      "«Soy un fracasado», tras un solo error, es un ejemplo de ___.|etiquetado|personalización|minimización"
    ],
    tf: [
      "Adivinar el futuro se considera una forma de inferencia arbitraria.|V",
      "La presencia de distorsiones cognitivas permite diagnosticar un trastorno emocional.|F|Todo el mundo las comete, así que no sirven para diagnosticar.",
      "Ante una situación de discriminación, el pensamiento doloroso puede ser una descripción exacta de los hechos.|V",
      "La sobregeneralización consiste en fijarse en un detalle negativo e ignorar el resto de la escena.|F|Eso es abstracción selectiva. Sobregeneralizar es pasar de un caso a todos."
    ],
    q: [
      "Tras una cita aburrida, Olga concluye: «Nunca conectaré con nadie». ¿Qué distorsión encaja mejor?|Sobregeneralización|Abstracción selectiva|Razonamiento emocional|Salta de un caso a todos los casos. No se fija en un detalle de la escena.",
      "Un cocinero recibe veinte elogios y una queja por la sal, y piensa que la cena fue un desastre por esa queja. ¿Qué distorsión es?|Abstracción selectiva|Inferencia arbitraria|Personalización|Un solo detalle negativo tapa el resto de la escena.",
      "Dos vecinas discuten en el portal y Raúl piensa: «Será por algo que he hecho yo». ¿Qué distorsión destaca?|Personalización|Etiquetado|Magnificación|Se atribuye algo ajeno sin pruebas, y el protagonista es él.",
      "Fátima cuenta que no le alquilan pisos por su origen y enseña mensajes que lo dicen. ¿Qué conviene hacer primero?|Ayudarla a reclamar y protegerse|Buscar la distorsión de su relato|Debatir su creencia irracional|El pensamiento describe un problema real. Tratarlo como un error añadiría daño."
    ],
    inc: [
      "Sobre el uso de las distorsiones|Nombrar la distorsión basta para aliviar el malestar|Las comete todo el mundo, con trastorno o sin él|En un duelo, el pensamiento doloroso puede ser correcto|Ponerles nombre no basta: la etiqueta sirve para detenerse y buscar datos."
    ],
    seq: [],
    cls: [
      "Distorsión según el salto que se da|De un caso a todos: «un suspenso, nunca aprobaré nada»; «me dejó, siempre me dejarán»|De un detalle a la escena: «uno miró el reloj, la charla aburrió»; «hubo una errata, el informe es malo»|Conclusión sin pruebas: «no ha llamado, está enfadado»; «seguro que piensa mal de mí»"
    ] },
  { t: "Un solo marco para varios trastornos",
    tip: "Beck y Haigh (2014) reunieron la teoría en el modelo cognitivo genérico, que entiende muchos trastornos como la exageración de respuestas normales. Una situación activa un esquema, surge una creencia sesgada, la atención busca lo que encaja y la emoción y la conducta parecen confirmarla. El modelo de cinco áreas lo simplifica y muestra que se puede entrar por varios sitios, no solo por las ideas.",
    v: [
      "Modelo cognitivo genérico=Marco de Beck y Haigh (2014) común a varios trastornos",
      "Continuidad=Idea de que muchos trastornos exageran respuestas normales",
      "Modo=Red de esquemas que se activa en bloque",
      "Vía automática=Procesamiento rápido de la información",
      "Vía reflexiva=Procesamiento más lento y deliberado de la información",
      "Modelo de cinco áreas=Situación, pensamientos, emociones, cuerpo y conducta unidos por flechas",
      "Creencia sesgada=Interpretación parcial que surge al activarse un esquema",
      "Atención sesgada=Tendencia a fijarse en lo que encaja con lo que ya se cree"
    ],
    g: [
      "En el modelo cognitivo genérico, la situación activa primero un ___.|esquema|sesgo|síntoma",
      "El modelo de Beck y Haigh distingue una vía automática y otra ___.|reflexiva|emocional|corporal",
      "En el modelo de cinco áreas, lo más importante son las ___.|flechas|cajas|etiquetas",
      "La pregunta que más se olvida al usar el modelo es ___.|«¿en qué me fijé?»|«¿qué me dije?»|«¿qué pasó?»",
      "Según la idea de ___, el miedo del trastorno exagera un miedo que protege.|continuidad|especificidad|reciprocidad"
    ],
    tf: [
      "El modelo cognitivo empezó por la depresión y se fue extendiendo a la ansiedad, la psicosis o la personalidad.|V",
      "En el modelo de cinco áreas, la intervención debe comenzar por los pensamientos.|F|Se puede entrar por varios sitios. Dormir mejor o recuperar una afición también cambia lo que se piensa.",
      "Cuando se activa un modo, cambian a la vez lo que se piensa, lo que se mira y lo que se hace.|V",
      "Un modo es un pensamiento aislado que aparece en una situación concreta.|F|Es una red de esquemas que se activa en bloque. Lo ligado a una situación es el pensamiento automático."
    ],
    q: [
      "Mientras canta en público, Noa solo mira a un señor que frunce el ceño y acaba convencida de que lo hace mal. ¿Qué pieza del modelo explica ese paso?|La atención sesgada|La vía reflexiva|La situación inicial|La atención se va hacia lo que encaja con la creencia y recoge solo una parte de la escena.",
      "Un hombre cree que ya no importa a sus amigos, deja de llamarlos y al mes está más solo. ¿Qué muestra?|Que la conducta parece confirmar la creencia|Que la creencia era exacta desde el principio|Que la situación no influye en el malestar|Al aislarse, produce la soledad que toma como prueba. El circuito se mantiene solo.",
      "¿Qué ventaja tiene dibujar el circuito junto a la persona?|Que ve un ciclo, no un defecto de carácter|Que descubre el trauma que causó el problema|Que obtiene un diagnóstico más preciso|Dibujarlo juntos muestra un circuito que se mantiene solo.",
      "¿Qué cinco áreas recoge el modelo simplificado?|Situación, pensamientos, emociones, cuerpo y conducta|Situación, esquema, atención, memoria y conducta|Acontecimiento, creencia, consecuencia, debate y efecto|La lista que incluye el debate es el ABCDE de Ellis. El modelo de cinco áreas incluye el cuerpo."
    ],
    inc: [
      "Sobre el modelo cognitivo genérico|Supone que cada trastorno necesita un modelo aparte|Incluye la atención como una de sus piezas|Entiende que tener miedo puede ser protector|Es un marco común para varios trastornos, basado en la continuidad con las respuestas normales."
    ],
    seq: [
      "Cadena de un estudiante que teme exponer en clase|Le toca exponer un trabajo>Piensa «se nota que tiemblo»>Vigila sus manos y la única cara seria>Habla deprisa y no mira a nadie>Concluye que ha ido fatal"
    ],
    cls: [
      "Área del modelo de cinco áreas|Pensamientos: «no les importo»; «se nota que tiemblo»|Cuerpo: pulso acelerado; tensión muscular|Conducta: dejar de llamar; hablar deprisa"
    ] },
  { t: "Qué dicen los datos",
    tip: "Los pensamientos negativos y los sesgos son más frecuentes en depresión y ansiedad, y bajan con el tratamiento. La TCC redujo las creencias disfuncionales frente al control, pero casi igual que otras psicoterapias y que los fármacos (Cristea et al., 2015). El cambio cognitivo acompaña a la mejoría, sin que esté probado que sea su causa ni exclusivo de la TCC. Un buen modelo tiene que poder fallar.",
    v: [
      "Cristea et al. (2015)=Metaanálisis de 26 estudios sobre TCC y creencias disfuncionales",
      "Don et al. (2026)=Datos individuales de 734 personas que comparan TCC y antidepresivos",
      "Lorenzo-Luaces et al. (2015)=Defienden que el cambio cognitivo ayuda, se consiga como se consiga",
      "Refutabilidad=Posibilidad de que una idea se demuestre equivocada",
      "Correlación=Relación entre dos variables que no basta para probar una causa",
      "Interacción=Influencia conjunta de los hechos y de su interpretación",
      "Creencias disfuncionales=Ideas poco útiles que bajan con TCC, otras terapias y fármacos",
      "Lema estoico=Idea de que solo afecta la opinión sobre lo que pasa, falsa como regla general"
    ],
    g: [
      "En Cristea et al. (2015), la TCC redujo las creencias disfuncionales frente al control con una g de ___ al terminar.|0,50|0,17|0,04",
      "En Cristea et al. (2015), la diferencia entre la TCC y otras psicoterapias en las creencias fue ___.|no significativa|grande y estable|muy significativa",
      "El cambio cognitivo ___ a la mejoría, sin que esté probado que sea su causa principal.|acompaña|sustituye|precede siempre",
      "Para ser científico, un modelo tiene que poder ___.|fallar|explicarlo todo|resumirse",
      "El modelo cognitivo habla de una ___ entre los hechos y su interpretación.|interacción|equivalencia|oposición"
    ],
    tf: [
      "Las creencias disfuncionales también disminuyen con otras psicoterapias y con fármacos.|V",
      "Está demostrado que el cambio de creencias es la causa principal de la mejoría en la TCC.|F|El cambio cognitivo acompaña a la mejoría, pero no se ha demostrado que sea su causa principal.",
      "El pensamiento negativo puede ser causa del ánimo bajo, consecuencia o parte del mismo estado.|V",
      "Según el modelo cognitivo, los hechos no dañan por sí mismos, solo daña su interpretación.|F|El modelo habla de interacción. La pobreza, la violencia o una pérdida dañan por sí mismas."
    ],
    q: [
      "Un paciente niega temer el abandono y su terapeuta responde: «Negarlo demuestra cuánto lo temes». ¿Cuál es el problema?|Que ninguna respuesta podría refutarlo|Que confunde esquema con creencia|Que aplica un debate propio de Ellis|Con esa lógica el terapeuta gana siempre, y un modelo que no puede fallar deja de ser científico.",
      "Un estudio mide creencias y ánimo el mismo día y halla que van unidos. ¿Qué puede concluirse?|Que existe una asociación|Que las creencias causan el ánimo bajo|Que el ánimo bajo causa las creencias|Correlación no es causa: la relación puede ir en cualquier dirección o deberse a un mismo estado.",
      "¿Qué halló el metaanálisis de Cristea et al. (2015)?|Un cambio de creencias similar con fármacos|Un cambio de creencias exclusivo de la TCC|Una ausencia de cambio en las creencias|La diferencia entre TCC y fármacos fue de 0,04, no significativa. Frente al control sí hubo efecto.",
      "Se predice que una alumna se calmará al mirar al público y no ocurre. ¿Qué procede?|Revisar la hipótesis planteada|Insistir en que lo niega por miedo|Concluir que no quiere mejorar|Las ideas del modelo tienen que poder fallar. Si la predicción no se cumple, se revisa la idea y no a la persona."
    ],
    inc: [
      "Sobre los datos del modelo cognitivo|Las creencias solo cambian si se debaten directamente|Los sesgos son más frecuentes en depresión y ansiedad|Las creencias bajan de forma parecida con antidepresivos|Que un pensamiento cambie no prueba que haya que atacarlo directamente: también cambia con otros tratamientos."
    ],
    seq: [],
    cls: [
      "Qué apoyan los datos sobre el cambio cognitivo|Apoyado: acompaña a la mejoría; ocurre también con fármacos; es mayor con TCC que en el control|No demostrado: es exclusivo de la TCC; es la causa principal de la mejoría"
    ] }
] },
{ n: 3, t: "Por qué cambia la gente", cap: 1, pir: "alta", mods: [
  { t: "Técnica, proceso y mecanismo",
    tip: "El procedimiento es lo que hace el terapeuta, el proceso es lo que cambia en la persona y el mecanismo explica por qué ese cambio ayuda. El mediador responde a «¿cómo?», y el moderador, a «¿para quién?». Para hablar de mecanismo no basta con que dos cosas mejoren a la vez: el orden temporal es el criterio que más falta. Jacobson et al. (1996) compararon tres grupos con más o menos piezas y hallaron resultados similares.",
    v: [
      "Procedimiento=Lo que hace el terapeuta, por ejemplo una exposición",
      "Proceso=Lo que cambia en la persona, por ejemplo dejar de evitar",
      "Mecanismo=Explicación de por qué un cambio reduce el problema",
      "Mediador=Variable por la que pasa el efecto del tratamiento",
      "Moderador=Variable que cambia para quién o cuándo funciona un tratamiento",
      "Estudio de componentes=Ensayo que añade o quita una pieza del tratamiento",
      "Orden temporal=Criterio por el que el proceso cambia antes que el síntoma",
      "Gradiente=Criterio por el que a más cambio en el proceso, más mejoría"
    ],
    g: [
      "El mediador responde a la pregunta ___.|«¿cómo?»|«¿para quién?»|«¿cuándo?»",
      "Si la gravedad inicial cambia la eficacia de una terapia, la gravedad es un ___.|moderador|mediador|mecanismo",
      "El criterio de Kazdin que más falta en los estudios de psicoterapia es ___.|el orden temporal|la plausibilidad|la asociación",
      "Jacobson et al. (1996) repartieron a 150 personas con ___ en tres grupos.|depresión|pánico|insomnio",
      "Los estudios de componentes suelen ser demasiado ___ para detectar diferencias modestas.|pequeños|largos|específicos"
    ],
    tf: [
      "En el ensayo de Jacobson et al. (1996) sobre depresión, quienes solo recibieron activación cambiaron su forma de pensar tanto como los otros grupos.|V",
      "Si un ensayo pequeño no encuentra diferencias entre dos tratamientos, queda probado que son iguales.|F|«No encontramos diferencias» no es «son iguales»: puede faltar tamaño para detectar diferencias modestas.",
      "Medir solo al principio y al final impide saber qué cambió primero.|V",
      "Un moderador es la variable a través de la cual la terapia produce su efecto.|F|Esa es la definición de mediador. El moderador cambia para quién o cuándo funciona."
    ],
    q: [
      "Una terapia reduce la rumiación y esa reducción mejora después el sueño. ¿Qué papel tiene la rumiación?|Mediador|Moderador|Procedimiento|El efecto de la terapia pasa por ella. Un moderador cambiaría para quién funciona.",
      "En el tratamiento del miedo a las alturas, ¿cuál es el procedimiento?|Subir a un mirador varias veces|Dejar de evitar los sitios altos|Aprender que la altura es segura|El procedimiento es lo que se hace, dejar de evitar es el proceso y aprender seguridad, un posible mecanismo.",
      "¿Qué diseño usaron Jacobson et al. (1996)?|Cada grupo sumaba piezas al anterior|Cada grupo recibía un fármaco distinto|Cada grupo tenía un diagnóstico diferente|Es un estudio de componentes: se añadían piezas del tratamiento y los tres grupos mejoraron de forma parecida.",
      "Un equipo aumenta a propósito un proceso y comprueba si cambia el resultado. ¿Qué criterio de Kazdin (2007) pone a prueba?|El experimento|El gradiente|La especificidad|Manipular el proceso y ver si cambia el resultado es el criterio de experimento."
    ],
    inc: [
      "Sobre los criterios para hablar de mecanismo|Basta con que proceso y síntoma mejoren a la vez|El proceso debe cambiar antes que el síntoma|La explicación debe encajar con lo que ya se sabe|La asociación es solo uno de los criterios. Hacen falta también orden temporal, especificidad o experimento, entre otros."
    ],
    seq: [
      "Del tratamiento al resultado|Procedimiento, lo que hace el terapeuta>Proceso, lo que cambia en la persona>Mecanismo, por qué ese cambio ayuda>Resultado, menos problema"
    ],
    cls: [
      "Mediador o moderador|Mediador: responde a «¿cómo?»; está en el camino del efecto; la evitación baja y por eso mejora el ánimo|Moderador: responde a «¿para quién?»; queda fuera del camino del efecto; la terapia ayuda más a cierta edad"
    ] },
  { t: "Lo que sabemos de los mediadores",
    tip: "Que una técnica esté en un paquete eficaz no la hace eficaz. En la TCC por internet para la depresión, la activación conductual se asoció con menos síntomas y la relajación, con más (Furukawa et al., 2021). La adherencia y la competencia del terapeuta apenas se asociaron con el resultado, en parte porque en los ensayos casi todos están formados. Se sabe mejor que la TCC funciona que por qué funciona.",
    v: [
      "Metaanálisis de componentes=Análisis en red que estima lo que aporta cada ingrediente de un tratamiento",
      "Adherencia=Grado en que el terapeuta sigue fielmente el manual",
      "Competencia=Grado en que el terapeuta aplica bien el tratamiento",
      "PHQ-9=Cuestionario de depresión usado para comparar componentes por internet",
      "Furukawa et al. (2021)=Analizaron 76 ensayos de TCC por internet para la depresión",
      "Webb et al. (2010)=Hallaron una relación casi nula entre destreza del terapeuta y resultado",
      "Longmore y Worrell (2007)=Vieron poco beneficio en añadir trabajo cognitivo a lo conductual",
      "Hofmann (2008)=Defendió que los datos sí apoyan la mediación cognitiva"
    ],
    g: [
      "En la TCC por internet para la depresión, la ___ se asoció con más síntomas.|relajación|activación|psicoeducación",
      "En la TCC por internet, la ___ se asoció con 1,83 puntos menos en el PHQ-9.|activación conductual|relajación muscular|reestructuración cognitiva",
      "Seguir fielmente el manual se llama ___.|adherencia|competencia|alianza",
      "En adultos con depresión, usar más preguntas ___ de lo habitual se asoció con una bajada mayor del inventario de Beck en la sesión siguiente.|socráticas|cerradas|históricas",
      "Los mensajes de ánimo en la TCC por internet reducían los ___.|abandonos|síntomas físicos|costes"
    ],
    tf: [
      "Un paquete de tratamiento puede ayudar a pesar de uno de sus ingredientes.|V",
      "La correlación casi nula entre competencia y resultado demuestra que da igual hacerlo mal.|F|En los ensayos casi todos los terapeutas están formados y supervisados, así que hay poca diferencia que medir.",
      "Lorenzo-Luaces et al. (2015) sostienen que el cambio cognitivo ayuda, se logre discutiendo ideas o actuando.|V",
      "Lo que aporta cada componente con personal no especialista vale igual para terapeutas con años de formación.|F|Papola et al. (2026) estudiaron a personal sin formación especializada, y no hay que trasladarlo sin más."
    ],
    q: [
      "Un programa por internet para la depresión reduce síntomas e incluye relajación. ¿Qué puede afirmarse de la relajación?|Que su utilidad debe probarse aparte|Que funciona, al estar en el programa|Que explica la mayor parte del efecto|Estar en un paquete eficaz no hace eficaz a una técnica. Aquí la relajación se asoció con más síntomas.",
      "¿Qué autores vieron poco beneficio en añadir trabajo cognitivo a lo conductual?|Longmore y Worrell|Hofmann y Hayes|Segal y Teasdale|Longmore y Worrell (2007) abrieron el debate, y Hofmann (2008) respondió a favor de la mediación cognitiva.",
      "Una paciente pregunta por qué funciona la terapia. ¿Qué respuesta es más honesta?|«Ayuda a mucha gente, veremos si a ti»|«Funciona porque corrige tus esquemas»|«Nadie sabe si sirve para algo»|Se sabe mejor que la TCC funciona que por qué. Conviene decirlo y comprobar si ayuda a esa persona.",
      "¿Qué hallaron Webb et al. (2010) sobre la adherencia y la competencia?|Apenas se asociaban con el resultado|Predecían la mayor parte del resultado|Se asociaban con más abandonos|Las correlaciones fueron de 0,02 y 0,07, ninguna significativa."
    ],
    inc: [
      "Sobre los ingredientes de la TCC|La reestructuración siempre suma, la aplique quien la aplique|La activación conductual es útil en la depresión|El apoyo social sumaba con personal no especialista|Con personal no especialista, la relajación restaba y, con menos claridad, también la reestructuración."
    ],
    seq: [],
    cls: [
      "Efecto de cada componente|Sumaba: activación conductual por internet; apoyo social con personal no especialista; manejo de problemas con personal no especialista|Restaba: relajación por internet; relajación con personal no especialista"
    ] },
  { t: "La tercera generación",
    tip: "Estas terapias parten de que a veces el problema no es el pensamiento, sino la lucha contra él. La ACT busca flexibilidad psicológica con seis procesos. La MBCT es un grupo de ocho sesiones para prevenir recaídas, no para el episodio agudo. La TDC de Linehan tiene cuatro módulos, y la versión adolescente añade el sendero del medio. En general, sus efectos son similares a los de la TCC.",
    v: [
      "Flexibilidad psicológica=Meta de la ACT: actuar según valores con malestar incluido",
      "MBCT=Grupo de ocho sesiones para prevenir recaídas en depresión recurrente",
      "Sendero del medio=Módulo de la TDC para adolescentes, dirigido también a la familia",
      "FAP=Terapia de Kohlenberg y Tsai que usa lo que ocurre en la propia sesión",
      "CBASP=Terapia de McCullough para la depresión crónica",
      "Terapia metacognitiva=Propuesta de Wells para cambiar las creencias sobre pensar",
      "Terapia de esquemas=Propuesta integradora de Young sobre patrones tempranos",
      "Marsha Linehan=Autora de la terapia dialéctica conductual"
    ],
    g: [
      "La terapia centrada en la compasión, dirigida a la autocrítica y la vergüenza, es de ___.|Gilbert|Wells|Young",
      "La MBCT se diseñó para prevenir ___ en personas con depresión recurrente.|recaídas|ingresos|duelos",
      "La TDC equilibra aceptación y ___.|cambio|rechazo|control",
      "La versión de la TDC para adolescentes es de Miller y ___.|Rathus|Rollnick|Tsai",
      "En el primer gran ensayo, la MBCT benefició a quienes habían tenido ___ episodios o más.|tres|dos|cinco"
    ],
    tf: [
      "La ACT busca vivir según lo que importa, no eliminar pensamientos.|V",
      "La MBCT nació como tratamiento de elección para el episodio depresivo agudo.|F|Se diseñó para prevenir recaídas en depresión recurrente, no para tratar el episodio agudo.",
      "La TDC incluye un equipo de consulta para los propios terapeutas.|V",
      "En ansiedad generalizada, la tercera generación supera a la TCC entre los 3 y los 12 meses.|F|Empatan al terminar, pero solo la TCC conserva ventaja entre los 3 y los 12 meses (Papola et al., 2024)."
    ],
    q: [
      "Ante «soy un desastre», una terapeuta dice: «Fíjate en que tienes ese pensamiento. ¿Qué harías hoy si te importara ser buen padre?». ¿Qué terapia usa?|Aceptación y compromiso|Terapia metacognitiva|Terapia cognitiva de Beck|Combina defusión y valores. La metacognitiva preguntaría para qué sirve darle vueltas, y Beck, por los datos.",
      "Un terapeuta pregunta: «¿Para qué te sirve darle vueltas? ¿Y si lo dejaras estar?». ¿Con qué autor encaja?|Con Wells|Con Hayes|Con Linehan|La terapia metacognitiva de Wells trabaja las creencias sobre pensar.",
      "¿Cuál de estos es un módulo de la TDC para personas adultas?|Tolerancia al malestar|Sendero del medio|Acción comprometida|El sendero del medio es de la versión adolescente, y la acción comprometida, un proceso de la ACT.",
      "Según Öst (2014), ¿cómo quedó la ACT frente a la TCC?|Sin diferencia significativa|Con clara ventaja para la ACT|Con clara ventaja para la TCC|La diferencia fue de 0,16, no significativa. El efecto global de la ACT en 60 ensayos fue de 0,42."
    ],
    inc: [
      "Sobre los procesos de la ACT|La reestructuración es uno de sus seis procesos|La defusión es uno de sus seis procesos|El yo como contexto es uno de sus seis procesos|Los seis son aceptación, defusión, contacto con el presente, yo como contexto, valores y acción comprometida."
    ],
    seq: [],
    cls: [
      "ACT o TDC|Procesos de la ACT: defusión; valores; yo como contexto; acción comprometida|Módulos de la TDC: tolerancia al malestar; regulación emocional; eficacia interpersonal"
    ] },
  { t: "Elegir por procesos",
    tip: "La terapia basada en procesos (Hofmann y Hayes, 2019) no pregunta qué protocolo va con cada diagnóstico, sino qué procesos hay que mover en esta persona y en su contexto. Muchos son transdiagnósticos, como la evitación o la rumiación. Aún es un programa de investigación, sin pruebas claras de que supere a los protocolos. Lo prudente es partir del tratamiento mejor respaldado y medir proceso y síntoma.",
    v: [
      "Terapia basada en procesos=Propuesta de Hofmann y Hayes (2019) centrada en lo que hay que mover en cada persona",
      "Proceso transdiagnóstico=Pauta presente en varios trastornos a la vez",
      "Sensibilidad a la ansiedad=Miedo a las propias sensaciones de ansiedad",
      "Evitación emocional=Constructo de Barlow: apartarse de lo que se siente",
      "David Barlow=Autor que destaca el neuroticismo en los trastornos emocionales",
      "Gordon Paul (1967)=Preguntó qué tratamiento, por quién, para quién y en qué circunstancias",
      "Intolerancia a la incertidumbre=Dificultad para soportar no saber qué va a pasar",
      "Protocolo por diagnóstico=Tratamiento manualizado pensado para un trastorno concreto"
    ],
    g: [
      "Hofmann y ___ propusieron la terapia basada en procesos.|Hayes|Barlow|Kazdin",
      "El miedo a las propias sensaciones de ansiedad se llama ___ a la ansiedad.|sensibilidad|intolerancia|reactividad",
      "La terapia basada en procesos es todavía un ___.|programa de investigación|tratamiento de elección|manual por diagnóstico",
      "Conviene medir el proceso y también ___.|el síntoma|la personalidad|el diagnóstico",
      "Un proceso presente en muchos trastornos a la vez se llama ___.|transdiagnóstico|transteórico|específico"
    ],
    tf: [
      "La rumiación y el sueño alterado son procesos que aparecen en muchos diagnósticos.|V",
      "Está probado que elegir por procesos supera a los protocolos conocidos.|F|No hay pruebas claras de ello. Es una propuesta razonable, pero aún es un programa de investigación.",
      "Un riesgo del enfoque por procesos es usar la adaptación como excusa para mezclar técnicas sin criterio.|V",
      "La sensibilidad a la ansiedad es la tendencia a ponerse nervioso con facilidad ante cualquier problema.|F|Es el miedo a las propias sensaciones de ansiedad, uno de los constructos que destaca Barlow."
    ],
    q: [
      "Julia revisa cada correo diez veces, no duerme si algo queda pendiente y evita reuniones sin orden del día. ¿Qué proceso común parece mantenerlo?|La intolerancia a la incertidumbre|La falta de fuentes de refuerzo|La sensibilidad a la ansiedad|En las tres situaciones busca certeza o se retira. Trabajar esa pauta puede ser más económico que tres protocolos.",
      "A Víctor le asusta notar el corazón acelerado, porque cree que es peligroso. ¿Qué constructo de Barlow lo describe mejor?|Sensibilidad a la ansiedad|Neuroticismo elevado|Evitación emocional|Teme las propias sensaciones de ansiedad, no una situación externa.",
      "¿Cuál es el primer paso prudente al trabajar por procesos?|Partir del tratamiento mejor respaldado|Combinar técnicas de varias escuelas|Prescindir del problema principal|Primero, el tratamiento con mejor respaldo para el problema principal. Después se adapta al proceso que lo mantiene.",
      "¿Qué pregunta plantea la terapia basada en procesos?|Qué hay que mover en esta persona|Qué protocolo va con cada trastorno|Qué trauma originó el problema|Se pregunta por los procesos de esta persona, con sus metas y en su contexto."
    ],
    inc: [
      "Sobre los constructos que destaca Barlow|Incluyen los constructos personales de Kelly|Incluyen el neuroticismo en los trastornos emocionales|Incluyen la evitación emocional como proceso común|Barlow insiste en neuroticismo, evitación emocional y sensibilidad a la ansiedad."
    ],
    seq: [
      "Uso prudente del enfoque por procesos|Partir del tratamiento con mejor respaldo>Preguntar qué proceso mantiene el problema en esta persona>Elegir las piezas que actúan sobre él>Medir el proceso y el síntoma>Cambiar de plan si ninguno se mueve"
    ],
    cls: [] }
] },
{ n: 4, t: "Una alianza para trabajar", cap: 2, pir: "alta", mods: [
  { t: "Metas, tareas y vínculo",
    tip: "Para Bordin (1979), la alianza reúne acuerdo en las metas, acuerdo en las tareas y vínculo, así que no equivale a caerse bien. Su correlación con el resultado, de 0,278, no significa el 27,8 %: al elevarla al cuadrado queda en menos del 8 % de la variación. Es una asociación consistente y modesta, y va en los dos sentidos. Relación y técnica no se pueden restar ni sumar, y hacen falta ambas.",
    v: [
      "Alianza terapéutica=Acuerdo en metas, acuerdo en tareas y vínculo (Bordin, 1979)",
      "Acuerdo en las metas=Paciente y terapeuta quieren llegar al mismo sitio",
      "Acuerdo en las tareas=Se entiende por qué se hace algo para llegar al objetivo",
      "Vínculo=Confianza y respeto entre paciente y terapeuta",
      "Flückiger et al. (2018)=Metaanálisis de 295 estudios sobre la alianza y el resultado",
      "Varianza asociada=Correlación elevada al cuadrado, algo menos del 8 % en la alianza",
      "Cohesión=Elemento de la relación demostrablemente eficaz en los grupos",
      "Norcross y Lambert (2018)=Reunieron metaanálisis sobre los elementos eficaces de la relación"
    ],
    g: [
      "La definición de la alianza en tres componentes es de Edward ___.|Bordin|Safran|Lambert",
      "Para saber qué parte de la variación se asocia con la alianza hay que ___ la correlación.|elevar al cuadrado|multiplicar por cien|dividir entre dos",
      "La relación entre alianza y resultado es consistente y ___.|modesta|muy fuerte|casi nula",
      "La alianza se estudia sobre todo con ___.|correlaciones|ensayos|experimentos",
      "En las terapias por internet, la correlación entre alianza y resultado fue ___ que en general.|casi igual|mucho menor|mucho mayor"
    ],
    tf: [
      "Puede haber buena alianza con una terapeuta que un día incomoda.|V",
      "Una correlación de 0,278 indica que la alianza explica casi el 28 % del resultado.|F|Hay que elevarla al cuadrado: se asocia con algo menos del 8 % de la variación del resultado.",
      "Mejorar ayuda a confiar en quien trata, así que la influencia va en los dos sentidos.|V",
      "Está probado que la relación importa más que la técnica.|F|Se miden de forma distinta, con correlaciones y con ensayos. No se pueden restar ni sumar."
    ],
    q: [
      "Mateo confía en su terapeuta y entiende los ejercicios, pero él quiere volver a conducir y ella trabaja su timidez. ¿Qué falla en la alianza?|El acuerdo en las metas|El acuerdo en las tareas|El vínculo entre ambos|Hay confianza y comprende las tareas, pero no quieren llegar al mismo sitio.",
      "Sonia y su psicólogo se ríen mucho en sesión, pero ninguno sabría decir qué objetivo persiguen. ¿Qué puede decirse?|Hay vínculo, pero la alianza es incompleta|Hay una alianza sólida, porque hay simpatía|Hay una ruptura por confrontación|La alianza no es caerse bien: faltan las metas acordadas.",
      "¿Qué elemento consideraron demostrablemente eficaz Norcross y Lambert (2018)?|La empatía|El humor|La autoridad|La lista incluye también la alianza, la colaboración, la cohesión, la consideración positiva y la opinión del paciente.",
      "¿Por qué no se puede afirmar que toda la asociación entre alianza y resultado sea causal?|Porque mejorar también refuerza la alianza|Porque la correlación hallada es negativa|Porque solo se ha estudiado por internet|La influencia va en los dos sentidos, y cuánto hay de causal sigue en debate."
    ],
    inc: [
      "Sobre la alianza terapéutica|Se reduce al afecto entre paciente y terapeuta|Se asocia con el resultado también por internet|Incluye el acuerdo sobre las tareas de la terapia|Reducir la alianza al vínculo es una trampa típica: incluye también acuerdo en metas y en tareas."
    ],
    seq: [],
    cls: [
      "Componente de la alianza|Metas: «los dos queremos que vuelvas a clase»; mismo objetivo|Tareas: «entiendo para qué sirve el registro»; sentido de cada ejercicio|Vínculo: confianza; respeto"
    ] },
  { t: "Trabajar en equipo",
    tip: "En el empirismo colaborativo, el terapeuta sabe de tratamientos y la persona, de su vida. Se apoya en empatía, preguntas abiertas, resúmenes y en explicar el porqué de cada tarea. Ante la ambivalencia, la entrevista motivacional de Miller y Rollnick no convence, sino que ayuda a que la persona exprese sus propias razones. Conviene adaptarse a cada caso preguntando, sin dar nada por supuesto.",
    v: [
      "Empirismo colaborativo=Investigar juntos, con los datos de la vida de la persona",
      "Entrevista motivacional=Estilo que ayuda a expresar razones propias para cambiar",
      "Ambivalencia=Querer y no querer cambiar al mismo tiempo",
      "Miller y Rollnick=Autores de la entrevista motivacional",
      "Carl Rogers=Puso en primer plano la calidez y la autenticidad",
      "Empatía=Entender y mostrar que se ha entendido",
      "Pregunta abierta=«¿Cómo fue?», en lugar de «¿fue mal?»",
      "Resumen breve=«A ver si lo he entendido…», para comprobar lo que se ha escuchado"
    ],
    g: [
      "La entrevista motivacional es útil sobre todo ante la ___.|ambivalencia|crisis aguda|disociación",
      "Antes de proponer una tarea conviene explicar su ___.|porqué|autoría|historia",
      "La regla para adaptarse a cada persona es preguntar sin ___.|dar por supuesto|tomar notas|hacer resúmenes",
      "En algunas familias, las metas son más ___ que individuales.|colectivas|racionales|estables",
      "Según Tryon et al. (2018), la colaboración y el acuerdo en las metas se asocian con ___ resultados.|mejores|peores|idénticos"
    ],
    tf: [
      "En el empirismo colaborativo, ni el saber del terapeuta ni el de la persona bastan por separado.|V",
      "La entrevista motivacional consiste en convencer a la persona con buenos argumentos.|F|No consiste en convencer, sino en ayudar a que diga en voz alta sus propias razones.",
      "Si alguien no hace los registros, lo primero es preguntar qué se lo impide.|V",
      "Adaptarse culturalmente significa tomar la cultura como explicación principal del problema.|F|No hay que ignorar la cultura ni convertirla en la explicación de todo. La regla es preguntar."
    ],
    q: [
      "Lucas quiere dejar de beber y a la vez no quiere. ¿Qué intervención encaja con la entrevista motivacional?|«¿Qué te gustaría que cambiara en un año?»|«Estos son los riesgos de seguir bebiendo»|«Tienes que dejarlo cuanto antes»|Se trata de que la persona exprese sus propias razones, no de sermonear sobre los riesgos.",
      "Una paciente no trae los registros. Al preguntarle, cuenta que en casa alguien lee sus cuadernos. ¿Qué conviene hacer?|Acordar otro formato privado|Interpretarlo como resistencia|Insistir en el cuaderno de papel|El obstáculo es práctico, no de motivación. Pueden acordarse, por ejemplo, notas de voz que luego se borran.",
      "¿Qué frase presenta mejor una exposición, según el trabajo en equipo?|«Evitar te ayudó, ¿probamos algo distinto?»|«Exponerte es lo que funciona, hazlo ya»|«Si no te expones, nunca vas a mejorar»|Reconoce lo que la persona ha hecho para apañarse, propone y la deja decidir.",
      "¿Cuál es una pregunta abierta?|«¿Cómo te sentiste al llegar?»|«Te sentiste mal al llegar, ¿verdad?»|«¿Fue peor que la última vez?»|Las otras dos se responden con un sí o un no. La abierta deja que la persona lo cuente a su manera."
    ],
    inc: [
      "Sobre la adaptación a cada persona|El precio y el horario quedan fuera de los ajustes|Los ejemplos deben encajar con la vida de quien consulta|Los materiales pueden cambiarse si hay dislexia|También conviene ajustar los horarios, el formato y el precio, además del lenguaje, las metas y los materiales."
    ],
    seq: [],
    cls: [
      "Estilo del terapeuta|Colaborador: «¿te parece que probemos?»; preguntas abiertas; explicar el porqué|Impositivo: «tienes que exponerte»; sermón sobre los riesgos; llamar «resistencia» a no hacer la tarea"
    ] },
  { t: "Pedir opinión y reparar",
    tip: "El seguimiento sistemático pasa medidas breves en cada sesión y, sobre todo, decide con ellas. Su efecto añadido es pequeño, pero cuesta poco. Las rupturas pueden ser de retirada, más fáciles de pasar por alto, o de confrontación. Para repararlas, primero se nombra y se escucha, y solo después se propone un cambio. Reparar se asocia con mejores resultados, pero no está claro que entrenar en ello los cambie.",
    v: [
      "Seguimiento sistemático=Medir en cada sesión y decidir con el resultado",
      "Ruptura=Tensión o quiebra en la colaboración entre paciente y terapeuta",
      "Retirada=La persona se calla, cambia de tema o cumple sin ganas",
      "Confrontación=La persona se queja, se enfada o cuestiona el tratamiento",
      "Safran y Muran=Autores que describen dos formas de tensión en la alianza",
      "de Jong et al. (2021)=58 estudios con un efecto añadido pequeño de medir en cada sesión",
      "Eubanks et al. (2018)=Estudiaron la reparación de rupturas y el entrenamiento en ella",
      "Asumir la parte propia=Paso en que el terapeuta reconoce su contribución sin defenderse"
    ],
    g: [
      "Un «sí, vale» repetido puede ser una ruptura por ___.|retirada|confrontación|abandono",
      "El efecto añadido del seguimiento sistemático fue ___ en 58 estudios.|pequeño|grande|nulo",
      "Si no hay mejoría, hay que cambiar algo: medir sin ___ no sirve.|decidir|archivar|repetir",
      "Las rupturas por retirada y por confrontación las describieron Safran y ___.|Muran|Rollnick|Lambert",
      "Ante una tensión, primero se nombra y se ___, y después se propone un cambio.|escucha|justifica|deriva"
    ],
    tf: [
      "Conviene preguntar de rutina qué no ha encajado en la sesión, no solo cuando se sospecha un problema.|V",
      "Los programas para entrenar a terapeutas en reparar rupturas mejoran claramente los resultados.|F|No mostraron un efecto claro. Lo que se asocia con mejores resultados es reparar las rupturas.",
      "Los terapeutas no siempre perciben que algo va mal en la relación.|V",
      "Quejarse abiertamente del tratamiento es una ruptura por retirada.|F|Es confrontación. En la retirada, la persona se calla, cambia de tema o cumple sin ganas."
    ],
    q: [
      "Tras una tarea que no hizo, Adrián contesta con monosílabos y cambia de tema. ¿Qué ocurre probablemente?|Una ruptura por retirada|Una ruptura por confrontación|Un efecto negativo grave|Se aparta sin protestar. En la confrontación se quejaría o cuestionaría el tratamiento.",
      "Una paciente dice: «Esto no me sirve, no me entiendes». ¿Cuál es la mejor respuesta inicial?|«Gracias por decírmelo, ¿cómo lo viviste?»|«La tarea era buena, te explico por qué»|«Probemos entonces otra tarea hoy mismo»|Primero se escucha y se asume la parte propia. Defenderse o correr a otra tarea impide escuchar.",
      "Los cuestionarios de cada sesión muestran que Pilar no mejora. ¿Qué hace que medir sea útil?|Cambiar algo del plan|Guardarlos en la historia|Pasarlos con más frecuencia|Si no hay mejoría, hay que cambiar algo. Medir sin decidir no sirve.",
      "¿Qué hallaron Eubanks et al. (2018)?|Que reparar se asocia con mejor resultado|Que entrenar en reparar reduce el abandono|Que las rupturas anulan la mejoría|Reparar se asoció con mejores resultados, pero el entrenamiento en reparación no mostró un efecto claro."
    ],
    inc: [
      "Sobre el seguimiento sistemático|Los resultados se archivan sin comentarlos|Se usa una medida de síntomas y otra de alianza|Se asoció con algo menos de abandono|Las medidas se miran con la persona, no se archivan, y sirven para tomar decisiones."
    ],
    seq: [
      "Pasos para reparar una ruptura|Notar la tensión>Nombrarla sin culpar>Escuchar cómo lo vivió la persona>Asumir la parte propia>Acordar un cambio"
    ],
    cls: [
      "Tipo de ruptura|Retirada: callarse; cambiar de tema; cumplir sin ganas|Confrontación: quejarse; enfadarse; cuestionar el tratamiento"
    ] },
  { t: "Abandono y efectos adversos",
    tip: "Casi una de cada cinco personas deja la terapia, y hablar pronto de la duración, dar opciones y resolver barreras prácticas puede ayudar. La terapia también puede hacer daño. El acontecimiento adverso ocurre durante el tratamiento, sea cual sea su causa, el efecto negativo lo causa una terapia bien aplicada y la mala praxis viene de una actuación incorrecta. En depresión, el deterioro fue menor con psicoterapia que en los controles.",
    v: [
      "Acontecimiento adverso=Suceso negativo durante el tratamiento, sea cual sea su causa",
      "Efecto negativo=Daño causado por una terapia bien aplicada",
      "Mala praxis=Daño debido a una actuación incorrecta",
      "Consentimiento informado=Conversación sobre el tratamiento, y no solo una firma",
      "Confidencialidad=Deber de guardar lo hablado, con excepciones que se explican al principio",
      "Competencia profesional=Tratar lo que se sabe tratar y derivar lo demás",
      "Relaciones múltiples=Ser a la vez terapeuta y amiga, jefa o clienta de la misma persona",
      "Swift y Greenberg (2012)=Hallaron un abandono del 19,7 % en 669 estudios"
    ],
    g: [
      "En 669 estudios, abandonó la terapia cerca del ___ de las personas.|20 %|5 %|45 %",
      "En depresión, el deterioro fue del 5 % con psicoterapia y del 12–13 % en los grupos ___.|de control|con fármacos|por internet",
      "Cuando el daño lo causa una terapia bien aplicada se habla de ___.|efecto negativo|mala praxis|deterioro natural",
      "Las excepciones a la confidencialidad deben explicarse al ___.|principio|final|darse el alta",
      "Las cifras de abandono cambian mucho según qué se ___ como abandono.|cuente|repare|evite"
    ],
    tf: [
      "Avisar a la persona de que algunas semanas pueden removerla le da permiso para contar si está peor.|V",
      "Todo acontecimiento adverso durante una terapia está causado por ella.|F|Es algo malo que ocurre durante el tratamiento, sea cual sea su causa. Para atribuirlo hay que registrarlo y valorarlo.",
      "Muchos estudios no registran los acontecimientos adversos.|V",
      "La psicoterapia no puede hacer daño: como mucho, no sirve de nada.|F|Es un mito. Puede causar dependencia o un malestar que persiste, aunque en depresión proteja en promedio del deterioro."
    ],
    q: [
      "Durante su terapia, a Lorena la ingresan por una apendicitis. ¿Cómo se clasifica?|Como acontecimiento adverso|Como efecto negativo de la terapia|Como mala praxis profesional|Ocurre durante el tratamiento, sin que este lo cause.",
      "Tras una terapia correcta, Gonzalo siente que no puede decidir nada sin consultar a su terapeuta. ¿Qué describe?|Un efecto negativo|Una mala praxis|Una ruptura de la alianza|La dependencia puede ser un daño causado por una terapia bien aplicada.",
      "Un psicólogo comenta en una cena el caso de una paciente, con su nombre. ¿Qué es?|Mala praxis|Efecto negativo|Acontecimiento inevitable|Romper la confidencialidad sin motivo es una actuación incorrecta.",
      "Una paciente falta a dos sesiones. ¿Qué conviene hacer para prevenir el abandono?|Llamarla sin reproches|Esperar a que vuelva sola|Recordarle su falta de interés|Conviene llamar si alguien falta y resolver barreras prácticas como el horario, el transporte o los cuidados."
    ],
    inc: [
      "Sobre los límites éticos|El consentimiento informado se limita a la firma|El contacto físico exige sentido clínico y permiso|El riesgo grave es una excepción a la confidencialidad|El consentimiento informado es una conversación y no solo una firma."
    ],
    seq: [],
    cls: [
      "Tipo de daño en terapia|Acontecimiento adverso: un ingreso por otra enfermedad; un accidente de tráfico ajeno a la terapia|Efecto negativo: dependencia del terapeuta; malestar que persiste tras una terapia correcta|Mala praxis: romper la confidencialidad sin motivo; tratar aquello para lo que no se está formado"
    ] }
] }
);

// SAIMAP Psicología · TCC · Unidades 05–08
window.COURSE.units.push(
{ n: 5, t: "Evaluar antes de intervenir", cap: 2, pir: "alta", mods: [
  { t: "Una entrevista con guion",
    tip: "Evaluar sirve para describir, decidir si se puede ayudar, formular, elegir tratamiento, medir el cambio y vigilar el riesgo. La evaluación conductual es el conjunto de métodos y datos, y el análisis funcional, la explicación de qué mantiene la conducta. La entrevista baja de lo general a un ejemplo reciente y concreto. El riesgo se pregunta siempre, con palabras claras: hacerlo no da ideas.",
    v: [
      "Evaluación conductual=Conjunto de métodos y datos con los que se describe el problema",
      "Análisis funcional=Explicación de qué relaciones mantienen una conducta",
      "Pregunta de oro=Pedir que cuente la última vez que le pasó, como si fuera una película",
      "Entrevista estructurada=Formato, como la SCID-5, que aumenta el acuerdo sobre el diagnóstico",
      "Exploración del riesgo=Preguntar siempre por suicidio, autolesiones, violencia y maltrato",
      "Teléfono 024=Servicio que atiende en España la conducta suicida",
      "Teléfono 112=Servicio que atiende en España las emergencias",
      "Valoración médica=Se pide si el cuadro sugiere tiroides, arritmia o efecto de un fármaco"
    ],
    g: [
      "La evaluación conductual ___ el análisis funcional, pero no es lo mismo que él.|alimenta|sustituye|contradice",
      "La ADIS-5 es un ejemplo de entrevista ___.|estructurada|motivacional|no directiva",
      "La entrevista empieza ancha, busca un ejemplo concreto y termina en una ___ que se puede medir.|hipótesis|etiqueta|interpretación",
      "Si al evaluar aparece riesgo de suicidio, la prioridad pasa a ser ___.|la seguridad|la línea base|el diagnóstico",
      "Las entrevistas estructuradas aumentan el acuerdo entre profesionales sobre el ___.|diagnóstico|pronóstico|mantenimiento"
    ],
    tf: [
      "Evaluación conductual y análisis funcional son dos nombres del mismo procedimiento.|F|La primera reúne métodos y datos. El segundo explica con ellos qué relaciones mantienen la conducta.",
      "Preguntar de forma directa y respetuosa por el suicidio no provoca ideas suicidas y a menudo alivia.|V",
      "Una SCID-5 bien aplicada hace innecesaria la formulación del caso.|F|Dice qué nombre tiene el problema, no qué lo mantiene en esa persona.",
      "La entrevista debe recorrer también los recursos, los apoyos y las aficiones de la persona.|V"
    ],
    q: [
      "Marina dice en la primera cita: «Discuto con todo el mundo». ¿Qué respuesta de su psicólogo concreta mejor el problema?|Cuéntame la última discusión, paso a paso|¿Por qué crees que eres una persona tan conflictiva?|¿Desde cuándo dirías que tienes mal carácter con los demás?|Pedir la última vez permite obtener una situación, una conducta y una posible función.",
      "Un hombre consulta por palpitaciones, temblor y pérdida de peso, y tiene antecedentes de tiroides. ¿Qué conviene hacer?|Pedir una valoración médica|Iniciar ya la exposición a sensaciones|Confirmar un trastorno de pánico con un cuestionario|Un problema de tiroides puede parecer ansiedad. Se descarta antes de dar el cuadro por psicológico.",
      "¿Qué aporta sobre todo una entrevista como la ADIS-5?|Más acuerdo diagnóstico entre profesionales|Una explicación de lo que mantiene el problema|Una medida continua del cambio entre sesiones|Aumenta el acuerdo sobre el diagnóstico, pero no sustituye a la formulación.",
      "En una primera entrevista, Iván dice que «ya nada merece la pena». ¿Qué conviene hacer?|Preguntarle con claridad si ha pensado en suicidarse|Esperar a que saque él mismo el tema para no darle ideas|Preguntar solo a su familia para evitar que se sienta juzgado|El riesgo se pregunta siempre y con palabras claras. Hacerlo no mete la idea en la cabeza."
    ],
    inc: [
      "Sobre la entrevista de evaluación|Preguntar por el riesgo puede esperar si no hay un motivo claro|Interesa saber qué ocurre antes y qué ocurre después del problema|Conviene explorar la salud, la medicación y el consumo de sustancias|El riesgo se pregunta siempre: ideas de suicidio, autolesiones, violencia y maltrato."
    ],
    seq: [
      "De lo general a lo comprobable en la entrevista|Queja general, como «estoy fatal»>Ejemplo concreto de la última vez>Hipótesis que se puede medir"
    ],
    cls: [
      "¿Qué se está describiendo?|Evaluación conductual: conjunto de métodos; recogida de datos|Análisis funcional: explicación de lo que mantiene la conducta; relación entre conducta y consecuencias"
    ] },
  { t: "Observar y registrar",
    tip: "Una conducta está operacionalizada si dos observadores contarían lo mismo. Se puede medir su frecuencia, duración, intensidad o latencia, y muestrear por eventos, por tiempo o por intervalos. La observación tiene dos problemas: la reactividad y el desacuerdo entre observadores, que se comprueba con kappa. El autorregistro es a la vez medida e intervención leve.",
    v: [
      "Operacionalizar=Definir una conducta de modo que dos personas cuenten lo mismo",
      "Latencia=Tiempo que tarda en empezar una conducta",
      "Muestreo de eventos=Se apunta la conducta cada vez que ocurre",
      "Muestreo de tiempo=Se mira si hay conducta en momentos fijados de antemano",
      "Muestreo de intervalos=Se marca en cada tramo si la conducta ha aparecido",
      "Reactividad=Cambio de la conducta por saberse observado",
      "Kappa=Índice de acuerdo entre observadores que descuenta el azar",
      "Autorregistro=Anotaciones de la propia persona, que miden e influyen a la vez"
    ],
    g: [
      "Si un niño tarda una hora en ponerse a estudiar, la medida que interesa es la ___.|latencia|frecuencia|intensidad",
      "Comprobar hasta qué distancia se acerca alguien a una paloma es observar en un entorno ___.|artificial|natural|ecológico",
      "La evaluación ecológica momentánea reduce sobre todo el sesgo de ___.|memoria|anclaje|confirmación",
      "Dividir la clase en tramos de un minuto y marcar en cuáles hubo gritos es un muestreo de ___.|intervalos|eventos|latencias",
      "El índice kappa descuenta el acuerdo debido al ___.|azar|sesgo|observador"
    ],
    tf: [
      "El autorregistro es una medida y también una intervención leve.|V",
      "«Es agresivo con los demás» es una definición operativa si la usan dos observadores expertos.|F|Es una etiqueta. «Grita o empuja a un compañero» sí permite que dos personas cuenten lo mismo.",
      "Un registro funciona mejor si se rellena con calma al final de la semana.|F|Funciona mejor en el momento, con pocos datos y si luego se usa en la sesión.",
      "Preguntar varias veces al día con el móvil puede cansar y plantea dudas de privacidad.|V"
    ],
    q: [
      "Una maestra anota cuántos minutos seguidos llora Leo cada vez que se separa de su madre. ¿Qué parámetro mide?|La duración|La latencia|La frecuencia|La duración es cuánto dura la conducta una vez iniciada. La latencia es cuánto tarda en empezar.",
      "Un psicólogo mira cada diez minutos en punto si un alumno está sentado. ¿Qué muestreo utiliza?|De tiempo|De eventos|De intervalos|Mira en momentos fijados. En el de intervalos se marca si apareció a lo largo de cada tramo.",
      "Al empezar a apuntar los cigarrillos, Rosa fuma algo menos sin que nadie se lo pida. ¿Qué fenómeno ilustra?|La reactividad del autorregistro|La operacionalización de la conducta|El desacuerdo entre observadores|Registrar una conducta suele cambiarla un poco: el autorregistro mide e influye.",
      "Dos observadoras coinciden mucho, pero la conducta aparece casi siempre y podrían acertar por azar. ¿Qué conviene calcular?|El índice kappa|El cambio fiable|La latencia media|Kappa indica el acuerdo entre observadores una vez descontado el debido al azar."
    ],
    inc: [
      "Sobre los autorregistros|Cuantos más datos pidan, mejor se cumplen|La persona debe saber para qué sirven|Se abandonan si nadie los mira en la sesión|Un buen registro pide pocos datos, se rellena en el momento y se usa en la sesión siguiente."
    ],
    seq: [],
    cls: [
      "Tipo de muestreo|Eventos: anotar cada rabieta que ocurre; apuntar cada cigarrillo|Tiempo: mirar a las 10.00 y a las 10.30 en punto; comprobar qué hace en momentos fijados|Intervalos: marcar en qué tramos de cinco minutos hubo gritos; dividir la clase en tramos"
    ] },
  { t: "Cuestionarios y pensamientos",
    tip: "Los cuestionarios ahorran tiempo y permiten comparar, pero el punto de corte criba, no diagnostica, y la suma esconde diferencias: Fried y Nesse (2015) hallaron 1.030 perfiles en 3.703 pacientes con depresión. Para evaluar pensamientos se pregunta sin sugerir la respuesta. Hay cambio clínicamente significativo si la mejoría supera el error de medida y la persona sale del rango clínico (Jacobson y Truax, 1991).",
    v: [
      "PHQ-9=Cuestionario breve de síntomas de depresión",
      "Y-BOCS=Instrumento para obsesiones y compulsiones",
      "PCL-5=Instrumento para síntomas de estrés postraumático",
      "ISI=Instrumento que mide el insomnio",
      "Punto de corte=Puntuación que sirve para cribar, no para diagnosticar",
      "Cambio fiable=Mejoría mayor que el error de medida del cuestionario",
      "Cambio clínicamente significativo=Mejoría que supera el error de medida y saca del rango clínico",
      "Pensar en voz alta=Decir lo que pasa por la cabeza mientras se hace una tarea"
    ],
    g: [
      "La ansiedad social se mide de forma específica con el instrumento ___.|LSAS|PSWQ|DAS",
      "Fried y Nesse (2015) encontraron 1.030 perfiles distintos de síntomas en 3.703 pacientes con ___.|depresión|insomnio|ansiedad social",
      "El perfil de síntomas más frecuente en el estudio de Fried y Nesse solo lo tenía el ___ de los pacientes.|1,8 %|18 %|50 %",
      "Un punto de corte sirve para ___.|cribar|diagnosticar|formular",
      "El ATQ y la DAS se usan para evaluar ___.|pensamientos y actitudes|preocupación e insomnio|obsesiones y compulsiones"
    ],
    tf: [
      "Dos personas con la misma puntuación en un cuestionario de depresión pueden tener síntomas muy distintos.|V",
      "Bajar dos puntos en un cuestionario demuestra que la persona ha mejorado.|F|Puede ser ruido: hay cambio fiable si se supera el error de medida del cuestionario.",
      "«¿Qué pensamiento irracional tuviste?» es una buena pregunta porque no sugiere la respuesta.|F|Da por hecho que hubo un pensamiento y que era irracional. Mejor: «¿Qué se te pasó por la cabeza?».",
      "Que la persona no recuerde ningún pensamiento también es un dato para la evaluación.|V"
    ],
    q: [
      "Elena supera el punto de corte de un cuestionario de depresión. ¿Qué conclusión es correcta?|Conviene evaluarla con más detalle|Cumple criterios de un trastorno depresivo|Necesita empezar ya un tratamiento intensivo|El punto de corte sirve para cribar. El diagnóstico exige más información.",
      "La mejoría de Samuel supera el error de medida, pero su puntuación sigue en el rango clínico. Según Jacobson y Truax, hay…|un cambio fiable, aunque no clínicamente significativo|un cambio clínicamente significativo, aunque no fiable|un cambio que es a la vez fiable y clínicamente significativo|Falta la segunda condición: salir del rango clínico y acercarse a la población general.",
      "Justo después de una exposición oral, se pide a Claudia que apunte todo lo que se le pasó por la cabeza. ¿Qué técnica es?|Lista de pensamientos|Pensar en voz alta|Flecha descendente|La lista se hace justo después de la situación. Pensar en voz alta se hace durante la tarea.",
      "¿Qué cuestionario se elegiría para medir la preocupación?|PSWQ|PHQ-9|Y-BOCS|El PSWQ evalúa la preocupación. El PHQ-9 mide depresión y la Y-BOCS, obsesiones y compulsiones."
    ],
    inc: [
      "Sobre el uso de cuestionarios|La puntuación total hace innecesario mirar los ítems|Conviene usar la versión adaptada y baremos españoles si existen|Permiten ahorrar tiempo y comparar resultados|La suma esconde diferencias entre personas, así que hay que mirar los ítems."
    ],
    seq: [],
    cls: [
      "Qué mide cada instrumento|Depresión: BDI-II; PHQ-9|Ansiedad: GAD-7; BAI|Preocupación e incertidumbre: PSWQ; IUS"
    ] },
  { t: "El cuerpo y el seguimiento",
    tip: "Lang (1968) propuso que la ansiedad se expresa en tres sistemas, cognitivo, motor y fisiológico, que a menudo no van juntos. Las unidades subjetivas de Wolpe miden el malestar de 0 a 100. Sin línea base no se sabe si algo ha cambiado, salvo que haya riesgo, que no espera. El ABAB no sirve cuando el cambio no se puede retirar o retirarlo no es ético: ahí conviene la línea base múltiple.",
    v: [
      "Sistema cognitivo=Canal de la ansiedad que recoge lo que digo y pienso",
      "Sistema motor=Canal de la ansiedad que recoge lo que hago",
      "Sistema fisiológico=Canal de la ansiedad que recoge lo que ocurre en el cuerpo",
      "USA o SUDS=Malestar subjetivo puntuado de 0 a 100, creación de Wolpe",
      "Línea base=Medida tomada antes de intervenir",
      "Diseño AB=Medida previa y tratamiento, sin descartar otras causas del cambio",
      "Línea base múltiple=Se trata una conducta, situación o persona cada vez",
      "Criterio cambiante=Diseño en que la meta sube por escalones"
    ],
    g: [
      "La propuesta de los tres sistemas de respuesta de la ansiedad es de Peter ___.|Lang|Wolpe|Jacobson",
      "Seguir asustado y aun así entrar en el ascensor muestra que los sistemas de respuesta pueden ir ___.|por separado|siempre unidos|en el mismo orden",
      "El diseño ___ no permite descartar que el cambio se deba a otra causa.|AB|ABAB|de línea base múltiple",
      "El diseño de ___ exige que la conducta pueda graduarse.|criterio cambiante|línea base múltiple|retirada y reversión",
      "Si tras cuatro a seis sesiones no hay ningún cambio, conviene revisar la ___.|formulación|motivación|línea base"
    ],
    tf: [
      "El ABAB es el diseño más adecuado para evaluar si alguien aprende a nadar.|F|Lo aprendido no se puede retirar. En esos casos es mejor la línea base múltiple.",
      "Con riesgo grave no se espera a completar una línea base para intervenir.|V",
      "En la consulta corriente, las medidas fisiológicas son necesarias para comprobar la mejoría.|F|Casi nunca hacen falta. Son útiles en investigación y en algunos tratamientos.",
      "Decir «estoy tranquila» con el pulso a 130 es un ejemplo de que los sistemas de respuesta pueden no coincidir.|V"
    ],
    q: [
      "Se quiere evaluar un programa que enseña a un adolescente a pedir ayuda en tres situaciones distintas. ¿Qué diseño encaja mejor?|Línea base múltiple por situaciones|ABAB con retirada del entrenamiento|AB con una única medida previa|Una habilidad aprendida no se retira. Entrenar una situación cada vez permite ver si el cambio sigue al tratamiento.",
      "Un plan para dejar de fumar fija un máximo de 15 cigarrillos, luego de 10 y luego de 5. ¿Qué diseño de caso único es?|Criterio cambiante|Línea base múltiple|ABAB con retirada|La meta avanza por escalones, y la conducta puede graduarse.",
      "Teresa dice que se sintió serena al hablar en público, pero evitó mirar a la sala y se fue antes de terminar. ¿Qué sistemas discrepan?|El cognitivo y el motor|El motor y el fisiológico|El cognitivo y el fisiológico|Lo que dice (cognitivo) no concuerda con lo que hace (motor). No hay datos de su cuerpo.",
      "¿Qué mide la escala de 0 a 100 creada por Wolpe?|El malestar subjetivo|La activación fisiológica|La probabilidad de evitar|Las unidades subjetivas de ansiedad recogen cuánto malestar nota la persona."
    ],
    inc: [
      "Sobre los diseños de caso único|El diseño AB demuestra que el tratamiento causó el cambio|El ABAB no es adecuado si retirar la mejora no es ético|La línea base múltiple suele requerir más tiempo|El AB no descarta que la persona cambiara por otra causa."
    ],
    seq: [
      "Fases de un diseño ABAB|Primera línea base>Primer tratamiento>Retirada del tratamiento>Nueva aplicación del tratamiento"
    ],
    cls: [
      "Los tres sistemas de Lang|Cognitivo: pensar que saldrá mal; decir que se tiene miedo|Motor: evitar el ascensor; salir corriendo|Fisiológico: pulso acelerado; aumento de la conductancia de la piel"
    ] }
] },
{ n: 6, t: "Formular el caso", cap: 2, pir: "alta", mods: [
  { t: "Qué función cumple",
    tip: "El análisis funcional pregunta qué se consigue con una conducta. En el A-B-C conductual la B es la conducta, mientras que en el ABC de Ellis es la creencia. El SORKC de Kanfer añade el organismo y la contingencia. Función no es forma: conductas iguales pueden servir para cosas distintas, y conductas opuestas, para la misma.",
    v: [
      "Antecedente=Lo que ocurre justo antes de la conducta",
      "Consecuencia=Lo que ocurre justo después de la conducta",
      "Organismo=Cansancio, enfermedad e historia de aprendizaje, en el modelo SORKC",
      "Contingencia=Relación entre conducta y consecuencia: si llega siempre, a veces, pronto o tarde",
      "Función=Lo que se consigue con una conducta, más allá de su forma",
      "Operación motivadora=Condición que cambia el valor de una consecuencia en un momento dado",
      "Frederick Kanfer=Autor que desarrolló el modelo SORKC",
      "Nock y Prinstein=Propusieron un modelo de la autolesión con cuatro funciones"
    ],
    g: [
      "En el A-B-C conductual, la letra B corresponde a la ___.|conducta|creencia|contingencia",
      "En el SORKC, que el alivio llegue siempre y al instante describe la ___.|contingencia|respuesta|operación motivadora",
      "Que la atención de un vecino valga más tras un fin de semana en soledad se debe a una ___.|operación motivadora|creencia intermedia|consecuencia tardía",
      "El modelo de Nock y Prinstein combina refuerzo automático o ___ con refuerzo positivo o negativo.|social|verbal|tardío",
      "Dar un portazo y quedarse mudo pueden compartir la misma ___.|función|forma|topografía"
    ],
    tf: [
      "Cuatro gritos con la misma forma pueden necesitar cuatro intervenciones distintas.|V",
      "En el A-B-C conductual, la C es la consecuencia emocional de una creencia.|F|Eso es el ABC de Ellis. En el conductual, la C es lo que ocurre justo después de la conducta.",
      "En el modelo de Nock y Prinstein, la autolesión tiene siempre la función de llamar la atención.|F|Tiene cuatro funciones posibles, según el refuerzo sea automático o social y positivo o negativo.",
      "Muchos problemas se mantienen porque la consecuencia buena es inmediata y la mala llega tarde.|V"
    ],
    q: [
      "Cada vez que le piden ordenar su cuarto, Adrián protesta, y su padre acaba ordenándolo. ¿Qué función cumple probablemente la protesta?|Librarse de la tarea|Conseguir un objeto deseado|Obtener la atención de su padre|La consecuencia inmediata es que ya no tiene que ordenar: la protesta se mantiene por escape.",
      "Una persona se autolesiona para que cese una emoción insoportable. En el modelo de Nock y Prinstein, ¿qué refuerzo la mantiene?|Automático negativo|Automático positivo|Social negativo|Es interno, por eso automático, y retira algo desagradable, por eso negativo. Necesita ayuda profesional.",
      "¿Qué elementos añade el SORKC al A-B-C conductual?|Organismo y contingencia|Creencia y consecuencia emocional|Predisponentes y factores protectores|Kanfer añadió la O de organismo y la K de contingencia.",
      "Bea come más pasteles cuando llega a casa sin haber comido en todo el día. En el análisis funcional, la privación de comida actúa como…|operación motivadora|consecuencia inmediata|refuerzo negativo|El hambre cambia el valor de la comida como consecuencia en ese momento."
    ],
    inc: [
      "Sobre el análisis funcional|Dos conductas con distinta forma tienen distinta función|Pregunta qué consigue la persona con lo que hace|Distingue las consecuencias inmediatas de las que llegan tarde|Función no es forma: un portazo y un silencio pueden servir ambos para cortar una discusión."
    ],
    seq: [
      "Orden de las letras del SORKC|Estímulo>Organismo>Respuesta>Contingencia>Consecuencia"
    ],
    cls: [
      "Dos modelos con la misma sigla|A-B-C conductual: la B es la conducta; la C es lo que ocurre justo después|ABC de Ellis: la B es la creencia; la C es la consecuencia emocional"
    ] },
  { t: "Las piezas de una formulación",
    tip: "El análisis funcional mira una conducta y la formulación mira a la persona. Persons une problemas, mecanismos, precipitantes y orígenes. Las cinco P distinguen problema presente, predisponentes, precipitantes, perpetuadores y protectores. Casi siempre se empieza por lo que mantiene el problema. Formular no es diagnosticar con más palabras.",
    v: [
      "Formulación=Reúne los problemas de una persona y propone qué los mantiene para orientar la terapia",
      "Predisponentes=Factores que aumentaban la vulnerabilidad antes del problema",
      "Precipitantes=Factores que desencadenaron el problema",
      "Perpetuadores=Factores que mantienen hoy el problema",
      "Protectores=Factores que ayudan a la persona o frenan el problema",
      "Problema presente=Lo que ocurre hoy, una de las cinco P",
      "Jacqueline Persons=Une lista de problemas, mecanismos, precipitantes y orígenes",
      "Diagnóstico=Nombre que se da a un conjunto de síntomas"
    ],
    g: [
      "El análisis funcional mira una conducta, y la formulación mira a la ___.|persona|etiqueta|técnica",
      "Para Persons, la formulación puede hacerse de un síntoma, de un trastorno o del ___ completo.|caso|modelo|protocolo",
      "Una depresión del padre se anota normalmente como factor ___.|predisponente|precipitante|perpetuador",
      "Una hermana cercana en la que apoyarse es un factor ___.|protector|precipitante|perpetuador",
      "Una buena formulación cabe en una página y usa un lenguaje ___.|llano|técnico|diagnóstico"
    ],
    tf: [
      "Dos personas con el mismo diagnóstico pueden tener formulaciones opuestas.|V",
      "El precipitante es el factor que mantiene hoy el problema.|F|El precipitante lo desencadenó. Lo que lo mantiene hoy es el perpetuador.",
      "Tratar el origen del problema es imprescindible para que la mejoría sea real.|F|El origen ayuda a entender, pero no siempre se puede cambiar ni hace falta.",
      "Una buena formulación recoge también las fortalezas y lo que no encaja.|V"
    ],
    q: [
      "Un ERE desencadenó la ansiedad de Gonzalo. Ahora evita abrir el correo y su miedo sigue. Evitar el correo es un factor…|perpetuador|precipitante|predisponente|El ERE fue el precipitante. La evitación mantiene hoy el problema y es la prioridad para tratar.",
      "¿Qué cuatro elementos une Persons en una formulación?|Problemas, mecanismos, precipitantes y orígenes|Estímulo, organismo, respuesta y consecuencia|Situación, pensamiento, emoción y resultado|Los segundos son letras del SORKC y los terceros, columnas de un registro de pensamientos.",
      "¿Qué diferencia mejor la formulación del diagnóstico?|Explica qué mantiene el problema|Enumera con más detalle los síntomas|Usa criterios acordados entre profesionales|El diagnóstico pone nombre. La formulación propone qué mantiene el problema en esta persona.",
      "Inés, siempre muy exigente, enfermó tras una mudanza y ahora duerme de día. ¿Qué dato es el predisponente?|Su exigencia de siempre|La mudanza reciente|El sueño durante el día|La exigencia ya aumentaba la vulnerabilidad. La mudanza precipitó y el sueño diurno perpetúa."
    ],
    inc: [
      "Sobre una buena formulación|Se centra solo en los déficits de la persona|Tiene flechas que relacionan los datos|Debe poder entenderla la persona|Incluye también fortalezas y contexto, no solo déficits."
    ],
    seq: [],
    cls: [
      "Clasifica según las cinco P (persona con depresión)|Predisponentes: depresión de un progenitor; exigencia alta desde siempre|Precipitantes: cambio de trabajo reciente; mudanza el mismo mes|Perpetuadores: dejar de quedar con gente; dormir de día"
    ] },
  { t: "Hipótesis que se ponen a prueba",
    tip: "Una formulación es una hipótesis: sirve si predice algo y puede fallar. Se prueba con registros, experimentos, cuestionarios, otras personas y la evolución. Confirmación, anclaje y disponibilidad son sesgos de quien evalúa, y el antídoto es escribir una explicación alternativa. Clark y Beck relacionan muchos fracasos con una conceptualización equivocada o incompleta.",
    v: [
      "Hipótesis útil=La que predice algo concreto y puede fallar",
      "Sesgo de confirmación=Buscar solo los datos que apoyan la primera idea",
      "Sesgo de anclaje=Quedarse pegado al primer diagnóstico recibido",
      "Sesgo de disponibilidad=Ver en todos el último caso que nos impresionó",
      "Explicación alternativa=Antídoto de los sesgos, anotado junto al dato que la apoyaría",
      "Clark y Beck=Vinculan muchos fracasos a una conceptualización equivocada o incompleta",
      "Compartir como borrador=Enseñar la formulación y preguntar qué falta y qué no encaja",
      "Ciclo de trabajo=Datos, hipótesis, prueba y corrección, vuelta a empezar"
    ],
    g: [
      "Una formulación es útil porque predice algo y puede ___.|fallar|repetirse|interpretarse",
      "Mantener el diagnóstico que venía en el informe de derivación pese a los datos nuevos es un sesgo de ___.|anclaje|disponibilidad|memoria",
      "Clark y Beck relacionaron muchos fracasos terapéuticos con una mala ___.|conceptualización|motivación|adherencia",
      "Para contrastar la hipótesis con lo que cuenta otra persona hace falta ___.|permiso|un diagnóstico|una línea base",
      "La formulación se comparte con la persona como un ___.|borrador|informe cerrado|diagnóstico firme"
    ],
    tf: [
      "«En el fondo, teme el abandono» es una hipótesis útil porque explica muchas conductas a la vez.|F|No se puede comprobar. Una hipótesis útil predice algo concreto que puede no cumplirse.",
      "Escribir una explicación alternativa ayuda a compensar los sesgos de quien evalúa.|V",
      "Recibir la propia formulación puede doler, y por eso conviene empezar por lo que ya funciona.|V",
      "El sesgo de disponibilidad consiste en buscar solo datos que apoyan la primera idea.|F|Eso es confirmación. La disponibilidad es ver en todos el último caso que nos impresionó."
    ],
    q: [
      "Tras atender un caso impactante de trastorno bipolar, una psicóloga cree verlo en sus tres pacientes siguientes. ¿Qué sesgo muestra?|Disponibilidad|Confirmación|Anclaje|Ve en todos el último caso que la impresionó.",
      "¿Cuál de estas hipótesis sobre Raúl, que evita las reuniones, es más útil para trabajar?|Si habla una vez por reunión, su miedo a la próxima bajará|Su silencio refleja una inseguridad que viene de lejos|En realidad no quiere asumir responsabilidades en su empresa|Predice algo concreto que puede no cumplirse. Las otras dos no se pueden comprobar.",
      "El tratamiento de Pilar lleva semanas atascado. Según lo que señalaron Clark y Beck, ¿qué conviene revisar primero?|La conceptualización del caso|El grado de motivación de Pilar|La fidelidad de Pilar a las tareas|Antes de atribuirlo a la persona, conviene volver a la formulación: puede ser errónea o incompleta.",
      "Al ver su formulación, Dani dice que falta un dato de su infancia. ¿Qué debe hacer su terapeuta?|Incorporarlo y revisar la hipótesis|Anotarlo aparte para no alterar el plan|Recordarle que importa lo que mantiene el problema|La formulación es un borrador compartido, y los datos nuevos pueden cambiarla."
    ],
    inc: [
      "Sobre las hipótesis clínicas|Un resultado que no encaja debe descartarse como ruido|Un cuestionario repetido puede servir para probarlas|Deben indicar qué pasaría si fueran ciertas|El resultado obliga a confirmar o corregir la hipótesis, también cuando no encaja."
    ],
    seq: [
      "Ciclo de trabajo con hipótesis|Reunir datos>Proponer una hipótesis>Ponerla a prueba>Confirmarla o corregirla"
    ],
    cls: [
      "Sesgos de quien evalúa|Confirmación: preguntar solo por lo que apoya la primera idea; pasar por alto un dato contrario|Anclaje: no soltar el diagnóstico del informe de derivación; dar por buena la primera etiqueta|Disponibilidad: ver en todos el último caso impactante"
    ] },
  { t: "¿Mejora el resultado?",
    tip: "La formulación se considera una competencia básica, pero no se ha demostrado bien que mejore los resultados. Personalizar frente a estandarizar da una ventaja pequeña (d de 0,22, o 0,14 con menos riesgo de sesgo). En problemas de conducta, el análisis funcional previo sí da una ventaja grande. Lo razonable es empezar por el tratamiento con mejor respaldo y usar la formulación para adaptarlo.",
    v: [
      "Easden y Kazantzis (2018)=24 estudios sin evidencia suficiente de que formular mejore la eficacia",
      "Easden y Fletcher (2020)=Competencia al formular asociada a la mejoría en 28 adultos",
      "Nye et al. (2023)=Ventaja pequeña de personalizar frente a estandarizar, en 17 estudios",
      "Hurl et al. (2016)=Ventaja grande del análisis funcional previo en problemas de conducta",
      "Tracy Eells (2025)=Revisión reciente sobre formulación de casos en psicoterapia",
      "Formulación estándar=La que ya incluyen los protocolos y encaja con mucha gente",
      "Adaptar el tratamiento=Ajustar ejemplos, orden, ritmo y obstáculos según la formulación",
      "Tratamiento con mejor respaldo=Punto de partida razonable para el problema principal"
    ],
    g: [
      "En Nye et al. (2023), la ventaja de personalizar frente a estandarizar fue ___.|pequeña|grande|nula",
      "En problemas de conducta, partir de un análisis funcional superó a no hacerlo con un efecto de ___.|0,85|0,22|0,14",
      "En Nye et al. (2023), al dejar fuera los estudios con alto riesgo de sesgo, la ventaja de personalizar ___.|bajó a 0,14|subió a 0,85|se mantuvo en 0,22",
      "La formulación resulta especialmente útil cuando el tratamiento ___.|se atasca|es breve|funciona bien",
      "El estudio de Easden y Fletcher (2020) no se puede generalizar porque incluyó solo ___ personas.|28|230|2.800"
    ],
    tf: [
      "Está demostrado que individualizar la TCC con una formulación aumenta claramente su eficacia.|F|La evidencia es insuficiente, y la ventaja media de personalizar frente a estandarizar es pequeña.",
      "Los protocolos ya incluyen una formulación estándar, lo que puede explicar que individualizar añada poco.|V",
      "En problemas de conducta, el análisis funcional previo se asoció con una ventaja grande frente a no hacerlo.|V",
      "Una buena formulación permite sustituir un tratamiento eficaz por una intuición propia.|F|Sirve para adaptar el tratamiento con mejor respaldo, no para abandonarlo."
    ],
    q: [
      "Óscar tiene un trastorno de pánico y un divorcio reciente. ¿Cómo se usa bien la formulación?|Adaptar la exposición a su momento vital|Cambiar la exposición por un trabajo sobre el divorcio|Aplicar el protocolo sin modificar ningún elemento|Se parte del tratamiento con respaldo y la formulación ajusta el ritmo, el orden y los ejemplos.",
      "¿Qué concluyeron Easden y Kazantzis (2018) sobre la formulación en TCC?|Que falta evidencia de que mejore la eficacia|Que duplica el efecto de los protocolos estándar|Que empeora los resultados si es individualizada|Revisaron 24 estudios y no hallaron evidencia suficiente para afirmar que mejora la eficacia.",
      "¿Qué limita sobre todo las conclusiones de Easden y Fletcher (2020)?|El tamaño de su muestra|La falta de medidas entre sesiones|La ausencia de asociación con la mejoría|La competencia al formular se asoció con la mejoría, pero solo participaron 28 personas.",
      "¿En qué campo es más clara la ventaja de partir de un análisis funcional?|Los problemas de conducta|La depresión en adultos|El miedo a volar|En 19 estudios, partir de un análisis funcional superó a no hacerlo con un efecto de 0,85."
    ],
    inc: [
      "Sobre el valor de la formulación|Su efecto medio es grande en todos los problemas|Casi todos los manuales la consideran una competencia básica|Es útil cuando hay varios problemas a la vez|La ventaja media de personalizar es pequeña. La grande se halló en problemas de conducta."
    ],
    seq: [],
    cls: [
      "¿A qué estudio pertenece cada dato?|Easden y Kazantzis (2018): 24 estudios sobre formulación en TCC; evidencia insuficiente de que mejore la eficacia|Nye et al. (2023): personalizar frente a estandarizar; efecto de 0,22|Hurl et al. (2016): análisis funcional previo en problemas de conducta; efecto de 0,85"
    ] }
] },
{ n: 7, t: "El plan y la sesión", cap: 3, pir: "alta", mods: [
  { t: "Objetivos que se pueden medir",
    tip: "Rosen y Proctor (1981) distinguieron objetivos últimos, lo que la persona quiere lograr, e instrumentales, los pasos para llegar. Un buen objetivo describe una conducta observable, dice dónde, cuánto y cuándo, va en positivo y depende sobre todo de la persona. «Dejar de sentir ansiedad» no es viable. Con varios problemas, la seguridad va primero.",
    v: [
      "Objetivo último=Lo que la persona quiere lograr en su vida",
      "Objetivo instrumental=Paso que debe cambiar para llegar a la meta final",
      "Rosen y Proctor (1981)=Distinguieron las metas finales de los pasos para alcanzarlas",
      "GAS=Escala de −2 a +2 para medir metas personales",
      "Puntuación 0 en GAS=Resultado esperado al fijar la meta",
      "Puntuación −2 en GAS=Resultado mucho peor de lo esperado",
      "Conducta observable=Lo que debe describir un buen objetivo",
      "Seguridad=Primera prioridad si hay riesgo suicida, violencia o desnutrición"
    ],
    g: [
      "Para una profesora de baja, «volver a dar clase» es un objetivo ___.|último|instrumental|intermedio",
      "En la escala de consecución de objetivos, el resultado esperado se puntúa con ___.|0|+1|+2",
      "Un buen objetivo se formula en ___.|positivo|negativo|condicional",
      "Con varios problemas a la vez, lo primero es ___.|la seguridad|el éxito temprano|lo que más limita",
      "Quedarse en bajar la puntuación de un cuestionario es confundir el ___ con la meta.|medio|origen|diagnóstico"
    ],
    tf: [
      "«Dejar de sentir ansiedad» es un objetivo viable si se trabaja con suficiente tiempo.|F|La ansiedad es una respuesta normal. Prometer que desaparecerá prepara un fracaso.",
      "Un objetivo instrumental es un paso hacia lo que la persona quiere lograr.|V",
      "La GAS solo permite comparar a la persona con un grupo de referencia.|F|Describe por escrito niveles de logro de una meta propia, por eso sirve si es muy personal.",
      "Conviene adelantar los problemas que desbloquean otros, como dormir mejor.|V"
    ],
    q: [
      "Lucas quiere volver a viajar en tren para ver a sus nietos. Pasar diez minutos en el andén es un objetivo…|instrumental|último|inviable|Es un paso necesario para llegar a la meta final, que es visitar a sus nietos.",
      "¿Qué objetivo está mejor formulado?|Llamar a un amigo los martes y los viernes|No volver a aislarme de la gente que quiero|Conseguir que mis amigos se interesen más por mí|Es observable, concreto, positivo y depende de la persona. Los otros son negativos o dependen de otros.",
      "Amparo tiene insomnio, conflictos de pareja y un riesgo suicida claro. ¿Por dónde se empieza?|Por el riesgo suicida|Por el insomnio, que desbloquea el resto|Por el conflicto, que más limita su vida diaria|La seguridad va siempre primero. Después, lo que más limita y lo que desbloquea.",
      "En la GAS de Berta, lo esperado es exponer cinco minutos sin leer, y «algo peor», exponer leyendo. Hoy ha expuesto leyendo. ¿Qué puntúa?|−1|−2|0|«Algo peor» de lo esperado es −1. El 0 es lo esperado y el −2, mucho peor."
    ],
    inc: [
      "Sobre los objetivos terapéuticos|Conviene que dependan sobre todo de lo que hagan otros|Deben indicar dónde, cuánto y cuándo|Es preferible redactarlos en positivo|Deben depender sobre todo de la persona. «Que mi madre me entienda» se cambia por una petición concreta."
    ],
    seq: [
      "Orden orientativo de prioridades con varios problemas|La seguridad>Lo que más limita la vida diaria>Lo que desbloquea otros problemas>Lo que puede dar un éxito temprano"
    ],
    cls: [
      "Tipo de objetivo de una persona con miedo a conducir|Último: volver a visitar a su hijo en coche; recuperar los viajes de fin de semana|Instrumental: sentarse al volante diez minutos; conducir por una calle sin tráfico"
    ] },
  { t: "Elegir y acordar",
    tip: "La práctica basada en la evidencia suma investigación, experiencia clínica y características, cultura y preferencias de la persona (APA, 2006). El consentimiento informado es una conversación: incluye alternativas, molestias y el derecho a parar. La atención escalonada empieza por lo eficaz menos intenso y sube si no basta. La ajustada elige la intensidad desde el principio según la gravedad.",
    v: [
      "Práctica basada en la evidencia=Suma investigación, experiencia clínica y preferencias de la persona",
      "Atención escalonada=Empezar por lo eficaz menos intenso y subir si no basta",
      "Atención ajustada=Elegir desde el principio la intensidad según la gravedad",
      "Consentimiento informado=Conversación sobre tratamiento, alternativas, molestias y derecho a parar",
      "Autoayuda guiada=Ejemplo de primer escalón eficaz y poco intenso",
      "Motivos de derivación=Riesgo suicida alto, manía, psicosis aguda o abstinencia grave",
      "Decisión compartida=Elegir con la persona según sus preferencias y lo que es posible",
      "Coordinación con el prescriptor=Forma de abordar la medicación, que el psicólogo no retira"
    ],
    g: [
      "La práctica basada en la evidencia incluye también las ___ de la persona.|preferencias|puntuaciones|obligaciones",
      "Un riesgo de la atención ___ es que alguien grave pierda meses en un nivel que no le corresponde.|escalonada|ajustada|intensiva",
      "En la exposición, el consentimiento incluye que nada se hará por ___.|sorpresa|escrito|internet",
      "Si alguien toma medicación, lo que corresponde al psicólogo es ___.|coordinarse con quien la prescribe|ajustar la dosis según la evolución|retirarla cuando haya mejoría clara",
      "La atención ___ elige desde el inicio la intensidad según la gravedad y las necesidades.|ajustada|escalonada|preventiva"
    ],
    tf: [
      "En la práctica basada en la evidencia, la investigación sustituye a la experiencia clínica.|F|Se suman investigación, experiencia clínica y preferencias de la persona. Ninguna sustituye a las otras.",
      "El consentimiento informado debe mencionar las alternativas, incluidas la medicación o esperar.|V",
      "La atención escalonada decide la intensidad inicial según la gravedad del problema.|F|Eso es la atención ajustada. La escalonada empieza por lo menos intenso y sube si no basta.",
      "Pedir ayuda a otro profesional ante un problema que no se sabe tratar es parte de la competencia.|V"
    ],
    q: [
      "Un servicio decide que quien llegue con depresión grave empiece directamente con terapia individual intensiva. ¿Qué modelo sigue?|Atención ajustada|Atención escalonada|Autoayuda guiada|La intensidad se elige desde el principio según la gravedad, sin pasar por un primer escalón.",
      "Marcos quiere dejar hoy mismo su antidepresivo y pregunta a su psicóloga. ¿Qué debe hacer ella?|Animarle a consultarlo con quien se lo prescribe|Proponerle reducir la dosis poco a poco durante la terapia|Aconsejarle esperar a que termine el tratamiento psicológico|Un psicólogo no retira la medicación. Puede preguntar cómo sienta y animar a consultar las dudas.",
      "Un tratamiento presencial tiene mejores cifras, pero Consuelo no puede desplazarse. ¿Qué criterio de la decisión falta por considerar?|Lo que es posible para ella|Lo que mantiene su problema|Lo que funciona para su trastorno|El tiempo, el dinero, el idioma o la distancia forman parte de la decisión.",
      "¿Qué cita la APA (2006) como tercer componente, junto con la investigación y la experiencia clínica?|Características, cultura y preferencias de la persona|Protocolos con más ensayos y menos abandonos|Costes, recursos y organización del servicio|La práctica basada en la evidencia integra los tres, sin que ninguno sustituya a los otros."
    ],
    inc: [
      "Sobre el consentimiento informado|Basta con que la persona firme un documento|Incluye que se puede parar cuando se quiera|Explica qué molestias son esperables|Es una conversación con contenido concreto, no solo una firma."
    ],
    seq: [],
    cls: [
      "Organización de la atención|Escalonada: empezar por lo menos intenso; subir si no hay mejoría; ahorra recursos|Ajustada: decidir la intensidad al inicio; partir de la gravedad y las necesidades"
    ] },
  { t: "Una sesión por dentro",
    tip: "Una sesión de TCC tiene estructura: medida y novedades, puente, agenda, revisión de la tarea, trabajo, resumen, nueva tarea y opinión. Es flexible: si pasa algo grave, la agenda cambia y se dice en voz alta. El error del principiante es hablar sobre la técnica en lugar de hacerla. En las sesiones finales, la persona dirige cada vez más.",
    v: [
      "Puente=Enlace con la cita anterior: «¿Qué te llevaste de la última?»",
      "Agenda=Temas acordados al inicio de la sesión",
      "Revisión de la tarea=Paso previo al trabajo en que se mira lo practicado en la semana",
      "Resumen=Recapitulación, mejor si la hace la persona",
      "Trabajo=Parte más larga de la sesión, sobre uno o dos temas",
      "Error del principiante=Hablar sobre la técnica en lugar de practicarla",
      "Primera sesión=Acoger, explicar el modelo con un ejemplo propio y dar esperanza realista",
      "Sesiones finales=Se espacian y la persona dirige cada vez más"
    ],
    g: [
      "La mayor parte de una sesión de TCC se dedica a ___ uno o dos temas.|practicar|explicar|resumir",
      "La agenda se ___ con la persona al inicio de la sesión.|acuerda|impone|improvisa",
      "En la primera sesión, el modelo se explica con un ejemplo ___.|de la persona|del manual|del terapeuta",
      "Las metas se revisan cada ___ citas en las sesiones intermedias.|cuatro o seis|una o dos|doce o quince",
      "«¿Qué te llevaste de la última?» es una pregunta típica del ___.|puente|resumen|cierre"
    ],
    tf: [
      "Si alguien llega contando una pérdida grave, conviene mantener la agenda para no perder la estructura.|F|La estructura es flexible: se deja lo previsto para otro día y se dice en voz alta.",
      "En la sesión de TCC, la revisión de la tarea va antes del trabajo principal.|V",
      "El resumen de la sesión funciona mejor si lo hace la persona.|V",
      "Explicar durante media hora qué es un experimento conductual enseña más que hacer uno pequeño en la sesión.|F|Enseña menos. El error del principiante es hablar sobre la técnica en lugar de hacerla."
    ],
    q: [
      "Celia dedica 35 minutos a contarle a su paciente en qué consiste la exposición, y no da tiempo a practicarla. ¿Qué error comete?|Hablar sobre la técnica en vez de hacerla|Saltarse el puente con la sesión anterior|Acordar una agenda con demasiados temas|Lo que enseña es hacer: la mayor parte de la sesión se dedica a practicar.",
      "Un paciente pone tres temas en la agenda y solo hay media hora. ¿Qué respuesta sigue mejor el estilo de la TCC?|Preguntarle cuál le preocupa más y repartir el tiempo|Elegir el tema que indica el protocolo de esa semana|Tratar los tres por encima para que ninguno quede fuera|La agenda se acuerda: se trabaja uno o dos temas y la persona participa en la decisión.",
      "¿Qué elemento cierra la sesión, tras el resumen y la nueva tarea?|La opinión sobre la sesión|El puente con la anterior|La revisión de los registros|Al final se pregunta qué ha servido y qué no ha encajado.",
      "Al final del tratamiento, Nuria llega diciendo: «Esta semana pasó esto y probé aquello». ¿Cómo se interpreta?|Como señal de que dirige su propio cambio|Como señal de que necesita más sesiones semanales|Como señal de que evita los temas previstos|En las sesiones finales, la persona dirige cada vez más, y las citas se espacian."
    ],
    inc: [
      "Sobre la primera sesión de TCC|Se promete que el tratamiento funcionará si se cumple|Se acuerda algo pequeño para la semana|Se explica el modelo con un ejemplo de la persona|La esperanza debe ser realista: a mucha gente le ayuda, y se irá comprobando."
    ],
    seq: [
      "Estructura de una sesión de TCC|Medida breve y novedades>Puente con la sesión anterior>Agenda acordada>Revisión de la tarea>Trabajo sobre uno o dos temas>Resumen>Nueva tarea>Opinión sobre la sesión"
    ],
    cls: [
      "Momento del tratamiento|Primera sesión: acoger y entender; dar una esperanza realista|Sesiones intermedias: revisar las metas cada cuatro o seis citas|Sesiones finales: espaciar las citas; la persona dirige cada vez más"
    ] },
  { t: "Tareas y dosis",
    tip: "Las tareas llevan lo aprendido a la vida diaria. Hacer más tareas se asocia con mejores resultados, aunque no está probado que sea la causa. Una buena tarea tiene sentido, es breve, se ensaya, tiene día y hora y prevé obstáculos. La dosis útil va de 4 a 26 sesiones según la revisión. En depresión, empezar con dos sesiones semanales superó a empezar con una.",
    v: [
      "Tarea entre sesiones=Práctica planificada para la vida diaria",
      "Kazantzis et al. (2016)=Asociación entre hacer más tareas y mejores resultados, en 17 estudios",
      "Robinson et al. (2020)=Dosis útil entre 4 y 26 sesiones en la atención habitual",
      "Bruijniks et al. (2020)=Ensayo en depresión: dos sesiones semanales al inicio superan a una",
      "Probabilidad menor de 7=En una escala de 0 a 10, señal de que conviene hacer la tarea más pequeña",
      "Plan para el obstáculo=Prever qué hacer si surge la dificultad más probable",
      "Criterio de alta=Objetivos cumplidos y mejoría que se mantiene",
      "Curiosidad sin regañina=Actitud ante una tarea que la persona no ha hecho"
    ],
    g: [
      "La relación entre hacer más tareas y mejorar es una ___, no una causa demostrada.|asociación|excepción|ley",
      "Si alguien puntúa con un 5 sobre 10 la probabilidad de hacer una tarea, conviene ___.|reducirla|mantenerla|suprimirla",
      "Según Robinson et al. (2020), la dosis útil en la atención habitual va de 4 a ___ sesiones.|26|12|50",
      "En Bruijniks et al. (2020), empezar con dos sesiones semanales produjo ___ abandonos que empezar con una.|menos|más|los mismos",
      "Una buena tarea se ha ___ antes de salir de la consulta.|ensayado|evaluado|completado"
    ],
    tf: [
      "Está demostrado que las tareas entre sesiones causan la mejoría.|F|Se asocian con mejores resultados, pero quizá quien mejora tiene más fuerzas para hacerlas.",
      "Una TCC debe durar entre quince y veinte sesiones para ser eficaz.|F|Es una pauta de muchos protocolos. En la atención habitual, la dosis útil varía de 4 a 26.",
      "Las citas semanales aceleran la mejoría, según las revisiones de la atención habitual.|V",
      "Si no hay avance tras un tiempo razonable, se revisa el plan o se deriva.|V"
    ],
    q: [
      "Julián no ha hecho su registro por segunda semana. ¿Qué respuesta de su terapeuta es más adecuada?|Preguntar qué lo impidió y ajustar la tarea|Recordarle que sin tareas la terapia no funciona|Retirar las tareas y trabajar solo en la consulta|Falta de sentido, de tiempo, miedo o dudas llevan a soluciones distintas. Curiosidad, no regañina.",
      "¿Qué tarea está mejor planteada?|Pasear diez minutos el lunes y el jueves a las siete|Hacer más ejercicio siempre que el ánimo lo permita|Reflexionar durante la semana sobre lo hablado hoy|Es concreta, breve y tiene día y hora. Las otras son vagas o dependen del ánimo.",
      "En el metaanálisis de Kazantzis et al. (2016), ¿por qué es menos fiable el dato sobre hacer bien las tareas?|Procede de solo tres estudios|Mostró un efecto casi nulo|Se midió solo en niños|La calidad tuvo un efecto similar a la cantidad, pero con tres estudios es muy impreciso.",
      "Carmen ha cumplido sus objetivos y lleva tiempo bien, pero faltan cuatro sesiones del protocolo. ¿Qué procede?|Plantear el alta|Completar el protocolo por seguridad|Añadir objetivos para alargar la relación|El alta depende de los objetivos y de que la mejoría se mantenga, no de agotar el protocolo."
    ],
    inc: [
      "Sobre las tareas entre sesiones|Cuanto más largas, más se asocian con la mejoría|Conviene prever el obstáculo más probable|La persona debe poder explicar para qué sirven|Se recomienda que sean concretas y breves. Lo asociado con la mejoría es hacer más tareas, no más largas."
    ],
    seq: [],
    cls: [
      "Qué estudio aporta cada dato|Kazantzis et al. (2016): más tareas se asocian con mejores resultados; 17 estudios|Robinson et al. (2020): intervalo de 4 a 26 sesiones; atención habitual|Bruijniks et al. (2020): dos sesiones semanales al inicio; 200 adultos con depresión"
    ] }
] },
{ n: 8, t: "Cambiar pensamientos", cap: 3, pir: "alta", mods: [
  { t: "El registro paso a paso",
    tip: "La reestructuración cognitiva busca una idea más ajustada a los datos y más útil, no una más bonita. El registro crece por etapas: tres columnas, cinco y siete. Se trabaja el pensamiento caliente, el que mejor explica la emoción, y se puntúa antes y después. Una bajada parcial ya es un cambio, y el registro es un andamio que luego se retira.",
    v: [
      "Reestructuración cognitiva=Identificar, examinar y ajustar pensamientos poco útiles",
      "Registro de tres columnas=Situación, emoción y pensamiento",
      "Registro de cinco columnas=Añade a las básicas la alternativa y el resultado",
      "Registro de siete columnas=Añade las pruebas a favor y las pruebas en contra",
      "Pensamiento caliente=El que mejor explica la emoción del momento",
      "Pensamiento alternativo=Idea más ajustada a los datos y más útil que la inicial",
      "Emoción bien anotada=Nombre e intensidad, como «vergüenza, 60»",
      "Situación bien anotada=Momento concreto, como «martes, 14.00, comiendo sola»"
    ],
    g: [
      "Lo que distingue al registro de siete columnas es que añade las ___ a favor y en contra.|pruebas|emociones|imágenes",
      "«Me siento un fracaso» es ___ disfrazado de emoción.|un pensamiento|un resultado|un antecedente",
      "Se empieza por un registro de ___ columnas.|tres|cinco|siete",
      "La reestructuración busca una idea más ajustada a los datos y más ___.|útil|agradable|optimista",
      "El registro funciona como un ___: con la práctica, muchas personas dejan de necesitarlo.|andamio|diagnóstico|castigo"
    ],
    tf: [
      "Que el miedo baje de 90 a 60 tras un registro indica que la técnica no ha funcionado.|F|Es ya un cambio. Esperar un cero lleva a abandonar una herramienta que estaba funcionando.",
      "«¿Y si suspendo?» conviene reescribirlo como «voy a suspender» para poder examinarlo.|V",
      "El pensamiento caliente es el primero que aparece en la situación.|F|Es el que mejor explica la emoción, aparezca en el orden que aparezca.",
      "La reestructuración puede concluir que hay un problema real y que hace falta un plan.|V"
    ],
    q: [
      "Fermín escribe «me siento un inútil» en la columna de emoción. ¿Qué corrección es la adecuada?|Pasarlo a pensamiento y anotar, por ejemplo, tristeza|Dejarlo ahí y añadirle una intensidad de 0 a 100|Pasarlo a situación y describir qué estaba haciendo|«Soy un inútil» es una idea. La emoción que la acompaña puede ser tristeza o vergüenza.",
      "Tras un error en público, Alba siente vergüenza y anota: «me despedirán», «todos creen que no valgo» y «hacía calor». ¿Cuál es el pensamiento caliente?|Todos creen que no valgo|Hacía mucho calor en la sala|Me despedirán por este error|Es el que mejor explica la vergüenza. El despido explicaría más bien el miedo.",
      "¿Qué columnas aparecen al pasar de tres a cinco?|Alternativa y resultado|Pruebas a favor y en contra|Situación y pensamiento|Las pruebas a favor y en contra llegan con el registro de siete columnas.",
      "Un terapeuta pide las siete columnas en la primera semana. ¿Qué riesgo corre?|Que la persona no rellene ninguna|Que la persona las rellene demasiado deprisa|Que la persona dependa del registro para siempre|El registro crece por etapas. Pedir demasiado al principio favorece que no se haga."
    ],
    inc: [
      "Sobre la reestructuración cognitiva|Consiste en cambiar una idea negativa por una positiva|Se mide cuánto se cree la idea antes y después|Un pensamiento ajustado puede no ser agradable|No es pensar en positivo: busca una idea ajustada a los datos y útil."
    ],
    seq: [
      "Cómo crece el registro de pensamientos|Situación, emoción y pensamiento>Añadir alternativa y resultado>Añadir pruebas a favor y en contra"
    ],
    cls: [
      "¿En qué columna va?|Situación: lunes, 9.00, reunión de equipo; mensaje del jefe sin leer|Emoción: vergüenza, 60; miedo, 85|Pensamiento: soy un fracaso; me va a despedir"
    ] },
  { t: "Preguntar mejor",
    tip: "El diálogo socrático ayuda a examinar una idea sin imponer la respuesta. Padesky distingue cambiar una mente de guiar un descubrimiento, y propone preguntar, escuchar, resumir y hacer una pregunta de síntesis. Ellis es más directo, con debates empírico, lógico y pragmático. No conviene debatir en un duelo reciente, ante una amenaza real, con una activación muy alta o si hay rumiación.",
    v: [
      "Diálogo socrático=Preguntas que ayudan a examinar una idea sin imponer la respuesta",
      "Pregunta de síntesis=«¿Cómo encaja todo esto con lo que pensabas?»",
      "Tarta de responsabilidad=Repartir en un círculo todas las causas antes de adjudicarse una porción",
      "Descatastrofizar=Valorar lo peor, lo mejor y lo más probable, y cómo afrontarlo",
      "Reatribución=Buscar otras causas razonables de lo ocurrido",
      "Debate empírico=«¿Dónde están las pruebas?»",
      "Debate lógico=«¿Se deduce una cosa de la otra?»",
      "Debate pragmático=«¿De qué te sirve pensar eso?»"
    ],
    g: [
      "Para Padesky, el diálogo socrático no busca cambiar una mente, sino guiar un ___.|descubrimiento|debate|diagnóstico",
      "Los debates empírico, lógico y pragmático son propios del estilo de ___.|Ellis|Beck|Padesky",
      "Situar «soy mala madre» en una línea de 0 a 100 es usar un ___.|continuo|registro|experimento",
      "Ante la rumiación suele ayudar más ___ que discutir con la idea.|actuar|resumir|preguntar",
      "«¿De qué te sirve pensarlo?» es una pregunta del debate ___.|pragmático|empírico|lógico"
    ],
    tf: [
      "El diálogo socrático lleva a la persona, con preguntas hábiles, a la respuesta que ya tenía el terapeuta.|F|Ayuda a examinar una idea por uno mismo y exige escuchar también lo inesperado.",
      "En pleno ataque de pánico no es buen momento para debatir pensamientos.|V",
      "Braun et al. (2015) demostraron que las preguntas socráticas causan la mejoría en la depresión.|F|Fue una asociación en 55 adultos con depresión, prometedora y sin valor de prueba definitiva.",
      "El estilo de Ellis puede resultar agresivo si no hay confianza.|V"
    ],
    q: [
      "«¿Que tu hijo suspenda un examen implica que seas un mal padre?», pregunta un terapeuta. ¿Qué debate de Ellis usa?|Lógico|Empírico|Pragmático|Pregunta si una cosa se deduce de la otra. El empírico pide pruebas y el pragmático, utilidad.",
      "Sergio se culpa por completo de su ruptura. Su terapeuta le pide listar todas las causas y repartir porcentajes. ¿Qué técnica es?|Tarta de responsabilidad|Descatastrofizar|Flecha descendente|Se reparten todas las causas en un círculo antes de adjudicarse la porción propia.",
      "Rosario perdió a su marido hace diez días y llora al pensar que ya no volverá. ¿Qué conviene?|Acompañar su tristeza sin debatirla|Examinar las pruebas de ese pensamiento|Buscar una idea alternativa más útil|En un duelo reciente, la tristeza no es un error que haya que corregir.",
      "Una terapeuta pregunta qué sería lo peor, lo mejor y lo más probable, y qué haría su paciente en cada caso. ¿Qué técnica usa?|Descatastrofizar|Coste y beneficio|Reatribución|Descatastrofizar valora los tres escenarios y cómo afrontarlos."
    ],
    inc: [
      "Sobre cuándo no conviene debatir pensamientos|Cuando la persona interpreta mal un mensaje ambiguo|Cuando existe una amenaza real para la persona|Cuando la persona da vueltas a la misma idea sin parar|Una interpretación dudosa sí puede examinarse. Ante una amenaza, primero se protege, y ante la rumiación, se actúa."
    ],
    seq: [
      "Los cuatro momentos del diálogo socrático de Padesky|Preguntar por datos conocidos>Escuchar de verdad>Resumir lo que ha salido>Hacer una pregunta de síntesis"
    ],
    cls: [
      "Los tres debates de Ellis|Empírico: ¿dónde están las pruebas?; ¿qué datos lo apoyan?|Lógico: ¿se deduce una cosa de la otra?; ¿por qué lo uno implica lo otro?|Pragmático: ¿de qué te sirve?; ¿te ayuda a conseguir lo que quieres?"
    ] },
  { t: "Creencias profundas",
    tip: "La flecha descendente pregunta qué significaría que una idea fuera cierta. Un supuesto con forma «si…, entonces…» se puede poner a prueba mejor que una creencia absoluta. Se trabajan con continuo, registro de datos positivos, revisión histórica y actuar «como si». No siempre hace falta: en la depresión, añadir esquemas no aportó nada a la activación (Jacobson et al., 1996). Nunca se sugieren recuerdos.",
    v: [
      "Flecha descendente=Preguntar una y otra vez qué significaría que la idea fuera cierta",
      "Supuesto=Regla del tipo «si me ven temblar, no me tomarán en serio»",
      "Creencia absoluta=Idea como «soy débil», difícil de comprobar",
      "Continuo=Situar una idea entre 0 y 100 en lugar de todo o nada",
      "Registro de datos positivos=Anotar cada día algo que encaje mal con la creencia antigua",
      "Revisión histórica=Qué se vivió, qué se concluyó entonces y qué se diría hoy",
      "Actuar «como si»=Comportarse según la creencia nueva y mirar qué ocurre",
      "Reescritura de imágenes=Cambiar el desenlace o el significado de una imagen aversiva"
    ],
    g: [
      "«Si eso fuera verdad, ¿qué significaría para ti?» es la pregunta de la flecha ___.|descendente|ascendente|histórica",
      "Un ___ se puede poner a prueba mejor que una creencia absoluta.|supuesto|esquema|recuerdo",
      "Jacobson et al. (1996) hallaron que, en la depresión, añadir trabajo con esquemas a la activación ___.|no aportó nada|duplicó el efecto|empeoró el resultado",
      "En Morina et al. (2017), la reescritura de imágenes tuvo un efecto de 0,90 frente a comparaciones ___.|pasivas|activas|farmacológicas",
      "Pedir que anote cada día algo que encaje mal con la creencia antigua es un registro de datos ___.|positivos|históricos|neutros"
    ],
    tf: [
      "Trabajar los esquemas es imprescindible para que una depresión mejore de verdad.|F|Añadirlos no aportó nada a la activación en la depresión (Jacobson et al., 1996).",
      "Con la flecha descendente conviene saber parar si no hay tiempo para recoger lo que salga.|V",
      "Si alguien se siente sin valor sin saber por qué, es útil sugerirle recuerdos que lo expliquen.|F|No se deben sugerir recuerdos: la memoria se puede deformar con preguntas insistentes.",
      "Tiene más sentido trabajar creencias profundas cuando el problema viene de lejos o reaparece.|V"
    ],
    q: [
      "«Y si tu jefa pensara que eres lento, ¿qué significaría eso para ti?». ¿Qué técnica se está usando?|Flecha descendente|Descatastrofizar|Debate empírico|Pregunta por el significado. El debate empírico preguntaría por las pruebas.",
      "¿Cuál de estas ideas de Mireia es más fácil de poner a prueba?|Si digo que no, me dejarán de llamar|Soy una persona a la que nadie quiere|En el fondo no merezco que me traten bien|Es un supuesto con una condición y una predicción. Las otras son creencias absolutas.",
      "A Joan, que se ve «incompetente», le piden definir el cero y el cien de la competencia y situarse en la línea. ¿Qué técnica es?|El continuo|La tarta de responsabilidad|La reescritura de imágenes|El continuo rompe el todo o nada al situar la idea entre 0 y 100.",
      "Una paciente revive en la imaginación una humillación escolar y, guiada, introduce a una adulta que la defiende. ¿Qué técnica es?|Reescritura de imágenes|Revisión histórica|Actuar «como si»|Se revive la escena y se cambia el desenlace o el significado. No debe hacerse por cuenta propia."
    ],
    inc: [
      "Sobre la reescritura de imágenes|Conviene practicarla a solas con recuerdos traumáticos|Los ensayos de Morina et al. (2017) tenían muestras pequeñas|Puede cambiar el significado de la escena|No se hace por cuenta propia con recuerdos traumáticos."
    ],
    seq: [],
    cls: [
      "Nivel de la idea|Supuesto: si fallo, me rechazarán; si pido ayuda, molestaré|Creencia absoluta: soy débil; no valgo nada"
    ] },
  { t: "Experimentos conductuales",
    tip: "Un experimento conductual pone a prueba una predicción con una acción planificada. Sin predicción previa no hay sorpresa posible. Puede ser activo, de observación o una encuesta. Comparte conducta con la exposición, pero pregunta si es cierto lo que se cree. Un buen experimento puede salir «mal» y también enseña. No está claro que supere a la exposición sola.",
    v: [
      "Experimento conductual=Acción planificada para poner a prueba una predicción",
      "Experimento activo=La persona hace algo distinto de lo habitual y ve qué ocurre",
      "Experimento de observación=La persona mira qué hacen otros",
      "Encuesta=Preguntar a varias personas por una duda o un miedo propio",
      "Predicción=Lo que se cree que pasará, anotado antes con un porcentaje",
      "Resultado=Lo que pasó de verdad, no lo que se sintió que pasaba",
      "McMillan y Lee (2010)=Revisión sin conclusión firme sobre experimentos frente a exposición",
      "Acento de la exposición=Aprender seguridad y tolerar el malestar"
    ],
    g: [
      "En un experimento conductual, la ___ se escribe antes de la prueba.|predicción|conclusión|encuesta",
      "Contar cuánta gente se equivoca al hablar en una reunión es un experimento ___.|de observación|activo|de encuesta",
      "En la hoja del experimento, el ___ recoge qué pasó, no qué se sintió que pasaba.|resultado|obstáculo|acento",
      "McMillan y Lee (2010) compararon los experimentos conductuales con la ___ sola.|exposición|relajación|activación",
      "La predicción de un experimento se acompaña de un ___ de creencia.|porcentaje|diagnóstico|registro"
    ],
    tf: [
      "Un experimento conductual solo sirve si demuestra que el temor era infundado.|F|Si ocurre lo temido también se aprende: cuánto duró, qué se hizo y si fue tan insoportable.",
      "Exposición y experimento comparten la conducta de acercarse a lo temido.|V",
      "Está demostrado que los experimentos conductuales superan a la exposición sola.|F|McMillan y Lee (2010) hallaron cierta ventaja en varios trabajos, sin conclusión firme.",
      "Diseñar una prueba que solo puede dar la razón al terapeuta no es un experimento.|V"
    ],
    q: [
      "Tomás cree que, si se sonroja, la gente lo despreciará. Pregunta a diez personas qué piensan al ver a alguien sonrojarse. ¿Qué tipo de experimento es?|Encuesta|Activo|De observación|Obtiene los datos preguntando a varias personas, no mirándolas ni cambiando su conducta.",
      "Noa prueba a pedir un café sin ensayar la frase. Después dice que «ya sabía que saldría bien». ¿Qué faltó?|Anotar antes su predicción|Pedirlo ante más personas|Relajarse antes de entrar|Sin una predicción previa no se puede saber si el resultado sorprende.",
      "Durante el experimento de Félix, un compañero se ríe de su pausa. ¿Cómo se trabaja?|Analizar cuánto duró y si fue tan insoportable|Dar el experimento por fallido y repetirlo sin público|Convencerle de que la risa no tenía que ver con él|Un resultado temido también aporta datos, por ejemplo sobre la capacidad de afrontarlo.",
      "¿Qué pregunta define mejor un experimento conductual frente a la exposición?|¿Es cierto lo que creo que pasará?|¿Cuánto malestar puedo tolerar aquí?|¿Qué significaría para mí que ocurriera?|La exposición acentúa aprender seguridad y tolerar el malestar. La tercera pregunta es la flecha descendente."
    ],
    inc: [
      "Sobre los experimentos conductuales|Requieren que la persona ya no crea en su predicción|Conviene prever los obstáculos antes de la prueba|Son útiles cuando la idea no se mueve con palabras|Se parte de una predicción que la persona cree en cierto porcentaje y que se va a comprobar."
    ],
    seq: [
      "Pasos de un experimento conductual|Predicción concreta con un porcentaje>Alternativa posible>Prueba: qué, dónde, cuándo y con quién>Obstáculos previsibles>Resultado>Conclusión y siguiente prueba"
    ],
    cls: [
      "Tipo de experimento conductual|Activo: hacer una pausa al hablar; pedir algo sin ensayar la frase|De observación: contar cuánta gente se equivoca al hablar; mirar si otros tiemblan|Encuesta: preguntar a varias personas si han temblado en público; pedir opiniones sobre sonrojarse"
    ] }
] }
);

// SAIMAP Psicología · TCC · Unidades 09–12
window.COURSE.units.push(
{ n: 9, t: "Acercarse a lo que da miedo", cap: 3, pir: "alta", mods: [
  { t: "Relajación y desensibilización",
    tip: "La desensibilización sistemática de Wolpe combina relajación, jerarquía y presentación gradual, sobre todo en la imaginación. Su autor la explicó por inhibición recíproca, pero después se vio que la exposición funciona sin relajación. Hoy es una técnica histórica y una opción cuando no se puede empezar en vivo. En la fobia a la sangre no se enseña a relajarse, sino tensión aplicada.",
    v: [
      "Relajación progresiva=Tensar y soltar grupos de músculos (Edmund Jacobson, 1938)",
      "Entrenamiento autógeno=Frases sobre calor y peso para calmar el cuerpo (Johannes Schultz)",
      "Relajación aplicada=Aprender a calmarse en segundos ante las primeras señales de ansiedad (Öst)",
      "Desensibilización sistemática=Técnica de Wolpe con relajación, jerarquía y presentación gradual",
      "Jerarquía=Lista de situaciones temidas, puntuadas de 0 a 100",
      "Inhibición recíproca=Idea de que no se puede estar tranquilo y asustado a la vez",
      "Contracondicionamiento=Sustituir una respuesta por otra incompatible con ella",
      "Tensión aplicada=Contraer los músculos para prevenir el desmayo ante la sangre"
    ],
    g: [
      "Wolpe explicaba la desensibilización sistemática por ___.|inhibición recíproca|aprendizaje inhibitorio|inhibición latente",
      "En la desensibilización sistemática, las escenas se presentan sobre todo ___.|en la imaginación|en situaciones reales|con realidad virtual",
      "El entrenamiento autógeno, con frases sobre calor y peso, se debe a ___.|Johannes Schultz|Edmund Jacobson|Lars-Göran Öst",
      "En una revisión de 27 estudios (Manzoni et al., 2008), la relajación redujo la ansiedad con una d de ___.|0,51|0,15|0,90",
      "El primer lugar que los manuales antiguos daban a la desensibilización sistemática lo ocupa hoy la ___.|exposición en vivo|relajación aplicada|exposición imaginada"
    ],
    tf: [
      "La exposición funciona sin relajación, así que esta no era el ingrediente necesario de la desensibilización sistemática.|V",
      "En la fobia a las inyecciones con desmayos conviene enseñar relajación progresiva antes de exponerse.|F|Se enseña tensión aplicada: contraer los músculos evita la caída de la tensión arterial.",
      "La relajación puede transmitir que hay que apagar cuanto antes las sensaciones corporales.|V",
      "La relajación aplicada de Öst consiste en repetir frases sobre calor y peso.|F|Eso es el entrenamiento autógeno de Schultz. La de Öst enseña a relajarse en segundos ante las primeras señales."
    ],
    q: [
      "Marcos se ha desmayado tres veces en análisis de sangre y pide ayuda. ¿Qué técnica conviene enseñarle antes de exponerse?|Tensión aplicada|Relajación progresiva|Respiración lenta|En esta fobia la tensión arterial sube y luego cae. Contraer los músculos la mantiene, y relajarse sería contraproducente.",
      "¿Qué dato quitó a la relajación su papel central en la desensibilización sistemática?|Que la exposición funciona sin ella|Que la relajación no reduce la ansiedad|Que las escenas imaginadas no provocan miedo|La relajación sí reduce la ansiedad como habilidad general, pero la exposición es eficaz sin añadirla.",
      "¿En qué caso resulta más dudoso proponer relajación?|Cuando se temen las propias sensaciones|Cuando se busca una habilidad general|Cuando hay tensión muscular al trabajar|Puede transmitir que las sensaciones son peligrosas y que hay que apagarlas cuanto antes.",
      "¿Qué se comprueba en la desensibilización sistemática antes de presentar las escenas?|Que la persona las imagina con viveza|Que la persona las ha vivido antes de verdad|Que la persona tiene menos de cuatro fobias|Como la presentación es sobre todo imaginada, hace falta viveza. La regla de las cuatro fobias es un criterio de otra época."
    ],
    inc: [
      "Sobre la desensibilización sistemática|Es hoy la primera opción en las fobias|Puede servir si no se puede empezar en vivo|Se relaciona con el contracondicionamiento|La primera opción actual es la exposición en vivo. La desensibilización queda como técnica histórica y alternativa."
    ],
    seq: [
      "Fases de la desensibilización sistemática|Entrenar la relajación>Construir la jerarquía de 0 a 100>Comprobar que se imaginan las escenas con viveza>Presentar las escenas de menos a más"
    ],
    cls: [
      "Técnica y autor|Jacobson: relajación progresiva; tensar y soltar músculos|Schultz: entrenamiento autógeno; frases sobre calor y peso|Öst: relajación aplicada; calmarse en segundos ante las primeras señales"
    ] },
  { t: "Las formas de exponerse",
    tip: "La exposición es el contacto planificado y repetido con lo que se teme, sin huir ni protegerse, para aprender algo nuevo. La modalidad se elige según se tema una situación, un recuerdo, una sensación o una duda. En vivo es la primera opción cuando se puede. La inundación es intensa y prolongada, y la implosión de Stampfl se hacía en la imaginación con escenas exageradas.",
    v: [
      "Exposición=Contacto planificado y repetido con lo temido, sin huir ni protegerse",
      "Exposición en vivo=Practicar ante la situación real, primera opción cuando se puede",
      "Exposición en imaginación=Sirve para recuerdos, preocupaciones o escenas que no se pueden reproducir",
      "Exposición interoceptiva=Provocar a propósito sensaciones temidas, como el mareo",
      "EPR=Exponerse a la duda y no hacer el ritual",
      "Inundación=Empezar por algo muy temido y mantenerlo durante un tiempo largo",
      "Implosión=Escenas imaginadas exageradas, de inspiración psicodinámica (Stampfl)",
      "Sesión única de Öst=Hasta unas tres horas de práctica intensa combinada con modelado"
    ],
    g: [
      "Girar en una silla para provocar el mareo que se teme es exposición ___.|interoceptiva|imaginaria|en vivo",
      "La implosión de Thomas Stampfl incluía contenidos de inspiración ___.|psicodinámica|humanista|sistémica",
      "En fobia específica, la exposición en vivo superaba a otras formas al terminar, y en el seguimiento ___.|no había diferencia|la ventaja crecía|la ventaja se invertía",
      "Frente a la lista de espera, la exposición con realidad virtual obtuvo una g de ___.|0,90|0,07|0,24",
      "El abandono ronda el 8 % en los tratamientos para fobias y sube al ___ en el estrés postraumático.|24 %|12 %|54 %"
    ],
    tf: [
      "En fobia específica, una sesión larga obtiene resultados similares a los de varias sesiones.|V",
      "La inundación se hace en la imaginación, con escenas exageradas de inspiración psicodinámica.|F|Eso es la implosión de Stampfl. La inundación es exposición intensa y prolongada a algo muy temido.",
      "La exposición con realidad virtual resultó claramente inferior a la exposición en vivo.|F|No hubo diferencia entre ambas: g de −0,07 (Carl et al., 2019).",
      "La exposición interoceptiva exige consulta médica previa si hay epilepsia, embarazo o enfermedad cardiaca.|V"
    ],
    q: [
      "Berta teme que el pulso acelerado anuncie un infarto. Su revisión médica es normal. ¿Qué modalidad apunta más directamente a ese miedo?|Exposición interoceptiva|Exposición en imaginación|Exposición con realidad virtual|Teme una sensación corporal, así que se provoca a propósito esa sensación. La revisión médica previa es una buena precaución.",
      "Un manual describe una técnica con escenas imaginadas muy exageradas y contenido psicodinámico. ¿Cuál es?|Implosión|Inundación|Desensibilización|La inundación también es intensa, pero sin ese contenido. La desensibilización es gradual y usa relajación.",
      "¿Qué añade la EPR a la exposición?|No llevar a cabo el ritual|Relajarse entre los intentos|Sustituir el ritual por otro más breve|EPR significa exposición con prevención de respuesta: contacto con la duda sin hacer el ritual.",
      "Iván evita de noche una calle donde ha habido varios atracos. ¿Qué procede respecto a la exposición?|No exponerle a un peligro real|Exponerle con pasos muy pequeños|Exponerle acompañado al principio|La exposición trabaja miedos desproporcionados. Si el barrio es inseguro de noche, el miedo hace su trabajo."
    ],
    inc: [
      "Sobre la exposición|Los recuerdos traumáticos pueden trabajarse por cuenta propia|Puede ser gradual o empezar por algo muy temido|Se explica y se acuerda antes de empezar|Los recuerdos traumáticos se trabajan con un profesional formado, nunca por cuenta propia."
    ],
    seq: [],
    cls: [
      "¿Qué se teme y qué modalidad encaja?|Interoceptiva: marearse; notar el pulso acelerado|En imaginación: un recuerdo; una preocupación sobre el futuro|Con prevención de respuesta: dudar si se cerró la puerta y volver a comprobarlo; sentirse contaminado y lavarse"
    ] },
  { t: "El aprendizaje inhibitorio",
    tip: "Bouton (2002) defendió que la extinción no borra el miedo: crea una memoria nueva que compite con la antigua. Por eso el miedo puede volver con el tiempo, con otro contexto, tras un suceso malo o con un nuevo emparejamiento. Craske y su equipo (2014) propusieron ocho estrategias para reforzar la memoria nueva, con la violación de expectativas al frente. Es un marco influyente, pero en desarrollo.",
    v: [
      "Aprendizaje inhibitorio=Una memoria nueva de seguridad compite con la de miedo",
      "Habituación=Explicación clásica según la cual el miedo se gasta con la repetición",
      "Procesamiento emocional=Activar la estructura de miedo y añadir información incompatible (Foa y Kozak)",
      "Recuperación espontánea=El miedo vuelve porque ha pasado tiempo",
      "Renovación=El miedo vuelve al cambiar de contexto",
      "Restablecimiento=El miedo vuelve tras ocurrir algo malo, aunque no tenga relación con el estímulo",
      "Readquisición rápida=El estímulo vuelve a emparejarse con algo malo y el miedo regresa",
      "Violar expectativas=Lograr que lo ocurrido sorprenda respecto a lo que se temía"
    ],
    g: [
      "Según Bouton (2002), la extinción ___ el miedo original.|no borra|borra|sustituye",
      "Combinar varios estímulos temidos en una misma práctica es extinción ___.|profundizada|reforzada|espontánea",
      "La propuesta de Foa y Kozak (1986) se conoce como ___.|procesamiento emocional|aprendizaje inhibitorio|inhibición recíproca",
      "La D-cicloserina añadió a la exposición un beneficio ___ al terminar, no significativo en el seguimiento.|pequeño|moderado|grande",
      "Llevar algo que recuerde lo aprendido en la exposición es usar una ___.|clave de recuperación|señal de seguridad|conducta de seguridad"
    ],
    tf: [
      "Que la ansiedad baje durante la práctica predice bien el resultado de la exposición.|F|No lo predice bien. Importa haber comprobado que lo temido no ocurre o se puede soportar.",
      "En el aprendizaje inhibitorio conviene variar el orden y los contextos de la práctica.|V",
      "Está demostrado que las estrategias inhibitorias superan a la exposición tradicional.|F|Sigue en debate. Weisman y Rodebaugh (2018) señalaron los límites de la investigación.",
      "Una exposición puede terminar con una ansiedad de 60 sobre 100 y haber sido útil.|V"
    ],
    q: [
      "Celia perdió el miedo a las palomas en la plaza de su pueblo. De viaje en otra ciudad, el miedo reaparece. ¿Qué fenómeno es?|Renovación|Restablecimiento|Recuperación espontánea|Ha cambiado el contexto. La recuperación espontánea depende del tiempo y el restablecimiento, de un suceso malo.",
      "Óscar ya no temía los ascensores. Tras un robo en su casa, vuelve a temerlos, aunque nada le pasó en uno. ¿Qué forma de retorno es?|Restablecimiento|Readquisición rápida|Renovación|Ocurrió algo malo sin relación con el estímulo. En la readquisición, el ascensor volvería a emparejarse con algo malo.",
      "¿Qué pregunta previa encaja mejor con el aprendizaje inhibitorio?|¿Qué temes que pase?|¿Cuánta ansiedad tienes ahora?|¿Cómo podrías relajarte antes?|Se formula una predicción que luego se comprueba. Medir la ansiedad y esperar a que baje es propio de la habituación.",
      "¿Qué se busca con la extinción reforzada ocasionalmente?|Comprobar que se puede con algo desagradable|Combinar varios estímulos temidos a la vez|Premiar a la persona cada vez que practica|Alguna vez pasa algo desagradable y se ve que se puede afrontar. Combinar estímulos es la extinción profundizada."
    ],
    inc: [
      "Sobre el retorno del miedo|Demuestra que la extinción no enseñó nada|Puede deberse solo al paso del tiempo|Puede aparecer al cambiar de lugar|La extinción creó una memoria nueva. La antigua sigue ahí y en ciertas circunstancias recupera la ventaja."
    ],
    seq: [],
    cls: [
      "¿Por qué vuelve el miedo?|Recuperación espontánea: pasan ocho meses sin practicar|Renovación: se supera en el parque y vuelve en casa de un primo; se supera en la consulta y vuelve en el trastero|Restablecimiento: llega una mala noticia sin relación con lo temido"
    ] },
  { t: "Conductas de seguridad",
    tip: "Una conducta de seguridad se hace para evitar la catástrofe temida y se reconoce por su función, no por su forma. El problema es la atribución: si todo sale bien, el mérito se lo lleva la botella de agua y la creencia queda intacta. Salkovskis destacó su papel en 1991. Rachman et al. (2008) propusieron un uso juicioso al principio, y si conviene permitirlas sigue en debate.",
    v: [
      "Conducta de seguridad=Lo que se hace para evitar la catástrofe temida",
      "Salkovskis (1991)=Llamó la atención sobre el papel de las conductas de seguridad",
      "Uso juicioso=Permitir ayudas al principio y retirarlas pronto (Rachman et al., 2008)",
      "Función de la conducta=Para qué se hace algo, criterio que separa afrontar de protegerse",
      "Atribución del éxito=A qué achaca la persona que lo temido no haya ocurrido",
      "Terapeuta como señal=Riesgo que resume la frase «con usted sí me atrevo»",
      "Tranquilizar sin parar=Error de quien guía la exposición, con frases como «no pasa nada»",
      "Práctica a solas=Se programa para que el profesional no sea una señal de seguridad"
    ],
    g: [
      "Para saber si algo es una conducta de seguridad hay que preguntar por su ___.|función|forma|frecuencia",
      "El uso juicioso de las conductas de seguridad lo propusieron ___ y sus colaboradores en 2008.|Rachman|Salkovskis|Craske",
      "Si alguien atribuye el éxito a su amuleto, su creencia de peligro queda ___.|intacta|refutada|debilitada",
      "En un ensayo con 60 personas con miedo a las arañas, el uso juicioso ___ el resultado.|no empeoró|empeoró|duplicó",
      "Terminar la exposición justo cuando sube la ansiedad enseña que había que ___.|huir|aguantar|relajarse"
    ],
    tf: [
      "Respirar despacio puede ser afrontamiento o conducta de seguridad según para qué se haga.|V",
      "Hay consenso en que las conductas de seguridad deben prohibirse desde el primer día.|F|Es un debate abierto: el uso juicioso las permite al principio si ayudan a empezar y se retiran pronto.",
      "La presencia del terapeuta puede funcionar como una señal de seguridad.|V",
      "Marcharse a mitad de una exposición obliga a dejar esa técnica y buscar otra.|F|No es un fracaso. Se vuelve pronto con un paso más pequeño y se pregunta qué predicción pesó más."
    ],
    q: [
      "Lidia va al cine sentada siempre junto a la salida. Nunca le ha pasado nada y dice: «menos mal que me siento ahí». ¿Qué mantiene su miedo?|Atribuir el éxito a su precaución|Haber ido al cine demasiadas veces|Tener un déficit de habilidades sociales|El asiento se lleva el mérito, y la creencia de que el cine es peligroso no llega a ponerse a prueba.",
      "¿Cuál de estas acciones es una conducta de seguridad?|Llevar agua para no desmayarse|Llevar agua porque hace calor|Llevar agua para una caminata larga|Solo en el primer caso se hace para evitar una catástrofe temida. Lo que cuenta es la función.",
      "¿Qué pregunta ayuda más a detectar una conducta de seguridad?|¿Qué pasaría si no lo hicieras?|¿Cuántas veces al día lo haces?|¿Desde qué edad recuerdas hacerlo?|Pregunta por la catástrofe que se intenta evitar, es decir, por la función de la conducta.",
      "Una terapeuta repite «no pasa nada» durante toda la exposición de Rubén. ¿Qué error comete?|Tranquilizar sin parar|Avanzar demasiado deprisa|Violar las expectativas|Es uno de los errores frecuentes al guiar una exposición y a menudo nace del malestar del propio terapeuta."
    ],
    inc: [
      "Sobre cómo guiar una exposición|Conviene repetirla siempre en el mismo sitio|Conviene programar también práctica a solas|Ir demasiado despacio es un error frecuente|Practicar en varios contextos ayuda a que el cambio se mantenga. Repetir siempre en el mismo sitio es un error."
    ],
    seq: [],
    cls: [
      "Misma conducta, distinta función|Sin función de seguridad: respirar despacio para seguir hablando; beber agua porque se tiene sed|Conducta de seguridad: respirar despacio para que no dé un infarto; ensayar cada frase para no hacer el ridículo"
    ] }
] },
{ n: 10, t: "Cambiar lo que se hace", cap: 3, pir: "alta", mods: [
  { t: "Activación conductual",
    tip: "Ferster y Lewinsohn explicaron la depresión como una pérdida de refuerzo positivo contingente a la conducta. La activación conductual trabaja de fuera hacia dentro: actuar según el plan y no según el ánimo. Las actividades se eligen por su función y su valor, no solo por ser agradables. En el ensayo COBRA, con 440 adultos, no fue inferior a la TCC y resultó más barata.",
    v: [
      "Activación conductual=Recuperar actividades con función y valor para mejorar el ánimo",
      "Ferster y Lewinsohn=Explicaron la depresión como pérdida de refuerzo positivo contingente",
      "De fuera hacia dentro=Actuar según el plan y no según el ánimo",
      "TRAP=Trampa formada por disparador, respuesta emocional y evitación",
      "TRAC=Mismo disparador y misma respuesta, con afrontamiento alternativo",
      "Actividades de dominio=Las que permiten sentirse capaz",
      "Escalonar=Empezar por lo que se puede hacer en un día malo",
      "Ensayo COBRA=Comparó activación conductual y TCC en 440 adultos (Richards et al., 2016)"
    ],
    g: [
      "En la activación conductual se programan actividades de agrado, de dominio y de ___.|conexión con otros|relajación muscular|exposición gradual",
      "En las siglas TRAP y TRAC, lo que cambia es ___.|la conducta posterior|el disparador inicial|la respuesta emocional",
      "En el ensayo COBRA, la activación conductual y la TCC se diferenciaron en ___ puntos del PHQ-9.|0,1|2,6|6,1",
      "Frente a control, la activación conductual obtuvo una SMD de ___, con estudios de calidad baja.|−0,74|−0,34|−0,15",
      "La activación conductual renació como tratamiento completo tras el estudio de componentes de ___.|Jacobson|Lewinsohn|Meichenbaum"
    ],
    tf: [
      "En la depresión, la motivación suele llegar después de empezar a actuar.|V",
      "La activación conductual consiste en llenar la semana de actividades agradables.|F|Se eligen por su función y su valor. Llamar al banco no apetece y puede desatascar más que ir al cine.",
      "En el ensayo COBRA, la activación la aplicaron profesionales con más formación en psicoterapia que los de la TCC.|F|Tenían menos formación en psicoterapia. Por eso resultó más barata y más fácil de extender.",
      "Está en debate cuánto del beneficio de la activación se debe al refuerzo o a reducir la evitación.|V"
    ],
    q: [
      "Julián llega del trabajo, se siente vacío y se acuesta sin cenar. Acuerda pasear diez minutos al llegar, aunque siga vacío. ¿Qué ha cambiado?|La evitación por un afrontamiento|El disparador por otro más fácil|La emoción por un pensamiento|Es el paso de TRAP a TRAC: el disparador y la respuesta emocional son los mismos, y cambia lo que hace después.",
      "¿Qué plan respeta mejor la lógica de la activación conductual?|Regar las plantas el martes a las diez|Regar las plantas cuando mejore el ánimo|Regar las plantas al sentirse con energía|Es un plan concreto y no depende del ánimo. Esperar a encontrarse mejor es justo lo contrario.",
      "¿Qué conclusión permite el ensayo COBRA, que comparó activación conductual y TCC?|La activación no fue inferior y costó menos|La activación fue muy superior, pero costó más|Ambas fueron ineficaces frente a la espera|La diferencia fue de 0,1 puntos en el PHQ-9 y la activación resultó más barata.",
      "Para Ferster y Lewinsohn, ¿qué se pierde en la depresión?|Refuerzo positivo por lo que se hace|Refuerzo negativo por lo que se evita|Expectativa de eficacia ante la tarea|Lo que uno hace deja de tener buenas consecuencias: se pierde refuerzo positivo contingente a la conducta."
    ],
    inc: [
      "Sobre la activación conductual|Exige recuperar antes las ganas|Empieza registrando actividad y ánimo|Detecta la evitación y le busca alternativa|Parte de un plan pequeño y con sentido, no de las ganas. La motivación suele llegar después."
    ],
    seq: [
      "Pasos de la activación conductual|Registrar actividad y ánimo>Aclarar valores y metas>Programar actividades>Escalonar>Detectar la evitación>Resolver los obstáculos"
    ],
    cls: [
      "Tipo de actividad|Agrado: escuchar música; saborear un café al sol|Dominio: presentar una reclamación; reparar una silla|Conexión: llamar a una amiga; comer con una hermana"
    ] },
  { t: "Resolver problemas paso a paso",
    tip: "La terapia de solución de problemas parte de D'Zurilla y Goldfried (1971) y distingue la orientación al problema del estilo de resolución. Sus pasos son definir, generar alternativas, decidir, y aplicar y comprobar. Va bien con problemas reales y modificables. En depresión, el efecto medio pasó de 0,79 a 0,34 al mirar solo los estudios con bajo riesgo de sesgo.",
    v: [
      "Solución de problemas=Terapia que enseña a definir, buscar opciones, decidir y comprobar",
      "Orientación al problema=Actitud de partida, positiva o negativa, ante una dificultad",
      "Orientación negativa=Partir de la idea «esto me supera»",
      "Estilo racional=Avanzar de forma ordenada, sin impulsividad ni evitación",
      "Definir el problema=Convertir una queja vaga en una meta concreta con cifras y plazo",
      "Generar alternativas=Reunir muchas opciones sin juzgarlas todavía",
      "Decidir=Valorar pros, contras, plazo y qué depende de uno",
      "Aplicar y comprobar=Probar la opción elegida y volver al paso dos si no funciona"
    ],
    g: [
      "La actitud «es un reto, tendrá alguna salida» refleja una ___ positiva al problema.|orientación|resolución|atribución",
      "Al generar alternativas conviene ___ cada opción.|no juzgar todavía|descartar enseguida|puntuar de inmediato",
      "Si la solución aplicada no funciona, se vuelve al paso de ___.|generar alternativas|definir el problema|aplicar y comprobar",
      "En depresión, el efecto medio de la solución de problemas quedó en ___ en los estudios con bajo riesgo de sesgo.|0,34|0,79|0,94",
      "Los estilos de resolución de problemas son racional, impulsivo y ___.|evitativo|positivo|negativo"
    ],
    tf: [
      "«No tengo dinero» es una definición suficiente para empezar a resolver el problema.|F|Es demasiado vaga. Hay que concretar cuánto falta y para cuándo, y definir la meta.",
      "El error más común es saltar de la definición a la aplicación con la primera idea.|V",
      "La solución de problemas es la mejor opción ante un diagnóstico irreversible.|F|Con lo que no se puede cambiar, insistir agota. Ayudan más el apoyo, la aceptación y el sentido.",
      "Orientación al problema y estilo de resolución son dos aspectos distintos.|V"
    ],
    q: [
      "Farid dice: «mi casa es un desastre». ¿Cuál sería una buena definición del problema?|El fregadero gotea y necesito arreglarlo el lunes|Mi vida entera está desordenada desde hace años|Debería haber elegido otra casa cuando pude|Es concreta, tiene plazo y admite soluciones. Las otras dos no permiten buscar alternativas.",
      "Ante una avería, Sonia compra lo primero que ve sin comparar. ¿Qué estilo de resolución muestra?|Impulsivo|Evitativo|Racional|Actúa con la primera idea, sin generar ni valorar alternativas. El estilo evitativo aplazaría el problema.",
      "¿Qué enseña el paso de 0,79 a 0,34 en los estudios de solución de problemas en depresión?|Que el efecto encoge al exigir calidad|Que la terapia deja de servir con los años|Que el efecto crece con muestras pequeñas|El 0,34 procede solo de los estudios con bajo riesgo de sesgo (Cuijpers et al., 2018).",
      "Una trabajadora sufre acoso laboral. ¿Qué enfoque es más adecuado?|Ayudarla con un plan y que la empresa actúe|Enseñarle a resolverlo todo sin implicar a nadie|Pedirle que cambie primero su orientación|No conviene cargar sobre una persona lo que es responsabilidad de otros, aunque un plan pueda ayudarla."
    ],
    inc: [
      "Sobre la solución de problemas|Se evalúa cada alternativa mientras se genera|Va bien con problemas reales y modificables|Distingue la actitud del estilo de resolución|Primero se generan alternativas sin juzgarlas. Los pros y contras se valoran después, al decidir."
    ],
    seq: [
      "Pasos de la solución de problemas|Definir el problema y la meta>Generar alternativas sin juzgarlas>Decidir según pros, contras y plazo>Aplicar y comprobar"
    ],
    cls: [
      "Orientación o estilo|Orientación al problema: positiva; negativa|Estilo de resolución: racional; impulsivo; evitativo"
    ] },
  { t: "Ensayar habilidades",
    tip: "Antes de entrenar una habilidad hay que saber si falta (déficit de adquisición) o si está y algo la frena (déficit de ejecución). El entrenamiento va de las instrucciones a la práctica fuera de la consulta, sin la cual se queda en teatro. Moldeamiento es reforzar aproximaciones y modelado es aprender imitando. La asertividad no es segura en todas partes, por ejemplo con una pareja violenta.",
    v: [
      "Déficit de adquisición=No se ha aprendido la habilidad y hay que enseñarla",
      "Déficit de ejecución=Se sabe hacer, pero el miedo o la falta de refuerzo lo impiden",
      "Modelado=Aprender imitando a otra persona",
      "Moldeamiento=Reforzar aproximaciones sucesivas a la conducta final",
      "Encadenamiento=Unir en una secuencia pasos ya conocidos",
      "Desvanecimiento=Retirar ayudas poco a poco",
      "Ensayo de conducta=Practicar la habilidad dentro de la sesión",
      "Asertividad=Expresar lo que se necesita sin pisar los derechos ajenos"
    ],
    g: [
      "La asertividad se suele situar entre el estilo pasivo y el ___.|agresivo|evitativo|impulsivo",
      "Dejar de sujetar poco a poco la bicicleta de una niña es un ejemplo de ___.|desvanecimiento|moldeamiento|encadenamiento",
      "Aprender a vestirse prenda a prenda, uniendo pasos ya conocidos, es ___.|encadenamiento|moldeamiento|modelado",
      "En el entrenamiento en habilidades sociales, tras las instrucciones viene el ___.|modelado|ensayo|refuerzo",
      "La fórmula asertiva sencilla es describir, expresar, ___ y señalar una consecuencia positiva.|pedir|exigir|ceder"
    ],
    tf: [
      "Muchas personas con ansiedad social tienen habilidades y lo que las frena es el miedo.|V",
      "El moldeamiento consiste en aprender una conducta viendo cómo la hace otra persona.|F|Eso es modelado. El moldeamiento refuerza aproximaciones sucesivas a la conducta final.",
      "Una respuesta asertiva bien construida es segura con cualquier interlocutor.|F|Con una pareja violenta o un jefe que toma represalias puede aumentar el peligro.",
      "Tras el ensayo de conducta conviene dar información concreta sobre lo que se ha hecho.|V"
    ],
    q: [
      "Teo charla con gracia con sus abuelos, pero enmudece ante desconocidos. ¿Qué indica?|Déficit de ejecución|Déficit de adquisición|Déficit de autoevaluación|Tiene la habilidad y algo la frena, así que hay que trabajar el freno en lugar de enseñarle a conversar.",
      "Una monitora felicita a Noa por tocar el agua, después por meter los pies y más tarde por sumergirse. ¿Qué técnica usa?|Moldeamiento|Modelado|Encadenamiento|Refuerza aproximaciones sucesivas. No hay imitación ni unión de pasos ya aprendidos.",
      "En la fórmula asertiva, ¿qué función cumple «Estoy agotada»?|Expresar|Describir|Pedir|Expresa cómo se siente. Describir sería contar los hechos, como «he hecho tres turnos de noche».",
      "¿Qué paso evita que el entrenamiento en habilidades «se quede en teatro»?|La práctica fuera de la consulta|El modelado por parte del terapeuta|La repetición dentro de la misma sesión|Lo ensayado en sesión tiene que llevarse a la vida real. Es la asociación más importante de la secuencia."
    ],
    inc: [
      "Sobre las habilidades sociales|Quien sufre abuso lo sufre por no saber decir que no|El entrenamiento incluye refuerzo de los avances|Un déficit de adquisición exige enseñar la conducta|Nunca debe insinuarse. La responsabilidad del abuso no es de quien lo sufre."
    ],
    seq: [
      "Entrenamiento en habilidades sociales|Instrucciones breves>Modelado>Ensayo de conducta>Información concreta>Refuerzo de los avances>Repetición con variaciones>Práctica fuera de la consulta"
    ],
    cls: [
      "Términos que se confunden|Moldeamiento: premiar que se acerque un poco más a la piscina; reforzar un sonido y luego una sílaba|Modelado: ver cómo se tira otra persona; imitar un saludo|Encadenamiento: vestirse prenda a prenda; unir los pasos de una receta"
    ] },
  { t: "Autocontrol y autoinstrucciones",
    tip: "El autocontrol de Kanfer y Rehm tiene tres fases: autoobservación, autoevaluación y autorrefuerzo. Las autoinstrucciones de Meichenbaum y Goodman (1971) van de la voz del adulto al lenguaje interno en cinco pasos. En las técnicas de contingencias, el tiempo fuera retira un rato breve el acceso al refuerzo y no es aislar. La reversión del hábito combina conciencia, respuesta incompatible y apoyo social.",
    v: [
      "Autoevaluación=Comparar lo que hago con un criterio razonable",
      "Autorrefuerzo=Reconocerse lo logrado, tercera fase del autocontrol",
      "Control de estímulos=Cambiar el ambiente antes de pedir más fuerza de voluntad",
      "Intenciones de implementación=Planes con formato «si…, entonces…» (Gollwitzer)",
      "Economía de fichas=Se ganan puntos canjeables por premios acordados",
      "Coste de respuesta=Pérdida de un reforzador ya obtenido",
      "Tiempo fuera=Retirar durante un rato breve el acceso a lo que refuerza",
      "Reversión del hábito=Conciencia, respuesta incompatible y apoyo social (Azrin y Nunn)"
    ],
    g: [
      "Las autoinstrucciones se enseñaron en 1971 a niños ___.|impulsivos|depresivos|con tics",
      "Dejar el móvil en la cocina por la noche es un ejemplo de ___.|control de estímulos|coste de respuesta|autorrefuerzo",
      "Para los tics existe un programa más amplio que la reversión del hábito, conocido por las siglas ___.|CBIT|TRAC|EPR",
      "En la reversión del hábito, cerrar el puño al notar la mano subir hacia el pelo es la ___.|respuesta incompatible|toma de conciencia|señal de seguridad",
      "Un acuerdo escrito sobre qué se hará y qué se obtendrá es un ___.|contrato de contingencias|coste de respuesta|control de estímulos"
    ],
    tf: [
      "En las autoinstrucciones, el susurro va entre la voz alta y el lenguaje interno.|V",
      "El tiempo fuera consiste en encerrar al niño hasta que se calme.|F|Es retirar un rato breve el acceso a lo que refuerza. No es encerrar, aislar ni humillar.",
      "La reversión del hábito se usa en tics y en la tricotilomanía.|V",
      "En la depresión suele fallar solo el autorrefuerzo, y las otras fases del autocontrol se conservan.|F|A menudo fallan las tres: se mira lo malo, se exige demasiado y no se celebra nada."
    ],
    q: [
      "En clase de Gael, romper una norma supone entregar dos de las fichas ganadas esa mañana. ¿Qué técnica es?|Coste de respuesta|Tiempo fuera de reforzamiento|Contrato de contingencias|Pierde un reforzador ya obtenido. En el tiempo fuera se retira durante un rato el acceso a lo que refuerza.",
      "«Si termino de cenar, entonces preparo la mochila». ¿Qué es este plan?|Una intención de implementación|Un contrato de contingencias|Una fase de autoevaluación|El formato «si…, entonces…» de Gollwitzer decide por adelantado el momento más débil.",
      "Una niña hace un puzle mientras una adulta le va diciendo los pasos. En las autoinstrucciones, ¿qué viene después?|Hacerlo hablándose en voz alta|Hacerlo hablándose en susurros|Observar cómo lo hace la adulta|Es el segundo paso, con guía del adulto. El tercero es hacerlo con la propia voz, y luego vienen susurro y silencio.",
      "Darío nota que se muerde las uñas al leer y aprende a detectar la primera señal. ¿Qué pieza de la reversión del hábito es?|Tomar conciencia|Respuesta incompatible|Apoyo social|Detectar las señales previas es tomar conciencia. Después se añade una respuesta incompatible con el hábito."
    ],
    inc: [
      "Sobre el autocontrol|Empieza por el autorrefuerzo|Incluye la autoobservación|Pide un criterio razonable|Empieza por observarse. Después se compara con un criterio y, al final, se reconoce lo logrado."
    ],
    seq: [
      "Autoinstrucciones de Meichenbaum y Goodman|El adulto hace la tarea hablando en voz alta>El niño la hace guiado por el adulto>El niño la hace en voz alta>La hace en susurros>La hace en silencio"
    ],
    cls: [
      "Técnica de contingencias|Economía de fichas: ganar puntos y cambiarlos por un premio|Coste de respuesta: perder puntos ya ganados|Tiempo fuera: salir un rato breve del juego que refuerza"
    ] }
] },
{ n: 11, t: "Que el cambio dure", cap: 3, pir: "alta", mods: [
  { t: "Generalizar no es automático",
    tip: "Un cambio puede extenderse a otras situaciones (generalización de estímulos), a otras conductas parecidas (de respuestas) o durar en el tiempo (mantenimiento). No ocurre solo, porque fuera cambian las señales y las consecuencias. Por eso se programa desde la primera sesión. La pregunta decisiva es qué obtendrá la persona allí por hacerlo.",
    v: [
      "Generalización de estímulos=La conducta aparece en otras situaciones o con otras personas",
      "Generalización de respuestas=Aparecen conductas parecidas que no se entrenaron",
      "Mantenimiento=El cambio dura en el tiempo",
      "Discriminación=Enseñar cuándo conviene una conducta y cuándo no",
      "¿Dónde tiene que ocurrir?=Pregunta sobre los lugares de la vida real en que hará falta la conducta",
      "¿Quién estará delante?=Pregunta sobre las personas presentes cuando haga falta la conducta",
      "¿Qué obtendrá allí?=Pregunta decisiva, sobre las consecuencias que tendrá la conducta fuera",
      "Programar desde el inicio=Regla para extender el cambio, que no es un añadido del final"
    ],
    g: [
      "La generalización debe programarse desde la ___ sesión.|primera|última|cuarta",
      "Que lo aprendido se quede pegado al contexto de la consulta recuerda a la ___ del miedo.|renovación|habituación|readquisición",
      "Que un niño grite «¡no!» ante un desconocido que le agarra y no ante su abuela es ___.|discriminación|mantenimiento|desvanecimiento",
      "Seguir usando una habilidad un año después de aprenderla es ___.|mantenimiento|generalización de respuestas|generalización de estímulos",
      "Si fuera de la consulta nadie responde bien a la conducta nueva, lo esperable es que ___.|se apague|se generalice|se mantenga"
    ],
    tf: [
      "Que alguien hable con soltura en la consulta y calle en clase indica que la terapia ha fracasado.|F|No es un fracaso: ha aprendido algo en un sitio y falta extenderlo a otros.",
      "La discriminación es un defecto del aprendizaje que conviene corregir.|F|A veces interesa que una conducta aparezca solo en ciertos lugares. Se enseña cuándo sí y cuándo no.",
      "Fuera de la consulta cambian tanto las señales como las consecuencias.|V",
      "Quien aprende a hacer preguntas y empieza también a opinar muestra generalización de respuestas.|V"
    ],
    q: [
      "Amparo aprendió a pedir la vez en la panadería y ahora la pide igual en el ambulatorio. ¿Qué muestra?|Generalización de estímulos|Generalización de respuestas|Mantenimiento del cambio|La conducta es la misma y cambia la situación. Si apareciera otra conducta parecida, sería de respuestas.",
      "Ramiro se relaja en un sillón con música, pero no lo logra en el autobús. ¿Qué cambio en la práctica le ayudaría más?|Practicar de pie y con ruido|Practicar más horas en el sillón|Practicar con una música más lenta|La práctica debe parecerse a la vida real, donde no habrá sillón ni silencio.",
      "Al planificar una técnica, ¿qué pregunta es la decisiva para que el cambio se extienda?|Qué obtendrá allí por hacerlo|Dónde tendrá que hacerlo|Quién estará delante|Las tres importan, pero si la conducta no obtiene una buena respuesta fuera, se apagará.",
      "Olga aprendió a dar las gracias y empieza también a hacer cumplidos sin que nadie se lo enseñe. ¿Qué muestra?|Generalización de respuestas|Generalización de estímulos|Discriminación de estímulos|Aparece una conducta distinta y parecida que no se había entrenado."
    ],
    inc: [
      "Sobre la generalización|Se trabaja solo al final del tratamiento|Depende de lo que ocurra fuera de la consulta|Puede afectar a situaciones y a conductas|Se programa desde la primera sesión. No es un añadido del final."
    ],
    seq: [],
    cls: [
      "Tres formas de extender un cambio|De estímulos: saludar en casa y también en el trabajo; pedir ayuda a otro profesor|De respuestas: de preguntar a opinar; de pedir ayuda a ofrecerla|Mantenimiento: seguir caminando un año después"
    ] },
  { t: "Las nueve categorías de Stokes y Baer",
    tip: "Stokes y Baer (1977) agruparon en nueve categorías cómo trataban la generalización los estudios de conducta. La primera, entrenar y esperar, no programa nada. Ejemplos suficientes añade más casos y entrenar con flexibilidad hace cada práctica menos rígida. La de las contingencias naturales suele dar el cambio más estable.",
    v: [
      "Entrenar y esperar=No programar nada y comprobar si el cambio aparece en otros sitios",
      "Modificación secuencial=Si no se generaliza, entrenar también en el siguiente sitio",
      "Contingencias naturales=Enseñar lo que el entorno ya va a reforzar",
      "Ejemplos suficientes=Practicar con varias situaciones, personas y materiales",
      "Entrenar con flexibilidad=Variar las condiciones de cada práctica, sin rigidez",
      "Contingencias indiscriminables=Que no se sepa cuándo llegará el refuerzo",
      "Estímulos comunes=Llevar a la sesión elementos de la vida real",
      "Mediar la generalización=Usar una señal que la persona lleva consigo"
    ],
    g: [
      "Stokes y Baer publicaron su revisión sobre la generalización en ___.|1977|1971|1985",
      "Llevar en el móvil una frase que recuerde qué hacer es ___ la generalización.|mediar|esperar|entrenar",
      "Reforzar que la conducta aparezca en sitios nuevos es entrenar a ___.|generalizar|discriminar|esperar",
      "Enseñar a saludar funciona porque la gente contesta: es un caso de contingencias ___.|naturales|indiscriminables|secuenciales",
      "Un refuerzo intermitente o con retraso sirve para crear contingencias ___.|indiscriminables|naturales|comunes"
    ],
    tf: [
      "Las nueve categorías de Stokes y Baer son nueve formas de programar la generalización.|F|La primera, entrenar y esperar, no programa nada: solo comprueba si la generalización aparece.",
      "La modificación secuencial actúa después de comprobar que no ha habido generalización.|V",
      "Entrenar con flexibilidad significa practicar con más personas y más lugares.|F|Eso es ejemplos suficientes. La flexibilidad varía cada práctica: la hora, el tono o el orden.",
      "La categoría de contingencias naturales suele dar el cambio más estable.|V"
    ],
    q: [
      "Para ensayar una entrevista de trabajo, Paula practica con su hermano, con una vecina y con un antiguo jefe. ¿Qué categoría es?|Ejemplos suficientes|Estímulos comunes|Entrenar con flexibilidad|Añade más casos, con personas distintas. La flexibilidad cambiaría las condiciones de cada práctica.",
      "Un terapeuta lleva a la sesión el uniforme y la caja registradora que Samir usará en su empleo. ¿Qué categoría es?|Estímulos comunes|Contingencias naturales|Mediar la generalización|Introduce en la sesión elementos de la vida real. Mediar sería llevar una señal consigo fuera.",
      "Un equipo enseña a Vera a pedir turno en el colegio, ve que no lo hace en el club y entrena también allí. ¿Qué categoría es?|Modificación secuencial|Entrenar y esperar|Entrenar a generalizar|Primero comprueba que no se generaliza y luego entrena en el siguiente sitio.",
      "¿Qué distingue a las contingencias naturales de las indiscriminables?|Usan refuerzos que ya existen fuera|Retrasan la llegada del refuerzo|Ocultan cuándo llegará el premio|Las indiscriminables juegan con cuándo llega el refuerzo. Las naturales aprovechan el que ya da el entorno."
    ],
    inc: [
      "Sobre las categorías de Stokes y Baer|Con ejemplos suficientes se oculta cuándo llega el premio|Mediar supone llevar una señal consigo|Los estímulos comunes acercan la vida real a la sesión|Eso son las contingencias indiscriminables. Ejemplos suficientes es practicar con varias situaciones, personas y materiales."
    ],
    seq: [],
    cls: [
      "Identifica la categoría|Ejemplos suficientes: practicar ante tres públicos distintos; probar con varios materiales|Entrenar con flexibilidad: cambiar la hora y el tono; variar el orden de la práctica|Mediar: tarjeta en la cartera; frase propia en el móvil"
    ] },
  { t: "Autonomía y entorno",
    tip: "El objetivo es que el terapeuta sobre. Para lograrlo se cuenta con personas del entorno, se entrena el autocontrol, se retiran los apoyos poco a poco y se pide a la persona que explique su propio tratamiento. Quien ayuda necesita el acuerdo de la persona y una función concreta, sin vigilar. Si el entorno castiga el cambio, no basta con pedir más esfuerzo, y si hay violencia la prioridad es la protección.",
    v: [
      "Desvanecimiento=Retirar los apoyos de forma gradual",
      "Persona de apoyo=Ayuda con el acuerdo de quien consulta y una función concreta",
      "Vigilante=Papel que no debe asumir la familia, como preguntar cada noche por los ejercicios",
      "Preparar el ambiente=Dejar a mano lo que ayuda y apartar lo que estorba",
      "Refuerzo más natural=Pasar del «muy bien» de la terapeuta a una charla agradable con un compañero",
      "Explicar el tratamiento=Contar qué ha servido y cómo se repetiría sin ayuda",
      "Entorno que castiga=Responde al cambio con vacío o rechazo, como dejar de hablar a la persona",
      "Barreras sociales=Distancia, falta de dinero o cuidados que impiden mantener un cambio"
    ],
    g: [
      "Pasar de sesiones semanales a quincenales y luego a mensuales es un ejemplo de ___.|desvanecimiento|encadenamiento|moldeamiento",
      "Si en casa hay violencia, la prioridad es la ___.|protección|asertividad|exposición",
      "Una persona de apoyo debe tener una función ___.|concreta|de vigilancia|terapéutica",
      "Al avanzar el tratamiento conviene dar menos indicaciones y hacer más ___.|preguntas|advertencias|correcciones",
      "Vivir lejos o no poder pagar el autobús es una barrera ___, no un problema de voluntad.|social|motivacional|cognitiva"
    ],
    tf: [
      "Contar con la pareja como apoyo exige que la persona que consulta esté de acuerdo.|V",
      "Preguntar cada noche «¿has hecho los ejercicios?» es la mejor forma de ayudar.|F|Convierte a quien ayuda en vigilante y suele estropear más de lo que arregla.",
      "Si el entorno castiga el cambio, lo indicado es animar a la persona a esforzarse más.|F|Las salidas son trabajar con el entorno, buscar otros entornos o cambiar la meta o el ritmo.",
      "Quien puede explicar su propio tratamiento puede repetirlo.|V"
    ],
    q: [
      "El padre de Inés la acompaña hasta la puerta de la biblioteca y se marcha, como acordaron. ¿Por qué es un buen apoyo?|Tiene una función concreta y pactada|Evita que Inés sienta ansiedad|Comprueba que Inés cumple el plan|Hay acuerdo y una tarea delimitada. No vigila ni hace de terapeuta.",
      "Bruno deja de meterse en peleas y su grupo de amigos lo aparta. ¿Qué respuesta es adecuada?|Buscar entornos que valoren el cambio|Insistirle en que se esfuerce más|Retirar de golpe todos los apoyos|Cuando el entorno castiga el cambio, se trabaja con él si es posible, se buscan otros o se ajusta la meta.",
      "¿Qué ejemplo muestra un refuerzo cada vez más natural?|Del elogio de la terapeuta a una charla grata|De una charla grata al elogio de la terapeuta|De una ficha semanal a dos fichas semanales|Los apoyos se retiran para que mantengan el cambio las consecuencias que ya ofrece la vida diaria.",
      "¿Qué pregunta fomenta más la autonomía al avanzar el tratamiento?|¿Qué harías tú aquí?|¿Has hecho lo que te pedí?|¿Quieres que lo decida yo?|Se dan menos indicaciones y se hacen más preguntas, para que la persona dirija su propio cambio."
    ],
    inc: [
      "Sobre las personas del entorno|Conviene que actúen como terapeutas en casa|Deben contar con el acuerdo de la persona|Pueden ser familiares, profesores o entrenadores|No deben convertirse ni en vigilantes ni en terapeutas. Su papel es una función concreta y acordada."
    ],
    seq: [],
    cls: [
      "Caminos hacia la autonomía|Entrenar el autocontrol: observarse; reconocerse lo logrado; borrar la aplicación que roba las noches|Retirar apoyos: espaciar las sesiones; dar menos indicaciones|Contar con el entorno: un amigo que acompaña hasta la puerta; una entrenadora con una tarea acordada"
    ] },
  { t: "Recaídas y cierre",
    tip: "Recaída es la vuelta del mismo episodio antes de la recuperación, y recurrencia, un episodio nuevo después. Un desliz es un tropiezo puntual, y leerlo como fracaso total empuja a recaer (Marlatt y Gordon, 1985). Las intervenciones de prevención reducen en torno a un tercio el riesgo de nuevas crisis depresivas. El cierre se anuncia pronto, atribuye el cambio a la persona y deja la puerta abierta.",
    v: [
      "Respuesta=Mejoría importante, aunque queden síntomas",
      "Remisión=Los síntomas casi han desaparecido",
      "Recuperación=Ausencia casi total de síntomas que se mantiene en el tiempo",
      "Recaída=Vuelve el mismo episodio antes de la recuperación",
      "Recurrencia=Aparece un episodio nuevo tras la recuperación",
      "Desliz=Tropiezo puntual que no supone volver al patrón anterior",
      "Violación de la abstinencia=Leer un tropiezo como fracaso total y abandonar el esfuerzo",
      "Sesiones de refuerzo=Una o dos citas acordadas al cerrar el tratamiento"
    ],
    g: [
      "Tras responder a la terapia cognitiva en la fase aguda de la depresión, recae el ___ a los dos años.|54 %|29 %|12 %",
      "La prevención de recaídas diseñada para la depresión reduce el riesgo en torno a ___.|un tercio|la mitad|tres cuartos",
      "El riesgo de recaída en depresión aumenta con los síntomas residuales y con los ___ previos.|episodios|deslices|terapeutas",
      "Marlatt y ___ describieron el efecto de violación de la abstinencia.|Gordon|Goodman|Nezu",
      "En el cierre conviene atribuir el cambio a ___.|la persona|la técnica|la terapeuta"
    ],
    tf: [
      "Un cigarrillo aislado tras dos meses sin fumar es un desliz, no necesariamente una recaída.|V",
      "Recurrencia es que vuelva el mismo episodio antes de la recuperación.|F|Eso es recaída. La recurrencia es un episodio nuevo que aparece tras la recuperación.",
      "La «recaída programada» es útil en adicciones graves si se hace de forma controlada.|F|Nunca en adicciones graves, trastornos alimentarios, autolesiones o riesgo suicida. Solo en contextos seguros.",
      "Los síntomas residuales parecen un buen criterio para decidir a quién ofrecer prevención de recaídas en depresión.|V"
    ],
    q: [
      "Matías llevaba tres años recuperado de una depresión y ahora presenta otra. ¿Qué término corresponde?|Recurrencia|Recaída|Desliz|Es un episodio nuevo tras la recuperación. La recaída sería la vuelta del mismo episodio antes de recuperarse.",
      "Tras un mes sin apostar, Nuria compra un boleto y piensa: «lo he estropeado todo, ya da igual». ¿Qué ilustra?|El efecto de violación de la abstinencia|Una situación de alto riesgo social|La falta de habilidades de afrontamiento|Interpretar el desliz como prueba de fracaso total empuja a la recaída (Marlatt y Gordon, 1985).",
      "¿Qué contenido es propio de un plan de prevención de recaídas?|Señales tempranas y a quién llamar|Lista de diagnósticos ya descartados|Promesa escrita de no volver a recaer|El plan recoge señales, situaciones de riesgo, qué funcionó, a quién llamar y cuándo pedir ayuda profesional.",
      "Al cerrar el tratamiento, ¿qué mensaje es más adecuado?|Volver no es fracasar|Volver indicaría que no sirvió|Volver solo tendría sentido en una urgencia|Se deja la puerta abierta. Las recaídas son frecuentes en la depresión y no prueban que la terapia no sirviera."
    ],
    inc: [
      "Sobre las recaídas en la depresión|Recaer demuestra que la terapia no sirvió|Conviene detectar pronto las señales de alerta|Preparar las recaídas es parte del tratamiento|Son frecuentes incluso tras responder a la terapia. Detectarlas pronto y usar el plan es parte de lo aprendido."
    ],
    seq: [
      "Preparar el cierre|Repasar los logros con datos>Atribuir el cambio a la persona>Hablar de lo que queda pendiente>Acordar sesiones de refuerzo>Dejar la puerta abierta"
    ],
    cls: [
      "Curso de la depresión|Recaída: vuelve el mismo episodio; aún no había recuperación|Recurrencia: episodio nuevo; ya había recuperación|Respuesta: mejoría importante; aún quedan síntomas"
    ] }
] },
{ n: 12, t: "¿Funciona? Leer la evidencia", cap: 4, pir: "alta", mods: [
  { t: "Niveles y grados",
    tip: "El nivel de evidencia valora la calidad de los estudios, y el grado de recomendación, la fuerza del consejo. En la revisión española de 2021, la TCC tiene nivel 1++ y grado A en depresión, ansiedad generalizada, pánico, ansiedad social, fobia específica y trastorno obsesivo-compulsivo. En psicosis se queda en 1+. Un grado A no indica cuánta gente mejora.",
    v: [
      "Nivel de evidencia=Calidad de los estudios y su riesgo de sesgo",
      "Grado de recomendación=Fuerza del consejo clínico, de la A a la D",
      "Nivel 1++=Metaanálisis o ensayos aleatorizados con muy poco riesgo de sesgo",
      "Nivel 2=Estudios de cohortes o de casos y controles",
      "Nivel 3=Estudios no analíticos, como series de casos",
      "Nivel 4=Opinión de expertos",
      "GRADE=Sistema que valora la certeza como alta, moderada, baja o muy baja",
      "Chambless y Hollon (1998)=Hablaron de tratamientos bien establecidos, probablemente eficaces y experimentales"
    ],
    g: [
      "En la revisión española de 2021, la TCC para la psicosis figura con nivel ___ y grado A.|1+|1++|2++",
      "En GRADE, un ensayo aleatorizado empieza con certeza ___ y puede perderla si tiene problemas.|alta|moderada|baja",
      "En la revisión española de 2021, la terapia interpersonal para la depresión tiene nivel ___.|1+|1++|2+",
      "Las revisiones de tratamientos publicadas en Psicothema en 2021 las coordinó ___.|Fonseca-Pedrero|Cano-Vindel|Chambless",
      "En el estrés postraumático, la revisión española de 2021 daba nivel 1++ a ___.|la exposición prolongada|el procesamiento cognitivo|la terapia EMDR"
    ],
    tf: [
      "La fuerza del consejo clínico se expresa con el nivel de evidencia.|F|La fuerza del consejo es el grado de recomendación. El nivel se refiere a la calidad de los estudios.",
      "Que falten estudios sobre un tratamiento no demuestra que no funcione.|V",
      "Un tratamiento con grado A cura a casi todas las personas que lo reciben.|F|El grado A indica una recomendación sólida, no el porcentaje de personas que mejora.",
      "En la revisión española de 2021, la activación conductual tiene nivel 1++ en depresión.|V"
    ],
    q: [
      "Una guía se apoya en una serie de ocho casos sin grupo de control. ¿Qué nivel de evidencia le corresponde?|Nivel 3|Nivel 4|Nivel 2+|Las series de casos son estudios no analíticos. El nivel 4 es la opinión de expertos, y el 2, cohortes y casos y controles.",
      "En ansiedad generalizada, ¿qué tratamiento tenía nivel 1++ en la revisión española de 2021?|La TCC|La psicoeducación|La relajación aplicada|La relajación aplicada y la psicoeducación figuraban con nivel 1+, también con grado A.",
      "¿Qué diferencia a un ensayo de nivel 1+ de uno de nivel 1−?|El riesgo de sesgo|El tamaño del efecto|El número de diagnósticos|Ambos son ensayos o revisiones: el 1+ tiene riesgo de sesgo bajo, y el 1−, alto.",
      "Lucas lee que una terapia tiene grado A y concluye que mejorará el 90 % de los pacientes. ¿Qué error comete?|Confundir solidez con porcentaje de mejoría|Confundir el grado con la opinión de expertos|Confundir ensayos clínicos con series de casos|El grado habla de lo firme que es la recomendación, no de cuántas personas mejoran."
    ],
    inc: [
      "Sobre las tablas de tratamientos recomendados|Muestran la situación definitiva de cada terapia|Suelen indicar el nivel y también el grado|Pueden quedarse antiguas con ensayos nuevos|Son una foto del momento en que se publican. Después aparecen ensayos nuevos que pueden cambiarlas."
    ],
    seq: [
      "De más a menos calidad de la evidencia|Nivel 1++>Nivel 1+>Nivel 2++>Nivel 3>Nivel 4"
    ],
    cls: [
      "Nivel en la revisión española de 2021|Nivel 1++: TCC en pánico; exposición en fobia específica; EPR en trastorno obsesivo-compulsivo|Nivel 1+: TCC en psicosis; interpersonal en depresión; EMDR en estrés postraumático"
    ] },
  { t: "Con qué se compara",
    tip: "Un tamaño del efecto es siempre una diferencia, y sin saber frente a qué no dice nada. La lista de espera es el comparador más débil, así que infla las cifras. En ansiedad, la TCC frente a placebo logra un efecto de 0,56. Más de la mitad de las personas no reduce sus síntomas a la mitad, y varios sesgos hinchan los resultados.",
    v: [
      "Comparador=Grupo frente al que se mide el efecto",
      "Lista de espera=El grupo de control más débil, con el que los efectos parecen mayores",
      "Respuesta=Reducción de los síntomas de al menos la mitad",
      "Sesgo de publicación=Los resultados favorables llegan más a las revistas",
      "Lealtad=Preferencia del investigador por una de las terapias",
      "Falta de cegamiento=Quien evalúa sabe quién recibió el tratamiento",
      "Muestras pequeñas=Estudios con pocos participantes, que exageran los efectos",
      "Jauhar et al. (2014)=Vieron que el efecto en psicosis caía a −0,15 con evaluadores cegados"
    ],
    g: [
      "En trastornos de ansiedad, el efecto de la TCC frente a placebo es de ___.|0,56|0,94|0,22",
      "Con control de lista de espera, los efectos de la TCC superan ___.|0,94|2,56|3,11",
      "Cuando los evaluadores no sabían quién recibió la TCC, el efecto en psicosis pasó de −0,33 a ___.|−0,15|−0,65|−0,50",
      "A los 12 meses o más, el efecto de la TCC no fue significativo en ___.|el pánico|la ansiedad social|el estrés postraumático",
      "Cuanto más exigente es el grupo de control, ___ parece el efecto del mismo tratamiento.|menor|mayor|más estable"
    ],
    tf: [
      "Un efecto de 1 frente a lista de espera es mejor que uno de 0,5 frente a placebo.|F|No se pueden comparar directamente, porque los controles son distintos.",
      "Más de la mitad de las personas no alcanza una reducción de los síntomas a la mitad con psicoterapia.|V",
      "La lealtad es un sesgo que consiste en publicar solo los resultados favorables.|F|Eso es el sesgo de publicación. La lealtad es la preferencia del investigador por una terapia.",
      "Los estudios con muestras pequeñas tienden a exagerar los efectos.|V"
    ],
    q: [
      "Un folleto anuncia que un programa logra «un efecto de 1,2». ¿Qué dato falta para interpretarlo?|Frente a qué se comparó|En qué ciudad se aplicó|Cómo se llama la escala|Un tamaño del efecto es una diferencia. Un 1,2 frente a lista de espera no equivale a un 1,2 frente a placebo.",
      "La creadora de una terapia dirige el ensayo y halla mejores datos que otros equipos. ¿Qué sesgo es más probable?|Lealtad|Publicación|Muestra pequeña|Quien inventó o prefiere una terapia suele encontrar mejores datos.",
      "Una revisión de 102 metaanálisis halló 0,34 para la psicoterapia. ¿Por qué no contradice cifras más altas?|Porque cambia el comparador|Porque solo analizó fármacos|Porque excluyó los ensayos aleatorizados|Comparó con placebo o tratamiento habitual. Las cifras más altas suelen proceder de listas de espera.",
      "¿Qué comparador haría parecer mayor el efecto de una misma terapia?|Lista de espera|Placebo|Tratamiento habitual|Es el comparador más débil. Quien espera sabe que aún no está en tratamiento y quizá por eso cambia menos."
    ],
    inc: [
      "Sobre los tamaños del efecto de la TCC|Son los mismos con cualquier grupo de control|Frente al tratamiento habitual son más modestos|Dependen del trastorno que se estudie|El efecto cambia según el comparador: es grande frente a lista de espera y menor frente a controles más exigentes."
    ],
    seq: [],
    cls: [
      "¿Qué sesgo es?|Publicación: un estudio negativo queda en un cajón; las revistas prefieren lo que sale bien|Lealtad: evalúa la terapia quien la inventó; el equipo prefiere una de las terapias|Falta de cegamiento: la evaluadora sabe quién recibió la terapia"
    ] },
  { t: "Formatos: grupo, internet e IA",
    tip: "El formato importa menos de lo que se pensaba. Por internet y con acompañamiento profesional, los resultados se parecen a los presenciales. En depresión, la guía da ventaja al terminar, pero no a los 6 y 12 meses. El ensayo PsicAP mostró que añadir TCC grupal al tratamiento habitual funciona en centros de salud españoles. El ensayo de Therabot es prometedor, con un control débil y solo cuatro semanas.",
    v: [
      "Ensayo PsicAP=Añadió siete sesiones de grupo al tratamiento habitual en atención primaria",
      "Therabot=Asistente generativo probado en 210 personas durante cuatro semanas",
      "Formato guiado=Programa por internet con un profesional que acompaña",
      "Autoayuda sin guía=Formato con un efecto de 0,45 frente a controles en depresión",
      "Karyotaki et al. (2021)=Compararon programas por internet con y sin acompañamiento",
      "Hedman-Lagerlöf et al. (2023)=Hallaron una diferencia de 0,02 entre internet con guía y presencial",
      "Cano-Vindel et al. (2022)=Publicaron el ensayo de TCC grupal con 1.061 pacientes",
      "Heinz et al. (2025)=Publicaron el primer ensayo aleatorizado con un asistente conversacional generativo"
    ],
    g: [
      "En PsicAP, las sesiones grupales añadidas al tratamiento habitual fueron ___.|siete|doce|veinte",
      "En depresión, la ventaja de la guía profesional por internet se concentraba en quienes tenían ___ síntomas al empezar.|más|menos|otros",
      "En el ensayo de Therabot, el grupo de control era ___.|la lista de espera|otra aplicación|un fármaco",
      "Ante ideas de suicidio, en España se puede llamar al ___ o al 112.|024|012|016",
      "En PsicAP, a los 12 meses la mejoría respecto al tratamiento habitual ___.|se redujo sin desaparecer|desapareció por completo|se duplicó en los tres síntomas"
    ],
    tf: [
      "En depresión, la TCC por internet con guía superaba a la no guiada también a los 12 meses.|F|La ventaja se vio al terminar. A los 6 y 12 meses no había diferencia.",
      "El ensayo PsicAP se hizo en centros de salud corrientes.|V",
      "El ensayo de Therabot prueba que cualquier aplicación de conversación sirve para tratar la depresión.|F|Era un sistema supervisado, comparado con lista de espera y durante cuatro semanas.",
      "El ensayo de Therabot dejó abiertas preguntas sobre crisis, privacidad y seguridad.|V"
    ],
    q: [
      "Elsa tiene síntomas depresivos leves y no puede desplazarse. ¿Qué opción es razonable según los datos?|Un buen programa por internet|Esperar hasta que empeore|Solo tratamiento presencial intensivo|Con síntomas leves, un programa por internet, incluso sin guía, puede bastar. Si empeora, conviene pedir ayuda.",
      "¿Qué midió el ensayo PsicAP?|Lo que aporta añadir grupo a lo habitual|La superioridad del grupo sobre el fármaco|La diferencia entre internet y presencial|Comparó el tratamiento habitual con ese mismo tratamiento más siete sesiones de TCC en grupo.",
      "Un titular dice: «La IA cura la depresión como un terapeuta», y cita el ensayo de Therabot. ¿Qué objeción es la más sólida?|Se comparó con una lista de espera|Excluyó a las personas con depresión|Usó un tratamiento de varios años|No se comparó con terapia presencial. El control era una lista de espera, y duró cuatro semanas.",
      "En depresión, ¿qué formato de TCC mostró el efecto más bajo frente a los controles?|Autoayuda sin guía|Pacientes ingresados|Terapia individual|Fue de 0,45, frente a 0,65 con pacientes ingresados y 0,79 de media general."
    ],
    inc: [
      "Sobre los formatos de la TCC|Una aplicación puede sustituir al servicio de urgencias|La guía profesional por internet da resultados cercanos al presencial|El grupo ha funcionado en la atención primaria española|Ninguna aplicación es un servicio de urgencias. Ante ideas de suicidio, 024 o 112."
    ],
    seq: [],
    cls: [
      "Ensayo|PsicAP: 1.061 pacientes; atención primaria; siete sesiones de grupo|Therabot: 210 adultos; cuatro semanas; control en lista de espera"
    ] },
  { t: "Transdiagnóstico y a medida",
    tip: "El Protocolo Unificado de Barlow trabaja lo que comparten los trastornos emocionales y obtuvo resultados equivalentes a los protocolos específicos, con más gente que completó el tratamiento. La terapia modular de Chorpita y Weisz elige módulos ya probados según el problema. No se ha demostrado que los tratamientos transdiagnósticos sean superiores: su ventaja principal es práctica.",
    v: [
      "Protocolo Unificado=Tratamiento de Barlow para lo común a los trastornos emocionales",
      "Terapia modular=Se eligen y ordenan módulos según el problema (Chorpita y Weisz)",
      "Implementación=Estudia cómo llevar a la práctica lo que ya funciona",
      "Protocolo específico=Manual para un solo diagnóstico, del que cambian ejemplos y ritmo",
      "Enfoque transdiagnóstico=Nombre general de los tratamientos dirigidos a procesos comunes a varios trastornos",
      "Weisz et al. (2012)=En 174 menores, la versión modular superó al tratamiento habitual",
      "Comorbilidad=Presencia de más de un problema o trastorno en la misma persona",
      "Evitación emocional=Uno de los procesos comunes que trabaja el programa de Barlow"
    ],
    g: [
      "La terapia modular se debe a Bruce Chorpita y ___.|John Weisz|David Barlow|Christopher Martell",
      "En el ensayo de Barlow, el Protocolo Unificado fue ___ a los protocolos específicos.|equivalente|superior|inferior",
      "A los 12 meses, el efecto conjunto de los tratamientos transdiagnósticos ___.|no era significativo|se había duplicado|superaba al inicial",
      "En la terapia modular, un esquema de ___ indica qué módulo usar.|decisiones|refuerzos|diagnósticos",
      "En el ensayo con menores de Weisz, los manuales estándar ___ al tratamiento habitual.|no superaron|superaron|empeoraron"
    ],
    tf: [
      "Los tratamientos transdiagnósticos han demostrado ser superiores a los específicos.|F|No se ha demostrado. Su ventaja principal es práctica: un solo manual y una respuesta a la comorbilidad.",
      "Con el Protocolo Unificado, más personas completaron el tratamiento que con los específicos.|V",
      "La terapia modular aplica siempre los mismos módulos en el mismo orden.|F|Un esquema de decisiones indica qué módulos usar, en qué orden y cuándo cambiar.",
      "En depresión, la TCC apenas se diferencia de otras psicoterapias (g de 0,06).|V"
    ],
    q: [
      "Aitana, de 11 años, tiene ansiedad y problemas de conducta. Su terapeuta combina bloques ya probados y cambia de uno a otro según la evolución. ¿Qué enfoque usa?|Modular|Transdiagnóstico|Protocolo específico|Elige y ordena módulos según el problema. El transdiagnóstico trabajaría procesos comunes con un solo programa.",
      "¿Qué demostró el ensayo del Protocolo Unificado con 223 personas?|Resultados equivalentes y más gente que terminó|Resultados superiores y menos gente que terminó|Resultados inferiores en todos los trastornos|Fue equivalente a los protocolos específicos, y más gente completó el tratamiento (OR de 3,11).",
      "¿Por qué son valiosos los ensayos PsicAP y COBRA para la implementación?|Probaron que se podía aplicar en servicios corrientes|Inventaron técnicas nuevas para la práctica privada|Demostraron que el formato grupal supera al individual|No crearon técnicas: mostraron que lo que funciona puede llegar a la gente en servicios normales.",
      "Un médico quiere tratar varios trastornos emocionales con un único manual. ¿Qué propuesta encaja mejor?|El Protocolo Unificado|La exposición prolongada|La terapia modular con menores|Se diseñó para los trastornos emocionales y trabaja lo que tienen en común."
    ],
    inc: [
      "Sobre el Protocolo Unificado|Exige un manual distinto para cada trastorno|Incluye la exposición emocional|Trabaja la tolerancia a las sensaciones físicas|Es un solo manual que trabaja lo común a los trastornos emocionales."
    ],
    seq: [],
    cls: [
      "Tres formas de adaptar|Protocolo específico: un manual para un diagnóstico; se adaptan ejemplos y ritmo|Transdiagnóstico: procesos comunes a varios trastornos; programa de Barlow|Modular: módulos elegidos y ordenados; propuesta de Chorpita y Weisz"
    ] }
] }
);

// SAIMAP Psicología · TCC · Unidades 13–16
window.COURSE.units.push(
{ n: 13, t: "Depresión en adultos", cap: 5, pir: "alta", mods: [
  { t: "Entender y evaluar",
    tip: "El DSM-5-TR pide cinco o más síntomas durante dos semanas, y al menos uno debe ser ánimo deprimido o pérdida de interés o placer. Antes de tratar hay que descartar una manía o hipomanía previas, porque cambiaría el diagnóstico y el tratamiento. El riesgo suicida se evalúa siempre. La tristeza por una pérdida no es, por sí sola, una depresión.",
    v: [
      "Depresión mayor=Cinco o más síntomas durante dos semanas, con ánimo bajo o desinterés, y malestar o deterioro",
      "Síntomas nucleares=Ánimo deprimido y pérdida de interés o placer: hace falta al menos uno",
      "Hipomanía previa=Antecedente que cambia el diagnóstico y obliga a replantear el tratamiento",
      "PHQ-9=Cuestionario que, como el BDI-II, sirve para medir la gravedad de la depresión",
      "NICE NG222=Guía británica de 2022 que distingue depresión menos grave y más grave",
      "Riesgo suicida=Aspecto que se evalúa siempre, sea cual sea la gravedad de la depresión",
      "Tristeza normal=Dolor ante una pérdida que no siempre necesita tratamiento",
      "Heterogeneidad de la depresión=Más de mil combinaciones de síntomas caben en la misma etiqueta"
    ],
    g: [
      "Para diagnosticar una depresión mayor, el DSM-5-TR pide cinco o más síntomas durante ___.|dos semanas|un mes|seis meses",
      "Al menos uno de los síntomas de la depresión mayor debe ser ánimo deprimido o pérdida de ___.|interés|apetito|energía",
      "La guía NICE NG222 clasifica la depresión en ___ categorías de gravedad.|dos|tres|cuatro",
      "En Estados Unidos, el ___ de los adultos ha tenido una depresión mayor alguna vez en la vida (Hasin et al., 2018).|20,6 %|5,6 %|41,6 %",
      "Preguntar por épocas de energía desbordante y poco sueño sirve para descartar una ___ previa.|manía|psicosis|agorafobia"
    ],
    tf: [
      "Dos personas con depresión mayor pueden tener combinaciones de síntomas muy distintas.|V",
      "Cinco síntomas durante dos semanas bastan para el diagnóstico aunque no haya ni ánimo deprimido ni pérdida de interés.|F|Al menos uno de los síntomas tiene que ser ánimo deprimido o pérdida de interés o placer.",
      "La guía NICE NG222 mantiene la división en depresión leve, moderada y grave.|F|Desde 2022 distingue solo entre depresión menos grave y más grave.",
      "En la carga mundial de enfermedad de 2023, los trastornos de ansiedad ocupaban un puesto más alto que la depresión mayor.|V"
    ],
    q: [
      "Andrés lleva un mes sin ánimo, duerme mal y se siente inútil. Cuenta que hace dos años pasó una semana casi sin dormir, eufórico y gastando sin control. ¿Qué cambia ese dato?|El diagnóstico y el tratamiento|Solo la duración de la terapia|Nada, porque ya ha pasado|Una manía o hipomanía previas obligan a replantear el diagnóstico de depresión mayor y el tratamiento.",
      "¿Qué combinación cumple la condición de síntoma nuclear de la depresión mayor?|Pérdida de placer, insomnio, culpa, cansancio e indecisión|Insomnio, culpa, cansancio, poco apetito e ideas de muerte|Cansancio, lentitud, culpa, insomnio y mala concentración|Solo la primera incluye uno de los dos síntomas obligatorios: ánimo deprimido o pérdida de interés o placer.",
      "Marta rompió con su pareja hace diez días. Llora a ratos, pero trabaja, queda con amigas y disfruta con ellas. ¿Qué es lo más prudente?|Valorar duración, intensidad y qué ha dejado de hacer|Diagnosticar una depresión mayor y empezar a tratarla|Decirle que es una mala racha y no preguntar nada más|Esas preguntas evitan convertir la vida en un trastorno, y también un trastorno en «una mala racha».",
      "¿Cuándo hay que preguntar por el riesgo suicida en una depresión?|Siempre, sea cual sea la gravedad|Solo si la persona saca el tema|Solo si el cuestionario sale alto|La evaluación del riesgo suicida forma parte de toda evaluación de la depresión."
    ],
    inc: [
      "Sobre la evaluación de la depresión|Una analítica normal descarta la depresión mayor|Interesa saber qué ayudó en episodios anteriores|Hay que preguntar por enfermedades y medicación|La analítica ayuda a valorar causas médicas, pero que sea normal no descarta una depresión."
    ],
    seq: [],
    cls: [
      "Síntomas de la depresión mayor|Nucleares, al menos uno: ánimo deprimido; pérdida de interés o placer|Otros síntomas: cansancio; culpa o inutilidad; cambios de sueño; dificultad para concentrarse"
    ] },
  { t: "Cuatro modelos, cuatro tratamientos",
    tip: "Beck explica la depresión por esquemas de pérdida y la tríada negativa, Lewinsohn por el poco refuerzo positivo contingente a la conducta, Rehm por fallos de autocontrol y Nezu por la mala solución de problemas. Cada modelo lleva a un tratamiento distinto. Ninguno gana con claridad: una red de 331 ensayos halló pocas diferencias entre terapias.",
    v: [
      "Modelo de Beck=Esquemas de pérdida, tríada negativa y distorsiones",
      "Modelo de Lewinsohn=Poco refuerzo positivo contingente a la conducta",
      "Modelo de Rehm=Fallos al observarse, evaluarse y premiarse a uno mismo",
      "Modelo de Nezu=Estrés y mala orientación hacia los problemas",
      "Estilo atribucional depresivo=Explicar lo malo por causas internas, estables y globales",
      "Rumiación=Dar vueltas al malestar y a sus causas sin resolver nada",
      "Afrontar la depresión=Curso grupal creado por el equipo de Lewinsohn",
      "Autorrefuerzo=Premiarse por lo logrado, algo escaso en la depresión según Rehm"
    ],
    g: [
      "Según ___, la depresión se relaciona con recibir poco refuerzo positivo contingente a la conducta.|Lewinsohn|Rehm|Nezu",
      "Pensar «siempre será así» ante un fracaso es una atribución ___.|estable|externa|específica",
      "Pensar «esto lo estropea todo en mi vida» ante un fracaso es una atribución ___.|global|estable|externa",
      "La investigación sobre la rumiación en la depresión se asocia a ___.|Nolen-Hoeksema|Webster-Stratton|Abramson",
      "En una red de 331 ensayos sobre depresión, solo ___ quedó algo por debajo de las demás psicoterapias.|el asesoramiento de apoyo|la activación conductual|la solución de problemas"
    ],
    tf: [
      "Lewinsohn señaló que puede faltar refuerzo porque la persona carece de habilidades para obtenerlo.|V",
      "Según Rehm, la persona deprimida se pone metas demasiado bajas y se premia en exceso.|F|Es al revés: se pone listones altísimos y se recompensa poco.",
      "Rumiar sobre las causas del malestar ayuda a resolverlo, porque es una forma de reflexión.|F|Parece reflexión, pero mantiene el malestar y no resuelve nada.",
      "La reformulación de la indefensión aprendida añadió las atribuciones que hace la persona.|V"
    ],
    q: [
      "Julián se jubiló y se mudó a un pueblo sin actividades. Sabe relacionarse, pero apenas hay nada que le guste cerca. Según Lewinsohn, ¿qué falla?|Hay pocas cosas reforzantes a su alcance|Le faltan habilidades para obtener refuerzo|Se premia poco por lo que consigue|Tiene habilidades: lo que escasea es el refuerzo en su entorno. Premiarse poco es de Rehm.",
      "«Suspendí porque soy tonta, nunca cambiaré y no valgo para nada». ¿Qué estilo atribucional muestra?|Interno, estable y global|Interno, inestable y global|Externo, estable y específico|«Soy tonta» es interno, «nunca cambiaré» es estable y «para nada» es global. Aumenta el riesgo de depresión.",
      "Un tratamiento entrena autoobservación, autoevaluación y autorrefuerzo. ¿En qué modelo se basa?|El de autocontrol de Rehm|El de refuerzo de Lewinsohn|El de problemas de Nezu|Son las tres fases del autocontrol, y Rehm encontró sesgos depresivos en cada una.",
      "¿Qué permite concluir la red de 331 ensayos sobre depresión de Cuijpers et al. (2021b)?|Que las terapias se diferencian poco|Que la terapia cognitiva supera al resto|Que el asesoramiento supera a las demás|Hubo pocas diferencias, lo que permite elegir según la persona, el profesional y los recursos."
    ],
    inc: [
      "Sobre los modelos de la depresión|Rehm atribuye la depresión a la tríada negativa|Nezu destaca la orientación al problema|Lewinsohn destaca el acceso al refuerzo|La tríada negativa es de Beck. Rehm (1977) propuso el modelo de autocontrol."
    ],
    seq: [
      "Solución de problemas en la depresión|Definir el problema>Buscar alternativas>Decidir>Comprobar el resultado"
    ],
    cls: [
      "Qué falla según cada modelo|Lewinsohn: pocas actividades reforzantes; falta de habilidades para lograr refuerzo|Rehm: listones demasiado altos; poca recompensa a uno mismo|Beck: esquemas de pérdida; tríada negativa"
    ] },
  { t: "¿Terapia, fármaco o los dos?",
    tip: "Terapia y fármaco dan resultados parecidos, y juntos suelen ayudar más que cada uno por separado. Hay un matiz: añadir TCC al fármaco lo mejora, pero añadir fármaco a la TCC no la mejora de forma clara. La ventaja del antidepresivo sobre el placebo crece con la gravedad. La decisión se toma con la persona, porque su preferencia cuenta.",
    v: [
      "Tratamiento combinado=Psicoterapia y fármaco a la vez",
      "DeRubeis et al. (2005)=Ensayo con un 58 % de respuesta a las 16 semanas con fármaco y con terapia cognitiva",
      "Fournier et al. (2010)=Hallaron que la ventaja del antidepresivo sobre el placebo crece con la gravedad",
      "Hollon et al. (2014)=Añadir terapia al fármaco ayudó con claridad en la depresión grave y no crónica",
      "Decisión compartida=Comentar las opciones de tratamiento y elegir junto con la persona",
      "Autoayuda guiada=Opción poco intensa para empezar en la depresión menos grave",
      "Respuesta media con psicoterapia=41 %, frente al 17 % con atención habitual",
      "Remisión con psicoterapia=La alcanza cerca de un tercio de las personas con depresión tratadas"
    ],
    g: [
      "La ventaja del antidepresivo sobre el placebo ___ con la gravedad de la depresión.|crece|disminuye|desaparece",
      "En el ensayo de DeRubeis, a las ocho semanas respondió el 50 % con fármaco, el 43 % con terapia cognitiva y el ___ con placebo.|25 %|58 %|5 %",
      "En la depresión, añadir un ___ a la TCC no la mejora de forma clara.|fármaco|manual|registro",
      "En la depresión menos grave, la NICE aconseja empezar por la opción ___ que encaje.|menos intensa|más intensa|más larga",
      "Con psicoterapia responde de media el 41 % de las personas con depresión, frente al ___ en lista de espera.|16 %|30 %|2 %"
    ],
    tf: [
      "En un metaanálisis de 101 estudios sobre depresión, combinar psicoterapia y fármaco superó a cada uno por separado.|V",
      "La guía NICE prohíbe usar antidepresivos en la depresión menos grave.|F|No los recomienda de rutina como primera opción, pero caben si la persona los prefiere.",
      "En la depresión leve es donde el antidepresivo saca más ventaja al placebo.|F|En los casos leves y moderados esa ventaja es mínima. Crece con la gravedad.",
      "Añadir TCC a un antidepresivo mejora los resultados del fármaco solo.|V"
    ],
    q: [
      "Carmen tiene una depresión menos grave y prefiere no tomar medicación. ¿Qué propuesta encaja mejor con la NICE NG222?|Autoayuda guiada o TCC en grupo, según prefiera|Antidepresivo de rutina como primera opción|Esperar seis meses antes de ofrecerle ayuda|En la depresión menos grave no se ofrece antidepresivo de rutina y se empieza por lo menos intenso que encaje.",
      "En Hollon et al. (2014), ¿a quién benefició con claridad añadir terapia cognitiva al fármaco?|A quienes tenían depresión grave y no crónica|A quienes tenían depresión grave y crónica|A quienes tenían depresión leve y no crónica|En ese grupo se recuperó el 81,3 % con la combinación, frente al 51,7 % con el fármaco solo.",
      "¿Qué halló el metaanálisis de Cuijpers et al. (2020a) al comparar psicoterapia y fármaco en la depresión?|Que no había diferencias|Que ganaba la psicoterapia|Que ganaba el fármaco|La razón fue de 0,99, es decir, sin diferencias. Lo que superó a ambos fue la combinación.",
      "Un paciente pregunta si la terapia le va a curar seguro. ¿Qué respuesta se ajusta mejor a los datos?|«Ayuda a muchas personas y, si no basta, hay más opciones»|«Casi todas las personas quedan sin síntomas al terminar»|«Funciona igual que esperar a que se pase con el tiempo»|Responde de media el 41 %, frente al 17 % con atención habitual. Es una ayuda real, no una garantía."
    ],
    inc: [
      "Sobre las recomendaciones de la NICE NG222|En la depresión más grave descarta la terapia sin fármaco|En la menos grave incluye la activación en grupo|En la más grave incluye TCC individual con antidepresivo|En la depresión más grave también figura la TCC o la activación individual sin fármaco."
    ],
    seq: [],
    cls: [] },
  { t: "Prevenir la recaída",
    tip: "La TCC recibida en la fase aguda protege más que haber tomado un fármaco y retirarlo. Frente a mantener el fármaco, la diferencia no es concluyente. El antidepresivo se reduce siempre poco a poco y con supervisión médica. El riesgo suicida se pregunta de forma directa durante todo el tratamiento, y el plan de seguridad no se sustituye por un contrato.",
    v: [
      "Plan de seguridad=Pasos acordados ante una crisis: señales, qué hacer y a quién llamar",
      "Contrato de no suicidio=Compromiso que no protege por sí mismo ni sustituye al plan de seguridad",
      "Limitar el acceso a medios=Medida de protección que aleja de la persona lo que podría ser peligroso",
      "024=Línea que atiende la conducta suicida a cualquier hora, también a familiares",
      "112=Teléfono al que se llama si el riesgo es inmediato",
      "Sesiones de refuerzo=Citas posteriores que ayudan a conservar una ventaja que se reduce con los años",
      "Mantenimiento del antidepresivo=Seguir con él al menos seis meses tras la remisión, según la NICE",
      "Mayor riesgo de recaída=Varios episodios previos, síntomas que persisten o situación difícil que continúa"
    ],
    g: [
      "La TCC en la fase aguda protege claramente más que ___ el fármaco.|retirar|mantener|combinar",
      "Tras la remisión, la NICE aconseja seguir con el antidepresivo al menos ___.|seis meses|dos semanas|cinco años",
      "En Hollon et al. (2005), al año recayó el 30,8 % tras la terapia cognitiva y el ___ tras retirar el fármaco.|76,2 %|47,2 %|12,2 %",
      "La ventaja de la psicoterapia frente a los controles ___ a lo largo de los años.|se reduce|se duplica|se mantiene igual",
      "Con riesgo alto de recaída, la NICE aconseja valorar si seguir con el antidepresivo hasta ___ o hacer un grupo de TCC o de atención plena.|dos años|tres meses|diez años"
    ],
    tf: [
      "Reducir el antidepresivo con apoyo psicológico no dio más recaídas que mantenerlo en un análisis de 714 personas.|V",
      "Está demostrado que la TCC protege de las recaídas más que seguir tomando el antidepresivo.|F|La diferencia clara es con retirarlo. Frente a mantenerlo, no es concluyente.",
      "Un contrato de no suicidio firmado puede sustituir al plan de seguridad.|F|No protege por sí mismo. Hacen falta señales, pasos, contactos y limitar el acceso a medios.",
      "La idea de que un síntoma tratado será sustituido por otro no se ha confirmado como regla.|V"
    ],
    q: [
      "Pilar se encuentra bien desde hace un mes y quiere dejar hoy mismo el antidepresivo por su cuenta. ¿Qué se le aconseja?|Consultarlo y no dejarlo de golpe|Dejarlo ya, porque está recuperada|Tomarlo solo los días que esté mal|La reducción se hace con supervisión médica y poco a poco. La NICE aconseja al menos seis meses tras la remisión.",
      "En Hollon et al. (2005), quienes siguieron con el fármaco recayeron el 47,2 % y quienes habían recibido terapia cognitiva, el 30,8 %. ¿Cómo se interpreta?|La diferencia no fue significativa|La terapia protege claramente más|El fármaco mantenido no protege nada|La diferencia clara era con retirar el fármaco (76,2 %), no con mantenerlo. Es una trampa frecuente.",
      "Un paciente en tratamiento por depresión negó ideas de suicidio en la primera visita. ¿Qué corresponde hacer después?|Volver a preguntar de forma directa y regular|No preguntar más para no incomodarle|Pedirle que firme un contrato de no suicidio|El riesgo suicida acompaña a todo el tratamiento, no solo a la primera visita.",
      "¿Quién necesita más atención para prevenir recaídas?|Quien conserva síntomas y ha tenido varios episodios|Quien ha tenido un episodio y ya no tiene síntomas|Quien prefirió la psicoterapia en lugar del fármaco|Los episodios previos, los síntomas residuales y las dificultades que continúan aumentan la necesidad de atención."
    ],
    inc: [
      "Sobre el plan de seguridad ante una crisis suicida|Hace innecesario seguir preguntando por el riesgo|Recoge señales de alarma y a quién llamar|Se acompaña de limitar el acceso a medios|Se sigue preguntando de forma directa y regular durante todo el tratamiento."
    ],
    seq: [],
    cls: [] }
] },
{ n: 14, t: "Fobias, ansiedad social y pánico", cap: 5, pir: "alta", mods: [
  { t: "Fobias específicas: del miedo al ascensor a la sangre",
    tip: "La fobia específica es un miedo intenso y desproporcionado a algo concreto que causa malestar o deterioro relevantes. Su tratamiento de referencia es la exposición en vivo, que puede hacerse en una sola sesión larga. En la fobia a la sangre la tensión arterial sube y luego cae, y por eso se añade la tensión aplicada. No hace falta encontrar el origen para tratarla.",
    v: [
      "Fobia específica=Miedo intenso y desproporcionado a algo concreto, que limita la vida",
      "Preparación=Facilidad biológica para aprender ciertos miedos, según Seligman",
      "Tensión aplicada=Tensar brazos, piernas y tronco para evitar el desmayo ante la sangre",
      "Experiencia directa=Vía de adquisición del miedo por algo que le ocurrió a uno mismo",
      "Observación=Vía de adquisición del miedo al ver el miedo de otras personas",
      "Información=Vía de adquisición del miedo por lo que se oye o se lee",
      "Exposición en vivo=Tratamiento de referencia: acercarse en la realidad a lo que se teme",
      "Fobia situacional=Tipo al que corresponde el miedo intenso a los ascensores"
    ],
    g: [
      "En la tensión aplicada se tensan brazos, piernas y tronco unos ___ segundos, se suelta y se repite.|10 o 15|2 o 3|60 o 90",
      "La idea de preparación, por la que se teme antes a una serpiente que a un enchufe, es de ___.|Seligman|Rachman|Barlow",
      "Las tres vías de adquisición del miedo las describió ___.|Rachman|Seligman|Clark",
      "El DSM-5-TR distingue ___ tipos de fobia específica.|cinco|tres|ocho",
      "La fobia específica suele durar ___ o más.|seis meses|dos semanas|dos años"
    ],
    tf: [
      "Muchas personas con una fobia no recuerdan ningún origen, y aun así se las puede tratar.|V",
      "En la fobia a la sangre se recomienda la relajación muscular para evitar el desmayo.|F|Se usa lo contrario, la tensión aplicada, porque el desmayo viene de la caída de la tensión arterial.",
      "Tener miedo a las serpientes ya es una fobia, aunque no cause malestar ni limite la vida.|F|Hace falta un malestar o un deterioro relevantes.",
      "En un trabajo sobre fobia específica con 1.758 personas, una sola sesión larga de exposición rindió como varias.|V"
    ],
    q: [
      "Sergio se marea y a veces se desmaya cuando le sacan sangre. ¿Qué se añade a la exposición?|Tensar los músculos mientras mira la aguja|Relajar los músculos mientras mira la aguja|Respirar despacio sin mirar nunca la aguja|La tensión aplicada contrarresta la caída de la tensión arterial típica de la fobia a la sangre.",
      "Nerea teme a los perros desde que vio a su hermano mayor huir aterrado de uno. ¿Qué vía de Rachman lo explica mejor?|La observación|La información|La experiencia directa|Aprendió el miedo viendo la reacción de otra persona, sin que a ella le ocurriera nada.",
      "Una persona teme quedarse sin aire en un ascensor. ¿Qué práctica pone mejor a prueba su predicción?|Detenerlo unos segundos, con permiso del edificio|Subir por la escalera hasta que se sienta tranquila|Leer datos sobre la seguridad de los ascensores|Vivir la parada permite comprobar que el aire no se acaba. Lo demás no contrasta lo que teme.",
      "¿Qué se sabe sobre el número de sesiones de exposición en la fobia específica?|Una sesión larga puede bastar|Hacen falta al menos doce sesiones|Una sesión larga suele empeorarla|Una sesión rindió como varias (Odgers et al., 2022), aunque un trabajo anterior veía ligera ventaja para varias."
    ],
    inc: [
      "Sobre las fobias específicas|Hay que descubrir su origen para poder tratarlas|El miedo es desproporcionado al peligro real|El objeto se evita o se soporta con malestar|Muchas personas no recuerdan ningún origen, y no hace falta encontrarlo para el tratamiento."
    ],
    seq: [
      "Cómo se practica la tensión aplicada|Tensar brazos, piernas y tronco>Mantener la tensión unos 10 o 15 segundos>Soltar>Repetir"
    ],
    cls: [
      "Vías de adquisición del miedo de Rachman|Experiencia directa: sufrir un accidente de coche; recibir un mordisco de un perro|Observación: ver a la madre asustada en un avión; ver a un amigo huir de una avispa|Información: leer noticias de accidentes; oír relatos de atracos"
    ] },
  { t: "Ansiedad social: salir del foco",
    tip: "La ansiedad social es el miedo a que los demás te evalúen de forma negativa. Clark y Wells (1995) la explican por la atención hacia dentro, una imagen distorsionada de uno mismo, las conductas de seguridad y el repaso posterior. El tratamiento usa experimentos, vídeo y atención hacia fuera. El único especificador del DSM-5-TR es «solo actuación».",
    v: [
      "Ansiedad social=Miedo intenso a ser evaluado de forma negativa por los demás",
      "Solo actuación=Único especificador de la ansiedad social en el DSM-5-TR",
      "Atención autofocalizada=Vigilarse a uno mismo en lugar de mirar al entorno",
      "Repaso posterior=Revisión negativa de una situación social ya terminada",
      "Conductas de seguridad=Hablar deprisa o sujetar el vaso con las dos manos para evitar lo temido",
      "Rapee y Heimberg (1997)=Autores para quienes la persona se mide con el listón que atribuye al público",
      "Grabación en vídeo=Permite comparar la imagen que uno tiene de sí con la real",
      "Ansiedad social generalizada=Forma del DSM-IV que ya no se usa como especificador"
    ],
    g: [
      "En el DSM-5-TR, el único especificador de la ansiedad social es «___».|solo actuación|generalizada|de inicio temprano",
      "El modelo de la ansiedad social centrado en la atención hacia dentro es de Clark y ___.|Wells|Beck|Barlow",
      "En una red de 101 ensayos sobre ansiedad social, la terapia psicológica con mayor efecto frente a la espera fue la TCC ___.|individual|en grupo|de autoayuda",
      "Pasar la noche dando vueltas a una conversación ya terminada es un ejemplo de ___.|repaso posterior|conducta de seguridad|autofoco",
      "Por internet, la terapia cognitiva de la ansiedad social funcionó igual que la presencial con ___ horas de terapeuta.|menos|más|las mismas"
    ],
    tf: [
      "En la ansiedad social, la imagen que la persona tiene de cómo la ven suele ser peor que la real.|V",
      "El DSM-5-TR conserva el especificador «generalizada» para los casos en que se temen muchas situaciones.|F|Era del DSM-IV. El único especificador actual es «solo actuación».",
      "Ser una persona callada y tímida equivale a tener un trastorno de ansiedad social leve.|F|La timidez no es un trastorno: hay personas calladas que viven bien.",
      "En una red de 101 ensayos sobre ansiedad social, la TCC individual fue la única terapia psicológica que superó también al placebo psicológico.|V"
    ],
    q: [
      "Óscar atiende al público cada día y, sin embargo, su miedo a ser juzgado no baja. Según Clark y Wells, ¿por qué?|Porque se vigila a sí mismo y usa conductas de seguridad|Porque se expone demasiado y no llega a descansar nunca|Porque le faltan habilidades sociales y necesita ensayarlas|El autofoco y las conductas de seguridad impiden comprobar cómo le ven de verdad.",
      "En sesión, Irene habla unos minutos vigilándose y con sus trucos para no temblar, y luego lo repite sin ellos y mirando fuera. ¿Qué es?|Un experimento sobre autofoco y seguridad|Un ensayo de habilidades sociales básicas|Una exposición a sensaciones corporales|Comparar las dos condiciones muestra el efecto del autofoco y de las conductas de seguridad.",
      "¿Qué aportan Rapee y Heimberg (1997) sobre la ansiedad social?|Se compara la propia imagen con el listón del público|Se confunde pensar algo malo con llegar a hacerlo|Se interpreta una sensación corporal como un infarto|La persona mide su imagen con el nivel que atribuye al público, y sale perdiendo.",
      "Antes de ver su vídeo, ¿qué conviene que haga una persona con ansiedad social?|Describir con detalle lo que espera ver|Ensayar los gestos hasta que salgan bien|Relajarse para verse con menos ansiedad|Concretar la predicción permite compararla después con la grabación real."
    ],
    inc: [
      "Sobre los datos de la red de 101 ensayos en ansiedad social|Los antidepresivos no superaron a la lista de espera|La TCC individual logró el efecto mayor (−1,19)|La TCC en grupo obtuvo −0,92 frente a la espera|Los antidepresivos ISRS e IRSN quedaron en −0,91 frente a la espera, un efecto parecido al de la TCC en grupo."
    ],
    seq: [],
    cls: [
      "Ansiedad social según Clark y Wells|Mantiene el problema: vigilarse por dentro; repaso posterior; conductas de seguridad|Ayuda a corregirlo: grabarse en vídeo; dirigir la atención hacia fuera; hacer encuestas"
    ] },
  { t: "Pánico y agorafobia",
    tip: "Un ataque de pánico aislado no es un trastorno de pánico, que exige ataques inesperados y repetidos y al menos un mes de preocupación o cambios de conducta. La agorafobia es un diagnóstico propio desde el DSM-5. Para Clark (1986) lo central es la interpretación catastrófica de las sensaciones. Barlow habla de falsa alarma, condicionamiento interoceptivo y sensibilidad a la ansiedad.",
    v: [
      "Ataque de pánico=Miedo intenso que alcanza su máximo en minutos, con síntomas físicos",
      "Trastorno de pánico=Ataques inesperados y repetidos, con un mes de preocupación o cambios de conducta",
      "Agorafobia=Miedo a dos o más situaciones de difícil salida o ayuda",
      "Interpretación catastrófica=Leer una sensación corporal como señal de desastre",
      "Falsa alarma=Reacción inicial de miedo sin peligro real, según Barlow",
      "Condicionamiento interoceptivo=Las sensaciones corporales se vuelven señales de peligro",
      "Sensibilidad a la ansiedad=Miedo a las propias sensaciones que acompañan a estar ansioso",
      "Círculo del pánico=Sensación, interpretación de desastre, miedo y nuevas sensaciones, cada vuelta más fuerte"
    ],
    g: [
      "La interpretación catastrófica de las sensaciones es la pieza central del modelo del pánico de ___.|Clark|Barlow|Rachman",
      "Los conceptos de falsa alarma y condicionamiento interoceptivo pertenecen al modelo de ___.|Barlow|Clark|Heimberg",
      "El trastorno de pánico exige preocupación por nuevos ataques o cambios de conducta durante al menos ___.|un mes|una semana|seis meses",
      "La agorafobia supone miedo a ___ o más de cinco tipos de situaciones.|dos|una|cuatro",
      "En la red de Pompoli et al. (2018), la ___ se asoció con peores resultados en el pánico.|relajación muscular|exposición interoceptiva|terapia presencial"
    ],
    tf: [
      "Un ataque de pánico puede aparecer en personas sin ningún trastorno mental.|V",
      "La agorafobia es un subtipo del trastorno de pánico en el DSM-5-TR.|F|Desde el DSM-5 es un diagnóstico propio, que puede darse con o sin trastorno de pánico.",
      "En la red de Pompoli et al. (2018), el formato presencial se asoció con mejores resultados.|V",
      "En el ensayo de Barlow et al. (2000), el tratamiento combinado con imipramina fue el que mejor se conservó tras dejarlo todo.|F|Iba mejor en el mantenimiento, pero seis meses después aguantó mejor la TCC sin imipramina activa."
    ],
    q: [
      "Tomás tuvo un único ataque de pánico antes de un examen hace un año. No le preocupa que se repita ni ha cambiado nada en su vida. ¿Qué encaja?|Un ataque de pánico aislado|Un trastorno de pánico|Una agorafobia incipiente|Faltan los ataques inesperados y repetidos y el mes de preocupación o de cambios de conducta.",
      "Rosa evita el autobús, las colas y salir sola, por si no pudiera escapar o recibir ayuda. Nunca ha tenido ataques de pánico. ¿Qué diagnóstico encaja mejor?|Agorafobia|Trastorno de pánico|Fobia específica situacional|Teme dos o más situaciones por la dificultad de escapar o recibir ayuda. No hace falta que haya trastorno de pánico.",
      "Un hombre de 58 años sin antecedentes de ansiedad nota por primera vez un dolor en el pecho y ahogo. ¿Qué es lo primero?|Que reciba una valoración médica|Que haga exposición interoceptiva|Que se le explique el círculo del pánico|Un primer dolor en el pecho requiere valoración médica. No se da por hecho que es ansiedad.",
      "¿Qué se discute sobre la relajación en el tratamiento del pánico?|Si calma o enseña a temer más las sensaciones|Si debe hacerse siempre antes de la medicación|Si solo resulta útil cuando existe agorafobia|Los metaanálisis apuntan en direcciones distintas (Sánchez-Meca et al., 2010, y Pompoli et al., 2018)."
    ],
    inc: [
      "Sobre el trastorno de pánico|Basta un solo ataque inesperado para diagnosticarlo|Puede incluir cambios de conducta para evitar ataques|La TCC trabaja las interpretaciones catastróficas|Se exigen ataques inesperados y repetidos, además de al menos un mes de preocupación o cambios de conducta."
    ],
    seq: [
      "El círculo del pánico, desde la primera sensación|Sensación corporal corriente>Interpretación catastrófica>Miedo>Más sensaciones corporales"
    ],
    cls: [
      "Modelos del pánico|Barlow: falsa alarma; condicionamiento interoceptivo; sensibilidad a la ansiedad|Clark: círculo del pánico; interpretación catastrófica"
    ] },
  { t: "Un plan de exposición completo",
    tip: "Un buen plan parte de una formulación y de una predicción concreta con su grado de creencia. Después se practica en un menú de situaciones, sin ayudas ni conductas de seguridad y en contextos variados, y se prevé qué hacer si el miedo vuelve. El criterio para terminar es haber puesto a prueba la predicción, no que la ansiedad baje a cero.",
    v: [
      "Predicción=Lo que se teme, escrito antes de la práctica para comprobarlo",
      "Menú de situaciones=Lista variada de prácticas que no obliga a seguir una escalera",
      "Grado de creencia=De 0 a 100, cuánto se cree la predicción antes y después",
      "Retirar ayudas=Prescindir de la botella de agua o del mensaje tranquilizador",
      "Criterio para terminar=Haber puesto a prueba lo que se temía, no llegar a cero de ansiedad",
      "Variar los contextos=Practicar también en otros lugares, como un cine o un ascensor lleno",
      "Práctica interoceptiva=Girar en una silla hasta marearse, en la consulta",
      "Práctica interrumpida=Se resuelve volviendo pronto, con un paso más corto"
    ],
    g: [
      "La práctica de exposición termina cuando se ha puesto a prueba la ___.|predicción|ansiedad|voluntad",
      "Antes de practicar, conviene anotar cuánto se ___ la predicción, de 0 a 100.|cree|desea|recuerda",
      "Llevar siempre una botella de agua en el metro «por si acaso» es una ___.|conducta de seguridad|exposición graduada|predicción concreta",
      "Quien se baja del metro antes de tiempo debería volver ___, con un paso más corto.|pronto|dentro de un mes|cuando no tenga miedo",
      "La pregunta «¿Qué me ha sorprendido?» se contesta ___ de la práctica.|después|antes|en medio"
    ],
    tf: [
      "Una exposición puede ser excelente aunque la ansiedad se mantenga alta todo el tiempo.|V",
      "Para que una exposición sirva hay que permanecer en ella hasta que la ansiedad llegue a cero.|F|El criterio es haber comprobado la predicción, no que la ansiedad baje.",
      "Si alguien abandona una práctica antes de tiempo, el tratamiento se ha estropeado y hay que empezar de nuevo.|F|No pasa nada irreparable: conviene volver pronto, con un paso más corto.",
      "Un plan de exposición incluye pensar de antemano qué hacer si el miedo vuelve.|V"
    ],
    q: [
      "Alba teme desmayarse en el autobús. Viaja de pie, con la ansiedad en 85 de principio a fin, y no se desmaya. ¿Cómo se valora la práctica?|Útil: comprobó lo que temía|Fallida: la ansiedad no bajó|Incompleta: debía seguir hasta 0|Cuenta lo aprendido. La ansiedad no tiene que bajar para que la exposición sirva.",
      "¿Cuál de estas predicciones sirve mejor para una exposición?|«Si el metro se para, me desmayaré»|«Lo pasaré bastante mal en el metro»|«El metro es un sitio muy agobiante»|Es concreta y se puede comprobar. Las otras son vagas o no predicen un suceso.",
      "Iván ya va solo en metro, pero siempre escribe a su pareja al entrar. ¿Qué conviene cambiar?|Retirar el mensaje de aviso|Añadir otro mensaje al salir|Volver a viajar acompañado|El mensaje es una ayuda que le protege: con él, no comprueba del todo qué pasaría yendo solo.",
      "¿Para qué se practica en lugares distintos, como el metro, un ascensor o el cine?|Para que lo aprendido valga en otros contextos|Para que la ansiedad desaparezca más rápido|Para que la persona evite la hora punta|Un paso del plan es cambiar de contexto, para no limitar lo aprendido a un solo lugar."
    ],
    inc: [
      "Sobre un plan de exposición para el pánico|Tras provocar un mareo, conviene sentarse|La situación temida se practica también a solas|Se anota lo ocurrido sin adornos|Sentarse a esperar funciona como protección: se trata de provocar la sensación sin protegerse de ella."
    ],
    seq: [
      "Plan de exposición al metro|Formular el problema en una frase>Escribir la predicción concreta>Preparar un menú de situaciones>Retirar las ayudas>Hacer exposición interoceptiva en consulta>Viajar con la terapeuta>Viajar a solas en hora punta"
    ],
    cls: [
      "Hoja de registro de la exposición|Antes de practicar: ¿qué temo que pase?; ¿qué no haré para protegerme?; ¿qué voy a hacer?|Después de practicar: ¿qué ha pasado?; ¿qué me ha sorprendido?; ¿qué pruebo la próxima vez?"
    ] }
] },
{ n: 15, t: "Preocupación, obsesiones, trauma, sueño y psicosis", cap: 5, pir: "alta", mods: [
  { t: "La preocupación que no para",
    tip: "El trastorno de ansiedad generalizada exige seis meses de preocupación excesiva y difícil de controlar, con tres o más síntomas en adultos y uno en la infancia. Borkovec lo explica por evitación cognitiva, Dugas y Ladouceur por intolerancia a la incertidumbre y Wells por la preocupación sobre la propia preocupación. Lo real se resuelve. Con lo hipotético se practica convivir con la duda.",
    v: [
      "Ansiedad generalizada=Preocupación excesiva y difícil de controlar la mayoría de los días durante seis meses",
      "Evitación cognitiva=Pensar en palabras frena las imágenes y la activación corporal (Borkovec)",
      "Intolerancia a la incertidumbre=Vivir el no saber como peligroso o insoportable (Dugas)",
      "Preocupación tipo 1=La que trata de hechos: salud, dinero o familia",
      "Preocupación tipo 2=Inquietarse por el hecho mismo de darle vueltas a las cosas (Wells)",
      "Posponer la preocupación=Dejarla para un rato fijo del día",
      "Preocupación hipotética=La que no tiene solución ahora y pide convivir con la duda",
      "Experimento con la incertidumbre=Mandar un correo sin releerlo o elegir restaurante sin leer reseñas"
    ],
    g: [
      "Según Borkovec, la preocupación frena las imágenes porque consiste en pensar en ___.|palabras|recuerdos|números",
      "El modelo metacognitivo de la ansiedad generalizada es de ___.|Wells|Dugas|Borkovec",
      "En la ansiedad generalizada en la infancia basta con ___ de los seis síntomas asociados.|uno|tres|cuatro",
      "La intolerancia a la incertidumbre ___ exclusiva de la ansiedad generalizada.|no es|es siempre|es casi",
      "En la ansiedad generalizada, entre 3 y 12 meses después de terminar, solo la ___ mantenía la ventaja frente al tratamiento habitual (Papola et al., 2024).|TCC|relajación|tercera generación"
    ],
    tf: [
      "«¿Y si dentro de veinte años me arruino?» es una preocupación hipotética que no se resuelve pensando más.|V",
      "La distracción es la técnica principal recomendada en la ansiedad generalizada.|F|No es buena idea como técnica principal, porque puede funcionar como evitación.",
      "La preocupación tipo 1 de Wells es la que trata de la propia preocupación.|F|Esa es la tipo 2. La tipo 1 trata de hechos, como la salud o el dinero.",
      "En la ansiedad generalizada, las terapias de tercera generación y la TCC tuvieron al terminar efectos parecidos frente al tratamiento habitual.|V"
    ],
    q: [
      "A Gema le asusta que, de tanto darle vueltas a las cosas, su mente acabe rompiéndose. ¿Qué describe Wells en este caso?|Preocupación tipo 2|Preocupación tipo 1|Evitación cognitiva|Se preocupa por su propia preocupación. La tipo 1 trata de hechos externos o de la salud.",
      "Rubén relee diez veces cada correo para estar seguro del todo. Según Dugas y Ladouceur, ¿qué práctica le ayudaría más?|Mandar un correo sin releerlo|Distraerse antes de enviarlo|Pedir a otro que lo revise|Es un experimento con la incertidumbre. Pedir revisión o distraerse seguiría evitando la duda.",
      "«La declaración de la renta vence el viernes y aún no la he hecho». ¿Cómo se trabaja esta preocupación?|Con solución de problemas|Con exposición en imaginación|Con distracción planificada|Es un problema actual que depende de la persona, así que pide un plan. La imaginación se reserva para lo hipotético.",
      "Un ensayo con 81 personas con ansiedad generalizada halló un 65 % de recuperación con terapia metacognitiva y un 38 % con TCC. ¿Qué se puede concluir?|Que es prometedor, pero hay que repetirlo|Que la TCC debe abandonarse en este trastorno|Que ambas terapias resultan equivalentes|Es un solo estudio, y hay pocos ensayos independientes. La cuestión sigue en debate."
    ],
    inc: [
      "Sobre la intolerancia a la incertidumbre|Es exclusiva de la ansiedad generalizada|La propusieron Dugas y Ladouceur|Lleva a buscar seguridad total|En 1998 fue la pieza que mejor separó a personas con y sin el trastorno, pero hoy se sabe que aparece en otros."
    ],
    seq: [],
    cls: [
      "Modelos de la ansiedad generalizada|Borkovec: evitación cognitiva; pensar en palabras|Dugas y Ladouceur: intolerancia a la incertidumbre; necesidad de estar seguro del todo|Wells: preocupación tipo 2; modelo metacognitivo"
    ] },
  { t: "Obsesiones y rituales",
    tip: "Las intrusiones son normales. El problema, según Salkovskis, es la responsabilidad que se les atribuye, y según Rachman, interpretarlas como algo muy significativo. El tratamiento psicológico de elección es la exposición con prevención de respuesta (EPR), sin ritual visible ni mental. Tranquilizar y acomodarse al ritual mantienen el problema.",
    v: [
      "Obsesión=Pensamiento, imagen o impulso que irrumpe sin quererlo y angustia",
      "Compulsión=Lo que se hace para neutralizar la angustia: lavar, comprobar o contar",
      "Compulsión encubierta=Ritual mental, como repasar, que hace creer en obsesiones «puras»",
      "Fusión pensamiento-acción=Creer que pensar algo equivale a hacerlo o lo hace más probable",
      "EPR=Exponerse a la duda sin hacer el ritual, ni visible ni mental",
      "Acomodación familiar=Lo que hace el entorno para evitar la angustia y mantiene el ritual",
      "Victor Meyer=Autor que inició en 1966 la exposición con prevención de respuesta",
      "Responsabilidad excesiva=«Si lo pienso y no hago nada, será culpa mía», según Salkovskis"
    ],
    g: [
      "El modelo de las obsesiones centrado en la responsabilidad es de ___.|Salkovskis|Rachman|Meyer",
      "«Si pienso esto, soy mala persona» ilustra la interpretación de la intrusión como algo significativo, según ___.|Rachman|Salkovskis|Foa",
      "En la exposición con prevención de respuesta no se hace el ritual, tampoco el ___.|mental|visible|motor",
      "En Foa et al. (2005) respondió el 62 % con EPR, el 42 % con clomipramina y el ___ con placebo.|8 %|28 %|48 %",
      "Cuando la familia contesta una y otra vez para que la persona no se angustie, hay ___ familiar.|acomodación|normalización|exposición"
    ],
    tf: [
      "Casi todo el mundo tiene alguna vez pensamientos absurdos o desagradables.|V",
      "Tener una imagen violenta y angustiarse por ella indica un deseo oculto de llevarla a cabo.|F|No indica deseo ni peligro. Suele ir en contra de lo que a la persona le importa.",
      "Tocar un pomo y lavarse «solo un poco» es una forma suave y válida de EPR.|F|Las dos mitades son necesarias: exponerse y no hacer el ritual.",
      "En las obsesiones llamadas «puras» casi siempre hay compulsiones encubiertas.|V"
    ],
    q: [
      "Elena cree que, si imagina un accidente de su hijo, este se vuelve más probable. ¿Qué describe mejor su creencia?|Fusión pensamiento-acción|Intolerancia a la incertidumbre|Preocupación de tipo 2|Creer que pensar algo aumenta la probabilidad de que ocurra es fusión pensamiento-acción, relacionada con Rachman.",
      "Pablo, en una EPR ya acordada, pregunta por quinta vez si la puerta está cerrada. ¿Qué respuesta le ayuda más?|«Sé que la duda es incómoda. Acordamos no contestar»|«Sí, está cerrada, la he comprobado yo hace un momento»|«Si te quedas más a gusto, compruébala una vez más»|Reconoce el malestar sin dar certeza. Tranquilizar alivia un minuto, pero mantiene el problema.",
      "Lucas tiene imágenes blasfemas y no hace ningún ritual visible, pero reza en silencio una fórmula exacta hasta sentirse bien. ¿Qué debe incluir la EPR?|No rezar esa fórmula tras la imagen|Sustituir la imagen por otra agradable|Demostrar que la imagen es absurda|La fórmula es un ritual mental. Si no se detecta y se previene, el tratamiento falla.",
      "En un metaanálisis sobre la EPR (Reid et al., 2021), el efecto fue de 0,95 si el investigador prefería esa terapia y de 0,02 si no. ¿Qué enseña?|Que hay que mirar quién hace el estudio|Que la EPR empeora las obsesiones|Que la EPR supera a toda terapia activa|Se llama lealtad del investigador. El efecto global fue de 0,74, pero frente a otras terapias activas la ventaja desaparecía (−0,05)."
    ],
    inc: [
      "Sobre el objetivo de la EPR|Busca demostrar con certeza que no hay peligro|Busca aprender a vivir sin saberlo seguro|Incluye prevenir los rituales mentales|Dar certeza alimenta la duda. El objetivo es convivir con no saberlo seguro."
    ],
    seq: [],
    cls: [
      "Modelos de las obsesiones|Salkovskis: responsabilidad ante la intrusión; «si no hago nada, será culpa mía»|Rachman: intrusión interpretada como muy significativa; «si pienso esto, soy mala persona»"
    ] },
  { t: "Trauma e insomnio",
    tip: "En el estrés postraumático, los tratamientos de primera línea trabajan de forma directa con lo ocurrido: exposición prolongada, procesamiento cognitivo, TCC centrada en el trauma y EMDR. En el insomnio se recomienda la TCC-I, con restricción del tiempo en cama y control de estímulos. La higiene del sueño sola no basta, y la relajación podría incluso restar.",
    v: [
      "Exposición prolongada=Contar el recuerdo traumático y acercarse a lo evitado (Foa)",
      "Terapia de procesamiento cognitivo=Revisa las creencias que bloquean la recuperación tras un trauma (Resick)",
      "Punto de atasco=Creencia que frena la recuperación, como «fue culpa mía»",
      "Debriefing de sesión única=Relato obligado en las horas siguientes al suceso, que no debe hacerse",
      "TCC-I=Tratamiento recomendado para el insomnio",
      "Restricción del tiempo en cama=Ajustar el horario a lo que se duerme y ampliarlo al mejorar",
      "Control de estímulos=Reservar la cama para dormir y levantarse si no llega el sueño",
      "Higiene del sueño=Consejos sobre hábitos que por sí solos no aportan a la remisión del insomnio"
    ],
    g: [
      "La exposición prolongada para el estrés postraumático la desarrolló Edna ___.|Foa|Resick|Beck",
      "El trabajo con los puntos de atasco es propio de la terapia de procesamiento cognitivo, de Patricia ___.|Resick|Foa|Turkington",
      "En el análisis de componentes de Furukawa et al. (2024), la ___ quedó en 0,81 y podría incluso restar.|relajación|restricción|higiene del sueño",
      "La restricción del tiempo en cama produce ___ al principio, y hay que tener cuidado al conducir.|somnolencia|euforia|hipertensión",
      "En el insomnio, la TCC-I mejora mucho la gravedad, pero el tiempo total de sueño aumenta ___.|poco|mucho|el doble"
    ],
    tf: [
      "Obligar a relatar lo ocurrido en las horas siguientes previene el estrés postraumático.|F|Es el debriefing de sesión única, y es justo lo que no se debe hacer.",
      "Que EMDR obtuviera −2,07 y la TCC centrada en el trauma −1,46 frente a la espera no prueba que una supere a la otra.|V",
      "La higiene del sueño por sí sola mejora con claridad la remisión del insomnio.|F|Su efecto quedó en 1,01, casi nulo. Ayudan la restricción y el control de estímulos.",
      "Con epilepsia o trastorno bipolar, la restricción del tiempo en cama se hace con supervisión.|V"
    ],
    q: [
      "Inés pasa nueve horas en la cama y duerme cinco. ¿Qué propone la restricción del tiempo en cama?|Ajustar el horario a lo que duerme|Acostarse antes para descansar más|Dormir siestas para compensar|Se acerca el tiempo en cama al dormido, con un mínimo prudente, y se amplía al mejorar.",
      "Son las tres y Raúl lleva mucho rato despierto en la cama. ¿Qué haría según el control de estímulos?|Levantarse y volver cuando tenga sueño|Quedarse tumbado con los ojos cerrados|Leer en la cama hasta que se duerma|La cama se asocia con dormir. Si no llega el sueño, se sale y se vuelve al tenerlo.",
      "Tras una agresión, Clara repite: «Si hubiera cogido un taxi no habría pasado, fue culpa mía». ¿Cómo lo llama Resick?|Punto de atasco|Fusión pensamiento-acción|Conducta de seguridad|Es una creencia que bloquea la recuperación y que se revisa en la terapia de procesamiento cognitivo.",
      "En 916 veteranos con estrés postraumático se compararon exposición prolongada y procesamiento cognitivo. ¿Qué se halló?|Diferencia mínima y más abandonos en la exposición|Diferencia grande a favor de la exposición prolongada|Diferencia mínima y más abandonos en el procesamiento|La ventaja no tuvo relevancia clínica, y abandonó el 55,8 % frente al 46,6 %. Se decide con la persona."
    ],
    inc: [
      "Sobre los tratamientos del insomnio|La relajación es el componente que más ayuda|El control de estímulos aumenta la remisión|El formato presencial aporta beneficio|La relajación quedó en 0,81, por debajo de 1, y podría incluso restar (Furukawa et al., 2024)."
    ],
    seq: [],
    cls: [
      "Dos piezas de la TCC para el insomnio|Control de estímulos: levantarse si no llega el sueño; cama solo para dormir y para el sexo; hora fija de despertarse|Restricción del tiempo en cama: ajustar el horario a lo que se duerme; fijar un mínimo prudente; ampliar el horario al mejorar"
    ] },
  { t: "Psicosis: explorar sin imponer",
    tip: "Kingdon y Turkington defendieron que se puede hablar de los delirios con respeto y curiosidad, sin confrontarlos y sin dar la razón. Lo que más angustia suele causar no es la voz, sino lo que se cree sobre su poder y su intención. La meta es menos malestar y menos interferencia. El beneficio es pequeño y discutido, y la terapia nunca sustituye a la medicación.",
    v: [
      "Kingdon y Turkington=Defendieron hablar de los delirios con respeto y curiosidad",
      "Chadwick y Birchwood=Mostraron la importancia de lo que se cree sobre las voces",
      "Normalizar=Situar una experiencia en un continuo, sin quitarle importancia",
      "Experiencia anómala=Punto de partida del modelo, previo a su interpretación",
      "Poder de la voz=Creencia sobre su capacidad de castigar si no se la obedece",
      "Meta en la psicosis=Menos malestar y menos interferencia, no siempre que la voz desaparezca",
      "Exploración conjunta=Actitud intermedia entre discutir el delirio y dar la razón",
      "Evaluación ciega=Quien evalúa no sabe qué tratamiento recibió cada persona"
    ],
    g: [
      "Kingdon y Turkington proponen ___ el delirio junto con la persona.|explorar|confrontar|ignorar",
      "Las creencias sobre el poder y la intención de las voces las estudiaron Chadwick y ___.|Birchwood|Kingdon|Bighelli",
      "Explicar que se pueden oír voces tras varios días sin dormir es una forma de ___.|normalizar|minimizar|confrontar",
      "Frente al tratamiento habitual, el efecto de la TCC sobre los síntomas positivos fue ___ (−0,30, en 53 ensayos).|pequeño|muy grande|perjudicial",
      "En la TCC para la psicosis, si los evaluadores no sabían quién recibía la terapia, el efecto sobre los síntomas positivos ___.|casi desaparecía|se duplicaba|se mantenía"
    ],
    tf: [
      "Preguntar cuándo empezó una idea delirante y en qué contexto encaja con la TCC para la psicosis.|V",
      "Kingdon y Turkington recomiendan demostrar al paciente con argumentos que su delirio es falso.|F|Proponen explorar juntos, sin discutir de frente ni dar la razón. Es una trampa clásica.",
      "Normalizar una voz consiste en decirle a la persona que no tiene importancia.|F|Consiste en situarla en un continuo, sin quitarle importancia, para reducir miedo y vergüenza.",
      "La TCC para la psicosis se recomienda como parte de una atención que incluye intervención familiar y seguimiento médico.|V"
    ],
    q: [
      "Un paciente dice que los coches rojos le vigilan. ¿Qué intervención se ajusta más a Kingdon y Turkington?|«¿Desde cuándo lo notas y cómo te afecta?»|«Eso no es posible, nadie te está vigilando»|«Tienes razón, conviene que tengas cuidado»|Explora el contexto con curiosidad. Las otras dos discuten el delirio o le dan la razón.",
      "Según el modelo cognitivo de las voces, ¿qué suele causar más angustia?|Lo que la persona cree sobre la voz|El volumen con el que la persona la oye|La hora del día a la que aparece|Creencias como «si no obedezco, me castigará» sobre su poder y su intención aumentan el malestar.",
      "Fátima ya oye menos la voz y quiere dejar la medicación porque «con la terapia basta». ¿Qué se le dice?|Que la terapia no sustituye a la medicación|Que puede dejarla si la voz es amable|Que la terapia funciona mejor sin medicación|La TCC se ofrece como parte de una atención completa, nunca como motivo para dejar la medicación.",
      "¿Qué mostró el análisis de Jauhar et al. (2014) sobre la TCC en la psicosis, con evaluadores ciegos?|Que el efecto en síntomas positivos no era significativo|Que el efecto en síntomas positivos seguía siendo grande|Que la terapia empeoraba los síntomas positivos|El efecto global fue de −0,15 y el de los síntomas positivos, de −0,08, no significativo."
    ],
    inc: [
      "Sobre la TCC para la psicosis|Su meta es que las voces desaparezcan siempre|Trabaja la relación entre estrés, sueño y síntomas|Incluye metas de vida, como estudiar o salir|La meta es menos malestar y menos interferencia, no siempre que la voz desaparezca."
    ],
    seq: [],
    cls: [
      "TCC para la psicosis según Kingdon y Turkington|Sí se hace: preguntar por el contexto; explorar explicaciones alternativas; normalizar la experiencia|No se hace: confrontar el delirio; dar la razón al delirio; evitar el tema"
    ] }
] },
{ n: 16, t: "Infancia y adolescencia", cap: 6, pir: "alta", mods: [
  { t: "Adaptar sin infantilizar",
    tip: "En la infancia casi siempre consulta una persona adulta, así que conviene hablar a solas con el menor y acordar alguna meta suya. Las técnicas se adaptan con dibujos, juego y una idea por sesión, sin infantilizar a los adolescentes. Kendall distingue la distorsión cognitiva, procesar mal, de la deficiencia cognitiva, no llegar a procesar. La confidencialidad se explica al principio.",
    v: [
      "Distorsión cognitiva=Procesar la información, pero de forma sesgada, según Kendall",
      "Deficiencia cognitiva=No pararse a procesar la información antes de actuar, según Kendall",
      "Termómetro del miedo=Escala con colores que sustituye a la de 0 a 100",
      "Philip Kendall=Autor que separó procesar mal la información de no llegar a procesarla",
      "Confidencialidad con menores=Se explica al inicio qué se cuenta, qué no y cuándo hay que avisar",
      "Meta propia del menor=Objetivo acordado con él a solas, tan legítimo como el de sus padres",
      "Durlak et al. (1991)=Revisión con mayor efecto entre los 11 y los 13 años que en edades menores",
      "Juego de detectives=Alternativa infantil al debate de creencias: buscar pistas"
    ],
    g: [
      "Ver una amenaza donde no la hay es, según Kendall, una ___ cognitiva.|distorsión|deficiencia|evitación",
      "La deficiencia cognitiva es más típica de la ___.|impulsividad|ansiedad|depresión",
      "En 447 estudios con menores, el efecto medio de la psicoterapia fue mayor en la ___.|ansiedad|depresión|psicosis",
      "En lugar de una escala de 0 a 100, con niños pequeños se usa un ___ del miedo.|termómetro|contrato|diccionario",
      "En la revisión de Durlak et al. (1991), el efecto fue mayor entre los ___ años.|11 y los 13|5 y los 7|3 y los 5"
    ],
    tf: [
      "Los niños de entre 5 y 11 años no se benefician de la TCC porque les falta madurez.|F|También mejoran, con más juego y más participación de la familia.",
      "Una meta propuesta por el propio niño es tan legítima como la que proponen sus padres.|V",
      "La confidencialidad se explica al menor solo cuando aparece un riesgo grave.|F|Se explica al principio, a la familia y al menor. Decirlo antes evita que se viva como traición.",
      "Con una niña autista conviene usar apoyos visuales y contar con sus propios intereses.|V"
    ],
    q: [
      "Teo, de 9 años, empieza los ejercicios sin leer el enunciado y falla. Según Kendall, ¿qué predomina y qué ayuda?|Deficiencia, y aprender a parar y planificar|Distorsión, y aprender a revisar lo que piensa|Distorsión, y aprender a parar y planificar|No llega a procesar la información. En la distorsión, en cambio, se procesa mal.",
      "Vera, de 10 años, oye reír a dos compañeras y concluye que se burlan de ella. Según Kendall, ¿qué predomina?|Una distorsión cognitiva|Una deficiencia cognitiva|Una deficiencia de habilidades|Procesa la información, pero mal: ve una amenaza que no está clara. Es típico de la ansiedad y la depresión.",
      "¿Qué adaptación es más adecuada para un chico de 15 años con ansiedad?|Preguntar por sus gustos y explicarle el tratamiento|Usar marionetas para representar sus pensamientos|Acordar los objetivos solo con sus padres|A un adolescente no se le infantiliza: se le explica el tratamiento como a cualquiera.",
      "Los padres piden ayuda porque su hijo no se viste solo. El niño quiere que dejen de gritarle por las mañanas. ¿Qué hacer con esa petición?|Aceptarla como un objetivo más|Aplazarla hasta que se vista solo|Tratarla como una excusa del niño|Conviene acordar alguna meta que sea del propio menor, tan legítima como la de sus padres."
    ],
    inc: [
      "Sobre la adaptación de la TCC a la infancia|La tarea se comenta, pero no se hace en sesión|Una idea por sesión y un cuento ayudan a explicar|Los dibujos y las pegatinas sustituyen al registro|En lugar de hablar de la tarea, se hace allí mismo."
    ],
    seq: [],
    cls: [
      "Distorsión y deficiencia según Kendall|Distorsión: procesar mal la información; ver una amenaza donde no la hay; típica de ansiedad y depresión|Deficiencia: no llegar a procesar; actuar sin pararse a pensar; típica de la impulsividad"
    ] },
  { t: "Ansiedad: practicar la valentía",
    tip: "Coping Cat, de Kendall, enseña primero a reconocer la ansiedad con el plan FEAR y después expone. En el ensayo CAMS lo más eficaz fue combinar TCC y sertralina. Los programas con más exposición dentro de la sesión obtienen mejores resultados, y los que añaden relajación, peores. SPACE, que trabaja solo con los padres, no fue inferior a la TCC con el menor.",
    v: [
      "Coping Cat=Programa de Kendall para la ansiedad infantil: aprender y después exponerse",
      "Plan FEAR=Siglas del programa de Kendall: miedo, expectativas, ideas y acciones, resultados",
      "CAMS=Ensayo de TCC, sertralina o ambas en ansiedad de menores (2008)",
      "SPACE=Tratamiento de la ansiedad infantil que trabaja solo con los padres",
      "POTS=Ensayo de 2004 sobre el trastorno obsesivo-compulsivo en menores",
      "Whiteside et al. (2020)=Más exposición en la sesión se asocia con mejores resultados en ansiedad infantil",
      "James et al. (2020)=Revisión Cochrane de 87 estudios sobre la TCC en la ansiedad de menores",
      "Reducir la acomodación=Los padres dan apoyo y dejan de adaptarse al miedo de su hijo"
    ],
    g: [
      "En el ensayo CAMS, el tratamiento con más menores mejorados fue ___.|la combinación|la sertralina sola|la TCC sola",
      "En la revisión Cochrane de 2020, el 49,4 % dejó de tener el diagnóstico con TCC, frente al ___ en lista de espera.|17,8 %|37,8 %|47,8 %",
      "Los programas de ansiedad infantil que añaden ___ obtienen peores resultados.|relajación|exposición|trabajo con padres",
      "El programa SPACE trabaja únicamente con ___.|los padres|el menor|el profesorado",
      "En el plan FEAR, la letra R se refiere a los resultados y ___.|recompensas|recuerdos|relajación"
    ],
    tf: [
      "En el CAMS, la TCC y la sertralina por separado dieron resultados parecidos, por encima del placebo.|V",
      "En la revisión Cochrane, la TCC superó con claridad al tratamiento habitual en la ansiedad infantil.|F|La ventaja clara fue frente a la espera. Frente al tratamiento habitual, la diferencia no está clara.",
      "Trabajar solo con los padres no sirve para tratar la ansiedad de un niño.|F|SPACE trabaja solo con los padres y no fue inferior a la TCC con el menor.",
      "En el seguimiento de los jóvenes del CAMS, solo el 22 % se mantuvo en remisión estable.|V"
    ],
    q: [
      "Los padres de Izan, de 9 años, duermen con él cada noche para que no tenga miedo. Él no quiere acudir a terapia. ¿Qué programa encaja mejor?|SPACE, que trabaja solo con los padres|Coping Cat, que expone al propio menor|Triple P, que trata problemas de conducta|SPACE enseña a dar apoyo y a dejar de acomodarse al miedo. No fue inferior a la TCC con el niño.",
      "Una terapeuta dedica casi todas las sesiones a enseñar relajación y deja la exposición para el final. ¿Qué dicen los datos?|Que más exposición en sesión da mejores resultados|Que la relajación es el ingrediente más activo|Que el orden y el contenido apenas influyen|Los programas con más exposición en sesión funcionan mejor, y los que añaden relajación, peor (Whiteside et al., 2020).",
      "¿Cuál es el orden de mejoría en el CAMS, de mayor a menor?|Combinado, TCC, sertralina y placebo|Combinado, sertralina, placebo y TCC|Sertralina, combinado, TCC y placebo|80,7 %, 59,7 %, 54,9 % y 23,7 %. La TCC y la sertralina quedaron igualadas entre sí.",
      "En el ensayo POTS sobre el trastorno obsesivo-compulsivo en menores, ¿qué logró más remisiones?|El tratamiento combinado|La TCC sola|La sertralina sola|Remitió el 53,6 % con el combinado, el 39,3 % con TCC, el 21,4 % con sertralina y el 3,6 % con placebo."
    ],
    inc: [
      "Sobre el programa Coping Cat|Empieza por la exposición|Lo creó Philip Kendall|Dura unas 16 sesiones|La primera mitad enseña a reconocer la ansiedad y a preparar un plan. La exposición viene en la segunda."
    ],
    seq: [
      "Plan FEAR de Coping Cat|¿Siento miedo y qué nota mi cuerpo?>¿Espero que pase algo malo?>¿Qué ideas y acciones me ayudan?>¿Cómo ha ido? Me lo reconozco"
    ],
    cls: [] },
  { t: "Depresión: ayuda real, efectos modestos",
    tip: "En la infancia la depresión puede mostrarse más como irritabilidad que como tristeza. La terapia ayuda menos que en la ansiedad. En el TADS, a las 12 semanas la TCC sola no superó con claridad al placebo, pero a las 36 los tres tratamientos activos se habían igualado. La fluoxetina exige prescripción médica y vigilancia estrecha del riesgo suicida.",
    v: [
      "Irritabilidad=Estado que en la depresión infantil puede dominar más que la tristeza",
      "TADS=Ensayo de TCC, fluoxetina o ambas en 439 adolescentes con depresión",
      "IMPACT=Ensayo sin diferencias entre TCC, psicoanalítica breve e intervención psicosocial",
      "Fluoxetina=Único antidepresivo que superó al placebo en menores (Cipriani et al., 2016)",
      "116 111=Teléfono de ayuda a la infancia y la adolescencia",
      "Activación y reestructuración=Combinación que funcionó mejor a largo plazo (Oud et al., 2019)",
      "Prevención universal en aulas=Programa a toda la clase, sin pruebas suficientes para implantarlo",
      "Eckshtain et al. (2020)=Efecto de 0,36 al terminar la terapia y de 0,21 en el seguimiento"
    ],
    g: [
      "En el TADS, a las 36 semanas los tres tratamientos activos ___.|se habían igualado|seguían muy separados|habían empeorado",
      "En el TADS, los acontecimientos suicidas fueron más frecuentes con ___.|fluoxetina sola|TCC sola|el combinado",
      "En una red de ensayos con menores deprimidos, el único antidepresivo que superó al placebo fue la ___.|fluoxetina|sertralina|imipramina",
      "El efecto de la psicoterapia en la depresión ___ de la infancia a la edad adulta joven.|aumenta|disminuye|desaparece",
      "El ensayo ___ comparó TCC, terapia psicoanalítica breve e intervención psicosocial breve en adolescentes.|IMPACT|TADS|CAMS"
    ],
    tf: [
      "En el TADS, la TCC sola superó con claridad al placebo en la semana 12.|F|Respondió el 43,2 % frente al 34,8 %, sin superioridad clara. Se igualó a los demás en la semana 36.",
      "Las quejas físicas y la bajada de notas pueden ser señales de depresión en un menor.|V",
      "Ningún antidepresivo ha superado al placebo antes de los 18 años.|F|La fluoxetina lo superó, con un beneficio modesto y vigilancia estrecha del riesgo suicida.",
      "Dar un programa preventivo a toda la clase no ha demostrado beneficios suficientes para implantarlo de forma general.|V"
    ],
    q: [
      "Aitor, de 10 años, lleva semanas irritable, con dolor de tripa, peores notas y sin ganas de jugar. No parece triste. ¿Qué conviene hacer?|Explorar una posible depresión y preguntar por acoso|Descartar la depresión, porque no parece triste|Tratarlo solo como un problema de conducta|En la infancia puede dominar la irritabilidad. Hay que preguntar también por sueño, familia e ideas de suicidio.",
      "En el TADS, ¿qué orden de respuesta hubo en la semana 12, de mayor a menor?|Combinado, fluoxetina, TCC y placebo|Combinado, TCC, fluoxetina y placebo|Fluoxetina, combinado, placebo y TCC|71,0 %, 60,6 %, 43,2 % y 34,8 %. En la semana 36, los tres activos estaban igualados.",
      "Una adolescente con depresión empieza a tomar fluoxetina por prescripción médica. ¿Qué es imprescindible, sobre todo al inicio?|Vigilar de cerca el riesgo suicida|Suspender la terapia psicológica|Evitar hablar de ideas de suicidio|El beneficio es modesto y exige vigilancia estrecha del riesgo suicida, con preguntas directas y sin alarma.",
      "¿Qué muestra el ensayo IMPACT sobre la depresión adolescente?|Que la TCC no es la única opción|Que la TCC supera a las demás|Que la terapia no aporta nada|La TCC, la psicoanalítica breve y la intervención psicosocial breve no mostraron diferencias."
    ],
    inc: [
      "Sobre la terapia en la depresión de menores|Su efecto medio es mayor que en la ansiedad|Implicar a las figuras de cuidado mejora el resultado|El efecto baja en el seguimiento|En 447 estudios, el efecto fue de 0,61 en ansiedad y de 0,29 en depresión (Weisz et al., 2017)."
    ],
    seq: [],
    cls: [
      "Ensayos con menores|TADS: 439 adolescentes; fluoxetina|CAMS: ansiedad en menores; sertralina|IMPACT: psicoanalítica breve; intervención psicosocial breve"
    ] },
  { t: "Conducta, familia y escuela",
    tip: "En los problemas de conducta infantil, el tratamiento con más respaldo es el entrenamiento a padres, no porque tengan la culpa, sino porque están allí todos los días. Patterson describió el ciclo coercitivo: el niño recibe refuerzo positivo al conseguir lo que quiere, y el adulto, refuerzo negativo cuando cesan los gritos. El rechazo a ir al colegio no es un diagnóstico y se analiza por su función.",
    v: [
      "Ciclo coercitivo=Niño y adulto se refuerzan mutuamente al gritar y ceder (Patterson)",
      "Entrenamiento a padres=Enseñar atención positiva, órdenes claras y consecuencias",
      "Años Increíbles=Programa para familias de Carolyn Webster-Stratton",
      "PCIT=Terapia de interacción padres-hijos",
      "Elogio concreto=«Has recogido sin que te lo pida», mejor que «qué bueno eres»",
      "Tarjeta diaria=Una o dos metas anotadas que viajan entre casa y clase",
      "Christopher Kearney=Describió cuatro funciones del rechazo a ir al colegio",
      "Atención positiva=Diez minutos diarios de juego que dirige el niño"
    ],
    g: [
      "El ciclo coercitivo entre padres e hijos lo describió Gerald ___.|Patterson|Kearney|Kazdin",
      "Cuando el adulto cede y cesan los gritos, su conducta de ceder recibe un refuerzo ___.|negativo|positivo|intermitente",
      "Cuando el niño grita y consigue el dulce, su conducta de gritar recibe un refuerzo ___.|positivo|negativo|vicario",
      "Ante un rechazo a ir al colegio, lo primero es descartar ___.|el acoso|la pereza|la superdotación",
      "En 154 ensayos, uno de los componentes con mejores resultados del entrenamiento a padres fue el ___.|elogio|encierro|sermón"
    ],
    tf: [
      "El rechazo a ir al colegio es un diagnóstico propio del DSM-5-TR.|F|No es un diagnóstico. Conviene preguntar por la función que cumple.",
      "En el entrenamiento a padres, las órdenes deben ser una, corta y en positivo.|V",
      "El entrenamiento a padres se recomienda porque ellos son los culpables del problema de conducta.|F|No tienen la culpa: se trabaja con ellos porque están allí todos los días.",
      "Lo acordado en casa funciona mejor si el profesorado lo conoce.|V"
    ],
    q: [
      "En la caja de una tienda, Leo grita y su padre le compra unas chuches. Los gritos cesan. ¿Por qué es probable que el padre vuelva a ceder?|Por el refuerzo negativo que recibe al callar Leo|Por el refuerzo positivo que recibe al callar Leo|Por el castigo negativo que supone comprar chuches|Se retira algo molesto, los gritos, y eso refuerza ceder. Leo recibe el refuerzo positivo.",
      "Noa, de 11 años, no va a clase desde hace dos semanas. Se ha descartado el acoso y teme las exposiciones orales. ¿Qué plan conviene?|Una vuelta pronta y gradual, con apoyo del centro|Esperar en casa hasta que no sienta ansiedad|Volver a jornada completa y exponer el primer día|Cada semana en casa hace más difícil la siguiente. Su función parece ser escapar de situaciones de evaluación.",
      "¿Cuál de estas frases es un elogio concreto?|«Has esperado tu turno sin interrumpir»|«Eres el niño más bueno del mundo»|«Hoy te has portado un poco mejor»|Nombra la conducta que se quiere repetir. Las otras dos son generales.",
      "Una madre castiga a su hijo encerrándolo a oscuras y humillándolo. ¿Qué es lo prioritario?|Proteger al menor y avisar a los servicios|Enseñarle a encerrarlo durante menos tiempo|Esperar a que termine el programa de padres|La prioridad es proteger. Nunca se admiten el castigo físico, los encierros ni las humillaciones."
    ],
    inc: [
      "Sobre el apoyo en la escuela|Conviene corregir al menor delante del grupo|Una señal discreta sirve para pedir ayuda|La tarea se puede dividir en pasos|No se debe exponer al menor delante del grupo."
    ],
    seq: [
      "Cómo se instala el ciclo coercitivo|El niño grita para conseguir algo>El adulto cede>Cesan los gritos y el adulto siente alivio>Los dos repiten lo que les funcionó"
    ],
    cls: [
      "Funciones del rechazo a ir al colegio, según Kearney|Alejarse de algo desagradable: evitar un malestar; escapar de situaciones sociales o de evaluación|Conseguir algo agradable: obtener atención; disfrutar de actividades más atractivas fuera"
    ] }
] }
);

SP.register(window.COURSE);
})({});
