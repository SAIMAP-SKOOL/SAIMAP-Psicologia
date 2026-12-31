(function(window){
// SAIMAP Psicología · Violencia sexual en la edad adulta
// Contenido alineado con el temario SAIMAP «Violencia sexual en la edad adulta: intervención» (v1.0, diciembre de 2026).
// Curso de la ruta de especialización en trauma (no es una asignatura del grado). Solo educativo: no capacita para hacer peritajes ni terapia.
window.COURSE = {
  id: "violencia-sexual-adultos",
  title: "Violencia sexual en la edad adulta: intervención",
  short: "Violencia sexual",
  area: "Trauma e intervención especializada",
  rutas: { grado: null, pir: null },
  temario: "Violencia-Sexual-en-la-Edad-Adulta_SAIMAP.pdf",
  capitulos: [
    { n: 1, t: "Entender la violencia sexual entre personas adultas", from: 1, to: 4 },
    { n: 2, t: "El eco en el entorno y la comunidad", from: 5, to: 6 },
    { n: 3, t: "El impacto psicológico", from: 7, to: 8 },
    { n: 4, t: "Atender, evaluar y tratar", from: 9, to: 11 },
    { n: 5, t: "Trabajo social y camino judicial", from: 12, to: 14 },
    { n: 6, t: "Prevenir, sostener y cerrar", from: 15, to: 16 }
  ],
  units: []
};

// SAIMAP Psicología · Violencia sexual en la edad adulta · Unidades 01–04
window.COURSE.units.push(
{ n: 1, t: "Qué es violencia sexual y qué es consentir", cap: 1, pir: "baja", mods: [
  { t: "Consentir es más que no decir que no",
    tip: "La pregunta ya no es si la víctima se resistió, sino si quiso y pudo decidirlo. El consentimiento es libre, claro, específico, reversible y posible, y los cinco rasgos se necesitan juntos. Muehlenhard et al. (2016) distinguen el querer interno, su comunicación y lo que la otra persona interpreta. Callar o quedarse inmóvil por miedo no es aceptar.",
    v: [
      "Consentimiento=Voluntad libre, clara, específica, reversible y expresada por quien puede decidir",
      "Rasgo «libre»=Se decide sin miedo, amenaza ni presión",
      "Rasgo «claro»=La voluntad se expresa con palabras o con actos, y ante la duda se pregunta",
      "Rasgo «específico»=Aceptar una cosa no autoriza otra",
      "Rasgo «reversible»=Se puede cambiar de idea en cualquier momento, también tras haber empezado",
      "Rasgo «posible»=La persona está consciente y en condiciones de decidir",
      "Querer interno=Lo que la persona desea, distinto de lo que comunica y de lo que el otro interpreta",
      "Guion de género=Expectativa social sobre cómo debe actuar cada sexo, como insistir o frenar"
    ],
    g: [
      "Un «vale» dicho con miedo puede ser claro, pero no es ___.|libre|específico|reversible",
      "En España, el consentimiento se define en el artículo ___ del Código Penal.|178.1|180.1|181.1",
      "Quien está inconsciente no puede consentir, porque falta el rasgo ___.|posible|específico|reversible",
      "Que los jóvenes usen muchas señales no verbales implica que quien propone debe ___.|comprobar|suponer|insistir",
      "Jozkowski et al. (2017) describen un guion en el que a él le toca insistir y a ella, ___.|frenar|proponer|preguntar"
    ],
    tf: [
      "El Código Penal español exige que la víctima se haya defendido para descartar el consentimiento.|F|No lo exige. Atiende a si la voluntad se manifestó libremente, con actos que la expresen de manera clara.",
      "Según Muehlenhard et al. (2016), lo que una persona quiere, lo que comunica y lo que la otra interpreta pueden no coincidir.|V",
      "Haber aceptado al principio impide retirar después el consentimiento.|F|El consentimiento es reversible: se puede cambiar de idea en cualquier momento, también cuando ya se ha empezado.",
      "Enseñar solo a decir que no se queda corto, porque también hay que enseñar a preguntar y a aceptar un no.|V"
    ],
    q: [
      "Marta cuenta que un compañero la agredió y que ella se quedó callada y asustada. Teme que «él entendiera que quería». ¿Qué respuesta de la psicóloga es más adecuada?|Explicar que callar por miedo no es aceptar|Aclarar que el silencio es un caso ambiguo|Proponerle que practique cómo decir que no|El silencio por miedo no expresa una voluntad libre, y la inmovilidad es una reacción frecuente.",
      "Una persona acepta tras una hora de insistencia, por temor a la reacción de la otra. ¿Qué rasgo falta con más claridad?|Que sea libre|Que sea reversible|Que sea específico|Hubo una aceptación expresada, pero ceder por miedo o presión no es una decisión libre.",
      "En el estudio de Möller et al. (2017) con 298 mujeres atendidas en Estocolmo tras una agresión, ¿qué refirió el 70 %?|Una inmovilidad significativa|Una resistencia física activa|Una negativa verbal expresa|Una persona puede quedarse muda o inmóvil. Por eso la ausencia de un no nunca equivale a consentir.",
      "¿Qué se sigue debatiendo sobre el consentimiento?|Cómo enseñarlo mejor en la vida cotidiana|Si la falta de resistencia equivale a un sí|Si una relación previa lo da por supuesto|El debate es cómo llevar el consentimiento afirmativo a la vida diaria. Lo demás está descartado por consenso."
    ],
    inc: [
      "Sobre el consentimiento|Basta con que se cumpla uno de sus cinco rasgos|Puede expresarse con palabras o con actos claros|Una relación previa no equivale a haber consentido|Los cinco rasgos se necesitan juntos: un sí dicho con miedo es claro, pero no es libre."
    ],
    seq: [],
    cls: [
      "¿Qué rasgo del consentimiento falta?|Libre: ceder por miedo; aceptar por un chantaje; decir sí para que cese la insistencia|Posible: estar inconsciente; no estar en condiciones de decidir|Específico: aceptar una cosa y que se haga otra; romper un acuerdo sin decirlo"
    ] },
  { t: "Muchas formas de una misma violencia",
    tip: "Violencia sexual es un término más amplio que violación. Lo que une a todas sus formas es la falta de libertad de una persona, no el grado de fuerza, y la LO 10/2022 menciona de forma expresa el ámbito digital. Ordenarlas por gravedad sirve a un juzgado, pero engaña en clínica: el malestar no se deduce del nombre legal (Dworkin et al., 2017).",
    v: [
      "Violencia sexual=Acto sexual no consentido o que limita la libertad sexual, también en lo digital",
      "Violación=Agresión sexual con penetración, según el artículo 179 del Código Penal",
      "Tentativa=La agresión se inicia y no llega a consumarse",
      "Coerción verbal=Lograr que alguien ceda mediante insistencia, chantaje o amenazas",
      "Acoso sexual=Conducta sexual no deseada, por ejemplo en el trabajo o en un centro docente",
      "Violencia digital=Difundir imágenes íntimas sin permiso o extorsionar con ellas, entre otras conductas",
      "Stealthing=Retirar el preservativo sin que la otra persona lo sepa o lo acepte",
      "Dworkin et al. (2017)=Metaanálisis: incluir la coacción no reducía la asociación con problemas psicológicos"
    ],
    g: [
      "Lo que une a todas las formas de violencia sexual es la falta de ___.|libertad|lesiones|resistencia",
      "La coerción verbal es un término de la ___, y su encaje legal depende de cada caso.|investigación|jurisprudencia|legislación",
      "La retirada no consentida del preservativo vulnera sobre todo el rasgo ___ del consentimiento.|específico|reversible|posible",
      "En España, el ___ de las mujeres de 16 o más años ha sufrido acoso sexual alguna vez (Macroencuesta 2024).|36,2 %|14,5 %|7,7 %",
      "Ordenar las formas de menos a más grave tiene sentido para ___.|un juzgado|una consulta|una terapia"
    ],
    tf: [
      "En España, la LO 10/2022 incluye de forma expresa la violencia sexual en el ámbito digital.|V",
      "El nombre legal de lo ocurrido permite prever cuánto malestar tendrá la persona.|F|El malestar no se deduce del nombre legal: experiencias parecidas pueden dejar a las personas muy distintas.",
      "Quien recibe una imagen íntima difundida sin permiso y la reenvía también participa en la violencia.|V",
      "La coerción verbal es un delito que figura con ese nombre en el Código Penal español.|F|Es un término de investigación. Si hay amenazas, puede tratarse de una agresión sexual con intimidación."
    ],
    q: [
      "Hugo consulta por insomnio: un chico con quien quedó amenaza con enviar fotos íntimas suyas a su familia, que no sabe que es gay. ¿Cómo se entiende lo que vive?|Como violencia sexual digital|Como un conflicto de pareja|Como un problema de privacidad|Nadie le ha tocado, y aun así se limita su libertad sexual. Hay que preguntar por su seguridad y por ideas de suicidio.",
      "En la revisión de Davis et al. (2024), entre el 7,9 y el 43,0 % de las mujeres había sufrido stealthing. ¿Qué indica un rango tan ancho?|Que los estudios medían de forma distinta|Que el fenómeno crece con mucha rapidez|Que las mujeres exageran al responder|Un rango así indica que las muestras y las preguntas de los estudios eran muy diferentes.",
      "¿Qué aporta el metaanálisis de Dworkin et al. (2017) sobre las agresiones por coacción?|Que incluirlas no rebaja la asociación|Que su impacto es bastante más leve|Que no deben mezclarse con las demás|Incluir agresiones por coacción o incapacitación no reducía la asociación con problemas psicológicos.",
      "¿Qué recoge también la LO 10/2022 como violencia sexual en España?|El matrimonio forzado|El control del dinero|El abandono del hogar|La ley incluye además la mutilación genital femenina, el matrimonio forzado y la trata con fines de explotación sexual."
    ],
    inc: [
      "Sobre las formas de violencia sexual|Sin contacto físico no puede hablarse de violencia sexual|Una imagen difundida puede reaparecer meses después|Que el acoso sexual sea frecuente no lo hace trivial|La violencia digital es violencia sexual aunque no haya contacto físico, y la ley española la menciona expresamente."
    ],
    seq: [],
    cls: [
      "Forma de violencia sexual|Coerción verbal: insistir hasta que alguien ceda; chantaje para que alguien ceda|Violencia digital: difundir imágenes íntimas; crear perfiles falsos|Acoso sexual: conducta no deseada en el trabajo; conducta no deseada en un centro docente"
    ] },
  { t: "La ley española, del abuso a la agresión",
    tip: "En España, hasta octubre de 2022 se distinguía entre abuso y agresión según hubiera violencia o intimidación. La LO 10/2022 unificó ambos en un solo delito, definido por la falta de consentimiento. La LO 4/2023 mantuvo esa definición y volvió a distinguir penas. La idea clave es que la violencia no define el delito, sino que eleva la pena.",
    v: [
      "Agresión sexual=Delito único en España desde 2022, definido por la falta de consentimiento",
      "Abuso sexual (antes de 2022)=Nombre legal de los hechos cometidos sin violencia ni intimidación",
      "LO 10/2022=Unificó dos delitos en uno y puso en el centro la falta de consentimiento",
      "LO 4/2023=Mantuvo la definición y volvió a separar las penas según las circunstancias",
      "Convenio de Estambul=Tratado del Consejo de Europa contra la violencia hacia las mujeres",
      "Artículo 180=Recoge agravantes, como actuar en grupo, usar armas o la violencia extrema",
      "Artículo 181=Se aplica cuando la víctima tiene menos de 16 años",
      "Estatuto de la víctima=Norma que protege a cualquier persona, también a los hombres adultos"
    ],
    g: [
      "En la ley española actual, la violencia no define el delito de agresión sexual, sino que ___ la pena.|eleva|excluye|sustituye",
      "La LO 10/2022 entró en vigor en España el 7 de ___ de 2022.|octubre|abril|diciembre",
      "La LO 4/2023 entró en vigor en España el 29 de ___ de 2023.|abril|octubre|enero",
      "Los servicios específicos de la LO 10/2022 se dirigen a ___.|mujeres, niñas y niños|cualquier persona adulta|mujeres y hombres adultos",
      "En las formas agravadas, la pena por violación en España puede llegar a los ___ años.|15|12|5"
    ],
    tf: [
      "La LO 4/2023 recuperó en España el delito de abuso sexual para los casos sin violencia.|F|No lo recuperó. Conservó la definición de 2022 y volvió a distinguir penas según las circunstancias.",
      "En España, una agresión sin golpes ni amenazas sigue siendo una agresión sexual.|V",
      "Un hombre adulto agredido en España queda fuera del Estatuto de la víctima.|F|El Código Penal y el Estatuto protegen a cualquier persona. Lo que no le cubre es el sistema específico de la LO 10/2022.",
      "En España, que la víctima sea o haya sido esposa o pareja mujer del autor es una agravante.|V"
    ],
    q: [
      "Andrés dice a su psicólogo que lo suyo «no es delito, porque no me pegó». ¿Qué debe hacer el psicólogo?|Corregir el dato sin calificar los hechos|Confirmarle que ha sufrido un delito grave|Evitar el tema por no ser competencia suya|Calificar los hechos no es su papel, pero sí aclarar que la ley no exige golpes y que informarse no obliga a denunciar.",
      "¿Qué distinguía la ley española anterior a octubre de 2022 entre agresión y abuso?|Que hubiera violencia o intimidación|Que la víctima se hubiera resistido|Que el autor fuera un desconocido|Se llamaba agresión a lo cometido con violencia o intimidación, y abuso a lo demás.",
      "¿Qué cambio introdujo la LO 4/2023 en España?|Volver a separar las penas|Volver a exigir resistencia|Volver a separar los delitos|Mantuvo un solo delito sin consentimiento y distinguió penas si hay violencia, intimidación o voluntad anulada.",
      "Un hombre agredido en España pregunta adónde puede acudir. ¿Qué información es correcta?|Las Oficinas de Asistencia a las Víctimas le atienden|Solo le atienden si existió violencia o intimidación|El sistema específico de la LO 10/2022 le corresponde|Las oficinas atienden gratis a hombres y mujeres, y también tiene derecho a denunciar y a la atención sanitaria."
    ],
    inc: [
      "Sobre la ley española vigente|La agresión exige probar violencia o intimidación|La LO 10/2022 unificó el abuso y la agresión|Anular la voluntad con fármacos es una agravante|Exigir violencia o intimidación es la trampa típica: elevan la pena, pero no definen el delito."
    ],
    seq: [
      "Cambios de la ley española|Dos delitos, abuso y agresión, según hubiera violencia o intimidación>LO 10/2022, un solo delito definido por la falta de consentimiento>LO 4/2023, misma definición con penas de nuevo diferenciadas"
    ],
    cls: [
      "¿A quién protege cada norma en España?|A cualquier persona: Código Penal; Estatuto de la víctima|A mujeres, niñas y niños: servicios específicos de la LO 10/2022"
    ] },
  { t: "Las palabras que cuidan",
    tip: "Las palabras pueden repartir culpa sin que nadie se dé cuenta. Conviene dejar que la persona elija entre víctima y superviviente, usar la voz activa si se sabe quién agredió y evitar verbos como «confesar». En un informe clínico, lo mejor es atribuir y describir. Para detectar, funcionan mejor las preguntas por conductas concretas que las etiquetas.",
    v: [
      "Víctima=Término que reconoce un daño causado por otro y da acceso a derechos",
      "Superviviente=Término que subraya la capacidad de seguir adelante",
      "Persona agredida=Expresión útil mientras no se sabe qué palabra prefiere",
      "Voz activa=Construcción que pone la acción en quien agrede, si se sabe quién fue",
      "Atribuir y describir=Indicar en el informe quién habla y qué cuenta, sin afirmar ni dudar",
      "Pregunta por conductas=Preguntar por hechos concretos en lugar de usar una etiqueta",
      "Presunto autor=Término judicial que respeta la presunción de inocencia",
      "Confesar=Verbo que conviene evitar, porque se aplica a quien ha hecho algo malo"
    ],
    g: [
      "En lugar de «confesó que la agredieron», es preferible escribir «___ que la agredieron».|contó|admitió|reconoció",
      "En vez de «perfil de víctima», conviene hablar de «___ de riesgo».|situación|personalidad|carácter",
      "Fuera del juzgado, la expresión «presunta víctima» suena a ___.|duda|respeto|apoyo",
      "La frase «un conocido agredió a Laura» está en voz ___ y deja visible al autor.|activa|pasiva|refleja",
      "Entre «víctima» y «superviviente», la palabra la decide ___.|la persona agredida|el equipo clínico|el protocolo del centro"
    ],
    tf: [
      "Preguntar solo «¿te han violado alguna vez?» deja sin detectar a personas que no usan esa palabra.|V",
      "«Superviviente» es el término correcto y «víctima» debe evitarse siempre.|F|Las dos son correctas y hay quien rechaza ambas. Decide la persona, y lo sencillo es preguntarle.",
      "Si una paciente llama a lo ocurrido «una mala noche», hay que corregirla cuanto antes.|F|Se puede usar su expresión y ofrecer información cuando esté preparada.",
      "«Refiere que un conocido la agredió en mayo» no afirma más de lo que el clínico sabe.|V"
    ],
    q: [
      "Una residente escribe sobre Inés: «Confiesa relación no consentida con un vecino. No opuso resistencia». ¿Qué versión es mejor?|«Refiere que un vecino la agredió. Dice que se quedó inmóvil»|«Presunta víctima de un vecino. No llegó a oponer resistencia»|«Admite un encuentro no consentido con un vecino. Fue pasiva»|Atribuye el relato, nombra al autor y recoge la reacción sin juzgarla. Las otras introducen sospecha o reproche.",
      "¿Qué pregunta detecta mejor una agresión que la persona no nombra como tal?|«¿Alguien ha hecho algo sexual contigo sin que quisieras?»|«¿Has sido alguna vez víctima de una violación consumada?»|«¿Has denunciado alguna vez un delito de tipo sexual?»|Es una pregunta por conductas, concreta y sin etiqueta. Las otras dependen de cómo nombre la persona lo vivido.",
      "A un profesional se le escapa una expresión torpe con una persona agredida. ¿Qué conviene hacer?|Reconocerlo y rectificar con brevedad|Seguir hablando para no incomodarla|Disculparse a fondo hasta que lo acepte|Un «lo he dicho mal, perdona» ayuda más que una frase perfecta dicha con distancia.",
      "¿Por qué se desaconseja la expresión «relación no consentida»?|Porque sin consentimiento no hay relación|Porque solo un juzgado puede emplearla|Porque exige haber interpuesto denuncia|La alternativa es «agresión sexual», que no disfraza lo ocurrido de relación."
    ],
    inc: [
      "Sobre el lenguaje con personas agredidas|Decir «se dejó» describe con neutralidad la inmovilidad|La voz activa evita que todo recaiga sobre la víctima|«Presunto autor» responde a la lógica de un juzgado|«Se dejó» presenta como permiso lo que no lo fue. Si lo cuenta así, se escribe «se quedó inmóvil»."
    ],
    seq: [],
    cls: [
      "Expresiones en consulta y en la historia clínica|Mejor evitar: confesó que la agredieron; se dejó; relación no consentida; perfil de víctima|Alternativa que cuida: contó que la agredieron; se quedó inmóvil; agresión sexual; situación de riesgo"
    ] }
] },
{ n: 2, t: "Cuánto ocurre y quién agrede", cap: 1, pir: "baja", mods: [
  { t: "Medir lo que casi no se cuenta",
    tip: "Las cifras cambian según qué se cuente, a quién se pregunte, de qué periodo se hable y cómo se formule la pregunta. Los registros solo recogen lo que llega a las instituciones, mientras que las encuestas alcanzan también lo no denunciado. No deben compararse sin más estudios que miden violencias y poblaciones distintas.",
    v: [
      "Prevalencia vital=Proporción de personas que ha sufrido algo alguna vez en su vida",
      "Prevalencia del último año=Proporción que lo ha sufrido en los doce meses anteriores a la encuesta",
      "Encuesta de victimización=Pregunta a una muestra por lo sufrido, se haya denunciado o no",
      "Registro policial=Recuento de los hechos conocidos por la policía, que no mide todo lo que ocurre",
      "Krahé et al. (2015)=Encuesta a 3.480 jóvenes de 18 a 27 años de diez países europeos",
      "Abrahams et al. (2014)=En 56 países, 7,2 % de mujeres con violencia sexual fuera de la pareja alguna vez",
      "Sardinha et al. (2022)=En 161 países, entre mujeres que han tenido pareja: 27 % con violencia física o sexual de esta",
      "Steele et al. (2024)=Estimó la agresión sexual en estudiantes universitarios de 21 países"
    ],
    g: [
      "Las encuestas llegan más lejos que los registros, pero dependen de la ___ y de la confianza.|memoria|denuncia|sentencia",
      "Las encuestas no suelen incluir a quien no tiene hogar o vive en ___.|una institución|una gran ciudad|un piso compartido",
      "En estudiantes universitarios, Steele et al. (2024) hallaron un 17,5 % en mujeres y un ___ en hombres.|7,8 %|18,1 %|27 %",
      "Comparada con la prevalencia vital, la del último año suele ser ___.|mucho menor|mucho mayor|casi idéntica",
      "La cifra del 27 % de Sardinha et al. (2022) incluye también la violencia ___ de la pareja.|física|económica|digital"
    ],
    tf: [
      "Los registros policiales dejan fuera casi todo lo que no se denuncia.|V",
      "Las diferencias entre países en Krahé et al. (2015) permiten ordenarlos de más a menos seguros.|F|También reflejan diferencias entre muestras y en la disposición a contarlo, así que no permiten esa clasificación.",
      "Las preguntas por conductas concretas captan casos que la etiqueta «violación» deja escapar.|V",
      "En la encuesta de la Unión Europea, la violación con fuerza era más frecuente que la sufrida sin poder negarse o bajo coacción.|F|Era al revés: más mujeres referían violaciones cuando no podían negarse o bajo coacción."
    ],
    q: [
      "Óscar encuentra un 7 % y un 27 % en dos revisiones y cree que una es falsa. ¿Qué debe comprobar primero?|Qué violencia y población mide cada una|Cuál de las dos es la más reciente|Cuál de las dos coincide con las denuncias|Una mide violencia sexual fuera de la pareja, y la otra, violencia física o sexual dentro de ella. Ninguna sobra.",
      "¿Qué fuente recoge también los hechos que nunca se denunciaron?|La encuesta a una muestra|El registro policial|La estadística judicial|Las encuestas preguntan a la población haya denunciado o no. Los registros cuentan lo que llega a las instituciones.",
      "Dos encuestas del mismo país dan cifras muy distintas. Una preguntó por «violación» y otra por conductas concretas. ¿Qué cabe esperar?|Que la segunda capte más casos|Que la primera capte más casos|Que ambas capten los mismos casos|Muchas personas no usan la palabra «violación» para lo que vivieron, por lo que la etiqueta deja casos fuera.",
      "Según la encuesta de la Unión Europea hecha entre 2020 y 2024, ¿cuántas mujeres habían sufrido violencia sexual en la edad adulta?|Una de cada seis|Una de cada dos|Una de cada veinte|Más de 114.000 entrevistas permitieron estimar que una de cada seis la había sufrido en la edad adulta."
    ],
    inc: [
      "Sobre las cifras de violencia sexual|Si dos estudios discrepan, uno de los dos tiene que ser erróneo|Afecta más a las mujeres y también alcanza a hombres|Los resultados cambian según la muestra y la definición|Dos cifras distintas pueden ser correctas si midieron violencias, poblaciones o periodos diferentes."
    ],
    seq: [],
    cls: [
      "Fuente de los datos|Registros: denuncias policiales; asuntos de los juzgados; casos atendidos en hospitales|Encuestas: hechos no denunciados; preguntas por conductas; muestra de la población"
    ] },
  { t: "Las cifras de España",
    tip: "La Macroencuesta 2024 entrevista a mujeres de 16 o más años residentes en España, por lo que no informa sobre los hombres. La violencia sexual en conjunto es más frecuente fuera de la pareja (14,5 % frente al 7,7 %), pero la violación lo es dentro (5,9 % frente al 3,1 %). Los datos de toda la vida incluyen la infancia, y un aumento de denuncias no demuestra por sí solo más violencia.",
    v: [
      "Macroencuesta 2024=Encuesta española sobre violencia contra la mujer, con mujeres de 16 o más años",
      "14,5 % de las mujeres=De 16 o más años, en España: violencia sexual fuera de la pareja alguna vez",
      "7,7 % de las mujeres=De 16 o más años, en España: violencia sexual de una pareja o expareja alguna vez",
      "5,9 % de las mujeres=De 16 o más años, en España: violación por una pareja o expareja alguna vez",
      "3,1 % de las mujeres=De 16 o más años, en España: violación fuera de la pareja alguna vez",
      "1,2 % de las mujeres=De 16 o más años, en España: violación fuera de la pareja antes de los 15 años",
      "Grupos solapados=Categorías que no suman, porque una mujer puede haber sufrido varias formas",
      "Aumento de denuncias=Dato que puede reflejar más violencia, más disposición a contar o cambios legales"
    ],
    g: [
      "La Macroencuesta 2024 entrevista en España a mujeres de ___ o más años.|16|18|15",
      "En la Macroencuesta 2024, con mujeres de 16 o más años en España, la violación se refiere más a menudo por parte de ___.|una pareja o expareja|un desconocido|un familiar",
      "Entre las mujeres de 16 o más años violadas fuera de la pareja en España, más de ___ lo fue antes de los 15 años.|un tercio|la mitad|dos tercios",
      "En la edición de 2024 de la Macroencuesta cambió la pregunta sobre ___, lo que impide comparar sin más.|tocamientos|violaciones|denuncias",
      "En la Macroencuesta 2024, un ___ de las mujeres de 16 o más años sufrió una violación fuera de la pareja en los últimos doce meses.|0,5 %|3,1 %|5,9 %"
    ],
    tf: [
      "La Macroencuesta 2024 informa de la violencia sexual que sufren las mujeres y los hombres en España.|F|Solo entrevista a mujeres de 16 o más años. No debe presentarse como si hablara de toda la población.",
      "En la Macroencuesta 2024, la violencia sexual en conjunto la refieren más mujeres de 16 o más años fuera de la pareja que dentro.|V",
      "Los datos de «alguna vez en la vida» de la Macroencuesta incluyen hechos ocurridos en la infancia.|V",
      "Comparar la edición de 2024 con la anterior demuestra que la violencia sexual ha subido en España.|F|Cambió la pregunta sobre tocamientos, así que no sirve para afirmar que haya subido o bajado."
    ],
    q: [
      "Una periodista pide a una psicóloga «una frase que diga que las violaciones se han disparado», porque crecen las denuncias. ¿Qué respuesta es más rigurosa?|«Se registran más denuncias, y la mayoría de los casos no se denuncia»|«Han subido las violaciones, y las denuncias lo confirman con claridad»|«Han subido las denuncias sin base, y las violaciones siguen igual»|El registro no permite saber si hay más violencia, más disposición a denunciar, cambios legales o todo a la vez.",
      "En la Macroencuesta 2024, con mujeres de 16 o más años en España, ¿qué dato sorprende más frente a la imagen habitual?|Más violaciones por parejas que por otros|Más violencia sexual total en la pareja|Más violaciones en el último año que en la vida|El 5,9 % refiere una violación por pareja o expareja, y el 3,1 %, fuera de ella.",
      "En esa encuesta, fuera de la pareja, el 3,1 % refiere violación, el 3,2 % un intento y el 12,7 % otras formas. ¿Por qué no se suman?|Porque los grupos se solapan|Porque miden años diferentes|Porque proceden de denuncias|Una misma mujer puede haber sufrido varias formas. El total fuera de la pareja es del 14,5 %.",
      "¿Qué error comete quien usa el 3,1 % de violación fuera de la pareja como dato exclusivo de la edad adulta?|Olvidar que incluye la infancia|Olvidar que incluye a los hombres|Olvidar que incluye a la expareja|«Alguna vez en la vida» suma hechos de cualquier edad, y muchos ocurrieron antes de los 15 años."
    ],
    inc: [
      "Sobre la Macroencuesta 2024 (mujeres de 16 o más años en España)|Un año con más denuncias prueba que hubo más agresiones|Sus cifras no deben mezclarse con las de la encuesta europea|La violación por la pareja supera a la de otras personas|El aumento de denuncias puede tener varias causas, y el registro por sí solo no permite saber cuál."
    ],
    seq: [],
    cls: [
      "Macroencuesta 2024 (mujeres de 16 o más años, España, alguna vez en la vida)|Fuera de la pareja: 14,5 % de violencia sexual; 3,1 % de violación|De la pareja o expareja: 7,7 % de violencia sexual; 5,9 % de violación"
    ] },
  { t: "Lo que no llega a denunciarse",
    tip: "La cifra oculta es la distancia entre lo que ocurre y lo que consta en los registros. En España, solo hubo denuncia en el 9,9 % de las mujeres de 16 o más años violadas fuera de la pareja (Macroencuesta 2024). Tras la violencia sexual fuera de la pareja, la mayoría se lo cuenta a alguien cercano, y muchas menos buscan ayuda formal. No denunciar no indica que no ocurriera ni que fuera leve.",
    v: [
      "Cifra oculta=Hechos que ocurren y no llegan a constar en los registros oficiales",
      "Ayuda formal=Apoyo de servicios profesionales sanitarios, psicológicos, sociales o jurídicos",
      "Alguien cercano=A quien se lo contó el 64,6 % de las mujeres tras violencia sexual fuera de la pareja, en España",
      "9,9 %=De 16 o más años, en España: violadas fuera de la pareja con denuncia, propia o ajena",
      "29,5 %=De 16 o más años, en España: pidió apoyo profesional tras violación fuera de la pareja",
      "«Era menor»=Motivo más citado para no denunciar entre las mujeres violadas fuera de la pareja",
      "Depraetere et al. (2020)=Síntesis sobre hombres agredidos y las barreras para reconocerse como víctimas",
      "Muestra de condenados=Parte pequeña de quienes agreden, que puede no parecerse al conjunto"
    ],
    g: [
      "En España, entre las mujeres de 16 o más años violadas fuera de la pareja, hubo denuncia aproximadamente en ___.|una de cada diez|tres de cada diez|cinco de cada diez",
      "En la Macroencuesta 2024, fuera de la pareja, la proporción de mujeres con denuncia tras otras formas fue ___ a la de la violación.|inferior|superior|idéntica",
      "Tras una violencia sexual, la primera persona que escucha suele ser ___.|alguien cercano|una psicóloga|una policía",
      "En España, según la normativa comprobada a finales de 2026, la denuncia previa ___ para recoger las muestras.|no es un requisito|es un requisito legal|es un requisito médico",
      "Decir «si no denuncias, volverá a hacerlo» carga sobre la víctima la conducta de ___.|otra persona|su familia|la justicia"
    ],
    tf: [
      "Que una persona no denuncie indica que lo ocurrido fue leve.|F|No denunciar no indica que no ocurriera ni que fuera leve. Pesan la vergüenza, el temor a no ser creída y otros motivos.",
      "En España, los centros de crisis no exigen denuncia para atender, según la normativa comprobada a finales de 2026.|V",
      "Las estadísticas de condenados ofrecen un retrato fiable del conjunto de quienes agreden.|F|Describen a quienes fueron denunciados e identificados, una parte pequeña que puede no parecerse al conjunto.",
      "La Macroencuesta 2024 no ofrece una medición equivalente para los hombres en España.|V"
    ],
    q: [
      "Rubén cuenta a su médica que un conocido lo agredió hace un mes y añade: «No he denunciado, así que no sé si esto cuenta». ¿Qué conviene responder?|Que la atención no depende de la denuncia|Que conviene denunciar antes de atenderle|Que tras un mes ya no tiene sentido denunciar|Se le atiende igual, se valora cómo está y se le informa sobre la denuncia sin obligarle a ponerla.",
      "En la Macroencuesta 2024 (mujeres de 16 o más años, España), ¿qué motivo para no denunciar citó el 37,6 % de las violadas fuera de la pareja?|La vergüenza|El miedo al juicio|La falta de recursos|Otros motivos fueron no haberle dado importancia (32,7 %) y el temor a no ser creída (21,4 %).",
      "¿Por qué «era menor» aparece como motivo más citado en una encuesta a mujeres adultas y jóvenes en España?|Porque pregunta por toda la vida|Porque solo entrevista a adolescentes|Porque excluye los hechos recientes|La encuesta incluye la infancia, y más de un tercio de las violadas fuera de la pareja lo fue antes de los 15 años.",
      "Una profesional usa los datos de denuncia para insistir a una paciente en que denuncie. ¿Qué error comete?|Presionar en lugar de informar|Informar antes de evaluar|Confundir encuesta y registro|La estadística no sirve para presionar. Se informa de las opciones y se respeta lo que la persona decida."
    ],
    inc: [
      "Sobre las mujeres de 16 o más años violadas fuera de la pareja en España (Macroencuesta 2024)|La mayoría de las violaciones fuera de la pareja se denunció|Más mujeres buscaron ayuda formal que denunciaron|El temor a no ser creída aparece entre los motivos|Hubo denuncia en el 9,9 % de las mujeres violadas fuera de la pareja, frente al 29,5 % que buscó ayuda formal."
    ],
    seq: [],
    cls: [] },
  { t: "El agresor no suele ser un desconocido",
    tip: "Entre las mujeres de 16 o más años violadas fuera de la pareja en España, el 62,7 % señala a un hombre amigo o conocido y solo el 12,0 % a un desconocido, y el 68,5 % sitúa los hechos en una casa. Los datos incluyen la infancia y admiten varias respuestas. Como el agresor puede compartir espacios con la víctima, hay que preguntar por la seguridad actual.",
    v: [
      "Respuesta múltiple=Permite marcar varias opciones, por lo que los porcentajes no tienen que sumar 100",
      "Amigo o conocido=Citado por el 62,7 % de las mujeres de 16 o más años violadas fuera de la pareja, en España",
      "Familiar=Citado por el 23,1 % de las mujeres de 16 o más años violadas fuera de la pareja, en España",
      "Desconocido=Citado por el 12,0 % de las mujeres de 16 o más años violadas fuera de la pareja, en España",
      "Una casa=Lugar que señala el 68,5 % de las mujeres de 16 o más años violadas fuera de la pareja, en España",
      "Entornos festivos=Lugar que menciona el 11,0 % de las mujeres de 16 o más años violadas fuera de la pareja, en España",
      "Seguridad actual=Lo que hay que explorar si el agresor tiene llaves o comparte trabajo o amistades",
      "Mito del callejón=Creencia de que quien viola suele ser alguien que asalta en la calle"
    ],
    g: [
      "En España, el 98,6 % de las mujeres de 16 o más años violadas fuera de la pareja dice que los autores fueron ___.|hombres|conocidos|desconocidos",
      "En otras formas de violencia sexual fuera de la pareja, como los tocamientos, el 46,5 % de las mujeres señala a un ___.|desconocido|familiar|compañero",
      "El dato sobre familiares debe leerse con cuidado, porque incluye agresiones de ___.|la infancia|la pareja|la vejez",
      "Aconsejar solo que se eviten las calles oscuras pone la tarea en ___.|la posible víctima|quien puede agredir|las instituciones",
      "Que alguien sea amable con los demás ___ de lo que hizo a solas.|no informa|da indicios|da garantías"
    ],
    tf: [
      "En cualquier forma de violencia sexual, el desconocido es el autor menos señalado.|F|Vale para la violación. En otras formas, como los tocamientos, el 46,5 % de las mujeres señala a un desconocido.",
      "Entre las mujeres de 16 o más años violadas fuera de la pareja en España, son más las que sitúan los hechos en una casa que en la calle.|V",
      "Que la mayoría de los agresores sean hombres significa que la mayoría de los hombres agrede.|F|Es una inversión errónea: de quién agrede no se deduce qué hace la mayoría de los hombres.",
      "Conocer al agresor puede hacer que la víctima tarde más en pedir ayuda.|V"
    ],
    q: [
      "Noa, una mujer trans de 24 años, acude a una asociación tras la agresión de un amigo de su grupo. ¿Qué conviene explorar pronto?|Si van a coincidir esta semana|Por qué confiaba en esa persona|Si hubo señales previas en el grupo|Un agresor conocido puede saber su dirección y compartir amistades. La seguridad actual es prioritaria.",
      "¿Por qué los porcentajes de autores de la Macroencuesta (62,7, 23,1 y 12,0 %) no hay que leerlos como un reparto cerrado?|Porque se podía dar más de una respuesta|Porque se refieren solo al último año|Porque mezclan mujeres y hombres|Con respuesta múltiple, una misma mujer puede señalar a varios autores. Además, incluyen hechos de la infancia.",
      "Un equipo escucha: «¿Él? Imposible, es encantador». ¿Qué efecto tiene la imagen del desconocido en el entorno?|Aumenta las dudas sobre la víctima|Aumenta la vigilancia del agresor|Aumenta la petición de ayuda formal|Un autor simpático y conocido despierta incredulidad, aunque su trato con los demás no diga nada de lo ocurrido.",
      "¿Se puede aplicar a las víctimas masculinas el 98,6 % de autores hombres?|No, procede de mujeres agredidas|No, procede de estadísticas de condenas|Sí, porque el dato es de toda la población|Los hombres sufren agresiones de otros hombres y también de mujeres (Depraetere et al., 2020)."
    ],
    inc: [
      "Sobre la violación fuera de la pareja, según las mujeres de 16 o más años en España|Lo más habitual es un desconocido en la calle|El dato de familiares incluye hechos de la infancia|Una casa es el lugar más mencionado|El 12,0 % señala a un desconocido y el 16,3 % menciona calles, parques u otras zonas abiertas."
    ],
    seq: [],
    cls: [
      "Efectos de la imagen del desconocido|En la víctima: pensar que no fue una violación de verdad; tardar en pedir ayuda|En el entorno: dudar porque el autor es simpático; responder «¿Él? Imposible»|En la prevención: aconsejar solo evitar calles oscuras; olvidar las citas y las amistades"
    ] }
] },
{ n: 3, t: "Riesgo sin culpa", cap: 1, pir: "baja", mods: [
  { t: "Un mapa de cuatro niveles",
    tip: "Un factor de riesgo es una característica asociada a más probabilidad en un grupo. No es una causa, ni una predicción individual, ni una culpa. El modelo ecológico ordena los factores en individuo, relaciones, comunidad y sociedad. Los niveles se combinan: el contexto influye, pero no obliga ni exculpa a quien agrede.",
    v: [
      "Factor de riesgo=Rasgo asociado a más probabilidad en un grupo, sin ser causa ni culpa",
      "Modelo ecológico=Ordena los factores en individuo, relaciones, comunidad y sociedad",
      "Nivel individual=Actitudes, creencias y experiencias de quien agrede",
      "Nivel de las relaciones=Grupo cercano que puede frenar o empujar a la agresión",
      "Nivel de la comunidad=Barrio, campus, empresa o local de ocio, y cómo responden a las quejas",
      "Nivel de la sociedad=Normas que justifican la violencia, desigualdad e impunidad percibida",
      "Responsabilidad=Lo que se atribuye a quien decide agredir, a diferencia de la probabilidad",
      "Asociación=Dos cosas aparecen juntas, sin que ello demuestre que una produzca la otra"
    ],
    g: [
      "Un factor de riesgo describe la probabilidad en un ___, no en una persona concreta.|grupo|caso|episodio",
      "Unos amigos que celebran la insistencia actúan en el nivel de ___.|las relaciones|la comunidad|la sociedad",
      "Un protocolo de empresa que se cumple actúa en el nivel de ___.|la comunidad|la sociedad|las relaciones",
      "Una ley actúa en el nivel de ___.|la sociedad|la comunidad|las relaciones",
      "En Krahé et al. (2015), en los países con menos igualdad más hombres ___ haber agredido.|declaraban|negaban|recordaban"
    ],
    tf: [
      "La mayoría de las personas con un factor de riesgo ni agreden ni son agredidas.|V",
      "Si un factor se asocia de forma constante a la agresión, puede considerarse su causa.|F|La asociación no demuestra causalidad: que dos cosas aparezcan juntas no prueba que una produzca la otra.",
      "El modelo ecológico atribuye la agresión a la sociedad y resta peso a la decisión de quien agrede.|F|Los niveles se combinan. El contexto influye, pero no obliga ni exculpa.",
      "En el modelo ecológico, formar a testigos es una medida del nivel de las relaciones.|V"
    ],
    q: [
      "Tras varias quejas por acoso en unas fiestas, un ayuntamiento quiere aconsejar a las chicas que no vuelvan solas. ¿Qué aporta aplicar el modelo ecológico?|Repartir las medidas entre varios niveles|Identificar qué chicas corren más peligro|Reservar las medidas para los agresores|El mapa añade formación, puntos de atención y mensajes a quien acosa, en lugar de cargar la tarea en las víctimas.",
      "Un estudio halla más agresiones declaradas en países con menos igualdad. ¿Qué no permite concluir?|Cómo actuará un hombre concreto|Que hay una asociación entre países|Que el contexto social puede influir|Es una asociación entre países. No permite deducir la conducta de una persona concreta.",
      "Una empresa recibe quejas de acoso y no responde a ninguna. ¿En qué nivel del modelo ecológico está ese factor?|En la comunidad|En la sociedad|En el individuo|En la comunidad cuenta si las quejas se atienden, si hay normas claras y si alguien responde cuando se incumplen.",
      "¿Qué uso adecuado tiene hoy el concepto de factor de riesgo en este campo?|Ver qué condiciones pueden cambiarse|Revisar qué conducta tuvo la víctima|Señalar quién cometerá una agresión|Bien usado, permite preguntar qué condiciones facilitan que alguien agreda y cuáles se pueden modificar."
    ],
    inc: [
      "Sobre los factores de riesgo|Permiten predecir si una persona concreta agredirá|Se reparten desde el individuo hasta la sociedad|Se expresan como probabilidad dentro de un grupo|No son una predicción individual: la mayoría de quienes tienen un factor ni agrede ni es agredida."
    ],
    seq: [
      "Niveles del modelo ecológico, del centro hacia fuera|Individuo>Relaciones>Comunidad>Sociedad"
    ],
    cls: [
      "Nivel del modelo ecológico|Relaciones: amigos que ríen ante un no; formación de testigos|Comunidad: normas claras en un local; protocolo de una empresa; atención a las quejas|Sociedad: impunidad percibida; desigualdad entre mujeres y hombres; una ley"
    ] },
  { t: "Qué se sabe de quien agrede",
    tip: "No existe un perfil único que permita reconocer a quien agrede, y la mayoría no padece un trastorno mental que lo explique. Sí hay factores asociados, como la aceptación de la violencia (Tharp et al., 2013) o la masculinidad hostil y la sexualidad impersonal del modelo de confluencia de Malamuth. El alcohol se asocia a agredir, pero nunca exculpa.",
    v: [
      "Modelo de confluencia=Propuesta de Malamuth: dos vías que, si coinciden, elevan más el riesgo",
      "Masculinidad hostil=Desconfianza y hostilidad hacia las mujeres, unidas al deseo de dominarlas",
      "Sexualidad impersonal=Vivir el sexo sin implicación afectiva, como marcador o conquista",
      "Tharp et al. (2013)=Revisión de 191 estudios: 35 de 67 factores tenían un apoyo constante",
      "Zheng et al. (2026)=Metaanálisis: correlación pequeña (,19) entre sexualidad impersonal y agresión",
      "Abbey et al. (2014)=Relacionaron el alcohol del hombre con agredir, sin aclarar cómo se combina",
      "Doble vara de medir=El alcohol de él se usa como disculpa y el de ella, como reproche",
      "Perfil único de agresor=Idea sin respaldo de que quien agrede se reconoce por su aspecto o trato"
    ],
    g: [
      "Según Malamuth, cuando la masculinidad hostil y la sexualidad impersonal coinciden, el riesgo sube ___ con cada una por separado.|más que|igual que|menos que",
      "En el metaanálisis de Zheng et al. (2026), la relación entre sexualidad impersonal y agresión era ___.|pequeña|grande|nula",
      "Tharp et al. (2013) señalaron que la prevención solía olvidar la aceptación de ___.|la violencia|la denuncia|la diversidad",
      "Lo que define la agresión es prescindir del ___.|consentimiento|compromiso|autocontrol",
      "Muchos estudios sobre agresores usan muestras ___.|universitarias|hospitalarias|escolares"
    ],
    tf: [
      "La mayoría de quienes agreden padece un trastorno mental que explica la agresión.|F|La mayoría no tiene un trastorno que lo explique. Pensar en «enfermos» deja intacto el entorno.",
      "Creer en un perfil de agresor hace que se crea menos a la víctima cuando el señalado tiene buena fama.|V",
      "Según el modelo de confluencia, tener sexo sin compromiso convierte a una persona en agresora.|F|La correlación es pequeña y se refiere a grupos. Lo que define la agresión es prescindir del consentimiento.",
      "De las mujeres que agreden se sabe bastante menos que de los hombres que agreden a mujeres.|V"
    ],
    q: [
      "En una reunión, un compañero dice de un denunciado: «Es buen padre, no encaja». ¿Qué respuesta es más correcta?|No hay un perfil con el que encajar|Es un dato que apunta a su inocencia|Esa fachada es propia de un agresor|El dato no aclara nada en ningún sentido. La culpabilidad corresponde al juzgado, y el equipo atiende a la mujer.",
      "Un estudiante afirma: «Agredió porque había bebido». ¿Qué matiz es correcto?|El alcohol se asocia, pero no exculpa|El alcohol causa la agresión si es mucho|El alcohol no guarda relación con agredir|Abbey et al. (2014) hallaron asociación, pero pocos estudios aclaran cómo se combina con otros factores.",
      "¿Por qué hay que ser prudente con los estudios hechos con condenados?|Son una minoría de quienes agreden|Suelen exagerar los hechos cometidos|Están sobre todo en el ámbito universitario|La mayoría de los hechos no se denuncia, así que los condenados pueden no representar al conjunto.",
      "¿Qué combina la masculinidad hostil en el modelo de Malamuth?|Hostilidad y deseo de dominio|Consumo de alcohol e impulsividad|Sexo impersonal y desapego|La segunda vía del modelo, la sexualidad impersonal, consiste en vivir el sexo como marcador o conquista."
    ],
    inc: [
      "Sobre quienes agreden|Suelen reconocerse por su trato o por su profesión|Muchos estudios preguntan a los propios participantes|La buena fama del señalado resta crédito a la víctima|No existe un perfil único que permita identificarlos por su aspecto, su profesión o su trato."
    ],
    seq: [],
    cls: [
      "Vías del modelo de confluencia|Masculinidad hostil: desconfianza hacia las mujeres; deseo de dominarlas|Sexualidad impersonal: sexo sin implicación afectiva; sexo como marcador o conquista"
    ] },
  { t: "Volver a sufrir una agresión",
    tip: "La revictimización es sufrir una nueva agresión después de otra, por el mismo autor o por otro. No es lo mismo que la victimización secundaria, el daño causado por una mala respuesta. El abuso en la infancia es el predictor mejor documentado (Classen et al., 2005), pero riesgo no es destino: según Walker et al. (2019), más de la mitad no vuelve a ser agredida.",
    v: [
      "Revictimización=Sufrir una nueva agresión después de otra, por el mismo autor o por otro",
      "Victimización secundaria=Daño causado por una mala respuesta de profesionales, instituciones o entorno",
      "Classen et al. (2005)=Revisión de unos 90 estudios sobre quienes vuelven a ser agredidos",
      "Walker et al. (2019)=Estimaron que el 47,9 % de supervivientes de abuso infantil vuelve a sufrir violencia sexual",
      "Abuso en la infancia=Predictor mejor documentado de una nueva agresión",
      "Embotamiento=Síntoma que puede dificultar percibir un peligro o reaccionar ante él",
      "Elección del agresor=Hay quien busca a personas que ve solas o a las que cree que nadie creerá",
      "«Repetir el patrón»=Explicación dañina y sin respaldo que coloca la causa en la víctima"
    ],
    g: [
      "Según Walker et al. (2019), ___ de los supervivientes de abuso infantil no vuelve a ser agredida.|más de la mitad|una cuarta parte|casi la totalidad",
      "Los mecanismos propuestos para explicar la revictimización se apoyan sobre todo en ___.|asociaciones|experimentos|confesiones",
      "Consumir para afrontar el malestar puede aliviar a corto plazo y aumentar la ___.|vulnerabilidad|responsabilidad|percepción del riesgo",
      "Antes de hablar de seguridad conviene separar riesgo y ___.|responsabilidad|diagnóstico|revelación",
      "El daño que causa una mala respuesta institucional se llama victimización ___.|secundaria|repetida|primaria"
    ],
    tf: [
      "Un riesgo alto en el grupo no significa que una persona concreta vaya a sufrir otra agresión.|V",
      "La revictimización es el daño causado por profesionales que dudan de la víctima.|F|Eso es la victimización secundaria. La revictimización es sufrir una nueva agresión.",
      "La pobreza y la falta de alternativas se han propuesto como mecanismos de la revictimización.|V",
      "Tratar los síntomas y el consumo garantiza que la persona no vuelva a ser agredida.|F|Mejorarlos vale por sí mismo, pero no lo garantiza, porque la decisión es de quien agrede."
    ],
    q: [
      "Lucía, de 34 años, dice tras una agresión: «Ya me pasó de adolescente. Algo tendré yo». ¿Qué respuesta es más adecuada?|«Habla de dos personas que decidieron hacerte daño»|«A veces repetimos patrones sin darnos cuenta»|«Repasemos qué hiciste en cada ocasión»|Separa riesgo y responsabilidad. Después se le puede preguntar qué le ayudaría a sentirse más segura.",
      "Una mujer agredida declara y siente que un funcionario la culpa. Cuenta que «fue como revivirlo». ¿Qué concepto describe ese daño?|Victimización secundaria|Revictimización|Negación de la victimización|El daño viene de una mala respuesta institucional, no de una nueva agresión sexual.",
      "¿Cómo conviene preguntar por agresiones anteriores?|Con naturalidad y sin exigir detalles|Solo cuando la paciente lo mencione|Con detalle, para completar la cronología|Puede decirse: «Si ha habido otras, puedes contármelo cuando quieras».",
      "¿Qué se puede afirmar sobre por qué ocurre la revictimización?|Hay varios mecanismos posibles, sin respuesta cerrada|Los síntomas postraumáticos son la causa demostrada|El abuso infantil la vuelve prácticamente inevitable|Se proponen síntomas, consumo, pobreza y elección del agresor. Riesgo no es destino."
    ],
    inc: [
      "Sobre la revictimización|Muestra que la persona atrae la violencia|Puede cometerla el mismo autor u otro|El abuso infantil es su predictor mejor documentado|Esa idea es dañina y no tiene respaldo. En cada episodio hay alguien que decide agredir."
    ],
    seq: [],
    cls: [
      "¿Qué tipo de daño es?|Revictimización: nueva agresión de otro autor; nueva agresión del mismo autor|Victimización secundaria: profesional que culpa; institución que responde mal; entorno que duda de ella"
    ] },
  { t: "Alcohol, drogas y sumisión química",
    tip: "En la sumisión química, alguien administra una sustancia sin que la persona lo sepa. En la vulnerabilidad química, alguien se aprovecha de un consumo voluntario, y los estudios la encuentran más a menudo. En ninguna de las dos hay consentimiento, y la responsabilidad es de quien agrede. Un análisis de tóxicos negativo no descarta nada.",
    v: [
      "Sumisión química=Administrar una sustancia a alguien sin que lo sepa para anular su voluntad",
      "Vulnerabilidad química=Aprovechar que alguien no puede decidir tras un consumo voluntario",
      "Oportunismo=Otro nombre de la vulnerabilidad química",
      "Recalde-Esnoz et al. (2024)=Revisión en la que dominan el alcohol y los agresores conocidos",
      "Prego-Meleiro et al. (2024)=Encuesta española a 1.601 jóvenes sobre agresiones facilitadas por drogas en fiestas",
      "Testa y Livingston (2009)=Alcohol presente en al menos la mitad de los episodios universitarios",
      "Persona privada de sentido=En España, los actos sexuales con ella son agresión en todo caso (art. 178.2)",
      "Análisis de tóxicos negativo=Resultado que no descarta nada, porque la sustancia puede haberse eliminado"
    ],
    g: [
      "Los estudios apuntan a que la situación más frecuente es la ___ química.|vulnerabilidad|sumisión|dependencia",
      "En la revisión de Recalde-Esnoz et al. (2024) predominan los espacios ___.|privados|públicos|festivos",
      "En España, suministrar una sustancia para anular la voluntad de la víctima ___ la pena.|agrava|define|excluye",
      "Decirle a quien no recuerda lo que «seguramente pasó» puede ___ su recuerdo.|contaminar|recuperar|confirmar",
      "En la Macroencuesta 2024, el ___ de las mujeres de 16 o más años en España dijo haber sido violada bajo los efectos de alcohol o drogas.|1,0 %|5,9 %|2,8 %"
    ],
    tf: [
      "Si la persona bebió por decisión propia, la ley española no considera agresión lo que ocurra después.|F|La ley no exige que la sustancia la pusiera otro. Con la voluntad anulada, es agresión en todo caso.",
      "Una laguna larga o un estado que no cuadra con lo consumido basta para acudir pronto a un hospital.|V",
      "La mitad de las mujeres jóvenes encuestadas por Prego-Meleiro et al. (2024) había sido violada en fiestas.|F|La definición era amplia e incluía besos y tocamientos. La cifra no equivale a violaciones.",
      "El dato de Testa y Livingston (2009) describe un contexto, sin decir quién bebió ni convertir la bebida en causa.|V"
    ],
    q: [
      "Álvaro despierta en una casa ajena sin recordar la noche y repite: «Bebí un montón, es culpa mía». ¿Qué debe responder la enfermera?|«Beber no le da permiso a nadie»|«Mejor no pienses en ello ahora»|«Cuéntame por qué bebiste tanto»|Corrige la culpa sin interrogarle. Después le explica cada prueba y le pide permiso para cada una.",
      "Una persona bebe por su cuenta y un conocido se aprovecha de que no puede decidir. ¿Qué es?|Vulnerabilidad química, sin consentimiento|Sumisión química, al haber una sustancia|Una situación ambigua, por el consumo propio|El consumo fue voluntario, pero no hay capacidad de decidir. La responsabilidad es de quien se aprovecha.",
      "Una paciente sospecha sumisión química, pero el análisis de tóxicos sale negativo. ¿Qué se le debe decir?|Que el resultado no lo descarta|Que el resultado permite descartarlo|Que el resultado prueba consumo propio|La sustancia puede haberse eliminado antes de la prueba.",
      "¿Cómo conviene preguntar por el consumo tras una agresión?|Explicando que es para cuidarla|Anotándolo sin explicar el motivo|Evitándolo para que no se culpe|El consumo se pregunta por motivos de salud. Si no se dice en voz alta, la pregunta suena a acusación."
    ],
    inc: [
      "Sobre las agresiones con alcohol o drogas|Haber bebido reparte la responsabilidad de la agresión|La sumisión y la vulnerabilidad excluyen el consentimiento|Las preguntas sobre consumo se hacen por salud|El consumo puede quitar la capacidad de decidir y anula el consentimiento, no la responsabilidad de quien agrede."
    ],
    seq: [],
    cls: [
      "Sumisión o vulnerabilidad química|Sumisión química: otra persona administra la sustancia; la víctima no sabe que consume|Vulnerabilidad química: consumo voluntario; el agresor aprovecha un estado que no provocó; la más frecuente en los estudios"
    ] }
] },
{ n: 4, t: "Víctimas que se ven menos", cap: 1, pir: "baja", mods: [
  { t: "Cuando el agresor es la pareja",
    tip: "En España, más mujeres de 16 o más años refieren una violación por una pareja o expareja (5,9 %) que por otra persona (3,1 %), y la violencia sexual de la pareja suele repetirse. El «deber conyugal» no existe. Como quien agrede puede seguir en casa, la seguridad va antes que cualquier otra tarea, y la ayuda no exige que la persona se separe.",
    v: [
      "Violencia sexual en la pareja=Actos sexuales sin consentimiento por parte del cónyuge, novio o expareja",
      "«Deber conyugal»=Falsa obligación sexual en el matrimonio, que no sustituye al consentimiento",
      "77,8 %=Mujeres con violencia sexual de la pareja que la vivieron más de una vez, en España",
      "Bagwell-Gray et al. (2015)=Advirtieron de que los cuestionarios de pareja miden mal la parte sexual",
      "Kessler et al. (2017)=Encuestas de la OMS con 68.894 personas de 24 países",
      "Artículo 180.1.4.ª=En España, agrava la pena si la víctima es o fue pareja mujer del autor",
      "Valoración de la convivencia=Explorar hijos, amenazas, acceso al móvil y si el riesgo ha aumentado",
      "Hablar a solas=Primera regla de seguridad al preguntar, aunque el acompañante parezca atento"
    ],
    g: [
      "En España, que la víctima sea o haya sido la esposa del autor ___ la pena.|agrava|atenúa|no cambia",
      "Cuando el agresor es la pareja, lo primero que se atiende es la ___.|seguridad|denuncia|separación",
      "En Kessler et al. (2017), el grupo que reúne violencia sexual y de pareja acumulaba el 42,7 % de los años vividos con ___.|estrés postraumático|depresión mayor|dolor crónico",
      "En los trabajos de Estados Unidos revisados por Bagwell-Gray et al. (2015), la pareja comete cerca de ___ de las agresiones sexuales.|un tercio|la mitad|una décima parte",
      "Si la víctima es un hombre, en España puede aplicarse la agravante de prevalerse de la ___.|convivencia|nacionalidad|profesión"
    ],
    tf: [
      "Para poder ayudar a una mujer agredida por su pareja, primero tiene que separarse.|F|Se informa y se conecta con recursos sin exigir la separación. Lo que se atiende primero es la seguridad.",
      "Haber aceptado otras veces o convivir no sustituye al consentimiento.|V",
      "Una pareja atenta puede estar presente mientras se pregunta por la violencia sexual.|F|Se habla siempre a solas, nunca delante de la pareja, aunque parezca atenta.",
      "Muchas personas describen esta violencia con frases como «era más fácil no discutir».|V"
    ],
    q: [
      "Carmen consulta por insomnio. Al hablar de la noche dice que «los hombres son así» y que negarse «no sirve de nada». ¿Qué hace primero la psicóloga?|Preguntar si es seguro volver a casa|Explicarle que debe dejar a su marido|Citar al marido para oír su versión|La seguridad va primero. No se le impone un nombre ni una decisión sobre su matrimonio.",
      "En la Macroencuesta 2024 (mujeres de 16 o más años, España), ¿qué indica que el 77,8 % de quienes sufrieron violencia sexual de la pareja la vivieran más de una vez?|Que no suele ser un hecho aislado|Que la mayoría prefirió no separarse|Que la mayoría ya lo había denunciado|Suele repetirse y a menudo convive con control, insultos, amenazas o agresiones físicas.",
      "¿Qué pregunta detecta mejor la violencia sexual en la pareja?|«¿Sigue adelante cuando tú no quieres?»|«¿Cumple cada uno con su deber de pareja?»|«¿Tu marido te ha violado alguna vez?»|Pregunta por una conducta concreta. Muchas personas no llaman violación a lo que ocurre en su pareja.",
      "Al acordar el seguimiento con una mujer agredida por su pareja, ¿qué hay que pactar?|Un modo seguro de contactar|Una fecha para separarse|Una llamada a su marido|Quien agrede puede controlar el móvil o estar en casa. Se acuerdan hora y número que no la pongan en peligro."
    ],
    inc: [
      "Sobre la violencia sexual en la pareja|El matrimonio supone aceptar las relaciones sexuales|A menudo convive con control, insultos o amenazas|Es frecuente que la persona no la llame violación|El «deber conyugal» no existe. Estar casada o convivir no sustituye al consentimiento."
    ],
    seq: [
      "Atención cuando quien agrede puede seguir en casa|Hablar a solas>Preguntar por conductas>Valorar la convivencia y las amenazas>Acordar un contacto seguro>Informar y conectar con recursos"
    ],
    cls: [] },
  { t: "Hombres agredidos",
    tip: "La sociedad niega la victimización masculina, y por eso muchos hombres no se reconocen como víctimas ni piden ayuda (Depraetere et al., 2020). Las respuestas físicas pueden ser reflejas y no prueban deseo ni consentimiento. La rabia puede ocultar el miedo. En España les amparan el Código Penal y la sanidad, pero no el sistema específico de la LO 10/2022.",
    v: [
      "Negación social=Creencia de que un hombre no puede ser víctima, que frena la petición de ayuda",
      "Respuesta física refleja=Reacción involuntaria del cuerpo que no prueba deseo ni consentimiento",
      "Sable et al. (2006)=Estudiantes que veían el miedo a ser juzgado gay como barrera para los hombres",
      "Walker, Archer y Davies (2005)=Estudio con 40 hombres violados, todos con algún malestar",
      "Wilson (2018)=Agresión sexual en el ejército, con un 1,9 % de hombres y un 23,6 % de mujeres",
      "Rabia=Emoción que puede ocultar el miedo y hacer que se vea solo a un hombre irritable",
      "016=Teléfono pensado en España para mujeres y su entorno, según fuentes secundarias",
      "Recurso local=Servicio que hay que comprobar que atiende a hombres antes de derivar"
    ],
    g: [
      "En España, un hombre agredido puede acudir al ___, al hospital y a las Oficinas de Asistencia a las Víctimas.|112|016|010",
      "Según Depraetere et al. (2020), quien agrede a un hombre puede ser ___.|hombre o mujer|solo otro hombre|solo un desconocido",
      "Ante un hombre que se culpa por no haberse defendido, conviene explicar que muchas personas se quedan ___.|paralizadas|indiferentes|desorientadas",
      "Al preguntar a un hombre quién le agredió, hay que evitar suponer ___ del agresor.|el sexo|la edad|el motivo",
      "En Steele et al. (2024), con universitarios de 21 países, el 7,8 % de los hombres y el ___ de las mujeres habían sufrido una agresión.|17,5 %|23,6 %|1,9 %"
    ],
    tf: [
      "Una respuesta física durante la agresión demuestra que en parte la persona quería.|F|Puede ser refleja e involuntaria. No prueba deseo ni consentimiento, y explicarlo suele aliviar la vergüenza.",
      "En el estudio de Walker, Archer y Davies (2005), los 40 hombres refirieron algún malestar psicológico.|V",
      "Sufrir una agresión de otro hombre indica que la víctima es gay o bisexual.|F|No define la orientación de nadie. Y si es gay o bisexual, eso tampoco explica la agresión.",
      "En España, los hombres adultos no están cubiertos por el sistema específico de la LO 10/2022.|V"
    ],
    q: [
      "Rubén cuenta riéndose que una compañera de trabajo le agredió: «Suena ridículo, ¿no?». ¿Qué respuesta ayuda más?|«Es una agresión, y le puede pasar a un hombre»|«No le des más vueltas, eso ya ha pasado»|«Me sorprende, no es algo que se oiga mucho»|Valida lo que cuenta sin reírse ni mostrar sorpresa. También conviene explicar que hay respuestas físicas involuntarias.",
      "Un hombre acude por «problemas de genio» tras una agresión. ¿Qué debe tener presente el profesional?|Que la rabia puede ocultar el miedo|Que la rabia indica que ya lo superó|Que la rabia descarta una depresión|La rabia puede llevar a ver solo a un hombre irritable y no a una persona con miedo.",
      "¿Qué círculo describe la síntesis de Depraetere et al. (2020)?|Se niega que ocurra y por eso no piden ayuda|Piden ayuda pronto y por eso se les cree más|Se les atiende mejor y por eso denuncian más|La negación dificulta reconocerse como víctima. Al no pedir ayuda, siguen sin verse.",
      "Un hombre agredido llega a un centro de salud en España. ¿Qué derivación es más adecuada?|Comprobar un recurso que le atienda y llamar con él|Darle el folleto disponible, aunque sea para mujeres|Indicarle el sistema específico de la LO 10/2022|Hay que comprobar el recurso local. Las Oficinas de Asistencia a las Víctimas atienden a hombres y mujeres."
    ],
    inc: [
      "Sobre los hombres agredidos|A ellos la agresión les afecta menos que a ellas|La negación social dificulta que pidan ayuda|La respuesta física puede ser involuntaria|Los 40 hombres de Walker, Archer y Davies (2005) refirieron malestar, aunque la muestra no sirve para calcular frecuencias."
    ],
    seq: [],
    cls: [
      "Al atender a un hombre agredido|Ayuda: preguntar quién fue sin suponer el sexo; explicar las respuestas involuntarias; buscar un recurso que le atienda|Daña: preguntar cómo no pudo con él; dar por hecho que el agresor es hombre; dar un folleto solo para mujeres"
    ] },
  { t: "Personas LGTBIQ+",
    tip: "Los estudios apuntan a una frecuencia alta de violencia sexual en personas LGTBIQ+, con rangos muy amplios que dependen de la muestra y la definición (Rothman et al., 2011). La orientación y la identidad no son la causa, sino el contexto de rechazo y quien agrede. Contarlo puede obligar a revelar la identidad, y hacerlo sin permiso puede poner en peligro a la persona.",
    v: [
      "Rothman et al. (2011)=Revisión de 75 estudios de Estados Unidos con rangos muy amplios",
      "Edwards et al. (2023)=Revisión de 13 estudios sobre cómo se revela la agresión en este grupo",
      "Chemsex=Sexo con consumo de drogas para prolongarlo o intensificarlo",
      "Drückler et al. (2021)=Hallaron una asociación modesta entre chemsex y sexo no consentido en Ámsterdam",
      "Revelar la identidad ajena=Lo que no debe hacerse sin permiso, porque puede poner en peligro a la persona",
      "Nombre y pronombres=Lo que se pregunta al inicio y se respeta también al derivar",
      "Reacciones positivas=Respuestas a la revelación que ayudaban a quien la hacía, frente a las negativas",
      "Contexto de rechazo=Aislamiento, pérdida de apoyos o prejuicio que ayudan a entender el riesgo"
    ],
    g: [
      "En universitarios, Steele et al. (2024) situaron la prevalencia en el ___ de las personas trans y de género diverso.|18,1 %|7,8 %|54,0 %",
      "En el estudio de Ámsterdam, el chemsex se asociaba al sexo no consentido con una razón de probabilidades de ___.|1,46|4,61|0,46",
      "Los rangos tan amplios de Rothman et al. (2011) hablan sobre todo ___ de los estudios.|del método|del país|de la fecha",
      "En una comunidad pequeña, denunciar puede suponer ___ amigos y espacios compartidos.|perder|ganar|proteger",
      "Al atender a una persona LGTBIQ+, se pide solo la información ___ para atenderla.|necesaria|completa|detallada"
    ],
    tf: [
      "La mayor prevalencia en personas LGTBIQ+ se explica por su orientación o su identidad.|F|No se debe a la orientación ni a la identidad. Hay que mirar el rechazo, el aislamiento, el prejuicio y a quien agrede.",
      "Las preguntas sobre control y seguridad son igual de necesarias en parejas del mismo sexo.|V",
      "Participar en una sesión de chemsex equivale a consentir lo que ocurra en ella.|F|El consentimiento sigue siendo específico y reversible, también si la persona ha consumido.",
      "Para explicar lo ocurrido, a veces la persona tiene que revelar también su orientación o su identidad.|V"
    ],
    q: [
      "Álex, un hombre trans, llega a un centro de salud tras una agresión, y en la pantalla figura un nombre que no usa. ¿Qué conviene hacer primero?|Preguntarle cómo quiere que le llamen|Usar el nombre del registro por seguridad|Pedirle que explique su transición|Se usan su nombre y sus pronombres, también con el equipo. La identidad no es el tema de la consulta.",
      "Los padres de Álex no saben que es trans y están en la sala de espera. ¿Qué hace la médica?|Dejar claro que no lo sabrán por ella|Animarle a contarlo antes de seguir|Informarles por si necesita apoyo|Revelar la identidad de alguien sin su permiso puede ponerle en peligro.",
      "¿Cómo se interpreta bien la asociación hallada por Drückler et al. (2021)?|Es modesta y de un lugar concreto|Es una prueba de que el chemsex lo causa|Es aplicable a todos los hombres gais|La definición era amplia, y el estudio se hizo con hombres que tienen sexo con hombres en Ámsterdam.",
      "Una mujer lesbiana cuenta que su pareja la agredió, y una amiga responde «entre mujeres no pasa». ¿Qué hace la profesional?|Preguntar por el control y la seguridad|Tratarlo como una pelea entre iguales|Descartar que se trate de violencia sexual|La violencia puede venir de una pareja del mismo sexo, y hay que hacer las mismas preguntas de seguridad."
    ],
    inc: [
      "Sobre la violencia sexual en personas LGTBIQ+|Conviene citar la cifra más alta de los rangos|Las reacciones negativas al contarlo hacen daño|El temor a ser descubierto frena la revelación|Rangos tan amplios dependen del método. No conviene elegir el extremo más llamativo."
    ],
    seq: [],
    cls: [
      "Al atender a una persona LGTBIQ+|Gesto que ayuda: preguntar cómo quiere que se le llame; preguntar qué puede constar en el informe; comprobar los recursos antes|Error frecuente: suponer el sexo de la pareja; preguntar por curiosidad; hacer de la identidad el tema de la consulta"
    ] },
  { t: "Discapacidad, vejez, migración y trata",
    tip: "Estos grupos comparten un sistema de ayuda pensado para otra persona. Sirven en todos los casos hablar a solas, usar un intérprete profesional y comprobar que se ha entendido. Un cambio brusco en una persona mayor no prueba una agresión, pero obliga a averiguar y proteger. En España, las víctimas en situación irregular tienen los mismos derechos de la LO 10/2022.",
    v: [
      "Edadismo=Prejuicio por la edad, que lleva a no preguntar o a atribuir el relato a confusión",
      "Intérprete profesional=Persona ajena a la familia y al acompañante que traduce con confidencialidad",
      "Lectura fácil=Adaptación de textos y explicaciones para que se comprendan mejor",
      "Hughes et al. (2012)=Más riesgo de violencia en general en personas adultas con discapacidad",
      "Yon et al. (2019)=Abuso sexual en el último año en el 2,2 % de las mujeres mayores de la comunidad",
      "Ottisova et al. (2016)=Prevalencia alta de violencia y de problemas de salud mental en personas que sufrieron trata",
      "Artículo 36 (LO 10/2022)=En España, iguales derechos para las víctimas en situación irregular",
      "Entidad especializada=Con quien se contacta ante una posible trata, en vez de investigar por cuenta propia"
    ],
    g: [
      "Fileborn (2017) señala el papel del ___ en que no se pregunte a las mujeres mayores.|edadismo|racismo|clasismo",
      "Hughes et al. (2012) hallaron en personas adultas con discapacidad más riesgo de violencia ___.|en general|solo sexual|solo económica",
      "Un relato incompleto o cambiante en una posible víctima de trata no indica que mienta: puede deberse al ___.|miedo|desinterés|aburrimiento",
      "Según Araujo et al. (2019), la violencia sexual en personas refugiadas puede darse ___.|durante todo el trayecto|solo en el país de origen|solo al llegar al destino",
      "Para comprobar que ha entendido, se le pide que lo cuente con ___.|sus palabras|más detalle|un testigo"
    ],
    tf: [
      "En España, una víctima en situación irregular no puede acceder a los derechos de la LO 10/2022.|F|El artículo 36 le reconoce los mismos derechos. Conviene decírselo pronto, porque muchas temen pedir ayuda.",
      "Un cambio brusco en una persona con deterioro cognitivo no prueba una agresión, pero obliga a averiguar qué pasa.|V",
      "Ante una persona adulta con discapacidad, las opciones se explican a quien la acompaña.|F|La persona adulta con discapacidad también decide, y las opciones se le explican a ella.",
      "Depender de quien agrede es una de las barreras de las personas con discapacidad para contarlo.|V"
    ],
    q: [
      "Amina llega a urgencias con un hombre que responde por ella y se ofrece a traducir. ¿Qué hace el trabajador social?|Usa interpretación profesional y la ve a solas|Acepta la ayuda para no retrasar la atención|Le pide al acompañante que se identifique|El acompañante puede ser quien la controla. Una excusa neutra permite crear un espacio seguro.",
      "Una residente con deterioro cognitivo muestra un miedo repentino a un cuidador. ¿Qué es lo más prudente?|Averiguar qué ocurre y protegerla|Atribuirlo a su confusión y anotarlo|Dar por demostrada una agresión|El cambio no prueba nada, pero descartarlo por el diagnóstico la dejaría sin protección.",
      "Un equipo sospecha que una mujer es víctima de trata. ¿Qué debe evitar?|Confrontar a quien la acompaña|Atender su seguridad inmediata|Contactar con una entidad especializada|No se investiga por cuenta propia ni se confronta al acompañante. Se busca un espacio a solas y ayuda especializada.",
      "¿Por qué hay que informar pronto de sus derechos a una víctima migrante en situación irregular en España?|Porque muchas temen que pedir ayuda las perjudique|Porque sus derechos son menores que los de las demás|Porque sin papeles no pueden recibir atención|Tiene los mismos derechos de la LO 10/2022, pero el miedo a la expulsión puede frenar la petición de ayuda."
    ],
    inc: [
      "Sobre la atención a víctimas que se ven menos|Un familiar es el mejor intérprete, por la confianza|El miedo repentino a una persona obliga a averiguar|Se pregunta de quién depende para vivir o moverse|El intérprete debe ser profesional, nunca un familiar ni el acompañante, que puede ser quien agrede."
    ],
    seq: [],
    cls: [
      "Barrera y adaptación en la atención|Barrera frecuente: no ser creída; miedo a la expulsión; edadismo; depender de quien agrede|Adaptación: lectura fácil; intérprete profesional; más tiempo; hablar a solas"
    ] }
] }
);

// SAIMAP Psicología · Violencia sexual en la edad adulta · Unidades 05–08
window.COURSE.units.push(
{ n: 5, t: "Mitos, culpa y mirada social", cap: 2, pir: "baja", mods: [
  { t: "Qué es un mito sobre la violación",
    tip: "Un mito sobre la violación es una creencia falsa y prejuiciosa sobre la violación, las víctimas o los agresores. Cumple una función: negar la agresión, quitarle gravedad o trasladar la culpa, y por eso resiste bien a los datos. Se pueden agrupar en cuatro familias, y también hay versiones sutiles, que mide la escala AMMSA. El sexo de una persona no basta para saber si los acepta.",
    v: [
      "Mito sobre la violación=Creencia falsa y prejuiciosa que niega, minimiza o justifica la agresión sexual",
      "Martha Burt (1980)=Estudió quién aceptaba estas ideas y las relacionó con los estereotipos de rol sexual",
      "Escala de Illinois=Instrumento de Payne et al. (1999) que ayudó a ordenar los mitos por contenidos",
      "AMMSA=Escala que mide la aceptación de mitos modernos y sutiles sobre la agresión sexual",
      "Megías et al. (2011)=Validaron la versión española de la escala de mitos sutiles",
      "«Mintió»=Familia de mitos que pone en duda que la agresión ocurriera",
      "«Él no quería»=Familia de mitos que disculpa al agresor y habla de un impulso irresistible",
      "«No fue para tanto»=Familia de mitos que rebaja el daño, por ejemplo si no hubo golpes"
    ],
    g: [
      "Los mitos sobre la violación resisten bien a los datos porque cumplen una ___.|función|norma|condena",
      "La escala creada por Gerger et al. (2007) capta las formas ___ de los mitos.|sutiles|extremas|infantiles",
      "«Lo buscó» y «mintió» son mitos que apuntan a la ___.|víctima|policía|familia",
      "Burt (1980) asoció la aceptación de mitos a ver las relaciones entre hombres y mujeres como un ___.|enfrentamiento|intercambio|compromiso",
      "Decir que el agresor «no pudo controlarse» borra que hubo una conducta y un ___.|responsable|diagnóstico|antecedente"
    ],
    tf: [
      "Suarez y Gadalla (2010) hallaron que aceptar mitos se asociaba a otros prejuicios, como el racismo y el clasismo.|V",
      "Los mitos sobre la violación son simples errores de información que se corrigen al dar los datos.|F|Cumplen una función: negar, quitar gravedad o trasladar la culpa. Por eso resisten bien a los datos.",
      "Todos los estudios coinciden en que los hombres aceptan más los mitos que las mujeres.|F|Suarez y Gadalla (2010) lo hallaron, pero Süssenbach y Bohner (2011) no encontraron diferencias por género.",
      "«Ahora por cualquier cosa te denuncian» es un ejemplo de versión sutil de un mito.|V"
    ],
    q: [
      "Un paciente agredido por un compañero de piso dice: «A lo mejor exagero, no me pegó». ¿Qué respuesta retira el mito sin hacerle sentir ignorante?|«Sin golpes también cuenta. ¿Cómo estás tú?»|«Eso que dices es un mito, te explico las cuatro familias»|«Mejor no pensemos ahora en si hubo golpes o no»|Se corrige la idea en una frase y se vuelve a la persona, sin discutir ni dar una clase sobre mitos.",
      "¿A qué familia pertenece decir que la agresión fue un impulso que el autor no pudo frenar?|«Él no quería»|«Lo buscó»|«No fue para tanto»|Presentar la agresión como impulso irresistible disculpa a quien agrede y borra su responsabilidad.",
      "¿Qué hallaron Süssenbach y Bohner (2011) con 5.397 participantes alemanes?|Relación con creencias intolerantes|Mayor aceptación en los hombres|Ninguna relación con otras actitudes|No hallaron diferencias por género, pero sí relación con creencias intolerantes. El sexo no basta para saber qué piensa alguien.",
      "¿Qué dato responde mejor a «no fue para tanto, no hubo golpes»?|Las agresiones por coacción no muestran menor asociación con el malestar|Las agresiones por coacción son mucho menos frecuentes que las demás|Las agresiones sin golpes solo afectan a quien ya tenía problemas previos|En Dworkin et al. (2017), incluir las agresiones por coacción o incapacitación no reducía la asociación con los problemas psicológicos."
    ],
    inc: [
      "Sobre los mitos acerca de la violación|Las denuncias falsas confirmadas no existen|Ni la ropa ni el alcohol expresan consentimiento|Algunos mitos trasladan la culpa a la víctima|Las denuncias falsas confirmadas existen y son una minoría. Negarlo tampoco se ajusta a los datos."
    ],
    seq: [],
    cls: [
      "Familia de mitos|Apunta a la víctima: «mintió»; «lo buscó»; «se lo inventa»|Disculpa al agresor: «él no quería»; «fue un impulso irresistible»|Rebaja el daño: «no fue para tanto»; «no hubo golpes»"
    ] },
  { t: "Por qué se culpa a la víctima",
    tip: "Culpar a la víctima es a menudo una forma de protegerse del miedo. La creencia en un mundo justo habla de merecer, la atribución defensiva de ponerse a salvo y el sesgo retrospectivo de creer que se veía venir. Además, se cree más a quien muestra angustia, aunque la emoción visible no es una señal válida de veracidad. No hay una forma correcta de comportarse tras una agresión.",
    v: [
      "Creencia en un mundo justo=Idea de que cada persona recibe lo que merece",
      "Atribución defensiva=Buscar un error en la víctima para sentir que a uno no le pasaría",
      "Sesgo retrospectivo=Ver como previsible un hecho una vez que se conoce el final",
      "Efecto de víctima emocional=Tendencia a creer más a quien muestra angustia al relatar lo ocurrido",
      "Lerner=Autor asociado a la idea de que las desgracias parecen tener un motivo",
      "Nitschke et al. (2019)=Metaanálisis de 20 estudios experimentales sobre angustia visible y credibilidad",
      "Registro descriptivo=Anotar lo que la persona dice y hace, no la impresión que causa",
      "Revisión en equipo=Medida útil para los casos que han despertado dudas o irritación"
    ],
    g: [
      "«Algo haría para acabar así» refleja la creencia en un mundo ___.|justo|hostil|previsible",
      "«Se veía venir» es un ejemplo de sesgo ___.|retrospectivo|confirmatorio|defensivo",
      "Mostrar angustia aumenta la ___ que otros atribuyen al relato, aunque no prueba que sea cierto.|credibilidad|complejidad|antigüedad",
      "En Nitschke et al. (2019), el efecto de la angustia sobre la credibilidad fue de pequeño a ___.|moderado|nulo|muy grande",
      "En lugar de «¿por qué no se fue?», conviene preguntar «¿qué pasó ___?».|después|realmente|exactamente"
    ],
    tf: [
      "El sesgo retrospectivo puede dirigirse contra una misma, como en «tenía que haberlo visto».|V",
      "El efecto de la víctima emocional aparece en el público, pero no en los profesionales de la justicia.|F|Nitschke et al. (2019) lo encontraron también en profesionales de la justicia.",
      "Escribir un mensaje al agresor al día siguiente es compatible con haber sufrido la agresión.|V",
      "«Yo nunca habría vuelto a casa con él» expresa sobre todo un sesgo retrospectivo.|F|Es atribución defensiva: busca una diferencia que ponga a salvo a quien habla."
    ],
    q: [
      "Un residente dice que una paciente «no parece una víctima» porque ha venido maquillada y bromea. ¿Qué debería hacer la supervisora?|Pedirle que separe el dato de la conclusión|Pedirle que anote «poco afectada» en la historia|Pedirle que contraste el relato con la familia|El dato es que ha venido arreglada y ha bromeado. De ahí no se sigue nada sobre lo ocurrido.",
      "Un compañero comenta: «A mí no me habría pasado, yo no quedo con desconocidos». ¿Qué proceso muestra?|Atribución defensiva|Creencia en un mundo justo|Efecto de la víctima emocional|Busca un error que él no cometería para sentirse a salvo. El mundo justo hablaría de merecer.",
      "Una mujer relata su agresión con voz plana. ¿Qué se puede concluir de ese tono?|Nada sobre la veracidad de lo que cuenta|Que el malestar por lo ocurrido es leve|Que el relato necesita más comprobaciones|Puede estar agotada, aturdida, contenida o haberlo contado ya varias veces. El tono no prueba ni desmiente.",
      "¿Qué anotación clínica es más adecuada?|«Habla despacio y mira al suelo»|«Se muestra poco afectada por los hechos»|«Da una impresión poco convincente»|Se registra lo que la persona dice y hace, no la impresión que causa en quien escucha."
    ],
    inc: [
      "Sobre los sesgos del profesional|Basta con proponerse ser objetivo para evitarlos|Ayuda pensar si se diría lo mismo a la víctima de un robo|Conviene no preguntar lo que no hace falta saber|El propósito de ser objetivo no basta. Sirven medidas concretas, como cambiar las preguntas o revisar casos en equipo."
    ],
    seq: [],
    cls: [
      "Proceso que hay detrás de la frase|Mundo justo: «algo haría»; «cada cual recoge lo que siembra»|Atribución defensiva: «yo no habría ido»; «a mí eso no me pasa»|Sesgo retrospectivo: «se veía venir»; «las señales estaban claras»"
    ] },
  { t: "Reacciones que ayudan y reacciones que dañan",
    tip: "Ullman y su equipo agrupan las reacciones sociales en positivas y negativas. Las negativas se asocian a más síntomas, sobre todo controlar, distraer y tratar distinto. Recibir reacciones positivas no resultó claramente protector, pero percibirlas como positivas se asocia a menos síntomas, con menos fuerza. Son correlaciones, y la conclusión prudente es: primero, no dañar.",
    v: [
      "Reacciones sociales=Respuestas del entorno cuando alguien cuenta una agresión",
      "Sarah Ullman=Investigadora que estudia cómo responde el entorno y distingue respuestas positivas y negativas",
      "Reacciones positivas=Creer, dar apoyo emocional y ofrecer ayuda práctica",
      "Controlar=Tomar decisiones por la persona agredida, como llamar a la policía sin consultarla",
      "Distraer=Proponer no pensar más en ello, lo que puede transmitir que el tema incomoda",
      "Tratar distinto=Cambiar el trato, a veces con un cuidado excesivo o dejando de invitarla",
      "Apoyo percibido=Lo que la persona vive como ayuda, asociado a menos síntomas de forma modesta",
      "Primero, no dañar=Conclusión práctica y prudente de los estudios sobre las respuestas del entorno"
    ],
    g: [
      "Dworkin, Brill y Ullman (2019) reunieron ___ estudios sobre contar una violencia interpersonal.|51|20|107",
      "Entre las reacciones negativas más asociadas a síntomas destacan controlar, distraer y tratar ___.|distinto|igual|con calma",
      "Los resultados sobre reacciones sociales son ___, así que no prueban causa.|correlaciones|experimentos|predicciones",
      "La conclusión práctica de estos estudios es: primero, no ___.|dañar|preguntar|callar",
      "Seguir tratando igual a la persona le recuerda que sigue siendo quien ___.|era|sufre|denuncia"
    ],
    tf: [
      "Un mismo gesto, como un abrazo, puede consolar a una persona e invadir a otra.|V",
      "Recibir reacciones positivas demostró ser un protector claro frente a los síntomas.|F|Recibirlas no resultó claramente protector. Percibirlas como positivas sí se asoció a menos síntomas, con poca fuerza.",
      "Una reacción nacida de una buena intención no puede resultar dañina.|F|La buena intención no protege del error: llamar a la policía sin consultar le quita una decisión.",
      "Es posible que quien está peor reciba peores respuestas o las recuerde más.|V"
    ],
    q: [
      "Un hombre de 26 años cuenta a su hermana que otro hombre le agredió y le pide que no lo diga a sus padres. ¿Qué respuesta ayuda más?|Aceptarlo y preguntarle qué necesita|Avisar a los padres para que le apoyen|Preguntarle por qué fue a aquella casa|Creer, preguntar qué necesita y respetar su decisión apoya. Avisar sin permiso controla, y ese porqué suena a reproche.",
      "Un padre llama a la policía sin consultar a su hija adulta, que acaba de contarle una agresión. ¿Qué reacción negativa muestra?|Controlar sus decisiones|Quitar importancia|Pensar en uno mismo|Quiere cuidarla, pero le quita una decisión. Controlar es de las reacciones más asociadas a síntomas.",
      "Una paciente responde «no lo sé» cuando su amiga le pregunta qué necesita. ¿Qué conviene hacer?|Ofrecer algo concreto y fácil de rechazar|Insistir hasta que diga lo que quiere|Decidir por ella mientras esté afectada|Por ejemplo: «¿Te acompaño a casa o prefieres quedarte un rato aquí?». Ofrece ayuda sin imponerla.",
      "¿Qué dificultad añadida señala la revisión de Edwards et al. (2023) para las personas LGTBIQ+?|Contarlo puede obligar a revelar su orientación o identidad|Sus allegados reaccionan siempre peor que en otros grupos|Los servicios exigen una denuncia previa para atenderlas|El temor a tener que revelar también la orientación o la identidad puede pesar en la decisión de contarlo."
    ],
    inc: [
      "Sobre las reacciones sociales|Culpar a la víctima causa el TEPT, según los metaanálisis|Las reacciones negativas se asocian a más síntomas|Percibir apoyo se asocia a menos síntomas|Los datos son correlaciones y no demuestran que una mala respuesta cause los síntomas."
    ],
    seq: [],
    cls: [
      "Tipo de reacción ante una revelación|Suele ayudar: creer; acompañar si lo pide; preguntar qué necesita|Suele dañar: decidir por ella; cambiar de tema; dejar de invitarla «por si acaso»"
    ] },
  { t: "Noticias, redes y miedo colectivo",
    tip: "Una buena noticia nombra la acción y a su autor en activa, evita el morbo, no justifica, no identifica a la persona agredida y añade recursos. En España está prohibido en todo caso difundir la identidad de las víctimas de violencia sexual. El miedo es un coste comunitario: también cambian sus recorridos muchas mujeres que no han sufrido violencia sexual fuera de la pareja.",
    v: [
      "Voz activa=Forma de titular que nombra la acción y a su autor",
      "Morbo=Detalles que no aportan nada y que una buena información evita",
      "Artículo 681.3 LECrim=Norma que en España prohíbe difundir la identidad de estas víctimas",
      "#MeToo=Movimiento de 2017 que dio visibilidad a experiencias que muchas creían únicas",
      "Bhuptani et al. (2025)=Trabajaron con un cuestionario de reacciones negativas recibidas en línea",
      "Cultura de la violación=Concepto sociológico sobre normas, bromas y silencios que toleran esta violencia",
      "Coste comunitario del miedo=Libertad que pierden también las mujeres que no han sido agredidas",
      "Comparación transversal=Compara grupos en un momento y no demuestra que la diferencia se deba a la agresión"
    ],
    g: [
      "En la Macroencuesta 2024 (mujeres de 16 o más años), evitó quedarse a solas con un conocido el ___ de las violadas fuera de la pareja.|28,1 %|5,0 %|59,8 %",
      "La información responsable no convierte al autor en «ángel» ni en «___».|monstruo|hombre|acusado",
      "En la Macroencuesta 2024, evitó calles o zonas el ___ de las mujeres de 16 o más años sin violencia sexual fuera de la pareja.|26,3 %|59,8 %|5,0 %",
      "La «cultura de la violación» es un concepto ___ útil, no una variable única.|sociológico|diagnóstico|jurídico",
      "Una prevención que solo diga «ten cuidado» puede aumentar el miedo sin tocar la ___.|causa|noticia|norma"
    ],
    tf: [
      "En España, según la normativa comprobada en diciembre de 2026, está prohibido difundir datos que identifiquen a una víctima de violencia sexual.|V",
      "La Macroencuesta 2024 demuestra que evitar calles se debe por completo a haber sufrido una agresión.|F|Es una comparación transversal de mujeres de 16 o más años: no demuestra que toda la diferencia se deba a la agresión.",
      "Publicar la historia en redes equivale a contársela a alguien de confianza.|F|No es lo mismo: en línea también se reciben reacciones negativas.",
      "Si hay un proceso judicial, conviene consultar con la abogada antes de publicar la propia historia.|V"
    ],
    q: [
      "Una paciente quiere contar su agresión en redes sociales. ¿Qué hace el profesional?|Pensar con ella qué espera y qué hará si hay ataques|Animarla a publicarlo, porque ayuda a otras personas|Pedirle que no lo publique hasta que se encuentre mejor|No toca animarla ni frenarla, sino ayudarla a valorar qué espera, quién lo leerá y qué prefiere guardar.",
      "Un periodista pregunta a una psicóloga «qué pueden hacer las chicas para evitarlo» en las fiestas. ¿Qué respuesta es más adecuada?|Hablar de lo que pueden hacer la organización y los testigos|Dar consejos de autoprotección para volver a casa seguras|Comentar qué falló en el caso concreto de esa noche|Desplaza el foco de las víctimas potenciales a quienes organizan o ven algo raro, y evita comentar un caso que no conoce.",
      "¿Qué titular cumple mejor los criterios de una buena información?|«Un hombre agrede a una mujer. Dónde pedir ayuda»|«Una joven que había bebido aparece agredida»|«Un vecino ejemplar, acusado tras una mala noche»|Usa la voz activa, no justifica y ofrece recursos. Los otros introducen el alcohol o disculpan al autor.",
      "¿Por qué se habla del miedo como coste comunitario?|Porque también limita a mujeres no agredidas|Porque solo aparece en barrios con más delitos|Porque aumenta el gasto en atención psicológica|En la Macroencuesta 2024, más de una de cada cuatro mujeres de 16 o más años no agredidas fuera de la pareja evitó calles o zonas."
    ],
    inc: [
      "Sobre cómo informar de la violencia sexual|Mencionar la ropa ayuda a explicar los hechos|Conviene añadir recursos de ayuda|Hay que evitar datos que identifiquen a la víctima|La ropa, la hora o el alcohol no son explicaciones, y mencionarlos justifica la agresión."
    ],
    seq: [],
    cls: [
      "Criterios para informar|Buena práctica: nombrar al autor en activa; añadir recursos de ayuda; proteger la identidad|Mala práctica: destacar la ropa; dar detalles morbosos; llamar «monstruo» al autor"
    ] }
] },
{ n: 6, t: "Contarlo, callarlo y quienes están cerca", cap: 2, pir: "baja", mods: [
  { t: "Ponerle nombre",
    tip: "Se habla de violación no reconocida cuando los hechos encajan en la definición, pero quien los vivió no usa esa palabra. Es muy frecuente, aunque la cifra varía mucho según a quién se pregunta. Por eso se pregunta por conductas y no por etiquetas, y se informa sin imponer un nombre. No está resuelto si reconocerlo como violación ayuda a estar mejor.",
    v: [
      "Violación no reconocida=Hechos que encajan en la definición, pero que la persona no llama así",
      "Pregunta por conductas=Se interesa por lo ocurrido sin exigir el uso de una etiqueta",
      "Wilson y Miller (2016)=Reunieron 28 estudios en los que el 60,4 % de las mujeres no usaba la palabra",
      "Littleton et al. (2018)=Hallaron solo un 17,1 % sin reconocer entre 104 mujeres de bajos ingresos",
      "Guion de película=Expectativa de un desconocido, violencia y resistencia",
      "Efecto del vínculo=Usar la palabra obliga a pensar de otro modo en una pareja o un amigo",
      "Función de protección=Decir «una mala noche» permite seguir funcionando un tiempo",
      "«Negación»=Término que conviene evitar aquí porque suena a defecto de la persona"
    ],
    g: [
      "En el metaanálisis de Wilson y Miller (2016), el ___ de las mujeres no llamaba violación a lo ocurrido.|60,4 %|17,1 %|37,9 %",
      "En una evaluación se pregunta por conductas, no por ___.|etiquetas|recuerdos|emociones",
      "En Littleton et al. (2018) no hubo diferencias en ___ entre quienes usaban la palabra y quienes no.|depresión|ingresos|edad",
      "En España, un acto sexual sin ___ es delito.|consentimiento|resistencia|denuncia",
      "Si la persona empieza a usar la palabra «agresión», el profesional puede ___ también.|usarla|evitarla|corregirla"
    ],
    tf: [
      "Si hubo alcohol o lagunas, la persona puede dudar de que lo ocurrido «cuente».|V",
      "Llamar violación a lo ocurrido es un paso obligado para mejorar.|F|No debe presentarse así. Si reconocerlo ayuda a estar mejor sigue en debate.",
      "No imponer la palabra implica callar que los hechos pueden ser delito.|F|Si pregunta, merece una respuesta honrada: en España lo es sin consentimiento, y un servicio jurídico puede orientarla.",
      "La proporción de mujeres que no reconoce la violación cambia mucho de un estudio a otro.|V"
    ],
    q: [
      "Un hombre de 41 años cuenta que un superior le hizo «algo que no quería», pero añade que no fue una agresión porque es «un tío grande». ¿Qué respuesta es mejor?|«No querías y ocurrió. Eso es importante»|«Lo que cuentas es una agresión, acéptalo»|«Entonces quizá no fue algo tan grave»|Reconoce lo ocurrido sin imponer la palabra ni quitarle importancia. Más adelante él puede elegir su propio nombre.",
      "Un metaanálisis halla un 60,4 % de violación no reconocida y un estudio posterior, un 17,1 %. ¿Qué explica mejor la diferencia?|A quién se preguntó en cada caso|Cuánto ha bajado con los años|Cuál de los dos contiene un error|El estudio posterior se hizo con 104 mujeres de bajos ingresos. La cifra depende mucho de la muestra.",
      "Una paciente pregunta si lo que vivió es delito en España. ¿Qué hace la psicóloga?|Responde con honradez y ofrece orientación jurídica|Evita contestar para no imponerle una etiqueta|Le aconseja denunciar antes de seguir hablando|No imponer una palabra no significa ocultar información. Un servicio jurídico puede orientarla sin compromiso.",
      "¿Por qué alguien agredido por un amigo puede no llamarlo violación?|Porque no encaja con el guion que esperaba|Porque los hechos no encajan en la definición|Porque el recuerdo es siempre incompleto|Se espera un desconocido, violencia y resistencia. Si fue un amigo y se quedó quieta, la escena no encaja."
    ],
    inc: [
      "Sobre la violación no reconocida|Suele indicar que lo ocurrido no fue grave|Varias razones pueden sumarse en una misma persona|También puede darse en hombres|No usar la palabra no mide la gravedad. No hace falta ponerle nombre para recibir ayuda."
    ],
    seq: [],
    cls: [
      "Forma de preguntar|Por conductas: «¿hizo algo que tú no querías?»; «¿ocurrió algo sin que pudieras decidir?»|Por etiquetas: «¿te violaron?»; «¿has sido víctima de un delito sexual?»"
    ] },
  { t: "Las razones del silencio",
    tip: "Contarlo a alguien cercano y denunciar son dos decisiones distintas: muchas personas callan ante la policía y no ante una amiga. Entre los motivos para no denunciar están haber sido menor, la vergüenza y el temor a no ser creída. A veces el silencio llega después de una mala respuesta. La demora no resta credibilidad, aunque algunos cuidados y pruebas dependen del tiempo.",
    v: [
      "Revelación=Contar la agresión a alguien cercano o a un profesional, sin que equivalga a denunciar",
      "Rutas al silencio=Motivos para dejar de contarlo tras recibir malas respuestas",
      "Courtney Ahrens (2006)=Entrevistó a ocho supervivientes que habían hablado y después callaron",
      "Sable et al. (2006)=Preguntaron a estudiantes universitarios por las barreras para denunciar",
      "Bicanic et al. (2015)=Estudio de 323 chicas y mujeres jóvenes sobre cuánto tardaron en contarlo",
      "«Era menor»=Motivo más citado para no denunciar una violación fuera de la pareja (Macroencuesta 2024)",
      "Demora=Tardar en contarlo, algo que depende del vínculo, la edad y el miedo",
      "Límites de confidencialidad=Qué se guardará y qué no, algo que conviene explicar al principio"
    ],
    g: [
      "Según la Macroencuesta 2024, hubo denuncia en el ___ de las mujeres de 16 o más años violadas fuera de la pareja.|9,9 %|64,6 %|37,6 %",
      "Ahrens (2006) describió ___ rutas al silencio.|tres|cinco|ocho",
      "En Bicanic et al. (2015), el ___ lo había contado en la primera semana.|59 %|21 %|10 %",
      "La demora en contarlo no resta ___, aunque algunas pruebas dependan del tiempo.|credibilidad|vergüenza|información",
      "En Sable et al. (2006), los estudiantes señalaron para los hombres el temor a ser juzgados como ___.|homosexuales|agresores|mentirosos"
    ],
    tf: [
      "En Bicanic et al. (2015), quienes tardaron más en contarlo estaban peor psicológicamente.|F|No estaban peor, aunque usaron menos los servicios médicos y la policía.",
      "El silencio puede aparecer después de haberlo contado, no solo antes.|V",
      "En la Macroencuesta 2024, la mayoría de las mujeres de 16 o más años con violencia sexual fuera de la pareja se lo había contado a alguien cercano.|V",
      "Los motivos de la Macroencuesta 2024 para no denunciar se refieren solo a violaciones sufridas en la edad adulta.|F|Incluyen violaciones a cualquier edad, también en la infancia. Por eso «era menor» encabeza la lista."
    ],
    q: [
      "Una paciente de 52 años menciona al final de la sesión que un compañero la agredió hace seis años y se disculpa por no haberlo dicho. ¿Qué respuesta es mejor?|«Lo has dicho cuando has podido»|«¿Por qué has tardado tanto en contarlo?»|«Habría ayudado saberlo desde el principio»|Acoge sin reproche. Después se le ofrece retomarlo cuando quiera y se comprueba si hoy corre algún riesgo.",
      "Una joven cuenta su agresión a un profesional que responde con frialdad y decide no volver a hablar de ello. ¿Qué ruta de Ahrens ilustra?|Dudar de que sirva contarlo|Sentirse más culpable|Dudar de que «cuente»|En Ahrens (2006), la respuesta de profesionales llevaba a pensar que hablar no servía, y la de amigos y familia, a la culpa.",
      "¿Quiénes tardaban más en contarlo en el estudio de Bicanic et al. (2015)?|Quienes conocían de cerca al agresor|Quienes tenían entre 18 y 25 años|Quienes presentaban más síntomas|También tardaban más las chicas de 12 a 17 años. No se halló un peor estado psicológico en quienes tardaron.",
      "¿Cómo conviene hablar del coste de la demora?|Como información, porque hay cuidados con plazo|Como advertencia, para que no vuelva a esperar|Como explicación de por qué el caso será débil|Algunos cuidados y pruebas dependen del tiempo, pero se explica como información y nunca como reproche."
    ],
    inc: [
      "Sobre contarlo y denunciar|Quien no denuncia tampoco suele contarlo a nadie|Son dos decisiones distintas|No denunciar no indica que no ocurriera|Mucha gente calla ante la policía y no ante una amiga, como muestran los datos de la Macroencuesta 2024."
    ],
    seq: [],
    cls: [] },
  { t: "Familia, pareja y amistades",
    tip: "La mayoría de las confidencias llegan a personas cercanas, que son a la vez apoyo y personas afectadas. Ayuda creer, preguntar qué necesita, respetar lo que decida, ofrecer algo concreto y cuidarse. La persona agredida decide si alguien viene a sesión y qué se cuenta, y se le pregunta a solas. Los allegados necesitan un espacio propio.",
    v: [
      "Allegados=Familiares, parejas y amistades que apoyan y también pueden necesitar ayuda",
      "Banyard et al. (2010)=Encuesta a 1.241 estudiantes de EE. UU. sobre confidencias recibidas de amistades",
      "Christiansen, Bak y Elklit (2012)=Estudiaron a 107 familiares, parejas y amigos de víctimas de violación",
      "Fava et al. (2025)=Revisión sobre los efectos de la agresión en la pareja, su intimidad y su comunicación",
      "Buena comunicación=Factor protector en la pareja, junto con el apoyo",
      "Querer venganza=Error que obliga a la persona agredida a calmar a otro y puede ponerla en peligro",
      "Interrogar=Pedir detalles, lo que alivia la angustia de quien pregunta",
      "Espacio propio=Lugar donde un allegado expresa rabia o miedo sin cargarlos a la persona agredida"
    ],
    g: [
      "En Banyard et al. (2010), 1 de cada ___ chicas había recibido la confidencia de una amistad.|3|5|10",
      "Cerca de una ___ parte de los allegados estudiados por Christiansen et al. (2012) presentaba un TEPT estimado.|cuarta|décima|tercera",
      "La decisión de invitar a un allegado a la sesión es de la persona ___.|agredida|allegada|terapeuta",
      "Si hay peligro inmediato, lo primero es la ___.|seguridad|denuncia|confidencia",
      "Hablar de la intimidad fuera de los momentos íntimos quita ___.|presión|deseo|importancia"
    ],
    tf: [
      "Si los intereses de la persona agredida y de su allegado pueden chocar, conviene que a este lo atienda otro profesional.|V",
      "La pregunta sobre si alguien puede entrar en la sesión se hace delante de esa persona, por transparencia.|F|Se hace a solas, porque quien acompaña puede ser el agresor o alguien cercano a él.",
      "Según Christiansen et al. (2012), uno de cada cuatro allegados de cualquier víctima desarrolla un TEPT.|F|Fue un TEPT estimado en una muestra pequeña de 107 personas, que no permite generalizar la cifra.",
      "Decidir por la persona agredida, aunque sea con cariño, repite la pérdida de control.|V"
    ],
    q: [
      "Una mujer acude con su esposa, que habla por las dos y pide saber «qué pasó exactamente». ¿Qué hace primero el psicólogo?|Hablar a solas con la persona agredida|Pedir a la esposa que espere fuera siempre|Animar a contarlo para crear confianza|Se le pregunta a solas cómo quiere usar la hora. Ella decide si su esposa está y qué se cuenta.",
      "Un hermano repite: «Voy a buscar a quien te lo hizo». ¿Qué problema tiene esta reacción?|Obliga a la persona agredida a calmarlo|Muestra que no cree lo que ha contado|Resta importancia a lo que ha ocurrido|Querer venganza carga a la persona agredida con la rabia ajena y puede ponerla en peligro.",
      "La pareja de una mujer agredida nota cambios en el deseo. ¿Qué mensaje es más adecuado?|Es una respuesta conocida y no obliga a nadie|Es una señal de que la relación ya no funciona|Es algo que se resuelve si retoman la intimidad|Las dos ideas van juntas: es un cambio conocido y no obliga a nadie. Hablarlo en otro momento quita presión.",
      "¿Qué error consiste en pedir detalles para calmar la propia angustia?|Interrogar|Querer venganza|Decidir por ella|Pedir detalles alivia a quien pregunta, no a quien responde."
    ],
    inc: [
      "Sobre los allegados|Lo mejor es que apoyen sin contar cómo están ellos|A menudo quieren saber cómo ayudar|«¿Por qué no te fuiste?» suena a reproche|También están afectados y necesitan un espacio propio donde expresar rabia, miedo o dudas."
    ],
    seq: [
      "Cinco pasos para apoyar a una persona agredida|Creer>Preguntar qué necesita>Respetar lo que decida>Ofrecer algo concreto>Cuidarse"
    ],
    cls: [
      "Conducta de un allegado|Ayuda: creer lo que cuenta; respetar su decisión; ofrecer algo concreto|Daña: denunciar sin su permiso; pedir detalles; hablar de venganza"
    ] },
  { t: "Cuando la institución hace daño",
    tip: "La victimización secundaria es el daño que añaden las respuestas de personas y servicios, y no hace falta mala voluntad para causarla. La traición institucional aparece cuando falla o encubre la institución de la que la persona depende. No hay que confundirlas con la revictimización, que es sufrir una nueva agresión. Hay indicios alentadores de que el acompañamiento reduce el daño.",
    v: [
      "Victimización secundaria=Daño añadido por la respuesta de personas y servicios tras la agresión",
      "Traición institucional=Fallo o encubrimiento de una entidad de la que la persona depende",
      "Revictimización=Sufrir una nueva agresión, algo distinto del daño que causan los servicios",
      "Jennifer Freyd=Autora asociada al concepto de traición por parte de las instituciones",
      "Modelo ecológico del impacto=Explica el malestar por persona, agresión, apoyos, sistemas y cultura",
      "Campbell (2006)=Comparó dos hospitales, uno con defensora acompañante y otro sin ella",
      "Defensora acompañante=Figura asociada en un estudio a más denuncias y menos trato negativo",
      "Ley 4/2015=Norma que en España permite ir acompañada por quien se elija ante las autoridades"
    ],
    g: [
      "La victimización secundaria también se conoce como la «segunda ___».|violación|denuncia|víctima",
      "La traición institucional exige que la persona ___ de la institución que falla.|dependa|desconfíe|se aleje",
      "El estudio de Campbell (2006) no era ___, así que los hospitales podían diferir en otras cosas.|aleatorizado|descriptivo|publicado",
      "Un relevo escrito, con permiso de la persona, evita que tenga que ___ el relato.|repetir|ampliar|firmar",
      "La ___ puede alimentarse desde cualquiera de los cinco niveles del modelo ecológico del impacto.|autoculpa|resiliencia|recuperación"
    ],
    tf: [
      "La victimización secundaria requiere mala voluntad por parte del profesional.|F|No hace falta: bastan la incredulidad, un comentario que culpa o esperas sin explicación.",
      "Una empresa que traslada a la víctima y mantiene al agresor es un ejemplo de traición institucional.|V",
      "El estudio de Campbell (2006) demostró que la defensora acompañante causa la mejoría.|F|Es alentador, pero pequeño y no aleatorizado. No permite afirmar causa con seguridad.",
      "Reconocer «no te trataron bien y lo siento» es preferible a defender a la institución por reflejo.|V"
    ],
    q: [
      "Una mujer trans abandona un hospital después de que la llamen dos veces por un nombre que no usa. ¿Qué ha sufrido?|Victimización secundaria|Revictimización|Violación no reconocida|Es un daño añadido por la respuesta de un servicio, no una nueva agresión.",
      "Un servicio quiere reducir el daño y descubre que en cada turno la persona empieza su relato de cero. ¿Qué mejora encaja?|Un relevo escrito, con su permiso|Un formulario más largo al ingresar|Una entrevista conjunta con la policía|El relevo escrito evita repetir el relato. Hay que contar con el permiso de la persona.",
      "¿Qué distingue a la traición institucional de otras formas de victimización secundaria?|La persona depende de la institución que falla|El daño lo causa un amigo o un familiar cercano|La agresión se repite dentro de la institución|Falla o encubre la entidad de la que la persona depende, como su empresa o su facultad.",
      "¿Qué halló Campbell (2006) en el hospital que contaba con defensora acompañante?|Menos trato negativo y menos malestar|Menos denuncias y menos atención médica|Menos síntomas de TEPT a largo plazo|También hubo más denuncias y más atención médica. El estudio era pequeño y no aleatorizado."
    ],
    inc: [
      "Sobre el daño que causan los servicios|Es lo mismo que la revictimización|Puede deberse a esperas sin explicación|Conviene reconocer el mal trato recibido|La revictimización es sufrir una nueva agresión. La secundaria la causan las respuestas del entorno y de los servicios."
    ],
    seq: [],
    cls: [
      "Revisión de un servicio|Señal de alarma: esperar en un pasillo; derivar sin consultarla; preguntar «¿por qué fue allí?»|Mejora posible: sala privada; explicar opciones; preguntar solo lo necesario"
    ] }
] },
{ n: 7, t: "Durante la agresión y los primeros meses", cap: 3, pir: "media", mods: [
  { t: "El cuerpo que se queda inmóvil",
    tip: "La inmovilidad tónica es una parálisis involuntaria y temporal ante una amenaza extrema sin salida aparente. No se elige ni puede interrumpirse a voluntad, y es frecuente en las muestras clínicas. Se asocia a más TEPT y depresión, pero esa asociación no demuestra causa. No resistirse no es consentir, y no existe una reacción correcta.",
    v: [
      "Inmovilidad tónica=Parálisis involuntaria y temporal ante una amenaza extrema sin salida aparente",
      "Congelación inicial=Parón breve y atento mientras se valora el peligro",
      "Colapso=Pérdida del tono muscular o de la conciencia",
      "Disociación=Sensación de irrealidad o de verse desde fuera",
      "Sumisión por miedo=Ceder o apaciguar para evitar un daño mayor",
      "Möller et al. (2017)=Estudio de 298 mujeres atendidas en Estocolmo en el primer mes",
      "Kalaf et al. (2015)=Hallaron la asociación con el TEPT en población general con traumas diversos",
      "Artículo 178.1=Base del consentimiento en el Código Penal español: actos que expresen la voluntad"
    ],
    g: [
      "En Möller et al. (2017), el ___ de las mujeres refirió una inmovilidad extrema.|48 %|70 %|27 %",
      "La inmovilidad tónica es una respuesta ___ ante una amenaza extrema.|involuntaria|calculada|aprendida",
      "La inmovilidad se mide con ___ que la persona responde después, de memoria.|cuestionarios|registros|grabaciones",
      "El parón breve y atento mientras se valora el peligro es la ___ inicial.|congelación|disociación|sumisión",
      "No resistirse no es ___.|consentir|sufrir|recordar"
    ],
    tf: [
      "En Möller et al. (2017), la inmovilidad se asoció a más TEPT y a más depresión grave a los 6 meses.|V",
      "El estudio de Möller et al. (2017) demuestra que la inmovilidad tónica causa el TEPT.|F|Halla una asociación. Además, la inmovilidad se midió de memoria y la muestra procedía de una clínica.",
      "Ceder para evitar un daño mayor es un caso de inmovilidad tónica.|F|Es sumisión por miedo. La inmovilidad tónica es una parálisis involuntaria.",
      "Varias respuestas ante la amenaza pueden sucederse en la misma persona.|V"
    ],
    q: [
      "Un hombre de 34 años cuenta que se quedó inmóvil durante una agresión y piensa que «algo hizo mal» porque es fuerte. ¿Qué respuesta es más adecuada?|«Ante un miedo muy grande, hay quien no puede moverse»|«Tu sistema nervioso activó un circuito de parálisis»|«Tu cuerpo eligió la opción que era más segura»|Alivia sin dar por seguro qué ocurrió en su cerebro. Nadie puede saber en consulta qué circuito actuó aquella noche.",
      "Una paciente dice que durante la agresión se veía «desde el techo, como si no fuera real». ¿Qué respuesta describe?|Disociación|Congelación inicial|Inmovilidad tónica|Verse desde fuera y la sensación de irrealidad son propias de la disociación, no de la parálisis.",
      "En una causa judicial en España, la defensa alega que la denunciante no se resistió. ¿Qué recoge la ley española?|Consentir exige actos que expresen la voluntad|Consentir se presume si no hubo resistencia|El delito requiere que haya habido violencia|El artículo 178.1 basa el consentimiento en actos que expresen de manera clara la voluntad. El delito no exige violencia.",
      "¿Qué límite de la muestra de Möller et al. (2017) conviene recordar?|Quizá no represente a quien no pide ayuda|Incluía a personas con traumas muy distintos|No distinguía la inmovilidad de la disociación|Procede de una clínica, así que puede no reflejar a quienes nunca buscan atención."
    ],
    inc: [
      "Sobre las respuestas ante la amenaza|Lo natural ante un ataque es luchar o huir|La inmovilidad no puede interrumpirse a voluntad|Otras víctimas huyen, luchan o negocian|Muchas veces no sucede así. No existe una reacción correcta, y la inmovilidad es una de las posibles."
    ],
    seq: [],
    cls: [
      "Respuesta ante la amenaza|Inmovilidad tónica: parálisis que no se controla; amenaza sin salida aparente|Disociación: sensación de irrealidad; verse desde fuera|Sumisión por miedo: ceder para evitar algo peor; apaciguar"
    ] },
  { t: "Los primeros días",
    tip: "Tras una agresión son frecuentes el embotamiento, la alerta, la reexperimentación, los síntomas corporales y la evitación. Por sí solas, estas reacciones no son un trastorno, y normalizarlas no es quitarles importancia. En el DSM-5-TR el trastorno de estrés agudo va de 3 días a 1 mes y el TEPT empieza a partir del mes. El tiempo decide el nombre, no si se atiende a la persona.",
    v: [
      "Reacción a estrés agudo=Respuesta que la CIE-11 no considera trastorno y suele remitir en días",
      "Trastorno de estrés agudo=Diagnóstico del DSM-5-TR entre los 3 días y el mes tras el trauma",
      "TEPT=Diagnóstico con síntomas persistentes que el DSM-5-TR admite a partir de 1 mes",
      "Síndrome de Burgess y Holmstrom=Descripción histórica de 1974, hoy no diagnóstica ni probatoria",
      "Reexperimentación=Imágenes o sensaciones que vuelven sin buscarlas y pesadillas",
      "Reacciones de alerta=Sobresaltos, vigilancia continua, irritabilidad e insomnio",
      "Evitación=No querer hablar, apagar el móvil o no pasar por ciertos lugares",
      "Normalizar=Decir que la reacción es habitual sin quitar importancia a lo mal que se pasa"
    ],
    g: [
      "El trastorno de estrés agudo se diagnostica entre los 3 días y ___ después del trauma.|el mes|las dos semanas|los tres meses",
      "La reacción a estrés agudo pertenece a la ___ y no se considera un trastorno.|CIE-11|DSM-5-TR|DSM-III",
      "El síndrome del trauma por violación lo describieron Burgess y ___ en 1974.|Holmstrom|Freyd|Ullman",
      "Los sobresaltos y la vigilancia continua son reacciones de ___.|alerta|evitación|embotamiento",
      "La serenidad de una persona no mide el ___.|daño|tiempo|relato"
    ],
    tf: [
      "Diez días después de una agresión, si los síntomas son muy graves, se puede diagnosticar un TEPT.|F|El TEPT se diagnostica a partir del mes. A los diez días puede valorarse un trastorno de estrés agudo.",
      "El síndrome del trauma por violación no sirve para probar que hubo una violación.|V",
      "Como el diagnóstico de TEPT exige un mes, la ayuda profesional empieza también al mes.|F|El tiempo decide el nombre, no si se atiende. Puede hacer falta ayuda desde el primer momento.",
      "Ir a trabajar al día siguiente de una agresión cabe dentro de lo esperable.|V"
    ],
    q: [
      "Una paciente acude cuatro días después de una agresión. Sonríe a ratos y pregunta por la baja laboral. ¿Qué hace el equipo?|Preguntar por el sueño y la seguridad|Anotar que no se la ve afectada|Registrar un TEPT de inicio temprano|La serenidad no mide el daño. A los cuatro días importan la seguridad, el sueño, la compañía y el riesgo.",
      "Han pasado dos semanas y una paciente presenta síntomas intensos con deterioro. Según el DSM-5-TR, ¿qué cabe valorar?|Un trastorno de estrés agudo|Un TEPT de inicio demorado|Una reacción a estrés agudo|Va de 3 días a 1 mes. El TEPT exige más tiempo, y la reacción a estrés agudo es de la CIE-11.",
      "¿Qué frase normaliza sin minimizar?|«Es habitual y, aun así, lo estás pasando muy mal»|«Es habitual, así que en unos días se te pasará»|«Es habitual, a otras personas les ha ido peor»|Recoge a la vez que la reacción es frecuente y que el sufrimiento importa.",
      "En los primeros días, ¿qué conviene explorar antes que contar síntomas?|Si la persona está a salvo y acompañada|Si cumple todos los criterios de un TEPT|Si su relato es coherente y completo|También si duerme, si come, si ha pensado en morir y si consume para aguantar."
    ],
    inc: [
      "Sobre las reacciones de los primeros días|La reacción a estrés agudo es un trastorno de la CIE-11|Puede haber insomnio, asco o necesidad de lavarse|Hablar con calma no excluye el malestar|En la CIE-11, la reacción a estrés agudo no se considera un trastorno y suele remitir en días."
    ],
    seq: [],
    cls: [
      "Tipo de reacción en los primeros días|De alerta: sobresaltos; irritabilidad; insomnio|De reexperimentación: pesadillas; imágenes que vuelven sin buscarlas|De evitación: apagar el móvil; no pasar por ciertos lugares; no querer hablar"
    ] },
  { t: "Cuatro caminos en el tiempo",
    tip: "En el metaanálisis de Dworkin et al. (2023), cumplía criterios de TEPT el 74,58 % al mes y el 41,49 % a los 12 meses, y la mayor parte de la mejoría ocurrió en los tres primeros meses. Steenkamp et al. (2012) describieron cuatro trayectorias y no observaron la de resiliencia. Estas cifras pueden sobrestimar el problema y no predicen el camino de una persona concreta.",
    v: [
      "Trayectoria=Recorrido típico de los síntomas de un grupo a lo largo del tiempo",
      "Crónica alta=Síntomas intensos que se mantienen durante el seguimiento",
      "Crónica moderada=Síntomas menos intensos, pero persistentes",
      "Recuperación marcada=Malestar inicial alto con un descenso claro",
      "Trayectoria de resiliencia=Pocos síntomas desde el principio, no observada por Steenkamp et al. (2012)",
      "Dworkin et al. (2023)=Metaanálisis de 22 muestras sobre el curso del TEPT en el primer año",
      "Steenkamp et al. (2012)=Siguieron a 119 mujeres durante los cuatro primeros meses",
      "Espera vigilante=Seguimiento activo, con citas y plan, antes de decidir un tratamiento"
    ],
    g: [
      "Según Dworkin et al. (2023), al mes cumplía criterios de TEPT el ___.|74,58 %|41,49 %|60,4 %",
      "La mayor parte de la mejoría ocurre en los ___ primeros meses.|tres|seis|doce",
      "En Steenkamp et al. (2012), «crónica» se refiere a un malestar que se mantuvo durante ___ meses.|cuatro|doce|seis",
      "Si a los tres meses no hay mejoría suficiente, conviene ofrecer ___.|tratamiento|más espera|un alta",
      "Muchas muestras parten de personas que buscaron ayuda, así que las cifras pueden ___ el problema.|sobrestimar|explicar|resolver"
    ],
    tf: [
      "Al año, unas cuatro de cada diez personas de los estudios revisados seguían cumpliendo criterios de TEPT.|V",
      "Que no se observara la trayectoria de resiliencia indica que las víctimas de agresión sexual son menos fuertes.|F|Casi todas tenían malestar alto al mes. Habla de la intensidad de lo vivido y quizá de la muestra.",
      "La mejoría se reparte de forma regular a lo largo del primer año.|F|Se concentra en los tres primeros meses y después se frena.",
      "La espera vigilante no obliga a aguantar tres meses a quien ya está muy mal en la tercera semana.|V"
    ],
    q: [
      "Una paciente mejoró mucho en seis semanas, pero a los tres meses lleva varias semanas igual y evita el transporte público. ¿Qué conviene?|Explicarle que hay tratamientos que funcionan|Esperar a que se cumpla el año de los hechos|Espaciar las citas, porque ya mejoró mucho|Si a los tres meses no hay mejoría suficiente, se ofrece tratamiento, sin hablar de fracaso ni de falta de esfuerzo.",
      "Una paciente pregunta si, según las cifras, seguirá con TEPT dentro de un año. ¿Qué se le puede decir?|Que los datos de grupo no predicen su caso|Que tiene un 41 % de probabilidad exacta|Que casi todo el mundo mejora sin ayuda|Las cifras describen muestras, a menudo de quienes buscaron ayuda, y no anticipan el camino de una persona.",
      "¿Qué trayectoria muestra un malestar inicial alto y un descenso claro?|Recuperación marcada|Recuperación moderada|Crónica moderada|En la recuperación moderada, el malestar inicial va descendiendo. En la crónica moderada, los síntomas persisten.",
      "¿Por qué no se observó la trayectoria de resiliencia en Steenkamp et al. (2012)?|Casi todas tenían mucho malestar al mes|Se excluyó a quien estaba sin síntomas|El seguimiento terminó antes de verla|La resiliencia supone pocos síntomas desde el principio, y en esa muestra casi todas tenían un malestar alto al mes."
    ],
    inc: [
      "Sobre la espera vigilante|Consiste en no intervenir hasta los tres meses|Incluye citas, teléfono y un plan si empeora|Puede acortarse si el malestar es grave|Es un seguimiento activo. Si el malestar es grave, se puede ofrecer tratamiento antes de los tres meses."
    ],
    seq: [
      "Calendario de seguimiento tras la agresión|Primeras semanas: seguridad, apoyo, información y cita>En torno al mes: valorar síntomas, ánimo y riesgo de suicidio>Tres meses, o antes si es grave: ofrecer tratamiento si no hay mejoría suficiente"
    ],
    cls: [] },
  { t: "Recordar a trozos",
    tip: "Bajo un estrés extremo se suele recordar mejor lo central que lo periférico o el orden de los hechos. Puede haber lagunas, más probables si hubo alcohol, otras sustancias o disociación. Las lagunas no prueban ni la verdad ni la mentira, y no deben rellenarse ni «recuperarse» con técnicas como la hipnosis. Está en debate si el recuerdo traumático está fragmentado de un modo especial.",
    v: [
      "Detalle central=Información que captó la atención y suele recordarse mejor",
      "Detalle periférico=Información secundaria de la escena, que suele recordarse peor",
      "Laguna=Hueco en el recuerdo, más probable si hubo alcohol, sustancias o disociación",
      "Brewin (2016)=Sitúa la desorganización sobre todo en los peores momentos de un relato detallado",
      "Rubin y colaboradores=Dudan de que el recuerdo traumático necesite un mecanismo distinto",
      "Fragmentación=Supuesta desorganización del recuerdo traumático, todavía en debate",
      "Preguntas abiertas=Permiten contar hasta donde se quiera y aceptar un «no lo sé»",
      "Rellenar huecos=Sugerir lo que falta, por ejemplo «entonces seguro que él…»"
    ],
    g: [
      "Las lagunas no prueban ni la verdad ni la ___.|mentira|memoria|agresión",
      "Bajo estrés extremo se suele recordar peor la ___ temporal.|secuencia|sensación|intensidad",
      "Si hubo alcohol, es posible que una parte de lo ocurrido no llegara a ___.|registrarse|contarse|importar",
      "El profesional debe anotar las palabras de la persona y separarlas de las ___.|interpretaciones|emociones|preguntas",
      "No conviene usar ___ para «recuperar» recuerdos de una agresión.|hipnosis|preguntas abiertas|descansos"
    ],
    tf: [
      "Las contradicciones menores son esperables en testimonios reales.|V",
      "El trauma se graba con total exactitud, por eso quien duda del orden de los hechos resulta poco fiable.|F|La memoria no es una grabación. Los detalles periféricos y la secuencia suelen recordarse peor.",
      "Existe consenso en que el recuerdo traumático está fragmentado por un mecanismo propio.|F|Está en debate: Brewin y el grupo de Rubin defienden posiciones distintas.",
      "Un relato fluido tampoco garantiza que lo contado sea exacto.|V"
    ],
    q: [
      "Una mujer trans pide a su terapeuta que la ayude a recordar «como sea» lo que falta de aquella noche, en la que había bebido. ¿Qué hace él?|Trabajar con lo que recuerda y con cómo está|Darle pistas para reconstruir la secuencia|Proponer una sesión de hipnosis con cautela|No hay una forma fiable de recuperar lo que falta, y las pistas podrían crear recuerdos.",
      "Una persona agredida recuerda bien un olor y una frase, pero no el orden de los hechos. ¿Qué se puede concluir?|Que la laguna no decide si es cierto|Que la laguna confirma un trauma grave|Que el relato debe tomarse con reservas|El estrés, el alcohol y la disociación pueden dejar huecos, que no prueban ni desmienten.",
      "¿Qué error lleva a buscar recuerdos que quizá no existan?|Creer que el trauma se borra y hay que sacarlo a la luz|Creer que el trauma se recuerda con total exactitud|Creer que el estrés afecta más a los detalles periféricos|Esa idea empuja a buscar recuerdos ocultos, con el riesgo de crearlos. La de la exactitud lleva a desconfiar de quien duda.",
      "¿Qué mensaje conviene transmitir a quien tiene lagunas?|Recuperarse no exige completar el recuerdo|Con tiempo y calma, el recuerdo volverá entero|Lo que falta suele ser lo más importante|Se puede trabajar con lo que se recuerda y con lo que hoy duele."
    ],
    inc: [
      "Sobre cómo entrevistar a quien tiene lagunas|Conviene sugerir lo que falta para dar seguridad|Hay que aceptar un «no lo sé» como respuesta|Ayuda separar sus palabras de las interpretaciones|Rellenar los huecos con suposiciones puede confundir a la persona y crear recuerdos."
    ],
    seq: [],
    cls: [
      "Conducta del profesional ante las lagunas|Adecuada: aceptar un «no lo sé»; preguntas abiertas; anotar sus palabras|Inadecuada: hipnosis para recordar; completar con suposiciones; insistir en lo que falta"
    ] }
] },
{ n: 8, t: "Las huellas que pueden quedar", cap: 3, pir: "media", mods: [
  { t: "Más allá del estrés postraumático",
    tip: "La agresión sexual se asocia a más riesgo de casi todos los trastornos, sobre todo TEPT y suicidalidad. Incluir las agresiones por coacción o incapacitación no reduce esa asociación. El TEPT complejo es un diagnóstico de la CIE-11, no del DSM-5-TR. Riesgo no es destino: ningún diagnóstico demuestra una agresión, y no tener ninguno tampoco la descarta.",
    v: [
      "TEPT complejo=TEPT con desregulación emocional, autoconcepto negativo y problemas de relación",
      "Dworkin et al. (2017)=Metaanálisis que halló una diferencia media de g 0,61 en psicopatología",
      "Dworkin (2020)=Trabajo con 39 estudios que destacó la depresión y el TEPT como muy prevalentes",
      "Suicidalidad=Conjunto de pensamientos, planes e intentos de suicidio",
      "Agresión por incapacitación=Forma que, incluida en los estudios, no reducía los efectos hallados",
      "Evaluación amplia=Explora ánimo, sueño, consumo, dolor, relaciones y riesgo, además del TEPT",
      "Riesgo no es destino=Idea de que hay personas con pocos síntomas y otras que mejoran",
      "Asociación entre grupos=Lo que describen los estudios, sin explicar a una persona concreta"
    ],
    g: [
      "La diferencia media en Dworkin et al. (2017), de 0,61, se considera de tamaño ___.|moderado|pequeño|muy grande",
      "El TEPT complejo es un diagnóstico de la ___.|CIE-11|DSM-5-TR|DSM-IV",
      "Las asociaciones más fuertes fueron con el estrés postraumático y la ___.|suicidalidad|esquizofrenia|fobia",
      "El TEPT complejo es más probable tras traumas ___.|repetidos|recientes|leves",
      "En la Macroencuesta 2024, el ___ de las mujeres de 16 o más años violadas fuera de la pareja refirió consecuencias psicológicas.|77,1 %|49,3 %|41,3 %"
    ],
    tf: [
      "El DSM-5-TR recoge el TEPT complejo como diagnóstico propio.|F|Lo recoge la CIE-11. Atribuirlo al DSM-5-TR es una trampa típica.",
      "Un único episodio de agresión no descarta la posibilidad de un TEPT complejo.|V",
      "En Dworkin et al. (2017), las asociaciones eran mayores si el autor era un desconocido o hubo armas o lesiones.|V",
      "Si la persona agredida no presenta ningún diagnóstico, es poco probable que la agresión ocurriera.|F|Ningún diagnóstico demuestra una agresión, y no tener ninguno tampoco la descarta."
    ],
    q: [
      "Una mujer de 52 años acude por tristeza. Menciona que su expareja la agredía, y el cuestionario de TEPT sale bajo. ¿Qué hace la psicóloga?|Lo anota como hipótesis y sigue evaluando|Descarta que la violencia tenga relación|Explica la depresión por aquellas agresiones|No archiva el tema ni lo convierte en la causa de todo. Explora más allá del TEPT y comprueba si él todavía la contacta.",
      "Un paciente presenta TEPT, estallidos emocionales, una imagen muy negativa de sí mismo y dificultades en sus relaciones. ¿Qué diagnóstico encaja?|TEPT complejo, según la CIE-11|TEPT complejo, según el DSM-5-TR|Trastorno de estrés agudo|Son los tres grupos de dificultades que la CIE-11 añade al TEPT. El DSM-5-TR no lo recoge como diagnóstico propio.",
      "En la Macroencuesta 2024, el 49,3 % seguía con secuelas. ¿Entre qué mujeres violadas fuera de la pareja se calcula?|Las que tuvieron lesiones o consecuencias psicológicas|Las que habían recibido algún tratamiento psicológico|Las que habían denunciado la agresión ante la policía|No es un porcentaje de todas las violadas fuera de la pareja. Incluye violaciones sufridas a cualquier edad.",
      "¿Cómo se deben leer estas asociaciones en una persona concreta?|Pueden pesar otros factores además de la agresión|El malestar se debe a la agresión casi con certeza|Las cifras indican la gravedad que tendrá su caso|Otros traumas, la pobreza, la falta de apoyo o problemas previos también pueden influir."
    ],
    inc: [
      "Sobre las consecuencias de la agresión sexual|Si no hay TEPT, no hace falta explorar más|La depresión es una consecuencia frecuente|Puede haber mejoría con o sin tratamiento|Una persona puede no tener TEPT y sufrir depresión, consumo o insomnio. La evaluación debe ser amplia."
    ],
    seq: [],
    cls: [
      "Qué añade el TEPT complejo|Propio del TEPT complejo: desregulación emocional; imagen muy negativa de uno mismo; dificultades en las relaciones|Común al TEPT: recuerdos intrusivos; evitación; estado de alerta"
    ] },
  { t: "Culpa y vergüenza",
    tip: "La culpa mira una conducta, «hice algo mal», y empuja a repasar los hechos. La vergüenza mira a la persona entera, «soy algo malo», y empuja a esconderse. La culpa suele contener un razonamiento que se puede examinar, y la vergüenza responde mejor a ser visto sin desprecio. Sentirse culpable no equivale a ser responsable.",
    v: [
      "Culpa=Emoción centrada en una conducta: «hice algo mal»",
      "Vergüenza=Emoción centrada en la persona entera: «soy algo malo»",
      "Autocompasión=Tratarse con amabilidad ante el propio sufrimiento, en vez de con dureza",
      "Contaminación mental=Sentirse sucio por dentro sin suciedad real, algo que lavarse no alivia",
      "Ilusión de control=«Si fue mi error, puedo evitar que se repita»",
      "López-Castro et al. (2019)=Metaanálisis de 25 estudios que relacionó la vergüenza con el TEPT",
      "Bhuptani y Messman (2022)=Hallaron en 305 universitarias menos vergüenza con más autocompasión",
      "Respuesta refleja del cuerpo=Reacción física que puede vivirse como traición, pero no indica deseo"
    ],
    g: [
      "«No debí ir» expresa sobre todo ___.|culpa|vergüenza|rabia",
      "La vergüenza empuja a ___, como cancelar la cita o bajar la mirada.|esconderse|reparar|discutir",
      "En López-Castro et al. (2019), la correlación entre vergüenza y TEPT fue ___, según los autores.|moderada|débil|muy fuerte",
      "Haber tenido una respuesta física refleja no indica ___.|deseo|miedo|sufrimiento",
      "El estudio de Bhuptani y Messman (2022) es ___, así que no demuestra que la autocompasión reduzca el TEPT.|transversal|longitudinal|experimental"
    ],
    tf: [
      "La vergüenza suele responder peor a los argumentos que a la experiencia de ser visto sin desprecio.|V",
      "Sentirse culpable de una agresión indica que se tuvo parte de responsabilidad en ella.|F|Sentir culpa no equivale a ser responsable. La decisión fue de quien agredió.",
      "López-Castro et al. (2019) demostraron que la vergüenza causa el TEPT.|F|Hallaron una correlación. La vergüenza puede mantener los síntomas y tener síntomas puede avergonzar.",
      "La «ilusión de control» duele, pero asusta menos que admitir que no se podía evitar.|V"
    ],
    q: [
      "Un paciente homosexual, agredido por un hombre con el que quedó, dice: «Fui yo quien escribió primero». ¿Qué respuesta es más útil?|«¿Qué parte de lo que pasó después decidiste tú?»|«No tienes ninguna culpa y debes dejar de pensarlo»|«Mejor hablamos de otra cosa si esto te hace daño»|La culpa contiene un razonamiento que se puede examinar. Insistir en que no es culpa suya puede dejarlo más solo.",
      "Una paciente dice que se siente sucia por dentro y se ducha varias veces al día sin alivio. ¿Qué describe?|Contaminación mental|Sesgo retrospectivo|Ilusión de control|Es una sensación interna de suciedad. Saber que es una reacción conocida reduce parte de la carga.",
      "Una mujer dice «estoy rota» y cancela tres citas. ¿Qué emoción predomina?|Vergüenza|Culpa|Miedo|Juzga a la persona entera y empuja a esconderse. La culpa se centraría en una conducta concreta.",
      "A «no es culpa tuya» la paciente contesta «ya, eso dicen todos». ¿Qué conviene hacer?|Preguntarle cómo ha llegado a esa conclusión|Repetirlo con más firmeza y convicción|Cambiar de tema para que no se angustie|Insistir puede dejarla más sola. Es mejor interesarse por el razonamiento que hay detrás de la culpa."
    ],
    inc: [
      "Sobre culpa y vergüenza|La culpa mira a la persona entera y la vergüenza, un acto|Suelen aparecer juntas, aunque no son lo mismo|Los mensajes del entorno pueden alimentarlas|Es al revés: la culpa se centra en una conducta y la vergüenza, en la persona entera."
    ],
    seq: [],
    cls: [
      "Emoción que expresa la frase|Culpa: «no debí ir»; «tendría que haber gritado»; «hice algo mal»|Vergüenza: «doy asco»; «estoy rota»; «soy algo malo»"
    ] },
  { t: "Cuerpo, sueño y sexualidad",
    tip: "Haber sufrido una violación se asocia a más diagnósticos de dolor y problemas digestivos, pero la asociación no dice de dónde viene un dolor concreto. La falta de lesiones no contradice el relato. El sueño puede tratarse sin esperar a que se resuelva lo demás. No hay una reacción sexual única, y ninguna desmiente la agresión.",
    v: [
      "Paras et al. (2009)=Revisión que relacionó la violación con ciertos diagnósticos físicos",
      "Fibromialgia=Diagnóstico con una OR de 3,35, dudosa con definiciones más amplias de abuso",
      "Trastornos digestivos funcionales=Diagnóstico con la asociación más alta en la revisión de 2009",
      "Belleville y Lebel (2025)=Dejaron elegir entre empezar por el sueño o por el TEPT",
      "O'Callaghan et al. (2019)=Estudio de 45 parejas con cambios sexuales en ambos sentidos",
      "Pulverman y Creech (2021)=Revisión sobre disfunción sexual en veteranas con trauma sexual",
      "Dolor sexual=Problema sexual más frecuente en la revisión de veteranas",
      "D'Angelo et al. (2024)=Cerca de 1 de cada 20 mujeres en EE. UU. con un embarazo por violación o coerción sexual"
    ],
    g: [
      "La relación entre violación y dolor pélvico crónico es una ___, no una prueba de causa.|asociación|consecuencia|condición",
      "El ___ de las mujeres de 16 o más años violadas fuera de la pareja refirió lesiones genitales en la Macroencuesta 2024.|12,2 %|41,3 %|60,4 %",
      "En Belleville y Lebel (2025), empezar por el sueño o por el TEPT dio resultados ___.|parecidos|opuestos|nulos",
      "En O'Callaghan et al. (2019), algunas parejas habían perdido el interés sexual y otras habían ___ su actividad.|aumentado|abandonado|ocultado",
      "La vuelta a la actividad sexual no debe fijarse como ___.|meta|tabú|riesgo"
    ],
    tf: [
      "Un dolor crónico merece estudio médico, haya o no antecedentes de violencia sexual.|V",
      "La asociación con la fibromialgia permite deducir que quien la padece sufrió una agresión.|F|Es una asociación entre grupos, con pocos estudios. No permite deducir nada de una persona.",
      "Para tratar el insomnio tras una agresión hay que esperar a que mejore el TEPT.|F|No hace falta esperar: el insomnio y las pesadillas pueden tratarse y ayudan a mantener los demás síntomas.",
      "Aumentar la actividad sexual tras una agresión es una respuesta conocida.|V"
    ],
    q: [
      "Una fisioterapeuta nota que una paciente con dolor pélvico se tensa antes de cada exploración. ¿Qué hace?|Parar y decir que no hace falta contar nada|Seguir con cuidado para no alarmarla|Insistir en que cuente qué le ocurrió|Para la exploración, deja la puerta abierta y mantiene el tratamiento del dolor, que sigue siendo necesario.",
      "Una paciente agredida quiere tratar las pesadillas y el TEPT, pero no sabe por dónde empezar. ¿Qué es más razonable?|Preguntarle por dónde prefiere empezar|Empezar siempre por el TEPT|Dejar el sueño para el final|En el estudio exploratorio de Belleville y Lebel (2025) los resultados fueron parecidos al empezar por uno u otro.",
      "Un informe médico no recoge lesiones genitales. ¿Qué conclusión es correcta?|Su ausencia no contradice el relato|Su ausencia descarta una violación|Su ausencia obliga a otro examen|En la Macroencuesta 2024 solo el 12,2 % de las mujeres de 16 o más años violadas fuera de la pareja refirió lesiones genitales.",
      "¿Cómo conviene abrir el tema de la sexualidad en consulta?|«A veces esto afecta a la intimidad. ¿Quieres hablarlo?»|«¿Cuándo crees que volverás a tener relaciones?»|«¿Cómo lo lleva tu novio desde entonces?»|Pide permiso, no da por hecho que hay pareja ni su sexo y no convierte la actividad sexual en meta."
    ],
    inc: [
      "Sobre el impacto en el cuerpo y la sexualidad|El dolor tras una agresión es imaginario|El insomnio ayuda a mantener otros síntomas|La disfunción sexual se asocia al TEPT|El dolor es real y merece estudio médico, haya o no una historia de violencia."
    ],
    seq: [],
    cls: [
      "Hablar de sexualidad en consulta|Conviene: pedir permiso para hablar de ello; dejar que decida cuándo y si quiere; preguntar sin suponer que hay pareja|Mejor evitar: dar por hecho el sexo de la pareja; fijar como meta volver a tener relaciones"
    ] },
  { t: "Suicidio y consumo de sustancias",
    tip: "En la Macroencuesta 2024, con mujeres de 16 o más años en España, la ideación y los intentos de suicidio eran mucho más frecuentes en las violadas fuera de la pareja que en las que no habían sufrido violencia sexual. Es una asociación, pero obliga a preguntar siempre, y preguntar no induce la idea. El consumo suele tener una función de alivio breve. Puede tratarse a la vez que el trauma y nunca hace responsable a la persona de la agresión.",
    v: [
      "Pregunta directa=«¿Has pensado en quitarte la vida?», preferible a un rodeo",
      "Pregunta que pide un no=«No estarás pensando en hacer una tontería, ¿verdad?»",
      "024=Teléfono que en España atiende la conducta suicida",
      "112=Teléfono que en España atiende las emergencias",
      "Plan de seguridad=Se elabora si hay riesgo, junto con el menor acceso a medios y el seguimiento",
      "Función del consumo=Dormir mejor, recordar menos o soportar estar con gente durante un rato",
      "Datos transversales=No indican qué ocurrió antes ni qué causó qué",
      "Medicación recetada en exceso=Consumo que rara vez se cuenta como tal"
    ],
    g: [
      "En la Macroencuesta 2024, había intentado suicidarse alguna vez el ___ de las mujeres de 16 o más años violadas fuera de la pareja.|18,7 %|1,4 %|41,3 %",
      "Preguntar por el suicidio suele ___, porque permite hablar de algo que se llevaba en secreto.|aliviar|alarmar|empeorar",
      "El alivio que da el consumo es ___, y el problema puede crecer.|breve|nulo|duradero",
      "Si hay riesgo de suicidio, se reduce el acceso a ___.|medios|familiares|información",
      "El ___ de las mujeres de 16 o más años violadas fuera de la pareja usó medicamentos, alcohol o drogas para afrontarlo.|21,3 %|5,9 %|49,3 %"
    ],
    tf: [
      "Preguntar directamente por el suicidio puede sugerir la idea a quien no la tenía.|F|No induce la idea. Suele aliviar y permite valorar el riesgo.",
      "En la Macroencuesta 2024, la ideación suicida alguna vez en la vida era del 41,3 % en las mujeres de 16 o más años violadas fuera de la pareja.|V",
      "Antes de tratar el trauma hay que exigir la abstinencia.|F|Por norma general, el consumo y el trauma se pueden tratar a la vez.",
      "El consumo posterior a una agresión no hace responsable a la persona de lo ocurrido.|V"
    ],
    q: [
      "Un estudiante agredido por alguien de su grupo bebe casi todas las noches y ha pensado en quitarse la vida esta semana. ¿Qué hace primero el psicólogo?|Valorar el plan, los medios y quién está en casa|Explorar en detalle la agresión y a su autor|Pedirle que deje de beber antes de la próxima cita|La seguridad va primero. Se organiza el apoyo y una cita próxima, y el relato de la agresión puede esperar.",
      "¿Qué pregunta conviene evitar al explorar el suicidio?|«No estarás pensando en una tontería, ¿verdad?»|«¿Has pensado en quitarte la vida estos días?»|«¿Qué te ha ayudado a no hacerlo?»|Pide un «no» como respuesta. Es mejor una pregunta directa y sin juicio.",
      "Una paciente dice que bebe por las noches. ¿Qué pregunta abre mejor la conversación?|«¿Para qué te ayuda?»|«¿Por qué no lo dejas?»|«¿No te da miedo seguir así?»|Pregunta por la función del consumo. También hará falta saber cuánto bebe, pero después.",
      "¿Qué cautela exige la cifra de ideación suicida de la Macroencuesta 2024?|Los datos son transversales y no prueban causa|Los datos incluyen a hombres y mujeres por igual|Los datos se refieren solo al último mes|Entrevistó a mujeres de 16 o más años en España, y «alguna vez» abarca violaciones a cualquier edad."
    ],
    inc: [
      "Sobre el suicidio y el consumo|Conviene esperar a que la persona saque el tema|El 024 atiende la conducta suicida en España|El consumo puede aliviar durante un rato|Hay que preguntar siempre y de forma directa, sin esperar a que la persona lo mencione."
    ],
    seq: [],
    cls: [
      "Pregunta sobre el suicidio|Conviene: «¿lo has intentado alguna vez?»; «¿has pensado en cómo?»; «¿qué te ha ayudado a no hacerlo?»|Mejor evitar: «no pensarás en hacer una tontería, ¿verdad?»; «tú no harías algo así, ¿no?»"
    ] }
] }
);

// SAIMAP Psicología · Violencia sexual en la edad adulta · Unidades 09–12
window.COURSE.units.push(
{ n: 9, t: "La primera atención psicológica", cap: 4, pir: "baja", mods: [
  { t: "Primero, seguridad y elección",
    tip: "En las primeras horas no toca tratar el trauma ni lograr un relato, sino cubrir lo básico: seguridad, salud física, calma, información, elección y conexión. El orden es orientativo y, si aparece un peligro, se vuelve al primer paso. Los primeros auxilios psicológicos son una ayuda práctica, no una terapia, y no deben confundirse con el debriefing, que no previene el TEPT.",
    v: [
      "Primeros auxilios psicológicos=Ayuda práctica y humana inicial que no exige hablar de lo ocurrido",
      "Debriefing psicológico=Sesión única en la que se anima a repasar el suceso y las emociones",
      "Rose et al. (2002)=Revisión Cochrane de 11 ensayos que no halló beneficio del repaso en sesión única",
      "Observar, escuchar y conectar=Resumen de la OMS para la ayuda psicológica inicial",
      "Paso de seguridad=Comprobar si está a salvo ahora y si el agresor puede acceder a ella",
      "Paso de calma=Sitio privado, hablar despacio y pocas personas en la sala",
      "Paso de elección=Decide la persona, que puede aceptar solo una parte o cambiar de idea",
      "Paso de conexión=Enlace con quien ella elija y con el siguiente profesional, con día y hora"
    ],
    g: [
      "Si durante la primera atención aparece un peligro, se vuelve al paso de ___.|seguridad|información|conexión",
      "Con mucha activación se retiene poco, así que conviene dar la información también por ___.|escrito|teléfono|etapas",
      "En uno de los ensayos revisados por Rose et al. (2002), quienes recibieron debriefing tenían ___ TEPT al cabo de un año.|más|menos|igual",
      "Los primeros auxilios psicológicos se consideran razonables, aunque se han estudiado ___ en ensayos.|poco|mucho|solo",
      "Decidir por la persona agredida, aunque sea con buena intención, le resta ___.|control|memoria|empatía"
    ],
    tf: [
      "Los primeros auxilios psicológicos pueden ofrecerse sin que la persona cuente lo que ocurrió.|V",
      "El debriefing de sesión única es otro nombre de los primeros auxilios psicológicos.|F|Son distintos: el debriefing anima a repasar el suceso, y los primeros auxilios no exigen hablar de él.",
      "Descartar el debriefing obligatorio implica frenar a quien quiere contar lo sucedido.|F|Si la persona quiere contar, se la escucha. Lo que se descarta es empujarla a hacerlo.",
      "La persona puede elegir ir al hospital y no denunciar.|V"
    ],
    q: [
      "Rebeca llega a un centro con una amiga que habla por ella y pide que llamen ya a la policía. ¿Qué hace primero la psicóloga?|Preguntar a Rebeca si quiere que la amiga se quede|Pedir a la amiga que cuente todo lo que ella sabe|Llamar a la policía, como ha pedido la acompañante|La elección es de Rebeca. Después se comprueban la seguridad y la salud, y solo entonces se explican las opciones.",
      "¿Cómo conviene presentar los primeros auxilios psicológicos?|Como una buena práctica inicial|Como un tratamiento breve del TEPT|Como una prevención probada del TEPT|Se recomiendan por sentido práctico y respeto, pero hay pocos ensayos y no son una terapia.",
      "¿Qué concluyeron Rose et al. (2002) sobre el debriefing obligatorio?|Que debía abandonarse|Que debía aplicarse antes|Que debía repetirse más veces|Reunieron 11 ensayos sin beneficio, y en uno hubo más estrés postraumático al cabo de un año.",
      "Una persona acepta hablar, pero el profesional sabe que hay un menor en peligro. ¿Cuándo debe explicar los límites de la elección?|Al principio de la conversación|Al terminar toda la entrevista|Solo si la persona lo pregunta|Ante un riesgo vital o un menor en peligro hay otras obligaciones, y es mejor decirlo al principio."
    ],
    inc: [
      "Sobre la primera atención|Lo prioritario es lograr un relato completo|La sospecha de haber sido drogada pide atención médica|Si agrede la pareja, volver a casa puede ser peligroso|En las primeras horas van delante la seguridad, la salud, la calma y la información. El relato no se exige."
    ],
    seq: [
      "Seis pasos orientativos de la primera atención|Seguridad>Salud física>Calma>Información>Elección>Conexión"
    ],
    cls: [
      "Primeros auxilios psicológicos o debriefing|Primeros auxilios psicológicos: ayuda práctica y humana; observar, escuchar y conectar; no exigen el relato|Debriefing: sesión única de repaso del suceso; sin beneficio en 11 ensayos; más estrés postraumático al año en un ensayo"
    ] },
  { t: "Qué decir y qué evitar",
    tip: "Las frases útiles transmiten tres mensajes: te escucho, no tienes la culpa y tú decides. Dañan las que comparan, interrogan, ordenan o prometen, aunque nazcan de la buena intención. En un papel de ayuda, el profesional puede decir «te creo», porque no está investigando. No hay una emoción correcta: la calma, el llanto o la broma son compatibles con haber sufrido una agresión.",
    v: [
      "Te escucho=Uno de los tres mensajes de apoyo, junto con «no tienes la culpa» y «tú decides»",
      "Pregunta con «¿por qué?»=Suena a reproche y da a entender que pudo y debió actuar de otro modo",
      "«Yo en tu lugar»=Desplaza la conversación hacia quien ayuda",
      "«Podría haber sido peor»=Intenta consolar, pero quita importancia a lo ocurrido",
      "«Te creo»=Postura clínica de apoyo, propia de quien ayuda y no investiga",
      "Preguntar, explicar, comprobar=Orden que ayuda al dar información a la persona",
      "Comunicación no verbal=Sentarse a la misma altura, no bloquear la salida y tolerar silencios",
      "Dworkin, Brill y Ullman=Autoras del metaanálisis de 2019 sobre reacciones del entorno y síntomas"
    ],
    g: [
      "«¿Qué pasó después?» es una alternativa a las preguntas que empiezan por «___».|por qué|cuándo|dónde",
      "En el metaanálisis de Dworkin, Brill y Ullman (2019), las reacciones negativas se ___ a más síntomas.|asociaban|oponían|debían",
      "Prometer que habrá una condena es un error, porque nadie puede ___.|garantizarla|pedirla|recurrirla",
      "Mostrar horror puede hacer que la persona sienta que debe ___ a quien la escucha.|cuidar|convencer|corregir",
      "Tras dar una información, conviene ___ qué ha entendido la persona.|comprobar|suponer|corregir"
    ],
    tf: [
      "Un gesto de consuelo en el hombro no necesita permiso si la intención es buena.|F|No se toca sin permiso, ni siquiera para consolar.",
      "Hablar de lo ocurrido con una calma que sorprende es compatible con haber sufrido una agresión.|V",
      "El metaanálisis de Dworkin, Brill y Ullman (2019) demostró que las reacciones negativas causan los síntomas.|F|Halló una correlación, que no demuestra causa, aunque apoya la regla prudente de no dañar.",
      "Un terapeuta puede decir «te creo» sin disponer de pruebas de lo ocurrido.|V"
    ],
    q: [
      "Hugo cuenta que un hombre con el que había quedado le agredió y se reprocha no haberlo parado. ¿Qué respuesta le ayuda más?|«La responsabilidad es de quien lo hizo»|«¿Por qué no te marchaste al notarlo?»|«Ya ha pasado, procura no darle vueltas»|Reconoce lo ocurrido y sitúa la responsabilidad en quien agredió, sin interrogar ni quitar importancia.",
      "Una profesional anota «poco afectada» porque la persona bromea durante la entrevista. ¿Qué error comete?|Compararla con un guion inexistente|Confundir la culpa con la vergüenza|Adelantar un diagnóstico de TEPT|No hay una forma correcta de reaccionar: llorar, bromear o hablar con calma son reacciones compatibles.",
      "¿Por qué un perito no se sitúa como el terapeuta ante la frase «te creo»?|Porque debe considerar varias hipótesis|Porque tiene prohibido mostrar respeto|Porque trabaja para la persona atendida|El perito responde a un juzgado y valora distintas hipótesis. El terapeuta ofrece apoyo y no investiga.",
      "¿Qué reacciones negativas del entorno destacaron en el metaanálisis de 2019?|Controlar decisiones, distraer y tratar distinto|Preguntar detalles, sorprenderse y callar|Compadecerse, aconsejar y llamar demasiado|Esas reacciones se asociaban a más síntomas. Es una correlación, no una prueba de causa."
    ],
    inc: [
      "Sobre las frases de una primera atención|«Tienes que denunciar» transmite apoyo y control|Un discurso largo invierte quién debe atender a quién|«Siento lo que te ha pasado» reconoce lo ocurrido|Denunciar es una decisión con costes y beneficios que le corresponde a ella. Ordenarlo le quita control."
    ],
    seq: [
      "Cómo dar información en una primera atención|Preguntar si quiere que se le explique>Explicar en dos o tres frases>Comprobar qué ha entendido"
    ],
    cls: [
      "Frases ante una persona agredida|Puede ayudar: «Tú decides qué hacemos ahora»; «No hace falta que cuentes los detalles»; «Siento lo que te ha pasado»|Mejor evitar: «Tienes que denunciar»; «Podría haber sido peor»; «Te prometo que lo van a condenar»"
    ] },
  { t: "Evaluar sin interrogar",
    tip: "Evaluar no es reconstruir la agresión: basta con saber a grandes rasgos qué tipo de suceso fue, cuándo ocurrió y si el peligro continúa. El PCL-5 sirve de cribado, y la CAPS-5 es la entrevista de referencia para diagnosticar. La fecha importa: entre 3 días y 1 mes puede hablarse de trastorno de estrés agudo, y solo a partir del mes, de TEPT. Ninguna escala prueba una agresión.",
    v: [
      "PCL-5=Cuestionario de 20 ítems para el cribado y el seguimiento del TEPT",
      "CAPS-5=Entrevista estructurada de referencia para diagnosticar el TEPT",
      "PTCI=Recoge pensamientos sobre uno mismo, sobre el mundo y de autoculpa",
      "SES-V=Versión de la escala de Koss que describe conductas en lugar de usar etiquetas",
      "Trastorno de estrés agudo=Diagnóstico del DSM-5-TR para síntomas entre 3 días y 1 mes tras el suceso",
      "TEPT=Diagnóstico que solo se plantea a partir del mes",
      "Bovin et al. (2016)=Propusieron en veteranos un punto de corte de 31-33",
      "Weathers et al. (2018)=Hallaron un acuerdo entre evaluadores muy alto, con un ICC de ,91"
    ],
    g: [
      "El punto de corte de 31-33 del PCL-5 procede de una muestra de ___ estadounidenses.|veteranos|estudiantes|sanitarios",
      "Una puntuación alta en el PCL-5 a los diez días indica ___, pero no permite diagnosticar un TEPT.|malestar|cronicidad|simulación",
      "El trastorno de estrés agudo puede diagnosticarse entre los ___ y el mes.|3 días|7 días|10 días",
      "El SES-V es útil porque muchas personas no usan la palabra «___» para nombrar lo ocurrido.|violación|trauma|víctima",
      "La sexualidad se explora cuando la persona ___ hablar de ella.|quiera|deba|evite"
    ],
    tf: [
      "No presentar un TEPT permite descartar que la agresión ocurriera.|F|Ni tenerlo demuestra la agresión ni no tenerlo la descarta: las escalas miden el estado, no los hechos.",
      "Un resultado alto en el PCL-5 es un motivo para seguir evaluando.|V",
      "La evaluación inicial requiere un relato detallado de la agresión.|F|Basta con conocer a grandes rasgos el tipo de suceso, cuándo ocurrió y si el peligro continúa.",
      "Si otro profesional ya recogió datos, conviene leerlos antes de preguntar.|V"
    ],
    q: [
      "Amparo acude por insomnio. Un vecino la agredió hace siete semanas y se cruzan en el portal. ¿Qué va primero?|Valorar su seguridad actual|Tratar solo su insomnio|Obtener el relato completo|Sigue cerca del agresor, así que la seguridad va antes que el sueño. Por el tiempo pasado, procede evaluar un TEPT.",
      "Durante la evaluación, una paciente se altera mucho con una pregunta. ¿Qué es lo adecuado?|Parar y permitir que se la salte|Seguir para no perder ningún dato|Repetirla con otras palabras|Se explica para qué sirve cada pregunta, puede saltarse alguna y se para si aumenta la activación.",
      "¿Qué instrumento es la referencia para diagnosticar el TEPT?|La CAPS-5|El PCL-5|El PTCI|La CAPS-5 es una entrevista estructurada que exige formación y tiempo. El PCL-5 es un cuestionario de cribado.",
      "¿Qué instrumento puede señalar por dónde empezar a trabajar la autoculpa?|El PTCI|El SES-V|El PCL-5|El PTCI recoge pensamientos sobre uno mismo, sobre el mundo y de autoculpa. El SES-V pregunta por conductas."
    ],
    inc: [
      "Sobre los instrumentos de evaluación|Un PCL-5 alto prueba que hubo una agresión|La CAPS-5 exige formación específica y tiempo|El SES-V pregunta por conductas y no por etiquetas|Ninguna escala prueba una agresión: miden cómo está alguien, no qué pasó."
    ],
    seq: [],
    cls: [
      "Instrumento y formato|Cuestionario de síntomas: PCL-5; 20 ítems; cribado y seguimiento|Entrevista diagnóstica: CAPS-5; requiere formación y tiempo; acuerdo muy alto entre evaluadores|Escala de conductas: SES-V; versión reciente de la escala de Koss; evita etiquetas como «violación»"
    ] },
  { t: "Suicidio, plan de seguridad y seguimiento",
    tip: "La violencia sexual se asocia a más ideación e intentos de suicidio, así que se pregunta siempre y de forma directa: preguntar no induce la idea. El plan de seguridad de Stanley y Brown se escribe con la persona y va de lo que puede hacer sola a la ayuda profesional. No es un contrato de no hacerse daño. El seguimiento se concierta, sin esperar a que ella llame.",
    v: [
      "Plan de seguridad=Pasos escritos con la persona para afrontar una crisis suicida, con apoyos y teléfonos",
      "Stanley y Brown=Autores del plan por pasos para las crisis suicidas",
      "Seguimiento activo=Contactos que concierta el profesional, sin esperar a que la persona llame",
      "024=Teléfono de atención a la conducta suicida en España",
      "112=Teléfono de emergencias en España",
      "Contrato de no dañarse=Promesa que no enseña qué hacer durante una crisis",
      "Seguridad frente al agresor=Plan que repasa domicilio, móvil, trayectos, trabajo y medidas judiciales",
      "Stanley et al. (2018)=Estudio de cohorte en urgencias que unió plan escrito y llamadas"
    ],
    g: [
      "En Stanley et al. (2018) hubo conducta suicida en el 3,03 % del grupo con plan y en el ___ del grupo de comparación.|5,29 %|3,92 %|9,25 %",
      "El primer paso del plan de seguridad recoge las señales de ___ de la persona.|aviso|mejoría|alarma social",
      "Este curso propone citas de seguimiento a la semana, al mes y a los ___.|3 meses|6 meses|9 meses",
      "Preguntar de forma directa por el suicidio no ___ la idea.|induce|alivia|descarta",
      "Hacer más seguro el entorno consiste en ___ los medios que la persona podría usar.|alejar|anotar|comentar"
    ],
    tf: [
      "Stanley et al. (2018) realizaron un ensayo aleatorizado con víctimas de violencia sexual.|F|Fue un estudio de cohorte en urgencias y no se limitaba a víctimas de violencia sexual.",
      "En el plan de seguridad es mejor anotar una persona concreta que «llamar a alguien».|V",
      "Un contrato de no hacerse daño equivale a un plan de seguridad.|F|Prometer no enseña qué hacer en plena crisis. El plan recoge pasos, apoyos y teléfonos concretos.",
      "La asociación entre violencia sexual y suicidio no significa que toda persona agredida esté en peligro.|V"
    ],
    q: [
      "Noa, mujer trans, piensa algunas noches en morir, sin plan ni intención. Antes de esas noches deja de contestar mensajes. ¿Dónde se anota ese dato?|En sus señales de aviso|En sus personas de ayuda|En sus medidas de entorno|Es una señal de aviso, el primer paso del plan. Las amigas que la tranquilizan van entre los apoyos.",
      "Una persona expresa un riesgo suicida inminente. ¿Qué procede?|Atención urgente, sin dejarla sola|Entregarle el plan y citarla en una semana|Pedirle una promesa firmada de no dañarse|El riesgo inminente requiere atención urgente y no dejar sola a la persona. El plan es para el riesgo manejable fuera.",
      "¿Qué apoya el estudio de Stanley et al. (2018)?|El plan junto con el seguimiento|La hoja escrita entregada al alta|El contrato de no hacerse daño|La intervención unía el plan de seguridad y las llamadas de seguimiento, no una hoja suelta.",
      "¿Qué problema tiene despedirse con «llama si lo necesitas»?|Deja el esfuerzo en quien menos fuerzas tiene|Crea una dependencia excesiva del profesional|Obliga a contar otra vez toda la agresión|Por eso se prefiere un seguimiento activo, con contactos concertados por el profesional."
    ],
    inc: [
      "Sobre el plan de seguridad frente al agresor|Exige que la persona renuncie a su vida habitual|Repasa el móvil y la ubicación compartida|Puede incluir posibles medidas judiciales|Se trata de reducir oportunidades mientras otras instancias actúan. La responsabilidad sigue siendo de quien agrede."
    ],
    seq: [
      "Pasos del plan de seguridad ante una crisis suicida|Mis señales de aviso>Lo que puedo hacer por mi cuenta>Lugares y personas que me distraen>Personas a quienes pedir ayuda>Profesionales y teléfonos>Hacer mi entorno más seguro"
    ],
    cls: [
      "Los dos planes de seguridad|Ante una crisis suicida: señales de aviso; personas que distraen; alejar medios|Frente al agresor: ubicación compartida del móvil; trayectos y domicilio; posibles medidas judiciales"
    ] }
] },
{ n: 10, t: "Tratamientos con apoyo científico", cap: 4, pir: "media", mods: [
  { t: "Dos terapias de referencia",
    tip: "La terapia de procesamiento cognitivo (CPT), de Resick, examina los puntos de atasco. La exposición prolongada, de Foa, reduce la evitación con el recuerdo y con situaciones seguras, nunca con un peligro real ni con el agresor. En mujeres violadas obtuvieron resultados parecidos. La trampa clásica es confundir asimilación, que deforma el suceso, con sobreacomodación, que generaliza la creencia.",
    v: [
      "CPT=Terapia de unas 12 sesiones que examina las creencias surgidas del trauma",
      "Exposición prolongada=Terapia de 8-15 sesiones que reduce la evitación del recuerdo y de situaciones seguras",
      "Punto de atasco=Pensamiento que frena la recuperación, como «debí gritar»",
      "Asimilación=Se cambia lo ocurrido para salvar la creencia previa",
      "Sobreacomodación=Se cambia demasiado la creencia: «nadie es de fiar»",
      "Acomodación=Ajuste equilibrado de las creencias, meta de la CPT",
      "Exposición en vivo=Acercamiento gradual a situaciones seguras que se han dejado de hacer",
      "Exposición en imaginación=Volver al recuerdo con ayuda del terapeuta y elaborar lo que surge"
    ],
    g: [
      "La CPT fue desarrollada por Patricia ___.|Resick|Foa|Koss",
      "«Nadie es de fiar» es un ejemplo de ___.|sobreacomodación|asimilación|acomodación",
      "La exposición prolongada parte de que evitar alivia a corto plazo y ___ el miedo a largo plazo.|mantiene|elimina|desplaza",
      "En Resick et al. (2002), la CPT fue mejor que la exposición en dos de las cuatro subescalas de ___.|culpa|ira|disociación",
      "En Schnurr et al. (2022), con 916 veteranos, el ___ fue alto en ambas terapias.|abandono|consumo|recuerdo"
    ],
    tf: [
      "La CPT puede hacerse con relato escrito de lo sucedido o sin él.|V",
      "En la exposición en vivo, la persona puede acercarse al agresor si lo hace de forma gradual.|F|Nunca se expone a un peligro real ni al agresor. Solo se trabajan situaciones seguras.",
      "En Foa y Rauch (2004), la exposición solo redujo la autoculpa cuando se añadió reestructuración cognitiva.|F|La exposición sola ya reducía la autoculpa, y añadir reestructuración no aportó más.",
      "Años después, Resick et al. (2012) no hallaron diferencias significativas en TEPT entre CPT y exposición.|V"
    ],
    q: [
      "Una paciente dice: «Si me pasó, es que hice algo mal». Según la CPT, ¿qué proceso refleja?|Asimilación|Sobreacomodación|Acomodación|Cambia el sentido de lo ocurrido para conservar la creencia previa. «Nadie es de fiar» sería sobreacomodación.",
      "Teresa no se culpa, pero lleva un año sin salir de noche. El terapeuta le explica la CPT y la exposición. ¿Cómo se decide?|Con ella, tras explicarle ambas|Con el protocolo, que fija la exposición|Con el terapeuta, según su preferencia|Los resultados son parecidos, así que se decide con la persona. Cualquiera de las dos sería razonable.",
      "¿Qué hallaron Resick et al. (2002) con 171 mujeres violadas?|Ambas terapias superaron a la atención mínima|Solo la CPT superó a la atención mínima|La exposición dobló el efecto de la CPT|Las dos terapias superaron con claridad a la atención mínima y se parecieron entre sí.",
      "¿Qué cinco temas revisa la CPT?|Seguridad, confianza, control, estima e intimidad|Seguridad, memoria, sueño, estima y sexualidad|Miedo, culpa, vergüenza, ira y desesperanza|Se revisan creencias sobre seguridad, confianza, poder y control, estima e intimidad."
    ],
    inc: [
      "Sobre la CPT y la exposición prolongada|La CPT pide al terapeuta rebatir los puntos de atasco|La exposición incluye trabajo en vivo y en imaginación|Ambas son terapias centradas en el trauma|El terapeuta no los rebate: pregunta hasta que la persona puede examinarlos por sí misma."
    ],
    seq: [],
    cls: [
      "CPT o exposición prolongada|CPT: Patricia Resick; puntos de atasco; unas 12 sesiones|Exposición prolongada: Edna Foa; evitación y miedo; trabajo en vivo y en imaginación"
    ] },
  { t: "EMDR y otras opciones",
    tip: "El EMDR trabaja el recuerdo perturbador con estimulación bilateral. En un ensayo con mujeres violadas no se halló diferencia con la exposición prolongada a los 6 meses. Aun así, el papel de los movimientos oculares se sigue discutiendo. La exposición escrita tuvo menos abandono que la CPT, y las terapias sin foco en el trauma son una opción legítima. El yoga sensible al trauma es un complemento prometedor, no un sustituto.",
    v: [
      "EMDR=Terapia que trabaja el recuerdo perturbador con estimulación bilateral",
      "Rothbaum et al. (2005)=Ensayo con 74 mujeres violadas que comparó EMDR, exposición y espera",
      "Terapia de exposición escrita=Escribir sobre el suceso en sesión, durante solo 5 sesiones",
      "Terapia centrada en el presente=Aborda los problemas actuales sin obligar a volver al recuerdo",
      "Terapia interpersonal=Trabaja las relaciones y los cambios de papel",
      "Yoga sensible al trauma=Atención al cuerpo con invitaciones y sin correcciones táctiles",
      "Hoppen et al. (2023)=Metaanálisis en red con adultos con TEPT de cualquier causa",
      "Relajación y anclaje=Sirven para momentos difíciles, pero no equivalen a tratar un TEPT"
    ],
    g: [
      "La exposición escrita no fue inferior a la CPT y tuvo ___ abandono.|menos|más|igual",
      "En Rothbaum et al. (2005), EMDR y exposición no difirieron a los ___.|6 meses|2 años|12 meses",
      "La estimulación bilateral del EMDR suele consistir en movimientos ___ guiados.|oculares|respiratorios|posturales",
      "En Hoppen et al. (2023), la terapia centrada en el trauma tuvo algo más de ___ que las terapias sin ese foco.|abandono|recaída|culpa",
      "La hipnosis para recuperar memorias ocultas puede ___ el recuerdo.|contaminar|borrar|consolidar"
    ],
    tf: [
      "Que el EMDR funcione demuestra que los movimientos oculares son su ingrediente activo.|F|Son dos preguntas distintas, y el papel de los movimientos oculares se sigue discutiendo.",
      "El EMDR no exige describir en voz alta todo lo ocurrido.|V",
      "El ensayo de exposición escrita de Thompson-Hollands et al. (2019) se hizo con víctimas de agresión sexual.|F|No se estudió específicamente en agresión sexual, y hay que advertirlo al ofrecerla.",
      "La terapia centrada en el presente puede ayudar a quien no quiere trabajar el recuerdo.|V"
    ],
    q: [
      "Julián, agredido por un superior, pide EMDR porque a su cuñada le fue bien. ¿Qué respuesta es la más ajustada?|Explicarle qué se sabe y acordar el plan|Negárselo por falta de ensayos con hombres|Asegurarle que es la terapia más eficaz|Casi todos los ensayos son con mujeres. Eso obliga a ser prudente, no a dejarle sin tratamiento.",
      "¿Qué limita las conclusiones de Rothbaum et al. (2005)?|El tamaño pequeño de la muestra|La falta de un grupo de comparación|La mezcla de traumas muy distintos|Con 74 mujeres no pueden descartarse diferencias modestas entre EMDR y exposición prolongada.",
      "Una paciente rechaza trabajar el recuerdo. ¿Qué es correcto decirle?|Hay terapias sin ese foco que también ayudan|Sin trabajar el recuerdo no hay mejoría posible|La relajación por sí sola equivale a un tratamiento|En Hoppen et al. (2023), la centrada en el trauma fue algo mejor, con diferencias pequeñas.",
      "¿Cómo debe presentarse el yoga sensible al trauma?|Como un complemento prometedor|Como un sustituto de la CPT|Como una técnica ya descartada|Los estudios son iniciales y no debe sustituir a una terapia con más respaldo."
    ],
    inc: [
      "Sobre lo que comparten las terapias eficaces|Prometen borrar el recuerdo perturbador|Dan un motivo para cada tarea|Reducen la evitación de la persona|Conviene desconfiar de los métodos que prometen borrar el recuerdo, curar en una sesión o recuperar memorias ocultas."
    ],
    seq: [],
    cls: [
      "Tres terapias centradas en el trauma|CPT: creencias sobre lo ocurrido; hojas de trabajo|Exposición prolongada: evitación y miedo; escuchar y practicar en casa|EMDR: recuerdo perturbador; estimulación bilateral; pocas tareas para casa"
    ] },
  { t: "¿Intervenir en las primeras semanas?",
    tip: "Muchas personas mejoran en los primeros meses, así que solo un grupo de comparación permite atribuir la mejoría a una terapia precoz. Lo prudente va por niveles: apoyo básico para todas las personas, espera vigilante activa con malestar moderado y terapia breve centrada en el trauma con estrés agudo o síntomas graves. El debriefing obligatorio queda fuera en todos los casos.",
    v: [
      "Espera vigilante activa=Seguimiento con citas y medidas para tratar pronto si no hay mejoría",
      "Grupo de comparación=Permite distinguir el efecto de la terapia de la evolución natural",
      "Dworkin et al. (2023)=Metaanálisis con TEPT en cerca del 75 % al mes y del 41 % al año",
      "Rothbaum et al. (2012)=Tres sesiones de exposición modificada desde urgencias, en 137 pacientes",
      "Covers et al. (2021)=Dos sesiones de EMDR precoz en 57 víctimas de violación",
      "Nixon (2012)=CPT frente a apoyo en 30 personas con estrés agudo tras una agresión",
      "Nivel para malestar moderado=Citas acordadas, medir síntomas y cuidar sueño y apoyos",
      "Nivel para síntomas graves=Terapia cognitivo-conductual breve centrada en el trauma, sin aplazarla"
    ],
    g: [
      "En Covers et al. (2021), el EMDR precoz se aplicó entre los días 14 y ___.|28|60|90",
      "En Covers et al. (2021), el EMDR precoz no mostró ventaja sobre la ___.|espera vigilante|exposición prolongada|medicación",
      "Rothbaum et al. (2012) hallaron menos síntomas a las 4 y ___ semanas.|12|24|52",
      "Si a los ___ no hay mejoría, se propone tratamiento.|tres meses|seis meses|doce meses",
      "En Nixon (2012), con CPT y con apoyo hubo ___, sin diferencia significativa.|mejoría|recaída|abandono"
    ],
    tf: [
      "La espera vigilante activa equivale a dejar a la persona en una lista de espera.|F|Supone acordar citas, medir síntomas, cuidar sueño y apoyos, y decir qué señales aconsejan adelantar la consulta.",
      "El estudio de Rothbaum et al. (2012) era un trabajo piloto que necesita repetirse.|V",
      "Si alguien mejora tras una terapia muy temprana, la mejoría se debe a esa terapia.|F|Puede deberse a la evolución natural. Solo un grupo de comparación permite distinguirlo.",
      "Pasado el primer mes, la presencia de un TEPT es motivo para proponer tratamiento.|V"
    ],
    q: [
      "Lola acude nueve días después de la agresión. Duerme mal, pero va a clase, tiene apoyos y no piensa en el suicidio. ¿Qué es lo más prudente?|Espera vigilante con citas concertadas|Una sesión de debriefing cuanto antes|Ningún contacto hasta los tres meses|Con malestar moderado y apoyos conviene acompañar y medir. El debriefing no previene el TEPT.",
      "Bea lleva dieciocho días sin salir de casa, revive lo ocurrido a diario y se desconecta al hablar. ¿Qué se le ofrece?|Una terapia breve centrada en el trauma|Una espera vigilante hasta los tres meses|Un debriefing de una sola sesión|Con estrés agudo o síntomas graves se ofrece una terapia breve sin esperar a los tres meses.",
      "¿Por qué los resultados de Rothbaum (2012) y Covers (2021) no son una contradicción absoluta?|Cambian técnica, momento y muestra|Ambos carecen de grupo de comparación|Solo uno de ellos evaluó una terapia|Tampoco se puede afirmar que uno de los dos sea el correcto: los estudios son pocos y pequeños.",
      "¿Qué mensaje sobre la evolución es más honrado?|«Mucha gente mejora, y otra necesita tratamiento»|«El tiempo lo cura todo, así que no te preocupes»|«Sin terapia inmediata esto te dejará marcada»|Explica la evolución sin convertirla en promesa y evita también anunciar un daño inevitable."
    ],
    inc: [
      "Sobre la intervención temprana|El EMDR precoz superó con claridad a la espera vigilante|El debriefing tuvo un posible daño en un ensayo|Los estudios principales son pocos y pequeños|En Covers et al. (2021) hubo mejoría, pero sin ventaja del EMDR sobre la espera vigilante."
    ],
    seq: [],
    cls: [
      "Qué ofrecer en las primeras semanas|Para todas las personas: seguridad; atención sanitaria; información y apoyo práctico|Malestar moderado: espera vigilante activa; citas acordadas; cuidar el sueño|Estrés agudo o síntomas graves: terapia breve centrada en el trauma; no esperar a los tres meses"
    ] },
  { t: "Fármacos y balance de la evidencia",
    tip: "Los ISRS superan al placebo en el TEPT con un efecto pequeño y no son la primera opción si hay una psicoterapia eficaz disponible. Las benzodiacepinas no se recomiendan como tratamiento del TEPT. La revisión Cochrane de O'Doherty et al. (2023) halló menos TEPT y depresión con los tratamientos psicológicos, con certeza baja y un 99 % de mujeres.",
    v: [
      "ISRS=Fármacos que superaron al placebo en el TEPT con un efecto pequeño, de −0,28",
      "Venlafaxina=Fármaco con apoyo en el TEPT que no pertenece al grupo de los ISRS",
      "Benzodiacepinas=Fármacos no recomendados como tratamiento del TEPT",
      "Hoskins et al. (2021)=Revisión de 115 estudios sobre medicación en el TEPT",
      "O'Doherty et al. (2023)=Revisión Cochrane de 36 estudios y 3.992 participantes",
      "Certeza baja=Confianza limitada: el efecto real puede diferir bastante del estimado",
      "Karatzias et al. (2019)=Reunieron 51 ensayos en personas con síntomas de TEPT complejo",
      "Coordinación con medicina=Tarea del psicólogo ante la medicación, que no pauta ni retira"
    ],
    g: [
      "La revisión de O'Doherty et al. (2023) calificó la certeza de sus resultados como ___.|baja|moderada|alta",
      "En la revisión Cochrane solo participaron 27 ___.|hombres|mujeres|centros",
      "En Karatzias et al. (2019), los resultados fueron peores si el trauma había empezado en la ___.|infancia|vejez|adultez",
      "La diferencia estandarizada en TEPT en O'Doherty et al. (2023) fue de ___.|−0,83|−0,28|−0,44",
      "Las benzodiacepinas ___ como tratamiento del TEPT.|no se recomiendan|son de elección|se prefieren a los ISRS"
    ],
    tf: [
      "Una certeza baja significa que las terapias no funcionan.|F|Significa que el efecto real podría ser bastante distinto del estimado, no que falte eficacia.",
      "La revisión de O'Doherty et al. (2023) no tuvo datos suficientes para comparar bien unas terapias con otras.|V",
      "Los ISRS son la primera opción aunque haya una psicoterapia eficaz disponible.|F|Su efecto es pequeño. Son razonables si se prefieren, si hay depresión importante o si la terapia no es accesible.",
      "La falta de estudios con hombres justifica decirles que la evidencia es más escasa y a seguir su evolución con más cuidado.|V"
    ],
    q: [
      "Dani, hombre gay de 33 años, llega con un antidepresivo recién recetado y pregunta si «con la pastilla basta». ¿Qué hace la psicóloga?|Informarle y pedir permiso para hablar con su médica|Aconsejarle que la deje mientras dure la terapia|Confirmarle que basta si ya nota algo de alivio|El psicólogo no pauta ni retira fármacos. Informa de que la terapia puede sumarse y se coordina con medicina.",
      "¿Qué concluye la revisión Cochrane de 2023 sobre los tratamientos psicológicos tras una agresión sexual?|Reducen TEPT y depresión, con certeza baja|Reducen el TEPT, con certeza alta y duradera|Funcionan igual en hombres que en mujeres|El 99 % eran mujeres y faltaban datos a largo plazo, así que no se puede afirmar lo demás.",
      "¿Qué frase evita tanto vender certeza como refugiarse en la duda?|«Hay tratamientos que ayudan, y lo mediremos»|«Con doce sesiones seguro que estarás bien»|«Como falta evidencia, mejor no hacer nada»|Hay que ofrecer tratamiento, elegirlo juntos y medir el cambio, sin prometer un resultado.",
      "¿Cuándo puede ser razonable un ISRS en el TEPT?|Si hay una depresión importante|Si se busca borrar el recuerdo|Si se quiere evitar el debriefing|También si la persona lo prefiere o si la terapia no es accesible. Su efecto medio es pequeño."
    ],
    inc: [
      "Sobre los límites de O'Doherty et al. (2023)|La mitad de los participantes eran hombres|Faltan datos sobre personas trans|Faltan datos sobre resultados a largo plazo|El 99 % eran mujeres, y solo participaron 27 hombres."
    ],
    seq: [],
    cls: [
      "Fármacos en el TEPT|ISRS con apoyo: sertralina; paroxetina; fluoxetina|Con apoyo, de otro grupo: venlafaxina|No recomendadas: benzodiacepinas"
    ] }
] },
{ n: 11, t: "En la consulta", cap: 4, pir: "baja", mods: [
  { t: "Devolver el control",
    tip: "La atención informada en el trauma organiza un servicio para que no añada daño, pero no es una terapia para el TEPT: hacen falta las dos cosas. En la consulta se nota en gestos como elegir asiento, explicar antes de hacer o respetar una señal de parada. La confidencialidad y sus excepciones se explican en la primera sesión. Seguridad no significa evitar siempre el tema.",
    v: [
      "Atención informada en el trauma=Modo de organizar un servicio para no añadir daño",
      "SAMHSA=Agencia federal estadounidense de la que proceden los principios más citados",
      "Señal de parada=Gesto o palabra pactados que detienen el trabajo sin dar explicaciones",
      "Transparencia=Explicar qué se va a hacer y para qué, antes de hacerlo",
      "Colaboración=Acordar los objetivos y revisarlos cada pocas sesiones",
      "Previsibilidad=Mismo horario y sala, avisar de los cambios y un cierre reconocible",
      "Límites de la confidencialidad=Riesgo grave para la vida, peligro para menores y requerimiento judicial",
      "Aplazamiento sin fecha=Puede reforzar la evitación y dar a entender que el tema es innombrable"
    ],
    g: [
      "La confidencialidad y sus excepciones se explican en la ___ sesión.|primera|última|sexta",
      "En España, un requerimiento del ___ puede pedir la historia clínica.|juzgado|agresor|entorno",
      "Preguntar si prefiere que la atienda una mujer o un hombre es un gesto de ___.|elección|transparencia|previsibilidad",
      "Decir solo «haz lo que quieras» puede vivirse como un ___.|abandono|control|contrato",
      "La señal de parada funciona si el terapeuta se detiene sin pedir ___.|explicaciones|permiso|informes"
    ],
    tf: [
      "La atención informada en el trauma es una terapia breve para el TEPT.|F|Es una forma de organizar la atención para no añadir daño. No trata por sí sola el TEPT.",
      "Un centro muy cuidadoso puede no ofrecer ningún tratamiento eficaz.|V",
      "Por respeto, el terapeuta debe esperar a que la persona saque el tema de la agresión.|F|Seguridad no es evitar siempre el tema. Es preferible hablarlo con claridad y sin obligar a empezar ese día.",
      "Mantener la previsibilidad no impide cambiar el plan si la persona llega agotada tras una declaración.|V"
    ],
    q: [
      "Carmen ha pactado dejar el bolígrafo en la mesa como señal de parada. En la cuarta sesión lo deja. ¿Qué hace el terapeuta?|Detenerse sin pedirle explicaciones|Pedirle un minuto más para cerrar|Preguntarle el motivo de la parada|La señal solo sirve si se respeta de verdad. Así comprueba que en la consulta un límite se respeta.",
      "¿Qué significa colaborar con la persona al tomar decisiones?|Ofrecer opciones claras y aceptar su elección|Dejar en sus manos todas las decisiones|Decidir por ella hasta que esté preparada|También se puede dar una opinión profesional si la pide. Dejarla sola con todo puede sonar a abandono.",
      "Un informe solicitado por un organismo está en marcha. ¿Qué conviene hacer con la persona?|Decirle qué contendrá y para quién es|Entregárselo cerrado al terminar la terapia|Evitar el tema para no aumentar su malestar|El informe no se deja para el final. Saberlo tarde puede vivirse como una traición.",
      "¿Qué relación hay entre la atención informada en el trauma y una terapia eficaz?|Son complementarias y hacen falta las dos|La primera hace innecesaria a la segunda|La primera es una fase previa obligatoria|Una mejora las condiciones del servicio, y la otra trata el TEPT. Ninguna sustituye a la otra."
    ],
    inc: [
      "Sobre las excepciones a la confidencialidad en España|Incluyen la curiosidad de un familiar cercano|Incluyen el riesgo grave para la vida|Incluyen el peligro para menores|Entre las excepciones están el riesgo grave para la vida, el peligro para menores y el requerimiento del juzgado."
    ],
    seq: [],
    cls: [
      "Principio y gesto|Seguridad: elegir asiento; decidir si la puerta queda abierta|Control: pactar una señal de parada; respetarla siempre|Transparencia: explicar qué se va a hacer; decir para qué se hace"
    ] },
  { t: "Trabajar la culpa sin dar sermones",
    tip: "«No es culpa tuya» es verdad y alivia, pero en terapia repetirlo no suele bastar. El diálogo socrático separa responsabilidad, intención, previsión y arrepentimiento con preguntas abiertas. La tarta de responsabilidad distingue las circunstancias de la decisión de agredir, que corresponde entera al agresor. La vergüenza pide otro paso: ritmo lento, ponerle nombre y autocompasión.",
    v: [
      "Diálogo socrático=Preguntas abiertas que ayudan a examinar las propias conclusiones",
      "Sesgo retrospectivo=Creer que algo era previsible porque ya se conoce el final",
      "Tarta de responsabilidad=Ejercicio que separa las circunstancias de la decisión de agredir",
      "Autocompasión=Tratarse con la amabilidad que se daría a alguien querido",
      "Vergüenza=Vivencia de «soy algo malo», no de «hice algo mal»",
      "Función de la culpa=Dar una ilusión de control: si fue por mí, puedo evitar que se repita",
      "Arrepentimiento=Lamentar una decisión sin ser culpable de lo que otro hizo",
      "Bhuptani y Messman (2022)=Estudio transversal con 305 universitarias sobre autocompasión"
    ],
    g: [
      "«¿Qué sabías entonces y qué sabes solo ahora?» es una pregunta sobre la ___.|previsión|intención|responsabilidad",
      "En una tarta de responsabilidad bien hecha, la parte de la persona se deja para el ___.|final|principio|informe",
      "Haber bebido esa noche es una ___, distinta de la decisión de agredir.|circunstancia|causa|intención",
      "Cuando pesa la vergüenza, los ___ suelen llegar poco.|argumentos|silencios|gestos",
      "Una respuesta física durante la agresión puede ser ___, y no es deseo ni permiso.|refleja|voluntaria|simulada"
    ],
    tf: [
      "El diálogo socrático consiste en convencer a la persona de que su idea es falsa.|F|Son preguntas abiertas hechas con curiosidad para que examine sus conclusiones, no para rebatirla.",
      "Lamentar haber ido a un lugar es distinto de ser culpable de lo que otro hizo.|V",
      "Bhuptani y Messman (2022) demostraron que entrenar la autocompasión reduce la vergüenza.|F|Era un estudio transversal: halló una asociación y no prueba que entrenarla reduzca los síntomas.",
      "La información neutra sobre las respuestas físicas reflejas vale para mujeres y para hombres.|V"
    ],
    q: [
      "Mateo repite que «tenía que haberlo visto venir». ¿Qué intervención sigue el diálogo socrático?|«¿Qué habrías tenido que saber para no ir?»|«No le des vueltas, no fue culpa tuya»|«Es verdad que las señales estaban claras»|La pregunta le ayuda a ver que solo el agresor sabía lo que iba a hacer. No le contradice ni le sermonea.",
      "«Ahora veo que las señales eran clarísimas» refleja sobre todo…|un sesgo retrospectivo|una sobreacomodación|una respuesta disociativa|Se juzga el pasado con información que entonces no se tenía.",
      "¿Por qué puede asustar quitar la culpa de golpe?|Porque deja a la vista que no pudo impedirlo|Porque hace olvidar lo ocurrido antes de tiempo|Porque convierte la culpa en una vergüenza sana|La culpa puede dar una ilusión de control. Sin ella queda a la vista que otra persona decidió hacer daño.",
      "¿Qué mostraron Resick et al. (2002) y Foa y Rauch (2004) sobre la culpa?|Hay varios caminos para reducirla|Solo el debate cognitivo la reduce|Solo la exposición puede reducirla|La CPT mejoró dos subescalas más que la exposición, y la exposición sola también redujo la autoculpa."
    ],
    inc: [
      "Sobre la tarta de responsabilidad|Bien hecha, reserva una pequeña porción a la persona agredida|Distingue circunstancia y decisión de agredir|Empieza por anotar todo lo que intervino|Mal hecha, acaba dándole una porción. La decisión de agredir corresponde entera al agresor."
    ],
    seq: [
      "Hacer bien una tarta de responsabilidad|Anotar todos los factores que intervinieron>Preguntar qué es circunstancia y qué es decisión de agredir>Asignar la decisión entera al agresor"
    ],
    cls: [
      "Culpa o vergüenza|Culpa: «hice algo mal»; ilusión de control; se separa con cuatro preguntas|Vergüenza: «soy algo malo»; los argumentos llegan poco; ayuda la autocompasión"
    ] },
  { t: "Recuperar el cuerpo y la intimidad",
    tip: "Tras una agresión, el deseo puede apagarse, aumentar o volverse confuso, y ningún cambio mide la gravedad ni desmiente a nadie. La intimidad se trabaja cuando la persona quiere y si quiere: recuperarla no es el examen final de la terapia. El camino va de lo más neutro a lo más íntimo, con consentimiento en cada paso. El dolor merece una valoración ginecológica.",
    v: [
      "Focalización sensorial=Contacto gradual y sin exigencias, adaptado con consentimiento en cada paso",
      "Anclarse al presente=Notar los pies en el suelo o nombrar lo que se ve",
      "Distinguir entonces y ahora=Reconocer qué es diferente: quién está, dónde y que puede irse",
      "Fisioterapia del suelo pélvico=Tratamiento que a veces se indica ante el dolor",
      "O'Callaghan et al. (2019)=Estudio con 45 parejas de superviviente y persona de apoyo",
      "Fava et al. (2025)=Revisión que sitúa el apoyo y la buena comunicación como protectores",
      "Pulverman y Creech (2021)=Trabajo con mujeres veteranas sobre dificultades sexuales",
      "Preparar una revisión médica=Ir acompañada, pedir que expliquen cada paso y acordar pausas"
    ],
    g: [
      "Entre veteranas que habían sufrido una agresión, la dificultad sexual más frecuente era el ___.|dolor|bajo deseo|exceso de deseo",
      "Con la pareja, ayuda poder ___ sin dar explicaciones.|parar|insistir|continuar",
      "Un aumento de la actividad sexual no desmiente a nadie ni mide la ___ de lo ocurrido.|gravedad|frecuencia|duración",
      "La focalización sensorial procede de la terapia ___.|sexual|interpersonal|de grupo",
      "El dolor no se atribuye sin más a causas ___.|psicológicas|ginecológicas|musculares"
    ],
    tf: [
      "Un aumento de la actividad sexual tras la agresión hace dudar de lo ocurrido.|F|Las dos respuestas son conocidas, y ninguna desmiente a nadie ni mide la gravedad.",
      "La persona puede no desear recuperar su vida sexual, ni ahora ni nunca.|V",
      "Retomar las relaciones es la prueba de que la terapia ha funcionado.|F|Recuperar la vida sexual no es el examen final de la terapia. Solo se trabaja si la persona quiere.",
      "Al avisar de que una revisión médica cuesta, no hace falta contar el motivo.|V"
    ],
    q: [
      "Sonia y Alba casi no se tocan desde que un conocido agredió a Sonia. ¿Qué acuerdo ayuda más al principio?|Preguntar si hoy apetece un abrazo|Fijar una fecha para retomar el sexo|Evitar el tema hasta que se resuelva|La pregunta diaria, con derecho a decir que no, devuelve la elección y evita que la pareja tenga que adivinar.",
      "¿Qué pregunta es más adecuada para abrir el tema de la intimidad?|«¿Hay algo que te gustaría que fuera distinto?»|«¿Ya has vuelto a tener relaciones con tu pareja?»|«¿Cuándo crees que recuperarás la normalidad?»|Abre la puerta sin imponer metas. Recuperar la vida sexual no es un requisito.",
      "Una paciente refiere dolor persistente en las relaciones. ¿Qué conviene?|Proponer una valoración ginecológica|Atribuirlo a la evitación y esperar|Pedirle que lo tolere poco a poco|El dolor no se atribuye sin más a causas psicológicas, y a veces ayuda la fisioterapia del suelo pélvico.",
      "La agresión la cometió la propia pareja. ¿Qué ocurre con los ejercicios de contacto en pareja?|No proceden: antes está la seguridad|Se hacen, pero con más pausas pactadas|Se aplazan hasta que la pareja los pida|Los acuerdos con la pareja solo tienen sentido si quien agredió no es ella."
    ],
    inc: [
      "Sobre el cuerpo y la intimidad tras una agresión|La disminución del deseo mide la gravedad de lo ocurrido|Quien acompaña puede sentir miedo a hacer daño|Bailar o estirarse puede ayudar a recuperar sensaciones|El deseo puede bajar o subir, y ninguno de los dos cambios mide la gravedad de lo ocurrido."
    ],
    seq: [
      "De lo más neutro a lo más íntimo|Entender qué puede cambiar y por qué>Anclarse al presente>Recuperar sensaciones neutras y agradables>Distinguir entonces y ahora>Volver al contacto por pasos y con consentimiento"
    ],
    cls: [] },
  { t: "Adaptar y salir de los atascos",
    tip: "Adaptar es ajustar ritmo, lenguaje o formato sin quitar lo que hace eficaz el tratamiento. La disociación o el consumo no excluyen por sí mismos la terapia centrada en el trauma, y la terapia no tiene por qué esperar al juicio. La evitación se nombra sin reproche. El PCL-5 repetido cada pocas sesiones ayuda a decidir qué cambiar cuando no hay mejoría.",
    v: [
      "Adaptar=Ajustar ritmo, lenguaje o formato conservando los elementos eficaces",
      "Evitación en terapia=Cancelar o cambiar de tema para no acercarse al malestar",
      "Aniversario=Fecha en la que un aumento de síntomas no significa volver al principio",
      "Adaptación por disociación=Más anclaje, tramos más cortos y evaluación cuidadosa",
      "Adaptación por consumo=Tratar los dos problemas a la vez, sin exigir abstinencia previa",
      "Intérprete profesional=Alternativa a un familiar o acompañante cuando hay barrera de idioma",
      "Terapia en línea=Exige un lugar privado y un plan para las crisis",
      "Fase de estabilización=Preparación cuya duración, sobre todo en el TEPT complejo, se debate"
    ],
    g: [
      "La terapia centrada en el trauma no queda excluida por la ___ en sí misma.|disociación|remisión|simulación",
      "En el consumo de sustancias, exigir ___ previa como norma deja fuera a quien usa la sustancia para dormir.|abstinencia|denuncia|medicación",
      "Para no guiarse solo por impresiones, el ___ se repite cada pocas sesiones.|PCL-5|SES-V|debriefing",
      "Durante un proceso judicial, el terapeuta no debe ___ la declaración.|ensayar|registrar|nombrar",
      "Con personas LGTBIQ+, se pregunta quién ___ su orientación o identidad antes de hablar con nadie.|conoce|aprueba|evalúa"
    ],
    tf: [
      "La terapia debe esperar a que termine el juicio.|F|No como regla. Se registra con sobriedad, no se dirige el recuerdo y no se ensaya la declaración.",
      "Un aumento de síntomas en un aniversario no significa volver al principio.|V",
      "Si hay barrera de idioma, un familiar de confianza es el intérprete más adecuado.|F|Se recurre a un intérprete profesional, nunca a un familiar ni a un acompañante del que se sospeche.",
      "La necesidad de una fase larga de estabilización antes de trabajar el recuerdo sigue en debate.|V"
    ],
    q: [
      "Farida ha faltado a dos de sus últimas cuatro citas. ¿Qué hace primero su terapeuta?|Llamarla y preguntarle qué ocurre|Anotar una baja motivación al cambio|Darle el alta por incumplimiento|El atasco puede no ser psicológico. En su caso, la nueva intérprete era una vecina de su barrio.",
      "Un paciente cambia de tema cuando se acerca el trabajo con el recuerdo. ¿Qué es más adecuado?|Nombrarlo sin reproche y revisar el ritmo|Retirar el tema para siempre y no decirlo|Interpretarlo como falta de interés real|La evitación forma parte del problema. Se habla de ella y se ajusta el plan, sin castigar ni aplazar sin fecha.",
      "El PCL-5 lleva varias sesiones sin moverse. ¿Qué pregunta orienta mejor?|«¿Qué cambiamos en el plan?»|«¿Qué le pasa a esta paciente?»|«¿Cuándo damos el alta?»|Puede cambiarse la técnica, el ritmo, el objetivo o incluso el terapeuta.",
      "Un hombre cuenta que sufrió una agresión sexual. ¿Qué adaptación corresponde?|No suponer el sexo de quien agredió|Preguntar primero por su orientación|Evitar la palabra agresión con él|También se nombra la agresión como tal y se da espacio a las ideas sobre la masculinidad."
    ],
    inc: [
      "Sobre la terapia en línea|Es siempre segura, aunque conviva con el agresor|Requiere saber dónde se encuentra la persona|Necesita acordar a quién llamar si se corta|Si convive con el agresor, la pantalla puede no ser un sitio seguro."
    ],
    seq: [],
    cls: [
      "Situación y adaptación|Disociación: más anclaje; tramos de trabajo más cortos|Consumo de sustancias: tratar ambos problemas a la vez; sin exigir abstinencia previa|Personas LGTBIQ+: usar nombre y pronombres correctos; preguntar quién conoce su identidad"
    ] }
] },
{ n: 12, t: "Atención urgente y apoyo social", cap: 5, pir: "baja", mods: [
  { t: "Las primeras horas en el hospital",
    tip: "Una agresión sexual es una urgencia sanitaria, también cuando han pasado días, y en España la guía del SNS (2023) pide atención prioritaria, privada y acompañada. La profilaxis del VIH y la anticoncepción de urgencia dependen del reloj. El consentimiento rige toda la visita: se puede aceptar una parte, rechazar otra y cambiar de idea. Una sola exploración conjunta evita repetir.",
    v: [
      "Exploración conjunta=Una sola exploración de medicina asistencial y forense, para no repetir pruebas",
      "Profilaxis del VIH=Tratamiento preventivo de 28 días que se inicia cuanto antes tras la exposición",
      "Anticoncepción de urgencia=Medida cuyo margen llega a unos 5 días según el método",
      "SANE=Programas de enfermería forense de Estados Unidos",
      "SART=Equipos que coordinan sanidad, policía y apoyo",
      "Guía del SNS (2023)=Documento español que pide atención prioritaria, privada y acompañada",
      "Ford et al. (2014)=Hallaron que solo el 40,2 % completaba los 28 días de tratamiento",
      "Campbell (2006)=Estudio con 81 supervivientes sobre el papel de una defensora acompañante"
    ],
    g: [
      "El margen para iniciar la profilaxis frente al VIH suele situarse en torno a las ___.|72 horas|48 horas|96 horas",
      "Para recoger las muestras, el consentimiento se pide por ___.|escrito|teléfono|vía judicial",
      "La profilaxis del VIH dura ___ días.|28|14|60",
      "El estudio de Campbell (2006) tenía un diseño ___, así que conviene ser prudente.|cuasiexperimental|aleatorizado|cualitativo",
      "Ante las opciones médicas, el personal informa y propone, y decide la ___.|persona|familia|dirección"
    ],
    tf: [
      "Si han pasado varios días, una agresión sexual deja de ser una urgencia sanitaria.|F|Es una urgencia sanitaria también cuando han pasado días. Lo que cambia es qué medidas son aún posibles.",
      "La persona puede aceptar una parte de la exploración y rechazar otra.|V",
      "La mayoría de las personas completa los 28 días de profilaxis del VIH tras una agresión sexual.|F|En la revisión de Ford et al. (2014) solo la completaba el 40,2 %, de ahí el valor de una llamada.",
      "Contar con una defensora acompañante se asoció a un trato menos negativo en Campbell (2006).|V"
    ],
    q: [
      "Rubén dice en voz baja en urgencias que un conocido le agredió anoche. ¿Qué hace primero la psicóloga?|Llevarle a una sala y presentarse|Pedirle que lo repita más alto|Preguntarle todo lo que pasó|Privacidad y necesidades básicas primero: si está herido, si tiene frío o si quiere que se avise a alguien.",
      "Rubén duda con las muestras y pide un rato. ¿Qué conviene hacer?|Dárselo y avisarle de que el tiempo cuenta|Pedirle que decida cuanto antes para no perderlas|Retirar la oferta para no ponerle más presión|Se le informa con franqueza del plazo sin presionarle. Decide él, y puede cambiar de idea.",
      "¿Qué aporta el psicólogo a la profilaxis del VIH?|Facilitar que llegue a tiempo y la complete|Decidir qué medicación debe tomar|Aplazarla hasta que haya una denuncia|Pauta el personal sanitario. Una llamada o preguntar por la medicación son apoyos sencillos y pertinentes.",
      "¿Qué puede afirmarse sobre los programas SANE?|Se asocian a mejores cuidados, en estudios poco controlados|Mejoran los cuidados, según ensayos muy sólidos|No muestran ninguna relación con las pruebas|Campbell et al. (2005) hallaron resultados favorables en estudios de Estados Unidos poco controlados."
    ],
    inc: [
      "Sobre la visita hospitalaria|Aceptar una prueba obliga a aceptar el resto|Se valora si hay un lugar seguro al que volver|Se entrega un informe y se cita el seguimiento|El consentimiento rige toda la visita: puede aceptar una parte, rechazar otra y cambiar de idea."
    ],
    seq: [],
    cls: [
      "Medida y plazo|Profilaxis del VIH: margen de unas 72 horas; dura 28 días|Anticoncepción de urgencia: margen de hasta unos 5 días; DIU de cobre entre las opciones"
    ] },
  { t: "Muestras, con denuncia o sin ella",
    tip: "En España, la recogida de muestras no depende de denunciar, según el artículo 48.2 de la LO 10/2022. Los plazos son orientativos: la orina sirve para buscar tóxicos hasta 5 días, y aunque la persona se haya duchado puede haber muestras útiles. No encontrar nada no demuestra que no hubo agresión. El parte de lesiones sí llega al juzgado, y hay que explicarlo antes.",
    v: [
      "Cadena de custodia=Registro de quién ha tenido las muestras y cómo se han conservado",
      "Parte de lesiones=Comunicación sanitaria al juzgado que no equivale a denunciar",
      "Artículo 48.2=Norma de la LO 10/2022 que separa la recogida de muestras de la denuncia",
      "Orina=Muestra de elección para tóxicos, útil hasta 5 días",
      "Pelo=Puede estudiarse para buscar tóxicos a partir de las 4-6 semanas",
      "Sangre=Muestra para tóxicos con un plazo orientativo de 48 horas",
      "Bolsa de papel=Lugar donde guardar la ropa que la persona se haya quitado",
      "Instituto de Medicina Legal=Lugar donde se conservan las muestras en España"
    ],
    g: [
      "La ropa que la persona se haya quitado se guarda en una bolsa de ___.|papel|plástico|tela",
      "En general, el rendimiento de las muestras es mejor en las primeras ___ horas.|72|120|240",
      "Pasados los primeros días, los tóxicos pueden buscarse en el ___ a partir de las 4-6 semanas.|pelo|plasma|sudor",
      "El tiempo durante el que se guardan las muestras depende del ___ de cada lugar.|protocolo|juicio|informe",
      "En España, el parte de lesiones se envía al ___ aunque la persona no denuncie.|juzgado|agresor|centro de crisis"
    ],
    tf: [
      "En España, para que se recojan muestras hay que presentar antes una denuncia.|F|El artículo 48.2 de la LO 10/2022 separa la recogida de muestras de la decisión de denunciar.",
      "Si la persona ya se ha duchado, conviene que acuda igualmente al hospital.|V",
      "Que las muestras no encuentren nada demuestra que no hubo agresión.|F|La ausencia de restos no demuestra que no ocurriera. Tampoco son un requisito para denunciar.",
      "El profesional debe avisar de que se enviará el parte de lesiones antes de redactarlo.|V"
    ],
    q: [
      "Miriam acude cuatro días después y ha lavado la ropa. Dice que «ya no sirve de nada». ¿Qué es correcto explicarle?|Aún se pueden buscar tóxicos en la orina|Solo la sangre serviría ya para los tóxicos|Sin la ropa no se puede hacer nada más|La orina sirve hasta 5 días y otras muestras pueden recogerse. Además, hay cuidados que no dependen de las pruebas.",
      "¿Cómo conviene hablar de que una persona se ha duchado?|«Mucha gente se ducha, veamos qué se puede hacer»|«¿Por qué te has duchado antes de venir a vernos?»|«Eso complica las cosas, era mejor no lavarse»|Lavarse es una reacción muy frecuente. La pregunta con «por qué» suena a reproche.",
      "¿Qué diferencia hay entre el parte de lesiones y la denuncia?|El parte lo envía el personal sanitario|El parte exige la firma de la persona|El parte sustituye a la denuncia|El parte se remite aunque ella no denuncie, y no equivale a denunciar. Ella decide si denuncia.",
      "Una persona pregunta cuánto tiempo guardarán sus muestras. ¿Qué respuesta es la adecuada?|Consultarlo y apuntarle la respuesta|Decirle que se guardan siempre un año|Decirle que se destruyen sin denuncia|El plazo depende del protocolo de cada lugar. Interesa saberlo por si decide denunciar meses después."
    ],
    inc: [
      "Sobre los plazos orientativos de las muestras|La sangre sirve para tóxicos hasta 5 días|La orina sirve para tóxicos hasta 5 días|El pelo se estudia semanas después|La sangre es útil hasta 48 horas. La orina, hasta 5 días, y el pelo, a partir de las 4-6 semanas."
    ],
    seq: [
      "Ventana de búsqueda de tóxicos, de la más corta a la más tardía|Sangre, hasta 48 horas>Orina, hasta 5 días>Pelo, a partir de 4-6 semanas"
    ],
    cls: [] },
  { t: "Los centros de crisis",
    tip: "En España, los centros de crisis 24 horas de la LO 10/2022 son gratuitos, confidenciales y no exigen denuncia, pero hay que comprobar su horario y a quién atienden. Esa ley se aplica a mujeres, niñas y niños. Un hombre adulto cuenta con el Código Penal, la sanidad y las Oficinas de Asistencia a las Víctimas. La derivación acompañada evita el peregrinaje.",
    v: [
      "Centro de crisis 24 horas=Recurso gratuito y confidencial con atención psicológica, jurídica y social",
      "Derivación acompañada=Contactar con el recurso junto a la persona y comprobar que ha llegado",
      "016=Información sobre violencia contra las mujeres, para ellas y su entorno",
      "Artículo 35=Precepto de la LO 10/2022 que prevé la atención psicológica, jurídica y social 24 horas",
      "Artículo 33.4=Da a los centros de crisis la consideración de servicio esencial en la LO 10/2022",
      "Artículo 36=Mismos derechos para mujeres en situación administrativa irregular",
      "Oficina de Asistencia=Orienta y acompaña en el proceso, para cualquier delito y sexo",
      "Peregrinaje=Cada ventanilla pide el relato entero y manda a la siguiente"
    ],
    g: [
      "En España, la LO 10/2022 se aplica a mujeres, niñas y ___.|niños|hombres|parejas",
      "Los centros de crisis atienden también a familiares y personas del ___.|entorno|juzgado|hospital",
      "Repetir el relato sin necesidad en cada ventanilla es una forma de victimización ___.|secundaria|primaria|terciaria",
      "Según la ley española, los centros de crisis tienen la consideración de servicio ___.|esencial|opcional|judicial",
      "Antes de dar el teléfono de un recurso conviene ___ que contestan.|comprobar|suponer|prometer"
    ],
    tf: [
      "En España, para acudir a un centro de crisis hay que haber denunciado.|F|La LO 10/2022 no pone la denuncia como condición para acudir.",
      "En España, un hombre adulto agredido puede acudir a las Oficinas de Asistencia a las Víctimas.|V",
      "En España, un hombre adulto agredido está cubierto por todos los recursos de la LO 10/2022.|F|Esa ley se aplica a mujeres, niñas y niños. A él le protegen el Código Penal, el Estatuto de la víctima y la sanidad.",
      "Que la ley española prevea atención 24 horas no evita tener que comprobar el horario real de cada centro.|V"
    ],
    q: [
      "Alba, mujer trans, teme que en el centro de crisis no la traten bien. ¿Qué hace su médica?|Pedir permiso para llamar y dar sus pronombres|Entregarle un folleto con todos los recursos|Contar los detalles de la agresión por teléfono|Es una derivación acompañada: se acuerda qué se cuenta, se pide una cita y se ofrece otra propia.",
      "Un hombre adulto pide ayuda en España. ¿Qué se hace antes de derivarle a un centro de crisis?|Llamar para saber si le atienden|Pedirle que presente una denuncia|Citarle con un familiar presente|Derivarle a un sitio que luego le cierra la puerta añade otro golpe, así que se llama antes.",
      "Una mujer en situación administrativa irregular teme pedir ayuda en España. ¿Qué debe saber?|Que tiene los mismos derechos|Que necesita antes un permiso|Que solo puede ir al hospital|Lo reconoce el artículo 36 de la LO 10/2022. Hay que decírselo pronto y con intérprete profesional si hace falta.",
      "¿Qué distingue la derivación acompañada de entregar un folleto?|Se llama con la persona y se comprueba si llegó|Se envía su historia completa a todos los recursos|Se deja en sus manos cada una de las gestiones|También se acuerda qué se cuenta de ella y se pide una cita con nombre y hora."
    ],
    inc: [
      "Sobre los recursos disponibles en España|El 016 está pensado para hombres agredidos|El 112 sirve ante un peligro inmediato|El hospital no exige denuncia para atender|El 016 informa sobre violencia contra las mujeres y está pensado para ellas y su entorno."
    ],
    seq: [
      "Derivación acompañada|Acordar con la persona qué se cuenta de ella>Llamar con ella delante>Pedir una cita con nombre y hora>Comprobar después si llegó"
    ],
    cls: [
      "Para quién es cada recurso en España|Para cualquier persona: 112; hospital; Oficina de Asistencia a las Víctimas|Pensado para mujeres y su entorno: 016"
    ] },
  { t: "Necesidades, ayudas y derechos laborales",
    tip: "El trabajo social no es un añadido: sin vivienda, ingresos o seguridad en el trabajo es difícil centrarse en una terapia. El plan de tres columnas reparte tareas con responsable y fecha. En España, la ayuda del artículo 41 de la LO 10/2022 y los derechos laborales del 38 requieren acreditación, pero no siempre denuncia. Se informa sin prometer: «puedes solicitarla».",
    v: [
      "Plan de tres columnas=Reparto escrito de tareas: qué se hace, quién lo hace y cuándo",
      "Acreditación=Documento que permite ejercer derechos y que no siempre requiere denuncia",
      "Artículo 41=Regula en la LO 10/2022 una ayuda económica para rentas bajas",
      "Artículo 38=Recoge en la LO 10/2022 los derechos laborales",
      "Artículo 37=Indica en la LO 10/2022 qué documentos sirven para acreditar la situación",
      "Ley 35/1995=Ayudas públicas españolas para víctimas que no se limitan a las mujeres",
      "Mapa de necesidades=Seis áreas alrededor de la persona, que decide por dónde empezar",
      "Reserva de puesto=Garantía al suspender el contrato, hasta 6 meses y prorrogable por el juez"
    ],
    g: [
      "En España, la suspensión del contrato con reserva de puesto puede prorrogarla el juez hasta ___ meses.|18|12|24",
      "En España, sin discapacidad ni personas a cargo, la ayuda del artículo 41 equivale a ___ meses de subsidio por desempleo.|seis|tres|doce",
      "En España, la ayuda económica del artículo 41 se dirige a víctimas con rentas ___.|bajas|medias|altas",
      "Un informe para adaptar un horario debe recoger ___.|solo lo pertinente|el relato completo|la identidad del agresor",
      "En España, la ayuda del artículo 41 puede prorrogarse ___.|una vez|dos veces|cada año"
    ],
    tf: [
      "En España, los derechos laborales del artículo 38 solo se acreditan con una sentencia condenatoria.|F|También sirven, entre otros, una orden de protección o un informe de los servicios sociales o especializados.",
      "Las ayudas de la Ley 35/1995 no se limitan a las mujeres.|V",
      "Un buen plan social deja todas las gestiones en manos de la persona agredida.|F|Eso es una lista de deberes. El plan reparte pocas tareas, con responsable y fecha.",
      "En España, algunas ausencias laborales pueden ser remuneradas si lo determinan los servicios sociales o de salud.|V"
    ],
    q: [
      "Carmen, cocinera, fue agredida por un compañero de otro turno. No ha denunciado y piensa dejar el empleo. ¿Qué debe saber en España?|Puede acreditar su situación sin denuncia|Necesita una sentencia para cambiar de turno|Solo le queda extinguir el contrato|El artículo 37 admite, por ejemplo, un informe de servicios sociales, y el 38 permite reordenar la jornada.",
      "¿Cómo conviene presentar una ayuda económica?|«Puedes solicitarla y te ayudamos con los papeles»|«Te corresponde, así que puedes contar con ella»|«Es mejor no pedirla hasta que acabe el juicio»|Requisitos y cuantías cambian. No conviene presentar la ayuda como algo automático.",
      "En el mapa de necesidades, ¿quién decide por qué área empezar?|La persona atendida|La trabajadora social|El equipo del centro|La valoración pregunta por cada área, pero el orden lo elige ella.",
      "Un hombre adulto pregunta por ayudas económicas públicas en España. ¿Qué vía puede explorar?|Las ayudas de la Ley 35/1995|La ayuda del artículo 41|Los derechos del artículo 38|La Ley 35/1995 no se limita a las mujeres. La LO 10/2022 se aplica a mujeres, niñas y niños."
    ],
    inc: [
      "Sobre los derechos laborales del artículo 38 en España|Obligan a contar la agresión a la empresa|Incluyen pedir un traslado o adaptar el puesto|Permiten reducir o reordenar la jornada|La persona elige cuánto contar. Basta con lo pertinente para esa gestión."
    ],
    seq: [],
    cls: [
      "Ayudas y derechos en España|Artículo 41 de la LO 10/2022: rentas por debajo del salario mínimo; prorrogable una vez; pago único o mensual|Artículo 38 de la LO 10/2022: reordenar la jornada; suspender el contrato; pedir un traslado"
    ] }
] }
);

// SAIMAP Psicología · Violencia sexual en la edad adulta · Unidades 13–16
window.COURSE.units.push(
{ n: 13, t: "Denunciar y recorrer el proceso", cap: 5, pir: "baja", mods: [
  { t: "Decidir con información",
    tip: "La decisión de denunciar corresponde a la persona adulta agredida, con información previa y sin presiones en ningún sentido. En España hace falta, como regla, su denuncia o una querella del Ministerio Fiscal, y el perdón no extingue la acción penal. Por eso el asesoramiento jurídico va antes. La atención, la terapia y algunas ayudas no exigen denunciar.",
    v: [
      "Denuncia=Comunicación de un delito a la policía, la guardia civil o el juzgado",
      "Querella del Fiscal=Vía por la que el Ministerio Fiscal inicia el proceso ponderando los intereses",
      "Artículo 191 del CP=En España, norma por la que el perdón de la víctima no extingue la acción penal",
      "Prescripción=Fin del plazo para perseguir un delito, que depende de la pena",
      "Asesoramiento jurídico previo=Orientación legal antes de decidir, reconocida en la LO 10/2022",
      "Balance por escrito=Hoja de cuatro casillas con lo que se gana y se teme al denunciar o no hacerlo",
      "Oficina de Asistencia=Servicio que orienta a víctimas de cualquier delito",
      "Artículo 544 ter.2 LECrim=Pide a las entidades asistenciales comunicar hechos de pareja o familiar conviviente"
    ],
    g: [
      "En España, si la víctima es menor o está desvalida, basta la denuncia del ___.|Fiscal|terapeuta|forense",
      "En España, el plazo orientativo de prescripción del tipo básico de agresión sexual es de ___ años.|5|10|15",
      "En España, si la víctima era menor de 18 años, el plazo de prescripción empieza a contar cuando cumple ___.|35|18|25",
      "El balance por escrito sirve para ver qué pesa y qué ___ puede resolver una abogada.|dudas|culpas|pruebas",
      "En España, si la víctima es adulta, el proceso puede iniciarse con su denuncia o con una ___ del Ministerio Fiscal.|querella|sentencia|medida"
    ],
    tf: [
      "En España, una persona adulta agredida puede recibir atención, terapia y algunas ayudas sin haber denunciado.|V",
      "En España, retirar la denuncia y perdonar al agresor obliga a detener el proceso penal.|F|El perdón no extingue la acción penal en estos delitos, y el proceso puede continuar aunque ella no quiera seguir.",
      "Como los plazos de prescripción son largos, esperar es neutro para la investigación.|F|Un plazo largo no hace neutra la espera, porque algunas pruebas se pierden. Se dice como dato, no como amenaza.",
      "Si hay riesgo vital o menores en peligro, el profesional puede tener que comunicarlo aunque la persona no quiera denunciar.|V"
    ],
    q: [
      "Una paciente cuenta que un conocido la agredió hace un mes y pregunta: «¿Tú qué harías?». ¿Qué respuesta es más adecuada?|Informarla y ayudarla a pensar sus dudas|Animarla a denunciar para proteger a otras|Aconsejarle que espere a estar más fuerte|El profesional no decide por ella: informa, ordena las dudas y facilita el asesoramiento jurídico.",
      "¿Qué problema tiene la frase «tienes que denunciar, si no lo hará a otra»?|Carga sobre ella la conducta del agresor|Revela datos del proceso a un tercero|Promete una condena que no es segura|La responsabilidad de nuevas agresiones es de quien agrede, no de quien decide si denuncia.",
      "En España, ¿por qué conviene el asesoramiento jurídico antes de denunciar?|Después, el proceso no dependerá solo de ella|La terapia queda suspendida al hacerlo|Sin abogada no se admite la denuncia|Una vez en marcha, el perdón no extingue la acción penal. Conviene saberlo antes de elegir.",
      "Un hombre agredido por su pareja conviviente pide a un centro asistencial que no conste nada. En España, ¿qué cambia en este caso?|La ley pide al centro comunicar los hechos|El centro debe esperar a que él denuncie|El centro solo informa a la familia|Con pareja, expareja o familiar conviviente, el artículo 544 ter.2 de la LECrim pide comunicarlo. Conviene consultar el protocolo."
    ],
    inc: [
      "Sobre la decisión de denunciar en España|El psicólogo debe recomendar siempre la denuncia|La víctima puede informarse antes de denunciar|El plazo de prescripción depende de la pena|Recomendar siempre la denuncia es una trampa típica. La decisión es de la persona adulta, informada y sin presiones."
    ],
    seq: [],
    cls: [
      "Prescripción orientativa en España|10 años: tipo básico con agravantes|15 años: violación sin agravantes|20 años: violación con agravantes; violación de la mujer que es o ha sido pareja del agresor"
    ] },
  { t: "El recorrido paso a paso",
    tip: "El proceso penal español se resume en denuncia, instrucción, decisión sobre si hay base para juzgar, juicio oral, sentencia, y recursos y ejecución. Un archivo por falta de pruebas no significa que la persona mintiera. La orden de protección solo cabe con pareja, expareja o entorno familiar. En los demás casos se recurre al artículo 544 bis. La terapia no tiene por qué esperar.",
    v: [
      "Instrucción=Fase de investigación judicial: declaraciones, forense, pruebas y medidas",
      "Archivo=Fin de la causa sin juicio, a menudo por falta de pruebas",
      "Juicio oral=Fase en la que se practican las pruebas ante el tribunal",
      "Sentencia=Resolución que condena o absuelve",
      "Ejecución=Cumplimiento de la pena y trámite de la indemnización tras la condena firme",
      "Orden de protección=Medida para casos de pareja, expareja o entorno familiar",
      "Medidas del 544 bis=Alejamiento o incomunicación, también si el agresor no es pareja ni familiar",
      "Hoffman et al. (2025)=Reunieron 36 trabajos y 288.066 casos de Estados Unidos"
    ],
    g: [
      "En España, las medidas de protección se piden en la fase de ___.|instrucción|ejecución|sentencia",
      "En España, si el agresor es un vecino, la vía habitual para pedir protección es el artículo ___ de la LECrim.|544 bis|544 ter|173.2",
      "En los trabajos de Estados Unidos reunidos por Hoffman et al., de media el ___ de los casos terminó en condena.|8,28 %|19,58 %|27,25 %",
      "Para manejar la incertidumbre ayuda dividir el proceso en tramos y ocuparse ___.|solo del siguiente|primero del último|de todos a la vez",
      "La pérdida de casos entre la denuncia y la condena no mide cuántos eran ___.|ciertos|graves|recientes"
    ],
    tf: [
      "En España, la orden de protección del artículo 544 ter puede pedirse frente a cualquier agresor.|F|Solo cabe con pareja, expareja o el entorno familiar del artículo 173.2. En los demás casos se usa el 544 bis.",
      "Un auto de archivo por falta de pruebas no afirma que la denuncia fuera falsa.|V",
      "Los porcentajes de Hoffman et al. (2025) sirven para estimar las condenas en España.|F|Proceden de Estados Unidos, con otro sistema y una variación enorme entre estudios. No se pueden trasladar.",
      "La terapia puede empezar y avanzar mientras el proceso penal sigue abierto.|V"
    ],
    q: [
      "Un paciente recibe un auto de archivo y concluye: «El juez cree que miento». ¿Qué hace primero su terapeuta?|Leer con él el documento, si lo permite|Recomendarle que recurra cuanto antes|Pedirle que repase su declaración|El texto suele hablar de falta de pruebas, no de falsedad. El recurso y su plazo se consultan con la abogada.",
      "Una mujer agredida por un compañero de trabajo pregunta en España por la «orden de protección». ¿Qué conviene explicarle?|Que su vía es el artículo 544 bis|Que la orden se concede siempre|Que no existe ninguna medida para ella|Si el agresor no es pareja ni entorno familiar, se pide alejamiento o incomunicación por el artículo 544 bis.",
      "¿Qué frase prepara mejor las expectativas sobre el proceso?|«No sé cómo acabará, sí qué viene ahora»|«Con lo que cuentas, la condena es segura»|«Casi nada llega a juicio, no te ilusiones»|Se preparan las expectativas sin prometer un resultado y sin apagar la esperanza.",
      "¿Qué ilustran los datos de Hoffman et al. (2025)?|Que hay muchos pasos hasta la condena|Que abundan las denuncias inventadas|Que España condena menos que otros|La idea general es la pérdida de casos en el camino, que no mide la veracidad de las denuncias."
    ],
    inc: [
      "Sobre el recorrido judicial en España|El juicio oral se celebra antes de la instrucción|La persona recibe una copia de su denuncia|Las partes pueden recurrir la sentencia|La instrucción, o fase de investigación, va antes. El juicio oral solo se abre si hay base para juzgar."
    ],
    seq: [
      "Recorrido judicial simplificado en España|Denuncia>Instrucción>Decisión sobre si hay base para juzgar>Juicio oral>Sentencia>Recursos y ejecución"
    ],
    cls: [
      "Vía habitual de protección en España|Orden de protección (544 ter): pareja; expareja; entorno familiar del artículo 173.2|Medidas del 544 bis: vecino; jefe; persona recién conocida"
    ] },
  { t: "Derechos que conviene conocer",
    tip: "En España, la Ley 4/2015 protege a las víctimas de cualquier delito, sea cual sea su sexo. Incluye información desde el primer contacto, acompañante, evitar el contacto con el infractor y declarar el menor número de veces posible. La mayoría de estas medidas hay que pedirlas, y mejor antes del día señalado. Informar es un derecho, no una obligación de escuchar.",
    v: [
      "Estatuto de la víctima=Ley 4/2015, con derechos para víctimas de cualquier delito y sexo",
      "Entender y ser entendida=Derecho que obliga a usar lenguaje claro y ofrecer apoyos",
      "Artículo 20=En la Ley 4/2015, derecho a no coincidir con el infractor",
      "Artículo 21=En la Ley 4/2015, derecho a declarar el menor número de veces posible",
      "Vista a puerta cerrada=Celebración del juicio sin público, que el tribunal puede acordar",
      "Artículo 681 LECrim=Prohíbe difundir la identidad de la víctima de violencia sexual",
      "Artículo 709 LECrim=Permite limitar preguntas sobre la vida íntima sin relevancia para los hechos",
      "Lectura fácil=Apoyo que puede necesitar una persona con discapacidad intelectual"
    ],
    g: [
      "En España, la Ley 4/2015 protege a las víctimas de ___.|cualquier delito|delitos sexuales|violencia de género",
      "En España, la víctima de un delito sexual puede pedir que la entreviste una persona de su mismo ___.|sexo|origen|entorno",
      "En España, las Oficinas de Asistencia a las Víctimas ___ denuncia previa.|no exigen|sí exigen|tramitan solo con",
      "En España, el derecho a la información existe desde ___.|el primer contacto|la apertura del juicio|la sentencia firme",
      "Para una persona sorda conviene un intérprete que no sea ___.|familiar|titulado|profesional"
    ],
    tf: [
      "En España, el Estatuto de la víctima del delito solo ampara a las mujeres.|F|La Ley 4/2015 protege a las víctimas de cualquier delito, sea cual sea su sexo.",
      "En España, difundir la identidad de la víctima de un delito de violencia sexual está prohibido en todo caso.|V",
      "En España, la mayoría de las medidas de protección en el juzgado se aplican sin necesidad de solicitarlas.|F|Un derecho escrito no se aplica solo. La mayoría hay que pedirlas, mejor antes del día señalado.",
      "Una persona puede preferir que las notificaciones del proceso lleguen a su abogada.|V"
    ],
    q: [
      "Una joven teme cruzarse con el acusado el día que declara en un juzgado español. ¿Qué ayuda más?|Solicitar por escrito que se evite el contacto|Aconsejarle que llegue tarde a la vista|Pedir al juzgado que otra persona declare por ella|Evitar el contacto con el infractor es un derecho (artículo 20), y conviene pedirlo antes a través de la abogada.",
      "Una paciente teme que en el juicio «saquen todo su pasado». En España, ¿qué es correcto decirle?|Que el tribunal puede limitar esas preguntas|Que nadie le hará preguntas molestas|Que esas preguntas son siempre obligadas|El artículo 709 permite limitar preguntas íntimas irrelevantes, pero no garantiza que ninguna moleste.",
      "En España, un hombre adulto agredido pregunta por la asistencia jurídica gratuita de la LO 10/2022. ¿Qué es correcto decirle?|Que la Oficina de Asistencia le indicará sus vías|Que esa ley se la reconoce también a él|Que la tendrá cuando haya sentencia firme|Esa ley la reconoce a las víctimas que incluye, y no incluye a los hombres adultos. La Oficina informa de otras vías.",
      "En España, ¿qué derecho corresponde al artículo 6 de la Ley 4/2015?|Copia de la denuncia y traducción|Evitar el contacto con el infractor|Sala adaptada y misma entrevistadora|Conviene pedir la copia antes de marcharse. El contacto está en el artículo 20, y la sala adaptada, en el 25."
    ],
    inc: [
      "Sobre los derechos de la víctima en España|Recibir todas las noticias del caso es obligatorio|Puede acompañarla una persona de su elección|Las oficinas de asistencia son gratuitas|Informar es un derecho, no una obligación de escuchar. Hay quien prefiere no recibir ciertos avisos."
    ],
    seq: [],
    cls: [
      "¿Qué norma española lo recoge?|Ley 4/2015: acompañante de su elección; copia de la denuncia; declarar pocas veces|LECrim: juicio a puerta cerrada; límite a preguntas íntimas; prohibición de difundir la identidad"
    ] },
  { t: "Acompañar sin ensayar el relato",
    tip: "Quien acompaña a una declaración sostiene a la persona y no interviene en lo que cuenta. Se preparan la situación, las pausas y la calma, nunca el relato. La memoria es influible y una corrección bienintencionada puede contaminar el testimonio y dañar la causa. Después se descansa, se deja un plan y no se promete ningún resultado.",
    v: [
      "Contaminación del testimonio=Alteración del relato por sugerencias, ensayos o correcciones de otras personas",
      "Antes de declarar=Momento de visitar el lugar, saber quién es quién y practicar la calma",
      "Durante la declaración=Momento de estar presente sin responder, asentir ni negar con la cabeza",
      "Después de declarar=Momento de descansar, comer algo y dejar una cita cercana",
      "«No lo recuerdo»=Frase que se puede preparar porque no toca los hechos",
      "Lagunas de memoria=Huecos frecuentes en el recuerdo de un estrés extremo",
      "Posible testigo=Papel que puede recaer en quien escuchó primero lo ocurrido",
      "Campbell (2006)=Estudio cuasiexperimental sobre la presencia de una defensora en dos hospitales"
    ],
    g: [
      "Antes de una declaración se puede practicar cómo pedir ___.|una pausa|una condena|disculpas",
      "Rellenar una laguna por complacer es ___ reconocerla.|peor que|mejor que|igual que",
      "Durante la declaración, lo jurídico corresponde a la ___.|abogada|terapeuta|acompañante",
      "El estudio de Campbell (2006) se refiere a la atención ___.|inicial|pericial|penitenciaria",
      "Antes de elegir acompañante conviene consultar a la abogada, porque esa persona podría ser llamada como ___.|testigo|perito|fiscal"
    ],
    tf: [
      "Decir «no lo recuerdo» cuando no se recuerda es preferible a completar el hueco.|V",
      "Señalar una contradicción a la paciente para que la arregle antes de declarar refuerza su testimonio.|F|Puede contaminar el testimonio y dañar la causa cuando la otra parte pregunte por ello.",
      "Asentir discretamente durante la declaración es una forma válida de apoyo.|F|Durante la declaración no se responde por ella ni se hacen gestos. Se está presente.",
      "Si hay antecedentes de ideas de suicidio, después de declarar se pregunta por ellas de forma directa.|V"
    ],
    q: [
      "La víspera del juicio, una paciente pide: «Hazme de fiscal y me corriges». ¿Qué le ofrece su terapeuta?|Ensayar cómo pedir que repitan una pregunta|Ordenar con ella los hechos por fechas|Practicar solo las respuestas difíciles|Se preparan la situación y la calma. Ordenar o ensayar respuestas toca el relato y puede contaminarlo.",
      "Tras declarar, un hombre repite: «¿Por qué no dije aquello?». ¿Qué respuesta es más adecuada?|«Si falta algo, se lo decimos a tu abogada»|«Vamos a revisar cada respuesta que diste»|«Tranquilo, seguro que le van a condenar»|No se analiza respuesta por respuesta ni se promete un resultado. Lo importante se traslada a la abogada.",
      "¿Cuál es la razón psicológica para no ensayar el relato?|La memoria es influible por sugerencias|El recuerdo intenso es siempre exacto|Hablar de lo ocurrido agrava los síntomas|Una corrección bienintencionada puede alterar el recuerdo. Es lo más cercano a lo que preguntaría el PIR.",
      "¿Qué límite tiene el estudio de Campbell (2006)?|Es cuasiexperimental y no trata del juicio|Se hizo sin ningún grupo de comparación|Halló más malestar con la defensora|Se realizó en dos hospitales de Estados Unidos y se refiere a la atención inicial."
    ],
    inc: [
      "Sobre acompañar a una declaración|Conviene sugerir palabras para aclarar el relato|Es útil visitar antes el lugar si es posible|No se comenta el testimonio en el descanso|Sugerir palabras u ordenar los hechos puede contaminar el testimonio, aunque la intención sea buena."
    ],
    seq: [],
    cls: [
      "Tareas de quien acompaña|Antes: explicar quién es quién; concretar qué llevar; practicar la respiración|Durante: estar presente; no hacer gestos|Después: comer algo; dejar un plan para la tarde"
    ] }
] },
{ n: 14, t: "Prueba, peritaje y reparación", cap: 5, pir: "baja", mods: [
  { t: "La declaración como prueba",
    tip: "No tener lesiones no descarta una violación. En España, la declaración de la víctima puede bastar para condenar si el tribunal lo motiva bien, con tres criterios que son orientaciones y no requisitos. La angustia al declarar no es una señal válida de veracidad. La presunción de inocencia rige siempre: se decide si hay prueba suficiente, no si la víctima merece crédito.",
    v: [
      "Criterios orientativos=Pautas del Supremo para valorar la declaración de la víctima, sin ser requisitos",
      "Incredibilidad subjetiva=Posible móvil ajeno, como un interés o una enemistad previa",
      "Verosimilitud=Lógica del relato y apoyo en algún elemento externo",
      "Persistencia=Mantenimiento de lo esencial del relato a lo largo del tiempo",
      "Dato periférico=Elemento externo que apoya un relato, como un mensaje o un parte médico",
      "Presunción de inocencia=Garantía por la que solo se condena si hay prueba suficiente",
      "Nitschke et al. (2019)=Metaanálisis que halló que se cree más a quien muestra angustia",
      "Fuentes secundarias=Reseñas de jurisprudencia por las que se conoce aquí la doctrina del Supremo"
    ],
    g: [
      "En la Macroencuesta 2024, de las mujeres de 16 o más años en España violadas alguna vez fuera de la pareja, tuvo lesiones físicas de cualquier tipo el ___.|33,8 %|12,2 %|87,8 %",
      "El criterio de persistencia pide que se mantenga lo ___ del relato.|esencial|literal|emocional",
      "Un parte médico o una amiga que la vio llegar son ejemplos de dato ___.|periférico|directo|pericial",
      "Las contradicciones menores en testimonios reales son ___.|esperables|decisivas|excluyentes",
      "En España, para que la declaración de la víctima baste, el tribunal debe ___ bien su decisión.|motivar|aplazar|resumir"
    ],
    tf: [
      "En España, la declaración de la víctima puede bastar para condenar si el tribunal lo motiva bien.|V",
      "Los tres criterios del Tribunal Supremo deben cumplirse todos para que haya condena.|F|Son orientaciones para valorar y motivar, no requisitos que haya que cumplir uno a uno.",
      "Sentir rabia hacia el agresor resta valor a la declaración por falta de credibilidad subjetiva.|F|El criterio se refiere a un móvil ajeno, como un interés o una enemistad previa. La rabia no resta valor.",
      "Un relato con lagunas no prueba ni la verdad ni la mentira.|V"
    ],
    q: [
      "Tras declarar con serenidad, una paciente teme haberlo estropeado por no llorar. ¿Qué le aclara su psicóloga?|Que no hay una forma correcta de declarar|Que el tribunal valorará bien su calma|Que debería mostrar más emoción en el juicio|La expresión emocional no indica veracidad. La psicóloga no aventura cómo lo verá el tribunal.",
      "Un tribunal español cuenta con un mensaje enviado aquella noche a una amiga. ¿Qué papel puede tener?|Dato periférico que apoya el relato|Prueba directa que sustituye al relato|Indicio de un móvil ajeno a los hechos|La verosimilitud pregunta por la lógica del relato y por algún dato periférico. No exige testigo directo.",
      "¿Qué decide un juicio penal?|Si hay prueba suficiente para condenar|Si la víctima merece crédito como persona|Si los síntomas confirman los hechos|Son preguntas distintas. Conviene explicarlo pronto, porque una absolución se vive como un «no te creen».",
      "¿Qué sesgo mostró el metaanálisis de Nitschke et al. (2019)?|Creer más a quien muestra angustia|Creer menos a quien tarda en contarlo|Creer más a quien da muchos detalles|También aparecía entre profesionales de la justicia, aunque la angustia no es una señal válida de veracidad."
    ],
    inc: [
      "Sobre la declaración como prueba|La ausencia de lesiones descarta una violación|La verosimilitud no exige un testigo directo|Alguien puede reír por nervios y decir la verdad|Muchas agresiones no dejan lesiones. No tenerlas no descarta una violación."
    ],
    seq: [],
    cls: [
      "Criterios orientativos del Supremo|Incredibilidad subjetiva: interés ajeno; enemistad previa|Verosimilitud: relato lógico; dato periférico|Persistencia: lo esencial se mantiene en el tiempo"
    ] },
  { t: "Terapeuta y perito no son lo mismo",
    tip: "El terapeuta ayuda y su información procede sobre todo de la persona. El perito responde a una pregunta del procedimiento, con imparcialidad, hipótesis alternativas y varias fuentes. No se mezclan los dos papeles con la misma persona. Tener TEPT no prueba la agresión, y no tenerlo no la descarta. El CBCA no es un detector de mentiras.",
    v: [
      "Terapeuta=Profesional que apoya, trata y describe la evolución de la persona",
      "Perito=Profesional imparcial que contrasta hipótesis y expone método y límites",
      "Informe clínico=Documento sobre estado, tratamiento y evolución, sin afirmar que los hechos ocurrieran",
      "Peritaje psicológico=Evaluación con hipótesis alternativas que responde a una pregunta judicial",
      "CBCA=Análisis del contenido de un testimonio, sin punto de corte",
      "«La paciente refiere»=Fórmula correcta para atribuir el relato a quien lo cuenta",
      "Daño al proyecto de vida=Estudios que se abandonan o trabajo que se deja a causa de lo ocurrido",
      "Valoración forense integral=Unidades españolas que reúnen a varias disciplinas para evaluar el daño"
    ],
    g: [
      "Decir «te creo» es una postura ___ de apoyo.|clínica|pericial|judicial",
      "El perito ha de ser ___ aunque lo proponga una parte.|imparcial|terapéutico|confidencial",
      "La simulación de síntomas se valora con ___.|varias pruebas y fuentes|una entrevista breve|la intuición experta",
      "En Amado et al. (2016), el CBCA diferenciaba en promedio entre ___ de relatos en adultos.|grupos|autores|idiomas",
      "En la historia clínica se anotan datos sobrios y necesarios, sin ___.|conjeturas|síntomas|fechas"
    ],
    tf: [
      "La terapeuta de una paciente es la mejor perito para su caso porque la conoce más.|F|Si asume los dos papeles pierde imparcialidad y arriesga la terapia. No se mezclan con la misma persona.",
      "«Presenta síntomas compatibles con un TEPT» es una redacción correcta si se ha evaluado.|V",
      "Un diagnóstico de TEPT demuestra que la agresión ocurrió.|F|Tener TEPT no prueba la agresión, y no tenerlo no la descarta. Es la trampa típica de esta unidad.",
      "Que dos grupos de relatos difieran con el CBCA no permite dictaminar sobre una persona concreta.|V"
    ],
    q: [
      "Una abogada pide a la terapeuta «un informe que diga que es verdad». ¿Qué es lo adecuado?|Ofrecer un informe clínico y explicar su límite|Redactarlo, porque ella cree a su paciente|Negarse a emitir cualquier informe escrito|Puede describir relato atribuido, síntomas y evolución. Un informe que se excede es fácil de desmontar.",
      "¿Qué redacción corresponde a un buen informe clínico?|«Refiere una agresión y presenta insomnio»|«Fue agredida, como prueban sus síntomas»|«Dice la verdad, según su forma de narrar»|Atribuye el relato a la persona y describe síntomas, sin dar por probados los hechos ni calificar el delito.",
      "Una paciente pregunta por qué su informe pone «refiere», como si dudaran. ¿Qué se le explica?|Que es la manera de citar a cualquier paciente|Que el informe todavía no es definitivo|Que el juzgado obliga a expresar dudas|Atribuir el relato no expresa desconfianza. Es la fórmula correcta en cualquier informe clínico.",
      "¿Qué tarea corresponde al perito y no al terapeuta?|Contrastar hipótesis alternativas|Apoyar a la persona en el proceso|Describir la evolución del tratamiento|El perito responde a una pregunta judicial con varias fuentes, y expone su método y sus límites."
    ],
    inc: [
      "Sobre el peritaje psicológico|El CBCA detecta mentiras con un punto de corte|El perito puede estudiar el daño psíquico|El perito contrasta varias fuentes de información|El CBCA no tiene punto de corte, y sus resultados en adultos no se generalizan a cualquier contexto."
    ],
    seq: [],
    cls: [
      "¿De quién es la tarea?|Terapeuta: apoyar y tratar; describir la evolución; cuidar la alianza|Perito: ser imparcial ante las partes; contrastar hipótesis; responder a una pregunta judicial"
    ] },
  { t: "Denuncias falsas: qué dicen los datos",
    tip: "Una denuncia es falsa solo cuando se demuestra que el hecho no ocurrió. No probada, archivada, absolución o dejar de colaborar son otra cosa. Las falsas confirmadas son una minoría: un 5,2 % en Ferguson y Malouff (2016) y un 5,9 % en Lisak et al. (2010). Existen, pero la tasa total se desconoce, y ninguna cifra decide un caso concreto.",
    v: [
      "Denuncia falsa=Aquella en la que se demuestra que el hecho denunciado no ocurrió",
      "Denuncia no probada=Aquella sin prueba suficiente en un sentido ni en otro",
      "Ferguson y Malouff (2016)=Metaanálisis de 7 estudios con un 5,2 % de falsas confirmadas",
      "Lisak et al. (2010)=Analizaron 136 casos comunicados a una universidad de Estados Unidos",
      "Del 2 al 10 %=Proporción en la que situó Lisak las falsas al comparar estudios",
      "Temor a no ser creída=Motivo del 21,4 % de las violadas fuera de la pareja que no denunciaron (Macroencuesta 2024)",
      "Tasa total de falsas=Dato que se desconoce, porque muchos casos no se pueden aclarar",
      "Porcentaje=Dato que describe un conjunto y no decide un caso concreto"
    ],
    g: [
      "En el metaanálisis de Ferguson y Malouff, el 5,2 % se refiere a denuncias falsas ___.|confirmadas|sospechadas|totales",
      "En el metaanálisis de Ferguson y Malouff, el intervalo iba del 3,0 al ___.|8,9 %|5,9 %|21,4 %",
      "El 94,8 % restante del metaanálisis incluye casos demostrados y casos ___.|sin aclarar|inventados|prescritos",
      "En la Macroencuesta 2024, de las mujeres de 16 o más años en España violadas fuera de la pareja, denunció el ___.|9,9 %|21,4 %|33,8 %",
      "Una coartada que demuestra que el hecho no pudo ocurrir lleva a la categoría de denuncia ___.|falsa|archivada|no probada"
    ],
    tf: [
      "Una denuncia archivada por falta de pruebas se cuenta correctamente como denuncia falsa.|F|Son categorías distintas. Falsa exige demostrar que el hecho no ocurrió.",
      "Los autores del metaanálisis de 2016 avisan de que el total de falsas podría ser mayor que las confirmadas.|V",
      "Afirmar que no existen denuncias falsas es la lectura más prudente de los datos.|F|Existen y negarlo es otro error. Son una minoría de lo comprobado, y la tasa total se desconoce.",
      "El 5,2 % de Ferguson y Malouff no es una estimación para España.|V"
    ],
    q: [
      "En un curso, un asistente dice que la mitad de las denuncias son mentira «porque la mitad se archivan». ¿Qué hace la formadora?|Aclarar en qué se distinguen las categorías|Responder que nadie inventa algo así|Darle la razón con matices estadísticos|El error está en contar archivos como falsas. Tampoco vale el extremo opuesto: existen y son minoría.",
      "¿Qué uso de los datos es incorrecto?|Dar por probado el 94,8 % restante|Decir que las confirmadas son minoría|Reconocer que el total se desconoce|El resto incluye casos demostrados y casos sin aclarar. Tratarlo como probado es un error.",
      "Un hombre deja de colaborar con el juzgado por agotamiento. ¿Qué indica eso sobre su denuncia?|Nada sobre si era cierta o falsa|Que probablemente era falsa|Que el hecho no pudo ocurrir|No seguir adelante es una categoría propia y no permite concluir que la denuncia fuera falsa.",
      "¿Para qué sirve el porcentaje de denuncias falsas ante un caso concreto?|Para nada, cada caso se investiga|Para calcular la credibilidad inicial|Para inclinar la decisión del tribunal|Un porcentaje describe un conjunto. No autoriza a dudar por sistema ni sirve de prueba contra nadie."
    ],
    inc: [
      "Sobre las denuncias falsas|Se detectan bien con la intuición profesional|Las confirmadas son una minoría en los estudios|Su frecuencia total no se conoce con exactitud|Existen, son minoría y no se detectan por intuición. Hace falta investigar y demostrar que el hecho no ocurrió."
    ],
    seq: [],
    cls: [
      "¿Es una denuncia falsa?|Falsa: se demuestra que el hecho no ocurrió; una coartada lo hace imposible|No equivale a falsa: archivo; absolución; no seguir adelante; falta de pruebas"
    ] },
  { t: "Reparar, con sentencia o sin ella",
    tip: "Reparar es reconocer el daño y compensarlo en lo posible. En España, la LO 10/2022 incluye indemnización, reparación simbólica y garantías de no repetición, y la mediación está vedada en la violencia sexual. Una posible absolución se prepara antes de la sentencia: «no probado» no es «no ocurrió». La terapia no depende de la sentencia.",
    v: [
      "Reparación=Reconocer el daño y compensarlo con dinero, medidas simbólicas y garantías",
      "Indemnización=Compensación que cubre, entre otros, el daño físico, psicológico y moral",
      "Reparación simbólica=Medidas como el reconocimiento público del daño",
      "Garantías de no repetición=Medidas como los programas para prevenir la reincidencia",
      "Justicia restaurativa=Proceso preparado en el que participan víctima y responsable",
      "RESTORE=Programa de Estados Unidos que llevó lo restaurativo a algunos delitos sexuales",
      "Mediación=En España, vía vedada en la violencia sexual por la Ley 4/2015",
      "Anticipar=Hablar antes de la sentencia de los resultados posibles y de los apoyos"
    ],
    g: [
      "En España, la mediación y la conciliación están ___ en la violencia sexual.|vedadas|recomendadas|subvencionadas",
      "Quienes critican la justicia restaurativa temen la presión y el desequilibrio de ___.|poder|edad|información",
      "Una posible absolución se prepara ___ de la sentencia.|antes|después|a partir",
      "Tras una condena también puede aparecer un ___ inesperado.|vacío|olvido|diagnóstico",
      "En España, la indemnización de la LO 10/2022 debe cubrir también la pérdida de ___.|oportunidades|credibilidad|confianza"
    ],
    tf: [
      "Muchas supervivientes hablan de justicia en un sentido que no se agota en la condena.|V",
      "En España, un psicólogo puede organizar un encuentro con el agresor para cerrar heridas si la víctima lo pide.|F|La mediación está vedada en la violencia sexual, y no debe organizar por su cuenta un encuentro.",
      "Una absolución por falta de prueba suficiente significa que el hecho no ocurrió.|F|«No probado» no es «no ocurrió». Es la idea que se trabaja al separar los planos.",
      "El tratamiento de la culpa y de los síntomas puede terminar sin que haya habido condena.|V"
    ],
    q: [
      "Un paciente gay oye la absolución del hombre al que denunció y dice: «Oficialmente no pasó». ¿Qué hace su terapeuta?|Recordarle qué significa la sentencia y qué no|Recomendarle que recurra sin perder tiempo|Animarle a olvidarlo y a pasar página|«No probado» no es «no ocurrió». Sobre el recurso informa la abogada, y la terapia continúa.",
      "Falta un mes para la sentencia. ¿Qué intervención es más adecuada?|Hablar de los resultados y planificar apoyos|Evitar el tema para no aumentar la ansiedad|Pausar la terapia hasta conocer el fallo|Anticipar los escenarios y saber quién estará con ella ese día forma parte de la preparación.",
      "¿Qué argumento usan los defensores de la justicia restaurativa?|Que da voz a la víctima|Que evita todo riesgo de presión|Que sustituye a la indemnización|Quienes la critican, en cambio, temen la presión y el desequilibrio de poder. Es un tema en debate.",
      "¿Por qué no conviene atar la recuperación al fallo del tribunal?|Deja a la persona en manos ajenas|Impide que la abogada pueda recurrir|Hace que el tribunal dude del relato|Volvería a depender de una decisión ajena. Muchas metas se pueden trabajar desde hoy."
    ],
    inc: [
      "Sobre la reparación|Consiste en devolver las cosas a su estado previo|Puede incluir el reconocimiento público del daño|En España la LO 10/2022 la entiende en sentido amplio|Devolver las cosas a su sitio no es posible. Reparar es reconocer el daño y compensarlo en lo posible."
    ],
    seq: [
      "Preparar y atender una posible absolución|Anticipar los resultados y los apoyos>Sostener la rabia o el vacío>Separar «no probado» de «no ocurrió»>Informar del recurso a través de la abogada"
    ],
    cls: [
      "Vías de reparación en la LO 10/2022 (España)|Indemnización: daño moral; daños materiales; tratamiento|Medidas simbólicas y garantías: reconocimiento público del daño; protección frente a represalias; prevenir la reincidencia"
    ] }
] },
{ n: 15, t: "Prevenir la agresión", cap: 6, pir: "baja", mods: [
  { t: "Qué programas cambian la conducta",
    tip: "La prevención se ordena por el momento en que actúa: primaria, secundaria y terciaria. Un programa se valora por la conducta que cambia, no solo por las actitudes. En la revisión de DeGue et al. (2014), ninguna charla breve demostró con rigor menos conducta violenta, y solo tres estrategias lo lograron. «Sin efecto demostrado» no significa «inútil demostrado».",
    v: [
      "Prevención primaria=La que actúa antes, para que la agresión no llegue a producirse",
      "Prevención secundaria=Respuesta inmediata que limita el daño tras la agresión",
      "Prevención terciaria=Trabajo a largo plazo: recuperación y evitar la reincidencia",
      "Safe Dates=Programa escolar sobre violencia en el noviazgo adolescente",
      "Shifting Boundaries=Programa cuya parte sobre el edificio escolar redujo la violencia",
      "Ley VAWA=Medida legal de 1994 en Estados Unidos con financiación asociada",
      "DeGue et al. (2014)=Revisión de 140 evaluaciones de programas de prevención",
      "Perpetración=Conducta de agredir, distinta de las actitudes y de la victimización"
    ],
    g: [
      "Lo que separa los niveles de prevención es el ___ en que se actúa.|momento|lugar|formato",
      "En DeGue et al. (2014), solo ___ estrategias demostraron con rigor una reducción de la conducta violenta.|tres|siete|catorce",
      "En Wright et al. (2020), los programas para hombres produjeron una mejora ___ de las actitudes.|pequeña|grande|nula",
      "En la definición clásica, la detección y el tratamiento precoces son prevención ___.|secundaria|primaria|terciaria",
      "Safe Dates y Shifting Boundaries se estudiaron con ___.|adolescentes|universitarios|trabajadores"
    ],
    tf: [
      "Que un programa mejore las actitudes equivale a que reduzca las agresiones.|F|Son resultados distintos. Muchas charlas cambian conocimientos o actitudes sin reducir la conducta violenta.",
      "El estudio de Taylor et al. (2015) encontró menos acoso y violencia a los 6 meses, pero también un resultado anómalo.|V",
      "En Shifting Boundaries, la parte eficaz fue la que se impartía en el aula.|F|Fue la que intervenía sobre el edificio escolar, no solo en el aula.",
      "La asociación entre ver pornografía con violencia física y prácticas de riesgo en Sanz-Barbero et al. (2025) no prueba causa.|V"
    ],
    q: [
      "Un ayuntamiento pide a una psicóloga «una charla potente». ¿Qué propuesta se ajusta mejor a los datos?|Sumar sesiones, protocolo y medir conductas|Repetir la misma charla cada trimestre|Dar la charla y medir la satisfacción|Las charlas sueltas no han demostrado reducir la violencia. Se combinan niveles y se evalúan conductas.",
      "¿Qué encontró Wright et al. (2020) en los programas para hombres?|Mejores actitudes sin efecto en la conducta|Menos agresiones sin cambio de actitudes|Peores actitudes y más conducta violenta|La mejora de actitudes fue pequeña y no hubo efecto significativo sobre la conducta de agredir.",
      "El tratamiento de personas condenadas para evitar la reincidencia es prevención…|terciaria|secundaria|primaria|Actúa a largo plazo, igual que la recuperación de la persona agredida.",
      "¿Qué significa que un programa no tenga «efecto demostrado»?|Que no debe venderse como eficaz|Que se ha probado que es inútil|Que ha empeorado las actitudes|Puede ser corto, el estudio pequeño o la conducta difícil de medir. No equivale a inútil demostrado."
    ],
    inc: [
      "Sobre los programas de prevención|Los resultados de EE. UU. valen sin más en España|La financiación de la ley VAWA redujo la violencia|La educación afectivo-sexual es una base razonable|Trasladarlos a personas adultas de otro país exige volver a evaluarlos."
    ],
    seq: [],
    cls: [
      "Nivel de prevención|Primaria: actuar antes; que la agresión no llegue a producirse|Secundaria: respuesta inmediata; limitar el daño|Terciaria: recuperación a largo plazo; evitar la reincidencia"
    ] },
  { t: "Reducir el riesgo sin culpar",
    tip: "Los programas de reducción del riesgo dan recursos a posibles víctimas sin hacerlas responsables. El EAAA redujo la violación consumada (5,2 % frente a 9,8 %) y el intento en universitarias de Canadá, y las participantes culpaban menos a las mujeres. Para ser ético debe ser voluntario, repetir que nunca es culpa suya y formar parte de un conjunto con otras medidas.",
    v: [
      "Reducción del riesgo=Programas que dan recursos a posibles víctimas, sin hacerlas responsables",
      "EAAA=Programa de 12 horas para universitarias, probado en Canadá",
      "Senn et al. (2015)=Ensayo aleatorizado con 893 estudiantes de primer año",
      "Senn et al. (2017)=Seguimiento con efectos todavía observables a los 2 años",
      "Reducción relativa=Disminución del 46,3 % en la violación consumada, con intervalo muy ancho",
      "Diferencia absoluta=Los 4,6 puntos que separan a los dos grupos en violación consumada",
      "Mensaje que culpa=Consejo como «no vuelvas sola», que pone el foco en la víctima",
      "Mensaje que da recursos=Frase como «aquí hay opciones por si las quieres»"
    ],
    g: [
      "El EAAA consta de 4 unidades de ___ horas.|3|2|6",
      "El EAAA enseña a valorar el riesgo sobre todo con personas ___.|conocidas|desconocidas|armadas",
      "En el ensayo de Senn et al. (2015), el grupo de comparación recibió ___.|folletos informativos|terapia de grupo|una lista de espera",
      "Un informe honrado del EAAA da la reducción relativa y la diferencia ___.|absoluta|estimada|subjetiva",
      "Para ofrecerse con ética, un programa de reducción del riesgo debe ser ___.|voluntario|obligatorio|anónimo"
    ],
    tf: [
      "En el seguimiento de Senn et al. (2017), las participantes culpaban menos a las mujeres.|V",
      "El EAAA se ha probado con hombres y personas trans con resultados similares.|F|Se probó con universitarias jóvenes de Canadá. No se sabe si funciona igual en hombres o en personas trans.",
      "Quien recibió el programa y no pudo reaccionar comparte parte de la responsabilidad.|F|No haber podido usar lo aprendido no hace responsable a nadie. Decide agredir quien agrede.",
      "El intervalo de confianza de la reducción relativa del EAAA fue muy ancho, del 6,8 al 69,1.|V"
    ],
    q: [
      "Una paciente que hizo un taller de este tipo se quedó inmóvil ante la agresión y dice: «Yo sabía qué hacer». ¿Qué le explica su psicóloga?|Que la inmovilidad es involuntaria y frecuente|Que con más horas de práctica habría reaccionado|Que el taller no sirve en casos reales|El taller le dio opciones, no un contrato de resultados. La inmovilidad no es consentimiento ni fallo suyo.",
      "En el ensayo de Senn et al. (2015), ¿qué cifras corresponden a la violación consumada?|5,2 % con programa y 9,8 % con folletos|3,4 % con programa y 9,3 % con folletos|9,8 % con programa y 5,2 % con folletos|Las cifras de 3,4 % y 9,3 % corresponden al intento, también a favor del programa.",
      "¿Qué mensaje da recursos sin culpar?|«Reaccionar puede ayudar, no siempre se puede»|«Si reaccionas a tiempo, no te pasará nada»|«Todo depende de lo atenta que estés»|Ofrece una opción y reconoce el límite. Los otros dos trasladan la responsabilidad a la víctima.",
      "Un centro solo ofrece un taller obligatorio para chicas. ¿Qué condición ética falla además de la voluntariedad?|Incluir medidas hacia quien puede agredir|Dar un certificado a cada participante|Limitarse a los riesgos con desconocidos|Debe formar parte de un conjunto con medidas dirigidas a quien puede agredir y al entorno."
    ],
    inc: [
      "Sobre el EAAA|Aumentó la tendencia a culpar a las mujeres|Trata también la sexualidad desde el deseo|Redujo tanto el intento como la consumación|A los 2 años las participantes culpaban menos a las mujeres. El temor no se confirmó en esa muestra."
    ],
    seq: [],
    cls: [
      "Tipo de mensaje|Culpa: «no bebas, no vuelvas sola»; «depende de ti»; «desconfía de los desconocidos»|Da recursos: «tienes derecho a salir»; «decide agredir quien agrede»; «la mayoría de los agresores son conocidos»"
    ] },
  { t: "Testigos que actúan",
    tip: "Los programas de testigos enseñan a intervenir a quien presencia una situación de riesgo. Se apoyan en los cinco pasos de Latané y Darley y en las D: directa, distraer, delegar y dar apoyo después. La seguridad propia va primero. Aumentan la intervención, pero en Kettrey y Marx (2019) no se detectó efecto sobre las agresiones cometidas por los participantes.",
    v: [
      "Programa de testigos=Formación para que quien presencia una situación de riesgo intervenga",
      "Latané y Darley=Autores que describieron cinco pasos para que alguien ayude",
      "Directa=Hablar a quien molesta o preguntar a la persona si está bien",
      "Distraer=Interrumpir la situación con cualquier excusa",
      "Delegar=Avisar al personal, a un amigo de la persona o a emergencias",
      "Dar apoyo después=La cuarta D, al alcance de casi todo el mundo",
      "Kettrey y Marx (2019)=Reunieron 14 estudios con 7.881 participantes",
      "Green Dot=Programa estudiado en campus de Estados Unidos por Coker et al. (2015)"
    ],
    g: [
      "Pensar «ya irá alguien» es el tropiezo del paso de ___.|sentirse responsable|notar lo que pasa|saber qué hacer",
      "Pensar «serán pareja» es el tropiezo del paso de ___.|interpretar|notar|actuar",
      "En la intervención de un testigo, lo primero es la ___.|seguridad propia|identidad del agresor|recogida de pruebas",
      "En Kettrey y Marx (2019), los programas de testigos aumentaron la ___.|intervención|perpetración|victimización",
      "El resultado de Green Dot es alentador, pero no definitivo, porque los centros no se asignaron ___.|al azar|por tamaño|por región"
    ],
    tf: [
      "Aumentar la intervención de los testigos equivale a reducir las agresiones que cometen los participantes.|F|Kettrey y Marx (2019) hallaron más intervención, sin efecto detectado sobre la perpetración.",
      "Delegar en el personal o en emergencias es muchas veces la mejor opción.|V",
      "Los resultados de Green Dot prueban de forma definitiva que el programa reduce la victimización.|F|Los centros no se asignaron al azar y podían diferir en otras cosas. Es alentador, no definitivo.",
      "Creer a una amiga que lo cuenta y preguntarle qué necesita también es intervenir.|V"
    ],
    q: [
      "En una cena, un jefe insiste con un compañero gay que se aparta. Un testigo dice: «Te estaba buscando, ¿vienes un momento?». ¿Qué D usa?|Distraer|Delegar|Directa|Interrumpe con una excusa, sin enfrentarse a nadie. Si al día siguiente le escribe, da apoyo después.",
      "Una persona ve una situación de riesgo y la entiende como tal, pero supone que otro se ocupará. ¿En qué paso se detiene?|Sentirse responsable|Interpretar el problema|Saber qué hacer|Ya ha notado e interpretado. El tropiezo «ya irá alguien» impide asumir la responsabilidad.",
      "¿Qué se puede prometer al presentar un programa de testigos?|Que aumenta la intervención|Que acabará con las agresiones|Que evita que los asistentes agredan|Es lo que sostienen los datos. Prometer el fin de las agresiones va más allá de lo demostrado.",
      "Un hombre se culpa por no haber sabido reaccionar como testigo. ¿Qué idea es adecuada?|Que no es el autor de la agresión|Que su omisión equivale a agredir|Que debió enfrentarse al agresor|Los programas no deben crear una culpa nueva. La responsabilidad es de quien agrede."
    ],
    inc: [
      "Sobre los testigos que actúan|Intervenir exige enfrentarse a quien molesta|Se pregunta a la persona afectada qué quiere|Gran parte de las agresiones ocurre sin testigos|Distraer, delegar y dar apoyo después también son formas de intervenir, y la seguridad propia va primero."
    ],
    seq: [
      "Pasos de ayuda de Latané y Darley|Notar lo que pasa>Interpretarlo como un problema>Sentirse responsable>Saber qué hacer>Actuar"
    ],
    cls: [
      "¿Qué D es?|Directa: preguntar a la persona si está bien; hablar a quien molesta|Distraer: interrumpir con una excusa|Delegar: avisar al personal del local; llamar a emergencias"
    ] },
  { t: "Ocio, trabajo e internet",
    tip: "La prevención se concreta cuando cada espacio sabe qué hacer. En el ocio, la persona agredida es la prioridad y conserva la decisión. En España, las empresas deben tener procedimientos frente al acoso sexual, y difundir o reenviar imágenes íntimas sin permiso puede ser delito aunque se grabaran con consentimiento. Ante ese caso, primero se guardan las pruebas.",
    v: [
      "No callem=Modelo de protocolo de ocio nocturno de Barcelona",
      "Artículo 184 del CP=En España, tipifica el acoso sexual",
      "Artículo 12 LO 10/2022=En España, obliga a las empresas a tener procedimientos de prevención y denuncia",
      "Artículo 197.7 del CP=En España, castiga difundir sin permiso imágenes íntimas si daña gravemente la intimidad",
      "Canal prioritario=Vía de la AEPD para pedir la retirada urgente de contenidos sensibles",
      "017=Línea de ayuda en ciberseguridad para los pasos técnicos",
      "Guardar pruebas=Conservar capturas, enlaces, fechas y perfiles antes de que desaparezcan",
      "Schmidt et al. (2024)=Trabajo con jóvenes que asocia esta violencia digital a depresión y ansiedad"
    ],
    g: [
      "En un protocolo de ocio nocturno, la prioridad es ___.|la persona agredida|retener al agresor|la imagen del local",
      "En España, la retirada urgente de imágenes íntimas se pide por el canal prioritario de la ___.|AEPD|Fiscalía|Policía",
      "En el trabajo, las medidas provisionales no deberían recaer por costumbre en la persona ___.|afectada|señalada|encargada",
      "En España, si hay riesgo o hace falta atención urgente en un local, se llama al ___.|112|017|016",
      "En el trabajo de Schmidt et al. (2024), la relación entre esta violencia y la depresión es una ___.|asociación|causa probada|coincidencia"
    ],
    tf: [
      "En España, quien recibe una imagen íntima y la reenvía sin autorización puede cometer un delito.|V",
      "Si la imagen íntima se grabó con consentimiento, difundirla después no es violencia.|F|Consentir la grabación no autoriza la difusión. Difundirla sin permiso es violencia.",
      "En España, cualquier conducta sexual inapropiada en el trabajo constituye el delito de acoso sexual.|F|El artículo 184 exige requisitos concretos. Otras conductas pueden no ser delito y deben atenderse en la empresa.",
      "Un cartel en el baño, sin personal formado ni reparto de tareas, no basta como protocolo.|V"
    ],
    q: [
      "Una mujer descubre que su expareja ha difundido imágenes suyas y quiere cerrar todas sus cuentas. ¿Qué conviene hacer antes?|Guardar capturas, enlaces y fechas|Avisar a los contactos con las imágenes|Escribir a la expareja para negociar|Se guardan las pruebas antes de que desaparezcan y no se reenvía nada, ni siquiera para avisar.",
      "En un local, un cliente dice al personal que un conocido lo ha agredido. ¿Qué es lo primero?|Ofrecerle un sitio tranquilo y compañía|Reunir a todos para retener al agresor|Pedirle un relato completo y ordenado|La persona agredida es la prioridad y conserva la decisión. El esfuerzo no se centra en retener al agresor.",
      "Una trabajadora informa de acoso y la empresa la cambia de turno a ella. ¿Qué error muestra?|Cargar la medida sobre quien informa|Aplicar la medida sin pedir testigos|Actuar antes de que haya sentencia|Trasladar a quien informa es el error frecuente en el trabajo. El cauce debe evitar las represalias.",
      "En una empresa española, ¿qué conviene comprobar sobre el cauce de denuncia?|Que quien lo gestiona no dependa del señalado|Que solo lo conozca la dirección de la empresa|Que exija denuncia policial antes de usarlo|También que la plantilla lo conozca y que quien informa no sufra represalias."
    ],
    inc: [
      "Sobre la difusión de imágenes íntimas en España|Reenviarla «para avisar» es una ayuda válida|El 017 orienta sobre los pasos técnicos|Conviene preguntar por el estado de ánimo|No se reenvía, ni siquiera para avisar. Quien reenvía sin autorización puede cometer un delito."
    ],
    seq: [
      "Ante la difusión de imágenes íntimas en España|No reenviar>Guardar pruebas>Pedir la retirada por el canal prioritario>Llamar al 017 si hacen falta pasos técnicos>Valorar la denuncia con asesoramiento jurídico"
    ],
    cls: [
      "Error frecuente en cada espacio|Ocio: volcarse en perseguir al agresor|Trabajo: trasladar a quien informa|Internet: borrarlo todo por vergüenza"
    ] }
] },
{ n: 16, t: "Redes de apoyo y cierre", cap: 6, pir: "baja", mods: [
  { t: "El mapa de apoyos",
    tip: "El mapa de apoyos ordena en círculos quién ayuda, en qué y con quién no se quiere hablar. Se distinguen cuatro tipos de apoyo: emocional, informativo, práctico y de compañía. Cuenta más la calidad que la cantidad, porque las reacciones negativas del entorno se asocian a más síntomas. Un mapa casi vacío no es un defecto de la persona, sino un objetivo de trabajo.",
    v: [
      "Mapa de apoyos=Esquema en círculos que ordena quién ayuda, en qué y con quién no se cuenta",
      "Apoyo emocional=El de quien escucha, cree y calma",
      "Apoyo informativo=El de quien sabe a qué puerta llamar",
      "Apoyo práctico=Ayuda con tareas concretas: transporte, cuidados, papeles",
      "Apoyo de compañía=El de quien comparte un rato sin hablar del tema",
      "Círculo exterior=Zona del dibujo reservada a los servicios y la comunidad",
      "Preparar un apoyo=Indicar que crea, pregunte qué necesita, respete, no interrogue y se cuide",
      "Centros de crisis=En España, atención psicológica, jurídica y social gratuita, sin exigir denuncia"
    ],
    g: [
      "En el centro del mapa de apoyos se sitúan las personas ___ que creen y calman.|íntimas|expertas|cercanas",
      "Según Dworkin et al. (2019), las reacciones del entorno que más se asocian a los síntomas son las ___.|negativas|positivas|neutras",
      "Preparar a una persona de apoyo exige siempre el ___ de la persona agredida.|permiso|relato|informe",
      "Quien cuida a los hijos una tarde ofrece un apoyo ___.|práctico|informativo|emocional",
      "Cuando el mapa sale casi vacío, se convierte en un ___ de trabajo.|objetivo|obstáculo|diagnóstico"
    ],
    tf: [
      "Un mapa con dos nombres fiables vale más que otro con quince dudosos.|V",
      "La familia debe ocupar siempre el círculo más cercano del mapa.|F|Cada persona dibuja el suyo, y la familia no siempre es el círculo más seguro.",
      "Un mapa casi vacío indica una falta de habilidades sociales de la persona.|F|No es un defecto suyo. Puede deberse a una mudanza, a una migración o a una pareja que la aisló.",
      "La red digital puede ayudar a quien vive aislado y también exponerlo a comentarios hostiles.|V"
    ],
    q: [
      "Un hombre agredido deja vacío el centro de su mapa y luego piensa en su cuñada, a quien no quiere contárselo todo. ¿Qué se trabaja?|Una frase para pedir compañía sin detalles|Un relato completo para que ella lo entienda|Una llamada del psicólogo a la cuñada|Puede pedir compañía sin dar explicaciones, y es él quien decide cuándo decirlo.",
      "¿Por qué incluye el mapa la pregunta «con quién no quieres hablar de esto»?|Porque las malas reacciones se asocian a más síntomas|Porque el secreto protege el proceso judicial|Porque conviene limitar los apoyos a dos personas|El metaanálisis de 2019 es correlacional, pero apunta a una regla prudente: calidad antes que cantidad.",
      "Una amiga ayuda con las gestiones, pero no sabe consolar. ¿Qué conclusión es adecuada?|Vale como apoyo práctico, no emocional|Conviene sacarla del mapa de apoyos|Hay que enseñarla a cubrir los cuatro tipos|Pocas personas cubren los cuatro tipos. Pedir a cada una lo que sabe dar evita decepciones.",
      "Una persona que vive aislada quiere contar en redes lo que le pasó. ¿Qué hace el profesional?|Hablar de quién lo verá y qué hacer si duele|Pedirle que no publique nada sobre lo ocurrido|Animarla a publicarlo para encontrar apoyo|La red digital puede acercar a personas con vivencias parecidas y también exponer a comentarios hostiles. Decide ella."
    ],
    inc: [
      "Sobre preparar a una persona de apoyo|Debe preguntar los detalles de lo ocurrido|Debe respetar las decisiones de la persona|Tiene derecho a su propio espacio|Entre las cinco indicaciones están no interrogar, creer, preguntar qué necesita y cuidarse también."
    ],
    seq: [],
    cls: [
      "Tipo de apoyo|Emocional: escucha y calma; cree|Informativo: sabe a qué puerta llamar|Práctico: lleva al médico; ayuda con un papel"
    ] },
  { t: "Grupos de supervivientes",
    tip: "Los grupos pueden aliviar el aislamiento gracias a la universalidad que describió Yalom. Hay grupos de apoyo mutuo, psicoeducativos y terapéuticos, y conviene decir cuál se ofrece. No se exige el relato detallado, hay entrevista previa y se ofrece una alternativa individual. No están indicados de entrada en una crisis suicida aguda o una psicosis sin estabilizar.",
    v: [
      "Universalidad=Alivio de descubrir en un grupo que otras personas viven algo parecido",
      "Grupo de apoyo mutuo=Lo llevan iguales, a veces con respaldo de una entidad",
      "Grupo psicoeducativo=Lo lleva un profesional, con temas fijados, para aprender recursos",
      "Grupo terapéutico=Trata síntomas con objetivos definidos y formación clínica",
      "Entrevista previa=Encuentro para valorar el momento y las expectativas de cada persona",
      "Facilitación atenta=Repartir la palabra, frenar los consejos y cuidar a quien se agita",
      "O'Doherty et al. (2023)=Revisión Cochrane con nueve grupos experimentales en formato grupal",
      "Activismo=Opción que da sentido a algunas personas, no prueba de recuperación"
    ],
    g: [
      "La universalidad es un factor terapéutico descrito por ___.|Yalom|Herman|Frazier",
      "En la revisión de O'Doherty et al. (2023), ___ de los grupos experimentales se aplicaban en formato grupal.|nueve|veintisiete|treinta y seis",
      "En un grupo bien planteado, el relato detallado ___.|no se exige|se exige al inicio|se exige al final",
      "Un grupo no está indicado de entrada durante una crisis ___ aguda.|suicida|laboral|familiar",
      "Junto al grupo debe ofrecerse siempre una alternativa ___.|individual|familiar|digital"
    ],
    tf: [
      "La revisión Cochrane de 2023 demuestra que el grupo es mejor que la terapia individual.|F|No permite afirmarlo: reunió terapias muy distintas, con certeza baja y casi solo mujeres.",
      "Una psicosis sin estabilizar se atiende antes de proponer un grupo.|V",
      "Participar en asociaciones o hablar en público es señal de haberse recuperado.|F|Es una opción. A unas personas les da sentido y a otras les pesa. Nadie debe un testimonio.",
      "No conviene que el grupo sea el único apoyo de la persona.|V"
    ],
    q: [
      "Una mujer pregunta en la entrevista previa si tendrá que «contarlo delante de todas». ¿Qué se le responde?|Que puede participar sin contarlo|Que lo hará cuando el grupo la conozca|Que basta con un resumen el primer día|No se exige el relato detallado. Así se protege también al resto del grupo.",
      "Una persona trans duda si entrar en un grupo. ¿Qué necesita saber de antemano?|Que usarán su nombre y sus pronombres|Que el grupo no hablará de su identidad|Que podrá elegir a los otros miembros|No hay fórmula única para la composición. Sí para el procedimiento: preguntar, explicar y no improvisar.",
      "«Pensaba que era el único al que le pasaba», dice un hombre en su grupo. ¿Qué factor de Yalom refleja?|Universalidad|Catarsis|Altruismo|Descubrir que otras personas viven algo parecido alivia el aislamiento que alimenta la vergüenza.",
      "¿Qué distingue a un grupo terapéutico de uno de apoyo mutuo?|Trata síntomas con un profesional clínico|Lo dirigen iguales sin temas fijados|Reúne solo a personas ya recuperadas|El de apoyo mutuo lo llevan iguales y sirve para compartir, acompañarse y romper el aislamiento."
    ],
    inc: [
      "Sobre las condiciones de un buen grupo|Sustituye a los demás apoyos mientras dura|Acuerda normas de confidencialidad al inicio|Valora antes las expectativas de cada persona|Si todo descansa en el grupo, un conflicto o su final dejan a la persona sin suelo."
    ],
    seq: [],
    cls: [
      "Tipo de grupo|Apoyo mutuo: lo llevan iguales; romper el aislamiento|Psicoeducativo: temas fijados; entender las reacciones|Terapéutico: objetivos clínicos definidos; tratar síntomas"
    ] },
  { t: "Recuperarse y terminar la intervención",
    tip: "Recuperarse no exige olvidar, perdonar ni denunciar: el recuerdo duele menos y deja de mandar. Las tres tareas de Herman (1992), seguridad, recordar y elaborar, y reconectar, orientan sin ser fases rígidas. El crecimiento postraumático se escucha si aparece, pero no se pide. El cierre se anuncia con tiempo e incluye un plan de recaídas.",
    v: [
      "Judith Herman (1992)=Describió la recuperación en tres tareas",
      "Seguridad=Primera de las tres tareas de la recuperación según Herman",
      "Reconectar=Tarea de volver a los demás y a la propia vida",
      "Crecimiento postraumático=Cambios positivos que la persona percibe tras un trauma, sin ser una meta exigible",
      "Frazier et al. (2001)=Siguieron a 171 mujeres y hallaron cambios positivos ya a las 2 semanas",
      "Plan de recaídas=Previsión escrita de momentos difíciles, señales, recursos y contactos",
      "Cierre=Final anunciado con tiempo, con repaso de logros y forma de volver",
      "Final no elegido=Cambio de profesional o sesiones agotadas: se explica la razón y se acompaña"
    ],
    g: [
      "En el esquema de Herman, la tarea que sigue a la seguridad es recordar y ___.|elaborar|perdonar|denunciar",
      "En Frazier et al. (2001) aparecieron cambios positivos ya a las 2 ___.|semanas|sesiones|horas",
      "El crecimiento postraumático se mide con ___.|autoinforme|pruebas biológicas|observación judicial",
      "Para quien perdió el control de lo que ocurría, un final brusco puede parecerse a un ___.|abandono|logro|descanso",
      "Una señal de recuperación es que los síntomas bajan y no ___ el día.|organizan|empiezan|acortan"
    ],
    tf: [
      "Perdonar al agresor es un paso necesario para recuperarse.|F|Es una decisión personal. Presentarlo como requisito añade culpa a quien no puede o no quiere.",
      "Usar el esquema de Herman como fases rígidas puede retrasar un tratamiento centrado en el trauma.|V",
      "El estudio de Frazier et al. (2001) demuestra que los cambios positivos causan la mejoría.|F|Es autoinforme y no muestra causa. Quienes los mantenían al año tenían menos malestar, que es una asociación.",
      "Tomar decisiones propias, también la de denunciar o no, es una señal de recuperación.|V"
    ],
    q: [
      "A una paciente le quedan tres sesiones y vuelve a dormir mal. ¿Qué conviene hacer?|Hablar de lo que supone terminar|Adelantar el final para evitar dependencia|Empezar una terapia de otro tipo|El malestar ante el final es comprensible. Se nombra, se prepara un plan de recaídas y se deja abierta la vuelta.",
      "Una familiar dice a un hombre agredido: «Esto te hará más fuerte». ¿Qué problema tiene esa frase?|Le añade una tarea que nadie debe exigir|Niega que el crecimiento exista en nadie|Le impide avanzar en la fase de seguridad|El crecimiento postraumático se escucha si aparece, pero no se pide ni se fija como meta.",
      "Un servicio agota las sesiones de una paciente antes de lo previsto. ¿Qué se hace?|Explicar la razón y acompañar el traspaso|Atribuirlo a que ya no necesita ayuda|Evitar despedirse para no removerla|Se aclara que no depende de nada que ella haya hecho y se coordina la derivación.",
      "¿Qué contiene un plan de recaídas para cada momento difícil?|Qué notará, qué hará y a quién llamará|Qué hizo mal y cómo debe corregirlo|Qué síntomas obligan a empezar de cero|Prevé aniversarios, citaciones o noticias. Una mala semana no borra lo avanzado."
    ],
    inc: [
      "Sobre la recuperación|Exige que el recuerdo haya desaparecido|Puede avanzar en una tarea y volver a otra|Incluye relacionarse y poner límites|El recuerdo no desaparece: duele menos y deja de dirigir la vida. No hace falta olvidar."
    ],
    seq: [
      "Un cierre cuidado|Anunciar el final con tiempo>Repasar lo conseguido>Hacer la lista de herramientas>Escribir el plan de recaídas>Aclarar cómo volver y despedirse"
    ],
    cls: [] },
  { t: "Cuidar a quien acompaña",
    tip: "El desgaste profesional es agotamiento por el trabajo. El estrés traumático secundario se parece al TEPT, y el trauma vicario es un cambio en las creencias. Fatiga por compasión es una expresión paraguas. Las fronteras son borrosas y no hace falta acertar con la etiqueta para pedir ayuda. El cuidado depende en buena parte de la organización.",
    v: [
      "Desgaste profesional=Agotamiento y cinismo ligados a la carga y las condiciones de trabajo",
      "Estrés traumático secundario=Síntomas parecidos al TEPT por el contacto con el trauma ajeno",
      "Trauma vicario=Cambio en las creencias sobre el mundo y los demás por exposición acumulada",
      "Fatiga por compasión=Expresión paraguas que se usa de forma menos precisa",
      "Resiliencia vicaria=Salir reforzado al ver cómo se recuperan las víctimas",
      "Cieslak et al. (2014)=Metaanálisis que halló muy relacionados desgaste y estrés secundario",
      "Frey et al. (2017)=Estudio sobre el efecto positivo de acompañar a víctimas",
      "Supervisión=Espacio regular, en horario laboral, para llevar lo que pesa"
    ],
    g: [
      "El trauma vicario se define por un cambio en las ___.|creencias|jornadas|amistades",
      "El desgaste profesional puede aparecer en ___.|cualquier oficio|solo la clínica|solo urgencias",
      "Reducir el cuidado de los equipos a un «cuídate» desplaza al individuo un problema de ___.|organización|vocación|personalidad",
      "La resiliencia vicaria no debe servir de excusa para mantener malas ___.|condiciones|creencias|relaciones",
      "Entre colegas conviene pedir apoyo sin compartir ___ innecesarios.|detalles|recursos|turnos"
    ],
    tf: [
      "Imágenes de lo escuchado que vuelven en casa son una señal de aviso en el profesional.|V",
      "El trauma vicario se define por síntomas similares a los del TEPT, y el estrés secundario, por el cambio de creencias.|F|Es al revés. Intercambiar estos dos términos es la trampa típica.",
      "Ser superviviente incapacita para atender a otras víctimas.|F|Es frecuente y no incapacita. Cuenta tener apoyo propio y poder decir «este no, ahora no» sin penalización.",
      "Intérpretes y voluntariado también necesitan cuidado, a menudo con menos formación y sin supervisión.|V"
    ],
    q: [
      "Tras años escuchando casos, una profesional cree que ya no se puede confiar en nadie. ¿Qué término es más preciso?|Trauma vicario|Desgaste profesional|Resiliencia vicaria|Lo característico es el cambio en las creencias. El desgaste se define por el agotamiento.",
      "Un psicólogo comprueba dos veces la puerta, pospone primeras citas y lleva casi todos los casos recientes. ¿Qué hace su supervisora?|Repartir los casos y fijar supervisión|Recomendarle deporte y un fin de semana libre|Decirle que él no es la víctima|Las medidas de organización van más allá del autocuidado. Cuidar al profesional también cuida a quienes atiende.",
      "Una técnica tiene imágenes intrusivas de relatos ajenos y se mantiene en alerta. ¿Qué término lo describe mejor?|Estrés traumático secundario|Desgaste profesional|Trauma vicario|Son síntomas parecidos a los del TEPT, pero procedentes del contacto con el trauma ajeno.",
      "¿Qué concluyó el metaanálisis de Cieslak et al. (2014)?|Desgaste y estrés secundario se relacionan mucho|Desgaste y estrés secundario son independientes|El estrés secundario desaparece con la experiencia|Por eso las fronteras son borrosas y no hace falta acertar con la etiqueta para pedir ayuda."
    ],
    inc: [
      "Sobre el cuidado de los equipos|Es responsabilidad exclusiva de cada profesional|Incluye el reparto de casos y los descansos|Pedir ayuda no es falta de competencia|Es responsabilidad de la organización además de cada profesional. Pesan la supervisión, el reparto y los protocolos."
    ],
    seq: [],
    cls: [
      "¿De quién depende?|De la organización: supervisión en horario laboral; reparto de casos; turnos cubiertos|De cada profesional: llevar a supervisión lo que pesa; avisar de una carga excesiva; poner límites de disponibilidad"
    ] }
] }
);

SP.register(window.COURSE);
})({});
