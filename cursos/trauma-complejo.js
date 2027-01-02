(function(window){
// SAIMAP Psicología · Trauma complejo del desarrollo
// Contenido alineado con el temario SAIMAP «Trauma complejo del desarrollo: vínculos, evaluación e intervención» (v1.0, enero de 2027).
// Curso de la ruta de especialización en trauma (no es una asignatura del grado). Solo educativo: no sustituye a la atención psicológica ni médica.
window.COURSE = {
  id: "trauma-complejo",
  title: "Trauma complejo del desarrollo: vínculos, evaluación e intervención",
  short: "Trauma complejo del desarrollo",
  area: "Trauma e intervención especializada",
  rutas: { grado: null, pir: null },
  temario: "Trauma-Complejo-del-Desarrollo_SAIMAP.pdf",
  capitulos: [
    { n: 1, t: "Crecer con otros", from: 1, to: 3 },
    { n: 2, t: "El vínculo que protege y asusta", from: 4, to: 6 },
    { n: 3, t: "El cuerpo y el entorno", from: 7, to: 8 },
    { n: 4, t: "Historias para entender", from: 9, to: 10 },
    { n: 5, t: "Evaluar y acompañar el cambio", from: 11, to: 16 }
  ],
  units: []
};

// SAIMAP Psicología · Trauma complejo del desarrollo · Unidades 01–04
window.COURSE.units.push(
{ n: 1, t: "Cuando el desarrollo va bien", cap: 1, pir: "media", mods: [
  { t: "Un bebé no se calma solo",
    tip: "Un bebé baja de una activación intensa con el cuerpo, la voz y el ritmo de otra persona: eso es la corregulación. Con miles de repeticiones lo va haciendo por su cuenta. La autorregulación no es lo contrario de depender: nace de haber podido depender.",
    v: [
      "Corregulación=Calmarse o activarse con la ayuda de otra persona",
      "Autorregulación=Manejar la propia activación casi siempre por cuenta propia",
      "El miedo=Emoción que pide protección",
      "La rabia=Emoción que pide que algo cambie",
      "La tristeza=Emoción que pide compañía",
      "La curiosidad=Emoción que lanza al niño a explorar",
      "El cariño=Emoción que trae al niño de vuelta tras explorar",
      "Chuparse el puño=Uno de los pocos recursos propios de un recién nacido para calmarse"
    ],
    g: [
      "El paso de calmarse con otro a calmarse solo se apoya en miles de ___.|repeticiones|castigos|premios",
      "Las emociones son la manera que tiene el bebé de decir qué ___ antes de hablar.|necesita|recuerda|imagina",
      "La autorregulación nace de haber podido ___ de alguien.|depender|huir|burlarse",
      "Un niño que recibe respuesta aprende que lo que siente tiene ___.|sentido|castigo|precio",
      "Los niños con un vínculo ___ regulan mejor las emociones difíciles.|seguro|inseguro|ausente"
    ],
    tf: [
      "Un adulto que llama a un amigo tras un mal día también usa la corregulación.|V",
      "La autorregulación aparece antes si nadie atiende al bebé.|F|Se construye con la ayuda repetida de otros, no con su ausencia.",
      "Un recién nacido puede bajar solo de una activación intensa.|F|Tiene pocos recursos y necesita el cuerpo, la voz y el ritmo de otra persona.",
      "En el metaanálisis de Cooke et al. (2019), el vínculo seguro se asociaba a más emociones positivas.|V"
    ],
    q: [
      "Un padre mece a su hija de cuatro meses y ella se calma. ¿Qué ha ocurrido?|Corregulación|Autorregulación plena|Distracción sin efecto|La niña usa la calma del adulto. Más adelante lo hará con menos ayuda.",
      "¿Qué relación hay entre depender y autorregularse?|Lo primero prepara lo segundo|Son capacidades opuestas siempre|No guardan ninguna relación|Haber contado con ayuda permite después calmarse por cuenta propia.",
      "Un niño recibe respuesta a sus señales con cierta regularidad. ¿Qué aprende?|Que los demás sirven de ayuda|Que no debe sentir nunca rabia|Que llorar siempre trae premio|Aprende a la vez que lo que siente tiene sentido y que puede contar con alguien.",
      "¿Cómo cambia la ayuda del adulto con la edad?|Cambia de forma, sin desaparecer|Desaparece del todo a los tres años|Aumenta cada año sin parar|Primero sostiene, luego recuerda y más tarde acompaña. También los adultos la buscan."
    ],
    inc: [
      "Sobre la regulación de las emociones|Un bebé sano se calma siempre solo|Nace en la relación con otros|Los adultos también buscan apoyo|En los primeros meses hace falta otra persona para bajar de una activación intensa."
    ],
    seq: [
      "De calmarse con otro a calmarse solo|El adulto lo calma>El niño se calma con ayuda>Le basta un recordatorio>Casi siempre lo hace por su cuenta"
    ],
    cls: [] },
  { t: "Romper y reparar",
    tip: "Madres y bebés se entienden, se pierden y se reencuentran. En la cara inexpresiva, el adulto deja de responder un momento y luego vuelve. Solo una minoría de los bebés muestra el patrón completo de los libros. Un desajuste corto que se repara enseña; daña el que dura, se repite y nadie arregla.",
    v: [
      "Edward Tronick=Investigador que observó a madres y bebés fotograma a fotograma",
      "Cara inexpresiva=Experimento en el que el adulto deja de responder un momento",
      "Desajuste=Momento en que adulto y niño dejan de entenderse",
      "Reparación=Volver a conectar después de haberse perdido",
      "Mesman et al. (2013)=Estudio con 115 madres y bebés que matizó el patrón clásico",
      "Protestar o retirarse=Respuesta de muchos bebés cuando no logran recuperar al adulto",
      "«Te he gritado, lo siento»=Ejemplo sencillo de cómo un adulto vuelve tras un error",
      "Desajuste que nadie repara=El que daña, sobre todo si dura y se repite"
    ],
    g: [
      "Tras un desajuste, lo que enseña a confiar es la ___.|reparación|perfección|distancia",
      "En la cara inexpresiva, la madre mantiene el rostro ___ durante un par de minutos.|inmóvil|sonriente|tapado",
      "Solo una ___ de los bebés mostró el patrón completo de los libros.|minoría|mayoría|pareja",
      "Para reparar no hace falta un regalo, hace falta ___.|volver|callar|ganar",
      "Un desajuste corto que se arregla enseña que el malestar se puede ___.|aguantar|esconder|castigar"
    ],
    tf: [
      "Una buena relación con un bebé no tiene desajustes.|F|Los tiene a menudo. Lo importante es que se reparen.",
      "En la cara inexpresiva, muchos bebés intentan recuperar a la madre sonriendo o balbuceando.|V",
      "En el estudio de Mesman et al. (2013), casi todos los bebés mostraron el patrón clásico completo.|F|Solo lo mostró una minoría. Hay mucha variación entre bebés.",
      "Cuando la madre vuelve a jugar, el bebé necesita un rato para estar bien.|V"
    ],
    q: [
      "Una madre grita a su hijo y luego se siente fatal. ¿Qué ayuda más?|Volver y reconocerlo con sencillez|Comprarle un juguete que pidió|Fingir que no ha pasado nada|Reparar consiste en volver, nombrar lo ocurrido y dejar claro que él no tiene la culpa.",
      "¿Qué desajuste resulta dañino?|El que se repite sin arreglo|El que dura unos segundos|Cualquiera, por breve que sea|Los desajustes breves son normales. El problema es la falta repetida de reparación.",
      "¿Qué orden sigue el experimento de Tronick?|Juego, rostro inmóvil, juego|Separación, extraño, llanto|Llanto, castigo, consuelo|La madre juega, deja de responder y después retoma el juego.",
      "¿Qué cautela pide el estudio de Mesman et al. (2013)?|No dar el patrón por universal|No dejar jugar a los bebés|No observar nunca a las madres|El patrón completo apareció en una minoría de los 115 bebés."
    ],
    inc: [
      "Sobre romper y reparar|Criar bien exige acertar siempre|Perderse un rato es normal|El adulto puede pedir perdón|Si hiciera falta acertar siempre, no habría niños sanos."
    ],
    seq: [
      "Las fases de la cara inexpresiva|La madre juega con el bebé>Deja el rostro inmóvil>El bebé intenta recuperarla>La madre vuelve a jugar>El bebé tarda un rato en estar bien"
    ],
    cls: [] },
  { t: "Poner nombre a lo que se siente",
    tip: "Ante una rabieta ayuda combinar tres cosas: nombrar la emoción, limitar la conducta y quedarse. Gottman lo llamó entrenar las emociones. No es dar la razón ni permitirlo todo. Las reacciones negativas de los padres se asocian a peor competencia social, aunque la influencia va en los dos sentidos.",
    v: [
      "Nombrar=Decir en palabras lo que el niño siente",
      "Limitar=Dejar claro qué conducta no se permite",
      "Quedarse=Seguir al lado mientras pasa el enfado",
      "John Gottman=Autor asociado al estilo de entrenar las emociones",
      "Tuning in to Kids=Programa para padres adaptado a familias con trauma complejo",
      "«No es para tanto»=Frase que enseña al niño que lo que siente está mal o no existe",
      "«Como sigas, me voy»=Frase que une el enfado con el miedo a quedarse solo",
      "Estudio correlacional=Diseño que muestra relación sin asegurar qué causa qué"
    ],
    g: [
      "Entrenar las emociones consiste en nombrar la emoción, limitar la ___ y quedarse.|conducta|tristeza|curiosidad",
      "Dar el móvil para cortar el llanto enseña a ___ lo que se siente.|tapar|nombrar|compartir",
      "La influencia va en los dos ___: un niño muy irritable también agota a sus padres.|sentidos|colegios|idiomas",
      "Las reacciones negativas de los padres se asocian a ___ competencia social.|peor|mejor|idéntica",
      "El programa Tuning in to Kids es un apoyo ___, no una prueba definitiva.|inicial|inútil|obligatorio"
    ],
    tf: [
      "Poner nombre a la rabia significa dejar que el niño tire el plato.|F|Se acepta la emoción y se limita la conducta a la vez.",
      "«Estás enfadado. El plato no se tira. Ven» nombra, limita y acompaña.|V",
      "Los estudios de Eisenberg et al. (1998) demuestran que los padres causan la rabia de sus hijos.|F|Son sobre todo correlacionales y la influencia va en los dos sentidos.",
      "En el estudio de Havighurst et al. (2021), los padres contaron mejoras en ellos y en sus hijos.|V"
    ],
    q: [
      "Una niña llora porque se ha acabado el parque. ¿Qué respuesta entrena la emoción?|«Te da pena irte. Nos vamos. Dame la mano»|«Vale, nos quedamos otra hora para que no llores»|«Las niñas mayores no lloran por estas tonterías»|Nombra lo que siente, mantiene el límite y se queda a su lado.",
      "¿Qué puede aprender un niño que oye «como sigas, me voy»?|Si me enfado, me quedo solo|Si me enfado, me ayudan|Si me enfado, puedo calmarme|La frase une la emoción con la amenaza de abandono.",
      "¿Por qué hay que leer con cautela los estudios sobre emociones y crianza?|Casi todos son correlacionales|Solo estudian a adolescentes|Nunca incluyen a los padres|Una relación entre dos cosas no dice cuál causa la otra.",
      "¿En qué se diferencia este estilo de la permisividad?|En que mantiene el límite|En que ignora la emoción|En que usa más castigos|El enfado se acepta; tirar el plato, no."
    ],
    inc: [
      "Sobre entrenar las emociones|Consiste en dar siempre la razón|Incluye poner nombre a lo que pasa|Incluye un límite claro|Comprender lo que siente el niño no obliga a permitir lo que hace."
    ],
    seq: [],
    cls: [
      "¿Qué hace el adulto en cada frase?|Nombrar: estás enfadado; te ha dado miedo el ruido|Limitar: el plato no se tira; no se pega a tu hermana|Quedarse: ven conmigo; me siento aquí a tu lado"
    ] },
  { t: "La alegría también construye",
    tip: "Fredrickson propuso que el miedo estrecha la atención y que la alegría, el interés o la calma la amplían. De esos ratos salen habilidades y amistades. Jugar y reír forman parte de la intervención. Un buen desarrollo es poder sentir, acercarse, explorar y recuperarse, no estar siempre alegre.",
    v: [
      "Barbara Fredrickson=Autora de la teoría sobre la función de las emociones positivas",
      "Ampliación y construcción=Teoría que explica para qué sirven la alegría, el interés o la calma",
      "Estrechar=Lo que hace el miedo con la atención y las opciones",
      "Ampliar=Lo que hacen la alegría o el interés con la atención",
      "Recursos=Habilidades y amistades que nacen en los buenos ratos",
      "Recuperarse=Volver a estar bien después de un disgusto",
      "Explorar=Lo que el niño hace cuando se siente a salvo",
      "«Primeros pasos»=Cuadro de Van Gogh en el que un niño se atreve a andar hacia su padre"
    ],
    g: [
      "Según Fredrickson, el miedo ___ la atención.|estrecha|amplía|borra",
      "La alegría y la calma ayudan a construir ___ que sirven en los malos momentos.|recursos|deudas|secretos",
      "Jugar no es el premio que llega al acabar la terapia, sino ___ de ella.|parte|enemigo|descanso",
      "Un buen desarrollo permite ___ sin que todo se hunda.|sentir|ganar|mandar",
      "Un niño contento prueba, pregunta y se ___ a otros.|acerca|esconde|opone"
    ],
    tf: [
      "Un desarrollo sano significa estar siempre alegre.|F|Significa poder sentir, acercarse, explorar y recuperarse.",
      "La teoría de Fredrickson (2001) da un papel propio a las emociones agradables.|V",
      "En una terapia por trauma, reír y jugar son una pérdida de tiempo.|F|Amplían la atención y crean recursos. Forman parte del trabajo.",
      "Compartir un interés con un niño puede ayudarlo en momentos difíciles posteriores.|V"
    ],
    q: [
      "Un terapeuta reserva diez minutos para un juego que a la niña le encanta. ¿Por qué tiene sentido?|Porque crea recursos|Porque evita hablar|Porque llena la sesión|Las emociones agradables amplían opciones y refuerzan la relación.",
      "¿Qué indica que el desarrollo va bien?|Recuperarse tras un disgusto|No enfadarse con nadie|Tener una familia perfecta|No se trata de evitar el malestar, sino de poder salir de él.",
      "¿Qué efecto atribuye Fredrickson al interés?|Amplía las opciones|Reduce la curiosidad|Estrecha la mirada|El interés empuja a probar, preguntar y acercarse.",
      "¿Qué capacidad se resiente cuando daña quien debía ayudar?|Acercarse a alguien al necesitarlo|Distinguir bien los colores|Crecer al ritmo de su edad|Sentir, acercarse, explorar y recuperarse son justo las capacidades afectadas."
    ],
    inc: [
      "Sobre las emociones agradables|Son un lujo en casos de trauma|Ayudan a crear amistades|Amplían la atención|Tienen una función en el desarrollo y en la intervención."
    ],
    seq: [],
    cls: [
      "¿Qué hace cada emoción según Fredrickson?|Amplía: alegría; interés; calma|Estrecha: miedo; alarma"
    ] }
] },
{ n: 2, t: "Cuando el peligro está en casa", cap: 1, pir: "media", mods: [
  { t: "De un golpe a una historia",
    tip: "Terr distinguió el trauma tipo I, de un solo golpe y con recuerdos detallados, y el tipo II, repetido, con más negación, embotamiento, disociación y rabia. El trauma complejo del desarrollo se repite, lo causa alguien, empieza pronto y afecta al cuidado. Nombra lo que pasa y lo que deja.",
    v: [
      "Lenore Terr=Psiquiatra que distinguió dos tipos de trauma infantil en 1991",
      "Trauma tipo I=El de un solo golpe, con recuerdos detallados",
      "Trauma tipo II=El repetido, con embotamiento, disociación y rabia",
      "Interpersonal=Rasgo del daño que causa alguien, no un accidente",
      "La exposición=Lo que pasa, el daño vivido",
      "Los efectos=Lo que deja el daño en cada niño",
      "Trauma complejo del desarrollo=Daño repetido, temprano y causado por alguien que afecta al cuidado",
      "Un ambiente=Lo que es este tipo de daño, más que un suceso suelto"
    ],
    g: [
      "El trauma complejo del desarrollo empieza ___, mientras se forman las capacidades básicas.|pronto|tarde|en la vejez",
      "En el trauma tipo ___ hay una exposición repetida.|II|I|nulo",
      "El trauma complejo afecta al ___, porque daña quien debía proteger o no pudo hacerlo.|cuidado|clima|idioma",
      "Un atropello aislado es un ejemplo de trauma ___.|único|complejo|negligente",
      "No todos los niños expuestos tienen los mismos ___.|efectos|apellidos|horarios"
    ],
    tf: [
      "Un niño atropellado una vez, con padres que lo consuelan, es un ejemplo de trauma complejo.|F|Es un trauma único. El complejo se repite y afecta al cuidado.",
      "Algunos niños expuestos a daño repetido salen adelante sin problemas graves.|V",
      "El trauma tipo II de Terr se caracteriza por recuerdos muy nítidos de un solo suceso.|F|Eso describe el tipo I. El tipo II es repetido.",
      "Muchos casos reales quedan entre el trauma único y el complejo.|V"
    ],
    q: [
      "Noa vive desde que nació con gritos e insultos en casa. Se pelea, se queda en blanco y desconfía. ¿Qué encaja mejor?|Trauma complejo|Trauma tipo I|Miedo evolutivo|Es repetido, interpersonal, temprano y viene del entorno que debía cuidarla.",
      "¿Qué rasgo separa el trauma complejo de un accidente?|Lo causa otra persona|Produce siempre pesadillas|Ocurre fuera de casa|Es interpersonal, y a menudo lo causa quien debía proteger.",
      "¿Qué dos cosas nombra la expresión «trauma complejo del desarrollo»?|La exposición y sus efectos|El culpable y su condena|El suceso y su fecha exacta|Conviene separar lo vivido de lo que deja, porque no siempre van juntos.",
      "¿Qué es más propio del tipo II de Terr?|Embotamiento y rabia|Recuerdos muy detallados|Ausencia de cualquier efecto|Terr describió también negación y disociación en la exposición repetida."
    ],
    inc: [
      "Sobre el trauma complejo del desarrollo|Exige un único suceso muy grave|Suele empezar en la infancia|Afecta al cuidado que recibe el niño|No es un suceso, es un ambiente que se repite o dura."
    ],
    seq: [],
    cls: [
      "¿Trauma único o complejo?|Único: un atropello; un incendio en vacaciones|Complejo: años de insultos en casa; una madre que pega y luego se ausenta"
    ] },
  { t: "Siete áreas que se resienten",
    tip: "Cook y su grupo resumieron siete áreas que pueden resentirse: vínculos, cuerpo, emociones, disociación, conducta, pensamiento e imagen de uno mismo. Ningún niño las tiene todas por fuerza. Muchas conductas sirvieron para algo: vigilar protegía en casa y estorba en clase.",
    v: [
      "Área de los vínculos=Desconfía, se aferra o no pide nada",
      "Área del cuerpo=Dolores sin causa clara, torpeza y problemas de sueño",
      "Área de las emociones=Pasa de cero a cien o no sabe qué siente",
      "Disociación=Desconectarse de lo que se siente, se recuerda o se hace",
      "Área del pensamiento=Le cuesta atender, planificar y aprender",
      "Imagen de sí mismo=Se cree malo, roto o culpable",
      "Cook et al. (2005)=Grupo que resumió en siete las dificultades más frecuentes",
      "Lavi et al. (2019)=Metaanálisis con más de 11.900 niños sobre maltrato y emociones"
    ],
    g: [
      "Cook et al. (2005) describieron ___ áreas de dificultad.|siete|tres|veinte",
      "«No estaba allí» y perder trozos del día son señales de ___.|disociación|negligencia|corregulación",
      "Los niños maltratados sentían más emociones negativas y las regulaban ___.|peor|mejor|igual",
      "Vigilar la cara del padre al abrir la puerta ___ a Noa.|protegía|divertía|aburría",
      "Atacar, obedecer en exceso o ponerse en peligro pertenece al área de la ___.|conducta|memoria|vista"
    ],
    tf: [
      "Un niño con trauma complejo tiene siempre afectadas las siete áreas.|F|La lista orienta. Ningún niño las tiene todas por fuerza.",
      "Obedecer en exceso puede ser un efecto del trauma.|V",
      "La lista de Cook et al. (2005) solo recoge síntomas de estrés postraumático.|F|Ayuda justo a mirar más allá de ellos.",
      "Una conducta que hoy da problemas pudo proteger al niño en su casa.|V"
    ],
    q: [
      "Una alumna vigila la puerta toda la clase. En casa, su padre entra gritando. ¿Cómo leerlo?|Como defensa que ya no encaja|Como falta de respeto al profesor|Como prueba segura de un TDAH|Vigilar la protegía. El problema es que sigue haciéndolo donde no hay peligro.",
      "Un niño dice «soy malo y por eso me pegan». ¿Qué área refleja?|La imagen de sí mismo|La del cuerpo|La del pensamiento|Creerse malo, roto o culpable pertenece a esa área.",
      "¿Para qué sirve la lista de siete áreas?|Para mirar más allá del TEPT|Para calcular una puntuación|Para dar un diagnóstico oficial|Recuerda que el daño también toca el cuerpo, la conducta o los vínculos.",
      "¿Qué confirmó el metaanálisis de Lavi et al. (2019)?|Peor regulación tras el maltrato|Mejor atención tras el maltrato|Ningún cambio en las emociones|Reunió a más de 11.900 niños. Había más emoción negativa y peor regulación."
    ],
    inc: [
      "Sobre las siete áreas|Son criterios obligatorios de un manual|Incluyen el cuerpo|Incluyen la relación con los demás|Son un resumen clínico, no una lista de requisitos."
    ],
    seq: [],
    cls: [
      "¿A qué área pertenece?|Vínculos: no pide nada; se aferra a cualquiera|Cuerpo: le duele la tripa; duerme mal|Emociones: pasa de cero a cien; no sabe qué siente"
    ] },
  { t: "Lo que hizo falta y no estuvo",
    tip: "También daña lo que no ocurre. La negligencia es no cubrir necesidades físicas o emocionales pudiendo hacerlo; no deja marca y se ha estudiado menos. El maltrato emocional humilla, amenaza, rechaza o culpa. No confundas negligencia con pobreza: quien no tiene medios necesita recursos.",
    v: [
      "Negligencia=No cubrir las necesidades de un hijo pudiendo hacerlo",
      "Negligencia física=Descuidar comida, higiene, médico o supervisión",
      "Negligencia emocional=No responder de forma repetida a lo que el niño siente",
      "Maltrato emocional=Humillar, rechazar, amenazar o culpar una y otra vez",
      "Pobreza=Falta de medios que pide ayuda, no acusación",
      "Strathearn et al. (2020)=Cohorte australiana seguida desde el nacimiento",
      "Stoltenborgh et al. (2013)=Trabajo que avisa de que el descuido se ha estudiado menos",
      "«En mi casa no pasa nada»=Frase de Marc que resume justo su problema"
    ],
    g: [
      "En el trauma del desarrollo pesa también lo que no ___.|ocurre|cuesta|suena",
      "La negligencia es difícil de ver porque no deja ___.|marca|tiempo|dinero",
      "Amenazar con el abandono es una forma de maltrato ___.|emocional|físico|accidental",
      "Confundir pobreza con negligencia lleva a ___ a quien habría que ayudar.|castigar|premiar|escuchar",
      "En la cohorte australiana, el maltrato emocional se asociaba a dificultades en la vida ___.|adulta|escolar|prenatal"
    ],
    tf: [
      "El maltrato emocional es siempre menos dañino que el físico.|F|Se asocia a un abanico amplio de dificultades en la vida adulta.",
      "Una familia sin calefacción por falta de dinero no es por eso negligente.|V",
      "La negligencia se ha estudiado más que otras formas de maltrato.|F|Se ha estudiado menos.",
      "Ignorar de forma repetida el llanto de un hijo puede ser negligencia emocional.|V"
    ],
    q: [
      "Marc tiene quince años. Nunca le han pegado. De pequeño lloraba solo en su cuarto y nadie mira sus notas. ¿Qué describe?|Negligencia emocional|Un trauma tipo I|Una crianza suficiente|Falta respuesta a lo que siente, de manera repetida.",
      "¿Por qué cuesta detectar la negligencia?|Porque es una ausencia|Porque es muy rara|Porque solo afecta a bebés|No deja marca y a menudo nadie la denuncia.",
      "Una madre con tres trabajos no llega a tiempo al pediatra. ¿Qué conviene hacer primero?|Ver qué recursos le faltan|Retirarle la custodia|Advertirle de una sanción|Hay que separar falta de medios y falta de cuidado.",
      "¿Qué conducta es maltrato emocional?|Culpar al hijo de todo lo malo|Poner hora para apagar la luz|Negarse a comprar otro juguete|Humillar, rechazar, amenazar o culpar de forma repetida daña."
    ],
    inc: [
      "Sobre la negligencia|Equivale a ser pobre|Puede ser física o emocional|Suele pasar inadvertida|Lo que la define es no cubrir necesidades pudiendo hacerlo."
    ],
    seq: [],
    cls: [
      "¿Qué muestra cada ejemplo?|Negligencia: nadie lo lleva al médico; nunca acuden cuando llora|Maltrato emocional: lo llaman inútil a diario; amenazan con abandonarlo|Falta de recursos: no pueden pagar la luz; comparten habitación por el alquiler"
    ] },
  { t: "Lo que parece otra cosa",
    tip: "El trauma puede parecer TDAH, conducta desafiante o falta de interés. Muchas etiquetas a la vez no explican el origen. Tampoco todo es trauma: el TDAH existe y es muy hereditario. Pregunta por las dos cosas: cuándo empezó, dónde ocurre, qué lo dispara y qué lo calma.",
    v: [
      "Vigilar el peligro=Lo que puede haber tras una falta de atención",
      "Quedarse en blanco=Señal que puede ser una crisis de ausencia o disociación",
      "Abrazar a desconocidos=Conducta que puede parecer solo cariño",
      "No pedir ayuda=Lo que hace quien aprendió que nadie venía",
      "Explotar por una tontería=Reacción posible ante una señal que recuerda al peligro",
      "D'Andrea et al. (2012)=Trabajo sobre el riesgo de acumular diagnósticos sueltos",
      "TDAH=Trastorno muy hereditario que puede convivir con el maltrato",
      "Ver trauma en todo=Error que lleva a buscar un culpable donde no lo hay"
    ],
    g: [
      "Ante un niño que no atiende, hay que preguntar por las ___ cosas: TDAH y trauma.|dos|cien|cero",
      "El TDAH es un trastorno muy ___.|hereditario|contagioso|pasajero",
      "Muchas etiquetas a la vez no explican el ___ de los problemas.|origen|número|precio",
      "Un niño puede tener autismo en una familia que lo cuida ___.|bien|mal|poco",
      "Quien no pide ayuda puede haber aprendido que nadie ___.|venía|dormía|cantaba"
    ],
    tf: [
      "El TDAH es siempre un trauma disfrazado.|F|Existe por sí mismo, es muy hereditario y puede darse junto al maltrato.",
      "Un niño con trauma complejo puede recibir varios diagnósticos sin que nadie pregunte por su casa.|V",
      "Si un niño tiene problemas de conducta, su familia lo ha maltratado.|F|Puede haber ansiedad, autismo u otros problemas en familias que cuidan bien.",
      "Quedarse en blanco en clase puede tener varias explicaciones.|V"
    ],
    q: [
      "Un niño no atiende en clase desde que empezó la violencia en casa. ¿Qué paso es más prudente?|Explorar trauma y TDAH|Descartar ya el TDAH|Medicar sin preguntar más|Ambos pueden coexistir. Importa cuándo empezó y dónde ocurre.",
      "¿Qué riesgo señalaron D'Andrea et al. (2012)?|Tratar de más una cosa y de menos otra|Hacer demasiadas preguntas sobre la casa|Detectar el maltrato demasiado pronto|Las etiquetas sueltas pueden ocultar el origen común.",
      "¿Qué pregunta ayuda a distinguir las causas?|¿Qué lo dispara y qué lo calma?|¿Quién tiene la culpa de esto?|¿Por qué no se porta bien?|El contexto, el inicio y los disparadores orientan mejor que la sospecha.",
      "Una niña se sienta en las rodillas de un desconocido. ¿Qué conviene?|Describir y explorar su historia|Celebrar lo cariñosa que es|Diagnosticarla en ese momento|Puede ser cariño o una relación social desinhibida. Hace falta más información."
    ],
    inc: [
      "Sobre el diagnóstico en estos niños|Todo problema infantil viene del trauma|Pueden coincidir varios problemas|Hay que preguntar por la casa|Ver trauma en todo es el error contrario, y también hace daño."
    ],
    seq: [],
    cls: [
      "¿Qué pregunta explora cada cosa?|Inicio: ¿cuándo empezó?; ¿antes atendía mejor?|Lugar: ¿ocurre en casa?; ¿y en el recreo?|Disparador: ¿qué pasa justo antes?; ¿algún ruido lo altera?"
    ] }
] },
{ n: 3, t: "¿Un diagnóstico propio?", cap: 1, pir: "alta", mods: [
  { t: "La propuesta que el DSM no aceptó",
    tip: "En 2005, van der Kolk propuso el trastorno traumático del desarrollo (DTD): daño interpersonal, problemas graves en el cuidado y dificultades de regulación. El DSM-5 (2013) y el DSM-5-TR (2022) no lo incluyeron. Sirve para describir o investigar, pero no es un diagnóstico oficial.",
    v: [
      "Bessel van der Kolk=Psiquiatra que propuso un diagnóstico nuevo en 2005",
      "DTD=Siglas en inglés del trastorno traumático del desarrollo",
      "Daño interpersonal=Primer requisito de la propuesta: agresiones o violencia",
      "Problemas graves en el cuidado=Segundo requisito, junto al daño causado por otros",
      "Tres terrenos de regulación=Cuerpo y emociones, atención y conducta, y relación",
      "Solapamiento=Objeción: se parece demasiado a otros diagnósticos",
      "DSM-5-TR=Manual de 2022 que tampoco recoge la propuesta",
      "Etiquetas sueltas=Lo que acumulan estos niños según el argumento clínico"
    ],
    g: [
      "El trastorno traumático del desarrollo no es un diagnóstico ___.|oficial|posible|triste",
      "La propuesta original es del año ___.|2005|2013|2022",
      "Una objeción fue la dificultad de incluir la ___ en la definición.|causa|edad|cura",
      "La propuesta pide daño interpersonal y problemas graves en el ___.|cuidado|barrio|idioma",
      "El DTD no aparece en ningún ___.|manual|artículo|debate"
    ],
    tf: [
      "El DSM-5 de 2013 incluyó el trastorno traumático del desarrollo.|F|Se rechazó, y tampoco está en el DSM-5-TR.",
      "Una objeción a la propuesta fue la falta de estudios suficientes en ese momento.|V",
      "El DTD se define por un único accidente grave.|F|Pide daño interpersonal junto con problemas graves en el cuidado.",
      "Se puede usar la expresión para investigar aunque no sea oficial.|V"
    ],
    q: [
      "Un informe escolar dice «diagnóstico: trastorno traumático del desarrollo». ¿Qué falla?|No es un diagnóstico oficial|Solo puede usarse en adultos|Hay que escribirlo en inglés|Puede describir, pero no figura en el DSM ni en la CIE.",
      "¿Cuál era el argumento clínico de van der Kolk?|El origen común se perdía|Los niños no tenían síntomas|El TEPT era demasiado raro|Se acumulaban etiquetas sueltas sin nombrar lo que las unía.",
      "¿Qué terrenos de regulación incluye la propuesta?|Cuerpo, atención y relación|Lectura, cálculo y dibujo|Altura, peso y apetito|Cuerpo y emociones, atención y conducta, y relación con uno mismo y los demás.",
      "¿Quién decidió no incluirlo en el DSM?|La asociación psiquiátrica de EE. UU.|La Organización Mundial de la Salud|La asociación española de pediatría|La Asociación Estadounidense de Psiquiatría publica el DSM."
    ],
    inc: [
      "Sobre el trastorno traumático del desarrollo|Figura en el DSM-5-TR|Lo propuso van der Kolk|Sigue en estudio|Nunca ha formado parte del DSM."
    ],
    seq: [],
    cls: [] },
  { t: "Lo que sí dice la CIE-11",
    tip: "La CIE-11 sí incluye el TEPT complejo (6B41): reexperimentar, evitar y amenaza actual, más tres alteraciones en la organización de uno mismo: emociones, autoconcepto y relaciones. Depende de los síntomas, no del suceso. El DSM-5-TR no lo recoge. El ITQ lo evalúa con 12 preguntas.",
    v: [
      "6B41=Código del TEPT complejo en la CIE-11",
      "Reexperimentar=Volver a vivir en el presente lo ocurrido",
      "Amenaza actual=Sobresalto y vigilancia",
      "Organización de uno mismo=Emociones, autoconcepto y relaciones alteradas",
      "ITQ=Cuestionario de 12 preguntas para TEPT y TEPT complejo",
      "ITQ-CA=Versión para menores del cuestionario",
      "Subtipo disociativo=Variante del TEPT que ofrece el DSM-5-TR",
      "Haselgruber et al. (2020)=Estudio con niños en acogimiento que separó tres grupos"
    ],
    g: [
      "El TEPT complejo es un diagnóstico de la ___.|CIE-11|DSM-5-TR|E2P",
      "El diagnóstico depende de los ___, no del tipo de suceso.|síntomas|apellidos|testigos",
      "El TEPT complejo suma ___ alteraciones a los síntomas del TEPT.|tres|seis|doce",
      "Verse sin valor, derrotado o culpable es una alteración del ___.|autoconcepto|sueño|apetito",
      "Casi la mitad de los niños en acogimiento del estudio tenía ___ síntomas.|pocos|muchos|todos"
    ],
    tf: [
      "Haber sufrido maltrato repetido basta para diagnosticar TEPT complejo.|F|Aumenta el riesgo, pero hacen falta los síntomas.",
      "El TEPT complejo puede diagnosticarse en menores y en adultos.|V",
      "El DSM-5-TR recoge el TEPT complejo con otro código.|F|No lo recoge. Ofrece un TEPT con subtipo disociativo.",
      "La prevalencia del TEPT complejo se sitúa entre el 1 % y el 8 % de la población.|V"
    ],
    q: [
      "Una joven revive lo ocurrido, lo evita y vive en alerta. Además se cree sin valor, estalla y rehúye a todos. ¿Qué encaja?|TEPT complejo|Duelo normal|TEPT simple|Cumple los tres grupos del TEPT y las tres alteraciones de la organización de uno mismo.",
      "¿Cuál es un síntoma propio del TEPT y no de la organización de uno mismo?|Evitar recordatorios|Sentirse sin valor|No poder acercarse a otros|La evitación pertenece a los tres grupos del TEPT.",
      "¿Qué porcentaje de los niños acogidos mostró síntomas de TEPT complejo en el estudio de 2020?|El 22,8 %|El 45,6 %|El 90 %|Otro 31,6 % tenía síntomas de TEPT, y un 45,6 %, pocos síntomas.",
      "¿Hasta dónde llega la prevalencia en centros de salud mental?|Hasta el 50 %|Hasta el 8 %|Hasta el 1 %|Lo resume la revisión de Maercker et al. (2022)."
    ],
    inc: [
      "Sobre el TEPT complejo|Exige un tipo concreto de suceso|Incluye los síntomas del TEPT|Tiene el código 6B41|La CIE-11 lo define por los síntomas."
    ],
    seq: [],
    cls: [
      "¿A qué grupo pertenece?|TEPT: evitar el lugar; revivir la escena; vivir en alerta|Organización de uno mismo: verse sin valor; no controlar las emociones; sentirse lejos de todos"
    ] },
  { t: "Qué muestran los estudios de campo",
    tip: "En 236 menores, el 34 % cumplía criterios de DTD y el 29 % de TEPT. En otro estudio con 271, los problemas de apego, con violencia (36,2 %) o sin ella (32,5 %), se asociaban a más DTD que la violencia sola (17,5 %). Casi todos los datos vienen del grupo que lo propuso.",
    v: [
      "Victimización=Haber sufrido o presenciado agresiones",
      "Trauma de apego=Maltrato emocional, separación o incapacidad del cuidador",
      "34 %=Menores que cumplían los criterios de DTD en la muestra de 236",
      "29 %=Menores que cumplían los criterios de TEPT en la misma muestra",
      "17,5 %=Cumplían DTD entre quienes solo habían vivido violencia",
      "36,2 %=Cumplían DTD con violencia y problemas de apego a la vez",
      "Spinazzola et al. (2021)=Estudio que separó la violencia de los fallos del cuidado",
      "Morelli y Villodas (2022)=Revisión independiente de 21 artículos sobre la propuesta"
    ],
    g: [
      "Los problemas de apego se asociaban a más DTD, con o sin ___.|violencia|escuela|hermanos",
      "La revisión independiente reunió ___ artículos.|21|236|271",
      "El daño no está solo en el golpe, también en quedarse sin quien ___.|ayude|grite|compita",
      "Faltan muestras mayores y grupos de investigación ___.|distintos|secretos|iguales",
      "DTD y TEPT coincidían a menudo, pero no ___.|siempre|nunca|bien"
    ],
    tf: [
      "En el estudio de 2021, la violencia sola se asociaba al porcentaje más alto de DTD.|F|Era el 17,5 %, frente a más del 32 % con problemas de apego.",
      "La separación del cuidador forma parte del trauma de apego.|V",
      "Todos los menores con DTD cumplían también criterios de TEPT.|F|Los dos cuadros coincidían a menudo, no siempre.",
      "La revisión de Morelli y Villodas (2022) fue favorable, con advertencias.|V"
    ],
    q: [
      "Un niño nunca ha visto violencia. Su madre enfermó y pasó años sin cuidarlo. ¿Qué sugiere el estudio de 2021?|Que conviene explorarlo también|Que no puede tener dificultades|Que solo importa si hubo golpes|Los problemas de apego sin violencia alcanzaban el 32,5 %.",
      "¿Qué limita hoy la fuerza de estos datos?|Proceden sobre todo de un grupo|Se recogieron solo en adultos|Contradicen cualquier experiencia|Hacen falta estudios de otros equipos y muestras mayores.",
      "¿Qué es un ejemplo de victimización?|Presenciar palizas en casa|Separarse por una enfermedad|Tener un cuidador deprimido|Incluye sufrir o presenciar agresiones y violencia.",
      "¿Qué conclusión general dejan los estudios de campo?|El cuidado pesa mucho|La violencia no importa|El TEPT no existe|Faltar quien ayude se asocia a más dificultades, incluso sin violencia."
    ],
    inc: [
      "Sobre los estudios de campo del DTD|Demuestran que debe ser oficial|Encontraron relación con el apego|Incluyeron a menores|Son datos favorables, pero con límites que la propia revisión señala."
    ],
    seq: [],
    cls: [
      "¿Qué tipo de experiencia es?|Victimización: le pegaron; vio agredir a su madre|Trauma de apego: lo separaron de su cuidadora; su padre no podía ocuparse de él"
    ] },
  { t: "Nombrar sin encasillar",
    tip: "Diagnostica con lo que existe y, si no se cumple, describe. Escribe una formulación: qué vivió, para qué le sirve lo que hace, qué lo calma y qué tiene de fuerte. No conviertas el trauma en identidad. Y revisa: un niño de seis años no es el mismo a los nueve.",
    v: [
      "Formulación=Explicación breve que une historia, conducta y función",
      "Función de la conducta=Para qué le sirve al niño lo que hace",
      "Puntos fuertes=Lo que se le da bien y conviene anotar",
      "Etiqueta de identidad=Frase que reduce al niño a lo que vivió",
      "«Ha vivido cosas muy duras»=Manera de nombrar el daño que abre puertas",
      "«Es una niña traumatizada»=Manera de nombrar el daño que cierra puertas",
      "Revisar=Volver a mirar el caso cuando el niño crece",
      "Lista de siglas=Lo que suele ayudar menos que un buen párrafo"
    ],
    g: [
      "Si se cumplen los criterios de un trastorno, se dice; si no, se ___.|describe|inventa|oculta",
      "Una buena formulación explica para qué ___ la conducta.|sirve|cuesta|engaña",
      "El trauma no debe usarse como etiqueta de ___.|identidad|archivo|fecha",
      "La formulación debe incluir también lo que el niño tiene de ___.|fuerte|raro|caro",
      "Un niño de seis años no es el mismo a los nueve, por eso se ___.|revisa|castiga|repite"
    ],
    tf: [
      "Una buena formulación incluye el mayor número posible de diagnósticos.|F|Une historia, conducta, función y puntos fuertes en pocas líneas.",
      "Decir «se defiende porque ha vivido cosas duras» orienta más que «es agresiva».|V",
      "El diagnóstico hecho a los seis años vale para siempre.|F|Hay que revisarlo, porque el niño y su entorno cambian.",
      "Si un menor cumple criterios de TEPT, conviene decirlo.|V"
    ],
    q: [
      "¿Qué frase encaja en una formulación útil?|«Ataca primero porque eso la protegía»|«Ataca porque es mala y no tiene arreglo»|«Ataca y de mayor será una persona violenta»|Explica la función de la conducta y deja margen para el cambio.",
      "Un equipo duda entre tres diagnósticos y ninguno se cumple. ¿Qué es mejor?|Describir lo que se observa|Poner los tres por si acaso|Cerrar el caso sin escribir nada|Cuando no se cumplen los criterios, una descripción clara ayuda más.",
      "¿Qué frase evita encasillar?|«Ha vivido cosas muy duras»|«Es una niña traumatizada»|«Está rota desde pequeña»|Separa a la niña de lo que le ocurrió.",
      "¿Qué debe saber quien lee una buena formulación?|Por dónde empezar|A quién culpar|Cómo será de adulto|Dice qué pasó, para qué sirve la conducta, qué calma y qué hay de fuerte."
    ],
    inc: [
      "Sobre nombrar sin encasillar|La etiqueta debe definir al niño|Conviene anotar lo que lo calma|Hay que revisar con el tiempo|El trauma es algo que le pasó, no lo que es."
    ],
    seq: [],
    cls: [
      "¿Abre o cierra puertas?|Abre: se defiende porque la asustaron; se calma si le avisan|Cierra: es una traumatizada; no tiene remedio"
    ] }
] },
{ n: 4, t: "Miedo sin salida: el apego desorganizado", cap: 2, pir: "alta", mods: [
  { t: "Seguro, inseguro y desorganizado",
    tip: "Bowlby pensó el apego como una forma de mantener cerca a quien cuida. Ainsworth lo observó en la situación extraña: importa el reencuentro. Hay patrón seguro, evitativo y resistente. Main y Solomon añadieron el desorganizado: falta de estrategia coherente por momentos. No son enfermedades.",
    v: [
      "John Bowlby=Autor que pensó que los bebés nacen preparados para mantener cerca a quien cuida",
      "Mary Ainsworth=Autora de la situación extraña",
      "Situación extraña=Observación con dos separaciones breves y dos reencuentros",
      "Patrón seguro=Busca contacto al volver el adulto, se calma y juega",
      "Patrón evitativo=Parece indiferente y se entretiene con los juguetes",
      "Patrón resistente=Busca contacto y a la vez lo rechaza",
      "Patrón desorganizado=Falta por momentos una estrategia coherente ante el cuidador",
      "Main y Solomon=Autoras que describieron la cuarta posibilidad en los años ochenta"
    ],
    g: [
      "Lo que más informa en la situación extraña es el ___.|reencuentro|juguete|horario",
      "El patrón más frecuente es el ___.|seguro|evitativo|desorganizado",
      "Los patrones inseguros organizados son ___ al cuidador que toca.|adaptaciones|castigos|enfermedades",
      "La situación extraña se usa con niños de entre uno y ___ años.|dos|siete|doce",
      "Acercarse de espaldas o quedarse inmóvil es propio del patrón ___.|desorganizado|seguro|resistente"
    ],
    tf: [
      "El apego evitativo es una enfermedad infantil.|F|Es una adaptación al cuidador. Ninguno de los patrones es una enfermedad.",
      "Un niño con apego seguro puede protestar cuando su madre se va.|V",
      "El patrón desorganizado es una estrategia muy bien planificada.|F|Es justo la falta momentánea de una estrategia coherente.",
      "En 97 muestras con 8.186 niños, el patrón seguro fue el más frecuente.|V"
    ],
    q: [
      "Al volver su padre, un niño estira los brazos y a la vez lo empuja. Cuesta consolarlo. ¿Qué patrón sugiere?|Resistente|Evitativo|Seguro|Busca el contacto y lo rechaza. También se llama ambivalente.",
      "¿Qué mira sobre todo quien observa la situación extraña?|Cómo recibe al adulto que vuelve|Cuánto pesan los juguetes que usa|Cuántas palabras dice el niño|El reencuentro muestra si puede usar al adulto para calmarse.",
      "Un niño sigue jugando sin mirar a su madre cuando vuelve. ¿Qué patrón sugiere?|Evitativo|Resistente|Seguro|Parece indiferente. Es una manera de adaptarse a ese cuidador.",
      "¿Qué vieron Main y Solomon en las grabaciones que no encajaban?|Conductas sin estrategia clara|Un exceso de apego seguro|Errores de la cámara|Gestos de miedo, parones o movimientos raros ante el cuidador."
    ],
    inc: [
      "Sobre los patrones de apego|El desorganizado es una enfermedad|El seguro es el más común|Se observan en el reencuentro|Ninguno de los patrones es un trastorno."
    ],
    seq: [],
    cls: [
      "¿Qué patrón sugiere cada conducta?|Seguro: busca contacto y se calma; vuelve a jugar tranquilo|Evitativo: no mira al adulto que vuelve; parece indiferente|Desorganizado: se queda inmóvil; se acerca de espaldas"
    ] },
  { t: "Acercarse a quien asusta",
    tip: "Ante el peligro, el niño quiere acercarse a su figura de apego. Si es ella quien asusta, también quiere alejarse. Main y Hesse lo llamaron miedo sin solución. Se relaciona con el maltrato (d = 2,19), pero cinco riesgos sociales acumulados mostraban un aumento que no se distinguía del suyo.",
    v: [
      "Miedo sin solución=El refugio y el peligro son la misma persona",
      "Main y Hesse (1990)=Autores que explicaron la paradoja del niño asustado",
      "Impulso de acercarse=Lo que mueve al niño ante un peligro",
      "Impulso de alejarse=Lo que aparece si el miedo viene del cuidador",
      "Cyr et al. (2010)=Metaanálisis sobre maltrato, riesgos sociales y desorganización",
      "Cinco riesgos acumulados=Situación que también se asocia a desorganización sin maltrato",
      "Brazos a medio levantar=Gesto de Leo que dura segundos y cuesta ver",
      "Consuelo=Final del miedo cuando el cuidador está tranquilo"
    ],
    g: [
      "En el miedo sin solución, quien debía calmar es quien ___.|asusta|juega|duerme",
      "La relación entre maltrato y desorganización fue muy ___.|grande|pequeña|dudosa",
      "Los dos impulsos que chocan son acercarse y ___.|alejarse|dormirse|reírse",
      "Una vida con muchos ___ sociales también puede desorganizar.|riesgos|eventos|juegos",
      "Con un cuidador tranquilo, el miedo acaba en ___.|consuelo|castigo|rabia"
    ],
    tf: [
      "Solo el maltrato se asocia al apego desorganizado.|F|También la acumulación de cinco riesgos sociales.",
      "Un bebé asustado busca a su figura de apego aunque sea ella quien lo asusta.|V",
      "Las señales de desorganización duran siempre varios minutos y son evidentes.|F|Pueden durar unos segundos. Hace falta saber mirar.",
      "La pobreza y la poca escolarización cuentan entre los riesgos sociales estudiados.|V"
    ],
    q: [
      "Leo, de quince meses, sonríe a su madre, avanza, se para y mira a la pared. ¿Qué explicación dieron Main y Hesse?|Dos impulsos que se bloquean|Una simple distracción del juego|Un retraso en aprender a andar|Quiere acercarse y alejarse a la vez, y se queda parado.",
      "¿Qué sorpresa trajo el estudio de Cyr et al. (2010)?|El peso de los riesgos acumulados|La falta de relación con el maltrato|La ausencia de apego en la pobreza|El aumento con cinco riesgos no se distinguía del asociado al maltrato.",
      "¿Por qué el niño no tiene salida?|Su refugio es también el peligro|Su refugio está demasiado lejos|Su refugio nunca le da miedo|Acudir a quien asusta no calma, y alejarse lo deja solo.",
      "¿Qué conviene recordar ante una familia con muchas dificultades?|Apoyarla también protege el vínculo|La pobreza demuestra que hay maltrato|Solo importa si el niño ha sido golpeado|Aliviar los riesgos forma parte de la ayuda."
    ],
    inc: [
      "Sobre el miedo sin solución|Se resuelve si el niño se acerca más|Lo describieron Main y Hesse|Junta dos impulsos contrarios|Acercarse lo lleva justo a la fuente del miedo."
    ],
    seq: [
      "Cómo se bloquea el niño|Algo lo asusta>Quiere acercarse a su cuidador>El miedo viene de él>Quiere alejarse>Se queda sin salida"
    ],
    cls: [] },
  { t: "Cuando el niño toma el mando",
    tip: "Hacia los cinco o seis años, algunos niños hacen previsible al adulto dirigiéndolo. El controlador punitivo manda y humilla; el cuidador anima y consuela. El segundo suele recibir elogios y también lo pasa mal. A la larga hay más problemas de conducta, con un efecto modesto (d = 0,34).",
    v: [
      "Controlador punitivo=Da órdenes, humilla y castiga al adulto",
      "Controlador cuidador=Anima, consuela y entretiene al adulto",
      "Parentificación=El niño ocupa el lugar del adulto",
      "«¡Qué maduro es!»=Elogio que puede tapar una carga que no le toca",
      "Moss et al. (2004)=Estudio que comparó los caminos de estos niños",
      "Dificultades hacia dentro=Ansiedad o tristeza que no molestan a nadie",
      "Problemas hacia fuera=Conductas visibles como pegar o desafiar",
      "Fearon et al. (2010)=Metaanálisis que halló un efecto modesto, de 0,34"
    ],
    g: [
      "Algunos niños hacen previsible al adulto ___.|dirigiéndolo|ignorándolo|imitándolo",
      "El niño que no molesta merece la ___ atención que el que pega.|misma|menor|última",
      "El controlador cuidador tenía más dificultades hacia ___.|dentro|fuera|delante",
      "El apego desorganizado aumenta el ___, no escribe el futuro.|riesgo|sueldo|talento",
      "Irene hace la cena porque su padre no se levanta: es un ejemplo de ___.|parentificación|corregulación|mentalización"
    ],
    tf: [
      "Un niño que consuela siempre a su madre está bien, porque es maduro.|F|Puede cargar con un lugar que no le toca y sufrir por dentro.",
      "Los controladores punitivos tenían más problemas de conducta visibles.|V",
      "El apego desorganizado determina que habrá problemas de conducta.|F|El efecto medio es modesto. Aumenta el riesgo en grupos.",
      "Las conductas de control suelen aparecer hacia los cinco o seis años.|V"
    ],
    q: [
      "Hugo, de seis años, le dice a su madre «cállate, no sabes hacer nada». ¿Qué conducta es?|Controladora punitiva|Controladora cuidadora|Evitativa organizada|Manda y humilla. También es una forma de hacer previsible al adulto.",
      "Una niña de siete años hace la cena y todos la felicitan. ¿Qué falta preguntar?|Quién se ocupa de ella|Qué receta prefiere|Por qué no cocina más|El elogio puede ocultar que asume funciones de adulto.",
      "¿Qué significa d = 0,34 en este contexto?|Un efecto modesto|Un destino seguro|Una relación nula|Hay más riesgo de media, pero no permite predecir un caso.",
      "¿Para qué sirve dirigir al adulto?|Para hacerlo previsible|Para llamar al médico|Para aprender a leer|El control da cierta seguridad al niño cuando el adulto no la ofrece."
    ],
    inc: [
      "Sobre los niños controladores|Solo preocupan si pegan|Unos mandan y otros consuelan|Buscan que el adulto sea previsible|El que consuela también puede sufrir, aunque no moleste."
    ],
    seq: [],
    cls: [
      "¿Qué tipo de control muestra?|Punitivo: «tú te callas»; castiga a su padre|Cuidador: «no llores, mami»; entretiene a su madre triste"
    ] },
  { t: "Lo que la etiqueta no permite decir",
    tip: "El apego desorganizado no prueba maltrato, describe la relación con una persona y no predice casos. Exige un procedimiento y formación. Tampoco sirve para repartir una custodia. No es el trastorno de apego reactivo ni la relación social desinhibida. Describe lo que ves, no dictes sentencia.",
    v: [
      "Granqvist et al. (2017)=Advertencia sobre el uso de esta etiqueta en protección de menores",
      "Forslund et al. (2022)=Cautelas sobre la teoría del apego en los juzgados de familia",
      "Trastorno de apego reactivo=El niño casi no busca consuelo de nadie",
      "Relación social desinhibida=El niño se va con cualquiera",
      "Una persona=Aquello respecto a lo que se clasifica el apego",
      "Observación útil=«Se queda quieto unos segundos y no la mira»",
      "Sentencia=«Leo es desorganizado»",
      "Formación acreditada=Lo que hace falta para codificar este patrón"
    ],
    g: [
      "El apego desorganizado no sirve como ___ de maltrato.|prueba|palabra|tema",
      "El patrón describe la relación con una ___, no un rasgo del niño.|persona|ciudad|edad",
      "El vínculo seguro con una persona no ___ el vínculo con otra.|excluye|mejora|permite",
      "Hay intervenciones que ___ la desorganización.|reducen|prohíben|heredan",
      "El trastorno de apego reactivo es ___ frecuente.|poco|muy|siempre"
    ],
    tf: [
      "Ver a un niño un rato en la sala de espera basta para decir que está desorganizado.|F|Hace falta un procedimiento y una formación acreditada.",
      "Un niño puede tener un patrón distinto con cada cuidador.|V",
      "El patrón desorganizado y el trastorno de apego reactivo son lo mismo.|F|El segundo es un diagnóstico poco frecuente con cuidados muy insuficientes.",
      "La teoría del apego no da una receta para repartir la custodia.|V"
    ],
    q: [
      "Un informe dice «está desorganizado, luego lo maltratan». ¿Qué error comete?|Usa el patrón como prueba|Escribe mal el término|Olvida la edad del padre|Hay otras causas posibles. No sirve como prueba en un caso.",
      "¿Qué frase es una buena observación?|«Se para y no mira a su madre»|«Es un niño desorganizado»|«Tendrá un trastorno de mayor»|Describe lo que ocurre sin convertirlo en un rasgo ni en un pronóstico.",
      "Un niño de cuatro años no busca consuelo de nadie tras años en una institución. ¿Qué conviene valorar?|Apego reactivo|Apego evitativo|Patrón resistente|Es poco frecuente y exige una historia de cuidados muy insuficientes.",
      "¿Qué pidieron los investigadores en 2022 a los juzgados de familia?|Prudencia con la teoría del apego|Custodia siempre para la madre|Pruebas de apego en cada juicio|Un vínculo seguro no excluye otro y no hay receta para la custodia."
    ],
    inc: [
      "Sobre los límites de la etiqueta|Permite predecir el futuro de un niño|No es un diagnóstico|Puede cambiar con ayuda|Aumenta el riesgo en grupos, pero no predice casos."
    ],
    seq: [],
    cls: [
      "¿Observación o sentencia?|Observación: se queda quieto cuatro segundos; no mira a su madre al volver|Sentencia: es desorganizado; lo están maltratando"
    ] }
] }
);

// SAIMAP Psicología · Trauma complejo del desarrollo · Unidades 05–08
window.COURSE.units.push(
{ n: 5, t: "Cuidar con el pasado a cuestas", cap: 2, pir: "media", mods: [
  { t: "Asustar y estar asustado",
    tip: "También desorganiza el adulto que está asustado: se ausenta, da un salto, se queda con cara de miedo. Lyons-Ruth añadió retirarse, burlarse, enviar mensajes contradictorios o pedir consuelo al niño. La asociación es r = ,34. Si el apego propio era seguro, el efecto de una pérdida sin elaborar se reducía.",
    v: [
      "Conducta atemorizante=Gestos o actos del adulto que dan miedo al niño",
      "Conducta atemorizada=El adulto muestra temor o se ausenta ante su hijo",
      "Carlo Schuengel=Investigador que estudió a 85 madres en 1999",
      "Karlen Lyons-Ruth=Autora que amplió la lista de conductas que dejan solo al niño",
      "Mensaje contradictorio=Decir «ven aquí» con el cuerpo rígido",
      "Pérdida sin elaborar=Duelo del adulto que aún interfiere en su manera de cuidar",
      "Madigan et al. (2006)=Metaanálisis con 851 familias que halló una correlación de ,34",
      "Pedir consuelo al hijo=Conducta que invierte los papeles"
    ],
    g: [
      "Un adulto que está ___ también asusta a su bebé.|asustado|descansado|contento",
      "En las madres con apego ___, el efecto de la pérdida sin elaborar se reducía.|seguro|evitativo|dudoso",
      "«Ven aquí» con el cuerpo rígido es un mensaje ___.|contradictorio|claro|divertido",
      "La conducta que asusta explicaba una parte ___ del paso de una generación a otra.|pequeña|enorme|exacta",
      "El niño no sabe qué ha pasado, pero lee la ___ del adulto.|cara|agenda|firma"
    ],
    tf: [
      "Solo los gritos y los golpes pueden desorganizar a un bebé.|F|También un adulto asustado o ausente puede hacerlo.",
      "Burlarse de un niño que pide consuelo está en la lista que amplió Lyons-Ruth.|V",
      "Una correlación de ,34 indica que el hijo tendrá sin duda apego desorganizado.|F|Indica asociación entre grupos, no un destino.",
      "Las madres con una pérdida sin elaborar mostraban más conductas que asustan.|V"
    ],
    q: [
      "Una madre se queda ausente, con cara de terror, mientras cambia a su bebé. ¿Qué es?|Conducta atemorizada|Conducta formativa|Corregulación eficaz|El bebé lee el miedo en la cara del adulto aunque no haya gritos.",
      "¿Qué matiz encontró Schuengel en 1999?|El apego seguro amortigua|La pérdida no influye nada|Los bebés no notan el miedo|Con apego propio seguro, la pérdida sin elaborar pesaba menos.",
      "Un padre abraza a su hija de tres años y le pide que no lo deje solo. ¿Qué ocurre?|Se invierten los papeles|Se repara un desajuste|Se pone un límite claro|Pedir consuelo al niño lo deja sin adulto que lo sostenga.",
      "¿Qué queda por explicar según Madigan et al. (2006)?|Buena parte de la transmisión|La existencia del apego infantil|El número de familias estudiadas|La conducta que asusta solo daba cuenta de una parte."
    ],
    inc: [
      "Sobre las conductas que desorganizan|Requieren que haya violencia física|Incluyen la burla y el rechazo|Incluyen la ausencia del adulto|Un adulto asustado o ausente también puede desbordar al niño."
    ],
    seq: [],
    cls: [
      "¿Asusta o está asustado?|Atemorizante: grita a un palmo de la cara; levanta la mano|Atemorizada: se queda ausente; salta cuando el bebé llora"
    ] },
  { t: "Hostiles, indefensos, ausentes",
    tip: "George y Solomon encontraron indefensión en padres de niños desorganizados: «no puedo con él». Hay tres estados, hostil, indefenso y ausente, por los que casi todos pasan algún rato. El problema es quedarse. Un adulto desbordado por dentro puede pedir ayuda y no desbordar al hijo.",
    v: [
      "Estado hostil=Grita, humilla y ve mala intención",
      "Estado indefenso=Cede, suplica y se pone a la altura del niño",
      "Estado ausente=Mira sin ver, no responde y se encierra",
      "George y Solomon=Autoras que estudiaron qué piensan de sí mismos estos padres",
      "Parentalidad desorganizada=El adulto está desbordado por dentro",
      "Parentalidad desorganizante=La conducta del adulto desborda al niño",
      "«Si siento algo, me hundo»=Idea que puede haber debajo de la ausencia",
      "Salir un minuto y volver=Forma de que el desorden propio no llegue entero al hijo"
    ],
    g: [
      "Cuando un adulto se siente indefenso, abandona su lugar de ___.|protector|alumno|juez",
      "Los tres estados no son tipos de ___, casi todos pasan por ellos.|personas|familias|niños",
      "«Me provoca, igual que me provocaban a mí» puede estar debajo del estado ___.|hostil|ausente|indefenso",
      "Parentalidad desorganizante es la que ___ al niño.|desborda|calma|enseña",
      "El problema no es pasar por un estado, sino ___ a vivir en él.|quedarse|negarse|aprender"
    ],
    tf: [
      "Un padre desbordado por dentro desborda siempre a su hijo.|F|Puede pedir ayuda, salir un minuto y volver.",
      "Ceder y suplicar a un niño puede ser señal de indefensión.|V",
      "El estado hostil es un tipo de personalidad que no cambia.|F|Es un estado. Casi todos los padres pasan por alguno algún rato.",
      "«Me da miedo mi hijo» es una frase de indefensión.|V"
    ],
    q: [
      "Una madre dice «manda ella, yo no puedo» y le suplica a su hija que cene. ¿Qué estado muestra?|Indefenso|Hostil|Ausente|Ha perdido su lugar de protectora y se pone a la altura de la niña.",
      "Abel dice «mi hijo lloraba y yo oía a mi padre». ¿Qué muestra?|Un recuerdo que se cuela|Una mentira para justificarse|Un problema de audición leve|El llanto del hijo activaba la historia propia del padre.",
      "Un padre siente que va a gritar, sale un minuto y vuelve más tranquilo. ¿Qué es cierto?|Su desborde no llega al hijo|Ha abandonado a su hijo|Es un padre desorganizante|Estar desbordado por dentro no obliga a desbordar al niño.",
      "¿Qué puede haber debajo del estado ausente?|Temor a sentir|Ganas de castigar|Exceso de energía|La idea «si siento algo, me hundo» lleva a desconectarse."
    ],
    inc: [
      "Sobre los tres estados|Sirven para clasificar a las personas|Son frecuentes por momentos|Pueden ocultar miedo o dolor|Describen momentos, no tipos de padres."
    ],
    seq: [],
    cls: [
      "¿Qué estado muestra?|Hostil: «lo haces para fastidiarme»; humilla|Indefenso: «no soy capaz»; suplica|Ausente: mira sin ver; no contesta"
    ] },
  { t: "Fantasmas y ángeles en la habitación",
    tip: "Fraiberg llamó fantasmas a las escenas del pasado que se cuelan en la crianza. Recordar los hechos no protege por sí solo; recordar lo que se sintió, sí puede: es una observación clínica. Lieberman añadió los ángeles: recuerdos de haber sido bien tratado. En consulta se pregunta por los dos.",
    v: [
      "Selma Fraiberg=Autora del texto de 1975 que cambió la terapia con bebés",
      "Fantasmas en la habitación=El pasado doloroso que se cuela en la crianza",
      "Ángeles en la habitación=Recuerdos de haber sido bien cuidado",
      "Alicia Lieberman=Autora que añadió la otra mitad treinta años después",
      "Narayan et al. (2017)=Estudio piloto sobre recuerdos buenos y malestar",
      "«Me pegaban, como a todos»=Relato de los hechos sin emoción",
      "«Que viene el coco»=Grabado de Goya sobre el miedo como método",
      "Observación clínica=Idea nacida de la consulta, sin un ensayo que la pruebe"
    ],
    g: [
      "Según Fraiberg, ayuda recordar lo que se ___, no solo lo que pasó.|sintió|compró|escribió",
      "Los ángeles dan un ___ del que tirar al cuidar.|modelo|premio|susto",
      "Una madre no oye llorar a su bebé porque nadie la ___ a ella.|oyó|pagó|vio nacer",
      "Los recuerdos buenos se asociaban a ___ malestar en adultos con infancia difícil.|menos|más|igual",
      "En consulta se pregunta por los fantasmas y por los ___.|ángeles|vecinos|testigos"
    ],
    tf: [
      "Contar los hechos sin emoción basta para no repetirlos.|F|Según Fraiberg, lo que puede ayudar es recordar también lo que se sintió.",
      "Una maestra que guardaba el bocadillo puede ser un ángel en la habitación.|V",
      "La idea de Fraiberg sobre recordar procede de un gran ensayo clínico.|F|Es una observación clínica, útil pero no probada con un ensayo.",
      "El trabajo de Narayan et al. (2017) fue un estudio piloto.|V"
    ],
    q: [
      "Un padre cuenta riendo «me daban con el cinturón, como a todos» y grita a su hijo. ¿Qué falta explorar?|Lo que sintió entonces|La marca del cinturón|La edad de sus vecinos|Los hechos están, la emoción no. Ahí puede empezar el cambio.",
      "¿Qué pregunta busca un ángel en la habitación?|¿Quién te hizo sentir a salvo?|¿Quién te hizo más daño?|¿Quién tiene la culpa de todo?|Busca un recuerdo de buen trato que sirva de modelo.",
      "¿Qué ocurrió con la madre que describió Fraiberg?|Empezó a oír a su bebé|Dejó de tener recuerdos|Entregó a su bebé a otra familia|Cuando pudo sentir su dolor acompañada, oyó el llanto de su hijo.",
      "¿Cuánta certeza dan los datos sobre los ángeles?|Son iniciales y prometedores|Son definitivos y muy amplios|Demuestran que no sirven|Procede sobre todo de la clínica y de un estudio piloto."
    ],
    inc: [
      "Sobre fantasmas y ángeles|Solo interesa hablar de lo malo|Fraiberg escribió sobre los primeros|Lieberman escribió sobre los segundos|Se pregunta por lo que dolió y por lo que ayudó."
    ],
    seq: [],
    cls: [
      "¿Fantasma o ángel?|Fantasma: oye a su padre cuando el hijo llora; se tensa sin saber por qué|Ángel: la abuela que peinaba despacio; una maestra atenta"
    ] },
  { t: "La repetición no es una condena",
    tip: "Haber sufrido maltrato aumenta la probabilidad de ejercerlo (OR = 2,99; d = 0,45), pero la mayoría no repite. La transmisión del apego también es más débil de lo que se creyó. Las madres que no repetían contaban con relaciones seguras, estables y afectuosas.",
    v: [
      "OR de 2,99=Dato de Assink et al. sobre el maltrato entre generaciones",
      "Transmisión intergeneracional=Paso de patrones de padres a hijos, probable pero no seguro",
      "Jaffee et al. (2013)=Estudio sobre las madres que no repetían el maltrato",
      "Verhage et al. (2016)=Trabajo que halló una correlación de ,31 para la transmisión del apego",
      "Relaciones seguras y estables=Lo que tenían las madres que cortaron la repetición",
      "«Los maltratados maltratan»=Frase exagerada que añade miedo y vergüenza",
      "Nivel de partida=Riesgo inicial, que suele ser bajo",
      "Estudios publicados=Los que pueden inflar la cifra por dejar fuera resultados nulos"
    ],
    g: [
      "La ___ de quienes sufrieron maltrato no lo repite.|mayoría|minoría|mitad exacta",
      "Una OR compara el riesgo entre ___.|grupos|hermanos|ciudades",
      "Decir a alguien que repetirá añade vergüenza y lo aleja de pedir ___.|ayuda|dinero|perdón",
      "La transmisión del apego es más ___ de lo que se creyó en los noventa.|débil|fuerte|rápida",
      "Lo que se dañó en una relación encuentra arreglo en ___.|otras|secreto|silencio"
    ],
    tf: [
      "Una OR de 2,99 significa que tres de cada cuatro personas repiten.|F|Significa que el riesgo sube desde un nivel de partida que suele ser bajo.",
      "El maltrato sufrido aumenta la probabilidad de ejercerlo.|V",
      "La transmisión entre generaciones se debe solo a los genes.|F|También influyen la pobreza, el consumo, la violencia de pareja o el barrio.",
      "Las relaciones afectuosas con la pareja y los hijos ayudan a cortar el ciclo.|V"
    ],
    q: [
      "Una embarazada que sufrió maltrato teme ser igual que su madre. ¿Qué le dices?|Que la mayoría no lo repite|Que es mejor no tener hijos|Que no hay ningún riesgo|Hay más riesgo, pero no es un destino. El apoyo y las relaciones seguras ayudan.",
      "¿Qué distinguía a las madres que no repetían?|Relaciones estables y cariñosas|Haber olvidado su infancia|No hablar nunca del pasado|Lo mostró el trabajo de Jaffee et al. (2013).",
      "¿Qué puede inflar la relación entre maltrato sufrido y ejercido?|Preguntar todo a la misma persona|Estudiar a demasiadas familias|Medir las dos cosas por separado|Una misma persona informa de su infancia y de su crianza.",
      "¿Qué avisó el metaanálisis de Assink et al. (2018)?|Que la cifra puede estar inflada|Que el riesgo no existe|Que todos repiten el patrón|Había indicios de sesgo en los estudios publicados."
    ],
    inc: [
      "Sobre la repetición del maltrato|Es inevitable sin terapia|El riesgo aumenta|Las buenas relaciones protegen|La mayoría no lo repite, con o sin terapia."
    ],
    seq: [],
    cls: [] }
] },
{ n: 6, t: "Competencias para criar", cap: 2, pir: "media", mods: [
  { t: "Cuatro maneras de cuidar",
    tip: "Criar se aprende. Gómez y Muñoz proponen cuatro grupos de competencias: vinculares, formativas, protectoras y reflexivas. La E2P las mide con un cuestionario que rellena el propio padre: dice cómo se ve, no cómo es. Sirve para conversar y comparar, no para decidir por sí solo una custodia.",
    v: [
      "Competencias vinculares=Sintonizar, calmar y mostrar cariño",
      "Competencias formativas=Enseñar, estimular y poner normas",
      "Competencias protectoras=Dar seguridad, organizar las rutinas y buscar apoyo",
      "Competencias reflexivas=Anticipar, observarse y cuidar de uno mismo",
      "E2P=Escala de Parentalidad Positiva, creada en Chile",
      "Esteban Gómez Muzzio=Psicólogo chileno que propuso los cuatro grupos",
      "54 preguntas=Tamaño de la primera versión de la escala",
      "Cuestionario del propio padre=Medida que dice cómo se ve, no cómo es"
    ],
    g: [
      "Las competencias parentales se ___ y mejoran con apoyo.|entrenan|heredan|compran",
      "Poner normas pertenece a las competencias ___.|formativas|vinculares|reflexivas",
      "Revisar lo que uno hace como padre es una competencia ___.|reflexiva|protectora|formativa",
      "La E2P no sirve, por sí sola, para decidir una ___.|custodia|cena|lectura",
      "La segunda versión de la escala cambia según la ___ del hijo.|edad|altura|nota"
    ],
    tf: [
      "Hablar de competencias permite ver que criar se aprende.|V",
      "La E2P mide directamente cómo cuida un padre a su hijo.|F|Recoge cómo se ve él mismo. Conviene completarla con observación.",
      "Buscar apoyo en otras personas es una competencia protectora.|V",
      "Las competencias parentales son fijas y no dependen de la situación.|F|Dependen del contexto, se entrenan y mejoran con apoyo."
    ],
    q: [
      "Un padre organiza la hora del sueño y revisa los enchufes. ¿Qué competencias usa?|Protectoras|Formativas|Vinculares|Garantizar seguridad y organizar rutinas pertenece a ese grupo.",
      "Una madre saca buena puntuación en la E2P. ¿Qué se puede concluir?|Que se percibe competente|Que su hijo está bien tratado|Que debe tener la custodia|El cuestionario recoge la opinión del propio padre o madre.",
      "¿Para qué es útil aplicar la escala dos veces?|Para comparar antes y después|Para confirmar un delito|Para elegir al mejor padre|Permite ver si cambia la percepción tras un apoyo.",
      "Un padre juega, nombra lo que su hija siente y la consuela. ¿Qué grupo destaca?|Vinculares|Protectoras|Formativas|Sintonizar, calmar y mostrar cariño son competencias vinculares."
    ],
    inc: [
      "Sobre las competencias parentales|Dividen a los padres en buenos y malos|Dependen de la situación|Incluyen cuidarse a uno mismo|Se habla de competencias justo para evitar esa división."
    ],
    seq: [],
    cls: [
      "¿A qué grupo pertenece?|Vinculares: calmar; mostrar cariño|Formativas: enseñar; poner normas|Protectoras: organizar rutinas; garantizar seguridad"
    ] },
  { t: "Ver la mente del hijo",
    tip: "Mentalizar es entender la conducta por lo que se piensa, siente o desea. Con el hijo y con uno mismo se llama función reflexiva parental (Slade). Su señal es la curiosidad, no la certeza. Con sensibilidad explica el 12 % de las diferencias en apego. Primero me calmo, luego pienso, después actúo.",
    v: [
      "Mentalización=Entender la conducta por lo que se piensa, siente o desea",
      "Función reflexiva parental=Hacerlo con el hijo y con uno mismo como padre",
      "Curiosidad=Señal de que se está mirando por dentro",
      "Arietta Slade=Autora vinculada a la función reflexiva de los padres",
      "Zeegers et al. (2017)=Metaanálisis sobre mentalización, sensibilidad y apego",
      "12 %=Diferencias en apego explicadas por las dos medidas juntas",
      "Certeza absoluta=Señal de que se está mentalizando mal",
      "«¿Será sueño?»=Pregunta que intenta ver por dentro al niño"
    ],
    g: [
      "La mentalización de los padres se asociaba al apego ___.|seguro|evitativo|reactivo",
      "El estrés fuerte ___ la capacidad de mentalizar.|apaga|mejora|enseña",
      "Mentalizar no es ___ lo que piensa el otro.|adivinar|preguntar|imaginar",
      "Primero me calmo, luego pienso qué le pasa y después ___.|actúo|grito|olvido",
      "Las dos medidas juntas dejaban un ___ % para otras cosas.|88|12|30"
    ],
    tf: [
      "«Sé perfectamente lo que piensa» es un ejemplo de buena mentalización.|F|La señal es la curiosidad. La certeza suele indicar lo contrario.",
      "El mismo zapato tirado puede leerse como cansancio o como provocación.|V",
      "La sensibilidad y la mentalización explican casi todo el apego seguro.|F|Explicaban el 12 % de las diferencias.",
      "Con mucha activación, a cualquiera le cuesta pensar en lo que siente el otro.|V"
    ],
    q: [
      "Bruno tira el zapato por tercera vez. ¿Qué pensamiento mentaliza?|«¿Estará agotado?»|«Quiere fastidiarme»|«Siempre hace igual»|Se pregunta por lo que hay dentro del niño y admite la duda.",
      "Un padre está furioso con su hija. ¿Qué va primero?|Calmarse él|Explicar la norma|Decidir el castigo|Con el corazón a cien nadie mira por dentro.",
      "¿Cómo hay que leer el 12 % de Zeegers et al. (2017)?|Importa, y hay más factores|No tiene ningún valor|Explica la mayor parte|Es una cifra seria en psicología y deja mucho para otras causas.",
      "¿Qué cambia cuando una madre ve cansancio en lugar de provocación?|Lo que hará después|Lo que ha hecho el niño|El número de zapatos|La conducta es la misma. La respuesta depende de cómo se lee."
    ],
    inc: [
      "Sobre la mentalización|Exige acertar siempre|Puede aplicarse a uno mismo|Se pierde con el estrés|Consiste en interesarse y dudar, no en acertar."
    ],
    seq: [
      "El orden que ayuda en un momento difícil|Me calmo yo>Pienso qué le pasa>Actúo"
    ],
    cls: [] },
  { t: "El trauma del padre y de la madre",
    tip: "El trauma propio interfiere en la crianza: recuerda, altera la lectura, gasta energía, aísla y lleva a evitar. Eso no hace mala madre a nadie, y se pueden buscar apoyos mientras se trabaja. La psicoterapia padres-hijo redujo problemas de conducta y estrés postraumático en los niños de un ensayo.",
    v: [
      "Recordar=El llanto o un olor disparan algo antiguo",
      "Alterar la lectura=Ver amenaza donde hay cansancio",
      "Gastar energía=Dormir mal y estar alerta deja poco para jugar",
      "Aislar=La vergüenza impide pedir ayuda",
      "Evitar=Huir de las caricias o de las preguntas del hijo",
      "Psicoterapia padres-hijo=Trabaja con el adulto y el niño en la misma sala",
      "Lieberman et al. (2005b)=Ensayo con niños expuestos a violencia en la pareja",
      "Turnarse con la pareja=Solución provisional de Sofía para el baño de su hija"
    ],
    g: [
      "El trauma propio puede hacer ver ___ donde hay cansancio.|amenaza|alegría|dinero",
      "La ___ impide a veces que unos padres pidan ayuda.|vergüenza|curiosidad|calma",
      "La psicoterapia padres-hijo trabaja con los dos en la misma ___.|sala|semana|escuela",
      "En el ensayo de 2005, las madres redujeron su ___.|evitación|cariño|descanso",
      "Tensarse al bañar a su hija no hace de Sofía una ___ madre.|mala|joven|nueva"
    ],
    tf: [
      "Una madre con trauma propio no puede cuidar bien a sus hijos.|F|Puede tener dificultades concretas y resolverlas con apoyo.",
      "Un olor o una rabieta pueden activar un recuerdo antiguo en un padre.|V",
      "Hay que curar del todo al adulto antes de ayudar al hijo.|F|Se puede trabajar con los dos a la vez.",
      "La psicoterapia padres-hijo redujo el estrés postraumático de los niños en un ensayo.|V"
    ],
    q: [
      "Sofía se tensa al bañar a su hija y no sabe por qué. ¿Qué solución provisional es sensata?|Que su pareja haga el baño|Que la niña no se bañe|Que se obligue a aguantar|Ella se ocupa del cuento mientras aclara en terapia qué le pasa.",
      "Un padre ve desafío en cada gesto de su hijo cansado. ¿Qué camino describe?|Altera la lectura|Aísla por vergüenza|Gasta toda la energía|El pasado hace ver amenaza donde hay otra cosa.",
      "¿A qué familias se dirigió el ensayo de Lieberman de 2005?|Con violencia en la pareja|Con bebés adoptados sanos|Con adolescentes en centros|Los niños habían estado expuestos a esa violencia.",
      "Una madre evita que su hija la abrace y no responde a sus preguntas. ¿Qué vía es?|Evitación|Parentificación|Ampliación|Huye de la intimidad para no revivir algo doloroso."
    ],
    inc: [
      "Sobre el trauma de los padres|Convierte a alguien en mal padre|Puede quitar horas de sueño|Puede trabajarse junto al hijo|Causa interferencias concretas, que pueden mejorar."
    ],
    seq: [],
    cls: [
      "¿Por qué camino interfiere?|Recuerda: el llanto trae una escena antigua; un olor lo paraliza|Aísla: no cuenta nada por vergüenza; deja de ver a sus amigas|Evita: rehúye las caricias; cambia de tema cuando su hijo pregunta"
    ] },
  { t: "Valorar a una familia sin juzgarla",
    tip: "Valorar competencias puede separar o devolver a un niño. Aclara el encargo, usa varias fuentes, observa con el hijo, separa falta de capacidad y de medios, busca lo que funciona y cuida el lenguaje. Si hay peligro, se protege primero: la ley obliga a comunicar indicios, sin esperar pruebas.",
    v: [
      "Aclarar el encargo=Decir para qué se ve a la familia y quién leerá el informe",
      "Varias fuentes=Entrevista, observación, escuela, pediatra e historia",
      "Falta de medios=Lo que no debe confundirse con falta de capacidad",
      "Puntos fuertes de la familia=Lo que no puede faltar en un informe completo",
      "«No acudió a tres citas»=Frase que informa",
      "«Es una madre negligente»=Frase que sentencia",
      "Ley Orgánica 8/2021=Norma española que obliga a comunicar indicios de violencia",
      "Deber reforzado=El de quienes trabajan con menores"
    ],
    g: [
      "Si hay peligro para el menor, se ___ primero.|protege|escribe|espera",
      "No hace falta tener ___ para comunicar indicios de violencia.|pruebas|ojos|oficina",
      "Un informe sin puntos fuertes está ___.|incompleto|terminado|firmado",
      "El tiempo del niño corre más ___ que el de los trámites.|deprisa|despacio|tarde",
      "Lo que se dice sobre la crianza y lo que se hace no siempre ___.|coinciden|importan|existen"
    ],
    tf: [
      "Una sola visita a una familia asustada da una imagen fiable.|F|Hacen falta varias fuentes y observación con el hijo.",
      "Ayudar a una familia y evaluarla para un juzgado son encargos distintos.|V",
      "Para comunicar un posible maltrato hay que reunir antes pruebas definitivas.|F|Basta con indicios. Comprobarlo corresponde a otros.",
      "Sin casa estable, cualquiera parece menos competente como padre.|V"
    ],
    q: [
      "En una valoración, un niño cuenta que su padre le pega. ¿Qué va primero?|Proteger y comunicar|Terminar el informe|Preguntar al padre a solas|La ley pide comunicar los indicios de inmediato.",
      "¿Qué frase es adecuada en un informe?|«Faltó a tres de las cinco citas»|«Es una madre que no se implica»|«No quiere de verdad a su hija»|Describe un hecho comprobable y deja la valoración abierta.",
      "Una familia llega tarde porque vive sin papeles y con tres trabajos. ¿Qué hay que separar?|Capacidad y medios|Cariño y normas|Padre y madre|La falta de medios puede parecer falta de competencia.",
      "¿Qué debe saber la familia desde el principio?|Quién leerá el informe|Qué puntuación espera el juez|Qué respuestas son correctas|Aclarar el encargo es la primera regla de prudencia."
    ],
    inc: [
      "Sobre valorar a una familia|Basta con el cuestionario E2P|Hay que observar con el hijo|Hay que buscar lo que funciona|Una valoración seria combina varias fuentes."
    ],
    seq: [],
    cls: [
      "¿Informa o sentencia?|Informa: llegó tarde dos días; consuela a su hijo al caerse|Sentencia: es un mal padre; no tiene remedio"
    ] }
] },
{ n: 7, t: "Un cerebro que se adapta", cap: 3, pir: "media", mods: [
  { t: "Construir en compañía",
    tip: "El cerebro forma muchas conexiones y conserva las que usa. Espera encontrar a alguien que responda. El peloteo de turnos ejercita lenguaje, atención y emoción. El estrés puede ser positivo, tolerable o tóxico: la diferencia no está solo en lo que pasa, sino en quién hay al lado.",
    v: [
      "Poda sináptica=Recorte de conexiones poco usadas durante el desarrollo",
      "Estrés positivo=Breve y con apoyo",
      "Estrés tolerable=Intenso, pero acompañado",
      "Estrés tóxico=Intenso, repetido y sin nadie al lado",
      "Peloteo=Juego de turnos entre bebé y adulto",
      "Lo esperado=Luz, voces y alguien que responda",
      "Experiencia propia=Un idioma concreto o montar en bici",
      "Cortisol=Hormona que se activa cuando un niño se asusta"
    ],
    g: [
      "El cerebro conserva sobre todo las conexiones que se ___.|usan|ven|pintan",
      "La diferencia entre estrés tolerable y tóxico está en quién hay al ___.|lado|norte|mando",
      "El juego de turnos no requiere ___ caros.|juguetes|turnos|abrazos",
      "Un recién nacido trae casi todas sus ___.|neuronas|palabras|costumbres",
      "El cuidado de una persona estable forma parte de lo que el cerebro ___.|espera|rechaza|olvida"
    ],
    tf: [
      "La poda de conexiones es una lesión del cerebro infantil.|F|Es la manera de ajustarse al mundo en el que toca vivir.",
      "Un mismo susto puede ser tolerable si alguien consuela al niño.|V",
      "Todo estrés es tóxico para un niño pequeño.|F|El breve y acompañado puede ser positivo o tolerable.",
      "Responder a los balbuceos de un bebé ejercita su lenguaje y su atención.|V"
    ],
    q: [
      "Una niña pasa una operación dura con su padre al lado. ¿Qué tipo de estrés es?|Tolerable|Tóxico|Inexistente|Es intenso, pero alguien la acompaña y la ayuda a volver a la calma.",
      "Un bebé balbucea, la abuela contesta y él vuelve a probar. ¿Qué entrena?|Varias capacidades a la vez|Solo la fuerza de la voz|Nada hasta que sepa hablar|Lenguaje, atención, emoción y espera en un mismo juego.",
      "¿Qué define al estrés tóxico?|Se repite y nadie ayuda|Dura unos segundos|Aparece antes de un examen|Es intenso, repetido y sin el apoyo de un adulto.",
      "¿Qué capacidad depende de lo que traiga cada vida?|Hablar un idioma concreto|Ver cuando hay luz|Responder a una voz|La luz o las voces son experiencias que casi todos encuentran."
    ],
    inc: [
      "Sobre el cerebro del bebé|Nace con todas las conexiones hechas|Se ajusta al entorno|Necesita a alguien que responda|Las conexiones se forman después, y se conservan las que se usan."
    ],
    seq: [],
    cls: [
      "¿Qué tipo de estrés es?|Positivo: el primer día de cole con su padre cerca; una vacuna en brazos|Tolerable: un accidente con la familia al lado; una muerte con consuelo|Tóxico: gritos cada noche sin nadie; abandono repetido"
    ] },
  { t: "Amenaza y privación no dejan la misma huella",
    tip: "Amenaza es que ocurre algo dañino; privación, que falta algo necesario. La primera se relaciona con detectar el peligro; la segunda, con el lenguaje y las funciones ejecutivas. Muchos niños viven las dos. Sirve para afinar la ayuda. Muchos cambios del cerebro pueden ser adaptaciones.",
    v: [
      "Amenaza=Dimensión en la que ocurre algo dañino",
      "Privación=Dimensión en la que falta algo necesario",
      "Funciones ejecutivas=Planificar, frenar impulsos y retener instrucciones",
      "McLaughlin y Sheridan=Autoras que separaron las dos dimensiones",
      "Colich et al. (2020)=Trabajo que asoció la amenaza a una pubertad más temprana",
      "Teicher y Samson (2016)=Autores que leen muchos cambios cerebrales como adaptaciones",
      "Conversación y juego=Lo que más falta en la privación",
      "Seguridad=Lo primero que necesita quien ha vivido amenaza"
    ],
    g: [
      "La privación se relaciona sobre todo con el lenguaje y las funciones ___.|ejecutivas|digestivas|auditivas",
      "La amenaza se relaciona con aprender a detectar el ___.|peligro|color|ritmo",
      "Muchos niños viven amenaza y privación a la ___.|vez|fuerza|larga",
      "Teicher y Samson ven muchos cambios como ___ a un entorno hostil.|adaptaciones|castigos|lesiones",
      "Lo que ayuda en casa puede ___ luego en el colegio.|estorbar|premiar|faltar"
    ],
    tf: [
      "La falta de palabras y de juego es un ejemplo de amenaza.|F|Es privación: falta algo necesario.",
      "Un niño puede vivir golpes y falta de estímulos al mismo tiempo.|V",
      "Una regla temprana demuestra que una niña ha vivido violencia.|F|Son asociaciones entre grupos. No dicen nada de una niña concreta.",
      "La distinción sirve para ajustar mejor la ayuda.|V"
    ],
    q: [
      "Un niño creció sin golpes, pero casi sin conversación ni juego. ¿Qué dimensión predomina?|Privación|Amenaza|Victimización|Faltó lo necesario. Puede costarle más el lenguaje o planificar.",
      "¿Qué necesita antes que nada quien ha vivido violencia en casa?|Seguridad|Más deberes|Un examen médico diario|Después habrá que ayudarlo a distinguir el peligro real.",
      "¿Qué tarea depende de las funciones ejecutivas?|Frenar un impulso|Respirar dormido|Distinguir el rojo|Incluyen también concentrarse y retener una instrucción.",
      "¿Qué encontraron Colich et al. (2020)?|Pubertad más temprana con amenaza|Más inteligencia con la privación|Ningún cambio en el cuerpo|No apareció esa asociación con la privación."
    ],
    inc: [
      "Sobre amenaza y privación|Nunca coinciden en un mismo niño|La privación es falta de algo necesario|La amenaza incluye los golpes|En la vida suelen ir juntas y cuesta separarlas."
    ],
    seq: [],
    cls: [
      "¿Amenaza o privación?|Amenaza: lo golpean; ve palizas en casa|Privación: nadie le habla; no tiene con quién jugar"
    ] },
  { t: "Lo aprendido en los orfanatos",
    tip: "En Bucarest se asignó por sorteo a niños institucionalizados a seguir o a pasar a una familia de acogida: los acogidos mejoraron, y más cuanto antes salieron. Entre los adoptados en el Reino Unido tras más de seis meses de institución, una quinta parte no tuvo problemas en ninguna evaluación.",
    v: [
      "Proyecto de Bucarest=Ensayo que comparó institución y familia de acogida",
      "Nelson et al. (2007)=Trabajo que publicó la mejora cognitiva de los acogidos",
      "Sonuga-Barke et al. (2017)=Seguimiento de niños rumanos adoptados en el Reino Unido",
      "Seis meses=Tiempo en la institución a partir del cual había más dificultades",
      "Una quinta parte=Jóvenes de ese grupo sin problemas en ninguna evaluación",
      "84 frente a 104=Cociente intelectual medio en orfanatos y en familias",
      "Debate ético=Lo que provocó el sorteo del estudio",
      "Una familia, no una cama=Primera lección de los estudios en orfanatos"
    ],
    g: [
      "Los niños acogidos en Bucarest mejoraron más cuanto ___ salieron.|antes|después|menos",
      "En Bucarest, el reparto entre familia y centro se hizo por ___.|sorteo|edad|dinero",
      "Quienes pasaron más de ___ meses en la institución tenían más dificultades.|seis|dos|cien",
      "La familia de acogida fue creada y ___ por el propio estudio.|pagada|criticada|vendida",
      "Nunca se puede dar a nadie por ___.|perdido|nacido|visto"
    ],
    tf: [
      "Todos los niños que pasaron años en orfanatos tuvieron problemas graves de adultos.|F|Una quinta parte no tuvo problemas en ninguna evaluación.",
      "El momento de salir de la institución importa.|V",
      "En Bucarest, los niños que siguieron en el centro mejoraron igual que los acogidos.|F|Los acogidos tuvieron mejor desarrollo cognitivo.",
      "Apenas existía acogimiento familiar en el país cuando empezó el proyecto.|V"
    ],
    q: [
      "Un centro limpio cubre comida y sueño de un bebé. ¿Qué le falta según estos estudios?|Una familia estable|Una cuna más amplia|Un horario más rígido|Un niño pequeño necesita a alguien propio, no solo cuidados físicos.",
      "¿Cómo justificaron los autores el sorteo de Bucarest?|Nadie perdía una plaza que tuviera|Los padres lo habían exigido|Era más barato para el país|Además, apenas existía acogimiento familiar en el país.",
      "¿Qué dificultades eran más frecuentes tras más de seis meses de institución?|Falta de atención y trato desinhibido|Fiebre y dolores de huesos|Miedo a los animales domésticos|También aparecían rasgos parecidos al autismo.",
      "¿Qué halló la revisión de 75 estudios sobre orfanatos?|Un cociente intelectual medio menor|Un cociente intelectual medio mayor|Que no había ninguna diferencia|La media era de 84, frente a 104 en los criados en familias."
    ],
    inc: [
      "Sobre los estudios en orfanatos|Demuestran que nadie se recupera|Apoyan el acogimiento familiar|Muestran que importa la edad|Hubo jóvenes sin problemas en ninguna evaluación."
    ],
    seq: [],
    cls: [] },
  { t: "Plástico no significa ilimitado",
    tip: "Hay dos exageraciones: que el trauma destroza el cerebro y que con amor se arregla todo. Las diferencias son medias, pequeñas y con mucho solapamiento. Ninguna resonancia diagnostica el maltrato. Los primeros años pesan y el cerebro sigue cambiando, también en la adolescencia.",
    v: [
      "Plasticidad=Capacidad del cerebro para cambiar con la experiencia",
      "Solapamiento entre grupos=Motivo por el que una media no describe a una persona",
      "Resonancia=Prueba que no sirve para diagnosticar el maltrato",
      "Adolescencia=Etapa en la que el cerebro sigue cambiando mucho",
      "Dos cerebros, grande y pequeño=Imagen de un caso extremo que asusta en las charlas",
      "«Está todo decidido»=Exageración sobre los tres primeros años",
      "«Con cariño se cura todo»=Exageración en el sentido contrario",
      "Días que se parecen=Lo que más ayuda a un cuerpo que aprendió a estar alerta"
    ],
    g: [
      "Las diferencias cerebrales son ___ entre grupos, con mucho solapamiento.|medias|totales|nulas",
      "El cerebro sigue cambiando también en la ___.|adolescencia|radiografía|escuela",
      "Enseñar a unos padres la foto de los dos cerebros los ___.|hunde|cura|entrena",
      "El cariño es imprescindible y a veces hace falta ___.|tratamiento|castigo|silencio",
      "Tras una privación grave y larga pueden ___ dificultades.|quedar|faltar|sobrar"
    ],
    tf: [
      "Una resonancia puede confirmar que un niño sufrió maltrato.|F|Ninguna imagen sirve para diagnosticarlo.",
      "A los tres años está todo decidido en el cerebro.|F|Los primeros años pesan mucho, pero el cerebro sigue cambiando.",
      "La foto de los dos cerebros describe un caso extremo de privación.|V",
      "Plástico no significa ilimitado.|V"
    ],
    q: [
      "Un padre adoptivo pregunta si el cerebro de su hija está «roto». ¿Qué respuesta es honrada?|«Aprendió a estar alerta y puede aprender otra cosa»|«Está dañado y ya no se puede hacer casi nada»|«Con mucho amor se borrará todo en unas semanas»|No niega la dificultad ni la convierte en destino.",
      "¿Por qué no sirve una media de grupo para un niño concreto?|Hay mucho solapamiento|La media siempre miente|Los niños no tienen cerebro adulto|Muchos niños con y sin maltrato tienen valores parecidos.",
      "Un conferenciante enseña los dos cerebros a familias en apuros. ¿Qué problema hay?|Usa un caso extremo|Las imágenes son antiguas|El tamaño no se puede medir|No describe a una familia con problemas y añade culpa.",
      "¿Qué ayuda más a un niño que vive en alerta?|Días previsibles|Sorpresas continuas|Charlas sobre neuronas|Que los días se parezcan entre sí le enseña que ya no hay peligro."
    ],
    inc: [
      "Sobre la plasticidad|Permite borrar cualquier daño|Continúa tras la infancia|Tiene límites|Hay cambio posible, pero pueden quedar dificultades."
    ],
    seq: [],
    cls: [
      "¿Qué dice cada frase?|Exagera el daño: el cerebro queda destrozado; todo se decide a los tres años|Exagera la cura: con amor basta; se arregla en un mes|Es prudente: puede cambiar y tardará; a veces hace falta tratamiento"
    ] }
] },
{ n: 8, t: "La adversidad y su entorno", cap: 3, pir: "media", mods: [
  { t: "El estudio que contó las adversidades",
    tip: "Felitti y Anda preguntaron a 9.508 adultos por las experiencias adversas en la infancia (ACE). Quienes sumaban cuatro o más tenían entre 4 y 12 veces más riesgo de alcoholismo, drogas, depresión e intentos de suicidio. Hughes reunió 37 estudios: la asociación no es igual para todo.",
    v: [
      "ACE=Siglas en inglés de las experiencias adversas en la infancia",
      "Felitti y Anda=Médico y epidemiólogo que dirigieron el estudio original",
      "9.508 adultos=Participantes del estudio publicado en 1998",
      "Diez categorías=Las del cuestionario más extendido hoy",
      "Problemas en el hogar=La mitad de las categorías, junto a maltrato y negligencia",
      "Gradación=A más adversidades, mayor riesgo medio",
      "Hughes et al. (2017)=Metaanálisis de 37 estudios y más de 250.000 personas",
      "Consumo problemático de drogas=Una de las asociaciones más fuertes con cuatro o más ACE"
    ],
    g: [
      "Más de la ___ de los adultos había vivido al menos una adversidad.|mitad|décima parte|centésima parte",
      "El riesgo crece a medida que se ___ adversidades.|suman|olvidan|cuentan",
      "Las adversidades suelen llegar en ___.|grupo|verano|secreto",
      "El estudio original se hizo con pacientes de un seguro médico de ___.|California|Bucarest|Chile",
      "Con cuatro o más ACE, el riesgo de varios problemas era entre 4 y ___ veces mayor.|12|40|100"
    ],
    tf: [
      "El estudio ACE mostró que las adversidades infantiles son muy raras.|F|Más de la mitad había vivido al menos una.",
      "Convivir con alguien con problemas de alcohol cuenta como adversidad.|V",
      "Cuatro o más ACE se asocian con la misma fuerza a todos los problemas de salud.|F|Las asociaciones más fuertes eran con el consumo de drogas y la violencia.",
      "El estudio relacionó la infancia con la salud de los adultos.|V"
    ],
    q: [
      "¿Qué aportó el estudio de 1998 a la salud pública?|Unir infancia y salud adulta|Descubrir un nuevo virus|Curar la depresión en adultos|Mostró una gradación entre adversidades y problemas de salud.",
      "¿Qué pregunta encaja en el cuestionario ACE?|Si había violencia contra la madre|Si sacaba buenas notas en clase|Si tenía muchos juguetes|Incluye maltrato, negligencia y problemas graves en el hogar.",
      "¿Qué significa «gradación» aquí?|A más adversidades, más riesgo medio|Todas las adversidades son iguales|El riesgo baja con la edad|Describe un aumento en los grupos, no un pronóstico.",
      "¿Cuáles son las asociaciones más fuertes en Hughes et al. (2017)?|Drogas y violencia|Miopía y alergias|Deporte y estudios|No todos los problemas se asociaban con la misma intensidad."
    ],
    inc: [
      "Sobre el estudio ACE|Se hizo con niños pequeños|Lo firmaron Felitti y Anda|Contaba categorías de adversidad|Preguntó a adultos por su infancia."
    ],
    seq: [],
    cls: [] },
  { t: "Útil para grupos, pobre para personas",
    tip: "La puntuación ACE describe grupos y predice mal a una persona: índices de 0,58 y 0,60, cuando 0,50 es lanzar una moneda. Cuenta categorías y no gravedad, deja cosas fuera, depende del recuerdo y no cuenta lo bueno. Es útil dentro de una conversación, no como número.",
    v: [
      "Puntuación ACE=Suma de categorías vividas, de 0 a 10",
      "0,50=Valor del índice que equivale a lanzar una moneda",
      "0,58=Acierto de la puntuación para la salud mental",
      "Baldwin et al. (2021)=Trabajo que midió cuánto acierta persona a persona",
      "Lo que deja fuera=Pobreza, acoso escolar, racismo o la muerte de un padre",
      "Depende del recuerdo=Límite del cuestionario cuando se pregunta a adultos",
      "Finkelhor (2018)=Autor que desaconseja preguntar a todos sin ofrecer ayuda",
      "14,8 %=Adultos con cuatro o más adversidades en la revisión de 2025"
    ],
    g: [
      "La puntuación ACE es útil para grupos y ___ para personas.|pobre|perfecta|exacta",
      "El cuestionario cuenta categorías, no ___.|gravedad|años|palabras",
      "Un índice de 0,50 equivale a lanzar una ___.|moneda|pregunta|piedra",
      "La puntuación no cuenta lo ___ que hubo en la infancia.|bueno|triste|lejano",
      "Lo que se recuerda de adulto y lo registrado de niño coinciden ___.|poco|siempre|mucho"
    ],
    tf: [
      "Con tu número ACE puedes saber qué enfermedades tendrás.|F|Acierta poco más que el azar al predecir la salud de una persona.",
      "Un insulto aislado y años de humillación pueden sumar lo mismo.|V",
      "El cuestionario ACE incluye el acoso escolar y la pobreza.|F|Deja fuera los dos.",
      "Preguntar por lo vivido puede ser útil dentro de una conversación.|V"
    ],
    q: [
      "Una web dice «tienes 5 ACE: enfermarás». ¿Qué falla?|Convierte un riesgo de grupo en pronóstico|Cuenta mal el número de preguntas|Usa una escala inventada por la web|El número describe riesgos medios, no el futuro de una persona.",
      "¿Qué significa un índice de 0,60 para la salud física?|Acierta poco más que el azar|Acierta en seis de cada seis|No guarda ninguna relación|En esa escala, 0,50 es azar y 1 es acertar siempre.",
      "Un centro quiere pasar el cuestionario a todos sin plan de ayuda. ¿Qué objeción hay?|Remueve sin ofrecer nada|Es demasiado largo de leer|Solo lo entienden médicos|Muchos investigadores lo desaconsejan si no hay apoyo después.",
      "En la revisión de 2025, ¿qué porcentaje no había vivido ninguna adversidad?|El 42,3 %|El 14,8 %|El 0,6 %|El 14,8 % había vivido cuatro o más."
    ],
    inc: [
      "Sobre la puntuación ACE|Mide la gravedad de lo vivido|Depende del recuerdo|Deja fuera la pobreza|Solo suma categorías, sin distinguir intensidad."
    ],
    seq: [],
    cls: [
      "¿Buen uso o mal uso?|Buen uso: comparar grupos de población; abrir una conversación|Mal uso: predecir la salud de una persona; clasificar a un alumno por su número"
    ] },
  { t: "La ecología relacional del herido",
    tip: "La ecología relacional del herido es la red de respuestas que rodea a quien ha sido dañado. Importa qué hicieron los demás. Cada sistema puede reparar, no responder o dañar de nuevo: eso último es victimización secundaria. Los círculos vienen de Bronfenbrenner. En la red se puede intervenir.",
    v: [
      "Ecología relacional del herido=Red de respuestas que alivia o agrava el daño",
      "Urie Bronfenbrenner=Autor que describió el desarrollo dentro de sistemas encajados",
      "Reparar en la red=Creer, proteger, acompañar y tratar",
      "No responder=Mirar a otro lado o derivar sin fin",
      "Victimización secundaria=Daño añadido por la respuesta de personas o instituciones",
      "Sistemas encajados=Familia, escuela, barrio, leyes y cultura",
      "Alba=Niña a la que su madre cree y protege",
      "Dana=Niña a la que su madre dice que no invente"
    ],
    g: [
      "La pregunta incluye qué ___ los demás cuando te pasó.|hicieron|vendieron|soñaron",
      "Hacer contar lo mismo siete veces es victimización ___.|secundaria|primaria|imaginaria",
      "Cada sistema puede reparar, no responder o ___ de nuevo.|dañar|nacer|jugar",
      "El trauma está también en la ___, y ahí se puede intervenir.|red|nevera|letra",
      "Separar a los hermanos sin ___ puede añadir daño.|motivo|maletas|dinero"
    ],
    tf: [
      "El mismo hecho puede tener consecuencias distintas según quién responda.|V",
      "Perder el expediente de un niño es una forma de no responder.|V",
      "La victimización secundaria la causa siempre el agresor.|F|La añade la respuesta de otras personas o de las instituciones.",
      "La ecología relacional del herido pregunta solo por lo que ocurrió dentro del niño.|F|Mira la red que lo rodea y cómo respondió."
    ],
    q: [
      "Una niña cuenta un abuso a su profesora, que la cree y avisa. ¿Qué hace la escuela?|Reparar|No responder|Dañar de nuevo|Creer, proteger y acompañar alivia el daño.",
      "Un niño repite su relato ante siete profesionales distintos. ¿Qué riesgo hay?|Victimización secundaria|Corregulación excesiva|Estrés positivo|El propio sistema añade daño al obligarlo a revivirlo.",
      "Alba y Dana sufren algo parecido. ¿Qué las separa?|La respuesta de su madre|La edad de cada una|El nombre del entrenador|Una es creída y protegida. A la otra le dicen que no invente.",
      "¿De quién viene la imagen de los círculos encajados?|De Bronfenbrenner|De Fredrickson|De Fraiberg|Describió el desarrollo dentro de sistemas que se contienen unos a otros."
    ],
    inc: [
      "Sobre la ecología relacional|Dice que el daño solo está en el niño|Incluye a la escuela|Permite intervenir en la red|También las respuestas del entorno forman parte del daño o del alivio."
    ],
    seq: [],
    cls: [
      "¿Qué hace el entorno?|Repara: la cree; la protege|No responde: mira a otro lado; deriva sin fin|Daña de nuevo: la culpa; le hace repetir el relato"
    ] },
  { t: "Las experiencias que suman",
    tip: "Las experiencias positivas en la infancia también cuentan: hablar en casa de lo que se siente, tener amigos, pertenecer al instituto, contar con dos adultos de fuera. A más experiencias, menos depresión o mala salud mental, también con adversidades. Es una encuesta: asocia, no demuestra.",
    v: [
      "PCE=Siglas en inglés de las experiencias positivas en la infancia",
      "Christina Bethell=Autora del estudio sobre las cosas buenas de la infancia",
      "Siete experiencias=Las que contaba la encuesta de 2019",
      "Dos adultos de fuera=Personas ajenas a la casa que se interesaban por el niño",
      "Sentirse parte del instituto=Ejemplo de pertenencia que protege",
      "Estudio de encuesta=Diseño que asocia sin demostrar causa",
      "«Juegos de niños»=Cuadro de Bruegel con una plaza dedicada al juego",
      "Recordar menos lo bueno=Sesgo posible en quien está deprimido"
    ],
    g: [
      "A más experiencias positivas, ___ depresión o mala salud mental.|menos|más|igual",
      "La relación se mantenía entre quienes habían sufrido ___.|adversidades|mudanzas|exámenes",
      "Una vecina no puede borrar lo que pasó, pero puede ___ a un niño.|acompañar|diagnosticar|sustituir",
      "Nadie tiene que serlo ___.|todo|nunca|antes",
      "Contar con dos adultos de ___ de casa era una de las experiencias.|fuera|encima|dentro"
    ],
    tf: [
      "Las experiencias positivas anulan por completo el efecto del maltrato.|F|Se asocian a mejor salud mental, pero no borran lo ocurrido.",
      "Un entrenador puede ser uno de los adultos que se interesan por un niño.|V",
      "El estudio de Bethell et al. (2019) demuestra que lo bueno causa salud.|F|Es una encuesta. Muestra asociación, y el recuerdo puede influir.",
      "Poder hablar en casa de lo que se siente cuenta como experiencia positiva.|V"
    ],
    q: [
      "Un profesor cree que no sirve de nada porque no puede cambiar la familia de Iris. ¿Qué le dices?|Que puede ser uno de esos adultos|Que no debe implicarse en absoluto|Que tiene que hacer de padre|Nadie tiene que serlo todo. Ser una presencia estable ya suma.",
      "¿Qué cautela tiene el estudio de Bethell?|Depende de lo que se recuerda|Solo incluyó a niños pequeños|No preguntó por la salud mental|Quien está deprimido puede recordar menos lo bueno.",
      "¿Qué experiencia cuenta como positiva?|Sentirse parte del instituto|Sacar siempre un diez|Tener habitación propia|La encuesta preguntaba por apoyo, pertenencia y personas disponibles.",
      "¿Qué ocurría en personas con adversidades y muchas experiencias positivas?|Tenían mejor salud mental|Tenían peor salud mental|No se pudo estudiar|La relación se mantenía también entre quienes sufrieron adversidades."
    ],
    inc: [
      "Sobre las experiencias positivas|Solo ayudan a quien no sufrió nada|Incluyen a los amigos|Incluyen a adultos de fuera|La relación aparecía también con adversidades."
    ],
    seq: [],
    cls: [
      "¿Suma o resta?|Experiencia positiva: amigos que responden; familia que apoya en lo difícil|Experiencia adversa: violencia contra la madre; negligencia"
    ] }
] }
);

// SAIMAP Psicología · Trauma complejo del desarrollo · Unidades 09–12
window.COURSE.units.push(
{ n: 9, t: "El niño de la alacena", cap: 4, pir: "baja", mods: [
  { t: "Crecer sin que nadie te mire",
    tip: "Harry pierde a sus padres al año y crece diez años con negligencia y maltrato emocional. Sus tíos tampoco cuidan bien a Dudley: se lo dan todo y no le ponen límites. Son dos formas de no mirar a un niño. Que salga tan entero es una licencia de la ficción, y conviene decirlo.",
    v: [
      "La alacena=Lugar donde duerme Harry en casa de sus tíos",
      "Pérdida temprana=La que no se recuerda con palabras",
      "Los Dursley=Tíos que desprecian a Harry y le mienten sobre sus padres",
      "Dudley=Primo al que se lo dan todo sin ponerle límites",
      "Dos formas de no mirar=Negar todo a un niño o dárselo todo sin límites",
      "Licencia de la ficción=Que Harry salga tan entero de diez años así",
      "Entorno que no responde=Nadie de fuera parece ver lo que pasa en la casa",
      "«Él pudo, ¿qué me pasa a mí?»=Comparación dañina que puede hacer un adolescente"
    ],
    g: [
      "Comer menos, llevar ropa heredada y dormir en una alacena son señales de ___.|negligencia|sobreprotección|corregulación",
      "Oír que es un estorbo es maltrato ___.|emocional|accidental|secundario",
      "A Dudley se lo dan todo y no le ponen ___.|límites|nombre|comida",
      "En la vida real, diez años así suelen dejar más ___.|huella|dinero|amigos",
      "Cuando Harry pregunta por sus padres, sus tíos le ___.|mienten|escriben|agradecen"
    ],
    tf: [
      "Dudley recibe una buena crianza porque no le falta de nada.|F|No le ponen límites. Es otra forma de no mirar a un niño.",
      "La vida de Harry con sus tíos combina negligencia y maltrato emocional.|V",
      "La historia de Harry demuestra que un niño se recupera solo de diez años de maltrato.|F|Es ficción. En la vida real suele quedar más huella.",
      "Algunas personas salen adelante tras una infancia muy dura.|V"
    ],
    q: [
      "Un adolescente acogido dice: «Harry pudo y yo estoy fatal». ¿Qué conviene decirle?|Que es un cuento y se permite licencias|Que le falta el valor que tenía Harry|Que no vuelva a leer novelas|Comparar a una persona real con un héroe añade vergüenza.",
      "¿Qué tienen en común Harry y Dudley?|A ninguno lo miran de verdad|A los dos les faltan juguetes|Los dos crecen sin padres|A uno se le niega todo. Al otro se le da todo sin límites.",
      "¿Qué capa representa que los vecinos no vean nada?|Un entorno que no responde|Una pérdida temprana|Una victimización primaria|La red también falla cuando nadie pregunta.",
      "¿Qué capa del daño no puede recordar Harry con palabras?|La muerte de sus padres|Los insultos de sus tíos|Las burlas de su primo|Tenía un año cuando ocurrió."
    ],
    inc: [
      "Sobre la infancia de Harry|Es un caso clínico real|Incluye una pérdida temprana|Incluye desprecio y secretos|Es un ejemplo compartido para pensar, no una prueba."
    ],
    seq: [],
    cls: [
      "¿Qué muestra cada escena?|Negligencia: come menos que su primo; duerme en la alacena|Maltrato emocional: oye que es un estorbo; lo comparan con desprecio"
    ] },
  { t: "Una red de adultos imperfectos",
    tip: "Lo que salva a Harry es una red de adultos imperfectos y amigos: lo ven, lo creen, lo protegen y le exigen. Nadie lo aporta todo. La red también falla: cada verano vuelve a una casa donde lo tratan mal. En consulta puedes preguntar: «¿quién sería tu Hagrid?».",
    v: [
      "Hagrid=Va a buscar a Harry y le cuenta la verdad",
      "Los Weasley=Lo sientan a la mesa como a uno más",
      "Ron y Hermione=Amistad entre iguales, con peleas y reparaciones",
      "McGonagall=Pone límites y se preocupa",
      "Sirius y Lupin=Le hablan de sus padres y le dan un pasado",
      "Dumbledore=Lo protege y también le oculta cosas importantes",
      "Volver cada verano=Fallo de la red que en la vida real habría que revisar",
      "«¿Quién sería tu Hagrid?»=Pregunta para explorar los apoyos de una persona"
    ],
    g: [
      "Cada persona de la red aporta algo distinto y ninguna lo aporta ___.|todo|antes|mal",
      "Juntos hacen lo que no hizo la familia: verlo, creerlo, protegerlo y ___.|exigirle|olvidarlo|pagarle",
      "La red de Harry es un ejemplo de ecología ___ del herido.|relacional|animal|financiera",
      "Molly Weasley le teje un ___.|jersey|mapa|escudo",
      "Dumbledore lo protege, pero ___ demasiado.|calla|duerme|regala"
    ],
    tf: [
      "Para ayudar a un niño hace falta ser un adulto perfecto.|F|Los de la red de Harry fallan, y aun así juntos lo sostienen.",
      "Un niño puede encontrar apoyo fuera de su familia.|V",
      "En la vida real, devolver a un niño a una casa que lo maltrata sería correcto si hay tradición.|F|Habría que revisarlo. En la novela hay una razón mágica.",
      "Sirius confunde a ratos al hijo con el amigo perdido.|V"
    ],
    q: [
      "Una niña responde que su «Hagrid» es el conductor del autobús. ¿Qué haces?|Tomarlo en serio y preguntar más|Corregirla, porque no es familia|Cambiar de tema con suavidad|Los apoyos reales pueden estar donde menos se espera.",
      "¿Qué función cumple McGonagall en la red?|Límites con interés|Diversión sin normas|Recuerdos de sus padres|Exigir y preocuparse a la vez también es cuidar.",
      "¿Qué enseña que ninguno sea perfecto?|Que el apoyo se reparte|Que no se puede confiar en nadie|Que solo cuenta la familia|Cada uno pone una parte y nadie tiene que serlo todo.",
      "¿Qué aportan Sirius y Lupin?|Un pasado|Una casa fija|Un castigo justo|Le hablan de sus padres y le dan una historia."
    ],
    inc: [
      "Sobre la red de Harry|La forman adultos sin defectos|Incluye a amigos de su edad|También tiene fallos|Todos se equivocan alguna vez, y eso no anula su apoyo."
    ],
    seq: [],
    cls: [
      "¿Quién aporta cada cosa?|Los Weasley: un sitio en la mesa; un jersey|McGonagall: límites; exigencia con interés|Hagrid: una tarta de cumpleaños; la verdad sobre sus padres"
    ] },
  { t: "Dementores, espejos y patronus",
    tip: "Los dementores obligan a revivir lo peor: sirven para hablar de reexperimentación y vergüenza. El patronus, de recuerdos buenos y ayuda de un maestro. El espejo de Oesed, del anhelo. Regla de oro: la interpretación es de quien la usa. Un recuerdo agradable no ahuyenta un trauma.",
    v: [
      "Dementor=Imagen de lo que trae de vuelta el miedo y quita la esperanza",
      "Patronus=Imagen de un recuerdo o persona que da seguridad",
      "Espejo de Oesed=Imagen del anhelo y de lo que más se desea",
      "La cicatriz=Imagen de lo que no se borra ni lo define todo",
      "Metáfora terapéutica=Imagen que ayuda a hablar de algo difícil con distancia",
      "Familia imaginada=Idealización de la familia que falta",
      "Lupin=Maestro que explica a Harry que desmayarse no es debilidad",
      "Quien la usa=Dueño de la interpretación de una metáfora"
    ],
    g: [
      "Cerca de los dementores, Harry ___ lo peor que ha vivido.|revive|inventa|olvida",
      "El patronus exige concentrarse en un recuerdo muy ___.|feliz|triste|antiguo",
      "El espejo de Oesed muestra lo que más se ___.|desea|teme|estudia",
      "Si una niña dice que su dementor es el timbre, es el ___.|timbre|padre|profesor",
      "A Harry le afectan más los dementores porque ha ___ cosas peores.|vivido|leído|soñado"
    ],
    tf: [
      "Lupin le dice a Harry que se desmaya porque es débil.|F|Le explica lo contrario: le afecta más por lo que ha vivido.",
      "Los dementores pueden servir para hablar de reexperimentación.|V",
      "Un recuerdo bonito basta para quitar un trauma.|F|Puede ayudar a regularse, pero no conviene prometer de más.",
      "El espejo de Oesed ayuda a hablar de la familia que un niño imagina.|V"
    ],
    q: [
      "Un niño dice «mi dementor es la hora de la cena». ¿Qué haces?|Preguntarle cómo es esa hora|Explicarle qué significa de verdad|Decirle que elija otro ejemplo|El significado lo pone él. Tu tarea es interesarte.",
      "¿Para qué sirve el patronus en una sesión?|Para buscar recursos que calman|Para prometer una cura rápida|Para evitar hablar del miedo|Enlaza con los recuerdos buenos y con aprender a regularse acompañado.",
      "Un chico acogido habla siempre de una familia perfecta que lo buscará. ¿Qué imagen ayuda?|El espejo de Oesed|El patronus|La cicatriz|Permite hablar del anhelo sin burlarse de él.",
      "¿Qué valor tiene una metáfora en consulta?|Permite hablar con distancia|Sustituye al tratamiento|Da un diagnóstico más exacto|Se habla de un personaje para decir algo de uno mismo."
    ],
    inc: [
      "Sobre las metáforas de la saga|El terapeuta decide qué significan|Permiten hablar con distancia|Pueden nombrar la vergüenza|La interpretación pertenece a quien la usa."
    ],
    seq: [],
    cls: [
      "¿De qué permite hablar?|Dementor: revivir lo peor; perder la esperanza|Patronus: un recuerdo que calma; una persona segura|Espejo de Oesed: la familia deseada; lo que falta"
    ] },
  { t: "Dos huérfanos, dos caminos",
    tip: "Harry y Tom Riddle crecen sin padres y toman caminos distintos. La orfandad no fabrica villanos. Elegimos con lo que tenemos. Leer y comentar Harry Potter mejoró actitudes (Vezzali, 2015), pero el efecto inmediato de la ficción no se replicó (Panero, 2016). La historia es un idioma, no un tratamiento.",
    v: [
      "Tom Riddle=Niño de orfanato que acaba siendo Voldemort",
      "Determinismo=Creer que el origen decide por completo el futuro",
      "Vezzali et al. (2015)=Trabajo sobre leer y comentar pasajes de Harry Potter",
      "Kidd y Castano (2013)=Propusieron que leer ficción mejora al momento la comprensión de otros",
      "Panero et al. (2016)=Trabajo más amplio que no encontró ese efecto",
      "Biblioterapia=Uso de lecturas con fines de ayuda",
      "Redman et al. (2026)=Revisión de 23 estudios sobre lectura en escuelas",
      "Que la elija el niño=Primer consejo para usar una historia en consulta"
    ],
    g: [
      "La orfandad no fabrica ___.|villanos|lectores|maestros",
      "Elegimos con lo que ___.|tenemos|soñamos|tememos",
      "En el estudio de 2015 se probó leer y ___, no leer a solas.|conversar|dibujar|memorizar",
      "La idea de Kidd y Castano no se ___ en un trabajo más amplio.|replicó|publicó|entendió",
      "Conviene avisar si la historia contiene escenas ___.|duras|largas|mágicas"
    ],
    tf: [
      "Está demostrado que leer ficción un rato mejora al instante la comprensión de los demás.|F|El hallazgo de 2013 no se replicó en 2016.",
      "Harry encontró personas que le permitieron elegir otra cosa.|V",
      "Crecer en un orfanato convierte a las personas en peligrosas.|F|Es un tópico de la ficción que hace daño a quienes crecieron en centros.",
      "El profesional debe conocer la historia que va a usar.|V"
    ],
    q: [
      "Un educador quiere usar Harry Potter con un grupo. ¿Qué se parece más a lo que se estudió en 2015?|Leer un pasaje y comentarlo|Poner las películas de fondo|Mandar leer en casa sin más|El efecto apareció con lectura y conversación guiada.",
      "¿Qué matiz merece la idea de que «cada uno elige»?|Que se elige con lo que se tiene|Que nadie elige nunca nada|Que todos tienen las mismas opciones|El apoyo que recibió Harry amplió lo que podía elegir.",
      "¿Qué concluyó la revisión de Redman et al. (2026)?|Indicios sin prueba sólida|Un efecto grande y seguro|Que leer es perjudicial|Reunió 23 estudios sobre lectura de ficción en escuelas.",
      "Un chico acogido dice que Riddle le da pena. ¿Qué haces?|Preguntarle por qué|Recordarle que es el malo|Cambiar de personaje|Quien ha vivido en un centro suele tener mucho que decir de él."
    ],
    inc: [
      "Sobre la ficción en consulta|Es un tratamiento con pruebas sólidas|Puede abrir una conversación|Conviene que la elija el niño|Es un idioma común, no una terapia demostrada."
    ],
    seq: [],
    cls: [
      "¿Qué pasó con cada hallazgo?|Con apoyo: leer y comentar mejoró actitudes|Sin confirmar: una lectura breve mejora al momento la comprensión de otros|Con pruebas limitadas: la lectura como ayuda en escuelas"
    ] }
] },
{ n: 10, t: "El panda y el ganso", cap: 4, pir: "baja", mods: [
  { t: "¿De dónde vengo?",
    tip: "Po es un panda criado por un ganso y tarda película y media en preguntar. En muchas familias adoptivas hay algo que todos ven y nadie nombra: cada uno calla para no dañar. La pregunta «¿por qué me dejaron?» suele esconder el temor de no valer. No se inventa una respuesta.",
    v: [
      "Po=Panda torpe y entusiasta criado por un ganso",
      "Señor Ping=Ganso dueño de un restaurante de fideos y padre de Po",
      "Caja de rábanos=Donde la madre de Po lo escondió para salvarlo",
      "Lo que nadie nombra=Silencio frecuente en familias adoptivas",
      "«¿Por qué me dejaron?»=Pregunta frecuente en personas adoptadas",
      "«Porque no valía»=Respuesta que muchas personas adoptadas temen",
      "Imágenes sueltas=Recuerdos sin relato que paralizan a Po en plena pelea",
      "Prohibición=Lo que cada uno lee en el silencio del otro"
    ],
    g: [
      "El niño calla para no hacer daño y los padres callan por lo ___.|mismo|contrario|legal",
      "La madre de Po lo escondió para ___.|salvarlo|castigarlo|venderlo",
      "Si no se conoce el motivo de la entrega, no hay que ___ uno.|inventar|buscar|temer",
      "Muchas personas adoptadas temen haber sido entregadas porque no ___.|valían|comían|hablaban",
      "Cada uno interpreta el silencio del otro como una ___.|prohibición|invitación|broma"
    ],
    tf: [
      "Si un niño adoptado no pregunta, es que no piensa en ello.|F|Puede callar para no hacer daño a sus padres.",
      "El señor Ping encontró a Po detrás de su restaurante.|V",
      "Conviene contar siempre una historia bonita sobre el abandono, aunque sea falsa.|F|La realidad no siempre da una respuesta limpia, y no se inventa.",
      "Los padres adoptivos también pueden callar para proteger a su hijo.|V"
    ],
    q: [
      "Una niña adoptada dibuja a dos madres y luego rompe el papel. ¿Qué puede estar pasando?|Teme hacer daño si habla|No le gusta dibujar|Ha olvidado su origen|El silencio se lee como prohibición, y por eso conviene abrir la conversación.",
      "¿Qué enseña que Po tarde tanto en preguntar?|Que lo evidente puede callarse|Que no le importa su padre|Que no sabe lo que es un ganso|Todos lo ven y nadie lo nombra, como en muchas familias.",
      "¿Qué descubre Po sobre su origen?|Que su madre quiso salvarlo|Que su madre no lo quería|Que nunca tuvo otra familia|Lord Shen atacó la aldea y ella lo escondió en una caja.",
      "Un padre adoptivo no sabe por qué entregaron a su hijo. ¿Qué es honrado?|Decir que no lo sabe|Inventar un accidente|Prohibir la pregunta|Una mentira descubierta rompe la confianza."
    ],
    inc: [
      "Sobre los silencios en la adopción|Indican que todo está hablado|Pueden nacer del cariño|Se interpretan como prohibición|Callar suele ser un intento de proteger, pero deja solo al niño."
    ],
    seq: [],
    cls: [] },
  { t: "Hablar de la adopción",
    tip: "Habla pronto y a menudo, con la verdad a su medida, sin huecos disfrazados, sin insultar a la familia de origen y con permiso para sentir. En España, la persona adoptada tiene derecho a conocer sus orígenes al ser mayor de edad, o antes con sus representantes. Existe la adopción abierta.",
    v: [
      "Pronto y a menudo=Cuándo conviene hablar de la adopción",
      "Gran revelación=Lo que se evita si la conversación crece con el niño",
      "«No lo sé»=Respuesta honrada cuando falta un dato",
      "Derecho a los orígenes=Derecho legal a conocer los datos biológicos",
      "Adopción abierta=Mantiene algún contacto con la familia de origen",
      "Artículo 180.6=Norma del Código Civil sobre el acceso a los orígenes",
      "Artículo 178.4=Norma del Código Civil sobre el contacto con la familia de origen",
      "Permiso para sentir=Poder querer a unos padres y echar de menos a otros"
    ],
    g: [
      "El niño debe oír la palabra «adopción» antes de ___.|entenderla|casarse|leerla",
      "La verdad se cuenta a la ___ del niño.|medida|espalda|fuerza",
      "En España se accede a los orígenes al cumplir la ___ de edad.|mayoría|mitad|minoría",
      "Hablar mal de la familia de ___ hiere al niño, que siente que viene de ahí.|origen|acogida|enfrente",
      "La adopción abierta permite mantener algún ___ con la familia de origen.|contacto|negocio|secreto"
    ],
    tf: [
      "Lo mejor es esperar a los dieciocho años para contar la adopción.|F|Conviene hacerlo desde pequeño y de forma gradual.",
      "Un menor puede conocer sus orígenes a través de sus representantes.|V",
      "La ley española prohíbe cualquier contacto con la familia de origen.|F|El artículo 178.4 permite en algunos casos la adopción abierta.",
      "Un niño puede querer a sus padres adoptivos y echar de menos a alguien que no recuerda.|V"
    ],
    q: [
      "Una niña de cuatro años pregunta si estuvo en tu tripa. ¿Qué respondes?|«Creciste en la de otra mujer»|«Eso te lo cuento a los dieciocho»|«Sí, claro, como todos los niños»|Es verdad y está a su medida. Más adelante habrá más detalles.",
      "Un padre dice de la madre biológica: «era un desastre». ¿Qué riesgo hay?|Que el niño se sienta atacado|Que el niño quiera menos la escuela|Que el niño no aprenda la palabra|Siente que viene de ella. Se puede decir la verdad sin insultar.",
      "¿Qué ventaja tiene hablar desde pequeño?|No hay una gran revelación|No habrá preguntas después|No hace falta decir la verdad|La conversación crece con el niño y cambia con su edad.",
      "Un adoptado de veinte años quiere conocer su origen. ¿Qué dice la ley española?|Que tiene derecho|Que necesita permiso paterno|Que debe esperar a los treinta|Lo recoge el artículo 180.6 del Código Civil."
    ],
    inc: [
      "Sobre hablar de la adopción|Se hace una sola vez|Se adapta a la edad|Admite decir «no lo sé»|Es una conversación que vuelve muchas veces."
    ],
    seq: [],
    cls: [
      "¿Ayuda o daña?|Ayuda: decir «no lo sé»; contarlo desde pequeño|Daña: insultar a la familia de origen; inventar una historia"
    ] },
  { t: "Tai Lung, Shen y el peso de la mirada",
    tip: "Shifu quería a Tai Lung por lo que lograba y calló cuando cayó. Lord Shen sigue creyendo que sus padres lo odiaban. Con Po, Shifu pasa de corregir a conocer: una buena definición de crianza sensible. Ojo: el rechazo no convierte a nadie en villano. Son personajes.",
    v: [
      "Tai Lung=Leopardo criado por Shifu y valorado por sus logros",
      "Shifu=Maestro que calla cuando su alumno es rechazado",
      "Lord Shen=Pavo real convencido de que sus padres lo odiaban",
      "Oogway=Maestro supremo que no elige a Tai Lung",
      "De corregir a conocer=Cambio de Shifu cuando entrena a Po",
      "Querer por los logros=Error que el niño nota y que lo deja solo al caer",
      "Reparación tardía=Reconocer la propia parte al reencontrarse",
      "El rencor=Lo que se ha vuelto la casa de Shen"
    ],
    g: [
      "Shifu descubre que Po aprende con ___.|comida|gritos|libros",
      "En el momento de la caída, Shifu no se puso al ___ de Tai Lung.|lado|mando|revés",
      "La crianza sensible pasa de corregir a ___.|conocer|ganar|premiar",
      "A Shen le cuentan que sus padres murieron de ___.|pena|viejos|hambre",
      "La mayoría de las personas rechazadas no hace ___ a nadie.|daño|caso|ruido"
    ],
    tf: [
      "Shifu quería a Tai Lung sin condiciones y se lo demostró al caer.|F|Lo valoraba por sus logros y calló cuando fue rechazado.",
      "Reconocer un error años después puede ser una reparación.|V",
      "Tai Lung demuestra que los niños acogidos son peligrosos.|F|Es un personaje. La mayoría de quienes sufren rechazo no hace daño a nadie.",
      "Shifu adapta su enseñanza a la manera de ser de Po.|V"
    ],
    q: [
      "Un padre solo abraza a su hija cuando saca buenas notas. ¿Qué personaje ayuda a hablarlo?|Shifu con Tai Lung|Ping con el bebé Po|Li Shan con Po|La niña puede notar que el cariño depende de lo que logra.",
      "Una entrenadora deja de comparar a un alumno y busca cómo aprende. ¿Qué hace?|Pasa de corregir a conocer|Renuncia a toda exigencia|Repite el error de Shifu|Se ajusta al niño que tiene delante. Es crianza sensible.",
      "¿Qué necesitaba Tai Lung cuando Oogway lo rechazó?|A alguien a su lado|Un enemigo nuevo|Más entrenamiento|Shifu calló justo cuando más falta hacía.",
      "¿Qué lectura conviene evitar en estas películas?|Que el rechazo crea villanos|Que los maestros se equivocan|Que se puede pedir perdón|Estigmatiza a quienes han vivido abandono o acogimiento."
    ],
    inc: [
      "Sobre Tai Lung y Shen|Prueban que el rechazo crea asesinos|Permiten hablar de la mirada adulta|Son personajes de ficción|En la vida real, la mayoría de las personas rechazadas no daña a nadie."
    ],
    seq: [],
    cls: [
      "¿Cómo mira el adulto?|Por lo que logra: presume cuando gana; calla cuando pierde|Por quien es: busca cómo aprende; se queda cuando falla"
    ] },
  { t: "Dos padres y una identidad",
    tip: "Ganar un vínculo no quita otro: Ping y Li Shan acaban cuidando juntos. Grotevant describió cuatro identidades adoptivas: sin explorar, limitada, inquieta e integrada. La inquieta presentaba más malestar. La adopción temprana no es un trauma en sí. Entre el drama y el silencio cabe la verdad.",
    v: [
      "Li Shan=Padre biológico de Po",
      "Identidad adoptiva=Sentido que se da al hecho de ser adoptado",
      "Identidad integrada=La adopción forma parte de la historia con sentido y calma",
      "Identidad inquieta=Muchas preguntas y emociones dolorosas sin resolver",
      "Lealtad dividida=Temor a traicionar a unos padres por querer a otros",
      "Harold Grotevant=Investigador que siguió a personas adoptadas hasta la vida adulta",
      "Brodzinsky et al. (2022)=Expertos que piden no llamar trauma a toda adopción",
      "Juffer y van IJzendoorn (2007)=Metaanálisis sobre autoestima en personas adoptadas"
    ],
    g: [
      "Interesarse por los orígenes no significa querer ___ a los padres que criaron.|menos|más|siempre",
      "En autoestima, las personas adoptadas ___ se diferencian de las no adoptadas.|no|siempre|mucho",
      "Una misma persona puede pasar de una identidad a ___.|otra|ninguna|cero",
      "Llamar trauma a toda adopción puede ___.|estigmatizar|curar|aliviar",
      "Para la mayoría, la adopción es la ___ que mejora las cosas.|intervención|herida|sanción"
    ],
    tf: [
      "Preguntar por los padres biológicos indica que los adoptivos han fallado.|F|Es parte normal de construir la identidad y suele indicar confianza.",
      "Las identidades adoptivas describen etapas que pueden cambiar.|V",
      "La adopción temprana es siempre un trauma.|F|No lo es en sí misma. Puede haber traumas antes de ella.",
      "El señor Ping teme que le quiten a su hijo.|V"
    ],
    q: [
      "Una adolescente adoptada busca a su madre biológica y su madre adoptiva llora. ¿Qué le dirías a esta?|Que ganar un vínculo no quita otro|Que debe impedir esa búsqueda|Que su hija ya no la quiere|Poder hablarlo con apertura ayuda y no mide el cariño.",
      "¿Qué grupo del estudio de Grotevant presentaba más malestar?|El de identidad inquieta|El de identidad integrada|El de identidad limitada|Tenía muchas preguntas y emociones dolorosas. Señala a quién acompañar.",
      "«Eres igual que si hubieras nacido de mí, no hay nada que hablar». ¿Qué problema tiene?|Niega una parte de su historia|Habla demasiado de la adopción|Insulta a la familia de origen|Entre el drama y el silencio cabe interesarse por la historia entera.",
      "¿Qué sí puede ser traumático en la vida de un niño adoptado?|El maltrato anterior|El papeleo del juzgado|El cambio de apellido|El abandono, el maltrato o el orfanato pueden serlo. La adopción suele mejorar las cosas."
    ],
    inc: [
      "Sobre la identidad adoptiva|Queda fijada en la infancia|Puede ser integrada|Puede incluir preguntas dolorosas|Una misma persona puede pasar de una manera a otra."
    ],
    seq: [],
    cls: [
      "¿Qué identidad adoptiva sugiere?|Sin explorar: «nunca lo he pensado»|Inquieta: «no dejo de darle vueltas y me duele»|Integrada: «es parte de mi historia y estoy en paz con ella»"
    ] }
] },
{ n: 11, t: "Evaluar una historia difícil", cap: 5, pir: "media", mods: [
  { t: "Preguntar sin herir",
    tip: "Antes de preguntar por lo ocurrido, asegura cuatro cosas: seguridad hoy, permiso y límites, propósito y recursos. Pregunta por hechos, con palabras corrientes y sin detalles innecesarios. Pregunta también quién cuidaba bien. Si hay sospecha de delito, deja el testimonio a especialistas.",
    v: [
      "Seguridad hoy=Saber si la persona está en peligro ahora",
      "Permiso y límites=Poder no contestar, parar o dejarlo para otro día",
      "Propósito=Explicar para qué se pregunta",
      "Recursos de la persona=Quién la acompaña a casa y qué la calma",
      "Palabras corrientes=Forma de preguntar mejor que «¿sufriste trauma?»",
      "«¿Quién te cuidaba bien?»=La otra mitad de la pregunta",
      "Exploración del testimonio=Tarea de profesionales formados si hay posible delito",
      "Varias vías con niños=Cuidadores, juego, escuela y cuestionarios por edad"
    ],
    g: [
      "Si la persona convive con quien le hizo daño, primero se ___.|protege|diagnostica|escribe",
      "Con menores hay que explicar qué no se puede guardar en ___.|secreto|papel|casa",
      "Se pregunta por ___ y no por etiquetas.|hechos|culpas|sueños",
      "Hacer de ___ puede estropear la prueba y dañar al menor.|detective|maestro|testigo",
      "Para quien no se fía de los adultos, la primera entrevista ya es una ___.|prueba|fiesta|cura"
    ],
    tf: [
      "Para evaluar bien hay que pedir todos los detalles del abuso en la primera cita.|F|Se pregunta por hechos sin detalles que no hacen falta.",
      "La persona puede decidir no contestar a una pregunta.|V",
      "A un menor se le debe prometer que guardarás cualquier secreto.|F|Hay que explicar qué no se puede callar, como un peligro.",
      "Conviene preguntar también por quien cuidó bien.|V"
    ],
    q: [
      "Una mujer empieza a contar y vive con quien la agrede. ¿Qué va primero?|Su seguridad ahora|Su historia completa|Un cuestionario largo|Sin protección, lo demás puede aumentar el riesgo.",
      "¿Qué pregunta es más clara?|«¿Alguien en casa te pegaba?»|«¿Presentas trauma complejo?»|«¿Fue mala tu infancia entera?»|Usa palabras corrientes y se refiere a hechos.",
      "Un niño insinúa un abuso al orientador. ¿Qué debe hacer?|Escuchar, comunicar y no interrogar|Hacerle repetirlo con fechas|Esperar a que lo confirme su padre|La exploración del testimonio corresponde a profesionales formados.",
      "¿Para qué se pregunta «¿qué te calma?» al empezar?|Para contar con recursos|Para rellenar la hoja|Para evitar el tema|Saber qué ayuda permite parar o cerrar bien la entrevista."
    ],
    inc: [
      "Sobre preguntar por el trauma|Siempre hace daño a la persona|Requiere explicar el propósito|Incluye preguntar por apoyos|Hecho con respeto es aceptable y suele tolerarse bien."
    ],
    seq: [],
    cls: [
      "¿Qué se asegura con cada frase?|Seguridad: ¿estás en peligro ahora?; ¿vives con esa persona?|Permiso: puedes no contestar; paramos cuando quieras|Propósito: te pregunto para saber cómo ayudarte"
    ] },
  { t: "La ECTA por dentro",
    tip: "La ECTA explora la configuración por trauma complejo en adultos, no en niños. Tiene tres dominios (etiológico, daño y clínico), seis dimensiones y 25 indicadores, con tres niveles: −1, 0 y +1. La rellena el profesional. Pregunta también quién respondió, en la niñez y ahora.",
    v: [
      "ECTA=Escala chilena que explora el trauma complejo en personas adultas",
      "Dominio etiológico=Adversidades y respuesta del entorno, antes y ahora",
      "Dominio del daño=Huellas en el cuerpo, las emociones y el pensamiento",
      "Dominio clínico=Cómo funcionan los sistemas de relación",
      "25 indicadores=Total repartido en 12, 8 y 5",
      "Nivel −1=El indicador daña",
      "Nivel +1=El indicador ayuda",
      "Mondragón García=Autoría de la tesina con una entrevista para la escala"
    ],
    g: [
      "La ECTA evalúa a personas ___.|adultas|recién nacidas|escolares",
      "La escala organiza la información en ___ dominios.|tres|nueve|veinte",
      "La rellena el ___ con lo que ha ido conociendo.|profesional|paciente|juez",
      "El dominio etiológico es el que tiene más ___.|indicadores|errores|niveles",
      "No basta con contar adversidades, hay que saber quién ___.|respondió|escribió|cobró"
    ],
    tf: [
      "La ECTA se creó para diagnosticar a niños.|F|Explora a personas adultas, como indica su nombre, y no da un diagnóstico oficial.",
      "El dominio clínico explora el apego, el cuidado, la amistad y la intimidad.|V",
      "La persona evaluada rellena sola la ECTA en casa.|F|La completa el profesional con la información recogida.",
      "La escala pregunta por la respuesta del entorno en la infancia y en el presente.|V"
    ],
    q: [
      "Un orientador quiere pasar la ECTA a una niña de ocho años. ¿Qué le dices?|Que es para adultos|Que es solo para bebés|Que la rellene su padre|Con menores hacen falta instrumentos propios de su edad.",
      "¿Por qué interesa la ECTA en un curso sobre niños?|Por sus madres y padres|Porque mide el lenguaje|Porque sustituye al ITQ-CA|Muchos cuidadores son adultos con una historia de trauma.",
      "¿Dónde se anotan el cuerpo, la alerta y la desconexión?|En el dominio del daño|En el dominio etiológico|En el dominio clínico|Recoge las huellas: cuerpo, emociones, comunicación y otras.",
      "Un apoyo actual funciona muy bien y ayuda a la persona. ¿Qué nivel le corresponde?|+1|0|−1|El signo positivo señala lo que ayuda."
    ],
    inc: [
      "Sobre la ECTA|Da un diagnóstico oficial|Procede de Chile|Tiene tres niveles por indicador|Ayuda a ordenar lo que se sabe, sin dar un diagnóstico."
    ],
    seq: [],
    cls: [
      "¿A qué dominio pertenece?|Etiológico: adversidades en la infancia; cómo respondió la familia|Daño: dolores; vivir en alerta|Clínico: el apego actual; la amistad"
    ] },
  { t: "Qué dice la sigla y qué falta probar",
    tip: "Una escala bien pensada puede no estar validada. Pregunta por fiabilidad, validez, muestra, sensibilidad al cambio y baremos. No hemos encontrado estudios públicos de fiabilidad y validez de la ECTA: lo prudente es usarla como guía, no como test para un juzgado. Ningún instrumento lo hace todo.",
    v: [
      "Fiabilidad=Que la medida dé resultados estables y comparables",
      "Validez=Que el instrumento mida lo que dice medir",
      "Muestra=Personas con quienes se ha probado un instrumento",
      "Sensibilidad al cambio=Que la puntuación se mueva cuando la persona mejora",
      "Baremos=Valores con los que se compara una puntuación",
      "CTQ=Cuestionario sobre el recuerdo de maltrato en la infancia",
      "Guía para ordenar=Uso prudente de la ECTA mientras falten estudios",
      "Situación extraña=Alternativa para el apego infantil, con formación acreditada"
    ],
    g: [
      "Que dos profesionales puntúen igual es un dato de ___.|fiabilidad|validez|cortesía",
      "Un instrumento puede ser muy fiable y no ser ___.|válido|largo|barato",
      "Los baremos permiten ___ una puntuación con otras.|comparar|borrar|esconder",
      "La tesina señala la validación de la ECTA como tarea ___.|pendiente|inútil|terminada",
      "Ningún instrumento sustituye a la ___.|conversación|tinta|estadística"
    ],
    tf: [
      "Si una escala es fiable, también es válida.|F|Puede dar siempre lo mismo y medir otra cosa.",
      "Un test bien diseñado puede no tener aún estudios de validez.|V",
      "La ECTA ofrece una cifra segura para decidir en un juzgado.|F|Sin estudios publicados, lo prudente es usarla como guía.",
      "Conviene preguntar si la muestra de un test se parece a la persona que tienes delante.|V"
    ],
    q: [
      "Una báscula marca siempre tres kilos de más. ¿Qué le ocurre?|Es fiable, pero no válida|Es válida, pero no fiable|Es fiable y válida a la vez|Da un resultado estable que no corresponde al peso real.",
      "Una paciente mejora mucho y su puntuación no se mueve. ¿Qué falla en la escala?|La sensibilidad al cambio|El número de preguntas|El idioma original|Un instrumento útil debe reflejar la mejoría.",
      "Un test se probó solo con universitarios y quieres usarlo con abuelos acogedores. ¿Qué revisas?|La muestra|El título|El precio|Hay que saber si se parece a quien tienes delante.",
      "¿Qué uso de la ECTA es prudente hoy?|Ordenar la información|Dar un diagnóstico|Fijar una custodia|Faltan estudios públicos sobre su fiabilidad y su validez."
    ],
    inc: [
      "Sobre los instrumentos de evaluación|El más famoso no necesita revisión|Conviene conocer sus baremos|Tienen límites|Las preguntas se hacen a cualquier instrumento, también a los conocidos."
    ],
    seq: [],
    cls: [
      "¿Qué propiedad se pone a prueba?|Fiabilidad: dos evaluadores coinciden; el resultado se repite|Validez: mide lo que dice medir; coincide con otras medidas|Sensibilidad al cambio: la puntuación baja cuando la persona mejora"
    ] },
  { t: "Del informe al plan",
    tip: "La evaluación acaba bien si la persona entiende algo nuevo y todos saben qué hacer el lunes. Cinco preguntas: qué urge, qué mantiene el problema, con quién se cuenta, qué tratamiento tiene pruebas y cómo sabremos que mejora. Devuelve lo entendido empezando por lo que hizo bien.",
    v: [
      "Lo urgente=Protección, riesgo de suicidio, consumo o techo",
      "Lo que mantiene el problema=Lo que lo sostiene hoy, no solo lo que lo causó",
      "Con quién se cuenta=Nombres, no categorías",
      "Señales observables=Dos o tres indicios de mejoría y una fecha",
      "Devolución=Compartir con la persona lo que se ha entendido",
      "«Se recomienda psicoterapia»=Frase de un informe que no dice qué hacer",
      "«Dos noches por semana sin gritos»=Objetivo concreto del plan de Sofía",
      "«¿Te reconoces en esto?»=Pregunta para cerrar la entrega de resultados"
    ],
    g: [
      "El plan debe aclarar qué hacer el ___.|lunes|siglo|pasado",
      "Con quién se cuenta se escribe con ___, no con categorías.|nombres|números|siglas",
      "La devolución empieza por lo que la persona hizo ___.|bien|mal|tarde",
      "Para saber si mejora hacen falta señales observables y una ___.|fecha|firma|foto",
      "No basta con saber la causa, hay que saber qué ___ el problema hoy.|mantiene|esconde|adorna"
    ],
    tf: [
      "Un buen informe se limita a poner el nombre del trastorno.|F|Dice qué hacer, con quién, con qué objetivo y cuándo se revisa.",
      "Un riesgo de suicidio va antes que cualquier otra meta del plan.|V",
      "En la devolución, la persona escucha sin opinar.|F|Se le pregunta si se reconoce y qué cambiaría.",
      "«Su hermana puede ayudar dos tardes» es un dato útil en un plan.|V"
    ],
    q: [
      "¿Qué objetivo está mejor formulado?|Dos noches por semana sin gritos|Mejorar la parentalidad dañada|Ser más feliz con su hija|Es concreto, se puede observar y revisar en una fecha.",
      "Un plan dice «red de apoyo suficiente». ¿Qué falta?|Los nombres|El diagnóstico|La causa|Hay que saber con quién se cuenta de verdad.",
      "¿Qué conviene preguntar al terminar la devolución?|«¿Qué cambiarías?»|«¿Lo has entendido todo bien?»|«¿Quién tuvo la culpa?»|Permite corregir y que el plan sea también de la persona.",
      "Una familia duerme en un coche y se pide terapia para el niño. ¿Qué es urgente?|El techo|El informe|Las notas|Lo urgente incluye protección, riesgo de suicidio, consumo y techo."
    ],
    inc: [
      "Sobre pasar del informe al plan|Basta con explicar la causa|Se fija una fecha de revisión|Se eligen señales observables|También hay que saber qué mantiene el problema y qué hacer."
    ],
    seq: [
      "Las cinco preguntas del plan|Qué es urgente>Qué mantiene el problema hoy>Con quién se cuenta>Qué tratamiento encaja>Cómo sabremos que mejora"
    ],
    cls: [] }
] },
{ n: 12, t: "Principios para intervenir", cap: 5, pir: "alta", mods: [
  { t: "Primero, que el daño pare",
    tip: "Ninguna terapia compite con una casa donde se sigue pegando. Primero, que el daño cese, que el niño sepa dónde va a dormir, que haya un adulto que responda y días previsibles. También la sala debe ser segura. Si el peligro no desaparece del todo, se trabaja un plan de seguridad.",
    v: [
      "Que el daño cese=Primera capa de la seguridad",
      "Días previsibles=Capa de la seguridad hecha de rutinas y avisos",
      "Un adulto que responde=Capa de la seguridad que nace del vínculo",
      "Seguridad en la sala=Horarios fijos, avisar de los cambios y no prometer de más",
      "Siete principios=Apoyos que se sostienen entre sí, sin orden obligatorio",
      "«Gestionar la ira»=Petición injusta a quien vive con aquello que la provoca",
      "Plan de seguridad=Lo que se trabaja si el peligro no desaparece del todo",
      "Coordinar servicios=Tarea cuando varias instituciones atienden al mismo menor"
    ],
    g: [
      "Ninguna terapia puede competir con una casa donde se sigue ___.|pegando|cenando|leyendo",
      "El niño necesita saber dónde va a ___ este mes y el siguiente.|dormir|veranear|estudiar",
      "El terapeuta no promete lo que no ___ de él.|depende|aprende|habla",
      "Los siete principios no son ___ que haya que superar en orden.|escalones|apoyos|ideas",
      "Avisar de los cambios da ___ dentro de la sala.|seguridad|sueño|prisa"
    ],
    tf: [
      "Un adolescente que aún corre cierto riesgo debe esperar a los dieciocho para recibir ayuda.|F|Se trabaja un plan de seguridad y se ofrece tratamiento en lo posible.",
      "La puntualidad del terapeuta forma parte de la seguridad.|V",
      "Basta con enseñar a un niño a gestionar su ira aunque le sigan pegando.|F|Primero hay que lograr que el daño pare.",
      "La seguridad incluye saber dónde se va a vivir el mes siguiente.|V"
    ],
    q: [
      "Un colegio pide terapia para un niño agresivo. En casa le pegan. ¿Qué va primero?|Parar la violencia|Un taller de autocontrol|Cambiarlo de clase|Sin seguridad, lo demás no se sostiene.",
      "Un terapeuta sabe que faltará dos semanas. ¿Qué hace?|Lo avisa con tiempo|Lo calla para no preocupar|Lo cuenta a la vuelta|Anticipar los cambios da seguridad a quien ha vivido lo imprevisible.",
      "Un niño pregunta si volverá a casa de su madre. Tú no lo sabes. ¿Qué dices?|«No lo sé, te lo diré al saberlo»|«Seguro que sí, no te preocupes»|«Eso no es cosa tuya, olvídalo»|No se promete lo que no depende de uno.",
      "¿Cómo se relacionan los siete principios?|Se apoyan unos en otros|Se superan uno a uno|Se eligen al azar|No son escalones con un orden fijo."
    ],
    inc: [
      "Sobre la seguridad|Es un trámite que se resuelve en un día|Incluye rutinas previsibles|Incluye a un adulto que responda|Tiene varias capas y hay que cuidarlas durante todo el trabajo."
    ],
    seq: [],
    cls: [
      "¿Qué capa de la seguridad es?|En su vida: el maltrato cesa; sabe dónde dormirá|En la sala: la sesión es siempre los martes; avisan de las vacaciones"
    ] },
  { t: "Regular, vincular, recordar",
    tip: "Casi todos los modelos combinan regular, vincular y recordar, en un orden que puede variar. Regular es calmarse con otro y luego a solas. Vincular es que el cuidador entienda la conducta. Recordar es contarlo sin revivirlo y con otro sentido. La relación atraviesa las tres.",
    v: [
      "Regular=Reconocer señales del cuerpo y calmarse con alguien o a solas",
      "Vincular=Ayudar a que el cuidador entienda y responda de otra manera",
      "Recordar=Poder contar lo que pasó sin que vuelva a pasar por dentro",
      "«Fue culpa mía»=Sentido que se intenta cambiar al trabajar el recuerdo",
      "La mano en la mesa=Aviso que acordaron Noa y su tía",
      "La relación terapéutica=Lo que atraviesa las tres tareas",
      "Apretar y soltar=Ejemplo de técnica sencilla para calmar el cuerpo",
      "Reconocer un error=Gesto terapéutico del profesional que se equivoca"
    ],
    g: [
      "Con niños pequeños, trabajar el ___ es el centro del tratamiento.|vínculo|dibujo|horario",
      "El orden de las tres tareas puede ___.|variar|doler|sobrar",
      "Para regularse no hace falta una técnica ___.|exótica|sencilla|conocida",
      "Recordar busca un sentido distinto de «fue ___ mía».|culpa|idea|amiga",
      "La buena relación no basta, y sin ella lo demás se ___ mal.|sostiene|escribe|paga"
    ],
    tf: [
      "Las tres tareas tienen que hacerse siempre en el mismo orden.|F|A Noa le ayudó empezar por el vínculo con su tía.",
      "Dormir y moverse también forman parte de regularse.|V",
      "Con una buena relación terapéutica no hace falta nada más.|F|Es imprescindible, pero no basta por sí sola.",
      "Recordar incluye dar un sentido nuevo a lo ocurrido.|V"
    ],
    q: [
      "Una tía aprende que, cuando Noa pone la mano en la mesa, debe bajar la voz. ¿Qué tareas se trabajan?|Regular y vincular|Diagnosticar y medir|Exponer y olvidar|Es una señal para calmarse, compartida con quien cuida.",
      "Una chica escribe lo que vivió y añade «yo era una niña, no podía pararlo». ¿Qué ha cambiado?|El sentido que le da|La fecha de lo ocurrido|Su edad en la escena|Pasa de la culpa a una explicación más justa.",
      "Un terapeuta olvida algo importante y pide disculpas. ¿Qué aporta?|Muestra que se puede reparar|Pierde toda la autoridad|Obliga al niño a perdonar|Reconocer un error es algo terapéutico.",
      "Una niña de tres años muerde cuando se asusta. ¿Dónde está el centro del trabajo?|En ella y quien la cuida|En ella sola, en la sala|En un cuaderno de normas|Con niños pequeños, el cuidador es parte del tratamiento."
    ],
    inc: [
      "Sobre las tres tareas|Recordar significa revivirlo todo|Regular puede ser dar un paseo|Vincular implica a quien cuida|Se trata de contar lo que pasó sin que vuelva a pasar por dentro."
    ],
    seq: [],
    cls: [
      "¿Qué tarea es?|Regular: respirar despacio; dormir mejor|Vincular: la tía entiende el enfado; el padre responde de otra manera|Recordar: escribir lo vivido; cambiar «fue culpa mía»"
    ] },
  { t: "Qué tratamientos tienen pruebas",
    tip: "Hay dos familias con ensayos: los tratamientos centrados en el trauma (TF-CBT, EMDR) y los del vínculo (padres-hijo, ABC, PCIT, videofeedback). Funcionan igual tras uno o varios traumas. En menores con trauma complejo, la exposición fue el único ingrediente con un efecto claro.",
    v: [
      "TF-CBT=Terapia cognitivo-conductual centrada en el trauma",
      "Exposición=Acercarse al recuerdo de forma gradual y con apoyo",
      "ABC=Programa breve en casa para cuidadores de bebés en riesgo",
      "PCIT=Interacción padres-hijos con entrenamiento en directo",
      "Hoppen et al. (2023)=Revisión de 57 ensayos sobre uno o varios traumas",
      "Li et al. (2026)=Comparación de tratamientos en menores con trauma complejo",
      "Facompré et al. (2018)=Metaanálisis con un efecto modesto sobre el apego desorganizado",
      "Braathu et al. (2026)=Seguimiento de 1.373 menores tratados en Noruega"
    ],
    g: [
      "Las terapias psicológicas funcionaban igual de bien tras ___ traumas que tras uno.|varios|cero|pocos",
      "El ingrediente con un efecto claro sobre el estrés postraumático fue la ___.|exposición|relajación|lectura",
      "En el ensayo de ABC, el apego desorganizado fue del ___ % frente al 57 %.|32|90|3",
      "En Noruega, más sesiones con los cuidadores se asociaban a menos ___.|abandonos|recuerdos|preguntas",
      "Las intervenciones del vínculo tenían más efecto en familias con ___.|maltrato|dinero|mascotas"
    ],
    tf: [
      "El trauma múltiple contraindica la exposición.|F|Los ensayos muestran que también ayuda tras traumas múltiples.",
      "La TF-CBT es el tratamiento más estudiado en niños y adolescentes con estrés postraumático.|V",
      "En el ensayo de PCIT hubo más denuncias nuevas entre quienes lo recibieron.|F|Hubo menos: 19 % frente a 49 %.",
      "Cuando los intervalos de confianza se solapan, no conviene ordenar los tratamientos en un podio.|V"
    ],
    q: [
      "Un chico de doce años con años de maltrato tiene pesadillas y está a salvo. ¿Qué tratamiento tiene más respaldo?|TF-CBT|Solo dibujo libre|Esperar sin tratar|Es la opción más estudiada y funciona también tras traumas múltiples.",
      "Un padre que pegó a su hijo quiere cambiar. ¿Qué programa redujo nuevas denuncias en un ensayo?|PCIT|ITQ|ECTA|Entrena en directo la relación. Bajaron al 19 % frente al 49 %.",
      "¿Qué enseña el estudio de Noruega?|Funciona fuera del laboratorio|Funciona en todos los casos|No funciona en servicios públicos|Mejoró de forma fiable el 59 % y terminó el 66 %.",
      "Una bebé corre alto riesgo de maltrato. ¿Qué intervención breve en casa se ensayó?|ABC|EMDR|TF-CBT|Se dirige a los cuidadores de bebés en riesgo."
    ],
    inc: [
      "Sobre los tratamientos con pruebas|Curan a todos los menores|Incluyen programas del vínculo|Incluyen terapias centradas en el trauma|En Noruega, cuatro de cada diez quedaron sin una mejoría clara."
    ],
    seq: [],
    cls: [
      "¿A qué familia pertenece?|Centrados en el trauma: TF-CBT; EMDR|Centrados en el vínculo: ABC; PCIT; psicoterapia padres-hijo"
    ] },
  { t: "Ni fases eternas ni prisas",
    tip: "El esquema estabilizar, procesar e integrar tiene sentido, pero la primera fase puede no acabar nunca. Los datos no muestran que alargar la preparación mejore el resultado. Prepara lo suficiente: seguridad, un adulto que apoya y un par de maneras de calmarse. Nadie debe ser empujado a contar.",
    v: [
      "Estabilizar=Primera fase del modelo clásico",
      "Procesar=Segunda fase, el trabajo con el recuerdo",
      "Integrar=Tercera fase, llevar lo aprendido a la vida",
      "Jensen et al. (2022)=Estudio de 73 adolescentes tratados con TF-CBT",
      "Preparar lo suficiente=Postura sensata entre la prisa y la espera eterna",
      "Volcanes de cartulina=Ejemplo de preparación que no acaba nunca",
      "Varios componentes=Lo que recomienda la comisión de The Lancet",
      "El niño marca el ritmo=Límite para que nadie sea empujado a contar"
    ],
    g: [
      "No se ve que ___ la preparación mejore por sí solo el resultado.|alargar|empezar|explicar",
      "El terapeuta cuida de que el ritmo no sea ___.|cero|lento|doble",
      "Una espera indefinida puede confirmar que aquello es ___.|intocable|pequeño|normal",
      "En el estudio de 2022, los jóvenes con TEPT complejo también ___.|mejoraron|empeoraron|abandonaron",
      "La comisión de The Lancet recomienda empezar por la ___.|seguridad|medicación|escritura"
    ],
    tf: [
      "El niño tiene que estar bien del todo antes de trabajar el recuerdo.|F|Basta con seguridad, apoyo y algunos recursos para calmarse.",
      "La TF-CBT de siempre dedica el principio a enseñar y a regular.|V",
      "Está demostrado que dos años de estabilización mejoran el resultado.|F|Los datos no muestran que alargar la preparación ayude por sí solo.",
      "El estudio de Jensen et al. (2022) era pequeño y sin grupo de control.|V"
    ],
    q: [
      "Un niño lleva dos años preparándose, está a salvo, con una tía que lo apoya, y sabe calmarse. ¿Qué toca?|Empezar con el recuerdo|Otro año de preparación|Dar el alta sin más|Cumple las condiciones para avanzar a su ritmo.",
      "Un adolescente dice «hoy no quiero hablar de eso». ¿Qué haces?|Respetarlo y retomarlo después|Insistir hasta que lo cuente|No volver a mencionarlo nunca|El niño marca el ritmo y el terapeuta evita que se quede en cero.",
      "¿Qué dicen los datos de Li et al. (2026) sobre las fases?|Los márgenes se solapan|Las fases son dañinas|Sin padres funciona mejor|Con padres −1,12, habitual −1,06 y sin padres −0,79.",
      "¿Cuándo no conviene empezar con el recuerdo?|Si sigue en peligro|Si tiene pesadillas|Si se pone nervioso|La seguridad es lo primero. Los síntomas son el motivo para tratar."
    ],
    inc: [
      "Sobre las fases|La primera debe durar años|El esquema clásico tiene tres|La preparación es necesaria|Hace falta prepararse lo suficiente, no lo máximo."
    ],
    seq: [
      "El modelo clásico por fases|Estabilizar>Procesar>Integrar"
    ],
    cls: [] }
] }
);

// SAIMAP Psicología · Trauma complejo del desarrollo · Unidades 13–16
window.COURSE.units.push(
{ n: 13, t: "El viaje de vuelta: la terapia parental ODISEA", cap: 5, pir: "baja", mods: [
  { t: "Qué es ODISEA",
    tip: "ODISEA es un modelo chileno para fortalecer la parentalidad. Su versión para trauma tiene en cuenta la historia del adulto. Según el registro NCT04244318, suma cinco sesiones de terapia parental y cinco de videofeedback. Para aplicarlo hace falta la formación de sus autores.",
    v: [
      "ODISEA-Trauma=Modelo chileno para cuidadores con historia de adversidad",
      "Terapia parental=Cinco sesiones sobre la historia del adulto y su crianza",
      "Videofeedback=Cinco sesiones para mirarse jugando con el hijo",
      "NCT04244318=Número del registro público de su ensayo clínico",
      "Fundación América por la Infancia=Entidad chilena vinculada a la creación del modelo",
      "Ulises=Héroe que tarda diez años en volver a casa",
      "Atarse al mástil=Imagen de quien pide ayuda antes de la tentación",
      "Un mes a 17 años=Edad de los hijos de quienes entraban en el ensayo"
    ],
    g: [
      "ODISEA se creó en ___.|Chile|Rumanía|California",
      "El modelo combina terapia parental y ___.|videofeedback|medicación|dibujo",
      "La versión para trauma tiene en cuenta la historia del propio ___.|adulto|barrio|terapeuta",
      "Para aplicar el modelo hace falta la ___ de sus autores.|formación|amistad|firma",
      "Su meta es fortalecer la ___.|parentalidad|memoria|lectura"
    ],
    tf: [
      "ODISEA es una terapia en la que solo participa el niño.|F|Trabaja con el adulto sobre su historia y su crianza, y con el vídeo de ambos.",
      "El ensayo admitía a madres, padres y otros cuidadores.|V",
      "Leer un resumen del modelo basta para aplicarlo.|F|Hace falta la formación de sus autores. Un libro no la sustituye.",
      "Según el registro, tiene diez sesiones entre las dos piezas.|V"
    ],
    q: [
      "¿Por qué sirve Ulises como imagen?|Un padre que vuelve hacia su hijo|Un padre que nunca se equivoca|Un hijo que busca otra familia|Su viaje tiene monstruos, olvido y tentaciones de perderse.",
      "Un abuelo cría a su nieto de nueve años. ¿Podría encajar en el perfil del ensayo?|Sí, admitía a otros cuidadores|No, solo admitía a madres|No, solo con bebés recién nacidos|Los hijos podían tener entre un mes y 17 años.",
      "¿Qué dos piezas combina el modelo?|Historia del adulto y vídeo|Medicación y reposo|Test y sentencia|Son cinco sesiones de cada una, según el registro.",
      "¿Qué representa que Ulises pida que lo aten?|Pedir ayuda antes de la crisis|Negarse a escuchar a nadie|Castigarse por sus errores|Oye a las sirenas sin lanzarse porque se preparó acompañado."
    ],
    inc: [
      "Sobre ODISEA-Trauma|Es un test para niños|Se dirige a cuidadores|Incluye sesiones con vídeo|Es un modelo de intervención para adultos que crían."
    ],
    seq: [],
    cls: [] },
  { t: "Cinco sesiones con el padre o la madre",
    tip: "Las cinco sesiones van de la historia al presente y de ahí a un acuerdo: de dónde vengo, lo que me mandaron ser, el niño que fui, aquí y ahora, y lo que quiero dar. El compromiso final debe ser pequeño y comprobable. Comprender sin cambiar la cena del martes se queda corto.",
    v: [
      "De dónde vengo=Sesión que dibuja un mapa de la infancia y de quienes cuidaban",
      "Mandato familiar=Regla transmitida, dicha o callada, sobre cómo hay que ser",
      "El niño que fui=Sesión central, dedicada a los recuerdos dolorosos",
      "Aquí y ahora=Sesión que busca qué dispara hoy lo antiguo",
      "Lo que quiero dar=Sesión final sobre expectativas y compromiso",
      "«Los hombres no lloran»=Ejemplo de regla que pasa de padres a hijos",
      "Habitación sin pintar=Lo que Abel deja en blanco al dibujar su casa",
      "Compromiso comprobable=«Voy al baño y vuelvo», dicho y cumplido"
    ],
    g: [
      "«Lo de casa no se cuenta» es un ___ familiar.|mandato|árbol|premio",
      "La primera sesión busca un mapa, no un ___.|interrogatorio|recuerdo|nombre",
      "El compromiso final es mejor si es ___ y se puede comprobar.|pequeño|enorme|secreto",
      "Abel descubre que su peor rato es la ___.|cena|siesta|ducha",
      "La comprensión que no llega a la vida diaria se queda ___.|corta|larga|guardada"
    ],
    tf: [
      "Un mandato familiar tiene que haberse dicho en voz alta.|F|Puede ser dicho o callado.",
      "En la cuarta sesión se vuelve al presente.|V",
      "El mejor compromiso es «nunca más me enfadaré».|F|Es mejor algo pequeño y comprobable, como salir un minuto y volver.",
      "Poner en palabras un mandato permite decidir si se queda.|V"
    ],
    q: [
      "Una madre dice «una buena madre aguanta» y no pide ayuda. ¿Qué sesión lo trabaja?|La de los mandatos|La del presente|La del compromiso|Se pone en palabras la regla y se decide si sigue valiendo.",
      "Abel llega a la cena sin haber comido desde las doce y estalla. ¿Qué descubre?|Un disparador de hoy|Un recuerdo de la infancia|Un diagnóstico nuevo|La cuarta sesión busca cuándo aparece lo antiguo y qué se puede hacer distinto.",
      "¿Qué compromiso se puede comprobar?|«Diré que salgo y volveré»|«Seré mucho mejor padre»|«Intentaré estar tranquilo»|Es una conducta concreta que se ve si se cumple.",
      "¿Qué recorrido siguen las cinco sesiones?|Historia, presente y acuerdo|Acuerdo, examen e informe|Presente, castigo y perdón|Van del pasado a un cambio en la vida diaria."
    ],
    inc: [
      "Sobre la terapia parental|Termina en comprender el pasado|Busca también qué ocurre hoy|Revisa lo que mandaba la familia|Acaba en un compromiso concreto con la crianza."
    ],
    seq: [
      "Las cinco sesiones de la terapia parental|De dónde vengo>Lo que me mandaron ser>El niño que fui>Aquí y ahora>Lo que quiero dar"
    ],
    cls: [] },
  { t: "Conversar con el niño que uno fue",
    tip: "«Niño interior» nombra recuerdos de infancia que siguen activos con las emociones de entonces. Se trabaja con la silla vacía o la imaginación, con cautela: un propósito, pies en el presente, sin crear recuerdos y cerrando bien. Comprender a los padres no obliga a perdonarlos.",
    v: [
      "Niño interior=Recuerdos de infancia que siguen activos con las emociones de entonces",
      "Silla vacía=Diálogo imaginado con otra persona o con una parte de uno",
      "Pies en el suelo=Forma de quedarse en el presente durante el ejercicio",
      "No rellenar=Regla ante lo que la persona no recuerda",
      "Cerrar=Que nadie salga de la sesión sintiéndose con seis años",
      "Aplazar=Lo que se hace con el ejercicio si hay crisis o riesgo de suicidio",
      "«Que alguien se agachara»=Lo que necesitaba el niño que fue Abel",
      "Perdonar=Algo que nadie está obligado a hacer para criar bien"
    ],
    g: [
      "No se debe sugerir lo que pudo pasar, para no ___ recuerdos.|crear|borrar|contar",
      "Comprender a los propios padres no obliga a ___.|perdonarlos|recordarlos|nombrarlos",
      "El ejercicio se aplaza si hay riesgo de ___.|suicidio|lluvia|retraso",
      "No se remueve por remover, hace falta un ___.|propósito|testigo|castigo",
      "Conviene acordar una palabra para ___.|parar|dormir|ganar"
    ],
    tf: [
      "Si la persona no recuerda una escena, el terapeuta debe completarla.|F|Sugerir lo que falta puede crear recuerdos falsos.",
      "Abrir los ojos puede ayudar a quedarse en el presente.|V",
      "Hay un estudio que demuestra la eficacia de este ejercicio dentro de ODISEA.|F|No conocemos ninguno que lo haya probado por separado.",
      "Se puede criar bien sin haber perdonado a los propios padres.|V"
    ],
    q: [
      "Una mujer llega con ideas de suicidio a la sesión del «niño que fui». ¿Qué haces?|Atender el riesgo primero|Seguir con el ejercicio|Dejarla sola un rato|El trabajo con recuerdos se aplaza cuando hay una crisis.",
      "Un paciente duda: «no sé si me encerraban». ¿Qué respuesta es correcta?|«Lo dejamos así, sin rellenar»|«Por lo que cuentas, seguro que sí»|«Imagina que te encerraban»|No se sugieren hechos que la persona no recuerda.",
      "¿Qué descubre Abel al hablar con el niño que fue?|Lo que necesita su hijo|Que su padre tenía razón|Que no debió tener hijos|«Que alguien se agachara. Es lo que necesita el mío».",
      "¿Qué señala que la sesión se ha cerrado bien?|Vuelve al presente antes de salir|Sale llorando sin poder hablar|Promete no recordarlo más|Nadie debería irse sintiéndose aún en la escena antigua."
    ],
    inc: [
      "Sobre el trabajo con el niño interior|Obliga a perdonar a los padres|Necesita un propósito|Se hace sin inventar escenas|Comprender y perdonar son cosas distintas."
    ],
    seq: [],
    cls: [
      "¿Se hace o se aplaza el ejercicio?|Se puede hacer: está estable; hay un propósito claro|Se aplaza: consumo activo; disociación intensa; riesgo de suicidio"
    ] },
  { t: "Qué sabemos de su eficacia",
    tip: "El ensayo ODISEA-Trauma incluyó a 153 participantes y terminó a finales de 2025. En enero de 2027 no hemos encontrado resultados publicados. No significa que no funcione: aún no se sabe. Lo evalúan quienes lo crearon y no fue ciego. Dilo así a las familias.",
    v: [
      "153 participantes=Tamaño del ensayo de ODISEA-Trauma",
      "Atención habitual=Lo que se ofrece normalmente y sirve de comparación",
      "Ensayo registrado=Estudio cuyo plan se publica antes de conocer los resultados",
      "Cegamiento=Que quien mide no sepa qué recibió cada persona",
      "Dos órdenes=Empezar por la terapia parental o por el vídeo",
      "«Aún no se sabe»=Lectura correcta cuando faltan resultados",
      "«Está demostrado»=Frase que no corresponde usar todavía",
      "«¿Qué me haría cambiar de opinión?»=Pregunta útil ante cualquier modelo con siglas"
    ],
    g: [
      "En enero de 2027 no constaban ___ publicados del ensayo.|resultados|autores|objetivos",
      "Falta de pruebas no es lo mismo que prueba de que no ___.|funciona|existe|importa",
      "El ensayo comparaba la intervención con la atención ___.|habitual|telefónica|hospitalaria",
      "Un motivo de prudencia es que lo evalúan quienes lo ___.|crearon|critican|pagaron",
      "A la familia se le puede decir que es ___ y que se revisará cada mes.|prometedor|infalible|obligatorio"
    ],
    tf: [
      "El ensayo de ODISEA-Trauma demostró que el modelo es eficaz.|F|Terminó, pero no hemos encontrado resultados publicados.",
      "Registrar un ensayo antes de conocer sus resultados aporta transparencia.|V",
      "Como no hay resultados, se puede afirmar que no funciona.|F|Solo se puede decir que aún no se sabe.",
      "Sus ingredientes se parecen a los de programas con ensayos favorables.|V"
    ],
    q: [
      "Una familia pregunta si ODISEA funciona. ¿Qué respuesta es honrada?|«Es prometedor y lo revisaremos»|«Está demostrado que les servirá»|«No sirve, pero lo usamos»|Informa de la incertidumbre y fija una revisión.",
      "¿Qué aporta que el ensayo cambie el orden de las piezas?|Ver si importa por dónde empezar|Ver si los padres se aburren|Ver cuál resulta más barata|Podría dar datos sobre si hace falta trabajar antes el pasado.",
      "¿Qué significa que no fue ciego?|Que se sabía quién recibía qué|Que no se grabaron las sesiones|Que nadie conocía el objetivo|Conocer el grupo puede influir en lo que se mide.",
      "Una compañera defiende un modelo y nada la haría cambiar de idea. ¿Qué es?|Una creencia|Un ensayo|Una hipótesis clínica|Un modelo clínico debe poder revisarse con datos."
    ],
    inc: [
      "Sobre las pruebas de ODISEA-Trauma|Ya hay varios ensayos favorables|El ensayo está registrado|Faltan resultados publicados|Solo nos consta un ensayo, terminado y sin resultados publicados."
    ],
    seq: [],
    cls: [
      "¿Motivo para el optimismo o para la prudencia?|Optimismo: se parece a programas ya ensayados; su ensayo se registró|Prudencia: lo evalúan sus creadores; no hubo cegamiento"
    ] }
] },
{ n: 14, t: "Mirarse cuidando: el videofeedback", cap: 5, pir: "media", mods: [
  { t: "Diez minutos de juego",
    tip: "El videofeedback graba un rato corriente, unos diez minutos de juego, y lo mira despacio con el adulto. En ODISEA-Trauma son cinco sesiones: grabar, mirar, grabar, mirar y comparar. Antes, consentimiento por escrito, acuerdo del niño según su edad y claridad si hay un encargo judicial.",
    v: [
      "Videofeedback=Grabar una interacción y mirarla con el cuidador para reflexionar",
      "Diez minutos de juego=Lo que se graba en el formato de ODISEA-Trauma",
      "Consentimiento informado=Aceptar sabiendo para qué, quién lo ve y cuándo se borra",
      "Última grabación=La que permite comparar el camino recorrido",
      "Microanálisis=Observar una interacción segundo a segundo",
      "Encargo del juzgado=Lo que debe decirse antes de encender la cámara",
      "Cámara quieta=Condición sencilla para una buena grabación",
      "Merendar o mirar un cuento=Ejemplos de ratos corrientes que se pueden grabar"
    ],
    g: [
      "Se graba un rato ___, no una actuación.|corriente|secreto|perfecto",
      "El vídeo nunca debe ser una ___.|trampa|ayuda|copia",
      "El niño también da su acuerdo según su ___.|edad|altura|letra",
      "Los primeros minutos suelen salir ___, y da igual.|forzados|perfectos|borrosos",
      "El vídeo permite parar y volver a ver lo que dura medio ___.|segundo|día|año"
    ],
    tf: [
      "Basta con avisar de palabra para grabar a una familia.|F|Hace falta consentimiento por escrito y explicar quién lo verá y cuándo se borra.",
      "El teléfono del adulto debe quedar lejos durante la grabación.|V",
      "Hay que grabar escenas preparadas para que salga todo bien.|F|Interesa un rato normal, como jugar, merendar o mirar un cuento.",
      "En ODISEA-Trauma se graba en la primera, la tercera y la quinta sesión.|V"
    ],
    q: [
      "Un juzgado ha pedido informe y quieres usar vídeo. ¿Qué haces antes de grabar?|Decírselo a la familia|Grabar y avisar después|Guardar el vídeo en secreto|El consentimiento exige saber para qué se usará y quién lo verá.",
      "Una madre dice que al principio estaban rígidos. ¿Qué respondes?|Que es normal y da igual|Que hay que repetirlo todo|Que el vídeo no sirve|Los primeros minutos suelen ser forzados.",
      "¿Qué aporta el vídeo frente a la memoria?|Deja ver gestos muy breves|Muestra lo que piensa el niño|Evita la conversación posterior|Una mirada de medio segundo se puede parar y volver a ver.",
      "¿Qué se hace en la quinta sesión?|Grabar y comparar el camino|Entregar el vídeo al colegio|Elegir un diagnóstico|Cierra el proceso mostrando los cambios."
    ],
    inc: [
      "Sobre la grabación|Debe durar varias horas|Se hace con permiso escrito|Recoge ratos corrientes|Bastan unos diez minutos."
    ],
    seq: [
      "Las cinco sesiones de videofeedback|Grabar el juego>Mirar fragmentos>Volver a grabar>Volver a mirar>Última grabación y comparación"
    ],
    cls: [] },
  { t: "Elegir qué se enseña",
    tip: "El profesional elige dos o tres fragmentos de menos de un minuto y empieza por lo que funciona. Busca peticiones sin palabras, respuestas, reparaciones y excepciones. Lo difícil se mira después, con permiso. Si aparece una conducta peligrosa, se habla y se protege sin esperar.",
    v: [
      "Dos o tres fragmentos=Lo que se escoge para cada conversación",
      "Menos de un minuto=Duración adecuada de cada trozo de vídeo",
      "Empezar por lo que funciona=Regla que sostiene casi todos los modelos",
      "Excepción=Momento en que el patrón difícil no aparece",
      "Petición sin palabras=Gesto con el que el niño pide algo",
      "Reparación en el vídeo=Momento en que se pierden y vuelven a encontrarse",
      "Conducta peligrosa=Lo que se aborda sin esperar a otra sesión",
      "Padre que se siente examinado=El que deja de mirar a su hijo y se mira a sí mismo"
    ],
    g: [
      "Se empieza por lo que ___.|funciona|falla|falta",
      "Lo difícil se mira más adelante, con ___ y de una cosa en una.|permiso|prisa|público",
      "Si el padre siempre interrumpe, interesa el rato en que ___.|esperó|gritó|salió",
      "Un padre que se siente examinado deja de mirar a su ___.|hijo|reloj|móvil",
      "Nico mira a su madre y vuelve al cubo: dura un ___.|segundo|minuto|cuarto de hora"
    ],
    tf: [
      "Empezar por lo bueno es solo una cuestión de amabilidad.|F|Permite que el adulto siga mirando a su hijo en lugar de defenderse.",
      "Una excepción ayuda a ver que el cambio ya ocurre a veces.|V",
      "Una conducta peligrosa se guarda para la última sesión.|F|Se aborda sin esperar y se protege al menor.",
      "El profesional ve la grabación varias veces antes de la sesión.|V"
    ],
    q: [
      "En diez minutos, un padre interrumpe siempre menos una vez. ¿Qué fragmento eliges?|Aquel en que espera|El de la peor interrupción|Los diez minutos seguidos|La excepción enseña lo que ya sabe hacer.",
      "En el vídeo, un adulto sacude con fuerza a un bebé. ¿Qué haces?|Actuar hoy y proteger|Anotarlo para otro día|Borrar ese fragmento|La seguridad va antes que el método.",
      "¿Qué es un buen fragmento para empezar?|Un niño que pide y una madre que lo ve|Una rabieta larga con gritos del padre|Un rato en que nadie se mira|Muestra la conexión que se quiere reforzar.",
      "¿Por qué se eligen trozos tan cortos?|Para mirar despacio cada gesto|Para acabar antes la sesión|Para ocultar los errores|En menos de un minuto hay mucho que ver si se para la imagen."
    ],
    inc: [
      "Sobre elegir fragmentos|Conviene empezar por el peor error|Interesan las reparaciones|Interesan las excepciones|Quien se siente examinado deja de mirar a su hijo."
    ],
    seq: [],
    cls: [
      "¿Cuándo se trabaja?|Al principio: una mirada correspondida; un momento en que esperó|Más adelante y con permiso: un tono brusco; una interrupción|Sin esperar: una conducta peligrosa"
    ] },
  { t: "La conversación ante la pantalla",
    tip: "La conversación sigue un orden: qué ves, qué puede sentir, qué sentías tú, qué pasó después y qué te llevas. Hablar por el niño ayuda a mentalizar. Evita juzgar, también con elogios vacíos: mejor describir. Si a alguien le resulta insoportable verse, se para.",
    v: [
      "Qué ves=Primer paso, que consiste en describir sin interpretar",
      "Qué puede estar sintiendo=Segundo paso, que imagina la mente del niño",
      "Qué te llevas=Último paso, que lo traslada a otro rato de la semana",
      "Hablar por el niño=Poner voz a lo que él podría sentir o pensar",
      "«Me mira a mí»=Descubrimiento de la madre de Nico",
      "«Aquí lo haces mal»=Frase que conviene evitar ante la pantalla",
      "«Esperaste, y él siguió jugando»=Elogio que describe lo que ocurrió",
      "Mirar solo al niño=Opción para quien no soporta verse"
    ],
    g: [
      "Primero se ___ y después se interpreta.|describe|corrige|borra",
      "«Mamá, ¿sigues ahí?» pone voz a lo que podría pensar el ___.|niño|terapeuta|abuelo",
      "Hablar por el niño enseña a ___ sin dar una lección.|mentalizar|obedecer|memorizar",
      "Si verse resulta insoportable, se ___.|para|insiste|graba",
      "«¿En qué otro rato podría pasar esto?» lleva lo visto a la vida ___.|diaria|pasada|ajena"
    ],
    tf: [
      "«¡Eres una madre perfecta!» es el mejor elogio posible.|F|Ayuda más describir lo que hizo y lo que ocurrió después.",
      "Una historia de humillación puede hacer muy difícil verse en vídeo.|V",
      "El terapeuta debe explicar qué significa cada gesto.|F|Pregunta y deja que el adulto lo descubra.",
      "Se puede empezar mirando solo al niño.|V"
    ],
    q: [
      "Un padre ve que su hija aparta la cara y dice «me rechaza». ¿Qué preguntas?|«¿Qué más podría significar?»|«¿Por qué no la miras más?»|«¿Ves que te rechaza siempre?»|Abre otras lecturas, como el cansancio o el exceso de estímulo.",
      "¿Cuál de estas es una descripción?|«Nico gira la cabeza»|«Nico te provoca»|«Nico está celoso»|Describir es decir lo que se ve, sin atribuir intención.",
      "¿Qué valor tiene la frase «me mira a mí»?|La ha descubierto ella|La ha dicho la experta|La exigía el protocolo|Lo que ve por sí misma vale más que una explicación.",
      "Una madre se tapa los ojos al verse. ¿Qué haces?|Parar y buscar otra forma|Pedirle que aguante un poco|Subir el volumen del vídeo|Se puede mirar solo al niño o escuchar sin imagen."
    ],
    inc: [
      "Sobre la conversación ante el vídeo|El profesional debe señalar los fallos|Empieza por describir|Acaba mirando a la vida diaria|Señalar fallos pone al adulto a la defensiva."
    ],
    seq: [
      "El orden de la conversación|Qué ves>Qué puede estar sintiendo>Qué sentías tú>Qué pasó después>Qué te llevas"
    ],
    cls: [] },
  { t: "Qué dicen los ensayos",
    tip: "VIPP-SD es el programa con más ensayos: mejora cómo cuidan los padres y la seguridad del apego, con efectos modestos. En la conducta del niño el conjunto no muestra un cambio claro. El COSP no tuvo un efecto medio significativo. Popular y eficaz no son sinónimos.",
    v: [
      "VIPP-SD=Programa breve en casa con vídeo y disciplina sensible",
      "Universidad de Leiden=Lugar donde se creó el programa con más ensayos",
      "COSP=Programa popular con vídeos ya grabados, no de la propia familia",
      "Primera Alianza=Programa con vídeo probado en España con 33 parejas",
      "O'Farrelly et al. (2021)=Ensayo con 300 niños que ya tenían conductas difíciles",
      "Revisión Cochrane=Dio certeza moderada a la mejora de la sensibilidad",
      "Certeza muy baja=La que da Cochrane a los efectos sobre el apego",
      "Padres varones=Grupo del que aún sabemos poco"
    ],
    g: [
      "El mejor apoyo del videofeedback está en la conducta del ___.|adulto|niño|profesor",
      "En la conducta del niño, el conjunto de ensayos no muestra un cambio ___.|claro|lento|caro",
      "Popular y ___ no son sinónimos.|eficaz|conocido|famoso",
      "Casi todos los participantes de los estudios eran ___.|madres|abuelos|maestros",
      "VIPP-SD se aplica en unas ___ visitas a casa.|seis|dos|treinta"
    ],
    tf: [
      "El videofeedback elimina los problemas de conducta infantil.|F|El efecto medio sobre la conducta del niño no fue significativo.",
      "VIPP-SD mejora la seguridad del apego, con efectos modestos.|V",
      "COSP usa grabaciones de la propia familia.|F|Usa vídeos ya grabados.",
      "El estudio de Primera Alianza no describía un grupo de control.|V"
    ],
    q: [
      "Un folleto dice «el vídeo cura las rabietas». ¿Qué dicen los ensayos?|Mejora sobre todo al adulto|Las cura en la mayoría|Las empeora casi siempre|En niños con conductas difíciles, un ensayo halló solo una mejora pequeña.",
      "¿Qué halló el metaanálisis de 2026 sobre COSP?|Un efecto medio no significativo|Un efecto medio muy grande|Un riesgo para los niños|Reunió ocho ensayos con 1.094 familias.",
      "¿Cómo hay que leer el estudio español de Primera Alianza?|Como un buen comienzo|Como una prueba definitiva|Como un fracaso claro|Era pequeño, y un tercio de las familias quedó sin medida final.",
      "¿Qué nos falta por saber?|Cómo funciona con padres varones|Si se puede grabar en casa|Si hay madres que participan|También faltan datos de familias con trauma grave."
    ],
    inc: [
      "Sobre los ensayos con vídeo|Todos los programas del vínculo son igual de eficaces|VIPP-SD es el más estudiado|Las revisiones no coinciden en todo|El COSP, muy popular, no mostró un efecto medio significativo."
    ],
    seq: [],
    cls: [
      "¿Qué dicen los datos de VIPP-SD?|Mejora: conducta de los padres; seguridad del apego|Sin cambio claro: problemas de conducta del niño"
    ] }
] },
{ n: 15, t: "Cuidar a quien ya fue herido", cap: 5, pir: "baja", mods: [
  { t: "El sistema de protección en cifras",
    tip: "Distingue tutela, guarda, acogimiento y adopción. En 2024 había en España 19.977 menores en centros y 16.486 con familias. La ley prefiere la familia: ningún menor de tres años debería vivir en una residencia, salvo imposibilidad o si no le conviene. 4.849 salieron de un centro a los 18.",
    v: [
      "Desamparo=Situación del menor que carece de la asistencia necesaria",
      "Tutela=La asume la entidad pública tras declarar el desamparo",
      "Guarda=Cuidado temporal del menor por la entidad pública",
      "Familia extensa=Abuelos, tíos y otros parientes que acogen",
      "Familia ajena=La que acoge sin tener parentesco",
      "Acogimiento residencial=El que se hace en un centro u hogar",
      "Adopción=Crea una filiación nueva y definitiva",
      "4.849=Jóvenes que salieron de un centro al cumplir 18 años en 2024"
    ],
    g: [
      "La ley española prefiere la ___ al centro.|familia|tutela|escuela",
      "La ___ puede pedirla la propia familia durante un tiempo.|guarda|adopción|sentencia",
      "En 2024 había más menores acogidos en ___ que con familias.|centros|hospitales|colegios",
      "Los niños acogidos por su familia extensa tenían ___ cambios de casa.|menos|más|muchos",
      "Un menor de tres años no debería vivir en una ___.|residencia|familia|casa"
    ],
    tf: [
      "Acogimiento y adopción son lo mismo.|F|La adopción crea una filiación nueva y definitiva. El acogimiento, no.",
      "La guarda puede ser temporal y solicitada por la familia.|V",
      "En España, los menores de tres años deben pasar primero por un centro.|F|La norma es que no vivan en residencias, salvo excepción.",
      "Los abuelos acogedores suelen recibir menos apoyo.|V"
    ],
    q: [
      "Una madre ingresa en el hospital y pide que cuiden a su hijo un tiempo. ¿Qué figura encaja?|Guarda|Adopción|Tutela por desamparo|Es un cuidado temporal que puede pedir la propia familia.",
      "Unos tíos acogen a su sobrino. ¿Qué tipo de acogimiento es?|En familia extensa|En familia ajena|Residencial|Son parientes del menor.",
      "¿Qué límites tiene la revisión de Winokur et al. (2014)?|Estudios de calidad limitada|Solo estudió adopciones|No midió la conducta|Aun así, halló menos problemas de conducta y menos cambios de casa.",
      "¿Qué preocupa de quienes salen de un centro a los 18?|Que se independizan muy pronto|Que vuelven todos a estudiar|Que nadie los contabiliza|A esa edad, otros jóvenes siguen en casa."
    ],
    inc: [
      "Sobre la protección en España|Todos los niños protegidos son adoptados|La tutela la asume la entidad pública|El acogimiento puede ser familiar|La mayoría vive en centros o en acogimiento familiar."
    ],
    seq: [],
    cls: [
      "¿Qué figura es?|Acogimiento familiar: vive con sus abuelos; vive con una familia ajena|Acogimiento residencial: vive en un centro; vive en un hogar con educadores|Adopción: tiene una filiación nueva; es hijo a todos los efectos"
    ] },
  { t: "Qué hay debajo de la conducta",
    tip: "Una conducta difícil puede ser señal, estrategia o prueba. Preguntarse para qué sirve no es permitirlo todo. Cuidar con sensibilidad al trauma: avisar, bajar uno antes, dar control en lo pequeño, separar conducta y persona, volver tras el conflicto y mantener vínculos. Nunca la sujeción forzada.",
    v: [
      "Señal=Conducta que avisa de una necesidad",
      "Estrategia=Conducta que antes funcionó para protegerse",
      "Prueba=Conducta que pregunta «¿tú también me vas a echar?»",
      "Cuidado sensible al trauma=Responder a la necesidad sin dejar de poner límites",
      "Dar control en lo pequeño=Dejar elegir la cena o el pijama",
      "Cesto de fruta siempre lleno=Respuesta a quien esconde pan bajo la almohada",
      "Terapias de sujeción forzada=Prácticas sin base que han causado muertes",
      "«Como sigas, llamo al centro»=Amenaza de devolución que hace daño"
    ],
    g: [
      "Antes de pedir calma al niño, el adulto ___ primero.|baja|grita|sale",
      "Hay que separar la conducta de la ___.|persona|familia|escuela",
      "Después del conflicto, el adulto siempre ___.|vuelve|castiga|olvida",
      "Mantener fotos y vínculos de ___ también cuida.|antes|otros|fuera",
      "Las lecturas de una conducta son ___ para explorar, no traducciones automáticas.|hipótesis|sentencias|órdenes"
    ],
    tf: [
      "Entender una conducta obliga a permitirla.|F|Se responde a la necesidad y se mantiene el límite.",
      "Dejar elegir el pijama da algo de control al niño.|V",
      "La sujeción forzada ayuda a crear apego.|F|No tiene base y ha causado muertes.",
      "Retirar el afecto como castigo no ayuda.|V"
    ],
    q: [
      "Hugo esconde pan duro bajo la almohada. ¿Qué respuesta ayuda más?|Comida siempre a su alcance|Registrar el cuarto cada noche|Quitarle el postre una semana|Responde a la necesidad: saber que no va a faltar.",
      "Hugo da una patada a la puerta. ¿Qué dices?|«No se rompe. Estoy aquí»|«Llamo al centro ahora»|«No pasa nada, rómpela»|Combina límite y compañía. Cuando baje, se habla.",
      "Un niño provoca justo cuando mejor va todo. ¿Qué puede estar preguntando?|«¿También me vas a echar?»|«¿Qué hay de cenar hoy?»|«¿Cuánto vale esa puerta?»|Puede ser una prueba. Conviene no amenazar con la devolución.",
      "¿Qué frase separa conducta y persona?|«Pegar no se puede; te quiero aquí»|«Eres un violento y siempre lo serás»|«Con lo bueno que eras antes»|El límite va a la conducta, no al niño."
    ],
    inc: [
      "Sobre el cuidado sensible al trauma|Consiste en no poner límites|Incluye avisar de los cambios|Incluye volver tras un conflicto|Los límites siguen, acompañados de una respuesta a la necesidad."
    ],
    seq: [],
    cls: [
      "¿Ayuda o no ayuda?|Ayuda: avisar y cumplir; volver después del enfado; guardar sus fotos|No ayuda: amenazar con devolverlo; retirar el cariño"
    ] },
  { t: "Acoger, adoptar y seguir",
    tip: "Los niños adoptados recuperan mucho terreno frente a quienes siguen en instituciones. Las diferencias en conducta con los no adoptados son pequeñas. Las rupturas son poco frecuentes y mezclan factores del niño, de los padres y de la intervención profesional. El apoyo debe seguir tras la firma.",
    v: [
      "Recuperación tras la adopción=Mejora notable respecto a quienes siguieron en centros",
      "Ruptura=Fin no previsto de una adopción o de un acogimiento",
      "Paniagua et al. (2019)=Estudio de las rupturas conocidas en Andalucía",
      "Intervención profesional=Ingrediente de las rupturas que no está en la familia",
      "Llegar con más edad=Característica del niño ligada a más rupturas",
      "Schoemaker et al. (2020)=Revisión de programas para acogedores y adoptantes",
      "Foundling Hospital=Institución de Londres para criaturas abandonadas",
      "Seguir después de la firma=Lo que debería hacer el apoyo a las familias"
    ],
    g: [
      "Las diferencias de conducta entre adoptados y no adoptados son ___.|pequeñas|enormes|nulas",
      "Las familias adoptivas piden ayuda ___, y eso infla las consultas.|antes|nunca|tarde",
      "En las rupturas se mezclan ___ ingredientes.|tres|veinte|cero",
      "El cariño a veces tarda ___ en llegar.|meses|siglos|segundos",
      "El trabajo de 2006 reunió más de ___ estudios.|270|12|9.000"
    ],
    tf: [
      "Las rupturas de adopción se deben solo al niño.|F|También influyen los padres, la vida familiar y la intervención profesional.",
      "Hugo dejó de guardar pan antes de dar un abrazo.|V",
      "Los niños adoptados tienen grandes problemas de conducta.|F|Las diferencias medias con los no adoptados son pequeñas.",
      "Los programas mejoraron la sensibilidad y el estrés de los padres.|V"
    ],
    q: [
      "Una madre adoptiva se siente culpable porque aún no nota cariño. ¿Qué le dices?|Que puede tardar meses|Que algo va muy mal|Que devuelva la solicitud|El vínculo se construye. No siempre llega el primer día.",
      "Los adoptados van más a salud mental. ¿Qué lo explica en parte?|Sus padres consultan antes|Todos tienen un trastorno|La ley los obliga a ir|Las diferencias en conducta son pequeñas y la consulta, mucho más frecuente.",
      "¿Qué no mejoraron los programas revisados en 2020?|La seguridad del apego|El estrés de los padres|La conducta del niño|Tampoco las rupturas. Quizá hacen falta más tiempo y seguimiento.",
      "Una familia adoptiva deja de recibir apoyo tras la sentencia. ¿Qué error hay?|El apoyo debía seguir|El apoyo llegó pronto|El apoyo nunca sirve|Las necesidades no acaban con la firma."
    ],
    inc: [
      "Sobre la adopción|Apenas permite recuperarse|Las rupturas son poco frecuentes|Necesita apoyo duradero|Los niños adoptados recuperan mucho terreno."
    ],
    seq: [],
    cls: [
      "¿De dónde viene el ingrediente de la ruptura?|Del niño: llegar con más edad|De la familia: características de los padres; cómo es la vida en casa|De los servicios: la intervención profesional"
    ] },
  { t: "Centros y escuelas sensibles al trauma",
    tip: "El enfoque informado por el trauma cambia la organización: formar a todos, dar estabilidad, revisar normas, contar con los chicos y cuidar al personal. Hay pocos estudios de modelos para centros enteros y con riesgo de sesgo. En la escuela, unos pocos gestos llegan lejos.",
    v: [
      "Enfoque informado por el trauma=Cambios en toda una organización para no volver a dañar",
      "Bailey et al. (2019)=Revisión con solo siete estudios de modelos para centros enteros",
      "Zhang et al. (2021)=Metaanálisis con mejora moderada en el bienestar de menores",
      "Adulto de referencia=Persona de la escuela a la que el niño puede acudir",
      "Sitio al que ir=Lugar acordado para cuando el alumno se desborda",
      "Árbol genealógico=Tarea escolar que pide tacto con algunos alumnos",
      "Simulacro=Actividad que conviene avisar con antelación",
      "Sala de profesores=Lugar donde no se cuenta la historia del niño"
    ],
    g: [
      "El enfoque informado por el trauma cambia la ___, no solo a las personas.|organización|fachada|ley",
      "Ningún docente tiene que hacer de ___.|terapeuta|maestro|adulto",
      "La revisión de 2019 encontró solo ___ estudios.|siete|setenta|mil",
      "Cambios de turno cada semana quitan ___ a los chicos.|estabilidad|libertad|memoria",
      "Un lema en la pared tiene menos apoyo que un ___ concreto.|tratamiento|cartel|color"
    ],
    tf: [
      "Hay muchos ensayos de gran calidad sobre centros informados por el trauma.|F|Son pocos, y seis de siete tenían riesgo alto de sesgo.",
      "Contar con los chicos en las decisiones forma parte del enfoque.|V",
      "Para ayudar a un alumno, todo el claustro debe conocer su historia.|F|Se comparte solo lo necesario, no en la sala de profesores.",
      "Cuidar al personal es parte del enfoque informado por el trauma.|V"
    ],
    q: [
      "Un centro con buenos educadores cambia de turno cada semana y registra cuartos. ¿Qué falla?|El funcionamiento|El cariño del equipo|La edad de los chicos|Una organización puede dañar aunque las personas sean buenas.",
      "Llega el Día de la Madre y una alumna vive en acogimiento. ¿Qué haces?|Adaptar la tarea con tacto|Obligarla para que se acostumbre|Explicar su caso a la clase|Se puede ofrecer otra opción sin exponerla.",
      "¿Qué conclusión deja la revisión de Bailey et al. (2019)?|Señales positivas, poca certeza|Eficacia muy demostrada|Daño en la mayoría|Solo había siete estudios y casi todos con riesgo alto de sesgo.",
      "Un profesor pregunta qué puede hacer sin ser psicólogo. ¿Qué le dices?|Ser un adulto de referencia|Tratar los recuerdos en clase|No implicarse con el alumno|Puede ser uno de los adultos que se interesan por él."
    ],
    inc: [
      "Sobre la escuela sensible al trauma|Exige que el maestro haga terapia|Avisa de los simulacros|Ofrece un sitio al que acudir|Basta con gestos previsibles y una presencia estable."
    ],
    seq: [],
    cls: [
      "¿Sensible al trauma o no?|Sensible: avisar del simulacro; acordar un sitio tranquilo|Poco sensible: contar su historia a todos; cambiar de turno cada semana"
    ] }
] },
{ n: 16, t: "También nosotros", cap: 5, pir: "media", mods: [
  { t: "Magia corriente",
    tip: "Masten llamó magia ordinaria a la resiliencia: es frecuente y nace de cosas corrientes, como un adulto que cuida, calmarse, tener amigos o una escuela decente. Cambia con la edad y es parcial. No es un mérito: pregunta qué le dimos a uno que no le dimos al otro.",
    v: [
      "Resiliencia=Buena adaptación pese a la adversidad, entendida como proceso",
      "Magia ordinaria=Expresión de Masten para algo que nace de cosas corrientes",
      "Ann Masten=Autora que revisó décadas de estudios en 2001",
      "Parcial=Cualidad de quien brilla en el trabajo y duerme fatal",
      "Cambia con la edad=Lo que protege a los cinco años no es lo mismo que a los quince",
      "Destruir los apoyos=La mayor amenaza, más que la adversidad en sí",
      "Trampa moral=Tratar la buena adaptación como un mérito",
      "«¿Qué le dimos a uno?»=Pregunta mejor que buscar quién es más fuerte"
    ],
    g: [
      "La resiliencia es un proceso, no un ___ fijo.|rasgo|premio|examen",
      "Masten concluyó que la resiliencia es ___.|frecuente|rarísima|heredada",
      "Buena parte de la resiliencia está ___ de la persona.|fuera|dentro|detrás",
      "Alabar a quien «es muy resiliente» puede ___ a quien no sale adelante.|culpar|curar|proteger",
      "Lo que protege cambia con la ___.|edad|letra|moda"
    ],
    tf: [
      "Solo unas pocas personas excepcionales son resilientes.|F|Masten concluyó que es algo frecuente y de origen corriente.",
      "Alguien puede rendir bien en el trabajo y dormir muy mal.|V",
      "Quien no se recupera es que no se ha esforzado.|F|Depende en gran parte de los apoyos que se han tenido.",
      "Una escuela decente puede formar parte de la resiliencia.|V"
    ],
    q: [
      "Dos hermanos vivieron lo mismo y uno está mucho mejor. ¿Qué pregunta es más útil?|¿Qué apoyos tuvo cada uno?|¿Quién es más fuerte de los dos?|¿Quién miente sobre lo ocurrido?|Busca lo que se puede ofrecer, no un mérito personal.",
      "¿Qué quería decir Masten con «ordinaria»?|Que nace de procesos corrientes|Que tiene poco valor|Que ocurre sin ayuda de nadie|Relaciones, regulación, escuela, amigos y esperanza.",
      "Un programa municipal quiere fomentar resiliencia. ¿Qué encaja mejor?|Proteger escuelas y familias|Premiar a los más fuertes|Dar charlas de motivación|La mayor amenaza es lo que destruye los apoyos.",
      "Una joven aprobó todo, pero apenas tiene amigos y duerme mal. ¿Qué muestra?|Una resiliencia parcial|Una resiliencia total|Ninguna resiliencia|Se puede ir bien en un terreno y mal en otro."
    ],
    inc: [
      "Sobre la resiliencia|Es un rasgo con el que se nace|Cambia según la edad|Depende de los apoyos|Es un proceso y buena parte viene del entorno."
    ],
    seq: [],
    cls: [
      "¿De qué capa viene?|Persona: saber calmarse; tener esperanza|Relaciones: un adulto que cuida; los amigos|Comunidad: una escuela decente; los servicios"
    ] },
  { t: "Crecer tras el trauma, con cautela",
    tip: "Muchas personas dicen haber crecido tras un trauma. Según Boals, ese crecimiento percibido es frecuente y el demostrable, raro. Haría falta medir antes y después. No corrijas a quien lo siente ni se lo exijas a nadie. Lo que ayuda a crecer es lo que llega después.",
    v: [
      "Crecimiento postraumático=Cambios positivos tras un trauma",
      "Crecimiento percibido=El que la persona dice notar, muy frecuente",
      "Crecimiento demostrable=El que se comprueba con medidas, más bien raro",
      "Adriel Boals=Autor de la revisión de 2023 sobre este tema",
      "Jayawickreme et al. (2021)=Autores que piden medir antes y después",
      "Exigir una lección=Lo que no se debe hacer con quien ha sufrido",
      "Lo que llega después=Apoyo, tratamiento, sentido y tiempo",
      "Pino longevo=Árbol que encontró un poco de suelo entre las piedras"
    ],
    g: [
      "El crecimiento percibido es frecuente y el demostrable es ___.|raro|seguro|diario",
      "Para comprobar un cambio hay que medir antes y ___.|después|nunca|deprisa",
      "El daño repetido, en promedio, deja a la gente más ___.|vulnerable|fuerte|alegre",
      "Nadie tiene la ___ de volver del daño con una lección.|obligación|suerte|edad",
      "Lo que fortalece es el ___.|apoyo|golpe|silencio"
    ],
    tf: [
      "Lo que no te mata te hace siempre más fuerte.|F|El daño repetido suele dejar más vulnerable. Lo que fortalece es el apoyo.",
      "La mayoría de los estudios sobre crecimiento preguntan una sola vez.|V",
      "Hay que corregir a quien dice que ha crecido tras su trauma.|F|Esa lectura puede sostenerlo. Lo que no se debe es exigirla.",
      "Sentir que se ha crecido y haber cambiado de verdad son cosas distintas.|V"
    ],
    q: [
      "Una paciente dice «gracias a aquello valoro más la vida». ¿Qué haces?|Escuchar sin discutírselo|Demostrarle que se equivoca|Ponerla de ejemplo al grupo|Puede sostenerla. No hace falta comprobarlo ni generalizarlo.",
      "Un familiar dice «mira el lado bueno, te ha hecho fuerte». ¿Qué problema tiene?|Exige una lección al que sufre|Da demasiada información|Confunde dos diagnósticos|Nadie está obligado a sacar algo bueno del daño.",
      "¿Cómo se sabría mejor si alguien ha crecido?|Con medidas antes y después|Con una sola entrevista|Con la opinión de un vecino|La impresión propia no basta para comprobar el cambio.",
      "¿Qué enseña la imagen del pino entre las piedras?|Que creció por el suelo que halló|Que las piedras lo hicieron crecer|Que cualquiera crece sin ayuda|No creció gracias a las piedras, sino al suelo entre ellas."
    ],
    inc: [
      "Sobre el crecimiento postraumático|Debe exigirse en la terapia|Se percibe a menudo|Es difícil de demostrar|Exigirlo añade una carga a quien ya ha sufrido."
    ],
    seq: [],
    cls: [
      "¿Percibido o comprobado?|Percibido: «siento que soy más fuerte»; «creo que valoro más a los míos»|Comprobado: mejora medida antes y después del suceso"
    ] },
  { t: "Cuidar a quien cuida",
    tip: "Separa desgaste profesional, estrés traumático secundario y satisfacción por ayudar. Protegen el apoyo de supervisores y de la organización; empeoran la carga, los papeles confusos y el conflicto con la familia. El autocuidado ayuda, pero no sustituye a una plantilla suficiente.",
    v: [
      "Desgaste profesional=Agotamiento, distancia y sensación de no servir",
      "Estrés traumático secundario=Síntomas por el contacto con el trauma de otros",
      "Satisfacción por ayudar=Bienestar que da hacer bien este trabajo",
      "Supervisión=Espacio regular para pensar los casos con otra persona",
      "Roest et al. (2026)=Metaanálisis de 84 estudios en protección infantil",
      "Papeles confusos=Factor de la organización que empeora el desgaste",
      "Gesto de cierre=Cambiarse, caminar o apagar el correo al acabar el día",
      "Cinismo=Señal de aviso que conviene no dejar pasar"
    ],
    g: [
      "El desgaste profesional viene sobre todo de las ___ de trabajo.|condiciones|vacaciones|fiestas",
      "El autocuidado no puede sustituir a una ___ suficiente.|plantilla|siesta|sonrisa",
      "La supervisión conviene también cuando todo va ___.|bien|lento|tarde",
      "La historia traumática propia pesaba más en el estrés ___.|secundario|escolar|positivo",
      "Para una familia acogedora, descansar no es ___.|abandonar|dormir|cuidar"
    ],
    tf: [
      "Si un equipo entero está quemado, la solución es más yoga.|F|Hay que mirar las condiciones de trabajo.",
      "Soñar con un caso puede ser señal de estrés traumático secundario.|V",
      "Desgaste profesional y estrés traumático secundario son lo mismo.|F|El segundo viene del contacto con el trauma ajeno. El primero, sobre todo de las condiciones.",
      "El apoyo del supervisor protege.|V"
    ],
    q: [
      "Una educadora sueña con lo que le contó una niña y evita su calle. ¿Qué sugiere?|Estrés traumático secundario|Satisfacción por ayudar|Falta de vocación|Son síntomas parecidos a los del TEPT por lo que ha oído.",
      "Un equipo está agotado, cínico y desbordado de casos. ¿Dónde hay que actuar primero?|En la carga de trabajo|En la decoración de la sala|En la actitud de cada uno|El desgaste está muy ligado a las condiciones.",
      "¿Qué está en manos de una terapeuta?|Pedir supervisión fija|Cambiar sola toda la red|Dejar de sentir|También repartir casos, cerrar el día y avisar pronto.",
      "¿Qué factor protegía según Roest et al. (2026)?|El buen clima del equipo|La evitación de los casos|El trabajo en solitario|También el apoyo de supervisores y de la organización."
    ],
    inc: [
      "Sobre cuidar a quien cuida|Es un asunto solo personal|Incluye repartir los casos duros|Incluye pedir ayuda a tiempo|Las condiciones y el apoyo de la organización pesan mucho."
    ],
    seq: [],
    cls: [
      "¿Qué describe cada ejemplo?|Desgaste profesional: agotada por la carga; siente que no sirve|Estrés secundario: pesadillas con un caso; imágenes de un relato ajeno|Satisfacción por ayudar: sale contenta tras una sesión; siente que su trabajo importa"
    ] },
  { t: "Tu propia historia",
    tip: "Tener una historia parecida no impide este trabajo: da sensibilidad y también puntos ciegos. Cuatro preguntas: quién me calmó, qué me cuesta escuchar, qué no quiero que se repita y quién me sostiene hoy. Nos hacemos, nos dañamos y nos reparamos en compañía. No hace falta ser perfecto: hace falta volver.",
    v: [
      "Punto ciego=Lo que la propia historia impide ver en un caso",
      "Querer salvar=Riesgo de quien se identifica demasiado con el niño",
      "No soportar a los padres=Señal de que un caso toca lo propio",
      "«¿Quién me calmó a mí?»=Pregunta que busca un ángel propio",
      "«¿Quién me sostiene hoy?»=Pregunta sobre los apoyos actuales",
      "Lo que cuesta escuchar=Indicio de dónde hace falta supervisión",
      "En compañía=Como nos hacemos, nos dañamos y nos reparamos",
      "Volver=Lo que se pide a quien cuida, en lugar de la perfección"
    ],
    g: [
      "Una historia parecida puede dar sensibilidad y también puntos ___.|ciegos|finales|extra",
      "Ahí donde cuesta escuchar conviene tener ___.|supervisión|prisa|razón",
      "Las personas nos reparamos en ___.|compañía|silencio|vacaciones",
      "Si el malestar dura, conviene pedir ayuda ___.|profesional|divina|anónima",
      "La compañía de alguien no tiene que ser ___.|perfecta|amable|cercana"
    ],
    tf: [
      "Quien tuvo una infancia difícil no puede dedicarse a esto.|F|No es un impedimento. Conviene conocer los propios puntos ciegos.",
      "Las respuestas a estas preguntas no hay que enseñárselas a nadie.|V",
      "Un buen profesional nunca se conmueve con un caso.|F|Lo importante es notarlo y hablarlo en supervisión.",
      "Querer salvar a un niño puede ser un punto ciego.|V"
    ],
    q: [
      "Una psicóloga se enfada con cada madre que llega tarde, como la suya. ¿Qué conviene?|Llevarlo a supervisión|Ignorarlo y seguir|Derivar a todas las madres|El enfado señala dónde se cruza su propia historia.",
      "Una de las preguntas te ha removido. ¿Qué propone el curso?|Hablarlo con alguien de confianza|Dejarlo para el final del día|No volver a leerla nunca|Si el malestar dura, pide ayuda profesional.",
      "¿Con qué idea termina el curso?|Nos reparamos en compañía|El tiempo lo cura todo|Cada uno se salva solo|La relación que dañó encuentra arreglo en otras relaciones.",
      "Un padre acogedor se siente mal por haber gritado. ¿Qué encaja con el curso?|Volver y reparar|Renunciar a acoger|Fingir que no pasó|No hace falta ser perfecto. Hace falta volver."
    ],
    inc: [
      "Sobre la propia historia|Debe ocultarse en el trabajo|Puede dar sensibilidad|Puede crear puntos ciegos|Conocerla y tener supervisión ayuda a cuidar mejor."
    ],
    seq: [],
    cls: [] }
] }
);

SP.register(window.COURSE);
})({});
