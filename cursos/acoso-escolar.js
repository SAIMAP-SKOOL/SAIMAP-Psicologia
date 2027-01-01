(function(window){
// SAIMAP Psicología · Acoso escolar y ciberacoso
// Contenido alineado con el temario SAIMAP «Acoso escolar y ciberacoso: entender, detectar y actuar» (v1.0, enero de 2027).
// Curso de la ruta de especialización en trauma (no es una asignatura del grado). Solo educativo: no sustituye al protocolo de un centro ni a la atención psicológica.
window.COURSE = {
  id: "acoso-escolar",
  title: "Acoso escolar y ciberacoso: entender, detectar y actuar",
  short: "Acoso escolar y ciberacoso",
  area: "Trauma e intervención especializada",
  rutas: { grado: null, pir: null },
  temario: "Acoso-Escolar-y-Ciberacoso_SAIMAP.pdf",
  capitulos: [
    { n: 1, t: "Entender el acoso", from: 1, to: 3 },
    { n: 2, t: "Quién participa y por qué", from: 4, to: 6 },
    { n: 3, t: "Huellas y señales", from: 7, to: 9 },
    { n: 4, t: "Prevenir y actuar", from: 10, to: 12 },
    { n: 5, t: "Pantallas, confianza y relatos", from: 13, to: 16 }
  ],
  units: []
};

// SAIMAP Psicología · Acoso escolar y ciberacoso · Unidades 01–04
window.COURSE.units.push(
{ n: 1, t: "Qué es acoso y qué no lo es", cap: 1, pir: "media", mods: [
  { t: "Tres rasgos y una relación sin salida",
    tip: "El acoso escolar reúne tres rasgos clásicos: daño buscado, repetición y desequilibrio de poder. Describe una relación, no una lista de actos. El poder no es solo fuerza: cuentan el número, las risas del grupo y la posición social. La víctima puede no usar la palabra acoso.",
    v: [
      "Dan Olweus=Psicólogo pionero que empezó a estudiar el tema en los países nórdicos en los setenta",
      "Bullying=Término inglés que se usa como sinónimo de acoso escolar",
      "Daño buscado=Rasgo por el que quien hiere lo sabe o sigue cuando ya lo sabe",
      "Repetición=Rasgo que convierte un mal día en una serie y crea temor a lo que vendrá",
      "Desequilibrio de poder=Ventaja física, social o de número que impide defenderse",
      "«Se pasan conmigo»=Frase habitual de un niño que no llama acoso a lo que vive",
      "Las risas del grupo=Fuente de poder que no se mide en centímetros",
      "Una relación=Lo que describen los tres rasgos juntos, más que una lista de actos"
    ],
    g: [
      "Según Olweus, un alumno sufre acoso cuando está expuesto de forma ___ a acciones negativas y le cuesta defenderse.|repetida|ocasional|accidental",
      "El rasgo que se explora con «¿podría pararlo si quisiera?» es el desequilibrio de ___.|poder|edad|carácter",
      "La repetición daña también por el ___ a lo que pasará mañana.|temor|interés|derecho",
      "«Era de broma» no borra el ___ que ha recibido el otro.|daño|premio|aviso",
      "En el ejemplo de Nico, el tutor mira la fuerza y no ve el ___ de compañeros.|número|nombre|curso"
    ],
    tf: [
      "Si la víctima es más alta que quien la acosa, no puede haber desequilibrio de poder.|F|El poder también viene del número, del apoyo del grupo o de la posición social.",
      "Un mismo empujón puede ser juego, pelea o acoso según la relación entre las dos personas.|V",
      "Para hablar de daño buscado hace falta demostrar que la agresión estaba planeada.|F|Basta con que quien hiere lo sepa o continúe cuando ya ve el daño.",
      "Muchos niños describen los hechos sin usar la palabra acoso.|V"
    ],
    q: [
      "Tres compañeros imitan cada día a Nico, que les saca una cabeza, y la clase se ríe. ¿Dónde está el desequilibrio?|En el número y el apoyo del grupo|No hay, porque Nico es más alto|En que Nico no sabe pegar|El poder no es solo físico. Son varios, tienen público y Nico ha dejado de participar.",
      "¿Qué explica buena parte del daño de la repetición?|Que se espera lo que va a pasar|Que los golpes son más fuertes|Que los adultos se acostumbran|El temor ocupa el recreo, el autobús y la noche del domingo.",
      "Lola dice «no me junto con nadie, se pasan conmigo». ¿Cómo interpretarlo?|Como hechos que hay que explorar|Como prueba de que no es acoso|Como un rasgo de su carácter|La palabra la pone el adulto. Los hechos los cuenta la niña.",
      "¿Qué pregunta explora mejor el desequilibrio de poder?|¿Podría pararlo si quisiera?|¿Cuántas veces ha pasado?|¿Le han dejado marcas?|Si la otra persona no puede frenarlo, hay asimetría, con o sin marcas."
    ],
    inc: [
      "Sobre los rasgos clásicos|Exigen que haya golpes|Incluyen la repetición|Describen una relación|El acoso puede ser verbal, social o material, sin ningún golpe."
    ],
    seq: [],
    cls: [
      "¿Qué rasgo muestra cada frase?|Repetición: pasa todos los martes; lleva así desde octubre|Poder: son cinco contra una; nadie se atreve a apoyarle|Daño: lo ve llorar y continúa; sabe que le duele"
    ] },
  { t: "Conflicto, broma y agresión aislada",
    tip: "En un conflicto el poder es parecido y se puede negociar. En el acoso uno hace daño y otro lo recibe. En una broma se ríen los dos, los papeles cambian y se para cuando alguien lo pide. Una agresión aislada puede no ser acoso, pero exige respuesta el mismo día: la reiteración no es una condición para actuar.",
    v: [
      "Conflicto=Desacuerdo entre partes con fuerzas parecidas que se puede negociar",
      "Broma entre iguales=Juego en el que se ríen los dos y que se detiene si uno lo pide",
      "Agresión aislada=Conducta grave que ocurre una sola vez y exige respuesta ese mismo día",
      "Mediación=Herramienta útil cuando las dos partes tienen un poder parecido",
      "Espectáculo a costa de uno=Lo que queda cuando siempre es el mismo el objeto de la gracia",
      "Proteger y activar protocolo=Primera respuesta ante un caso de acoso",
      "Ayudar a hablar=Primera respuesta ante un desacuerdo entre iguales",
      "Volver a mirar=Medida prudente dos semanas después de una pelea entre iguales"
    ],
    g: [
      "La guía ministerial de 2026 aclara que la reiteración no es una ___ para actuar.|condición|ventaja|excusa",
      "En una broma entre iguales los papeles ___.|cambian|se fijan|se ocultan",
      "Un conflicto puede convertirse en acoso si una parte reúne a los demás ___ la otra.|contra|junto a|después de",
      "En el acoso la emoción dominante de quien lo sufre es el ___.|miedo|orgullo|aburrimiento",
      "Ante una agresión aislada la respuesta llega el ___ día.|mismo|tercer|último"
    ],
    tf: [
      "Hay que esperar a la tercera agresión para poder intervenir.|F|La reiteración describe el acoso, pero no es una condición para responder.",
      "Un conflicto entre amigas puede doler mucho sin ser acoso.|V",
      "Si los insultos son muy graves, se trata siempre de acoso y no de un conflicto.|F|La gravedad no los separa. Lo hace sobre todo el desequilibrio de poder.",
      "Sentar a hablar como iguales a quien acosa y a quien lo sufre pide a la víctima que ceda.|V"
    ],
    q: [
      "Dos compañeros con fuerzas parecidas discuten por un puesto en el equipo y los dos gritan. ¿Qué es?|Un conflicto|Un caso de acoso|Una broma pesada|Hay un desacuerdo real y ninguno vive sometido al otro. Ayudar a hablar puede servir.",
      "Un grupo vacía cada día la mochila de la misma niña. ¿Cuál es la primera respuesta?|Proteger y activar el protocolo|Mediar entre la niña y el grupo|Cambiarle la mochila|Hay repetición y desequilibrio. Primero se protege.",
      "Un alumno recibe un golpe fuerte por primera vez. ¿Qué hace el centro?|Responder hoy|Esperar a que se repita|Mediar la próxima semana|Puede no ser acoso, pero ninguna agresión grave puede esperar.",
      "¿Cuál de estas señales indica que ya no es una broma?|Siempre es el mismo el objeto de la risa|Los dos se ponen motes y se ríen|Se para cuando uno lo pide|Cuando los papeles no cambian, es un espectáculo a costa de uno."
    ],
    inc: [
      "Sobre conflicto y acoso|El conflicto exige un desequilibrio claro|El conflicto se puede negociar|El acoso pide proteger|En el conflicto el poder es parecido. El desequilibrio es propio del acoso."
    ],
    seq: [],
    cls: [
      "¿Conflicto o acoso?|Conflicto: los dos pueden ceder; se gritan y a la semana lo arreglan|Acoso: uno hace daño y otro lo recibe; la víctima espera lo que pasará mañana"
    ] },
  { t: "De Olweus a la definición de la UNESCO",
    tip: "La definición de Olweus sigue siendo la referencia para estudiar. La UNESCO y el Foro Mundial contra el Acoso acordaron en 2023 otra más amplia: un proceso social dañino con un poder desigual que se apoya en normas sociales e institucionales. Añade una pregunta útil: qué lo está permitiendo.",
    v: [
      "UNESCO y Foro Mundial=Organismos que acordaron en 2023 una definición más amplia",
      "Proceso social dañino=Manera en que la definición más reciente describe el acoso",
      "Temor a la repetición=Parte de la repetición, según la definición de 2023",
      "Hellström et al. (2015)=Preguntaron a adolescentes suecos qué es para ellos el acoso",
      "Volk et al. (2014)=Proponen hablar de conducta agresiva dirigida a una meta",
      "Crítica del foco=Señala que mirar solo a dos personas hace desaparecer al grupo",
      "«¿Qué lo está permitiendo?»=Pregunta que añade la mirada centrada en la red de relaciones",
      "Falta de respuesta=Lo que suele rodear a quien lo sufre, de compañeros y de adultos"
    ],
    g: [
      "Según la definición de 2023, no todos actúan con la ___ de dañar.|intención|ayuda|obligación",
      "Para muchos adolescentes suecos contaba como criterio el ___ que siente la víctima.|daño|premio|silencio",
      "El contexto de la escuela favorece o ___ el acoso.|frena|ignora|inventa",
      "Según Volk et al. (2014), acosar suele servir para ganar o conservar una ___ en el grupo.|posición|amistad|nota",
      "La definición de la UNESCO es más difícil de convertir en un ___.|cuestionario|reglamento|cartel"
    ],
    tf: [
      "La definición de la UNESCO incluye el temor a que algo vuelva a compartirse.|V",
      "La definición de 2023 sostiene que el acoso solo implica a dos personas.|F|Lo sitúa dentro de una red de relaciones de la escuela y de la comunidad.",
      "Para los exámenes, los tres rasgos de Olweus siguen siendo la referencia.|V",
      "La crítica a la repetición surge porque en internet nada se guarda.|F|Surge porque una sola publicación puede verse y compartirse muchas veces."
    ],
    q: [
      "Una foto humillante se publica una sola vez y la ve todo el instituto. ¿Qué criterio clásico pone en duda?|La repetición|El daño|El poder|El acto es uno, pero el daño se repite cada vez que alguien la ve o la comparte.",
      "¿Qué aporta sobre todo la definición de la UNESCO?|El papel de las normas y del contexto|Un número mínimo de agresiones|Una lista de delitos|Mira la red de relaciones y las instituciones que lo favorecen o lo frenan.",
      "Un equipo docente pregunta solo quién ha sido. ¿Qué añadiría la mirada más amplia?|¿Qué lo está permitiendo?|¿Cuántos golpes hubo?|¿Quién lo contó?|Amplía el foco hacia el grupo, las normas y la respuesta adulta.",
      "¿Qué idea corresponde a Volk et al. (2014)?|La agresión persigue una meta|La agresión nace del azar|La agresión carece de función|Proponen que acosar sirve para algo, casi siempre para la posición en el grupo."
    ],
    inc: [
      "Sobre la definición de 2023|Exige probar la intención de dañar|Habla de normas institucionales|Incluye el temor a que se repita|Reconoce que algunos siguen la corriente del grupo sin intención de dañar."
    ],
    seq: [],
    cls: [] },
  { t: "Por qué importa cómo lo nombramos",
    tip: "Las palabras orientan la respuesta. Ayuda describir antes que etiquetar: qué, quién, dónde y desde cuándo. Conviene hablar de conductas y no de identidades, y no repartir la responsabilidad. No hace falta certeza para proteger: basta con hablar de indicios.",
    v: [
      "Describir=Decir qué ocurrió, quién estaba, dónde y desde cuándo",
      "Etiquetar=Poner un adjetivo que no dice qué vigilar ni cuándo",
      "«Quien acosa»=Expresión que nombra una conducta y deja abierto el cambio",
      "«Se llevan mal»=Frase que lleva a pensar en un conflicto y a proponer que hablen",
      "«No se integra»=Frase que coloca el problema en la víctima",
      "«La están apartando»=Frase que coloca el problema en lo que hace el grupo",
      "Indicios=Señales que permiten proteger mientras se averigua",
      "Responsabilidad de pararlo=La que corresponde siempre a los adultos"
    ],
    g: [
      "«Le esconden la ropa los martes» permite actuar el ___.|martes|trimestre|recreo",
      "Conviene hablar de conductas y no de ___ fijas.|identidades|normas|fechas",
      "La responsabilidad del acoso es de quien lo ___.|ejerce|cuenta|sufre",
      "«Tienen un problema entre ellos» convierte en asunto de ___ lo que hace uno.|dos|nadie|todos",
      "Se puede decir «hay ___ de acoso y vamos a mirarlo».|indicios|pruebas|sentencias"
    ],
    tf: [
      "Un niño que acosa a los 10 años será siempre un acosador.|F|El papel puede cambiar de un curso a otro. Tratarlo como identidad cierra la puerta al cambio.",
      "Nombrar los hechos con detalle ayuda a saber qué vigilar.|V",
      "Para empezar a proteger hay que estar seguro de que es acoso.|F|Se puede proteger mientras se averigua, hablando de indicios.",
      "«No se integra» puede esconder que un grupo está excluyendo a alguien.|V"
    ],
    q: [
      "Una madre escribe «Aitana no se integra». ¿Qué conviene hacer?|Preguntar por hechos concretos|Enseñarle a ser más abierta|Esperar a que haga amigas|En el ejemplo apareció una lista con turnos para no sentarse con ella.",
      "¿Qué anotación ayuda más?|«Lo empujaron en el baño el lunes»|«Le hacen la vida imposible»|«Hay mal ambiente en clase»|Dice qué, dónde y cuándo. Las otras son vagas.",
      "¿Por qué este temario dice «quien sufre acoso»?|Porque es más que una víctima|Porque la ley lo obliga|Porque no cree su relato|Se nombra lo que vive sin convertirlo en su identidad.",
      "¿Qué frase reparte la responsabilidad entre dos?|«Tienen un problema entre ellos»|«Unos compañeros le quitan la comida»|«La han borrado de los grupos»|Las otras dos dicen quién hace qué."
    ],
    inc: [
      "Al nombrar un caso conviene evitar|Un diagnóstico de quien acosa|El lugar donde ocurrió|La fecha aproximada|El lugar y la fecha ayudan a intervenir. Una etiqueta clínica sin evaluar no."
    ],
    seq: [],
    cls: [] }
] },
{ n: 2, t: "Las formas que toma", cap: 1, pir: "baja", mods: [
  { t: "Golpes, palabras y objetos",
    tip: "Las formas principales son física, verbal, material, relacional y digital, y suelen sumarse. La verbal es la más frecuente en la mayoría de los estudios. La física se reconoce antes y tiende a bajar con la edad. En el acoso directo se ve a quien ataca y en el indirecto no.",
    v: [
      "Acoso verbal=Motes, insultos y burlas sobre el cuerpo, la familia o la forma de hablar",
      "Acoso físico=Empujones, zancadillas, golpes o encierros",
      "Acoso material=Quitar el bocadillo, romper el estuche o exigir dinero",
      "Acoso directo=El que se hace delante de la persona atacada",
      "Acoso indirecto=El que llega por un rumor, una silla vacía o un silencio",
      "Lo perdido=Pista valiosa para las familias, porque deja rastro",
      "«Estábamos jugando»=Disfraz habitual de una agresión física",
      "Jerarquía automática=Error de pensar «menos mal que no le pegan»"
    ],
    g: [
      "El acoso ___ es el más frecuente en la mayoría de los estudios.|verbal|físico|material",
      "El acoso físico tiende a ___ con la edad.|disminuir|aumentar|repetirse",
      "El acoso ___ cuesta más de demostrar y se denuncia menos.|indirecto|directo|físico",
      "En el informe de 2026, el ___ de quienes conocían casos mencionó insultos, motes y burlas.|86,4 %|43,5 %|14,1 %",
      "Esconder la ropa o romper el estuche es acoso ___.|material|verbal|relacional"
    ],
    tf: [
      "En un mismo caso suelen aparecer varias formas de acoso.|V",
      "El acoso sin golpes es siempre menos dañino.|F|El daño depende de la duración, de la soledad y de la posibilidad de salir.",
      "Un mote repetido veinte veces al día puede ser acoso verbal.|V",
      "El acoso físico es el que más tardan en reconocer los adultos.|F|Es el que reconocen antes, aunque a menudo se disfraza de juego."
    ],
    q: [
      "Un grupo le exige dinero a Hamza cada viernes. ¿Qué forma es?|Material|Relacional|Indirecta|Se dirige a sus cosas o a su dinero, aunque puede ir con amenazas.",
      "Una familia nota que su hija pierde un estuche cada semana. ¿Qué conviene?|Preguntar con calma qué pasa|Castigarla por despistada|No comprarle más material|Lo perdido o roto puede ser una pista de acoso material.",
      "¿Qué ejemplo es acoso indirecto?|Un rumor que corre por la clase|Un insulto a la cara|Una zancadilla en el pasillo|La persona no tiene delante a quien la ataca.",
      "Alguien pregunta solo si le han pegado. ¿Qué riesgo corre?|Ver solo la última parte de la historia|Encontrar demasiados casos|Asustar a la clase entera|El empujón suele llegar después del mote, las risas y la exclusión."
    ],
    inc: [
      "Sobre las formas de acoso|La física aumenta siempre con la edad|La material deja rastro|La verbal es muy común|La física tiende a disminuir y ganan peso las formas sociales."
    ],
    seq: [],
    cls: [
      "Clasifica la forma de acoso|Verbal: un mote diario; burlas sobre su acento|Material: esconder la ropa; romper su dibujo|Físico: encerrar en el baño; una zancadilla"
    ] },
  { t: "Exclusión y rumores",
    tip: "El acoso relacional ataca los vínculos: hacer el vacío, excluir, difundir rumores. Nadie está obligado a ser amigo de nadie. Hay acoso cuando el vacío es organizado, se repite y busca dejar sola a una persona. Para verlo hay que mirar lo que no ocurre.",
    v: [
      "Acoso relacional=Ataque a los vínculos por medio del vacío o los rumores",
      "Exclusión organizada=Acuerdo repetido para que una persona quede sola",
      "Elegir amistades=Algo legítimo, que no busca dejar sola a otra persona",
      "Pertenecer=Necesidad básica que explica por qué duele tanto la exclusión",
      "«No he hecho nada»=Defensa típica de quien participa en el vacío",
      "Mirar lo que no ocurre=Manera de detectar que alguien está siendo excluido",
      "«Cosa de chicas»=Idea que impide buscar la exclusión entre chicos",
      "«Sin incidencias»=Nota que puede escribir un adulto mientras hay un vacío"
    ],
    g: [
      "Un chat de clase creado para todos menos para una alumna es un ejemplo de exclusión ___.|organizada|casual|digitalizada",
      "En el informe de 2026 el aislamiento era la segunda forma más nombrada, con un ___.|43,5 %|86,4 %|27,6 %",
      "En la adolescencia pesa más el grupo de ___.|iguales|adultos|hermanos",
      "Las chicas recurren menos a la agresión ___.|física|verbal|social",
      "Difundir un secreto para que otros se alejen es acoso ___.|relacional|material|físico"
    ],
    tf: [
      "No invitar a alguien a un cumpleaños es siempre acoso.|F|Puede ser elegir amistades. Hay acoso si el vacío es organizado, repetido y busca aislar.",
      "Los chicos también excluyen y difunden rumores.|V",
      "La exclusión no puede considerarse violencia porque no deja marcas.|F|Ataca los vínculos y causa daño aunque no se vea.",
      "En los trabajos en grupo se puede ver a quién no elige nadie.|V"
    ],
    q: [
      "A Leire dejan de contestarle y la conversación se corta cuando llega. El profesor escribe «sin incidencias». ¿Qué falla?|No se mira lo que no ocurre|Leire debería hablar más alto|No hay motivo para anotar nada|La exclusión no hace ruido: se detecta por ausencias y silencios.",
      "¿Qué convierte el vacío en acoso?|Que se organice y se repita|Que lo hagan solo chicas|Que dure un recreo|Hay acuerdo, repetición e intención de dejarla sola.",
      "Un tutor dice «es cosa de chicas, ya se arreglarán». ¿Qué efecto tiene?|Resta importancia al daño|Ayuda a que se reconcilien|Protege a la más débil|Minimiza el problema y hace que no se busque en los chicos.",
      "¿Qué observación ayuda más a detectar exclusión?|Con quién se sienta cada uno|Cuántos gritos hay en clase|Quién saca peores notas|La exclusión se ve en lugares vacíos y elecciones que no llegan."
    ],
    inc: [
      "Sobre el acoso relacional|Solo lo ejercen las chicas|Incluye difundir rumores|Puede hacerse sin hablar|Los chicos también lo ejercen, aunque en ellas destaque más."
    ],
    seq: [],
    cls: [] },
  { t: "Cuando el motivo es un prejuicio",
    tip: "Parte del acoso se apoya en un prejuicio: origen, cuerpo, discapacidad, orientación sexual. Algunos grupos están más expuestos, pero su rasgo no causa el acoso. Lo causa quien desprecia y un entorno que lo consiente. Corregir solo el insulto y dejar pasar la palabra racista u homófoba enseña que esa parte era aceptable.",
    v: [
      "Acoso por prejuicio=El que ataca a alguien por el grupo al que pertenece o parece pertenecer",
      "Abregú-Crespo et al. (2024)=Estudiaron el riesgo en menores con trastornos del neurodesarrollo o mentales",
      "Maïano et al. (2016)=Hallaron un 44 % de víctimas entre el alumnado con autismo",
      "Toomey y Russell (2016)=Reunieron 18 estudios sobre minorías sexuales",
      "Tippett y Wolke (2014)=Vieron una relación débil con el nivel económico",
      "Sobrepeso y obesidad=Condición que aumenta el riesgo por igual en chicas y chicos",
      "Causa del acoso=El desprecio de quien lo ejerce y el entorno que lo consiente",
      "Ley Orgánica 8/2021=Pide actuaciones específicas si el motivo es un prejuicio"
    ],
    g: [
      "En el alumnado con un trastorno del neurodesarrollo o mental, la OR de sufrir acoso fue de ___.|2,85|1,00|0,51",
      "En ese mismo grupo la OR más alta era la de ___.|las dos cosas a la vez|solo sufrir acoso|solo ejercerlo",
      "El nivel económico guarda una relación ___ con ser víctima.|débil|fuerte|inversa",
      "El acoso por prejuicio ataca a la persona y a su ___.|grupo|horario|escuela",
      "Antes de contar a la familia los insultos homófobos conviene hablar con ___.|el propio menor|sus compañeros|el delegado"
    ],
    tf: [
      "Tener una discapacidad causa el acoso.|F|Aumenta la exposición en grupos, pero la causa es la conducta de quien desprecia.",
      "Las minorías sexuales sufren de media más victimización.|V",
      "El nivel económico permite elegir con acierto a quién vigilar.|F|La relación es débil y los propios autores desaconsejan ese uso.",
      "Corregir la palabra racista forma parte de la respuesta al acoso.|V"
    ],
    q: [
      "Un profesor dice «aquí no se insulta» y no comenta la palabra racista. ¿Qué aprende el grupo?|Que esa parte era aceptable|Que el racismo está prohibido|Que no hay que hablar en clase|El insulto concreto importa y hay que nombrarlo.",
      "Un chico de 13 años recibe insultos homófobos. ¿Qué precaución conviene?|Acordar con él qué se cuenta en casa|Preguntar en clase si es gay|Ocultar a todos lo ocurrido|Puede no haber hablado de ello. Se informa, pero acordando cómo.",
      "¿Qué significa una OR de 2,42 para ejercer acoso en menores con un trastorno?|Más probabilidad en ese grupo|Que todos acosan|Menos probabilidad en ese grupo|Por encima de 1, algo es más probable. Describe grupos y no personas.",
      "Dos alumnas con el mismo diagnóstico viven historias opuestas. ¿Qué lo explica mejor?|Cómo trata su clase la diferencia|Que una finge el diagnóstico|Que una tiene más dinero|El entorno decide si una diferencia se convierte en motivo de burla."
    ],
    inc: [
      "Sobre el acoso por prejuicio|Solo se dirige a personas extranjeras|Puede basarse en el peso|Puede basarse en la orientación|Puede apoyarse en el origen, el cuerpo, la discapacidad, la religión o la orientación."
    ],
    seq: [],
    cls: [] },
  { t: "Dónde y a qué edades",
    tip: "El acoso busca lugares con poca mirada adulta: patio, baños, vestuarios, autobús. En Primaria es más frecuente ser víctima que en cursos superiores. El paso a Secundaria es un momento sensible. En la adolescencia baja, se hace más social y digital y se concentra en menos personas. También ocurre entre hermanos y en actividades fuera del centro.",
    v: [
      "Lugares sin mirada adulta=Baños, vestuarios, pasillos y autobús",
      "Infantil=Etapa con agresiones y rechazo, pero con papeles que cambian de un día a otro",
      "Primaria=Etapa en la que aparecen relaciones de poder más fijas",
      "Paso a Secundaria=Momento sensible en el que se rehace la jerarquía del grupo",
      "Adolescencia=Etapa con menos casos, más sociales y digitales",
      "Wolke et al. (2015)=Revisaron el acoso entre hermanos",
      "HBSC 2022=Estudio que muestra en España menos víctimas a los 17-18 años que a los 11-12",
      "Vestuario deportivo=Lugar fuera de la escuela donde también puede haber acoso"
    ],
    g: [
      "En España, el acoso sufrido pasa del 5,6 % a los 11-12 años al ___ a los 17-18.|2,6 %|9,5 %|14 %",
      "Hasta un ___ de los niños está expuesto a acoso entre hermanos.|40 %|4 %|80 %",
      "En Infantil conviene hablar de ___ que corregir más que de acoso asentado.|conductas|delitos|trastornos",
      "En la adolescencia, el acoso se concentra en ___ personas.|menos|más|todas las",
      "En el ejemplo de Bilal, la solución empieza por un ___ en la puerta del vestuario.|adulto|cartel|cerrojo"
    ],
    tf: [
      "Quien sigue sufriendo acoso en la adolescencia suele llevar tiempo.|V",
      "El acoso solo puede ocurrir dentro del recinto escolar.|F|También aparece en el deporte, el campamento, el vecindario o la pantalla.",
      "El acoso puede ocurrir en el aula delante del docente.|V",
      "Que haya menos casos a los 17 años indica que los que quedan importan menos.|F|Suelen ser casos más largos. La frecuencia no mide la gravedad."
    ],
    q: [
      "Bilal, de 10 años, quiere dejar el fútbol que le encantaba. ¿Qué conviene preguntar?|Qué pasa en el vestuario|Si prefiere otro deporte|Por qué no se esfuerza|El acoso también ocurre fuera de clase y un cambio brusco pide una pregunta.",
      "¿Por qué es útil saber dónde ocurre?|Porque los lugares se pueden cambiar|Porque indica quién es culpable|Porque permite cerrar el patio|Más presencia u otros turnos reducen las ocasiones.",
      "¿En qué momento se rehace la jerarquía del grupo?|Al pasar a Secundaria|Al empezar Infantil|Al terminar el Bachillerato|Es un periodo sensible que conviene vigilar.",
      "Una madre pregunta solo «¿qué tal el cole?». ¿Qué puede perderse?|Lo que ocurre en el entrenamiento|Las notas de final de curso|El menú del comedor|Puede haber acoso en otros espacios y estar bien en clase."
    ],
    inc: [
      "Sobre la edad y el acoso|Ser víctima aumenta en cada curso|Las formas físicas bajan|La adolescencia lo vuelve más social|Ser víctima es más frecuente en Primaria que en cursos superiores."
    ],
    seq: [
      "De menor a mayor edad|Infantil>Primaria>Paso a Secundaria>Adolescencia"
    ],
    cls: [] }
] },
{ n: 3, t: "Cuánto ocurre de verdad", cap: 1, pir: "baja", mods: [
  { t: "Por qué bailan las cifras",
    tip: "Las cifras varían porque cambian cuatro decisiones: qué se pregunta, cuánto hace falta, en qué periodo y a quién se pregunta. Con una lista de conductas salen más casos que con una definición. Regla: no comparar dos cifras sin comprobar antes sus cuatro decisiones.",
    v: [
      "Medida por definición=Explica qué es el acoso y pregunta si ha ocurrido",
      "Medida por conductas=Enumera hechos concretos sin nombrar la etiqueta",
      "Punto de corte=Frecuencia mínima para contar un caso",
      "Solberg y Olweus (2003)=Propusieron contar a partir de dos o tres veces al mes",
      "Sjögren et al. (2025)=Pasaron los dos tipos de cuestionario a los mismos estudiantes",
      "Vivolo-Kantor et al. (2014)=Revisaron 41 instrumentos muy distintos entre sí",
      "Periodo=Último mes, curso o toda la vida",
      "Quién responde=Alumnos, docentes o familias, que ven cosas distintas"
    ],
    g: [
      "Cuanto más exigente es el criterio, más ___ es la cifra.|baja|alta|exacta",
      "Un punto de corte muy usado es dos o tres veces al ___.|mes|año|día",
      "Con una lista de conductas suelen salir ___ víctimas.|más|menos|cero",
      "La mayoría de los 41 instrumentos revisados medía agresión en ___, y no acoso.|general|casa|grupo",
      "Una cifra sin ___ no se puede interpretar.|periodo|gráfico|titular"
    ],
    tf: [
      "Muchos alumnos reconocen los hechos, pero no la etiqueta de acoso.|V",
      "Dos cifras distintas sobre acoso indican que una es falsa.|F|Pueden ser ciertas las dos si preguntan cosas distintas.",
      "Los docentes y las familias ven las mismas cosas.|F|Cada uno ve una parte. Los alumnos suelen ver más que los adultos.",
      "Cambiar de cuestionario puede subir la cifra sin que nadie haya empeorado.|V"
    ],
    q: [
      "Un instituto cambia de cuestionario y pasa del 3 % al 12 %. ¿Qué conviene concluir?|Que ha cambiado la forma de medir|Que el acoso se ha cuadruplicado|Que los alumnos exageran|Para saber si mejora hay que repetir el mismo cuestionario en las mismas fechas.",
      "¿Cuál de estas preguntas mide por conductas?|«¿Te han dejado fuera este mes?»|«¿Sufres bullying?»|«¿Hay acoso en tu clase?»|Nombra un hecho concreto sin usar la etiqueta.",
      "Un estudio cuenta «alguna vez» y otro «cada semana». ¿Qué cifra será más baja?|La de «cada semana»|La de «alguna vez»|Serán siempre iguales|Un corte más exigente recoge menos casos y más graves.",
      "¿Qué decisión cambia si un estudio pregunta por el último mes y otro por toda la vida?|El periodo|El informante|La definición|El tiempo que se cuenta modifica mucho el resultado."
    ],
    inc: [
      "Antes de comparar dos cifras hay que revisar|El color de los gráficos|El punto de corte|La edad del alumnado|Importan pregunta, corte, periodo e informantes."
    ],
    seq: [],
    cls: [] },
  { t: "El mapa internacional",
    tip: "En el mundo, el 30,5 % de los adolescentes de 83 países sufrió acoso al menos un día del último mes, con grandes diferencias entre regiones. En Europa, el HBSC encuentra un 11 % en la escuela y un 15 % en la red. El acoso presencial es el doble de frecuente que el digital, y los dos se solapan.",
    v: [
      "Biswas et al. (2020)=Reunieron datos de 317.869 adolescentes de 83 países",
      "Ariani et al. (2025)=Metaanálisis de 116 estudios con un 25 % de víctimas",
      "HBSC=Encuesta de la OMS a los 11, 13 y 15 años, cada cuatro años",
      "Modecki et al. (2014)=Analizaron 80 estudios que medían los dos tipos de acoso",
      "Cosma et al. (2020)=Estudiaron la tendencia entre 2002 y 2014",
      "Uno o más días=Criterio amplio del estudio mundial de salud escolar",
      "45,8 %=Parte de las cibervíctimas europeas que también sufría acoso presencial",
      "Ciberacoso desde 2018=Forma que sube mientras el acoso en la escuela sigue estable"
    ],
    g: [
      "En el mundo, sufrió acoso el ___ de los adolescentes encuestados en el último mes.|30,5 %|8,4 %|11 %",
      "En Europa, la cifra de Biswas et al. (2020) era del ___.|8,4 %|45,1 %|30,5 %",
      "El acoso presencial es el ___ de frecuente que el ciberacoso.|doble|triple|mitad",
      "Entre 2002 y 2014 la victimización tradicional ___ en muchos países.|bajó|subió|desapareció",
      "En el HBSC de 2022, el ___ había sufrido ciberacoso.|15 %|45 %|1 %"
    ],
    tf: [
      "El HBSC encuesta a chicos y chicas de 11, 13 y 15 años.|V",
      "El ciberacoso bajó en Europa entre 2018 y 2022.|F|Subió, del 13 % al 16 % entre ellas y del 12 % al 15 % entre ellos.",
      "Las cifras de todas las regiones del mundo son muy parecidas.|F|Van del 8,4 % en Europa al 45,1 % en el Mediterráneo Oriental.",
      "El metaanálisis de Ariani et al. (2025) reúne estudios muy distintos entre sí.|V"
    ],
    q: [
      "Un titular dice «el acoso crece sin parar en Europa». ¿Qué matiz aporta Cosma et al. (2020)?|Bajó en muchos países hasta 2014|Nunca ha existido en Europa|Solo crece en la escuela|Bajó en 21 de 37 países entre los chicos y en 12 entre las chicas.",
      "¿Qué criterio usó el estudio mundial de Biswas?|Uno o más días en el último mes|Dos veces por semana|Una vez en la vida|Es un criterio amplio, que da cifras más altas.",
      "¿Qué se sabe de los dos tipos de acoso?|Suelen ir juntos|Nunca coinciden|Uno sustituye al otro|Casi la mitad de las cibervíctimas europeas sufría también el presencial.",
      "En el HBSC de 2022, ¿qué se mantenía estable desde 2018?|El acoso en la escuela|El ciberacoso|El uso del móvil|El digital subía y el de la escuela no cambiaba."
    ],
    inc: [
      "Sobre los datos internacionales|El digital duplica al presencial|Hay grandes diferencias entre regiones|El HBSC lo promueve la OMS|Es al revés: el presencial es el doble de frecuente."
    ],
    seq: [],
    cls: [] },
  { t: "Los datos españoles",
    tip: "En España cada fuente contesta a una pregunta distinta. HBSC 2022: 4,4 % de acoso. Estudio de Primaria de 2023: 9,53 % se ha sentido acosado. PISA 2025: 14 %, frente al 20 % de la OCDE. Mutua-ANAR 2026: 14,1 % dice que él o un compañero lo sufre, que no es lo mismo que ser víctima.",
    v: [
      "HBSC España 2022=4,4 % de acoso, al menos dos veces en dos meses",
      "Estudio de Primaria 2023=El 9,53 % se ha sentido acosado",
      "PISA 2025=14 % en España y 20 % en la OCDE, a los 15 años",
      "Mutua Madrileña-ANAR 2026=14,1 % dice que él o un compañero lo sufre",
      "Índice de PISA 2022=6,5 % de alumnado «frecuentemente acosado»",
      "Secundaria desde 2010=Laguna de datos estatales comparables",
      "4,58 %=Alumnado de Primaria que admite haber acosado alguna vez",
      "27,6 %=Casos presenciales del informe de 2026 que duraban más de un año"
    ],
    g: [
      "Según PISA 2025, España está por ___ de la media de la OCDE.|debajo|encima|fuera",
      "En Primaria, el ___ del alumnado se ha sentido acosado.|9,53 %|4,4 %|30,5 %",
      "El 14,1 % del informe Mutua-ANAR es una medida de ___.|percepción|prevalencia|delitos",
      "En España, el acoso bajó entre 2018 y 2022 y ___ entre 2022 y 2025.|subió|bajó|se duplicó",
      "En Primaria, el ___ de las familias cree que su hijo ha sido acosado.|7,7 %|1,8 %|20 %"
    ],
    tf: [
      "El 14,1 % del informe Mutua-ANAR significa que el 14,1 % del alumnado es víctima.|F|Cuenta a quien dice que él o algún compañero lo sufre, y la muestra no es representativa.",
      "Hace años que no hay un estudio estatal comparable en Secundaria.|V",
      "El acoso en España ha pasado del 6,5 % al 14 % entre 2022 y 2025.|F|Son dos índices distintos de PISA y no se pueden restar.",
      "El HBSC español de 2022 encontró un 1,8 % de ciberacoso.|V"
    ],
    q: [
      "Un periodista compara el 4,4 % del HBSC con el 14 % de PISA y habla de contradicción. ¿Qué falta?|Mirar el criterio de cada uno|Hacer la media de los dos|Descartar el más bajo|Cambian la edad, la pregunta y la frecuencia exigida.",
      "¿Por qué el informe Mutua-ANAR no representa a todo el país?|Encuestó a quienes hicieron talleres|Encuestó solo a docentes|Encuestó a muy pocos alumnos|Fueron 9.127 alumnos, pero todos habían participado en talleres contra el acoso.",
      "¿Qué fuente serviría para hablar de alumnado de Primaria?|El estudio estatal de 2023|PISA 2025|El HBSC de 2022|PISA se hace a los 15 años y el HBSC español empieza a los 11.",
      "¿Qué conviene hacer antes de citar estos datos dentro de dos años?|Buscar la última edición|Sumarles un punto|Usar solo los más altos|Las cifras caducan y salen ediciones nuevas."
    ],
    inc: [
      "Sobre los datos españoles|PISA 2025 mide a alumnos de 8 años|El HBSC mide dos meses|Hay varias fuentes oficiales|PISA evalúa a alumnado de 15 años."
    ],
    seq: [],
    cls: [] },
  { t: "Cómo leer una estadística",
    tip: "Cuatro palabras evitan errores. Prevalencia: cuántos lo han vivido. Percepción: lo que la gente cree que ocurre. Casos registrados: actividad de las instituciones. Asociación: dos cosas van juntas, sin probar causa. Un aumento de protocolos puede ser buena noticia.",
    v: [
      "Prevalencia=Proporción de un grupo que ha vivido algo en un periodo",
      "Percepción=Lo que la gente cree que ocurre a su alrededor",
      "Casos registrados=Protocolos, llamadas o denuncias que reciben las instituciones",
      "Asociación=Relación entre dos cosas que no prueba que una cause la otra",
      "Odds ratio de 1=Resultado que indica que no hay diferencia entre grupos",
      "Más protocolos abiertos=Dato que puede reflejar más confianza o mejores registros",
      "Cero protocolos=Dato que no demuestra que un centro esté libre de acoso",
      "Veinticinco testigos=Ejemplo de por qué los avisos no equivalen a víctimas"
    ],
    g: [
      "«Conozco un caso en mi clase» es una medida de ___.|percepción|prevalencia|causa",
      "Si aumentan los casos registrados, puede haber más confianza para ___.|contarlo|ocultarlo|negarlo",
      "Que dos cosas vayan juntas no prueba que una ___ la otra.|cause|acompañe|siga",
      "Una OR por encima de 1 indica que algo es ___ probable en ese grupo.|más|menos|igual de",
      "Las cifras sirven para decidir ___, no para valorar a un niño.|recursos|culpables|notas"
    ],
    tf: [
      "Un centro sin protocolos abiertos en cinco años es un centro sin acoso.|F|Puede que no se detecte o no se registre.",
      "Una OR de 2 quiere decir exactamente el doble de casos.|F|Se acerca cuando el problema es poco frecuente, pero no es lo mismo.",
      "La misma víctima puede aparecer en la respuesta de muchos compañeros.|V",
      "Que el acoso sea poco frecuente a los 16 años no descarta que Marta lo sufra.|V"
    ],
    q: [
      "Un titular dice «el acoso se dispara un 200 %», porque los protocolos pasan de 10 a 30. ¿Qué preguntar primero?|Si cambió la norma para abrirlos|Quién es el director|Cuántos centros hay en Europa|Puede que por fin se estén abriendo los que antes no se abrían.",
      "¿Qué mide una encuesta anónima sobre el último mes?|Prevalencia|Casos registrados|Causalidad|Estima la proporción de un grupo que lo ha vivido en ese periodo.",
      "Un estudio halla una OR de 1 entre dos grupos. ¿Qué indica?|Que no hay diferencia|Que hay un caso por alumno|Que el riesgo se duplica|El 1 es el punto de igualdad.",
      "¿Qué tres datos se pueden citar con tranquilidad? Uno de ellos es que…|el presencial es más frecuente|el digital es más frecuente|las cifras no dependen del criterio|Además, los dos tipos se solapan y toda cifra necesita su pregunta."
    ],
    inc: [
      "Sobre las estadísticas|Un registro alto siempre es malo|Una OR es una medida de asociación|La percepción no cuenta víctimas|Más registros pueden significar más detección y más confianza."
    ],
    seq: [],
    cls: [
      "¿Qué mide cada dato?|Prevalencia: porcentaje que lo sufrió el último mes; proporción de víctimas de un curso|Percepción: conozco un caso en clase; creo que aquí pasa mucho|Registro: protocolos abiertos; llamadas a un teléfono"
    ] }
] },
{ n: 4, t: "Un asunto de todo el grupo", cap: 2, pir: "media", mods: [
  { t: "Seis papeles en la misma escena",
    tip: "Salmivalli y su equipo describieron en 1996 seis papeles: quien acosa, ayudantes, reforzadores, defensores, quienes quedan fuera y quien lo sufre. Casi todos tienen uno. No son etiquetas fijas: se habla de lo que alguien hace, no de lo que es. El enfoque muestra que se puede pedir un cambio a muchas personas.",
    v: [
      "Salmivalli et al. (1996)=Estudiaron a 573 alumnos finlandeses y describieron seis papeles",
      "Ayudante=Quien se suma cuando otro ya ha empezado",
      "Reforzador=Quien ríe, anima o graba, sin tocar a nadie",
      "Defensor=Quien consuela, avisa o planta cara",
      "Quien queda fuera=El que se aparta, calla o hace como que no ve",
      "Quitar importancia=Lo que hacían los alumnos con su propia parte activa",
      "Papel y no etiqueta=Idea de que una persona puede actuar distinto según el día",
      "Dejar sin público=Cambio que mejora la situación sin convencer a quien acosa"
    ],
    g: [
      "Salmivalli et al. (1996) describieron ___ papeles en una situación de acoso.|seis|dos|doce",
      "Reír y grabar es propio del papel de ___.|reforzador|defensor|ayudante",
      "En aquel estudio, las chicas aparecían más como ___ o al margen.|defensoras|ayudantes|acosadoras",
      "Los alumnos conocían su papel, pero ___ su parte activa.|minimizaban|exageraban|inventaban",
      "Sujetar o vigilar mientras otro pega es propio del ___.|ayudante|reforzador|testigo ajeno"
    ],
    tf: [
      "En una situación de acoso casi todos los compañeros tienen un papel.|V",
      "Para que mejore la situación es imprescindible convencer a quien acosa.|F|También ayuda que deje de tener público y apoyo.",
      "Una alumna puede defender el lunes y callar el jueves.|V",
      "Ayudante y reforzador son dos nombres del mismo papel.|F|El ayudante participa en la agresión. El reforzador la premia."
    ],
    q: [
      "Carla no toca a nadie, pero graba la burla y se ríe. ¿Qué papel tiene?|Reforzadora|Ayudante|Espectadora ajena|Reír y grabar premia la conducta.",
      "Un alumno sujeta la puerta para que no salga la víctima. ¿Qué papel es?|Ayudante|Reforzador|Defensor|Participa en la agresión que otro ha iniciado.",
      "¿Qué ventaja tiene el enfoque de los papeles?|Se puede pedir un cambio a muchos|Señala a un solo culpable|Permite clasificar para siempre|La mayoría está en un lugar intermedio y puede moverse.",
      "Un tutor dice «Pablo es un reforzador». ¿Cómo mejorarlo?|«Pablo se rio en esa situación»|«Pablo siempre será así»|«Pablo no tiene remedio»|Se describe lo que hace y no lo que es."
    ],
    inc: [
      "Sobre los seis papeles|Son rasgos de personalidad estables|Uno de ellos es defender|Los describió el equipo de Salmivalli|Pueden cambiar según la situación y según quién sea la víctima."
    ],
    seq: [],
    cls: [
      "Clasifica cada conducta|Ayudante: sujeta a la víctima; vigila si viene alguien|Reforzador: ríe la burla; graba con el móvil|Defensor: se sienta con ella; avisa a un adulto"
    ] },
  { t: "Quien acosa",
    tip: "El retrato del acosador torpe y acomplejado no se sostiene como regla. Muchos entienden bien a los demás, son populares y a la vez caen mal. La empatía afectiva es más baja de media. También es un menor al que hay que atender: explicar su conducta no es disculparla.",
    v: [
      "Sutton et al. (1999)=Criticaron la idea de que quien acosa carece de habilidades sociales",
      "Pouwels et al. (2016)=Vieron que quienes acosan son populares y poco apreciados",
      "Reijntjes et al. (2013)=Asociaron acosar con alta popularidad y no con más malestar interno",
      "Zych et al. (2019)=Reunieron 53 informes sobre empatía y dureza emocional",
      "Empatía afectiva=Sentir con el otro, más baja de media en quien acosa",
      "Empatía cognitiva=Entender lo que el otro siente",
      "Popularidad percibida=Visibilidad y poder, que no equivalen a ser querido",
      "Explicar=Entender por qué alguien actúa así, sin disculparlo"
    ],
    g: [
      "Quienes acosan en la adolescencia suelen ser populares y a la vez ___ a muchos.|caer mal|gustar|ser invisibles",
      "La empatía que más baja aparecía en quien acosa era la ___.|afectiva|cognitiva|musical",
      "Para manipular a un grupo hace falta ___ bastante bien a los demás.|entender|temer|ignorar",
      "La idea de la ___ autoestima no explica la mayoría de los casos.|baja|alta|media",
      "«Conmigo es encantador» puede ser verdad y no ___ el acoso.|descarta|causa|castiga"
    ],
    tf: [
      "Todos los alumnos que acosan tienen rasgos de dureza emocional.|F|Son tendencias de grupo. Muchos no los tienen.",
      "Algunos de quienes dirigen el acoso tienen buena cognición social.|V",
      "Lo más habitual es que quien acosa esté aislado y no tenga amigos.|F|Suele tener visibilidad, poder y apoyos en el grupo.",
      "Quien acosa también puede necesitar ayuda.|V"
    ],
    q: [
      "La tutora no cree lo que cuentan de Hugo porque con ella es amable. ¿Qué conviene recordar?|Las dos cosas pueden ser verdad|Quien es amable no puede acosar|Los compañeros suelen inventarlo|Portarse bien ante quien manda puede ser parte de su habilidad.",
      "Un centro propone subir la autoestima a un alumno que disfruta mandando. ¿Qué problema hay?|No cambia lo que le funciona|La autoestima no se puede trabajar|Le provocará una depresión|Si acosar le da ventajas, darle seguridad no las quita.",
      "¿Qué halló el estudio de Zych et al. (2019)?|Menos empatía en quien acosa|Más empatía en quien acosa|Ninguna relación con la empatía|La OR fue de 0,51 en la afectiva y de 0,60 en la cognitiva.",
      "Ser popular, en estos estudios, significa…|tener visibilidad y poder|ser querido por la mayoría|sacar buenas notas|Por eso alguien puede ser popular y caer mal."
    ],
    inc: [
      "Sobre quien acosa|Suele sentirse inferior en todos los casos|Puede ser muy popular|Puede entender bien a los demás|La baja autoestima puede darse en algún caso, pero no es la regla."
    ],
    seq: [],
    cls: [] },
  { t: "Quien lo sufre, y quien está en los dos lados",
    tip: "No existe un perfil de víctima: casi cualquiera puede ser elegido y el motivo suele inventarse después. Lo que más expone es estar solo. El malestar y el acoso se alimentan mutuamente. Quien ocupa los dos papeles es un grupo pequeño y de alto riesgo, que necesita protección y límites.",
    v: [
      "Sin perfil=Idea de que ninguna característica hace merecer el acoso",
      "Estar solo=Circunstancia que más facilita que alguien sea elegido",
      "Reijntjes et al. (2010)=Hallaron una relación en dos sentidos entre acoso y tristeza",
      "Doble papel=Situación de quien sufre acoso y también lo ejerce",
      "Bully-victims=Término inglés para quienes están en los dos lados",
      "Solberg et al. (2007)=Calcularon que son entre el 10 y el 20 % de las víctimas",
      "Lu et al. (2026)=Vieron que acosar predice sufrirlo y al revés",
      "Protección y límites=Lo que necesita a la vez quien está en los dos papeles"
    ],
    g: [
      "Entre el 10 y el ___ de las víctimas también ejerce acoso.|20 %|50 %|90 %",
      "La tristeza puede ser causa y ___ del acoso.|consecuencia|remedio|excusa",
      "El motivo del acoso suele inventarse ___.|después|antes|nunca",
      "Quien tiene el doble papel recibe muchos castigos porque su ___ se ve más que la provocación.|respuesta|silencio|cara",
      "Atacar a quien no tiene ___ sale gratis.|amigos|dinero|hermanos"
    ],
    tf: [
      "Ser tímido causa el acoso.|F|La timidez puede ser previa o consecuencia, y la decisión es de quien acosa.",
      "El grupo con doble papel es el que peor evoluciona.|V",
      "Las maneras de responder de la víctima explican por qué la acosan.|F|Son reacciones de alguien acorralado, no la causa.",
      "Cambiar de ropa no suele frenar el acoso, porque el motivo cambia.|V"
    ],
    q: [
      "Iker, de 9 años, muerde cuando le quitan las gafas. ¿Qué plan es mejor?|Cortar la provocación y enseñarle recursos|Castigarlo solo a él|Pedirle que no lleve gafas|Necesita protección y límites a la vez.",
      "¿Qué indica que el acoso y la ansiedad se influyan en los dos sentidos?|Que forman un círculo|Que la ansiedad es fingida|Que no hay relación|Y el círculo se puede romper por varios puntos.",
      "¿Qué frase es más correcta?|«Cualquiera puede sufrirlo»|«Solo les pasa a los débiles»|«Siempre hay un motivo»|No hay perfil, aunque algunas circunstancias exponen más.",
      "¿Qué alumno está más expuesto, a igualdad de lo demás?|El que no tiene amigos en clase|El que tiene un amigo cercano|El que juega en un equipo|La soledad hace que atacarle no tenga coste."
    ],
    inc: [
      "Sobre quien lo sufre|Tiene un carácter típico|Puede sacar buenas notas|Puede ser nuevo en clase|No existe un carácter de víctima."
    ],
    seq: [],
    cls: [] },
  { t: "Quien mira",
    tip: "Casi siempre hay público. En unas grabaciones, los compañeros pasaban el 54 % del tiempo mirando. Mirar callado se parece a aprobar. Cuando alguien intervenía, el acoso paraba más de la mitad de las veces. A los niños se les piden cosas posibles: no reír, no grabar, no reenviar, acompañar y avisar.",
    v: [
      "O'Connell et al. (1999)=Midieron qué hacían los compañeros presentes en el patio",
      "Hawkins et al. (2001)=Vieron que intervenir detenía el acoso en el 57 % de las ocasiones",
      "Darley y Latané (1968)=Estudio clásico sobre ayuda en presencia de otras personas",
      "Difusión de la responsabilidad=Actuar menos cuando hay más gente que podría hacerlo",
      "Miedo a ser el siguiente=Razón frecuente para no intervenir",
      "«Ya avisará alguien»=Pensamiento que reparte la tarea entre todos",
      "«Vente conmigo»=Intervención sencilla que puede bastar",
      "Mirar callado=Conducta que quien acosa interpreta como aprobación"
    ],
    g: [
      "Los compañeros pasaban el ___ del tiempo mirando sin hacer nada.|54 %|25 %|5 %",
      "Alguien intervenía en el ___ de los episodios.|19 %|88 %|57 %",
      "Cuando un compañero intervenía, el acoso paraba en el ___ de las ocasiones.|57 %|19 %|5 %",
      "La presencia de más personas ___ la sensación de tener que actuar.|reduce|aumenta|elimina siempre",
      "Avisar a un adulto es una acción ___ para un alumno.|posible|prohibida|inútil"
    ],
    tf: [
      "Una mirada callada puede parecer aprobación.|V",
      "Conviene pedir a los niños que se enfrenten siempre a quien acosa.|F|Tiene riesgos. Se les pide acompañar, no dar público y avisar.",
      "En las grabaciones de patio casi nunca había compañeros delante.|F|Había compañeros en el 88 % de los episodios.",
      "Creer que a los demás les parece bien ayuda a que nadie actúe.|V"
    ],
    q: [
      "En clase todos callan y cada uno cree que es el único incómodo. ¿Qué ayuda?|Hacer visible el desacuerdo|Pedir más silencio|Buscar un culpable|Si se sabe que a muchos les molesta, es más fácil actuar.",
      "Una alumna quiere ayudar y tiene miedo. ¿Qué le propones?|Acercarse después y avisar|Pelear con quien acosa|Grabarlo para publicarlo|Protege a la otra persona sin ponerse en peligro.",
      "¿Qué muestran Darley y Latané (1968)?|Que con más gente se ayuda menos|Que con más gente se ayuda antes|Que la ayuda no depende del grupo|La responsabilidad se reparte y la ayuda se retrasa.",
      "¿Cuál de estas acciones quita público al acoso?|Irse y no reír|Quedarse a mirar|Comentar el vídeo|Sin risas ni atención, el gesto pierde valor."
    ],
    inc: [
      "Sobre quien mira|No influye en lo que ocurre|Puede frenar el acoso|Puede tener miedo|Su reacción sostiene o frena el acoso."
    ],
    seq: [],
    cls: [] }
] }
);

// SAIMAP Psicología · Acoso escolar y ciberacoso · Unidades 05–08
window.COURSE.units.push(
{ n: 5, t: "La familia en la historia", cap: 2, pir: "baja", mods: [
  { t: "Lo que se asocia a acosar",
    tip: "Hay características familiares que se asocian a acosar: disciplina dura o imprevisible, poca supervisión, poco afecto, violencia en casa y permisividad con la agresión. Son probabilidades en grupos, no certezas. Muchos niños que acosan tienen familias atentas.",
    v: [
      "Disciplina imprevisible=Castigos que dependen del humor del adulto",
      "Poca supervisión=No saber con quién está ni qué hace en el móvil",
      "Permisividad con la agresión=Reír o justificar en casa que se ridiculice a otros",
      "Aprendizaje por observación=Repetir lo que se ve hacer a otros, sobre todo si funciona",
      "Justificación en casa=Oír que hay gente que «se lo busca»",
      "Probabilidad en un grupo=Lo que expresa un factor de riesgo, sin decidir el caso concreto",
      "Familia desconcertada=La que es cariñosa y no entiende que su hijo acose",
      "Una pieza del mapa=Lo que es la familia entre otras causas del acoso"
    ],
    g: [
      "Los factores familiares de riesgo expresan ___, no certezas.|probabilidades|sentencias|deseos",
      "Ver que un adulto humilla a otro enseña una manera de ___ a las personas.|tratar|proteger|olvidar",
      "La disciplina dura enseña que quien puede, ___.|manda|ayuda|escucha",
      "En el ejemplo, el padre de Hugo le reía las ___ de los compañeros.|imitaciones|notas|visitas",
      "A partir de la adolescencia pesa mucho el grupo de ___.|iguales|vecinos|abuelos"
    ],
    tf: [
      "La mayoría de los niños que viven con una disciplina dura no acosa.|V",
      "Si un niño acosa, se puede deducir que en su casa hay violencia.|F|Es un factor de riesgo entre otros. Muchas familias son atentas.",
      "Reír en casa las burlas a un compañero puede reforzarlas.|V",
      "La familia explica por sí sola la mayor parte del acoso.|F|Cuentan también el grupo, las normas del aula y las ventajas de acosar."
    ],
    q: [
      "La orientadora espera encontrar una familia difícil y encuentra a dos padres afectuosos. ¿Qué enseña el caso?|Que no siempre hay una gran causa|Que los padres mienten|Que el acoso no existió|A veces hay algo pequeño y modificable, como reír las burlas.",
      "¿Qué explica el aprendizaje por observación?|Se repite lo que se ve y funciona|Se nace con la agresividad|Se acosa por falta de sueño|Los modelos cercanos influyen, sobre todo si obtienen resultados.",
      "¿Qué frase respeta los datos?|«Aumenta la probabilidad»|«Lo determina siempre»|«No influye en nada»|Los factores de riesgo no deciden el caso concreto.",
      "Un padre dice «que no se deje pisar» y aplaude un empujón. ¿Qué factor es?|Permisividad con la agresión|Supervisión excesiva|Calidez familiar|Aprobar la agresión la hace más probable."
    ],
    inc: [
      "Se asocia a más riesgo de acosar|Una comunicación diaria|La violencia en el hogar|La falta de supervisión|La comunicación y el afecto van en la dirección contraria."
    ],
    seq: [],
    cls: [] },
  { t: "Lo que se asocia a sufrirlo",
    tip: "El maltrato, la negligencia y la crianza dura aumentan el riesgo de sufrir acoso, sobre todo en el doble papel. La calidez, la comunicación y la supervisión protegen. La sobreprotección se asocia a algo más de riesgo, pero no se sabe qué fue antes: muchos padres protegen más porque su hijo ya sufre.",
    v: [
      "Lereya et al. (2013)=Reunieron 70 estudios con más de 200.000 niños",
      "Maltrato y negligencia=Factores que aumentan sobre todo el riesgo del doble papel",
      "Calidez y comunicación=Características familiares que protegen",
      "Sobreprotección=Asociada a algo más de riesgo, sin que se sepa qué fue antes",
      "Ningún lugar seguro=Situación de quien sufre violencia en casa y acoso en la escuela",
      "Deber de comunicar=Obligación legal del profesional si hay indicios de maltrato",
      "Apoyo de los compañeros=Factor que protege con más fuerza que el de los padres",
      "Ocasiones de autonomía=Pequeños problemas que el niño resuelve con un adulto cerca"
    ],
    g: [
      "Lereya et al. (2013) reunieron ___ estudios sobre crianza y acoso.|70|7|700",
      "El dato de la sobreprotección no permite saber qué fue ___.|antes|peor|mejor",
      "La familia no evita que alguien ataque, pero ayuda a que el niño lo ___ antes.|cuente|olvide|provoque",
      "El maltrato en casa aumenta sobre todo el riesgo del ___ papel.|doble|único|tercer",
      "Cuando se detecta acoso conviene preguntar también por el ___.|hogar|deporte|uniforme"
    ],
    tf: [
      "Se ha demostrado que la sobreprotección de la madre causa el acoso.|F|Solo hay una asociación pequeña, y muchos padres protegen más porque ya hay un problema.",
      "Un niño con una enfermedad puede necesitar más protección y estar más expuesto.|V",
      "El apoyo de los padres se asocia a menos acoso.|V",
      "El maltrato en casa no guarda relación con sufrir acoso en la escuela.|F|Aumenta el riesgo, sobre todo el de estar en los dos papeles."
    ],
    q: [
      "Una profesora dice a una madre que su hijo sufre acoso por protegerlo demasiado. ¿Qué error comete?|Convertir una asociación en culpa|Usar un dato inventado|Hablar con la familia|No se sabe qué ocurrió primero y el mensaje añade culpa.",
      "En una entrevista por acoso aparecen indicios de maltrato en casa. ¿Qué corresponde?|Comunicarlo, como exige la ley|Anotarlo y esperar|Hablarlo solo con el niño|La Ley Orgánica 8/2021 obliga a comunicar la violencia contra menores.",
      "¿Qué característica protege más claramente?|Hablar y escuchar en casa|Prohibir todas las salidas|Exigir buenas notas|La comunicación y el afecto se asocian a menos riesgo.",
      "¿Qué sugiere con prudencia el dato de la sobreprotección?|Dejar resolver pequeños problemas|No ayudar nunca al hijo|Vigilarlo en todo momento|La autonomía con un adulto cerca parece útil."
    ],
    inc: [
      "Sobre la familia de quien sufre acoso|La familia lo provoca|El afecto protege|Su apoyo ayuda a recuperarse|El acoso lo decide quien acosa."
    ],
    seq: [],
    cls: [
      "¿Aumenta el riesgo o protege?|Aumenta: negligencia; gritos y castigos físicos; no saber con quién va|Protege: escuchar cada día; afecto; supervisión con confianza"
    ] },
  { t: "Cuando ocurre entre hermanos",
    tip: "Las peleas entre hermanos enseñan a negociar. Otra cosa es que uno humille o golpee al otro de forma repetida sin que pueda evitarlo. Hasta un 40 % de los niños está expuesto a ese acoso, que aumenta el riesgo fuera de casa. Ayuda parar, proteger y no repartir la culpa al cincuenta por ciento.",
    v: [
      "Acoso entre hermanos=Humillación o golpes repetidos de uno a otro que no puede evitarlos",
      "Pelea normal=Choque en el que los papeles cambian y se aprende a negociar",
      "«Son cosas suyas»=Frase que tapa el problema dentro de casa",
      "Crianza dura=Factor familiar con más peso en la agresión entre hermanos",
      "Tippett y Wolke (2015)=Estudiaron la relación entre hogar y agresión entre hermanos",
      "Sin sitio donde descansar=Situación de quien lo sufre en casa y en clase",
      "Siempre pierde el mismo=Señal de que no es una pelea más",
      "Comparar a los hermanos=Respuesta adulta que no ayuda"
    ],
    g: [
      "Hasta un ___ de los niños está expuesto a acoso entre hermanos.|40 %|10 %|90 %",
      "El acoso entre hermanos ___ el riesgo de acoso entre iguales.|aumenta|reduce|anula",
      "Una señal de alarma es que uno de los dos evite quedarse a ___ con el otro.|solas|cenar|jugar",
      "Una crianza positiva ___ la agresión entre hermanos.|reduce|aumenta|provoca",
      "Repartir la culpa al cincuenta por ciento ___ a quien lo sufre.|desprotege|ayuda|premia"
    ],
    tf: [
      "Toda pelea entre hermanos es acoso.|F|Lo es cuando se repite, hay humillación y uno no puede evitarlo.",
      "Sufrirlo en casa y en la escuela suma malestar.|V",
      "Pedir al mayor que dé ejemplo basta para resolverlo.|F|Hay que parar la conducta, proteger y marcar el límite.",
      "La consulta por acoso debe incluir una pregunta sobre los hermanos.|V"
    ],
    q: [
      "Nora, de 8 años, dice que en el cole la llaman «rata». ¿Qué pregunta aporta más?|«¿Te lo dicen también en otro sitio?»|«¿Por qué te lo llaman?»|«¿Tú qué les llamas?»|En el ejemplo, el mote había nacido en casa.",
      "¿Qué señal apunta a acoso entre hermanos?|Sigue aunque el otro llore|Se turnan para ganar|Discuten por el mando|Continuar cuando el otro sufre indica que no es una pelea de juego.",
      "¿Qué respuesta es más adecuada?|Parar, proteger y poner el límite|Dejar que lo arreglen solos|Castigar igual a los dos|La culpa no se reparte cuando uno hace daño al otro.",
      "¿Qué factor pesa más en la agresión entre hermanos?|La crianza|El orden de nacimiento|El tamaño de la casa|La calidad de la crianza era el factor familiar más fuerte."
    ],
    inc: [
      "Sobre el acoso entre hermanos|Es inofensivo si son pequeños|Se asocia a problemas emocionales|Puede salir al colegio|Se asocia a malestar también por sí mismo."
    ],
    seq: [],
    cls: [] },
  { t: "Ni culpables ni ajenas",
    tip: "Las familias de los dos lados llegan asustadas. Ayuda describir hechos y no juzgar, decir qué se hará y cuándo. Dos reglas: no juntar a las dos familias para que lo arreglen y no dar datos de un menor a la familia del otro. Quien se siente acusado se defiende y quien se siente necesario colabora.",
    v: [
      "Familia de quien lo sufre=Siente culpa y rabia, y necesita que se la crea",
      "Familia de quien acosa=Siente vergüenza y a menudo niega",
      "Describir hechos=Manera de hablar que evita juzgar al niño",
      "No juntar a las familias=Regla que evita enfrentamientos al principio",
      "No dar datos del otro=Regla que protege la intimidad de los menores",
      "«Estamos actuando»=Lo que se puede decir sin contar la sanción",
      "Castigo muy duro en casa=Respuesta que enseña lo mismo que se quiere corregir",
      "Informar a las familias=Componente de los programas con mejores resultados"
    ],
    g: [
      "Quien se siente acusado se ___.|defiende|entrega|alegra",
      "«En clase no hemos visto nada» es lo ___ que se puede decir a una familia.|peor|mejor|primero",
      "Con la familia de quien acosa ayuda hablar de ___ y no de etiquetas.|hechos|rumores|castigos",
      "Una buena pregunta en casa es si hay alguien en clase que esté siempre ___.|solo|cansado|hablando",
      "No se cuenta a una familia la ___ del otro menor.|sanción|existencia|edad"
    ],
    tf: [
      "Negar es una reacción habitual en la familia de quien acosa.|V",
      "Lo primero es reunir juntas a las dos familias.|F|Suele acabar en enfrentamiento. Conviene hablar por separado.",
      "La pregunta por el compañero que está solo llega también a quienes miran.|V",
      "Un castigo muy duro en casa es la mejor manera de corregir a quien acosa.|F|Enseña a imponerse por la fuerza. Ayudan el límite, la calma y la supervisión."
    ],
    q: [
      "¿Qué frase abre mejor la reunión con los padres de quien acosa?|«Ha quitado el sitio a un compañero dos semanas»|«Su hijo es un acosador y debe cambiar»|«¿Qué problemas tienen ustedes en casa?»|Describe un hecho. Las otras etiquetan o acusan.",
      "La familia de la víctima pregunta qué sanción tendrá el otro alumno. ¿Qué se responde?|«Estamos actuando y le informaré de lo suyo»|«Lo han expulsado tres días»|«Eso no le importa»|Se informa de la protección de su hijo sin dar datos del otro menor.",
      "Una madre llora y dice «cómo no me di cuenta». ¿Qué ayuda?|Agradecerle que lo cuente y dar un plan|Explicarle qué señales ignoró|Pedirle que se calme|Necesita que se la crea y saber qué se hará y cuándo.",
      "¿Por qué conviene no culpar a las familias?|Colaboran más|Así no se enteran|Lo prohíbe la ley|Además de ser más justo, hace más probable que ayuden."
    ],
    inc: [
      "En la reunión con una familia ayuda|Diagnosticar a su hijo|Decir cuándo se volverá a hablar|Escuchar sin prisa|El diagnóstico no corresponde a esa reunión."
    ],
    seq: [
      "Con la familia de quien lo sufre|Escuchar y creer>Explicar qué se hará>Decir quién lo hará>Fijar cuándo se vuelve a hablar"
    ],
    cls: [] }
] },
{ n: 6, t: "Por qué ocurre", cap: 2, pir: "media", mods: [
  { t: "No hay una causa, hay niveles",
    tip: "El acoso no tiene una sola causa. El modelo ecológico ordena los niveles: persona, familia, grupo de iguales, aula y escuela, y sociedad. Ninguno basta. La ventaja práctica es que no hace falta arreglarlo todo: mover una pieza afecta a las demás.",
    v: [
      "Modelo ecológico=Explica la conducta por niveles que se influyen entre sí",
      "Urie Bronfenbrenner=Autor de quien procede la mirada por niveles",
      "Espelage y Swearer (2003)=Aplicaron la mirada por niveles al acoso",
      "Cook et al. (2010)=Reunieron 153 estudios sobre la persona y el contexto",
      "Kljakovic y Hunt (2016)=Revisaron estudios de seguimiento con adolescentes",
      "Problemas de conducta=Factor repetido en quien acosa y en quien lo sufre",
      "«Es mala persona»=Error de explicarlo todo por el individuo",
      "«Es culpa de la sociedad»=Error de explicarlo todo por el entorno"
    ],
    g: [
      "El modelo ecológico procede de la obra de ___.|Bronfenbrenner|Bandura|Olweus",
      "El nivel más amplio del modelo es la ___.|sociedad|familia|persona",
      "Ningún nivel ___ por sí solo para explicar el acoso.|basta|existe|cuenta",
      "Un tutor no puede cambiar la sociedad, pero sí lo que pasa en su ___.|aula|ciudad|país",
      "Cook et al. (2010) reunieron ___ estudios.|153|15|1.530"
    ],
    tf: [
      "Para mejorar la situación hay que actuar en todos los niveles a la vez.|F|Los niveles se influyen: cambiar uno ya puede notarse.",
      "La impulsividad pertenece al nivel de la persona.|V",
      "Los prejuicios forman parte del nivel de la sociedad.|V",
      "El modelo ecológico busca la causa principal antes de intervenir.|F|Combina causas y permite empezar por una pieza concreta."
    ],
    q: [
      "Un tutor cambia los sitios y corta las risas. ¿En qué nivel actúa?|Aula y grupo|Sociedad|Familia|Son piezas que están en su mano.",
      "«Hasta que no cambie la sociedad, no hay nada que hacer.» ¿Qué problema tiene?|Lleva a no hacer nada|Es demasiado concreta|Culpa a la víctima|Explicarlo todo por el entorno paraliza.",
      "¿Qué factores hallaron Kljakovic y Hunt (2016) en los dos papeles?|Problemas sociales y de conducta|Altura y peso|Notas y curso|Se repetían en quien acosa y en quien lo sufre.",
      "¿Qué pregunta encaja con el modelo ecológico?|¿Qué lo favorece en cada nivel?|¿Quién es el malo?|¿Qué gen lo explica?|Mira la combinación de factores y no una sola causa."
    ],
    inc: [
      "Sobre las causas del acoso|Hay una que explica casi todo|Se combinan entre sí|El grupo cuenta|Las causas son varias y se influyen."
    ],
    seq: [
      "Del nivel más cercano al más amplio|Persona>Familia>Grupo de iguales>Aula y escuela>Sociedad"
    ],
    cls: [] },
  { t: "Poder y estatus: acosar sirve para algo",
    tip: "Acosar se mantiene porque a corto plazo da resultados: atención, risas, un puesto en el grupo. Por eso suele tener público y elegir a quien tiene pocos apoyos. Un castigo delante de todos puede aumentar el prestigio. Lo que quita poder es que el grupo deje de reír y que haya otra manera de contar.",
    v: [
      "Estatus=Posición y poder dentro del grupo",
      "Salmivalli (2010)=Explicó el acoso como estrategia para ganar y conservar posición",
      "Norma de popularidad=Conducta que una clase premia porque la tienen los más vistos",
      "Laninga-Wijnen (2020)=Estudió qué conductas se premian en las aulas adolescentes",
      "Distancia de poder=Diferencia entre los de arriba y los de abajo en una clase",
      "Público=Elemento sin el que el gesto pierde parte de su valor",
      "Castigo público=Respuesta que puede dar prestigio a quien acosa",
      "Otra manera de contar=Alternativa legítima a mandar haciendo daño"
    ],
    g: [
      "Las normas de popularidad agresivas surgen más donde hay mucha ___ de poder.|distancia|igualdad|rotación",
      "Acosar se mantiene porque a corto plazo da ___.|resultados|disgustos|sueño",
      "Suele elegirse a alguien con pocos ___.|apoyos|años|libros",
      "En algunas aulas los más populares son ___, y eso también se imita.|amables|invisibles|nuevos",
      "«Me expulsaron tres días» puede decirse con ___.|orgullo|miedo|pena"
    ],
    tf: [
      "Querer tener un lugar en el grupo es una necesidad legítima.|V",
      "Un castigo delante de toda la clase siempre resta poder a quien acosa.|F|Puede darle escenario y prestigio.",
      "Una novatada puede marcar quién manda sin que haya odio.|V",
      "Dar un cargo a quien acosa, sin que haya parado, es una buena forma de motivarlo.|F|Se lee como un premio. Primero tiene que parar y reparar."
    ],
    q: [
      "Las veteranas hacen cantar en ropa interior a las nuevas porque «es tradición». ¿Qué cambio ataca la causa?|Cambiar el rito de bienvenida|Buscar a la más culpable|Pedir a las nuevas paciencia|La entrenadora cambia la norma del grupo y la manera de tener un lugar.",
      "¿Por qué aumenta el acoso al pasar a Secundaria?|Se reorganiza la jerarquía|Hay más deberes|Los docentes son más jóvenes|Es un momento en que se disputa la posición.",
      "¿Qué quita más valor al gesto de quien acosa?|Que nadie ría|Que lo miren todos|Que lo graben|Sin público, la estrategia deja de ser rentable.",
      "Una clase premia a quien humilla y otra a quien ayuda. ¿Qué concepto lo explica?|La norma de popularidad|El punto de corte|La autoculpa|Cada aula valora conductas distintas según quién es popular."
    ],
    inc: [
      "Sobre el estatus|Nunca influye en el acoso|Puede ganarse siendo amable|Puede ganarse humillando|Es una de las metas principales de quien acosa."
    ],
    seq: [],
    cls: [] },
  { t: "Cómo se apaga la conciencia",
    tip: "Casi todos saben que humillar está mal. Bandura llamó desconexión moral a los mecanismos que suspenden esas normas: eufemismo, comparación ventajosa, difusión de la responsabilidad, minimizar el daño, deshumanizar y culpar a la víctima. También los usan testigos y adultos. Ayuda devolver una pregunta en privado.",
    v: [
      "Desconexión moral=Mecanismos que permiten hacer daño sin sentirse responsable",
      "Albert Bandura=Autor de la teoría sobre cómo se suspenden las propias normas",
      "Lenguaje eufemístico=Llamar «broma» a una humillación",
      "Comparación ventajosa=«Otros le pegan, nosotros solo le quitamos el balón»",
      "Difusión de responsabilidad=«Lo hacíamos todos»",
      "Deshumanización=Nombrar a alguien como un animal o una cosa",
      "Culpar a la víctima=«Se lo ha buscado»",
      "Gini et al. (2014)=Hallaron una relación de ,28 entre estos mecanismos y la agresión"
    ],
    g: [
      "«Era una broma» es un ejemplo de ___.|eufemismo|deshumanización|comparación",
      "«Es una rata» es un ejemplo de ___.|deshumanización|eufemismo|difusión",
      "En Gini et al. (2014), la relación era más fuerte en ___.|adolescentes|niños|docentes",
      "Las preguntas que reconectan se hacen en ___ y sin ironía.|privado|público|voz alta",
      "El sermón falla porque todos están de acuerdo con el ___.|valor|castigo|horario"
    ],
    tf: [
      "Solo quien acosa usa mecanismos de desconexión moral.|F|También aparecen en testigos, docentes y familias: «no es asunto mío».",
      "«¿Él se reía?» es una pregunta que ayuda a reconectar.|V",
      "Desconexión moral y disonancia cognitiva son lo mismo.|F|La disonancia es el malestar por una contradicción. La desconexión evita sentirlo.",
      "Una mayor desconexión moral se asocia a más agresión.|V"
    ],
    q: [
      "«Solo le quitamos el balón, otros le pegan.» ¿Qué mecanismo es?|Comparación ventajosa|Deshumanización|Eufemismo|Se compara con algo peor para que lo propio parezca leve.",
      "Un alumno dice «todos lo hacíamos». ¿Qué pregunta ayuda más?|«¿Y qué hiciste tú?»|«¿No te da vergüenza?»|«¿Quién empezó?»|Devuelve la parte propia sin humillar.",
      "Un docente piensa «si le hago caso será peor». ¿Qué está haciendo?|Justificar que no actúa|Aplicar el protocolo|Proteger a la víctima|Es la misma desconexión con voz adulta.",
      "¿Por qué no conviene preguntar delante del grupo?|Se defenderá y no pensará|Porque es ilegal|Porque no lo oirán|El público convierte la pregunta en un duelo."
    ],
    inc: [
      "Son mecanismos de desconexión moral|Pedir perdón por el daño|Culpar a la víctima|Quitar importancia|Reconocer el daño es lo contrario de desconectarse."
    ],
    seq: [],
    cls: [
      "¿Qué mecanismo es?|Eufemismo: solo era una broma; estábamos jugando|Culpar a la víctima: se lo ha buscado; es que provoca|Difusión: lo hicimos todos; yo solo miraba"
    ] },
  { t: "Un aula que lo favorece o lo frena",
    tip: "Dos clases parecidas pueden tener niveles muy distintos de acoso. Lo favorecen normas que solo están en el papel, respuestas que dependen de quién sea, la ironía de un adulto y los espacios vacíos. Lo frenan una respuesta rápida, tranquila y previsible y un mensaje compartido. Los alumnos leen a los adultos.",
    v: [
      "Clima escolar=Calidad de las relaciones, las normas y la seguridad de un centro",
      "Norma en el papel=La que no se cumple en el pasillo",
      "Ironía de un adulto=Ejemplo que da permiso para burlarse",
      "Respuesta previsible=La que es igual sea quien sea el alumno",
      "Espelage et al. (2014)=Vieron que el compromiso del centro se asocia a menos agresión",
      "Demol et al. (2020)=Presentaron escenas con distintas reacciones del docente",
      "Corregir a quien acosa=Reacción que hacía esperar menos acoso y contar más",
      "Cuatro segundos=Lo que dura una corrección breve y tranquila"
    ],
    g: [
      "Ante lo pequeño ayuda una respuesta rápida, tranquila y ___.|previsible|secreta|irónica",
      "Si un profesor se ríe del torpe, da ___.|permiso|ejemplo bueno|descanso",
      "En Espelage et al. (2014), lo que más se asociaba a menos acoso era el ___ del centro.|compromiso|tamaño|uniforme",
      "Cada vez que un adulto pasa de largo, el grupo aprende una ___.|norma|lección de historia|excusa legal",
      "Los grupos de trabajo que ___ dan un papel a todos.|rotan|se repiten|compiten"
    ],
    tf: [
      "Los alumnos esperaban menos acoso si el docente corregía a quien acosa.|V",
      "Consolar a la víctima sin corregir a quien acosa daba la misma confianza.|F|Se mostraban más dispuestos a contarlo cuando el docente corregía.",
      "Da igual qué profesor lo vea, si la norma está escrita.|F|La norma funciona cuando todos responden igual.",
      "Una jerarquía muy marcada en el aula favorece el acoso.|V"
    ],
    q: [
      "Álex murmura «gordo» cuando Samuel sale a la pizarra. ¿Qué hace mejor la profesora?|«Aquí no se habla así», y sigue|No dice nada para no dar importancia|Para la clase y los enfrenta|Corrige sin exponer y habla con cada uno después.",
      "¿Qué convierte una corrección breve en norma?|Que ocurra siempre y con todos|Que sea muy severa|Que la oiga la dirección|La constancia enseña más que la dureza.",
      "¿Qué medida reduce las ocasiones de acoso?|Adultos en los espacios vacíos|Más exámenes sorpresa|Un cartel en la entrada|Los lugares sin nadie son los preferidos.",
      "¿Qué aprende el grupo si solo se corrige a los alumnos conflictivos?|Que depende de quién seas|Que la norma es para todos|Que el acoso se acaba|El alumno educado que acosa queda fuera de la mirada."
    ],
    inc: [
      "Frena el acoso en un aula|Motes simpáticos del profesor|Conocer bien a la clase|Un mensaje común del claustro|Un mote dicho por un adulto da permiso."
    ],
    seq: [],
    cls: [
      "¿Lo favorece o lo frena?|Lo favorece: espacios sin nadie; ironía del docente; normas solo en papel|Lo frena: respuesta rápida; grupos que rotan; claustro de acuerdo"
    ] }
] },
{ n: 7, t: "La culpa y el silencio", cap: 3, pir: "media", mods: [
  { t: "«Será por mi culpa»",
    tip: "Muchas víctimas piensan que es culpa suya. Culparse ordena el mundo: si es por algo que hago, quizá pueda evitarlo. La autoculpa conductual se refiere a lo que hice. La caracterológica, a cómo soy, y se asocia a más soledad, ansiedad y baja autoestima.",
    v: [
      "Autoculpa conductual=Atribuir lo ocurrido a algo que se hizo",
      "Autoculpa caracterológica=Atribuir lo ocurrido a la propia forma de ser",
      "Janoff-Bulman (1979)=Distinguió dos maneras de culparse",
      "Graham y Juvonen (1998)=Asociaron culpar al propio carácter con más malestar",
      "«No debí sentarme ahí»=Ejemplo de culpa referida a una conducta",
      "«Es que soy rara»=Ejemplo de culpa referida a la forma de ser",
      "Ordenar el mundo=Función que cumple culparse, porque hace creer que se puede evitar",
      "«Pues no te sientes ahí»=Respuesta adulta que confirma la culpa"
    ],
    g: [
      "La autoculpa referida a la forma de ser se llama ___.|caracterológica|conductual|cognitiva",
      "La culpa que más se asocia a soledad y ansiedad se dirige al ___.|carácter|grupo|lugar",
      "Culparse da la sensación de que se podría ___ lo ocurrido.|evitar|repetir|premiar",
      "Una conducta se cambia. Dejar de ser uno ___ no.|mismo|bueno|alto",
      "En el ejemplo, Alba cambió de zapatillas y de mochila, y el acoso ___.|siguió|terminó|se invirtió"
    ],
    tf: [
      "La culpa conductual es cierta porque señala la causa del acoso.|F|Sentarse en un sitio no causa la agresión. La decide quien acosa.",
      "Cuando muchos se ríen, es difícil creer que todos se equivocan.|V",
      "«Es que eres muy sensible» puede alimentar la autoculpa.|V",
      "La autoculpa caracterológica ofrece una salida clara: cambiar de conducta.|F|No ofrece salida, porque apunta a lo que uno es."
    ],
    q: [
      "«Me pasa porque soy un bicho raro.» ¿Qué tipo de culpa es?|Caracterológica|Conductual|Compartida|Se refiere a la forma de ser.",
      "Una niña dice «no debí llevar ese almuerzo». ¿Qué respuesta ayuda?|«Puedes llevar lo que quieras»|«Lleva otro mañana»|«Cómelo escondida»|Las otras dos confirman que el problema es suyo.",
      "¿Por qué culparse puede aliviar un poco?|Da sensación de control|Acaba con el acoso|Gusta a los compañeros|Pensar que ocurre porque sí da todavía más miedo.",
      "¿Qué enseña el caso de Alba?|Cambiarse no frena el acoso|Hay que cambiar más cosas|El almuerzo era la causa|El motivo es una excusa de quien acosa."
    ],
    inc: [
      "Sobre la autoculpa|Es rara en quien sufre acoso|Tiene dos tipos descritos|Puede venir de lo que dicen otros|Es frecuente, y el entorno a menudo la refuerza."
    ],
    seq: [],
    cls: [
      "¿Qué tipo de autoculpa es?|Conductual: no debí contestar; fui por ese pasillo|Caracterológica: soy un desastre; nadie podría quererme"
    ] },
  { t: "Vergüenza: un círculo que se cierra",
    tip: "La vergüenza dice que hay algo malo en mí y empuja a esconderse. Esconderse aísla y el aislamiento facilita más acoso: es un círculo. Culparse por la forma de ser predice más acoso después, y ocurre más donde el acoso es raro. Se puede entrar por varios puntos: nombrar, tener a alguien, sitios seguros y que los adultos actúen.",
    v: [
      "Vergüenza=Sentir que hay algo malo en uno y que los demás lo ven",
      "Culpa=Sentir que se ha hecho algo malo",
      "Esconderse=Conducta a la que empuja la vergüenza y que deja sola a la persona",
      "Círculo=Malestar que aísla y aislamiento que facilita más acoso",
      "Schacter et al. (2015)=Vieron que culpar al propio carácter predice más acoso",
      "Schacter y Juvonen (2015)=Estudiaron a 5.991 alumnos de 26 centros",
      "«Aquí hay un problema»=Lo que se puede pensar cuando le pasa a mucha gente",
      "Nombrar lo que pasa=Primer punto para romper el círculo"
    ],
    g: [
      "La culpa se refiere a lo que se hizo y la ___ a lo que se es.|vergüenza|rabia|envidia",
      "La culpa dirigida al carácter aumentaba más donde el acoso era ___.|raro|frecuente|físico",
      "Culparse por la forma de ser predecía ___ acoso después.|más|menos|ningún",
      "Tener un solo ___ ya cambia la escena.|amigo|examen|móvil",
      "Subir la autoestima no sirve si el acoso ___.|sigue|acaba|se cuenta"
    ],
    tf: [
      "Si el acoso es raro en un centro, quien lo sufre puede culparse más.|V",
      "La vergüenza empuja a contarlo cuanto antes.|F|Empuja a esconderse, y eso deja más sola a la persona.",
      "El círculo solo se rompe trabajando con la víctima.|F|Ayudan también los amigos, los sitios seguros y la respuesta adulta.",
      "Ver que la conducta del otro tiene respuesta convence más que una frase.|V"
    ],
    q: [
      "Un centro tiene muy pocos casos. ¿Qué riesgo corre quien lo sufre?|Pensar que el problema es él|Recibir demasiada ayuda|Hacerse popular|Si solo me pasa a mí, es fácil culparse.",
      "¿Qué diferencia hay entre culpa y vergüenza?|Hacer algo malo o ser malo|La edad a la que aparecen|La culpa se ve en la cara|La vergüenza afecta a la imagen de uno mismo.",
      "Un niño dice «solo me pasa a mí». ¿Qué ayuda?|«Esto tiene nombre y le pasa a más gente»|«Será por algo que haces»|«No pienses en ello»|Nombrarlo saca el problema de la propia persona.",
      "¿Qué recurso ofrece un sitio seguro?|Una actividad con otra gente|Un recreo a solas|Un cambio de apellido|Permite ser de otra manera fuera del grupo que daña."
    ],
    inc: [
      "Ayuda a romper el círculo|Pedirle que disimule|Encontrar un amigo|Que los adultos actúen|Disimular mantiene la soledad y el silencio."
    ],
    seq: [
      "El círculo de la vergüenza|Sufre acoso>Siente vergüenza>Se esconde>Queda más solo>Es más fácil atacarle"
    ],
    cls: [] },
  { t: "Por qué no lo cuentan",
    tip: "El silencio es lo más común ante los adultos. De 1.266 víctimas, el 55,4 % se lo había contado a alguien, el 34,0 % a un adulto en casa y el 20,6 % a un docente. Pesan la vergüenza, el miedo, proteger a la familia o creer que no servirá. Lo cuentan más si creen que el docente hará algo.",
    v: [
      "Blomqvist et al. (2020)=Preguntaron a 1.266 víctimas a quién se lo habían contado",
      "Smith y Shu (2000)=Hallaron que el 30 % no se lo había dicho a nadie",
      "Cortes y Kochenderfer-Ladd (2014)=Vieron que se cuenta más si se espera que el docente actúe",
      "Proteger a la familia=Motivo para callar: «bastante tienen ya»",
      "Miedo a las represalias=Motivo para callar: que empeore",
      "Perder el móvil=Consecuencia temida que frena a muchos al contarlo",
      "No saber que es acoso=Motivo para callar cuando lo hace «su amiga»",
      "«No estarás solo en esto»=Promesa que sí se puede cumplir"
    ],
    g: [
      "Se lo había contado a un docente el ___ de las víctimas.|20,6 %|34,0 %|55,4 %",
      "En casa lo sabía un adulto en el ___ de los casos.|34,0 %|20,6 %|90 %",
      "Según Smith y Shu (2000), el ___ no se lo había dicho a nadie.|30 %|3 %|75 %",
      "Lo cuentan más si creen que el docente ___.|actuará|callará|cambiará",
      "Prometer que «todo se va a arreglar» es ___.|arriesgado|obligatorio|imposible de decir"
    ],
    tf: [
      "Quien lo contó solía valorar bien el resultado.|V",
      "Contarlo no tiene ningún riesgo de empeorar la situación.|F|Existe un riesgo pequeño. Por eso hay que seguir de cerca lo que pasa después.",
      "Si no lo cuenta, es que no es grave.|F|El silencio es frecuente también en casos graves.",
      "Algunos callan porque quien les hace daño es una supuesta amiga.|V"
    ],
    q: [
      "¿Qué haría más probable que un alumno hable con su tutora?|Ver que actúa en casos pequeños|Que sea muy simpática|Que ponga buenas notas|La confianza en que servirá pesa más que la simpatía.",
      "Un chico dice «no os lo conté porque bastante tenéis». ¿Qué motivo expresa?|Proteger a la familia|Miedo a represalias|Falta de memoria|Es una razón frecuente para callar.",
      "¿Qué promesa es honesta?|«Te avisaré antes de cada paso»|«Mañana ya no pasará»|«No se enterará nadie»|No se puede garantizar el resultado, pero sí el acompañamiento.",
      "¿Qué dato resume mejor Blomqvist et al. (2020)?|Uno de cada cinco se lo dijo a un docente|Casi todos lo cuentan en clase|Nadie lo cuenta en casa|El docente es a quien menos se recurre."
    ],
    inc: [
      "Motivos frecuentes para callar|Falta de vocabulario técnico|Vergüenza|Miedo a que empeore|Pesan la vergüenza, el miedo y la desconfianza."
    ],
    seq: [],
    cls: [] },
  { t: "Devolver la responsabilidad a su sitio",
    tip: "Decir «no es culpa tuya» funciona mejor con razones y hechos. Hay que separar el motivo que dan de la decisión que toman. Algunas frases devuelven la culpa sin querer. Enseñar recursos es útil si no se presentan como condición para que el acoso pare.",
    v: [
      "Motivo que dan=Rasgo que sirve de excusa a quien acosa",
      "Decisión que toman=Elección de hacer daño, de la que son responsables",
      "«¿Qué pasó justo antes?»=Alternativa a preguntar qué le había hecho él",
      "«Gracias por contármelo ahora»=Alternativa a reprochar que no lo contara antes",
      "Recurso ofrecido=Algo que puede servirle, sin ser su tarea parar el acoso",
      "Responsabilidad=No debe confundirse con la capacidad de aprender a responder",
      "Culpa de los adultos=Necesita un espacio propio, no delante del niño",
      "El mejor amigo=Comparación que ayuda a verse con más justicia"
    ],
    g: [
      "Alguien puede fijarse en unas gafas. Burlarse cada día es una ___.|elección|casualidad|obligación",
      "«Tienes que hacerte respetar» devuelve la ___ sin querer.|culpa|calma|mochila",
      "Una buena pregunta es qué le diría a su mejor ___ si le pasara.|amigo|profesor|vecino",
      "Los recursos se ofrecen, pero no son la ___ para que el acoso pare.|condición|ayuda|historia",
      "Una madre que se culpa delante de su hijo le deja la tarea de ___.|consolarla|estudiar|dormir"
    ],
    tf: [
      "«¿Quién decidió tirarte la mochila?» separa el motivo de la decisión.|V",
      "Si se le enseña a responder y el acoso sigue, es que no ha practicado bastante.|F|Pararlo no es su tarea. Hay que evitar que se culpe también por eso.",
      "«¿Por qué no me lo dijiste antes?» es una buena primera frase.|F|Suena a reproche. Es mejor agradecer que lo cuente ahora.",
      "La frase «no es culpa tuya» gana fuerza si se apoya en ejemplos.|V"
    ],
    q: [
      "Un niño dice «es por mis gafas». ¿Qué pregunta ayuda?|«¿Se lo hacen a todos los que llevan?»|«¿Quieres quitártelas?»|«¿Son muy gruesas?»|Muestra que las gafas son una excusa.",
      "¿Qué frase conviene cambiar?|«¿Y tú qué le habías hecho?»|«¿Qué pasó justo antes?»|«Gracias por contármelo»|Coloca la causa en quien lo sufre.",
      "Alba vuelve a llevar el bocadillo que le gusta y dice «huele igual». ¿Qué ha cambiado?|Ya no se siente culpable|El olor del bocadillo|Las burlas eran ciertas|La culpa ha cambiado de sitio.",
      "¿Cómo presentar un entrenamiento en respuestas?|«Te puede ayudar; pararlo nos toca a nosotros»|«Si practicas, dejarán de hacerlo»|«Así no volverás a fallar»|Es un recurso y no una obligación."
    ],
    inc: [
      "Ayuda a devolver la responsabilidad|«Algo harías»|«Él decidió hacerlo»|«Tienes derecho a que te respeten»|Insinúa que la víctima lo provocó."
    ],
    seq: [],
    cls: [
      "¿Culpa o alivia?|Culpa: no le des motivos; aprende a que no te afecte|Alivia: te creo; él lo decidió; has hecho bien en contarlo"
    ] }
] },
{ n: 8, t: "Lo que deja el acoso", cap: 3, pir: "media", mods: [
  { t: "Ánimo, cuerpo y escuela",
    tip: "La tristeza y la ansiedad son las consecuencias mejor comprobadas. También hay más dolores y problemas de sueño, que son reales. El efecto en las notas es pequeño, así que unas buenas notas no descartan el acoso. Muchos niños salen adelante si se detiene pronto y tienen apoyo.",
    v: [
      "Problemas interiorizados=Ansiedad, tristeza o aislamiento, vividos hacia dentro",
      "Síntomas psicosomáticos=Dolores reales relacionados con el malestar emocional",
      "Gini y Pozzoli (2013)=Hallaron una OR de 2,39 para dolores y molestias físicas",
      "Nakamoto y Schwartz (2010)=Hallaron una relación pequeña con el rendimiento",
      "Moore et al. (2017)=Revisaron qué consecuencias tienen más apoyo causal",
      "Buenas notas=Dato que no permite descartar el acoso",
      "Dolor de los domingos=Molestia real cuya causa puede estar en el lunes",
      "Parar pronto=Lo que más reduce el daño, junto con el apoyo"
    ],
    g: [
      "La correlación entre acoso y rendimiento es ___.|pequeña|enorme|nula",
      "La OR de síntomas psicosomáticos en estudios de seguimiento era de ___.|2,39|1,00|0,50",
      "Los dolores de tripa por malestar son ___.|reales|fingidos|contagiosos",
      "Las señales sirven para preguntar, no para ___.|concluir|escuchar|observar",
      "Muchos niños salen adelante si hay ___ y se para pronto.|apoyo|silencio|castigo"
    ],
    tf: [
      "El efecto principal del acoso es el hundimiento de las notas.|F|La relación con el rendimiento es pequeña. Pesan más la tristeza y la ansiedad.",
      "El malestar y el acoso se alimentan mutuamente.|V",
      "Un niño brillante puede estar sufriendo acoso.|V",
      "Todas las víctimas quedan marcadas para siempre.|F|El daño varía y muchas se recuperan, sobre todo con apoyo."
    ],
    q: [
      "Una alumna saca sobresalientes y cada domingo le duele la tripa. ¿Qué conviene?|Preguntar cómo está en clase|Descartar el acoso por sus notas|Decirle que es teatro|Las notas no lo descartan y el dolor es real.",
      "¿Qué consecuencia tiene mejor apoyo en los estudios?|La depresión|La miopía|La baja estatura|Junto a la ansiedad, es de las mejor comprobadas.",
      "¿Qué reduce más el daño?|Detenerlo pronto|No hablar de ello|Esperar al verano|La duración es uno de los factores que más pesan.",
      "Un niño tiene dolores sin causa médica. ¿Qué se puede afirmar?|Hay que explorar qué le pasa|Sufre acoso seguro|Está mintiendo|Es una señal posible, pero no exclusiva."
    ],
    inc: [
      "Consecuencias bien comprobadas|Aumento de la inteligencia|Ansiedad|Problemas de sueño|No hay pruebas de nada parecido."
    ],
    seq: [],
    cls: [] },
  { t: "Suicidio y trauma: decirlo bien",
    tip: "El acoso aumenta el riesgo de ideas suicidas (OR 2,23) y de intentos (OR 2,55), pero nunca es la única causa. Preguntar con calma no provoca ideas. En el trauma, superar el punto de corte de un cuestionario no es un diagnóstico. En España, 024 y, si hay peligro, 112.",
    v: [
      "van Geel et al. (2014a)=Metaanálisis sobre acoso e ideas e intentos suicidas",
      "Holt et al. (2015)=Hallaron más riesgo suicida en todos los papeles",
      "Factor de riesgo=Algo que aumenta la probabilidad sin ser causa única",
      "024=Línea de atención a la conducta suicida, a cualquier hora",
      "112=Teléfono para un peligro inmediato",
      "Nielsen et al. (2015)=El 57 % de las víctimas superaba el corte en cuestionarios",
      "Idsøe et al. (2021)=Proponen mirar el trauma complejo y el desarrollo",
      "Cuestionario=Prueba que orienta, pero no da un diagnóstico"
    ],
    g: [
      "Las víctimas tenían una OR de ___ de ideas suicidas.|2,23|1,00|14,5",
      "El suicidio tiene siempre ___ causas.|varias|una o dos|claras",
      "En España, la línea de atención a la conducta suicida es el ___.|024|017|010",
      "Preguntar por las ideas de suicidio con calma no las ___.|provoca|cura|oculta",
      "La mayoría de las formas de acoso no cumple el criterio de ___ del DSM-5-TR para el TEPT.|exposición|edad|duración"
    ],
    tf: [
      "Preguntar por el suicidio mete la idea en la cabeza.|F|Preguntar con calma no la provoca y permite ayudar.",
      "El riesgo suicida aumenta también en quien acosa.|V",
      "El 57 % de las víctimas tiene un diagnóstico de TEPT.|F|Superaba el corte de un cuestionario, que no equivale a un diagnóstico.",
      "Decir que el acoso causó un suicidio simplifica y puede ser peligroso.|V"
    ],
    q: [
      "Un menor acosado dice que a veces piensa en morirse. ¿Qué se hace?|No dejarlo solo y buscar atención hoy|Esperar a la próxima cita|Pedirle que lo guarde en secreto|Se avisa a la familia y se busca ayuda el mismo día.",
      "¿Qué titular es más correcto?|«El acoso aumenta el riesgo suicida»|«El acoso la mató»|«El acoso no tiene que ver»|Es un factor entre varios.",
      "Un cuestionario de trauma sale alto. ¿Qué significa?|Que conviene evaluar mejor|Que tiene TEPT|Que exagera|El cuestionario orienta. El diagnóstico exige una evaluación.",
      "¿Qué papel mostraba más riesgo suicida?|Quien está en los dos lados|Quien solo mira|Quien defiende|El riesgo era mayor sobre todo en el doble papel."
    ],
    inc: [
      "Ante ideas de suicidio|Se promete no decirlo a nadie|Se pregunta con calma|Se busca atención ese día|No se puede guardar ese secreto."
    ],
    seq: [
      "Si dice que ha pensado en suicidarse|Escuchar con calma>No dejarlo solo>Avisar a la familia>Buscar atención ese mismo día"
    ],
    cls: [] },
  { t: "Cuánto dura",
    tip: "Algunas cohortes encuentran más depresión y ansiedad décadas después. Los diseños más estrictos, como los de gemelos, muestran un efecto causal que se reduce con el tiempo. Parte de lo que se ve a largo plazo viene de vulnerabilidades previas. Por eso hay que detener el acoso y atender lo que ya había.",
    v: [
      "Cohorte=Grupo de personas al que se sigue durante años",
      "Takizawa et al. (2014)=Siguieron hasta los 50 años a británicos nacidos en 1958",
      "Copeland et al. (2013)=Siguieron a menores de Estados Unidos hasta la primera edad adulta",
      "Singham et al. (2017)=Compararon gemelos para aislar el efecto del acoso",
      "Schoeler et al. (2018)=Reunieron solo los diseños más estrictos",
      "Estudio de gemelos=Compara a personas que comparten genes y familia",
      "Vulnerabilidad previa=Lo que ya había antes del acoso y explica parte del malestar",
      "Efecto a largo plazo=0,06 en el metaanálisis más estricto"
    ],
    g: [
      "En los acosados con frecuencia, la OR de depresión en la edad adulta era de ___.|1,95|9,50|0,50",
      "En los diseños más estrictos, el efecto sobre ansiedad y tristeza era de ___.|0,27|2,70|0,06",
      "Con los años, el efecto del acoso suele ___.|reducirse|duplicarse|invertirse",
      "Comparar ___ ayuda a separar el acoso de la genética.|gemelos|colegios|vecinos",
      "Un riesgo doble de algo raro sigue siendo algo ___.|raro|seguro|falso"
    ],
    tf: [
      "La mayoría de quienes sufrieron acoso tiene un trastorno a los 50 años.|F|Hay más riesgo, pero la mayoría no lo tiene.",
      "Parte del malestar a largo plazo se debe a problemas previos.|V",
      "Los estudios más estrictos concluyen que el acoso no causa ningún daño.|F|Encuentran un efecto causal, mayor al principio.",
      "Las cohortes describen grupos y no destinos individuales.|V"
    ],
    q: [
      "Un gemelo sufrió acoso y el otro no. Si el primero está peor, ¿qué sugiere?|Que el acoso contribuye|Que los genes lo explican todo|Que la familia es la causa|Comparten genes y familia, así que la diferencia apunta al acoso.",
      "¿Qué conclusión práctica sacan estos datos?|Parar el acoso y atender lo previo|Esperar, porque se pasa solo|Tratar solo a la familia|El daño es real, y parte venía de antes.",
      "¿Por qué los estudios estrictos dan efectos menores?|Descuentan otros factores|Usan peores cuestionarios|Estudian a adultos|Separan lo que se debe al acoso de lo que iba con él.",
      "Una víctima pregunta «¿esto me marcará para siempre?». ¿Qué se puede decir?|«Hay más riesgo, y con apoyo suele mejorar»|«Sí, los datos lo demuestran»|«No, no deja nada»|Es honesto y da esperanza."
    ],
    inc: [
      "Sobre los efectos a largo plazo|Son iguales en todas las personas|Hay cohortes que los muestran|Se reducen en muchos casos|Varían mucho según la persona, el apoyo y la duración."
    ],
    seq: [],
    cls: [] },
  { t: "En quien acosa, en el doble papel y en quien mira",
    tip: "Quien acosa tiene más riesgo de conducta antisocial posterior. Quien está en los dos lados es quien peor evoluciona. Ver cada día una humillación también afecta. Al hablar de consecuencias: riesgo y no destino, decir qué lo reduce y no usarlas como amenaza.",
    v: [
      "Ttofi et al. (2011)=Asociaron acosar en la escuela con delinquir años después",
      "OR ajustada de 1,82=Riesgo de delinquir tras controlar otros factores de la infancia",
      "Personalidad antisocial=Riesgo aumentado en quien solo acosa, según Copeland et al. (2013)",
      "Wolke et al. (2013)=No hallaron peor salud en quien solo acosa al controlar otros factores",
      "Doble papel=Grupo con peor evolución en casi todos los estudios",
      "Testigos=Personas que pueden sentir miedo y culpa por no actuar",
      "«Te va a marcar»=Frase que convierte un riesgo en amenaza",
      "Intervenir con quien acosa=Acción que también le ayuda a él"
    ],
    g: [
      "Acosar se asocia a más riesgo de ___ años después.|delinquir|dormir bien|ser elegido",
      "Al ajustar por otros factores, la OR de delinquir bajaba de 2,50 a ___.|1,82|0,10|5,00",
      "El grupo que peor evoluciona es el del ___ papel.|doble|primer|menor",
      "Conviene hablar de riesgo y no de ___.|destino|ayuda|apoyo",
      "El grupo que mira aprende que decide el más ___.|fuerte|amable|sabio"
    ],
    tf: [
      "Ver acoso a diario no afecta a los testigos.|F|Pueden sentir miedo, malestar y culpa.",
      "Quien acosa puede estar bien a corto plazo y tener riesgos después.|V",
      "Decir a quien acosa «acabarás en la cárcel» ayuda a que cambie.|F|Una amenaza no enseña otra conducta ni repara.",
      "Intervenir pronto con quien acosa también le beneficia.|V"
    ],
    q: [
      "¿Por qué el doble papel evoluciona peor?|Suma dificultades de los dos lados|Son siempre más pequeños|Nadie los acosa de verdad|Junta malestar, rechazo y conflictos, a veces con hogares duros.",
      "Óscar dice a Nuria «no te pegué, pero me reía». ¿Qué muestra?|Que reír también hace daño|Que no participó|Que era su amigo|Quien ríe refuerza, y la víctima lo recuerda.",
      "¿Cómo explicar las consecuencias a una familia?|Con riesgos y con lo que ayuda|Con el peor caso posible|Diciendo que no pasa nada|Ni asustar ni quitar importancia.",
      "¿Qué halló Copeland et al. (2013) en quien solo acosa?|Más riesgo antisocial|Más pánico|Más depresión|El pánico y la depresión destacaban en el doble papel."
    ],
    inc: [
      "Al hablar de consecuencias conviene evitar|Usarlas como amenaza|Decir qué reduce el riesgo|Hablar de probabilidades|La amenaza no protege ni a la víctima ni a quien acosa."
    ],
    seq: [],
    cls: [
      "¿A quién se refiere?|Quien acosa: más riesgo de delinquir; más conducta antisocial|Doble papel: peor evolución; más pánico y depresión|Testigos: miedo a ser el siguiente; culpa por callar"
    ] }
] }
);

// SAIMAP Psicología · Acoso escolar y ciberacoso · Unidades 09–12
window.COURSE.units.push(
{ n: 9, t: "Ver las señales y evaluar", cap: 3, pir: "baja", mods: [
  { t: "Lo que nota la familia",
    tip: "Ninguna señal demuestra el acoso. Importan los cambios y su suma: no querer ir al colegio, cosas rotas, dolores, tristeza, amigos que desaparecen o angustia con el móvil. El calendario orienta: si el malestar se va en vacaciones y vuelve en septiembre, algo pasa en la escuela.",
    v: [
      "Cambio=Lo que se sale de lo habitual en ese niño y pide una pregunta",
      "El calendario=Pista sobre si el malestar mejora en vacaciones",
      "«Me caí»=Explicación que a veces no encaja con la marca física",
      "Cosas que desaparecen=Ropa rota, material perdido o dinero que falta",
      "Amigos que se esfuman=No nombrar a nadie ni querer celebrar el cumpleaños",
      "El móvil pesa=Mirar la pantalla con angustia o dejar de usarla de golpe",
      "Comparar contextos=Ver si está mal con todo o solo al hablar del instituto",
      "Evitar el baño=Detalle de Samuel que llevó a mirar un sitio sin vigilancia"
    ],
    g: [
      "No hay una señal que ___ el acoso.|demuestre|acompañe|imite",
      "Más que una lista, importa el ___ respecto a lo habitual.|cambio|horario|precio",
      "Si el malestar desaparece en ___, conviene mirar la escuela.|vacaciones|clase|otoño",
      "Los dolores sin causa clara aparecen sobre todo por la ___ o el domingo.|mañana|siesta|noche del viernes",
      "Una marca con una explicación que no encaja puede indicar también violencia ___ de la escuela.|fuera|cerca|antes"
    ],
    tf: [
      "El mal humor de un adolescente indica acoso.|F|Es habitual a esa edad. Ayuda comparar si ocurre con todo o solo con el instituto.",
      "El malestar que vuelve en septiembre puede deberse a algo distinto del acoso.|V",
      "Pedir que lo lleven en coche puede ser una señal para preguntar.|V",
      "Si no aparece ninguna señal, se puede descartar el acoso.|F|Muchos menores disimulan. Su ausencia no permite descartarlo."
    ],
    q: [
      "Un niño está bien en agosto y vomita la primera semana de septiembre. ¿Qué haces?|Preguntar por el colegio|Darlo por acoso seguro|Esperar a las notas|El calendario orienta, pero no concluye.",
      "Samuel vuelve cada día corriendo al baño de casa. ¿Qué puede indicar?|Que evita el baño del centro|Que bebe demasiada agua|Que no le gusta su casa|Los baños son un lugar donde nadie vigila.",
      "Una adolescente está encerrada en su cuarto. ¿Qué pregunta ayuda a valorar?|¿Algo la sigue ilusionando?|¿Desde qué curso es así?|¿Por qué no es como antes?|Comparar contextos e ilusiones ayuda a distinguir la edad del problema.",
      "¿Qué conviene hacer con varias señales pequeñas juntas?|Preguntar con calma|Acusar a un compañero|Registrar su mochila|La suma invita a preguntar, no a concluir."
    ],
    inc: [
      "Señales que se notan en casa|Conocer el mote que usa la clase|No querer ir al colegio|Ropa rota|El mote se oye en el aula. La familia suele enterarse después."
    ],
    seq: [],
    cls: [] },
  { t: "Lo que ve la escuela",
    tip: "La escuela ve al niño con los demás. Señales: está solo, nadie lo elige, hay risas cuando habla, evita el baño o el vestuario. Una explosión puede ser el final de semanas de aguante. Hay que mirar los lugares, juntar piezas y comunicar la sospecha en un máximo de 24 horas.",
    v: [
      "Coordinador de bienestar=Figura que la Ley Orgánica 8/2021 prevé en todos los centros",
      "Mapa de lugares=Sitios del centro que los alumnos evitan",
      "Juntar las piezas=Reunir lo que sabe cada profesor por separado",
      "Explosión desproporcionada=Reacción que puede venir de quien llevaba semanas aguantando",
      "Plazo de 24 horas=Máximo para avisar a la dirección, según la guía de 2026",
      "Verlo entre compañeros=Ventaja de la escuela frente a la familia",
      "Quedarse cerca del adulto=Señal posible de soledad en el recreo",
      "Turnos de vigilancia=Medida barata que se ajusta según el mapa"
    ],
    g: [
      "El acoso sucede justo cuando el ___ no mira.|adulto|alumno|niño",
      "Ante una explosión conviene preguntar qué pasó ___.|antes|después|en casa",
      "La sospecha se comunica a la dirección en un máximo de ___ horas.|24|72|96",
      "La figura del coordinador de bienestar está en la Ley Orgánica ___.|8/2021|5/2000|10/1995",
      "Estar seguro es el resultado de mirar ___.|juntos|rápido|solos"
    ],
    tf: [
      "Hay que estar seguro antes de avisar a la dirección.|F|Basta la sospecha. La seguridad llega al mirar entre todos.",
      "Cada profesor puede tener una pieza sin ver el conjunto.|V",
      "Quien da el empujón que ve el adulto es siempre quien acosa.|F|Puede ser quien llevaba semanas soportándolo.",
      "Los alumnos suelen saber qué sitios del centro conviene evitar.|V"
    ],
    q: [
      "Un alumno tranquilo empuja a otro en la fila. ¿Qué se hace además de pararlo?|Averiguar qué venía pasando|Expulsarlo ese mismo día|Obligarles a darse la mano|Puede ser el final de una larga serie.",
      "Inglés sabe que Samuel ya no habla y el comedor, que come solo. ¿Qué falta?|Un sitio donde juntarlo|Más exámenes orales|Un comedor más grande|Las piezas sueltas solo cobran sentido reunidas.",
      "¿Qué medida barata sale de preguntar qué lugares evitan?|Cambiar los turnos de vigilancia|Cerrar el centro antes|Instalar más aulas|La presencia adulta se pone donde hace falta.",
      "Una profesora sospecha, pero no tiene pruebas. ¿Qué hace?|Lo comunica ese día|Espera a verlo ella misma|Pregunta delante de la clase|La guía pide avisar en un máximo de 24 horas."
    ],
    inc: [
      "Señales que puede ver un docente|Pesadillas por la noche|Nadie lo elige|Llega tarde a clase|Las pesadillas las nota la familia."
    ],
    seq: [],
    cls: [] },
  { t: "Señales en quien acosa y en el grupo",
    tip: "El acoso se ve mejor mirando hacia el otro lado. En quien acosa: desprecio por un compañero concreto, risas ante el daño, cosas que no son suyas. En el grupo: silencios repentinos, un nombre usado como insulto, un chat en el que falta uno. Ante la duda, se protege mientras se aclara.",
    v: [
      "Desprecio repetido=Hablar mal siempre del mismo compañero",
      "Versiones muy pulidas=Relatos en los que la culpa es siempre de otros",
      "«No seas Samuel»=Uso de un nombre como insulto",
      "Silencio repentino=Lo que ocurre en un grupo cuando entra un adulto",
      "Chat sin una persona=Pista de exclusión que un tutor puede preguntar",
      "Preguntar sin acusar=«Te he oído hablar varias veces de él. ¿Qué pasa?»",
      "Alternar papeles=Indicio de conflicto más que de acoso",
      "Proteger mientras se aclara=Regla cuando hay duda entre conflicto y acoso"
    ],
    g: [
      "Una buena pregunta de un tutor es si está todo el mundo en el ___.|grupo|patio|examen",
      "Aparecer con dinero que no es suyo puede ser una señal en quien ___.|acosa|estudia|mira",
      "Decir «no aguanta nada» es una forma de ___ el daño.|minimizar|reparar|medir",
      "Mientras se aclara la duda, se ___.|protege|castiga|calla",
      "Un asiento que nadie quiere ocupar es una señal en el ___.|grupo|hogar|comedor familiar"
    ],
    tf: [
      "Las señales en quien acosa demuestran que lo ha hecho.|F|Invitan a preguntar sin acusar. No prueban nada.",
      "Proteger de más una semana es menos grave que no proteger a tiempo.|V",
      "Si los papeles se alternan, es más probable que sea un conflicto.|V",
      "Basta con buscar señales en quien sufre el acoso.|F|El grupo y quien acosa también dan pistas, a menudo más claras."
    ],
    q: [
      "Un padre oye a su hijo burlarse siempre del mismo compañero. ¿Qué le dice?|«¿Qué pasa con él?»|«Eres un acosador»|«Eso no me lo cuentes»|Pregunta sin acusar y abre la conversación.",
      "La clase calla de golpe cuando entra la tutora. ¿Qué indica?|Que conviene mirar más|Que la respetan mucho|Que hay acoso seguro|Es una señal de grupo, no una prueba.",
      "¿Qué pregunta ayuda a separar conflicto y acoso?|¿Podría el otro hacer lo mismo?|¿Quién tiene mejores notas?|¿Cuántos años tienen?|Explora si hay desequilibrio de poder.",
      "Hay un chat de «toda la clase» en el que falta Inés. ¿Qué hace el tutor?|Mirar si hay exclusión|Crear otro sin decir nada|Pedirle que no se ofenda|Puede ser un descuido o un vacío organizado."
    ],
    inc: [
      "Señales en el grupo|Un alumno que duerme mal|Risas sin explicación|Un nombre usado como insulto|Dormir mal es una señal individual que se nota en casa."
    ],
    seq: [],
    cls: [
      "¿Dónde se ve la señal?|Quien acosa: esconde la pantalla; necesita mandar|Grupo: silencio si entra un adulto; asiento que nadie quiere|Quien lo sufre: evita el vestuario; pierde material"
    ] },
  { t: "Preguntar y medir",
    tip: "Se pregunta con cuestionarios, con preguntas a los compañeros y con entrevistas. El EBIPQ mide acoso y el ECIPQ, ciberacoso. Un cuestionario anónimo dice cuánto hay, no quién lo sufre. Ninguna prueba sirve para diagnosticar a un acosador ni para demostrar un caso.",
    v: [
      "EBIPQ=Cuestionario de 14 preguntas sobre sufrir y ejercer acoso",
      "ECIPQ=Cuestionario de 22 preguntas sobre el acoso en la red",
      "Cuestionario de Olweus=Da una definición y pregunta por la frecuencia",
      "Sociograma=Mapa de quién elige a quién dentro de un grupo",
      "Entrevista individual=Conversación con preguntas abiertas que permite comprender",
      "Cuestionario anónimo=Informa de cuánto ocurre, pero no de a quién",
      "Jacob Moreno=Autor asociado a la técnica sociométrica",
      "Punto de corte=Acuerdo sobre la frecuencia que cuenta como caso"
    ],
    g: [
      "El ___ mide el ciberacoso con 22 preguntas.|ECIPQ|EBIPQ|HBSC",
      "Un cuestionario anónimo sirve para ___, no para proteger a alguien esa semana.|planificar|acusar|diagnosticar",
      "Los resultados del sociograma no se ___ a la clase.|enseñan|aplican|deben",
      "En la consulta conviene preguntar por el acoso aunque el ___ sea otro.|motivo|horario|médico",
      "El punto de corte es un ___ entre investigadores.|acuerdo|error|secreto"
    ],
    tf: [
      "Existe una prueba que permite diagnosticar a un acosador.|F|Ninguna sirve para eso ni para demostrar un caso.",
      "El EBIPQ pregunta por sufrir y por ejercer acoso.|V",
      "Quien lo sufre una vez al mes no cuenta, porque no llega al corte.|F|El corte sirve para investigar. Quien lo sufre menos también necesita ayuda.",
      "Lo más útil es combinar varias maneras de preguntar.|V"
    ],
    q: [
      "En 1.º B un cuestionario anónimo da un 18 % de víctimas. ¿Qué permite?|Saber dónde mirar más|Saber quiénes son|Sancionar al grupo|Después harán falta observación y entrevistas.",
      "¿Qué técnica muestra a quién no elige nadie?|El sociograma|El EBIPQ|La entrevista clínica|Dibuja las elecciones y los rechazos.",
      "Un chico acude por dolores sin causa médica. ¿Qué pregunta no debe faltar?|Cómo le va con los compañeros|Cuánto mide su padre|Qué nota sacó en junio|El acoso puede estar detrás de otro motivo de consulta.",
      "Dos centros usan cuestionarios distintos. ¿Se pueden comparar sus cifras?|No, miden de otra manera|Sí, si son del mismo año|Sí, si son anónimos|Hay 41 instrumentos revisados y muy distintos entre sí."
    ],
    inc: [
      "Sobre los cuestionarios de acoso|Prueban un caso concreto|Son de autoinforme|Orientan la planificación|Estiman y orientan, pero no demuestran."
    ],
    seq: [],
    cls: [] }
] },
{ n: 10, t: "Prevenir de verdad", cap: 4, pir: "media", mods: [
  { t: "Qué funciona y cuánto",
    tip: "Los programas escolares funcionan, con efectos modestos. Gaffney y su equipo reunieron 100 evaluaciones y calculan en torno a un 18-20 % menos de alumnos que acosan. Fraguas y su equipo hallaron un efecto pequeño: 147 alumnos por cada caso evitado. Una charla suelta no es prevención.",
    v: [
      "Gaffney et al. (2021a)=Reunieron 100 evaluaciones de programas escolares",
      "Fraguas et al. (2021)=Analizaron 69 ensayos aleatorizados",
      "147 alumnos=Cuántos deben recibir el programa para evitar un caso",
      "15-16 %=Reducción aproximada de alumnos que sufren acoso",
      "18-20 %=Reducción aproximada de alumnos que acosan",
      "Charla suelta=Acción que abre la conversación, pero no previene por sí sola",
      "«Con el programa está hecho»=Lectura demasiado optimista de los datos",
      "«No funciona nada»=Lectura demasiado pesimista de los datos"
    ],
    g: [
      "Los efectos de los programas son favorables y ___.|modestos|enormes|nulos",
      "Fraguas et al. (2021) incluyeron solo ensayos ___.|aleatorizados|franceses|sin control",
      "El efecto sobre la salud mental fue de ___.|0,21|2,10|0,90",
      "En un centro de 600 alumnos se evitarían unos ___ casos.|cuatro|cuarenta|cien",
      "Los alumnos necesitan saber a quién ___, cómo y qué pasa después.|avisar|imitar|votar"
    ],
    tf: [
      "Después de un buen programa sigue habiendo algún caso de acoso.|V",
      "Una conferencia emotiva al año basta para prevenir.|F|Sin nada antes ni después, el lunes todo sigue igual.",
      "Un efecto pequeño carece de valor.|F|Llega a muchos alumnos a la vez y con un coste bajo.",
      "Los programas reducen el acoso que se ejerce y el que se sufre.|V"
    ],
    q: [
      "Un director dice «los programas no sirven». ¿Qué dato lo matiza?|Las 100 evaluaciones reunidas|La opinión de otro director|El número de carteles|La mejora media se repite en muchos países.",
      "Tras la charla anual, nadie sabe a quién avisar. ¿Qué cambiarías?|Enseñar cómo y a quién|Traer a alguien más famoso|Poner un vídeo más duro|Lo concreto y mantenido cambia más que lo emotivo.",
      "¿Qué significa que hagan falta 147 alumnos por caso evitado?|Que el efecto es pequeño|Que 147 dejan de sufrirlo|Que fracasa en 146 centros|Hay que aplicarlo a 147 para evitar un caso.",
      "Una clase termina un buen programa. ¿Qué toca después?|Seguir detectando casos|Dar el tema por cerrado|Repetir la encuesta a diario|Prevenir no sustituye a detectar y actuar."
    ],
    inc: [
      "Sobre la eficacia de los programas|Eliminan el acoso por completo|Tienen efectos modestos|Llegan a todo el alumnado|Lo reducen, pero no lo hacen desaparecer."
    ],
    seq: [],
    cls: [] },
  { t: "Los programas y sus ingredientes",
    tip: "El programa de Olweus nació en Noruega y fue el primero evaluado a gran escala. KiVa, de Finlandia, pone el foco en quienes miran. En España destacan TEI, ConRed, Asegúrate y Cyberprogram 2.0. El ingrediente principal es que todo el centro responda igual.",
    v: [
      "Programa Olweus=Pionero noruego con normas, supervisión y trabajo individual",
      "KiVa=Programa finlandés que pone el foco en quienes miran",
      "TEI=Alumnos mayores que acompañan a los pequeños",
      "ConRed y Asegúrate=Programas españoles sobre convivencia y redes",
      "Cyberprogram 2.0=Juegos cooperativos y análisis de casos",
      "Bowes et al. (2024)=Evaluaron KiVa en 118 centros británicos de Primaria",
      "Kärnä et al. (2011)=Gran ensayo finlandés con 78 centros",
      "Gaffney et al. (2021b)=Analizaron los ingredientes de los programas uno por uno"
    ],
    g: [
      "KiVa se creó en ___.|Finlandia|Noruega|España",
      "En el Reino Unido, KiVa redujo el acoso ___, pero no cambió la proporción de quienes acosan.|sufrido|digital|docente",
      "El primer programa evaluado a gran escala fue el de ___.|Olweus|Salmivalli|Bandura",
      "El TEI se basa en la tutoría entre ___.|iguales|docentes|padres",
      "El ingrediente que más destaca es implicar a todo el ___.|centro|barrio|curso"
    ],
    tf: [
      "El efecto del programa Olweus se mantenía años después en centros que lo aplicaban de forma continuada.|V",
      "Los estudios españoles tienen el mismo tamaño y diseño que el ensayo finlandés de KiVa.|F|Son más pequeños o sin reparto al azar de todos los centros.",
      "Un solo tutor entusiasta logra lo mismo que un centro entero.|F|Mejora su clase, pero el cambio del colegio exige que todos respondan igual.",
      "La respuesta del conserje y de la monitora de comedor también cuenta.|V"
    ],
    q: [
      "Un centro quiere un programa centrado en los testigos. ¿Cuál encaja?|KiVa|Cyberprogram 2.0|TEI|KiVa trabaja sobre todo con quienes miran.",
      "En un instituto, alumnos de 3.º acompañan a los de 1.º. ¿Qué modelo es?|TEI|ConRed|KiVa|Es la tutoría entre iguales.",
      "¿Cómo leer los estudios españoles?|Con prudencia|Como una prueba definitiva|Como un fracaso|Son prometedores, con diseños más limitados.",
      "¿Qué ocurrió en el ensayo británico de KiVa?|Un beneficio modesto|El acoso desapareció|El acoso aumentó|El acoso sufrido bajó del 20,3 al 17,7 %."
    ],
    inc: [
      "Forman parte del programa Olweus|Mediar entre quien acosa y la víctima|Normas claras|Reuniones de clase|La mediación entre iguales no es adecuada para el acoso."
    ],
    seq: [],
    cls: [
      "¿De dónde viene?|Noruega: programa Olweus; años ochenta|Finlandia: KiVa; foco en los testigos|España: TEI; Asegúrate; ConRed"
    ] },
  { t: "El día a día: clima y testigos",
    tip: "La prevención está en la rutina: pocas normas vividas, responder a lo pequeño, formar los grupos sin rechazos públicos y ocupar los espacios vacíos. A los testigos se les enseña a no dar público, acercarse, cortar si es seguro y avisar. Chivarse busca meter en un lío y avisar, sacar de él.",
    v: [
      "Normas vividas=Pocas, en positivo y recordadas a menudo",
      "Capitanes que eligen=Costumbre que convierte el rechazo en ceremonia pública",
      "Avisar=Contar algo para sacar a alguien de un lío",
      "Chivarse=Contar algo para meter a alguien en un lío",
      "No dar público=No reír, no grabar e irse",
      "Polanin et al. (2012)=Metaanálisis con un efecto de 0,20 al preparar testigos",
      "«¿Vienes?»=Palabra con la que un compañero se acerca a quien lo sufre",
      "Espacios vacíos=Baños, pasillos y cambios de clase sin un adulto"
    ],
    g: [
      "El acoso casi nunca empieza con una ___, sino con un mote que nadie corrige.|paliza|broma|mirada",
      "Al testigo se le enseña a avisar a un adulto con ___ y apellidos.|nombre|cargo|teléfono",
      "Cortar la situación se propone solo si el testigo se siente ___.|seguro|enfadado|mayor",
      "La empatía no basta si en ese grupo acosar sigue dando ___.|puntos|sueño|clases",
      "Las normas se redactan mejor con los ___.|alumnos|abogados|inspectores"
    ],
    tf: [
      "Una frase tranquila cada vez vale más que una gran bronca al trimestre.|V",
      "Avisar a un adulto y chivarse son lo mismo.|F|Avisar busca proteger. Chivarse busca perjudicar.",
      "Las normas cuanto más largas, mejor funcionan.|F|Funcionan pocas, claras y recordadas a menudo.",
      "Preparar a los testigos aumenta sus intervenciones a favor de la víctima.|V"
    ],
    q: [
      "En Educación Física siempre eligen el último a Omar. ¿Qué cambias?|La forma de hacer equipos|El deporte que practica|La nota que recibe|Al azar o con lista se evita un rechazo público semanal.",
      "Una alumna ve una burla y está sola. ¿Qué opción es más segura?|Irse y avisar|Empujar a quien acosa|Grabar la escena|No da público y busca a un adulto.",
      "¿Cómo mejorar un patio con una sola pista de fútbol para doce?|Ofrecer más cosas que hacer|Prohibir jugar a todos|Dejarlo sin vigilancia|Un patio con alternativas reduce la soledad y los roces.",
      "¿Cuál es la norma mejor redactada?|«Aquí nadie se queda solo»|«Prohibido molestar y otras 40»|«Se castigará todo»|Es breve, positiva y fácil de recordar."
    ],
    inc: [
      "Se enseña a los testigos a|Publicar el vídeo en la red|Acercarse después|Avisar a un adulto|Publicarlo aumenta el daño."
    ],
    seq: [],
    cls: [
      "¿Chivarse o avisar?|Avisar: lo cuento para que le ayuden; busco que pare|Chivarse: lo cuento para que lo castiguen; quiero meterlo en un lío"
    ] },
  { t: "Límites que conviene conocer",
    tip: "En la adolescencia los programas funcionan peor. Donde el acoso ha bajado, quienes siguen sufriéndolo pueden estar peor: es la paradoja del contexto saludable. Un programa a medias pierde fuerza. Y si al empezar suben los casos comunicados, puede ser una buena señal.",
    v: [
      "Yeager et al. (2015)=Vieron que la eficacia disminuye en los alumnos mayores",
      "Paradoja del contexto saludable=Peor estado de las víctimas que quedan donde el acoso baja",
      "Huitsing et al. (2019)=Estudiaron a víctimas de colegios donde el programa funcionó",
      "Fidelidad de aplicación=Grado en que se hace lo que estaba previsto",
      "Más casos comunicados=Dato que puede reflejar mayor confianza",
      "Encuesta anónima=Mejor medida que el número de partes",
      "«¿Quién sigue ahí?»=Pregunta necesaria cuando la media mejora",
      "Sermón=Mensaje que en los mayores puede provocar rechazo"
    ],
    g: [
      "La eficacia de los programas es menor en los alumnos ___.|mayores|pequeños|nuevos",
      "Si todos están mejor menos yo, me siento más ___.|solo|fuerte|visible",
      "Aplicar tres lecciones de diez afecta a la ___ del programa.|fidelidad|portada|edad",
      "Para saber si se mejora conviene comparar encuestas ___.|anónimas|firmadas|orales",
      "Con adolescentes funciona mejor respetar su ___.|autonomía|horario|silencio"
    ],
    tf: [
      "Si tras empezar suben los casos comunicados, el programa ha fracasado.|F|Puede que se confíe más y se cuente más.",
      "Un buen resultado medio no autoriza a cerrar el asunto.|V",
      "La paradoja significa que los programas aumentan el acoso.|F|Se refiere a cómo se sienten quienes siguen sufriéndolo.",
      "Algo sencillo y mantenido puede valer más que algo brillante y breve.|V"
    ],
    q: [
      "El colegio ha bajado mucho el acoso, y Noa sigue sufriéndolo. ¿Qué riesgo tiene?|Culparse más|Recibir demasiadas visitas|Dejar de ser víctima|Ver que todo mejora menos lo suyo la deja más sola.",
      "Un director se asusta porque hay más avisos. ¿Qué le dices?|Compara encuestas anónimas|Suspende el programa|Pide que avisen menos|El número de partes no mide bien el acoso.",
      "¿Qué enfoque encaja mejor con alumnos de 15 años?|Contar con alumnos influyentes|Repetir el cuento de Primaria|Dar un sermón más largo|Respeta su autonomía, aunque hay poca investigación.",
      "Un centro deja el programa a los dos meses. ¿Qué falla?|La fidelidad de aplicación|El punto de corte|La popularidad percibida|No se aplicó como estaba previsto."
    ],
    inc: [
      "Límites de la prevención|Solo sirve si no hay recreo|Cuesta más con adolescentes|Se pierde si se aplica a medias|No hay ninguna relación con suprimir el recreo."
    ],
    seq: [],
    cls: [] }
] },
{ n: 11, t: "Actuar cuando ocurre", cap: 4, pir: "media", mods: [
  { t: "Las primeras veinticuatro horas",
    tip: "En las primeras 24 horas se escucha y se protege, se comunica a la dirección, se informa por separado a las familias y se recoge información. A quien se señala como acosador se le entrevista al final. Se anotan hechos, no adjetivos. Bastan indicios o la comunicación del menor.",
    v: [
      "Escuchar y proteger=Primer paso ante un aviso",
      "Indicio=Señal razonable que basta para empezar a actuar",
      "Entrevistar al final=Lo que se hace con la persona señalada, para evitar represalias",
      "Anotar hechos=Escribir qué pasó, cuándo, dónde y quién estaba",
      "Cambio de sitio=Se aplica a quien acosa y no a quien lo sufre",
      "Familias por separado=Modo de informar que evita enfrentamientos",
      "Abrir un protocolo=Ponerse a mirar, sin declarar culpable a nadie",
      "Nota anónima=Aviso que también merece una respuesta"
    ],
    g: [
      "Lo primero es que no vuelva a ocurrir ___.|mañana|el próximo curso|en verano",
      "A la familia de quien lo sufre se la informa el ___ día.|mismo|quinto|último",
      "Las entrevistas empiezan por quien lo ___.|sufre|ejerce|cuenta a otros",
      "Se escribe lo que dijo cada uno entre ___.|comillas|risas|todos",
      "Abrir un protocolo no es declarar ___ a nadie.|culpable|alumno|testigo"
    ],
    tf: [
      "Se empieza hablando con quien acosa para conocer su versión.|F|Se hace al final, con datos y con la víctima protegida.",
      "La ley permite iniciar el protocolo con la mera comunicación del menor.|V",
      "Para proteger hay que tener pruebas.|F|Bastan los indicios. El protocolo sirve para averiguar y proteger.",
      "Un aviso anónimo también se atiende.|V"
    ],
    q: [
      "Llega una nota: «Mirad lo que le hacen a Lucas en el bus». ¿Qué se hace hoy?|Poner vigilancia en el bus|Buscar quién la escribió|Esperar otra nota|Primero se protege, y luego se habla con él y su familia.",
      "¿Cuál es una buena anotación?|«Martes, vestuario: le esconden la ropa»|«Es un niño muy manipulador»|«Son cosas entre ellos dos»|Recoge un hecho con fecha y lugar.",
      "Hay que separar a dos alumnos de la misma mesa. ¿A quién se mueve?|A quien acosa|A quien lo sufre|A los dos, para ser justos|Mover a la víctima se parece a castigarla.",
      "Se llama primero a quien acosa y vuelve a clase. ¿Qué puede pasar?|Represalias contra la víctima|Que se aburra en clase|Que el acoso prescriba|Por eso se le entrevista al final, con protección puesta."
    ],
    inc: [
      "En las primeras horas conviene evitar|Juntar a las dos familias|Avisar a la dirección|Dar un adulto de referencia|Se informa a cada familia por separado."
    ],
    seq: [
      "Del aviso a la decisión|Escuchar y proteger>Comunicar a la dirección>Informar a las familias>Recoger información>Valorar en equipo"
    ],
    cls: [] },
  { t: "Protocolo y ley en España",
    tip: "En España, la Ley Orgánica 8/2021 establece el deber de comunicar, los protocolos y el coordinador de bienestar. La responsabilidad penal del menor empieza a los 14 años. No hay un delito llamado acoso escolar: sus conductas pueden encajar en varios. La vía escolar y la penal pueden ir a la vez.",
    v: [
      "Ley Orgánica 8/2021=Norma de protección a la infancia frente a la violencia",
      "Ley Orgánica 5/2000=Regula la responsabilidad penal entre los 14 y los 17 años",
      "Menos de 14 años=Edad sin responsabilidad penal en España",
      "Deber de comunicar=Obligación de toda la ciudadanía ante la violencia contra un menor",
      "900 018 018=Teléfono contra el acoso escolar, gratuito y a todas horas",
      "017=Línea de INCIBE para problemas en internet",
      "116 111=Teléfono de ANAR para menores",
      "Trato degradante=Delito en el que pueden encajar algunas conductas de acoso"
    ],
    g: [
      "La responsabilidad penal del menor empieza a los ___ años.|14|12|16",
      "El teléfono contra el acoso escolar en España es el ___.|900 018 018|112|024",
      "La ley de protección a la infancia es la Ley Orgánica ___.|8/2021|5/2000|1/1996",
      "Denunciar no obliga al colegio a ___ su actuación.|parar|empezar|explicar",
      "Cada comunidad ___ tiene su propio protocolo.|autónoma|escolar|vecinal"
    ],
    tf: [
      "El Código Penal español tiene un delito llamado acoso escolar.|F|No existe con ese nombre. Las conductas pueden encajar en otros delitos.",
      "Si quien acosa tiene 13 años, el colegio no puede hacer nada.|F|No hay vía penal, pero actúan la escuela, la familia y protección de menores.",
      "El centro debe actuar aunque la familia no denuncie.|V",
      "Las familias pueden responder de los daños que causan sus hijos menores.|V"
    ],
    q: [
      "Una alumna de 15 años amenaza a otra. ¿Qué ley penal se aplicaría?|La Ley Orgánica 5/2000|El Código Penal de adultos|Ninguna, por ser menor|Se aplica entre los 14 y los 17 años.",
      "Un chico recibe amenazas en una red y su madre no sabe qué hacer. ¿Qué teléfono ayuda?|El 017|El 024|El 010|Es la línea de INCIBE para problemas en internet.",
      "Los padres preguntan si tienen que denunciar. ¿Qué hace el psicólogo?|Explica las vías sin presionar|Redacta la denuncia|Les aconseja no hacerlo|No sustituye al abogado y cuida del menor.",
      "¿Qué figura debe existir en todos los centros?|El coordinador de bienestar|El juez de convivencia|El policía escolar|La prevé el artículo 35 de la Ley Orgánica 8/2021."
    ],
    inc: [
      "La Ley Orgánica 8/2021 recoge|La edad penal de los 12 años|El deber de comunicar|Los protocolos en los centros|La edad penal es de 14 años y está en otra ley."
    ],
    seq: [],
    cls: [
      "¿Qué pasa según la edad?|Menos de 14: sin responsabilidad penal; protección de menores|De 14 a 17: ley penal del menor; medidas educativas|18 o más: Código Penal de adultos"
    ] },
  { t: "Con quien acosa y con el grupo",
    tip: "Con quien acosa se puede confrontar o hablar sin acusar. En el estudio finlandés, el acoso cesó en el 78 % de los casos tratados y las dos formas dieron resultados similares. Importan la conversación individual, los hechos, un mensaje claro, un compromiso concreto y el seguimiento. Con el grupo se trabaja sin nombrar el caso.",
    v: [
      "Confrontación=Decir con claridad que se sabe y que tiene que parar",
      "Enfoque sin acusación=Pedir ayuda para mejorar la situación, sin señalar",
      "Garandeau et al. (2014)=Compararon las dos maneras en centros con KiVa",
      "Compromiso concreto=Lo que hará mañana en el patio",
      "Seguimiento=Volver a hablar en una fecha fijada",
      "Reparación=Acción para compensar el daño causado",
      "Compañeros con influencia=Alumnos a los que se puede pedir que se acerquen a la víctima",
      "Asamblea sobre el caso=Actividad que puede ser una segunda humillación"
    ],
    g: [
      "El acoso cesó en el ___ de los casos tratados, según las víctimas.|78 %|20 %|99 %",
      "La confrontación iba mejor en casos ___ y en Secundaria.|recientes|antiguos|digitales",
      "La conversación con quien acosa es individual y sin ___.|público|hechos|fecha",
      "La reparación no exige que la víctima ___.|perdone|lo sepa|exista",
      "Con la clase se trabaja sin ___ el caso.|nombrar|cerrar|olvidar"
    ],
    tf: [
      "Una de las dos maneras de hablar funciona siempre mejor que la otra.|F|En conjunto dieron resultados similares.",
      "Las consecuencias ayudan más si se relacionan con el daño.|V",
      "Conviene hacer una asamblea sobre Lucas con Lucas delante.|F|Lo expone ante el grupo y puede humillarlo de nuevo.",
      "También se habla con quienes ríen o ayudan.|V"
    ],
    q: [
      "Diego dice «no haré nada» y el tutor insiste. ¿Qué busca?|Un compromiso comprobable|Que se sienta humillado|Una disculpa pública|«No reírme» es pequeño y se puede comprobar el viernes.",
      "¿Qué frase es de un enfoque sin acusación?|«¿Qué podrías hacer para ayudarle?»|«Sé lo que has hecho y se acaba hoy»|«Estás expulsado tres días»|Pide colaboración sin señalarlo como culpable.",
      "Un alumno rompió un estuche. ¿Qué consecuencia se relaciona con el daño?|Reponerlo|Copiar cien veces una frase|Quedarse sin excursión|Reparar lo roto conecta la consecuencia con lo ocurrido.",
      "Se ha hablado con quien acosa. ¿Qué falta?|Volver a hablar en una semana|Olvidar lo ocurrido|Contarlo a toda la clase|El seguimiento comprueba si el cambio es real."
    ],
    inc: [
      "La conversación con quien acosa incluye|Una etiqueta clara|Un mensaje de que esto para|Hechos concretos|Se habla de conductas y no de etiquetas."
    ],
    seq: [
      "Con quien acosa|Hablar a solas>Exponer los hechos>Decir que tiene que parar>Acordar un compromiso>Revisarlo en una fecha"
    ],
    cls: [] },
  { t: "Atender a quien lo ha sufrido",
    tip: "Lo primero es que el acoso pare. No hay todavía un tratamiento individual específico bien comprobado para víctimas: se trata lo que se encuentra, como ansiedad, depresión o trauma. La exposición solo se hace en situaciones seguras. Hay que volver a preguntar a las dos semanas, al mes y a los tres meses.",
    v: [
      "Que el acoso pare=Condición para que la terapia sirva de algo",
      "Terapia cognitivo-conductual=Opción con apoyo para la ansiedad o la depresión",
      "Lydecker (2022)=Propone adaptar al acoso el tratamiento centrado en el trauma",
      "Situación segura=Requisito antes de volver a los sitios evitados",
      "Plan de seguridad=Parte de la atención cuando hay riesgo suicida",
      "Doble papel=Se trabaja en los dos frentes a la vez",
      "Golpes que pasan a vacío=Transformación que obliga a seguir preguntando",
      "Rutinas en casa=Lo que la familia mantiene, sin convertir la cena en un informe"
    ],
    g: [
      "Muchas víctimas se recuperan cuando el acoso ___ y hay alguien cerca.|cesa|cambia|se graba",
      "Con síntomas de trauma se puede usar terapia centrada en el ___.|trauma|juego|grupo",
      "Hay que volver a preguntar a las dos semanas, al mes y a los ___ meses.|tres|doce|ocho",
      "El psicólogo pide permiso para hablar con la ___.|escuela|prensa|policía",
      "Temer a quien sigue haciendo daño no es un miedo ___.|irracional|real|normal"
    ],
    tf: [
      "Todas las víctimas necesitan terapia.|F|Muchas se recuperan cuando el acoso cesa y tienen apoyo.",
      "Falta un tratamiento individual específico bien comprobado para víctimas de acoso.|V",
      "Exponer a un niño a un pasillo donde aún le pegan es una buena técnica.|F|Primero hay que hacer seguro el lugar.",
      "El cierre del protocolo no significa que todo haya acabado.|V"
    ],
    q: [
      "Lucía está en terapia, pero cada mañana la siguen insultando. ¿Qué es prioritario?|Detener el acoso|Doblar las sesiones|Enseñarle a respirar mejor|La terapia vale poco si el daño continúa.",
      "Un niño tiene miedo al vestuario, ya vigilado y seguro. ¿Qué se puede hacer?|Volver poco a poco|Evitarlo para siempre|Obligarle a entrar solo|La exposición gradual tiene sentido cuando ya no hay peligro.",
      "A Marc ya no le pegan, pero nadie le habla. ¿Qué ha pasado?|El acoso ha cambiado de forma|El problema está resuelto|Marc se ha vuelto tímido|Por eso se sigue preguntando tras la intervención.",
      "Una chica sufre acoso y también acosa. ¿Cómo se la atiende?|En los dos frentes a la vez|Solo como víctima|Solo con sanciones|Si se separa, recibe mensajes contradictorios."
    ],
    inc: [
      "En la atención a quien lo sufrió|Parar el acoso es tarea suya|Se recuperan actividades|Se trabaja con la familia|Es tarea de los adultos."
    ],
    seq: [
      "Orden razonable de la atención|Que el acoso pare>Evaluar cómo está>Tratar lo que se encuentra>Volver a sitios seguros>Seguir preguntando"
    ],
    cls: [] }
] },
{ n: 12, t: "Lo que empeora las cosas", cap: 4, pir: "baja", mods: [
  { t: "«Son cosas de niños» y «defiéndete»",
    tip: "Quitar importancia enseña a no contarlo. «Devuélvesela» ignora el desequilibrio, puede acabar en heridas o en un castigo para la víctima y le deja sola la tarea. Se le pueden enseñar recursos como decir «para», irse y avisar, con un mensaje claro: nosotros nos ocupamos.",
    v: [
      "Minimizar=Quitar importancia a lo que se cuenta",
      "«No les hagas caso»=Consejo que ante el acoso suele significar aguantar",
      "«Devuélvesela»=Consejo que ignora el desequilibrio de poder",
      "Salmivalli, Karhunen y Lagerspetz (1996)=Preguntaron a compañeros qué hacía continuar el acoso",
      "Contraataque=Respuesta que, según los compañeros, podía mantener el acoso",
      "Decir «para», irse y avisar=Recursos que dan seguridad sin cargar con la tarea",
      "Amigos y confianza=Buenas razones para apuntarse a un deporte",
      "«Nosotros nos ocupamos»=Mensaje que acompaña a los recursos enseñados"
    ],
    g: [
      "Si pudiera defenderse con éxito, no sería ___.|acoso|valiente|alumno",
      "Ante una minimización, la próxima vez el niño no lo ___.|cuenta|olvida|repite",
      "El adulto puede ver solo el ___ de la víctima y castigarla a ella.|golpe|dibujo|silencio",
      "Ignorar puede servir con una burla ___.|suelta|diaria|grupal",
      "Parar el acoso es tarea de los ___.|adultos|hermanos|compañeros"
    ],
    tf: [
      "«A mí también me pasó y aquí estoy» puede hacer que el niño no vuelva a contarlo.|V",
      "Apuntarlo a defensa personal para que pegue resuelve el acoso.|F|El deporte puede dar amigos y confianza. Pegar no lo resuelve.",
      "Lo que vieron los compañeros prueba que la indiferencia funciona siempre.|F|Es su percepción, y no debe ser otra exigencia para la víctima.",
      "Enseñar a decir «para» es útil si no se le deja sola con la tarea.|V"
    ],
    q: [
      "Un abuelo dice «pégale tú más fuerte». ¿Cuál es el fallo principal?|Ignora el desequilibrio|Es demasiado moderno|Anima a contarlo|Si pudiera defenderse con éxito, no habría acoso.",
      "Un niño cuenta que lo insultan a diario. ¿Qué respuesta es mejor?|«Gracias. Vamos a pararlo»|«Tú ni caso, ya se cansarán»|«Algo les habrás dicho»|Agradece y compromete a los adultos.",
      "Se sigue el consejo de ignorar y el niño no puede. ¿Qué siente?|Que ha fallado otra vez|Que controla la situación|Que le da igual|No se puede decidir que algo no afecte.",
      "¿Cuál es una buena razón para apuntarse a judo?|Hacer amigos|Aprender a pegar en el patio|Asustar a la clase|El deporte puede dar un sitio donde estar bien."
    ],
    inc: [
      "Respuestas que empeoran la situación|«Te creo y vamos a actuar»|«Son cosas de niños»|«Defiéndete»|Creer y actuar es lo que ayuda."
    ],
    seq: [],
    cls: [
      "¿Ayuda o empeora?|Ayuda: gracias por contarlo; mañana hablo con el centro|Empeora: no les hagas caso; devuélvesela; son cosas de niños"
    ] },
  { t: "Mediar y hacer un careo",
    tip: "La mediación sirve en conflictos con poder parecido. En el acoso presupone una igualdad que no existe, reparte la responsabilidad y pone a la víctima ante quien teme. El careo es peor: la mayoría se retracta. Lo restaurativo puede plantearse más adelante, si ha cesado, hay reconocimiento y la víctima quiere.",
    v: [
      "Mediación=Acuerdo guiado entre dos partes con fuerzas parecidas",
      "Careo=Enfrentar a la víctima con quien la acosa para comparar versiones",
      "Revictimizar=Causar un daño nuevo por la forma de responder",
      "Práctica restaurativa=Busca reconocer y reparar el daño, de forma voluntaria",
      "Disculpa forzada=Perdón exigido por un adulto",
      "Reparar sin encuentro=Carta revisada, trabajo para el grupo o compromiso cumplido",
      "Retractarse=Lo que hace la mayoría cuando la obligan a decirlo a la cara",
      "Presuponer igualdad=Problema principal de mediar en un caso de acoso"
    ],
    g: [
      "La mediación es adecuada en conflictos con poder ___.|equilibrado|desigual|docente",
      "Según la guía de 2026, en el acoso el cara a cara puede ___.|revictimizar|educar|aclarar",
      "Un encuentro restaurativo exige que la víctima ___.|quiera|ceda|olvide",
      "En un careo, quien acosa puede entender que tiene vía ___.|libre|legal|lenta",
      "El perdón no se puede pedir como ___.|deber|regalo|palabra"
    ],
    tf: [
      "La mediación es una mala herramienta en cualquier situación.|F|Es útil en conflictos entre iguales. No lo es en el acoso.",
      "Si la víctima se retracta en un careo, queda probado que mentía.|F|Suele hacerlo por miedo.",
      "Se puede reparar el daño sin que haya un encuentro.|V",
      "Una disculpa forzada enseña a decir palabras que no se sienten.|V"
    ],
    q: [
      "Una tutora propone sentar juntos a Iván y a quien lo humilla para que lleguen a un acuerdo. ¿Qué objetas?|No hay igualdad entre ellos|Falta un tercer alumno|Debe hacerse en el patio|La víctima no tiene nada en lo que ceder.",
      "¿Cuándo puede plantearse un encuentro restaurativo?|Si ha cesado y la víctima quiere|El primer día, para aclararlo|Cuando lo pide quien acosa|Debe ser seguro, voluntario y preparado.",
      "«Dile a la cara lo que me has contado.» ¿Qué suele ocurrir?|Que se desdice|Que todo se aclara|Que el otro pide perdón|El miedo silencia, y el adulto cree que mentía.",
      "¿Qué alternativa a la disculpa forzada es mejor?|Un compromiso que se cumple|Un abrazo delante de todos|Una disculpa por megafonía|Repara con hechos y sin presionar a la víctima."
    ],
    inc: [
      "La mediación en un caso de acoso|Protege a la víctima del miedo|Reparte la responsabilidad|Supone que hay igualdad|La obliga a estar delante de quien teme."
    ],
    seq: [],
    cls: [
      "¿Se puede mediar?|Sí: dos amigas enfadadas por un trabajo; discusión por un turno|No: un grupo humilla a un compañero; amenazas repetidas a una alumna"
    ] },
  { t: "Castigar sin más, expulsar o cambiar de centro",
    tip: "El castigo automático y duro no mejora de forma clara la seguridad ni el clima, según la revisión de la Asociación Americana de Psicología de 2008. Hacen falta consecuencias, con conversación, reparación y seguimiento. Cambiar de centro a la víctima puede ser una salida para ella, pero no la solución del colegio.",
    v: [
      "Tolerancia cero=Castigo automático y duro ante cualquier falta",
      "Revisión de la APA=Informe de 2008 que contradijo lo que se esperaba de esas normas",
      "Expulsión=Medida que puede dar tiempo libre y prestigio",
      "Castigo sin más=Enseña sobre todo a que no le pillen",
      "Cambio de centro=Puede aliviar a la víctima, pero deja igual al grupo",
      "«¿Qué va a cambiar aquí?»=Pregunta de la madre de Lucas que pone en marcha al centro",
      "Preparar la llegada=Un adulto de referencia y un compañero que lo reciba",
      "Avisar menos=Efecto de saber que pueden expulsar a alguien por contarlo"
    ],
    g: [
      "El castigo no funciona como ___ respuesta.|única|primera|buena",
      "Con normas muy duras, los alumnos ___ menos.|avisan|estudian|juegan",
      "El mensaje de trasladar a la víctima es que quien sobra es ___.|ella|el grupo|el tutor",
      "El ciberacoso se muda con el ___.|teléfono|pupitre|uniforme",
      "En casos graves puede ser necesario ___ a quien acosa para proteger a otro.|separar|premiar|ignorar"
    ],
    tf: [
      "La tolerancia cero mejora la seguridad de las escuelas, según la APA (2008).|F|Los datos tendían a contradecir lo que se esperaba de ella.",
      "Tiene que haber consecuencias para quien acosa.|V",
      "Cambiar de centro a la víctima siempre es un error.|F|A veces es la mejor salida para ese niño. El error es usarlo como solución del colegio.",
      "Conviene preguntar al niño qué quiere antes de decidir un cambio.|V"
    ],
    q: [
      "El centro propone a Lucas cambiar de colegio «por su bien». ¿Qué conviene preguntar?|¿Qué va a cambiar aquí?|¿Cuándo puede irse?|¿Hay plaza más cerca?|Si no cambia nada, el grupo buscará a otro.",
      "Expulsan una semana a quien acosa y nada más. ¿Qué es probable que aprenda?|A que no le pillen|A ponerse en el lugar del otro|A reparar el daño|Falta conversación, reparación y seguimiento.",
      "Una familia decide cambiar de centro. ¿Qué ayuda?|Un compañero que lo reciba|No contar nada a nadie|Llegar con el curso a medias|Preparar la llegada reduce la soledad.",
      "¿Por qué la tolerancia cero puede ocultar casos?|Los alumnos callan para no expulsar a nadie|Los docentes dejan de vigilar los pasillos|Las familias prefieren otra sanción más leve|Saber que el castigo será enorme frena los avisos."
    ],
    inc: [
      "Una buena consecuencia incluye|Humillación ante la clase|Reparación|Seguimiento|Humillar enseña lo mismo que se quiere corregir."
    ],
    seq: [],
    cls: [] },
  { t: "Errores de las familias y cómo reparar",
    tip: "Las familias asustadas pueden ir a hablar con los otros padres, contarlo en el chat de clase, interrogar o quitar el móvil. Ayuda escribir los hechos con fechas y pedir una reunión en el centro. Si ya hubo un error, se repara: reconocerlo, no explicarse demasiado y hacer algo distinto.",
    v: [
      "Contarlo en el chat=Error que hace público el caso y crea bandos",
      "Interrogar cada tarde=Error que lleva al niño a dejar de contarlo",
      "Quitar el móvil=Medida que la víctima vive como un castigo",
      "Escribir con fechas=Ayuda a la familia a presentar los hechos al centro",
      "Inspección educativa=A quién acudir si el centro no responde",
      "«Te quiero» y «esto para»=Dos mensajes que necesita a la vez el hijo que acosa",
      "Prometer un secreto=Error profesional cuando no se podrá guardar",
      "Rectificar=Reconocer el fallo y actuar de otra manera"
    ],
    g: [
      "La familia puede pedir una reunión con la tutora y la ___.|dirección|prensa|otra familia",
      "Actuar a ___ del niño rompe su confianza.|espaldas|favor|petición",
      "Al reparar un error, el niño no tiene que ___.|consolarnos|escucharnos|hablar",
      "Ante un hijo que acosa, un castigo enorme sin ___ no basta.|hablar|cenar|dormir",
      "Si el centro no responde, se acude a la ___ educativa.|inspección|biblioteca|asociación"
    ],
    tf: [
      "Hablar con los padres del otro niño en la puerta suele terminar mal.|V",
      "Quitarle el móvil a quien sufre acoso es la mejor protección.|F|Lo vive como un castigo y puede dejar de contarlo.",
      "Reconocer un error delante del niño resta autoridad.|F|Le muestra que se puede reconocer un daño y cambiar.",
      "Preguntar cada tarde «¿qué te han hecho hoy?» puede hacer que calle.|V"
    ],
    q: [
      "Un padre quiere escribir en el chat de la clase lo que le pasa a su hija. ¿Qué le propones?|Pedir cita en el centro|Escribirlo sin nombres|Mandar un audio largo|El chat hace público el caso y vulnera la intimidad.",
      "Le dijiste «no les hagas caso» y el acoso siguió. ¿Cómo lo reparas?|«Me equivoqué. Mañana voy al centro»|«Lo dije por tu bien y estaba cansada»|«Ya te avisé de que pasaría»|Reconoce, no se justifica y actúa.",
      "Una familia descubre que su hijo acosa. ¿Qué mensaje ayuda?|«Te quiero, y esto se acaba»|«Algo te habrá hecho el otro»|«No quiero volver a verte»|Une afecto y límite.",
      "Un menor pide al psicólogo que no cuente nada. ¿Qué error evitar?|Prometer silencio total|Explicar qué hay que contar|Acordar con él los pasos|Hay información que es obligatorio comunicar."
    ],
    inc: [
      "A la familia de quien lo sufre le ayuda|Encararse con el otro niño|Anotar fechas y hechos|Volver a la semana|Encararse acaba en pelea y a veces en denuncia."
    ],
    seq: [
      "Para reparar un error|Reconocerlo>No justificarse>Hacer algo distinto>Contarle qué ha pasado"
    ],
    cls: [] }
] }
);

// SAIMAP Psicología · Acoso escolar y ciberacoso · Unidades 13–16
window.COURSE.units.push(
{ n: 13, t: "Cuando el acoso se conecta", cap: 5, pir: "media", mods: [
  { t: "Qué es ciberacoso y qué no lo es",
    tip: "El ciberacoso entre iguales es una agresión intencionada y repetida por medios electrónicos contra quien no puede defenderse con facilidad. En internet una sola publicación puede repetirse mil veces. Casi siempre es el mismo acoso en otro lugar, y suele venir de conocidos, amigos o antiguos amigos.",
    v: [
      "Ciberacoso=Agresión por medios electrónicos contra quien no puede defenderse bien",
      "Smith et al. (2008)=Lo definieron a partir de la idea de Olweus",
      "Grooming=Engaño sexual de un adulto a un menor por internet",
      "Mishna et al. (2010)=Vieron que con frecuencia lo ejercen amigos o antiguos amigos",
      "Del Rey et al. (2012)=Hallaron que el presencial predecía el digital, y no al revés",
      "Discusión en un chat=Insultos de ida y vuelta entre personas con poder parecido",
      "Cuenta falsa=Fuente de poder que no depende de la fuerza",
      "Control de la pareja=Vigilancia por el móvil que se estudia en violencia de género"
    ],
    g: [
      "En la red, el poder puede venir de tener una ___ comprometida.|imagen|edad|nota",
      "Para muchos adolescentes, en internet un único ___ puede bastar.|incidente|amigo|perfil",
      "En el HBSC de 2022 lo había sufrido cerca del ___ de los adolescentes.|15 %|50 %|2 %",
      "El acoso presencial era el doble de ___ que el digital.|frecuente|largo|leve",
      "En un mensaje no se ve la ___ del otro.|cara|hora|letra"
    ],
    tf: [
      "Todo insulto en internet es ciberacoso.|F|Una discusión con insultos de ida y vuelta, por ejemplo, puede ser un conflicto.",
      "El grooming es lo mismo que el ciberacoso entre iguales.|F|Es un delito distinto en el que un adulto engaña a un menor.",
      "Una sola foto puede generar un daño repetido.|V",
      "En la muestra española, sufrir acoso presencial predecía sufrir ciberacoso.|V"
    ],
    q: [
      "Dos amigos discuten en un chat y los dos se insultan. ¿Qué es lo más probable?|Un conflicto|Ciberacoso|Grooming|Hay ida y vuelta, sin un desequilibrio claro.",
      "Una chica recibe insultos anónimos cada noche. ¿Dónde conviene mirar también?|En su clase|En otro país|En su lista de música|A menudo quien escribe por la noche está en el aula por la mañana.",
      "¿Por qué es difícil aplicar el criterio de repetición?|Un acto puede verse mil veces|Nadie guarda los mensajes|Los móviles borran las fechas|El acto es uno y el daño se repite.",
      "Un adulto se hace pasar por un chico de 14 años para pedir fotos. ¿Qué es?|Grooming|Ciberacoso entre iguales|Una broma pesada|Es un delito de un adulto contra un menor."
    ],
    inc: [
      "Sobre el ciberacoso entre iguales|Siempre lo hacen desconocidos|Se solapa con el presencial|Ha crecido en muchos países|Con frecuencia son compañeros o amigos."
    ],
    seq: [],
    cls: [
      "¿Qué situación es?|Ciberacoso: burlas diarias en un grupo; montajes con su cara|Otra cosa: discusión de ida y vuelta; adulto que engaña a un menor"
    ] },
  { t: "Lo que cambia la pantalla",
    tip: "Suler llamó efecto de desinhibición en línea a decir en internet lo que no se diría en persona. La pantalla añade falta de horario, alcance, permanencia, anonimato y menos señales de daño. Participar cuesta un toque: reenviar es participar. También deja un rastro que se puede guardar.",
    v: [
      "Desinhibición en línea=Decir en internet lo que no se diría cara a cara",
      "John Suler=Autor que describió en 2004 seis factores de ese efecto",
      "Permanencia=Lo publicado puede reaparecer meses después",
      "Alcance=Lo que veían diez puede verlo todo el instituto",
      "Sin horario=El acoso no acaba al salir de clase",
      "Menos señales de daño=Quien escribe no ve llorar al otro",
      "Reenviar=Gesto pequeño que también es participar",
      "Rastro=Ventaja de la pantalla, porque permite guardar pruebas"
    ],
    g: [
      "Suler describió ___ factores de la desinhibición en línea.|seis|dos|veinte",
      "En el informe de 2026, ___ de cada diez alumnos no veían cómplice a quien reenvía.|tres|nueve|cero",
      "Una captura puede ___ meses después.|reaparecer|caducar|envejecer",
      "El efecto de desinhibición se parece a la ___, pero incluye más factores.|desindividuación|disonancia|habituación",
      "Para algunos menores aislados, internet es donde encuentran gente ___ a ellos.|parecida|ajena|hostil"
    ],
    tf: [
      "La víctima de ciberacoso nunca sabe quién es.|F|En muchos casos lo sabe o lo intuye.",
      "Un «me gusta» en una burla puede ser una manera de participar.|V",
      "Lo que se publica desaparece si se borra.|F|Otros pueden haberlo guardado y volver a compartirlo.",
      "Desinhibición en línea y desindividuación se citan juntas, pero no son iguales.|V"
    ],
    q: [
      "Pau escribe algo cruel que nunca diría en persona. ¿Qué lo explica?|La desinhibición en línea|La autoculpa|El efecto Papageno|No ver al otro y el anonimato reducen los frenos.",
      "Una alumna dice «yo solo lo reenvié». ¿Qué le respondes?|«Reenviar también hace daño»|«Entonces no pasa nada»|«La culpa es del primero»|Cada reenvío amplía el alcance.",
      "¿Qué freno natural falta en la pantalla?|Ver el dolor del otro|La conexión rápida|El sueño|Sin esa señal cuesta más parar.",
      "¿Qué ventaja tiene el ciberacoso para quien quiere ayudar?|Se pueden guardar pruebas|Se resuelve solo|Hace menos daño|En el vestuario es una palabra contra otra. Aquí queda rastro."
    ],
    inc: [
      "La pantalla añade al acoso|Un final al salir de clase|Más alcance|Permanencia|Al contrario: no tiene horario."
    ],
    seq: [],
    cls: [] },
  { t: "Las formas del ciberacoso",
    tip: "Las aplicaciones cambian, las formas de hacer daño menos: hostigar, difamar, suplantar, exponer, excluir, grabar y manipular imágenes. En el informe de 2026 los rumores eran lo más nombrado (71 %) y la inteligencia artificial aparecía en el 23,5 % de los casos conocidos. La exclusión digital es la más difícil de demostrar.",
    v: [
      "Hostigar=Insultar o amenazar una y otra vez",
      "Difamar=Extender rumores o crear páginas para burlarse de alguien",
      "Suplantar=Actuar en la red con la identidad de otra persona",
      "Exponer=Publicar secretos, conversaciones o datos privados",
      "Exclusión digital=Sacar a alguien del grupo o pactar no contestarle",
      "Grabar y difundir=Provocar una humillación para colgarla",
      "Manipular imágenes=Crear montajes, vídeos o voces falsas",
      "Barlett y Coyne (2014)=Estudiaron las diferencias entre chicos y chicas según la edad"
    ],
    g: [
      "En el informe de 2026, la forma digital más nombrada eran los ___.|rumores|virus|sorteos",
      "La inteligencia artificial aparecía en el ___ de los casos conocidos.|23,5 %|71 %|3,5 %",
      "Abrir un grupo nuevo «sin él» es ___ digital.|exclusión|suplantación|difamación",
      "Publicar el teléfono de alguien para que lo molesten es ___.|exponer|excluir|suplantar",
      "Las diferencias entre chicos y chicas son ___.|pequeñas|enormes|inexistentes a cualquier edad"
    ],
    tf: [
      "Que Marta escriba «qué graciosos» indica que no le molesta.|F|Ha escrito una frase. Nadie ha visto cómo está.",
      "Una misma situación puede reunir varias formas de ciberacoso.|V",
      "La exclusión digital es la más fácil de demostrar.|F|No hay un mensaje que guardar, hay un silencio.",
      "Las pegatinas con la cara de alguien pueden ser una forma de burla repetida.|V"
    ],
    q: [
      "Crean un perfil con el nombre de Teo y escriben groserías. ¿Qué forma es?|Suplantación|Exclusión|Hostigamiento|Usan su identidad para dejarlo mal.",
      "«Me sacaron del grupo el viernes y el lunes no sabía de qué hablaban.» ¿Qué forma es?|Exclusión digital|Difamación|Suplantación|La dejan fuera de la vida del grupo.",
      "El tutor oye «si ella se ríe». ¿Qué conviene hacer?|Preguntarle a ella a solas|Dar el tema por cerrado|Reenviar la pegatina al claustro|Una respuesta en un chat no dice cómo se siente.",
      "¿Cuál es un ejemplo de exponer?|Publicar una conversación privada|Insultar en una partida|No contestar a alguien|Hace público algo que era privado."
    ],
    inc: [
      "Son formas de ciberacoso|Configurar la privacidad|Extender rumores|Crear vídeos falsos|Configurar la privacidad es una medida de protección."
    ],
    seq: [],
    cls: [
      "¿Qué forma es?|Difamar: un rumor; una encuesta cruel|Exponer: sus mensajes privados; su dirección|Excluir: un grupo sin él; pactar no contestarle"
    ] },
  { t: "Imágenes íntimas, inteligencia artificial y ley",
    tip: "En España, difundir imágenes íntimas sin permiso es delito, también al reenviarlas y aunque la persona las hubiera enviado. Si hay un menor puede tratarse de pornografía infantil. Una imagen falsa se trata con la misma seriedad. La AEPD tiene un canal prioritario para pedir la retirada urgente.",
    v: [
      "Artículo 197.7=Castiga difundir imágenes íntimas sin permiso",
      "Canal prioritario=Vía de la AEPD para retirar con urgencia imágenes sexuales o violentas",
      "Imagen falsa=Desnudo fabricado con una aplicación a partir de una foto vestida",
      "900 293 621=Teléfono de la AEPD para menores",
      "091 y 062=Policía Nacional y Guardia Civil",
      "Perfil falso=Cuenta con la imagen de otra persona, que puede ser delito",
      "«¿Para qué se la mandó?»=Reproche que frena al siguiente menor que necesite ayuda",
      "Mensajería privada=Límite del canal de la AEPD, que no puede borrar esos chats"
    ],
    g: [
      "Quien recibe una imagen íntima y la ___ también puede responder ante la ley.|reenvía|borra|denuncia",
      "Si aparece un ___ en una situación sexual, las penas son mayores.|menor|profesor|extraño",
      "La AEPD es la Agencia Española de Protección de ___.|Datos|Docentes|Denuncias",
      "Quien confió una foto no hizo daño. Quien la ___, sí.|difundió|recibió|olvidó",
      "El encaje legal de las imágenes falsas está ___.|cambiando|cerrado|prohibido"
    ],
    tf: [
      "Si ella envió la foto por voluntad propia, difundirla no es delito.|F|Hace falta su permiso para difundirla, no solo para recibirla.",
      "Un desnudo falso puede hacer tanto daño como uno auténtico.|V",
      "La AEPD puede ordenar que se borre algo de un chat privado de WhatsApp.|F|Su alcance es limitado en la mensajería privada.",
      "Explicar la ley a los alumnos ayuda si se hace sin amenazar.|V"
    ],
    q: [
      "Circula un desnudo falso de una alumna. ¿Qué hace el centro?|Actuar como si fuera real|Aclarar que es falso y ya|Pedirle que no suba fotos|El daño social no depende de que sea auténtico.",
      "Un padre dice «¿quién te manda enviar esa foto?». ¿Qué efecto tiene?|Hace que no pida ayuda|Evita que se difunda|Le da seguridad|La responsabilidad es de quien la difundió.",
      "Álvaro recibe una foto íntima de una compañera. ¿Qué debe hacer?|No pasarla y avisar|Pasarla a un amigo|Guardarla por si acaso|Reenviarla o conservarla puede tener consecuencias penales.",
      "¿A quién pedir la retirada urgente de un vídeo sexual publicado en una red?|A la AEPD|Al Ministerio de Sanidad|Al delegado de clase|Su canal prioritario sirve para eso, además de la red y la policía."
    ],
    inc: [
      "Sobre las imágenes íntimas|Reenviar no tiene consecuencias|Difundirlas exige permiso|Una imagen falsa también daña|También puede responder quien reenvía."
    ],
    seq: [],
    cls: [] }
] },
{ n: 14, t: "Daño, prevención y respuesta en la red", cap: 5, pir: "media", mods: [
  { t: "Lo que hace a quien lo sufre",
    tip: "El ciberacoso se asocia a tristeza, ansiedad, estrés, mal sueño e ideas suicidas. Tiene reacciones propias: vigilar el móvil, sentir que no hay refugio, desconfiar de todos y perder el control de lo publicado. Es un factor de riesgo, nunca la única causa, y el apoyo rápido ayuda.",
    v: [
      "Kowalski et al. (2014)=Reunieron 131 estudios y destacaron estrés e ideas suicidas",
      "Hamm et al. (2015)=Hallaron una relación constante con la depresión",
      "John et al. (2018)=Estudiaron el riesgo de autolesión y conducta suicida",
      "Vigilancia constante=Mirar el móvil cada poco y a la vez temerlo",
      "Sin refugio=Sensación de que el acoso llega hasta la cama",
      "Desconfianza general=Pensar que ha podido ser cualquiera",
      "Pérdida de control=No saber quién lo ha visto ni cuándo volverá",
      "Duelo por las redes=Perder también amigos y conversaciones al dejar de usarlas"
    ],
    g: [
      "Las víctimas tenían una OR de ___ de autolesionarse.|2,35|0,35|23,5",
      "El ciberacoso es un factor de ___ del suicidio, nunca la única causa.|riesgo|protección|diagnóstico",
      "Marta mira el móvil porque ___ lo que dicen es peor.|imaginarse|olvidar|escribir",
      "Quienes lo ejercen mostraban un riesgo suicida algo ___.|mayor|menor|imposible",
      "Muchos afectados salen adelante si hay apoyo y una respuesta ___.|rápida|pública|dura"
    ],
    tf: [
      "Mirar mucho el móvil siempre es adicción.|F|Puede ser miedo a lo que se está diciendo.",
      "Dejar las redes puede suponer perder también cosas buenas.|V",
      "Las consecuencias del ciberacoso son totalmente distintas a las del acoso presencial.|F|Se parecen mucho, con algunas reacciones propias.",
      "Quien lo ejerce y lo sufre a la vez suele estar peor.|V"
    ],
    q: [
      "Marta duerme con el móvil bajo la almohada. ¿Qué conviene primero?|Preguntarle qué teme ver|Quitárselo esa noche|Explicarle la adicción|Detrás puede haber miedo y no dependencia.",
      "¿Qué reacción es propia de no saber quién ha sido?|Desconfiar de todos|Dormir mejor|Hacer más amigos|Si puede ser cualquiera, nadie parece seguro.",
      "Un chico con ciberacoso dice que no quiere vivir. ¿Qué se hace?|Buscar atención ese día|Borrarle las redes|Esperar a que se calme|El riesgo suicida se atiende de inmediato.",
      "¿Qué hallaron Kowalski et al. (2014)?|Más estrés e ideas suicidas|Más rendimiento escolar|Ninguna relación con el malestar|Fue la asociación más clara en 131 estudios."
    ],
    inc: [
      "Consecuencias asociadas al ciberacoso|Mejor concentración|Soledad|Problemas de sueño|La concentración suele empeorar."
    ],
    seq: [],
    cls: [] },
  { t: "¿Es peor que el presencial?",
    tip: "No está claro que el ciberacoso sea peor. Las asociaciones simples apuntan a que sí, pero al separar los dos tipos aporta poco por sí solo. Aislado es muy raro. Conclusión práctica: ante un caso digital, preguntar por la clase, y ante uno presencial, por el móvil, sin restar gravedad a ningún caso.",
    v: [
      "Przybylski y Bowes (2017)=Analizaron a más de 110.000 adolescentes ingleses",
      "van Geel et al. (2014a)=Vieron una asociación más fuerte con las ideas suicidas",
      "John et al. (2023)=No hallaron efecto significativo cuando se daba solo",
      "Lee et al. (2026)=Hallaron una relación débil y estable en 27 estudios de seguimiento",
      "Solapamiento=Hecho de que los dos tipos de acoso suelan ir juntos",
      "Varianza explicada=Parte de las diferencias entre personas asociada a un factor",
      "5,0 %=Parte del bienestar que explicaba el acoso presencial",
      "Menos del 0,1 %=Parte del bienestar que explicaba el ciberacoso"
    ],
    g: [
      "El ciberacoso aislado afectaba a menos de uno de cada ___.|cien|dos|cinco",
      "Ante un caso digital hay que preguntar siempre qué pasa en ___.|clase|verano|internet",
      "Un promedio pequeño puede convivir con casos muy ___.|graves|leves|antiguos",
      "El acoso presencial explicaba ___ parte del bienestar que el digital.|más|menos|igual",
      "Si solo se ponen filtros, el ___ sigue igual.|patio|router|teclado"
    ],
    tf: [
      "Está demostrado que el ciberacoso es siempre peor que el presencial.|F|Los estudios que separan los dos no lo confirman.",
      "El ciberacoso sin acoso presencial es poco frecuente.|V",
      "Como el efecto medio es pequeño, los casos de ciberacoso son leves.|F|Algunos son devastadores, como la difusión de una imagen íntima.",
      "El ciberacoso no ha sustituido al acoso tradicional.|V"
    ],
    q: [
      "Una chica denuncia insultos en una red. ¿Qué pregunta no puede faltar?|¿Y en clase, qué tal?|¿Qué móvil tienes?|¿Por qué tienes redes?|Lo más probable es que ocurra también en persona.",
      "¿Cómo encajan los estudios que parecen contradecirse?|Los dos acosos van juntos|Unos mienten y otros no|Las redes ya no existen|Al separarlos, parte del daño es del acoso en conjunto.",
      "Un colegio gasta todo su plan en filtros de red. ¿Qué olvida?|El acoso del patio|El color de los carteles|La velocidad de la red|El acoso presencial es más frecuente y pesa más.",
      "¿Qué significa explicar el 5 % de la varianza?|Parte de las diferencias entre personas|Que lo sufre el 5 %|Que 5 de cada 100 mejoran|No es un porcentaje de víctimas."
    ],
    inc: [
      "Sobre el daño del ciberacoso|Ha reemplazado al presencial|Puede ser muy grave|Suele darse con el presencial|Conviven, y el presencial es más frecuente."
    ],
    seq: [],
    cls: [] },
  { t: "Prevenir en casa y en la escuela",
    tip: "Los programas reducen un poco el ciberacoso. En casa ayuda más la relación que el control secreto: interesarse, pactar normas, configurar juntos la privacidad y prometer que contarlo no hará perder el móvil. Prohibir los móviles en la escuela es una medida de organización, con pruebas mixtas sobre el acoso.",
    v: [
      "Polanin et al. (2022)=Reunieron 50 estudios sobre programas contra el ciberacoso",
      "Zurcher et al. (2018)=Asociaron la calidez de los padres a menos ciberacoso",
      "Mediación parental=Acompañar, hablar y poner normas sobre internet",
      "«No te quitaré el móvil»=Promesa por adelantado que facilita contarlo",
      "Espiar en secreto=Control que puede acabar con la confianza",
      "Prohibir móviles=Medida de organización con pruebas mixtas sobre el acoso",
      "Antes de reenviar=Momento de preguntarse si se tiene permiso",
      "Normas para todos=Pantallas fuera de la cena, también para los adultos"
    ],
    g: [
      "Los programas redujeron el ciberacoso ejercido con un efecto de ___.|−0,18|−1,80|0,81",
      "Un estilo ___ se asociaba a más ciberacoso.|autoritario|cálido|dialogante",
      "La mayor parte del ciberacoso ocurre ___ del horario escolar.|fuera|dentro|al inicio",
      "El control de los padres con los pequeños se explica y se va ___.|retirando|ocultando|endureciendo",
      "Antes de enviar conviene preguntarse si se lo diría a la ___.|cara|abuela|clase"
    ],
    tf: [
      "Mirar el móvil a escondidas es la mejor prevención a largo plazo.|F|Después cambiará la contraseña y dejará de contar.",
      "Los programas contra el acoso en general también reducen el ciberacoso.|V",
      "Está demostrado que prohibir los móviles en clase acaba con el ciberacoso.|F|Las pruebas son escasas y mixtas, y casi todo ocurre fuera del horario.",
      "Prometer que no perderá el móvil quita una razón para callar.|V"
    ],
    q: [
      "Un padre quiere leer los mensajes de su hija de 14 años sin decírselo. ¿Qué propones?|Hablar y pactar normas|Instalar una app oculta|Cambiarle el teléfono|La relación protege más que el control secreto.",
      "A Ana le llega un montaje de un compañero. ¿Qué es lo mejor?|No pasarlo y avisar|Reenviarlo a una amiga|Comentarlo con un emoji|Corta la cadena y busca ayuda.",
      "¿Qué frase abre más la puerta en casa?|«Enséñame eso tan gracioso»|«Dame el móvil ahora mismo»|«Seguro que algo escondes»|El interés facilita hablar.",
      "¿Cómo interpretar un efecto de −0,13 en ciberacoso sufrido?|Una mejora pequeña|Un empeoramiento|Una mejora enorme|Los programas ayudan, pero poco."
    ],
    inc: [
      "Ayuda a prevenir en casa|Un control secreto|Configurar juntos la privacidad|Normas pactadas|El secreto rompe la confianza si se descubre."
    ],
    seq: [],
    cls: [] },
  { t: "Qué hacer si ya ha pasado",
    tip: "Si ya ha pasado: calma y apoyo, no responder, guardar pruebas con fecha y cuenta, bloquear y denunciar, avisar a la escuela y pedir ayuda externa. Las imágenes sexuales de un menor no se copian ni se guardan. Por regla general no se quita el móvil a la víctima: se pacta un descanso.",
    v: [
      "Calma y apoyo=Primer paso cuando un menor lo enseña",
      "No responder=Evita alimentar la conversación",
      "Conservar pruebas=Capturas con fecha, hora y cuenta, sin difundirlas",
      "Imágenes sexuales de menores=Material que no se copia y se comunica a la policía o a la AEPD",
      "Descanso pactado=Pausa del teléfono acordada con el menor",
      "017=Línea de INCIBE para dudas técnicas y legales",
      "No difundir entre docentes=Cuidado que protege la intimidad de la víctima",
      "Comprobar que no reaparece=Parte del seguimiento en la red"
    ],
    g: [
      "Las pruebas se guardan ___ de bloquear o borrar.|antes|después|en lugar",
      "Si son compañeros, el centro actúa aunque ocurriera en ___.|casa|clase|el aula",
      "Si el descanso del móvil se impone, se vive como un ___.|castigo|premio|juego",
      "El centro no debe ___ el móvil de un alumno por su cuenta.|registrar|guardar|prohibir en clase",
      "Para dudas técnicas y legales está el ___ de INCIBE.|017|024|112"
    ],
    tf: [
      "Lo mejor es contestar con firmeza en cuanto llega un insulto.|F|Responder alimenta la conversación y puede volverse en contra.",
      "El protocolo de acoso del centro incluye el ciberacoso.|V",
      "Las imágenes sexuales de un menor se guardan como prueba.|F|No se copian ni se guardan. Se acude a la policía o a la AEPD.",
      "El tutor no debe enviar las capturas a todo el claustro.|V"
    ],
    q: [
      "Marta enseña los insultos a su madre. ¿Qué frase va primero?|«Gracias por enseñármelo»|«Te lo dije mil veces»|«Dame, que les contesto»|La calma y el apoyo abren todo lo demás.",
      "Un padre borra los mensajes para que su hijo no los vea. ¿Qué se pierde?|Las pruebas|La cobertura|El contacto con el tutor|Conviene capturarlos antes, con fecha y cuenta.",
      "Todo ocurrió un sábado entre compañeros. ¿Qué hace el centro?|Aplica su protocolo|Dice que no le compete|Espera una denuncia|Afecta a la convivencia escolar.",
      "¿Quién decide el descanso del móvil de la víctima?|Se acuerda con ella|Solo el tutor|Solo sus padres|Si lo decide ella es descanso, si se lo imponen es castigo."
    ],
    inc: [
      "Ante un caso de ciberacoso conviene|Reenviar el vídeo al claustro|Guardar capturas|Denunciar la cuenta|Difundirlo aumenta el daño."
    ],
    seq: [
      "Seis pasos ante el ciberacoso|Calma y apoyo>No responder>Guardar pruebas>Bloquear y denunciar>Avisar a la escuela>Pedir ayuda externa"
    ],
    cls: [] }
] },
{ n: 15, t: "Conseguir que nos cuente", cap: 5, pir: "baja", mods: [
  { t: "Antes de preguntar: que sea posible hablar",
    tip: "Que un niño cuente algo difícil depende de lo que pasó antes, cuando contó cosas pequeñas. Ayuda estar disponible sin exigir, conocer su mundo, hablar del tema cuando no pasa nada y anunciar cómo se va a responder. En la escuela, lo cuentan más a quien creen que hará algo.",
    v: [
      "Prueba de confianza=Algo pequeño que se cuenta para ver cómo reacciona el adulto",
      "Mirar al mismo sitio=Postura que facilita hablar, como en el coche",
      "Conocer su mundo=Saber con quién se sienta y a qué juegan",
      "Anunciar la respuesta=Decir por adelantado que no habrá enfado",
      "Varias puertas=Un adulto elegido, un buzón o un correo",
      "Buzón sin abrir=Recurso que enseña que nadie escucha",
      "Recuerdo propio=Modo de hablar del tema cuando no pasa nada",
      "Burlarse del vecino=Conducta adulta de la que el niño toma nota"
    ],
    g: [
      "Un niño hace ___ con asuntos pequeños antes de contar algo difícil.|pruebas|deberes|dibujos",
      "Si solo se pregunta por las notas, solo se hablará de ___.|notas|amigos|juegos",
      "El buzón del centro tiene que abrirse a ___.|diario|final de curso|veces",
      "Los alumnos lo cuentan más al docente que creen que hará ___.|algo|silencio|exámenes",
      "Muchas buenas conversaciones no ocurren cara a ___.|cara|solas|tiempo"
    ],
    tf: [
      "Lo decisivo es encontrar la pregunta perfecta.|F|Cuenta más cómo se respondió antes a las cosas pequeñas.",
      "Hablar del tema cuando no ocurre nada prepara el terreno.|V",
      "Sentarse frente a frente y mirarse a los ojos es siempre lo mejor.|F|A muchos les resulta más fácil en el coche o haciendo algo juntos.",
      "El modo en que se habla de otros en casa influye en lo que el niño cuenta.|V"
    ],
    q: [
      "Un niño dice que ha perdido el estuche y mira a su madre. ¿Qué respuesta ayuda?|«Vaya, ¿qué ha pasado?»|«¡Otra vez! Eres un desastre»|«Te quedas sin paga»|Si hay interés, sabrá que puede contar algo mayor.",
      "El abuelo de Lucas nunca pregunta y pone la radio. ¿Por qué funciona?|Está disponible sin exigir|Evita que Lucas hable|Distrae a Lucas del problema|La compañía sin presión abre la puerta.",
      "Un centro pone un buzón y lo abre en junio. ¿Qué enseña?|Que nadie escucha|Que hay confianza|Que no hay acoso|Una puerta sin respuesta desanima a contar.",
      "¿Qué frase anuncia la respuesta?|«Si te pasa algo, no me enfadaré»|«Ya me enteraré si pasa algo»|«Más te vale contármelo»|Dice de antemano cómo va a reaccionar."
    ],
    inc: [
      "Prepara el terreno para hablar|Preguntar solo por las notas|Cocinar juntos|Contar un recuerdo propio|Reduce la conversación a un único tema."
    ],
    seq: [],
    cls: [] },
  { t: "Abrir la conversación",
    tip: "Para empezar se parte de lo observado y no de una conclusión. Ayudan las preguntas abiertas y hablar de otros. Con los pequeños, el juego y el dibujo sirven para conversar, no para interpretar. Las preguntas que llevan la respuesta pueden contaminar el relato. Si dice que no pasa nada, se vuelve a preguntar otro día.",
    v: [
      "Pregunta abierta=Invita a contar y no se contesta con un sí o un no",
      "Pregunta sugestiva=Lleva dentro la respuesta y puede alterar el relato",
      "«He notado que…»=Comienzo que parte de un hecho observado",
      "Hablar de otros=Recurso que quita presión: «¿quién lo pasa mal en tu clase?»",
      "Plano del patio=Dibujo que ayuda a los pequeños a conversar",
      "Interrogatorio=Cinco preguntas seguidas que cierran la conversación",
      "Elegir a otro adulto=Opción que alivia a los adolescentes",
      "Volver a preguntar=Parte del método cuando responde que no pasa nada"
    ],
    g: [
      "«Cuéntame un recreo» es una pregunta ___.|abierta|cerrada|sugestiva",
      "«Es Diego, ¿verdad?» es una pregunta ___.|sugestiva|abierta|neutra",
      "Un dibujo oscuro no ___ nada.|demuestra|cuenta|pinta",
      "Con los adolescentes conviene decirlo una vez, con claridad y ___ frases.|menos|más|largas",
      "La palabra «bullying» puede ___ al niño.|asustar|aburrir|divertir"
    ],
    tf: [
      "Preguntar con calma mete ideas en la cabeza.|F|No crea un acoso que no existe. Lo que distorsiona es sugerir la respuesta.",
      "Muchos niños no creen que lo suyo sea acoso.|V",
      "Si responde que no pasa nada, no se debe volver a preguntar.|F|Se respeta y se vuelve a preguntar otro día.",
      "Un dibujo del patio puede servir para empezar a hablar.|V"
    ],
    q: [
      "¿Qué pregunta abre mejor?|«¿Con quién te sentaste a comer?»|«¿Te pega Diego?»|«¿Por qué no tienes amigos?»|No sugiere ni culpa.",
      "Una niña dibuja el patio en tonos negros. ¿Qué haces?|«Cuéntame tu dibujo»|Dar por seguro el acoso|Diagnosticar una depresión|El dibujo abre la conversación, no la sustituye.",
      "Un chico de 15 años responde «déjame». ¿Qué le dices?|«Vale. Aquí estoy si quieres»|«De aquí no sales sin contarlo»|«Con lo que hago por ti»|Deja la puerta abierta sin presionar.",
      "¿Por qué evitar «es Diego, ¿verdad?»?|Puede alterar lo que cuente|Es demasiado larga|Diego podría oírla|Lleva la respuesta dentro."
    ],
    inc: [
      "Cierra la conversación|Partir de lo observado|El chantaje emocional|Un interrogatorio|Partir de un hecho visto ayuda a abrirla."
    ],
    seq: [],
    cls: [
      "¿Qué tipo de pregunta es?|Abierta: ¿cómo son tus recreos?; cuéntame tu día|Sugestiva: te pegan, ¿no?; fue Diego, ¿verdad?"
    ] },
  { t: "Cuando lo cuenta",
    tip: "Cuando lo cuenta: escuchar hasta el final, mantener la calma y decir «te creo», «no es culpa tuya» y «has hecho bien en contármelo». Preguntar lo justo para protegerlo, también por las ideas de suicidio. Si cuenta que lo ha hecho él, se agradece la sinceridad y se mantiene el límite.",
    v: [
      "«Te creo»=Primera de las tres cosas que necesita oír",
      "Validar=Reconocer que lo que siente tiene sentido, sin juzgarlo",
      "Calma por fuera=Evita que el niño se ponga a cuidar del adulto",
      "Preguntar lo justo=Saber qué, quién, dónde y desde cuándo para proteger",
      "Repetir la historia=Otra forma de daño si se hace ante cinco adultos",
      "«¿Qué pasó después?»=Alternativa a «¿y tú qué hiciste?»",
      "Testigo que avisa=Persona a la que se le dice que ha sido valiente",
      "«Gracias por decírmelo»=Respuesta si reconoce que lo ha hecho él, junto con el límite"
    ],
    g: [
      "Si el adulto estalla, el niño deja de contar para ___ de él.|cuidar|reírse|huir",
      "«Seguro que no es para tanto» se cambia por «suena muy ___».|duro|raro|normal",
      "El relato se ___ para que no tenga que repetirlo.|anota|graba en secreto|publica",
      "También se pregunta con naturalidad por las ideas de hacerse ___.|daño|mayor|famoso",
      "La rabia del adulto es ___, pero se saca en otra habitación.|legítima|falsa|inútil"
    ],
    tf: [
      "Conviene conocer cada detalle antes de actuar.|F|Basta lo necesario para protegerlo.",
      "El silencio del adulto puede ayudar al niño a seguir.|V",
      "«¿Por qué no me lo habías dicho?» transmite apoyo.|F|Suena a reproche. Es mejor alegrarse de que lo diga hoy.",
      "Contar que uno ha hecho daño también exige valor.|V"
    ],
    q: [
      "Lucas cuenta que le pegan y su padre rompe a llorar. ¿Qué riesgo hay?|Que Lucas lo consuele y calle|Que Lucas se aburra|Que Lucas invente más|Se siente responsable de cómo está su padre.",
      "Un niño cuenta que lo insultan. ¿Qué se dice primero?|«Te creo, no es culpa tuya»|«Ese se va a enterar»|«¿Y tú qué les haces?»|Creer va antes que investigar o actuar.",
      "Una niña dice «yo también me reí de ella». ¿Qué respondes?|«Gracias. Vamos a arreglarlo»|«Qué vergüenza me das»|«Bueno, eso no es nada»|Agradece la sinceridad y mantiene el límite.",
      "Un compañero avisa y teme que se sepa. ¿Qué le dices?|«No diré que has sido tú»|«Dilo delante de todos»|«Eso es cosa de ellos»|Proteger al testigo hace posible el aviso."
    ],
    inc: [
      "Al escuchar conviene|Arreglarlo antes de que acabe|Dejar que llore|Mantener la calma|Primero se escucha hasta el final."
    ],
    seq: [],
    cls: [
      "¿Ayuda o frena?|Ayuda: me alegro de que me lo digas; no tengo prisa|Frena: no llores; algo harías; no es para tanto"
    ] },
  { t: "Después de hablar",
    tip: "No se promete un secreto que no se puede guardar. Se promete no hacer nada sin avisar antes. El menor no decide si se actúa, pero opina sobre cómo. La conversación acaba con un plan para mañana. Se pregunta a los dos días y se vuelve a la vida normal.",
    v: [
      "Límite del secreto=No se promete callar, sino avisar antes de cada paso",
      "Participación del menor=Opina sobre cómo se actúa, no sobre si se actúa",
      "Plan para mañana=Acuerdo sobre a quién acudir, con quién ir y qué evitar",
      "Adulto de referencia=Persona del centro a la que puede acudir siempre",
      "Contarle lo que se hace=Evita que la espera se llene de miedo",
      "Preguntar a los dos días=Permite corregir rápido si ha empeorado",
      "Volver a lo normal=Cena, deberes y bromas, porque es un niño y no un caso",
      "Deber de comunicar=Obligación legal del adulto que conoce la violencia"
    ],
    g: [
      "No se puede prometer guardar el ___.|secreto|dibujo|cuaderno",
      "Quien ha perdido el control necesita ___ un poco.|recuperarlo|olvidarlo|cederlo",
      "El acoso empeora tras contarlo pocas veces, pero ___.|ocurre|nunca pasa|es normal",
      "Preguntar una vez a la ___, en un momento pactado, funciona mejor que cada tarde.|semana|hora|década",
      "El niño que ve que sirve aprende que pedir ___ funciona.|ayuda|perdón|silencio"
    ],
    tf: [
      "Si pide que no se haga nada, hay que respetarlo.|F|La protección va delante. Se acuerda con él cómo actuar.",
      "Conviene contarle qué pasos se han dado.|V",
      "Tras contarlo, hay que hablar del acoso en cada comida.|F|El resto del tiempo se vuelve a la vida normal.",
      "El plan incluye con quién puede ir al recreo.|V"
    ],
    q: [
      "«Te lo cuento si no se lo dices a nadie.» ¿Qué respondes?|«Te avisaré antes de cada paso»|«Claro, será un secreto»|«Entonces no me lo cuentes»|Es honesto y le devuelve algo de control.",
      "¿Qué puede decidir el menor?|Quién lo acompaña|Si se protege o no|Si la ley se aplica|Opina sobre el cómo.",
      "Sara lo contó el lunes. ¿Cuándo se le vuelve a preguntar?|El miércoles|En un mes|Al acabar el curso|A los dos días se puede corregir si ha empeorado.",
      "Un niño teme entrar mañana en clase. ¿Qué le ayuda más?|Saber a quién acudir|Oír que no pasará nada|Una charla sobre valentía|Un plan concreto reduce el miedo."
    ],
    inc: [
      "Después de hablar conviene|Actuar sin decírselo|Hacer un plan|Dar noticias|Actuar a sus espaldas rompe la confianza."
    ],
    seq: [
      "Después de que lo cuente|Explicar el límite del secreto>Acordar cómo actuar>Hacer un plan para mañana>Contarle lo que se hace>Preguntar a los dos días"
    ],
    cls: [] }
] },
{ n: 16, t: "Cine, series y cierre", cap: 5, pir: "baja", mods: [
  { t: "Para qué sirve una película",
    tip: "Una película permite hablar de algo difícil sin hablar de uno mismo. Por sí sola no previene. Hay que verla antes, avisar, permitir salir, dar una tarea, conversar y cerrar con a quién acudir. Si hay un caso abierto en clase, es mejor esperar.",
    v: [
      "Distancia narrativa=Hablar de un personaje para tratar lo propio con menos presión",
      "Fragmento guiado=Escena breve con una tarea de observación",
      "Aviso previo=Informar del contenido y permitir salir sin explicaciones",
      "Cierre con recursos=Terminar diciendo a quién se puede acudir",
      "Caso abierto en clase=Motivo para aplazar la proyección",
      "Profesor héroe=Tópico del cine que lo arregla todo en una charla",
      "Víctima que devuelve el golpe=Tópico del cine que simplifica la salida del acoso",
      "Conversación posterior=Lo que da valor a ver una película"
    ],
    g: [
      "Ver una película, sin más, no ___ el acoso.|previene|muestra|cuenta",
      "Antes de proyectarla, el docente la ve ___.|entera|deprisa|después",
      "Es mejor dar una ___ al mirar que preguntar «¿qué os parece?».|tarea|nota|entrada",
      "Después de verla conviene conversar y no ___.|sermonear|escuchar|preguntar",
      "El cine suele resolver todo en hora y ___.|media|cuarto|pico"
    ],
    tf: [
      "Una película muy dura es la mejor manera de prevenir.|F|El impacto dura poco y puede dañar a quien lo está viviendo.",
      "Señalar lo que el cine cuenta mal es una buena actividad.|V",
      "Hay que obligar a todos a quedarse hasta el final.|F|Se permite salir sin dar explicaciones.",
      "Es más fácil hablar de un personaje que de uno mismo.|V"
    ],
    q: [
      "En 6.º A hay un caso abierto. ¿Conviene poner hoy una película sobre acoso?|No, puede exponer a la víctima|Sí, así reaccionan todos|Sí, y nombrar el caso|Todas las miradas irían a la misma persona.",
      "¿Qué pregunta abre más el debate?|¿Quién pudo pararlo y cuándo?|¿Os ha gustado?|¿Cuánto dura?|Lleva a pensar en los papeles y las salidas.",
      "¿Cómo cerrar la actividad?|Recordando a quién acudir|Con un minuto de tensión|Con una nota numérica|Una salida concreta es lo más útil.",
      "¿Qué tarea de observación encaja con este curso?|Fijarse en cada compañero|Contar los planos|Apuntar la música|Ayuda a reconocer los papeles del grupo."
    ],
    inc: [
      "Lo que el cine suele contar mal|Que los compañeros influyen|Que todo se arregla rápido|Que el acosador es un malvado|La influencia del grupo es real."
    ],
    seq: [
      "Para usar una película|Verla antes>Avisar del contenido>Dar una tarea>Conversar>Recordar a quién acudir"
    ],
    cls: [] },
  { t: "Una guía de títulos",
    tip: "Cada título sirve para algo. Wonder, para hablar de amigos con niños. Un pequeño mundo, para adultos. A Silent Voice, para la culpa y la reparación. Invisible, para quienes miran. Después de Lucía es solo para adultos. Hay que comprobar la calificación y conocer al grupo.",
    v: [
      "Wonder=Película de 2017 sobre un niño con una diferencia en la cara",
      "A Silent Voice=Animación japonesa sobre la culpa y la reparación",
      "Un pequeño mundo=Película a la altura de los ojos de una niña de siete años",
      "Cobardes=Película española que mira a las dos familias",
      "Invisible=Serie basada en la novela de Eloy Moreno",
      "Close=Dos amigos de 13 años y los comentarios de la clase",
      "Después de Lucía=Película mexicana muy dura, solo para adultos",
      "Adolescencia=Miniserie británica que lleva a preguntar por la vida digital"
    ],
    g: [
      "Un pequeño mundo es excelente para formar a ___.|adultos|bebés|árbitros",
      "Bully es un ___ sobre varios alumnos de Estados Unidos.|documental|musical|cómic",
      "A Silent Voice incluye ideas ___, así que pide preparación.|suicidas|políticas|de negocio",
      "La novela Invisible es de Eloy ___.|Moreno|Bayona|Dhont",
      "Un libro tiene la ventaja de que se puede ___.|cerrar|oír|aplaudir"
    ],
    tf: [
      "Después de Lucía es adecuada para Primaria.|F|Es muy dura, con violencia sexual. Solo para adultos o formación.",
      "Las edades recomendadas son orientativas y hay que conocer al grupo.|V",
      "La serie Adolescencia trata solo del acoso escolar.|F|Es más amplia: cuenta el caso de un chico acusado de matar a una compañera.",
      "Wonder cuenta la misma historia desde varios personajes.|V"
    ],
    q: [
      "Quieres hablar con niños de 10 años de amigos que fallan y vuelven. ¿Qué título encaja?|Wonder|Después de Lucía|Close|Es la más amable y adecuada de las tres.",
      "Para una formación de docentes sobre cómo nos ven los niños, ¿cuál eliges?|Un pequeño mundo|Wonder|Invisible|La cámara va a la altura de una niña.",
      "Buscas una historia sobre quien acosó y quiere reparar. ¿Cuál?|A Silent Voice|Cobardes|Bully|Su protagonista vive después con la culpa.",
      "¿Qué serie ayuda a hablar de quienes miran y no actúan?|Invisible|Por trece razones|Adolescencia|Un chico cree que puede hacerse invisible."
    ],
    inc: [
      "Antes de elegir un título conviene|Fiarse solo del tráiler|Mirar la calificación|Conocer al grupo|Hay que verla entera antes."
    ],
    seq: [],
    cls: [
      "¿Con quién usarla?|Con menores, preparada: Wonder; Invisible|Para adultos: Después de Lucía; Un pequeño mundo"
    ] },
  { t: "Cuando aparece el suicidio",
    tip: "Con historias que acaban en suicidio hace falta prudencia. Un estudio vio un aumento de suicidios tras Por trece razones y otro análisis no halló un efecto claro. No se proyectan esas escenas a menores. El efecto Werther es el contagio y el efecto Papageno, la protección de las historias de superación.",
    v: [
      "Efecto Werther=Aumento de suicidios tras ciertas formas de contarlos",
      "Efecto Papageno=Protección que dan las historias de quien pidió ayuda y salió adelante",
      "Bridge et al. (2020)=Observaron un aumento de suicidios en abril de 2017",
      "Romer (2020)=Volvió a analizar los datos y no halló un efecto claro",
      "Por trece razones=Serie que presenta el suicidio como consecuencia lógica",
      "OMS=Recomienda no describir el método y ofrecer recursos",
      "Homenaje idealizado=Recuerdo que convierte a la persona en héroe",
      "Silencio tras la escena=Señal para preguntar después en privado"
    ],
    g: [
      "El contagio tras ciertas informaciones se llama efecto ___.|Werther|Papageno|Pigmalión",
      "El efecto protector de las historias de superación se llama ___.|Papageno|Werther|Halo",
      "Los dos estudios de 2020 llegaron a conclusiones ___.|distintas|idénticas|falsas",
      "En una clase se recuerda que existe el ___.|024|017|900",
      "A la persona se la recuerda por cómo ___.|vivió|murió|sufrió"
    ],
    tf: [
      "Está demostrado que Por trece razones causó muchas muertes.|F|Los análisis no coinciden y es difícil aislar una sola causa.",
      "Si los alumnos ya han visto la escena, conviene hablar de ella.|V",
      "Mostrar el suicidio como forma de justicia ayuda a prevenir.|F|Lo presenta como una salida útil, que es lo contrario de lo recomendado.",
      "La cautela no depende de que se resuelva el debate científico.|V"
    ],
    q: [
      "Un profesor quiere proyectar la escena final de una serie con un suicidio. ¿Qué le dices?|Que no se proyecta a menores|Que avise y la ponga|Que solo cuide el volumen|Las recomendaciones son claras en ese punto.",
      "¿Qué relato protege más?|Alguien pidió ayuda y mejoró|Una carta de venganza|Un homenaje heroico|Es el efecto Papageno.",
      "Tras hablar del tema, un alumno se queda callado. ¿Qué haces?|Le pregunto luego a solas|Le pregunto ante todos|No le digo nada|El silencio puede ser una señal.",
      "¿Cuál es un problema de Por trece razones?|Los adultos no ayudan|Dura muy poco|No tiene protagonista|Hace que pedir ayuda parezca inútil."
    ],
    inc: [
      "Al hablar de suicidio en clase|Se describe el método|Se dan recursos|Se habla de otras salidas|La OMS recomienda no describirlo."
    ],
    seq: [],
    cls: [
      "¿Qué efecto es?|Werther: contagio; aumento tras contar el método|Papageno: historia de superación; alguien pidió ayuda y mejoró"
    ] },
  { t: "Ideas para llevarse",
    tip: "Ideas finales: el acoso no es un conflicto, es un asunto de grupo, no hay perfil de víctima, el daño es real y disminuye si se para pronto, con indicios basta para proteger y prevenir funciona un poco. Falta saber qué tratamiento ayuda más y cómo llegar a los adolescentes mayores.",
    v: [
      "«Se nota raro»=Señal de que burlarse ha dejado de parecer normal",
      "Asunto de grupo=Idea de que quien mira puede sostenerlo o frenarlo",
      "Con indicios basta=Regla para proteger antes de averiguarlo todo",
      "Nadie se lo busca=Conclusión sobre el motivo y el perfil de la víctima",
      "Límites y ayuda=Lo que necesita quien acosa, en lugar de una etiqueta",
      "Otro horario=Lo que cambia en el ciberacoso respecto al acoso de siempre",
      "Todo el centro=Mejor que una charla en mayo",
      "Pregunta pendiente=Qué tratamiento ayuda más a quienes lo han sufrido"
    ],
    g: [
      "El acoso no se resuelve con un apretón de ___.|manos|tuercas|dientes",
      "El daño ___ si se para pronto y hay apoyo.|disminuye|aumenta|se oculta",
      "La mayoría no se lo cuenta a un ___.|docente|amigo|diario",
      "Ante un posible riesgo suicida, se ___.|pregunta|espera|calla",
      "Falta saber cómo llegar a los adolescentes ___.|mayores|pequeños|deportistas"
    ],
    tf: [
      "Quien acosa puede ser educado y de buena familia.|V",
      "El acoso se resuelve fortaleciendo a la víctima.|F|Se para cuando responden los adultos y el grupo.",
      "Mirar el móvil y el patio forma parte de la misma tarea.|V",
      "Ya se sabe todo sobre cómo tratar a las víctimas.|F|Es una de las preguntas abiertas de la investigación."
    ],
    q: [
      "Una alumna dice «ahora, cuando alguien se ríe de Lucas, se nota raro». ¿Qué ha cambiado?|La norma del grupo|La forma de ser de Lucas|El número de alumnos|Lo que parecía normal ha dejado de serlo.",
      "¿Qué idea resume mejor el curso?|Responden los adultos y el grupo|La víctima aprende a ser fuerte|Un castigo ejemplar lo cura|Es un problema de grupo y de poder.",
      "Hay indicios, pero no certeza. ¿Qué haces hoy?|Proteger|Archivar el caso|Pedir un careo|Lo demás se averigua después.",
      "¿Cómo explicar que prevenir «funciona un poco»?|Evita algunos casos, y cuentan|No merece la pena|Elimina casi todos|Un efecto pequeño en muchos alumnos importa."
    ],
    inc: [
      "Ideas correctas del curso|El acoso es un conflicto fuerte|El grupo puede frenarlo|El daño puede disminuir|En el conflicto no hay desequilibrio de poder claro."
    ],
    seq: [],
    cls: [] }
] }
);

SP.register(window.COURSE);
})({});
