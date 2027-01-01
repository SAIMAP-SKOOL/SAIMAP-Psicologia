(function(window){
// SAIMAP Psicología · Violencia de género
// Contenido alineado con el temario SAIMAP «Violencia de género: comprender, evaluar y acompañar» (v1.0, enero de 2027).
// Curso de la ruta de especialización en trauma (no es una asignatura del grado). Solo educativo: no sirve para valorar el riesgo de una mujer concreta ni capacita para hacer terapia.
window.COURSE = {
  id: "violencia-genero",
  title: "Violencia de género: comprender, evaluar y acompañar",
  short: "Violencia de género",
  area: "Trauma e intervención especializada",
  rutas: { grado: null, pir: null },
  temario: "Violencia-de-Genero_SAIMAP.pdf",
  capitulos: [
    { n: 1, t: "Reconocer la violencia", from: 1, to: 2 },
    { n: 2, t: "Cómo empieza, dura y se explica", from: 3, to: 6 },
    { n: 3, t: "Las huellas", from: 7, to: 9 },
    { n: 4, t: "Evaluar con seguridad", from: 10, to: 12 },
    { n: 5, t: "Acompañar y tratar", from: 13, to: 16 }
  ],
  units: []
};

// SAIMAP Psicología · Violencia de género · Unidades 01–04
window.COURSE.units.push(
{ n: 1, t: "De qué hablamos y a quién alcanza", cap: 1, pir: "baja", mods: [
  { t: "Una expresión con dos alcances",
    tip: "La Ley Orgánica 1/2004 se ocupa de la violencia de un hombre sobre la mujer que es o ha sido su pareja, aun sin convivencia. El Convenio de Estambul es más amplio: abarca la violencia contra las mujeres dentro o fuera de la pareja. Conflicto no es violencia: en el conflicto las dos personas pueden decir que no, y en la violencia hay miedo e imposición.",
    v: [
      "Ley Orgánica 1/2004=Norma española sobre la violencia de un hombre hacia su pareja o expareja mujer",
      "Convenio de Estambul=Tratado del Consejo de Europa de 2011, en vigor en España desde 2014",
      "Violencia doméstica=La que ocurre entre miembros de la familia, sea cual sea su sexo",
      "Violencia en la pareja=Término habitual de la investigación internacional, que no depende del sexo",
      "Conflicto=Desacuerdo entre iguales en el que ambas personas pueden decir que no",
      "Miedo e imposición=Rasgos que separan la violencia de una discusión dura",
      "Aun sin convivencia=Expresión legal que incluye a parejas que no viven juntas",
      "«Una pareja conflictiva»=Descripción que reparte entre dos lo que hace uno"
    ],
    g: [
      "El Convenio de Estambul nombra, además de otras formas, la violencia ___.|económica|situacional|ambiental",
      "La ley española incluye desde ___ la violencia que él ejerce sobre menores para dañarla a ella.|2021|2014|2004",
      "El término «violencia en la pareja» procede sobre todo de la ___ internacional.|investigación|jurisprudencia|legislación",
      "Para separar conflicto y violencia, una pregunta útil es qué pasa si ella dice que ___.|no|sí|quizá",
      "La ley de 2004 entiende esta violencia como manifestación de la discriminación, la desigualdad y las relaciones de ___.|poder|pareja|familia"
    ],
    tf: [
      "La LO 1/2004 se aplica solo cuando la pareja convive o ha convivido.|F|La ley incluye a quien es o ha sido cónyuge o pareja, aun sin convivencia.",
      "El Convenio de Estambul abarca también violencia contra las mujeres ejercida fuera de la pareja.|V",
      "Un hombre agredido por su pareja tiene protección penal y derecho a atención sanitaria, aunque no por esta ley integral.|V",
      "Violencia de género y violencia doméstica son dos nombres legales para el mismo fenómeno.|F|La doméstica ocurre entre miembros de la familia de cualquier sexo. La de género, en la LO 1/2004, es de él hacia su pareja o expareja."
    ],
    q: [
      "Pilar, de 71 años, vive en un pueblo y dice que «discuten por el dinero». Hace años que no opina, porque teme la reacción de él. ¿Qué indica mejor que no es un simple conflicto?|Que no puede negarse sin miedo|Que el motivo sea el dinero|Que discutan con dureza|El motivo y el tono no bastan. Orientan el miedo, quién cede siempre y lo que pasa cuando ella dice que no.",
      "Una hija adulta agrede a su padre en el domicilio familiar. ¿Qué expresión describe mejor el caso?|Violencia doméstica|Violencia de género|Violencia en la pareja|Ocurre entre miembros de la familia, sin relación de pareja. La de género se refiere, en la LO 1/2004, a la pareja o expareja mujer.",
      "¿Qué diferencia principal hay entre la LO 1/2004 y el Convenio de Estambul?|El Convenio incluye violencia fuera de la pareja|La ley incluye violencia de cualquier autor|El Convenio excluye la violencia en la pareja|La ley española se ciñe a la pareja o expareja. El Convenio abarca la violencia contra las mujeres dentro y fuera de ella.",
      "¿Qué frase describe los hechos sin repartir la responsabilidad?|«Él la controlaba»|«Tenían mala relación»|«Era una pareja conflictiva»|«Él la controlaba» dice quién hace qué. Las otras dos reparten entre dos lo que hace uno."
    ],
    inc: [
      "Sobre los términos|La LO 1/2004 cubre la agresión de un desconocido|El Convenio de Estambul es un tratado de 2011|La violencia en la pareja no depende del sexo|La ley de 2004 se ciñe a quien es o ha sido pareja. La violencia fuera de ella entra en el alcance del Convenio de Estambul."
    ],
    seq: [],
    cls: [
      "¿Conflicto o violencia?|Conflicto: desacuerdo entre iguales; las dos personas pueden negarse; acuerdo que no convence del todo a ninguno|Violencia: miedo de ella a la reacción; imposición de uno; una persona se va encogiendo"
    ] },
  { t: "Cuánto ocurre",
    tip: "Antes de usar una cifra hay que preguntar qué violencia cuenta, en qué grupo y en qué periodo. En la Macroencuesta 2024, el 30,3 % de las mujeres de 16 o más años en España había sufrido algún tipo de violencia de una pareja o expareja alguna vez en la vida. Lo más frecuente es el control y la violencia emocional. Encuestas, denuncias y muertes miden cosas distintas.",
    v: [
      "Prevalencia=Proporción de un grupo que ha vivido algo en un periodo determinado",
      "Macroencuesta 2024=11.894 entrevistas a mujeres de 16 o más años en España",
      "Sardinha et al. (2022)=Reunieron 366 estudios de 161 países sobre violencia física o sexual de la pareja",
      "Stöckl et al. (2013)=Calcularon qué parte de los homicidios de mujeres cometía la pareja",
      "Denuncias=Recuento que mide actividad de las instituciones",
      "Consejo General del Poder Judicial=Fuente del número de denuncias presentadas",
      "Ministerio de Igualdad=Fuente del recuento oficial de mujeres asesinadas por su pareja o expareja",
      "Alguna vez en la vida=Periodo más amplio que los 12 últimos meses"
    ],
    g: [
      "Según la Macroencuesta 2024, el ___ de las mujeres de 16 o más años sufrió algún tipo de violencia de pareja alguna vez en la vida.|30,3 %|12,7 %|2,8 %",
      "En el mundo, el ___ de las mujeres de 15 a 49 años que habían tenido pareja sufrió violencia física o sexual de ella alguna vez (Sardinha et al., 2022).|27 %|13 %|38,6 %",
      "Entre las formas de violencia de pareja alguna vez en la vida, la más frecuente en la Macroencuesta 2024 es ___.|el control|la física|la sexual",
      "El recuento oficial de mujeres asesinadas por su pareja o expareja empezó en España en ___.|2003|2014|2019",
      "Según Stöckl et al. (2013), la pareja había cometido el ___ de los homicidios de mujeres.|38,6 %|6,3 %|28,8 %"
    ],
    tf: [
      "Un aumento de las denuncias demuestra que ha aumentado la violencia.|F|Las denuncias miden actividad institucional: también pueden subir porque más mujeres confían en denunciar.",
      "Los porcentajes de cada forma de violencia no se pueden sumar, porque una misma mujer puede sufrir varias.|V",
      "El 12,7 % español y el 27 % mundial de violencia física o sexual alguna vez permiten concluir que en España ocurre la mitad.|F|No se pueden comparar sin más: cambian las edades, los grupos y los métodos.",
      "De las 52 mujeres asesinadas por su pareja o expareja en España en 2026 hasta el 9 de diciembre (dato provisional), solo en 15 casos había denuncia previa.|V"
    ],
    q: [
      "En la Macroencuesta 2024, el 12,7 % y el 2,8 % de las mujeres de 16 o más años refieren violencia física y/o sexual de pareja. ¿Qué cambia entre las dos cifras?|El periodo por el que se pregunta|El tipo de violencia que se cuenta|La fuente de la que procede el dato|El 12,7 % es alguna vez en la vida, y el 2,8 %, en los 12 últimos meses. Las dos son correctas.",
      "Un periodista quiere saber cuánta violencia no llega a los juzgados. ¿Qué fuente le orienta mejor?|Una encuesta a mujeres|El registro de denuncias|El recuento de muertes|La encuesta recoge también lo que nunca llegó a un juzgado. Las denuncias solo cuentan lo que sí llegó.",
      "Una profesional piensa que una mujer corre poco peligro porque nunca ha denunciado. ¿Qué dato de 2026 lo desmiente?|La mayoría de las asesinadas no tenía denuncia previa|La mayoría de las asesinadas había retirado la denuncia|La mayoría de las denuncias terminó sin condena|En el 28,8 % de los casos había denuncia previa (15 de 52, provisional). Que no la haya no permite descartar el peligro.",
      "Entre las mujeres que habían sufrido violencia física o sexual de su pareja, el 95,6 % (Macroencuesta 2024)…|sufrió también la psicológica o la económica|había presentado al menos una denuncia|sufrió esa violencia en el último año|Las formas suelen juntarse. Por eso conviene preguntar por todas."
    ],
    inc: [
      "Sobre la Macroencuesta 2024|Halló un descenso claro y general frente a 2019|Encontró más control que violencia física|Entrevistó a mujeres de 16 o más años|No hay cambios significativos en el conjunto frente a 2019, y el método cambió, así que se lee con cautela."
    ],
    seq: [],
    cls: [
      "¿Qué mide cada fuente?|Macroencuesta: mujeres que lo declaran; incluye lo que no llegó a un juzgado|Poder Judicial: denuncias presentadas; actividad de las instituciones|Ministerio de Igualdad: mujeres asesinadas por su pareja o expareja; recuento iniciado en 2003"
    ] },
  { t: "No hay un perfil de víctima",
    tip: "Cualquier mujer puede sufrir violencia de su pareja: no la explican su personalidad, sus estudios ni su edad. Sí hay circunstancias que aumentan la exposición o dificultan salir. Un factor de riesgo se asocia a mayor probabilidad en un grupo, pero no es causa ni culpa. Además, más declarado no siempre es más ocurrido.",
    v: [
      "Factor de riesgo=Algo asociado a mayor probabilidad en un grupo, sin ser causa ni culpa",
      "Buscar el «perfil»=Error que deja de ver a quien no encaja y sugiere que la causa está en ella",
      "Lo declarado=Lo que alguien reconoce, recuerda y se atreve a decir en una encuesta",
      "Ruiz-Pérez et al. (2017)=Hallaron violencia en todos los niveles sociales en atención primaria en España",
      "Discapacidad=Situación en la que él puede ser también quien la cuida o habla por ella",
      "Origen extranjero=Puede sumar falta de red, idioma o miedo a perder los papeles",
      "Zonas poco pobladas=Lugares con menos privacidad para contarlo, donde se declara menos",
      "Estereotipo=Idea previa que ocupa el lugar de la escucha"
    ],
    g: [
      "Las mujeres de 65 o más años declaran menos violencia en casi todas las formas, salvo la ___.|económica|emocional|física",
      "Las cifras más altas de violencia sexual las declaran las mujeres de ___ años.|16 a 24|35 a 44|65 o más",
      "En Ruiz-Pérez et al. (2017), la forma ___ era más frecuente al bajar los ingresos y los estudios.|combinada|psicológica|económica",
      "Que haya más violencia donde él decide solo sobre el dinero es una ___.|asociación|causa probada|casualidad",
      "Ante la sordera o la falta de idioma, conviene contar con una intérprete ___.|profesional|familiar|voluntaria"
    ],
    tf: [
      "Tener estudios superiores y buen sueldo protege a una mujer de la violencia de su pareja.|F|No inmuniza. Ruiz-Pérez et al. (2017) la encontraron en todos los niveles sociales.",
      "Si un grupo declara más violencia, es seguro que la sufre más.|F|La encuesta mide lo que se reconoce, recuerda y cuenta. Más declarado no siempre es más ocurrido.",
      "Un factor de riesgo describe lo que ocurre en un grupo y no señala una culpa.|V",
      "En la Macroencuesta 2024, las mujeres con discapacidad reconocida declaran más violencia física de pareja que las que no la tienen.|V"
    ],
    q: [
      "Irene, cirujana de 45 años, cuenta que su marido le revisa los gastos. Una compañera responde: «¿Tú? No me lo creo». ¿Qué error comete la compañera?|Da por hecho que existe un perfil|Confunde riesgo con prevalencia|Confunde control con conflicto|Un estereotipo ocupa el lugar de la escucha. Cualquier mujer puede sufrir violencia, también con estudios y buena posición.",
      "A Samira, recién llegada a España, la creen, pero dan por hecho que «en su cultura es normal». ¿Qué habría que hacer?|Preguntarle qué quiere y qué teme|Explicarle qué es normal en España|Consultarlo antes con su familia|Se pregunta a todas con el mismo respeto y se adapta la ayuda a los obstáculos de cada una.",
      "Cuando él decide todo sobre el dinero, el 38,5 % de las mujeres ha sufrido de esa pareja violencia física, sexual, emocional o miedo, frente al 7,3 % cuando deciden juntos. ¿Qué se concluye?|Que hay una asociación por explorar|Que decidir él causa la violencia|Que ella eligió mal a su pareja|El dato es una asociación, no una prueba de causa. Invita a preguntar cómo se reparte el poder y no dice nada de la mujer.",
      "Las mujeres mayores declaran menos violencia en casi todas las formas. La lectura más prudente es que…|quizá también la nombren menos|la edad protege de la violencia|la encuesta no sirve a esa edad|Lo declarado no equivale a lo ocurrido. Aun así, la encuesta sigue siendo útil."
    ],
    inc: [
      "Sobre la exposición a la violencia|Un rasgo de personalidad de ella suele explicarla|La falta de recursos hace más difícil marcharse|Aparece en todos los niveles sociales|No hay un tipo de personalidad, edad ni nivel de estudios que explique la violencia. La responsabilidad es de quien agrede."
    ],
    seq: [],
    cls: [] },
  { t: "Lo que pregunta la ley y lo que pregunta la clínica",
    tip: "La ley busca hechos que se puedan probar, y la clínica pregunta qué vive ella, qué riesgo corre y qué necesita. No hace falta denuncia para recibir ayuda psicológica. El artículo 23 de la LO 1/2004 permite acreditar la situación también con ciertos informes. Un archivo no demuestra que ella mintiera.",
    v: [
      "Pregunta de la ley=¿Hay delito y cómo se la protege?",
      "Pregunta de la clínica=¿Qué vive, qué riesgo corre y qué necesita?",
      "Artículo 23 LO 1/2004=Permite acreditar la situación con informes de ciertos servicios, sin denuncia",
      "Archivo judicial=Cierre sin condena, por ejemplo porque no se ha podido probar lo ocurrido",
      "Perito=Figura a la que el juzgado pide una valoración psicológica",
      "016=Información, asesoramiento jurídico y apoyo psicosocial las 24 horas",
      "112=Teléfono para el peligro inmediato",
      "Creer como postura=Actitud de trabajo clínico que no equivale a certificar los hechos"
    ],
    g: [
      "La ley necesita hechos que se puedan ___.|probar|escuchar|tratar",
      "En la historia clínica, las palabras de la mujer se registran ___.|entre comillas|como hechos|con valoración",
      "El 016 no aparece en la factura, pero conviene borrar la llamada del ___ del móvil.|registro|contrato|buzón",
      "Si un juzgado necesita una valoración psicológica, la pide a ___.|un perito|su terapeuta|el 016",
      "La situación puede acreditarse con un informe de los servicios ___, aunque no haya denuncia.|sociales|escolares|bancarios"
    ],
    tf: [
      "Para recibir atención psicológica hace falta haber denunciado o haber decidido separarse.|F|No hace falta ninguna de las dos cosas. Poner condiciones deja sola a quien más dudas tiene.",
      "Un procedimiento archivado no demuestra que la mujer mintiera, y tampoco resuelve qué pasó.|V",
      "El psicólogo clínico puede certificar en su informe que los hechos ocurrieron, puesto que cree a la mujer.|F|Cree como postura de trabajo, pero describe lo que observa y lo que ella relata. No certifica los hechos.",
      "Un daño que no tiene nombre en el Código Penal puede ser motivo de atención clínica.|V"
    ],
    q: [
      "Rosa, sorda, acude por insomnio. Cuenta que su expareja la espera a la salida del trabajo y dice: «No he denunciado, no sé si puedo estar aquí». ¿Qué respuesta es adecuada?|Atenderla y valorar con ella su seguridad|Pedirle que denuncie antes de la cita|Derivarla a un juzgado para confirmarlo|La atención no depende de una denuncia. Decide ella, con información, y la seguridad se valora desde el principio.",
      "Una mujer sorda acude a consulta con su hija. ¿Quién debería interpretar en lengua de signos?|Una intérprete profesional|La hija que la acompaña|Su expareja, si se ofrece|Una hija no debe traducir esta conversación. La psicóloga pide una intérprete y rechaza con amabilidad que lo haga ella.",
      "¿Qué resultado es propio de la clínica y no de la ley?|Un plan de apoyo y seguridad|Una condena o una absolución|El archivo de un procedimiento|La clínica ofrece seguridad, apoyo y tratamiento si hace falta. Condena, absolución o archivo son resultados judiciales.",
      "Una mujer sin denuncia quiere saber si puede acreditar su situación. ¿Quién le informa mejor?|El servicio jurídico del 016|El psicólogo que la trata|El equipo de urgencias|La información sobre cada caso corresponde a una abogada o al servicio jurídico del 016."
    ],
    inc: [
      "Sobre la ley y la clínica|El terapeuta debe actuar como perito del juzgado|La clínica pregunta por el riesgo y la necesidad|La denuncia es una decisión de la mujer|El perito es otra figura con otro encargo. El profesional clínico no es un juez ni un detective."
    ],
    seq: [],
    cls: [
      "¿Ley o clínica?|Ley: hechos que se puedan probar; medidas, condena o archivo; si hay delito|Clínica: relato escuchado y evaluación; apoyo y tratamiento si hace falta; qué vive y qué necesita"
    ] }
] },
{ n: 2, t: "Las caras del maltrato en la pareja", cap: 1, pir: "baja", mods: [
  { t: "Violencia física y sexual",
    tip: "No hace falta una marca para que sea violencia. La presión en el cuello exige valoración médica urgente aunque ella se encuentre bien, e indica un riesgo grave. Dentro de la pareja también hay violencia sexual: no existe un deber conyugal, y ceder por miedo no es consentir.",
    v: [
      "Violencia física=Forma que más se reconoce y que va desde un empujón a lesiones graves",
      "Estrangulación no mortal=Presión en el cuello a la que se sobrevive, señal de riesgo grave",
      "Valoración médica urgente=Lo que exige una presión en el cuello, aunque no haya señales",
      "Glass et al. (2008)=Estudio de Estados Unidos sobre el antecedente de presión en el cuello",
      "Coerción reproductiva=Imponer decisiones sobre la anticoncepción o el embarazo",
      "Deber conyugal=Idea falsa de que el matrimonio da derecho al cuerpo de la otra persona",
      "Ceder por miedo=Forma de protegerse que no equivale a consentir",
      "Odds ratio de 7,48=Asociación de la estrangulación previa con el homicidio consumado"
    ],
    g: [
      "La estrangulación no mortal exige una valoración médica ___.|urgente|rutinaria|periódica",
      "En Glass et al. (2008), el ___ de los casos de homicidio tenía el antecedente de estrangulación.|43 %|10 %|80 %",
      "Sabotear la anticoncepción de la pareja es un ejemplo de coerción ___.|reproductiva|económica|ambiental",
      "El 7,7 % de las mujeres de 16 o más años ha sufrido violencia ___ de una pareja o expareja alguna vez (Macroencuesta 2024).|sexual|física|económica",
      "De las mujeres que sufrieron violencia física y/o sexual de pareja, el ___ tuvo lesiones (Macroencuesta 2024).|48,4 %|95,6 %|12,7 %"
    ],
    tf: [
      "Si no hay marcas en el cuello y ella se encuentra bien, la valoración médica puede esperar.|F|Puede no dejar señales visibles. Exige valoración médica urgente aunque ella se encuentre bien.",
      "Decir que sí para evitar el enfado de él es una forma de protegerse, no un consentimiento.|V",
      "La estrangulación previa permite predecir lo que ocurrirá en un caso concreto.|F|Señala un riesgo grave en un grupo, pero no predice lo que pasará en un caso.",
      "La mitad aproximada de las mujeres que sufrieron violencia física y/o sexual de pareja no tuvo lesiones.|V"
    ],
    q: [
      "Begoña consulta por dolor de cabeza y cuenta que una noche él le apretó el cuello. No tiene marcas. ¿Qué es lo primero?|Organizar atención médica y valorar el riesgo ese día|Pedirle el relato completo antes de tomar decisiones|Citarla en unas semanas para ver cómo evoluciona|La presión en el cuello es urgente e indica riesgo grave. No hacen falta detalles para actuar, y cada paso se decide con ella.",
      "¿Cómo se pregunta por el antecedente de presión en el cuello?|Siempre, con calma y sin detalles innecesarios|Solo cuando hay señales físicas visibles|Solo si ella lo menciona por su cuenta|Se pregunta siempre, porque puede no dejar señales y muchas mujeres le restan importancia.",
      "Una mujer dice que en el matrimonio las relaciones «son lo que toca», aunque no quiera. ¿Qué idea conviene transmitir?|Que convivir no da derecho a su cuerpo|Que es un desacuerdo que pueden negociar|Que sin fuerza física no hay violencia|No hay un deber conyugal. Muchas mujeres no le han puesto el nombre de violencia sexual porque creen que es lo que toca.",
      "En Glass et al. (2008), ¿quiénes formaban el grupo de control?|Mujeres que habían sufrido maltrato|Mujeres sin violencia de pareja|Mujeres que habían enviudado|Se compararon con mujeres que también habían sufrido maltrato: el 10 % tenía ese antecedente, frente al 43 % de los homicidios."
    ],
    inc: [
      "Sobre la violencia física y sexual|Sin una marca visible no se puede hablar de violencia|La violencia sexual ocurre también dentro de la pareja|Muchas no cuentan la violencia sexual si no se les pregunta|No hace falta una marca. Cerca de la mitad de las mujeres con violencia física y/o sexual no tuvo lesiones (Macroencuesta 2024)."
    ],
    seq: [],
    cls: [] },
  { t: "Desgaste psicológico y control coercitivo",
    tip: "La violencia psicológica no es la versión suave de la física: en Pico-Alfonso et al. (2006) se asoció a tanto malestar como la combinación de ambas. El control coercitivo (Stark, 2007) es un patrón que aísla, vigila, regula la vida diaria y quita libertad, con pocos golpes o ninguno. La pregunta útil es qué pasa si ella no hace lo que él quiere.",
    v: [
      "Control coercitivo=Patrón que aísla, vigila, regula la vida diaria y quita libertad",
      "Luz de gas=Hacer que la otra persona dude de su memoria, su percepción o su juicio",
      "Stark (2007)=Autor que describió el patrón de dominio que puede existir sin golpes",
      "Pico-Alfonso et al. (2006)=Estudio español con 182 mujeres sobre el daño de la violencia psicológica",
      "Dokkedahl et al. (2022)=Revisión de 194 estudios sobre violencia psicológica y salud mental",
      "Aislar=Táctica que la deja con menos apoyo y menos testigos",
      "Degradar=Táctica con frases como «sin mí no eres nada»",
      "024=Teléfono de ayuda si hay pensamientos de suicidio"
    ],
    g: [
      "«Eso no pasó, te lo inventas» es una frase típica de la ___.|luz de gas|luna de miel|escalada",
      "Lo que define el control coercitivo es ___ y su efecto sobre la libertad de ella.|el conjunto|cada conducta|cada lesión",
      "El control coercitivo se asocia a violencia tras la ___ y a agresión sexual (Stark y Hester, 2019).|separación|convivencia|denuncia",
      "En Lohmann et al. (2024), la relación del control coercitivo con el estrés postraumático fue ___.|moderada|nula|muy fuerte",
      "Decidir su ropa, sus horarios y sus gastos es la táctica de ___.|regular la vida|degradar|aislar"
    ],
    tf: [
      "El Código Penal español recoge un delito llamado «control coercitivo».|F|No hay un delito con ese nombre, aunque algunas conductas pueden encajar en otros, como coacciones o amenazas.",
      "En el estudio de Pico-Alfonso et al. (2006), la violencia solo psicológica se asoció a tanta depresión como la física y psicológica juntas.|V",
      "Una sola frase hiriente en un mal día basta para hablar de violencia psicológica en la relación.|F|No define una relación. Lo que daña es el patrón, repetido durante meses o años.",
      "«Avísame cuando llegues» deja de ser cariño si no avisar tiene un castigo.|V"
    ],
    q: [
      "Claudia, ingeniera, dice que su pareja nunca le ha puesto una mano encima. Él elige su ropa y deja de hablarle dos días si tarda en contestar. ¿Qué describe mejor lo que vive?|Control coercitivo sin golpes|Violencia situacional leve|Conflicto de pareja frecuente|Es un patrón de vigilancia y regulación con castigo. En el control coercitivo los golpes pueden ser pocos o ninguno.",
      "¿Qué pregunta explora mejor el control coercitivo?|¿Qué pasa si no haces lo que quiere?|¿Cuántas veces discutís a la semana?|¿Cuándo fue la última agresión?|Cada conducta aislada puede parecer pequeña. Lo revelador es la consecuencia que tiene negarse.",
      "Un metaanálisis halla una r de 0,32 entre control coercitivo y estrés postraumático. ¿Qué se puede afirmar?|Que existe una asociación moderada|Que el control causa el trastorno|Que el control predice cada caso|Lohmann et al. (2024) describen asociaciones, no una prueba de causa.",
      "¿Por qué se pasa por alto con frecuencia el control coercitivo?|Porque solo se pregunta por golpes|Porque aparece en muy pocas parejas|Porque exige un test para detectarlo|Si la entrevista se limita a las agresiones físicas, el control no aparece."
    ],
    inc: [
      "Sobre la violencia psicológica|Es la versión leve de la violencia física|La luz de gas es una de sus formas|Se asocia al estrés postraumático|No es una versión suave: daña por sí misma, aunque no haya golpes."
    ],
    seq: [],
    cls: [
      "Tácticas del control coercitivo|Aislar: «tu familia te mete cosas en la cabeza»; menos apoyo y menos testigos|Vigilar: exigir saber dónde está; revisar el móvil|Regular la vida: decidir su ropa; decidir sus horarios"
    ] },
  { t: "Dinero, pantallas e hijos",
    tip: "El control usa lo que tiene a mano: el dinero, el móvil o los hijos. En la violencia económica ella no puede conocer, decidir ni disponer sin permiso. En la digital se exigen claves o ubicación. La vicaria daña a la mujer a través de sus hijos u otras personas queridas. La separación puede cambiar la forma del control, no su objetivo.",
    v: [
      "Violencia económica=Controlar o bloquear el dinero, el empleo o los recursos de la mujer",
      "Violencia digital=Exigir contraseñas o ubicación, o acosar con mensajes",
      "Violencia vicaria=Dañar a la mujer a través de sus hijos u otras personas queridas",
      "Violencia ambiental=Romper objetos, destrozar recuerdos o hacer daño a los animales de la casa",
      "Sonia Vaccaro=Psicóloga que propuso el término «vicaria»",
      "Adams et al. (2008)=Crearon la primera escala para medir el abuso económico",
      "Postmus et al. (2020)=Revisión que habla de «forma invisible» y de investigación joven",
      "Impago de pensiones=Dejar sin abonar lo acordado para los hijos, como forma de control tras la ruptura"
    ],
    g: [
      "Romper objetos de la casa para asustarla es violencia ___.|ambiental|vicaria|digital",
      "El 11,7 % de las mujeres de 16 o más años ha sufrido violencia ___ de una pareja o expareja alguna vez (Macroencuesta 2024).|económica|sexual|emocional",
      "El acoso digital de cualquier autor alcanza al ___ de las mujeres de 18 a 24 años (Macroencuesta 2024).|34,5 %|12,2 %|13,5 %",
      "Con sospecha de vigilancia, es mejor ___ los cambios con un servicio especializado.|planear|acelerar|evitar",
      "Las amenazas sobre los hijos se incluyen en la valoración del ___.|riesgo|carácter|conflicto"
    ],
    tf: [
      "Que uno de los dos gane más dinero ya es una forma de violencia económica.|F|No lo es. La diferencia está en si ella puede conocer los gastos, decidir y disponer sin pedir permiso.",
      "Si sospecha que la vigilan, lo más seguro es cambiar cuanto antes todas las claves de golpe.|F|Puede alertarle. Es mejor planearlo con un servicio especializado y desde un dispositivo al que él no acceda.",
      "La LO 1/2004 recoge desde 2021 la violencia ejercida sobre familiares o allegados menores con el fin de dañar a la mujer.|V",
      "El proyecto de ley específico sobre violencia vicaria caducó en octubre de 2026 sin llegar a aprobarse.|V"
    ],
    q: [
      "Yanira se separó hace un año. Él paga la pensión unos meses sí y otros no, le escribe decenas de mensajes y devuelve tarde a los niños si ella no le habla. ¿Cómo conviene registrarlo?|Como un patrón de control, con fechas|Como mala relación entre los padres|Como un conflicto por la custodia|La separación cambió la forma del control, no su objetivo. «Mala relación» reparte entre dos lo que hace uno.",
      "Él amenaza con «no los vas a volver a ver» para hacer daño a la madre. ¿Qué forma de violencia es?|Vicaria|Ambiental|Situacional|Usa a los hijos para dañarla a ella. La amenaza se toma en serio y entra en la valoración del riesgo.",
      "¿Qué pregunta ayuda más a detectar violencia económica?|¿Puedes gastar sin dar explicaciones?|¿Quién de los dos gana más dinero?|¿Tenéis las cuentas en común?|Organizar juntos las cuentas o ganar menos no es violencia. Importa si puede decidir y disponer sin justificarse.",
      "Una chica de 18 años comparte su clave con su novio «por confianza». ¿Cuándo es una señal de control?|Cuando no puede negarse a darla|Cuando él también comparte la suya|Cuando sus amigas no la comparten|Una contraseña que no se puede negar no es confianza."
    ],
    inc: [
      "Sobre el dinero, las pantallas y los hijos como vías de control|Terminan en cuanto la pareja se separa|La falta de ahorros dificulta la salida|Los hijos son víctimas por sí mismos|La separación puede cambiar la forma del control sin que cambie su objetivo."
    ],
    seq: [],
    cls: [
      "¿Qué forma de violencia es?|Económica: impedirle trabajar; endeudarla|Digital: exigir la ubicación; acosar con mensajes|Ambiental: romper objetos; destrozar recuerdos"
    ] },
  { t: "No todas las violencias son iguales",
    tip: "Johnson (2006) propuso mirar el control que rodea a la agresión y distinguió terrorismo íntimo, resistencia violenta, violencia situacional y control violento mutuo. Situacional no significa leve, y que ella haya pegado no descarta que viva bajo control. Con control, miedo o riesgo no se propone terapia de pareja.",
    v: [
      "Terrorismo íntimo=Violencia al servicio de un control general sobre la otra persona",
      "Resistencia violenta=Ella responde con violencia a quien la controla",
      "Violencia situacional=Conflicto que escala hasta la agresión sin un patrón general de control",
      "Control violento mutuo=Los dos intentan dominar, algo raro",
      "Simetría de género=Debate sobre si hombres y mujeres agreden en cifras parecidas",
      "Tiwari et al. (2015)=Estudio en Hong Kong con 613 mujeres que habían sufrido violencia de pareja",
      "Encuestas generales=Fuente que, según Johnson, capta sobre todo violencia situacional",
      "Casas de acogida=Lugar donde, según Johnson, se ve más terrorismo íntimo"
    ],
    g: [
      "Para clasificar la violencia, Johnson mira el ___ que hay alrededor de la agresión.|control|daño|alcohol",
      "El tipo que Johnson considera raro es el control violento ___.|mutuo|coercitivo|situacional",
      "En Tiwari et al. (2015), las mujeres con ___ tenían más lesiones, depresión y estrés postraumático.|terrorismo íntimo|violencia situacional|resistencia violenta",
      "Contar actos sin preguntar por el miedo y las consecuencias ___ fenómenos distintos.|mezcla|separa|descarta",
      "Con control, miedo o riesgo no se propone terapia de ___.|pareja|grupo|trauma"
    ],
    tf: [
      "En la tipología de Johnson, el terrorismo íntimo se define por la gravedad de las lesiones.|F|Se define por el control general sobre la otra persona, no por la gravedad de un golpe.",
      "La violencia situacional puede causar lesiones graves.|V",
      "Que una mujer haya empujado a su pareja es compatible con que viva bajo control coercitivo.|V",
      "Resistencia violenta y control violento mutuo describen lo mismo, porque en ambos casos agreden los dos.|F|En la resistencia ella responde a quien la controla. En el control mutuo, los dos intentan dominar."
    ],
    q: [
      "Inés dice: «Yo también soy una maltratadora, le empujé». Él le cerraba la puerta para que no saliera, y ya lo había hecho otras veces. ¿Qué tipo de Johnson encaja mejor con el empujón de ella?|Resistencia violenta|Control violento mutuo|Violencia situacional|Fue un intento de salir ante quien la controla. Hay que valorar además el riesgo, porque impedirle salir es una señal seria.",
      "¿Cómo explica Johnson que encuestas y casas de acogida den resultados distintos?|Captan tipos diferentes de violencia|Las casas de acogida usan muestras mayores|Las encuestas preguntan por el miedo|Las encuestas captan sobre todo violencia situacional, y los servicios, terrorismo íntimo. No se trata de quién exagera.",
      "Una profesional duda entre terrorismo íntimo y violencia situacional. ¿Qué debería explorar?|El miedo y el patrón de control|El número de discusiones al mes|El motivo de la última pelea|No se clasifica sin preguntar por el miedo y el control. La situacional no es la opción por defecto.",
      "Una pareja pide terapia conjunta y, a solas, ella cuenta que teme la reacción de él al llegar a casa. ¿Qué es lo adecuado?|No hacer terapia de pareja y valorar el riesgo|Empezar la terapia y acordar unas normas|Mediar para que pacten cómo discutir|Hablar con sinceridad delante de él puede tener consecuencias en casa. Con miedo o control no se propone terapia de pareja."
    ],
    inc: [
      "Sobre la tipología de Johnson|La violencia situacional equivale a violencia leve|No sirve para restar importancia a una denuncia|Es una guía para preguntar mejor, no un diagnóstico|Situacional indica que falta un patrón general de control, no que la violencia sea leve."
    ],
    seq: [],
    cls: [
      "Terrorismo íntimo o violencia situacional|Terrorismo íntimo: control general; más visible en casas de acogida y juzgados; «control violento coercitivo»|Violencia situacional: conflicto que escala; más visible en encuestas generales; sin patrón de control"
    ] }
] },
{ n: 3, t: "Una trampa que se cierra poco a poco", cap: 2, pir: "media", mods: [
  { t: "Las tres fases de Walker",
    tip: "Lenore Walker (1979) propuso el ciclo de la violencia a partir de entrevistas: acumulación de tensión, agresión y arrepentimiento o calma, llamada también luna de miel. La tercera fase suele acortarse con el tiempo. Ayuda a comprender la esperanza, la culpa y por qué a veces se pide ayuda y luego se retira.",
    v: [
      "Ciclo de la violencia=Modelo de Lenore Walker (1979) con tres fases",
      "Acumulación de tensión=Fase de irritación y reproches en la que ella mide lo que dice y hace",
      "Agresión=Episodio agudo, que puede ser físico, sexual, verbal o una amenaza",
      "Luna de miel=Fase de disculpas, cariño o simple calma",
      "Esperanza=Sentimiento que se entiende porque ella ha visto al hombre amable y quiere que vuelva",
      "Culpa=Sentimiento que aparece si intentó evitar la agresión y cree que falló",
      "Cita anulada=Cambio que puede reflejar la fase de calma y que no cierra el caso",
      "Mapa que se ofrece=Uso clínico del esquema para que ella lo compare con su historia"
    ],
    g: [
      "Con el tiempo, la fase de arrepentimiento o calma suele ___.|acortarse|alargarse|repetirse igual",
      "Evitar los temas delicados y pedir silencio a los niños es propio de la fase de ___.|tensión|agresión|arrepentimiento",
      "Walker formuló el ciclo a partir de ___ a mujeres que habían sufrido maltrato.|entrevistas|experimentos|encuestas",
      "Tras el arrepentimiento o la calma, vuelve a crecer la ___.|tensión|agresión|confianza",
      "Ante una cita anulada, conviene haber acordado antes una forma ___ de contacto.|segura|diaria|pública"
    ],
    tf: [
      "La fase de arrepentimiento exige que él pida perdón de forma expresa.|F|También puede consistir en que, sin más, deje de agredir. Por eso se habla de arrepentimiento o calma.",
      "En la fase de tensión, una calma momentánea puede alimentar la idea de que todo depende de lo que ella haga.|V",
      "Pedir ayuda tras la agresión y anularla en plena calma indica que el relato no era cierto.|F|No es una contradicción ni una mentira: ha cambiado el momento. La puerta debe quedar abierta.",
      "La agresión del ciclo de Walker puede ser una amenaza dicha en voz baja.|V"
    ],
    q: [
      "Amparo, de 67 años, llamó asustada un lunes y el jueves canceló: «Ya está todo bien, ha estado muy atento». ¿Qué respuesta conviene?|Mantener la cita disponible y sin reproches|Cerrar el caso hasta que esté decidida|Advertirle de que se está equivocando|Una cita anulada no cierra el caso. Conviene dejar la puerta abierta y tener acordado un contacto seguro.",
      "¿Cuál es el orden de las fases según Walker?|Tensión, agresión y arrepentimiento|Agresión, tensión y arrepentimiento|Arrepentimiento, agresión y tensión|La tensión crece, llega la agresión y después aparecen las disculpas o la calma. Cambiar el orden es la trampa típica.",
      "¿Qué frase usa mejor el ciclo en consulta?|«¿Se parece a lo que usted vive?»|«Usted está ahora en la fase dos»|«Le falta la fase de las disculpas»|El esquema se ofrece como un mapa. Decirle en qué fase está le impone una lectura.",
      "Él lleva días irritable y le reprocha todo. Ella mide sus palabras para que no se enfade. ¿Qué fase del ciclo describe?|Acumulación de tensión|Agresión o episodio agudo|Arrepentimiento o calma|Son la irritación, los reproches y las precauciones propios de la primera fase. La calma no depende de lo que ella haga."
    ],
    inc: [
      "Sobre las fases de Walker|La tercera fase tiende a alargarse con los años|La tercera fase puede llegar a desaparecer|La segunda fase puede ser una agresión verbal|Ocurre al revés: la fase de arrepentimiento o calma suele acortarse y puede desaparecer."
    ],
    seq: [
      "Ciclo de la violencia de Walker|Acumulación de tensión>Agresión>Arrepentimiento o calma"
    ],
    cls: [] },
  { t: "Escalada y primeras señales",
    tip: "La violencia suele empezar con conductas que parecen amor o interés y sube poco a poco. Una señal suelta no es un diagnóstico: importa el patrón, si va a más, si ella cede siempre y si teme lo que pasará cuando no ceda. Las señales sirven para prevenir y mirar el presente, no para reprochar el pasado.",
    v: [
      "Escalada=Aumento gradual de la violencia desde conductas que parecían amor o interés",
      "Señal temprana=Conducta que invita a mirar el patrón y que aislada no permite concluir nada",
      "Patrón=Lo que se repite, va a más y se acompaña de miedo a no ceder",
      "Embarazo=Periodo, anterior al nacimiento, en que la violencia puede empezar o agravarse",
      "Devries et al. (2010)=Analizaron datos de 19 países sobre violencia durante el embarazo",
      "«Las señales estaban ahí»=Frase que atribuye a la mujer un saber que entonces no tenía",
      "Prisa por comprometerse=Señal de alerta relacionada con el ritmo de la relación",
      "Celos=Señal de alerta que a menudo se presenta como prueba de amor"
    ],
    g: [
      "En la escalada, cada paso se distingue ___ del anterior.|apenas|claramente|siempre",
      "El miedo y la pérdida de ___ orientan mejor que una conducta aislada.|libertad|memoria|confianza",
      "El embarazo o la convivencia son momentos en los que conviene preguntar, no ___.|causas|riesgos|señales",
      "Devries et al. (2010) hallaron entre el 2,0 y el ___ de violencia en un embarazo, según el país, en mujeres con pareja que habían estado embarazadas.|13,5 %|12,4 %|30,3 %",
      "Un desprecio en forma de ___ puede ser una señal temprana.|broma|disculpa|olvido"
    ],
    tf: [
      "Una sola escena de celos permite concluir que hay maltrato.|F|Una señal suelta no es un diagnóstico. Importa si se repite, si va a más y si ella teme no ceder.",
      "El 12,4 % de la Macroencuesta 2024 sobre el embarazo se refiere solo a mujeres que ya habían sufrido violencia de una pareja.|V",
      "El inicio de la convivencia y el embarazo son causas habituales de la violencia.|F|Son momentos en los que puede empezar o agravarse y conviene preguntar, no causas.",
      "La pérdida de empleo de él es un momento en el que la violencia puede empezar o agravarse.|V"
    ],
    q: [
      "Lucía, de 19 años, cuenta que su novio le pide una foto de dónde está cada vez que sale, «porque se preocupa». ¿Qué pregunta orienta mejor?|¿Qué pasa si un día no se la mandas?|¿Por qué sigues con él si te controla?|¿Cuántas fotos le mandas al día?|La respuesta útil está en lo que ocurre ante un «no». Preguntar por qué sigue pone el problema en ella.",
      "Una amiga le dice: «Las señales estaban ahí, tenías que haberlo visto». ¿Qué error contiene la frase?|Le atribuye un saber que no tenía|Confunde señales con causas|Exagera el valor de los celos|Las señales se ven con claridad al final, con la historia completa. No sirven para examinar el pasado de nadie.",
      "¿Por qué no se pueden comparar las cifras de Devries et al. (2010) y de la Macroencuesta 2024 sobre el embarazo?|Cambian el método y el grupo|Cambian solo los países|Cambia solo la fecha|En la Macroencuesta son mujeres que ya habían sufrido violencia. También cambian el método y los tipos de violencia.",
      "¿Qué explica la idea de escalada?|Que lo inaceptable llegue a parecer normal|Que la violencia empiece de forma repentina|Que la calma dure más con los años|La violencia suele subir poco a poco, y cada paso se distingue apenas del anterior."
    ],
    inc: [
      "Sobre las señales tempranas|Sirven para juzgar lo que ella no vio a tiempo|Incluyen el enfado o el castigo ante un «no»|Cobran sentido dentro de un patrón repetido|Sirven para prevenir y mirar el presente. Usarlas para juzgar el pasado le atribuye un saber que no tenía."
    ],
    seq: [],
    cls: [] },
  { t: "Lo que el ciclo no explica",
    tip: "El ciclo describe muchas historias, pero no es un requisito. Nació de una muestra no representativa, no siempre hay tres fases y encaja mal con un control que no descansa. Además, la imagen de la explosión sugiere que él pierde el control, cuando suele elegir dónde, cuándo y con quién. Si no encaja, falla el esquema, no ella.",
    v: [
      "Muestra de Walker=Mujeres de Estados Unidos que habían sufrido maltrato, no representativa",
      "Ausencia de golpes=Lo que puede parecer desde fuera una luna de miel bajo control continuo",
      "Control continuo=Dominio sin pausas, que sigue también en los días tranquilos",
      "Imagen de la explosión=Idea de que él estalla, que sugiere una pérdida de control",
      "Elegir dónde y cuándo=Indicio de que él puede contenerse en otros contextos",
      "Hipótesis valiosa=Lo que permitieron formular los relatos recogidos por Walker",
      "Valor pericial del ciclo=Ninguno: no es prueba ni criterio diagnóstico",
      "Mirada ampliada=Preguntar también por los días en que no pasa nada"
    ],
    g: [
      "El ciclo de Walker es una descripción ___.|clínica|diagnóstica|pericial",
      "La muestra de Walker no era ___ de todas las mujeres que sufren violencia.|representativa|descriptiva|informativa",
      "Si su historia no encaja en el ciclo, el que falla es el ___.|esquema|relato|recuerdo",
      "Responder con corrección a su jefe y humillar a su pareja muestra que él puede ___.|contenerse|cambiar|arrepentirse",
      "El ciclo encaja mal con un control ___.|continuo|ocasional|económico"
    ],
    tf: [
      "Si nunca hubo disculpas, el relato de la mujer pierde credibilidad.|F|La ausencia de una fase no indica que el relato sea falso. Hay relaciones en las que nunca hubo disculpas.",
      "En algunas relaciones las agresiones llegan sin una tensión previa reconocible.|V",
      "Reconocer las tres fases en un relato demuestra que hubo maltrato.|F|Su presencia tampoco lo demuestra. El ciclo no es una prueba pericial.",
      "Preguntar cuándo fue la última agresión no sobra, pero es insuficiente si se hace sola.|V"
    ],
    q: [
      "Berta ha leído sobre el ciclo de Walker y dice: «Lo mío no debe de ser eso. Él nunca me ha pedido perdón». Entrega los recibos de cada compra y ensaya cómo contarle un cambio de horario. ¿Qué haría el psicólogo?|Dejar el esquema y explorar un día corriente|Buscar con ella la fase que no recuerda|Concluir que se trata de un conflicto|El ciclo no es un requisito. Berta vive pendiente de la reacción de él, y eso importa aunque no siga el dibujo.",
      "¿Qué límite del ciclo señala la idea de que «el control no descansa»?|Que la calma puede ser solo falta de golpes|Que la tensión previa siempre se reconoce|Que las disculpas siempre son sinceras|En los días tranquilos él sigue revisando y ordenando, y ella continúa pidiendo permiso y calculando riesgos.",
      "¿Qué problema tiene la imagen de una tensión que «estalla»?|Sugiere que él pierde el control|Sugiere que él lo planea todo|Sugiere que no habrá calma|Suele elegir dónde, cuándo y con quién, lo que indica que puede contenerse.",
      "¿Cómo conviene presentar hoy el modelo de Walker?|Como un mapa que sirve a algunas mujeres|Como una regla que siguen todas las relaciones|Como una teoría superada que no se usa|Describe muchas historias, no todas. Si encaja, puede aliviar y ordenar."
    ],
    inc: [
      "Sobre los límites del ciclo|Su presencia equivale a un diagnóstico de maltrato|Las fases pueden mezclarse o cambiar con los años|Partió de una muestra que no era representativa|El ciclo es una descripción clínica. No es un criterio diagnóstico ni una prueba."
    ],
    seq: [],
    cls: [
      "¿Qué mirada refleja la pregunta?|Solo el ciclo: ¿cuándo fue la última agresión?; ¿se arrepintió después?; ¿en qué fase están ahora?|Mirada ampliada: ¿qué no puede hacer por temor?; ¿quién decide sobre el dinero?; ¿cómo son los días sin agresión?"
    ] },
  { t: "Irse es un proceso",
    tip: "Preguntar «¿por qué no se fue?» pone el problema en ella. Es mejor preguntar qué se lo impide, qué la ayudaría y por qué él no para. La salida es un proceso con barreras reales y a veces con vueltas. Separarse no siempre termina con la violencia, así que la salida se prepara con apoyo y la protección sigue después.",
    v: [
      "Anderson y Saunders (2003)=Revisión que describe la salida como un proceso con varios cambios",
      "Barrera para la salida=Obstáculo real, como el miedo o la falta de vivienda",
      "Punto de inflexión=Hecho o comprensión que cambia la forma de ver la relación y las opciones",
      "Chang et al. (2010)=Entrevistaron a mujeres sobre qué cambió su forma de ver la relación",
      "Abuso posseparación=Violencia que continúa tras la ruptura, como amenazas o uso de los hijos",
      "Brownridge et al. (2008)=Estudio canadiense con 7.369 mujeres según su estado civil",
      "Ornstein y Rickne (2013)=Hallaron que el control previo predecía el acoso tras la ruptura",
      "Vuelta=Regreso a la relación que no borra lo aprendido"
    ],
    g: [
      "En Brownridge et al. (2008), la violencia entre las separadas era unas ___ veces la de las casadas.|nueve|cuatro|dos",
      "En Ornstein y Rickne (2013), lo que mejor predecía el acoso tras la separación era el ___ previo.|control|divorcio|consumo",
      "El aislamiento y la presión familiar son barreras ligadas al ___.|entorno|vínculo|miedo",
      "A menudo se cita un número fijo de intentos antes de la salida definitiva, pero no está ___.|demostrado|divulgado|permitido",
      "La Macroencuesta 2024 halló más rupturas entre quienes ___.|pidieron ayuda o denunciaron|no hablaron con nadie|se culpaban de lo ocurrido"
    ],
    tf: [
      "La separación pone fin al riesgo, de modo que la protección puede retirarse.|F|La violencia puede continuar, y separarse puede ser un momento de riesgo. La protección sigue después.",
      "Algunas mujeres recién separadas están peor que las que siguen en la relación.|V",
      "El mayor porcentaje de rupturas entre quienes pidieron ayuda demuestra que la ayuda las produjo.|F|Es una asociación: no demuestra que pedir ayuda produjera la ruptura.",
      "Según Chang et al. (2006), los cambios de la mujer no siguen etapas ordenadas.|V"
    ],
    q: [
      "Yamila ha vuelto con su pareja por segunda vez porque no podía pagar una habitación. Teme que en el servicio se enfaden. ¿Qué respuesta ayuda más?|Recibirla y preguntarle por su seguridad|Recordarle lo que ya se le advirtió|Cerrar el caso hasta que esté decidida|Volver forma parte de muchos procesos de salida. Después se revisa qué falló, y mantener el contacto conserva la ayuda.",
      "¿Qué pregunta evita colocar el problema en la mujer?|¿Qué le impide salir?|¿Por qué no se fue?|¿Por qué ha vuelto?|Preguntar qué se lo impide busca los obstáculos. Las otras dos la hacen responsable de lo que hace él.",
      "Una mujer no se va porque teme las represalias de él. ¿Qué ayuda pide esa barrera?|Protección|Autoestima|Empleo|Cada barrera pide una ayuda distinta: el miedo fundado pide protección, y la falta de vivienda, una vivienda.",
      "¿Qué mencionaron las mujeres como punto de inflexión en Chang et al. (2010)?|Proteger a otras personas|Cumplir un plazo fijado antes|Completar todas las etapas|Citaron también una violencia más grave, conocer opciones y apoyos, el cansancio y la traición."
    ],
    inc: [
      "Sobre la salida de la relación|Quedarse indica que no es tan grave|Puede haber varias idas y vueltas|Conviene prepararla con apoyo|Quedarse no mide la gravedad: puede reflejar miedo fundado, falta de dinero o vivienda, hijos, aislamiento o esperanza."
    ],
    seq: [],
    cls: [
      "Barreras que dificultan la salida|Miedo: a represalias; a perder a los hijos|Falta de medios: dinero y vivienda; empleo; papeles|Entorno: aislamiento; presión familiar; servicios que no responden"
    ] }
] },
{ n: 4, t: "Por qué ocurre y por qué continúa", cap: 2, pir: "baja", mods: [
  { t: "Un mapa en cuatro niveles",
    tip: "Heise (1998) ordenó los factores en un modelo ecológico con cuatro niveles que se influyen: persona, relación, comunidad y sociedad. Ninguno basta por sí solo. Los niveles de fuera hacen más fácil o más difícil agredir y encontrar ayuda, pero la decisión de agredir sigue siendo individual.",
    v: [
      "Modelo ecológico=Ordena los factores de la violencia en cuatro niveles que se influyen",
      "Lori Heise (1998)=Autora que propuso ordenar los factores en niveles",
      "Persona=Nivel de la historia de cada uno, sus actitudes y el consumo",
      "Relación=Nivel del control, el aislamiento y quién toma las decisiones",
      "Comunidad=Nivel de la respuesta de la familia, el vecindario, el trabajo y los servicios",
      "Sociedad=Nivel de las normas que justifican la violencia, las leyes y la desigualdad",
      "Paradoja nórdica=Prevalencias altas de violencia en la pareja en países muy igualitarios",
      "Heise y Kotsadam (2015)=Reunieron encuestas de varios países sobre normas, leyes y violencia"
    ],
    g: [
      "La respuesta del vecindario y de los servicios pertenece al nivel de la ___.|comunidad|sociedad|relación",
      "La dependencia económica respecto a él se sitúa en el nivel de la ___.|relación|persona|comunidad",
      "El término «paradoja nórdica» aparece en Gracia y ___ (2016).|Merlo|Heise|Kotsadam",
      "La decisión de agredir sigue siendo ___, aunque influyan los niveles de fuera.|individual|compartida|social",
      "Heise y Kotsadam (2015) describen ___ entre contextos, no lo que hará una persona.|asociaciones|causas|predicciones"
    ],
    tf: [
      "La paradoja nórdica demuestra que la igualdad aumenta la violencia en la pareja.|F|No hay una explicación cerrada. Indica que la relación entre igualdad y violencia es menos sencilla de lo que se suponía.",
      "Según el modelo ecológico, el nivel social explica por sí solo la violencia.|F|Ningún nivel basta por sí solo. Atribuirlo todo a la sociedad sería como si él no decidiera.",
      "Hay más violencia donde las normas justifican que el hombre controle la conducta de la mujer.|V",
      "Una infancia difícil puede ser un dato cierto y, aun así, explicar poco.|V"
    ],
    q: [
      "Manuela tiene una discapacidad física. Su marido está presente en cada consulta y el equipo anotó «baja iniciativa». ¿Qué aporta usar el modelo ecológico?|Ver que pesaba su situación|Confirmar un rasgo de Manuela|Hallar la causa única del caso|Había falta de transporte, control de él y desconocimiento de sus derechos. El primer paso fue una visita a solas.",
      "«¿Quién sabe lo que pasa y cómo respondió?» ¿Qué nivel del modelo explora esta pregunta?|La comunidad|La relación|La sociedad|La comunidad reúne las respuestas de la familia, el vecindario, el trabajo y los servicios.",
      "¿A qué nivel corresponden las leyes que perjudican a la mujer en la propiedad?|Sociedad|Comunidad|Relación|Las normas, las leyes y la desigualdad forman el nivel social. Heise y Kotsadam (2015) las asociaron a más violencia.",
      "¿Qué dos simplificaciones evita el modelo?|Reducirlo todo a él o a la sociedad|Separar la ley de la atención clínica|Confundir conflicto y violencia|Ni todo es la psicología de un hombre concreto ni todo es la sociedad, como si él no decidiera."
    ],
    inc: [
      "Sobre el modelo ecológico|Predice si un hombre concreto agredirá|Sus niveles se influyen entre sí|Abre vías de ayuda en cada nivel|Ordena factores y orienta preguntas. Las asociaciones entre contextos no predicen lo que hará una persona."
    ],
    seq: [
      "Niveles del modelo ecológico, de dentro afuera|Persona>Relación>Comunidad>Sociedad"
    ],
    cls: [
      "¿Qué nivel del modelo ecológico?|Persona: actitudes; consumo; historia de cada uno|Comunidad: respuesta del vecindario; respuesta de los servicios|Sociedad: normas que justifican; leyes; desigualdad"
    ] },
  { t: "Quien agrede",
    tip: "No hay un perfil del maltratador: los hay de todas las edades, profesiones y estudios, y la mayoría no tiene un trastorno mental que lo explique. Informa más lo que ocurre dentro de la relación que la personalidad de él. Ver violencia entre los padres aumenta el riesgo de repetirla, pero la mayoría no la repite.",
    v: [
      "Marcador=Característica asociada a agredir que no dibuja un retrato ni determina",
      "Spencer et al. (2022)=Revisión de 503 estudios sobre hombres y mujeres que agredían",
      "Mootz et al. (2023)=Análisis de 51 estudios del África subsahariana",
      "Yakubovich et al. (2018)=Revisión de 60 estudios prospectivos sobre el riesgo de sufrir violencia",
      "Exposición=Lo que describen los factores estudiados en ella, sin hablar de culpa",
      "«Era un hombre normal»=Sorpresa que nace de creer que quien agrede tendría que notarse",
      "Violencia entre los padres=Antecedente que aumenta el riesgo, aunque la mayoría no la repite",
      "Dinámica de la relación=Junto a otras formas de violencia, uno de los marcadores más fuertes"
    ],
    g: [
      "La mayoría de quienes agreden a su pareja no tiene un trastorno ___ que lo explique.|mental|físico|infantil",
      "En Mootz et al. (2023), el efecto del consumo de sustancias fue ___.|pequeño|grande|nulo",
      "Yakubovich et al. (2018) señalan que hay más estudios sobre ___.|ella que sobre él|él que sobre ella|hijos que sobre padres",
      "La mayoría de los estudios que revisaron Yakubovich et al. (2018) procedía de ___.|Estados Unidos|España|África subsahariana",
      "El peligro no se valora por la impresión que él causa, sino con información ___.|concreta|general|reservada"
    ],
    tf: [
      "Un hombre educado y respetado en su trabajo puede ser violento en casa.|V",
      "Quien vio violencia entre sus padres acabará repitiéndola con su pareja.|F|Aumenta el riesgo, pero la mayoría no la repite. Presentarlo como un destino es inexacto.",
      "Los datos sobre factores en las mujeres indican qué hicieron ellas para sufrir la violencia.|F|Hablan de exposición, no de culpa. Indican dónde hace falta más protección.",
      "El riesgo se estima con información concreta y con instrumentos adecuados.|V"
    ],
    q: [
      "Carmen, profesora, repite: «Algo tendré yo, porque es mi segunda relación así». ¿Qué respuesta es más adecuada?|«Cada uno decidió cómo tratarla»|«Busquemos por qué los elige»|«Trabajemos su dependencia»|La responsabilidad es de quien agrede. Lo que se mira con ella es cada historia y qué necesita para estar segura.",
      "Según Spencer et al. (2022), ¿qué marcadores se asocian con más fuerza a agredir físicamente a la pareja?|Otras violencias y la dinámica de la relación|El desempleo y el lugar de nacimiento|Los trastornos mentales y la edad|Informa más lo que ocurre en la relación que buscar rarezas en la personalidad de él.",
      "Un marido acompaña a todas las citas y resulta amable y colaborador. ¿Qué regla conviene aplicar?|No descartar la violencia por su trato|Deducir la violencia de su interés|Pedirle a él su versión de los hechos|La impresión que causa no informa del peligro. Tampoco debe deducirse la violencia de un diagnóstico o de un origen.",
      "Una madre separada teme que su hijo «salga como él». ¿Qué dato le ayuda?|La mayoría no repite la violencia|La infancia no tiene ningún efecto|El riesgo se hereda solo del padre|Haberla visto aumenta el riesgo, con un efecto que varía según el estudio, pero no es un destino."
    ],
    inc: [
      "Sobre quienes agreden|Comparten un perfil que permite reconocerlos|Muchos solo son violentos en casa|Los hay de todos los niveles de estudios|No hay un perfil del maltratador. La investigación ofrece marcadores asociados, no un retrato."
    ],
    seq: [],
    cls: [] },
  { t: "Lo que sostiene la violencia",
    tip: "Una pregunta es por qué empieza la violencia y otra por qué continúa. Los factores de mantenimiento actúan en quien agrede, en la relación y en el entorno: dificultan que él pare o que ella salga. Hablar de mantenimiento no significa que ella la mantenga. Lo que mantiene se puede cambiar, y muchas palancas están fuera de ella.",
    v: [
      "Factor de mantenimiento=Dificulta que la violencia pare o que ella pueda salir",
      "Refuerzo=Él consigue obediencia o silencio sin consecuencias en contra",
      "Minimización=Restar importancia, como en «solo fue un empujón»",
      "Negación=Rechazar los hechos, como en «te lo estás inventando»",
      "Refuerzo intermitente=Buen trato imprevisible entre episodios de maltrato, que sostiene la esperanza",
      "Gracia (2014)=Editorial sobre las actitudes que culpan a la víctima en la Unión Europea",
      "Aislamiento=Factor de la relación por el que tiene menos apoyo y depende más de él",
      "Respuesta tibia del entorno=A ella le quita fuerzas para pedir ayuda y a él le confirma que no pasa nada"
    ],
    g: [
      "El buen trato que aparece de forma ___ entre episodios mantiene viva la esperanza.|imprevisible|constante|calculada",
      "«Solo fue un empujón» es un ejemplo de ___.|minimización|negación|luz de gas",
      "Un servicio que no pregunta es un factor de mantenimiento del ___.|entorno|vínculo|agresor",
      "Si la violencia le da lo que busca y nadie le pone límites, él recibe un ___.|refuerzo|castigo|desencadenante",
      "Llamarla «dependiente» convierte en un ___ de ella lo que a menudo es un efecto de la violencia.|rasgo|deber|derecho"
    ],
    tf: [
      "Que ella calle o retire una denuncia significa que contribuye a mantener la violencia.|F|Son respuestas a una situación peligrosa y con pocas salidas. Describen lo difícil que es, no lo que quiere.",
      "Muchas de las palancas que pueden frenar lo que mantiene la violencia están fuera de la mujer.|V",
      "Los factores que inician la violencia son los mismos que la mantienen.|F|Por qué empieza y por qué continúa son dos preguntas distintas.",
      "Que la agresión tenga consecuencias para él es una de las palancas de cambio.|V"
    ],
    q: [
      "El novio de Nuria cobra la nómina de los dos en una cuenta que solo maneja él, y ella lleva un año sin ver a su hermana. ¿Qué conviene trabajar?|Contactos seguros e información de opciones|Su falta de decisión y su carácter dependiente|Un acuerdo con él para compartir la cuenta|El aislamiento y el control del dinero mantienen la situación. Los pasos los elige ella, valorando antes si son seguros.",
      "Tras semanas de desprecios, él tiene un día cariñoso que nadie esperaba, y ella vuelve a confiar en que cambie. ¿Qué lo explica?|El refuerzo intermitente|La paradoja nórdica|La causa contribuyente|El buen trato imprevisible entre episodios mantiene viva la esperanza. No es un defecto de ella.",
      "¿Cuál de estos es un factor de mantenimiento?|Una familia que aconseja aguantar|La discusión previa a la agresión|La lesión del último episodio|El entorno que calla o presiona dificulta salir. La discusión es un desencadenante, y la lesión, una consecuencia.",
      "¿Por qué la violencia puede seguir «funcionándole» a él?|Consigue obediencia y apenas le cuesta|Pierde el control sin darse cuenta|Ella acaba por aceptarla sin miedo|En términos de aprendizaje hay un refuerzo sin consecuencias en contra. Ella cede por miedo, no por aceptación."
    ],
    inc: [
      "Sobre los factores de mantenimiento|Muestran que ella quiere seguir en la relación|Actúan en él, en la relación y en el entorno|Se pueden cambiar, lo que da esperanza|Describen lo que se lo pone difícil a ella, no lo que quiere."
    ],
    seq: [],
    cls: [
      "¿En qué plano actúa?|En quien agrede: minimización; negación; refuerzo sin consecuencias|En la relación: apartarla de su gente; manejar el dinero; buen trato imprevisible|En el entorno: vecindario que calla; servicio que no pregunta"
    ] },
  { t: "Un detonante no es una causa",
    tip: "El desencadenante es lo que ocurre justo antes de la agresión: no la causa ni la justifica. Lo mismo pasa en muchas parejas sin violencia y, si ella evita un motivo, aparece otro. El alcohol puede ser una causa contribuyente, ni necesaria ni suficiente, y nunca exculpa. La responsabilidad es de quien agrede.",
    v: [
      "Desencadenante=Lo que ocurre justo antes de la agresión, sin causarla ni justificarla",
      "Causa contribuyente=Aumenta la probabilidad sin ser necesaria ni suficiente",
      "Responsabilidad=Corresponde a quien decide agredir y no se reparte entre los dos",
      "Leonard y Quigley (2017)=Autores que valoraron el papel del alcohol en la violencia de pareja",
      "Motivo que cambia=Indicio de que evitar un tema no detiene la agresión",
      "Anticipar el peligro=Uso legítimo de conocer lo que suele preceder a los episodios",
      "«No le lleves la contraria»=Consejo que repite la lógica de quien la controla",
      "Tratar el consumo=Medida que ayuda, pero no basta para dar por segura a la mujer"
    ],
    g: [
      "El alcohol no es necesario ni ___ para que haya violencia en la pareja.|suficiente|frecuente|relevante",
      "La frase «Todo empezó porque llegué tarde» señala ___, no la causa.|el desencadenante|la responsabilidad|el mantenimiento",
      "Otro nombre para el desencadenante es ___.|precipitante|mantenedor|marcador",
      "Si los episodios se agravan con las entregas de los niños, esos días necesitan más ___.|protección|paciencia|diálogo",
      "Explicar una agresión no es ___.|disculparla|describirla|comprenderla"
    ],
    tf: [
      "Si él deja de beber, la violencia se acabará.|F|No está garantizado: muchos agreden sobrios. Tratar el consumo ayuda, pero no basta.",
      "Casi todas las parejas discuten por dinero o tareas, y eso muestra que la discusión no causa la agresión.|V",
      "Conocer los desencadenantes sirve para fijar normas de conducta que ella debe cumplir.|F|Sirve para anticipar el peligro y protegerla. Convertirlos en normas repite la lógica de quien la controla.",
      "El alcohol puede aumentar la probabilidad o la gravedad de la violencia.|V"
    ],
    q: [
      "Mercedes dice: «Si no le hubiera contado lo de la abogada, no se habría puesto así». ¿Qué separa la psicóloga con ella?|Lo que pasó antes y lo que él decidió|Su parte de culpa y la parte de él|El motivo verdadero y el aparente|Dar una noticia fue el desencadenante. Amenazarla fue una decisión de él, que podía haber hecho otra cosa.",
      "Ella deja de ver a sus amigas para no enfadarle, y el problema pasa a ser la cena. ¿Qué muestra este cambio?|Que no dependía de ella evitarlo|Que aún no dio con el motivo real|Que la causa estaba en la cena|Si el motivo cambia y la agresión sigue, evitar motivos no la detiene. No fracasó por hacerlo mal.",
      "¿Cómo definen Leonard y Quigley (2017) el papel del alcohol?|Como causa contribuyente|Como causa suficiente|Como causa necesaria|Aumenta la probabilidad con un peso parecido al de otros factores, pero hay agresiones sin alcohol y consumo sin agresiones.",
      "Los trámites judiciales parecen preceder a las amenazas. ¿Qué uso de ese dato es adecuado?|Revisar el riesgo antes de cada fecha|Aplazar los trámites para no enfadarle|Pedirle a ella que lo hable con él|El desencadenante se usa para protegerla. Pedirle que ceda o que se enfrente a él la pone en peligro."
    ],
    inc: [
      "Sobre el alcohol y la violencia|Haber bebido reduce la responsabilidad de él|Muchos hombres beben y no agreden|Tratar el consumo puede ayudar|Explicar no es disculpar. La responsabilidad personal es de quien decide agredir."
    ],
    seq: [],
    cls: [
      "¿Qué palabra corresponde?|Factor de riesgo: haber visto violencia entre los padres; aumenta la probabilidad en un grupo|Factor de mantenimiento: aislamiento; falta de dinero|Desencadenante: lo que pasa justo antes; un «no»"
    ] }
] }
);

// SAIMAP Psicología · Violencia de género · Unidades 05–08
window.COURSE.units.push(
{ n: 5, t: "Teorías para comprender", cap: 2, pir: "media", mods: [
  { t: "Género, poder y control",
    tip: "Por qué él agrede y por qué a ella le cuesta salir son dos preguntas distintas, y la segunda no responde a la primera. La perspectiva de género se ocupa sobre todo de la primera: esta violencia sirve para mantener una posición de dominio. La rueda de Duluth pone en el centro el poder y el control, alrededor ocho tácticas y, en el borde, la violencia física y sexual. Ayuda a ver un patrón, pero no explica por qué unos hombres agreden y otros no.",
    v: [
      "Perspectiva de género=Entiende esta violencia como un medio para mantener el dominio en una sociedad desigual",
      "Rueda de Duluth=Esquema de Pence y Paymar con ocho tácticas al servicio del poder y el control",
      "Centro de la rueda=Lugar que ocupa la finalidad de todas las tácticas",
      "Borde de la rueda=Lugar de la violencia física y sexual, que mantiene unido lo demás",
      "Intimidación=Miradas, gestos u objetos rotos que avisan",
      "Coerción y amenazas=Forzarla a hacer algo o anunciar lo que pasará si no cede",
      "Privilegio masculino=Táctica de quien decide él porque «en casa mando yo»",
      "Minimizar, negar y culpar=Táctica de frases como «exageras», «eso no pasó» o «me obligas tú»"
    ],
    g: [
      "La rueda del poder y el control se elaboró en Duluth en los años ___.|ochenta|sesenta|noventa",
      "La rueda distribuye alrededor de su centro ___ tácticas.|ocho|cinco|diez",
      "Convertir a los hijos en mensajeros o en amenaza es una ___ de la rueda.|táctica|finalidad|causa",
      "La rueda ayuda a ver un ___ donde antes había episodios sueltos.|patrón|síntoma|motivo",
      "La rueda encaja peor en la violencia ___, donde no hay un patrón general de control.|situacional|económica|psicológica"
    ],
    tf: [
      "Que una mujer dependa del sueldo de su pareja no explica que él la agreda.|V",
      "En la rueda del poder y el control, la violencia física y sexual ocupa el centro.|F|El centro es la finalidad, el poder y el control. La violencia física y sexual forma el borde.",
      "Los golpes pueden ser pocos y, aun así, dar fuerza a las demás tácticas.|V",
      "La perspectiva de género explica por qué, en una misma sociedad, unos hombres agreden y otros no.|F|Ese es justo su límite. Explica mejor por qué la sufren sobre todo mujeres y por qué hay tanto control."
    ],
    q: [
      "Pilar, de 71 años, dice que su marido «solo» la empujó hace décadas. Con la rueda delante ve que él guarda la cartilla y decide a quién visita. ¿Qué le ha aportado el esquema?|Ver como un patrón hechos que tenía sueltos|Un diagnóstico de lo que le ocurre a su marido|Una medida del riesgo que corre al volver a casa|La rueda reúne tácticas distintas bajo una misma finalidad. Ni diagnostica ni sirve para medir el riesgo.",
      "¿Qué error se comete al mezclar las dos preguntas sobre la violencia en la pareja?|Buscar en ella el motivo de lo que hace él|Dar demasiada importancia al contexto social|Olvidar que los hijos también son víctimas|Lo que a ella le dificulta salir, como el miedo o el dinero, no explica que él agreda.",
      "Apartarla de su gente y de sus actividades corresponde a la táctica de…|aislamiento|intimidación|abuso emocional|El aislamiento la separa de su entorno. La intimidación avisa con gestos, y el abuso emocional humilla.",
      "¿Qué explica bien la perspectiva de género?|Por qué la sufren sobre todo mujeres|Por qué agreden unos hombres y otros no|Por qué hay casos sin patrón de control|Las otras dos opciones recogen lo que no explica o donde encaja peor."
    ],
    inc: [
      "Sobre la rueda del poder y el control|Su centro lo forman los rasgos de la mujer|El abuso económico es una de sus tácticas|La elaboraron Pence y Paymar|El centro es la finalidad de quien agrede, el poder y el control. Ningún rasgo de ella forma parte del esquema."
    ],
    seq: [],
    cls: [
      "Lugar en la rueda|Centro: poder; control|Tácticas: aislamiento; intimidación; abuso económico; usar a los hijos|Borde: violencia física; violencia sexual"
    ] },
  { t: "Lo que se aprende en casa",
    tip: "Según el aprendizaje social de Bandura, aprendemos observando y repetimos lo que da resultado. Así se entiende cómo un hombre concreto aprende a usar la violencia y por qué la mantiene. Haber visto violencia entre los padres aumenta el riesgo de ejercerla o de sufrirla, pero la mayoría no la repite: ni destino ni excusa. La tipología de Holtzworth-Munroe y Stuart está discutida y no sirve para calcular el peligro.",
    v: [
      "Aprendizaje social=Teoría de Bandura: se aprende observando a otros y por las consecuencias",
      "Aprendizaje por observación=Adquirir una conducta viéndola en personas importantes para uno",
      "Consecuencias=Lo que mantiene una conducta aprendida, por ejemplo que la amenaza logre su fin",
      "Transmisión intergeneracional=Mayor riesgo de ejercer o sufrir lo que se vio entre los padres",
      "Mootz et al. (2023)=Revisión de 51 estudios del África subsahariana sobre factores asociados",
      "Grupo solo en la familia=Agresores que no suelen ser violentos fuera de casa",
      "Grupo límite o disfórico=Agresores con inestabilidad emocional, celos y miedo al abandono",
      "Grupo antisocial=Agresores con violencia también fuera de la pareja"
    ],
    g: [
      "La teoría del aprendizaje social es de ___.|Bandura|Seligman|Rusbult",
      "Si él amenaza y consigue lo que busca, la consecuencia ___ esa conducta.|mantiene|extingue|disculpa",
      "Haber visto violencia entre los padres es un factor de ___, no un destino.|riesgo|protección|diagnóstico",
      "La tipología de tres grupos de agresores es de Holtzworth-Munroe y ___.|Stuart|Painter|Fisher",
      "Una infancia difícil ayuda a entender a un adulto, pero no le quita ___.|responsabilidad|sufrimiento|autonomía"
    ],
    tf: [
      "La mayoría de quienes crecieron con violencia entre sus padres no la repite.|V",
      "Todos los hombres que agreden a su pareja vivieron violencia en su infancia.|F|No todos la vivieron. Haberla visto aumenta el riesgo, pero no es necesario ni suficiente.",
      "Saber que un agresor es del grupo «solo en la familia» permite estimar que el peligro para ella es bajo.|F|La tipología no sirve para calcular el peligro. Un hombre correcto con los demás puede ser muy peligroso en casa.",
      "La familia no es la única escuela: también cuentan los amigos y los mensajes culturales.|V"
    ],
    q: [
      "Fátima teme que su hijo de 8 años, que ha empujado a un compañero, «vaya a ser como su padre». ¿Qué respuesta se ajusta a los datos?|Los niños aprenden de lo que ven, también de lo bueno|A su edad lo que vio en casa ya no puede influirle|Lo más probable es que repita lo que vio en su casa|El riesgo aumenta, pero la mayoría no repite la violencia. Una casa tranquila y con límites sin gritos también enseña.",
      "¿A qué pregunta responde el aprendizaje social que la perspectiva de género deja abierta?|Cómo aprende un hombre concreto a usarla|Por qué le cuesta a ella dejar la relación|Por qué la sociedad da más poder al hombre|El aprendizaje social se ocupa de la historia de él. La desigualdad social es terreno de la perspectiva de género.",
      "En la revisión de Mootz et al. (2023), el aumento de riesgo por haber visto violencia en casa fue…|mayor para agredir que para sufrirla|mayor para sufrirla que para agredir|igual para agredir que para sufrirla|Fue de mediano a grande para agredir y pequeño para sufrirla.",
      "¿Qué crítica recibe la tipología de Holtzworth-Munroe y Stuart?|Que sus grupos se solapan|Que solo incluye a mujeres|Que ignora a los antisociales|Los grupos se solapan y una persona puede pasar de uno a otro. El tercer grupo sí recoge a los antisociales."
    ],
    inc: [
      "Sobre la transmisión intergeneracional|Exculpa a quien agrede si sufrió de niño|Aumenta el riesgo de ejercer la violencia|Aumenta el riesgo de sufrir la violencia|Ayuda a entender, pero no quita la responsabilidad de lo que una persona adulta hace."
    ],
    seq: [],
    cls: [
      "Tipología de Holtzworth-Munroe y Stuart|Solo en la familia: no suele ser violento fuera de casa|Límite o disfórico: inestabilidad emocional; celos; miedo al abandono|Antisocial: violencia también fuera de la pareja"
    ] },
  { t: "Indefensión, vínculo traumático y persuasión",
    tip: "Estos modelos describen efectos de la violencia, no su causa. La indefensión aprendida es de Seligman y Walker la llevó a la pareja. Gondolf y Fisher respondieron que la mayoría busca ayuda y que a menudo falla la respuesta. El vínculo traumático de Dutton y Painter se apoya en el desequilibrio de poder y en un trato bueno y malo que se alterna. El «síndrome de Estocolmo doméstico» no es un diagnóstico y tiene poco apoyo empírico.",
    v: [
      "Indefensión aprendida=Dejar de intentarlo tras comprobar que nada de lo que se hace evita el daño",
      "Seligman=Autor que describió en el laboratorio el efecto de un daño inevitable",
      "Walker (1979)=Autora que aplicó la indefensión a la violencia en la pareja",
      "Teoría de la superviviente=Subraya que la mayoría busca ayuda y que a menudo falla la respuesta",
      "Vínculo traumático=Apego a quien hace daño, por poder desigual y trato bueno y malo alternos",
      "Dutton y Painter (1993)=Estudiaron a 75 mujeres que acababan de separarse",
      "Síndrome de Estocolmo doméstico=Propuesta de Montero (2001) sobre la identificación con el agresor",
      "Persuasión coercitiva=Modelo que viene de las sectas: aislar, controlar la información, premio y castigo"
    ],
    g: [
      "La teoría de la superviviente fue propuesta por Gondolf y ___ en 1988.|Fisher|Painter|Martz",
      "El vínculo traumático requiere un desequilibrio de ___ y un trato que se alterna.|poder|edad|afecto",
      "En el estudio de Dutton y Painter, el vínculo había bajado cerca de un ___ a los seis meses.|27 %|50 %|75 %",
      "Escudero y cols. (2005) aplicaron en España a la pareja la persuasión ___.|coercitiva|publicitaria|terapéutica",
      "Lo que parece pasividad puede ser una ___, como callar esta noche para que los niños duerman.|estrategia|patología|aceptación"
    ],
    tf: [
      "La indefensión aprendida es un concepto original de Walker.|F|Es de Seligman, que la estudió con animales. Walker la aplicó en 1979 a la violencia en la pareja.",
      "Echar de menos a quien hizo daño no significa que la decisión de dejarlo fuera mala.|V",
      "El «síndrome de Estocolmo doméstico» es un diagnóstico con amplio apoyo empírico.|F|Es una propuesta española de 2001. No es un diagnóstico y tiene poco apoyo empírico.",
      "La persuasión coercitiva ayuda a entender que una mujer con criterio propio acabe dudando de lo que ve.|V"
    ],
    q: [
      "Elena, arquitecta de 41 años, dejó a su pareja hace dos meses y dice: «Le echo de menos, debo de estar enferma». Él la hundía y después la consolaba. ¿Qué modelo lo explica mejor?|El vínculo traumático|La indefensión aprendida|El aprendizaje social|El vaivén entre daño y consuelo, con poder desigual, fortalece el lazo. No es una enfermedad y suele aflojar.",
      "¿Qué crítica hacen Gondolf y Fisher a la indefensión aprendida?|La mayoría busca ayuda y falla la respuesta|La violencia repetida no llega a agotar a nadie|El modelo solo es válido si ella no trabaja|Desplazan la atención de la supuesta pasividad de ella a la ayuda que recibe.",
      "Según la Macroencuesta de 2024, ¿qué hizo el 78,5 % de las mujeres que habían sufrido alguna vez violencia física, sexual, emocional o miedo de una pareja?|Denunciar o buscar algún tipo de ayuda|Denunciar los hechos ante la policía|Acudir a un servicio especializado|La cifra suma denuncia y ayuda formal o informal. La denuncia sola es mucho menos frecuente.",
      "¿Qué tienen en común la indefensión, el vínculo traumático y la persuasión coercitiva?|Describen efectos de la violencia|Explican por qué agrede él|Son diagnósticos reconocidos|Responden a la segunda pregunta, por qué cuesta salir. No son causas de la agresión ni diagnósticos."
    ],
    inc: [
      "Sobre el vínculo traumático|Se basa en una dependencia previa de ella|Se refuerza cuando el trato es imprevisible|Suele aflojar con el tiempo tras separarse|Sus dos ingredientes son el desequilibrio de poder y la alternancia de trato, no los rasgos previos de ella."
    ],
    seq: [],
    cls: [
      "Cada modelo y su contenido|Indefensión aprendida: Seligman; agotamiento cuando nada evita el daño|Vínculo traumático: Dutton y Painter; trato bueno y malo alternos|Persuasión coercitiva: Escudero y cols.; estudio de las sectas"
    ] },
  { t: "Inversión, dependencia y una mirada conjunta",
    tip: "El modelo de inversión de Rusbult dice que seguir depende de la satisfacción, las alternativas y lo invertido. Por eso ampliar las alternativas suele ser más útil que insistir en que no le conviene. Lo que se llama dependencia es a menudo un efecto del aislamiento. Ningún modelo basta: el ecológico sirve de mapa para juntarlos, y una teoría es útil si ella se reconoce, le quita culpa y abre algún paso posible.",
    v: [
      "Modelo de inversión=El compromiso depende de la satisfacción, las alternativas y lo que se ha puesto",
      "Satisfacción=Elemento de Rusbult que recoge cuánto agrada la relación",
      "Alternativas=Elemento de Rusbult que aumenta con una vivienda, un ingreso o una red",
      "Lo invertido=Años, hijos, casa y amistades comunes puestos en la relación",
      "Rusbult y Martz (1995)=Aplicaron este modelo a mujeres que sufrían violencia",
      "Atrapamiento psicológico=La agresión mina la valía y la confianza en el propio juicio que harían falta para salir",
      "Dependencia emocional=Lo que a menudo es efecto de años de aislamiento, y no un rasgo",
      "Modelo ecológico=Mapa que sitúa cada teoría en su nivel, de la persona a la sociedad"
    ],
    g: [
      "El modelo de inversión se creó para explicar el ___ en cualquier relación.|compromiso|conflicto|maltrato",
      "Un ingreso propio amplía las ___ de una mujer que quiere dejar la relación.|alternativas|inversiones|satisfacciones",
      "El atrapamiento psicológico lo describen ___ et al. (2026).|Arriaga|Escudero|Ellsberg",
      "Redefinir la agresión como «una mala racha» es una forma de ___ lo que pasa.|soportar|resolver|denunciar",
      "En el modelo ecológico, el vínculo traumático y la inversión se sitúan en la ___.|relación|sociedad|comunidad"
    ],
    tf: [
      "Según el modelo de inversión, una relación puede mantenerse aunque la satisfacción sea baja.|V",
      "El modelo de inversión explica por qué agrede él.|F|Explica por qué sigue una relación con pocas salidas y mucho en juego. No dice nada de la causa de la agresión.",
      "La dependencia emocional de la mujer es la causa más aceptada de la violencia.|F|A menudo es un efecto del aislamiento, y en ningún caso explica que él agreda.",
      "Los modelos sobre la violencia en la pareja son piezas complementarias, no teorías rivales.|V"
    ],
    q: [
      "Una mujer de 58 años sigue en una relación que le hace daño porque lleva treinta años en ella y no tiene adónde ir. ¿Qué modelo lo describe mejor?|El modelo de inversión|La persuasión coercitiva|La tipología de agresores|Pesan lo invertido y la falta de alternativas, aunque la satisfacción sea baja.",
      "Rocío, de 34 años y sorda, pregunta por qué tardó seis años en irse. ¿Qué respuesta del psicólogo usa mejor la teoría?|Preguntarle qué apoyos habría necesitado|Explicarle que es una mujer dependiente|Aconsejarle que no piense más en ello|Ver los apoyos que faltaban le quita culpa y abre pasos. La etiqueta convierte en rasgo lo que puede ser efecto.",
      "¿Qué intervención se deduce del modelo de inversión?|Ampliar las alternativas de ella|Insistir en que él no le conviene|Aumentar su satisfacción de pareja|Una vivienda, un ingreso o una red suelen ayudar más que insistir en que no le conviene.",
      "¿Qué condición debe cumplir una teoría para ser útil en consulta?|Que le quite culpa en lugar de añadirla|Que aclare qué parte de culpa es de ella|Que se exprese en términos técnicos|Además, ella debe reconocerse en la explicación, con sus palabras, y esta debe abrir algún paso posible."
    ],
    inc: [
      "Sobre los modelos que explican la violencia|El más completo basta para explicarla entera|Cada uno responde a una pregunta distinta|El modelo ecológico sirve para situarlos|Hay consenso en que ningún modelo explica por sí solo la violencia en la pareja."
    ],
    seq: [],
    cls: [
      "A qué pregunta ayuda a responder|Por qué agrede él: perspectiva de género; aprendizaje social|Por qué a ella le cuesta salir: vínculo traumático; modelo de inversión; indefensión aprendida"
    ] }
] },
{ n: 6, t: "Ideas falsas y respuesta del entorno", cap: 2, pir: "baja", mods: [
  { t: "Lo que se dice de ellas",
    tip: "Un mito sobre la violencia es una creencia falsa, extendida y resistente que la niega, la minimiza o la justifica. Lo que ocurre antes de una agresión es un desencadenante, no una causa, y quedarse no es aceptar. Las denuncias falsas probadas existen y son muy pocas. Un archivo o una absolución no demuestran que la denuncia fuera falsa, y tampoco que fuera cierta.",
    v: [
      "Mito sobre la violencia=Creencia falsa, extendida y resistente que la niega, la minimiza o la justifica",
      "Peters (2008)=Trabajo de referencia para definir qué es un mito sobre la violencia",
      "«Algo haría»=Frase que confunde un desencadenante con una causa",
      "«Si sigue ahí…»=Frase que confunde quedarse con aceptar",
      "«Se lo inventa»=Frase que cuestiona la palabra de ella antes de oírla",
      "Denuncia archivada=Procedimiento que no sigue adelante, sin aclarar si los hechos son ciertos",
      "Denuncia falsa probada=La que un tribunal declara como tal, algo muy poco frecuente",
      "Absolución=Indica que no se ha condenado, no que ella mintiera"
    ],
    g: [
      "Los mitos se agrupan en tres familias: sobre ella, sobre él y sobre la ___.|violencia|justicia|familia",
      "Para 2025, la Fiscalía recoge ___ asuntos en los que se pidió investigar a la denunciante por posible denuncia falsa.|seis|sesenta|seiscientos",
      "Esos asuntos de 2025 equivalen a cerca del ___ de las denuncias de ese año.|0,003 %|0,3 %|3 %",
      "Lo que ocurre justo antes de una agresión es un ___, no una causa.|desencadenante|atenuante|factor de mantenimiento",
      "El problema de mayor tamaño no son las denuncias falsas, sino lo que nunca se ___.|denuncia|archiva|retira"
    ],
    tf: [
      "Repetir un mito exige tener mala intención.|F|Muchas veces se dice de pasada, sin mala intención. El daño depende de quién lo escucha.",
      "El 0,003 % de 2025 no es una tasa exacta de todas las denuncias falsas posibles.|V",
      "Un archivo por falta de pruebas demuestra que la denuncia era falsa.|F|Indica que no se ha podido probar. No aclara si los hechos ocurrieron.",
      "Una absolución no demuestra que la denuncia fuera falsa, y tampoco que fuera cierta.|V"
    ],
    q: [
      "La denuncia de Teresa, de 52 años, se archivó por falta de pruebas. ¿Qué debería escribir la enfermera en su historia clínica?|Lo que ella refiere y los síntomas observados|Que consta un supuesto maltrato ya archivado|Que no hay motivos para preguntar de nuevo|El archivo cierra un procedimiento, pero no dice si Teresa está a salvo ni cómo se encuentra.",
      "¿Qué mide el 0,003 % que se obtiene con los datos de 2025?|Asuntos en que se pidió investigar a la denunciante|Denuncias que terminaron en archivo o en absolución|Condenas firmes por haber puesto una denuncia falsa|Son seis asuntos sobre 204.342 denuncias. Condena firme hay una.",
      "«Algo haría» es un mito porque…|toma un desencadenante por una causa|confunde la denuncia con la condena|supone que el agresor está enfermo|Hay discusiones por dinero o por celos en parejas donde nadie agrede. La responsabilidad es de quien agrede.",
      "Ante una mujer que sigue en la relación, ¿qué pregunta es más útil?|Qué se lo impide y qué la ayudaría|Qué siente todavía por su pareja|Qué pasó para que él se enfadara|Salir es un proceso con miedo, hijos, dinero y esperanza de por medio. Quedarse no es aceptar."
    ],
    inc: [
      "Sobre las denuncias falsas en España|La mayoría de las archivadas lo son|Existen, pero las probadas son muy pocas|Las cifras oficiales no son una tasa exacta|Una denuncia archivada no es una denuncia falsa: solo indica que el procedimiento no siguió adelante."
    ],
    seq: [],
    cls: [
      "Cómo leer los datos|Se puede concluir: las denuncias falsas existen; las probadas son muy pocas|No se puede concluir: un archivo prueba una mentira; una absolución prueba una mentira; el 0,003 % es una tasa exacta"
    ] },
  { t: "Lo que se dice de ellos",
    tip: "Los mitos sobre él buscan una explicación que le quite responsabilidad. La mayoría no tiene un trastorno mental que explique la violencia, el alcohol ni es necesario ni es suficiente, y quien «pierde el control» suele elegir dónde, cuándo y con quién. Estas ideas duran por la creencia en un mundo justo, la distancia defensiva y el sexismo ambivalente, que tiene una cara hostil y otra benévola. También las tienen profesionales.",
    v: [
      "Creencia en un mundo justo=Idea de que a cada cual le pasa lo que merece",
      "Distancia defensiva=Pensar «ella es distinta a mí» para sentirse a salvo",
      "Sexismo ambivalente=Concepto de Glick y Fiske que une una cara hostil y otra benévola",
      "Sexismo hostil=Cara que desprecia a las mujeres",
      "Sexismo benévolo=Cara que las trata como seres frágiles que hay que proteger",
      "«Perdió el control»=Mito que ignora que él suele elegir dónde, cuándo y con quién",
      "«Fue el alcohol»=Mito que toma por causa algo ni necesario ni suficiente",
      "Gracia (2014)=Editorial sobre actitudes que culpan a la víctima en la Unión Europea"
    ],
    g: [
      "El alcohol puede ___ a la violencia, pero ni es necesario ni suficiente.|contribuir|equivaler|obligar",
      "Ser violento solo en casa y sin testigos apunta a una conducta ___.|dirigida|impulsiva|involuntaria",
      "El sexismo ambivalente fue descrito por Glick y ___.|Fiske|Bosch|Stuart",
      "La creencia en un mundo justo lleva a culpar a la ___.|víctima|sociedad|familia",
      "«Los trapos sucios se lavan en casa» convierte la violencia en un asunto ___.|privado|público|sanitario"
    ],
    tf: [
      "El sexismo benévolo también sostiene la desigualdad, aunque parezca amable.|V",
      "La mayoría de los agresores tiene un trastorno mental que explica su violencia.|F|La mayoría no lo tiene. Atribuirla a una enfermedad quita responsabilidad a quien agrede.",
      "La amabilidad de un hombre fuera de casa permite hacerse una idea de cómo es dentro.|F|Muchos solo son violentos en casa. La imagen pública no informa sobre lo que pasa dentro.",
      "Hay hombres que sufren violencia de su pareja y también merecen atención y protección.|V"
    ],
    q: [
      "Aurora cuenta al pediatra que su marido, un entrenador muy querido, la maltrata. Él lo conoce y siente incredulidad. ¿Qué hace bien?|Agradecer que lo cuente y preguntar si está segura|Decirle que le cuesta creerlo para ser sincero|Hablar antes con el marido para oír su versión|No tiene que decidir si él «parece» violento. Debe mantener abierta la puerta y atender a su seguridad.",
      "«A mí no me pasaría, ella es distinta» es un ejemplo de…|distancia defensiva|sexismo hostil|mundo justo|Tranquiliza marcar diferencias con ella. La creencia en un mundo justo supone que cada cual recibe lo que merece.",
      "Alguien sostiene que a las mujeres «hay que cuidarlas porque son frágiles». ¿Qué muestra?|Sexismo benévolo|Sexismo hostil|Distancia defensiva|Es la cara amable del sexismo ambivalente, que también limita a las mujeres.",
      "Ante la frase «los dos son iguales», ¿qué conviene preguntar?|Quién tiene miedo y quién controla|Quién empezó la última discusión|Quién ha puesto antes la denuncia|La frase confunde conflicto con violencia. La igualdad no puede darse por hecha sin esa pregunta."
    ],
    inc: [
      "Sobre los mitos acerca del agresor|«Es un padre estupendo» se sostiene si no pega a los hijos|«Está enfermo» no explica la violencia en la mayoría|Su función común es quitarle responsabilidad|Agredir a la madre también daña a los hijos, aunque no reciban ellos los golpes."
    ],
    seq: [],
    cls: [
      "De quién o de qué habla el mito|Sobre ella: «algo haría»; «se lo inventa»|Sobre él: «está enfermo»; «perdió el control»; «fue el alcohol»|Sobre la violencia: «los dos son iguales»; «eso pasa en otros sitios»"
    ] },
  { t: "Amor romántico y parejas jóvenes",
    tip: "Algunas ideas románticas, como los celos por amor o la entrega total, pueden tapar el control. Lelaurain et al. (2021) hallaron que una mayor adhesión al amor romántico se asocia a culpar más a la víctima y disculpar más al agresor, pero el estudio es correlacional. Con adolescentes ayuda hablar de hechos y efectos, no de etiquetas. Los programas participativos son prometedores, aunque algunos resultados son imprecisos.",
    v: [
      "Mitos del amor romántico=Ideas como la media naranja o los celos por cariño, que pueden tapar el control",
      "Bosch y Ferrer=Investigadoras que han estudiado en España las ideas románticas que dañan",
      "Lelaurain et al. (2021)=Encuesta a 235 personas adultas en Francia sobre amor romántico",
      "Estudio correlacional=Muestra que dos cosas van juntas, no que una produzca la otra",
      "Ideología patriarcal=Vía por la que pasaba la asociación hallada en Francia",
      "Ellsberg et al. (2015)=Revisión que ve más prometedores los programas participativos",
      "SASA!=Programa comunitario probado en Uganda en ocho comunidades",
      "Hechos y efectos=De lo que conviene hablar con adolescentes, en lugar de etiquetas"
    ],
    g: [
      "«Si tiene celos, es que me quiere» puede tapar una conducta de ___.|control|cariño|respeto",
      "El estudio de Lelaurain et al. no permite concluir que una idea ___ la otra.|produzca|acompañe|se asocie con",
      "En la Macroencuesta de 2024, entre quienes habían tenido pareja, declaraban más control las mujeres de ___ años.|16 a 24|35 a 44|55 a 64",
      "El resultado de SASA! sobre violencia física en el último año fue ___.|impreciso|nulo|concluyente",
      "Criticar al chico ante una adolescente puede llevarla a ___.|defenderlo|dejarlo|denunciarlo"
    ],
    tf: [
      "Creer en la media naranja no significa vivir una relación violenta.|V",
      "Está demostrado que el amor romántico causa la violencia en la pareja.|F|Los datos son correlacionales. Muestran una asociación con culpar a la víctima, no una causa de la violencia.",
      "El ensayo de SASA! demostró con seguridad que el programa reduce a la mitad la violencia física.|F|Hubo un 52 % menos en el último año, pero es un dato impreciso que no permite asegurar el efecto.",
      "En las parejas jóvenes, pedir la ubicación o exigir respuesta inmediata se confunde con interés.|V"
    ],
    q: [
      "Carla, de 17 años, dice que su novio le pide la contraseña del móvil porque «las parejas de verdad no tienen secretos». ¿Qué hace mejor la orientadora?|Preguntarle qué pasaría si ella dijera que no|Decirle que es maltrato y que debe dejarlo|Explicarle que a su edad los celos son normales|Una pregunta sobre hechos y efectos abre la conversación. El sermón o la etiqueta suelen cerrarla.",
      "¿Por dónde pasaba la asociación que hallaron Lelaurain et al. (2021)?|Por la ideología patriarcal|Por la falta de experiencia|Por la violencia en la infancia|Se midió como sexismo ambivalente y mitos sobre la violencia en la pareja.",
      "¿Qué programas de prevención señala Ellsberg et al. (2015) como más prometedores?|Los participativos con varios actores|Las charlas informativas en el aula|Las campañas basadas en castigos|Implican a varios actores y cuestionan las normas de género. Una charla no basta.",
      "En el ensayo de SASA! en Uganda, ¿qué cambio hubo entre las mujeres?|Bajó la aceptación de la violencia|Subió el número de denuncias|Bajó la edad de la primera pareja|También bajó la violencia física en el último año, pero ese resultado es impreciso."
    ],
    inc: [
      "Sobre la conversación con adolescentes|Conviene empezar por poner nombre a la relación|Ayuda preguntar qué pasa cuando dice que no|Ayuda preguntar si ha dejado de ver a alguien|Ayudan los hechos y los efectos, no las etiquetas. Un sermón suele cerrar la conversación."
    ],
    seq: [],
    cls: [
      "Dos lecturas del amor|Idea que puede tapar el control: los celos prueban el cariño; el amor todo lo puede; cambiará por mí|Otra forma de verlo: el cariño no necesita vigilar; hace falta respeto; cambia quien se hace responsable"
    ] },
  { t: "Denunciar, callar y ser creída",
    tip: "La mayor parte de esta violencia no se denuncia, pero no denunciar no significa callar: muchas mujeres se lo cuentan a alguien cercano. Ayuda escuchar, creer, ofrecer algo concreto, respetar su ritmo y seguir ahí, sin enfrentarse a él ni exigir que denuncie. La victimización secundaria es el daño que añaden instituciones o profesionales. El 016 informa también a quien quiere ayudar, y el 112 es para un peligro inmediato.",
    v: [
      "Victimización secundaria=Daño que añaden profesionales o servicios al dudar, culpar o hacer repetir",
      "Apoyo del entorno=Escuchar, creer y ofrecer ayuda concreta sin decidir por ella",
      "016=Teléfono de información y apoyo, también para quien quiere ayudar",
      "112=Teléfono al que llamar ante un peligro inmediato",
      "Ayuda concreta=Una cama, cuidar a los niños o acompañarla a una cita",
      "Respetar su ritmo=No decidir por ella ni exigirle que denuncie",
      "No enfrentarse a él=Precaución del entorno, porque podría aumentar el peligro para ella",
      "«Lo resolví sola»=Motivo que da la mitad de quienes no denunciaron (Macroencuesta 2024)"
    ],
    g: [
      "Según la Macroencuesta de 2024, se denunció el ___ de los casos de mujeres que habían sufrido alguna vez violencia física, sexual, emocional o miedo de la pareja.|16,8 %|48,9 %|71,7 %",
      "En esa encuesta, si la violencia sufrida alguna vez había sido física o sexual, la denuncia subía al ___.|26,3 %|48,9 %|78,5 %",
      "La persona a la que más se lo contaron las mujeres de la Macroencuesta de 2024 fue una ___.|amiga|hermana|médica",
      "Seguir ahí aunque ella vuelva con él ayuda, porque el ___ le beneficia a él.|aislamiento|silencio judicial|paso del tiempo",
      "La victimización secundaria la causa la respuesta ___, no una nueva agresión del autor.|institucional|familiar|emocional"
    ],
    tf: [
      "En la Macroencuesta de 2024, la mayoría de las mujeres que habían sufrido alguna vez violencia o miedo de una pareja se lo contó a alguien.|V",
      "No denunciar equivale a no haber pedido ayuda a nadie.|F|En la Macroencuesta de 2024, el 71,7 % de las que habían sufrido alguna vez violencia o miedo de una pareja lo contó.",
      "La victimización secundaria es una nueva agresión del mismo autor tras la denuncia.|F|Es el daño que añaden las instituciones o los profesionales cuando dudan, culpan o hacen repetir el relato.",
      "«No le di importancia» puede ser lo que se dice cuando se ha aprendido a quitarle peso.|V"
    ],
    q: [
      "Irina, nacida en Ucrania, cuenta a su amiga Lucía que tiene miedo a su pareja. ¿Qué respuesta la ayuda más?|Preguntarle qué necesita y seguir en contacto|Hablar con él para que sepa que no está sola|Ofrecerle apoyo en cuanto ponga la denuncia|Enfrentarse a él puede aumentar el peligro, y la ayuda no debe depender de que denuncie.",
      "¿Qué medida reduce la victimización secundaria?|Coordinarse para no repetir las mismas preguntas|Pedir el relato varias veces para contrastarlo|Preguntar por qué no lo había contado antes|También ayudan un lugar privado, explicar cada paso y evitar las preguntas que buscan culpa.",
      "Un vecino ve que una mujer corre un peligro inmediato. ¿Qué debe hacer?|Llamar al 112|Llamar al 016|Hablar con él|El 112 atiende emergencias. El 016 informa y orienta, también a quien quiere ayudar.",
      "En la Macroencuesta de 2024, ¿cuál fue el motivo más citado por quienes no denunciaron ellas mismas?|Haberlo resuelto sola|La vergüenza|No ser creída|Lo dijo la mitad. Vergüenza, miedo, culpa y temor a no ser creída aparecen con porcentajes menores."
    ],
    inc: [
      "Sobre cómo ayudar desde cerca|Conviene retirar el apoyo si vuelve con él|Conviene escuchar y creer sin interrogarla|Conviene ofrecer algo concreto que le sirva|Hay que seguir ahí aunque vuelva con él, porque el aislamiento le beneficia a él."
    ],
    seq: [],
    cls: [
      "Respuesta del entorno|Ayuda: escuchar sin juzgar; acompañarla a una cita; respetar su ritmo|No ayuda: enfrentarse a él; exigirle que denuncie; decidir por ella"
    ] }
] },
{ n: 7, t: "Salud, vida diaria e hijos", cap: 3, pir: "baja", mods: [
  { t: "Un cuerpo en alerta",
    tip: "La violencia en la pareja se asocia a dolor crónico, molestias digestivas y ginecológicas y otros problemas de salud. Son asociaciones: no permiten decir que el dolor de una mujer concreta se deba a la violencia. Una odds ratio de 1 indica que no hay diferencia. Hay que preguntar a solas, atender el motivo de consulta y derivar a valoración médica los golpes en la cabeza o la presión en el cuello, con urgencia si esta es reciente.",
    v: [
      "Odds ratio (OR)=Medida de asociación en la que 1 indica que no hay diferencia entre grupos",
      "Asociación=Relación entre dos hechos que no prueba que uno cause el otro",
      "Campbell (2002)=Primera de las dos revisiones generales sobre violencia en la pareja y salud física",
      "Stubbs y Szoeke (2022)=Revisión que halló datos dispares sobre la salud cardiovascular",
      "Ellsberg et al. (2008)=Estudio de la OMS en varios países sobre dolor, memoria y mareos",
      "Pastor-Moreno et al. (2020)=Trabajo sobre violencia en el embarazo y salud perinatal",
      "Bichard et al. (2022)=Revisión de 30 estudios sobre secuelas de la presión en el cuello",
      "Salud perinatal=La que empeora con partos prematuros o bajo peso al nacer"
    ],
    g: [
      "Una odds ratio por encima de 1 indica que el problema es más ___ en ese grupo.|frecuente|grave|duradero",
      "Sobre la salud ___, los datos de las revisiones son dispares.|cardiovascular|digestiva|ginecológica",
      "En el estudio de la OMS, la OR más alta entre dolor, mareos y pérdidas de memoria fue la de ___.|memoria|dolor|mareos",
      "Si la presión en el cuello es reciente, la valoración médica es ___.|urgente|opcional|aplazable",
      "Los estudios sobre las secuelas de la presión en el cuello son ___.|débiles|concluyentes|inexistentes"
    ],
    tf: [
      "Puede haber secuelas de un golpe en la cabeza aunque no queden marcas visibles.|V",
      "Una OR de 1,6 para el dolor significa que la violencia lo causa en 1,6 de cada 10 mujeres.|F|La OR mide una asociación entre grupos. No es un porcentaje ni demuestra una causa.",
      "Él puede influir en la salud de ella al impedirle acudir al médico.|V",
      "Ante la sospecha de violencia, conviene atribuirle el dolor y no estudiarlo más.|F|Se podría pasar por alto una enfermedad. Hay que atender el dolor y, a la vez, preguntar a solas."
    ],
    q: [
      "Carmen, de 67 años, consulta por cuarta vez por dolor de espalda y su marido contesta siempre por ella. ¿Qué es lo más adecuado?|Verla a solas, preguntar y tratar el dolor|Preguntar a los dos para tener ambas versiones|Centrarse en la espalda, que es lo que pide|Con él delante no puede hablar con seguridad. El motivo de consulta merece atención en cualquier caso.",
      "Una paciente falta a las citas y no recuerda fechas. ¿Qué error conviene evitar?|Interpretarlo como desinterés|Preguntar por cómo duerme|Explorar si recibió golpes|Puede haber falta de sueño, miedo, síntomas de trauma o secuelas de un golpe.",
      "¿Qué limitación tienen los estudios revisados por Bichard et al. (2022)?|Ninguno usó pruebas neuropsicológicas formales|Ninguno encontró consecuencias neurológicas|Ninguno incluyó consecuencias sobre la conducta|La revisión sí halló consecuencias neurológicas, cognitivas y conductuales, pero con estudios débiles.",
      "Una enfermera pregunta a solas a una paciente cómo van las cosas en casa. Ella dice que bien y baja la mirada. ¿Cómo debe actuar?|No insistir y dejar la puerta abierta|Insistir hasta que cuente lo que pasa|Avisar al marido de lo que sospecha|Decirle que puede volver sin dar explicaciones respeta su ritmo y facilita que lo cuente más adelante."
    ],
    inc: [
      "Sobre la violencia en la pareja y la salud física|La asociación prueba que es la causa en cada caso|En el embarazo se asocia a más partos prematuros|Dormir peor y aplazar revisiones son caminos posibles|Son asociaciones de grupo. No permiten decir que el dolor de una mujer concreta se deba a la violencia."
    ],
    seq: [],
    cls: [] },
  { t: "Culpa, vergüenza y autoestima",
    tip: "La culpa recae sobre una conducta y se puede examinar con preguntas. La vergüenza recae sobre la persona entera y necesita además a alguien que escuche y no se aparte. Parte de la culpa viene de lo que él repite, hasta que suena como un pensamiento propio. La ambivalencia es una reacción frecuente, y la baja autoestima es a menudo una consecuencia, no la razón por la que él agrede.",
    v: [
      "Culpa=Emoción que recae sobre una conducta y empuja a reparar",
      "Vergüenza=Emoción que recae sobre la persona entera y empuja a esconderse",
      "Ambivalencia=Sentir a la vez afecto y miedo hacia la misma persona",
      "Embotamiento=No sentir casi nada, como si las cosas le ocurrieran a otra",
      "Interiorizar=Acabar viviendo como propios los reproches que él repite",
      "Desconexión y rechazo=Esquemas como «nadie va a cuidarme» o «no se puede confiar en nadie»",
      "Beck et al. (2011)=Estudio que asoció vergüenza y culpa por lo ocurrido al estrés postraumático",
      "Calvete et al. (2007b)=Estudio de los esquemas que mediaban entre violencia y depresión"
    ],
    g: [
      "«Hice algo mal» expresa ___.|culpa|vergüenza|ambivalencia",
      "La vergüenza suele empujar a ___.|esconderse|reparar|pedir perdón",
      "En Beck et al. (2011), la tendencia ___ a sentirse culpable no se asociaba al estrés postraumático.|general|reciente|ocasional",
      "En Calvete et al. (2007b), los esquemas ___ la relación entre la violencia y la depresión.|mediaban|impedían|invertían",
      "La baja autoestima es a menudo una ___ de la violencia.|consecuencia|causa|condición"
    ],
    tf: [
      "Querer y temer a la misma persona es una reacción frecuente cuando quien daña es alguien querido.|V",
      "La culpa recae sobre la persona entera, y la vergüenza, sobre una conducta concreta.|F|Es al revés: la culpa juzga una conducta y la vergüenza, a la persona entera.",
      "El estudio de Calvete et al. (2007b) indica que los esquemas de ella explican la agresión.|F|Mediaban entre la violencia y la depresión. No prueban que explicaran la agresión.",
      "Decidir cosas pequeñas se vuelve difícil cuando durante mucho tiempo decidir tuvo un precio.|V"
    ],
    q: [
      "Inés, de 41 años, dirige obras con veinte personas y en casa consulta hasta la ropa que se pone. Le avergüenza que alguien lo sepa. ¿Qué respuesta ayuda más?|«Te has adaptado a un sitio donde opinar salía caro»|«Con tu formación, era fácil haberse dado cuenta antes»|«Si en la obra decides bien, en casa será algo puntual»|Le quita vergüenza y le recuerda que conserva la capacidad de decidir, sin reprocharle ni quitar peso a lo que vive.",
      "«Soy una persona despreciable» expresa sobre todo…|vergüenza|culpa|ambivalencia|La frase juzga a la persona entera y no una conducta. La culpa diría «hice algo mal».",
      "Según la Macroencuesta de 2024, entre las mujeres que habían sufrido alguna vez violencia física o sexual de una pareja, ¿cuántas referían consecuencias psicológicas?|El 82,6 %|El 43,1 %|El 25,1 %|Si se incluye la violencia emocional o el miedo, son el 73,5 %. El 43,1 % se refiere a secuelas que siguen.",
      "¿Qué necesita la vergüenza, además del examen que sirve para la culpa?|Alguien que escuche y no se aparte|Un listado de lo que ella hizo mal|Una explicación de él por escrito|La culpa se puede examinar con preguntas. La vergüenza necesita también una respuesta humana."
    ],
    inc: [
      "Sobre las emociones tras la violencia|La mezcla de emociones indica un trastorno|El embotamiento puede aparecer junto a otras|La culpa viene en parte de lo que él repite|Sentir miedo, pena, alivio y cariño el mismo día es frecuente y no demuestra que algo falle en ella."
    ],
    seq: [],
    cls: [
      "Culpa o vergüenza|Culpa: «hice algo mal»; recae sobre una conducta; empuja a reparar|Vergüenza: «soy algo malo»; recae sobre la persona entera; empuja a esconderse"
    ] },
  { t: "Aislamiento y pobreza",
    tip: "El aislamiento quita compañía y quita contraste, porque deja la versión de él como única disponible. Pobreza y violencia se alimentan entre sí, pero no es un problema de mujeres pobres. Parte del sufrimiento no se resuelve hablando: hay que separar un síntoma de un problema real. Blasco-Ros et al. (2010) vieron que favorecían la recuperación el cese de la violencia física y el apoyo social percibido.",
    v: [
      "Aislamiento=Pérdida de trato con los demás que quita compañía y contraste",
      "Contraste=Lo que dan otras voces frente a la versión de él",
      "Consecuencias económicas=Pérdida de empleo, deudas a su nombre o pensiones sin pagar",
      "Círculo de pobreza y violencia=Menos recursos dan menos salidas, y quedan todavía menos",
      "Problema real=Lo que pide vivienda, dinero o asesoría, y no solo hablar",
      "Blasco-Ros et al. (2010)=Seguimiento a tres años de 91 mujeres en Valencia",
      "Apoyo social percibido=Sentir que se cuenta con otras personas, algo que favorece recuperarse",
      "Sánchez-Lorente et al. (2012)=Evolución de los síntomas físicos en la muestra de Valencia"
    ],
    g: [
      "Sin otras voces, la ___ de él es la única disponible.|versión|ayuda|compañía",
      "En Blasco-Ros et al. (2010), a los tres años no mejoró el grupo con violencia solo ___.|psicológica|física|económica",
      "En ese grupo que no mejoró, la violencia ___ en el 65,21 % de los casos.|continuaba|empezaba|cesaba",
      "En la Macroencuesta de 2024, el ___ de las mujeres que habían sufrido alguna vez violencia física, sexual, emocional o miedo de una pareja usó fármacos, alcohol o drogas para sobrellevarlo.|25,1 %|65,2 %|82,6 %",
      "Usar alcohol o fármacos para sobrellevarlo no es un motivo de ___.|reproche|consulta|preocupación"
    ],
    tf: [
      "Una mujer con buen sueldo puede no tener acceso a su propia nómina.|V",
      "La violencia en la pareja es, ante todo, un problema de mujeres pobres.|F|Pobreza y violencia se alimentan entre sí, pero la violencia también la sufren mujeres con buenos ingresos.",
      "En el estudio de Valencia mejoró el grupo con violencia física y psicológica, no el de violencia solo psicológica.|V",
      "La separación pone fin al daño, así que el apoyo posterior influye poco.|F|La violencia puede seguir tras separarse, y el apoyo social percibido favorecía la recuperación."
    ],
    q: [
      "Mariela, de 36 años, llegó de Bolivia y vive con sus hijos en una habitación alquilada. Pide «algo para dormir» y piensa cada noche en un pago que no puede hacer. ¿Qué conviene primero?|Atender el problema del pago con la trabajadora social|Enseñarle a preocuparse menos antes de acostarse|Aplazar la cita hasta que su situación se estabilice|Parte del malestar responde a un problema real. Separarlo del síntoma permite pedir la ayuda adecuada.",
      "¿Qué favorecía la recuperación en Blasco-Ros et al. (2010)?|El cese de la violencia física y el apoyo|La edad más joven y los estudios previos|La convivencia y la rutina con la pareja|Importaba que la violencia parara de verdad y que ella percibiera apoyo social.",
      "Una amiga lleva meses sin contestar y se sospecha que su pareja la controla. ¿Qué mensaje es más útil?|«Sigo aquí, cuando quieras y como quieras»|«Contéstame o pensaré que no te importo»|«Cuando lo dejes, podremos volver a vernos»|Es breve, no reprocha ni pone condiciones y mantiene abierta una puerta frente al aislamiento.",
      "¿Por qué debe leerse con prudencia el estudio de Valencia?|Es una sola muestra y pequeña|No tuvo grupo de comparación|Solo duró unas pocas semanas|Evaluó a 91 mujeres a los tres años, 35 de ellas sin violencia."
    ],
    inc: [
      "Sobre el aislamiento|Muestra que ella ya no quiere a su gente|Deja menos puertas a las que llamar|Puede nacer de evitar un conflicto|Desde fuera parece que se aleja. Desde dentro, cada renuncia ha sido una forma de tener una noche tranquila."
    ],
    seq: [],
    cls: [
      "Dos efectos del aislamiento|Quita compañía: menos puertas a las que llamar; menos gente cerca|Quita contraste: la versión de él es la única; no se oyen otras voces"
    ] },
  { t: "Hijas e hijos",
    tip: "Un niño que oye desde su cuarto o se coloca entre los dos vive la violencia, y la ley lo reconoce como víctima desde la reforma de 2015. Como grupo tienen peor ajuste, con problemas interiorizados y exteriorizados, pero muchos están bien. Lo que más protege es un vínculo seguro con la madre u otro adulto. El llamado «síndrome de alienación parental» no figura en el DSM ni en la CIE.",
    v: [
      "Problemas interiorizados=Malestar hacia dentro, como miedo, tristeza o quejas físicas",
      "Problemas exteriorizados=Malestar hacia fuera, como peleas o desobediencia",
      "Reforma de 2015=Cambio por el que la LO 1/2004 reconoce a los hijos como víctimas",
      "Kitzmann et al. (2003)=Metaanálisis de 118 estudios sobre el ajuste de los niños expuestos",
      "Hamby et al. (2010)=Estudio que mostró que exposición y maltrato directo van a menudo juntos",
      "Vínculo seguro=Lo que más protege al niño, con la madre o con otro adulto",
      "Graham-Bermann et al. (2007)=La intervención con madre e hijos fue la que más redujo los problemas de conducta",
      "Alienación parental=Supuesto síndrome sin aval científico que no está en el DSM ni en la CIE"
    ],
    g: [
      "La LO 1/2004 reconoce a los hijos como ___ desde la reforma de 2015.|víctimas|testigos|denunciantes",
      "En Kitzmann et al. (2003), la diferencia en el ajuste fue ___.|moderada|nula|muy grande",
      "El ajuste de los niños expuestos fue parecido al de quienes sufren maltrato ___ directo.|físico|escolar|económico",
      "Pelearse o desobedecer es un ejemplo de problema ___.|exteriorizado|interiorizado|disociado",
      "La ley que pide evitar planteamientos sin aval científico sobre manipulación del menor es la LO ___.|8/2021|1/2004|3/2007"
    ],
    tf: [
      "Una señal como un bajón escolar invita a preguntar, no a concluir que hay violencia.|V",
      "Todos los niños expuestos a la violencia desarrollan un trastorno.|F|La diferencia es moderada y habla de grupos. Muchos niños expuestos están bien.",
      "Además de la exposición, conviene preguntar si alguien les hace daño a ellos.|V",
      "El síndrome de alienación parental está recogido en la CIE-11, aunque no en el DSM-5-TR.|F|No figura en ninguna de las dos clasificaciones."
    ],
    q: [
      "Leo, de 8 años, va a la enfermería casi todos los lunes con dolor de tripa. Su madre se separó hace cinco meses. ¿Qué frase para casa le ayuda más?|«Lo que pasaba no era culpa tuya»|«Ahora tú tienes que cuidar de mí»|«De lo que pasaba, mejor no hablar»|A los niños les ayuda oír que no es culpa suya, que no tienen que arreglarlo y que pueden hablar de ello.",
      "¿Qué significa d de -0,40 en el metaanálisis de Kitzmann et al. (2003)?|Peor ajuste medio en los niños expuestos|Un 40 % de niños expuestos con trastorno|Un daño igual en todos los niños expuestos|Es una diferencia media y moderada entre grupos. No es un porcentaje ni describe a cada niño.",
      "Un niño rechaza ver a su padre tras la separación. ¿Qué procede?|Averiguar por qué, sin decidirlo de antemano|Suponer que la madre lo ha puesto en su contra|Descartar que haya ocurrido algo en las visitas|La LO 8/2021 pide evitar los planteamientos sin aval científico que presuman manipulación de un adulto.",
      "¿Por qué la palabra «testigos» se queda corta para los hijos?|Porque viven la violencia en casa|Porque siempre reciben los golpes|Porque deben declarar en el juicio|Escuchar desde el cuarto o colocarse entre los dos ya es vivirla, aunque no haya agresión directa."
    ],
    inc: [
      "Sobre lo que protege a los hijos|Conviene que intervengan para frenar la agresión|Un abuelo o una tutora pueden ser un apoyo|Un vínculo seguro con un adulto es lo que más protege|Los hijos no deben intervenir en una agresión en marcha. Qué hacer forma parte del plan de seguridad."
    ],
    seq: [],
    cls: [
      "Problemas en los hijos|Interiorizados: miedo; tristeza; quejas físicas|Exteriorizados: peleas; desobediencia"
    ] }
] },
{ n: 8, t: "Cuando queda el trauma", cap: 3, pir: "alta", mods: [
  { t: "Historia y crítica de un síndrome",
    tip: "El síndrome de la mujer maltratada, propuesto por Lenore Walker (1979, 1984), ayudó a que los juzgados entendieran conductas que se tomaban por mentira o consentimiento. Tiene valor histórico, pero no es un diagnóstico del DSM ni de la CIE. Se le critica que uniforma, patologiza y perjudica a quien no encaja. En su lugar se describen los síntomas, el contexto y el riesgo. No hay un perfil de víctima.",
    v: [
      "Síndrome de la mujer maltratada=Conjunto de signos de valor histórico que no es un diagnóstico",
      "Lenore Walker=Psicóloga que lo propuso en 1979 y 1984, ligado al ciclo de la violencia",
      "Uniforma=Crítica: sugiere que todas las mujeres reaccionan igual",
      "Patologiza=Crítica: pone en ella el nombre de un problema que empieza en la conducta de él",
      "Perjudica a quien no encaja=Crítica: la mujer enfadada o serena parece menos creíble",
      "Síntomas=Primera parte de la descripción actual, con diagnóstico si cumple criterios",
      "Contexto=Parte de la descripción actual que dice en qué situación apareció el malestar",
      "Riesgo=Parte de la descripción actual que valora el peligro presente"
    ],
    g: [
      "Walker vinculó el síndrome al ciclo de la violencia y a la ___ aprendida.|indefensión|dependencia|agresividad",
      "El síndrome de la mujer maltratada tiene hoy un valor ___.|histórico|diagnóstico|pronóstico",
      "Situar en ella un problema que empieza en la conducta de él es ___.|patologizar|uniformar|minimizar",
      "En consulta se describen los síntomas, el contexto y el ___ actual.|riesgo|perfil|síndrome",
      "La ausencia de síntomas ___ la ausencia de violencia.|no demuestra|demuestra|hace probable"
    ],
    tf: [
      "El síndrome ayudó a que los tribunales entendieran conductas que se interpretaban como consentimiento.|V",
      "El síndrome de la mujer maltratada es un subtipo de TEPT recogido en el DSM-5-TR.|F|No es un diagnóstico del DSM ni de la CIE. Es una propuesta de Walker con valor histórico.",
      "Una mujer que respondió alguna vez con violencia puede estar bajo el control de su pareja.|V",
      "Contar lo ocurrido con calma resta credibilidad, porque el trauma produce siempre miedo visible.|F|Las reacciones son muy variadas. No llorar o hablar con calma no informa sobre si dice la verdad."
    ],
    q: [
      "Amparo, de 52 años, llega enfadada y cuenta que una vez lanzó un plato a su marido. Un compañero dice que «no da el perfil». ¿Qué conviene preguntar?|A quién tiene miedo y quién decide en casa|Qué rasgos del síndrome le faltan por cumplir|Por qué no se marchó la primera vez|No hay un perfil de víctima. El enfado puede formar parte de la historia de control, y no la contradice.",
      "¿Qué debería recoger el informe en lugar del síndrome de la mujer maltratada?|Síntomas, contexto y riesgo|Perfil, rasgos y pronóstico|Culpa, motivos y credibilidad|Esa descripción evita exigir el síndrome para creerla y pensar que sin síntomas no hubo violencia.",
      "¿Cuál de estas críticas al síndrome corresponde a «uniforma»?|Supone que todas reaccionan igual|Pone el problema en ella y no en él|Resta credibilidad a quien no encaja|Las otras dos opciones corresponden a patologizar y a perjudicar a quien no encaja.",
      "¿Qué término se recomienda hoy en la consulta?|Mujer que sufre o ha sufrido violencia|Mujer con síndrome de maltrato|Mujer maltratada|También vale la palabra que ella elija. Lo que le hicieron no es su identidad."
    ],
    inc: [
      "Sobre el síndrome propuesto por Walker|Debe estar presente para dar credibilidad|Incluía evitación y activación elevada|Puso el foco en los efectos de la violencia|Exigir el síndrome para creer a una mujer es uno de los errores que se quieren evitar."
    ],
    seq: [],
    cls: [
      "Las tres críticas al síndrome|Uniforma: todas reaccionarían igual|Patologiza: el problema se sitúa en ella|Perjudica a quien no encaja: la que llega enfadada; la que habla con calma"
    ] },
  { t: "El estrés postraumático",
    tip: "El DSM-5-TR exige el criterio A y un mínimo de un síntoma de intrusión, uno de evitación, dos de cambios en las ideas y el ánimo y dos de activación, durante más de un mes. La CIE-11 pide reexperimentación en el presente, evitación y sensación de amenaza actual. La violencia solo psicológica puede no cumplir el criterio A, aunque las amenazas de muerte creíbles sí entran. El diagnóstico puede cambiar, pero la necesidad de atención no.",
    v: [
      "Criterio A=Exposición a muerte, lesión grave o violencia sexual, reales o como amenaza",
      "Criterio B=Intrusión: recuerdos, pesadillas o reviviscencias, al menos un síntoma",
      "Criterio C=Evitación de recuerdos o de lo que los despierta, al menos un síntoma",
      "Criterio D=Cambios negativos en las ideas y el ánimo, al menos dos síntomas",
      "Criterio E=Activación: sobresalto, hipervigilancia o mal sueño, al menos dos síntomas",
      "TEPT en la CIE-11=Reexperimentación en el presente, evitación y sensación de amenaza actual",
      "Trastorno de adaptación=Otro diagnóstico que valorar cuando no se cumple el criterio A",
      "Nathanson et al. (2012)=Estudio en que el maltrato psicológico, y no el físico, predecía el TEPT"
    ],
    g: [
      "Según el DSM-5-TR, los síntomas del TEPT deben durar más de un ___.|mes|trimestre|año",
      "La hipervigilancia pertenece en el DSM-5-TR al criterio ___.|E|B|C",
      "La culpa y el desapego pertenecen en el DSM-5-TR al criterio ___.|D|E|B",
      "En Pico-Alfonso et al. (2006), el TEPT casi siempre se acompañaba de síntomas ___.|depresivos|obsesivos|psicóticos",
      "Las amenazas de muerte creíbles ___ el criterio A del DSM-5-TR.|pueden cumplir|nunca cumplen|hacen innecesario"
    ],
    tf: [
      "Para el TEPT del DSM-5-TR se piden al menos dos síntomas del criterio D y dos del E.|V",
      "Tener pesadillas, evitación y sobresaltos basta para diagnosticar un TEPT según el DSM-5-TR.|F|Falta comprobar el criterio A, los mínimos de cada grupo, la duración y el deterioro.",
      "Todas las mujeres que sufren violencia en la pareja desarrollan un TEPT.|F|La asociación es clara, pero no todas lo desarrollan. Las reacciones son muy variadas.",
      "Según la CIE-11, los síntomas del TEPT deben durar al menos varias semanas.|V"
    ],
    q: [
      "Una mujer de 30 años sufrió años de humillaciones y control, sin violencia física o sexual ni amenazas de muerte, y tiene pesadillas y evitación. ¿Qué es lo correcto?|Atenderla y valorar qué diagnóstico corresponde|Diagnosticar un TEPT por los síntomas que tiene|Aplazar la atención hasta aclarar el criterio A|Sin criterio A puede corresponder otro diagnóstico, como el trastorno de adaptación. La atención no depende de ello.",
      "¿Cuántos síntomas mínimos pide el DSM-5-TR en los grupos B, C, D y E?|Uno, uno, dos y dos|Dos, uno, uno y dos|Uno, dos, dos y uno|Uno de intrusión, uno de evitación, dos de cambios en ideas y ánimo y dos de activación.",
      "¿Por qué no deben compararse sin más las OR de Trevillion et al. (2012) y White et al. (2024)?|Cambian los estudios y el cálculo|Solo una revisión halló asociación|Una de ellas no incluyó mujeres|Dan 7,34 y entre 2,15 y 2,66, pero coinciden en lo esencial: la asociación existe y es clara.",
      "¿Qué elemento pide la CIE-11 para el TEPT?|Sensación de amenaza actual|Cambios negativos en el ánimo|Dificultades en las relaciones|Junto con reexperimentación y evitación. El ánimo es del DSM-5-TR, y las relaciones, del TEPT complejo."
    ],
    inc: [
      "Sobre el criterio A y la violencia psicológica|Sin criterio A no hace falta ofrecer atención|La violencia solo psicológica puede no cumplirlo|Su alcance en estos casos es objeto de debate|Cambia el diagnóstico, no la necesidad de atención. Conviene decírselo a ella con esas palabras."
    ],
    seq: [
      "Criterios del TEPT en el DSM-5-TR, de la A a la E|Exposición al suceso traumático>Intrusión>Evitación>Cambios negativos en ideas y ánimo>Activación"
    ],
    cls: [
      "Mínimo de síntomas en el DSM-5-TR|Al menos uno: intrusión; evitación|Al menos dos: cambios negativos en ideas y ánimo; activación"
    ] },
  { t: "El TEPT complejo",
    tip: "El TEPT complejo es un diagnóstico de la CIE-11, no del DSM-5-TR. Exige los tres elementos del TEPT más desregulación emocional, autoconcepto negativo y dificultades en las relaciones. Lo deciden los síntomas, no los años de violencia, y una persona recibe uno de los dos diagnósticos, no ambos. La disociación puede desordenar el relato, lo que no prueba que mienta ni que diga la verdad.",
    v: [
      "TEPT complejo=Diagnóstico de la CIE-11 que añade tres dificultades duraderas al TEPT",
      "Desregulación emocional=Reacciones muy intensas que tardan en bajar, o sensación de estar apagada",
      "Autoconcepto negativo=Verse sin valor o derrotada, con vergüenza o culpa persistentes",
      "Dificultades en las relaciones=Costarle la cercanía, desconfiar o apartarse",
      "Disociación=Desconexión de una misma, del entorno o de la memoria",
      "Fernández-Fillol et al. (2021)=Estudio español con 162 supervivientes de violencia en la pareja",
      "Trastorno límite=Diagnóstico con el que puede confundirse por las emociones y las relaciones",
      "Muestra atendida=Motivo por el que unas cifras no valen para la población general"
    ],
    g: [
      "El TEPT complejo está recogido únicamente en la ___.|CIE-11|CIE-10|DSM-5-TR",
      "En la CIE-11, una misma persona recibe el diagnóstico de TEPT ___ el de TEPT complejo.|o|y|antes que",
      "El estudio de Fernández-Fillol et al. (2021) usó ___ para medir los síntomas.|cuestionarios|entrevistas diagnósticas|informes judiciales",
      "Para distinguirlo del trastorno límite ayuda preguntar ___ ocurren los cambios.|desde cuándo|con quién|para qué",
      "La disociación afecta a la ___, por lo que pueden faltar fechas.|memoria|inteligencia|sinceridad"
    ],
    tf: [
      "Muchos años de violencia implican por sí mismos un TEPT complejo.|F|La duración no hace el diagnóstico. Lo deciden los síntomas, y tampoco se descarta si la relación fue corta.",
      "El TEPT complejo exige cumplir también los tres elementos del TEPT.|V",
      "El TEPT complejo y el trastorno límite de la personalidad pueden coexistir.|V",
      "Un relato desordenado y con fechas contradictorias prueba que la mujer miente.|F|La disociación y los episodios repetidos desordenan el recuerdo. No prueba que mienta ni que diga la verdad."
    ],
    q: [
      "Teresa, de 46 años, usa silla de ruedas y sufrió amenazas de muerte de su expareja. Tiene pesadillas, evitación y sobresaltos, pasa de la ira al vacío, se ve sin valor y se aparta de la gente. ¿Qué hipótesis encaja mejor?|TEPT complejo de la CIE-11|TEPT complejo del DSM-5-TR|Síndrome de la mujer maltratada|Reúne los elementos del TEPT y las tres dificultades añadidas. Ese diagnóstico solo existe en la CIE-11.",
      "Una mujer que sufrió violencia repetida se contradice en dos fechas y teme que piensen que se lo inventa. En la consulta clínica, lo mejor es…|decirle que no hace falta contarlo en orden|pedirle que repita el relato hasta que encaje|anotar que su testimonio resulta poco creíble|El desorden indica que conviene ir despacio y no convertir la conversación en un interrogatorio.",
      "En Fernández-Fillol et al. (2021), el 39,50 % presentaba TEPT complejo. ¿Cómo se interpreta?|Entre mujeres atendidas es algo que conviene buscar|En la población general es más común que el TEPT|Entre las mujeres separadas es la reacción habitual|Eran mujeres que recibían atención y se usaron cuestionarios. No dice cuántas lo tienen en la población.",
      "¿Qué trío añade el TEPT complejo al TEPT?|Emociones, autoconcepto y relaciones|Intrusión, evitación y amenaza actual|Sueño, memoria y consumo de sustancias|La intrusión, la evitación y la amenaza actual ya forman parte del TEPT de la CIE-11."
    ],
    inc: [
      "Sobre el TEPT complejo|Se diagnostica a la vez que el TEPT|Se asocia a situaciones de las que es difícil escapar|Sus límites con otros diagnósticos se discuten|En la CIE-11 se recibe el diagnóstico de TEPT o el de TEPT complejo, no los dos."
    ],
    seq: [],
    cls: [
      "Elementos en la CIE-11|Comunes al TEPT: reexperimentación en el presente; evitación; sensación de amenaza actual|Propios del complejo: desregulación emocional; autoconcepto negativo; dificultades en las relaciones"
    ] },
  { t: "Si el peligro no ha terminado",
    tip: "La hipervigilancia es una alerta excesiva para el peligro que hay, y el miedo ajustado corresponde a una amenaza real. Por fuera se parecen, así que hay que preguntar por la situación y no solo contar síntomas. En la duda, primero se comprueba la seguridad. La alarma útil se respeta, y la que se dispara puede trabajarse en terapia. Que ella no tenga miedo no basta para descartar el riesgo.",
    v: [
      "Hipervigilancia=Alerta excesiva para el peligro que existe en ese momento",
      "Miedo ajustado=Alerta proporcionada a una amenaza real y actual",
      "«Postraumático»=Palabra que da por hecho que lo peor ya ha pasado",
      "Ausencia de miedo=Dato que no basta para descartar que haya riesgo",
      "Técnicas de exposición=Se reservan para lo que ya es seguro",
      "Comprobar la seguridad=Lo primero cuando no está claro si el peligro sigue",
      "Anotar el dato completo=Alternativa a escribir solo «hipervigilancia» en la historia",
      "Aciertos anteriores=Lo que se explora al preguntar «¿te ha avisado bien otras veces?»"
    ],
    g: [
      "El miedo ___ corresponde a una amenaza real y actual.|ajustado|excesivo|condicionado",
      "Un portazo del vecino que hace revivir lo ocurrido enciende una alarma que ___.|se dispara|protege|acierta",
      "Ante la duda entre síntoma y peligro, primero se comprueba la ___.|seguridad|memoria|personalidad",
      "Que ella no tenga miedo ___ para descartar el riesgo.|no basta|es suficiente|sirve siempre",
      "Mientras el peligro sigue, se puede trabajar la culpa, el descanso y los ___.|apoyos|enfrentamientos|reencuentros"
    ],
    tf: [
      "Una misma mujer puede tener las dos alarmas el mismo día.|V",
      "Contar los síntomas basta para distinguir la hipervigilancia del miedo ajustado.|F|Por fuera se parecen mucho. Hay que preguntar por la situación actual.",
      "Conviene que se acerque a lugares donde él puede estar para comprobar que no pasa nada.|F|Podría ponerla en peligro. La exposición se reserva para lo que es seguro.",
      "El 016 ofrece información y apoyo aunque la mujer no quiera denunciar.|V"
    ],
    q: [
      "Nuria, de 39 años y sorda, revisa la puerta varias veces cada noche desde que supo que su expareja conservaba una llave. ¿Cuál es la primera intervención?|Cambiar la cerradura y revisar su seguridad|Enseñarle relajación para antes de dormir|Practicar exposición hasta que deje de mirar|La conducta respondía a un peligro real. Si la alarma sigue cuando ya hay seguridad, entonces puede trabajarse.",
      "Una mujer revisaba la puerta cada noche porque su expareja tenía una llave. Dos meses después de cambiar la cerradura, sin nuevas apariciones, sigue haciéndolo. ¿Qué ha cambiado?|El peligro, así que ya puede tratarse la alarma|La conducta, que ahora es una obsesión distinta|El diagnóstico, que pasa a ser TEPT complejo|La conducta era parecida en las dos fechas. Lo que había cambiado era el peligro.",
      "¿Qué anotación en la historia clínica es preferible?|«Comprueba la calle, su expareja la esperó dos veces»|«Presenta una hipervigilancia marcada desde hace meses»|«Muestra una conducta de comprobación de tipo obsesivo»|El dato completo describe un posible riesgo. La etiqueta sola haría leer un síntoma.",
      "¿Por qué es valiosa la pregunta «¿Te ha avisado bien otras veces?»?|Reconoce que ella sabe leer señales|Descarta el riesgo si dice que no|Confirma que se trata de un TEPT|Muchas han aprendido a leer señales mínimas en él. Ese saber merece respeto, aunque no sustituye la valoración."
    ],
    inc: [
      "Sobre el miedo cuando él sigue cerca|Hay que pedirle que deje de tener miedo|Mirar por la ventana puede ser sensato|Antes de tratarlo se valora el peligro|Tratar una alarma útil como un error puede ponerla en peligro. El miedo ajustado se respeta."
    ],
    seq: [],
    cls: [
      "Dos tipos de alarma|Alarma útil: señal real y actual; su coche está en la puerta; activar el plan de seguridad|Alarma que se dispara: recuerdo o parecido; portazo de un vecino; volver al presente"
    ] }
] }
);

// SAIMAP Psicología · Violencia de género · Unidades 09–12
window.COURSE.units.push(
{ n: 9, t: "Ánimo, ansiedad, consumo y suicidio", cap: 3, pir: "media", mods: [
  { t: "Depresión en los dos sentidos",
    tip: "Violencia y depresión se asocian en las dos direcciones. Que la depresión se relacione con más violencia posterior no significa que ella la cause: puede aumentar la exposición, y la responsabilidad es de quien agrede. Un antidepresivo puede ayudar, pero no sustituye a la pregunta por lo que ocurre en casa.",
    v: [
      "Anhedonia=Pérdida de interés o de placer",
      "Relación bidireccional=Cada problema aumenta la probabilidad de que aparezca el otro",
      "Depresión posparto=Problema de ánimo tras dar a luz, asociado a la violencia en la pareja",
      "Devries et al. (2013)=Revisión longitudinal con OR de 1,97 y 1,93 entre violencia y depresión",
      "Bacchus et al. (2018)=Revisión que halló además una asociación de 2,19 con la depresión tras el parto",
      "Trevillion et al. (2012)=Revisión que comparó a mujeres con y sin trastorno mental",
      "Pérdidas reales=Amistades, trabajo, proyectos o seguridad que la violencia ha quitado",
      "Mayor exposición=Lectura posible: con menos energía, apoyos y dinero cuesta más protegerse"
    ],
    g: [
      "El DSM-5-TR pide al menos ___ de nueve síntomas para el diagnóstico de depresión.|cinco|cuatro|seis",
      "Los síntomas depresivos han de mantenerse durante al menos ___.|dos semanas|un mes|tres meses",
      "Uno de los síntomas ha de ser el ánimo deprimido o la ___.|anhedonia|culpa|fatiga",
      "En la revisión de Devries et al. (2013), la relación entre violencia y depresión fue ___.|bidireccional|unidireccional|inexistente",
      "Los datos de Trevillion et al. (2012) muestran una ___ entre trastorno mental y violencia.|asociación|causa probada|secuencia fija"
    ],
    tf: [
      "Los criterios de depresión son los mismos en una mujer que sufre violencia que en cualquier otra persona.|V",
      "Como la depresión precede a veces a la violencia, puede considerarse una de sus causas.|F|Es una asociación. Puede aumentar la exposición, pero la responsabilidad de la agresión es de quien agrede.",
      "Si la violencia cesa, el ánimo puede mejorar mucho.|V",
      "Si un antidepresivo está bien indicado, deja de ser necesario preguntar por lo que ocurre en casa.|F|El fármaco puede ayudar, pero no sustituye a la pregunta por la violencia."
    ],
    q: [
      "Una mujer de 34 años, con un bebé de cuatro meses, puntúa alto en un cuestionario de depresión. ¿Qué hace bien la matrona antes de derivarla?|Preguntarle a solas cómo es la vida en casa|Atribuir la puntuación al cansancio del parto|Pedir a la pareja que valore cómo la encuentra|La derivación puede incluir así el ánimo y la violencia. Tras un parto es fácil que nadie pregunte por nada más.",
      "¿Qué lectura es compatible con que la depresión se asocie a más violencia posterior?|Que con menos apoyos cuesta más protegerse|Que los síntomas depresivos causan la agresión|Que la violencia cesa al tratar la depresión|Una explicación posible es la mayor exposición. Quien quiere dominar puede aprovecharla, y la responsabilidad es suya.",
      "En la Macroencuesta 2024, ¿qué porcentaje de las mujeres que habían sufrido violencia de la pareja tomó antidepresivos en el último año?|El 16,3 %|El 8,0 %|El 26,7 %|Fue el 16,3 %, frente al 8,0 % de las mujeres que no habían sufrido violencia de la pareja.",
      "¿Qué consecuencia práctica tiene la revisión de Trevillion et al. (2012)?|Preguntar por la violencia en salud mental|Diagnosticar depresión a quien sufre violencia|Descartar la violencia si había ansiedad previa|Entre las mujeres atendidas por TEPT, ansiedad o depresión es más frecuente haber sufrido violencia."
    ],
    inc: [
      "Sobre la relación entre depresión y violencia|La depresión de la mujer explica que él la agreda|Los estudios de seguimiento hallan las dos direcciones|La depresión posparto se asocia a violencia en la pareja|Bidireccional no quiere decir que la depresión cause la agresión. La responsabilidad es de quien agrede."
    ],
    seq: [],
    cls: [] },
  { t: "Ansiedad, sueño y pesadillas",
    tip: "Antes de poner nombre a la ansiedad hay que preguntar de qué tiene miedo la mujer: a veces describe un peligro real. Con el insomnio ocurre lo mismo, porque dormir ligero puede ser una forma de protegerse. Primero se trabaja la seguridad y, si la noche ya es segura y el insomnio sigue, se trata el sueño.",
    v: [
      "Preocupación constante=Inquietud continua por lo que pueda ocurrir, por los hijos o por el dinero",
      "Crisis de pánico=Palpitaciones, ahogo y sensación de que algo terrible va a pasar",
      "Evitación social=Dejar de ver gente por vergüenza o por miedo a encontrarse con él",
      "Vigilancia nocturna justificada=Dormir en alerta porque existe una amenaza real",
      "Insomnio=Motivo de consulta que da menos reparo contar que la violencia",
      "Pesadillas=Sueños que repiten lo ocurrido o cambian la escena y conservan el miedo",
      "Técnicas para calmar el cuerpo=Respiración o atención al presente: alivian, pero no son un tratamiento completo",
      "Agotamiento=Cansancio que empeora ánimo, memoria y paciencia, y que puede alimentar la culpa"
    ],
    g: [
      "Si la amenaza nocturna es real, primero se trabaja la ___.|seguridad|relajación|exposición",
      "Las técnicas de respiración pueden dar ___, pero no son un tratamiento completo.|alivio|protección|curación",
      "En Trevillion et al. (2012), la OR de haber sufrido violencia en mujeres con trastornos de ansiedad fue de ___.|4,08|1,97|2,95",
      "Si las pesadillas se repiten junto con evitación y sobresaltos, hay que evaluar un posible ___.|TEPT|pánico|duelo",
      "Temer que él no devuelva a los niños a la hora, cuando ya ha ocurrido, describe un ___.|problema real|síntoma de pánico|miedo infundado"
    ],
    tf: [
      "Un sedante es un primer paso prudente ante el insomnio, aunque aún no se sepa si la noche es segura.|F|Puede ser imprudente: si hay amenaza, dormir ligero la protege. Antes se pregunta por la seguridad.",
      "Las pesadillas pueden llevar a retrasar la hora de acostarse y a dormir todavía menos.|V",
      "La preocupación constante en una mujer que sufre violencia indica un trastorno de ansiedad.|F|No siempre llega a ser un trastorno. Antes de ponerle nombre hay que preguntar de qué tiene miedo.",
      "La falta de sueño puede alimentar la culpa, porque la mujer interpreta su irritabilidad como un defecto.|V"
    ],
    q: [
      "Una enfermera de 44 años, separada hace un año, duerme bien en casa de su hermana y mal en la suya, donde él la ha esperado en la calle. ¿Qué plan es más adecuado?|Revisar su seguridad y recuperar poco a poco el dormitorio|Recomendarle que apague el móvil y tome un sedante suave|Tratar solo el insomnio, porque la relación ya ha terminado|Parte de la alerta tiene un motivo real. Se trabajan la seguridad y, en paralelo, la vuelta al dormitorio.",
      "¿Qué pregunta sobre la noche puede cambiar todo el plan de tratamiento?|Si necesita vigilar algo por la noche|Si prefiere la relajación o un fármaco|Si cena tarde o usa pantallas en la cama|Si él conserva las llaves o la despierta, el sueño ligero la protege y la seguridad va primero.",
      "¿Cuál de estas situaciones apunta a una alarma que se dispara sin peligro presente?|Pánico en un supermercado tranquilo|Miedo a que él use las llaves que conserva|Temor a otro retraso al devolver a los niños|No hay una amenaza actual en el supermercado. Las otras dos situaciones describen riesgos reales.",
      "¿Qué se hace si la noche ya es segura y el insomnio continúa?|Ofrecer un tratamiento psicológico eficaz|Esperar a que desaparezca con el tiempo|Mantener la vigilancia como protección|Con la seguridad resuelta, existen tratamientos psicológicos eficaces para el insomnio."
    ],
    inc: [
      "Sobre el sueño y la ansiedad en mujeres que sufren violencia|Respirar hondo basta para resolver una situación de peligro|Saber que las pesadillas son frecuentes suele aliviar|Hablar de insomnio da menos reparo que hablar de violencia|Las técnicas de calma alivian, pero no deben presentarse como solución a una situación peligrosa."
    ],
    seq: [],
    cls: [
      "¿Alarma útil o alarma que se dispara?|Alarma útil: vigilar porque él conserva las llaves; preocuparse por un retraso que ya ha ocurrido|Alarma que se dispara: pánico sin amenaza presente; sobresalto por un recuerdo en un lugar seguro"
    ] },
  { t: "Pensar en morir",
    tip: "Preguntar de forma directa por el suicidio no induce la idea y suele aliviar. Hay que valorar a la vez dos riesgos: el que viene de la desesperanza y el que viene de él. La persona de apoyo se elige con ella, porque avisar a la pareja puede ser peligroso. En España, el 024 atiende la conducta suicida y el 112, las emergencias.",
    v: [
      "Ideación suicida=Pensamientos de quitarse la vida, con o sin intención de hacerlo",
      "Doble valoración del riesgo=Evaluar a la vez el peligro por desesperanza y el que viene del agresor",
      "024=Línea española de atención a la conducta suicida, disponible las 24 horas",
      "112=Teléfono al que se llama si el peligro es inmediato",
      "Pregunta directa=Nombrar el suicidio con claridad y calma, sin que eso induzca la idea",
      "Persona de apoyo segura=Hermana, amiga o vecina elegida con ella, nunca quien la agrede",
      "Ellsberg et al. (2008)=Estudio de la OMS que asoció violencia e intentos de suicidio (OR 3,8)",
      "Deseo de descansar=Querer que acabe el sufrimiento, distinto de querer que acabe la vida"
    ],
    g: [
      "En España, la línea de atención a la conducta suicida es el ___.|024|016|112",
      "El 024 atiende a quien tiene esos pensamientos y también a sus ___.|allegados|abogados|terapeutas",
      "Ante ideas de suicidio y violencia actual se valoran ___ a la vez.|dos riesgos|dos diagnósticos|dos relatos",
      "Según la Macroencuesta 2024, pensó en el suicidio alguna vez el ___ de las mujeres con violencia física o sexual de la pareja.|26,7 %|18,4 %|9,3 %",
      "Preguntar de forma directa por el suicidio suele ___.|aliviar|alarmar|confundir"
    ],
    tf: [
      "La mayoría de las mujeres que han sufrido violencia de la pareja ha intentado suicidarse alguna vez.|F|Es al revés: la mayoría no lo ha intentado. Los datos muestran una asociación, no un destino.",
      "En un plan de crisis habitual, avisar a la persona más cercana puede ser peligroso si esa persona es él.|V",
      "Conviene prometer un secreto total para que la mujer se atreva a hablar del suicidio.|F|No se promete un secreto que quizá no se pueda guardar. Se la escucha sin sermones y sin escandalizarse.",
      "Cuando cambian las circunstancias y hay ayuda, los pensamientos de muerte pueden ceder.|V"
    ],
    q: [
      "Una mujer de 72 años dice a su médico que «mejor que Dios se la lleve pronto». ¿Cuál es la respuesta más adecuada?|Preguntarle si ha pensado en quitarse la vida|Tomarlo como una frase hecha propia de la edad|Cambiar de tema para no darle ninguna idea|Preguntar no induce la idea y permite valorar los dos riesgos. La edad no resta importancia a lo que dice.",
      "Una mujer con violencia actual expresa ideas de suicidio. ¿Quién debería acompañarla?|Alguien seguro, elegido con ella|Su pareja, si se muestra preocupada|El familiar que viva más cerca|Avisar a quien la agrede puede ser peligroso. Se elige con ella a una hermana, una amiga o una vecina.",
      "¿Qué pregunta explora el riesgo que viene de él y no el de la desesperanza?|Si la violencia ha empeorado estos días|Si ha habido intentos en otros momentos|Si existe una intención o solo una idea|Amenazas actuales, convivencia y empeoramiento reciente informan del peligro que viene de él.",
      "Macroencuesta 2024: ¿a qué grupo corresponde el 6,4 % de mujeres que pensaron en el suicidio?|Con violencia de pareja, en el último año|Sin violencia de pareja, alguna vez en la vida|Con violencia física o sexual, alguna vez|En el último año fue el 6,4 % con violencia de pareja, el 9,3 % si fue física o sexual y el 1,1 % sin ella."
    ],
    inc: [
      "Sobre la valoración del suicidio en este contexto|Se aborda el suicidio y se aplaza la violencia|Se pregunta con palabras claras y tranquilas|Se comprueba qué la espera antes de que vuelva a casa|Los dos riesgos influyen entre sí y se valoran a la vez, sin aplazar ninguno."
    ],
    seq: [],
    cls: [
      "¿Qué riesgo explora cada pregunta?|El que viene de su desesperanza: si hay intención; si hubo intentos previos; quién puede acompañarla|El que viene de él: si la amenaza ahora; si está en casa; si la violencia ha empeorado estos días"
    ] },
  { t: "Consumo, diagnósticos apresurados y recuperación",
    tip: "El consumo puede empezar como un intento de aguantar el día, y no resta credibilidad ni debería cerrar los recursos. Fuera de contexto, algunas reacciones a la violencia se confunden con un trastorno, y esa etiqueta puede usarse contra ella. Se evalúa con tiempo y se anota el contexto. La recuperación es posible y no exige olvidar ni salir «más fuerte».",
    v: [
      "Afrontamiento con sustancias=Beber o medicarse para soportar el malestar, lo que alivia y puede complicar",
      "Diagnóstico apresurado=Etiqueta puesta sin preguntar por el contexto de violencia",
      "Anotar el contexto=Registrar qué ocurre alrededor de una reacción para no confundirla con un síntoma",
      "Duelo=Pena por la vida que esperaba tener, que no es una enfermedad",
      "Rabia=Reacción que puede ser sana ante una injusticia",
      "Anderson et al. (2012)=Estudio de 37 mujeres años después de terminar la relación",
      "Recuperación=Mejoría posible que no equivale a olvidar ni a salir «más fuerte»",
      "Trastorno mental grave=Condición de mujeres que sufren más violencia y a las que se cree menos"
    ],
    g: [
      "En los estudios de seguimiento, la violencia se relaciona en los dos sentidos con ___.|las drogas|el alcohol|el tabaco",
      "Anotar como «idea delirante» que él le esconde la medicación, sin comprobarlo, es un diagnóstico ___.|apresurado|diferencial|provisional",
      "Conviene tratar el consumo y la violencia ___.|a la vez|por separado|en orden fijo",
      "Las mujeres con un trastorno mental grave sufren ___ violencia que las demás.|más|menos|la misma",
      "En Anderson et al. (2012), las mujeres destacaban el ___ de otras personas.|apoyo|consejo|ejemplo"
    ],
    tf: [
      "El consumo de alcohol resta credibilidad a lo que la mujer cuenta sobre la violencia.|F|Consumir no resta credibilidad ni debería cerrar la puerta de los recursos.",
      "Un diagnóstico mal puesto puede utilizarse contra la mujer en una disputa por la custodia.|V",
      "Para evitar que la etiqueta la perjudique, lo correcto es no registrar un trastorno aunque exista.|F|No se trata de callarlo, sino de evaluar con tiempo y anotar el contexto.",
      "El estudio de Anderson et al. (2012) no permite saber cuántas mujeres se recuperan.|V"
    ],
    q: [
      "Una mujer de 29 años con trastorno bipolar cuenta en urgencias que su novio le esconde la medicación. ¿Qué es lo más adecuado?|Hablar a solas con ella y anotar el contexto|Anotarlo como idea delirante por su diagnóstico|Esperar a que se estabilice para tenerlo en cuenta|Un diagnóstico previo nunca es motivo para descartar lo que cuenta. Se escucha, se evalúa y se registra el contexto.",
      "Una mujer revisa si su pareja le miente. ¿Qué conviene preguntar antes de hablar de celos patológicos?|Qué ha descubierto otras veces|Qué celos hubo en su familia|Qué opina él de su conducta|La respuesta puede mostrar que su conducta tiene una base real y evitar un diagnóstico apresurado.",
      "¿Qué dato aporta la Macroencuesta 2024 sobre el abuso puntual de alcohol en el último año?|36,6 % con violencia de pareja y 16,8 % sin ella|16,8 % con violencia de pareja y 36,6 % sin ella|36,6 % con violencia de pareja e igual sin ella|Es más frecuente entre las mujeres con violencia de pareja, pero se trata de una asociación.",
      "¿Cuál es la idea más ajustada sobre la recuperación?|Es posible y su ritmo varía|Exige haber olvidado lo vivido|Llega al terminar la relación|Depende en buena medida del fin de la violencia, del apoyo y de los recursos, y no significa olvidar."
    ],
    inc: [
      "Sobre consumo y diagnósticos en este contexto|Para atenderla hay que exigir que antes deje de beber|A veces es él quien la fuerza a consumir|Echar de menos lo que no pudo ser no es una enfermedad|El consumo no debería cerrar los recursos. Conviene tratar ambos problemas a la vez."
    ],
    seq: [],
    cls: [
      "¿Conclusión con prisa o pregunta con contexto?|Conclusión con prisa: ideas paranoides; celos patológicos; trastorno de la personalidad|Pregunta con contexto: en qué se basa; desde cuándo le ocurre; qué pasa en casa"
    ] }
] },
{ n: 10, t: "Preguntar, proteger e informar", cap: 4, pir: "media", mods: [
  { t: "Detectar y preguntar",
    tip: "Se pregunta a solas, explicando por qué, y con un lugar adonde derivar. El cribado aumenta la detección, pero no se ha demostrado que reduzca la violencia o mejore la salud, y la OMS no recomienda el cribado universal. La primera respuesta se resume en LIVES. Un «no» no es un fracaso: la pregunta ya muestra que hay una puerta.",
    v: [
      "Cribado=Preguntar de forma sistemática a un grupo para detectar posibles casos, sin diagnosticar",
      "LIVES=Primera respuesta de la OMS: escuchar, preguntar, validar, dar seguridad y apoyar",
      "Privacidad=Primera condición: sin él, sin hijos que entiendan y sin familiares intérpretes",
      "O'Doherty et al. (2015)=Revisión Cochrane de 13 ensayos: más detección, sin pruebas de mejor salud",
      "MacMillan et al. (2009)=Ensayo que no observó daños por preguntar, con mucha pérdida de seguimiento",
      "Ensayo IRIS=Formación de los equipos y una vía de derivación con nombre y apellidos",
      "Señales para preguntar=Motivos para abrir la conversación que no demuestran que haya violencia",
      "Heron y Eisma (2021)=Trabajo sobre por qué callan: miedo, vergüenza o actitud de los profesionales"
    ],
    g: [
      "En el ensayo IRIS hubo 223 derivaciones, frente a ___ en las consultas de comparación.|12|48|106",
      "La OMS (2013) ___ el cribado universal.|no recomienda|exige|prefiere",
      "Si no se puede garantizar la privacidad, la pregunta se ___.|pospone|abrevia|suaviza",
      "Preguntar de rutina se considera razonable en salud mental y en ___.|el embarazo|la pediatría|la cirugía",
      "LIVES es una primera respuesta, no una ___.|terapia|escucha|ayuda"
    ],
    tf: [
      "Un embarazo con problemas o una pareja que contesta por ella demuestran que hay violencia.|F|Son motivos para abrir la conversación. Ninguna señal demuestra por sí sola que haya violencia.",
      "En el ensayo de MacMillan et al. (2009), no se observaron daños por el cribado.|V",
      "El cribado en sanidad detecta más casos y, por tanto, mejora la salud de las mujeres.|F|Aumenta la detección, pero no hay pruebas de que reduzca la violencia o mejore la salud.",
      "Explicar por qué se pregunta ayuda a que la mujer no se sienta señalada.|V"
    ],
    q: [
      "Una mujer de 71 años de un pueblo pequeño consulta por insomnio. A solas, ante la pregunta, responde: «Son cosas nuestras». ¿Qué conviene hacer?|Dejar la puerta abierta para otro día|Insistir hasta que cuente lo que ocurre|Preguntar al marido para contrastarlo|No insistir y ofrecer otro momento respeta su ritmo. La primera pregunta ya le muestra que hay una puerta.",
      "¿Qué diferencia principal introdujo el ensayo IRIS?|Formar a los equipos y ofrecer una derivación clara|Aplicar un cuestionario a todas las mujeres atendidas|Ofrecer a las mujeres una web con información interactiva|Detectar sin ofrecer nada sirve de poco. IRIS unió la formación a una vía de derivación concreta.",
      "En MacMillan et al. (2009), la violencia se repitió en el 46 % de las mujeres cribadas y en el 53 % de las demás. ¿Cómo se interpreta?|La diferencia no fue significativa|El cribado redujo la violencia|El cribado aumentó el riesgo|No se demostró un efecto sobre la violencia. Además, se perdió el seguimiento de más del 40 %.",
      "¿Qué rechazan las mujeres cuando un profesional les pregunta, según Feder et al. (2006)?|Que las juzguen o las dirijan|Que les hablen de la violencia|Que se interesen por su casa|Quieren profesionales que no juzguen, no dirijan y entiendan que su situación es compleja."
    ],
    inc: [
      "Sobre las condiciones para preguntar|Un familiar puede hacer de intérprete si es de confianza|La pregunta se hace sin hijos que puedan entenderla|Un lugar adonde derivar forma parte de la intervención|No se recurre a familiares como intérpretes. Si no hay privacidad, se busca otro momento."
    ],
    seq: [
      "Los cinco pasos de LIVES|Escuchar>Preguntar por necesidades y preocupaciones>Validar>Mejorar la seguridad>Apoyar conectando con servicios y red"
    ],
    cls: [] },
  { t: "Estimar el riesgo",
    tip: "Estimar el riesgo sirve para decidir qué protección hace falta ahora. No es una profecía ni una nota fija, y un nivel bajo no significa ausencia de riesgo. Si ella teme por su vida, el riesgo se considera alto. Si dice que no tiene miedo, eso no basta para descartarlo.",
    v: [
      "Valoración del riesgo=Estimar la probabilidad y la gravedad de una nueva agresión para decidir la protección",
      "Danger Assessment=Instrumento de Campbell, de 20 ítems, sobre el riesgo de homicidio por la pareja",
      "DA-5=Versión breve, con área bajo la curva de ,68 para una nueva agresión grave o casi letal",
      "Lethality Screen=Cribado rápido muy sensible, pero con una especificidad de solo el 21 %",
      "EPV-R=Escala española de 20 ítems para policía, juzgado y clínica",
      "VioGén=Sistema del Ministerio del Interior para valorar y seguir los casos policiales",
      "Campbell et al. (2003)=Estudio de casos y controles sobre homicidios en ciudades de Estados Unidos",
      "López-Ossorio et al. (2017)=Estudio de 6.613 casos: 7,4 % de reincidencia registrada en seis meses"
    ],
    g: [
      "La EPV-R tiene ___ ítems.|20|39|12",
      "El Lethality Screen deja pasar pocos casos graves, pero da muchas ___.|falsas alarmas|altas precoces|respuestas nulas",
      "El sistema VioGén está en marcha desde ___.|2007|2004|2015",
      "Una presión en el cuello exige una valoración médica ___.|urgente|diferida|opcional",
      "Que él anuncie que va a suicidarse indica peligro ___.|para los dos|solo para él|solo para ella"
    ],
    tf: [
      "Si una mujer dice que no tiene miedo, el riesgo puede descartarse.|F|Puede haberse acostumbrado o minimizar para soportarlo. La ausencia de miedo no descarta el riesgo.",
      "La separación de una pareja controladora se asoció a mayor riesgo de muerte en Campbell et al. (2003).|V",
      "La alta sensibilidad del Lethality Screen garantiza que sus resultados positivos sean casos graves.|F|Detecta la mayoría de los casos graves, pero su especificidad del 21 % genera muchas falsas alarmas.",
      "El riesgo se vuelve a valorar ante un juicio, una entrega de los hijos o una amenaza nueva.|V"
    ],
    q: [
      "Una ingeniera de 34 años dejó a su pareja hace un mes. Él le escribe a diario, acude a su trabajo y la amenaza, pero ella dice que «solo está dolido». ¿Qué conviene hacer?|Explicarle la preocupación y proponerle hoy ayuda especializada|Discutir con ella hasta que reconozca que tiene miedo|Aceptar su impresión y volver a valorarlo en unos meses|No se discute si debería asustarse. Se explica qué preocupa y por qué, y se ofrece el servicio especializado.",
      "¿Qué significa un nivel de riesgo bajo en una valoración policial?|Que el riesgo existe y puede cambiar|Que ya no hace falta un seguimiento|Que no se ha demostrado la violencia|Un nivel bajo no significa que no haya riesgo. Se vuelve a valorar cuando cambian las circunstancias.",
      "¿Qué límite tiene el 7,4 % de reincidencia de López-Ossorio et al. (2017)?|Solo cuenta lo que llega a la policía|Solo incluye los casos de riesgo alto|Solo recoge lo que declara el agresor|Es la reincidencia registrada en seis meses. Lo que no llega a la policía queda fuera.",
      "En la consulta, una mujer menciona una presión en el cuello que no dejó marcas. ¿Qué se hace?|Buscar una valoración médica urgente|Anotarla y observar la evolución|Pedirle que vuelva si nota molestias|Exige valoración médica urgente aunque no haya marcas, y es una señal de riesgo grave."
    ],
    inc: [
      "Sobre la estimación del riesgo|Una sola señal grave permite predecir lo que ocurrirá|El temor de ella por su vida indica riesgo alto|La separación obliga a valorar de nuevo el riesgo|Las señales graves obligan a valorar enseguida, pero ninguna predice por sí sola."
    ],
    seq: [],
    cls: [
      "¿De qué instrumento se trata?|Danger Assessment: riesgo de homicidio; creado por Campbell|EPV-R: escala española; estudio de Echeburúa|Lethality Screen: cribado rápido; especificidad del 21 %"
    ] },
  { t: "Un plan de seguridad",
    tip: "El plan de seguridad es un conjunto de acciones que la mujer prepara para protegerse, tanto si sigue en la relación como si sale de ella. Lo construye ella con ayuda, se revisa a menudo y no queda donde él pueda verlo. Amplía opciones, pero no garantiza resultados. La responsabilidad de la violencia es siempre de quien la ejerce.",
    v: [
      "Plan de seguridad=Acciones que la mujer prepara para protegerse, sin que se le exija separarse",
      "Contacto seguro=Teléfono, horas y respuesta pactados por si contesta otra persona",
      "Palabra clave=Señal acordada con una persona de confianza",
      "Lo esencial=Documentos, llaves o medicinas guardados donde él no pueda encontrarlos",
      "Tarea de los hijos=Ponerse a salvo y pedir ayuda, nunca intervenir",
      "Linde et al. (2020)=Revisión de 14 ensayos sin efecto general de las herramientas digitales",
      "Ensayo I-DECIDE=La ayuda interactiva no superó a una web informativa",
      "Koziol-McLain et al. (2018)=Ensayo de una herramienta útil para las mujeres maoríes y no para el resto"
    ],
    g: [
      "El plan de seguridad lo construye ___.|la mujer|el juzgado|el terapeuta",
      "Si los hijos se asustan, su tarea es ___.|ponerse a salvo|calmar la situación|vigilar la puerta",
      "El móvil puede estar vigilado, así que conviene informarse desde ___.|otro aparato|otra aplicación|otra habitación",
      "El plan ___ opciones, pero no garantiza resultados.|amplía|decide|elimina",
      "Anunciarle a él la separación sin protección previa puede ___ el riesgo.|aumentar|reducir|aclarar"
    ],
    tf: [
      "Un plan de seguridad también sirve a una mujer que convive con él y no quiere marcharse.|V",
      "Hay pruebas sólidas de que el plan de seguridad reduce la violencia por sí solo.|F|Se recomienda por sentido clínico, pero no hay pruebas sólidas de que por sí solo la reduzca.",
      "Conviene contar a los hijos todos los detalles del plan para que puedan colaborar.|F|Se les explica según su edad, sin detalles que él pueda sonsacarles, y nunca deben intervenir.",
      "Si él la agrede pese al plan, eso no significa que ella lo hiciera mal.|V"
    ],
    q: [
      "Una mujer de 29 años, con dos hijos y que necesita intérprete, no quiere marcharse hoy. ¿Qué hace bien la trabajadora social?|Preparar el plan con ella y una intérprete profesional|Pedirle que decida separarse antes de preparar el plan|Entregarle por escrito una lista cerrada de instrucciones|El plan no exige separarse. Lo construye ella, y no debe llevarse nada que él pueda encontrar.",
      "¿Cuál es el papel del profesional en el plan de seguridad?|Preguntar, ordenar e informar|Decidir, redactar y supervisar|Convencer, avisar y denunciar|Ella conoce su casa, sus horarios y las reacciones de él. El profesional aporta orden e información.",
      "¿Dónde conviene guardar las copias de los documentos importantes?|Con una persona de confianza|En un cajón poco usado de casa|En el bolso que lleva a diario|Dejarlos en casa no es buena idea si él puede encontrarlos. Se piensa con ella quién podría guardarlos.",
      "¿Qué queda fuera de un plan de seguridad?|Enfrentarse a él para aclarar las cosas|Pactar una palabra clave con una vecina|Revisar los trayectos tras la separación|El plan no incluye enfrentarse a él. Busca protección, apoyo y salidas."
    ],
    inc: [
      "Sobre el plan de seguridad|Una vez acordado, conviene no modificarlo|No debe quedar donde él pueda encontrarlo|Incluye también la vida después de separarse|El plan se revisa a menudo, porque las circunstancias y el riesgo cambian."
    ],
    seq: [
      "Seis pasos del plan de seguridad|Señales de que empeora>Salidas>Personas a las que avisar>Lo esencial>Hijos>Vida después de separarse"
    ],
    cls: [
      "¿Forma parte del plan de seguridad?|Sí, ayuda a protegerse: pactar un contacto seguro; pensar por dónde salir; elegir a quién avisar|No, puede aumentar el peligro: enfrentarse a él; dejar el plan a la vista; anunciarle la separación sin protección"
    ] },
  { t: "Derechos, recursos y confidencialidad",
    tip: "Sin denuncia también hay ayuda. En España, el 016 informa y asesora las 24 horas, y ante un peligro inmediato se llama al 112. Los límites de la confidencialidad se explican antes de que la mujer empiece a contar. Estos datos se comprobaron el 1 de enero de 2027 y pueden cambiar: ante un caso concreto se consulta a una abogada o al 016.",
    v: [
      "016=Servicio de información, asesoramiento jurídico y atención psicosocial, en 53 idiomas",
      "Orden de protección=Medida judicial que se decide tras una audiencia, en un máximo de 72 horas",
      "ATENPRO=Servicio de teleasistencia",
      "Ley Orgánica 1/2004=Norma que reconoce la asistencia social integral y la jurídica gratuita",
      "Mediación=Procedimiento vedado en estos casos, porque exige poder decir que no sin miedo",
      "Acreditación sin denuncia=Reconocer la situación, por ejemplo, con un informe de servicios sociales",
      "Persecución de oficio=El procedimiento puede seguir aunque ella no lo desee",
      "Límites de la confidencialidad=Lo que habría que comunicar, explicado antes de que empiece a contar"
    ],
    g: [
      "La audiencia para la orden de protección debe celebrarse en un máximo de ___.|72 horas|24 horas|siete días",
      "La llamada al 016 no aparece en la factura, pero hay que borrarla del ___.|móvil|contrato|buzón",
      "Si hay un peligro inmediato, el número al que llamar es el ___.|112|016|024",
      "La asistencia jurídica gratuita puede recibirse ___ de denunciar.|también antes|solo después|solo el día",
      "El maltrato habitual del artículo 173.2 del Código Penal puede ser solo ___.|psíquico|ocasional|imprudente"
    ],
    tf: [
      "Para recibir ayuda de los servicios especializados es imprescindible haber denunciado.|F|La situación puede acreditarse sin denuncia, por ejemplo con un informe de servicios sociales.",
      "El derecho a la asistencia no depende de tener los papeles en regla.|V",
      "Si la mujer no desea seguir, el procedimiento penal se cierra.|F|En general estos delitos se persiguen de oficio, así que puede continuar. Conviene que lo sepa de antemano.",
      "La mediación está vedada en los casos de violencia de género.|V"
    ],
    q: [
      "Una mujer de 46 años que usa silla de ruedas pregunta: «¿Esto lo va a saber alguien?». ¿Qué responde mejor la psicóloga?|Qué queda entre ellas y qué la obligaría a actuar|Que todo lo que diga quedará siempre en secreto|Que se lo explicará más tarde, si llega a hacer falta|Los límites se explican antes de que empiece a contar. Así decide qué cuenta conociendo las consecuencias.",
      "Hay que comunicar un peligro grave aunque la mujer no esté de acuerdo. ¿Qué se hace con ella?|Informarla de qué, a quién y para qué|Evitar decírselo para no preocuparla|Pedirle que lo comunique en su lugar|Actuar a sus espaldas repite algo que ya conoce: que otros decidan por ella.",
      "¿Por qué tiene sentido que la mediación esté vedada en estos casos?|Exige que ambos puedan negarse sin miedo|Alarga demasiado el procedimiento judicial|Necesita que antes haya una sentencia firme|Mediar exige dos partes que puedan decir que no sin miedo, y aquí esa libertad falta.",
      "Una mujer en situación administrativa irregular cree que no tiene derecho a ayuda. ¿Qué información es correcta?|Tiene derecho a la asistencia|Debe regularizarse primero|Solo puede llamar al 112|La ley prohíbe la discriminación en este punto. El derecho no depende de tener los papeles en regla."
    ],
    inc: [
      "Sobre recursos y derechos en España|La mujer debe separarse para acceder a la ayuda|El 016 tiene también WhatsApp, correo y chat|El personal sanitario emite parte de lesiones|La ayuda no se condiciona a separarse ni a denunciar."
    ],
    seq: [],
    cls: [
      "¿Para qué sirve cada teléfono?|016: información sobre violencia; asesoramiento jurídico|112: peligro inmediato; emergencias|024: conducta suicida; atención a allegados"
    ] }
] },
{ n: 11, t: "Una evaluación que no daña", cap: 4, pir: "baja", mods: [
  { t: "El mapa de lo que hay que explorar",
    tip: "El profesional necesita un mapa, no un formulario. La seguridad se explora siempre en el primer encuentro y casi todo lo demás puede esperar. Se pregunta por todas las formas de violencia, por el suicidio y también por lo que le ha servido. Una línea temporal evita atribuirlo todo a la violencia o no relacionar nada con ella.",
    v: [
      "Patrón de control=Conductas de él que limitan la vida de ella, más allá de cada episodio",
      "Línea temporal=Qué había antes, qué apareció en la relación y qué cambió lejos de él",
      "Seguridad=Área con peligro actual, convivencia y acceso de él a ella",
      "Vida práctica=Área que incluye dinero, vivienda, trabajo y situación administrativa",
      "Hijos y red=Área sobre cómo están los menores y con quién puede contar ella",
      "Historia y fortalezas=Lo anterior a la relación y lo que ya ha probado y le ha servido",
      "Deseos=Área que recoge qué quiere ella de la ayuda",
      "Formas de resistencia=Avisar a una hermana, calmar a los niños o guardar algo de dinero"
    ],
    g: [
      "El área que se explora siempre en el primer encuentro es la ___.|seguridad|autoestima|economía",
      "Para no atribuirlo todo a la violencia ni ignorarla, ayuda una sencilla ___.|línea temporal|escala de ánimo|lista de golpes",
      "Nombrar lo que ha hecho bien le devuelve una imagen menos ___ de sí misma.|borrada|valiosa|completa",
      "Los detalles de las agresiones solo se piden si sirven para protegerla o para ___.|tratarla|creerla|clasificarla",
      "El dinero, la vivienda y el trabajo pertenecen al área de ___.|vida práctica|hijos y red|historia y fortalezas"
    ],
    tf: [
      "Si una mujer dice que su pareja no le ha pegado, puede descartarse la violencia.|F|Puede haber control o violencia psicológica, sexual o económica. Si solo se pregunta por golpes, se pierde mucho.",
      "Atribuir todo el malestar a la violencia puede hacer pasar por alto un problema de tiroides o un duelo.|V",
      "El mapa de la evaluación debe completarse en la primera entrevista.|F|No hace falta cubrirlo en un día. La seguridad se explora primero y casi todo lo demás puede esperar.",
      "Preguntar qué le ha servido hasta ahora también aporta información al profesional.|V"
    ],
    q: [
      "Una universitaria de 22 años con ataques de ansiedad dice que su novio nunca le ha pegado. ¿Qué pregunta amplía mejor el mapa?|Qué ocurre si no le contesta|Cuánto tiempo llevan juntos|Cómo se llevaban sus padres|Explora el control. Puede no haber golpes y sí un patrón, como llevar un año pidiendo permiso.",
      "En la Macroencuesta de 2024, el 95,6 % de las mujeres con violencia física o sexual de una pareja había sufrido también…|violencia psicológica o económica|violencia fuera de la pareja|violencia durante la infancia|Las formas de violencia suelen ir juntas. Por eso se pregunta por todas.",
      "¿Cuál es el objetivo general de una buena evaluación?|Que ella salga con más claridad|Que se compruebe si dice la verdad|Que se rellenen todas las áreas|Evaluar es entender qué vive, qué peligro corre y qué necesita, sin añadir daño.",
      "Una mujer relata tristeza desde hace años y dolor desde que convive con él. ¿Qué permite ordenar mejor estos datos?|Ver qué había antes y qué cambió lejos de él|Atribuir los dos problemas a la convivencia|Separarlos de la violencia desde el inicio|La línea temporal evita los dos errores opuestos: explicarlo todo por la violencia o no relacionar nada."
    ],
    inc: [
      "Sobre las áreas que se exploran|El sexo y el dinero solo se abordan si ella los menciona|Las ideas de morir se preguntan de forma directa|Los deseos de ella forman parte del mapa|El sexo, el dinero y el control no suelen salir solos. Por eso hay que preguntar."
    ],
    seq: [],
    cls: [
      "¿A qué área del mapa pertenece?|Seguridad: peligro actual; acceso de él a ella|Vida práctica: dinero; vivienda; situación administrativa|Salud y síntomas: dolor; sueño; ánimo"
    ] },
  { t: "Ocho pasos",
    tip: "Los ocho pasos dan un orden razonable, pero no son una escalera: se puede volver atrás o hacer dos a la vez. Si hay una crisis, la seguridad manda sobre los demás. El ritmo es de ella, y cada sesión termina con unos minutos para volver al presente.",
    v: [
      "Encuadre=Explicar al inicio el fin, la duración y los límites de la confidencialidad",
      "Demanda=Lo que ella quiere de la ayuda, que puede no coincidir con lo que otros esperan",
      "Formulación compartida=Explicación provisional de lo que ocurre, construida y revisada con ella",
      "Devolución=Contarle lo que se ha entendido y comprobar si se reconoce",
      "Paso de seguridad=Averiguar si hay peligro hoy y si puede volver a casa",
      "Historia de la relación=Conversación sobre cómo empezó todo y cuándo notó que algo cambiaba",
      "Instrumentos=Pocos, explicados y elegidos para responder a una duda concreta",
      "Cierre de la sesión=Minutos finales para volver al presente antes de salir a la calle"
    ],
    g: [
      "Si hay una crisis, manda sobre los demás el paso de la ___.|seguridad|demanda|devolución",
      "La información se recoge primero con preguntas ___ y se precisa después.|abiertas|cerradas|dirigidas",
      "Si aparece una laguna en el relato, se ___ y se sigue.|anota|corrige|completa",
      "La formulación compartida es una explicación ___.|provisional|definitiva|pericial",
      "Los instrumentos se eligen para responder a una ___ concreta.|duda|norma|queja"
    ],
    tf: [
      "Los ocho pasos deben seguirse en orden estricto, sin volver atrás.|F|No son una escalera: a menudo se vuelve atrás y a veces dos pasos se hacen a la vez.",
      "Insistir para rellenar una laguna puede invitar a completar con suposiciones.|V",
      "La demanda de la mujer es el motivo por el que otros la han enviado.|F|Puede no coincidir. Quizá la hayan mandado y ella no quiera nada todavía.",
      "Empezar la historia por el principio ayuda a reconocer lo que ella quiso de esa relación.|V"
    ],
    q: [
      "Una profesora de 58 años llega con una carpeta ordenada por fechas, por si no la creen. ¿Qué respuesta inicial es más adecuada?|Decirle que hoy no tiene que demostrar nada|Revisar juntos la carpeta de principio a fin|Pedirle que la entregue primero en el juzgado|Se acoge, se pregunta por su seguridad y se deja espacio para su demanda, que puede no estar en los papeles.",
      "Durante la historia de la relación, la mujer menciona una amenaza de anoche. ¿Qué se hace primero?|Valorar el peligro actual y protegerla|Completar la historia antes de seguir|Pasar un cuestionario de violencia|Ante una crisis, la seguridad manda sobre los demás pasos. El cuestionario y la historia pueden esperar.",
      "¿Cuál de estas preguntas explora la demanda?|¿Qué te gustaría que cambiara viniendo aquí?|¿Desde cuándo tienes problemas para dormir?|¿Sabe él que has venido hoy a la consulta?|La primera recoge lo que ella quiere. Las otras exploran los síntomas y la seguridad.",
      "¿Cómo debería terminar cada sesión de evaluación?|Con unos minutos para volver al presente|Con el episodio más difícil ya relatado|Con todos los cuestionarios completados|Nadie debería salir a la calle con el peor recuerdo recién abierto."
    ],
    inc: [
      "Sobre los ocho pasos de la evaluación|La formulación es un dictamen del profesional|La evaluación puede llevar varias sesiones|Ella puede no contestar o pedir que se pare|La formulación es una explicación provisional construida con ella, no un dictamen."
    ],
    seq: [
      "Ocho pasos de la evaluación|Acoger y encuadrar>Seguridad>Entender la demanda>Historia de la relación>Síntomas y vida diaria>Instrumentos>Formulación compartida>Devolución y plan"
    ],
    cls: [] },
  { t: "Tropiezos habituales",
    tip: "Casi todos los errores se cometen con buena intención: verla con él delante, preguntar por qué no se fue, tener prisa por el detalle o decidir por ella. Escribir también es intervenir. Se recogen hechos y sus palabras entre comillas, con «refiere» y no «alega», y se anota el contexto.",
    v: [
      "Refiere=Verbo adecuado para anotar lo que ella cuenta, sin añadir una duda",
      "Alega=Verbo que siembra una sospecha que nadie ha justificado",
      "Contacto pactado=Alternativa a dejar mensajes en un contestador que él puede oír",
      "Prometer resultados=Asegurar que estará protegida o que el juez la creerá",
      "Ideas culturales hechas=Suponer que algo es normal en su país sin preguntarle qué significa para ella",
      "Barreras añadidas=Falta de intérprete, de accesibilidad o de tiempo que exige ajustes",
      "Palabras entre comillas=Modo de recoger en la historia lo que ella dice, sin interpretarlo",
      "Decidir por ella=Error que repite el control y se corrige informando y dejándola elegir"
    ],
    g: [
      "En la historia clínica es preferible escribir «___».|refiere|alega|confiesa",
      "Decidir por la mujer, aunque sea con buena intención, repite el ___.|control|duelo|relato",
      "Los ajustes como la lectura fácil o un local accesible son ___ del trabajo.|condiciones básicas|favores puntuales|extras opcionales",
      "Buscar qué hizo ella confunde detonante y ___.|causa|síntoma|riesgo",
      "Pedir detalles con prisa puede hacer que ella ___ lo vivido sin elaborarlo.|reviva|olvide|ordene"
    ],
    tf: [
      "«¿Qué te lo ha puesto difícil?» es mejor pregunta que «¿Por qué no te fuiste?».|V",
      "Decir «algo haríais los dos» ayuda a que el profesional mantenga la neutralidad.|F|Iguala a quien agrede y a quien sufre. La violencia es responsabilidad de él.",
      "«Desconfiada» informa menos que «mira a la puerta y refiere que él la siguió ayer».|V",
      "Un hijo que conoce bien la lengua de signos puede interpretar si la entrevista es urgente.|F|Un hijo no debe traducir ni escuchar ese relato. Se busca intérprete y, mientras, se comprueba la seguridad."
    ],
    q: [
      "Una mujer sorda de 41 años acude y no hay intérprete hasta dentro de dos días. ¿Qué hace bien la trabajadora social?|Aplazar la cita tras comprobar que está segura|Hacer la entrevista con la ayuda de su hijo|Aplazar la cita sin preguntar nada más|La espera valió porque antes se preguntó por el peligro. El hijo no debe hacer de intérprete.",
      "¿Qué anotación respeta mejor las reglas de la historia clínica?|Refiere: «Anoche no me dejó salir»|Alega que anoche él no la dejó salir|Relación conflictiva con discusiones|Recoge sus palabras entre comillas. «Alega» introduce una duda y «conflictiva» oculta la violencia.",
      "Si él pudiera llegar a ver la historia, ¿qué dato no conviene dejar en ella?|La dirección nueva de la mujer|El estado emocional observado|Las lesiones que se aprecian|No se apuntan direcciones, planes o teléfonos donde él pueda verlos. Lo demás sí se registra.",
      "¿Por qué conviene evitar frases como «con esto estarás protegida»?|Si no se cumple, se rompe la confianza|Impiden derivarla después a otro servicio|Obligan al profesional a declarar en el juicio|Prometer resultados daña la confianza cuando no llegan."
    ],
    inc: [
      "Sobre los errores al entrevistar|Conviene citar a los dos para comparar versiones|Se explica para qué sirve cada cuestionario|Se pregunta solo por lo que resulta útil hoy|Con él delante no puede hablar y se expone a represalias. Se la ve siempre a solas."
    ],
    seq: [],
    cls: [
      "¿Mejor decir o mejor evitar?|Mejor decir: «¿Qué te lo ha puesto difícil?»; «La violencia es responsabilidad de él»|Mejor evitar: «¿Por qué no te fuiste?»; «Algo haríais los dos»; «El juez te creerá»"
    ] },
  { t: "Clínica y pericial",
    tip: "La evaluación clínica existe para ayudar a la mujer. La pericial responde a una pregunta del procedimiento. No debe hacerlas la misma persona con la misma mujer. El informe clínico describe asistencia, síntomas y evolución, pero no dictamina credibilidad ni culpa. Los síntomas son compatibles con una historia, no la demuestran.",
    v: [
      "Evaluación clínica=La que se hace para ayudar a la mujer y termina en un plan de tratamiento",
      "Evaluación pericial=La que responde a una pregunta del juzgado con varias fuentes contrastadas",
      "Informe clínico=Describe asistencia, síntomas y evolución, sin valorar credibilidad ni culpa",
      "CBCA=Análisis de contenido creado para el testimonio de menores víctimas de abuso sexual",
      "Unidades de Valoración Forense Integral=Equipos que en España trabajan para el juzgado",
      "Postura de trabajo clínica=Partir de creer lo que cuenta, sin convertir la consulta en un juicio",
      "Laguna en el relato=Olvido que no prueba ni la mentira ni la verdad",
      "Archivo o absolución=Decisión judicial que no demuestra que la denuncia fuera falsa"
    ],
    g: [
      "El CBCA se creó para analizar el testimonio de ___ víctimas de abuso sexual.|menores|mujeres|ancianos",
      "Contrastar hipótesis con varias fuentes es propio de la evaluación ___.|pericial|clínica|sanitaria",
      "El informe clínico no dictamina la ___ del relato.|credibilidad|duración|fecha",
      "Valorar si los hechos ocurrieron corresponde ___.|al juzgado|a la consulta|a la terapeuta",
      "Los síntomas pueden ser ___ una historia, pero no la demuestran.|compatibles con|equivalentes a|incompatibles con"
    ],
    tf: [
      "Un archivo de la causa demuestra que la denuncia era falsa.|F|Ni un archivo ni una absolución demuestran que la denuncia fuera falsa.",
      "La terapeuta puede emitir un informe clínico aunque no deba actuar como perita de la misma paciente.|V",
      "El CBCA detecta mentiras a cualquier edad y en cualquier delito.|F|Nació para menores víctimas de abuso sexual. No es un detector de mentiras y en adultas es discutido.",
      "Quien ha vivido episodios repetidos puede mezclarlos u olvidar fechas.|V"
    ],
    q: [
      "El abogado de una mujer de 37 años pide a su psicóloga «un informe que diga que es verdad». ¿Qué puede aportar ella?|Síntomas, resultados y evolución, con su permiso|Un dictamen sobre la credibilidad de su relato|Una conclusión sobre la culpa de la expareja|El informe clínico describe la asistencia. Certificar los hechos no es función de la terapeuta.",
      "¿Qué frase es adecuada en un informe clínico?|«Refiere miedo al salir a la calle»|«Sus síntomas demuestran el maltrato»|«Su relato es creíble y coherente»|Describe lo que ella cuenta. Las otras frases dictaminan hechos o credibilidad.",
      "¿Por qué no debe la terapeuta ser también la perita de la misma mujer?|Porque los dos papeles tienen fines que chocan|Porque la perita ha de trabajar sin entrevistarla|Porque la terapeuta no puede redactar informes|La terapeuta ha tomado partido por su bienestar, y eso le impide contrastar hipótesis desde fuera.",
      "Una mujer añade hechos en la segunda entrevista clínica. ¿Cómo se interpreta?|Puede contarlos porque ahora confía más|Prueba que el primer relato era inventado|Prueba que el segundo relato es verdadero|Los cambios y las lagunas no prueban la mentira ni la verdad. Se registran y se respetan."
    ],
    inc: [
      "Sobre la evaluación pericial|Ser examinada con rigor equivale a ser tratada con sospecha|Conviene avisar a la mujer de que lo que diga irá a un informe|Una buena pericial es respetuosa e informa de sus límites|El rigor no es sospecha. La pericial contrasta hipótesis y debe ser respetuosa."
    ],
    seq: [],
    cls: [
      "¿Evaluación clínica o pericial?|Clínica: se apoya en la alianza; termina en un plan de tratamiento; busca ayudar a la mujer|Pericial: contrasta hipótesis; responde a una pregunta del juzgado; reúne varias fuentes"
    ] }
] },
{ n: 12, t: "Cuestionarios, entrevistas y formulación", cap: 4, pir: "media", mods: [
  { t: "Medir la violencia",
    tip: "Ningún cuestionario prueba que haya habido violencia ni quién la ejerció. El CTS2 cuenta actos sin recoger contexto, intención ni miedo. La CAS y el ISA dan más espacio al maltrato psicológico, y el WAST corto es un cribado con baja especificidad. Se eligen pocos, se rellenan a solas y no se llevan a casa.",
    v: [
      "CTS2=Autoinforme de 39 ítems por duplicado que cuenta actos, no miedo ni contexto",
      "CAS=Escala de 30 ítems y cuatro dimensiones, con una forma breve de 15",
      "ISA=Índice de abuso en la pareja, con versión española de buena fiabilidad",
      "WAST corto=Cribado breve con baja especificidad en atención primaria española",
      "Straus et al. (1996)=Autores de las Escalas de Tácticas de Conflicto revisadas",
      "Calvete et al. (2007a)=Estudio con 1.266 mujeres que respaldó las cinco escalas del CTS2 en España",
      "Hegarty et al. (2005)=Referencia de la Escala de Abuso Compuesto",
      "Simetría aparente=Impresión de igualdad al contar actos cuando solo una persona tiene miedo"
    ],
    g: [
      "El CTS2 pregunta por lo que la persona hace y por lo que ___.|recibe|teme|desea",
      "La forma breve de la CAS tiene ___ ítems.|15|30|39",
      "El WAST corto es una herramienta de ___.|cribado|diagnóstico|peritaje",
      "Para estimar el peligro hacen falta instrumentos de ___.|riesgo|ánimo|trauma",
      "El cuestionario se rellena a solas y en ___.|la consulta|su casa|el trabajo"
    ],
    tf: [
      "El CTS2 no incluye la coerción sexual ni las lesiones.|F|Sí las incluye, junto a la negociación y la agresión psicológica y física. Faltan el miedo y el contexto.",
      "Un empujón para dominar y otro para zafarse suman lo mismo en el CTS2.|V",
      "Un resultado bajo en un cuestionario demuestra que no ha habido violencia.|F|Los cuestionarios recogen respuestas, no hechos comprobados. Tampoco un resultado bajo la descarta.",
      "El WAST corto señala como positivas a bastantes mujeres que no sufren violencia.|V"
    ],
    q: [
      "Una farmacéutica de 49 años marca en el CTS2 que una vez empujó a su marido y dice: «Entonces yo también». ¿Qué hace la psicóloga?|Preguntar qué pasaba en ese momento|Concluir que la violencia es mutua|Retirar esa respuesta del cuestionario|Quizá él bloqueaba la puerta y ella quería salir. El CTS2 registra actos, y la conversación aporta su significado.",
      "¿Qué instrumento describe mejor el patrón de abuso en una consulta especializada?|La CAS|El CTS2|El GAD-7|La CAS y el ISA aportan más que una lista de golpes. El GAD-7 mide ansiedad.",
      "¿Cuál es la principal limitación del CTS2?|No recoge el miedo ni el contexto|No distingue según la gravedad|No pregunta por lo que hace ella|Cuenta actos. En España se respaldó la distinción por gravedad, y los ítems van por duplicado.",
      "Un WAST corto da positivo en un centro de salud. ¿Qué procede?|Hablar con ella y evaluar mejor|Registrar el caso como confirmado|Repetirlo hasta que salga negativo|Un positivo invita a hablar, nada más. Su especificidad es baja en atención primaria española."
    ],
    inc: [
      "Sobre los cuestionarios de violencia|Conviene que se lo lleve a casa para responder con calma|La mujer puede saltarse preguntas si lo prefiere|Pueden mostrar cambios a lo largo del tiempo|No se lo lleva a casa, donde él podría encontrarlo. Se rellena a solas en la consulta."
    ],
    seq: [],
    cls: [
      "¿Qué caracteriza a cada instrumento?|CTS2: cuenta actos; 39 ítems por duplicado|CAS: 30 ítems; cuatro dimensiones|WAST corto: cribado breve; baja especificidad"
    ] },
  { t: "Medir el trauma",
    tip: "El PCL-5 criba y sigue los síntomas de TEPT, pero superar el corte no es un diagnóstico. La EGS-R y la CAPS-5 son entrevistas y permiten aclarar cada respuesta. El ITQ evalúa TEPT y TEPT complejo según la CIE-11. Antes de interpretar hay que saber si el peligro ha terminado, porque estar en guardia puede ser prudencia.",
    v: [
      "PCL-5=Autoinforme de 20 ítems para cribar y seguir los síntomas de TEPT del DSM-5",
      "EGS-R=Entrevista española de 21 ítems sobre síntomas de TEPT según el DSM-5",
      "CAPS-5=Entrevista clínica de referencia para el diagnóstico de TEPT",
      "ITQ=Autoinforme de TEPT y TEPT complejo según la CIE-11, con 12 ítems de síntomas",
      "PTCI=Autoinforme sobre pensamientos postraumáticos, como culpa o desconfianza",
      "Corte de 31 a 33=Puntuación orientativa propuesta en un estudio con veteranos",
      "Suceso de referencia=Episodio o conjunto de la relación que se acuerda y se anota al responder",
      "Criterio A=Exigencia de exposición que la violencia solo psicológica puede no cumplir"
    ],
    g: [
      "El punto de corte del PCL-5 procede de un estudio con ___.|veteranos|refugiadas|estudiantes",
      "El ITQ sigue los criterios de la ___.|CIE-11|CIE-10|APA",
      "La EGS-R es una ___.|entrevista|encuesta postal|escala de ansiedad",
      "El instrumento que explora pensamientos como la culpa o la desconfianza es ___.|el PTCI|el ITQ|la CAPS-5",
      "El ITQ tiene ___ ítems de síntomas.|12|20|21"
    ],
    tf: [
      "El DSM-5-TR reconoce el TEPT complejo como diagnóstico aparte.|F|Lo reconoce la CIE-11. El DSM-5-TR no lo incluye como diagnóstico aparte.",
      "Puntuar alto en «estar en guardia» puede reflejar una respuesta ajustada si él sigue acosándola.|V",
      "Una mujer que supera el corte del PCL-5 cumple los criterios de TEPT.|F|El corte solo indica que conviene evaluar mejor. No equivale a un diagnóstico.",
      "Para valorar los síntomas basta con saber a qué se refiere ella, sin detallar las agresiones.|V"
    ],
    q: [
      "Una mujer de 31 años, separada hace ocho meses, supera el corte del PCL-5. Mira atrás en la calle porque él apareció dos veces la semana pasada. ¿Cómo se entiende esa conducta?|Como prudencia ante un acoso actual|Como síntoma de TEPT por confirmar|Como reacción a un recuerdo antiguo|Hay un peligro presente. Se la protege del acoso y se tratan aparte los recuerdos que irrumpen sin amenaza.",
      "¿Qué instrumento elegirías para valorar el TEPT complejo?|El ITQ|La EGS-R|El PCL-5|El ITQ sigue la CIE-11. La EGS-R y el PCL-5 se basan en el DSM-5.",
      "¿Qué ventaja tienen la EGS-R y la CAPS-5 frente a un autoinforme en este contexto?|Permiten aclarar cada respuesta|Demuestran los hechos ocurridos|Evitan hablar de los síntomas|Una misma frase puede describir un síntoma o una precaución sensata. La entrevista permite distinguirlo.",
      "Una mujer sufrió solo violencia psicológica y tiene pesadillas y sobresaltos. ¿Qué es correcto?|Puede no cumplir el criterio A, pero se la atiende igual|Al no cumplir el criterio A, no necesita tratamiento|Cumple el criterio A, porque presenta los síntomas|La violencia solo psicológica puede no cumplir la exposición del DSM. Los síntomas existen y se atienden igual."
    ],
    inc: [
      "Sobre la medida del trauma|Se exige relatar las agresiones para poder puntuar|Se acuerda con ella a qué suceso se refiere|Si se remueve, se para y se vuelve al presente|Estos instrumentos no requieren contar las agresiones con detalle."
    ],
    seq: [],
    cls: [
      "¿Autoinforme o entrevista?|Autoinforme: PCL-5; ITQ; PTCI|Entrevista: EGS-R; CAPS-5"
    ] },
  { t: "Ánimo, autoestima y vida diaria",
    tip: "Los autoinformes indican la intensidad de los síntomas, no su causa. El suicidio no se deja en manos de un ítem: se pregunta siempre de palabra. Una autoestima baja no explica por qué la agredieron y a menudo es una huella de años de desprecios. Basta con pocos instrumentos al inicio, que se repiten para ver cambios.",
    v: [
      "PHQ-9=Autoinforme breve de depresión, con 9 ítems",
      "GAD-7=Autoinforme breve de ansiedad, con 7 ítems",
      "BDI-II=Autoinforme de 21 ítems que explora con más amplitud la depresión",
      "BAI=Autoinforme de 21 ítems que explora con más amplitud la ansiedad",
      "C-SSRS=Entrevista estructurada que ordena la exploración del suicidio",
      "Escala de Rosenberg=Diez ítems sobre la valoración global de una misma",
      "Escala de Inadaptación=Mide cuánto afecta lo ocurrido al trabajo, el ocio o la vida social",
      "MOVERS=Mide el poder que la mujer siente para buscar seguridad"
    ],
    g: [
      "El GAD-7 mide síntomas de ___.|ansiedad|depresión|trauma",
      "El BDI-II tiene ___ ítems.|21|9|10",
      "Las medidas que se toman al inicio para comparar después forman la línea ___.|base|media|final",
      "La Escala de Inadaptación valora la repercusión en la ___.|vida diaria|autoestima|memoria",
      "Una autoestima baja es a menudo ___ de años de desprecios.|una huella|una causa|un desencadenante"
    ],
    tf: [
      "Un PHQ-9 alto permite saber si la depresión es anterior a la violencia.|F|Indica la intensidad de los síntomas durante un periodo, no su causa ni su origen. Para eso está la entrevista.",
      "El suicidio se pregunta de palabra aunque la puntuación del cuestionario sea baja.|V",
      "Una puntuación baja en la escala de Rosenberg explica por qué la agredieron.|F|Presentarla como causa invierte la historia. A menudo es la huella de años de desprecios.",
      "MOVERS incluye los costes que puede tener para ella buscar seguridad.|V"
    ],
    q: [
      "Una mujer de 67 años que fue poco a la escuela se pone rígida ante los cuestionarios. ¿Qué conviene hacer?|Leerle despacio uno solo y quitarle peso|Pasarle toda la batería en otra sesión|Pedirle que los rellene con un familiar|No hay aciertos ni fallos. Pocos instrumentos, adaptados y explicados, informan sin agotarla.",
      "Al recoger una hoja, el profesional ve marcado el ítem sobre ideas de morir. ¿Qué debe hacer?|Hablarlo con ella en ese momento|Esperar a la próxima puntuación|Anotarlo para la siguiente cita|Si nadie lo comenta, aprende que decirlo no servía. Se valora en el momento y se la informa del 024.",
      "¿Qué aporta la Escala de Inadaptación que no muestran los síntomas?|Mejoras en el funcionamiento|La causa del malestar actual|El riesgo de nuevas agresiones|Muestra cambios como volver a quedar con alguien. El tratamiento se decide por el malestar y el funcionamiento.",
      "¿Cuáles son las tres partes de MOVERS?|Herramientas internas, costes y expectativas de apoyo|Autoestima, síntomas de ansiedad y apoyo de la familia|Seguridad en casa, estado de ánimo y situación laboral|Mide el poder que siente para buscar seguridad, algo que puede salir caro en dinero, familia o tranquilidad."
    ],
    inc: [
      "Sobre la elección de instrumentos|Cuanto más larga sea la batería, mejor será la ayuda|Un instrumento de ánimo puede combinarse con otros|Repetir las medidas permite observar los cambios|Una batería larga agota y retrasa la ayuda. Bastan pocos instrumentos bien elegidos."
    ],
    seq: [],
    cls: [
      "¿Qué mide cada instrumento?|Depresión: PHQ-9; BDI-II|Ansiedad: GAD-7; BAI|Otras áreas: escala de Rosenberg; MOVERS; Escala de Inadaptación"
    ] },
  { t: "Interpretar y formular",
    tip: "Un cribado positivo no es un diagnóstico, y cuánto vale depende de la prevalencia. Un índice de validez alto pide una revisión, no una acusación. Formular es unir las piezas para explicar el malestar de la mujer, no la violencia, que es una causa externa y tiene un responsable. La formulación se comparte y se corrige con ella.",
    v: [
      "Sensibilidad=Proporción de casos reales que la prueba detecta",
      "Especificidad=Proporción de personas sin el problema que la prueba descarta bien",
      "Valor predictivo positivo=Proporción de positivos que son ciertos, dependiente de la prevalencia",
      "Falso positivo=Persona sin el problema a la que la prueba señala por error",
      "Falso negativo=Persona con el problema que la prueba deja pasar",
      "Índices de validez=Avisan de respuestas poco habituales y también suben con el sufrimiento intenso",
      "Formulación=Explicación compartida del malestar: qué lo precipitó, qué lo mantiene y qué protege",
      "Punto de corte=Puntuación de referencia que hay que interpretar según la población de origen"
    ],
    g: [
      "El valor predictivo positivo depende de la ___ del problema.|prevalencia|gravedad|antigüedad",
      "Si la violencia es poco frecuente en la población cribada, entre los positivos hay más ___.|falsos positivos|falsos negativos|casos ciertos",
      "La formulación explica el ___ de la mujer, no la violencia.|malestar|carácter|silencio",
      "Un índice de validez alto pide una ___.|revisión|acusación|exclusión",
      "La formulación se comparte en un lenguaje ___.|sin siglas|pericial|muy técnico"
    ],
    tf: [
      "Si la sensibilidad es alta, casi todos los positivos serán casos ciertos.|F|Depende también de la especificidad y de la prevalencia. Si el problema es poco frecuente, abundan los falsos positivos.",
      "El sufrimiento intenso también puede elevar los índices de validez.|V",
      "Una depresión anterior a la relación ayuda a explicar que él la agreda.|F|Ayuda a entender el malestar de ella. La violencia es una causa externa y tiene un responsable.",
      "Un resultado negativo en un cribado no cierra la puerta a que haya violencia.|V"
    ],
    q: [
      "Una trabajadora agrícola de 26 años llega con la etiqueta «posible paranoia» porque dice que su expareja la sigue. ¿Qué hace la psicóloga?|Revisa los hechos y el contexto|Confirma la etiqueta recibida|Ignora la derivación anterior|No da por bueno el diagnóstico ni lo ignora. Aquí la alerta se ligaba a un acoso actual.",
      "De 1.000 mujeres, 100 sufren violencia. Un cribado detecta a 90 de ellas y señala por error a 225. ¿Qué proporción de positivos es cierta?|Alrededor del 29 %|Alrededor del 90 %|Alrededor del 75 %|Hay 315 positivos y 90 son ciertos. El 90 % es la sensibilidad y el 75 %, la especificidad.",
      "¿Qué pregunta de la formulación busca lo que mantiene el malestar?|Qué hace que continúe hoy|Qué ocurrió justo antes|Qué vulnerabilidad había|Lo ocurrido justo antes explora qué lo precipitó, y la vulnerabilidad se refiere a lo que había previamente.",
      "¿A qué atribuye Johnson (2006) buena parte de la discusión sobre la «simetría» entre hombres y mujeres?|A que cada fuente capta violencias distintas|A que las encuestas solo preguntan a hombres|A que los servicios no recogen ningún dato|Las encuestas generales y los servicios especializados captan tipos distintos de violencia."
    ],
    inc: [
      "Sobre la interpretación de resultados|Una puntuación extrema indica que la mujer miente|Importa qué estaba pasando la semana de la prueba|La formulación incluye también lo que la protege|Las puntuaciones extremas no equivalen a mentir. El sufrimiento intenso también las eleva."
    ],
    seq: [
      "Cálculo de un cribado en 1.000 mujeres|Contar las 100 que sufren violencia>Hallar las 90 detectadas>Sumar los 225 falsos positivos>Obtener los 315 positivos>Calcular el 29 % de positivos ciertos"
    ],
    cls: [] }
] }
);

// SAIMAP Psicología · Violencia de género · Unidades 13–16
window.COURSE.units.push(
{ n: 13, t: "El primer encuentro y el plan de trabajo", cap: 5, pir: "media", mods: [
  { t: "Quién necesita terapia",
    tip: "Haber sufrido violencia no es un trastorno. Todas las mujeres que la sufren necesitan seguridad, información y apoyo, y solo algunas necesitan además un tratamiento psicológico. Lo que decide es el malestar, el funcionamiento o su petición, no la gravedad de los golpes. La ayuda nunca se condiciona a que se separe ni a que denuncie.",
    v: [
      "Indicación de tratamiento=Se decide por el malestar, el funcionamiento o la petición de ella",
      "Lo que necesitan todas=Seguridad, información y apoyo",
      "Lo que necesitan algunas=Terapia para un malestar que no cede o que les impide vivir como quieren",
      "Deterioro del funcionamiento=Dificultades en el trabajo, el cuidado, los estudios o las relaciones",
      "Pico-Alfonso et al. (2006)=Estudio español con 182 mujeres sobre el daño de la violencia solo psicológica",
      "Iverson et al. (2011b)=Siguió a 150 mujeres con TEPT y vio quién empezaba y quién terminaba la terapia",
      "Facilitar la entrada=Ajustar horarios, transporte, cuidado de los hijos y contacto seguro",
      "024=Teléfono que ofrece ayuda ante la conducta suicida en España"
    ],
    g: [
      "Lo que decide si se ofrece un tratamiento psicológico es el malestar y el ___.|funcionamiento|diagnóstico|atestado",
      "Ofrecer terapia a todas de forma automática puede transmitir que el problema está en ___.|ella|él|la ley",
      "Según Iverson et al. (2011b), las mujeres en una relación con violencia reciente ___ menos la terapia.|empezaban|terminaban|aprovechaban",
      "Exigir que denuncie o se separe para atenderla deja fuera a quien está más ___.|aislada|decidida|informada",
      "Aliviar los síntomas no basta si hay peligro: ningún tratamiento sustituye a la ___.|protección|evaluación|información"
    ],
    tf: [
      "Una mujer puede recibir tratamiento porque lo pide, aunque no cumpla los criterios de ningún diagnóstico.|V",
      "La terapia está más indicada cuanto más graves han sido las agresiones físicas.|F|Deciden el malestar y el funcionamiento. Sin agresiones físicas también puede haber un daño intenso.",
      "En Pico-Alfonso et al. (2006), la violencia solo psicológica se acompañaba de menos TEPT que la física.|F|Había tanta depresión, ansiedad y TEPT como en las mujeres que habían sufrido también violencia física.",
      "En el estudio de Iverson et al. (2011b), una vez iniciada la terapia, la violencia no predecía el abandono.|V"
    ],
    q: [
      "Amparo, de 71 años, se ha separado tras décadas de control del dinero. Duerme bien, ve a sus amigas y pide ayuda con la pensión. ¿Qué es lo más adecuado?|Trabajadora social y puerta abierta|Terapia centrada en el trauma|Evaluación pericial psicológica|Pide una ayuda práctica y no presenta un malestar que requiera tratamiento. Se atiende lo que necesita y puede volver.",
      "¿Dónde sugiere poner el esfuerzo el estudio de Iverson et al. (2011b)?|En que puedan empezar la terapia|En alargar la terapia ya iniciada|En esperar a que cese la violencia|La dificultad estaba en empezar. Horarios, transporte, cuidado de los hijos y contacto seguro facilitan la entrada.",
      "Una mujer que convive con su pareja pide terapia por pesadillas y pánico. ¿Qué criterio es correcto?|Atenderla aunque siga en la relación|Atenderla cuando se haya separado|Atenderla cuando haya denunciado|La ayuda no se condiciona a separarse ni a denunciar. Esa exigencia deja fuera a quien más aislada está.",
      "¿Qué riesgo tiene ofrecer terapia a todas como respuesta automática?|Ocupar el sitio de una ayuda más urgente|Aumentar los síntomas de estrés postraumático|Impedir que más adelante pueda denunciar|Además, puede transmitir que el problema está en ella. Muchas necesitan antes vivienda, abogada, dinero o ser creídas."
    ],
    inc: [
      "Sobre la indicación de tratamiento|Una agresión grave obliga a iniciar una terapia|El riesgo de suicidio se atiende de inmediato|Puede bastar con que ella pida la terapia|Hay mujeres que se recuperan de una agresión grave con apoyo y sin terapia. Deciden el malestar y el funcionamiento."
    ],
    seq: [],
    cls: [
      "¿Lo necesitan todas o solo algunas?|Todas: seguridad; información; apoyo|Solo algunas: tratamiento del TEPT; tratamiento de la depresión; terapia para un malestar que no cede"
    ] },
  { t: "La primera conversación",
    tip: "La primera entrevista puede ser la única, así que ya debe servir para algo. Se atiende a la mujer a solas, se explican los límites de la confidencialidad antes de que cuente nada y se pregunta por el hoy y la seguridad. Después se valida, se informa poco y claro, se pacta un contacto seguro y ella elige el próximo paso.",
    v: [
      "Límites de la confidencialidad=Lo que no puede guardarse en secreto y se explica antes de que ella cuente",
      "Validar=Reconocer que lo que siente tiene sentido y que la violencia no es culpa suya",
      "Contacto seguro=Acuerdo sobre teléfono, horario, mensajes y qué decir si contesta otra persona",
      "Informar poco y claro=Dar dos o tres datos útiles en lugar de una carpeta llena de folletos",
      "016=Información, asesoramiento jurídico y atención psicosocial",
      "112=Teléfono para una emergencia o un peligro inmediato",
      "Feder et al. (2006)=Síntesis cualitativa: piden que no se las juzgue ni se las dirija",
      "Tarzia et al. (2020)=Síntesis que recoge el valor de la amabilidad y de nombrar la violencia"
    ],
    g: [
      "Los límites de la confidencialidad se explican ___ de que ella cuente lo ocurrido.|antes|después|en lugar",
      "En la primera entrevista importa más el hoy que la ___.|cronología|seguridad|confianza",
      "Si la mujer no habla bien el idioma, se recurre a una intérprete ___.|profesional|familiar|voluntaria",
      "Una carpeta llena de folletos puede ser ___ si él la encuentra.|peligrosa|incompleta|confusa",
      "Al cerrar la entrevista, el próximo paso lo elige ___.|ella|el equipo|la psicóloga"
    ],
    tf: [
      "Para recibir ayuda no hace falta que la mujer detalle las agresiones.|V",
      "Si ella dice «discutimos», conviene corregirla y decirle que eso se llama maltrato.|F|No se la corrige con una etiqueta: se le pregunta qué ocurre en esas discusiones.",
      "Antes de terminar se dedica un rato a volver al presente: cómo está, adónde va y quién la espera.|V",
      "Si la pareja se ofrece a traducir, aceptar su ayuda facilita que ella hable con confianza.|F|Se la atiende a solas y con una intérprete profesional, para que pueda hablar con libertad."
    ],
    q: [
      "Yamila, de 29 años, dice que su marido guarda su pasaporte y que teme perder a su hija. ¿Qué hace bien la psicóloga?|Creerla y preguntar si hoy está segura al volver|Pedirle que decida ya si quiere separarse de él|Citar al marido para conocer también su versión|Se valida, se mira la seguridad y se informa sin exigir decisiones. Citarle a él podría ponerla en peligro.",
      "¿Por qué se explican al principio los límites de la confidencialidad?|Para que decida qué contar y cuándo|Para que detalle mejor las agresiones|Para que el relato sirva de prueba|Saber qué obligaría a actuar, como un peligro grave o un menor en riesgo, le permite elegir.",
      "¿Qué problema tiene decir «yo en tu lugar…»?|Desplaza el criterio de ella|Resta gravedad a lo ocurrido|Promete un cambio de él|Restar importancia es lo que hacen «todos discutimos» y «seguro que cambia».",
      "¿Qué se pacta al acordar un contacto seguro?|Teléfono, horario y mensajes|Denuncia, juicio y abogada|Diagnóstico, metas y fases|También se acuerda qué decir si contesta otra persona."
    ],
    inc: [
      "Sobre la primera conversación|Conviene reconstruir el relato completo y en orden|Puede ser la única, así que ya debe servir para algo|Hace falta privacidad, tiempo y que ella esté a solas|Ella cuenta lo que quiera y hasta donde quiera. Importa más el hoy que la cronología."
    ],
    seq: [
      "Orden de una primera entrevista|Lugar privado y a solas>Presentarse y explicar los límites de la confidencialidad>Preguntar cómo está hoy y si está segura>Escuchar y validar>Informar poco y claro>Pactar un contacto seguro>Cerrar con el próximo paso que ella elija"
    ],
    cls: [
      "¿Mejor decir o mejor evitar?|Mejor decir: «te creo»; «siento lo que has vivido»; «tú conoces tu situación mejor que nadie»|Mejor evitar: «yo en tu lugar…»; «todos discutimos»; «seguro que cambia»"
    ] },
  { t: "Metas y fases",
    tip: "Las metas las fija ella, de forma concreta y revisable. El esquema de Judith Herman (1992) ordena el trabajo en seguridad, elaboración y reconexión, pero no es una escalera: se puede volver atrás si cambia la situación. Nadie discute que la protección vaya antes. Se debate si siempre hace falta una larga estabilización emocional.",
    v: [
      "Judith Herman (1992)=Autora del esquema de tres fases para ordenar el trabajo terapéutico",
      "Fase de seguridad=Protección, información, dormir, regularse y contar con apoyos",
      "Fase de elaboración=Trabajo con el trauma, la culpa, el duelo y el sentido",
      "Fase de reconexión=Relaciones, trabajo y proyecto propio",
      "Meta revisable=Objetivo concreto elegido por ella que se comprueba y se cambia si hace falta",
      "Revisión del plan=Volver a las metas y al riesgo cada pocas sesiones",
      "Estabilización emocional prolongada=Preparación larga cuya necesidad antes de abordar el trauma se debate",
      "Alarma ajustada=Miedo de quien sigue en peligro, que no se trata como un error"
    ],
    g: [
      "En el esquema de Herman, el trabajo con la culpa y el duelo corresponde a la fase de ___.|elaboración|seguridad|reconexión",
      "Las metas del plan de trabajo las fija ___.|ella|la terapeuta|el juzgado",
      "Retomar los estudios es un ejemplo de la fase de ___.|reconexión|elaboración|seguridad",
      "Si él la sigue acosando, lo primero es la protección y la ___.|regulación|exposición|reconexión",
      "Alargar sin motivo la primera fase puede ___ un tratamiento útil.|retrasar|sustituir|reforzar"
    ],
    tf: [
      "Volver a trabajar la seguridad porque él ha reaparecido es una respuesta a un cambio real, no un retroceso de ella.|V",
      "Hay consenso en que siempre hace falta una larga estabilización emocional antes de trabajar el trauma.|F|Es justo lo que se debate. El consenso es que la protección va antes.",
      "En las fases de Herman hay que completar cada una antes de pasar a la siguiente.|F|Orientan, pero no son una escalera: el trabajo avanza y vuelve según lo que pase fuera.",
      "Dormir mejor o aflojar la culpa puede ayudar en cualquier momento, también si convive con él.|V"
    ],
    q: [
      "Una mujer ya ha vuelto a trabajar y a ver amigas cuando su expareja reaparece. Según el esquema de Herman, ¿qué procede?|Volver al trabajo de seguridad|Seguir solo con la reconexión|Dar por fracasada la terapia|Las flechas van en los dos sentidos. Volver a la seguridad responde a un cambio real en su situación.",
      "¿Qué meta está mejor formulada?|Volver a conducir hasta casa de mi hermana|Mejorar la autoestima y la confianza en mí|Superar del todo lo que pasó en la relación|Es concreta: se puede planificar y comprobar. «Mejorar la autoestima» dice poco.",
      "Carmen quiere que cesen los mensajes de él, dormir y volver a cerámica. La psicóloga cree que falta ver a una abogada. ¿Qué hace?|Lo propone con claridad y lo negocia|Lo incluye en el plan sin consultarla|Lo calla para respetar su autonomía|Las metas las fija ella, pero la profesional puede decir lo que ve importante, como la seguridad, y negociarlo.",
      "Si la mujer convive con él, ¿qué suele dejarse para más adelante?|Exponerse a situaciones quizá peligrosas|Buscar apoyos y pactar un contacto seguro|Informarse sobre sus opciones y derechos|Lo primero es la seguridad, la información y los apoyos. Acercarse a lo que puede ser peligroso se pospone."
    ],
    inc: [
      "Sobre las metas y las fases|Actividades como la cerámica se dejan para cuando esté bien|Un juicio o una mudanza pueden cambiar el plan en una semana|Una vez fuera, el orden del trabajo lo decide ella|Retomar una actividad con sentido también forma parte de recuperarse. No hay que esperar a estar bien."
    ],
    seq: [
      "Fases de Herman (1992), en su orden orientativo|Seguridad>Elaboración>Reconexión"
    ],
    cls: [
      "¿A qué fase de Herman corresponde?|Seguridad: protección; información; dormir y regularse|Elaboración: trauma; culpa; duelo|Reconexión: relaciones; trabajo; proyecto propio"
    ] },
  { t: "Lo que hace distinta esta intervención",
    tip: "Las técnicas son comunes a otros tratamientos, pero cambia el marco. La seguridad se revisa siempre, no hay neutralidad ante la violencia y no se hace terapia de pareja si hay control, miedo o riesgo. Se coordina con su conocimiento, se adapta a su vida y la relación terapéutica no repite el control.",
    v: [
      "No neutralidad=Situar la responsabilidad en quien agrede, sin decidir por ella",
      "Violencia situacional=Conflictos que escalan sin un patrón general de control",
      "Mediación=Vía vedada por ley en los casos de violencia de género",
      "Karakurt et al. (2016)=Seis estudios de terapia conjunta, con resultados preliminares y casos muy seleccionados",
      "Stith et al. (2022)=Ve «posiblemente eficaz» la terapia cognitivo-conductual de pareja",
      "Entrevista individual previa=Permite preguntar a cada uno, por separado, por el miedo y el control",
      "Coordinación transparente=Ella sabe con quién se habla, de qué y para qué, y da su permiso",
      "Crespo et al. (2021)=Estudio español con 53 mujeres y un abandono del 28,3 %"
    ],
    g: [
      "Ante la violencia, con ella se puede ser prudente, pero no ___.|equidistante|cercana|clara",
      "La terapia de pareja no está indicada si hay control, miedo o ___.|riesgo|discusiones|ambivalencia",
      "La terapia conjunta solo se ha probado, con cautela, en la violencia ___.|situacional|coercitiva|psicológica",
      "Faltar a una cita puede significar que él estaba en casa, y no una ___ de ella.|resistencia|protección|necesidad",
      "La labor clínica y la ___ son tareas distintas.|pericial|terapéutica|sanitaria"
    ],
    tf: [
      "«Algo haríais los dos» suena imparcial, pero reparte una responsabilidad que es de quien agrede.|V",
      "Los resultados de la terapia conjunta en violencia situacional se pueden trasladar al control coercitivo.|F|No son trasladables: proceden de pocos estudios y de casos muy seleccionados sin patrón de control.",
      "No ser neutral ante la violencia obliga a criticarle a él y a orientar las decisiones de ella.|F|Tomar postura ante la violencia no exige insultarle a él ni decidir por ella.",
      "La seguridad se revisa durante todo el proceso, no solo el primer día.|V"
    ],
    q: [
      "Elena pide terapia de pareja y, a solas, cuenta que él revisa sus gastos y que mide cada palabra. ¿Qué es lo adecuado?|Ofrecerle a ella un espacio individual|Trabajar la comunicación con ambos|Derivar a los dos a una mediación|Con control y miedo no se inicia la terapia conjunta, y la mediación está vedada por ley en violencia de género.",
      "Al descartar la terapia conjunta por miedo de ella, ¿qué se le dice a él?|Que ese formato no es el indicado|Que ella ha contado que le teme|Que antes debe cambiar su conducta|Explicarle el motivo real podría ponerla en peligro. Basta con decir que el formato no es el indicado.",
      "¿Por qué no se trabaja en pareja cuando hay control o miedo?|Ella no puede hablar con libertad|Ella debe aprender antes a comunicarse|Él necesita primero un diagnóstico|Lo que diga puede tener consecuencias al salir. Además, el formato sugiere que el problema es de comunicación.",
      "Si la terapeuta decide la meta y el ritmo, ¿qué ocurre?|Cambia quien manda, pero no el modo|Mejora la adherencia y baja el abandono|Aumenta la seguridad y cede la culpa|La relación terapéutica no debe repetir el control. Se explican las tareas, se dan opciones y se acepta un «no»."
    ],
    inc: [
      "Sobre el marco de esta intervención|La escuela y la abogada se consultan sin decírselo a ella|Si un peligro grave obliga a actuar, se le informa|Conviene hablar desde el principio de que puede parar y volver|Se coordina sin actuar a sus espaldas: sabe con quién se habla, de qué y para qué, y da su permiso."
    ],
    seq: [],
    cls: [
      "¿Respeta el marco o lo contradice?|Lo respeta: explicar para qué sirve cada tarea; aceptar un «no»; revisar la seguridad en todo el proceso|Lo contradice: decidir la meta por ella; repartir la responsabilidad; terapia de pareja con miedo"
    ] }
] },
{ n: 14, t: "Poner nombre, soltar la culpa y decidir", cap: 5, pir: "baja", mods: [
  { t: "Reconocer lo que pasa",
    tip: "Muchas mujeres describen la violencia sin llamarla así, y no mienten ni están ciegas. Restarle importancia puede ser protección, costumbre, amor o miedo. Funciona mejor preguntar por hechos y efectos que por la etiqueta. Para empezar a recibir ayuda no hace falta que diga «maltrato».",
    v: [
      "Minimización=Restar importancia a la violencia, por protección, costumbre, amor o miedo",
      "Línea de la relación=Dibujo de los momentos buenos y malos que permite ver el patrón",
      "Lista de conductas=Ella señala lo que ha ocurrido, sin tener que ponerle nombre",
      "Rueda del poder y control=Muestra que hechos sueltos pueden formar parte de un mismo patrón",
      "Balanza=Herramienta para mirar qué le aporta y qué le cuesta la relación",
      "Pregunta de la amiga=Invita a pensar qué le diría a otra que contara lo mismo",
      "Psicoeducación=Explicar qué es la violencia y sus efectos, en dosis pequeñas y con preguntas",
      "Preguntar por hechos y efectos=Pedir una descripción de lo que ocurre en lugar de un veredicto"
    ],
    g: [
      "«¿Sufres maltrato?» pide un veredicto, y «¿qué pasa cuando no estás de acuerdo?», una ___.|descripción|valoración|decisión",
      "La psicoeducación en forma de ___ puede llevarla a defender la relación.|sermón|pregunta|ejemplo",
      "El ciclo de la violencia se usa como mapa solo si ___ con su historia.|encaja|acaba|choca",
      "Un diario o una lista solo se usan si él no puede ___.|encontrarlos|entenderlos|completarlos",
      "Si él solo estalla con ella y se contiene con su jefe, pierde fuerza la idea del «mucho ___».|carácter|trabajo|cariño"
    ],
    tf: [
      "Aceptar que la persona a la que se quiere hace daño obliga a mirar toda la vida de otra manera.|V",
      "Para empezar a recibir ayuda, ella tiene que reconocer que lo que vive es maltrato.|F|Nombrar puede aliviar, pero no es un requisito. La palabra llega cuando llega.",
      "Cuando una mujer dice «discutimos mucho», está negando lo que ocurre o mintiendo.|F|Cuenta lo que vive con las palabras que tiene. No miente ni está ciega.",
      "La profesional puede dar su propia opinión con respeto: «a eso yo lo llamo control, y me preocupa».|V"
    ],
    q: [
      "Noa, de 19 años, dice que su novio «se preocupa mucho» y que ya no va a clase si el móvil no tiene batería. ¿Qué pregunta abre mejor la conversación?|«¿Qué ocurre si un día no contestas?»|«¿Te das cuenta de que es maltrato?»|«¿Has pensado en dejar esa relación?»|Pide hechos y efectos. Las otras imponen una etiqueta o empujan hacia una decisión.",
      "¿Para qué sirve preguntar «¿con quién más se pone así?»?|Para ver si solo estalla con ella|Para hallar testigos de los hechos|Para saber si tiene un trastorno|Si con su jefe o sus amigos se contiene, la explicación del «mucho carácter» pierde fuerza sin que nadie se lo dicte.",
      "¿Qué herramienta ayuda a ver cambios que en el día a día no se notan?|La línea de la relación|La pregunta de la amiga|La lista de conductas|Dibujar los momentos buenos y malos desde el principio permite mirar el conjunto.",
      "Una mujer convive con su pareja y quiere hacer una lista de lo que ocurre. ¿Qué se valora primero?|Si el papel puede quedarse en la consulta|Si la lista sigue un orden cronológico|Si la lista incluye todos los episodios|Por escrito solo si él no puede encontrarlo. Lo más seguro puede ser que el material no salga de la consulta."
    ],
    inc: [
      "Sobre la minimización|Demuestra que la violencia ha sido leve|Puede ser una forma de protegerse|Puede ser fruto de la costumbre|Restar importancia cumple funciones como protección, costumbre, amor o miedo. No informa de la gravedad."
    ],
    seq: [],
    cls: [
      "¿Abre o cierra la conversación?|Abre: «¿qué pasa cuando no estás de acuerdo?»; «¿con quién más se pone así?»; «si una amiga te contara esto, ¿qué le dirías?»|Cierra: discutir su versión; exigir la palabra «maltrato»; dar un sermón"
    ] },
  { t: "Querer y temer a la vez",
    tip: "La ambivalencia consiste en sentir cosas opuestas hacia la misma persona al mismo tiempo. No es incoherencia ni prueba de que la violencia fuera leve. Dutton y Painter (1993) relacionaron el vínculo traumático con un desequilibrio de poder y un trato intermitente. Describe una relación, no un defecto de ella ni un diagnóstico, y puede aflojarse con tiempo y distancia.",
    v: [
      "Ambivalencia=Sentimientos opuestos hacia la misma persona, al mismo tiempo",
      "Vínculo traumático=Lazo ligado al desequilibrio de poder y al trato intermitente, bueno y malo",
      "Dutton y Painter (1993)=Autores que estudiaron el lazo con él en mujeres recién separadas",
      "Trato intermitente=Alternancia de momentos buenos y malos en la relación",
      "Duelo por la relación=Dolor por lo que hubo y por lo que nunca llegó a ser",
      "Mirar los hechos=Ver qué hizo él, qué consecuencias tuvo y qué pasó tras cada promesa",
      "Dar permiso=Aceptar que caben a la vez el echar de menos y el miedo",
      "Carta que no se envía=Recurso para despedirse de los planes que se habían imaginado"
    ],
    g: [
      "El vínculo traumático se relaciona con un desequilibrio de ___ y un trato intermitente.|poder|carácter|afecto",
      "En Dutton y Painter (1993), a los seis meses la fuerza del vínculo había bajado cerca de un ___.|27 %|71 %|87 %",
      "Llamarle «monstruo» puede hacer que ella se sienta obligada a ___.|defenderle|olvidarle|denunciarle",
      "El vínculo traumático describe una ___, no un defecto de ella.|relación|personalidad|enfermedad",
      "El duelo tras la ruptura recibe poco apoyo porque el entorno espera que esté ___.|contenta|triste|enfadada"
    ],
    tf: [
      "Se puede estar segura de una decisión y sentir tristeza por ella.|V",
      "Echarle de menos indica que la violencia no fue tan grave.|F|La ambivalencia es una reacción comprensible y no dice nada sobre la gravedad.",
      "El vínculo traumático es un diagnóstico que explica un rasgo dependiente de ella.|F|No es un diagnóstico ni un defecto suyo. Se liga a condiciones de la relación.",
      "Reconocer los momentos buenos no obliga a negar el daño.|V"
    ],
    q: [
      "Pilar, de 63 años, dejó a su marido hace cuatro meses y confiesa que echa de menos sus desayunos. ¿Qué respuesta la ayuda más?|«¿Cómo eran esos desayunos?»|«Con lo que te hizo, ¿y lloras?»|«Piensa en todo lo malo que fue»|Explorar lo que echa de menos da permiso a las dos partes. Reprochárselo la deja más sola.",
      "¿Qué añade el vínculo traumático a la idea de ambivalencia?|Las condiciones en que se forma el lazo|La prueba de que el lazo es permanente|Los rasgos de quien siente ese lazo|Señala el desequilibrio de poder y el trato intermitente. En el estudio, el lazo bajaba a los seis meses.",
      "Una mujer no ha roto la relación y se siente dividida. ¿Cómo se trabaja?|Dejándole decirlo y cuidando la seguridad|Resolviendo cuanto antes la contradicción|Señalándole los defectos de su pareja|No se busca resolver deprisa la ambivalencia. Basta con que tenga un lugar donde nadie la use en su contra.",
      "¿Qué límite tiene el dato de Dutton y Painter sobre la bajada del vínculo?|Procede de un solo estudio|Procede de mujeres que convivían|Procede de informes periciales|Por eso el mensaje es prudente: puede aflojarse con tiempo y distancia, aunque no desaparezca de golpe."
    ],
    inc: [
      "Sobre el trabajo con la ambivalencia|Un gesto cariñoso compensa lo ocurrido otro día|Conviene prever aniversarios y mensajes cariñosos|A veces se echa de menos la compañía o la casa|Mirar los hechos no es equilibrar la balanza: el cariño de un día no compensa el daño de otro."
    ],
    seq: [],
    cls: [] },
  { t: "Repartir bien la responsabilidad",
    tip: "La culpa dice «hice algo mal» y la vergüenza, «soy algo malo». Kubany describió cuatro pensamientos que alimentan la culpa tras un trauma. El gráfico circular ayuda a distinguir lo que influyó de quien decidió agredir. Explicar no es justificar: la responsabilidad de la agresión es de quien agrede y no se reparte.",
    v: [
      "Culpa=Emoción que juzga un acto: «hice algo mal»",
      "Vergüenza=Emoción que juzga a la persona entera: «soy algo malo»",
      "Edward Kubany=Psicólogo que describió cuatro pensamientos que alimentan la culpa tras un trauma",
      "Sesgo retrospectivo=Juzgar una decisión pasada con lo que solo se supo después",
      "Responsabilidad exagerada=Atribuirse una porción excesiva de lo que causó otra persona",
      "Falta de justificación=Creer que no había motivos para actuar como se actuó",
      "Gráfico circular=Reparte lo que influyó y deja para el final la porción de ella",
      "Compasión=Tratarse como trataría a otra mujer en su lugar"
    ],
    g: [
      "«Tenía que haberlo visto venir» es un ejemplo de sesgo ___.|retrospectivo|atencional|confirmatorio",
      "En el gráfico circular, ella deja su porción para el ___.|final|principio|centro",
      "El paro o el alcohol pueden formar parte del contexto, pero no ___ la agresión.|justifican|acompañan|preceden",
      "Según Beck et al. (2011), la vergüenza se asociaba al TEPT, y la culpa ___, no.|general|traumática|específica",
      "La culpa por los hijos se relaciona con ir contra los propios ___.|valores|intereses|recuerdos"
    ],
    tf: [
      "Pensar «fue culpa mía» puede dar una falsa sensación de control.|V",
      "Beck et al. (2011) demostraron que la vergüenza causa el TEPT.|F|Hallaron una asociación, que no aclara qué va antes.",
      "La vergüenza suele ceder en cuanto se ofrecen buenos argumentos.|F|Cede poco ante los argumentos. Le sientan mejor la compasión y el encuentro con otras mujeres.",
      "Ella puede asumir un acto propio sin que eso iguale su conducta a la de él.|V"
    ],
    q: [
      "Irene, enfermera, repite que debería haberlo visto venir, «y más con mi trabajo». ¿Qué pregunta trabaja ese pensamiento?|«¿Qué sabías tú aquel primer verano?»|«¿Qué harías distinto la próxima vez?»|«¿Qué parte crees que te corresponde?»|Es sesgo retrospectivo. Se vuelve a aquel momento para ver qué sabía entonces y qué parecía razonable.",
      "«No tenía motivos para quedarme.» ¿Cómo se revisa este pensamiento?|Mirando las opciones reales de entonces|Buscando los errores de aquella decisión|Comparándose con lo que hicieron otras|Con el dinero, el miedo, los hijos y la información que había, puede ver que eligió la opción menos mala.",
      "Una madre siente culpa por lo que vivieron sus hijos. ¿Qué ayuda más?|Nombrar lo que hizo para protegerlos|Pedirle que deje de pensar en eso|Explicarle que ellos no se enteraron|También ayuda preguntar qué necesitan hoy, porque ahí sí puede actuar.",
      "Una mujer cuenta que también agredió alguna vez. ¿Qué se explora?|El contexto y quién temía a quién|El número de agresiones de cada uno|El carácter y la impulsividad de ella|Responder a la violencia no equivale a ejercer un dominio. Importa si se defendía o si había años de control."
    ],
    inc: [
      "Sobre la culpa y la responsabilidad|La responsabilidad de la agresión se reparte en el círculo|Explicar el contexto no equivale a justificar lo ocurrido|La culpa viene en parte de que él la ha culpado muchas veces|En el círculo se anota lo que influyó, pero agredir lo decidió él. Esa responsabilidad no se reparte."
    ],
    seq: [],
    cls: [
      "¿Culpa o vergüenza?|Culpa: «hice algo mal»; juzga un acto|Vergüenza: «soy algo malo»; juzga a la persona entera; cede mejor con compasión que con argumentos"
    ] },
  { t: "Acompañar sin empujar",
    tip: "Las etapas de Prochaska y DiClemente orientan la conversación, pero los cambios no siguen un orden fijo y la violencia es de otro. Se explora en lugar de empujar, y el consejo directo se reserva para la seguridad. Respetar no es callar: el peligro grave se dice con claridad. Si vuelve con él, no hay reproche y la puerta sigue abierta.",
    v: [
      "Etapas del cambio=Modelo de Prochaska y DiClemente que orienta la ayuda sin ser una escalera",
      "Precontemplación=Primera etapa del modelo de Prochaska y DiClemente",
      "Mantenimiento=Última etapa del modelo de Prochaska y DiClemente",
      "Entrevista motivacional=Estilo que explora qué quiere, qué le preocupa y qué ha probado",
      "Punto de inflexión=Hecho o idea que cambia su forma de ver la relación y puede mover a actuar",
      "Plantar la semilla=Conversación respetuosa que puede dar fruto mucho después",
      "Chang et al. (2006)=Observaron que los cambios de estas mujeres no siguen etapas ordenadas",
      "Excepciones a la autonomía=Un peligro grave e inminente y los menores en riesgo"
    ],
    g: [
      "El consejo directo se reserva para la ___.|seguridad|separación|denuncia",
      "El modelo de las etapas del cambio nació para conductas ___, como dejar de fumar.|propias|ajenas|violentas",
      "Un error frecuente es confundir la autonomía con la ___.|pasividad|empatía|seguridad",
      "Que la violencia cese no depende de la ___ de ella.|motivación|expareja|protección",
      "Sobre derechos y trámites, la remisión adecuada es una abogada o el ___.|016|024|112"
    ],
    tf: [
      "Elegir cosas pequeñas, como abrir una cuenta, ya es un cambio tras años en los que decidía él.|V",
      "Respetar su autonomía implica no decirle que se ve un peligro grave.|F|Respetar no es callar. Las señales de peligro grave se dicen con claridad.",
      "Las etapas del cambio deben completarse en orden para poder salir de la relación.|F|Chang et al. (2006) vieron cambios sin etapas ordenadas. El modelo solo orienta la conversación.",
      "Si hay que actuar sin su acuerdo, se le explica qué se va a hacer y se cuenta con ella en lo posible.|V"
    ],
    q: [
      "Rosa ha vuelto con su pareja tras tres semanas fuera y teme que la psicóloga se enfade. ¿Qué es lo adecuado?|Alegrarse de verla y revisar la seguridad|Pedirle que explique por qué ha vuelto|Espaciar las citas hasta que lo tenga claro|No hay reproche. Se agradece que lo cuente, se revisa el plan de seguridad y la puerta sigue abierta.",
      "¿Sobre qué punto de inflexión puede actuar la profesional?|Que conozca opciones y apoyos|Que aumente la gravedad|Que se canse de que él no cambie|La mayoría no dependen de la profesional. Sí puede lograr que conozca sus opciones y sepa que hay alguien.",
      "¿Por qué el modelo de las etapas encaja mal en este terreno?|Porque la conducta violenta es de otro|Porque solo se aplica a adolescentes|Porque exige un diagnóstico previo|Nació para conductas propias. Aquí la violencia la ejerce él y su cese no depende de la motivación de ella.",
      "Una mujer cuenta algo que indica un peligro grave, pero no quiere hablar de separarse. ¿Qué hace la profesional?|Decirle que le preocupa y mirarlo hoy|Callar su preocupación y esperar|Insistir en que se separe esta semana|La seguridad admite un consejo directo. En lo demás, se informa y decide ella."
    ],
    inc: [
      "Sobre acompañar las decisiones|Presionar ayuda a vencer sus dudas sobre la relación|Volver con él forma parte de muchos procesos de salida|La irritación de quien atiende se lleva a supervisión|Presionar puede dejarla en el papel de explicar por qué no puede. Explorar funciona mejor que empujar."
    ],
    seq: [
      "Etapas de Prochaska y DiClemente (orientativas, no una escalera)|Precontemplación>Contemplación>Preparación>Acción>Mantenimiento"
    ],
    cls: [
      "¿Consejo directo o decisión de ella con información?|Consejo directo: señales de peligro grave; revisar hoy la seguridad|Decide ella con información: separarse; denunciar; llamar a una hermana"
    ] }
] },
{ n: 15, t: "Aliviar los síntomas", cap: 5, pir: "alta", mods: [
  { t: "Qué dicen los ensayos",
    tip: "La terapia ayuda a aliviar síntomas, con un efecto medio modesto, y no hay pruebas de que por sí sola evite nuevas agresiones. En la revisión de Hameed et al. (2020), la mejoría es probable en depresión y posible en ansiedad, mientras que el TEPT no fue concluyente. Aliviar y proteger son tareas distintas, porque la violencia la decide él.",
    v: [
      "Diferencia media estandarizada=Medida de cuánto se separan dos grupos, en unidades comparables",
      "SMD negativa=Indica menos síntomas que en el grupo de comparación",
      "Intervalo que incluye el cero=Señal de que el resultado no es concluyente",
      "Hameed et al. (2020)=Revisión Cochrane con 33 ensayos y 5.517 mujeres",
      "Micklitz et al. (2024)=Revisó 80 ensayos aleatorizados e incluyó 40 en el metaanálisis",
      "Arroyo et al. (2017)=Halló un efecto grande en intervenciones breves",
      "Keynejad et al. (2020)=Estudió la respuesta al tratamiento en países de ingresos bajos y medios",
      "Aliviar frente a proteger=Tareas distintas: una trata síntomas y otra depende de planes y recursos"
    ],
    g: [
      "En Hameed et al. (2020), el resultado con certeza moderada fue el de la ___.|depresión|ansiedad|violencia",
      "Si el intervalo de confianza incluye el cero, el resultado es ___.|no concluyente|desfavorable|muy preciso",
      "En Hameed et al. (2020), el dato de ansiedad parece el mejor, pero es el más ___.|frágil|sólido|antiguo",
      "En Micklitz et al. (2024), las mejoras fueron pequeñas y a largo plazo no se ___.|mantuvieron|midieron|publicaron",
      "En Micklitz et al. (2024), salieron mejor paradas las que combinaban terapia con apoyo social y ___.|legal|médico|familiar"
    ],
    tf: [
      "En Hameed et al. (2020) no se demostraron diferencias en la aparición de nueva violencia.|V",
      "Un efecto medio pequeño significa que cada mujer mejora poco.|F|La media mezcla programas, momentos y síntomas diversos. Algunas mejoran mucho y otras, poco.",
      "En países de ingresos bajos y medios, las mujeres con violencia de pareja respondían peor a los tratamientos.|F|Según Keynejad et al. (2020), respondían al menos igual que las demás.",
      "La cifra de Arroyo y la de Micklitz no deben enfrentarse como si midieran lo mismo.|V"
    ],
    q: [
      "Un metaanálisis da para el TEPT una SMD de −0,24 con un intervalo de −0,54 a 0,06. ¿Cómo se lee?|Como un resultado no concluyente|Como una mejoría demostrada|Como un empeoramiento leve|El intervalo incluye el cero. Es el dato de TEPT de Hameed et al. (2020).",
      "Rosario, de 67 años, pregunta: «¿Esto se me va a quitar?». ¿Qué respuesta se ajusta a los datos?|«Muchas mejoran, e iremos mirando si te sirve»|«Con la terapia dejarás de tener síntomas»|«La terapia evitará que vuelva a ocurrir»|Ofrece una expectativa real. No se promete una curación ni que la terapia proteja de nuevas agresiones.",
      "¿Por qué es lógico que no haya pruebas de que la terapia evite por sí sola nuevas agresiones?|Porque la violencia la decide él|Porque los síntomas no mejoran|Porque las sesiones son escasas|La terapia trabaja con ella. La protección depende del plan, de los recursos y de que se actúe sobre quien agrede.",
      "¿Qué explica en parte que Arroyo et al. y Micklitz et al. den cifras tan distintas?|El diseño de los estudios incluidos|El país en que se hicieron los análisis|El tipo de violencia que se estudió|Micklitz se limitó a ensayos aleatorizados. Los estudios reunidos tienen diseños distintos."
    ],
    inc: [
      "Sobre la eficacia de la terapia y la revisión de Hameed et al. (2020)|Está demostrado que evita por sí sola nuevas agresiones|Los ensayos con TEPT diagnosticado son más favorables|El dato de ansiedad procede de cuatro ensayos pequeños|No se ha demostrado que por sí sola reduzca la nueva violencia. Un buen resultado en síntomas no lo prueba."
    ],
    seq: [],
    cls: [
      "Según Hameed et al. (2020), ¿mejoría o sin demostrar?|Mejoría probable o posible: depresión; ansiedad a corto plazo|Sin demostrar: TEPT; nueva violencia"
    ] },
  { t: "Trabajar el trauma",
    tip: "Cuatro programas se han estudiado con mujeres que han sufrido violencia: CTT-BW, CPT, HOPE y un grupo español de ocho sesiones. El 87 % de remisión de la CTT-BW se refiere a quienes completaron el programa. Si el peligro sigue, no se aplaza la ayuda: se cambia el orden, y la exposición en vivo se hace solo a lo que es seguro.",
    v: [
      "CTT-BW=Terapia cognitiva del trauma para mujeres que han sufrido violencia de pareja",
      "CPT=Terapia que revisa los pensamientos atascados sobre lo ocurrido",
      "HOPE=Programa para casas de acogida centrado en la seguridad y el presente",
      "Crespo y Arinero (2010)=Compararon un grupo con exposición y otro con habilidades de comunicación",
      "Kubany et al. (2004)=Estudio con 125 mujeres que ya habían salido de la relación",
      "Iverson et al. (2011a)=Asoció la bajada del TEPT y la depresión con menos riesgo de nueva violencia",
      "Exposición en vivo=Acercamiento gradual a lo evitado, aquí solo a lo que es seguro",
      "Exposición prolongada y EMDR=Eficaces en el TEPT en general, con menos ensayos en esta población"
    ],
    g: [
      "El 87 % de remisión del TEPT con la CTT-BW se refiere a quienes ___ el programa.|completaron|empezaron|abandonaron",
      "HOPE trabaja en el ___, sin pedir un relato detallado.|presente|pasado|futuro",
      "La muestra del ensayo de CPT incluía distintos traumas ___.|interpersonales|laborales|infantiles",
      "En Crespo y Arinero (2010), los grupos con y sin exposición mejoraron de forma ___.|parecida|opuesta|desigual",
      "Si el peligro continúa, la ayuda no se aplaza: se cambia el ___.|orden|diagnóstico|terapeuta"
    ],
    tf: [
      "HOPE puede usarse aunque todavía haya peligro.|V",
      "En Johnson et al. (2020), HOPE superó con claridad a la terapia centrada en el presente.|F|Mejoraron ambas, sin ventaja clara de una sobre la otra.",
      "La CTT-BW se probó con mujeres que seguían conviviendo con su pareja.|F|Kubany et al. (2004) la probaron con mujeres que ya habían salido de la relación.",
      "Hay menos ensayos de EMDR y exposición prolongada centrados solo en mujeres que han sufrido violencia de pareja.|V"
    ],
    q: [
      "Ileana evita el ascensor del trabajo y la calle de su expareja, que la sigue acosando. ¿Qué se hace?|Practicar solo con el ascensor|Practicar con los dos lugares|Practicar solo con la calle|El ascensor es un recordatorio sin peligro. Evitar la calle la protege y se incorpora a su plan de seguridad.",
      "En el ensayo de CPT, al bajar los síntomas bajaba también el riesgo de nueva violencia. ¿Qué se concluye?|Que hay una asociación entre ambos|Que los síntomas causaban la violencia|Que la CPT protege de las agresiones|Es una asociación dentro de un ensayo. No significa que sus síntomas provocaran las agresiones.",
      "¿Qué programa se diseñó para casas de acogida?|HOPE|CTT-BW|CPT|HOPE trabaja la seguridad y el poder personal en el presente, sin relato detallado.",
      "Una mujer sigue en una situación de peligro y pide ayuda por su malestar. ¿Qué se pospone?|Acercarse a lo que es peligroso|Trabajar la culpa y el sueño|Informar sobre el trauma|La regulación, la información, la culpa, el sueño y la resolución de problemas sí pueden trabajarse."
    ],
    inc: [
      "Sobre el trabajo con el trauma|Conviene pedirle que deje de tener miedo a su expareja|La CTT-BW incluye trabajo con la culpa y asertividad|El grupo de Crespo y Arinero mantuvo la mejoría a 12 meses|Nunca se le pide que deje de tener miedo. Si el peligro es real, su miedo la protege."
    ],
    seq: [],
    cls: [
      "¿Se puede trabajar ya o se pospone si el peligro sigue?|Se puede trabajar: seguridad; regulación emocional; culpa; sueño|Se pospone: exposición a lugares donde puede estar él; acercarse a situaciones peligrosas de verdad"
    ] },
  { t: "Ánimo, ansiedad, sueño y rabia",
    tip: "No todo lo que duele es TEPT, y se empieza por lo que más le complica la vida. La activación conductual se adapta a lo que es posible y seguro, y el anclaje es un apoyo, no el tratamiento completo. La rabia puede ser sana porque señala una injusticia. El consumo y la violencia se atienden a la vez.",
    v: [
      "Activación conductual=Recuperar actividades con sentido, adaptadas a lo que es posible y seguro",
      "Anclaje=Llevar la atención a lo que se ve, se oye y se toca ahora",
      "Regulación emocional=Reconocer la emoción, ponerle nombre y elegir qué hacer con ella",
      "Rabia sana=Señal de que algo fue injusto, que necesita una salida sin daño",
      "Terapia para el insomnio=Opción cognitivo-conductual que exige preguntar antes por la vigilancia",
      "Atención simultánea=Forma de tratar el consumo y la violencia, sin exigir antes la abstinencia",
      "Respiración pausada=Inhalar y exhalar más despacio para aliviar un momento difícil",
      "Plan de seguridad específico=Se acuerda ante ideas de suicidio y no es el plan frente al agresor"
    ],
    g: [
      "Si vigila de noche porque él puede aparecer, primero hay que aumentar la ___.|seguridad|relajación|medicación",
      "La rabia puede ser sana porque señala que algo fue ___.|injusto|inevitable|olvidado",
      "El consumo de alcohol y la violencia se atienden ___.|a la vez|por turnos|por separado",
      "La activación conductual intenta romper el círculo de ___ y desánimo.|retirada|vigilancia|rabia",
      "Las ideas de suicidio se preguntan de forma ___.|directa|indirecta|escrita"
    ],
    tf: [
      "No comprobar la puerta por la noche puede ser un mal consejo para una mujer en peligro.|V",
      "La relajación sirve para que deje de reaccionar ante un peligro real.|F|No debe usarse para calmar una alarma que avisa de un peligro real.",
      "Antes de atender la violencia conviene exigirle que deje de beber.|F|Exigirlo la deja sola con los dos problemas. Se tratan a la vez.",
      "La medicación puede valorarse con medicina, sin dar el caso por cerrado con una receta.|V"
    ],
    q: [
      "Carmen siente rabia cada vez que abre una carta del banco, porque él dejó deudas a su nombre. ¿Cómo se trabaja?|Viéndola como información y buscando apoyo legal|Viéndola como un síntoma que conviene eliminar|Animándola a pedirle explicaciones cara a cara|La rabia señala una injusticia. Se le da una salida segura, y enfrentarse a él no es un ejercicio terapéutico.",
      "Una mujer con depresión convive con su pareja, que controla sus salidas. ¿Qué tarea de activación encaja mejor?|Diez minutos de música en casa|Apuntarse a un curso por la tarde|Salir cada noche con sus amigas|La tarea debe ser posible dentro de ese control y no ponerla en riesgo.",
      "Una mujer dice: «Duermo a ratos». ¿Qué conviene preguntar primero?|Si hay algo que vigilar de noche|Si toma café o usa pantallas|Si tenía insomnio de pequeña|Si está despierta para protegerse, primero se revisa la seguridad y después el sueño.",
      "¿Qué lugar ocupan la respiración y el anclaje en el tratamiento?|Son un apoyo para momentos difíciles|Son el tratamiento de elección del TEPT|Son el paso previo a cualquier terapia|Alivian un momento de activación, pero no son el tratamiento completo."
    ],
    inc: [
      "Sobre la rabia|Indica un problema de personalidad|Puede salir hablando o moviéndose|Suele asustar a la propia mujer|La rabia no es un diagnóstico. Puede ser una respuesta sana a una injusticia que necesita una salida segura."
    ],
    seq: [
      "Pasos de la regulación emocional|Reconocer la emoción>Ponerle nombre>Elegir qué hacer con ella"
    ],
    cls: [
      "¿Salida segura para la rabia o no?|Salida segura: hablar; moverse; escribir en un lugar seguro; reclamar derechos con apoyo|No es un ejercicio terapéutico: enfrentarse a él; ir a pedirle explicaciones"
    ] },
  { t: "Individual, en grupo o a distancia",
    tip: "El formato cambia lo que una mujer puede contar, con quién y con qué riesgo. El grupo reduce el aislamiento y la vergüenza, pero no conviene empezarlo en plena crisis ni si compromete su seguridad. En Crespo et al. (2021) no hubo diferencias claras al final entre individual y grupal. A distancia, en cada sesión se comprueba que está sola.",
    v: [
      "Formato individual=Ajusta el ritmo y suele ser la puerta de entrada si hay riesgo o dudas de seguridad",
      "Formato grupal=Ofrece el encuentro con otras mujeres y reduce el aislamiento y la vergüenza",
      "Formato a distancia=Acerca la terapia a quien vive lejos, pero la mete en casa",
      "Palabra clave=Señal pactada que significa «ahora no puedo»",
      "RISE=Intervención modular de una a seis sesiones, adaptada a cada mujer",
      "Iverson et al. (2021)=Ensayo con 60 mujeres que comparó RISE con la atención habitual reforzada",
      "Galovski et al. (2022)=Estudio de un formato intensivo de CPT con una muestra muy pequeña",
      "Confidencialidad del grupo=Lo que se cuenta allí no sale de allí y nadie revela quién acude"
    ],
    g: [
      "En la terapia a distancia se comprueba en ___ que ella está sola y puede hablar.|cada sesión|la primera sesión|cada revisión",
      "RISE logró mayores mejoras en ___ y autoeficacia.|empoderamiento|depresión|violencia",
      "En Crespo et al. (2021) no se sabe cuánto habrían mejorado igualmente, porque faltaba un grupo sin ___.|tratamiento|diagnóstico|abandonos",
      "En plena crisis aguda no conviene empezar por el formato ___.|grupal|individual|presencial",
      "Oír a otras mujeres en el grupo reduce el aislamiento y la ___.|vergüenza|memoria|autonomía"
    ],
    tf: [
      "La terapia a distancia necesita un plan presencial por si falla la privacidad.|V",
      "En Crespo et al. (2021), el formato grupal fue superior al individual al final del estudio.|F|No hubo diferencias claras al final. Al principio el individual fue algo mejor en depresión y ansiedad.",
      "Una intervención de pocas sesiones puede ser valiosa si trabaja un objetivo elegido por ella.|V",
      "RISE redujo la depresión y la violencia más que la atención habitual reforzada.|F|En depresión y violencia mejoraron los dos grupos. Su ventaja fue en empoderamiento y autoeficacia."
    ],
    q: [
      "Noa, de 22 años, es sorda y teme que en el grupo de su asociación alguien se lo cuente a su exnovio. ¿Qué es lo adecuado?|Empezar individual, con intérprete ajena|Empezar en ese grupo, con normas claras|Esperar a que haya grupo en otra ciudad|La elección se apoya en lo que ella prefiere y en lo que es seguro. Más adelante podrá cambiar de formato.",
      "En una videollamada, la mujer dice la palabra clave acordada. ¿Qué significa?|Que en ese momento no puede hablar|Que quiere pasar a un formato grupal|Que da su permiso para grabar la sesión|Se pacta de antemano, junto con lo que hará el profesional al oírla.",
      "En Crespo et al. (2021) mejoraron los dos formatos. ¿Por qué no se sabe cuánto se debe a la terapia?|Faltaba un grupo sin tratamiento|Faltaban medidas de depresión|Faltaba una medida inicial|Sin ese grupo no se sabe cuánto habrían mejorado igualmente. Además, abandonó el 28,3 %.",
      "¿Cómo se valora el resultado de RISE en Iverson et al. (2021)?|Prometedor, pero no definitivo|Concluyente para toda mujer|Desfavorable frente al control|La muestra era pequeña, de 60 mujeres, y formada por veteranas del ejército."
    ],
    inc: [
      "Sobre la elección del formato|El grupo es siempre preferible porque reduce la vergüenza|La videollamada puede meter la sesión donde está él|El individual permite responder mejor a una crisis|Ningún formato es superior por norma. Cuentan lo que ella prefiere, la seguridad y el acceso."
    ],
    seq: [],
    cls: [
      "¿Qué formato lo ofrece?|Individual: ajustar el ritmo; responder a una crisis|Grupal: conocer a otras mujeres; reducir el aislamiento|A distancia: acercar la terapia a quien vive lejos; exige pactar una palabra clave"
    ] }
] },
{ n: 16, t: "Recuperar poder y proyecto", cap: 5, pir: "baja", mods: [
  { t: "Qué es empoderar",
    tip: "Empoderar es recuperar poder para decidir según lo que una quiere, con recursos y apoyos reales. No es ordenarle que sea fuerte ni decidir por ella. La práctica definida por la superviviente parte de sus metas, colabora y mira su situación concreta. Sentirse más capaz no elimina los costes de buscar seguridad.",
    v: [
      "Empoderamiento=Recuperar poder para decidir según las propias metas, con recursos y apoyos reales",
      "Práctica definida por la superviviente=Atención con metas de ella, en colaboración y sensible a su situación",
      "Acompañamiento (advocacy)=Ayuda activa para conseguir recursos, derechos y apoyos",
      "Costes de buscar seguridad=Lo que ella puede perder al protegerse: casa, dinero, vínculos",
      "Cattaneo et al. (2021)=Estudio con 177 personas que midió cambios tras una sola sesión",
      "Sullivan y Bybee (1999)=Estudio de 10 semanas de ayuda a mujeres que salían de una casa de acogida",
      "Rivas et al. (2015)=Revisión Cochrane con 13 ensayos y 2.141 mujeres",
      "Goodman et al. (2016)=Trabajo de referencia sobre la atención con metas de ella y en colaboración"
    ],
    g: [
      "Empoderar es ampliar lo que puede decidir, con recursos y ___ reales.|apoyos|consejos|elogios",
      "En Cattaneo et al. (2021), la escala que no cambió fue la de los ___ de buscar seguridad.|costes|motivos|medios",
      "Sullivan y Bybee ofrecieron acompañamiento durante ___ semanas.|10|24|52",
      "En Rivas et al. (2015), la evidencia del acompañamiento intensivo es de calidad muy ___.|baja|alta|estable",
      "Usada como una orden, la palabra «empodérate» carga la ___ sobre ella.|responsabilidad|protección|terapia"
    ],
    tf: [
      "Si el profesional decide, riñe o impone, repite a pequeña escala lo que se quiere reparar.|V",
      "Empoderar consiste en convencerla de que es fuerte y puede con todo.|F|Así la responsabilidad vuelve a caer sobre ella. Empoderar añade opciones y apoyos reales.",
      "En Sullivan y Bybee (1999), el grupo con acompañamiento sufrió menos violencia en los dos años siguientes.|V",
      "La revisión de Rivas et al. (2015) confirma que el acompañamiento breve reduce el maltrato físico.|F|En el análisis conjunto, el breve no lo redujo. El intensivo puede hacerlo, con evidencia de calidad muy baja."
    ],
    q: [
      "Amina quiere homologar su título de auxiliar de enfermería, pero su tutora prefiere un curso de hostelería. ¿Qué es empoderar aquí?|Informarla de los plazos y apoyar su meta|Apuntarla al curso con mejor salida laboral|Animarla a resolver sola la homologación|Las metas son suyas. Se informa con claridad, se reparten tareas y se quitan obstáculos.",
      "Tras una sesión, una mujer se siente más capaz, pero teme perder la casa si se protege. ¿Qué hallazgo ilustra?|Que los costes de la seguridad siguen ahí|Que una sola sesión no produce cambios|Que el empoderamiento fue solo aparente|En Cattaneo et al. (2021) mejoraron dos de las tres escalas, no la de los costes de buscar seguridad.",
      "¿Qué rasgos tiene la práctica definida por la superviviente?|Metas de ella, colaboración y contexto|Metas del equipo, protocolo y control|Metas del juzgado, informe y plazos|La ayuda parte de lo que ella quiere, se hace en colaboración y tiene en cuenta su situación concreta.",
      "¿Qué resume mejor los datos sobre el acompañamiento?|Son prometedores, pero dispares|Son concluyentes y favorables|Son escasos y desfavorables|El estudio de Sullivan y Bybee (1999) fue favorable, y la revisión de Rivas et al. (2015) es más prudente."
    ],
    inc: [
      "Sobre los gestos que empoderan|Tomar las decisiones difíciles hasta que se recupere|Hacer una llamada a su lado si hoy no puede sola|Dar información completa, con ventajas y riesgos|Decidir por ella no es empoderar. Se informa, se da tiempo y se apoya lo que elige."
    ],
    seq: [],
    cls: [
      "¿Es empoderar o no?|Empoderar: ampliar opciones reales; apoyar sus metas; reconocer lo que ya hizo para protegerse|No es empoderar: ordenarle que sea fuerte; decidir por ella; dar un catálogo de recursos sin plaza"
    ] },
  { t: "Autoestima, límites y nuevas relaciones",
    tip: "La autoestima no se reconstruye con elogios, sino al usar de nuevo el propio criterio. La asertividad sirve donde es seguro y no se ensaya para usarla frente a un agresor peligroso. En una relación nueva importan el patrón, el ritmo y los hechos. Ella eligió a una persona, no la violencia, y no hay obligación de tener pareja.",
    v: [
      "Autoestima=Se recupera al volver a usar el propio criterio, no con elogios",
      "Asertividad=Decir lo que una piensa, pide o rechaza con respeto",
      "Asertividad con seguridad=Expresar límites donde es seguro, no frente a un agresor peligroso",
      "Resolver problemas=Técnica sencilla que devuelve la experiencia de decidir",
      "Señales en otra relación=Cómo reacciona la otra persona ante un «no» o un plan sin ella",
      "Ritmo=Ir despacio y conservar amistades, dinero y tiempo",
      "Confianza=Se da poco a poco, a la vista de los hechos",
      "Habitar el cuerpo=Volver a descansar, moverse o recibir un abrazo, sin plazos"
    ],
    g: [
      "La autoestima no se reconstruye con ___.|elogios|decisiones|hechos",
      "Una señal aislada no demuestra nada: importa el ___.|patrón|momento|carácter",
      "Si tuvo que callar ante él, no le faltaba asertividad: estaba midiendo el ___.|peligro|cariño|tiempo",
      "En una relación nueva, la confianza se da poco a poco, a la vista de los ___.|hechos|halagos|planes",
      "En la resolución de problemas, ___ forma parte del ejercicio.|equivocarse|apresurarse|obedecer"
    ],
    tf: [
      "Rehacer la vida no significa necesariamente rehacerla con una pareja.|V",
      "Practicar un «no» firme ante un agresor peligroso aumenta la seguridad de ella.|F|Con él, un «no» puede aumentar el riesgo. Se trabaja el plan de seguridad, los recursos y la abogada.",
      "Una sola señal de alerta demuestra que una nueva pareja será violenta.|F|Una señal aislada no demuestra nada. Importa el patrón.",
      "El deseo sexual puede volver pronto, tarde o de otra manera, sin un plazo correcto.|V"
    ],
    q: [
      "Una mujer recibe amenazas de su expareja y pide aprender a plantarle cara. ¿Qué es lo más prudente?|Trabajar la seguridad y los recursos|Ensayar respuestas firmes en consulta|Proponer una sesión conjunta con él|Frente a un agresor peligroso, la firmeza puede aumentar el riesgo. Las sesiones conjuntas están contraindicadas.",
      "Pilar, de 58 años, ha conocido a un hombre y se pregunta: «¿Y si no me entero otra vez?». ¿Qué hace la psicóloga?|Preguntar cómo reaccionó él a un cambio de planes|Decirle si ese hombre le conviene o no le conviene|Aconsejarle que espere un tiempo antes de quedar|No decide por ella. Le ayuda a mirar los hechos y a descubrir que tiene criterio.",
      "¿En qué situación tiene sentido practicar la asertividad?|Una compañera le carga tareas|Su expareja la presiona por mensajes|Su expareja la espera en la calle|Con una compañera es seguro. Si él amenaza o presiona, se trabajan la seguridad, los recursos y la abogada.",
      "«Temo volver a elegir mal.» ¿Qué matiz conviene introducir?|Que eligió a una persona, no la violencia|Que ahora elegirá mejor si se esfuerza|Que es preferible no volver a tener pareja|La frase esconde culpa. La violencia a menudo aparece poco a poco."
    ],
    inc: [
      "Sobre la autoestima y los límites|Los elogios bastan para reconstruir la autoestima|Las decisiones pequeñas ayudan a recuperar el criterio|Conviene revisar los insultos que llegó a interiorizar|Se recupera al usar de nuevo el propio criterio y a partir de los hechos, no con elogios."
    ],
    seq: [
      "Resolver problemas paso a paso|Definir el problema>Pensar varias opciones>Valorar los costes>Probar una>Revisar"
    ],
    cls: [
      "¿Practicar la asertividad o trabajar la seguridad?|Practicar la asertividad: una compañera carga tareas; una amiga pide demasiado; un jefe cambia el horario|Trabajar la seguridad: él amenaza; él la presiona"
    ] },
  { t: "Trabajo, casa, red e hijos",
    tip: "Las condiciones materiales forman parte de la recuperación, y el orden lo marca ella. Dinero y empleo, casa, red e hijos sostienen una vida propia. Con los hijos ayudan las rutinas y una explicación con palabras de su edad, sin cargarles con detalles. La psicóloga prepara para el proceso judicial, no el testimonio. Las normas cambian y hay que comprobar lo vigente.",
    v: [
      "Cuatro áreas=Dinero y empleo, casa, red e hijos",
      "Vivienda primero=Modelo que ofrece un techo estable y ayuda económica flexible",
      "Sullivan et al. (2023)=Siguió dos años a supervivientes sin vivienda estable en Estados Unidos",
      "Artículo 21=Derechos laborales que reconoce la Ley Orgánica 1/2004",
      "Rutinas previsibles=Primer paso para recuperar el vínculo con los hijos",
      "Preparar para el proceso=Hablar de cómo es la sala, quién la acompaña y qué hará después",
      "Artículo 156=Norma del Código Civil sobre el consentimiento para la atención de los hijos",
      "Artículo 94=Norma del Código Civil sobre las visitas"
    ],
    g: [
      "Para rehacer la red se puede empezar por ___ y un mensaje corto.|una persona|un grupo|una denuncia",
      "A los hijos se les habla de lo ocurrido con palabras de su ___.|edad|madre|escuela",
      "Según el artículo 21 de la Ley Orgánica 1/2004, la trabajadora puede suspender el contrato con ___ de puesto.|reserva|cambio|pérdida",
      "Una absolución puede deberse a falta de ___.|pruebas|verdad|daño",
      "El estudio de vivienda primero de Sullivan et al. (2023) no fue ___.|aleatorizado|favorable|comparativo"
    ],
    tf: [
      "El resultado de un juicio no mide la verdad de lo vivido ni el valor de ella.|V",
      "Con los hijos conviene contar todos los detalles para que entiendan la decisión.|F|Se habla con palabras de su edad, sin cargarles con detalles ni con decisiones.",
      "La vivienda y el dinero son trámites ajenos a la recuperación psicológica.|F|Las condiciones materiales forman parte de la recuperación. Un techo estable ayuda.",
      "Con 16 años o más, el propio hijo consiente su atención psicológica (comprobado el 1 de enero de 2027).|V"
    ],
    q: [
      "Lucía, ganadera, quiere que primero duerma su hijo pequeño y después abrir una cuenta. El equipo prefería la autoestima. ¿Qué se hace?|Seguir el orden que marca ella|Seguir el orden que fijó el equipo|Esperar a que acepte hablar de sí|El orden lo marca ella. El plan funciona porque es suyo, y ya habrá tiempo de hablar de sí misma.",
      "Antes de un juicio, ¿qué puede hacer la psicóloga clínica?|Explicarle cómo es la sala|Ensayar con ella las respuestas|Sugerirle qué detalles contar|Prepara a la mujer para el proceso, no el testimonio. No ensaya respuestas ni sugiere contenidos.",
      "Una madre no sabe qué decir a su hija sobre lo que pasaba en casa. ¿Qué frase es adecuada?|«No estaba bien y no fue culpa tuya»|«Cuando seas mayor ya lo entenderás»|«Tú decides si quieres seguir viéndole»|Se nombra lo ocurrido y se le quita la culpa, sin cargarla con detalles ni con decisiones.",
      "Una mujer pregunta si le corresponde una prestación concreta. ¿Qué es lo más prudente?|Comprobar con ella lo que está vigente|Confirmarle la ayuda que recibió otra|Aconsejarle que espere a la sentencia|Las condiciones de las ayudas cambian. Las dudas legales se consultan con una abogada o en el 016."
    ],
    inc: [
      "Sobre la casa, la red y los hijos|La terapia puede compensar no tener dónde dormir|Volver a llamar a su gente puede darle vergüenza|Los grupos y las asociaciones suman apoyos nuevos|Ninguna técnica compensa no tener dónde dormir. Las condiciones materiales son parte de la recuperación."
    ],
    seq: [],
    cls: [
      "Antes del juicio, ¿corresponde a la psicóloga clínica?|Sí: explicar cómo es una sala; ver quién la acompañará; practicar cómo calmarse en la espera|No: ensayar respuestas; sugerir contenidos de la declaración"
    ] },
  { t: "Cerrar bien y cuidarse",
    tip: "El cierre se anuncia, se prepara y se decide entre las dos partes, con un plan para los momentos difíciles y la puerta abierta. El crecimiento postraumático se reconoce si ella lo nombra, pero no se exige, y perdonar no es obligatorio. Quien acompaña también se afecta: la supervisión de calidad y el poder compartido se asocian a menos desgaste.",
    v: [
      "Prevención de recaídas=Plan para momentos difíciles: señales, ayudas y personas de contacto",
      "Crecimiento postraumático=Cambio positivo percibido tras una experiencia dura, que no es exigible",
      "Perdón=Decisión íntima que no es una meta clínica",
      "Estrés traumático secundario=Malestar de quien atiende a personas que han vivido un trauma",
      "Slattery y Goodman (2009)=Estudio con 148 profesionales que atendían a mujeres que habían sufrido violencia",
      "Elderton et al. (2017)=Revisión de 16 estudios sobre cambios positivos tras violencia interpersonal",
      "Poder compartido=Rasgo del equipo asociado a menos estrés secundario",
      "Programas para agresores=Intervención aparte, con otro profesional, de efectos pequeños"
    ],
    g: [
      "El crecimiento postraumático se reconoce si ella lo nombra, pero no se le ___.|exige|explica|permite",
      "Según Elderton et al. (2017), de media en torno al ___ refería algún cambio positivo.|71 %|87 %|27 %",
      "Menos estrés secundario se asoció a una supervisión de calidad y al poder ___ en el equipo.|compartido|individual|jerárquico",
      "Que él acuda a un programa no garantiza la ___ de ella.|seguridad|opinión|asistencia",
      "Volver a pedir ayuda después del cierre no es ___.|fracasar|avanzar|decidir"
    ],
    tf: [
      "Una mujer puede recuperarse sin perdonar y sin haber cerrado del todo el enfado.|V",
      "Si él entra en un programa para agresores, se puede relajar el plan de seguridad.|F|Los efectos de esos programas son pequeños y no garantizan la seguridad de ella.",
      "Las ganas de rescatarla o la irritación cuando vuelve con él son señales de desgaste profesional.|V",
      "Cuidarse del estrés traumático secundario es tarea de cada profesional, no de la organización.|F|No es solo cosa de cada cual: hacen falta supervisión, carga razonable, equipo, formación y límites de horario."
    ],
    q: [
      "Irene, psicóloga, nota que quiere llamar cada noche a una paciente para comprobar que está bien. ¿Qué es lo adecuado?|Llevarlo a supervisión con el equipo|Llamarla hasta que pase el juicio|Derivarla para no implicarse más|Las ganas de rescatar son una señal de desgaste. El equipo ayuda a distinguir entre cuidar y vigilar.",
      "¿Qué incluye un plan de prevención de recaídas?|Momentos, señales, ayudas y contactos|Diagnóstico, pronóstico y medicación|Denuncia, juicio y orden de protección|Prevé fechas difíciles, qué nota primero, qué le ayuda y a quién llamará.",
      "Al terminar la terapia, una mujer dice que no ha perdonado a su expareja. ¿Qué implica para el alta?|Nada, porque perdonar no es un requisito|Conviene aplazarla hasta que lo perdone|Indica que el trauma sigue sin tratarse|El perdón es una decisión íntima, no una meta clínica ni una prueba de salud.",
      "¿Qué límite tienen los estudios sobre crecimiento postraumático?|Predominan los transversales|Excluyen la violencia interpersonal|Miden solo a profesionales|En la revisión de Elderton et al. (2017), las medidas eran además dispares y se basan en lo que declara cada persona."
    ],
    inc: [
      "Sobre el cierre de la terapia|La terapeuta fija la fecha y la comunica el último día|Lo conseguido se repasa con hechos y conviene que lo diga ella|Se pactan citas de seguimiento y un modo seguro de contactar|El cierre se anuncia, se prepara y se decide entre las dos partes. No puede llegar por sorpresa."
    ],
    seq: [],
    cls: [
      "¿Desgaste de quien acompaña o factor que protege?|Señal de desgaste: cinismo; ganas de rescatarla; impotencia|Factor que protege: supervisión de calidad; poder compartido; carga razonable"
    ] }
] }
);

SP.register(window.COURSE);
})({});
