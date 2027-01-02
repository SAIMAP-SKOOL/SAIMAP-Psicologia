(function(window){
// SAIMAP Psicología · Trastornos disociativos: evaluación e intervención
// Contenido alineado con el temario SAIMAP «Trastornos disociativos: evaluación e intervención en el trauma complejo» (v1.0, enero de 2027).
// Curso de la ruta de especialización en trauma (no es una asignatura del grado). Solo educativo: no sustituye a la atención psicológica ni médica.
window.COURSE = {
  id: "disociacion",
  title: "Trastornos disociativos: evaluación e intervención",
  short: "Trastornos disociativos",
  area: "Trauma e intervención especializada",
  rutas: { grado: null, pir: null },
  temario: "Trastornos-Disociativos_SAIMAP.pdf",
  capitulos: [
    { n: 1, t: "Del vínculo a la desconexión", from: 1, to: 4 },
    { n: 2, t: "Qué es y qué no es disociar", from: 5, to: 6 },
    { n: 3, t: "Síntomas: el cuerpo, la realidad y la memoria", from: 7, to: 10 },
    { n: 4, t: "Una personalidad en partes", from: 11, to: 13 },
    { n: 5, t: "Trabajar con las partes y con la persona", from: 14, to: 16 }
  ],
  units: []
};

// SAIMAP Psicología · Trastornos disociativos · Unidades 01–04
window.COURSE.units.push(
{ n: 1, t: "Un cerebro hecho para el vínculo", cap: 1, pir: "media", mods: [
  { t: "Buscar cobijo",
    tip: "El sistema de apego se enciende con el miedo, el dolor o la separación y se apaga con el consuelo. Un bebé no puede huir ni defenderse: su mejor defensa es un adulto cerca. La voz y el calor del otro bajan la activación. Con la repetición aprende que el malestar tiene final.",
    v: [
      "John Bowlby=Autor que llamó sistema de apego a la búsqueda de cobijo",
      "Sistema de apego=Tendencia a buscar protección en alguien ante el miedo o el dolor",
      "Figura de apego=Persona a la que el niño acude cuando se asusta",
      "Corregulación=Bajar la activación con la ayuda de otra persona",
      "Cortisol=Hormona que libera al final el eje del estrés",
      "Opioides propios=Sustancias del cuerpo que participan en el alivio al ser consolado",
      "Consuelo=Lo que apaga el sistema de apego",
      "Separación=Una de las señales que encienden el apego, junto al miedo y el dolor"
    ],
    g: [
      "El sistema de apego se enciende con el miedo y se apaga con el ___.|consuelo|castigo|silencio",
      "La mejor defensa de un bebé es que un adulto esté ___.|cerca|lejos|dormido",
      "La voz y el ritmo de otra persona ayudan a ___ la activación.|bajar|ignorar|disparar",
      "El niño consolado aprende que su malestar tiene ___.|final|culpa|premio",
      "La capacidad de calmarse con ayuda de otro se llama ___.|corregulación|absorción|simulación"
    ],
    tf: [
      "Buscar a la abuela tras un susto es una conducta de apego.|V",
      "El apego es un capricho que conviene corregir pronto.|F|Es un sistema de protección que acompaña al ser humano desde siempre.",
      "La oxitocina explica por sí sola todo el vínculo.|F|Participan varias sustancias y procesos. No hay una «hormona del amor» que lo explique todo.",
      "El consuelo repetido enseña que pedir ayuda sirve.|V"
    ],
    q: [
      "Una niña oye un petardo, corre hacia su abuela y luego vuelve a jugar. ¿Qué ha ocurrido?|El apego se activó y se apagó|La niña mostró una fobia grave|La abuela reforzó un capricho|El miedo encendió la búsqueda de protección. El consuelo la apagó y volvió el juego.",
      "¿Por qué un bebé humano necesita tanto al adulto?|No puede huir ni defenderse|Aún no siente dolor ni miedo|Carece de sistema de estrés|Su defensa consiste en mantener cerca a alguien grande.",
      "¿Cuál de estas señales enciende el apego?|La separación|El aburrimiento leve|La saciedad|Miedo, dolor y separación ponen en marcha la búsqueda de la figura que cuida.",
      "¿Qué tres aprendizajes deja el consuelo repetido?|Final, ayuda y nombre|Orden, silencio y premio|Culpa, control y olvido|El malestar acaba, pedir ayuda sirve y lo que se siente se puede nombrar."
    ],
    inc: [
      "Sobre el sistema de apego|Desaparece a los dos años|Protege al que no puede huir|Se activa con el dolor|No es una etapa que se supera. Sigue activo de otras formas."
    ],
    seq: [
      "Del susto al juego|Suena un petardo>La niña corre hacia su abuela>Recibe consuelo>Baja la activación>Vuelve a jugar"
    ],
    cls: [] },
  { t: "Tres sistemas en juego",
    tip: "Apego, defensa y exploración se turnan según la situación. El miedo lleva a buscar a alguien; el peligro, a alejarse o pelear; la seguridad, a jugar y aprender. En una infancia suficientemente buena colaboran. La teoría estructural propone que, tras un trauma grave, dejan de hacerlo.",
    v: [
      "Sistema de defensa=Conjunto de respuestas que se activan ante un peligro",
      "Exploración=Sistema que lleva a jugar, aprender y relacionarse",
      "Seguridad=Condición que enciende la exploración",
      "Peligro=Señal que empuja a alejarse, pelear o quedarse quieto",
      "Soledad=Estado que, como el miedo, empuja a acercarse a quien cuida",
      "Infancia suficientemente buena=Aquella en la que los sistemas colaboran y se turnan con fluidez",
      "Disociación estructural=Teoría que habla de sistemas que dejan de trabajar juntos",
      "Quedarse quieto=Una de las respuestas de la defensa, además de huir o pelear"
    ],
    g: [
      "La exploración se enciende con la ___.|seguridad|amenaza|soledad",
      "El apego empuja a ___ a quien cuida.|acercarse|enfrentarse|engañar",
      "En una infancia suficientemente buena, los tres sistemas ___.|colaboran|compiten|se apagan",
      "Ante un peligro manda el sistema de ___.|defensa|exploración|juego",
      "Tras un trauma grave, la teoría propone que los sistemas funcionan por ___.|separado|turnos|imitación"
    ],
    tf: [
      "Jugar y trabajar forman parte de la exploración y la vida diaria.|V",
      "La defensa incluye solo huir y pelear.|F|También incluye esconderse y quedarse quieto.",
      "Para explorar, un niño necesita sentirse en peligro.|F|La exploración se enciende con la seguridad.",
      "La niña del petardo pasó por los tres sistemas en poco tiempo.|V"
    ],
    q: [
      "Un niño deja de jugar en cuanto oye un portazo. ¿Qué sistema se ha puesto al mando?|La defensa|La exploración|El aprendizaje|Ante una señal de peligro, la exploración se interrumpe.",
      "¿Qué tienen en común el apego y la defensa?|Responden a una amenaza|Aparecen solo en adultos|Sirven para aprender a leer|Uno acerca a quien protege y la otra aleja del peligro.",
      "¿Qué ocurre tras un trauma grave, según la teoría estructural?|Los sistemas dejan de colaborar|Los sistemas desaparecen del todo|Solo queda activa la exploración|La vida diaria y la defensa empiezan a funcionar por separado.",
      "Un adulto trabaja bien, cuida de sus hijos y ríe con amigos. ¿Qué sistema predomina?|El de la vida diaria|El de la inmovilidad|El de la defensa|Trabajar, aprender y relacionarse son propios de la exploración y la vida diaria."
    ],
    inc: [
      "Sobre los tres sistemas|Funcionan siempre a la vez|Se turnan según la situación|La seguridad permite explorar|Lo habitual es que uno lleve el mando y vaya dejando paso a otro."
    ],
    seq: [],
    cls: [
      "¿Qué sistema es?|Apego: llamar a mamá; agarrarse a una pierna|Defensa: salir corriendo; esconderse|Exploración: probar un juguete nuevo; hacer amigos"
    ] },
  { t: "Cuando quien calma asusta",
    tip: "Si la figura que debería calmar es la que asusta, el niño recibe dos órdenes contrarias: acércate y aléjate. Main y Hesse lo describieron como un miedo sin solución, ligado al apego desorganizado. Liotti propuso que de esa relación puede nacer la disociación. Un cuidador que abdica también desorganiza.",
    v: [
      "Mary Main=Investigadora que, con Hesse, describió el miedo sin solución",
      "Miedo sin solución=Conflicto de quien teme a la misma persona que necesita",
      "Apego desorganizado=Conductas contradictorias o congeladas ante el cuidador",
      "Giovanni Liotti=Autor que unió el apego desorganizado con la disociación",
      "Estrategias de control=Cuidar del adulto o mandar sobre él para mantener la relación",
      "Cuidador que abdica=Adulto que no agrede, pero deja al niño solo con su miedo",
      "Imágenes incompatibles=Rescate, peligro y culpa que el niño no logra unir en una historia",
      "Acercarse con cabeza girada=Ejemplo de conducta contradictoria ante el cuidador"
    ],
    g: [
      "El apego dice «acércate» y la defensa dice «___».|aléjate|juega|duerme",
      "Main y Hesse hablaron de un miedo sin ___.|solución|motivo|memoria",
      "Cuidar del adulto o mandar sobre él son estrategias de ___.|control|juego|estudio",
      "Un cuidador que ___ deja al niño solo con su miedo.|abdica|consuela|explora",
      "Liotti describió imágenes del cuidador que el niño no logra ___.|unir|dibujar|copiar"
    ],
    tf: [
      "El miedo sin solución aparece cuando el cuidador es a la vez refugio y amenaza.|V",
      "Hacen falta golpes para que el apego se desorganice.|F|También puede ocurrir con un cuidador que deja al niño solo con su miedo.",
      "Un niño que cuida de su madre asustada puede estar usando una estrategia de control.|V",
      "Liotti atribuyó la disociación solo a la genética.|F|La situó en la relación temprana con el cuidador."
    ],
    q: [
      "Un niño camina hacia su padre, se para a medio camino y queda inmóvil. ¿Qué sugiere?|Un conflicto entre apego y miedo|Una falta de interés por el padre|Un juego propio de su edad|Acercarse y alejarse a la vez no es posible. La conducta se congela.",
      "Una niña de siete años organiza la casa y consuela a su madre. ¿Cómo lo leería Liotti?|Como estrategia de control|Como exploración libre|Como señal de madurez plena|Cuidar del adulto es una forma de mantener la relación cuando da miedo o falla.",
      "¿Qué añadió Liotti en 2017?|También desorganiza abdicar|Solo importan los golpes|El apego no influye nada|Un adulto que no agrede y se ausenta también deja al niño sin salida.",
      "¿Qué papeles alterna la imagen del cuidador, según Liotti?|Rescate, peligro y culpa|Premio, castigo y juego|Amigo, maestro y rival|Son imágenes que no encajan en una sola historia."
    ],
    inc: [
      "Sobre el cuidador que asusta|El niño puede obedecer a los dos impulsos|El conflicto no tiene una buena salida|Puede haber conductas contradictorias|Acercarse y alejarse a la vez es imposible. De ahí el bloqueo."
    ],
    seq: [
      "El camino que propuso Liotti|El cuidador asusta o se ausenta>El niño forma imágenes incompatibles>Usa estrategias de control>Las estrategias fallan>Aparecen los síntomas"
    ],
    cls: [] },
  { t: "De la cuna a los veinte años",
    tip: "Los estudios que siguen a las mismas personas apoyan la relación entre apego, trauma y disociación. En el de Dutra, la falta de respuesta de los cuidadores fue lo que mejor la predijo. Son muestras pequeñas: el apego desorganizado sube la probabilidad y no condena a nadie.",
    v: [
      "Estudio prospectivo=El que sigue a las mismas personas a lo largo del tiempo",
      "Ogawa et al. (1997)=Seguimiento de Minnesota desde la infancia hasta la juventud",
      "Dutra et al. (2009)=Siguieron a 56 personas de familias con pocos recursos hasta los 19 años",
      "Byun et al. (2016)=Estudiaron la relación con los padres en torno a los veinte años",
      "Falta de respuesta=Mejor predictor de disociación en el estudio de Dutra",
      "Maltrato verbal=Único tipo de trauma que añadía algo en el estudio de Dutra",
      "Relación probabilística=Aumenta las opciones de un resultado sin asegurarlo",
      "«¿A quién ibas?»=Pregunta clínica sobre el consuelo que hubo en la infancia"
    ],
    g: [
      "En Minnesota, un trauma más temprano y grave predecía ___ disociación.|más|menos|igual",
      "Dutra siguió a 56 personas hasta los ___ años.|19|7|45",
      "Lo que faltó puede pesar tanto como lo que ___.|pasó|soñó|leyó",
      "El apego desorganizado es un factor de ___.|riesgo|protección|diagnóstico",
      "Un estudio ___ sigue a las mismas personas durante años.|prospectivo|transversal|piloto"
    ],
    tf: [
      "En el estudio de Dutra, la falta de respuesta temprana predijo la disociación.|V",
      "Quien tuvo apego desorganizado acabará con un trastorno disociativo.|F|Es un factor de riesgo. Muchas personas no desarrollan el problema.",
      "Se puede disociar sin haber tenido un apego desorganizado.|V",
      "Estos seguimientos incluyeron a decenas de miles de personas.|F|Son pocos y pequeños. El de Dutra contó con 56 participantes."
    ],
    q: [
      "Una paciente dice: «A mí nadie me pegó, así que no será eso». ¿Qué conviene explorar?|Si hubo alguien que respondiera|Si miente sobre su infancia|Si recuerda algún golpe oculto|La falta de respuesta también se asocia a la disociación.",
      "¿Qué vieron Byun et al. (2016)?|Pesa la relación actual con los padres|El apego no importa en la juventud|La disociación se cura a los veinte|Parte del vínculo entre abuso y disociación pasaba por esas dificultades.",
      "¿Qué ventaja tiene un estudio prospectivo?|Mide antes de ver el resultado|Evita que nadie abandone|Demuestra la causa sin dudas|No depende solo del recuerdo del pasado. Aun así, no prueba por sí mismo la causa.",
      "¿Qué conclusión es prudente?|El apego influye, no determina|El apego es la causa única|El apego no guarda relación|Hablamos de probabilidades, con muestras pequeñas."
    ],
    inc: [
      "Sobre los estudios de seguimiento|Prueban que solo importan los golpes|Unen cuidado temprano y disociación|Tienen muestras pequeñas|En el de Dutra, la falta de respuesta predijo mejor que la mayoría de los traumas."
    ],
    seq: [],
    cls: [] }
] },
{ n: 2, t: "El cuerpo ante el peligro", cap: 1, pir: "media", mods: [
  { t: "De la alerta al colapso",
    tip: "Schauer y Elbert ordenaron las respuestas al peligro en una cascada: quedarse quieto y mirar, huir, luchar, inmovilidad tónica y colapso. Las primeras activan; las últimas aparecen cuando no hay salida. Es un mapa, no un horario: no todo el mundo pasa por todos los pasos.",
    v: [
      "Cascada de defensa=Secuencia de respuestas ante un peligro, de la alerta al colapso",
      "Schauer y Elbert=Autores que ordenaron la cascada en 2010",
      "Kozlowska et al. (2015)=Revisión de la cascada pensada para la clínica",
      "Quieto y mirar=Primera respuesta, con los sentidos muy abiertos",
      "Huir o luchar=Tramo de máxima activación, con el corazón rápido",
      "Inmovilidad tónica=Rigidez involuntaria con terror cuando no hay escapatoria",
      "Colapso=Respuesta final con flojedad, mareo e insensibilidad",
      "Desmayo=Posible final del apagón del cuerpo"
    ],
    g: [
      "Ante un peligro, el cuerpo decide antes que la ___.|voluntad|digestión|memoria",
      "La primera respuesta es quedarse quieto y ___.|mirar|dormir|gritar",
      "Cuando no hay salida puede aparecer la inmovilidad ___.|tónica|voluntaria|fingida",
      "En el colapso hay flojedad e insensibilidad al ___.|dolor|sonido|calor",
      "La cascada es un mapa, no un ___.|horario|dibujo|síntoma"
    ],
    tf: [
      "La disociación durante el suceso se sitúa sobre todo en el tramo final.|V",
      "Todo el mundo pasa por los cinco pasos en el mismo orden.|F|Hay saltos y diferencias. Dos personas pueden reaccionar de forma opuesta.",
      "En la inmovilidad tónica los músculos están rígidos.|V",
      "En el colapso sube mucho la energía para pelear.|F|Ocurre lo contrario: el cuerpo se apaga."
    ],
    q: [
      "En un atraco, Hugo queda rígido, aterrado y sin voz. ¿Qué respuesta es?|Inmovilidad tónica|Huida|Exploración|Terror, rigidez e imposibilidad de moverse son sus rasgos.",
      "¿Cuándo aparecen las últimas respuestas de la cascada?|Cuando actuar no sirve|Cuando hay aburrimiento|Cuando llega la ayuda|Responden a lo inevitable, no a cualquier cosa que dé miedo.",
      "¿Qué distingue la inmovilidad tónica del colapso?|La rigidez frente a la flojedad|La alegría frente a la pena|La voluntad frente al azar|En la primera hay tensión y terror. En el segundo, el cuerpo se afloja.",
      "Dos hermanas viven el mismo accidente. Una grita y otra se queda ausente. ¿Qué se concluye?|Ambas reacciones son posibles|Una de las dos está fingiendo|La que calla no sufrió nada|La cascada no funciona igual en todas las personas."
    ],
    inc: [
      "Sobre la cascada de defensa|Se elige con calma cada paso|Empieza con la alerta|Puede acabar en desmayo|Son respuestas automáticas. No se eligen."
    ],
    seq: [
      "La cascada de defensa|Quedarse quieto y mirar>Huir>Luchar>Inmovilidad tónica>Colapso"
    ],
    cls: [] },
  { t: "Quedarse inmóvil no es consentir",
    tip: "Möller evaluó a 298 mujeres tras una violación: el 70 % contó una inmovilidad significativa. Quienes se quedaron inmóviles tuvieron más TEPT y depresión a los seis meses. Explicarlo pronto alivia la culpa. La falta de resistencia no dice nada del consentimiento.",
    v: [
      "Möller et al. (2017)=Estudio con 298 mujeres atendidas tras una violación",
      "Siete de cada diez=Mujeres de ese estudio que contaron inmovilidad significativa",
      "OR 2,75=Aumento de las probabilidades de TEPT tras la inmovilidad",
      "Disociación peritraumática=La que ocurre durante el suceso o justo después",
      "Ozer et al. (2003)=Metaanálisis de 68 estudios sobre predictores del TEPT",
      "Inmovilidad extrema=La que contó el 48 % de las mujeres de ese estudio",
      "A cámara lenta=Forma habitual de describir lo vivido con disociación en el suceso",
      "«Tu cuerpo se bloqueó»=Explicación que alivia la culpa tras una agresión"
    ],
    g: [
      "En el estudio de Möller, el ___ contó una inmovilidad significativa.|70 %|7 %|25 %",
      "No resistirse puede ser un signo de ___.|terror|acuerdo|calma",
      "La disociación ___ ocurre durante el suceso o justo después.|peritraumática|estructural|infantil",
      "Explicar pronto el bloqueo ayuda a reducir la ___.|culpa|memoria|atención",
      "En el metaanálisis de Ozer, la disociación fue el predictor con ___ relación con el TEPT.|mayor|menor|nula"
    ],
    tf: [
      "La inmovilidad tras una agresión se asoció a más depresión grave.|V",
      "Quien no grita durante una agresión ha consentido.|F|El cuerpo puede bloquearse sin permiso. La inmovilidad es frecuente.",
      "Sentirse fuera del cuerpo durante el suceso asegura un TEPT.|F|Aumenta la probabilidad. También influyen otras cosas, como el apoyo posterior.",
      "El apoyo que llega después influye en la evolución.|V"
    ],
    q: [
      "Una paciente repite: «No hice nada, no grité». ¿Qué respuesta ayuda más?|«Tu cuerpo se bloqueó, no lo elegiste»|«La próxima vez intenta defenderte»|«Mejor no hablemos nunca de eso»|Es información correcta y quita culpa.",
      "«Lo veía todo desde el techo», cuenta un hombre sobre su accidente. ¿Qué describe?|Disociación peritraumática|Amnesia infantil|Simulación|Se sintió fuera del cuerpo durante el suceso.",
      "¿Cuántas mujeres de Möller contaron una inmovilidad extrema?|El 48 %|El 4 %|El 95 %|El 70 % contó inmovilidad significativa y casi la mitad, extrema.",
      "¿Cómo se interpreta un factor asociado al TEPT?|Sube el riesgo, no lo asegura|Provoca siempre el trastorno|No aporta ninguna información|La mayor parte de la variación depende de otros factores."
    ],
    inc: [
      "Sobre la inmovilidad en una agresión|Indica que la persona aceptó|Es una respuesta involuntaria|Se asocia a más TEPT|Nunca indica consentimiento."
    ],
    seq: [],
    cls: [] },
  { t: "La ventana de tolerancia",
    tip: "Siegel propuso esta imagen. Dentro se siente y se piensa a la vez; por encima hay pánico o rabia; por debajo, vacío y desconexión. Por encima conviene bajar el ritmo; por debajo, activar con suavidad. Es un marco clínico, no una medida.",
    v: [
      "Daniel Siegel=Autor de la imagen de la ventana de tolerancia",
      "Ventana de tolerancia=Zona en la que se puede sentir y pensar a la vez",
      "Hiperactivación=Estado de alarma con pánico, rabia o agitación",
      "Hipoactivación=Estado de apagón con vacío, lentitud y desconexión",
      "Alargar la exhalación=Recurso para quien está por encima",
      "Nombrar objetos=Recurso para activar con suavidad a quien está por debajo",
      "Llorar y seguir hablando=Señal de que la persona está dentro",
      "Marco clínico=Idea que orienta el trabajo sin ser una medida"
    ],
    g: [
      "Por encima de la ventana está la ___.|hiperactivación|hipoactivación|amnesia",
      "A quien ya está apagado no conviene ___ más.|relajarlo|escucharlo|nombrarle objetos",
      "Sentir no es lo mismo que ___.|desbordarse|pensar|recordar",
      "Por debajo de la ventana, la voz suele sonar ___.|plana|alegre|acelerada",
      "La ventana es un marco clínico, no una ___.|medida|imagen|metáfora"
    ],
    tf: [
      "Mirar al vacío y tardar en contestar sugiere hipoactivación.|V",
      "Ante cualquier llanto hay que detener el trabajo.|F|Llorar mientras se sigue en contacto puede estar dentro de la ventana.",
      "Un escáner permite ver la ventana de tolerancia.|F|Nadie la ha visto en un escáner. Es una imagen para orientar.",
      "Cada persona tiene señales propias que conviene conocer.|V"
    ],
    q: [
      "Samira respira rápido y mira a la puerta. ¿Qué conviene?|Bajar el ritmo y parar el relato|Pedirle más detalles del suceso|Animarla a cerrar los ojos|Está por encima. Primero hay que recuperar suelo.",
      "Un paciente está frío, lento y con la mirada perdida. ¿Qué ayuda?|Empujar el suelo con los pies|Una relajación larga y guiada|Respirar hondo con ojos cerrados|Está por debajo. Relajarlo puede hundirlo más.",
      "Nuria llora mientras cuenta la muerte de su hermano y te mira. ¿Qué haces?|Seguir con ella al mismo ritmo|Cambiar de tema enseguida|Terminar la sesión ya|Está triste y en contacto. Eso cabe dentro de la ventana.",
      "¿Cuándo resulta útil esta imagen?|Si se llena con señales propias|Si se usa como test numérico|Si sustituye a la entrevista|Paciente y terapeuta concretan cómo se ve cada zona en esa persona."
    ],
    inc: [
      "Sobre la ventana de tolerancia|Está demostrada con neuroimagen|Ayuda a decidir en la sesión|Tiene una zona alta y otra baja|Falta investigación que la mida de forma directa."
    ],
    seq: [],
    cls: [
      "¿Dónde está la persona?|Por encima: habla atropellado; respira muy rápido|Por dentro: llora y conversa; siente y piensa|Por debajo: voz plana; mirada vacía"
    ] },
  { t: "La teoría polivagal, con cuidado",
    tip: "Porges propuso que el nervio vago tiene una rama ligada a la relación y otra al apagón. El esquema ayuda a muchos pacientes. La fisiología que lo sostiene está muy cuestionada: Grossman (2023) consideró insostenibles o muy improbables sus cinco premisas. Conviene usar palabras corrientes.",
    v: [
      "Stephen Porges=Autor de la teoría polivagal",
      "Nervio vago=Nervio sobre el que se construye la teoría polivagal",
      "Rama ventral=La que Porges liga a la seguridad y la relación social",
      "Rama dorsal=La que Porges liga al apagón",
      "Sistema simpático=El de la lucha y la huida",
      "Paul Grossman=Autor que revisó y criticó las cinco premisas de la teoría",
      "«Echó el freno»=Forma corriente de explicar que el cuerpo se apagó",
      "Ritmo cardiaco y respiración=Única medida de la que depende demasiado la teoría, según Grossman"
    ],
    g: [
      "La teoría polivagal es una propuesta de Stephen ___.|Porges|Siegel|Janet",
      "Según Porges, la rama ___ se liga al apagón.|dorsal|ventral|simpática",
      "Grossman revisó sus ___ premisas principales.|cinco|dos|veinte",
      "En consulta conviene conservar lo ___.|observable|dudoso|técnico",
      "«Tu vago dorsal se ha activado» suena preciso y no lo ___.|es|parece|dice"
    ],
    tf: [
      "La base fisiológica de la teoría polivagal está muy discutida.|V",
      "Si una teoría ayuda a los pacientes, su fisiología queda demostrada.|F|Una imagen puede ser útil y apoyarse en datos discutidos.",
      "La presencia tranquila de otra persona puede ayudar a calmarse.|V",
      "Grossman confirmó las premisas de Porges.|F|Concluyó que eran insostenibles o muy improbables."
    ],
    q: [
      "¿Cómo explicar el apagón sin prometer de más?|«Tu cuerpo echó el freno»|«Tu vago dorsal está dañado»|«Tienes un nervio muy antiguo»|Las palabras corrientes cuentan lo mismo sin dar por cerrado lo discutido.",
      "Un folleto presenta la teoría polivagal como ciencia probada. ¿Qué objeción cabe?|Sus premisas están cuestionadas|Nunca se ha usado en terapia|No habla del nervio vago|La crítica se dirige a la fisiología, no a que la gente se acelere o se apague.",
      "¿Qué parte puede conservar el clínico?|Lo que se ve en la persona|La explicación nerviosa completa|La medida única del ritmo cardiaco|Aceleración, apagón y efecto de una presencia tranquila son observables.",
      "¿Qué criticó Grossman, entre otras cosas?|Depender de una sola medida|Estudiar a demasiada gente|Hablar de seguridad y relación|La teoría se apoya en el cambio del ritmo del corazón con la respiración."
    ],
    inc: [
      "Sobre la teoría polivagal|Es un hecho ya demostrado|La propuso Porges|Distingue dos ramas del vago|Es una propuesta con una base muy discutida."
    ],
    seq: [],
    cls: [] }
] },
{ n: 3, t: "El cerebro que se desconecta", cap: 1, pir: "alta", mods: [
  { t: "Demasiado freno o demasiado poco",
    tip: "Lanius describió dos formas de regular mal la emoción en el TEPT. Con poco freno, la persona revive el suceso. Con demasiado, la emoción se apaga y aparece la irrealidad. Una misma persona puede pasar de una a otra. La calma aparente puede engañar.",
    v: [
      "Ruth Lanius=Autora del modelo de los dos tipos de mala regulación en el TEPT",
      "Inframodulación=Freno emocional insuficiente, con reviviscencias",
      "Sobremodulación=Freno emocional excesivo, con distancia e irrealidad",
      "Corteza prefrontal medial=Zona que participa en frenar la emoción",
      "Amígdala=Región emocional que se dispara cuando falta freno",
      "Voz de noticiario=Señal de calma aparente al contar algo terrible",
      "Revivir=Lo que ocurre cuando el freno es escaso",
      "«Como si fuera otra»=Frase típica de quien frena demasiado"
    ],
    g: [
      "Con poco freno emocional, la persona ___ el suceso.|revive|olvida|inventa",
      "Con demasiado freno aparece la ___.|irrealidad|euforia|lucidez",
      "La calma aparente puede ___.|engañar|curar|diagnosticar",
      "En la inframodulación se dispara la ___.|amígdala|retina|médula",
      "Una persona puede ___ entre los dos estados el mismo día.|alternar|elegir|decidir"
    ],
    tf: [
      "Contar una agresión con voz plana no prueba que esté superada.|V",
      "La sobremodulación consiste en poco freno emocional.|F|Consiste en un freno excesivo que apaga la emoción.",
      "Nadie pasa de un estado a otro.|F|Puede ocurrir incluso en la misma tarde.",
      "Interesa saber en qué momentos se apaga la persona.|V"
    ],
    q: [
      "«Lo oía como si le hubiera pasado a otra», dice una paciente. ¿Qué sugiere?|Sobremodulación|Inframodulación|Exploración|La emoción queda apagada y aparece la distancia.",
      "Al oír su relato, a Tomás se le dispara el corazón y vuelve a estar allí. ¿Qué ocurre?|Falta freno emocional|Sobra freno emocional|No hay emoción alguna|Es la inframodulación, la cara de la reviviscencia.",
      "¿Qué pregunta ayuda más al clínico?|«¿Qué precede al apagón?»|«¿Es disociativo o no?»|«¿Quién tiene la culpa?»|Los estados cambian. Interesa saber cuándo y con qué.",
      "Una mujer cuenta una violación sin mostrar emoción. ¿Qué es prudente pensar?|Puede estar frenando a fondo|Seguro que lo ha superado|Seguro que lo ha inventado|La calma aparente no indica ni superación ni mentira."
    ],
    inc: [
      "Sobre el modelo de Lanius|La calma siempre indica superación|Describe dos tipos de regulación|Ayuda a entender la distancia|La voz tranquila puede ser exceso de freno."
    ],
    seq: [],
    cls: [
      "¿Poco freno o demasiado?|Poco freno: corazón disparado; volver a estar allí|Demasiado freno: sentirse lejos; emoción apagada"
    ] },
  { t: "El subtipo disociativo del TEPT",
    tip: "El DSM-5 añadió la especificación «con síntomas disociativos»: TEPT completo más despersonalización o desrealización. Las cifras van del 14,4 % al 48,1 % según el método; la media es del 38,1 %. La CIE-11 no tiene ese subtipo.",
    v: [
      "Subtipo disociativo=TEPT con despersonalización o desrealización persistentes",
      "Despersonalización=Sentirse separado de la propia mente o del cuerpo",
      "Desrealización=Sentir el mundo como irreal, lejano o soñado",
      "Stein et al. (2013)=Encuestas de población con un 14,4 % de síntomas disociativos",
      "White et al. (2022)=Metaanálisis de 49 estudios con una media del 38,1 %",
      "22,8 %=Cifra que aparece al usar técnicas que buscan grupos",
      "CIE-11=Manual que no incluye el subtipo disociativo del TEPT",
      "DSM-5=Manual que introdujo esta especificación"
    ],
    g: [
      "El subtipo exige TEPT ___ y además síntomas disociativos.|completo|parcial|infantil",
      "Basta con despersonalización o ___.|desrealización|amnesia|insomnio",
      "La media del metaanálisis de White fue del ___.|38,1 %|3,8 %|88 %",
      "El subtipo figura en el DSM-5 y no en la ___.|CIE-11|DES|SDQ-20",
      "La cifra cambia según el ___ con que se cuente.|método|país|idioma"
    ],
    tf: [
      "La amnesia es un requisito del subtipo disociativo.|F|Se pide despersonalización o desrealización.",
      "En las encuestas de población, la cifra fue del 14,4 %.|V",
      "La CIE-11 incluye el subtipo con el mismo nombre.|F|Recoge los síntomas disociativos en otros apartados.",
      "Los estudios reunidos por White eran muy distintos entre sí.|V"
    ],
    q: [
      "Ana cumple los criterios del TEPT y a menudo siente que el mundo es de cartón. ¿Qué especificación cabe?|Con síntomas disociativos|Con fuga disociativa|Con inicio infantil|TEPT completo y desrealización recurrente bastan en el DSM-5.",
      "¿Por qué varía tanto el porcentaje?|Se mide de formas distintas|Cambia cada pocos días|Depende solo de la edad|Con técnicas que buscan grupos baja al 22,8 %. Con criterios estrictos sube.",
      "¿Qué error es típico de examen?|Exigir amnesia|Citar el DSM-5|Pedir el TEPT completo|El subtipo se define por despersonalización o desrealización.",
      "Un paciente disocia, pero no cumple el TEPT. ¿Le corresponde el subtipo?|No, falta el TEPT completo|Sí, basta con disociar|Sí, si además es joven|La especificación se añade al diagnóstico completo."
    ],
    inc: [
      "Sobre el subtipo disociativo|Está en la CIE-11 y no en el DSM|Se suma al TEPT completo|Incluye la desrealización|Es justo al revés."
    ],
    seq: [],
    cls: [] },
  { t: "Memoria, cuerpo y sentido de uno mismo",
    tip: "El hallazgo más repetido es un hipocampo de menor volumen, sobre todo con más trauma y más disociación. También aparecen zonas de control, del cuerpo y los ganglios basales. Esas redes ayudan a recordar con contexto, sentir el cuerpo propio y notarse autor de lo que se hace.",
    v: [
      "Hipocampo=Estructura que ayuda a situar los recuerdos en lugar y tiempo",
      "Chalavi et al. (2015)=Compararon el volumen cerebral en TID, TEPT y personas sanas",
      "10 % a 11 %=Reducción del hipocampo en el grupo con TID y TEPT",
      "Roydeva y Reinders (2021)=Revisión de posibles marcadores biológicos de la disociación",
      "Cíngulo=Región ligada al control que citan las revisiones",
      "Ganglios basales=Estructuras profundas que también aparecen en la revisión",
      "Regiones posteriores=Zonas de asociación ligadas a la imagen del propio cuerpo",
      "Sentido de autoría=Notarse quien realiza los propios actos"
    ],
    g: [
      "El hipocampo ayuda a situar los recuerdos en lugar y ___.|tiempo|idioma|color",
      "En Chalavi, más trauma se asociaba a ___ volumen.|menor|mayor|idéntico",
      "Las medidas del corazón y el sudor dieron resultados poco ___.|claros|frecuentes|largos",
      "Notarse autor de lo que se hace puede ___ al disociar.|fallar|mejorar|aumentar",
      "Las zonas prefrontales se ligan al ___.|control|oído|olfato"
    ],
    tf: [
      "El hipocampo era menor en el grupo con TID y TEPT.|V",
      "La tensión y el sudor distinguen con claridad a quien disocia.|F|La revisión de Roydeva y Reinders no halló resultados claros en esas medidas.",
      "Un fallo de estas redes puede afectar a la vivencia del cuerpo.|V",
      "El hipocampo solo sirve para mover los músculos.|F|Es esencial para formar recuerdos con su contexto."
    ],
    q: [
      "Una paciente recuerda un olor y una imagen, sin saber cuándo ocurrió. ¿Qué función parece fallar?|Situar el recuerdo|Mover los músculos|Regular el azúcar|El hipocampo participa en unir un recuerdo con su lugar y su fecha.",
      "¿Qué grupos comparó Chalavi?|TID con TEPT, TEPT y sanos|Solo hombres y mujeres|Niños, adultos y mayores|El menor volumen apareció en quienes tenían ambos diagnósticos.",
      "«Mi mano escribe, pero no soy yo». ¿Qué experiencia describe?|Falta de autoría|Falta de vista|Falta de sueño|Se altera la sensación de ser quien hace la acción.",
      "¿Cuánto menor era el hipocampo en el TEPT con trauma infantil?|En torno a un 7 %|En torno a un 50 %|En torno a un 90 %|Es una diferencia media entre grupos, no una prueba individual."
    ],
    inc: [
      "Sobre los hallazgos cerebrales|Permiten diagnosticar a cada persona|Son diferencias entre grupos|Incluyen zonas de control|Ninguno sirve hoy como prueba individual."
    ],
    seq: [],
    cls: [] },
  { t: "Lo que un escáner no puede decir",
    tip: "Las imágenes son promedios de grupo. No indican la causa, dependen de con quién se compare y usan muestras pequeñas. Reinders (2019) separó TID y personas sanas en torno a tres de cada cuatro veces. Mejor decir que el cerebro aprendió a protegerse que «está dañado».",
    v: [
      "Promedio de grupo=Lo que muestran estos estudios, y no un diagnóstico individual",
      "Estudio transversal=El que mide una sola vez y no permite saber qué fue antes",
      "Sensibilidad=Capacidad de una prueba para detectar a quien tiene el problema",
      "Especificidad=Capacidad de una prueba para descartar a quien no tiene el problema",
      "Reinders et al. (2019)=Distinguieron TID y personas sanas con cifras del 72 % y el 74 %",
      "Schlesselmann et al. (2026)=Revisión con solo nueve estudios sobre estados de identidad",
      "Controles sanos=Comparación más fácil que la que se plantea en la consulta",
      "«Aprendió a protegerse»=Manera más fiel y esperanzada de hablar del cerebro"
    ],
    g: [
      "Un hipocampo pequeño no ___ a nadie.|diagnostica|preocupa|interesa",
      "Un estudio transversal no aclara qué fue ___.|antes|peor|mejor",
      "En la consulta, la duda suele ser frente a otro ___.|trastorno|paciente|escáner",
      "La revisión de 2026 encontró solo ___ estudios con varias identidades.|nueve|noventa|dos",
      "Decir «tu cerebro está dañado» puede quitar la ___.|esperanza|memoria|atención"
    ],
    tf: [
      "Hay personas sanas con un hipocampo pequeño.|V",
      "Un escáner permite confirmar un TID en la consulta.|F|Ninguna prueba cerebral sirve hoy para diagnosticar.",
      "Comparar con personas sanas es lo mismo que comparar con otros trastornos.|F|Distinguir de otros cuadros es más difícil, y es la duda real del clínico.",
      "Muchas muestras de estos estudios son pequeñas.|V"
    ],
    q: [
      "Una clínica ofrece «detectar la disociación con un escáner». ¿Qué respondes?|No hay prueba válida para eso|Es el método más fiable|Solo sirve en menores de edad|Los estudios hablan de grupos, no de personas concretas.",
      "¿Por qué no se sabe si la diferencia cerebral estaba antes?|Se suele medir una sola vez|Nadie ha usado escáneres|Los cerebros no cambian|Con una sola medida no se puede ordenar causa y efecto.",
      "¿Qué significa una especificidad del 74 %?|Falla en uno de cada cuatro sanos|Acierta en todos los casos|Detecta a todos los enfermos|En torno al 26 % de las personas sin el problema saldrían mal clasificadas.",
      "¿Cómo hablar del cerebro a un paciente?|«Aprendió a protegerse»|«Está dañado para siempre»|«No tiene nada que ver»|Es más fiel a los datos y deja sitio al cambio."
    ],
    inc: [
      "Sobre los límites de la neuroimagen|Zanja el debate sobre el TID|Habla de promedios|No indica por sí sola la causa|La revisión de 2026 concluyó que no permite zanjarlo."
    ],
    seq: [],
    cls: [] }
] },
{ n: 4, t: "Un golpe o muchos", cap: 1, pir: "alta", mods: [
  { t: "No todo lo malo es trauma",
    tip: "«Trauma» nombra dos cosas: el suceso y la herida que deja. El DSM-5-TR pide exposición a muerte, lesión grave o violencia sexual; la CIE-11, sucesos extremadamente amenazantes u horribles. Un mismo suceso hiere a unos y a otros no. Influye mucho lo que pasa después.",
    v: [
      "El suceso=Primer sentido de la palabra trauma, lo que ocurrió",
      "La herida=Segundo sentido, lo que queda después",
      "Definición del DSM-5-TR=Exposición a muerte, lesiones graves o violencia sexual",
      "Definición de la CIE-11=Sucesos extremadamente amenazantes u horribles",
      "Evitación=Una de las huellas posibles, junto a los recuerdos que irrumpen",
      "Humillación diaria=Experiencia dañina que puede no cumplir la definición del manual",
      "Que alguien crea=Parte de lo que protege después del suceso",
      "Historia anterior=Uno de los factores que influyen en que quede herida"
    ],
    g: [
      "Trauma puede nombrar el suceso o la ___.|herida|cura|familia",
      "La CIE-11 habla de sucesos amenazantes u ___.|horribles|olvidados|aburridos",
      "Un mismo suceso deja herida en unas personas y en otras ___.|no|siempre|más",
      "Influye mucho lo que pasa ___ del suceso.|después|encima|fuera",
      "El DSM-5-TR incluye la violencia ___.|sexual|verbal leve|deportiva"
    ],
    tf: [
      "Una amenaza de muerte puede cumplir la definición del DSM-5-TR.|V",
      "Si algo no cumple la definición, no importa.|F|Hay experiencias muy dañinas que se describen con otras palabras.",
      "Que alguien acompañe después puede proteger.|V",
      "Todas las personas desarrollan TEPT tras un suceso grave.|F|Un mismo suceso deja herida en unas y en otras no."
    ],
    q: [
      "«Me traumatizó la mudanza», dice un amigo. ¿Cómo se entiende en clínica?|Como malestar, no como TEPT|Como un trauma del manual|Como un caso de fuga|La palabra se usa de forma muy amplia. La definición clínica es más estrecha.",
      "Irene sufrió años de indiferencia de sus padres. ¿Qué es correcto?|Puede dañar sin ser TEPT|No tiene ninguna importancia|Cumple siempre la definición|No llamarlo TEPT no le quita importancia.",
      "¿Qué puede proteger tras un suceso grave?|Que alguien crea y acompañe|Que nadie hable del tema|Que se olvide cuanto antes|El apoyo posterior influye mucho en la evolución.",
      "¿Qué distingue suceso y herida?|Lo ocurrido y lo que deja|Lo grave y lo que es leve|Lo propio y lo ajeno|Mezclar los dos sentidos confunde."
    ],
    inc: [
      "Sobre el uso de la palabra trauma|Sirve para cualquier disgusto|Tiene una definición clínica|Nombra el suceso o su huella|En clínica se usa con más cuidado."
    ],
    seq: [],
    cls: [] },
  { t: "Simple y complejo, dos extremos",
    tip: "Terr separó el trauma de tipo I, un golpe único, del tipo II, repetido. Herman describió el trauma prolongado del que no se puede escapar. Simple no quiere decir leve: tiene principio, final y una vida anterior. En el complejo, muchas veces no hay un antes.",
    v: [
      "Lenore Terr=Autora que separó el tipo I y el tipo II en 1991",
      "Judith Herman=Autora que describió las secuelas del trauma prolongado en 1992",
      "Tipo I=Golpe único, en la clasificación de Terr",
      "Tipo II=Golpes repetidos, en la clasificación de Terr",
      "Trauma simple=Suceso único, con principio y final",
      "Trauma complejo=Daño repetido, sin escapatoria, a menudo de alguien cercano",
      "«No hay un antes»=Rasgo de muchas historias de daño desde la infancia",
      "Atentado=Ejemplo de suceso único que puede destrozar una vida"
    ],
    g: [
      "«Simple» no quiere decir ___.|leve|único|breve",
      "El tipo II de Terr es el trauma ___.|repetido|único|inventado",
      "Herman describió un trauma del que no se puede ___.|escapar|hablar|dormir",
      "En el trauma complejo, a menudo el daño viene de alguien ___.|cercano|famoso|desconocido",
      "Cuanto más temprano y repetido es el daño, más ___ es la disociación.|probable|rara|leve"
    ],
    tf: [
      "Un accidente a los 35 años suele ser un trauma simple.|V",
      "Un trauma simple nunca necesita tratamiento.|F|Puede destrozar una vida. «Simple» describe la forma, no la gravedad.",
      "Herman publicó su descripción en 1992.|V",
      "El tipo I de Terr es el trauma que se repite.|F|El tipo I es un golpe único. El repetido es el tipo II."
    ],
    q: [
      "Andrés tuvo un accidente a los 35 y quiere volver a ser quien era. ¿Qué lo distingue de Lucía?|Él tiene un antes al que volver|Él sufrió un daño más largo|Él no necesita ninguna ayuda|Lucía creció con miedo en casa. Su terapia construirá cosas que Andrés ya tenía.",
      "¿Cuál es un ejemplo de trauma complejo?|Años de violencia en casa|Un robo en la calle|Un choque en autopista|Es repetido, sin salida y causado por alguien cercano.",
      "Un atentado, según esta clasificación, es un trauma…|simple y puede ser grave|complejo por ser terrible|leve porque dura poco|Tiene principio y final, aunque sus efectos sean enormes.",
      "¿Qué tres rasgos hacen más probable la disociación?|Temprano, repetido y cercano|Tardío, único y ajeno|Breve, público y leve|Cuanto más se reúnen, mayor es la probabilidad."
    ],
    inc: [
      "Sobre el trauma simple|Es el que no deja secuelas|Tiene principio y final|Suele haber una vida anterior|Puede dejar secuelas graves."
    ],
    seq: [],
    cls: [
      "¿Simple o complejo?|Simple: un accidente de tráfico; un atraco|Complejo: maltrato durante años; un cautiverio largo"
    ] },
  { t: "Tres diagnósticos vecinos",
    tip: "El TEPT está en los dos manuales; el TEPT complejo, solo en la CIE-11; los trastornos disociativos, en ambos. Los dos primeros exigen un suceso traumático. Ningún trastorno disociativo lo exige. La disociación es frecuente en el TEPT complejo, y no siempre está.",
    v: [
      "TEPT=Diagnóstico con reviviscencias, evitación y alerta",
      "TEPT complejo=Diagnóstico de la CIE-11 que suma emoción, imagen propia y vínculos",
      "6B41=Código del diagnóstico complejo en la CIE-11",
      "Trastornos disociativos=Grupo que no exige un trauma para diagnosticarse",
      "Hyland et al. (2024)=Hallaron un 10 % con TEPT complejo y disociación a la vez",
      "Grupo con ambas cosas=El que peor estaba en el estudio de Hyland",
      "Núcleo disociativo=Interrupción de memoria, identidad, percepción o movimiento",
      "Explorar siempre=Actitud recomendada ante la posible disociación en el TEPT complejo"
    ],
    g: [
      "El TEPT complejo está en la ___.|CIE-11|DSM-5-TR|DES",
      "Ningún trastorno disociativo exige un ___ para diagnosticarlo.|trauma|síntoma|malestar",
      "El TEPT exige haber vivido un suceso ___.|traumático|reciente|infantil",
      "En Hyland, el grupo con disociación y TEPT complejo estaba ___.|peor|mejor|igual",
      "La disociación en el TEPT complejo hay que explorarla sin darla por ___.|hecha|curada|falsa"
    ],
    tf: [
      "El DSM-5-TR incluye el TEPT complejo como diagnóstico.|F|Es un diagnóstico de la CIE-11.",
      "Los trastornos disociativos aparecen en los dos manuales.|V",
      "Para diagnosticar una amnesia disociativa hay que probar un trauma.|F|Los manuales señalan la relación, y no lo exigen.",
      "En la muestra de Hyland había TEPT complejo sin disociación destacada.|V"
    ],
    q: [
      "¿Qué añade el TEPT complejo al TEPT?|Emoción, imagen propia y vínculos|Delirios, alucinaciones y fuga|Temblores, parálisis y crisis|Son las dificultades en la organización de uno mismo.",
      "Un paciente tiene despersonalización y ninguna historia de trauma. ¿Puede diagnosticarse?|Sí, el trauma no es requisito|No, falta el suceso previo|No, salvo en menores|Ningún trastorno disociativo exige un suceso traumático.",
      "En un examen, ¿dónde sitúas el TEPT complejo?|Solo en la CIE-11|Solo en el DSM-5-TR|En los dos manuales|Es una de las preguntas más repetidas sobre trauma.",
      "Atiendes a alguien con TEPT complejo. ¿Qué haces con la disociación?|Preguntar por ella siempre|Darla por segura|Ignorarla si no la cuenta|Es frecuente, pero no está en todos los casos."
    ],
    inc: [
      "Sobre los tres diagnósticos|Todos exigen un trauma|El TEPT está en ambos manuales|La disociación puede acompañarlos|Los trastornos disociativos no lo exigen."
    ],
    seq: [],
    cls: [
      "¿Qué cuadro describe?|TEPT: revivir; estar en alerta|TEPT complejo: además, imagen propia dañada; además, vínculos difíciles|Disociativos: identidad interrumpida; memoria interrumpida"
    ] },
  { t: "Una relación fuerte, no automática",
    tip: "El maltrato se asocia a más disociación: en la DES, 23,5 con abuso, 18,8 con negligencia y 13,8 sin maltrato. Pesa más si empieza pronto, dura y lo causa un progenitor. También influyen el sueño, el pánico o el cannabis. Hay que preguntar por el trauma sin darlo por supuesto.",
    v: [
      "DES=Escala de 0 a 100 sobre la frecuencia de experiencias disociativas",
      "Vonderlin et al. (2018)=Reunieron estudios sobre maltrato infantil y disociación",
      "23,5=Puntuación media en la escala de quienes sufrieron abuso",
      "18,8=Puntuación media en la escala de quienes sufrieron negligencia",
      "Factor de riesgo=Lo que aumenta la probabilidad de un problema sin asegurarlo",
      "Dosis y respuesta=Patrón en el que más exposición se asocia a más síntomas",
      "Noche en vela=Aumentó las experiencias disociativas en estudiantes sanos",
      "Cannabis=Sustancia que puede provocar episodios de irrealidad"
    ],
    g: [
      "La DES va de 0 a ___.|100|10|28",
      "La puntuación era mayor cuanto ___ empezaba el maltrato.|antes|después|menos",
      "Dormir mal puede ___ las experiencias disociativas.|aumentar|borrar|impedir",
      "Si la persona no recuerda un trauma, no hay que ___.|suponerlo|escucharla|atenderla",
      "La disociación era mayor si el autor era un ___.|progenitor|vecino|extraño"
    ],
    tf: [
      "Hay personas que sufrieron abusos y no disocian.|V",
      "Disociar demuestra un trauma olvidado.|F|El trauma eleva el riesgo y no es requisito. También influyen el sueño o las sustancias.",
      "La negligencia se asociaba a puntuaciones más altas que no haber sufrido maltrato.|V",
      "Una noche sin dormir no influye en la disociación.|F|Aumentó las experiencias disociativas en estudiantes sanos."
    ],
    q: [
      "Un universitario nota irrealidad tras tres noches sin dormir y cannabis. ¿Qué piensas primero?|En el sueño y la sustancia|En un abuso que ha olvidado|En un daño cerebral grave|Ambos factores pueden provocar episodios sin que haya un trauma.",
      "¿Qué patrón muestran los datos de Vonderlin?|A más daño, más disociación|A más daño, menos disociación|Ninguna relación entre ambos|Influyen la edad de inicio, la duración y quién lo causa.",
      "Una paciente disocia y dice no recordar ningún maltrato. ¿Qué haces?|Trabajar con lo que le pasa|Buscarlo hasta encontrarlo|Decirle que lo ha reprimido|Se pregunta por el trauma y no se da por supuesto.",
      "¿Qué puntuación media tuvieron quienes no sufrieron maltrato?|13,8|38,1|0|Nadie parte de cero. Las experiencias leves son comunes."
    ],
    inc: [
      "Sobre trauma y disociación|La relación se cumple en todos|La relación está bien establecida|También influyen otros factores|Es una asociación fuerte, no automática."
    ],
    seq: [],
    cls: [] }
] }
);

// SAIMAP Psicología · Trastornos disociativos · Unidades 05–08
window.COURSE.units.push(
{ n: 5, t: "Una palabra con muchos usos", cap: 2, pir: "media", mods: [
  { t: "De Janet a nuestros días",
    tip: "Pierre Janet defendió en 1889 que una emoción muy intensa puede impedir que la mente integre lo vivido. El psicoanálisis puso en su lugar la represión. La represión aparta; la disociación de Janet es falta de fuerza para unir. El interés volvió con los estudios de trauma y el DSM-III.",
    v: [
      "Pierre Janet=Autor que explicó la disociación como un fallo de integración",
      "El automatismo psicológico=Tesis de 1889 sobre recuerdos y funciones que actúan por su cuenta",
      "Salpêtrière=Hospital de París donde se estudió a estos pacientes",
      "Represión=Idea psicoanalítica según la cual la mente aparta lo que no quiere saber",
      "Falta de fuerza=Lo que impide unir lo vivido, según Janet",
      "DSM-III=Manual de 1980 que recogió la personalidad múltiple",
      "Emoción muy intensa=Lo que podía impedir la integración en la teoría de 1889",
      "Años setenta y ochenta=Época en la que vuelve el interés por la disociación"
    ],
    g: [
      "Janet habló de un fallo de ___.|integración|visión|voluntad",
      "La represión supone que la mente ___ algo.|aparta|une|inventa",
      "La tesis de Janet se publicó en ___.|1889|1989|1789",
      "El DSM-III recogió la personalidad múltiple en ___.|1980|1952|2013",
      "Con el psicoanálisis, la ___ ocupó el lugar de la disociación.|represión|absorción|simulación"
    ],
    tf: [
      "Disociación y represión son ideas parecidas y no iguales.|V",
      "Janet pensaba que la mente empuja fuera lo que no quiere saber.|F|Esa es la represión. Janet hablaba de una falta de fuerza para integrar.",
      "El regreso del interés trajo avances y también excesos.|V",
      "El concepto de disociación nació con el DSM-5.|F|Janet ya lo desarrolló a finales del siglo XIX."
    ],
    q: [
      "«Aquella escena quedó aparte y vuelve sola». ¿Qué autor encaja mejor?|Janet|Bowlby|Porges|Habló de recuerdos que quedan sin integrar y actúan por su cuenta.",
      "¿Cuál es la diferencia entre represión y disociación?|Apartar frente a no poder unir|Recordar frente a mentir|Dormir frente a estar despierto|La primera supone un empujón; la segunda, una integración que falla.",
      "¿Qué impedía integrar lo vivido, según Janet?|Una emoción muy intensa|Una lesión del oído|Una mala educación|La emoción desbordaba la capacidad de unir la experiencia.",
      "En un examen asocian a Janet con la represión. ¿Es correcto?|No, se le asocia la disociación|Sí, es su idea más conocida|Sí, la tomó de Myers|La represión se vincula al psicoanálisis."
    ],
    inc: [
      "Sobre la historia del concepto|La idea no ha tenido altibajos|Janet la formuló en el siglo XIX|Volvió con los estudios de trauma|Estuvo mucho tiempo en segundo plano."
    ],
    seq: [
      "La historia de una idea|Janet publica su tesis>Domina la represión>El DSM-III recoge la personalidad múltiple>El DSM-5 añade el subtipo disociativo"
    ],
    cls: [] },
  { t: "Desapego y compartimentación",
    tip: "Holmes y su equipo separaron dos fenómenos. En el desapego, la persona se siente lejos de sí misma o del mundo. En la compartimentación, una función o un recuerdo deja de estar disponible, aunque sigue intacto. En el primero ayuda volver al presente; en el segundo, recuperar el acceso.",
    v: [
      "Emily Holmes=Autora principal de la distinción publicada en 2005",
      "Desapego=Sentirse separado de uno mismo, de la emoción o del mundo",
      "Compartimentación=Pérdida de acceso a una función o un recuerdo que sigue intacto",
      "«Detrás de un cristal»=Frase típica de quien vive todo sin cercanía",
      "«No puedo mover el brazo»=Frase típica de una función que no está disponible",
      "Disociación somática=La que afecta a la sensación, el movimiento o el cuerpo",
      "Disociación psicológica=La que afecta a la conciencia, la percepción o la memoria",
      "Disociación de la personalidad=La que afecta a la unidad de uno mismo"
    ],
    g: [
      "En el desapego, la información sigue ahí, pero sin ___.|vida|memoria|palabras",
      "En la compartimentación, la función está ___.|intacta|destruida|copiada",
      "En el desapego ayuda volver al ___.|presente|pasado|escáner",
      "En la compartimentación hay que recuperar el ___.|acceso|sueño|apetito",
      "La CIE-11 habla de una interrupción ___ de la integración.|involuntaria|deseada|fingida"
    ],
    tf: [
      "Muchas personas con trauma complejo tienen los dos fenómenos.|V",
      "El desapego consiste en perder un recuerdo concreto.|F|Eso es compartimentación. El desapego es sentirse lejos.",
      "Una función compartimentada puede reaparecer de golpe.|V",
      "Ambos fenómenos piden exactamente la misma ayuda.|F|En uno se vuelve al presente y en el otro se recupera el acceso."
    ],
    q: [
      "«No sé qué hice el martes por la tarde». ¿Qué fenómeno es?|Compartimentación|Desapego|Absorción|Falta el acceso a un recuerdo que debería estar disponible.",
      "«Veo a mis hijos como en una película». ¿Qué fenómeno es?|Desapego|Compartimentación|Represión|La percepción sigue ahí, sin cercanía emocional.",
      "¿Para qué sirve separar los dos fenómenos?|Para ajustar la ayuda|Para saber quién miente|Para medir la inteligencia|No todo el mundo necesita lo mismo.",
      "Una mano deja de moverse y un día vuelve a funcionar. ¿Qué indica?|La función seguía intacta|La lesión era muy grave|La persona fingía siempre|Es lo propio de la compartimentación: falla el acceso, no la función."
    ],
    inc: [
      "Sobre los tipos de disociación|El desapego borra los recuerdos|La somática afecta al cuerpo|La amnesia es psicológica|En el desapego la información sigue ahí."
    ],
    seq: [],
    cls: [
      "¿Desapego o compartimentación?|Desapego: verse desde fuera; sentir el mundo lejano|Compartimentación: olvidar una tarde; perder la voz"
    ] },
  { t: "De soñar despierto a un trastorno",
    tip: "La DES pregunta por 28 experiencias, de las más corrientes a las más raras. Waller propuso que ocho de ellas separan un grupo cualitativamente distinto. En la práctica importan cuatro preguntas: si es involuntario, si interfiere, si asusta y si hay huecos.",
    v: [
      "Absorción=Concentración tan intensa que se pierde la noción del entorno",
      "Bernstein y Putnam=Autores de la DES, en 1986",
      "28 experiencias=Contenido del cuestionario de Bernstein y Putnam",
      "Waller et al. (1996)=Propusieron un grupo cualitativamente distinto con ocho preguntas",
      "Taxón patológico=Nombre de ese grupo cualitativamente distinto",
      "Continuo=Idea de una sola línea de lo normal a lo patológico",
      "Huecos=Señal que preocupa, como hallar compras que no se recuerdan",
      "Interferir=Afectar al trabajo, la seguridad o las relaciones"
    ],
    g: [
      "La absorción suele ser ___.|agradable|peligrosa|dolorosa",
      "La DES contiene ___ preguntas.|28|8|218",
      "Waller y su equipo usaron ___ ítems para separar el grupo.|ocho|cien|dos",
      "Un cuestionario como la DES sirve para ___.|cribar|diagnosticar|curar",
      "Olvidar el camino de siempre suele ser ___.|normal|grave|raro"
    ],
    tf: [
      "Encontrar compras que no se recuerdan merece una evaluación.|V",
      "Leer una página sin enterarse indica un trastorno.|F|Es una experiencia corriente de distracción o absorción.",
      "La DES basta para diagnosticar un trastorno disociativo.|F|Es un cuestionario de cribado. Hace falta una entrevista.",
      "Se discute si hay una línea continua o un grupo distinto.|V"
    ],
    q: [
      "Conduces a casa y no recuerdas el trayecto. ¿Qué es lo más probable?|Una experiencia común|Una fuga disociativa|Un taxón patológico|Las tareas automáticas dejan poco recuerdo.",
      "Elena aparece dos horas después en otro barrio sin saber cómo llegó. ¿Por qué preocupa?|Hay un hueco y un riesgo|Es una absorción agradable|Es una distracción normal|Es involuntario, interfiere y deja una laguna.",
      "¿Qué midieron los ocho ítems de Waller?|Amnesia, identidad y despersonalización|Absorción, fantasía y sueño|Ansiedad, tristeza y enfado|Son las experiencias menos corrientes de la escala.",
      "¿Qué pregunta orienta más que la cantidad?|Si interfiere en su vida|Si le gusta el cine|Si sueña en color|Importan el control, el daño, el miedo y los huecos."
    ],
    inc: [
      "Sobre las experiencias disociativas|Todas indican enfermedad|Algunas son muy corrientes|Importa si son involuntarias|La absorción, por ejemplo, no es un problema."
    ],
    seq: [],
    cls: [
      "¿Común o preocupante?|Común: soñar despierto; abstraerse con una novela|Preocupante: no recordar mensajes propios; aparecer en otro sitio"
    ] },
  { t: "Lo que no es disociación",
    tip: "Antes de hablar de disociación hay que pensar en epilepsia, sustancias, sueño, despistes, psicosis y prácticas culturales aceptadas. Los episodios breves y siempre iguales piden neurología. Oír voces no basta para hablar de psicosis. La simulación existe y es minoritaria.",
    v: [
      "Epilepsia temporal=Puede dar irrealidad, ausencias y automatismos",
      "Episodios siempre iguales=Motivo para derivar a neurología",
      "Ketamina=Sustancia que puede imitar estos síntomas",
      "Parasomnia=Problema del sueño que puede confundirse con estos cuadros",
      "Simulación=Fingir síntomas a propósito para obtener un beneficio",
      "Delirios fijos=Dato que orienta hacia la psicosis",
      "Trance en una ceremonia=Práctica compartida que no es un trastorno",
      "Déficit de atención=Da despistes sin discontinuidad real de la memoria o la identidad"
    ],
    g: [
      "Ante episodios breves y siempre iguales se deriva a ___.|neurología|logopedia|odontología",
      "Oír voces no ___ para diagnosticar una psicosis.|basta|sirve nunca|duele",
      "Un trance aceptado por la comunidad no es un ___.|trastorno|rito|recuerdo",
      "La simulación busca un ___.|beneficio|diagnóstico médico|recuerdo",
      "Sospechar de todo el mundo hace que la gente deje de ___.|contar|dormir|fingir"
    ],
    tf: [
      "La epilepsia del lóbulo temporal puede causar irrealidad.|V",
      "La mayoría de los pacientes que disocian están fingiendo.|F|La simulación existe y es minoritaria en la consulta.",
      "Las personas con trastornos disociativos también pueden oír voces.|V",
      "Un trance religioso es siempre un trastorno disociativo.|F|Si es una práctica aceptada por la comunidad, no lo es."
    ],
    q: [
      "Omar tiene ausencias de un minuto, siempre idénticas, con olor a quemado. ¿Qué haces?|Derivar a neurología|Buscar un trauma oculto|Enseñarle a relajarse|Breves y estereotipadas: hay que descartar epilepsia.",
      "¿Qué orienta más hacia la psicosis que hacia la disociación?|Un delirio fijo|Una voz interna|Una laguna de memoria|También la desorganización y la pérdida del juicio de realidad.",
      "Un acusado alega amnesia y sus síntomas cambian según quién lo mire. ¿Qué se plantea?|Simulación|Absorción|Parasomnia|Hay un beneficio claro y una presentación que varía con el público.",
      "¿Qué conviene preguntar antes de pensar en disociación?|Alcohol, fármacos y sueño|Gustos, viajes y lecturas|Estatura, peso y vista|Son causas frecuentes y tratables de síntomas parecidos."
    ],
    inc: [
      "Sobre el diagnóstico diferencial|Oír voces equivale a psicosis|Las sustancias pueden confundir|La cultura cuenta al valorar|Las voces aparecen en cuadros distintos."
    ],
    seq: [],
    cls: [] }
] },
{ n: 6, t: "Lo que dicen los manuales y lo que se discute", cap: 2, pir: "alta", mods: [
  { t: "El DSM-5-TR",
    tip: "El DSM-5-TR recoge cinco diagnósticos: identidad disociativo, amnesia disociativa, despersonalización/desrealización, otro especificado y no especificado. El DSM-5 unió la fuga con la amnesia y puso el capítulo justo después de los trastornos relacionados con el trauma.",
    v: [
      "TID=Trastorno con dos o más estados de personalidad y olvidos anormales",
      "Amnesia disociativa=Incapacidad de recordar información personal importante",
      "Fuga disociativa=Viaje o deambular con pérdida de memoria sobre la propia vida",
      "Despersonalización/desrealización=Irrealidad persistente con juicio de realidad conservado",
      "Otro trastorno disociativo especificado=Cuadro con malestar que no cumple los demás criterios",
      "Trastorno no especificado=Etiqueta para cuando falta información",
      "Capítulo vecino=El de los trastornos relacionados con el trauma",
      "Experiencia de posesión=Forma de presentación que también cuenta en el TID"
    ],
    g: [
      "El DSM-5 unió la fuga con la ___.|amnesia|psicosis|depresión",
      "El TID exige dos o más estados de ___.|personalidad|sueño|ánimo",
      "En la despersonalización se conserva el juicio de ___.|realidad|valor|otros",
      "El capítulo está justo después del dedicado al ___.|trauma|sueño|autismo",
      "El DSM-5-TR recoge ___ diagnósticos disociativos.|cinco|dos|once"
    ],
    tf: [
      "La fuga es un diagnóstico independiente en el DSM-5.|F|Ahora acompaña a la amnesia disociativa.",
      "Muchas personas con partes poco definidas reciben el diagnóstico de «otro especificado».|V",
      "Poner el capítulo junto al de trauma significa que son lo mismo.|F|Indica cercanía, no identidad.",
      "En la despersonalización la persona sabe que se trata de una sensación.|V"
    ],
    q: [
      "Un hombre aparece en otra ciudad sin recordar quién es. ¿Qué diagnóstico del DSM-5-TR cabe?|Amnesia disociativa con fuga|Trastorno de fuga aislado|Trance de posesión|La fuga ya no tiene una categoría propia.",
      "Sara tiene partes poco definidas y malestar, sin cumplir el TID. ¿Qué categoría encaja?|Otro especificado|No especificado|Amnesia disociativa|Recoge cuadros con malestar que no completan otros criterios.",
      "¿Cuándo se usa «no especificado»?|Cuando falta información|Cuando hay fuga|Cuando se finge|Por ejemplo, en urgencias, sin datos suficientes.",
      "¿Qué pide el TID además de los estados de personalidad?|Olvidos que no son normales|Un trauma ya demostrado|Una lesión en el cerebro|La amnesia recurrente forma parte de los criterios."
    ],
    inc: [
      "Sobre el DSM-5-TR|La fuga es un trastorno aparte|Recoge cinco diagnósticos|Incluye la posesión en el TID|Se unió a la amnesia disociativa."
    ],
    seq: [],
    cls: [] },
  { t: "La CIE-11 y sus tres diferencias",
    tip: "La CIE-11 incluye los síntomas neurológicos disociativos (6B60), que el DSM-5-TR coloca con los somáticos. Da códigos propios al trance (6B62) y al trance de posesión (6B63). Y recoge el TID parcial (6B65), con irrupciones que no toman el mando de forma repetida.",
    v: [
      "6B60=Código de los síntomas neurológicos disociativos",
      "6B62=Código del trance",
      "Trance de posesión=Estado atribuido a un espíritu o fuerza externa, con código 6B63",
      "6B64=Código del trastorno de identidad disociativo",
      "TID parcial=Categoría 6B65 en la que irrumpen otras identidades sin tomar el mando",
      "Síntomas somáticos=Capítulo donde el DSM-5-TR pone los síntomas funcionales",
      "Organización Mundial de la Salud=Entidad que publica la CIE",
      "Disociación secundaria=Idea clínica que se parece al TID parcial"
    ],
    g: [
      "En la CIE-11, una parálisis sin lesión puede ser un síntoma ___.|disociativo|psicótico|digestivo",
      "En el TID parcial, las otras identidades ___ sin tomar el mando.|irrumpen|desaparecen|mandan",
      "El trance tiene código propio en la ___.|CIE-11|DES|DSM-5-TR",
      "La CIE la publica la ___.|OMS|ISSTD|APA",
      "El DSM-5-TR sitúa los síntomas funcionales entre los ___.|somáticos|disociativos|afectivos"
    ],
    tf: [
      "El TID parcial es una categoría propia del DSM-5-TR.|F|Es de la CIE-11. En el DSM suele ir en «otro especificado».",
      "La amnesia disociativa figura en los dos manuales.|V",
      "La CIE-11 distingue trance y trance de posesión.|V",
      "Los dos manuales ponen las crisis funcionales en el mismo capítulo.|F|La CIE-11 las considera disociativas y el DSM-5-TR, somáticas."
    ],
    q: [
      "Una mujer lleva su vida con normalidad y a veces oye voces que se entrometen, sin perder el mando. ¿Qué código encaja?|6B65|6B60|6B66|Es el TID parcial: irrumpen otras identidades sin dirigir la vida diaria.",
      "¿Dónde está la parálisis sin lesión en la CIE-11?|Entre los disociativos|Entre los psicóticos|Entre los alimentarios|Es una diferencia clásica con el DSM-5-TR.",
      "¿Qué tres puntos separan a la CIE-11 del DSM-5-TR?|Cuerpo, trance y TID parcial|Sueño, dolor y memoria|Edad, sexo y cultura|Son las tres diferencias principales en este grupo.",
      "¿En qué coinciden los dos manuales?|En la amnesia disociativa|En el TID parcial|En el trance aparte|También recogen el TID y la despersonalización."
    ],
    inc: [
      "Sobre la CIE-11|Excluye los síntomas del cuerpo|Da código al trance|Recoge el TID parcial|Los incluye con el código 6B60."
    ],
    seq: [],
    cls: [
      "¿En qué manual es una categoría propia?|CIE-11: TID parcial; trance|DSM-5-TR: otro trastorno disociativo especificado|Ambos: amnesia disociativa; TID"
    ] },
  { t: "¿Cuánta gente tiene uno de estos trastornos?",
    tip: "La despersonalización ronda el 1 % de la población. Para el TID se cita en torno al 1 %, aunque muchos creen que es menos. En universitarios, un 11,4 % tendría algún trastorno disociativo. Hay pocos equipos y muestras pequeñas. La disociación aparece en muchos diagnósticos.",
    v: [
      "Yang et al. (2023)=Revisión que sitúa la despersonalización en torno al 1 %",
      "Kate et al. (2020)=Estudio con un 11,4 % en universitarios",
      "Boysen (2024)=Revisión de diez años de estudios sobre el TID",
      "74 %=Parte de los casos nuevos de TID que procedía de seis grupos",
      "Lyssenko et al. (2018)=Metaanálisis de la DES en distintos diagnósticos",
      "Transdiagnóstico=Que aparece en muchos trastornos distintos",
      "Muestra poco representativa=Motivo para leer las cifras con cautela",
      "Unas veinte personas=Media de participantes en los estudios sobre el TID"
    ],
    g: [
      "La despersonalización ronda el ___ de la población.|1 %|30 %|15 %",
      "Los cuestionarios tienden a ___ la frecuencia.|sobrestimar|ocultar|igualar",
      "Las medias más altas en la DES son de los trastornos ___.|disociativos|bipolares|alimentarios",
      "Preguntar por la disociación debería ser ___ en la evaluación.|rutina|excepción|secreto",
      "La mayoría de los casos nuevos de TID procedía de ___ grupos.|seis|sesenta|mil"
    ],
    tf: [
      "En personas ingresadas en psiquiatría, la despersonalización es más frecuente.|V",
      "Los trastornos disociativos son rarísimos.|F|Solo la despersonalización ronda el 1 % de la población.",
      "Las cifras sobre el TID están cerradas y nadie las discute.|F|Muchos investigadores creen que la frecuencia es menor.",
      "El TEPT y el trastorno límite también dan medias altas en la DES.|V"
    ],
    q: [
      "¿Por qué hay que leer con cautela los datos del TID?|Pocos equipos y pocas personas|Se han estudiado millones|Nadie los ha publicado|Boysen halló estudios con unas veinte personas de media.",
      "Una paciente con trastorno límite puntúa alto en la DES. ¿Qué indica?|Hay que seguir preguntando|Tiene un TID con seguridad|La escala se ha equivocado|La disociación aparece en muchos diagnósticos.",
      "¿Qué significa «transdiagnóstico»?|Aparece en muchos trastornos|Se hereda de los padres|Se cura en pocas sesiones|La disociación no es propiedad de un solo diagnóstico.",
      "¿Qué halló Kate en universitarios?|Un 11,4 % con algún trastorno|Un 74 % con el mismo cuadro|Ningún caso en doce estudios|Es una cifra alta que pide cautela por cómo se obtiene."
    ],
    inc: [
      "Sobre la frecuencia|La disociación solo aparece en el TID|Las cifras dependen del método|La despersonalización no es rara|Aparece también en TEPT, límite y otros."
    ],
    seq: [],
    cls: [] },
  { t: "¿Trauma o fantasía?",
    tip: "El modelo del trauma ve la disociación como respuesta al daño grave. El sociocognitivo subraya la sugestión, los medios y el papel del terapeuta. Una tercera vía suma sueño, emoción, sugestión y adversidad. El debate sigue abierto. Ambos bandos piden evaluar bien y no sugerir.",
    v: [
      "Modelo del trauma=Explica la disociación como respuesta al daño grave y temprano",
      "Modelo sociocognitivo=Subraya la sugestión, los medios y el papel del terapeuta",
      "Dalenberg et al. (2012)=Revisión de ocho predicciones favorable al origen traumático",
      "Vissia et al. (2016)=No hallaron más sugestión en 17 personas con TID",
      "Lynn et al. (2022)=Defienden sumar sueño, emoción y adversidad",
      "Roepke et al. (2026)=Consideran insuficientemente validado el TID",
      "Brand et al. (2016)=Respondieron a seis mitos sobre el TID",
      "Tercera vía=Postura que considera insuficientes los dos modelos por separado"
    ],
    g: [
      "El modelo sociocognitivo destaca el papel de la ___.|sugestión|herencia|dieta",
      "Dalenberg y su equipo apoyaron el modelo del ___.|trauma|sueño|azar",
      "Para Lynn, ninguno de los dos modelos ___ por sí solo.|basta|existe|duele",
      "Ambos bandos piden no ___ síntomas.|sugerir|anotar|escuchar",
      "El debate sobre el TID sigue ___.|abierto|cerrado|olvidado"
    ],
    tf: [
      "Algunas terapias con hipnosis crearon recuerdos y personajes.|V",
      "Todos los especialistas dan por validado el TID.|F|Roepke et al. (2026) lo consideran insuficientemente validado. Otros opinan lo contrario.",
      "La tercera vía incluye el sueño alterado.|V",
      "El modelo del trauma dice que la disociación es teatro.|F|La explica como respuesta a un daño grave y temprano."
    ],
    q: [
      "Un terapeuta pide a su paciente que «deje salir» a otras identidades. ¿Qué modelo advierte del riesgo?|El sociocognitivo|El del trauma|El polivagal|Subraya que ciertas preguntas dan forma a los síntomas.",
      "¿Qué halló Dalenberg al tener en cuenta la fantasía?|La relación con el trauma seguía|La relación desaparecía del todo|La fantasía lo explicaba todo|Por eso concluyó a favor del modelo del trauma.",
      "¿En qué coinciden los dos bandos?|En evaluar con seriedad|En negar el sufrimiento|En usar hipnosis siempre|También en no sugerir ni adornar los síntomas.",
      "Una alumna pregunta: «¿Quién tiene razón?». ¿Qué respuesta es justa?|Hay datos y el debate sigue|Ganó el modelo de la fantasía|Ganó el modelo del trauma|Crecen las propuestas que suman varias causas."
    ],
    inc: [
      "Sobre el debate|La cuestión quedó cerrada en 2012|Hay datos a favor del trauma|La sugestión puede influir|Sigue abierta en 2026."
    ],
    seq: [],
    cls: [
      "¿Qué modelo lo defiende?|Trauma: el daño temprano rompe la integración|Sociocognitivo: los medios dan forma a los síntomas|Tercera vía: se suman sueño, emoción y adversidad"
    ] }
] },
{ n: 7, t: "Cuando el cuerpo habla o se calla", cap: 3, pir: "alta", mods: [
  { t: "Síntomas de más y síntomas de menos",
    tip: "La disociación somática se expresa en el cuerpo. Los síntomas negativos quitan algo: voz, tacto, movimiento. Los positivos añaden: dolor, movimientos, sensaciones del trauma. Algunos son fragmentos de lo vivido; otros no tienen significado localizable. Lo que se exhibe suele crecer.",
    v: [
      "Síntoma negativo=Pérdida de algo que debería estar, como la voz o el tacto",
      "Síntoma positivo=Aparición de algo que no debería estar, como un dolor sin causa",
      "Ellert Nijenhuis=Autor que llamó somatoforme a esta disociación",
      "Disociación somática=La que afecta a la sensación, el movimiento o las funciones corporales",
      "Visión en túnel=Ejemplo de función que se reduce",
      "Presión en las muñecas=Ejemplo de fragmento de lo vivido que vuelve al cuerpo",
      "Charcot=Médico que mostraba pacientes ante un público en la Salpêtrière",
      "Anestesia de una zona=Ejemplo de sensación que falta"
    ],
    g: [
      "Perder la voz es un síntoma ___.|negativo|positivo|inventado",
      "Un dolor sin causa es un síntoma ___.|positivo|negativo|falso",
      "Algunos síntomas son ___ de lo vivido.|fragmentos|copias exactas|mentiras",
      "Nijenhuis llamó a esta disociación ___.|somatoforme|estructural|infantil",
      "Cuando un síntoma fascina al profesional, suele ___.|crecer|curarse|ocultarse"
    ],
    tf: [
      "No notar el hambre puede ser un síntoma negativo.|V",
      "«Positivo» quiere decir que el síntoma es bueno.|F|Quiere decir que añade algo que no debería estar.",
      "Detrás de cada dolor hay un mensaje oculto.|F|Algunos síntomas no tienen un significado localizable.",
      "Un temblor involuntario es un síntoma positivo.|V"
    ],
    q: [
      "Nerea pierde la voz cuando la llama su padre. ¿Qué tipo de síntoma es?|Negativo|Positivo|Psicótico|Falta una función que debería estar.",
      "Julia nota presión en las muñecas al discutir; años atrás la sujetaron. ¿Qué puede ser?|Un fragmento de lo vivido|Una prueba de mentira|Un síntoma negativo|Es una sensación que vuelve: un síntoma positivo.",
      "¿Qué enseña la escena de Charcot ante su público?|El espectáculo agrava|El público siempre cura|El síntoma es teatro|Si el síntoma fascina al profesional, suele crecer.",
      "¿Qué dos errores conviene evitar?|Interpretarlo todo o ignorarlo todo|Preguntar poco o preguntar tarde|Escribir mucho o hablar despacio|Ni buscar mensajes en cada dolor ni pasarlos por alto."
    ],
    inc: [
      "Sobre la disociación somática|Siempre tiene un significado oculto|Puede quitar sensaciones|Puede añadir dolor|A veces no hay un sentido localizable."
    ],
    seq: [],
    cls: [
      "¿De más o de menos?|De más: dolor sin lesión; temblores|De menos: no sentir una mano; quedarse sin voz"
    ] },
  { t: "El trastorno neurológico funcional",
    tip: "Incluye debilidad, temblor, pérdida de sensibilidad y crisis parecidas a las epilépticas. Ya no se diagnostica por descarte, sino por signos positivos, como el de Hoover. La negligencia emocional es el antecedente con más peso, pero hay pacientes sin ningún estresor conocido. El DSM-5 dejó de exigirlo.",
    v: [
      "Trastorno neurológico funcional=Síntomas neurológicos involuntarios sin lesión que los explique",
      "Signo de Hoover=La pierna débil empuja cuando la persona levanta la otra",
      "Signo positivo=Hallazgo que apoya el diagnóstico, en lugar de descartar otros",
      "Crisis disociativa=Episodio parecido a uno epiléptico, sin su actividad eléctrica",
      "Ludwig et al. (2018)=Metaanálisis de 34 estudios sobre maltrato y síntomas funcionales",
      "Negligencia emocional=Antecedente con más peso, con una OR de 5,6",
      "Diagnóstico por descarte=Forma antigua de llegar a la conclusión",
      "Campbell et al. (2022)=Reunieron 75 estudios sobre disociación en estos pacientes"
    ],
    g: [
      "Hoy el diagnóstico se apoya en signos ___.|positivos|ocultos|morales",
      "El signo de Hoover se busca en la ___.|pierna|voz|vista",
      "El DSM-5 ya no exige un ___ previo.|estresor|escáner|ingreso",
      "El antecedente con más peso fue la ___ emocional.|negligencia|alegría|sorpresa",
      "En las crisis disociativas no hay actividad ___ epiléptica.|eléctrica|muscular|social"
    ],
    tf: [
      "Hay pacientes funcionales sin ningún trauma conocido.|V",
      "El diagnóstico se hace solo porque las pruebas salen bien.|F|Se buscan signos positivos que lo apoyan.",
      "Estos pacientes puntúan más alto en disociación que las personas sanas.|V",
      "El síntoma funcional es voluntario.|F|Es involuntario. Lo que falla es el acceso a la función."
    ],
    q: [
      "La pierna de Raúl no empuja si se lo piden y sí cuando levanta la otra. ¿Qué es?|El signo de Hoover|Un signo de simulación|Un reflejo de lesión medular|Muestra que el movimiento existe y que falla el acceso voluntario.",
      "Un informe dice: «Sin trauma previo, no puede ser funcional». ¿Qué corriges?|El trauma no es un requisito|El trauma se exige en el DSM-5|Lo funcional siempre es fingido|Hay pacientes sin estresores conocidos.",
      "¿Por qué Hoover ilustra la compartimentación?|La función está y falla el acceso|La función ha desaparecido|La persona no quiere moverse|El movimiento aparece cuando no se busca de forma directa.",
      "¿Qué riesgo midió Ludwig con una OR de 3,3?|El abuso sexual|La falta de sueño|El consumo de alcohol|El abuso físico tuvo 3,9 y la negligencia emocional, 5,6."
    ],
    inc: [
      "Sobre el trastorno funcional|Exige un trauma previo|Es involuntario|Se apoya en signos positivos|El DSM-5 dejó de pedir un factor psicológico previo."
    ],
    seq: [],
    cls: [] },
  { t: "Preguntar por el cuerpo",
    tip: "La SDQ-20 pregunta por veinte experiencias corporales del último año. En la versión española, un corte de 27,5 dio una sensibilidad del 81,6 % y una especificidad del 71 %. Sirve para decidir a quién evaluar mejor. La versión de cinco preguntas no se recomienda en España.",
    v: [
      "SDQ-20=Cuestionario de veinte preguntas sobre síntomas disociativos del cuerpo",
      "González-Vázquez et al. (2017)=Validación española del cuestionario corporal",
      "27,5=Punto de corte propuesto en la versión española",
      "SDQ-5=Versión corta que dio peores resultados en España",
      "81,6 %=Sensibilidad de la versión española",
      "71 %=Especificidad de la versión española",
      "Último año=Periodo por el que pregunta el cuestionario corporal",
      "Alfa de ,866=Dato que indica buena fiabilidad"
    ],
    g: [
      "La SDQ-20 tiene ___ preguntas.|veinte|cinco|doscientas",
      "El punto de corte español es de ___.|27,5|2,75|72,5",
      "El cuestionario sirve para decidir a quién ___ mejor.|evaluar|medicar|dar el alta",
      "La versión de ___ preguntas no se recomienda en España.|cinco|veinte|treinta",
      "Muchos pacientes callan por miedo a parecer ___.|locos|jóvenes|cultos"
    ],
    tf: [
      "Superar el corte de la SDQ-20 confirma un trastorno disociativo.|F|Casi tres de cada diez personas sin el trastorno también lo superan.",
      "La versión española mostró buena fiabilidad.|V",
      "Conviene preguntar por el hambre, el frío y el dolor.|V",
      "La SDQ-20 pregunta por la infancia.|F|Pregunta por experiencias corporales del último año."
    ],
    q: [
      "Una paciente puntúa 31 en la SDQ-20. ¿Cuál es el siguiente paso?|Una evaluación más completa|Un diagnóstico inmediato|Un alta sin seguimiento|Supera el corte, que solo orienta.",
      "¿Qué implica una especificidad del 71 %?|Habrá falsos positivos|No habrá ningún error|Detecta todos los casos|Un 29 % de quienes no tienen el trastorno supera el corte.",
      "¿Cuál es una buena pregunta para empezar?|«¿Hay zonas que no notas?»|«¿Verdad que te abusaron?»|«¿Por qué exageras tanto?»|Es abierta y se centra en el cuerpo.",
      "Un centro español quiere usar la SDQ-5. ¿Qué recomiendas?|Usar la versión de veinte|Usar la corta sin más|No preguntar por el cuerpo|La corta dio peores resultados en población española."
    ],
    inc: [
      "Sobre la SDQ-20|Diagnostica por sí sola|Está validada en España|Pregunta por el cuerpo|Es un cuestionario de cribado."
    ],
    seq: [],
    cls: [] },
  { t: "Descartar sin desconfiar",
    tip: "Hay dos errores opuestos: llamar psicológico a lo que no lo es y repetir pruebas durante años. «Lo que te pasa es real y tiene nombre» funciona mejor que «no tienes nada». Hay que consultar si el síntoma es nuevo, cambia o empeora. Se puede tener epilepsia y crisis funcionales.",
    v: [
      "«No tienes nada»=Frase que conviene evitar cuando las pruebas salen bien",
      "«Es real y tiene nombre»=Forma respetuosa de comunicar el diagnóstico",
      "Síntoma nuevo=Motivo para consultar de nuevo con medicina",
      "Fiebre o pérdida de peso=Señales de alarma que obligan a consultar",
      "Repetir pruebas=Error de quien teme decir la palabra funcional",
      "Dos tipos de crisis=Posibilidad de que convivan epilepsia y episodios funcionales",
      "Seguir con neurología=Parte de un buen plan compartido",
      "«En algunas influye lo vivido»=Manera prudente de hablar del trauma como causa"
    ],
    g: [
      "«Lo que te pasa es ___ y tiene nombre».|real|falso|leve",
      "Tener un diagnóstico funcional no ___ de otras enfermedades.|protege|avisa|habla",
      "Conviene consultar si el síntoma empeora ___.|deprisa|poco|a veces",
      "El equipo de salud mental se coordina con ___.|neurología|nadie|la familia política",
      "Repetir pruebas durante años puede ___.|dañar|curar|educar"
    ],
    tf: [
      "Una persona puede tener epilepsia y crisis funcionales.|V",
      "Ante un diagnóstico funcional ya no hace falta la medicina.|F|Puede aparecer otra enfermedad. Conviene mantener el contacto.",
      "«Seguro que te pasó algo de pequeña» es una buena explicación.|F|Da por hecho algo que no se sabe y puede sugerir.",
      "Un síntoma que cambia merece una nueva consulta.|V"
    ],
    q: [
      "Las pruebas de Marta son normales. ¿Cómo se lo dices?|«Es real y tiene nombre»|«No tienes nada, tranquila»|«Son solo nervios tuyos»|Descartar una lesión no es negar el síntoma.",
      "Un paciente con crisis funcionales empieza con fiebre y confusión. ¿Qué haces?|Pedir valoración médica ya|Esperar a la próxima sesión|Explicarle que es ansiedad|Son señales de alarma. El diagnóstico previo no protege.",
      "¿Qué frase habla del trauma con prudencia?|«En algunas personas influye»|«Seguro que te ocurrió algo»|«Nunca tiene que ver»|Deja abierta la posibilidad sin dictarla.",
      "¿Qué comparten los dos errores opuestos?|Dejan mal atendida a la persona|Ahorran tiempo a todos|Aumentan su confianza|Uno cierra demasiado pronto y el otro no cierra nunca."
    ],
    inc: [
      "Sobre comunicar el diagnóstico|Unas pruebas normales prueban que finge|Conviene poner nombre|Hay que seguir en contacto|El síntoma es involuntario."
    ],
    seq: [],
    cls: [
      "¿Frase que ayuda o que daña?|Ayuda: «es real»; «seguimos en contacto con neurología»|Daña: «no tienes nada»; «es psicológico»"
    ] }
] },
{ n: 8, t: "Acompañar a un cuerpo que se desconecta", cap: 3, pir: "baja", mods: [
  { t: "Explicar sin culpar",
    tip: "La explicación es la primera intervención. Tiene cuatro partes: creer, nombrar, dar sentido y abrir una puerta. Una comparación ayuda si encaja con la vida del paciente: el fusible que salta, el ordenador en modo seguro, el perro que se tumba.",
    v: [
      "Creer=Primer paso, decir que lo que le pasa es real",
      "Nombrar=Segundo paso, decir cómo se llama",
      "Dar sentido=Tercer paso, ofrecer una comparación comprensible",
      "Abrir una puerta=Cuarto paso, decir que se puede aprender a manejarlo",
      "Fusible que salta=Comparación para explicar una crisis por exceso de tensión",
      "Modo seguro=Comparación que sirvió a una informática",
      "Perro que se tumba=Comparación que sirvió a un pastor",
      "Primera intervención=Lo que es ya una buena explicación"
    ],
    g: [
      "La explicación es la primera ___.|intervención|prueba|receta",
      "Una buena explicación empieza por ___.|creer|dudar|corregir",
      "En la comparación del fusible, la instalación está ___.|bien|rota|vieja",
      "La comparación debe ___ con cada paciente.|probarse|imponerse|ocultarse",
      "Abrir una puerta es decir que se puede ___.|aprender|fingir|olvidar"
    ],
    tf: [
      "Una explicación mal dada puede hacer que la persona no vuelva.|V",
      "La misma comparación sirve para todo el mundo.|F|Hay que probarla y buscar la que encaje con su vida.",
      "Explicar no forma parte del tratamiento.|F|Es la primera intervención y puede bajar el miedo.",
      "Poner nombre al síntoma ayuda.|V"
    ],
    q: [
      "«Salta un fusible cuando hay demasiada tensión». ¿Qué parte de la explicación es?|Dar sentido|Creer|Nombrar|Ofrece una imagen que hace comprensible el síntoma.",
      "Un electricista no entiende la imagen del ordenador. ¿Qué haces?|Busco otra de su mundo|La repito más despacio|Dejo de explicárselo|La comparación debe encajar con la persona.",
      "¿Qué frase abre una puerta?|«Puedes aprender a notarlo»|«Esto será siempre así»|«No hay nada que hacer»|Ofrece una expectativa realista de cambio.",
      "¿Qué efecto tiene una buena explicación?|Baja el miedo|Borra el recuerdo|Sustituye a neurología|Entender lo que pasa reduce la alarma."
    ],
    inc: [
      "Sobre explicar el síntoma|Basta con decir «son nervios»|Conviene decir que es real|Ayuda poner nombre|Esa frase suele sonar a reproche."
    ],
    seq: [
      "Las cuatro partes de una buena explicación|Creer>Nombrar>Dar sentido>Abrir una puerta"
    ],
    cls: [] },
  { t: "Volver al aquí y ahora",
    tip: "El anclaje orienta el cuerpo y la atención al presente. Funciona mejor si es activo, con los ojos abiertos y ensayado en calma. Usa los sentidos, el cuerpo, la fecha y las diferencias con el pasado. No cura por sí solo y puede convertirse en una forma de evitar.",
    v: [
      "Anclaje=Recursos para orientar el cuerpo y la atención al presente",
      "Orientación temporal=Recordar la fecha, la edad y el lugar en los que se está",
      "Cinco objetos=Ejercicio de sentidos que se hace en voz alta",
      "Empujar el suelo=Ejercicio que usa los pies",
      "Buscar diferencias=Preguntarse qué hay aquí que allí no había",
      "Ojos abiertos=Condición que ayuda a no hundirse más",
      "Ensayar en calma=Condición para que salga cuando hace falta",
      "Colonia=Ejemplo de olor que calma a uno y dispara a otro"
    ],
    g: [
      "El anclaje funciona mejor con los ojos ___.|abiertos|cerrados|tapados",
      "Conviene ensayarlo en momentos de ___.|calma|crisis|sueño",
      "El anclaje no ___ nada por sí solo.|cura|ayuda|enseña",
      "Usado ante cualquier pena puede ser otra forma de ___.|evitar|recordar|sentir",
      "«Hoy es martes y estoy en la consulta» orienta en el ___.|tiempo|idioma|peso"
    ],
    tf: [
      "Un olor puede calmar a una persona y alterar a otra.|V",
      "El anclaje debe aprenderse en mitad de una crisis.|F|Se ensaya en calma para tenerlo listo.",
      "Buscar diferencias con el pasado ayuda a situarse.|V",
      "Cerrar los ojos es la mejor forma de volver al presente.|F|Suele ayudar más tenerlos abiertos y activarse."
    ],
    q: [
      "Leo se queda ausente. ¿Qué recurso es anclaje?|Nombrar cinco objetos|Contar todo el trauma|Cerrar los ojos un rato|Usa los sentidos y trae la atención a la sala.",
      "Una paciente necesita veinte minutos de anclaje cada vez que siente tristeza. ¿Qué piensas?|Puede estar evitando sentir|Lo hace de forma perfecta|Debe hacerlo el doble|El recurso puede convertirse en una manera de no sentir.",
      "¿Cómo se elige un ejercicio?|Con la persona|Por sorteo|Siempre el mismo|Un mismo estímulo puede calmar o disparar.",
      "¿Para qué sirve el anclaje en terapia?|Permite seguir trabajando|Sustituye al tratamiento|Borra los recuerdos malos|Es un apoyo, no una cura."
    ],
    inc: [
      "Sobre el anclaje|Cura la disociación|Usa los sentidos|Se ensaya en calma|Ayuda a volver al presente y no cura por sí solo."
    ],
    seq: [],
    cls: [
      "¿Qué vía usa?|Sentidos: tocar algo frío; oler café|Cuerpo: lanzar una pelota; ponerse de pie|Tiempo: decir la fecha; decir la edad"
    ] },
  { t: "Una crisis en la consulta",
    tip: "Ante una crisis ya diagnosticada: apartar objetos, proteger la cabeza, hablar poco y con calma, esperar, orientar y conversar al final. No se sujeta, no se grita y no se echa agua. Se llama al 112 si hay dudas, es la primera, hay un golpe o cuesta respirar.",
    v: [
      "Proteger la cabeza=Medida básica mientras dura la crisis",
      "Apartar objetos=Primer paso para evitar golpes",
      "112=Teléfono al que se llama si hay dudas o una lesión",
      "Primera crisis=Motivo para llamar a emergencias",
      "Una de cada cuatro=Personas con estas crisis que se han lesionado alguna vez",
      "«Estoy aquí, esto pasará»=Frase corta adecuada durante la crisis",
      "«¿Qué recuerdas de antes?»=Pregunta para después, cuando ya está tranquila",
      "Sujetar con fuerza=Conducta que puede asustar y lesionar"
    ],
    g: [
      "En una crisis se protege la ___.|cabeza|agenda|puerta",
      "Durante la crisis conviene hablar ___.|poco|fuerte|sin parar",
      "Si es la primera crisis hay que llamar al ___.|112|024|016",
      "La conversación larga se deja para el ___.|final|principio|medio",
      "No hay que ___ la crisis para comprobar si es real.|provocar|anotar|esperar"
    ],
    tf: [
      "Estas crisis nunca causan lesiones.|F|Una de cada cuatro personas que las padecen se ha lesionado alguna vez.",
      "Rodear a la persona de gente puede empeorar la situación.|V",
      "Hay que sujetar con fuerza para que no se haga daño.|F|Sujetar puede asustar más y lesionar.",
      "Si cuesta respirar, se llama al 112.|V"
    ],
    q: [
      "Iker, ya diagnosticado, se desliza de la silla temblando. ¿Qué haces primero?|Apartar lo peligroso|Sujetarle los brazos|Preguntarle qué siente|La seguridad va primero.",
      "Una mujer embarazada tiene una crisis en la sala. ¿Qué haces?|Llamar al 112|Esperar una hora|Echarle agua fría|El embarazo es uno de los motivos para pedir ayuda urgente.",
      "La crisis ha pasado. ¿Qué pregunta ayuda?|«¿Qué recuerdas de antes?»|«¿Por qué lo has hecho?»|«¿Te das cuenta del susto?»|Ahí suele aparecer el desencadenante.",
      "¿Cuál de estas conductas ayuda?|Hablar despacio y esperar|Gritar su nombre muchas veces|Hacer preguntas seguidas|Poca palabra, calma y espacio."
    ],
    inc: [
      "Sobre la crisis disociativa|Conviene provocarla para probarla|Puede haber lesiones|Se retiran los objetos|Provocarla daña la confianza y puede lesionar."
    ],
    seq: [
      "Qué hacer ante una crisis ya diagnosticada|Apartar objetos>Proteger la cabeza>Hablar poco y con calma>Esperar>Orientar>Conversar"
    ],
    cls: [] },
  { t: "Sentir de nuevo, poco a poco",
    tip: "Volver a notar el cuerpo se hace a dosis pequeñas: zonas neutras, segundos, algo agradable antes, nombrar y parar a tiempo. El contacto físico del terapeuta no es necesario. Los ensayos CODES y Physio4FMD no mejoraron su medida principal y sí otras.",
    v: [
      "Dosificar=Acercarse a una sensación en cantidades que se puedan tolerar",
      "Zona neutra=Parte del cuerpo que no despierta malestar",
      "Desencadenante=Señal que pone en marcha un síntoma o una crisis",
      "CODES=Ensayo británico de terapia cognitivo-conductual para crisis disociativas",
      "Physio4FMD=Ensayo de fisioterapia especializada para síntomas motores",
      "Medida principal=Resultado que un ensayo fija de antemano para decidir si funciona",
      "Mavroudis et al. (2025)=Revisión de revisiones favorable a planes combinados y a medida",
      "«Nada»=Respuesta válida al preguntar qué se nota en el cuerpo"
    ],
    g: [
      "Conviene empezar por zonas ___ del cuerpo.|neutras|dolorosas|prohibidas",
      "Al principio se está en la sensación unos ___.|segundos|días|minutos largos",
      "Hay que parar ___ de desbordarse.|antes|después|en lugar",
      "CODES no redujo el número de ___ más que la atención médica.|crisis|sesiones|médicos",
      "El contacto físico del terapeuta no es ___.|necesario|posible|legal"
    ],
    tf: [
      "CODES mejoró algunas medidas secundarias.|V",
      "CODES demostró que la terapia reduce las crisis.|F|En su medida principal no hubo diferencia con la atención médica.",
      "Responder «no noto nada» significa que el ejercicio ha fallado.|F|«Nada» también vale como respuesta.",
      "Los planes combinados y a medida parecen mejores.|V"
    ],
    q: [
      "Inés lleva años sin notar el cuerpo. ¿Por dónde empezar?|Por las manos, unos segundos|Por la zona del abuso|Por una hora de relajación|Zonas neutras y dosis pequeñas.",
      "En Physio4FMD, ¿qué ocurrió?|Muchos dijeron haber mejorado|La función física mejoró más|Nadie notó ningún cambio|No hubo diferencias en función física, su medida principal.",
      "Un terapeuta quiere tocar el hombro a una víctima de abuso. ¿Qué es correcto?|Explicar, pedir permiso y aceptar el no|Hacerlo sin avisar para no asustar|Insistir hasta que se acostumbre|El contacto no es necesario y puede dañar.",
      "¿Cuál es un objetivo realista?|Que el síntoma mande menos|Que nunca vuelva a sentir nada|Que desaparezca en una sesión|A veces desaparece; a menudo se gana margen."
    ],
    inc: [
      "Sobre las pruebas del tratamiento|Está demostrado que cura siempre|Los resultados son modestos|Conviene combinar disciplinas|Los dos grandes ensayos no mejoraron su medida principal."
    ],
    seq: [
      "Volver a sentir|Elegir una zona neutra>Estar unos segundos>Nombrar lo que se nota>Mirar fuera>Parar antes de desbordarse"
    ],
    cls: [] }
] }
);

// SAIMAP Psicología · Trastornos disociativos · Unidades 09–12
window.COURSE.units.push(
{ n: 9, t: "Vivir tras un cristal", cap: 3, pir: "alta", mods: [
  { t: "Nada parece real",
    tip: "La despersonalización afecta a uno mismo; la desrealización, a lo que rodea. El juicio de realidad se conserva: la persona dice «es como si». Los episodios sueltos son comunes. El trastorno ronda el 1 % y es más frecuente en adolescentes y jóvenes.",
    v: [
      "Despersonalización=Irrealidad sobre uno mismo, como verse desde fuera",
      "Desrealización=Irrealidad sobre el entorno, que parece plano o lejano",
      "Juicio de realidad=Capacidad de saber que la sensación extraña es solo una sensación",
      "«Es como si»=Expresión que muestra que la persona no delira",
      "Adolescentes y jóvenes=Edades en las que el trastorno es más frecuente",
      "Actuar como un robot=Ejemplo de extrañeza respecto a uno mismo",
      "Mundo de cartón=Ejemplo de extrañeza respecto al entorno",
      "Delirio de sustitución=Creencia firme de que un familiar es un impostor"
    ],
    g: [
      "La despersonalización afecta a uno ___.|mismo|menos|ajeno",
      "En la desrealización, lo extraño es el ___.|mundo|cuerpo|nombre",
      "En la despersonalización se conserva el juicio de ___.|realidad|gusto|valor",
      "Los episodios sueltos son ___ con cansancio o miedo.|comunes|imposibles|peligrosos",
      "El trastorno es más frecuente en personas ___.|jóvenes|ancianas|sordas"
    ],
    tf: [
      "No reconocer la propia voz encaja en la despersonalización.|V",
      "Quien siente irrealidad está perdiendo la razón.|F|Sabe que es una sensación. Por sí sola no indica psicosis.",
      "Ver el mundo borroso y lejano encaja en la desrealización.|V",
      "El trastorno es más común a partir de los setenta años.|F|Es más frecuente en adolescentes y jóvenes."
    ],
    q: [
      "Joel dice: «Es como si mi madre fuera una actriz». ¿Qué lo separa de un delirio?|Sabe que no lo es|Tiene solo 19 años|Lleva ocho meses así|Conserva el juicio de realidad.",
      "«Me veo desde el techo, como si no fuera yo». ¿Qué es?|Despersonalización|Desrealización|Amnesia selectiva|La extrañeza recae en uno mismo.",
      "«La calle parece un decorado». ¿Qué es?|Desrealización|Despersonalización|Inmovilidad tónica|La extrañeza recae en el entorno.",
      "Un hombre está convencido de que han cambiado a su mujer por otra. ¿Qué sugiere?|Un delirio|Una despersonalización|Una absorción|No hay «como si»: la creencia es firme."
    ],
    inc: [
      "Sobre la irrealidad|Equivale a una psicosis|Puede aparecer con cansancio|Puede durar minutos|El juicio de realidad se conserva."
    ],
    seq: [],
    cls: [
      "¿Uno mismo o el entorno?|Despersonalización: verse desde fuera; no reconocer la propia voz|Desrealización: ver la calle plana; sentir lejos a los demás"
    ] },
  { t: "Un círculo que se alimenta solo",
    tip: "La irrealidad asusta y lo que asusta se vigila. «Me vuelvo loco» sube la ansiedad; la ansiedad aumenta la vigilancia; la vigilancia mantiene la sensación. Sierra y Berrios propusieron que zonas prefrontales inhiben la emoción. En el trauma complejo, desconectar fue un alivio aprendido.",
    v: [
      "Interpretación catastrófica=Creer que el síntoma anuncia locura o daño cerebral",
      "Hipervigilancia interna=Comprobar sin parar cómo se siente uno",
      "Conductas de comprobación=Mirarse al espejo, pellizcarse o preguntar si uno está raro",
      "Sierra y Berrios (1998)=Propusieron que zonas prefrontales inhiben la emoción",
      "Alerta fría=Mucha atención y poca emoción",
      "Alivio aprendido=Papel que tuvo desconectarse en una infancia con miedo",
      "Buscar en internet=Comprobación frecuente que aumenta la alarma",
      "Respuesta automática=Lo que llega a ser la desconexión ante cualquier emoción fuerte"
    ],
    g: [
      "Lo que asusta se ___.|vigila|olvida|comparte",
      "Pensar «me vuelvo loco» ___ la ansiedad.|sube|borra|cura",
      "Cada comprobación recuerda que algo va ___.|mal|bien|lento",
      "La alerta fría es mucha atención y poca ___.|emoción|luz|memoria",
      "En el trauma complejo, desconectarse fue a veces lo único que ___.|aliviaba|dolía|enseñaba"
    ],
    tf: [
      "Pellizcarse para comprobar si uno es real puede mantener el problema.|V",
      "Vigilar la sensación ayuda a que se vaya antes.|F|La mantiene, porque la atención vuelve una y otra vez a ella.",
      "La desconexión aprendida puede saltar también con emociones buenas.|V",
      "El modelo de Sierra y Berrios habla de exceso de emoción.|F|Habla de una inhibición de la emoción junto a mucha alerta."
    ],
    q: [
      "Joel se mira las manos cada mañana para ver si «ya se ha ido». ¿Qué efecto tiene?|Mantiene el síntoma|Lo elimina poco a poco|No influye en nada|Comprobar devuelve la atención a la sensación.",
      "¿Qué eslabón se ataca al explicar que no es locura?|La interpretación|El insomnio|La edad|Si asusta menos, baja la ansiedad y se vigila menos.",
      "Una mujer desconecta al recibir una buena noticia. ¿Cómo se entiende?|Aprendió a apagarse ante lo intenso|No le importa nada la noticia|Está fingiendo ante los demás|La respuesta automática no distingue emociones buenas y malas.",
      "¿Con qué idea de la Unidad 3 encaja la alerta fría?|Con la sobremodulación|Con la inframodulación|Con la exploración|Hay demasiado freno emocional."
    ],
    inc: [
      "Sobre lo que mantiene la irrealidad|Ignorarla siempre la agrava|El miedo la alimenta|La vigilancia la prolonga|Lo que la prolonga es vigilarla y temerla."
    ],
    seq: [
      "El círculo de la irrealidad|Estrés o pánico>Nada parece real>Me estoy volviendo loco>Más ansiedad>Me vigilo todo el día"
    ],
    cls: [] },
  { t: "Medirla bien",
    tip: "La escala de Cambridge (CDS) recoge frecuencia y duración en los últimos seis meses. La SCID-D es una entrevista que evalúa cinco áreas. Conviene preguntar por el comienzo, por lo que cambia el síntoma y por lo que la persona cree que significa. Hay que descartar causas médicas.",
    v: [
      "CDS=Escala de Cambridge sobre irrealidad en los últimos seis meses",
      "SCID-D=Entrevista que evalúa amnesia, irrealidad, confusión y alteración de la identidad",
      "Seis meses=Periodo que recoge la escala de Cambridge",
      "Problemas vestibulares=Causa del oído interno que conviene descartar",
      "Migraña=Otra causa médica que puede dar irrealidad",
      "Comienzo del síntoma=Lo primero que se pregunta, por si hubo pánico o cannabis",
      "«Me estoy volviendo loco»=Temor callado que conviene preguntar",
      "Ideas de suicidio=Lo que hay que explorar cuando alguien lleva meses sin sentir"
    ],
    g: [
      "La CDS recoge frecuencia y ___.|duración|color|peso",
      "La DES incluye ___ preguntas sobre irrealidad.|pocas|todas|cien",
      "La SCID-D es una ___.|entrevista|pastilla|resonancia",
      "Hay que preguntar qué cree la persona que ___ el síntoma.|significa|cuesta|pesa",
      "Vivir meses sin sentir nada puede ___.|desesperar|alegrar|alimentar"
    ],
    tf: [
      "La CDS distinguía a estos pacientes de los que tenían ansiedad.|V",
      "Basta la DES para evaluar bien la irrealidad.|F|Incluye pocas preguntas sobre ella. Hay instrumentos más precisos.",
      "Conviene preguntar por el cannabis y el pánico.|V",
      "Nunca hace falta pensar en causas médicas.|F|La epilepsia, la migraña o los problemas vestibulares pueden dar síntomas parecidos."
    ],
    q: [
      "¿Qué instrumento elegirías para medir solo la irrealidad?|La CDS|La SDQ-20|La ventana de tolerancia|Está pensada para ese síntoma.",
      "Un paciente tiene irrealidad y vértigos que empezaron a la vez. ¿Qué añades?|Una valoración médica|Una sesión de hipnosis|Una prueba de inteligencia|Los problemas vestibulares pueden estar detrás.",
      "¿Qué pregunta saca a la luz el miedo más callado?|«¿Qué crees que te pasa?»|«¿Cuánto mides?»|«¿Qué estudiaste?»|Muchas personas temen estar volviéndose locas y no lo cuentan.",
      "¿Por qué preguntar por el suicidio?|No sentir nada desespera|La irrealidad lo impide|Lo exige la escala|La depresión acompaña a menudo a estos cuadros."
    ],
    inc: [
      "Sobre evaluar la irrealidad|El comienzo no aporta nada|Interesa qué la mejora|Hay una escala específica|El comienzo orienta mucho, como tras un ataque de pánico."
    ],
    seq: [],
    cls: [] },
  { t: "Tratarla",
    tip: "La terapia cognitivo-conductual adaptada explica, reduce comprobaciones, lleva la atención fuera, retoma lo evitado y se acerca a las emociones. Hunter et al. (2025) hicieron un ensayo pequeño de viabilidad con buenos indicios. No hay un fármaco de elección.",
    v: [
      "Hunter et al. (2025)=Ensayo de viabilidad con 30 personas",
      "Ensayo de viabilidad=Estudio pequeño que comprueba si se puede hacer uno mayor",
      "Atención externa=Dirigir la mente a la tarea y al entorno, no al síntoma",
      "Sutar y Sahu (2019)=Revisión de fármacos sin diferencias claras frente al control",
      "«En modo robot»=Manera de retomar actividades aunque siga la irrealidad",
      "16,9 puntos=Bajada media en la escala de Cambridge con terapia",
      "63 %=Parte de los participantes que completó la evaluación final",
      "Anestesia emocional=No sentir ni lo doloroso ni lo agradable"
    ],
    g: [
      "Conviene llevar la atención hacia ___.|fuera|dentro|atrás",
      "Hay que reducir las conductas de ___.|comprobación|amistad|descanso",
      "El ensayo de Hunter era de ___.|viabilidad|eficacia|prevención",
      "No hay un ___ de elección para la irrealidad.|fármaco|nombre|síntoma",
      "Lo evitado se ___ aunque siga la sensación.|retoma|prohíbe|aplaza"
    ],
    tf: [
      "El ensayo de Hunter demuestra la eficacia de la terapia.|F|Era pequeño y no estaba pensado para eso. Los indicios son prometedores.",
      "Explicar el mecanismo puede bajar la ansiedad.|V",
      "Hay que esperar a sentirse real para volver a salir.|F|Se retoma la vida aunque la sensación siga.",
      "Tratar la depresión que acompaña puede tener sentido.|V"
    ],
    q: [
      "Joel dejó de entrenar «hasta estar bien». ¿Qué propones?|Volver, aunque sea en automático|Esperar a que se pase del todo|Entrenar delante del espejo|Retomar lo evitado forma parte del tratamiento.",
      "¿Cómo se comunica el resultado de Hunter?|Prometedor, con reservas|Definitivo y concluyente|Inútil y contrario|Hubo mucha dispersión y solo el 63 % terminó la evaluación.",
      "¿Qué tarea entrena la atención externa?|Describir lo que oye al pasear|Anotar cada hora su irrealidad|Mirarse las manos al despertar|Se dirige al entorno, no al síntoma.",
      "Un paciente pide «la pastilla para la irrealidad». ¿Qué le dices?|No hay una de elección|Cualquiera le irá bien|Está prohibido medicarse|La medicación se valora para lo que acompaña, con su médico."
    ],
    inc: [
      "Sobre el tratamiento|Consiste en vigilar cada sensación|Incluye explicar el mecanismo|Se acerca a las emociones|Se trata de dejar de vigilar."
    ],
    seq: [],
    cls: [
      "¿Ayuda o mantiene el problema?|Ayuda: quedar con amigos; atender a la tarea|Mantiene: pellizcarse; buscar síntomas en internet"
    ] }
] },
{ n: 10, t: "Huecos en la memoria", cap: 3, pir: "alta", mods: [
  { t: "Olvidos que no son despistes",
    tip: "Olvidar las llaves o los primeros años es normal. Llaman la atención un curso entero en blanco, mensajes propios que no se recuerdan o aparecer en un sitio sin saber cómo. Antes de pensar en disociación hay que preguntar por alcohol, golpes, fármacos, epilepsia y sueño. La mayoría recuerda sus traumas.",
    v: [
      "Amnesia infantil=Ausencia normal de recuerdos de los primeros años",
      "Curso escolar en blanco=Hueco llamativo si se recuerdan bien los demás",
      "Mensajes que no recuerda=Señal de lagunas en la vida diaria actual",
      "Lagunas actuales=Las que más preocupan, porque el problema sigue activo",
      "Alcohol=Causa frecuente de lagunas que conviene preguntar",
      "Golpe en la cabeza=Causa médica de olvidos que hay que descartar",
      "Depresión=Estado que vuelve vagos los recuerdos",
      "Recordar demasiado=El problema más habitual tras un trauma"
    ],
    g: [
      "No recordar casi nada de antes de los ___ años es normal.|tres|doce|veinte",
      "La mayoría de las personas ___ sus traumas.|recuerda|olvida|inventa",
      "Las lagunas en la vida ___ preocupan más.|actual|pasada|ajena",
      "La depresión hace más ___ los recuerdos.|vagos|nítidos|falsos",
      "Antes de pensar en disociación se pregunta por el ___.|alcohol|deporte|trabajo"
    ],
    tf: [
      "No recordar la edad de dos años es señal de trauma.|F|Es la amnesia infantil, que es normal.",
      "Algunos fármacos para dormir pueden causar lagunas.|V",
      "Tras un trauma, lo más común es no recordarlo.|F|Lo más común es lo contrario: no poder dejar de recordar.",
      "Aparecer en un lugar sin saber cómo merece evaluación.|V"
    ],
    q: [
      "Rosa no recuerda 5.º de Primaria, y sí 4.º y 6.º. ¿Qué piensas?|Es un hueco llamativo|Es amnesia infantil|Es un despiste normal|La memoria de los cursos vecinos está conservada.",
      "Un paciente dice: «No recuerdo nada de mis dos años; algo me harían». ¿Qué respondes?|Es normal a esa edad|Seguro que tienes razón|Vamos a buscarlo con hipnosis|La amnesia infantil no indica maltrato.",
      "Mario encuentra correos suyos de ayer que no recuerda. ¿Qué preguntas primero?|Por alcohol, fármacos y sueño|Por su primer recuerdo|Por su color preferido|Antes de la disociación hay causas más corrientes.",
      "¿Por qué preocupan más las lagunas de la vida diaria?|El problema sigue activo|Duran siempre más años|Solo se dan en niños|Además, pueden poner en peligro a la persona."
    ],
    inc: [
      "Sobre los olvidos|Todo olvido es disociativo|La falta de sueño influye|Olvidar las llaves es normal|La mayoría de los olvidos son corrientes."
    ],
    seq: [],
    cls: [
      "¿Corriente o llamativo?|Corriente: olvidar las llaves; no recordar los dos años|Llamativo: no recordar una discusión de ayer; un curso entero en blanco"
    ] },
  { t: "Amnesia disociativa y fuga",
    tip: "La amnesia disociativa puede ser localizada (todo un periodo), selectiva (parte de él), sistematizada (un tema o persona) o generalizada (la propia vida). Suele ser retrógrada y respeta el saber general. La fuga añade un desplazamiento. Insistir en que recuerde suele empeorar.",
    v: [
      "Amnesia localizada=Falta todo lo ocurrido en un periodo concreto",
      "Amnesia selectiva=Falta solo una parte de un periodo",
      "Amnesia sistematizada=Falta lo relacionado con una persona o un tema",
      "Amnesia generalizada=Falta la propia historia o identidad; muy poco común",
      "Amnesia retrógrada=La que afecta a lo ocurrido antes",
      "Memoria autobiográfica=La que guarda los episodios de la propia vida",
      "Fuga=Desplazamiento con pérdida de memoria sobre uno mismo",
      "Lesión cerebral=Suele dificultar el aprendizaje de cosas nuevas"
    ],
    g: [
      "La amnesia que borra un periodo entero es la ___.|localizada|selectiva|sistematizada",
      "La amnesia ___ afecta a toda la propia historia.|generalizada|localizada|infantil",
      "En la amnesia disociativa se conserva el saber ___.|general|personal|íntimo",
      "La fuga añade un ___.|desplazamiento|dolor|delirio",
      "En una lesión cerebral suele costar ___ cosas nuevas.|aprender|vender|cantar"
    ],
    tf: [
      "Alguien puede no saber quién es y sí usar el metro.|V",
      "La amnesia generalizada es la más frecuente.|F|Es muy rara. La más común es la localizada.",
      "Presionar para que recuerde suele empeorar las cosas.|V",
      "Hay varios tratamientos probados con ensayos.|F|No los hay. Se cuida la seguridad, se estudia la causa y se da tiempo."
    ],
    q: [
      "Carlos no recuerda nada de lo relacionado con su tío, y sí el resto. ¿Qué tipo es?|Sistematizada|Localizada|Generalizada|Afecta a una persona o un tema.",
      "Lina recuerda parte de la noche del incendio y otra parte no. ¿Qué tipo es?|Selectiva|Localizada|Sistematizada|Falta solo una parte del periodo.",
      "Una mujer no recuerda nada de lo ocurrido entre junio y agosto. ¿Qué tipo es?|Localizada|Selectiva|Infantil|Falta todo lo sucedido en ese periodo.",
      "Un paciente no retiene nada nuevo tras un golpe. ¿Qué piensas?|En una causa orgánica|En una fuga disociativa|En una amnesia selectiva|En la disociativa suele fallar lo anterior, no el aprendizaje."
    ],
    inc: [
      "Sobre la amnesia disociativa|Borra el saber general|Suele ser retrógrada|Afecta a lo personal|Ese saber se conserva."
    ],
    seq: [],
    cls: [
      "¿Qué tipo de amnesia?|Localizada: todo un verano en blanco|Selectiva: solo trozos de una noche|Sistematizada: todo lo referido a un hermano"
    ] },
  { t: "La guerra de los recuerdos",
    tip: "En los noventa, algunas terapias crearon recuerdos falsos de abusos. Hoy se sabe que hay personas que tardan años en recordar un abuso real y que se pueden crear recuerdos falsos. Ni la viveza ni la emoción prueban la exactitud. Se discute si el trauma bloquea recuerdos completos.",
    v: [
      "Recuerdo falso=Recuerdo vivido como cierto de algo que no ocurrió",
      "Guerra de los recuerdos=Nombre del choque de los años noventa sobre memorias recuperadas",
      "Imaginación guiada=Técnica que ayudó a crear recuerdos de hechos no ocurridos",
      "Otgaar et al. (2019)=Niegan que el trauma bloquee recuerdos y los conserve intactos",
      "Mangiulli et al. (2022)=Vieron que muchos casos no descartaban otras explicaciones",
      "Staniloiu y Markowitsch (2014)=Describen cambios en las redes de la memoria personal",
      "Viveza=Cualidad que no prueba la exactitud de un recuerdo",
      "«No puedo saber qué pasó»=Frase honesta ante un recuerdo dudoso"
    ],
    g: [
      "Se pueden crear recuerdos ___ con detalle y emoción.|falsos|exactos|genéticos",
      "La viveza de un recuerdo no prueba su ___.|exactitud|duración|edad",
      "En los noventa se usó la ___ para recuperar recuerdos.|hipnosis|radiografía|gimnasia",
      "Otgaar considera que es otro nombre para la ___.|represión|absorción|fatiga",
      "Se puede trabajar con lo que le pasa ___.|ahora|nunca|al resto"
    ],
    tf: [
      "Una persona puede recordar tarde un abuso real.|V",
      "Si un recuerdo emociona mucho, es exacto.|F|La emoción no prueba la exactitud.",
      "El laboratorio ha mostrado que se crean recuerdos de sucesos enteros.|V",
      "Todos los investigadores aceptan el bloqueo de recuerdos.|F|Hay revisiones a favor y en contra."
    ],
    q: [
      "Una paciente pregunta: «¿De verdad ocurrió?». ¿Qué respondes?|«No puedo saberlo; trabajemos el ahora»|«Seguro que sí, lo noto en tu cara»|«Seguro que no, eso te lo inventas»|No se confirma ni se niega, y se acompaña.",
      "¿Por qué alguien puede recordar tarde un abuso real?|No lo entendió o lo evitaba|Todos los recuerdos son falsos|La memoria graba como un vídeo|También puede ser que nadie le preguntara.",
      "¿Qué sostienen Otgaar y su equipo?|No hay un bloqueo que conserve intacto|Todo recuerdo tardío es cierto|La hipnosis es un método seguro|Ven en la «amnesia disociativa» una forma de represión.",
      "¿Qué objeción hizo Mangiulli a los casos publicados?|Muchos no descartaban otras causas|Se basaban en miles de personas|Nadie los había escrito|Faltaba excluir explicaciones alternativas."
    ],
    inc: [
      "Sobre los recuerdos recuperados|La viveza prueba que son ciertos|Algunos pueden ser reales|Algunos pueden ser creados|Ni la viveza ni la emoción lo prueban."
    ],
    seq: [],
    cls: [] },
  { t: "Preguntar sin sugerir",
    tip: "La forma de la pregunta ayuda o contamina. Se anota lo espontáneo, no se usan técnicas para «desenterrar», no se confirma ni se niega, se avisa de cómo funciona la memoria y se piensa en lo legal. Si hay un menor en peligro hoy, se protege y se comunica.",
    v: [
      "Pregunta sugestiva=La que lleva dentro la respuesta que espera",
      "Pregunta abierta=La que deja sitio a cualquier respuesta",
      "Anotar lo espontáneo=Guardar las palabras exactas y cómo surgió el tema",
      "No confirmar ni negar=Postura ante un recuerdo dudoso",
      "«Debió de ser muy duro»=Frase que acoge sin dictar sentencia",
      "Denuncia en curso=Situación en la que una mala exploración estropea la prueba",
      "Menor en peligro=Situación que obliga a proteger y comunicar",
      "Memoria que reconstruye=Explicación que se da al paciente antes de explorar"
    ],
    g: [
      "«¿Quién te hizo daño allí?» es una pregunta ___.|sugestiva|abierta|neutra",
      "Conviene anotar las palabras ___ del paciente.|exactas|bonitas|técnicas",
      "La hipnosis no se usa para ___ recuerdos.|desenterrar|escuchar|escribir",
      "«No recordar también es una ___».|respuesta|mentira|culpa",
      "Un menor en peligro hoy obliga a ___.|proteger|esperar|dudar"
    ],
    tf: [
      "«¿Qué recuerdas de esa casa?» es una pregunta abierta.|V",
      "«Si te esfuerzas, lo recordarás» ayuda a ser exacto.|F|Empuja a producir algo y puede crear recuerdos.",
      "Hay que avisar de que la memoria reconstruye.|V",
      "La duda sobre el pasado frena la protección de un menor en riesgo.|F|La obligación de proteger y comunicar se mantiene."
    ],
    q: [
      "¿Cuál es la mejor pregunta?|«¿Cómo fue estar allí?»|«Te pegaba, ¿verdad?»|«¿Cuántas veces abusó de ti?»|No lleva dentro la respuesta.",
      "Un paciente con una denuncia abierta quiere «recordar más». ¿Qué riesgo hay?|Estropear la prueba|Ganar el juicio antes|Curarse demasiado pronto|Una exploración sugestiva puede invalidar el testimonio.",
      "¿Cómo acoger sin dictar sentencia?|«Debió de ser muy duro»|«Te creo: fue tu padre»|«Eso no puede ser cierto»|Valida la emoción y no afirma los hechos.",
      "Una paciente cuenta que su agresor convive hoy con una niña. ¿Qué haces?|Activar la protección|Esperar a tener certeza|Guardar el secreto|La seguridad actual de un menor va primero."
    ],
    inc: [
      "Sobre explorar el pasado|La hipnosis asegura recuerdos exactos|Se anota lo espontáneo|Se evita sugerir|Aumenta el riesgo de crear recuerdos falsos."
    ],
    seq: [],
    cls: [
      "¿Abierta o sugestiva?|Abierta: «¿qué pasó después?»; «¿qué recuerdas?»|Sugestiva: «allí pasó algo malo, ¿no?»; «¿cómo se llama tu niña interior?»"
    ] }
] },
{ n: 11, t: "Seguir con la vida y seguir en peligro", cap: 4, pir: "media", mods: [
  { t: "Dos soldados en uno",
    tip: "Charles Myers vio soldados que alternaban un estado que revivía el bombardeo y otro que parecía normal. Van der Hart, Nijenhuis y Steele retomaron esos términos en la teoría de la disociación estructural. Una parte es un modo de funcionar de una sola persona, no alguien que vive dentro.",
    v: [
      "Charles Myers=Psicólogo que describió ambos estados en soldados de la Gran Guerra",
      "Shell shock=Nombre de la conmoción de guerra en 1914–1918",
      "Disociación estructural=Teoría que describe una personalidad dividida tras el trauma",
      "Van der Hart y colegas=Autores de la teoría de la personalidad dividida",
      "Parte=Modo de funcionar de una sola persona, con ideas y emociones propias",
      "Sistema de acción=Tendencia innata, como cuidar, explorar o defenderse",
      "Estado emocional=El de los soldados que revivían el bombardeo",
      "Una sola persona=Idea que nunca se debe perder al hablar de partes"
    ],
    g: [
      "Myers atendió a soldados de la ___ Guerra Mundial.|Primera|Segunda|Tercera",
      "Una parte es un modo de ___.|funcionar|hablar|vestir",
      "La personalidad se divide según los sistemas de ___.|acción|salud|pago",
      "Por muchas partes que haya, hay una sola ___.|persona|emoción|idea",
      "Myers llamó «aparentemente ___» al estado que seguía con la vida.|normal|triste|feliz"
    ],
    tf: [
      "Los términos de la teoría proceden de Myers.|V",
      "Las partes son personas pequeñas que viven dentro.|F|Son modos de funcionar de una sola persona.",
      "La teoría está demostrada sin discusión.|F|Es una propuesta clínica influyente, con pruebas limitadas.",
      "Una parte incluye emociones, pensamientos y conductas.|V"
    ],
    q: [
      "Un soldado tiembla y revive el bombardeo; otro día charla y no lo recuerda. ¿Quién lo describió?|Myers|Bowlby|Siegel|Distinguió una personalidad emocional y otra aparentemente normal.",
      "¿Cuál es la idea central de la teoría?|Los sistemas quedan divididos|El cerebro tiene dos dueños|El trauma se hereda siempre|Uno sigue con la vida y otro queda fijado en la defensa.",
      "Un paciente pregunta: «¿Tengo a alguien dentro?». ¿Qué respondes?|«Eres tú, en modos distintos»|«Sí, y hay que echarlo fuera»|«Sí, y tiene su propia vida»|Se cuida la idea de una sola persona.",
      "¿Con qué sistemas de la Unidad 1 conecta la teoría?|Vida diaria y defensa|Vista y oído|Digestión y sueño|Tras el trauma grave dejan de colaborar."
    ],
    inc: [
      "Sobre la teoría estructural|La formuló John Bowlby|Habla de partes|Se apoya en sistemas de acción|La formularon van der Hart, Nijenhuis y Steele."
    ],
    seq: [],
    cls: [] },
  { t: "La parte que sigue adelante",
    tip: "La parte aparentemente normal (PAN) trabaja, cuida y cumple. Para que la vida siga, mantiene lejos el trauma: cuenta hechos graves sin emoción, tiene lagunas, se siente vacía o evita temas. No es una máscara ni una resistencia que derribar. Merece respeto.",
    v: [
      "PAN=Modo de funcionar que sigue con la vida diaria y evita el recuerdo",
      "«Aparentemente»=Palabra que avisa de que el equilibrio es frágil",
      "Infancia «normal, como todas»=Frase de Carmen que oculta un vacío de recuerdos",
      "Hablar sin emoción=Señal al contar hechos graves quitándoles importancia",
      "Automático=Forma de vivir de quien se siente vacío y cansado",
      "Evitar la terapia=Lo que puede ocurrir al acercarse a algo doloroso",
      "Respeto=Lo que merece la parte que permitió llegar hasta aquí",
      "Dolor de tripa dominical=Señal corporal de Carmen ante la comida familiar"
    ],
    g: [
      "La PAN se ocupa de la vida ___.|diaria|nocturna|ajena",
      "Para seguir adelante, la PAN mantiene ___ el trauma.|lejos|cerca|escrito",
      "La PAN no es una ___ ni una mentira.|máscara|persona|idea",
      "Un error es verla como una ___ que hay que derribar.|resistencia|ayuda|amiga",
      "«Eso ya lo tengo ___» puede ser una frase de la PAN.|superado|escrito|vendido"
    ],
    tf: [
      "La PAN puede sentirse vacía y cansada.|V",
      "La PAN revive el trauma con todos los sentidos.|F|Eso es propio de la PE. La PAN evita el recuerdo.",
      "La PAN permitió que la persona siguiera con su vida.|V",
      "Conviene derribar cuanto antes a la PAN.|F|Merece respeto: gracias a ella se pudo seguir."
    ],
    q: [
      "Carmen cuenta una paliza con tono de informe contable. ¿Qué parte habla?|La PAN|La PE|Ninguna|Cuenta hechos graves sin emoción.",
      "Un paciente falta a la cita tras acercarse a un tema difícil. ¿Cómo leerlo?|Como evitación comprensible|Como falta de educación|Como prueba de que finge|La PAN intenta mantener lejos lo que duele.",
      "¿Qué actitud conviene ante la PAN?|Reconocer lo que ha logrado|Acusarla de mentir|Ignorarla en la sesión|Sin su trabajo no habría llegado a consulta.",
      "¿Qué avisa la palabra «aparentemente»?|Que el equilibrio tiene un coste|Que la persona está fingiendo|Que no existe ningún problema|Por fuera funciona. Por dentro hay vacío o lagunas."
    ],
    inc: [
      "Sobre la PAN|Está fijada en el momento del trauma|Evita los recuerdos|Cuida del día a día|Es la PE la que queda fijada."
    ],
    seq: [],
    cls: [] },
  { t: "La parte que sigue en peligro",
    tip: "La parte emocional (PE) está fijada en el momento del trauma: para ella no ha terminado. Puede huir, luchar, quedarse inmóvil, someterse o pedir ayuda. Se reconoce por tres rasgos: pérdida de orientación al presente, reacción que no encaja y sensación de que fue ajena.",
    v: [
      "PE=Modo de funcionar fijado en la defensa y en el momento del trauma",
      "Fijada en luchar=Rabia que parece venir de fuera",
      "Fijada en someterse=Obedecer sin querer, con flojedad y vergüenza",
      "Fijada en huir=Necesidad brusca de irse",
      "Fijada en pedir ayuda=Terror a que la dejen sola",
      "Parte crítica=La que repite amenazas o insultos, a menudo para prevenir daños",
      "«Que no me vea»=Pensamiento de Carmen cuando su jefe alza la voz",
      "Pérdida de orientación=Rasgo que separa a esta parte de una emoción corriente"
    ],
    g: [
      "Para la PE, el trauma no ha ___.|terminado|empezado|existido",
      "Una PE fijada en ___ obedece sin querer.|someterse|luchar|huir",
      "La parte crítica suele repetir lo que decía el ___.|agresor|maestro|vecino",
      "Carmen tiene 41 años y de golpe se siente de ___.|siete|setenta|treinta",
      "La reacción de la PE no ___ con lo que pasa ahora.|encaja|duele|termina"
    ],
    tf: [
      "La parte crítica pudo servir para prevenir golpes.|V",
      "Toda emoción fuerte es una PE.|F|Hace falta perder la orientación, una reacción que no encaja y vivirla como ajena.",
      "Una PE puede quedarse inmóvil y sin habla.|V",
      "La PE se encarga del trabajo y la compra.|F|De la vida diaria se ocupa la PAN."
    ],
    q: [
      "El jefe alza la voz y Carmen se encoge y deja de ver bien. ¿Qué se ha activado?|Una PE|La PAN|La exploración|Su cuerpo responde como si siguiera en peligro.",
      "«Me entró una rabia que no era mía». ¿En qué defensa está fijada esa parte?|Luchar|Someterse|Pedir ayuda|La rabia se vive como venida de fuera.",
      "Diego se enfada porque le han robado la bici. ¿Es una PE?|No, es una emoción ajustada|Sí, toda rabia lo es|Sí, si dura diez minutos|Está orientado y su reacción encaja con lo ocurrido.",
      "Una voz interna dice: «No sirves para nada». ¿Qué pregunta ayuda?|«¿De qué intenta protegerte?»|«¿Cómo la hacemos callar?»|«¿Por qué le haces caso?»|Muchas partes críticas nacieron para prevenir daños."
    ],
    inc: [
      "Sobre la PE|Sabe siempre en qué año está|Puede adoptar varias defensas|Vive el peligro como actual|Pierde la orientación al presente."
    ],
    seq: [],
    cls: [
      "¿PAN o PE?|PAN: cumplir en el trabajo; evitar el recuerdo|PE: revivir con el cuerpo; sentirse de siete años"
    ] },
  { t: "Las fobias que mantienen la división",
    tip: "Las partes siguen separadas por miedo a lo de dentro. La terapia trabaja varias fobias, de lo más accesible a lo más difícil: a la relación, a lo que se siente, a las partes, al recuerdo y a la vida. Una fobia no se vence a empujones, sino con pasos pequeños.",
    v: [
      "Fobia interna=Miedo a los propios recuerdos, emociones o partes",
      "Fobia al apego=Miedo a acercarse a alguien y a perderlo",
      "Fobia al recuerdo=Miedo a lo que pasó y a lo que significó",
      "Fobia a la vida=Miedo a cambiar, arriesgarse e intimar",
      "Cancelar la cita=Ejemplo de evitación tras una sesión intensa",
      "Desencadenante=Tono de voz, olor o fecha que activa a una parte",
      "Acercamientos pequeños=Modo de vencer una fobia sin empujones",
      "Desprecio entre partes=Sentimiento de quien se vio abandonada por la otra"
    ],
    g: [
      "Las partes siguen separadas por ___ a lo de dentro.|miedo|amor|pereza",
      "Una fobia no se vence a ___.|empujones|ratos|pasos",
      "La PAN teme a la PE porque trae ___.|dolor|suerte|sueño",
      "Un olor puede ser un ___.|desencadenante|diagnóstico|criterio",
      "El recuerdo traumático se aborda ___ de trabajar la relación.|después|antes|en lugar"
    ],
    tf: [
      "Cancelar una cita puede ser una forma de evitación.|V",
      "Se empieza siempre por el recuerdo traumático.|F|Se va de lo más accesible a lo más difícil.",
      "Cada desencadenante puede reforzar la separación.|V",
      "Las fobias internas son miedo a los animales.|F|Son miedo a los propios recuerdos, emociones o partes."
    ],
    q: [
      "Tras una sesión intensa, Carmen cancela. ¿Qué piensas?|Evita algo que teme|No quiere curarse|Está enfadada contigo|Es como evitar un ascensor con claustrofobia.",
      "Un paciente dice: «Odio a esa niña llorona». ¿Qué fobia aparece?|A las partes|A la vida|A los lugares cerrados|Hay desprecio entre modos de funcionar.",
      "¿Cómo se trabaja una fobia interna?|Con pasos pequeños y repetidos|Con una exposición por sorpresa|Con prohibiciones y castigos|Igual que otras fobias: acercamientos graduados.",
      "¿Cuál suele abordarse al final?|La fobia a la vida y la intimidad|La fobia a la relación de terapia|La fobia a las sensaciones|Cambiar, arriesgarse e intimar llega en la última etapa."
    ],
    inc: [
      "Sobre las fobias internas|Se vencen forzando el recuerdo|Mantienen la división|Siguen un orden orientativo|Forzar aumenta el miedo."
    ],
    seq: [
      "Orden aproximado de las fobias|A la relación>A lo que se siente>A las partes>Al recuerdo>A la vida"
    ],
    cls: [] }
] },
{ n: 12, t: "Tres niveles de división", cap: 4, pir: "media", mods: [
  { t: "Primaria: una y una",
    tip: "En la disociación primaria hay una PAN y una PE. La persona tenía ya una personalidad formada y un suceso quedó sin integrar. Los autores la asocian al TEPT simple y a algunas reacciones agudas. El trabajo suele ser directo: procesar ese recuerdo.",
    v: [
      "Disociación primaria=Una parte para la vida diaria y una fijada en el trauma",
      "TEPT simple=Cuadro que los autores asocian al primer nivel",
      "Andrés=Conduce y trabaja, y vuelve al accidente al oír un frenazo",
      "Frenazo=Desencadenante que devuelve a Andrés a aquella noche",
      "Personalidad ya formada=Punto de partida habitual en el primer nivel",
      "Recuerdo sin integrar=Lo que queda aparte tras el suceso concreto",
      "Procesar el recuerdo=Trabajo directo que suele bastar en el primer nivel",
      "Número de partes=Lo que distingue un nivel de otro en la teoría"
    ],
    g: [
      "En la disociación primaria hay una PAN y ___ PE.|una|tres|ninguna",
      "Los autores la asocian al ___ simple.|TEPT|TID|sueño",
      "Los niveles se distinguen por el número de ___.|partes|síntomas|años",
      "En Andrés, la PE está ligada a un ___.|recuerdo|nombre|país",
      "El trabajo en este nivel suele ser más ___.|directo|largo|oculto"
    ],
    tf: [
      "En el nivel primario, el trauma suele ser un suceso concreto.|V",
      "La primaria se asocia al TID.|F|Los autores la asocian al TEPT simple. El TID corresponde a la terciaria.",
      "Andrés puede trabajar y a la vez revivir el accidente.|V",
      "En la primaria hay varias PAN.|F|Hay una PAN y una PE."
    ],
    q: [
      "Tras un incendio, Olga hace su vida, y al oler humo vuelve a estar allí. ¿Qué nivel sería?|Primario|Secundario|Terciario|Una vida diaria y una parte ligada a un recuerdo.",
      "¿Qué tratamiento encaja con la disociación primaria?|Una terapia centrada en el trauma|Años de trabajo entre identidades|Ninguno, se pasa solo|Hay un recuerdo concreto que procesar.",
      "¿Qué tenía la persona antes del suceso?|Una personalidad formada|Varias identidades|Un trauma desde la cuna|Por eso la división es menor.",
      "¿Qué se cuenta para decidir el nivel, según la teoría?|Cuántas partes de cada tipo hay|Cuántos años tiene la persona|Cuántas sesiones necesita|Una y una, una y varias, varias y varias."
    ],
    inc: [
      "Sobre la disociación primaria|Supone varias vidas diarias|Hay una PE|Se asocia al TEPT simple|Solo hay una PAN."
    ],
    seq: [],
    cls: [] },
  { t: "Secundaria: una y varias",
    tip: "Sigue habiendo una PAN, y hay más de una PE. Corresponde a traumas repetidos o tempranos. Los autores la asocian al TEPT complejo, a formas graves de trastorno límite y a cuadros que no llegan a TID. Hay cambios bruscos con conciencia, voces internas y lagunas pequeñas.",
    v: [
      "Disociación secundaria=Una parte para la vida diaria y varias fijadas en defensas",
      "TEPT complejo=Cuadro que los autores asocian al segundo nivel",
      "Lucía=«Un día te quiero, otro te odio y otro no siento nada»",
      "Cambios con conciencia=Señal de estados que alternan sin perder el recuerdo",
      "Lagunas pequeñas=Olvidos ligados a momentos de mucha emoción",
      "Voces que discuten=Experiencia interna reconocida como propia, o casi",
      "Defensas repartidas=Una huye, otra pelea, otra se somete",
      "Trastorno límite=Diagnóstico con el que hay que ser prudente en este punto"
    ],
    g: [
      "En la secundaria hay una PAN y ___ PE.|varias|una|ninguna",
      "Corresponde a traumas ___ o tempranos.|repetidos|leves|recientes",
      "En este nivel suele haber ___ de los cambios.|conciencia|orgullo|filmación",
      "Cada PE puede quedarse con una ___ distinta.|defensa|edad exacta|lengua",
      "No toda persona con trastorno límite tiene partes ___.|disociadas|sanas|alegres"
    ],
    tf: [
      "Lucía reconoce como suyos sus tres estados.|V",
      "La secundaria exige varias PAN.|F|Hay una sola PAN. Lo que se multiplica son las PE.",
      "Quien tiene un trastorno límite ha sufrido siempre maltrato.|F|No siempre. Tiene muchas causas posibles.",
      "Las voces internas pueden aparecer en este nivel.|V"
    ],
    q: [
      "Un paciente contesta «sí» el lunes y «jamás» el jueves a la misma pregunta, y lo sabe. ¿Qué sugiere?|Estados que alternan|Falta de inteligencia|Una lesión reciente|Las respuestas contrarias según el día orientan hacia este nivel.",
      "¿Qué trampa es típica sobre la secundaria?|Creer que hay varias PAN|Creer que hay varias PE|Unirla al TEPT complejo|Hay una sola parte para la vida diaria.",
      "¿A qué categoría de la CIE-11 se parece?|Al TID parcial|Al trance|A la amnesia|Hay irrupciones sin que otras identidades dirijan la vida.",
      "¿Cómo se repartieron las defensas en Lucía?|En varias partes|En una sola parte|En ninguna parte|Querer, odiar y no sentir responden a modos distintos."
    ],
    inc: [
      "Sobre la disociación secundaria|Solo aparece tras un accidente|Hay una PAN|Hay más de una PE|Se liga a traumas repetidos o tempranos."
    ],
    seq: [],
    cls: [] },
  { t: "Terciaria: varias y varias",
    tip: "También se divide la vida diaria: hay más de una PAN y más de una PE, y pueden no saber unas de otras. Los autores la asocian al TID. El número de nombres no mide la gravedad ni el trauma. Los niveles no son diagnósticos: ayudan a planificar.",
    v: [
      "Disociación terciaria=Varias partes de cada tipo; se asocia al TID",
      "Elaboración de una parte=Grado en que tiene nombre, edad o gustos propios",
      "El yo atormentado=Libro de van der Hart, Nijenhuis y Steele sobre la teoría",
      "Vida diaria dividida=Rasgo propio del tercer nivel",
      "Matrioska=Imagen popular de las partes, con el límite de ser muñecas separadas",
      "Cultura y atención=Factores que influyen en el número de nombres",
      "Planificar=Uso práctico de los niveles",
      "No son diagnósticos=Advertencia sobre los tres niveles de la teoría"
    ],
    g: [
      "En la terciaria hay varias PAN y ___ PE.|varias|una|ninguna",
      "Los autores la asocian al ___.|TID|TEPT simple|insomnio",
      "Los niveles no son ___ oficiales.|diagnósticos|ideas|palabras",
      "Más nombres no significa más ___.|trauma|letras|edad",
      "A más partes, más ___ antes de tocar los recuerdos.|cuidado|prisa|silencio"
    ],
    tf: [
      "En la terciaria, una parte puede trabajar y otra criar.|V",
      "El DSM-5-TR incluye los tres niveles.|F|No figuran en ningún manual.",
      "La cultura influye en cómo se describen las partes.|V",
      "Cuantas más partes, más grave fue el trauma.|F|El número depende también de la cultura, las expectativas y la atención."
    ],
    q: [
      "Alba descubre que otra parte de ella acude al trabajo y no lo recuerda. ¿Qué nivel sería?|Terciario|Primario|Secundario|La propia vida diaria está dividida.",
      "Un paciente dice tener 40 partes con nombre. ¿Qué concluyes?|No mide la gravedad|Es el caso más grave posible|Ha sufrido 40 traumas|La elaboración depende de muchos factores.",
      "¿Para qué sirven los niveles en la consulta?|Para planificar el trabajo|Para poner el diagnóstico|Para informar al juez|Dan una idea de la complejidad.",
      "¿Qué límite tiene la imagen de las matrioskas?|Las muñecas no se influyen|Las muñecas son de madera|Las muñecas son bonitas|Las partes de una persona se influyen sin parar."
    ],
    inc: [
      "Sobre la disociación terciaria|Está recogida en la CIE-11|Hay varias PAN|Se asocia al TID|Los niveles pertenecen a una teoría, no a los manuales."
    ],
    seq: [],
    cls: [
      "¿Qué nivel es?|Primaria: una PAN y una PE|Secundaria: una PAN y varias PE|Terciaria: varias PAN y varias PE"
    ] },
  { t: "Qué pruebas tiene la teoría",
    tip: "Algunos estudios encontraron reacciones distintas entre estados, y los actores no las reprodujeron. Las muestras son muy pequeñas y casi todas de personas con TID. Una diferencia en un escáner no prueba una personalidad dividida. Los niveles apenas se han puesto a prueba.",
    v: [
      "Reinders et al. (2006)=Compararon dos estados en 11 pacientes al oír su trauma",
      "Reinders et al. (2012)=Compararon a pacientes con personas que actuaban los estados",
      "Schlumpf et al. (2014)=Hallaron diferencias entre estados en reposo",
      "Estado neutro=En los estudios de imagen, el que toma distancia del relato",
      "Grupo de simuladores=Personas que actúan el cuadro para compararlo con pacientes",
      "Estudio independiente=El que hace un equipo ajeno a los autores de la teoría",
      "Muestras que se repiten=Problema de varios de estos trabajos",
      "«Probemos si te sirve»=Manera honrada de ofrecer la teoría al paciente"
    ],
    g: [
      "Reinders (2006) estudió a ___ pacientes.|11|1.100|250",
      "Los actores no lograron ___ el mismo patrón.|reproducir|entender|dibujar",
      "Faltan estudios de equipos ___.|independientes|deportivos|familiares",
      "Casi toda la investigación es sobre el nivel ___.|terciario|primario|escolar",
      "El cerebro de cualquiera cambia entre la rabia y la ___.|calma|lectura|edad"
    ],
    tf: [
      "Dos estados distintos en un escáner prueban que la personalidad está dividida.|F|El cerebro de cualquiera cambia entre estados.",
      "Se puede trabajar con la palabra «modos» si la teoría no encaja.|V",
      "Los tres niveles están bien comprobados.|F|Apenas se han puesto a prueba como tales.",
      "La mayoría de estos estudios son del propio equipo de la teoría.|V"
    ],
    q: [
      "¿Para qué sirve un grupo de simuladores?|Ver si el patrón se puede actuar|Enseñar teatro a los pacientes|Ahorrar dinero en el estudio|Si los actores no lo logran, pierde fuerza la idea del fingimiento.",
      "Una paciente dice que lo de las partes no le encaja. ¿Qué haces?|Uso sus propias palabras|La convenzo de la teoría|Le doy el alta|Se puede trabajar igual con «estados» o «momentos».",
      "¿Qué concluyó Schlesselmann en 2026?|No se puede decidir aún|Ganó el modelo del trauma|Ganó el sociocognitivo|Los estudios de imagen no zanjan el debate.",
      "¿Qué fortalecería más la teoría?|Equipos ajenos y más muestra|Más libros de sus autores|Más casos en películas|Faltan réplicas independientes."
    ],
    inc: [
      "Sobre las pruebas de la teoría|Son amplias y definitivas|Vienen de muestras pequeñas|Hay estudios con actores|Son limitadas y se repiten entre estudios."
    ],
    seq: [],
    cls: [] }
] }
);

// SAIMAP Psicología · Trastornos disociativos · Unidades 13–16
window.COURSE.units.push(
{ n: 13, t: "Identidades que se alternan", cap: 4, pir: "alta", mods: [
  { t: "Menos espectacular que en el cine",
    tip: "En la consulta, el TID suele aparecer escondido tras una depresión larga, tratamientos que no funcionan y lagunas. Los criterios piden dos o más estados de personalidad y olvidos recurrentes. Son frecuentes las intrusiones y los huecos diarios. El mayor riesgo es contra la propia persona.",
    v: [
      "Estado de personalidad=Modo propio de percibirse, sentir y actuar que se alterna con otros",
      "Intrusión disociativa=Voz, emoción o impulso que irrumpe y se siente ajeno",
      "Huecos diarios=Compras, mensajes o conversaciones que no se recuerdan",
      "Cambios de capacidad=Saber hacer algo hoy y no haber sabido ayer",
      "Foote et al. (2008)=Unieron estos trastornos a varios intentos de suicidio",
      "Depresión larga=Motivo de consulta tras el que puede ocultarse un TID",
      "Doctor Jekyll=Personaje que alimenta el tópico del «otro» asesino",
      "Hablar en plural=Forma en que algunos pacientes se refieren a sí mismos"
    ],
    g: [
      "En la consulta, lo normal es que el paciente ___ lo que le pasa.|oculte|exhiba|celebre",
      "El TID pide dos o más ___ de personalidad.|estados|años|pruebas",
      "Los olvidos deben ser recurrentes y no ___.|normales|raros|largos",
      "El mayor riesgo es contra la propia ___.|persona|familia|ciudad",
      "Los cambios puede observarlos otro o ___ el paciente.|contarlos|negarlos|fingirlos"
    ],
    tf: [
      "El TID suele reconocerse por cambios teatrales de voz y ropa.|F|Lo habitual es que la persona lo oculte.",
      "Los olvidos pueden ser de hechos cotidianos.|V",
      "Las personas con TID son un peligro para los demás.|F|Es una imagen del cine. El riesgo más documentado es la conducta suicida.",
      "Una práctica cultural aceptada no cuenta como TID.|V"
    ],
    q: [
      "Lola lleva diez años con depresión resistente y encuentra ropa que no recuerda comprar. ¿Qué exploras?|Lagunas y síntomas disociativos|Su afición por las compras|Un cambio de antidepresivo|La presentación suele ser discreta.",
      "¿Qué exige el diagnóstico además de los estados de personalidad?|Amnesia recurrente|Un trauma demostrado|Cambios de ropa|No se exige probar un trauma infantil.",
      "Un vecino teme a una mujer con TID «por si se transforma». ¿Qué le explicas?|El riesgo es sobre todo para ella|Hace bien en tener miedo|Nunca sufre ningún riesgo|Son frecuentes las autolesiones y los intentos de suicidio.",
      "«A veces siento una rabia que no es mía». ¿Qué síntoma es?|Una intrusión|Una fuga|Una absorción|Irrumpe y se vive como ajena."
    ],
    inc: [
      "Sobre el TID|Exige un trauma infantil probado|Puede incluir posesión|Causa malestar o deterioro|Ningún criterio lo pide."
    ],
    seq: [],
    cls: [] },
  { t: "Con qué se confunde",
    tip: "Puede confundirse con psicosis, trastorno límite, bipolar, epilepsia o simulación. Que las voces suenen dentro o fuera no es una regla fiable. Ayudan más el juicio de realidad, la amnesia en la vida diaria y el resto del cuadro. Varios diagnósticos pueden coexistir.",
    v: [
      "Voces dentro o fuera=Regla clásica que no resulta fiable",
      "Amnesia en la vida diaria=Dato que inclina hacia un trastorno disociativo",
      "Episodios de días o semanas=Rasgo que apunta al trastorno bipolar",
      "Crisis siempre iguales=Rasgo que apunta a la epilepsia",
      "Miedo al abandono=Rasgo típico del trastorno límite",
      "Delirios firmes=Rasgo que apunta a la psicosis",
      "Beneficio claro=Rasgo que hace pensar en simulación",
      "Coexistir=Lo que pueden hacer varios de estos diagnósticos"
    ],
    g: [
      "El lugar donde suena una voz no es una regla ___.|fiable|nueva|escrita",
      "Los cambios en minutos, ligados a lo que ocurre, no encajan con el trastorno ___.|bipolar|disociativo|límite",
      "La amnesia clara inclina hacia un trastorno ___.|disociativo|alimentario|del sueño",
      "El trastorno límite y el disociativo pueden ___.|coexistir|anularse|fundirse",
      "Un EEG alterado orienta hacia la ___.|epilepsia|simulación|absorción"
    ],
    tf: [
      "Poder dialogar con las voces es un dato útil.|V",
      "Las voces internas descartan una psicosis.|F|La localización de la voz no permite decidir.",
      "El límite y el TID comparten autolesiones y cambios de identidad.|V",
      "Un síntoma que se exhibe y da un beneficio claro orienta al TID.|F|Orienta a la simulación. En el TID los síntomas suelen ocultarse."
    ],
    q: [
      "Adrián pasa dos semanas eufórico, sin dormir, y luego se hunde un mes. ¿Qué piensas?|Trastorno bipolar|TID|Amnesia selectiva|Son episodios de semanas, con menos sueño y más energía.",
      "Una mujer con trastorno límite no recuerda tardes enteras. ¿Qué haces?|Evaluar la disociación|Dar por hecho un TID|No darle importancia|La amnesia diaria no es típica del trastorno límite.",
      "¿Qué ayuda más a distinguir las voces?|El juicio de realidad|El volumen de la voz|El idioma de la voz|También si se puede dialogar y si cambian con el tema.",
      "Un joven cree con total certeza que lo vigila la policía y habla sin orden. ¿Hacia dónde apunta?|Psicosis|TID|Despersonalización|Delirio firme y desorganización."
    ],
    inc: [
      "Sobre el diagnóstico diferencial|Una voz interna prueba un TID|Los cuadros pueden coincidir|La amnesia orienta|Las voces aparecen en varios cuadros."
    ],
    seq: [],
    cls: [
      "¿Hacia dónde apunta?|TID: lagunas diarias; cambios ligados a lo que ocurre|Bipolar: semanas de euforia; menos sueño y más energía|Epilepsia: crisis idénticas; EEG alterado"
    ] },
  { t: "Evaluar paso a paso",
    tip: "Escuchar, cribar, descartar, entrevistar y devolver. La DES y la SDQ-20 abren la puerta; el MID da un perfil amplio; la SCID-D es la entrevista que mejor separa. Una DES alta significa «seguir preguntando». El diagnóstico no se da en una sesión.",
    v: [
      "Cribado=Primer filtro para decidir a quién evaluar mejor",
      "SCID-D=Entrevista semiestructurada para diagnosticar trastornos disociativos",
      "MID=Cuestionario extenso de Dell sobre disociación patológica",
      "DES=Cuestionario de 28 preguntas con versión validada en España",
      "Icaran et al. (1996)=Validación española del cuestionario de 28 preguntas",
      "Mychailyszyn et al. (2021)=Metaanálisis favorable a la entrevista diagnóstica",
      "Escalas de validez=Parte del cuestionario de Dell que detecta respuestas extrañas",
      "Repasar en voz alta=Modo de saber qué entendió la persona en un cuestionario"
    ],
    g: [
      "La entrevista que mejor separa es la ___.|SCID-D|DES|SDQ-5",
      "Una DES alta significa seguir ___.|preguntando|medicando|esperando",
      "El MID tiene ___ preguntas.|218|28|20",
      "Un diagnóstico así no se da en una ___.|sesión|consulta médica|vida",
      "La seguridad se pregunta desde el ___ día.|primer|último|décimo"
    ],
    tf: [
      "La DES diagnostica el TID.|F|Es un cribado. El diagnóstico necesita una entrevista.",
      "La SCID-D separó muy bien a los grupos en 15 estudios.|V",
      "Conviene revisar antecedentes neurológicos.|V",
      "Basta con un cuestionario contestado en casa.|F|Hay que entrevistar y repasar las respuestas."
    ],
    q: [
      "Un paciente marca «me pasa a menudo» en la DES pensando en despistes. ¿Cómo lo detectas?|Repasando con él las respuestas|Sumando otra vez los puntos|Repitiendo la prueba en casa|Comentar ejemplos aclara qué entendió.",
      "¿Qué instrumento eliges para confirmar el diagnóstico?|La SCID-D|La SDQ-20|La CDS|Es una entrevista semiestructurada.",
      "¿Qué se hace entre el cribado y la entrevista?|Descartar causas médicas|Dar ya el diagnóstico|Trabajar los recuerdos|Sustancias, sueño y antecedentes neurológicos.",
      "Sofía pide el diagnóstico en la primera cita. ¿Qué respondes?|«Vamos a evaluarlo sin prisa»|«Sí, se ve enseguida»|«Eso no existe»|Requiere historia, instrumentos y tiempo."
    ],
    inc: [
      "Sobre la evaluación|Un cuestionario decide|La entrevista es clave|Se cuida la seguridad|Los cuestionarios abren la puerta; decide la entrevista."
    ],
    seq: [
      "De la sospecha al diagnóstico|Escuchar>Cribar>Descartar otras causas>Entrevistar>Devolver y acordar un plan"
    ],
    cls: [] },
  { t: "Lo que se sabe de la amnesia, y los casos imitados",
    tip: "Marsh vio que los pacientes decían no recordar y reconocían más que los simuladores: una amnesia más percibida que real. Otros resultados están repartidos. Hay casos imitados y mucho autodiagnóstico en redes. Descartar el TID no es echar a nadie: siempre hay algo que atender.",
    v: [
      "Transferencia de memoria=Paso de información de una identidad a otra",
      "Marsh et al. (2021)=Estudio de memoria con 19 pacientes y simuladores",
      "Amnesia percibida=La que la persona siente, aunque la información siga accesible",
      "Falso positivo=Persona a la que se atribuye un trastorno que no tiene",
      "Pietkiewicz et al. (2021)=Describieron a seis mujeres cuyo TID no se confirmó",
      "Salter et al. (2025)=Avisan del autodiagnóstico en redes sociales",
      "Autodiagnóstico=Atribuirse un trastorno sin evaluación profesional",
      "Beker et al. (2024)=Metaanálisis con resultados repartidos, corregido después"
    ],
    g: [
      "En las pruebas de ___, los pacientes de Marsh acertaban más que los simuladores.|reconocimiento|dibujo|cálculo",
      "Que la información pase de una identidad a otra no significa ___.|mentir|recordar|mejorar",
      "En redes hay casos reales, exagerados, imitados y ___.|fingidos|curados|heredados",
      "Descartar el diagnóstico no es ___ a nadie.|echar|atender|escuchar",
      "Los contenidos en redes sobre el TID suelen ser poco ___.|fiables|visibles|largos"
    ],
    tf: [
      "La amnesia entre identidades puede ser más percibida que real.|V",
      "Si una información pasa de una identidad a otra, el paciente miente.|F|Significa que puede recuperarse. Él puede sentir de verdad que no la tiene.",
      "Todos los autodiagnósticos en redes son fingidos.|F|Hay de todo. Por eso se evalúa a cada persona.",
      "El metaanálisis de Beker fue corregido y discutido.|V"
    ],
    q: [
      "Una joven llega con 20 identidades copiadas de un vídeo y mucho malestar. ¿Qué haces?|Evaluarla con cuidado|Confirmar lo que dice|Pedirle que se marche|Puede no ser un TID, y siempre hay algo que atender.",
      "¿Qué rasgo describió Pietkiewicz en los casos no confirmados?|Decepción al descartarlo|Alivio al descartarlo|Ocultación de las partes|Hablaban de sus partes con soltura.",
      "¿Por qué es buena noticia que la información pase?|Se puede recuperar|Prueba que fingía|Evita la terapia|Abre una vía para la comunicación interna.",
      "¿Cómo comunicar que no es un TID?|«No es esto, y vamos a ver qué es»|«Me has hecho perder el tiempo»|«Todo lo que cuentas es falso»|Se descarta el diagnóstico, no el sufrimiento."
    ],
    inc: [
      "Sobre la amnesia en el TID|Los estudios dan un resultado único|Hay reconocimiento sin recuerdo|La persona puede ser sincera|Los resultados están repartidos."
    ],
    seq: [],
    cls: [] }
] },
{ n: 14, t: "Metáforas para hablar de las partes", cap: 5, pir: "baja", mods: [
  { t: "Para qué sirve una metáfora",
    tip: "Una metáfora pone distancia, quita vergüenza, da opciones y mantiene unida a la persona: muchas voces, una sala. Lo primero es escuchar la imagen del paciente. Si no tiene, se ofrecen dos o tres. Siempre se pregunta en qué se parece y en qué no.",
    v: [
      "Poner distancia=Mirar la escena sin estar dentro",
      "Quitar vergüenza=Efecto de ver un problema de organización y no una tara",
      "Dar opciones=Pedir turno u orden del día en una reunión imaginada",
      "Mantener unida=Muchas voces y una sola sala",
      "Imagen del paciente=La mejor fuente para elegir una metáfora",
      "«¿En qué se parece y en qué no?»=Pregunta que evita tomar la imagen al pie de la letra",
      "Ofrecer dos o tres=Lo que se hace si la persona no trae ninguna imagen",
      "Reunión en la cabeza=Imagen que trajo Omar a su terapia"
    ],
    g: [
      "La mejor imagen suele ser la del propio ___.|paciente|manual|terapeuta",
      "Una metáfora permite mirar con ___.|distancia|miedo|prisa",
      "Una metáfora no ___ cómo funciona el cerebro.|explica|cambia|daña",
      "En la imagen de la reunión hay muchas voces y una ___.|sala|puerta|silla",
      "Si la persona no trae imagen, se ofrecen ___ o tres.|dos|veinte|cien"
    ],
    tf: [
      "Una buena imagen puede reducir la vergüenza.|V",
      "La metáfora demuestra cómo es la mente.|F|Facilita la conversación. No es una prueba.",
      "Conviene usar siempre la metáfora favorita del terapeuta.|F|Encaja mejor la que trae el paciente.",
      "Preguntar en qué no se parece ayuda a no cosificar.|V"
    ],
    q: [
      "Omar dice: «Es como una reunión donde no me dejan hablar». ¿Qué haces?|Trabajo con esa imagen|Le explico la de la casa|Le pido que la olvide|Ya ha traído la suya.",
      "Ana no encuentra ninguna imagen. ¿Qué propones?|Que elija entre dos o tres|Que use la mía y ya está|Que vuelva cuando la tenga|Se ofrecen varias y se deja elegir.",
      "¿Qué función cumple decir «hay una sola sala»?|Mantener la idea de persona|Separar más las partes|Medir la gravedad|Recuerda que todo ocurre en la misma persona.",
      "¿Qué aporta convertir el caos en «una reunión sin orden del día»?|Opciones para actuar|Un diagnóstico exacto|Una prueba del trauma|Se puede pedir turno o poner normas."
    ],
    inc: [
      "Sobre las metáforas|Son pruebas científicas|Quitan vergüenza|Ayudan a tomar distancia|Son una forma de hablar, no una demostración."
    ],
    seq: [],
    cls: [] },
  { t: "La mesa, la casa y el autobús",
    tip: "La mesa, descrita por Fraser, sirve para turnos y acuerdos. La casa, para límites y ritmo. El autobús, para conducir con ruido. La orquesta, para cooperar. Se eligen en calma, se busca un acuerdo pequeño y se sale orientándose al presente.",
    v: [
      "George Fraser=Autor de la técnica de la mesa disociativa",
      "Mesa disociativa=Técnica en la que las partes se reúnen en un lugar imaginado y seguro",
      "La casa=Imagen útil para hablar de límites y ritmo",
      "El autobús=Imagen útil para conducir aunque griten los pasajeros",
      "La orquesta=Imagen útil para hablar de cooperación",
      "Acuerdo pequeño=«Esta semana nadie decide nada importante de madrugada»",
      "Terapia de aceptación y compromiso=Enfoque del que procede la imagen de los pasajeros",
      "Sótano=Lugar al que no conviene bajar demasiado pronto"
    ],
    g: [
      "En la mesa, nadie está ___ a venir.|obligado|invitado|sentado",
      "En el autobús, la clave es no soltar el ___.|volante|freno|billete",
      "La casa ayuda a hablar de ___ y ritmo.|límites|dinero|recetas",
      "Al salir de la imagen hay que orientarse al ___.|presente|pasado|norte",
      "La orquesta representa la ___.|cooperación|obediencia|soledad"
    ],
    tf: [
      "En el autobús hay que bajar a los pasajeros molestos.|F|Se trata de seguir conduciendo aunque griten.",
      "La persona preside la mesa.|V",
      "Estas imágenes se eligen en plena crisis.|F|Se eligen y ensayan en calma.",
      "Las partes que dan miedo también tienen silla.|V"
    ],
    q: [
      "Una voz crítica acompaña a Nora cuando busca trabajo. ¿Qué imagen ayuda?|El autobús|El sótano|La balanza|Puede conducir hacia donde quiere aunque haya ruido.",
      "«Hoy nos asomamos a la puerta y no entramos». ¿Qué imagen es?|La casa|La mesa|La orquesta|Sirve para dosificar.",
      "En la mesa, una parte no quiere hablar. ¿Qué haces?|Respetar que no hable|Obligarla por turnos|Echarla de la reunión|Forzar es justo lo que hay que evitar.",
      "¿Cuál es un buen acuerdo para empezar?|Uno pequeño y concreto|Uno definitivo y total|Uno secreto con una parte|Lo pequeño se puede cumplir y da confianza."
    ],
    inc: [
      "Sobre estas imágenes|Sirven igual para todo el mundo|La mesa la describió Fraser|Hay que salir orientado|Cada persona necesita la suya."
    ],
    seq: [
      "Usar una imagen en sesión|Elegirla en calma>Describirla y ver que es segura>Preguntar quién está>Buscar un acuerdo pequeño>Volver al presente"
    ],
    cls: [] },
  { t: "Sistemas de familia interna y PARCUVE",
    tip: "Schwartz distingue exiliados, protectores y el Self. Hay estudios iniciales: 17 adultos sin grupo de control y un ensayo en línea con mejoras parecidas en ambos grupos. PARCUVE, de Hernández Pacheco, une apego, emociones y partes; no se localizaron ensayos del modelo completo.",
    v: [
      "Richard Schwartz=Creador de los sistemas de familia interna",
      "Exiliados=Partes que guardan el dolor, el miedo o la vergüenza",
      "Protectores preventivos=Partes que controlan, exigen o complacen para que nada salga",
      "Protectores de emergencia=Partes que cortan el dolor como sea, aunque dañen",
      "El Self=Capacidad de mirar lo que pasa con calma y curiosidad",
      "Manuel Hernández Pacheco=Psicólogo español autor de PARCUVE",
      "PARCUVE=Modelo que une apego, emociones difíciles y trabajo con partes",
      "Joss et al. (2026)=Ensayo de un grupo en línea sin diferencias en síntomas de TEPT"
    ],
    g: [
      "Los ___ guardan el dolor.|exiliados|protectores|terapeutas",
      "Un atracón para no sentir sería obra de un protector de ___.|emergencia|prevención|guardia",
      "PARCUVE habla de miedo, rabia, culpa y ___.|vergüenza|sueño|orgullo",
      "El estudio de Hodgdon contó con ___ adultos.|17|1.700|85",
      "Los dos modelos preguntan qué intenta ___ cada parte.|evitar|comprar|ganar"
    ],
    tf: [
      "Para Schwartz, todo el mundo tiene partes.|V",
      "El estudio de Hodgdon tenía grupo de control.|F|Era un estudio piloto sin grupo de control.",
      "En el ensayo de Joss, el grupo basado en el modelo gustó más.|V",
      "PARCUVE cuenta con varios ensayos del modelo completo.|F|Al preparar el temario no se localizó ninguno."
    ],
    q: [
      "Irene trabaja sin parar para no pensar en su infancia. ¿Qué parte es, según Schwartz?|Un protector preventivo|Un exiliado|El Self|Controla y exige para que el dolor no salga.",
      "Tras una llamada de su madre, Luis bebe hasta dormirse. ¿Qué parte actúa?|Un protector de emergencia|Un protector preventivo|Un exiliado|Apaga el dolor como sea.",
      "¿Qué se puede decir de la eficacia de estos modelos en el TID?|Faltan estudios|Está demostrada|Se ha descartado|Los trabajos no son con trastornos disociativos graves.",
      "En PARCUVE, ¿de dónde vienen las emociones difíciles?|De rupturas en el apego|De una lesión cerebral|De la falta de ejercicio|Los síntomas serían intentos de manejarlas."
    ],
    inc: [
      "Sobre estos modelos|Curan el TID según los ensayos|IFS lo creó Schwartz|PARCUVE es español|No hay ensayos que lo demuestren."
    ],
    seq: [],
    cls: [
      "¿Qué parte es?|Exiliado: la que llora sola; la que siente vergüenza|Protector preventivo: la perfeccionista; la que complace|Protector de emergencia: la que se corta; la que bebe"
    ] },
  { t: "Cuando la metáfora se come a la persona",
    tip: "Hay señales de alarma: partes nuevas cada semana, «no fui yo», una parte favorita del terapeuta, aislarse con «las suyas» o buscar a la fuerza una parte. La persona responde de lo que hace. No hay que inventar partes donde no las hay.",
    v: [
      "Cosificar=Tratar una metáfora como si fuera algo real",
      "Responsabilidad=La persona responde de lo que hace, esté en el estado que esté",
      "Parte favorita=Error del terapeuta que divide más",
      "Partes nuevas cada semana=Señal para interesarse por su vida, no por el reparto",
      "Aislarse con «las suyas»=Señal para volver a las relaciones y al día a día",
      "Buscar una parte a la fuerza=Conducta del terapeuta que equivale a sugerir",
      "«Una parte de ti lo hizo»=Frase que comprende sin quitar responsabilidad",
      "«Estoy hecho un lío»=Manera de hablar válida para quien no siente partes"
    ],
    g: [
      "Buscar a la fuerza una parte es ___.|sugerir|curar|evaluar",
      "Hay que hablar siempre a la persona ___.|completa|ausente|enfadada",
      "La persona ___ de lo que hace, en cualquier estado.|responde|huye|duda",
      "Hablar de partes a quien no las siente puede ___.|confundir|aliviar|dormir",
      "A la parte crítica se le busca una forma menos ___ de proteger.|dañina|amable|útil"
    ],
    tf: [
      "Pedir responsabilidad es un reproche que hay que evitar.|F|Es tratar a la persona como adulta.",
      "El terapeuta puede tener una parte preferida sin consecuencias.|F|Divide más. Se habla a la persona completa.",
      "Mucha gente trabaja bien sin hablar de partes.|V",
      "La parte crítica suele proteger de algo.|V"
    ],
    q: [
      "Un paciente insulta a su pareja y dice: «Fue la otra». ¿Qué respondes?|«¿Cómo lo reparas tú?»|«Entonces no pasa nada»|«Mientes y lo sabes»|Se comprende el estado y se mantiene la responsabilidad.",
      "Cada semana Eva trae tres partes nuevas con nombre y dibujo. ¿Qué haces?|Le pregunto por su semana|Le pido que traiga más|Las apunto en un mapa enorme|Interesa su vida, no el reparto.",
      "«Falta una parte agresora, tiene que estar». ¿Qué hace mal ese terapeuta?|Está sugiriendo|Está descansando|Está evaluando bien|Busca lo que espera encontrar.",
      "¿Qué hacer con la voz que insulta?|Averiguar qué protege|Declararle la guerra|Fingir que no existe|Atacarla suele hacerla más fuerte."
    ],
    inc: [
      "Sobre los riesgos|Cuantas más partes, mejor va la terapia|Cosificar divide|Aislarse es mala señal|El número de partes no indica avance."
    ],
    seq: [],
    cls: [] }
] },
{ n: 15, t: "Tratar por fases, y otras maneras", cap: 5, pir: "media", mods: [
  { t: "Primero, suelo firme",
    tip: "La guía de la ISSTD (2011) propone tres fases: seguridad, recuerdos y vida. En la primera se cuidan el peligro actual, el riesgo, el cuerpo, las habilidades y la relación. No es una sala de espera: algunas personas mejoran tanto que deciden parar. El camino va y vuelve.",
    v: [
      "Tratamiento por fases=Seguridad, trabajo con los recuerdos y vuelta a la vida",
      "ISSTD=Sociedad que publicó en 2011 la guía más usada para el TID",
      "Estabilización=Conjunto de medidas para estar a salvo y manejar los síntomas",
      "Peligro actual=Lo primero que hay que preguntar, como seguir viendo al agresor",
      "Terapeuta previsible=El que mantiene horarios y límites claros",
      "Judith Herman=Autora que popularizó la idea de las tres etapas",
      "Dormir y comer=Parte del cuidado del cuerpo al principio",
      "Ir y volver=Movimiento normal entre las etapas del tratamiento"
    ],
    g: [
      "La primera fase busca ___.|seguridad|recuerdos|olvido",
      "La guía de la ISSTD es de ___.|2011|1889|2026",
      "Sin protección frente al peligro ___, no hay terapia que valga.|actual|pasado|imaginado",
      "La estabilización no es una sala de ___.|espera|juegos|ensayo",
      "Tras un recuerdo duro se vuelve a la ___.|seguridad|infancia|evaluación"
    ],
    tf: [
      "Algunas personas deciden parar tras la primera fase, y es legítimo.|V",
      "Las fases se recorren una sola vez y en línea recta.|F|Se avanza y se vuelve según haga falta.",
      "Conviene prometer disponibilidad total para dar confianza.|F|Ayuda más un terapeuta previsible que promete solo lo que puede cumplir.",
      "Cuidar el sueño y la comida forma parte del tratamiento.|V"
    ],
    q: [
      "Gema vive con su agresor y pide trabajar un recuerdo. ¿Qué va antes?|Su protección hoy|El recuerdo más duro|La fusión de partes|Sin seguridad actual no se avanza.",
      "Tras una sesión dura, Pablo vuelve a autolesionarse. ¿Qué haces?|Regresar a la seguridad|Insistir en el recuerdo|Terminar la terapia|Las fases van y vuelven.",
      "¿Qué define a un terapeuta previsible?|Horarios y límites claros|Mensajes a cualquier hora|Regalos por cada avance|La estabilidad construye confianza.",
      "Marina está mucho mejor tras la primera fase y quiere parar. ¿Qué piensas?|Es una decisión legítima|Está huyendo seguro|Hay que obligarla a seguir|No todo el mundo necesita las tres etapas."
    ],
    inc: [
      "Sobre la primera fase|Sirve para rellenar tiempo|Incluye un plan de riesgo|Cuida el cuerpo|Es tratamiento en sí misma."
    ],
    seq: [
      "Las tres fases clásicas|Seguridad y estabilidad>Trabajo con los recuerdos>Vuelta a la vida"
    ],
    cls: [] },
  { t: "Que las partes se conozcan",
    tip: "El trabajo busca que las partes se noten, se hablen y cooperen. Ayuda preguntar qué les preocupa y si saben en qué año están. Se habla a través de la persona, con el mismo respeto para todas y sin pactos secretos. La meta puede ser la fusión o una cooperación estable.",
    v: [
      "Fusión=Unión de las partes en una sola identidad",
      "Cooperación interna=Acuerdos estables entre estados distintos",
      "«¿Sabe en qué año estamos?»=Pregunta para una parte fijada en el trauma",
      "Mostrar las manos adultas=Forma de orientar a una parte al presente",
      "Hablar a través=Dirigirse a la persona en lugar de llamar a cada parte",
      "Pacto secreto=Trato con una parte a espaldas de la persona, que se evita",
      "Mismo respeto=Trato que merece también la parte que insulta",
      "El paciente=Quien decide la meta final del trabajo"
    ],
    g: [
      "Primero que se noten, luego que se hablen y después que ___.|cooperen|compitan|callen",
      "No hay que hacer pactos ___ con una parte.|secretos|claros|pequeños",
      "La meta final la decide el ___.|paciente|juez|terapeuta",
      "Una parte puede no «saber» en qué ___ está.|año|idioma|deporte",
      "Conviene hablar a la persona y a través de ___.|ella|cartas|otros"
    ],
    tf: [
      "Una cooperación estable es una meta válida.|V",
      "La única meta aceptable es la fusión completa.|F|Muchas personas prefieren cooperar y viven bien así.",
      "Hay que pedir a la parte crítica que desaparezca.|F|Se la trata con respeto y se averigua su función.",
      "Enseñar el DNI puede ayudar a orientar a una parte.|V"
    ],
    q: [
      "Una parte cree que sigue en 1995. ¿Qué ayuda?|Mostrarle señales de hoy|Seguirle la corriente|Pedirle que se vaya|Es un anclaje hecho desde dentro.",
      "Una parte pide: «No se lo cuentes a ella». ¿Qué haces?|No acepto el secreto|Lo guardo para siempre|Lo uso como prueba|Un pacto así aumenta la división.",
      "¿Cuál es una buena pregunta?|«¿Qué le preocupa si seguimos?»|«¿Cómo la eliminamos?»|«¿Cuál es la más mala?»|Busca la función de la parte.",
      "Dos personas eligen metas distintas, fusión y cooperación. ¿Qué piensas?|Ambas son válidas|Solo vale la fusión|Solo vale cooperar|Lo decide cada paciente."
    ],
    inc: [
      "Sobre el trabajo con partes|Se eligen las buenas y se callan las malas|Se busca cooperación|Se evita el secreto|Todas merecen el mismo respeto."
    ],
    seq: [
      "El trabajo con las partes|Que se noten>Que se hablen>Que cooperen"
    ],
    cls: [] },
  { t: "Los recuerdos: cuándo y cuánto",
    tip: "Unos piden preparación amplia; De Jongh no halló pruebas rigurosas de que la fase previa sea imprescindible en el TEPT complejo. En el TEPT, la disociación no predijo un peor resultado. Esos estudios casi no incluyen TID: en ellos, dosis pequeñas y anclaje antes y después.",
    v: [
      "De Jongh et al. (2016)=Cuestionaron que la fase previa sea imprescindible",
      "Hoeboer et al. (2020)=Reunieron 21 ensayos con 1.714 pacientes con TEPT",
      "Zoet et al. (2018)=Tratamiento intensivo con mejoría parecida en el subtipo disociativo",
      "Dosis pequeñas=Trabajar un fragmento y no toda la historia",
      "Final reservado=Parte de la sesión dedicada a volver al presente",
      "Retrasar sin motivo=Riesgo de esperar demasiado a tratar lo que se puede tratar",
      "Desbordamiento=Riesgo que temen quienes piden ir despacio",
      "Generalizar al TID=Paso arriesgado, porque casi no aparece en esos ensayos"
    ],
    g: [
      "En Hoeboer, la disociación ___ se relacionó con el resultado.|no|siempre|siempre más",
      "En el TID conviene trabajar a dosis ___.|pequeñas|altas|únicas",
      "El final de la sesión se reserva para ___ al presente.|volver|cobrar|llamar",
      "Negar un tratamiento que funciona también es un ___.|riesgo|derecho|alivio",
      "Los ensayos de TEPT casi no incluyen personas con ___.|TID|miedo|trabajo"
    ],
    tf: [
      "Disociar no es motivo para negar una terapia centrada en el trauma a alguien con TEPT.|V",
      "Está demostrado que hacen falta años de estabilización.|F|De Jongh no halló estudios rigurosos que lo apoyen en el TEPT complejo.",
      "Los datos del TEPT valen sin más para el TID.|F|Esos ensayos casi no incluyen personas con TID.",
      "En el estudio de Zoet, el subtipo disociativo mejoró de forma parecida.|V"
    ],
    q: [
      "Un centro rechaza a Saúl, con TEPT, «porque disocia». ¿Qué objetas?|Los datos no lo justifican|Hacen bien en rechazarlo|Debe esperar cinco años|La disociación previa no predijo un peor resultado.",
      "Con una paciente con TID, ¿cómo abordas el recuerdo?|Un fragmento cada vez|Toda la historia seguida|Nunca, en ningún caso|Anclaje antes y después, y tiempo para volver.",
      "¿Qué discuten las dos posturas?|Cuánta preparación hace falta|Si el trauma existe|Si hay que medicar siempre|Unas temen el desbordamiento; otras, el retraso.",
      "Faltan diez minutos para acabar y surge una escena nueva. ¿Qué haces?|Anotarla y volver al presente|Entrar en ella a fondo|Alargar la sesión dos horas|El final se reserva para recuperar suelo."
    ],
    inc: [
      "Sobre trabajar los recuerdos|Quien disocia nunca puede hacerlo|Conviene dosificar|Hay debate sobre los tiempos|En el TEPT, disociar no lo impide."
    ],
    seq: [],
    cls: [] },
  { t: "Qué se ha probado",
    tip: "Hay poca investigación de calidad. Finding Solid Ground superó a la espera con 291 pacientes. El grupo noruego no añadió ventaja inmediata. La terapia de esquemas tuvo buenos indicios en diez casos. Griffiths ve mejoras en todos los tratamientos y faltan ensayos. No hay fármaco específico.",
    v: [
      "Finding Solid Ground=Programa en línea que acompaña a la terapia en la primera fase",
      "Lista de espera=Grupo de comparación que recibe el tratamiento más tarde",
      "Bækkelund et al. (2022)=Ensayo con 59 pacientes sobre un grupo de estabilización",
      "Terapia de esquemas=Enfoque que trabaja con modos y se ha adaptado al TID",
      "Serie de casos=Estudio de unas pocas personas que se comparan consigo mismas",
      "Griffiths et al. (2025)=Revisión de 19 estudios con mejoras en todos los tratamientos",
      "Ganslev et al. (2020)=Revisión Cochrane que no pudo sacar conclusiones",
      "Roepke et al. (2026)=Defienden usar terapias ya probadas en otros cuadros"
    ],
    g: [
      "Finding Solid Ground se comparó con una lista de ___.|espera|precios|fármacos",
      "El grupo de estabilización noruego no añadió ventaja ___.|inmediata|negativa|escrita",
      "En la serie de Huntjens, ___ de diez dejaron de cumplir el diagnóstico.|seis|diez|ninguno",
      "No hay ___ indicados para la disociación.|fármacos|terapeutas|cuestionarios",
      "La revisión Cochrane no pudo sacar ___.|conclusiones|fotografías|copias"
    ],
    tf: [
      "El ensayo de Brand (2025) incluyó a 291 pacientes.|V",
      "Una serie de diez casos demuestra la eficacia.|F|Da indicios. Hacen falta ensayos grandes.",
      "Hay acuerdo total sobre qué tratamiento usar.|F|Roepke et al. proponen usar terapias de otros cuadros; otros ven un campo que avanza.",
      "La medicación se usa para lo que acompaña, como la depresión.|V"
    ],
    q: [
      "¿Qué estudio ofrece la prueba más fuerte?|Un ensayo aleatorizado|Una serie de casos|Un caso único|El azar reparte las diferencias entre los grupos.",
      "Un titular dice: «La terapia X cura el TID», con un solo paciente. ¿Qué piensas?|Es un indicio muy débil|Es una prueba definitiva|Es imposible que mejorara|Un caso no permite generalizar.",
      "¿En qué fase se centra Finding Solid Ground?|En la seguridad|En los recuerdos|En la fusión|Combina psicoeducación en línea y terapia habitual.",
      "¿Cómo explicas a un paciente el estado de la investigación?|«Hay avances y quedan dudas»|«Todo está ya demostrado»|«Nada sirve para esto»|Es honesto y mantiene la esperanza."
    ],
    inc: [
      "Sobre las pruebas|La revisión Cochrane confirmó la eficacia|Faltan ensayos grandes|Hay estudios prometedores|No pudo concluir nada sobre beneficios ni daños."
    ],
    seq: [],
    cls: [
      "¿Qué diseño es?|Ensayo aleatorizado: Finding Solid Ground; grupo noruego|Serie de casos: terapia de esquemas en diez pacientes|Caso único: tratamiento intensivo de van Minnen"
    ] }
] },
{ n: 16, t: "Un plan de principio a fin", cap: 5, pir: "media", mods: [
  { t: "Carmen, paso a paso",
    tip: "El caso de Carmen ordena el trabajo: entender, suelo firme, abrir despachos, recuerdos y vida. Tarda veinte meses, y esos plazos no son una norma. Se avanza cuando hay suelo y se vuelve cuando falta. La medida del éxito es que ella está presente en su vida.",
    v: [
      "Zumbido en los oídos=Señal previa que Carmen aprendió a detectar",
      "La oficina=Imagen que eligió Carmen para sus partes",
      "«La niña que se encoge»=Parte que aparece al abrir los despachos",
      "Retomar el coro=Parte de la vuelta a la vida",
      "«No digas nada»=Frase de una voz a la que se pregunta de qué protege",
      "Avanzar si hay suelo=Regla que guía las decisiones del caso",
      "Especificado=Tipo de trastorno disociativo que se diagnosticó a Carmen",
      "«Ahora estoy»=Frase con la que Carmen resume su cambio"
    ],
    g: [
      "Se avanza cuando hay suelo y se ___ cuando falta.|vuelve|corre|firma",
      "Los plazos de Carmen no son una ___.|norma|mentira|sorpresa",
      "Lo primero fue ___ lo que pasaba.|entender|borrar|medicar",
      "Dos sesiones se dedicaron solo a recuperar ___.|suelo|dinero|fotos",
      "Al final, Carmen ___ el coro.|retoma|prohíbe|vende"
    ],
    tf: [
      "El médico descartó una causa digestiva.|V",
      "Carmen trabajó los recuerdos en el primer mes.|F|Antes hubo evaluación, seguridad y trabajo con las partes.",
      "Todas las personas necesitan veinte meses.|F|Son los plazos de este caso ficticio, no una regla.",
      "Decidir qué relación quiere con sus padres forma parte de la última etapa.|V"
    ],
    q: [
      "Carmen nota el zumbido en una reunión. ¿Para qué le sirve saberlo?|Para anclarse a tiempo|Para irse del trabajo|Para recordar el trauma|Es su señal previa.",
      "Carmen mira a la niña primero con rabia y luego con pena. ¿Qué indica?|Baja la fobia entre partes|Aumenta la división|Ha perdido el juicio|Las partes empiezan a conocerse.",
      "¿Cuándo conviene volver atrás?|Si pasa la semana desbordada|Si recuerda un detalle|Si llora durante la sesión|Es la señal de que falta suelo.",
      "¿Qué muestra que el trabajo va bien?|Está presente en su vida|Ya nunca se pone triste|Recuerda cada detalle|No se trata solo de bajar puntuaciones."
    ],
    inc: [
      "Sobre el caso de Carmen|Empezó por el recuerdo más duro|Eligió su propia imagen|Hubo avances y pausas|Empezó por entender y ganar seguridad."
    ],
    seq: [
      "El plan de Carmen|Entender>Suelo firme>Abrir despachos>Recuerdos>Vida"
    ],
    cls: [] },
  { t: "Suicidio y autolesiones",
    tip: "El riesgo es alto: en Foote, la OR fue de 15,09, con un intervalo muy amplio. Se pregunta de forma directa y también por las partes. El plan de seguridad incluye señales, recursos, personas, medios y teléfonos: 024 y 112. La autolesión suele tener una función.",
    v: [
      "Plan de seguridad=Documento acordado con señales, recursos, personas y teléfonos",
      "024=Teléfono español de atención a la conducta suicida",
      "112=Teléfono de emergencias",
      "OR 15,09=Asociación con varios intentos de suicidio en el estudio de Foote",
      "Intervalo amplio=Señal de que la cifra exacta es poco precisa",
      "Función de la autolesión=Para qué sirve a la persona, como cortar una emoción",
      "Medios fuera de alcance=Paso del plan sobre fármacos y objetos cortantes",
      "«¿Alguna parte de ti quiere morir?»=Pregunta específica cuando hay disociación"
    ],
    g: [
      "El teléfono de atención a la conducta suicida es el ___.|024|016|010",
      "Preguntar por el suicidio no ___ el riesgo.|aumenta|mide|explica",
      "El acuerdo debe alcanzar a todas las ___.|partes|citas|familias",
      "La autolesión suele tener una ___.|función|edad|receta",
      "El «contrato de no suicidio» no tiene pruebas de ___.|eficacia|uso|autoría"
    ],
    tf: [
      "Un paciente puede decir «yo no» mientras otra parte sí quiere morir.|V",
      "Conviene no nombrar el suicidio para no dar ideas.|F|Preguntar con calma no aumenta el riesgo y permite actuar.",
      "El plan de seguridad se escribe con la persona.|V",
      "La OR de 15,09 es una cifra muy precisa.|F|El intervalo va de 2,67 a 85,32."
    ],
    q: [
      "Teo dice: «Yo no quiero morir». Tiene partes muy hostiles. ¿Qué añades?|Pregunto por las demás partes|Cierro ya el tema|Le pido que lo jure|Puede haber estados con otra intención.",
      "Una paciente se corta «para volver a notar algo». ¿Qué haces?|Busco otra forma de sentir|Le muestro mi horror|Le quito importancia|Entender la función ayuda a encontrar alternativas.",
      "¿Qué incluye un plan de seguridad?|Señales, personas y teléfonos|Una promesa firmada y nada más|Un castigo si hay recaída|También recursos propios y medios fuera de su alcance.",
      "Un paciente llama: se ha tomado muchas pastillas. ¿Qué haces?|Activar el 112|Citarlo mañana|Repasar su plan con calma|Es una emergencia médica."
    ],
    inc: [
      "Sobre el riesgo suicida|Hablar del tema lo provoca|Hay que preguntar directamente|El plan se acuerda|Preguntar no induce la conducta."
    ],
    seq: [
      "Un plan de seguridad|Reconocer las señales>Usar recursos propios>Acudir a lugares o personas>Pedir ayuda profesional>Llamar al 024 o al 112"
    ],
    cls: [] },
  { t: "Errores frecuentes",
    tip: "Entrar en los recuerdos demasiado pronto o estabilizar durante años. Fascinarse con las partes. Confirmar recuerdos dudosos. Estar disponible a todas horas. Tomar la calma por mejoría. Olvidar el cuerpo. El más común quizá sea el de los límites, y nace de la buena intención.",
    v: [
      "Límite terapéutico=Acuerdo claro sobre horarios, contacto y funciones",
      "Recuerdos en la segunda semana=Error por ir demasiado deprisa",
      "Años estabilizando por miedo=Error por ir demasiado despacio",
      "Fascinarse=Interesarse por las partes más que por la persona",
      "Calma aparente=Posible desconexión que se confunde con mejoría",
      "Mensajes de madrugada=Ejemplo de límite que se pierde con buena intención",
      "Revisar cada pocos meses=Manera de no quedarse parado en la primera fase",
      "Olvidar el cuerpo=Error que se evita coordinándose con medicina"
    ],
    g: [
      "El error más frecuente quizá sea el de los ___.|límites|horarios médicos|informes",
      "La calma puede ser ___ y no mejoría.|desconexión|alegría|madurez",
      "Hay que interesarse por la persona y su ___.|semana|dinero|horóscopo",
      "Un límite amable y ___ ayuda más que una disponibilidad sin fin.|estable|secreto|variable",
      "Ante un recuerdo dudoso se ___ sin dictar qué ocurrió.|acoge|castiga|celebra"
    ],
    tf: [
      "Estar siempre disponible puede acabar dañando la relación.|V",
      "Cuanto más tiempo de estabilización, mejor.|F|Conviene revisar cada pocos meses si se puede avanzar.",
      "Una paciente que ya no siente nada está curada.|F|Puede estar desconectada. Hay que comprobarlo.",
      "Muchos errores nacen de una buena intención.|V"
    ],
    q: [
      "Una terapeuta contesta mensajes a las tres de la mañana. ¿Qué es mejor?|Acordar un plan para crisis|Contestar más deprisa|Bloquear al paciente|Un límite estable cuida a los dos.",
      "Un colega disfruta contando las partes de su paciente. ¿Qué señalas?|Se está fascinando|Está evaluando muy bien|Está cuidando sus límites|Lo que se exhibe y fascina suele crecer.",
      "Tras cuatro años «preparando», nadie ha revisado el plan. ¿Qué toca?|Ver si ya se puede avanzar|Seguir otros cuatro años|Entrar en todo mañana|Retrasar sin motivo también es un error.",
      "Hugo llega muy tranquilo tras una semana terrible. ¿Qué compruebas?|Si siente o está desconectado|Si merece ya el alta|Si ha mentido siempre|La calma puede ser apagón."
    ],
    inc: [
      "Sobre los errores|Dar seguridad exige no tener límites|Ir deprisa es un error|Ir muy lento también|Los límites claros dan seguridad."
    ],
    seq: [],
    cls: [
      "¿Error o acierto?|Error: confirmar un recuerdo dudoso; trabajar sin límites|Acierto: revisar el plan; coordinarse con medicina"
    ] },
  { t: "Nadie trabaja solo en esto",
    tip: "El trabajo desgasta: el terapeuta puede sentirse salvador, perseguidor o inútil, y también desconectarse. Ayudan la supervisión, un número limitado de casos graves, la formación, la red y una vida propia. Si no se tiene formación, derivar es cuidar. El objetivo es que la persona esté.",
    v: [
      "Supervisión=Revisión periódica de los casos con otro profesional",
      "Desgaste profesional=Agotamiento de quien atiende sufrimiento de forma continuada",
      "Trabajo en red=Coordinación con medicina, servicios sociales y otros recursos",
      "Derivar=Enviar a otro profesional cuando falta formación",
      "Sentirse salvador=Señal interna que conviene llevar a supervisión",
      "No recordar la sesión=Señal de que el propio terapeuta se desconecta",
      "Cuenco reparado con oro=Imagen de grietas visibles en una pieza que vuelve a servir",
      "Permiso del paciente=Condición para compartir información, salvo riesgo grave"
    ],
    g: [
      "Si no se tiene formación, ___ es cuidar.|derivar|insistir|improvisar",
      "Conviene limitar el número de casos ___ a la vez.|graves|leves|nuevos",
      "El terapeuta también puede ___.|desconectarse|curarse solo|recetar",
      "Nadie necesita ___ para valer más.|romperse|formarse|descansar",
      "Se comparte información con permiso, salvo ___ grave.|riesgo|retraso|enfado"
    ],
    tf: [
      "Sentirse inútil a veces es una señal, no un fallo moral.|V",
      "La supervisión es solo para principiantes.|F|Es parte del tratamiento, sobre todo en casos de TID.",
      "El trauma hace a la gente más valiosa.|F|Nadie necesita romperse para valer más.",
      "La vida propia fuera de la consulta protege.|V"
    ],
    q: [
      "Un psicólogo sin formación recibe un posible TID. ¿Qué es responsable?|Derivar o supervisarse|Probar lo que vio en vídeo|Ocultar que no sabe|Reconocer el límite protege al paciente.",
      "Te sorprendes mirando el reloj y sin recordar media sesión. ¿Qué haces?|Llevarlo a supervisión|Ignorarlo sin más|Culpar al paciente|Es una señal de desgaste o de desconexión propia.",
      "¿Quién puede formar parte de la red?|Primaria y servicios sociales|Solo el terapeuta|Los seguidores en redes|La coordinación reparte el cuidado.",
      "¿Qué límite tiene la imagen del cuenco dorado?|Romperse no da más valor|El oro es muy caro|El cuenco no es japonés|Es una imagen bonita que no debe idealizar el daño."
    ],
    inc: [
      "Sobre cuidarse|Pedir ayuda es mala práctica|La red protege|La supervisión es tratamiento|Pedir ayuda es parte del buen trabajo."
    ],
    seq: [],
    cls: [] }
] }
);

SP.register(window.COURSE);
})({});
