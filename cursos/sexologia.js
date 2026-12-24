(function(window){
// SAIMAP Psicología · Sexualidad y Sexología Clínica
// Contenido alineado con el temario SAIMAP «Sexualidad y Sexología Clínica» (v1.0, diciembre de 2026).
// Solo educativo: no es consejo médico, no sirve para diagnosticar ni capacita para hacer terapia sexual.
window.COURSE = {
  id: "sexologia",
  title: "Sexualidad y Sexología Clínica",
  short: "Sexología",
  area: "Psicopatología, clínica y salud",
  rutas: { grado: { curso: 4 }, pir: { bloque: "Clínica, salud e intervención" } },
  temario: "Sexualidad-y-Sexologia-Clinica_SAIMAP.pdf",
  capitulos: [
    { n: 1, t: "Entender la sexualidad: ciencia, diversidad y derechos", from: 1, to: 3 },
    { n: 2, t: "Cuerpo y deseo: cómo funciona la respuesta sexual", from: 4, to: 7 },
    { n: 3, t: "Lo que ayuda y lo que estorba: mente, pareja y salud", from: 8, to: 9 },
    { n: 4, t: "Cuando el sexo hace sufrir: evaluar y comprender", from: 10, to: 13 },
    { n: 5, t: "La ayuda profesional: terapia sexual basada en pruebas", from: 14, to: 14 },
    { n: 6, t: "Cuidarse: anticoncepción e infecciones", from: 15, to: 16 }
  ],
  units: []
};

// SAIMAP Psicología · Sexología · Unidades 01–04
window.COURSE.units.push(
{ n: 1, t: "Sexualidad: qué abarca y cómo se estudia", cap: 1, pir: "media", mods: [
  { t: "Sexo, género, orientación y conducta",
    tip: "Sexo, género, identidad, expresión, orientación y conducta son capas distintas, y ninguna permite deducir las demás. La identidad habla de uno mismo y la orientación, de quién atrae. La sexualidad cumple funciones reproductiva, erótica y de vínculo, que pueden coincidir o darse por separado. Reducirla a la reproducción o al coito deja fuera a muchas personas.",
    v: [
      "Sexo=Características biológicas, como cromosomas, gónadas, hormonas y genitales",
      "Género=Papeles, normas y significados que una sociedad asocia a mujeres y hombres",
      "Identidad de género=Vivencia interna que responde a la pregunta «¿quién soy?»",
      "Expresión de género=Forma de mostrarse mediante la ropa, los gestos, la voz o el nombre",
      "Orientación sexual=Hacia quién se siente atracción, si se siente",
      "Conducta sexual=Lo que la persona hace, a solas o con otras",
      "Función erótica=Obtener y compartir placer",
      "Función de vínculo=Expresar afecto, crear intimidad y comunicarse"
    ],
    g: [
      "La pregunta «¿quién me atrae?» corresponde a la ___.|orientación|identidad|expresión",
      "La ropa, los gestos y la voz forman parte de la ___ de género.|expresión|identidad|asignación",
      "La función ___ es la menos frecuente en la práctica diaria.|reproductiva|erótica|de vínculo",
      "Las normas que una sociedad asocia a cada sexo definen el ___.|género|deseo|erotismo",
      "El concepto más amplio, que abarca a los demás, es el de ___.|sexualidad|identidad|orientación"
    ],
    tf: [
      "Una persona que no tiene relaciones también tiene sexualidad.|V",
      "Una mujer trans puede ser lesbiana, heterosexual, bisexual o asexual.|V",
      "La orientación sexual de una persona se deduce de las relaciones que ha tenido.|F|La conducta no indica por sí sola la orientación ni cómo se define la persona.",
      "La función reproductiva es la única que da sentido al resto de la sexualidad.|F|También hay funciones erótica y de vínculo, y las tres pueden darse por separado."
    ],
    q: [
      "Lucía, de 34 años, viste de forma que su entorno llama «masculina» y se identifica como mujer. ¿Qué se sabe de su orientación?|Nada, hay que preguntárselo|Que le atraen las mujeres|Que le atraen ambos sexos|La ropa informa de la expresión de género. La orientación es otra capa y no se deduce de ella.",
      "En España, más personas han tenido alguna relación con alguien de su sexo que las que se definen como homosexuales o bisexuales. ¿Qué ilustra este dato?|Conducta e identidad no siempre coinciden|La orientación cambia siempre con la edad|Las encuestas confunden sexo con género|Lo que alguien ha hecho no dice por sí solo cómo se define (CIS, 2025).",
      "¿Qué distingue la identidad de género de la orientación sexual?|Una habla de uno mismo y otra, de quién atrae|Una es biológica y la otra, puramente social|Una se ve en la ropa y otra, en la conducta|La identidad responde a «¿quién soy?» y la orientación, a «¿quién me atrae?».",
      "¿Qué error comete quien sostiene que sin penetración no hay sexo?|Reducir la sexualidad al coito|Confundir sexo y orientación|Negar la función reproductiva|La penetración es una práctica entre otras, no la medida de lo que cuenta como sexo."
    ],
    inc: [
      "Sobre las capas de la sexualidad|Conocer la expresión permite deducir la identidad|El sexo incluye cromosomas, gónadas y genitales|La conducta puede ser a solas o con otras personas|Ninguna capa permite deducir las demás. La forma de vestir no informa de la identidad."
    ],
    seq: [],
    cls: [
      "Capa de la sexualidad|Identidad de género: ser mujer; ser una persona no binaria|Orientación sexual: ser bisexual; ser lesbiana|Expresión de género: la ropa; los gestos"
    ] },
  { t: "Del pecado a la ciencia: breve historia",
    tip: "En el siglo XIX, lo que era pecado pasó a menudo a llamarse enfermedad, como muestra Krafft-Ebing. Kinsey describió la conducta real con miles de entrevistas, pero sin muestra probabilística. Masters y Johnson llevaron la respuesta sexual al laboratorio y Kaplan añadió el deseo como fase. La homosexualidad dejó de ser un trastorno para la APA en 1973 y para la OMS en 1990.",
    v: [
      "Krafft-Ebing=Autor de «Psychopathia sexualis», que vio patología en lo ajeno a la reproducción",
      "Havelock Ellis=Describió variaciones donde otros veían degeneración",
      "Magnus Hirschfeld=Fundador del Instituto de Ciencia Sexual de Berlín",
      "Alfred Kinsey=Publicó dos informes sobre conducta sexual basados en miles de entrevistas",
      "John Money=Distinguió en 1955 el papel de género del sexo biológico",
      "Masters y Johnson=Observaron la respuesta sexual en el laboratorio y crearon una terapia breve",
      "Helen Kaplan=Combinó técnicas sexuales con ideas psicodinámicas y añadió el deseo como fase",
      "Rosemary Basson=Propuso un modelo circular de la respuesta sexual"
    ],
    g: [
      "La APA retiró la homosexualidad de su lista de trastornos en ___.|1973|1990|1953",
      "La fase de deseo la añadió ___.|Kaplan|Masters|Kinsey",
      "La muestra de los informes de Kinsey no era ___.|probabilística|numerosa|voluntaria",
      "Los nazis saquearon en 1933 el instituto de ___.|Hirschfeld|Freud|Krafft-Ebing",
      "La OMS dejó de considerar trastorno la homosexualidad con la ___.|CIE-10|CIE-9|CIE-11"
    ],
    tf: [
      "Al pasar del criterio religioso al médico, el juicio sobre la conducta sexual no siempre cambió.|V",
      "El programa de terapia sexual breve de Masters y Johnson se publicó antes que sus estudios de laboratorio.|F|Los estudios de laboratorio se publicaron en 1966 y el programa de terapia, en 1970.",
      "Kinsey entrevistó solo a varones.|F|Publicó un informe sobre los hombres en 1948 y otro sobre las mujeres en 1953.",
      "El caso de David Reimer se cita hoy como ejemplo de daño.|V"
    ],
    q: [
      "Un artículo aplica los porcentajes de Kinsey a toda la población de su época. ¿Qué objeción es correcta?|La muestra no se eligió al azar|Se hicieron muy pocas entrevistas|No se preguntó por la conducta|Hubo miles de entrevistas, pero la muestra no era probabilística y no permite extrapolar.",
      "¿Qué cambió cuando la homosexualidad dejó de clasificarse como trastorno?|El criterio para llamar trastorno a algo|La conducta de las personas homosexuales|La frecuencia de la homosexualidad|Las personas no habían cambiado. Que algo sea poco frecuente o mal visto no lo convierte en un problema de salud.",
      "¿Cómo se valora hoy la teoría de las fases del desarrollo sexual de Freud?|Carece de apoyo empírico sólido|Está confirmada en laboratorio|Se abandonó sin dejar influencia|No tiene apoyo empírico sólido, aunque la obra de Freud ayudó a que se hablara del tema.",
      "¿Quién entendió la respuesta sexual como tumescencia y detumescencia?|Havelock Ellis|Helen Kaplan|Magnus Hirschfeld|Ellis la concibió como una acumulación de tensión seguida de su descarga."
    ],
    inc: [
      "Sobre la historia de la sexología|Masters y Johnson añadieron el deseo como fase|Krafft-Ebing publicó su obra principal en 1886|Kinsey mostró cuánto variaba la conducta real|El deseo como fase es de Kaplan. Atribuírselo a Masters y Johnson es un error habitual."
    ],
    seq: [
      "Momentos clave de la sexología|«Psychopathia sexualis» de Krafft-Ebing>Instituto de Hirschfeld en Berlín>Primer informe de Kinsey>Laboratorio de Masters y Johnson>Modelo circular de Basson"
    ],
    cls: [
      "Autor y aportación|Kinsey: miles de entrevistas; informes de 1948 y 1953|Masters y Johnson: observación en laboratorio; primera terapia sexual breve|Kaplan: el deseo como fase; ideas psicodinámicas"
    ] },
  { t: "Erotofilia y erotofobia",
    tip: "La erotofilia-erotofobia es una disposición aprendida a responder a lo sexual con emociones y valoraciones que van de lo positivo a lo negativo. Es un continuo de actitud, no dos tipos de personas, y no indica cuánta actividad hay ni es un diagnóstico. Quien vive el sexo con mucha culpa tiende a planificar menos la anticoncepción y a preguntar menos, lo que puede aumentar el riesgo.",
    v: [
      "Erotofilia=Polo en el que lo sexual despierta interés, curiosidad o agrado",
      "Erotofobia=Polo en el que lo sexual despierta culpa, asco, vergüenza o miedo",
      "Fisher, Byrne y White=Autores que pusieron nombre a esta dimensión de actitud",
      "Sexual Opinion Survey=Cuestionario que mide el grado de acuerdo con opiniones sobre temas sexuales",
      "Continuo=Forma de la dimensión, con la mayoría de las personas en puntos intermedios",
      "Promiscuidad=Palabra moral, no término técnico, que conviene evitar",
      "Pregunta neutra=Recurso del profesional que facilita más que un reproche",
      "Culpa y falta de información=Lo que se asocia con más dificultades, en familias creyentes o no"
    ],
    g: [
      "La erotofilia-erotofobia es una disposición ___.|aprendida|innata|patológica",
      "El Sexual Opinion Survey evalúa ___ ante lo sexual.|actitudes|conductas|disfunciones",
      "Quien se sitúa hacia la erotofobia tiende a ___ lo sexual.|evitar|buscar|idealizar",
      "Quien vive el sexo con mucha culpa tiende a planificar ___ la anticoncepción.|menos|mejor|antes",
      "Antes de proponer cambios de conducta, el terapeuta debe explorar las ___.|actitudes|fantasías|hormonas"
    ],
    tf: [
      "Una persona erotofílica puede tener poca o ninguna actividad sexual.|V",
      "La erotofobia es un diagnóstico que requiere tratamiento.|F|Es una descripción de la actitud. Ayuda a entender por qué cuesta pedir ayuda o hablar de sexo.",
      "El objetivo de la terapia es que toda persona llegue al polo erotofílico.|F|Se busca que cada persona decida con información, sin una culpa que le haga sufrir y según sus valores.",
      "La posición de una persona en esta dimensión puede variar con la experiencia.|V"
    ],
    q: [
      "Andrés, de 26 años, lleva semanas con escozor al orinar tras una relación sin protección y no consulta por vergüenza. ¿Qué le facilitaría más pedir ayuda?|Una pregunta neutra del profesional|Una advertencia seria sobre su descuido|Una charla sobre el riesgo de contagio|No le falta inteligencia ni acceso. Le falta poder hablar de sexo sin sentirse juzgado.",
      "¿Por qué una actitud muy negativa hacia el sexo puede aumentar el riesgo?|Cuesta admitir que habrá relaciones|Aumenta el número de parejas sexuales|Reduce la eficacia del preservativo|Comprar preservativos o pedir cita exige admitir ante uno mismo que se van a tener relaciones.",
      "Irene disfruta hablando de sexo y rechaza varias prácticas que no le apetecen. ¿Cómo se interpreta?|Es compatible con la erotofilia|Indica una erotofobia encubierta|Revela una actitud contradictoria|Se puede vivir el sexo de forma positiva y poner límites a prácticas o propuestas.",
      "¿Qué relación tiene la religión con la erotofobia?|Pesan más la culpa y la desinformación|Toda familia creyente la transmite|Solo aparece en familias creyentes|La culpa y la falta de información pueden darse en familias creyentes y no creyentes."
    ],
    inc: [
      "Sobre la erotofilia|Equivale a tener una buena salud sexual|Es una actitud y no una medida de actividad|Permite rechazar prácticas o propuestas|La actitud positiva ayuda, pero la salud sexual depende también de la seguridad, el respeto y el contexto."
    ],
    seq: [],
    cls: [
      "Polo de la dimensión|Erotofilia: interés; curiosidad; agrado|Erotofobia: culpa; asco; vergüenza"
    ] },
  { t: "Cómo se investiga el sexo",
    tip: "Ningún método basta por sí solo: la encuesta depende de la sinceridad y la memoria, y el laboratorio es una situación artificial. Hay que buscar tres sesgos, quién participa, qué se atreve a decir y qué recuerda. Una muestra probabilística vale más que una muy grande de voluntarios. Asociación no es causa, y la respuesta genital no indica lo que la persona siente, quiere o consiente.",
    v: [
      "Encuesta=Método que reúne datos de muchas personas y permite estimar frecuencias",
      "Diario=Registro cercano al momento que reduce el olvido",
      "Pletismografía peneana=Técnica que registra los cambios de tamaño del pene",
      "Fotopletismografía vaginal=Técnica que estima con luz los cambios de riego sanguíneo",
      "Termografía=Técnica que mide la temperatura de la zona genital",
      "Deseabilidad social=Tendencia a dar la respuesta que queda bien",
      "Muestra probabilística=Cada persona tiene una probabilidad conocida de ser elegida",
      "Natsal=Encuesta sexual de referencia en el Reino Unido"
    ],
    g: [
      "La principal limitación de la ___ es que depende de la sinceridad y de la memoria.|encuesta|termografía|neuroimagen",
      "La fotopletismografía vaginal mide cambios de ___.|riego sanguíneo|tono muscular|temperatura",
      "Para hablar de una población hace falta una muestra ___.|probabilística|voluntaria|gigantesca",
      "En neuroimagen, ver una zona activada no permite afirmar que haya ___.|deseo|estímulos|actividad",
      "Al corregir el sesgo de respuesta, la diferencia de impulso sexual entre sexos ___.|se redujo|desapareció|aumentó"
    ],
    tf: [
      "El diario reduce el olvido, pero puede cambiar la conducta que registra.|V",
      "Una encuesta web con 50.000 voluntarios es más fiable que otra con 5.000 personas elegidas al azar.|F|Importa más cómo se elige la muestra que su tamaño. La de voluntarios puede engañar más.",
      "La respuesta genital medida en el laboratorio indica si la persona desea la relación.|F|Mide la respuesta del cuerpo, no lo que la persona siente, quiere o consiente.",
      "La deseabilidad social no presiona igual a hombres y mujeres.|V"
    ],
    q: [
      "Un estudio halla que las parejas que hablan más de sexo están más satisfechas. ¿Qué puede concluirse?|Que ambas cosas están asociadas|Que hablar produce satisfacción|Que la satisfacción hace hablar|Puede influir una en la otra, en cualquier sentido, o depender ambas de una tercera.",
      "Una investigadora halla que el resumen y la tabla de una encuesta oficial dan cifras distintas para el mismo dato. ¿Qué debe hacer?|Señalar la discrepancia|Usar la cifra del texto|Calcular la media de ambas|Una de las dos cifras es una errata. Lo correcto es señalarlo y no elegir la que más convenga.",
      "¿Qué halló el metaanálisis de Frankenbach et al. (2022) sobre el impulso sexual?|Una diferencia menor al corregir el sesgo|Una igualdad completa entre ambos sexos|Una media mayor en las mujeres|La g pasó de 0,69 a 0,54. La diferencia no desaparece, y las distribuciones se solapan mucho.",
      "Quienes aceptan participar en un estudio sobre sexo pueden ser distintos de quienes lo rechazan. ¿A qué sesgo se refiere?|Al de participación|Al de memoria|Al de deseabilidad|Es el primero de los tres sesgos que hay que buscar: quién acepta participar."
    ],
    inc: [
      "Sobre los métodos de investigación sexual|El laboratorio reproduce bien la vida cotidiana|La neuroimagen suele usar muestras pequeñas|La encuesta permite estimar frecuencias|El laboratorio es una situación artificial, con participantes poco habituales."
    ],
    seq: [],
    cls: [
      "Tipo de medida|Respuesta del cuerpo: pletismografía; termografía|Lo que cuenta la persona: encuesta; diario"
    ] }
] },
{ n: 2, t: "Diversidad sexual: cuerpos, identidades y deseos", cap: 1, pir: "media", mods: [
  { t: "Cuerpos: sexo e intersexualidad",
    tip: "El sexo tiene cinco niveles: cromosómico, gonadal, hormonal, genital interno y genital externo. En la intersexualidad no coinciden del modo habitual. Su frecuencia depende de la definición, un 1,7 % con la amplia y un 0,018 % con la estricta de Sax. Hoy se tiende a aplazar las cirugías no urgentes, y la Ley 4/2023 prohíbe la modificación genital en menores de 12 años salvo indicación médica.",
    v: [
      "Sexo cromosómico=Nivel que por lo general es 46,XX o 46,XY",
      "Sexo gonadal=Nivel que se refiere a tener ovarios o testículos",
      "Intersexualidad=Variaciones en que los niveles del sexo no coinciden del modo habitual",
      "Insensibilidad a los andrógenos=Condición 46,XY en la que el cuerpo no responde a esas hormonas",
      "Hiperplasia suprarrenal congénita=Condición 46,XX con exceso de andrógenos antes de nacer",
      "Síndrome de Turner=Condición 45,X con ovarios poco desarrollados",
      "Síndrome de Klinefelter=Condición 47,XXY con testículos pequeños",
      "Hermafrodita=Palabra de textos antiguos, inexacta y considerada ofensiva"
    ],
    g: [
      "El cariotipo 47,XXY corresponde al síndrome de ___.|Klinefelter|Turner|Fausto-Sterling",
      "En el síndrome de ___ falta un cromosoma sexual.|Turner|Klinefelter|Sax",
      "La definición ___ de intersexualidad da una frecuencia del 1,7 %.|amplia|estricta|legal",
      "La hiperplasia suprarrenal congénita viriliza en distinto grado los genitales ___.|externos|internos|gonadales",
      "Útero y trompas pertenecen al nivel genital ___.|interno|externo|gonadal"
    ],
    tf: [
      "En la forma completa de la insensibilidad a los andrógenos, el aspecto es femenino con cariotipo 46,XY.|V",
      "La intersexualidad es una condición única con distintos grados.|F|Es un grupo muy variado de condiciones, con cariotipos y rasgos diferentes.",
      "La cifra estricta de Sax demuestra que la definición amplia es un error.|F|Ninguna de las dos es un error: cuentan cosas distintas.",
      "Ser intersexual no determina la identidad de género ni la orientación.|V"
    ],
    q: [
      "Marta, de 29 años, supo a los 17 que tenía insensibilidad completa a los andrógenos porque no le venía la regla. ¿Qué cariotipo le corresponde?|46,XY|46,XX|45,X|El cariotipo es 46,XY, pero el cuerpo no responde a los andrógenos y el aspecto es femenino.",
      "¿A qué casos limita Sax (2002) la definición estricta de intersexualidad?|Cromosomas discordantes o genitales inclasificables|Cualquier cromosoma sexual de más o de menos|Toda variación hormonal, aun sin síntomas|Incluye cromosomas que no concuerdan con el aspecto o genitales que no pueden clasificarse.",
      "¿Cuál es la tendencia actual ante los genitales atípicos de un bebé?|Aplazar las cirugías no urgentes|Operar en las primeras semanas|Ocultar el hallazgo a la familia|Se espera a que la persona pueda participar, porque la cirugía puede afectar a la sensibilidad y la función.",
      "Según la Ley 4/2023, ¿cuándo cabe la modificación genital en menores de 12 años?|Si la salud lo exige|Si la familia lo pide|Si el menor lo acepta|Está prohibida salvo que una indicación médica la exija para proteger la salud."
    ],
    inc: [
      "Sobre la atención psicológica en la intersexualidad|Conviene callar el diagnóstico para evitar daño|Se acompaña a la familia sin urgencias artificiales|Se informa de forma gradual según la edad|El secreto y la vergüenza tienen efectos propios, que la psicología ayuda a atender."
    ],
    seq: [],
    cls: [
      "Cariotipo de la condición|46,XY: insensibilidad a los andrógenos|46,XX: hiperplasia suprarrenal congénita|Número de cromosomas distinto: síndrome de Turner; síndrome de Klinefelter"
    ] },
  { t: "Identidad de género",
    tip: "La disforia de género del DSM-5-TR se centra en el malestar clínico o el deterioro y pide al menos seis meses. La incongruencia de género de la CIE-11 no exige malestar y está en el capítulo 17, fuera de los trastornos mentales. La CIE-11 no la eliminó, la cambió de capítulo. Ni los juegos ni la ropa bastan para diagnosticar.",
    v: [
      "Persona cis=Su identidad coincide con el sexo asignado al nacer",
      "Persona trans=Su identidad no coincide con el sexo asignado al nacer",
      "Persona no binaria=No se identifica, o no solo, como hombre o como mujer",
      "Disforia de género=Categoría del DSM-5-TR centrada en el malestar por la discordancia",
      "Incongruencia de género=Categoría de la CIE-11 que no exige malestar",
      "Capítulo 17 de la CIE-11=Reúne condiciones relacionadas con la salud sexual",
      "Travestismo=Vestirse con ropa asociada a otro género, por motivos muy distintos",
      "Transformismo=Representación artística o de espectáculo"
    ],
    g: [
      "El DSM-5-TR usa el término ___ de género.|disforia|incongruencia|discordancia",
      "La categoría de la CIE-11 exige una discordancia marcada y ___.|persistente|dolorosa|reciente",
      "En el DSM-5-TR, la duración mínima es de seis ___.|meses|semanas|años",
      "La CIE-11 mantuvo un código para facilitar el acceso a la ___.|atención|investigación|escuela",
      "En la infancia, la CIE-11 pide una duración de unos dos ___.|años|meses|trimestres"
    ],
    tf: [
      "La CIE-11 eliminó de la clasificación la categoría referida a la identidad de género.|F|La cambió de capítulo: salió de los trastornos mentales y pasó al de salud sexual.",
      "El DSM-5-TR diagnostica el sufrimiento, no la identidad.|V",
      "Todas las personas trans sienten disforia de género.|F|No todas la sienten, ni con la misma intensidad.",
      "La atención médica a menores trans es objeto de discusión científica y legal.|V"
    ],
    q: [
      "Iker, de 31 años, es un hombre trans. Consulta por ansiedad porque su familia no usa su nombre. ¿Qué formulación es más adecuada?|El malestar procede del rechazo familiar|La ansiedad se debe a su identidad trans|El origen es una duda sobre su identidad|No duda de quién es. Tratar su identidad como causa sería un error de formulación.",
      "Una persona adulta trans no presenta malestar ni deterioro. ¿Qué categoría podría aplicarse?|Incongruencia, según la CIE-11|Disforia, según el DSM-5-TR|Ambas, porque son equivalentes|La disforia exige malestar clínico o deterioro. La incongruencia no lo exige.",
      "¿Qué motivo explica que la CIE-11 conserve un código para la incongruencia de género?|Sin código puede no haber atención|Sin código no se puede investigar|El código confirma un trastorno mental|En muchos sistemas sanitarios el código da acceso a la atención (Drescher et al., 2016).",
      "¿Qué distingue la identidad trans del travestismo?|Es una vivencia estable del género|Es una afición ligada a la ropa|Es una representación artística|La identidad no depende de la ropa. El travestismo no implica una identidad trans."
    ],
    inc: [
      "Sobre la atención a una persona trans en consulta|Conviene centrar la sesión en su identidad|Se le pregunta qué nombre y pronombres usa|Se evita preguntar por su cuerpo por curiosidad|Si consulta por otra cosa, su identidad no debe convertirse en el tema."
    ],
    seq: [],
    cls: [
      "Clasificación diagnóstica|DSM-5-TR: disforia de género; exige malestar; al menos seis meses|CIE-11: incongruencia de género; no exige malestar; capítulo 17"
    ] },
  { t: "Orientación sexual",
    tip: "La orientación reúne atracción, conducta e identidad, que no siempre coinciden. La escala de Kinsey va de 0, exclusivamente heterosexual, a 6, exclusivamente homosexual, y la rejilla de Klein cruza varias dimensiones con tres momentos. No hay una causa única: los genes influyen, pero no predicen la conducta de nadie. El estrés de minoría explica buena parte de la peor salud mental media de las personas LGTB.",
    v: [
      "Atracción=Por quién se siente interés erótico o romántico",
      "Identidad en la orientación=Cómo se nombra la persona, por ejemplo bisexual o lesbiana",
      "Escala de Kinsey=Línea de 0 a 6 entre lo exclusivamente heterosexual y lo homosexual",
      "Rejilla de Klein=Cruza varias dimensiones con el pasado, el presente y el ideal",
      "Estrés de minoría=Carga añadida por la discriminación, la expectativa de rechazo y la ocultación",
      "Prejuicio interiorizado=Rechazo social que la persona acaba dirigiendo hacia sí misma",
      "Ganna et al. (2019)=Mayor estudio genómico sobre conductas con personas del mismo sexo",
      "Terapias de conversión=Pretenden cambiar la orientación o la identidad, sin eficacia demostrada"
    ],
    g: [
      "En la escala de Kinsey, el valor 6 significa exclusivamente ___.|homosexual|heterosexual|bisexual",
      "La rejilla de Klein añade a la medida los momentos pasado, presente e ___.|ideal|inicial|inmediato",
      "El concepto de estrés de minoría se debe a ___.|Meyer|Klein|Bailey",
      "Según Bailey et al. (2016), tienen más apoyo las causas ___.|no sociales|educativas|familiares",
      "En España, la Ley 4/2023 ___ las terapias de conversión.|prohíbe|regula|autoriza"
    ],
    tf: [
      "Los estudios dan porcentajes distintos según pregunten por atracción, conducta o identidad.|V",
      "Ganna et al. (2019) identificaron un gen que determina la orientación sexual.|F|Hallaron cinco puntos del genoma asociados que, en conjunto, no permiten predecir la conducta de nadie.",
      "Las terapias de conversión son legales en España si la persona da su consentimiento.|F|La Ley 4/2023 las prohíbe incluso con el consentimiento de la persona.",
      "La peor salud mental media de las personas LGTB se explica en buena parte por las condiciones en que viven.|V"
    ],
    q: [
      "Daniel, de 22 años, pide en consulta «dejar de ser gay». ¿Qué respuesta es la adecuada?|Explorar qué teme perder y sus apoyos|Ofrecerle un programa para cambiar|Cerrar el caso, porque no hay trastorno|Ni prometer un cambio ni despacharlo. Se trabaja con el malestar y sus fuentes, no con la orientación.",
      "Un hombre siente atracción por hombres y mujeres, solo ha tenido parejas mujeres y se define como heterosexual. ¿Cómo se interpreta?|Las tres informaciones son válidas|Su identidad declarada es falsa|Su conducta revela su orientación|Atracción, conducta e identidad suelen ir juntas, pero no siempre.",
      "¿Qué limitación de la escala de Kinsey intenta superar la rejilla de Klein?|Que lo resume todo en una línea|Que divide a la gente en dos grupos|Que solo mide la situación ideal|Kinsey rechazó los dos grupos, pero usó una sola dimensión. Klein separa varias y tres momentos.",
      "¿Cómo se interpreta que la variación genética común explique entre el 8 % y el 25 % de las diferencias?|Los genes influyen sin determinar|Los genes no tienen influencia|Los genes permiten predecir|Hay influencia genética, pero no existe un «gen gay» ni se puede predecir la conducta individual."
    ],
    inc: [
      "Sobre el origen de la orientación sexual|El tipo de familia tiene mucho respaldo|No se conoce una causa única para todos|Los genes influyen, pero no predicen|La educación recibida y el tipo de familia tienen poco respaldo como explicación."
    ],
    seq: [],
    cls: [
      "Componente de la orientación|Atracción: interés erótico; interés romántico|Conducta: con quién se tienen relaciones|Identidad: definirse como gay; definirse como bisexual"
    ] },
  { t: "Asexualidad y atracción escasa",
    tip: "La asexualidad es la falta de atracción sexual por otras personas y muchas personas la viven como una orientación más. El celibato es una decisión, y el trastorno del deseo exige malestar propio. El criterio decisivo es ese malestar y su origen. El DSM-5 excluye el diagnóstico si la persona explica su falta de interés porque se identifica como asexual.",
    v: [
      "Asexualidad=Falta de atracción sexual por otras personas, vivida a menudo como una orientación más",
      "Celibato=Decisión de no tener relaciones, aunque pueda haber atracción",
      "Trastorno del deseo=Falta o descenso del interés sexual con malestar propio",
      "Malestar propio=Criterio decisivo que falta cuando solo hay presión externa",
      "Bogaert (2004)=Estimó en torno al 1 % quienes nunca habían sentido atracción sexual",
      "Atracción con vínculo previo=Forma intermedia que aparece solo tras una relación afectiva fuerte",
      "Presión externa=Preocupación por lo que los demás piensan de la propia falta de deseo",
      "Validar e informar=Intervención útil si no hay malestar propio, sino presión de la pareja"
    ],
    g: [
      "El celibato se distingue de la asexualidad porque es una ___.|decisión|orientación|disfunción",
      "Para diagnosticar un trastorno del deseo es requisito el ___.|malestar|celibato|aislamiento",
      "Bogaert analizó una muestra ___ de más de 18.000 personas.|británica|española|estadounidense",
      "Una persona asexual puede masturbarse, porque la ___ puede existir sin atracción.|excitación|orientación|identidad",
      "La ENSS II mide falta de ___ en ese momento, no asexualidad como orientación.|atracción|relaciones|satisfacción"
    ],
    tf: [
      "Una persona asexual puede enamorarse y querer una pareja.|V",
      "La asexualidad suele ser consecuencia de una mala experiencia.|F|No es una fase, ni una avería, ni la consecuencia obligada de una mala experiencia.",
      "Quien es célibe carece de atracción sexual.|F|El celibato es la decisión de no tener relaciones. Puede haber atracción.",
      "La persona que ha perdido el deseo y lo echa de menos necesita una evaluación.|V"
    ],
    q: [
      "Nuria, de 27 años, nunca ha sentido atracción sexual. Está a gusto con su pareja y solo le angustia perderla. ¿Qué procede?|Informar, validar y ayudar a negociar|Diagnosticar un trastorno del deseo|Pautar un aumento de las relaciones|No sufre por su falta de atracción, así que no cumple criterios. Obligarse a tener relaciones no es una solución.",
      "Ramiro, de 50 años, siempre tuvo deseo, lo ha perdido y lo echa de menos. ¿Qué es lo correcto?|Evaluar fármacos, salud y relación|Explicarle que es una persona asexual|Tranquilizarlo sin explorar nada más|Llamarlo asexualidad sin explorar podría dejar sin atender un problema con solución.",
      "La falta de atracción declarada en la ENSS II sube mucho a partir de los 75 años. ¿Qué indica?|La pregunta recoge también otras causas|La asexualidad aparece con la vejez|Las personas mayores no entienden la encuesta|Puede reflejar viudedad, enfermedad, falta de pareja o pérdida de interés, no una orientación.",
      "¿Qué pregunta ayuda más a separar asexualidad y trastorno del deseo?|Qué es lo que le preocupa|Cuántas parejas ha tenido|Con qué frecuencia tiene sexo|Importa si le preocupa no sentir deseo o lo que los demás piensan de ello."
    ],
    inc: [
      "Sobre la asexualidad y el DSM-5|Se diagnostica como un trastorno del deseo|La autoidentificación excluye el diagnóstico|El malestar propio es un requisito|El DSM-5 excluye el diagnóstico si la falta de interés se explica porque la persona se identifica como asexual."
    ],
    seq: [],
    cls: [
      "Cómo distinguirlos|Asexualidad: falta de atracción; vivida a menudo como una orientación|Celibato: decisión de no tener relaciones|Trastorno del deseo: malestar propio; tratamiento si la persona lo pide"
    ] }
] },
{ n: 3, t: "Bienestar sexual, derechos y educación", cap: 1, pir: "baja", mods: [
  { t: "De la OMS de 1975 a hoy",
    tip: "La definición de trabajo de la OMS, publicada en 2006, entiende la salud sexual como un bienestar físico, emocional, mental y social, no solo como ausencia de enfermedad. Pide un enfoque positivo y respetuoso, experiencias placenteras y seguras, sin coacción, y respeto a los derechos sexuales. La de 1975 ya hablaba de integración, pero no desarrollaba la protección frente a la coacción y la discriminación.",
    v: [
      "Salud sexual (OMS, 2006)=Bienestar físico, emocional, mental y social en relación con la sexualidad",
      "Definición de la OMS (1975)=Habla de integrar lo físico, emocional, intelectual y social de la persona",
      "SIECUS (1995)=Pone el acento en los jóvenes, la información y las relaciones respetuosas",
      "Lottes (2000)=Disfrutar sin infecciones, embarazos no deseados, violencia ni discriminación",
      "OPS, OMS y WAS (2000–2001)=La entienden como un proceso continuo que necesita derechos reconocidos",
      "Surgeon General (2001)=Autoridad sanitaria que habla de responsabilidad y acceso a los servicios",
      "Robinson et al. (2002)=Modelo de diez componentes pensado para la prevención del VIH",
      "Ley Orgánica 2/2010=Norma española que define la salud sexual y exige un entorno sin coerción"
    ],
    g: [
      "La definición de 2006 procede de una consulta de la OMS celebrada en ___.|2002|1997|2014",
      "La salud sexual no es solo ausencia de ___.|enfermedad|pareja|deseo",
      "Las experiencias sexuales han de poder ser placenteras y ___.|seguras|frecuentes|estables",
      "El modelo de Robinson y colaboradores tiene ___ componentes.|diez|cuatro|dieciséis",
      "Se critica que hablar de «___» sugiera una meta que se alcanza y se conserva.|estado|proceso|derecho"
    ],
    tf: [
      "Una persona con una enfermedad crónica puede tener una vida sexual satisfactoria.|V",
      "La definición de la OMS de 1975 se limitaba a la ausencia de infecciones.|F|Ya integraba aspectos físicos, emocionales, intelectuales y sociales.",
      "La salud sexual depende solo de las decisiones de cada persona.|F|Depende también de leyes que protejan, servicios accesibles y educación.",
      "La definición vigente de salud sexual sirve mejor como orientación que como lista de requisitos.|V"
    ],
    q: [
      "Carmen, de 58 años, consultó por dolor en las relaciones y le dijeron que era «cosa de la edad». ¿Qué ha fallado?|La respuesta del sistema sanitario|La iniciativa de la paciente|La comunicación con su pareja|Ella se informó y pidió ayuda. La salud sexual depende también de servicios que respondan.",
      "Un hombre sin infecciones ni disfunciones vive su orientación con miedo. Según la OMS, ¿qué puede decirse?|Le falta bienestar sexual|Tiene plena salud sexual|Padece una disfunción leve|La salud sexual es bienestar e incluye estar libre de discriminación, no solo no tener enfermedades.",
      "¿Qué aspecto no desarrollaba todavía la definición de la OMS de 1975?|La protección ante la coacción|La dimensión emocional|La integración de lo social|Era avanzada para su época, pero no desarrollaba la protección frente a la coacción y la discriminación.",
      "¿Qué rasgo caracteriza la propuesta de la OPS, la OMS y la WAS?|Ver la salud sexual como un proceso|Fijar diez componentes medibles|Centrarse en los más jóvenes|La salud sexual es un proceso continuo. Los diez componentes son de Robinson y los jóvenes, de SIECUS."
    ],
    inc: [
      "Sobre la definición de salud sexual de la OMS (2006)|Equivale a no tener disfunciones ni infecciones|Requiere el respeto de los derechos sexuales|Incluye la posibilidad de experiencias placenteras|Reducirla a la ausencia de enfermedad es la trampa típica. Es un estado de bienestar."
    ],
    seq: [
      "Definiciones de salud sexual, de la más antigua a la más reciente|Primera definición de la OMS>SIECUS>Lottes>Robinson y colaboradores>Definición de trabajo publicada por la OMS"
    ],
    cls: [
      "Definición de la OMS|La de 1975: integrar lo físico, emocional, intelectual y social|La de 2006: estado de bienestar; ausencia de coacción; respeto de los derechos sexuales"
    ] },
  { t: "Los derechos sexuales y por qué importan",
    tip: "Los derechos sexuales son derechos humanos ya reconocidos, aplicados a la sexualidad. La Declaración de la WAS se proclamó en Valencia en 1997, se revisó en Hong Kong en 1999 y pasó de 11 a 16 derechos en 2014. No es una ley, pero marca un criterio ético. Su límite son los derechos de los demás: el consentimiento ha de ser libre, específico y revocable.",
    v: [
      "Derechos sexuales=Derechos humanos ya reconocidos, aplicados a la sexualidad",
      "WAS=Asociación Mundial para la Salud Sexual",
      "IPPF=Federación internacional con carta propia y más atención a la reproducción",
      "Declaración sobre el Placer Sexual=Texto presentado en Ciudad de México en 2019",
      "Consentimiento=Acuerdo libre, específico para cada práctica y revocable",
      "Derecho a la privacidad=Protege el control de la información íntima",
      "016=Teléfono español de atención e información sobre violencia contra las mujeres",
      "112=Teléfono de emergencias para cualquier persona"
    ],
    g: [
      "La declaración de la WAS se proclamó en 1997 en ___.|Valencia|Hong Kong|Ciudad de México",
      "Desde 2014, la declaración de la WAS recoge ___ derechos.|16|11|10",
      "Que no se difundan imágenes íntimas sin permiso es un ejemplo de derecho a la ___.|privacidad|participación|educación",
      "El consentimiento se puede ___ en cualquier momento.|retirar|exigir|presuponer",
      "La Declaración sobre el Placer Sexual sostiene que el placer es parte de la ___.|salud|pareja|moral"
    ],
    tf: [
      "Los derechos sexuales se crearon como derechos nuevos para un ámbito especial.|F|Son derechos humanos ya reconocidos, como la igualdad o la salud, aplicados a la sexualidad.",
      "Las declaraciones de derechos sexuales no son leyes por sí mismas.|V",
      "El derecho a expresar la propia sexualidad no incluye obtener la participación de nadie.|V",
      "El matrimonio equivale a un consentimiento permanente.|F|Nadie debe sexo a su pareja. El consentimiento es específico y revocable."
    ],
    q: [
      "Una mujer consulta porque «no tiene deseo» y cuenta que su pareja la presiona a diario. ¿Qué debe atenderse primero?|La presión que sufre|La falta de deseo|La técnica sexual|Tratar el síntoma sin ver el contexto sería tratar lo que no es.",
      "Una residencia impide toda intimidad a una persona adulta con discapacidad. ¿Cómo se interpreta?|Se le niega un derecho|Presenta una disfunción|Necesita terapia sexual|El problema no está dentro de la persona, sino en la norma que le niega intimidad.",
      "Pilar, de 45 años, acepta una práctica y al rato quiere parar. ¿Qué principio se aplica?|El consentimiento es revocable|El acuerdo inicial obliga|Hace falta un motivo médico|Puede retirarlo en cualquier momento, sin tener que justificarlo.",
      "¿Qué diferencia a los textos de la IPPF de los de la WAS?|Atienden más a la reproducción|Tienen fuerza de ley en España|Excluyen el derecho a la salud|La IPPF tiene carta y declaración propias, de contenido cercano y con más atención a la reproducción."
    ],
    inc: [
      "Sobre la Declaración de los Derechos Sexuales de la WAS|Obliga por ley a todos los países|Se revisó en Hong Kong en 1999|Se amplió a más derechos en 2014|No es una ley por sí misma. Marca un criterio ético y ayuda a detectar problemas del contexto."
    ],
    seq: [
      "Recorrido de los derechos sexuales|Proclamación en Valencia>Revisión en Hong Kong>Actualización con 16 derechos>Presentación de la Declaración sobre el Placer Sexual"
    ],
    cls: [
      "Derecho en juego|Autonomía: negarse a una práctica sin dar explicaciones|Privacidad: impedir la difusión de imágenes íntimas|Pareja e hijos: rechazar un matrimonio impuesto; decidir si tener hijos"
    ] },
  { t: "Educación sexual: qué funciona",
    tip: "Los programas de educación sexual no adelantan las primeras relaciones ni aumentan su frecuencia (Kirby et al., 2007), y la abstinencia como única propuesta es ineficaz (Denford et al., 2017). Los programas completos mejoran sobre todo conocimientos y actitudes, y la conducta de forma menos constante. Funcionan mejor con varias sesiones, teoría explícita, práctica de habilidades, profesorado formado y servicios accesibles.",
    v: [
      "Kirby et al. (2007)=Revisaron 83 evaluaciones de programas de educación sexual",
      "Denford et al. (2017)=Hicieron una revisión de revisiones sobre programas de educación sexual",
      "Goldfarb y Lieberman (2021)=Hallaron beneficios más allá de los embarazos y las infecciones",
      "Ericksen y Weed (2023)=Críticos de una revisión, vinculados a programas de abstinencia",
      "Programa de abstinencia=Propone solo no tener relaciones",
      "Educación sexual integral=Programa completo de conocimientos, actitudes, habilidades y relaciones",
      "Sexting=Envío de imágenes o mensajes de contenido sexual propio",
      "Consentimiento digital=Contenido educativo que incluye no reenviar imágenes ajenas sin permiso"
    ],
    g: [
      "La abstinencia como única propuesta es ___.|ineficaz|suficiente|preferible",
      "Los programas completos mejoran de forma menos constante la ___.|conducta|actitud|información",
      "Los programas eficaces parten de una ___ explícita sobre cómo cambia la conducta.|teoría|norma|amenaza",
      "Quien ___ una imagen íntima ajena sin permiso vulnera la privacidad.|reenvía|recibe|borra",
      "El primer paso de una intervención educativa es detectar ___.|necesidades|resultados|disfunciones"
    ],
    tf: [
      "La educación sexual adelanta el inicio de las relaciones.|F|Kirby et al. (2007) no hallaron ese adelanto ni un aumento de la frecuencia.",
      "En la revisión de Kirby, dos tercios de los programas mejoraron al menos una conducta.|V",
      "Saber más sobre sexualidad garantiza actuar de forma más segura.|F|El conocimiento ayuda, pero la conducta mejora de forma menos constante.",
      "En España, la ley incluye la educación afectivo-sexual en toda la educación obligatoria.|V"
    ],
    q: [
      "Una técnica municipal duda entre una charla con fotos de infecciones y ocho sesiones con ensayos de negociación. ¿Qué opción tiene más respaldo?|Las sesiones con práctica|La charla con fotografías|Ambas en igual medida|Los programas eficaces tienen varias sesiones y practican habilidades. Una charla aislada aporta poco.",
      "¿Cómo conviene leer la crítica de Ericksen y Weed a la revisión de Goldfarb y Lieberman?|Valorando sus razones y su posición|Descartándola por su procedencia|Aceptándola como prueba definitiva|Conviene conocer ambas cosas: la crítica metodológica y el vínculo de quienes la hacen con la abstinencia.",
      "Un centro de mayores pide un taller de sexualidad. ¿Qué contenido se ajusta mejor a esa edad?|Preservativo sin riesgo de embarazo|Retraso de la primera relación|Prevención del embarazo no deseado|Las necesidades cambian con la edad. También caben los cambios del cuerpo y las parejas tras una viudedad.",
      "¿Qué añadió la revisión de Goldfarb y Lieberman (2021)?|Mejoras en relaciones y respeto|Pruebas a favor de la abstinencia|Datos sobre disfunción sexual|Encontró más respeto a la diversidad, mejores relaciones y habilidades para prevenir el abuso."
    ],
    inc: [
      "Sobre los programas eficaces de educación sexual|Se basan en transmitir miedo al contagio|Cuentan con profesorado formado|Se conectan con servicios accesibles|El miedo no figura entre sus rasgos. Sí la teoría explícita, varias sesiones y la práctica de habilidades."
    ],
    seq: [
      "Pasos de una intervención educativa|Detectar qué necesita el grupo>Fijar objetivos>Elegir contenidos y métodos>Aplicarlos>Evaluar el resultado"
    ],
    cls: [
      "Rasgos de los programas|Programa eficaz: varias sesiones; práctica de habilidades; profesorado formado|Programa poco eficaz: charla aislada al año; abstinencia como única propuesta"
    ] },
  { t: "La sexualidad en España en cifras",
    tip: "La ENSS II (CIS, 2025) preguntó a 9.009 personas de 16 o más años. No hay una frecuencia «normal»: casi tantas personas no tuvieron relaciones en un año como las tienen cada semana. La satisfacción es menor en la vejez, pero más de la mitad de quienes tienen 75 o más años está satisfecha. Mucha gente cree todavía que un encuentro aceptado debe terminarse, y es falso.",
    v: [
      "ENSS II=Segunda Encuesta Nacional de Salud Sexual, realizada por el CIS en 2025",
      "17,6 años=Edad media de la primera experiencia sexual con otra persona",
      "77,2 %=Personas muy o bastante satisfechas con su vida sexual",
      "3 %=Quienes dicen tener relaciones a diario",
      "Estudio 3501=Encuesta del CIS que preguntó qué se entiende por sexo",
      "Media imaginaria=Referencia con la que mucha gente compara su frecuencia sexual",
      "Muise et al. (2016)=Hallaron que la asociación con la felicidad se estanca en una vez por semana",
      "Loewenstein et al. (2015)=Experimento pequeño: pedir a las parejas doblar la frecuencia no las hizo más felices"
    ],
    g: [
      "Entre 2009 y 2025, el porcentaje de personas satisfechas con su vida sexual ___.|bajó|subió|se mantuvo",
      "Las dos frecuencias más citadas en la ENSS II fueron una vez por semana y ___.|ninguna|a diario|una vez al mes",
      "La figura de satisfacción por edad compara ___ distintos en un mismo momento.|grupos|países|métodos",
      "Las cifras de una encuesta describen una población, no ___ una conducta.|prescriben|resumen|registran",
      "La primera experiencia sexual fue más a menudo con ___.|la pareja estable|una amistad|una persona desconocida"
    ],
    tf: [
      "Más de la mitad de las personas de 75 o más años está satisfecha con su vida sexual.|V",
      "La ENSS II demuestra que cada persona pierde satisfacción al cumplir años.|F|Compara grupos de edad en un mismo momento. Quienes hoy tienen 80 años crecieron en otra época.",
      "La ENSS II explica por qué ha bajado la satisfacción desde 2009.|F|La encuesta describe el descenso, pero no explica su causa.",
      "En las diferencias entre hombres y mujeres puede influir lo que cada cual se atreve a contar.|V"
    ],
    q: [
      "Tomás, de 40 años, consulta porque tiene relaciones una vez al mes y cree que «no es normal». Ni él ni su pareja sufren por ello. ¿Qué respuesta es adecuada?|No existe una frecuencia normal|Debe llegar a una vez por semana|Conviene evaluar una disfunción|El número solo es un problema si hace sufrir a alguien o si hay presión para cumplirlo.",
      "¿Qué coste tiene creer que el sexo «de verdad» incluye penetración?|Ver como fracaso lo demás|Reducir el uso de anticonceptivos|Adelantar la primera relación|Complica la vida a quien tiene dolor, dificultades de erección u otras preferencias.",
      "Según Muise et al. (2016), ¿cómo se relacionan frecuencia sexual y felicidad?|Crece hasta una vez por semana|Crece sin límite conocido|No existe asociación alguna|La asociación aumenta hasta una vez por semana y después se estanca.",
      "Más de un tercio de las mujeres y más de la mitad de los hombres creen que un encuentro aceptado hay que terminarlo. ¿Qué pide este dato?|Educar en consentimiento|Bajar la edad de la encuesta|Tratar a esas personas|Es una idea falsa y peligrosa. El dato interpela a la educación."
    ],
    inc: [
      "Sobre los datos españoles de sexualidad|Permiten decidir si una persona es normal|Ayudan a situar una consulta clínica|Proceden sobre todo de la ENSS II|Las cifras describen una población. No sirven para decidir si alguien es normal."
    ],
    seq: [],
    cls: [
      "Qué permite concluir la ENSS II|Sí permite: describir la satisfacción por edad; estimar frecuencias en la población|No permite: explicar la causa del descenso; decidir si alguien es normal"
    ] }
] },
{ n: 4, t: "El cuerpo sexual por dentro y por fuera", cap: 2, pir: "media", mods: [
  { t: "Ovarios, trompas, útero y vagina",
    tip: "Los ovarios guardan y maduran los ovocitos y fabrican hormonas, sobre todo estradiol y progesterona. La fecundación suele ocurrir en la ampolla de la trompa, no en el útero. El endometrio cambia con el ciclo y se desprende en la menstruación, y el miometrio se contrae. La vagina está colapsada en reposo, se alarga y ensancha con la excitación y no necesita lavados internos.",
    v: [
      "Ovocitos=Células que pueden llegar a ser fecundadas",
      "Folículo=Bolsa de células que rodea y nutre a la célula que madura en el ovario",
      "Fimbrias=Flecos del infundíbulo, el embudo final de la trompa",
      "Ampolla=Tramo ancho de la trompa donde suele ocurrir la fecundación",
      "Tramo ístmico=Parte más estrecha de la trompa",
      "Endometrio=Mucosa interna del útero que se desprende en la menstruación",
      "Miometrio=Capa muscular gruesa que se contrae en la regla y en el parto",
      "Lactobacilos=Bacterias beneficiosas que mantienen ácido el pH vaginal"
    ],
    g: [
      "El tramo de la trompa situado dentro de la pared uterina es el ___.|intersticial|ampular|ístmico",
      "La parte del útero que asoma a la vagina es el ___.|cérvix|istmo|cuerpo",
      "El tercio ___ de la vagina es el más sensible.|externo|medio|interno",
      "Los ovarios fabrican sobre todo estradiol y ___.|progesterona|testosterona|adrenalina",
      "En la pelvis femenina, por delante de los órganos sexuales internos queda ___.|la vejiga|el recto|el riñón"
    ],
    tf: [
      "La mayoría de los ovocitos se pierde sin llegar a ovularse.|V",
      "Los ovocitos se renuevan de forma continua desde la pubertad.|F|Se nace con una reserva que disminuye con los años. Los que se renuevan son los espermatozoides.",
      "En reposo, la vagina es un tubo abierto.|F|Está colapsada, con las paredes en contacto. Con la excitación se alarga y se ensancha.",
      "Los ovarios producen también algo de andrógenos.|V"
    ],
    q: [
      "Rocío, de 24 años, teme que un tampón se pierda en su abdomen. ¿Qué dato anatómico la tranquiliza?|La vagina termina en el cuello uterino|La vagina está abierta en reposo|El tampón se disuelve en el endometrio|El cuello del útero cierra el fondo de la vagina, así que el tampón no puede pasar al abdomen.",
      "¿En qué orden se suceden los tramos de la trompa desde el útero hacia el ovario?|Intersticial, ístmico, ampular, infundíbulo|Ístmico, intersticial, infundíbulo, ampular|Ampular, ístmico, intersticial, infundíbulo|El intersticial está en la pared uterina y el infundíbulo, con sus fimbrias, junto al ovario.",
      "¿Qué capa del útero se desprende en la menstruación?|El endometrio|El miometrio|El infundíbulo|El endometrio es la mucosa que cambia con el ciclo. El miometrio es la capa muscular.",
      "Una mujer nota incomodidad en la penetración cuando apenas está excitada, sin lesión alguna. ¿Qué lo explica?|La vagina aún no se ha ensanchado|El pH vaginal se ha vuelto ácido|El miometrio no se ha contraído|La vagina se alarga y ensancha con la excitación. Un dolor persistente sí merece valoración."
    ],
    inc: [
      "Sobre la vagina|Necesita lavados internos frecuentes|Une el cuello uterino con la vulva|Su pH es ácido gracias a los lactobacilos|Los lactobacilos la protegen de infecciones, por lo que no necesita lavados internos."
    ],
    seq: [
      "Tramos de la trompa, del útero al ovario|Intersticial>Ístmico>Ampular>Infundíbulo con fimbrias"
    ],
    cls: [
      "Dónde está cada elemento|Ovario: folículo; ovocitos|Trompa: ampolla; fimbrias; infundíbulo|Útero: endometrio; miometrio; cérvix"
    ] },
  { t: "Vulva y clítoris",
    tip: "La vulva es el conjunto de los genitales externos y la vagina, el conducto interno. El himen es un pliegue de forma variable que no informa de si ha habido relaciones. Del clítoris solo se ve el glande: el cuerpo, las raíces y los bulbos vestibulares son internos. Contiene tejido eréctil y es homólogo del pene. Que sirva solo para el placer es una idea discutida.",
    v: [
      "Vulva=Conjunto de los genitales externos femeninos",
      "Monte de Venus=Almohadilla de grasa situada sobre el pubis",
      "Labios menores=Pliegues finos y sin vello que forman el capuchón por delante",
      "Vestíbulo=Espacio donde se abren el meato urinario y el introito",
      "Introito=Entrada de la vagina",
      "Himen=Pliegue de mucosa de forma variable en la entrada vaginal",
      "Bulbos vestibulares=Masas de tejido eréctil del clítoris, próximas a la entrada vaginal",
      "Glándulas de Skene=Forman parte de la vulva y se sitúan junto a la uretra"
    ],
    g: [
      "La única parte visible del clítoris es el ___.|glande|cuerpo|bulbo",
      "Las glándulas de ___ están a los lados del introito.|Bartolino|Skene|Cowper",
      "La cifra de 8.000 terminaciones nerviosas del clítoris procedía de ___.|vacas|ratas|cerdas",
      "El capuchón del clítoris lo forman los labios ___.|menores|mayores|vestibulares",
      "El clítoris se llena de sangre con la excitación porque contiene tejido ___.|eréctil|muscular|glandular"
    ],
    tf: [
      "Es corriente que un labio menor sea más largo que el otro.|V",
      "La exploración del himen permite saber si una mujer ha tenido relaciones.|F|No lo permite. Su forma varía, a menudo no sangra y puede no romperse (Olson y García-Moreno, 2017).",
      "La vagina y la vulva son dos nombres de la misma parte del cuerpo.|F|La vagina es el conducto interno y la vulva, el conjunto de los genitales externos.",
      "El recuento de fibras del clítoris de Uloko et al. (2023) se basa en solo cinco nervios.|V"
    ],
    q: [
      "Nerea, de 22 años, evita el sexo oral porque cree que sus labios menores son «deformes». No tiene molestias. ¿Qué conviene hacer primero?|Informarle de la variedad normal|Derivarla para valorar cirugía|Pautarle exposición con su pareja|Se le informa de lo mucho que varían los labios y se explora de dónde viene la comparación.",
      "¿Qué sostiene Levin (2020) sobre el clítoris?|Puede facilitar la reproducción|Sirve solo para sentir placer|Carece de relación con la vagina|Su estimulación prepara la vagina. Por eso se discute que sea un órgano que «solo» sirve para el placer.",
      "La densidad de receptores por campo es mayor en el clítoris que en el pene. ¿Qué se deduce sobre el placer?|No permite saber cuánto se siente|Las mujeres sienten más placer|El pene apenas tiene receptores|Shih et al. (2013) comparan densidades al microscopio, no lo que siente cada persona.",
      "¿Qué aportó el trabajo de O'Connell et al. (2005)?|Describir el clítoris completo|Contar las fibras del nervio dorsal|Desmentir la prueba del himen|Lo describió muy unido a la uretra y a la vagina. El recuento de fibras es de Uloko et al. (2023)."
    ],
    inc: [
      "Sobre las partes del clítoris|Las raíces se ven a simple vista|Los bulbos son de tejido eréctil|El cuerpo sigue hacia dentro|Las raíces son dos prolongaciones internas. Solo el glande es visible."
    ],
    seq: [],
    cls: [
      "Partes del clítoris|Visible: glande|Interna: cuerpo; raíces; bulbos vestibulares"
    ] },
  { t: "Testículos y vías espermáticas",
    tip: "Los túbulos seminíferos fabrican espermatozoides, las células de Sertoli los sostienen y nutren, y las de Leydig producen testosterona. Los espermatozoides maduran y se almacenan en el epidídimo. Las vesículas seminales no son un depósito, sino glándulas que aportan unos dos tercios del semen. Tras una vasectomía, el volumen eyaculado es casi igual y la testosterona sigue pasando a la sangre.",
    v: [
      "Túbulos seminíferos=Lugar donde se fabrican los espermatozoides",
      "Células de Sertoli=Sostienen y nutren a los espermatozoides en formación",
      "Células de Leydig=Producen testosterona entre los túbulos",
      "Epidídimo=Tubo enrollado donde los espermatozoides maduran y se almacenan",
      "Conducto deferente=Vía que sube hacia la pelvis y se corta en la vasectomía",
      "Conducto eyaculador=Se forma al unirse el deferente con la vesícula seminal",
      "Cremáster=Músculo que eleva el testículo",
      "Dartos=Músculo que arruga la piel del escroto"
    ],
    g: [
      "Las células de ___ producen testosterona.|Leydig|Sertoli|Cowper",
      "El líquido de las vesículas seminales es rico en ___.|fructosa|glucosa|testosterona",
      "La espermatogénesis necesita una temperatura algo más ___ que la corporal.|baja|alta|variable",
      "Los espermatozoides suponen menos del ___ % del volumen del semen.|5|25|50",
      "Entre los túbulos seminíferos y el epidídimo está la ___.|red testicular|próstata|uretra"
    ],
    tf: [
      "Las vesículas seminales son el principal almacén de espermatozoides.|F|Son glándulas que fabrican líquido. El almacén principal es el epidídimo.",
      "Las células de Sertoli están dentro de los túbulos seminíferos.|V",
      "Con el frío, el dartos y el cremáster se relajan.|F|Con frío acercan el testículo al cuerpo. Se relajan con el calor.",
      "La uretra masculina conduce la orina y el semen, pero no a la vez.|V"
    ],
    q: [
      "Julián, de 41 años, teme «perder la hormona» si se hace una vasectomía. ¿Qué explicación es correcta?|La testosterona pasa a la sangre|La testosterona sale con el semen|La testosterona baja solo un tiempo|Las células de Leydig vierten la testosterona a la sangre, no al deferente. La operación no corta esa vía.",
      "¿Por qué el volumen eyaculado es casi igual después de una vasectomía?|Las glándulas quedan sobre el corte|El epidídimo produce más líquido|Los espermatozoides se regeneran|Vesículas y próstata quedan por encima del corte y siguen aportando casi todo el líquido.",
      "¿Qué glándula aporta alrededor de un cuarto del semen?|La próstata|La de Cowper|La vesícula seminal|Las vesículas aportan unos dos tercios y las de Cowper, una pequeña cantidad previa.",
      "Un fármaco hipotético anula solo las células de Leydig. ¿Qué dejaría de producirse directamente?|La testosterona|El líquido prostático|La fructosa del semen|Las células de Leydig producen testosterona. La fructosa procede de las vesículas seminales."
    ],
    inc: [
      "Sobre el semen y los espermatozoides|Semen y espermatozoides son lo mismo|La mayor parte del líquido viene de las vesículas|La fructosa da energía a los espermatozoides|Los espermatozoides son una parte mínima del semen. El resto es líquido de varias glándulas."
    ],
    seq: [
      "Recorrido de los espermatozoides|Túbulos seminíferos>Red testicular>Epidídimo>Conducto deferente>Conducto eyaculador>Uretra"
    ],
    cls: [
      "Función en el aparato masculino|Fabrica espermatozoides: túbulos seminíferos|Los almacena: epidídimo|Aporta líquido al semen: vesículas seminales; próstata; glándulas de Cowper"
    ] },
  { t: "Pene, próstata y glándulas de Cowper",
    tip: "El pene tiene dos cuerpos cavernosos, que dan la mayor parte de la rigidez, y un cuerpo esponjoso, que rodea la uretra y forma el glande. El líquido de las glándulas de Cowper puede llevar espermatozoides. Dos órganos son homólogos si comparten origen embrionario, aunque difieran en forma o función. Los bulbos vestibulares son homólogos del cuerpo esponjoso, no de los cavernosos.",
    v: [
      "Cuerpos cavernosos=Dos cilindros eréctiles que dan la mayor parte de la rigidez",
      "Cuerpo esponjoso=Cilindro eréctil que rodea la uretra y se ensancha en el glande",
      "Prepucio=Piel que cubre el glande en parte o del todo",
      "Próstata=Glándula bajo la vejiga que rodea el inicio de la uretra",
      "Emisión=Momento en que el semen llega a la uretra, antes de salir",
      "Glándulas de Cowper=Segregan el líquido preeyaculatorio",
      "Homología=Origen embrionario común de dos órganos",
      "Veale et al. (2015)=Reunieron medidas del pene tomadas por profesionales"
    ],
    g: [
      "El glande del pene es la prolongación del cuerpo ___.|esponjoso|cavernoso|prostático",
      "El escroto es homólogo de los labios ___.|mayores|menores|vestibulares",
      "La próstata es homóloga de las glándulas de ___.|Skene|Bartolino|Cowper",
      "La glándula que rodea el inicio de la uretra es la ___.|próstata|de Cowper|vesícula seminal",
      "El líquido preeyaculatorio neutraliza la ___ de la uretra.|acidez|temperatura|presión"
    ],
    tf: [
      "El líquido preeyaculatorio puede contener espermatozoides móviles.|V",
      "El glande del pene procede de los cuerpos cavernosos.|F|Pertenece al cuerpo esponjoso, que rodea la uretra y se ensancha en su extremo.",
      "Que dos órganos sean homólogos significa que uno es la versión incompleta del otro.|F|Significa que comparten origen embrionario, aunque difieran en forma o función.",
      "La próstata crece con la edad y puede dificultar la salida de la orina.|V"
    ],
    q: [
      "Andrés, de 27 años, evita duchas y citas por el tamaño de su pene, que está cerca de la media. ¿Qué conviene trabajar?|La vergüenza y la evitación|Un alargamiento quirúrgico|Una mejora de la erección|Se informa y se valora la imagen corporal. Lo que limita su vida no son los centímetros.",
      "Una pareja confía en que «antes de eyacular no sale nada». ¿Qué halló el estudio de Killick et al. (2011)?|Espermatozoides en varios voluntarios|Ningún espermatozoide en las muestras|Solo espermatozoides inmóviles|Los hallaron en 11 de 27 voluntarios. Es un estudio pequeño, pero desmiente esa idea.",
      "¿De qué estructura masculina son homólogos los bulbos vestibulares?|Del cuerpo esponjoso|De los cuerpos cavernosos|De las glándulas de Cowper|Los cuerpos cavernosos son homólogos de los cuerpos del clítoris.",
      "Alguien pretende adivinar el tamaño del pene por la estatura. ¿Qué indican los datos de Veale?|Una relación de baja a moderada|Una relación casi perfecta|Una relación inversa y fuerte|Las correlaciones estuvieron entre 0,2 y 0,6. La altura no permite adivinar el tamaño."
    ],
    inc: [
      "Sobre el tamaño del pene|Está demostrado que crece con cada generación|Quien pide alargarlo suele tener una medida normal|Las medidas de Veale las tomaron profesionales|Un metaanálisis halló más longitud con los años, pero cambian los métodos y los voluntarios. No está claro."
    ],
    seq: [],
    cls: [
      "Estructuras homólogas|Masculina: escroto; cuerpo esponjoso; próstata|Femenina: labios mayores; bulbos vestibulares; glándulas de Skene"
    ] }
] }
);

// SAIMAP Psicología · Sexología · Unidades 05–08
window.COURSE.units.push(
{ n: 5, t: "Mapas de la respuesta sexual", cap: 2, pir: "alta", mods: [
  { t: "Masters y Johnson: cuatro fases",
    tip: "Ellis distinguió tumescencia y detumescencia. En 1966, Masters y Johnson describieron cuatro fases a partir de la observación en el laboratorio: excitación, meseta, orgasmo y resolución. Las explican la vasocongestión, que acumula sangre, y la miotonía, que aumenta la tensión muscular. Su modelo no incluye el deseo ni da peso a la relación o a la satisfacción.",
    v: [
      "Respuesta sexual=Cambios físicos y psicológicos que acompañan a la excitación hasta volver al reposo",
      "Tumescencia=Momento descrito por Ellis en el que se acumula la tensión",
      "Detumescencia=Momento descrito por Ellis en el que la tensión se descarga",
      "Vasocongestión=Acumulación de sangre en los tejidos",
      "Miotonía=Aumento de la tensión muscular en todo el cuerpo",
      "Vasoconstricción=Estrechamiento de los vasos, contrario a lo que ocurre en la excitación",
      "Meseta=Fase en la que la excitación se mantiene alta antes del orgasmo",
      "Resolución=Fase en la que el cuerpo vuelve poco a poco al reposo"
    ],
    g: [
      "El primer intento de ordenar la respuesta sexual por fases fue el de ___.|Ellis|Kaplan|Basson",
      "En el modelo de Masters y Johnson, la lubricación aparece en la fase de ___.|excitación|meseta|resolución",
      "Las contracciones musculares rítmicas son propias de la fase de ___.|orgasmo|meseta|excitación",
      "En los hombres, Masters y Johnson propusieron ___ de respuesta.|un solo patrón|dos patrones|varios patrones",
      "El modelo de Masters y Johnson se basó en la ___.|observación en laboratorio|experiencia en consulta|encuesta a enfermeras"
    ],
    tf: [
      "En las mujeres, Masters y Johnson describieron también una excitación alta que no termina en orgasmo.|V",
      "La primera fase del modelo de Masters y Johnson es el deseo.|F|Su primera fase es la excitación. El deseo lo incorporó Kaplan en 1979.",
      "La miotonía se limita a los músculos de la zona genital.|F|La tensión muscular aumenta en todo el cuerpo, no solo en los genitales.",
      "Masters y Johnson hallaron que las respuestas de hombres y mujeres se parecen más de lo que se suponía.|V"
    ],
    q: [
      "Rocío completa las cuatro fases en sus encuentros, pero se siente sola y presionada. ¿Qué crítica al modelo de Masters y Johnson ilustra?|Olvida la relación y la satisfacción|Usa una muestra poco representativa|Impone un mismo orden de las fases|Describir lo que hace el cuerpo no equivale a describir la experiencia de la persona.",
      "¿Por qué la muestra de Masters y Johnson limita sus conclusiones?|Llegaban al orgasmo en un laboratorio|Acudían a consulta por una disfunción|Eran enfermeras de un solo hospital|Eran personas voluntarias con esa capacidad, así que no representan a toda la población.",
      "¿En qué se parecen la tumescencia de Ellis y la vasocongestión?|Los genitales se llenan de sangre|La tensión acumulada se descarga|Se midieron en un laboratorio|En la tumescencia se acumula tensión y los genitales se llenan de sangre. Ellis no hizo mediciones de laboratorio.",
      "¿Qué aportó a la clínica el modelo de cuatro fases?|Términos para situar la dificultad|Una explicación del deseo escaso|Un criterio para medir la satisfacción|Dio un vocabulario común: desde entonces se puede preguntar en qué momento aparece la dificultad."
    ],
    inc: [
      "Sobre el modelo de Masters y Johnson|Incluye la satisfacción entre sus fases|Sitúa la meseta antes del orgasmo|Supone un mismo orden para todo el mundo|Sus fases son excitación, meseta, orgasmo y resolución. No da peso a la satisfacción."
    ],
    seq: [
      "Fases de Masters y Johnson|Excitación>Meseta>Orgasmo>Resolución"
    ],
    cls: [
      "Autor y aportación|Ellis: tumescencia; detumescencia; dos momentos|Masters y Johnson: meseta; resolución; medición en laboratorio"
    ] },
  { t: "Kaplan añade el deseo",
    tip: "Kaplan (1979) propuso tres fases: deseo, excitación y orgasmo. Añadió el deseo y suprimió la meseta. Tampoco incluyó la resolución. Si las fases son distintas, cada una puede fallar por separado, lo que ayudó a ordenar las disfunciones en el DSM. La fase indica dónde mirar, no por qué ocurre el problema.",
    v: [
      "Modelo trifásico=Esquema formado por deseo, excitación y orgasmo",
      "Kaplan (1979)=Terapeuta sexual que elaboró su esquema a partir de la experiencia clínica",
      "Deseo=Ganas o interés por la actividad sexual, primera fase para Kaplan",
      "Supresión de la meseta=Cambio de Kaplan, que no la distinguía bien de una excitación alta",
      "Secuencia de cinco fases=Combinación de los modelos de Kaplan y de Masters y Johnson",
      "Usandizaga (1990)=Ordenó la respuesta en preparación para la cópula, cópula y etapa posterior",
      "Schnarch (1991)=Entendió el deseo como una dimensión presente en todo el proceso",
      "Diferenciación=Capacidad de estar cerca de la pareja sin dejar de ser uno mismo"
    ],
    g: [
      "Kaplan suprimió la ___ porque no se distingue bien de una excitación alta.|meseta|resolución|detumescencia",
      "Para Schnarch, el deseo está presente ___.|en todo el proceso|solo en el inicio|solo tras el orgasmo",
      "El modelo de Usandizaga procede de la medicina ___.|reproductiva|psicosomática|forense",
      "La idea de Kaplan ayudó a ordenar en el DSM las ___ según la fase afectada.|disfunciones|parafilias|fantasías",
      "En la clasificación por fases del DSM, el ___ quedó aparte.|dolor|deseo|orgasmo"
    ],
    tf: [
      "La secuencia de deseo, excitación, meseta, orgasmo y resolución no es de Kaplan, sino una combinación de modelos.|V",
      "Kaplan mantuvo la resolución porque es un motivo frecuente de consulta.|F|No la incluyó entre sus fases: el retorno al reposo rara vez es motivo de consulta.",
      "Localizar la fase afectada basta para diagnosticar una disfunción sexual.|F|Hacen falta también duración, frecuencia y malestar.",
      "En las mujeres, el DSM-5-TR une deseo y excitación en un solo diagnóstico.|V"
    ],
    q: [
      "Elsa, de 44 años, tiene ganas y se excita con facilidad, pero no llega al orgasmo. ¿Qué idea de Kaplan ilustra?|Cada fase puede fallar por separado|El deseo falla antes que las demás|La meseta es una fase imprescindible|Si las fases son distintas, puede alterarse una y conservarse las otras.",
      "¿Qué informa la fase en la que aparece una dificultad sexual?|Dónde conviene mirar|Por qué se ha producido|Cuánto malestar provoca|La fase orienta la exploración, pero no explica la causa ni mide el malestar.",
      "¿Qué límite del modelo de Kaplan señala Schnarch?|Las ganas cambian durante el encuentro|El orgasmo puede llegar sin excitación|Las fases proceden de un laboratorio|El deseo no es una puerta que se cruza una vez: puede crecer, bajar o desaparecer mientras tanto.",
      "¿Qué deja fuera el modelo de Usandizaga?|El deseo y el sexo sin coito|La cópula y su preparación|La etapa posterior a la cópula|Se centra en el coito, desde la medicina reproductiva, y no recoge el deseo."
    ],
    inc: [
      "Sobre los cambios que introdujo Kaplan|Añadió la resolución como última fase|Situó el deseo como primera fase|Eliminó la meseta como fase propia|Su última fase es el orgasmo. La resolución es de Masters y Johnson."
    ],
    seq: [
      "Modelo de Kaplan|Deseo>Excitación>Orgasmo"
    ],
    cls: [
      "Modelo de la respuesta sexual|Kaplan: el deseo como primera fase; experiencia clínica|Usandizaga: preparación para la cópula; medicina reproductiva|Schnarch: diferenciación; deseo en todo el proceso"
    ] },
  { t: "Basson y el modelo circular",
    tip: "Basson (2000) propuso un modelo circular que parte de la neutralidad, no del rechazo. El deseo receptivo aparece después del estímulo y la excitación, y una buena experiencia refuerza la intimidad. No niega el deseo espontáneo, sino que sea la única entrada válida. Aceptar por miedo o insistencia no es deseo receptivo, sino coacción.",
    v: [
      "Basson (2000)=Autora que objetó que el deseo no siempre precede a la excitación",
      "Neutralidad=No se siente deseo en ese momento, pero hay apertura a la posibilidad",
      "Intimidad=Motivos para acercarse, como sentirse unida a la pareja",
      "Satisfacción=Cierre del círculo que facilita otro encuentro si la experiencia es buena",
      "Deseo espontáneo=Ganas que aparecen antes de cualquier estimulación",
      "Deseo receptivo=Ganas que surgen como respuesta a la estimulación y la excitación",
      "Coacción=Situación en la que falta libertad para decir que no",
      "Modelo circular=Esquema que va de la neutralidad a la satisfacción y vuelve a empezar"
    ],
    g: [
      "En el deseo receptivo, las ganas llegan ___ de la excitación.|después|antes|al margen",
      "El punto de partida del modelo de Basson es la ___.|neutralidad|aversión|excitación",
      "Basson se apoyó en lo que contaban muchas mujeres en relaciones ___.|largas|recientes|ocasionales",
      "Una experiencia satisfactoria refuerza la ___ y facilita otro encuentro.|intimidad|neutralidad|meseta",
      "El deseo que aparece «de la nada» se denomina ___.|espontáneo|receptivo|circular"
    ],
    tf: [
      "Basson niega que exista el deseo espontáneo.|F|Admite que puede aparecer en cualquier momento. Niega que sea la única entrada válida.",
      "En el modelo de Basson, la excitación puede preceder al deseo.|V",
      "Aceptar un encuentro por la insistencia de la pareja es una forma de deseo receptivo.|F|El deseo receptivo exige libertad para decir que no. Ceder a la presión indica coacción.",
      "Quien parte de la neutralidad puede parar en cualquier momento.|V"
    ],
    q: [
      "Amparo, de 50 años, apenas piensa en el sexo. Cuando ella y su marido se acarician con calma, se excita y le apetece seguir. ¿Qué describe su caso?|Un deseo receptivo|Un deseo ausente|Un deseo espontáneo|Las ganas aparecen como respuesta a un buen contexto. No sentirlas de antemano no basta para hablar de trastorno.",
      "Un terapeuta dice a su paciente: «Empieza, que ya te entrarán ganas». ¿Qué error comete?|No comprueba si decide con libertad|Confunde la neutralidad y la meseta|Olvida medir la frecuencia del deseo|El modelo no debe usarse para presionar. Antes hay que saber cómo se decide en esa pareja y qué pasa ante un no.",
      "¿Qué pregunta encaja mejor con el enfoque de Basson?|Qué ocurre si el contexto es bueno|Cuántas veces por semana tiene ganas|Cuánto tarda en llegar al orgasmo|Interesa si hay excitación, si aparece el interés y si la experiencia merece la pena.",
      "¿Qué objeción hizo Basson a los modelos lineales?|Suponen que el deseo va primero|Suponen que la excitación es breve|Suponen que el orgasmo es optativo|Muchas mujeres contaban que empezaban sin ganas especiales y que estas llegaban después."
    ],
    inc: [
      "Sobre el deseo receptivo|Parte de un rechazo inicial al encuentro|Aparece tras empezar a excitarse|Puede vivirse como «ahora me apetece»|El punto de partida es la neutralidad, abierta a la posibilidad, y no el rechazo."
    ],
    seq: [
      "Círculo de Basson|Neutralidad>Intimidad>Estímulo>Excitación>Deseo>Satisfacción"
    ],
    cls: [
      "Tipo de deseo|Espontáneo: aparece antes de la estimulación; lo recoge Kaplan; se siente sin un motivo claro|Receptivo: aparece durante la estimulación; lo recoge Basson; llega tras empezar a excitarse"
    ] },
  { t: "¿Qué modelo encaja con quién?",
    tip: "La regla «hombres lineales, mujeres circulares» no se confirma. En Sand y Fisher (2007), las respuestas se repartieron por igual entre tres modelos, y en Nowosielski et al. (2016) el más elegido fue uno compuesto, sin llegar a la mitad. Los modelos son mapas: cada uno responde a una pregunta. También hay hombres con deseo receptivo.",
    v: [
      "Sand y Fisher (2007)=Estudio con enfermeras cuyas respuestas se repartieron entre tres modelos",
      "Nowosielski et al. (2016)=Estudio polaco que ofrecía un modelo compuesto, el más elegido",
      "FSFI=Cuestionario de función sexual femenina",
      "Modelo compuesto=Esquema que reúne elementos de varios",
      "Asociación=Relación entre dos datos que no demuestra que uno cause el otro",
      "Mapa de Masters y Johnson=El más útil para saber qué cambia en el cuerpo y en qué orden",
      "Mapa de Kaplan=El más útil para saber en qué fase aparece la dificultad",
      "Mapa de Basson=El más útil para saber qué contexto y qué motivos facilitan el deseo"
    ],
    g: [
      "En el estudio polaco de Nowosielski, el modelo más elegido fue el ___.|compuesto|lineal|circular",
      "En Sand y Fisher, quienes elegían a Basson tenían puntuaciones más ___ en el FSFI.|bajas|altas|dispersas",
      "Aproximadamente una de cada ___ mujeres del estudio polaco no se reconoció en ningún modelo.|diez|tres|cincuenta",
      "Más de una cuarta parte de las mujeres del estudio polaco se reconoció en el modelo ___.|lineal|de Basson|de Ellis",
      "La muestra de Sand y Fisher estaba formada por ___.|enfermeras|estudiantes|pacientes"
    ],
    tf: [
      "El modelo más elegido en el estudio de Nowosielski reunió a más de la mitad de las mujeres.|F|Llegó al 40,8 %. Ningún modelo reunió a la mayoría.",
      "Una misma persona puede reconocerse en un modelo u otro según el día, la pareja y la edad.|V",
      "Los estudios confirman que los hombres son lineales y las mujeres, circulares.|F|Las mujeres se reparten entre varios modelos y también hay hombres con deseo receptivo.",
      "A veces el sufrimiento nace de creer que la propia respuesta sexual debería ser distinta.|V"
    ],
    q: [
      "¿Cómo se interpreta que quienes elegían a Basson puntuaran más bajo en el FSFI?|Como una asociación sin causa probada|Como prueba de que su deseo es anómalo|Como un efecto del deseo receptivo|Quizá quienes tienen dificultades se reconocen más en ese modelo, o el cuestionario valora más el deseo frecuente.",
      "Héctor, de 51 años, llega cansado y sin ganas. Su pareja lo abraza, se relajan y al rato le apetece. ¿A qué modelo se parece más su recorrido?|Al de Basson|Al de Kaplan|Al de Ellis|El deseo surge tras el contacto y la relajación. El modelo circular también puede describir a hombres.",
      "En consulta, ¿qué conviene hacer antes de mostrar los modelos?|Pedir el relato de un encuentro|Comprobar si cumple cada fase|Pasar un cuestionario de función|Primero la persona cuenta con sus palabras un encuentro reciente. Después se le muestran los esquemas.",
      "¿Por qué no deben generalizarse los porcentajes de estos dos estudios?|Sus muestras son muy concretas|Solo incluyeron a mujeres solteras|Se basaron en medidas genitales|Una muestra era de enfermeras y la otra, polaca. No representan a cualquier población."
    ],
    inc: [
      "Sobre los modelos entendidos como mapas|Uno de ellos responde a todas las preguntas|Destacan unos aspectos y omiten otros|No encajar en ninguno no es un fallo propio|Cada mapa sirve para algo distinto: el cuerpo, la fase de la dificultad o el contexto."
    ],
    seq: [
      "Uso de los modelos en consulta|Pedir el relato de un encuentro reciente>Mostrar los esquemas>Preguntar en cuál se reconoce>Comprobar si hay malestar y de dónde viene"
    ],
    cls: [
      "Estudio y resultado|Sand y Fisher: reparto por igual; muestra de enfermeras; uso del FSFI|Nowosielski et al.: modelo compuesto; muestra polaca"
    ] }
] },
{ n: 6, t: "Qué enciende y qué frena el deseo", cap: 2, pir: "media", mods: [
  { t: "Estímulos y sentidos",
    tip: "Un estímulo resulta erótico sobre todo por aprendizaje y por contexto. El tacto es el único sentido que puede producir excitación refleja, sin pensamiento erótico previo. La vista activa el interés en hombres y en mujeres, y no se ha identificado de forma concluyente ninguna feromona sexual humana. La repetición habitúa y el cambio recupera la respuesta.",
    v: [
      "Desencadenante externo=Llega por los sentidos, como una caricia o una voz",
      "Desencadenante interno=Nace de la propia mente, como un recuerdo o una expectativa",
      "Excitación refleja=Respuesta genital al tacto sin pensamiento erótico previo",
      "Zona sacra=Parte baja de la médula a la que llega la señal del tacto",
      "Feromona=Señal química entre individuos de una misma especie",
      "Habituación=Disminución de la respuesta ante algo que se repite",
      "Mitricheva et al. (2019)=Reunieron 61 estudios de neuroimagen con estímulos eróticos",
      "Yang y Schank (2006)=Siguieron a 186 mujeres y no confirmaron la sincronía de la regla"
    ],
    g: [
      "El único sentido que puede producir excitación refleja es el ___.|tacto|olfato|oído",
      "Un estímulo resulta erótico sobre todo por aprendizaje y por ___.|contexto|instinto|herencia",
      "En la revisión de Mitricheva, lo que más explicaba la activación cerebral era el ___.|tipo de estímulo|sexo de la persona|nivel de hormonas",
      "Tras la habituación, si aparece un cambio la respuesta se ___.|recupera|extingue|bloquea",
      "Una expectativa que excita es un desencadenante ___.|interno|externo|reflejo"
    ],
    tf: [
      "La vista excita a los hombres y apenas a las mujeres.|F|En neuroimagen, lo que menos explicaba la activación era el sexo de la persona. La vista no es una vía masculina.",
      "Una erección provocada por un roce puede aparecer sin deseo.|V",
      "Las feromonas sexuales humanas están bien identificadas, aunque su efecto es pequeño.|F|No se ha identificado de forma concluyente ninguna feromona sexual en los seres humanos.",
      "Un mismo perfume puede despertar el deseo o apagarlo según la historia de cada persona.|V"
    ],
    q: [
      "Dos compañeras de piso notan que sus reglas coinciden algunos meses. ¿Qué explicación es más sólida?|Sus ciclos distintos se solapan|Las feromonas igualan sus ciclos|La convivencia iguala sus hormonas|Los ciclos duran distinto y, tarde o temprano, coinciden. La sincronía no se ha confirmado.",
      "Jaime y Rosa llevan quince años juntos, repiten siempre el mismo guion y notan menos deseo. ¿Qué proceso puede explicarlo?|La habituación|El fin del vínculo|La excitación refleja|La respuesta a lo repetido disminuye. A veces basta con cambiar el momento, el lugar o la iniciativa.",
      "Los hombres consumen más imágenes eróticas. ¿Qué indica eso sobre el cerebro de las mujeres?|Nada sobre su capacidad de responder|Que responde menos a las imágenes|Que prefiere los estímulos táctiles|En el consumo influyen también la educación, la vergüenza y el tipo de material disponible.",
      "¿Qué recorrido sigue la excitación refleja?|De la piel a la médula y a los genitales|De la corteza visual a los genitales|De la memoria a la médula y a la piel|La señal del tacto llega a la zona sacra de la médula y desde allí vuelve a los genitales."
    ],
    inc: [
      "Sobre la habituación en una pareja|Para superarla hay que cambiar de pareja|Consiste en responder menos a lo repetido|No implica que se haya acabado el amor|La novedad puede venir del momento, del lugar o de quién toma la iniciativa."
    ],
    seq: [],
    cls: [
      "Tipo de desencadenante|Externo: una caricia; una voz; una imagen|Interno: un recuerdo; una expectativa; una fantasía"
    ] },
  { t: "Fantasías",
    tip: "Fantasear es común y no es síntoma de insatisfacción, en contra de lo que sostuvo Freud. Conviene separar fantasía, deseo y conducta: se puede imaginar algo que no se quiere vivir. En Joyal et al. (2015), «raro» significa poco frecuente, no patológico. Preocupan las fantasías egodistónicas e invasivas, y las que implican a menores o falta de consentimiento con intención de actuar.",
    v: [
      "Fantasía sexual=Imagen o historia mental que resulta excitante",
      "Plano del deseo=Responde a la pregunta «¿Qué me gustaría que ocurriera?»",
      "Plano de la conducta=Responde a la pregunta «¿Qué hago?»",
      "Egodistónica=Choca con los valores de la propia persona",
      "Invasiva=Aparece contra la voluntad de la persona",
      "Joyal et al. (2015)=Clasificaron 55 temas según su frecuencia estadística",
      "Leitenberg y Henning (1995)=Revisión que descartó que fantasear indique insatisfacción",
      "Lehmiller y Gormezano (2023)=Distinguen tres planos: lo imaginado, lo querido y lo que se hace"
    ],
    g: [
      "La idea de que solo fantasea la persona insatisfecha es de ___.|Freud|Joyal|Leitenberg",
      "En Joyal et al., los temas de sumisión y dominación resultaron ___ en ambos sexos.|comunes|raros|inusuales",
      "La pregunta «¿Qué imagino?» define ___.|la fantasía|el deseo|la conducta",
      "En el estudio de Joyal, «raro» quiere decir poco ___.|frecuente|saludable|aceptado",
      "Una fantasía que choca con los valores de la persona es ___.|egodistónica|parafílica|refleja"
    ],
    tf: [
      "Quien fantasea con algo quiere, en el fondo, que ocurra.|F|Fantasía y deseo son planos distintos. Se puede imaginar algo que no se desea vivir.",
      "Un hombre heterosexual puede fantasear con otro hombre sin que cambie su orientación.|V",
      "Contar las fantasías a la pareja es una obligación de sinceridad.|F|Es una opción. Cada pareja decide si quiere hablar de ello y con qué límites.",
      "Una fantasía sobre perder el control nunca puede usarse como señal de consentimiento.|V"
    ],
    q: [
      "Berta, de 33 años, sufre porque ciertas imágenes sexuales contrarias a sus valores aparecen contra su voluntad. ¿Qué justifica atenderlas?|Su carácter invasivo y el malestar|Su escasa frecuencia estadística|Su probable origen en un trauma|Importan el sufrimiento y que sean egodistónicas e invasivas. Lo infrecuente no es patológico por sí mismo.",
      "Gonzalo imagina a veces un encuentro con una persona desconocida, pero no querría vivirlo. ¿En qué plano se queda?|En el de la fantasía|En el del deseo|En el de la conducta|Lo imagina, pero no quiere que ocurra ni lo busca. En la imaginación controla lo que pasa.",
      "¿En qué caso la prioridad es proteger a posibles víctimas?|Falta de consentimiento e intención de actuar|Escenas de sumisión que resultan agradables|Escenas con otra persona que no es la pareja|También cuando implican a menores y hay intención de actuar. Hace falta ayuda especializada.",
      "¿Qué mostró la revisión de Leitenberg y Henning (1995)?|Que no son síntoma de carencia|Que predicen la conducta futura|Que revelan la orientación sexual|Fantasear es común y no señala insatisfacción, en contra de la idea de Freud."
    ],
    inc: [
      "Sobre las fantasías en terapia sexual|El paciente debe contarlas para avanzar|Pueden ayudar a centrarse en lo erótico|Nadie está obligado a tenerlas|Son un recurso posible, pero nadie está obligado a tenerlas ni a contarlas."
    ],
    seq: [],
    cls: [
      "Tres planos distintos|Fantasía: imaginar un encuentro; recrear un recuerdo en la mente|Deseo: querer que el encuentro ocurra de verdad|Conducta: buscar el encuentro; acudir a una cita"
    ] },
  { t: "Control dual: acelerador y freno",
    tip: "Bancroft y Janssen (2000) explican la respuesta sexual como el equilibrio entre dos sistemas relativamente independientes: excitación (SES) e inhibición (SIS). No son los polos de una misma línea. El SIS1 recoge el miedo a fallar y el SIS2, el miedo a las consecuencias. En consulta hay que preguntar también qué frena. El freno no es un defecto: protege.",
    v: [
      "Control dual=Modelo que explica la respuesta como equilibrio entre dos sistemas",
      "SES=Sistema que detecta los estímulos eróticos y activa la respuesta",
      "SIS=Sistema que detecta amenazas y reduce la respuesta",
      "SIS1=Inhibición por miedo a fallar",
      "SIS2=Inhibición por miedo a las consecuencias",
      "Bancroft y Janssen (2000)=Autores que propusieron el modelo del acelerador y el freno",
      "Janssen y Bancroft (2023)=Revisión de 152 artículos sobre el modelo",
      "Inhibición alta=Patrón que se relaciona con más dificultades sexuales"
    ],
    g: [
      "El control dual entiende la excitación y la inhibición como ___.|dos sistemas|dos polos|dos fases",
      "El pensamiento «¿y si vuelvo a perder la erección?» es propio del ___.|SIS1|SIS2|SES",
      "La excitación alta con inhibición baja se relaciona con más ___.|conductas de riesgo|problemas de erección|dolor en el coito",
      "Ante una situación peligrosa o no deseada, el freno resulta ___.|protector|patológico|irrelevante",
      "SIS1 y SIS2 se distinguieron en estudios con ___.|hombres|mujeres|parejas"
    ],
    tf: [
      "Una misma persona puede tener muy sensibles tanto el acelerador como el freno.|V",
      "A mayor excitación sexual, menor inhibición, porque son extremos de una misma dimensión.|F|Son dos sistemas relativamente independientes. Los dos pueden ser altos a la vez.",
      "El miedo a un embarazo o a una infección corresponde al SIS1.|F|Es miedo a las consecuencias, es decir, SIS2. El SIS1 es el miedo a fallar.",
      "El perfil de excitación e inhibición no permite predecir lo que hará una persona concreta.|V"
    ],
    q: [
      "Andrés está excitado, pero deja de responder al pensar que los vecinos pueden oírlos. ¿Qué factor describe mejor su caso?|SIS2|SIS1|SES|Teme las consecuencias de ser oído, no fallar en su respuesta.",
      "Olga se excita en vacaciones, pero no en casa, donde duerme poco y arrastra discusiones. ¿Por dónde conviene empezar?|Por reducir lo que la frena|Por añadir estímulos eróticos|Por fijar una frecuencia semanal|Su acelerador funciona. Pisarlo más sirve de poco si el freno sigue puesto.",
      "¿Qué pregunta añade el control dual a la consulta?|¿Qué te frena?|¿Qué imaginas?|¿Qué te falta?|Además de lo que excita, hay que explorar lo que inhibe, como el cansancio, la vergüenza o el dolor.",
      "Si uno de los frenos es el dolor o la coacción, ¿qué procede?|Atender la causa del freno|Aprender a ignorar el freno|Compensarlo con más estímulos|En esos casos no se trata de aprender a ignorar el freno, sino de atender lo que lo provoca."
    ],
    inc: [
      "Sobre el modelo de control dual|El freno es un defecto que hay que eliminar|Los frenos pueden diferir en una misma pareja|La falta de respuesta puede tener dos orígenes|El freno protege. Es un problema si se activa en un contexto seguro o apenas se activa ante un riesgo real."
    ],
    seq: [],
    cls: [
      "Acelerador y dos frenos|Acelerador (SES): caricias agradables; un recuerdo erótico|Freno SIS1: miedo a perder la erección; temor a no responder|Freno SIS2: temor a un embarazo; temor a una infección; temor a que los oigan"
    ] },
  { t: "Hombres y mujeres: cuánto se diferencian",
    tip: "El impulso sexual medio es mayor en los hombres, con una g de 0,69, pero las distribuciones se solapan mucho y la cifra no aclara la causa. Una diferencia de medias no describe a cada persona. La brecha del orgasmo cambia con la orientación: las lesbianas llegan más que las heterosexuales, lo que apunta a que cuenta mucho lo que ocurre en el encuentro.",
    v: [
      "Impulso sexual=Se mide por la frecuencia de pensamientos, deseos y conductas",
      "Frankenbach et al. (2022)=Metaanálisis de 211 estudios que comparó a hombres y mujeres",
      "Solapamiento=Zona común de dos distribuciones con medias distintas",
      "Sesgo de respuesta=Contar algo distinto de lo que se siente por cómo será juzgado",
      "Incongruencia moral=Malestar por hacer algo que uno mismo desaprueba",
      "Brecha del orgasmo=Diferencia entre hombres y mujeres en la frecuencia con que llegan al clímax",
      "Frederick et al. (2018)=Compararon la frecuencia del orgasmo según la orientación",
      "Adicción percibida=Sentirse enganchado a la pornografía, sin que equivalga a un diagnóstico"
    ],
    g: [
      "Una g de 0,69 en impulso sexual es una diferencia entre ___.|media y grande|nula y pequeña|pequeña y media",
      "Con una g de 0,69, la zona común de las dos curvas teóricas ronda el ___.|73 %|50 %|27 %",
      "Alrededor de una de cada ___ mujeres superaría en impulso al hombre medio.|cuatro|veinte|cien",
      "La asociación entre consumo de pornografía y problemas de erección es ___.|débil o nula|fuerte y clara|alta y causal",
      "En Frederick et al., las mujeres que más llegaban al orgasmo eran las ___.|lesbianas|bisexuales|heterosexuales"
    ],
    tf: [
      "El metaanálisis de Frankenbach demuestra que la diferencia de impulso sexual es de origen hormonal.|F|Describe la diferencia, pero no aclara cuánto se debe a la biología y cuánto a la educación.",
      "En una pareja formada por una mujer y un hombre, es perfectamente posible que ella desee más.|V",
      "Quien se siente adicto a la pornografía cumple por ello un diagnóstico.|F|Sentirse adicto no equivale a un diagnóstico. Influyen también la religiosidad y la incongruencia moral.",
      "La asociación más constante del consumo de pornografía es con una menor satisfacción sexual.|V"
    ],
    q: [
      "Un orientador asegura a Teresa que su marido tendrá más deseo que ella «porque es hombre». ¿Qué error comete?|Aplica una media a un caso concreto|Confunde la fantasía con el deseo|Toma una correlación por una causa|Los grupos se solapan mucho. Conocer el sexo de alguien no permite adivinar su deseo.",
      "¿Qué comparación apunta a que la brecha del orgasmo no depende solo del cuerpo femenino?|Lesbianas y mujeres heterosexuales|Hombres gais y hombres bisexuales|Hombres heterosexuales y hombres gais|Si dependiera solo del cuerpo, las lesbianas no llegarían más que las heterosexuales.",
      "Íñigo ve poca pornografía, pero la considera inmoral y se siente adicto. ¿Qué concepto ayuda a entenderlo?|La incongruencia moral|La habituación sexual|La inhibición por SIS2|Hace algo que él mismo desaprueba, y eso se relaciona con la percepción de adicción.",
      "¿Qué objeción clara tiene la pornografía como educación sexual?|Omite los acuerdos y la protección|Provoca problemas de erección|Reduce el deseo hacia la pareja|También suele omitir el tiempo que requiere un encuentro real."
    ],
    inc: [
      "Sobre la brecha del orgasmo|Se debe a un único factor ya conocido|Varía entre las propias mujeres|Puede influir si se estimula el clítoris|El estudio muestra asociaciones y no permite atribuir la diferencia a un único factor."
    ],
    seq: [],
    cls: [
      "Qué permiten afirmar los datos|Respaldado: media de impulso mayor en hombres; grupos muy solapados|No respaldado: origen solo hormonal; todos los hombres desean más; sentirse adicto es un diagnóstico"
    ] }
] },
{ n: 7, t: "Qué hace el cuerpo durante el sexo", cap: 2, pir: "media", mods: [
  { t: "Excitación: sangre, nervios y lubricación",
    tip: "La erección es ante todo un fenómeno vascular: el óxido nítrico aumenta el GMPc, el músculo liso se relaja y la sangre queda retenida. En ella predomina el parasimpático. La PDE5 degrada el GMPc y el sildenafilo la frena, sin crear deseo. La lubricación es sobre todo un trasudado de la pared vaginal, no una secreción de las glándulas de Bartolino.",
    v: [
      "Óxido nítrico=Sustancia que se libera al activarse los nervios del pene",
      "GMPc=Molécula mensajera que lleva a la relajación del músculo liso",
      "PDE5=Enzima que degrada el GMPc y cuya acción frena el sildenafilo",
      "Vía reflexógena=Parte del tacto en la zona genital y depende del nivel S2–S4",
      "Vía psicógena=Parte de pensamientos, imágenes o recuerdos y depende del nivel T11–L2",
      "Trasudado vaginal=Líquido que se filtra por la pared congestionada y lubrica",
      "Efecto tienda=Ensanchamiento interno de la vagina con elevación del útero",
      "Plataforma orgásmica=Tercio externo de la vagina congestionado y estrechado"
    ],
    g: [
      "La erección del pene es, ante todo, un fenómeno ___.|vascular|muscular|hormonal",
      "En la erección predomina el sistema nervioso ___.|parasimpático|simpático|somático",
      "Los cuerpos cavernosos llenos comprimen las ___ y la sangre queda retenida.|venas|arterias|glándulas",
      "Al avanzar la excitación, el clítoris se ___ bajo su capuchón.|retrae|despliega|ensancha",
      "El sildenafilo prolonga la señal porque frena ___.|la PDE5|el GMPc|el óxido nítrico"
    ],
    tf: [
      "La lubricación procede principalmente de las glándulas de Bartolino.|F|Procede sobre todo de un trasudado que se filtra por la pared vaginal congestionada.",
      "Tras una lesión medular pueden conservarse las erecciones por contacto y perderse las provocadas por fantasías.|V",
      "En la excitación, las arterias que llevan sangre a los genitales se estrechan.|F|Se dilatan. El estrechamiento sería vasoconstricción, no vasocongestión.",
      "Que el clítoris deje de verse no significa que la excitación haya bajado.|V"
    ],
    q: [
      "Tras una lesión medular, Damián tiene erecciones con fantasías, pero no con el contacto. ¿Qué vía conserva?|La psicógena, T11–L2|La reflexógena, S2–S4|La somática, S2–S4|Los pensamientos y las imágenes actúan por la vía dorsolumbar. El tacto genital usa la vía sacra.",
      "¿Qué ocurre inmediatamente después de aumentar el GMPc?|Se relaja el músculo liso|Se libera el óxido nítrico|Se comprimen las venas|El óxido nítrico es anterior. La compresión de las venas llega al final, con los cuerpos cavernosos llenos.",
      "¿Por qué se entiende que la ansiedad dificulte la erección?|En ella predomina el parasimpático|En ella predomina el simpático|En ella predomina el sistema somático|El parasimpático es la rama asociada al reposo, y la alarma va en sentido contrario.",
      "Un hombre sin deseo pide sildenafilo para recuperarlo. ¿Qué hay que explicarle?|Que no crea deseo|Que actúa sobre el deseo|Que sirve sin excitación|Facilita la erección cuando ya hay excitación. Necesita valoración médica y está contraindicado con nitratos y «poppers»."
    ],
    inc: [
      "Sobre la lubricación vaginal|Es una buena medida del interés sexual|Varía con las hormonas y la medicación|Depende del tiempo de estimulación|Se puede desear mucho y lubricar poco, y también lo contrario."
    ],
    seq: [
      "Cadena de la erección|Un estímulo activa los nervios del pene>Se libera óxido nítrico>Aumenta el GMPc>Se relaja el músculo liso y se abren las arterias>Los cuerpos cavernosos se llenan y comprimen las venas"
    ],
    cls: [
      "Vía de la erección|Reflexógena: tacto genital; S2–S4; nivel sacro|Psicógena: imágenes y recuerdos; T11–L2; nivel dorsolumbar"
    ] },
  { t: "El orgasmo",
    tip: "Orgasmo y eyaculación suelen ocurrir juntos, pero pueden separarse. La eyaculación tiene dos momentos: la emisión, simpática y con sensación de inevitabilidad, y la expulsión, somática por el nervio pudendo. No hay un orgasmo vaginal maduro y otro clitoridiano inmaduro: esa jerarquía procede de Freud y carece de apoyo. Un encuentro puede ser satisfactorio sin orgasmo.",
    v: [
      "Orgasmo=Experiencia mental de placer intenso con contracciones del suelo pélvico",
      "Emisión=Primer momento, en el que el semen pasa a la uretra",
      "Expulsión=Segundo momento, en el que el semen sale al exterior",
      "Inevitabilidad=Sensación de que la eyaculación ya no puede detenerse",
      "Nervio pudendo=Vía somática que controla los músculos de la expulsión",
      "Glándulas de Skene=Origen de la eyaculación femenina, junto a la uretra",
      "Squirting=Salida abundante de un líquido claro procedente de la vejiga",
      "Point and shoot=Regla para recordar que la erección es parasimpática y la emisión, simpática"
    ],
    g: [
      "La emisión del semen depende del sistema ___.|simpático|parasimpático|somático",
      "La expulsión del semen depende del sistema ___.|somático|simpático|parasimpático",
      "La regla «point and shoot» deja fuera la ___.|expulsión|emisión|erección",
      "Las contracciones del orgasmo se separan al principio por unos ___ segundos.|0,8|3,5|8",
      "La jerarquía entre orgasmo vaginal y clitoridiano procede de ___.|Freud|Kaplan|Masters y Johnson"
    ],
    tf: [
      "Toda la eyaculación está controlada por el sistema parasimpático.|F|La emisión es simpática y la expulsión, somática. El parasimpático predomina en la erección.",
      "Puede haber eyaculación con poco placer.|V",
      "La eyaculación femenina y el «squirting» son el mismo fenómeno.|F|La primera es escasa y procede de las glándulas de Skene. El segundo es abundante y procede de la vejiga.",
      "En el orgasmo femenino se contraen la plataforma orgásmica, el útero y el suelo pélvico.|V"
    ],
    q: [
      "Tras una operación de próstata, Eladio tiene orgasmos sin expulsar semen. ¿Qué ilustra su caso?|Orgasmo y eyaculación se separan|Emisión y orgasmo son lo mismo|Sin semen no hay orgasmo real|La eyaculación es la salida del semen y el orgasmo, la experiencia. Suelen coincidir, pero son distintos.",
      "¿Qué sensaciones se aprende a reconocer en las técnicas para la eyaculación precoz?|Las previas a la inevitabilidad|Las que acompañan a la emisión|Las que acompañan a la expulsión|Después de la sensación de inevitabilidad ya no hay margen para detener la eyaculación.",
      "¿Qué estado tiene la hipótesis de Baker y Bellis sobre la retención de esperma?|Carece de respaldo firme|Cuenta con amplio consenso|Está probada en laboratorio|Se hizo popular, pero no tiene respaldo firme. La función evolutiva del orgasmo femenino sigue abierta.",
      "En Herbenick et al. (2018), ¿a qué porcentaje de mujeres le bastaba la penetración para llegar al orgasmo?|Al 18,4 %|Al 36,6 %|Al 65,2 %|El 36,6 % consideraba necesaria la estimulación del clítoris y otro 36 % lo vivía mejor con ella."
    ],
    inc: [
      "Sobre la emisión|Está controlada por el nervio pudendo|En ella se contrae la próstata|Coincide con la inevitabilidad|El nervio pudendo interviene en la expulsión. La emisión depende del simpático, T11–L2."
    ],
    seq: [
      "Eyaculación paso a paso|Se contraen deferentes, próstata y vesículas>El semen pasa a la uretra>Se contraen los músculos del suelo pélvico>El semen sale al exterior"
    ],
    cls: [
      "Control nervioso|Parasimpático: erección; «point»|Simpático: emisión; «shoot»; T11–L2|Somático: expulsión; nervio pudendo"
    ] },
  { t: "Después: resolución y período refractario",
    tip: "En la resolución el cuerpo vuelve al reposo, con o sin orgasmo. En los hombres incluye un período refractario muy variable, de minutos a días, que se alarga con la edad y no es una disfunción. El papel causal de la prolactina se discute. En las mujeres no hay un período refractario fisiológico general, pero la posibilidad de varios orgasmos no debe convertirse en exigencia.",
    v: [
      "Período refractario=Tiempo tras el orgasmo en que un hombre no puede tener otra erección u orgasmo",
      "Prolactina=Hormona que sube tras el orgasmo y cuyo papel causal se discute",
      "Hipersensibilidad del glande=Vuelve molesto el contacto directo con el clítoris tras el orgasmo",
      "Tristeza poscoital=Ganas de llorar, vacío o irritabilidad tras un encuentro deseado",
      "Pesadez pélvica=Molestia pasajera tras una excitación prolongada sin orgasmo",
      "Envejecimiento=Factor que alarga el tiempo de espera tras el orgasmo masculino",
      "Resolución=Vuelta al reposo, en la que la sangre abandona los tejidos congestionados",
      "Orgasmos múltiples=Posibilidad de algunas mujeres si la estimulación continúa"
    ],
    g: [
      "Con la edad, el período refractario se ___.|alarga|acorta|suprime",
      "La hormona más citada como posible causa del período refractario es la ___.|prolactina|serotonina|dopamina",
      "La duración del período refractario va de ___.|minutos a días|segundos a minutos|días a semanas",
      "Tras el orgasmo, muchas mujeres notan una ___ del glande del clítoris.|hipersensibilidad|insensibilidad|inflamación",
      "La tristeza poscoital suele ser frecuente y ___.|breve|progresiva|crónica"
    ],
    tf: [
      "Un período refractario largo indica falta de atracción hacia la pareja.|F|Es normal y muy variable. No indica falta de deseo ni de atracción.",
      "La resolución puede producirse sin que haya habido orgasmo.|V",
      "Está demostrado que la subida de prolactina causa el período refractario.|F|La subida está descrita, pero su papel causal se discute. El mecanismo no está aclarado.",
      "La tristeza poscoital puede aparecer después de un encuentro deseado y agradable.|V"
    ],
    q: [
      "Fermín, de 62 años, tiene una primera erección firme, pero ya no puede repetir a los pocos minutos. Está satisfecho. ¿Qué es lo más probable?|Un período refractario más largo|Un trastorno eréctil adquirido|Un descenso del deseo sexual|El período refractario se alarga con la edad y no es una disfunción.",
      "Tras excitarse sin llegar al orgasmo, Luis dice a su novia que «no puede quedarse así». ¿Qué es correcto?|Es molesto, pero no obliga a nadie|Es dañino y conviene evitarlo|Es raro y exige atención médica|Puede notarse pesadez en la pelvis. Es pasajera, no hace daño y no obliga a continuar.",
      "Un hombre de 60 años tarda más en repetir. ¿Qué dato añadido aconsejaría consultar?|Que empiece a fallar la primera erección|Que la espera varíe de un día a otro|Que sienta sueño después del orgasmo|Un fallo nuevo y mantenido de la primera erección debe valorarse, también por la salud del corazón.",
      "¿Cuándo conviene explorar una tristeza poscoital?|Cuando se repite o causa malestar|Cuando surge una sola vez y cede|Cuando dura unos pocos minutos|También si hay detrás un encuentro no deseado, violencia o un estado de ánimo bajo."
    ],
    inc: [
      "Sobre lo que ocurre tras el orgasmo|Las mujeres tienen un período refractario|El pulso y la respiración descienden|Querer estar a solas no mide el afecto|En las mujeres no existe un período refractario fisiológico general."
    ],
    seq: [],
    cls: [
      "Después del orgasmo|Hombres: período refractario; pérdida de la erección|Mujeres: hipersensibilidad del glande del clítoris; posibilidad de más de un orgasmo"
    ] },
  { t: "Cerebro, genitales y consentimiento",
    tip: "La respuesta sexual depende de una red de regiones, no de un centro único. La concordancia entre lo que se siente y lo que registran los genitales es mayor en los hombres, pero no es perfecta en nadie. Ante un desacuerdo, informa del deseo lo que dice la persona. Que el cuerpo responda, también en una agresión, no significa desear ni consentir.",
    v: [
      "Concordancia sexual=Grado en que coinciden la excitación sentida y la respuesta genital",
      "Consentimiento=Decisión libre que solo la persona puede comunicar y puede retirar",
      "Hipotálamo=Región que coordina la respuesta hormonal y corporal",
      "Amígdala=Región que valora la importancia emocional del estímulo",
      "Estriado=Región que interviene en la motivación y la recompensa",
      "Ínsula y corteza cingulada=Ayudan a percibir las sensaciones del cuerpo y a unirlas a la emoción",
      "Dopamina=Sustancia que facilita la respuesta sexual, como las melanocortinas",
      "Serotonina=Sustancia que suele frenar la respuesta sexual"
    ],
    g: [
      "La importancia emocional de un estímulo la valora sobre todo ___.|la amígdala|el estriado|el hipotálamo",
      "Durante la respuesta sexual, el control de algunas regiones frontales ___.|baja|aumenta|se mantiene",
      "En Chivers et al., la correlación media entre lo sentido y lo genital fue mayor en ___.|los hombres|las mujeres|los mayores",
      "Si cuerpo y palabra no coinciden, informa sobre el deseo lo que ___.|dice la persona|muestra el cuerpo|registra el aparato",
      "Muchos antidepresivos alteran la función sexual al aumentar la ___.|serotonina|dopamina|prolactina"
    ],
    tf: [
      "En los hombres, la erección y el deseo coinciden siempre.|F|La correlación media fue de 0,66, no perfecta. Hay erecciones sin deseo y deseo sin erección.",
      "El consentimiento puede retirarse aunque el cuerpo siga excitado.|V",
      "Una concordancia baja indica que las mujeres no saben lo que sienten.|F|No es una avería ni significa eso. El deseo lo expresa la persona, no sus genitales.",
      "Durante una agresión sexual puede haber lubricación, erección e incluso orgasmo sin deseo.|V"
    ],
    q: [
      "Raquel cuenta con mucha culpa que lubricó durante una agresión sexual. ¿Qué conviene explicarle?|Fue un reflejo y no indica deseo|Fue un deseo que aún no reconoce|Fue un consentimiento solo parcial|Son respuestas automáticas del cuerpo. No convierten la agresión en deseada ni restan responsabilidad al agresor.",
      "¿Cuándo conviene decir a una víctima que el cuerpo puede responder de forma refleja?|Sin esperar a que lo pregunte|Solo si ella misma lo pregunta|Una vez terminada la terapia|Muchas personas no se atreven a preguntarlo, y la información alivia una fuente concreta de culpa.",
      "¿Qué dos medidas compara la concordancia sexual?|Excitación sentida y respuesta genital|Deseo sexual y frecuencia de orgasmos|Respuesta genital y actividad cerebral|Es el grado de coincidencia entre lo que la persona dice sentir y lo que registran los aparatos.",
      "¿Por qué se considera normal una concordancia imperfecta?|No es completa en ningún sexo|Solo se da en las agresiones|Desaparece al llegar al orgasmo|Es mayor en los hombres, pero tampoco en ellos es perfecta. No es una avería."
    ],
    inc: [
      "Sobre el cerebro y la respuesta sexual|Hay un único centro cerebral del sexo|La corteza visual procesa las imágenes|Las melanocortinas facilitan la respuesta|Participa una red de regiones, como el hipotálamo, la amígdala, el estriado y la ínsula."
    ],
    seq: [],
    cls: [
      "Efecto sobre la respuesta sexual|Facilita: dopamina; melanocortinas|Dificulta: serotonina; observarse y evaluarse"
    ] }
] },
{ n: 8, t: "La mente y la pareja en las dificultades sexuales", cap: 3, pir: "alta", mods: [
  { t: "Lo que predispone, precipita y mantiene",
    tip: "Los factores predisponentes aumentan la vulnerabilidad, los precipitantes coinciden con el inicio y los mantenedores impiden la recuperación. Se trata primero lo que mantiene el problema, porque ocurre ahora y se puede cambiar. Un mismo hecho puede ocupar lugares distintos y el origen suele ser mixto. Ningún factor es un destino.",
    v: [
      "Factor predisponente=Elemento previo que aumenta la vulnerabilidad",
      "Factor precipitante=Suceso que coincide con el inicio y desencadena el problema",
      "Factor mantenedor=Elemento actual que impide la recuperación",
      "Guion sexual=Ideas aprendidas sobre cómo debe ser un encuentro",
      "Guion rígido=El que solo admite una manera de tener un encuentro",
      "Ansiedad de ejecución=Miedo a no responder o a no «rendir»",
      "Origen mixto=Suma de elementos físicos, psicológicos y de relación",
      "Peplau et al. (2009)=Preguntaron si la imagen corporal perjudicaba la vida sexual"
    ],
    g: [
      "La pregunta «¿Por qué sigue?» corresponde a los factores ___.|mantenedores|precipitantes|predisponentes",
      "Una educación sexual restrictiva es un factor ___.|predisponente|precipitante|mantenedor",
      "La pregunta «¿Por qué entonces?» corresponde a los factores ___.|precipitantes|mantenedores|predisponentes",
      "En Peplau et al., el grupo que más decía que su imagen corporal perjudicaba su vida sexual era el de ___.|hombres gais|mujeres lesbianas|mujeres heterosexuales",
      "Si solo vale el encuentro con penetración y orgasmo, el guion sexual es ___.|rígido|receptivo|compartido"
    ],
    tf: [
      "El suceso que inició una dificultad sexual es su principal factor mantenedor.|F|El suceso inicial es el precipitante. El mantenedor actúa ahora e impide la recuperación.",
      "Un fármaco puede desencadenar un problema de erección que después mantiene el miedo a que se repita.|V",
      "Ser una persona religiosa es, por sí mismo, causa de dificultades sexuales.|F|Cuenta cómo se vive: una fe puede ir acompañada de culpa o de serenidad.",
      "Dividir los casos en orgánicos y psicológicos simplifica demasiado, porque a menudo el origen es mixto.|V"
    ],
    q: [
      "Adela dejó de tener relaciones en el posparto. Ya recuperada, evita el contacto por miedo al dolor. ¿Qué papel tuvo el posparto?|Precipitante|Mantenedor|Predisponente|Coincidió con el inicio. Lo que mantiene ahora el problema es la evitación.",
      "Óscar creció oyendo que el deseo es vergonzoso, falló una noche de estrés y ahora rehúye a su pareja. Descartadas causas médicas, ¿por dónde se empieza?|Por la evitación actual|Por la educación recibida|Por la noche del fallo|Se trata primero lo que mantiene el problema. La historia ayuda a comprender, pero no se puede cambiar.",
      "¿Para qué sirve sobre todo identificar los factores predisponentes?|Para entender la historia|Para situar el inicio|Para elegir el primer objetivo|El inicio lo sitúan los precipitantes, y el primer objetivo lo marcan los mantenedores.",
      "Un estudio recoge que el 42 % de los hombres gais cree que su imagen corporal perjudica su vida sexual. ¿Qué lectura es correcta?|Es una experiencia, no una causa|Es una causa demostrada de disfunción|Es un rasgo propio de la orientación|Son respuestas sobre la propia experiencia (Peplau et al., 2009), no una prueba de causa."
    ],
    inc: [
      "Sobre los factores de una dificultad sexual|Cada hecho pertenece siempre a un solo tipo|Su peso puede cambiar con el tiempo|Suelen combinarse varios en cada caso|Un mismo hecho puede ocupar lugares distintos según el papel que tenga en cada caso."
    ],
    seq: [],
    cls: [
      "Tipo de factor|Predisponente: educación restrictiva; mala información; abuso previo|Precipitante: una infidelidad; un fallo ocasional; una época de estrés|Mantenedor: evitación; ansiedad de ejecución; mala comunicación"
    ] },
  { t: "Ansiedad y papel de espectador",
    tip: "Masters y Johnson llamaron papel de espectador a observarse durante el encuentro en lugar de sentirlo. Para Barlow (1986), lo decisivo no es la activación, sino la atención: si va a la amenaza de fallar, la respuesta se apaga. La ansiedad no siempre inhibe. La evitación alivia a corto plazo y cierra el círculo. La depresión y las dificultades sexuales se relacionan en las dos direcciones.",
    v: [
      "Papel de espectador=Observarse y juzgarse durante el encuentro en vez de sentir",
      "Barlow (1986)=Propuso que la clave es la atención y no la activación",
      "Amenaza de fallar=Foco de atención de quien tiene dificultades sexuales",
      "Estímulo erótico=Foco de atención de quien no tiene dificultades sexuales",
      "Vigilancia=Paso del círculo en el que surge «¿me volverá a pasar?»",
      "Evitación=Alivia a corto plazo, pero impide comprobar que puede ir de otro modo",
      "Focalización sensorial=Técnica que trabaja para devolver la atención a las sensaciones",
      "Atlantis y Sullivan (2012)=Revisaron la relación entre depresión y disfunción sexual"
    ],
    g: [
      "El papel de espectador lo describieron ___.|Masters y Johnson|Bancroft y Janssen|Sand y Fisher",
      "Para Barlow, lo decisivo es hacia dónde se dirige la ___.|atención|tensión|relación",
      "La evitación alivia ___, pero mantiene el problema.|a corto plazo|a largo plazo|de forma estable",
      "La depresión y las dificultades sexuales se relacionan en ___.|dos direcciones|una dirección|casos aislados",
      "La vigilancia durante el encuentro ___ la excitación.|reduce|aumenta|prolonga"
    ],
    tf: [
      "Según Barlow, la activación ansiosa bloquea siempre la respuesta sexual.|F|Para él, lo decisivo es la atención. La ansiedad estorba cuando la desvía hacia la vigilancia.",
      "Estar algo nervioso en un primer encuentro puede no estorbar.|V",
      "La depresión aumenta el riesgo de disfunción sexual, pero no ocurre lo contrario.|F|En la revisión de Atlantis y Sullivan, la relación aparecía en las dos direcciones.",
      "La terapia puede retirar durante un tiempo la exigencia de rendir.|V"
    ],
    q: [
      "Durante sus encuentros, Vera comprueba si responde y si tarda demasiado. Cuanto más se examina, menos siente. ¿Qué describe su caso?|El papel de espectador|El deseo receptivo|La habituación sexual|Mientras se evalúa, deja de atender a las sensaciones que podrían excitarla.",
      "¿Qué distingue a las personas con dificultades sexuales según Barlow (1986)?|Atienden a la amenaza de fallar|Tienen una activación mayor|Carecen de interés erótico|Ante la misma situación, unas atienden al posible fallo y otras al estímulo erótico.",
      "Elías consulta por falta de excitación, está triste y toma un antidepresivo. ¿Qué hay que averiguar?|Qué empezó antes|Qué fantasías tiene|Qué guion prefiere|Pudieron empezar primero la tristeza, el tratamiento o el problema sexual. Los tres pueden influir.",
      "A partir de la idea de Barlow, ¿qué debe aprender el paciente?|A dirigir la atención|A llegar sin nervios|A esforzarse más|No se exige llegar sin nervios, sino volver al estímulo y a las sensaciones."
    ],
    inc: [
      "Sobre el círculo del espectador|Exige que el primer fallo sea grave|Un nuevo fallo parece confirmar el temor|Puede romperse por varios puntos|El primer fallo puede ser ocasional y sin importancia. Lo que sigue es la vigilancia."
    ],
    seq: [
      "Círculo del espectador|Ocurre un fallo>Aparece la vigilancia>Hay menos excitación>Se produce otro fallo>Llega la evitación"
    ],
    cls: [
      "Foco de atención según Barlow|Con dificultades: amenaza de fallar; consecuencias del fallo|Sin dificultades: estímulo erótico; sensaciones propias"
    ] },
  { t: "Pareja y comunicación",
    tip: "Hablar de sexo se asocia con mejor función sexual, pero son correlaciones, no pruebas de causa. La discrepancia de deseo es un asunto de la pareja, no de quien desea menos. La fuerza comunal sexual consiste en cuidar las necesidades del otro sin descuidar las propias y no equivale a ceder. Si alguien accede por miedo, el problema es la violencia, no la comunicación.",
    v: [
      "Discrepancia de deseo=Diferencia de ganas entre los miembros de una pareja",
      "Fuerza comunal sexual=Disposición a cuidar las necesidades del otro sin descuidar las propias",
      "Mallory et al. (2019)=Reunieron 48 estudios sobre comunicación y función sexual",
      "Muise et al. (2016)=Relacionaron la frecuencia de los encuentros con el bienestar",
      "Loewenstein et al. (2015)=Pidieron a parejas que doblaran la frecuencia de sus encuentros",
      "Balzarini et al. (2021)=Estudiaron qué amortigua el efecto de los deseos no satisfechos",
      "Petición concreta=«Me gustaría que fuéramos más despacio»",
      "Correlación=Relación estadística que no indica qué produce qué"
    ],
    g: [
      "En Mallory et al., la comunicación sexual se relacionaba más con la función ___.|global|eréctil|orgásmica",
      "Según Balzarini et al., la fuerza comunal sexual ___ el efecto de los deseos no satisfechos.|amortigua|agrava|anula",
      "En una discrepancia de deseo, el problema es de ___.|la pareja|quien desea menos|quien desea más",
      "En el experimento de Loewenstein, con solo 128 personas, al doblar la frecuencia las ganas ___.|bajaron|subieron|se igualaron",
      "Conviene hablar de sexo en primera persona y ___ del momento sexual.|fuera|dentro|al final"
    ],
    tf: [
      "La fuerza comunal sexual consiste en ceder para que la pareja no se enfade.|F|Implica no descuidar las propias necesidades. Aceptar sexo no deseado no es cuidado mutuo.",
      "La monogamia no es sinónimo de salud sexual, y tampoco lo es su ausencia.|V",
      "Está demostrado que hablar de sexo mejora la función sexual.|F|Son correlaciones. También puede ocurrir al revés o que ambas dependan de una buena relación.",
      "La dificultad sexual puede afectar a los dos miembros de la pareja aunque solo uno tenga el síntoma.|V"
    ],
    q: [
      "Julián propone sexo cada noche y se enfada si Lorena dice que no. ¿Qué hay que averiguar a solas con ella antes de proponer tareas en común?|Si accede por miedo|Si tiene deseo receptivo|Si habla de sus fantasías|Insistir y enfadarse ante un no ya es presión. Si hay miedo o coacción, el problema es de violencia.",
      "¿Qué frase sigue mejor las pautas para hablar de sexo en pareja?|«Me gustaría ir más despacio»|«Nunca piensas en lo que quiero»|«Siempre acabas demasiado pronto»|Habla en primera persona y pide algo concreto. Las otras dos son reproches.",
      "¿Qué conclusión prudente se extrae de Muise y de Loewenstein?|El sexo por encargo no asegura bienestar|La salud exige un encuentro semanal|Duplicar los encuentros aumenta el deseo|Que las personas más satisfechas tengan más encuentros no significa que tener más por encargo satisfaga.",
      "Noa desea sexo con menos frecuencia que Inés, y ambas se quieren. ¿Qué enfoque es adecuado?|Manejar la diferencia entre las dos|Tratar a Noa hasta igualar su deseo|Tratar a Inés como a alguien insaciable|La pregunta útil es cómo manejar la diferencia sin obligación ni castigo."
    ],
    inc: [
      "Sobre los acuerdos de pareja|La monogamia garantiza la salud sexual|Se pregunta qué ha pactado cada pareja|Importa la libertad de quienes participan|Importan el acuerdo, la información y la libertad, no el tipo de relación."
    ],
    seq: [],
    cls: [
      "Cuidado o presión|Fuerza comunal: atender lo que el otro necesita; no descuidar lo propio|Presión: insistir ante un no; enfadarse tras una negativa"
    ] },
  { t: "Violencia sexual y trauma",
    tip: "La agresión sexual se asocia con todos los tipos de psicopatología estudiados, sobre todo con el estrés postraumático y la conducta suicida. Es un factor de riesgo, no un destino, y una dificultad sexual no demuestra un abuso. Se pregunta con permiso, no se exige el relato, se cuida la seguridad y se respeta el ritmo. El silencio o la falta de resistencia no equivalen a un sí.",
    v: [
      "Dworkin et al. (2017)=Metaanálisis que relacionó la agresión sexual con la psicopatología",
      "Pulverman et al. (2018)=Trabajo sobre abuso infantil y dificultades sexuales en mujeres",
      "Gewirtz-Meydan y Opuda (2022)=Trabajo que halló pocos estudios y resultados mixtos en hombres",
      "Ley Orgánica 10/2022=Situó el consentimiento en el centro de los delitos sexuales",
      "Factor de riesgo=Aumenta la probabilidad de un problema, pero no lo determina",
      "016=Teléfono que atiende en España la violencia contra las mujeres",
      "024=Teléfono gratuito al que se llama en España ante ideas de suicidio",
      "Profilaxis del VIH=Medida que se valora antes de 72 horas tras una agresión"
    ],
    g: [
      "La agresión sexual se asocia sobre todo con la conducta suicida y el ___.|estrés postraumático|trastorno bipolar|trastorno obsesivo",
      "Los estudios sobre abuso infantil y sexualidad en hombres dan resultados ___.|mixtos|concluyentes|idénticos",
      "Según el Código Penal, el consentimiento ha de manifestarse ___.|libremente|por escrito|ante testigos",
      "Las tareas de contacto no deben iniciarse sin ___.|preparación|medicación|un relato completo",
      "En España, ante una emergencia, cualquier persona puede llamar al ___.|112|016|024"
    ],
    tf: [
      "Una dificultad sexual sin causa aparente permite deducir un abuso en la infancia.|F|El síntoma no demuestra el pasado. No se debe deducir un abuso a partir de una dificultad.",
      "Se puede ayudar a una víctima de violencia sexual sin conocer los detalles.|V",
      "Para la ley española, no resistirse equivale a consentir.|F|El consentimiento exige actos que expresen con claridad la voluntad. Ni el silencio ni no resistirse equivalen a un sí.",
      "Muchas personas que han sufrido violencia sexual tienen una vida sexual satisfactoria.|V"
    ],
    q: [
      "Irene cuenta que sufrió una agresión hace años y que no quiere dar detalles. ¿Qué hace la psicóloga?|Respeta su decisión y valora su seguridad|Aplaza la ayuda hasta conocer lo ocurrido|Empieza cuanto antes la focalización|No contar los detalles no impide avanzar. Los ejercicios corporales requieren preparación.",
      "¿Cómo conviene preguntar por la violencia sexual?|Con permiso y aceptando un no|Con insistencia y pidiendo detalles|Con rodeos y evitando el tema|Se puede decir que a muchas personas les ha pasado y pedir permiso para preguntar.",
      "Un hombre fue agredido sexualmente anoche y pregunta qué hacer. ¿Qué se le aconseja?|Acudir cuanto antes a urgencias|Esperar a la próxima cita|Llamar solo si hay lesiones|Allí se valoran las lesiones, la profilaxis del VIH y las demás infecciones, sea quien sea la víctima.",
      "¿Qué indica que haya pocos estudios sobre hombres que sufrieron abuso infantil?|Que falta información sobre el daño|Que el daño es menor en los hombres|Que su sexualidad apenas se altera|La falta de datos no significa falta de daño."
    ],
    inc: [
      "Sobre la atención tras una agresión sexual|Conviene insistir hasta completar el relato|La persona decide qué se trabaja y cuándo|Hay que explorar si existe riesgo actual|No se exige el relato: se puede ayudar sin conocer los detalles."
    ],
    seq: [],
    cls: [
      "Atención a la víctima|Adecuado: pedir permiso; cuidar la seguridad; respetar el ritmo|Inadecuado: exigir el relato; deducir el abuso por un síntoma; empezar ejercicios sin preparación"
    ] }
] }
);

// SAIMAP Psicología · Sexología · Unidades 09–12
window.COURSE.units.push(
{ n: 9, t: "Edad, salud y sustancias", cap: 3, pir: "media", mods: [
  { t: "Embarazo, posparto, menopausia y vejez",
    tip: "Un cambio no es una disfunción: pasa a ser un problema clínico cuando se mantiene y hace sufrir. Tras el parto no hay fecha obligatoria para retomar el sexo. En la menopausia, la sequedad y el dolor tienen tratamiento. En el hombre mayor es esperable una erección más lenta y un período refractario más largo. Si el profesional no pregunta, muchas personas mayores no lo cuentan.",
    v: [
      "Síndrome genitourinario=Sequedad, dolor y molestias urinarias por el descenso de estrógenos",
      "Episiotomía=Corte quirúrgico del periné durante el parto",
      "Período refractario=Intervalo tras el orgasmo que se alarga con la edad en el hombre",
      "Estrógeno local=Tratamiento de la sequedad vaginal cuando está indicado",
      "McDonald y Brown (2013)=Preguntaron a madres primerizas cuándo intentaron de nuevo el sexo vaginal",
      "Lindau et al. (2007)=Estudiaron la sexualidad de personas de 57 a 85 años en Estados Unidos",
      "Cambio esperable=Variación propia de la edad que no constituye por sí sola una disfunción",
      "Barreras no biológicas=Falta de pareja, residencias sin intimidad y prejuicios del entorno"
    ],
    g: [
      "La sequedad vaginal de la menopausia se relaciona con el descenso de ___.|estrógenos|andrógenos|prolactina",
      "En la muestra de Lindau, el 37 % de los hombres señalaba dificultades de ___.|erección|deseo|orgasmo",
      "Un desgarro suturado en el parto se asociaba con ___ la vuelta al sexo vaginal.|retrasar|adelantar|abandonar",
      "En la muestra de Lindau, el problema más señalado por las mujeres fue el ___.|deseo bajo|dolor genital|orgasmo ausente",
      "En el embarazo sin complicaciones, el sexo ___ al feto.|no daña|estimula|perjudica"
    ],
    tf: [
      "En la muestra de Lindau, menos de la mitad de los hombres había hablado de sexo con un médico.|V",
      "A las seis semanas del parto, la mayoría de las primerizas ya había intentado el sexo vaginal.|F|Lo había intentado el 41 %. A las 12 semanas eran el 78 % y a los 6 meses, el 94 %.",
      "Durante el embarazo, el deseo puede subir, bajar o quedarse igual.|V",
      "La necesidad de más estímulo directo en un hombre mayor indica una disfunción eréctil.|F|Es un cambio esperable con la edad. Sería un problema clínico si se mantiene y hace sufrir."
    ],
    q: [
      "Ramiro, de 68 años, tarda más en lograr la erección y necesita más estímulo. No le preocupa. ¿Cómo se interpreta?|Como un cambio propio de la edad|Como una disfunción eréctil adquirida|Como un déficit hormonal probable|La erección más lenta es esperable. Sin malestar ni imposibilidad no se habla de disfunción.",
      "Una mujer de 71 años evita el contacto porque le duele y cree que a su edad es lo normal. ¿Qué conviene hacer primero?|Valorar el dolor con su médica|Tratar la falta de deseo sexual|Aceptar el fin de su vida sexual|No le falta deseo, le sobra dolor. Hay que valorarlo y ampliar las formas de intimidad.",
      "¿Cómo deben leerse los datos de McDonald y Brown sobre el posparto?|Describen lo que ocurrió, sin fijar fecha|Indican cuándo conviene retomar el sexo|Miden cuándo reaparece el deseo|No hay fecha obligatoria. Además, intentar no equivale a desear ni a disfrutar.",
      "¿Qué error se comete al atribuir a las hormonas todo cambio sexual en la menopausia?|Olvidar el sueño, el ánimo o la relación|Olvidar el descenso de los estrógenos|Olvidar que el deseo termina en esa etapa|También pueden influir el dolor no tratado, el sueño, el ánimo o la relación. El deseo no termina ahí."
    ],
    inc: [
      "Sobre la sexualidad en la vejez|Las barreras son casi siempre biológicas|Los prejuicios de profesionales también pesan|Un problema señalado no es un diagnóstico|También pesan la falta de pareja, la medicación, las residencias sin intimidad y los prejuicios."
    ],
    seq: [],
    cls: [
      "Etapa y cambio característico|Posparto: recuperación física; falta de sueño; posible episiotomía|Menopausia: descenso de estrógenos; molestias urinarias|Hombre mayor: erección más lenta; período refractario más largo"
    ] },
  { t: "Diabetes, corazón, cáncer y discapacidad",
    tip: "Una enfermedad puede afectar a la sexualidad por tres vías: cuerpo, mente y relación. La diabetes daña nervios y vasos, y la disfunción eréctil puede adelantarse a un infarto. En el cáncer hay que avisar antes del tratamiento. En la lesión medular puede conservarse la erección refleja o la psicógena, y no se puede suponer cuál sin valorarlo.",
    v: [
      "Vía del cuerpo=Daño en nervios, vasos u hormonas, dolor, cansancio y efectos del tratamiento",
      "Vía de la mente=Ánimo bajo, miedo o cambios en la imagen corporal ligados a la enfermedad",
      "Vía de la relación=Cambios en la pareja, como pasar a ser cuidadora de la otra persona",
      "Erección refleja=La que responde al contacto y puede conservarse en algunas lesiones medulares",
      "Erección psicógena=La que responde a pensamientos, imágenes u otros estímulos mentales",
      "Verschuren et al. (2010)=Autores del modelo que inspira las tres vías de la enfermedad",
      "Kouidrat et al. (2017)=Metaanálisis de 145 estudios sobre diabetes y disfunción eréctil",
      "Dahabreh y Paulus (2011)=Estimaron el riesgo de infarto asociado a la actividad sexual"
    ],
    g: [
      "La erección que responde al contacto se denomina ___.|refleja|psicógena|nocturna",
      "En el cáncer, los posibles efectos sexuales se explican ___ del tratamiento.|antes|después|al final",
      "Una explicación del aviso cardiovascular es que las arterias del pene son más ___.|finas|anchas|rígidas",
      "Más de la mitad de los hombres con ___ del metaanálisis de Kouidrat tenía disfunción eréctil.|diabetes|hipertensión|cáncer",
      "El riesgo de infarto ligado al sexo es menor en quien ___ con regularidad.|hace ejercicio|toma nitratos|guarda reposo"
    ],
    tf: [
      "La disfunción eréctil puede aparecer antes que un infarto.|V",
      "Toda dificultad de erección anuncia un infarto próximo.|F|Puede avisar de un daño vascular y conviene consultarla, pero no toda dificultad anuncia un infarto.",
      "En la discapacidad intelectual, la educación sexual también ayuda a reconocer una situación de abuso.|V",
      "Tras una lesión medular se pierde siempre la erección refleja y se conserva la psicógena.|F|Puede conservarse una u otra según el nivel y el grado de la lesión. Hay que valorarlo en cada persona."
    ],
    q: [
      "Tras una operación por un cáncer, Sonia evita que su pareja la vea porque no reconoce su cuerpo. ¿Qué vía predomina?|La mente|El cuerpo|La relación|Los cambios en la imagen corporal, el miedo y el ánimo bajo pertenecen a la vía de la mente.",
      "Elías cuida de su mujer enferma día y noche, y ambos han dejado de sentirse pareja. ¿Qué vía ilustra?|La relación|El cuerpo|La mente|Que una persona pase a ser la cuidadora de la otra cambia el vínculo.",
      "Un paciente teme que el sexo le provoque un infarto. ¿Qué dato es correcto?|El riesgo absoluto añadido es muy bajo|El riesgo es nulo aunque no haga ejercicio|El riesgo es alto en cualquier persona|Son 2 o 3 infartos más por 10.000 personas-año por cada hora semanal de actividad sexual.",
      "¿Qué dos errores ayuda a evitar el mapa de las tres vías?|Verlo todo como lesión o como nervios|Confundir el deseo con la excitación|Mezclar la edad con la enfermedad|Obliga a revisar cuerpo, mente y relación, sin reducir el problema a una sola causa."
    ],
    inc: [
      "Sobre enfermedad y sexualidad|Si cambia la función, se pierde la satisfacción|La diabetes puede dañar los nervios y los vasos|La radioterapia puede afectar a la lubricación|Función y satisfacción son distintas: puede cambiar la respuesta y conservarse una vida sexual valiosa."
    ],
    seq: [],
    cls: [
      "Las tres vías de la enfermedad|Cuerpo: daño vascular; daño nervioso; cansancio|Mente: ánimo bajo; miedo; imagen corporal alterada|Relación: pareja convertida en cuidadora; distancia entre los dos"
    ] },
  { t: "Fármacos que alteran la respuesta sexual",
    tip: "Ante una dificultad nueva, lo primero es revisar el calendario de medicación, aunque la coincidencia no demuestra la causa. Los antidepresivos afectan sobre todo al orgasmo, con grandes diferencias entre ellos. Los agonistas dopaminérgicos van en dirección contraria y pueden provocar hipersexualidad. Ningún fármaco se suspende por cuenta propia: se coordina con quien lo prescribe.",
    v: [
      "Calendario de medicación=Revisión de qué se empezó, qué cambió de dosis y cuándo surgió el problema",
      "Agonistas dopaminérgicos=Fármacos usados en el párkinson que pueden causar hipersexualidad",
      "Hipersexualidad por fármacos=Aumento de la conducta sexual que la persona no reconoce como propio",
      "Antiandrógenos=Fármacos que reducen la acción de los andrógenos y pueden bajar el deseo",
      "Finasterida=Fármaco también usado para la caída del pelo que puede causar dificultades sexuales",
      "Tiazidas=Antihipertensivos que se relacionan con dificultades de erección",
      "Disfunción sexual persistente=La que continúa tras dejar los ISRS, con frecuencia desconocida",
      "Serretti y Chiesa (2009)=Metaanálisis que comparó la disfunción sexual con distintos antidepresivos"
    ],
    g: [
      "Los antidepresivos afectan sobre todo al ___.|orgasmo|deseo|dolor",
      "Los antipsicóticos que elevan la ___ pueden reducir el deseo.|prolactina|testosterona|dopamina",
      "Que el problema coincida con un fármaco nuevo orienta, pero no demuestra la ___.|causa|dosis|fecha",
      "Un antidepresivo sin diferencias con el placebo en disfunción sexual es el ___.|bupropión|citalopram|escitalopram",
      "Entre los antihipertensivos, destacan por las dificultades de erección las ___.|tiazidas|estatinas|insulinas"
    ],
    tf: [
      "Con mirtazapina y agomelatina no se halló diferencia con el placebo en disfunción sexual.|V",
      "Todos los antidepresivos alteran la respuesta sexual con una frecuencia parecida.|F|La frecuencia iba del 25,8 % al 80,3 % según el fármaco, y algunos no diferían del placebo.",
      "La frecuencia de la disfunción sexual que persiste tras dejar los ISRS está bien establecida.|F|Se ha descrito, pero su frecuencia se desconoce. Hay que escuchar sin negarla y sin alarmar.",
      "Conviene preguntar por la vida sexual antes de iniciar un antidepresivo.|V"
    ],
    q: [
      "A Vicente, con párkinson, su familia le reprocha un cambio moral: busca sexo sin freno desde hace semanas. ¿Qué se revisa primero?|El agonista dopaminérgico|El antihipertensivo tiazídico|El tratamiento con finasterida|Estos fármacos pueden provocar hipersexualidad. Se avisa al equipo médico, que decide el ajuste.",
      "Una paciente mejora con un ISRS, pero ya no llega al orgasmo y quiere dejarlo. ¿Qué respuesta es adecuada?|Animarla a hablarlo con su médica|Pedirle que lo deje unos días|Recordarle que ya no está triste|Es un efecto frecuente y hay opciones. No se suspende por cuenta propia ni se quita importancia.",
      "¿Qué se concluye de que el bupropión no difiera del placebo en efectos sexuales?|Es una opción que valorar en cada caso|Es la mejor elección para cualquiera|Es un tratamiento de la disfunción|La elección depende también de la eficacia, la seguridad y la historia de cada persona.",
      "Un hombre con hipertensión empieza a tener dificultades de erección con una tiazida. ¿Qué matiz importa?|La hipertensión también daña los vasos|Las tiazidas solo afectan al orgasmo|La hipertensión protege la erección|Tanto el fármaco como la propia enfermedad pueden influir, así que la coincidencia no basta."
    ],
    inc: [
      "Sobre fármacos y sexualidad|Los opioides suelen aumentar el deseo sexual|Los antiandrógenos pueden reducir el deseo|Los agonistas dopaminérgicos pueden aumentarlo|Los opioides se relacionan con menos deseo. Conviene preguntar en tratamientos prolongados."
    ],
    seq: [
      "Antidepresivos y sexualidad en la consulta|Preguntar antes de empezar el tratamiento>Preguntar durante el tratamiento>Coordinarse con quien prescribe si hay un problema"
    ],
    cls: [
      "Efecto sexual del fármaco|Puede reducir la respuesta: opioides; antiandrógenos; ISRS|Puede causar hipersexualidad: agonistas dopaminérgicos|Sin diferencia con el placebo: bupropión; moclobemida; mirtazapina"
    ] },
  { t: "Tabaco, alcohol y otras drogas",
    tip: "El tabaco se asocia con más disfunción eréctil. En el alcohol, la asociación favorable del consumo bajo o moderado procede de datos observacionales y no permite recomendar beber. El chemsex es el uso intencionado de drogas para el sexo y se atiende con reducción de daños, sin exigir la abstinencia. Siempre se pregunta qué papel cumple la sustancia en la vida sexual de la persona.",
    v: [
      "Chemsex=Uso intencionado de drogas para facilitar, prolongar o intensificar el sexo",
      "Reducción de daños=Disminuye los riesgos del consumo sin exigir la abstinencia para ayudar",
      "Datos observacionales=Muestran asociaciones entre grupos que pueden diferir en otros aspectos",
      "Cao et al. (2013)=Reunieron estudios prospectivos sobre tabaco y disfunción eréctil",
      "Li et al. (2021)=Revisión sobre consumo de alcohol y disfunción eréctil",
      "Mefedrona=Droga que se usa en el chemsex, igual que el GHB o la metanfetamina",
      "Alcohol en cantidad=Consumo que dificulta la erección y el orgasmo",
      "Alcohol crónico=Consumo que daña los nervios y altera las hormonas"
    ],
    g: [
      "La disfunción eréctil era más frecuente en fumadores, y en exfumadores el riesgo era ___.|intermedio|máximo|nulo",
      "En la revisión de Li, el consumo bajo o moderado se asociaba con ___ disfunción eréctil.|menos|más|igual",
      "En el chemsex, el consumo forma parte del ___.|plan|azar|tratamiento",
      "Una mezcla especialmente peligrosa es la de GHB con ___.|alcohol|tabaco|cafeína",
      "El efecto inicial de drogas como la cocaína va seguido de un ___ con el uso continuado.|deterioro|equilibrio|beneficio"
    ],
    tf: [
      "Parte del atractivo sexual de drogas como la cocaína o el cannabis está en las expectativas.|V",
      "Los datos sobre alcohol moderado justifican recomendar una copa para proteger la erección.|F|Son datos observacionales. Quien no bebe puede diferir en salud, edad u otros hábitos.",
      "Cualquier encuentro sexual después de haber consumido alcohol o drogas es chemsex.|F|El chemsex implica un uso intencionado para facilitar, prolongar o intensificar el sexo.",
      "El alcohol puede reducir la vergüenza y también la capacidad de consentir.|V"
    ],
    q: [
      "Mauro bebe antes de cada cita por miedo a perder la erección, y cada vez la pierde más. ¿Qué papel cumple el alcohol?|Intento de solución y causa a la vez|Solo un intento de solución eficaz|Solo una causa ajena a su miedo|Bebe para calmar el miedo, pero en cantidad el alcohol dificulta la erección.",
      "Darío solo tiene sexo en fiestas con mefedrona y se siente hundido los lunes. ¿Qué actitud es más adecuada?|Preguntar sin moralizar por los riesgos|Exigirle que deje de consumir primero|Restar importancia si él no se queja|La reducción de daños acompaña desde donde está la persona y no exige la abstinencia para ayudar.",
      "¿Por qué quienes no beben pueden tener más disfunción eréctil en un estudio observacional?|Algunos no beben porque están enfermos|La abstinencia daña los vasos sanguíneos|El alcohol aumenta la testosterona|Los grupos pueden diferir en salud, edad u otros hábitos, y eso explica parte de la asociación.",
      "¿Qué se puede afirmar del valor intermedio de los exfumadores?|Es compatible con un beneficio de dejarlo|Demuestra que dejarlo cura la disfunción|Indica que dejarlo no cambia el riesgo|La comparación entre grupos encaja con un beneficio, pero no lo demuestra."
    ],
    inc: [
      "Sobre el chemsex|La abstinencia es condición para recibir ayuda|Plantea dudas sobre el consentimiento|Mezclar poppers y fármacos eréctiles es peligroso|Se atiende con reducción de daños: disminuir los riesgos y acompañar sin exigir la abstinencia."
    ],
    seq: [],
    cls: [
      "Sustancia y dato|Tabaco: riesgo también en exfumadores; daño de los vasos sanguíneos|Alcohol: asociación favorable solo observacional; en cantidad dificulta el orgasmo|Chemsex: GHB; mefedrona; metanfetamina"
    ] }
] },
{ n: 10, t: "Reconocer y evaluar una disfunción", cap: 4, pir: "alta", mods: [
  { t: "DSM-5-TR y CIE-11 frente a frente",
    tip: "Una disfunción es una alteración persistente de la respuesta sexual, o un dolor asociado, que causa malestar. El DSM-5-TR pide unos seis meses y, en cuatro diagnósticos, que ocurra en el 75–100 % de las ocasiones. Eliminó la aversión al sexo y unió la dispareunia y el vaginismo. La CIE-11 lleva las disfunciones al capítulo 17, fuera de los trastornos mentales, y separa deseo y excitación.",
    v: [
      "Disfunción sexual=Alteración persistente de la respuesta sexual, o dolor, que causa malestar",
      "De por vida=Especificador del problema que existe desde el inicio de la vida sexual",
      "Adquirido=Especificador del problema que aparece tras una etapa sin dificultades",
      "Situacional=Especificador del problema que ocurre solo en ciertas circunstancias o parejas",
      "Generalizado=Especificador del problema que ocurre en todas las circunstancias",
      "Dolor genitopélvico/penetración=Diagnóstico del DSM-5-TR que reúne la dispareunia y el vaginismo",
      "Capítulo 17=Lugar de la CIE-11 para las condiciones relacionadas con la salud sexual",
      "Aversión al sexo=Diagnóstico eliminado por su escasa investigación y su cercanía a las fobias"
    ],
    g: [
      "En el trastorno eréctil, el DSM-5-TR pide que el problema ocurra en el ___ de las ocasiones.|75–100 %|50–75 %|25–50 %",
      "La duración mínima habitual en el DSM-5-TR es de unos ___ meses.|seis|tres|doce",
      "El cuadro que no exige la duración mínima general es el inducido por ___.|sustancias|ansiedad|trauma",
      "El especificador generalizado o situacional no se usa en el ___.|dolor genitopélvico|trastorno eréctil|trastorno orgásmico",
      "La CIE-11 supera la división entre lo orgánico y lo no orgánico mediante ___ de causa.|calificadores|ejes|subtipos"
    ],
    tf: [
      "En la CIE-11, el deseo y la excitación de la mujer son diagnósticos separados.|V",
      "El DSM-5-TR une el deseo y la excitación en ambos sexos.|F|Solo los une en la mujer. En el hombre, el deseo hipoactivo y el trastorno eréctil siguen separados.",
      "El vaginismo es un diagnóstico independiente en el DSM-5-TR.|F|Está incluido en el trastorno de dolor genitopélvico/penetración.",
      "La incongruencia de género está en el capítulo 17 de la CIE-11 y no es una disfunción sexual.|V"
    ],
    q: [
      "Rubén no tuvo dificultades durante años y, desde hace ocho meses, eyacula mucho antes de lo que desea con cualquier pareja y le angustia. ¿Qué especificadores encajan?|Adquirido y generalizado|De por vida y generalizado|Adquirido y situacional|Apareció tras una etapa sin dificultades y ocurre con cualquier pareja.",
      "¿Qué diagnóstico exige que el problema aparezca casi siempre o siempre?|El trastorno orgásmico femenino|El dolor genitopélvico/penetración|El deseo hipoactivo en el varón|La regla del 75–100 % vale para el trastorno eréctil, la eyaculación prematura, la retardada y el orgásmico femenino.",
      "Un manual clínico incluye el «trastorno por aversión al sexo». ¿A qué clasificación corresponde?|DSM-IV|DSM-5-TR|CIE-11|Se eliminó al pasar al DSM-5 por la escasa investigación y su cercanía a las fobias.",
      "¿Qué debe descartarse antes de diagnosticar una disfunción según el DSM-5-TR?|Un malestar grave en la pareja|Una diferencia de edad en la pareja|Una orientación sexual minoritaria|También se descartan otro trastorno mental, un estresor importante, una sustancia o una enfermedad."
    ],
    inc: [
      "Sobre la CIE-11 y las disfunciones sexuales|Las sitúa entre los trastornos mentales|Permite señalar varias causas a la vez|Habla de una duración de varios meses|Las saca del capítulo de los trastornos mentales y las lleva al capítulo 17, de salud sexual."
    ],
    seq: [],
    cls: [
      "Especificadores del DSM-5-TR|Según el inicio: de por vida; adquirido|Según el contexto: generalizado; situacional|Según la gravedad: leve; moderado; grave"
    ] },
  { t: "¿Cuántas personas las tienen?",
    tip: "Tener un problema sexual no es tener una disfunción. En Natsal-3, al exigir duración, frecuencia y malestar, el porcentaje cae del 38,2 al 4,2 % en los hombres y del 22,8 al 3,6 % en las mujeres. Ante una cifra hay que mirar a quién se preguntó, sobre qué periodo y si se exigió duración, frecuencia y malestar. No llegar a trastorno no significa no merecer ayuda.",
    v: [
      "Natsal-3=Encuesta británica que permite comparar problemas sexuales y criterios completos",
      "PRESIDE=Estudio con mujeres de Estados Unidos sobre problemas sexuales y malestar",
      "ENSS II=Segunda Encuesta Nacional de Salud Sexual, realizada en España",
      "Problema sexual=Dificultad señalada en una encuesta, aunque no dure ni cause sufrimiento",
      "Malestar clínicamente significativo=Sufrimiento relevante sin el que no se diagnostica una disfunción",
      "Mitchell et al. (2016)=Análisis centrado en los problemas que define el DSM-5",
      "Lectura crítica=Comprobar a quién se preguntó, sobre qué periodo y con qué criterios",
      "Periodo de referencia=Tiempo por el que pregunta una encuesta, como un mes, un año o toda la vida"
    ],
    g: [
      "La cifra del 43 % de mujeres que se cita a menudo mide ___.|problemas|trastornos|consultas",
      "Al exigir todos los criterios, el porcentaje de hombres de Natsal-3 quedó en el ___.|4,2 %|22,8 %|38,2 %",
      "En PRESIDE, el problema con malestar alcanzaba su máximo en la ___.|edad mediana|adolescencia|vejez avanzada",
      "Entre los 16 y los 21 años, el problema con malestar era ___ en las chicas que en los chicos.|más frecuente|menos frecuente|igual de frecuente",
      "En España, la ayuda sexológica especializada llega a ___ gente.|poca|bastante|casi toda la"
    ],
    tf: [
      "En Natsal-3 había bastantes más personas con algún problema que personas con malestar.|V",
      "Quien no cumple todos los criterios de una disfunción no necesita ayuda profesional.|F|Una dificultad que no llega a trastorno puede aliviarse con información o con unos pocos consejos.",
      "En PRESIDE, el 12 % de las mujeres señalaba un problema y además sufría por él.|V",
      "Las dificultades sexuales con malestar son exclusivas de la madurez.|F|También aparecen entre los 16 y los 21 años: 9,1 % de los chicos y 13,4 % de las chicas."
    ],
    q: [
      "Lorena lleva dos meses con menos deseo, durante una mudanza. No le preocupa. ¿Qué diría una encuesta y qué diría la clínica?|Problema en la encuesta, sin disfunción|Disfunción en la encuesta y en la clínica|Ningún problema en ninguna de las dos|Contaría como problema en el último año, pero faltan la duración y el malestar.",
      "Un titular afirma que «el 43 % de las mujeres tiene una disfunción». ¿Qué pregunta lo desmonta mejor?|Si se preguntó por el malestar|Si participaron mujeres mayores|Si la muestra era lo bastante grande|En PRESIDE, el 43,1 % señalaba algún problema, pero solo el 12 % lo vivía con malestar.",
      "¿Qué pasa si una encuesta pregunta por cualquier dificultad en el último año, sin más?|Obtiene cifras más altas que la clínica|Obtiene cifras más bajas que la clínica|Obtiene la misma cifra que la clínica|Sin exigir duración, frecuencia y malestar se cuentan muchas dificultades pasajeras.",
      "¿Por qué debe saber preguntar por la sexualidad un psicólogo que no es sexólogo?|Puede ser el primero en hacerlo|Debe tratar cualquier disfunción|Está obligado a poner un diagnóstico|Solo una pequeña parte de las consultas llega a profesionales de la psicología o la sexología."
    ],
    inc: [
      "Sobre las cifras de Natsal-3|Los criterios completos apenas cambian la cifra|El porcentaje final fue algo mayor en hombres|La caída se debe a duración, frecuencia y malestar|El porcentaje baja del 38,2 al 4,2 % en los hombres y del 22,8 al 3,6 % en las mujeres."
    ],
    seq: [],
    cls: [
      "Qué cuenta cada pregunta|Problema en una encuesta: alguna dificultad en el último año; menos deseo durante dos meses|Disfunción según criterios: seis meses o más; malestar significativo; frecuencia casi constante"
    ] },
  { t: "La entrevista sexológica",
    tip: "La entrevista es la herramienta central y ningún cuestionario la sustituye. Se pide permiso, se usan palabras claras y no se da nada por supuesto. Dos preguntas orientan mucho: si pasa siempre y si pasa también a solas. El análisis funcional distingue lo que inició el problema de lo que lo mantiene, y la intervención suele dirigirse a lo segundo. Derivar al médico no es desentenderse.",
    v: [
      "Análisis funcional=Estudio de los antecedentes, la respuesta, las consecuencias y el mantenimiento",
      "Antecedentes=Lo que ocurre antes del problema, como un fallo previo o semanas de estrés",
      "Consecuencia a corto plazo=Efecto inmediato, como el alivio al interrumpir el encuentro",
      "Consecuencia a largo plazo=Efecto que se acumula, como la distancia y el miedo en la pareja",
      "Parte individual=Permite contar lo que no se diría delante de la pareja y preguntar por la violencia",
      "Parte conjunta=Muestra cómo se comunican las dos personas de la pareja",
      "Signos de alarma=Dolor, sangrado, curvatura del pene o pérdida brusca del deseo",
      "Pedir permiso=Anticipar las preguntas y aclarar que se puede no contestar alguna"
    ],
    g: [
      "Las erecciones matutinas conservadas hacen más probable un componente ___.|psicológico|vascular|hormonal",
      "La posible violencia de pareja se pregunta en la parte ___ de la entrevista.|individual|conjunta|escrita",
      "La intervención suele dirigirse a lo que ___ el problema.|mantiene|inicia|describe",
      "Quien interrumpe el encuentro por miedo a fallar siente ___ a corto plazo.|alivio|rechazo|placer",
      "En la entrevista se usan palabras ___.|claras|técnicas|coloquiales"
    ],
    tf: [
      "Lo que inició un problema sexual puede no ser lo que lo mantiene.|V",
      "Que un hombre tenga erecciones al masturbarse descarta una causa orgánica.|F|Es una pista de un componente psicológico, no una prueba. Ambas causas pueden coincidir.",
      "La entrevista conjunta es el mejor momento para preguntar por la violencia.|F|Se pregunta en la parte individual, donde puede contarse con más seguridad.",
      "La derivación al médico y la atención psicológica pueden avanzar a la vez.|V"
    ],
    q: [
      "Gabriel pierde la erección, interrumpe el encuentro, se alivia y cada vez evita más la intimidad. ¿Qué mantiene el problema?|La evitación, reforzada por el alivio|El primer fallo, ocurrido hace meses|La falta de información de su pareja|El alivio a corto plazo refuerza la evitación, que a largo plazo aumenta el miedo y la distancia.",
      "¿Qué formulación es más adecuada al empezar a preguntar por la vida sexual?|«¿Tiene pareja o parejas sexuales?»|«¿Qué opina su marido de esto?»|«¿Cuántas veces practica el coito?»|No da por supuesta la orientación, ni que haya una sola pareja, ni qué prácticas incluye el sexo.",
      "Begoña refiere sangrado y dolor en las relaciones, y lo atribuye a los nervios. ¿Qué procede?|Remitirla a una valoración médica|Iniciar solo focalización sensorial|Esperar seis meses de evolución|El dolor y el sangrado son motivos de derivación médica, aunque la persona lo atribuya a los nervios.",
      "¿Qué aporta preguntar si el problema ocurre también a solas?|Una pista sobre los factores implicados|Una prueba de que la causa es orgánica|Una medida del grado de malestar|Ayuda a ver si es situacional y orienta la hipótesis, sin demostrar la causa."
    ],
    inc: [
      "Sobre la entrevista sexológica|Un buen cuestionario puede sustituirla|Conviene pedir un ejemplo reciente del problema|Hay que preguntar por fármacos y sustancias|Ningún cuestionario la sustituye: solo ella permite entender qué significa el problema para la persona."
    ],
    seq: [
      "Análisis funcional de una erección que falla|Fallo previo tras una cena con alcohol>Pensamiento de que volverá a pasar>Interrupción del encuentro>Alivio inmediato>Evitación de la intimidad"
    ],
    cls: [
      "Elementos del análisis funcional|Antecedentes: cena con alcohol; estrés laboral|Respuesta: vigilar la erección; tensarse|Consecuencias a largo plazo: evitar la intimidad; pareja que se siente rechazada"
    ] },
  { t: "Cuestionarios y pruebas",
    tip: "Los cuestionarios criban, miden la intensidad y comprueban cambios, pero no diagnostican. El IIEF evalúa la función masculina y el FSFI, la femenina, con un corte de 26,55. El FSFI no mide el malestar, por lo que se añade el FSDS-R. Las pruebas médicas se piden cuando la historia lo aconseja y las interpreta el personal médico.",
    v: [
      "IIEF=Cuestionario de función sexual masculina de 15 ítems y 5 dominios",
      "FSFI=Cuestionario de función sexual femenina de 19 ítems y 6 dominios",
      "FSDS-R=Cuestionario que mide el malestar sexual en la mujer",
      "PEDT=Instrumento de cribado de la eyaculación precoz",
      "CSBD-19=Escala de conducta sexual compulsiva con un corte de 50 puntos",
      "SOS=Escala de erotofilia y erotofobia, es decir, de la actitud ante lo sexual",
      "Ecografía Doppler=Prueba que estudia el flujo de sangre",
      "Tumescencia nocturna=Erecciones que se producen durante el sueño y pueden registrarse"
    ],
    g: [
      "El punto de corte del FSFI es de ___.|26,55|50|19",
      "La versión breve del IIEF, centrada en la erección, es el ___.|SHIM|PEDT|FSDS-R",
      "La testosterona se analiza en una muestra tomada por la ___.|mañana|tarde|noche",
      "Uno de los dominios del FSFI que no explora el IIEF es el ___.|dolor|deseo|orgasmo",
      "En el FSFI, sugieren una posible disfunción las puntuaciones ___ al corte.|iguales o inferiores|iguales o superiores|solo superiores"
    ],
    tf: [
      "La misma escala, repetida, sirve para comprobar si la persona mejora.|V",
      "Una puntuación por debajo del corte del FSFI basta para diagnosticar una disfunción.|F|El corte orienta el cribado. Faltan la entrevista y la valoración del malestar.",
      "El registro de la tumescencia nocturna forma parte de la rutina del psicólogo.|F|Lo indica y lo interpreta el personal médico cuando la historia lo aconseja.",
      "Muchos cuestionarios encajan mal con quien no practica el coito o no tiene pareja.|V"
    ],
    q: [
      "Dos mujeres obtienen 25 puntos en el FSFI. Solo una sufre por ello. ¿Qué instrumento recoge esa diferencia?|FSDS-R|IIEF-5|PEDT|El FSFI no mide el malestar, que es un requisito del diagnóstico. El FSDS-R pregunta por él.",
      "El corte del FSFI clasifica bien al 70,7 % de las mujeres con disfunción. ¿Qué implica?|Se le escapan casi tres de cada diez|Se le escapa solo una de cada diez|Acierta en todas las que no la tienen|En las mujeres sin disfunción acierta en el 88,1 %, así que también falla en algo más de una de cada diez.",
      "Quieres valorar si un paciente con eyaculación rápida necesita una evaluación más completa. ¿Qué cuestionario usas?|PEDT|CSBD-19|SOS|El PEDT es un instrumento de cribado de la eyaculación precoz.",
      "¿Qué dominio forma parte del IIEF?|La satisfacción con el coito|El dolor en la penetración|La lubricación durante el coito|El IIEF explora erección, orgasmo, deseo, satisfacción con el coito y satisfacción global."
    ],
    inc: [
      "Sobre los cuestionarios sexuales|El FSFI mide también el malestar|El IIEF consta de 5 dominios|El CSBD-19 evalúa la conducta compulsiva|El FSFI mide la función sexual femenina. Para el malestar se añade el FSDS-R."
    ],
    seq: [],
    cls: [
      "Qué evalúa cada instrumento|Función o dificultad masculina: IIEF; SHIM; PEDT|Función o malestar femenino: FSFI; FSDS-R|Conducta o actitud sexual: CSBD-19; SOS"
    ] }
] },
{ n: 11, t: "Cuando el deseo falta o desborda", cap: 4, pir: "alta", mods: [
  { t: "Deseo bajo en el hombre",
    tip: "No existe una cantidad normal de deseo. El trastorno exige escasez persistente de fantasías y deseo, unos seis meses y malestar, valorados según la edad y el contexto. Desear menos que la pareja es una discrepancia, no un trastorno, y la asexualidad es una orientación. La testosterona mejora el deseo solo si hay un déficit demostrado, y no mejora la erección.",
    v: [
      "Deseo sexual hipoactivo=Escasez persistente de fantasías y ganas, con malestar, valorada según el contexto",
      "Discrepancia de deseo=Diferencia de ganas entre los miembros de una pareja, que no es un trastorno",
      "Hipogonadismo=Déficit demostrado de testosterona",
      "Asexualidad=Orientación de quien no siente atracción sexual, y no un trastorno",
      "Deseo bajo secundario=Falta de ganas que aparece después de otra dificultad, como la de erección",
      "Prolactina alta=Alteración hormonal que conviene descartar con una analítica ante el deseo bajo",
      "Orden de aparición=Dato que aclara si faltó antes la erección o las ganas",
      "Pencina et al. (2024)=Estudio sobre testosterona, deseo y erección en hombres con déficit"
    ],
    g: [
      "En hombres con hipogonadismo, la testosterona mejora el deseo, pero no la ___.|erección|actividad sexual|libido",
      "La frecuencia de las relaciones es un ___ indicador del deseo.|mal|buen|único",
      "El profesional valora el deseo bajo según la edad y el ___ de vida.|contexto|nivel|ritmo",
      "Que uno quiera sexo cada semana y el otro cada mes es una ___ de deseo.|discrepancia|disfunción|inhibición",
      "A menudo, el deseo se apaga porque se deja de desear lo que se ___.|teme|conoce|consigue"
    ],
    tf: [
      "Se puede tener sexo sin ganas y tener ganas sin ocasión.|V",
      "La presión para cumplir suele ayudar a quien desea menos.|F|Suele empeorar la situación. La discrepancia es un asunto de los dos.",
      "El malestar que nace solo de la presión del entorno convierte la asexualidad en una disfunción.|F|La asexualidad es una orientación. La presión ajena no la convierte en un trastorno.",
      "La creencia de que el hombre siempre tiene ganas lleva a muchos a callar o a fingir.|V"
    ],
    q: [
      "Julián perdió la erección hace un año. Desde entonces evita acostarse a la vez que su pareja y ya no tiene ganas. ¿Qué hipótesis encaja mejor?|Deseo bajo secundario al miedo a fallar|Deseo hipoactivo presente de por vida|Asexualidad que no había reconocido|La dificultad de erección apareció antes que la falta de ganas, y la evitación la mantiene.",
      "Un hombre cansado pide testosterona que ha visto en un anuncio. ¿Qué haría falta para que estuviera indicada?|Un déficit hormonal demostrado|Un cansancio de más de seis meses|Un deseo menor que el de su pareja|Sin déficit demostrado no es el tratamiento, y la decisión corresponde al médico.",
      "Adrián nunca ha sentido atracción sexual y está a gusto así. ¿Qué procede?|No tratarlo como un trastorno|Iniciar terapia para el deseo bajo|Solicitar un estudio hormonal|La asexualidad es una orientación. Falta el malestar propio que exigiría un diagnóstico.",
      "Marcos ha perdido el interés por el sexo y también por sus aficiones, y duerme mal. ¿Qué conviene explorar antes?|Una depresión|Una discrepancia de deseo|Una orientación asexual|La pérdida de disfrute en otras áreas y el mal sueño orientan a valorar el ánimo."
    ],
    inc: [
      "Sobre el deseo hipoactivo en el varón|Se diagnostica por la frecuencia de relaciones|Requiere malestar clínicamente significativo|Obliga a revisar los tratamientos recientes|La frecuencia es un mal indicador: importan la escasez de fantasías y deseo, la duración y el malestar."
    ],
    seq: [],
    cls: [
      "Trastorno, discrepancia u orientación|Deseo hipoactivo: ausencia persistente de fantasías; malestar propio|Discrepancia de deseo: ritmos distintos en la pareja; asunto de los dos|Asexualidad: siempre ha sido así; nunca ha sentido atracción y está bien así"
    ] },
  { t: "Interés y excitación en la mujer",
    tip: "El DSM-5-TR une interés y excitación en un solo diagnóstico, que pide al menos tres de seis indicadores, unos seis meses y malestar. El deseo receptivo es normal. Sigue en debate si son uno o dos trastornos. Ayudan la psicoeducación, quitar frenos, la comunicación, la focalización sensorial, el mindfulness y la TCC. La excitación genital persistente aparece sin deseo y no es hipersexualidad.",
    v: [
      "Trastorno del interés/excitación femenino=Reducción de al menos tres de seis indicadores durante unos seis meses",
      "Deseo receptivo=El que surge después de iniciarse el contacto, como variante normal",
      "Excitación genital persistente=Activación molesta y no buscada que aparece sin deseo",
      "Control dual=Enfoque que localiza qué frena y qué acelera la respuesta sexual",
      "Focalización sensorial=Ejercicios de contacto sin meta",
      "Psicoeducación=Explicar cómo funciona el deseo y sus variantes",
      "Lista de espera=Grupo de comparación que no recibe atención durante el ensayo",
      "Brotto (2010a)=Argumentó que muchas mujeres no separan con claridad el deseo y la excitación"
    ],
    g: [
      "El diagnóstico del DSM-5-TR pide al menos ___ de seis indicadores.|tres|dos|cuatro",
      "A menudo rinde más quitar ___ que añadir estímulos.|frenos|hábitos|fantasías",
      "Comparar una terapia con una lista de espera tiende a ___ su efecto.|agrandar|reducir|anular",
      "La CIE-11 y las sociedades de medicina sexual prefieren ___ el deseo y la excitación.|separar|unir|eliminar",
      "La excitación genital persistente se distingue de la hipersexualidad porque aparece sin ___.|deseo|malestar|activación"
    ],
    tf: [
      "El placer o la excitación durante la actividad sexual es uno de los seis indicadores.|V",
      "El deseo que aparece solo después de empezar el contacto es un síntoma del trastorno.|F|Es deseo receptivo, una variante normal. Muchas personas responden y disfrutan en un buen contexto.",
      "Según el argumento de Brotto, conviene separar los dos diagnósticos porque se tratan distinto.|F|Brotto apoya unirlos, porque muchas mujeres no distinguen con claridad deseo y excitación.",
      "En un ensayo en línea, la TCC y el mindfulness mejoraron el deseo y la excitación.|V"
    ],
    q: [
      "Carmen casi nunca toma la iniciativa, pero disfruta cuando surge un momento tranquilo. ¿Cómo se interpreta?|Deseo receptivo|Deseo hipoactivo|Discrepancia de deseo|Responde y disfruta cuando el contexto acompaña. No hay disfunción.",
      "¿Quién cumple mejor los criterios del trastorno del interés/excitación?|Irene, diez meses sin interés, fantasías ni placer, y triste|Silvia, tres semanas sin interés, fantasías ni placer, y triste|Olga, diez meses con menos ganas que su pareja, y tranquila|Irene reúne al menos tres indicadores, la duración y el malestar.",
      "Pilar siente una activación genital molesta que no busca y que no se acompaña de ganas. ¿Qué actitud es correcta?|Escucharla y derivarla a medicina|Tratarla como una hipersexualidad|Explicarle que es deseo receptivo|La excitación genital persistente requiere escucha, evaluación médica y evitar bromas o suposiciones.",
      "Una mujer con mucha prisa, cansancio y miedo al dolor quiere recuperar el deseo. Según el control dual, ¿por dónde se empieza?|Por reducir lo que frena|Por añadir más estímulos|Por aumentar la frecuencia|Suele rendir más quitar frenos, como el cansancio, la prisa o el miedo al dolor."
    ],
    inc: [
      "Sobre la terapia en línea de Mahar y colaboradores|Superó a otro tratamiento activo|Redujo el malestar de las participantes|Halló efectos de tamaño grande|La comparación fue con una lista de espera, y eso obliga a la prudencia."
    ],
    seq: [],
    cls: [
      "Uno o dos trastornos|A favor de unir: DSM-5-TR; Brotto|A favor de separar: CIE-11; Parish y las sociedades de medicina sexual"
    ] },
  { t: "Fármacos para el deseo: beneficio real",
    tip: "Los fármacos para el deseo femenino tienen un beneficio modesto. La flibanserina suma medio encuentro satisfactorio al mes, con mareo y somnolencia. La testosterona transdérmica es la mejor apoyada, pero solo en posmenopáusicas con deseo bajo y malestar. Unos dos tercios de la mejora aparecen también con placebo. Estadísticamente significativo no equivale a un cambio importante en la vida.",
    v: [
      "Flibanserina=Fármaco oral diario para el deseo, con mareo y somnolencia como efectos adversos",
      "Bremelanotida=Inyección a demanda para el deseo que causa náuseas con frecuencia",
      "Testosterona transdérmica=Hormona aplicada sobre la piel, estudiada en posmenopáusicas con deseo bajo",
      "Efecto placebo=Mejora que se observa sin principio activo",
      "Estadísticamente significativo=Diferencia que difícilmente se debe al azar",
      "Relevancia para la persona=Cuánto mejora, a qué precio y si ella misma lo nota",
      "Weinberger et al. (2018)=Compararon la mejora en el FSFI con placebo y con tratamiento",
      "Jaspers et al. (2016)=Valoraron como muy baja la calidad de las pruebas de la flibanserina"
    ],
    g: [
      "La flibanserina aporta de media ___ encuentro satisfactorio más al mes.|medio|uno y medio|dos y medio",
      "El efecto adverso frecuente de la bremelanotida son las ___.|náuseas|cefaleas|alergias",
      "La testosterona transdérmica cuenta con apoyo en mujeres ___ con deseo bajo y malestar.|posmenopáusicas|embarazadas|adolescentes",
      "Según Weinberger, la mejora con placebo equivale a unos ___ de la del tratamiento.|dos tercios|dos quintos|dos décimos",
      "La flibanserina se toma ___.|a diario|a demanda|cada semana"
    ],
    tf: [
      "Con la testosterona transdérmica faltan datos de seguridad a largo plazo.|V",
      "Que un resultado sea estadísticamente significativo indica que el cambio es importante para la persona.|F|Solo indica que difícilmente se debe al azar. Falta saber cuánto mejora, a qué precio y si lo nota.",
      "La mejora con placebo demuestra que el problema de deseo era imaginario.|F|El grupo con placebo recibe atención, habla del problema, se observa y espera mejorar.",
      "La flibanserina multiplica aproximadamente por cuatro el riesgo de mareo.|V"
    ],
    q: [
      "Marta pide una pastilla para el deseo que ha visto en redes. ¿Qué respuesta es más adecuada?|Dar cifras claras y explorar qué frena su deseo|Asegurarle que le cambiará la vida en un mes|Decirle que esos fármacos solo son un negocio|Se informa del beneficio medio y de los efectos adversos, y se explora el contexto y la medicación.",
      "Un ensayo halla una mejora de 0,35 en una escala breve, estadísticamente significativa. ¿Qué lectura es prudente?|El cambio es real, pero pequeño|El cambio es grande y fiable|El cambio se debe solo al azar|Que la diferencia difícilmente se deba al azar no la convierte en un gran cambio.",
      "¿Qué explica parte de la mejora con placebo en estos ensayos?|Recibir atención y esperar mejorar|Tomar una dosis baja del fármaco|Tener un diagnóstico equivocado|También influyen hablar del problema, observarse y las variaciones naturales del deseo.",
      "¿A quién se dirige la testosterona transdérmica con mejor apoyo en los estudios?|Posmenopáusica con deseo bajo y malestar|Mujer joven con deseo bajo y sin malestar|Mujer de cualquier edad cansada y sin ganas|No es un remedio general para la falta de ganas. La indica y vigila el personal médico."
    ],
    inc: [
      "Sobre los fármacos para el deseo femenino|La bremelanotida se toma por vía oral cada día|La testosterona puede causar acné y vello|La flibanserina puede causar somnolencia|La bremelanotida es una inyección a demanda. La oral y diaria es la flibanserina."
    ],
    seq: [],
    cls: [
      "Fármaco y rasgos|Flibanserina: oral y diaria; mareo y somnolencia|Bremelanotida: inyección a demanda; náuseas|Testosterona transdérmica: sobre la piel; acné y vello"
    ] },
  { t: "Conducta sexual compulsiva",
    tip: "La CIE-11 la recoge (6C72) entre los trastornos del control de impulsos, no entre las adicciones, y el DSM-5-TR no la incluye. Lo central es la pérdida de control persistente, con malestar o deterioro. No bastan un deseo alto ni el malestar que nace solo de la desaprobación moral. La meta del tratamiento no es la abstinencia, sino recuperar la libertad de elegir.",
    v: [
      "CSBD=Cuadro 6C72 de la CIE-11 en el que falla de forma repetida el control de los impulsos sexuales",
      "Culpa moral=Malestar por el choque entre la conducta y los propios valores",
      "Deseo alto=Muchas ganas con el control conservado y sin deterioro",
      "Trastorno hipersexual=Propuesta de Kafka que el DSM-5 rechazó",
      "Trastorno bipolar=Cuadro que hay que explorar, porque en la manía puede aumentar la conducta sexual",
      "Libertad de elegir=Meta del tratamiento, en lugar de la abstinencia sexual",
      "Dickenson et al. (2018)=Cribado estadounidense de malestar y descontrol sexual",
      "Función de la conducta=Lo que se busca con ella, como aliviar la soledad o la ansiedad"
    ],
    g: [
      "La CIE-11 sitúa el CSBD entre los trastornos del ___.|control de impulsos|deseo sexual|estado de ánimo",
      "El rasgo que separa el CSBD del deseo alto es la pérdida de ___.|control|placer|intimidad",
      "El trastorno hipersexual fue propuesto por ___ para el DSM-5.|Kafka|Grubbs|Briken",
      "El 8,6 % hallado por Dickenson corresponde a un ___.|cribado|diagnóstico|tratamiento",
      "En el estudio de 42 países, había buscado tratamiento una ___ de quienes puntuaban como CSBD.|minoría|mitad|mayoría"
    ],
    tf: [
      "En el CSBD, la persona puede continuar con la conducta incluso sin obtener placer.|V",
      "La adicción al sexo figura como diagnóstico en el DSM-5-TR.|F|No figura, y la CIE-11 habla de control de impulsos, no de adicción.",
      "Tener muchas parejas sexuales indica un CSBD aunque haya control y no haya daño.|F|Ni el número de parejas ni el deseo alto bastan si se conserva el control y no hay deterioro.",
      "La TCC y las terapias de aceptación se emplean en el CSBD con pruebas todavía escasas.|V"
    ],
    q: [
      "Tres hombres consultan por su uso de pornografía. ¿Qué dato apunta más a un CSBD?|Ha intentado parar varias veces sin lograrlo|La ve cada semana y se siente culpable por ello|La ve a diario sin que afecte a su vida|El CSBD exige fallar de forma repetida en el control, con malestar o deterioro. No bastan la frecuencia ni la culpa moral.",
      "Óscar busca encuentros varias horas al día, ha perdido un empleo, no logra parar y ya no lo disfruta. ¿Qué cuadro encaja?|CSBD|Deseo alto|Culpa moral|Hay fracaso repetido del control, deterioro y continuidad a pesar de las consecuencias.",
      "Irma duerme dos horas, está eufórica, gasta sin medida y multiplica sus encuentros sexuales desde hace una semana. ¿Qué se explora primero?|Un episodio de manía|Un CSBD de inicio reciente|Un choque con sus valores|En la manía del trastorno bipolar puede aumentar la conducta sexual. Además, el CSBD pide un patrón persistente.",
      "¿Qué riesgo señalan quienes piden prudencia con este diagnóstico?|Convertir en enfermedad un deseo alto|Dejar sin nombre las disfunciones|Confundir la manía con la depresión|Briken y colaboradores advierten del riesgo de patologizar un deseo alto o una culpa moral."
    ],
    inc: [
      "Sobre el tratamiento del CSBD|Persigue la abstinencia sexual completa|Trabaja otras formas de regular las emociones|Identifica las situaciones de riesgo|La meta es recuperar la libertad de elegir y las áreas abandonadas, no la abstinencia."
    ],
    seq: [],
    cls: [
      "Deseo alto, culpa moral o CSBD|Deseo alto: control conservado sin malestar|Culpa moral: choque con los propios valores; control conservado con malestar|CSBD: intentos fallidos de parar; deterioro importante"
    ] }
] },
{ n: 12, t: "Dificultades de erección y eyaculación", cap: 4, pir: "alta", mods: [
  { t: "Cuando la erección falla",
    tip: "Un fallo aislado es corriente. El trastorno eréctil exige que ocurra en el 75–100 % de las ocasiones, unos seis meses y malestar. Las causas suelen mezclarse, y el miedo a fallar puede mantener un problema de origen físico. El inicio brusco y situacional orienta a lo psicológico, y el progresivo y generalizado, a lo orgánico. Una dificultad nueva y mantenida exige una revisión cardiovascular.",
    v: [
      "Trastorno eréctil=Dificultad para lograr o mantener la rigidez en casi todas las ocasiones, con malestar",
      "Inicio brusco=Pista que orienta a un mayor peso psicológico del problema de erección",
      "Inicio progresivo=Pista que orienta a un mayor peso orgánico del problema de erección",
      "Causa vascular=Hipertensión, diabetes, colesterol alto o tabaco",
      "Causa neurológica=Lesiones o enfermedades que afectan a los nervios",
      "Barlow (1986)=Describió el círculo de ansiedad y vigilancia que mantiene el problema",
      "Vlachopoulos et al. (2013)=Metaanálisis que relacionó la disfunción eréctil con más riesgo cardiovascular",
      "Riesgo relativo de 1=Valor que indica igual riesgo en los dos grupos"
    ],
    g: [
      "Las estimaciones de disfunción eréctil varían mucho según el método, la edad y la ___.|definición|orientación|personalidad",
      "La frecuencia de la disfunción eréctil ___ con la edad.|aumenta|disminuye|se mantiene",
      "Quien vigila su erección en lugar de atender a lo que siente pierde ___.|excitación|sensibilidad|información",
      "La disfunción eréctil y el infarto comparten factores de ___.|riesgo|protección|personalidad",
      "Las erecciones matutinas que faltan orientan a un peso ___.|orgánico|psicológico|situacional"
    ],
    tf: [
      "El miedo a fallar puede agravar un problema de erección que empezó por una causa vascular leve.|V",
      "La disfunción eréctil causa el infarto de miocardio.|F|Es una asociación: ambos comparten factores de riesgo, y la erección puede dar el aviso antes.",
      "Los problemas de erección son casi siempre psicológicos.|F|Suele haber un componente vascular o mixto, sobre todo desde la mediana edad.",
      "Perder la erección en un primer encuentro, por nervios, no basta para hablar de trastorno eréctil.|V"
    ],
    q: [
      "Fermín, fumador de 54 años, tiene erecciones cada vez más débiles, también al despertar, y lo atribuye al estrés. ¿Qué procede?|Revisión médica, antes o a la vez que la terapia|Terapia sexual y revisión solo si no mejora|Manejo del estrés laboral durante seis meses|El inicio progresivo y la falta de erecciones matutinas aconsejan revisar tensión, glucosa, lípidos y tabaco.",
      "Un hombre pierde la erección de golpe, solo con su pareja, y la conserva al despertar. ¿Qué es correcto?|Hay indicios de un peso psicológico|Queda descartada una causa orgánica|Queda demostrada la ansiedad|Las pistas orientan, pero no sustituyen a la exploración ni demuestran la causa.",
      "¿Qué secuencia describe el círculo de Barlow?|Temor, vigilancia, menos excitación y fallo|Fallo, descanso, más excitación y temor|Deseo, vigilancia, más excitación y fallo|La vigilancia resta excitación, la erección se debilita y el temor queda confirmado.",
      "Un estudio da un 3 % de disfunción eréctil y otro, un 76,5 %. ¿Qué indica esa diferencia?|Que no miden lo mismo|Que el problema aumenta cada año|Que uno de los dos es inventado|Cambian el método, la definición y la edad de la muestra."
    ],
    inc: [
      "Sobre las causas de la disfunción eréctil|La testosterona muy baja afecta poco al deseo|Algunos medicamentos pueden interferir|La exigencia de rendimiento puede influir|La testosterona muy baja afecta sobre todo al deseo."
    ],
    seq: [
      "Círculo de la ansiedad|Temor a fallar>Vigilancia de la erección>Menos excitación>La erección se debilita>El temor se confirma"
    ],
    cls: [
      "Pistas sobre el origen|Peso psicológico: inicio brusco; falla en unas situaciones y en otras no; erecciones matutinas conservadas|Peso orgánico: inicio progresivo; falla en todas las situaciones; erecciones matutinas ausentes"
    ] },
  { t: "Tratarla: pastilla, terapia o ambas",
    tip: "Los iPDE5 son la primera línea farmacológica. Facilitan la erección cuando ya hay excitación, no crean deseo y están contraindicados con nitratos y con poppers. La terapia sexual trabaja lo que mantiene el problema. Combinar ambas mejoró más los síntomas que cada una por separado, con evidencia modesta. El ejercicio ayuda cuando el origen es vascular o está ligado a la inactividad.",
    v: [
      "iPDE5=Fármacos como el sildenafilo o el tadalafilo, que facilitan la erección si hay excitación",
      "Nitratos=Fármacos para la angina de pecho, contraindicados con el sildenafilo",
      "Poppers=Droga recreativa con nitritos, peligrosa junto a los fármacos para la erección",
      "Alprostadilo=Vasodilatador de aplicación local para los problemas de erección",
      "Suelo pélvico=Músculos que sostienen la base del pene y pueden entrenarse",
      "Prótesis de pene=Opción médica de último término",
      "Schmidt et al. (2014)=Revisión en la que combinar fármaco e intervención psicológica dio mejor resultado",
      "Dwulit y Rzymski (2019)=Hallaron poca o ninguna prueba de que la pornografía cause disfunción eréctil"
    ],
    g: [
      "Los iPDE5 solo actúan si hay ___.|excitación|pareja|ayuno",
      "Con nitratos, el sildenafilo puede provocar una caída peligrosa de la ___.|tensión|glucosa|temperatura",
      "Una erección es una urgencia médica cuando dura más de ___ horas.|cuatro|dos|ocho",
      "En la revisión de Schmidt, la terapia sola y el fármaco solo ___.|no difirieron|empeoraron|fracasaron",
      "El ejercicio que mejoró la erección sumaba unos 160 minutos ___.|semanales|diarios|mensuales"
    ],
    tf: [
      "Los poppers pueden combinarse con el sildenafilo porque no son un medicamento.|F|Contienen nitritos, de efecto parecido a los nitratos. Juntos, la tensión puede caer de forma peligrosa.",
      "En la terapia sexual para la erección puede pactarse una pausa en la penetración.|V",
      "Está demostrado que ver pornografía causa disfunción eréctil.|F|La revisión de Dwulit y Rzymski encontró poca o ninguna prueba. Se explora el uso sin culpar.",
      "Añadir terapia de grupo al sildenafilo redujo los abandonos frente al fármaco solo.|V"
    ],
    q: [
      "Samuel toma la pastilla, se sienta a esperar la erección y concluye que no le funciona. ¿Qué hay que explicarle?|Que necesita estímulo y excitación|Que debe doblar la dosis la próxima vez|Que el problema es la falta de deseo|Los iPDE5 no producen una erección por sí solos: la facilitan cuando ya hay excitación.",
      "¿Qué pregunta es obligada antes de usar un iPDE5?|Si toma nitratos o usa poppers|Si toma antidepresivos o cannabis|Si toma anticoagulantes o alcohol|La combinación con nitratos o nitritos puede causar una caída peligrosa de la tensión.",
      "Iván perdió la erección tras una noche de copas y ahora le ocurre con su novio, pero no a solas. La revisión es normal. ¿Qué opción es razonable?|Terapia sexual, con o sin apoyo de un iPDE5|Testosterona, con o sin apoyo de terapia|Prótesis de pene, con o sin apoyo de terapia|El inicio brusco y el patrón situacional apuntan a la ansiedad de rendimiento.",
      "¿Qué lógica clínica tiene combinar fármaco y terapia?|Uno da seguridad y la otra reduce el miedo|Uno crea el deseo y la otra lo mantiene|Uno cura la causa y la otra evita recaídas|El fármaco rompe la cadena de fallos, y la terapia evita que la confianza dependa de la pastilla."
    ],
    inc: [
      "Sobre el tratamiento de la disfunción eréctil|El tadalafilo es un tratamiento hormonal|El ejercicio requiere meses de constancia|La terapia puede ampliar el repertorio sexual|El tadalafilo es un iPDE5, igual que el sildenafilo, el vardenafilo y el avanafilo."
    ],
    seq: [],
    cls: [
      "Opción de tratamiento|iPDE5: vardenafilo; avanafilo; tadalafilo|Terapia sexual: focalización sensorial; trabajo con pensamientos; pausa pactada en la penetración|Otras opciones médicas: dispositivo de vacío; alprostadilo; prótesis"
    ] },
  { t: "Eyaculación precoz: cuándo lo es",
    tip: "No se define solo por el reloj: cuentan también la falta de control y el malestar. En la forma primaria, la referencia es un minuto desde las primeras relaciones. En la adquirida, una reducción molesta hasta unos tres minutos o menos. La mediana cronometrada fue de 5,4 minutos. Parada y arranque es de Semans, y compresión, de Masters y Johnson, con evidencia débil e inconsistente.",
    v: [
      "Eyaculación precoz primaria=La que llega en torno a un minuto desde las primeras relaciones",
      "Eyaculación precoz adquirida=Reducción posterior y molesta del tiempo, a menudo hasta tres minutos o menos",
      "Parada y arranque=Detener la estimulación antes del punto de no retorno y reanudarla después",
      "Compresión=Presionar brevemente el pene en la pausa para reducir la excitación",
      "Semans (1956)=Autor de la técnica que alterna detener y reanudar la estimulación",
      "Dapoxetina=ISRS de acción corta que se toma a demanda",
      "Waldinger et al. (2005)=Pidieron a 500 parejas de cinco países que cronometraran sus coitos",
      "Corty y Guardiani (2008)=Recogieron la opinión de terapeutas sobre la duración del coito"
    ],
    g: [
      "La mediana de duración del coito medida con cronómetro fue de ___ minutos.|5,4|9,5|13,2",
      "La técnica de compresión se atribuye a ___.|Masters y Johnson|Waldinger|Semans",
      "Los terapeutas de Corty y Guardiani consideran adecuado un coito de ___ minutos.|3 a 7|7 a 13|10 a 30",
      "En los mayores de 51 años, la mediana era ___ que en los de 18 a 30.|menor|mayor|idéntica",
      "El 97,8 % de éxito que comunicaron Masters y Johnson no se ha ___.|replicado|publicado|criticado"
    ],
    tf: [
      "La forma primaria se define por una referencia de unos tres minutos.|F|La referencia de la primaria es un minuto. Los tres minutos corresponden a la adquirida.",
      "En la forma adquirida ha habido antes una etapa con un tiempo mayor.|V",
      "Los rangos de Corty y Guardiani son una norma medida con cronómetro.|F|Son la opinión de terapeutas sexuales. La medida con cronómetro es la de Waldinger.",
      "En prácticas distintas de la penetración vaginal orientan más el control percibido y el malestar que los minutos.|V"
    ],
    q: [
      "Lucas, de 45 años, tardaba unos ocho minutos. Desde hace un año eyacula a los dos, sin control, y evita las relaciones. ¿Qué forma sugiere, según la ISSM?|Adquirida|Primaria|Ninguna, porque supera un minuto|Es una reducción posterior y molesta del tiempo, con falta de control y evitación.",
      "Joel consulta angustiado porque «solo» dura diez minutos. ¿Qué necesita?|Información sobre los tiempos reales|Dapoxetina a demanda|Entrenamiento en compresión|No tiene eyaculación precoz. Diez minutos están muy por encima de la mediana.",
      "¿Qué concluyó la revisión de Cooper sobre lo conductual añadido al fármaco?|Sumó entre medio minuto y un minuto|Sumó entre cinco y diez minutos|Anuló el beneficio del fármaco|El efecto es pequeño, y sin fármaco lo conductual superó a la lista de espera solo en algunos ensayos.",
      "Un hombre dice que eyacula a los dos minutos. ¿Qué pregunta aclara si es primaria o adquirida?|Si siempre fue así|Si su pareja lo sabe|Si le pasa a otros hombres|El error más frecuente es diagnosticar por los minutos sin preguntar si siempre fue así."
    ],
    inc: [
      "Sobre los criterios de la eyaculación precoz|El tiempo basta para diagnosticarla|El DSM-5-TR pide al menos seis meses|La ISSM distingue forma primaria y adquirida|Ningún diagnóstico se basa solo en el reloj: cuentan también la falta de control y el malestar."
    ],
    seq: [
      "Técnica de parada y arranque|Estimulación>Se notan las sensaciones previas al punto de no retorno>Se detiene la estimulación>La excitación baja>Se reanuda la estimulación"
    ],
    cls: [
      "Primaria o adquirida|Primaria: desde las primeras relaciones; en torno a un minuto|Adquirida: aparece más tarde; hasta unos tres minutos o menos"
    ] },
  { t: "Eyaculación retardada",
    tip: "Es la disfunción masculina menos estudiada: retraso, infrecuencia o ausencia de eyaculación no buscados y con malestar, sin un número de minutos que marque el límite. Hay que revisar los fármacos, sobre todo los ISRS, y los nervios. En la retrógrada, el semen va a la vejiga y puede haber orgasmo. Que sea fácil a solas orienta al tipo de estimulación, la ansiedad o la relación.",
    v: [
      "Eyaculación retardada=Retraso, infrecuencia o ausencia no buscados y con malestar",
      "Eyaculación retrógrada=Paso del semen a la vejiga, con posible orgasmo y poca o ninguna salida",
      "Aneyaculación=Ausencia completa de salida de semen, que requiere estudio médico",
      "Alfabloqueantes=Fármacos para los síntomas urinarios asociados a la forma retrógrada",
      "Neuropatía=Daño de los nervios, como el de la diabetes, que puede retrasar la eyaculación",
      "Masturbación muy específica=Presión, ritmo o postura que el encuentro en pareja no reproduce",
      "Ampliar los estímulos=Variar presión, ritmo y contexto para no depender de una sola forma",
      "Bajar la exigencia=Retirar la eyaculación como meta y atender al placer"
    ],
    g: [
      "En la eyaculación retrógrada, el semen pasa a la ___.|vejiga|uretra|próstata",
      "Entre los fármacos, hay que preguntar siempre por los ___.|ISRS|nitratos|antibióticos",
      "Que la eyaculación sea fácil a solas y difícil en pareja indica un patrón ___.|situacional|generalizado|orgánico",
      "La disfunción sexual masculina menos estudiada es la eyaculación ___.|retardada|precoz|dolorosa",
      "Las recomendaciones para la eyaculación retardada proceden sobre todo de la ___.|experiencia clínica|genética molecular|encuesta poblacional"
    ],
    tf: [
      "Tener una erección no garantiza estar excitado.|V",
      "El DSM-5-TR fija en treinta minutos el límite de la eyaculación retardada.|F|No hay un número de minutos. Importa que la persona quiera eyacular y no lo consiga o le cueste mucho.",
      "Una cirugía por agrandamiento benigno de la próstata puede dar lugar a eyaculación retrógrada.|V",
      "Retrasar la eyaculación a propósito cumple los criterios de la eyaculación retardada.|F|El diagnóstico exige que el retraso no sea buscado y que cause malestar."
    ],
    q: [
      "Tomás empezó un ISRS hace cinco meses y desde entonces no eyacula ni solo ni con su mujer. ¿Qué es lo primero?|Que lo consulte con quien lo recetó|Que practique la focalización sensorial|Que varíe la forma de masturbarse|El inicio tras el fármaco y el carácter generalizado apuntan al medicamento.",
      "Tras una cirugía por agrandamiento benigno de la próstata, un hombre siente el orgasmo con normalidad, pero apenas sale semen. ¿Qué es lo más compatible?|Eyaculación retrógrada|Eyaculación retardada|Trastorno eréctil adquirido|Hay orgasmo, así que no es un retraso: el semen pasa a la vejiga.",
      "Hernán eyacula con facilidad a solas, con una presión muy intensa, pero no con su pareja. ¿Qué paso conviene?|Variar presión y ritmo al masturbarse|Iniciar un alfabloqueante a demanda|Entrenar la parada y arranque|Se trata de ampliar los estímulos y acercar poco a poco la masturbación y los encuentros en pareja.",
      "¿Qué interpretación equivocada suele hacer la pareja ante este problema?|Que ya no le resulta atractiva|Que el otro es demasiado mayor|Que hay un problema de fertilidad|Puede vivirlo como falta de atracción o rechazo. Hablarlo forma parte del abordaje."
    ],
    inc: [
      "Sobre la eyaculación retardada|Suele vivirse como una ventaja|A veces se finge el orgasmo para terminar|La edad puede reducir la sensibilidad|Quien la vive suele describir cansancio, frustración y sensación de estar trabajando."
    ],
    seq: [],
    cls: [
      "Diagnóstico diferencial|Eyaculación retardada: llega muy tarde o pocas veces; puede ser fácil a solas|Eyaculación retrógrada: el semen va a la vejiga; se asocia a los alfabloqueantes|Aneyaculación: ausencia completa de semen"
    ] }
] }
);

// SAIMAP Psicología · Sexología · Unidades 13–16
window.COURSE.units.push(
{ n: 13, t: "Orgasmo y dolor", cap: 4, pir: "alta", mods: [
  { t: "Dificultad para llegar al orgasmo",
    tip: "El trastorno orgásmico femenino exige que el problema aparezca en el 75–100 % de las ocasiones, durante unos seis meses, con malestar y pese a una estimulación adecuada. No llegar al orgasmo solo con penetración es lo más común, no una disfunción. La masturbación dirigida, la focalización sensorial y la psicoterapia son las intervenciones con más apoyo.",
    v: [
      "Trastorno orgásmico femenino=Clímax ausente, infrecuente, tardío o poco intenso, con malestar y buena estimulación",
      "Dificultad primaria=La que ha existido siempre, desde el inicio de la vida sexual",
      "Dificultad adquirida=La que empieza en un momento dado, tras una etapa sin problemas",
      "Dificultad situacional=La que aparece solo en ciertas circunstancias, por ejemplo en pareja",
      "Dificultad generalizada=La que se presenta en toda circunstancia, a solas y en compañía",
      "Masturbación dirigida=Programa gradual de conocimiento y exploración del propio cuerpo",
      "Biblioterapia=Lectura de materiales de ayuda, con menos apoyo si no hay acompañamiento",
      "Alineación coital=Cambio de postura para aumentar el roce del clítoris"
    ],
    g: [
      "Sin malestar o sin ___ adecuada, no hay trastorno orgásmico femenino.|estimulación|penetración|lubricación",
      "Si el orgasmo es posible a solas, se considera que la respuesta está ___.|conservada|inhibida|retrasada",
      "En la encuesta de Herbenick, para el 36,6 % de las mujeres la estimulación del clítoris era ___.|necesaria|indiferente|molesta",
      "Entre los fármacos que dificultan el orgasmo destacan los ___.|antidepresivos ISRS|antibióticos orales|anestésicos locales",
      "La correlación entre comunicación sexual y orgasmo es ___ y no demuestra causa.|modesta|elevada|negativa"
    ],
    tf: [
      "Una mujer que rara vez tiene orgasmos y vive su sexualidad con satisfacción no tiene un trastorno.|V",
      "La biblioterapia sola tiene tanto apoyo como la masturbación dirigida.|F|En la revisión de Marchand (2021), la biblioterapia sola figura entre las intervenciones con menor apoyo.",
      "El criterio de frecuencia exige que la dificultad aparezca en el 75–100 % de las ocasiones.|V",
      "Llegar al orgasmo a solas pero no en pareja indica que la capacidad de respuesta está dañada.|F|Indica que está conservada. Se exploran la estimulación, la comunicación y la vigilancia durante el encuentro."
    ],
    q: [
      "Lucía, de 33 años, tiene orgasmos a solas, pero no con la penetración, y su pareja lo vive como un fracaso. ¿Cómo se interpreta?|Es una variación muy común|Es un trastorno orgásmico primario|Es un trastorno orgásmico situacional|Falta el requisito de una estimulación adecuada. Conviene explicar los datos e incluir la estimulación que ya conoce.",
      "Nuria, de 45 años, nunca ha tenido un orgasmo, evita explorarse por vergüenza y sufre por ello. ¿Qué primera opción encaja mejor?|La masturbación dirigida|La biblioterapia sin apoyo|La técnica de alineación coital|Es de las intervenciones con mayor apoyo y empieza por la información y el conocimiento del propio cuerpo.",
      "Una paciente deja de tener orgasmos de forma brusca tras empezar un ISRS. ¿Qué procede?|Revisarlo con quien lo prescribió|Suspender el fármaco por su cuenta|Atribuirlo a su relación de pareja|Un cambio brusco tras empezar un fármaco exige revisarlo con el profesional que lo recetó.",
      "¿Qué grupo reúne intervenciones con mayor apoyo según Marchand (2021)?|Focalización sensorial y psicoterapia|Desensibilización y alineación coital|Biblioterapia sola y desensibilización|El mayor apoyo es para la masturbación dirigida, la focalización sensorial y la psicoterapia."
    ],
    inc: [
      "Sobre el trastorno orgásmico femenino|Se diagnostica si no hay orgasmo con la penetración|Requiere que la dificultad cause malestar|Puede consistir en un orgasmo muy poco intenso|La mayoría necesita o agradece la estimulación del clítoris. No llegar solo con penetración no es una disfunción."
    ],
    seq: [
      "Masturbación dirigida|Información anatómica y observación del cuerpo>Exploración de sensaciones>Identificación de lo placentero>Traslado a la pareja, si se desea"
    ],
    cls: [
      "Apoyo de cada intervención (Marchand, 2021)|Mayor apoyo: masturbación dirigida; focalización sensorial; psicoterapia|Menor apoyo: desensibilización; biblioterapia sola; alineación coital"
    ] },
  { t: "Dolor genitopélvico y vaginismo",
    tip: "El DSM-5-TR une la dispareunia y el vaginismo en el trastorno de dolor genitopélvico/penetración, y el espasmo ya no es el criterio central. Si hay contracción, es involuntaria. El modelo de miedo y evitación explica cómo se mantiene: catastrofismo, tensión, menos excitación y más dolor. Primero se descartan causas médicas, y encontrarlas no excluye la ayuda psicológica.",
    v: [
      "Dispareunia=Dolor con las relaciones sexuales",
      "Vaginismo=Tensión muscular involuntaria que dificulta la penetración, con miedo al dolor",
      "Vulvodinia=Dolor vulvar de tres meses o más sin una causa clara identificable",
      "Vestibulodinia provocada=Dolor al tocar o presionar la entrada de la vagina",
      "Dolor genitopélvico/penetración=Diagnóstico único del DSM-5-TR que reúne dos trastornos antes separados",
      "Catastrofismo=Interpretación extrema de la experiencia dolorosa, como «me voy a desgarrar»",
      "Evitación=Conducta que alivia a corto plazo e impide comprobar que puede ir de otro modo",
      "Respuesta solícita=Reacción de gran alarma de la pareja, asociada a más dolor"
    ],
    g: [
      "En el DSM-5-TR, el ___ dejó de ser el criterio central del vaginismo.|espasmo|miedo|dolor",
      "La contracción muscular del vaginismo es ___.|involuntaria|deliberada|simulada",
      "El dolor vulvar de tres meses o más sin causa clara se llama ___.|vulvodinia|dispareunia|vaginismo",
      "La respuesta de la pareja que anima a adaptarse y buscar alternativas se asoció a ___ dolor.|menos|más|igual",
      "La vestibulodinia provocada afecta a alrededor del ___ de las mujeres.|12 %|2 %|40 %"
    ],
    tf: [
      "En el DSM-5-TR, dispareunia y vaginismo son dos diagnósticos independientes.|F|Se unieron en el trastorno de dolor genitopélvico/penetración, porque en la práctica cuesta distinguirlos.",
      "El dolor sexual también existe en los hombres, aunque apenas se ha estudiado.|V",
      "Si se encuentra una causa física del dolor, la ayuda psicológica deja de estar indicada.|F|Una causa física no excluye la ayuda psicológica, y no hallarla no significa que el dolor sea imaginario.",
      "Para el diagnóstico basta una de las cuatro dificultades descritas, si dura unos seis meses y causa malestar.|V"
    ],
    q: [
      "Marina, de 27 años, sintió dolor en su primera penetración. Hoy no puede usar tampones y se tensa al pensarlo, aunque mantiene el deseo. ¿Qué la bloquea?|La anticipación del dolor|La pérdida del deseo sexual|La falta de excitación previa|Su deseo está conservado. El miedo al dolor provoca tensión y evitación, y eso mantiene el problema.",
      "Al notar que ella siente dolor, su pareja para todo, se alarma y evita cualquier contacto. ¿Qué halló Rosen en casos así?|Se asocia a más dolor|Se asocia a menos dolor|No guarda relación con él|En mujeres con vestibulodinia, la respuesta muy solícita se asoció a más dolor. La alarma confirma que hay peligro.",
      "¿Cuál es la primera pregunta más útil ante una paciente que se tensa por miedo a la penetración?|«¿Qué temes que ocurra?»|«¿Por qué no te relajas?»|«¿Seguro que lo deseas?»|Preguntar por lo temido permite trabajar las creencias. Pedir que se relaje sugiere que lo hace a propósito.",
      "¿Qué distingue a la vestibulodinia provocada de la vulvodinia en general?|El dolor surge al tocar o presionar|El dolor dura menos de tres meses|El dolor tiene siempre causa clara|En la vestibulodinia provocada, el dolor aparece al tocar o presionar la entrada de la vagina."
    ],
    inc: [
      "Sobre el dolor genitopélvico/penetración|Se define por un espasmo voluntario de la vagina|Puede incluir un miedo intenso al dolor|Puede incluir tensión marcada del suelo pélvico|La contracción, si existe, es involuntaria, y el espasmo ya no es el criterio central."
    ],
    seq: [
      "Círculo de miedo y evitación|Experiencia dolorosa>Interpretación catastrófica>Tensión y vigilancia>Menos excitación y lubricación>Más dolor en el siguiente intento"
    ],
    cls: [] },
  { t: "Cómo se trata el dolor",
    tip: "El dolor sexual tiene tratamiento, a ser posible con ginecología, fisioterapia del suelo pélvico y psicología. La exposición gradual, con o sin dilatadores, busca comprobar que lo temido no ocurre, no estirar. En el ensayo de ter Kuile superó con claridad a la lista de espera, pero no se comparó con otra terapia. La penetración dolorosa se suspende, porque insistir refuerza el miedo.",
    v: [
      "Exposición acompañada=Acercamiento gradual a lo temido, con la guía de una terapeuta",
      "Dilatadores vaginales=Dispositivos de tamaño creciente que controla la propia persona",
      "Ginecología=Disciplina del equipo que explora y trata las causas médicas",
      "Fisioterapia del suelo pélvico=Enseña a reconocer y soltar la musculatura de la zona",
      "Psicología=Disciplina del equipo que trabaja el miedo, las creencias y la relación",
      "Lidocaína=Anestésico local con el que se comparó la terapia de pareja",
      "ter Kuile et al. (2013)=Ensayo de exposición en vaginismo frente a lista de espera",
      "Maseroli et al. (2018)=Contrastaron los estudios observacionales y los ensayos sobre vaginismo"
    ],
    g: [
      "En el ensayo de ter Kuile, el coito fue posible en el ___ de las mujeres tratadas.|89 %|50 %|11 %",
      "Los dilatadores los controla la propia ___.|persona|pareja|terapeuta",
      "La mejora con exposición pasaba por modificar las ___ sobre la penetración.|creencias catastróficas|preferencias sexuales|tensiones musculares",
      "En los ensayos controlados sobre vaginismo solo aparece una ___ a favor del tratamiento.|tendencia|certeza|ventaja amplia",
      "En la vestibulodinia, la terapia cognitivo-conductual ___ superó a la lidocaína en varios resultados.|de pareja|de grupo|por internet"
    ],
    tf: [
      "Seguir intentando la penetración con dolor ayuda a habituarse y reduce el miedo.|F|Insistir con dolor refuerza el miedo. El plan suspende la penetración dolorosa y mantiene otras prácticas placenteras.",
      "En el vaginismo, los estudios observacionales comunican una mejora de alrededor del 80 %.|V",
      "Los dilatadores actúan sobre todo ensanchando la vagina mediante un estiramiento forzado.|F|Son una herramienta de exposición gradual. El objetivo es comprobar que lo temido no ocurre.",
      "Usar un tampón o pasar una revisión sin angustia pueden ser objetivos válidos del tratamiento.|V"
    ],
    q: [
      "Una paciente con vaginismo usa los dilatadores «apretando los dientes» para acabar antes. ¿Qué conviene decirle?|Que pare y avance a su ritmo|Que pase ya al tamaño siguiente|Que delegue el control en su pareja|Usarlos aguantando enseña lo contrario de lo que se busca. Ella decide cuándo empezar, avanzar o parar.",
      "¿Qué cautela exige el resultado del ensayo de ter Kuile et al. (2013)?|Se comparó con una lista de espera|Se comparó con un anestésico local|Se comparó con una terapia de pareja|La muestra era pequeña y el control no recibía tratamiento, así que no muestra ventaja sobre otra terapia.",
      "¿Qué explica que los datos observacionales sobre vaginismo parezcan mejores que los de los ensayos?|Que carecen de grupo de comparación|Que incluyen solo casos muy graves|Que miden únicamente la satisfacción|Sin comparación no se sabe cuánto se debe a la terapia y cuánto al paso del tiempo o a las expectativas.",
      "Una pareja quiere tratar el dolor de ella y pregunta si debe evitar toda intimidad. ¿Qué respuesta es adecuada?|Mantener prácticas sin penetración|Suspender todo contacto físico|Seguir con la penetración habitual|Se suspende la penetración dolorosa, pero se conserva la intimidad con prácticas que resulten placenteras."
    ],
    inc: [
      "Sobre el tratamiento del dolor sexual|Su meta obligada es conseguir el coito|Conviene un equipo de varias disciplinas|La pareja participa si la hay y se desea|La meta es reducir el dolor y el miedo y recuperar el placer. El coito es un objetivo solo si la persona lo quiere."
    ],
    seq: [
      "Plan ante el dolor sexual|Validar el dolor y explicar el círculo>Explorar las causas médicas>Suspender la penetración dolorosa>Mantener la intimidad sin penetración>Exponerse de forma gradual>Incluir a la pareja, si se desea"
    ],
    cls: [
      "Quién hace qué en el equipo|Ginecología: explorar causas médicas; tratar una infección|Fisioterapia: reconocer la musculatura; aprender a soltarla|Psicología: trabajar el miedo; revisar creencias; abordar la relación"
    ] },
  { t: "Mitos sobre el orgasmo y el punto G",
    tip: "La idea de Freud de un orgasmo vaginal maduro y otro clitoridiano inmaduro no tiene apoyo. La existencia del punto G como estructura propia no está probada, aunque el placer en esa zona es real y podría explicarse por una región funcional. Exigir simultaneidad, orgasmo seguro o emisión de líquido convierte el encuentro en un examen. Fingir protege a corto plazo, pero impide cambiar lo que no funciona.",
    v: [
      "Freud=Sostuvo que la mujer adulta debía trasladar el orgasmo a la vagina",
      "Punto G=Supuesta zona concreta y muy sensible de la pared anterior de la vagina",
      "Región funcional=Explicación alternativa en la que confluyen clítoris, uretra y vagina",
      "O'Connell et al. (2005)=Describieron la relación del clítoris con la uretra y la vagina",
      "Vieira-Baptista et al. (2021)=Revisión sistemática de los datos sobre el punto G",
      "Fingir el orgasmo=Conducta que evita herir, pero enseña a repetir lo que no funciona",
      "Orgasmo simultáneo=Coincidencia agradable que se toma por error como medida de calidad",
      "Bulbos del clítoris=Partes internas del órgano, muy próximas a la uretra y la vagina"
    ],
    g: [
      "La existencia del punto G como estructura propia sigue sin ___.|probarse|discutirse|estudiarse",
      "Los estudios clínicos dicen «encontrar» el punto G en el ___ de las mujeres.|55,4 %|15,4 %|95,4 %",
      "El clítoris es mucho ___ que su parte visible.|mayor|menor|más rígido",
      "Fingir el orgasmo protege la relación a ___ plazo.|corto|medio|largo",
      "La emisión de líquido durante el orgasmo no es la ___ ni indica más placer.|norma|excepción|causa"
    ],
    tf: [
      "Que el punto G no esté probado como estructura no invalida el placer que algunas mujeres sienten en esa zona.|V",
      "El orgasmo vaginal es más maduro que el que se obtiene con la estimulación del clítoris.|F|La idea de Freud no tiene apoyo. Cambia el tipo de estimulación, no la madurez del orgasmo.",
      "Los estudios coinciden en el lugar y el tamaño del punto G, pero no en su función.|F|No hay acuerdo sobre su lugar, su tamaño ni su naturaleza (Vieira-Baptista et al., 2021).",
      "Lo que se llama orgasmo «vaginal» puede incluir una estimulación interna del clítoris.|V"
    ],
    q: [
      "Elena, de 38 años, lleva dos años fingiendo orgasmos y teme que la verdad suene a reproche. ¿Qué enfoque suele ser más útil?|Pedir algo distinto desde ahora|Confesar cada ocasión anterior|Seguir igual para no herir a nadie|Suele ayudar más acordar cómo pedir algo distinto que revisar el pasado como si fuera una mentira que confesar.",
      "El 62,9 % de las mujeres encuestadas dice tener punto G. ¿Qué se concluye de ese dato?|Que muchas creen tenerlo|Que su anatomía está demostrada|Que el resto tiene una disfunción|Es lo que declaran las encuestadas. No prueba que exista una estructura propia, sobre la que no hay acuerdo.",
      "¿Qué ventaja clínica tiene hablar de una región funcional en lugar de un punto?|Invita a explorar sin una meta|Facilita localizar el punto exacto|Permite medir la calidad del sexo|Un órgano que «hay que encontrar» convierte el encuentro en una búsqueda con aprobado o suspenso.",
      "Una pareja se considera «incompatible» porque nunca llega al orgasmo a la vez. ¿Qué conviene explicarles?|Que coincidir es algo casual|Que coincidir se logra con práctica|Que no coincidir revela desinterés|La simultaneidad es una casualidad agradable, no una medida de la calidad de la relación sexual."
    ],
    inc: [
      "Sobre el orgasmo|Vigilar si va a llegar suele facilitarlo|Varía según el día, el contexto y la persona|Funciona mal como examen del encuentro|Cuanto más se vigila, menos atención queda para las sensaciones que lo facilitan."
    ],
    seq: [],
    cls: [
      "Creencias a examen|Con apoyo: el clítoris tiene partes internas; el orgasmo varía según el contexto|Sin apoyo: hay orgasmos maduros e inmaduros; hay que llegar siempre; el líquido indica más placer"
    ] }
] }
,
{ n: 14, t: "Terapia sexual: del permiso a los ejercicios", cap: 5, pir: "alta", mods: [
  { t: "PLISSIT y los principios del tratamiento",
    tip: "PLISSIT (Annon, 1976) ordena la ayuda en cuatro niveles: permiso, información limitada, sugerencias específicas y terapia intensiva. Se empieza por abajo y se sube solo hasta donde hace falta. Antes de intervenir se evalúa, se pacta el objetivo y se quita exigencia. En la terapia sexual no hay ningún contacto sexual con pacientes, en ninguna circunstancia.",
    v: [
      "PLISSIT=Modelo de Annon que gradúa la ayuda en cuatro niveles de intensidad creciente",
      "Permiso=Nivel que abre la puerta a hablar y legitima lo que la persona siente o hace",
      "Información limitada=Nivel que ofrece solo los datos necesarios para ese problema",
      "Sugerencias específicas=Nivel que propone cambios o ejercicios ajustados a la historia personal",
      "Terapia intensiva=Nivel reservado a problemas complejos o mantenidos",
      "Ex-PLISSIT=Variante que renueva el primer nivel en cada paso de la ayuda",
      "Contraindicación relativa=Situación que desaconseja empezar por tareas de pareja, como la coacción",
      "Prevención de recaídas=Anticipar los días malos y decidir qué hacer entonces"
    ],
    g: [
      "La variante Ex-PLISSIT vuelve ___ en cada nivel.|al permiso|a la evaluación|a la sugerencia",
      "Según la idea de fondo de PLISSIT, la mayoría mejora en los ___ niveles.|primeros|últimos|cuatro",
      "Si hay violencia en la pareja, la prioridad del tratamiento es la ___.|seguridad|comunicación|confianza",
      "En España, los fármacos y el diagnóstico médico corresponden al ___.|médico|psicólogo sanitario|sexólogo",
      "Corregir un mito sobre la sexualidad pertenece al nivel de ___.|información limitada|terapia intensiva|sugerencias específicas"
    ],
    tf: [
      "El modelo PLISSIT también resulta útil a profesionales que no se dedican a la sexología.|V",
      "En el nivel de información limitada se imparte una clase completa de educación sexual.|F|Se ofrecen solo los datos que hacen falta para el problema concreto, incluida la corrección de mitos.",
      "Una demostración práctica puede formar parte de la terapia sexual si el paciente la autoriza.|F|No hay contacto sexual ni demostraciones en ningún caso. Los ejercicios se explican de palabra y se hacen en privado.",
      "«Disfrutar sin miedo» suele ser mejor objetivo terapéutico que «rendir».|V"
    ],
    q: [
      "Pilar, de 55 años, menciona de pasada un cambio en su vida sexual. La psicóloga le pregunta si quiere hablar de ello. ¿Qué nivel de PLISSIT aplica?|Permiso|Información limitada|Sugerencia específica|Abre la puerta a hablar de sexualidad sin ofrecer aún datos ni propuestas concretas.",
      "A una paciente con sequedad vaginal se le propone probar un lubricante y consultar con su médica. ¿Qué nivel es?|Sugerencia específica|Información limitada|Terapia intensiva|Hay una propuesta concreta y ajustada a su caso. Explicar que la sequedad es frecuente sería información limitada.",
      "Durante la evaluación, ella cuenta a solas que él la coacciona para tener relaciones. ¿Qué procede con las tareas de pareja?|No empezar por ellas y atender la seguridad|Empezar por caricias sin contacto genital|Asignarlas para mejorar la comunicación|La violencia o la coacción desaconsejan empezar por tareas de pareja. La prioridad es la seguridad.",
      "¿Qué criterio decide hasta qué nivel de PLISSIT se avanza?|Lo que la persona necesite|El número de sesiones previsto|La antigüedad de la relación|Se sube solo hasta donde hace falta. Solo una parte de las personas llega a la terapia intensiva."
    ],
    inc: [
      "Sobre los principios del tratamiento|Las tareas para casa se asignan antes de evaluar|Se trabaja la comunicación si hay pareja o parejas|Se corrigen creencias erróneas y se quita exigencia|Primero se evalúa, también lo médico y los fármacos. Las tareas se gradúan y se revisan en consulta."
    ],
    seq: [
      "Niveles de PLISSIT|Permiso>Información limitada>Sugerencias específicas>Terapia intensiva"
    ],
    cls: [
      "Nivel de PLISSIT|Permiso: preguntar si quiere hablar de ello; legitimar lo que siente|Información limitada: corregir un mito; explicar que algo es frecuente|Sugerencias específicas: proponer un lubricante; indicar un ejercicio concreto"
    ] },
  { t: "Focalización sensorial: tocar sin meta",
    tip: "La introdujeron Masters y Johnson (1970): caricias graduadas, por turnos y sin resultado que alcanzar, con la penetración excluida al principio. La consigna es atender a la sensación, no excitarse. Puede actuar por exposición gradual, atención a la sensación y comunicación. El fallo típico es convertirla en un examen. Se avanza cuando el paso anterior se vive con calma.",
    v: [
      "Focalización sensorial=Caricias graduadas y por turnos, sin resultado que alcanzar",
      "Masters y Johnson=Introdujeron en 1970 la técnica más conocida de la terapia sexual",
      "Papel de espectador=Tendencia a vigilarse desde fuera durante el encuentro",
      "Primer paso=Caricias que dejan fuera los genitales y los pechos",
      "Último paso=Penetración con movimiento, que no es obligatorio alcanzar",
      "Señal para parar=Aviso pactado que se respeta sin dar explicaciones",
      "Versión individual=Adaptación para personas sin pareja, centrada en el propio cuerpo",
      "Exposición gradual=Mecanismo por el que uno se acerca poco a poco a lo que teme"
    ],
    g: [
      "La consigna de la focalización sensorial es ___.|atender|excitarse|relajarse",
      "Al comienzo se acuerda no practicar la ___, para retirar la exigencia.|penetración|comunicación|respiración",
      "Se avanza de paso cuando el anterior se vive con ___.|calma|excitación|esfuerzo",
      "El fallo típico es convertir el ejercicio en un ___.|examen|masaje|juego",
      "Antes de la penetración con movimiento se practica la penetración ___.|sin movimiento|con los dedos|con dilatadores"
    ],
    tf: [
      "Si durante el ejercicio no aparece excitación, conviene repetirlo hasta que aparezca.|F|La consigna es atender. Si aparece excitación, está bien, y si no aparece, también.",
      "Las numeraciones de los pasos varían según los autores, pero se mantiene la lógica de menor a mayor exigencia.|V",
      "La técnica solo puede aplicarse a parejas formadas por un hombre y una mujer.|F|Se adapta a parejas del mismo sexo, a personas con discapacidad y a personas sin pareja.",
      "Cuando la pareja no ha hecho la tarea, se pregunta qué lo impidió, porque la respuesta suele ser informativa.|V"
    ],
    q: [
      "Bruno, de 44 años, comprueba tras cada ejercicio si ha tenido erección. ¿Qué hace bien la terapeuta?|Volver al primer paso sin medir la respuesta|Pasar al contacto genital sin penetración|Pedir un registro diario de las erecciones|La pareja había cambiado un examen por otro. Se retoma el inicio y se pregunta qué notó, no si funcionó.",
      "Al revisar la tarea en consulta, ¿qué pregunta respeta mejor la lógica de la técnica?|«¿Qué notaste en las manos?»|«¿Hubo más deseo esta vez?»|«¿Funcionó el ejercicio?»|La pregunta dirige la atención a la sensación. Las otras dos devuelven la evaluación del rendimiento.",
      "¿Qué paso sigue a las caricias que incluyen los genitales?|El contacto genital sin penetración|La penetración sin movimiento|Las caricias sin genitales ni pechos|Después de incluir los genitales en las caricias viene el contacto entre genitales sin penetración.",
      "Una pareja no incluye la penetración en su vida sexual y pregunta si la técnica le sirve. ¿Qué se responde?|Que los pasos se rediseñan|Que deben llegar al último paso|Que necesitan otra técnica distinta|No es obligatorio llegar al último paso. La secuencia se adapta a las prácticas de cada pareja."
    ],
    inc: [
      "Sobre cómo se plantea en consulta|Propone siempre el ejercicio la misma persona|Se elige un momento sin prisa y sin móvil|Se habla después de lo sentido, sin puntuar|Se decide de antemano quién propone, para que no recaiga siempre en la misma persona."
    ],
    seq: [
      "Pasos de la focalización sensorial|Caricias sin genitales ni pechos>Caricias que incluyen los genitales>Contacto entre genitales sin penetración>Penetración sin movimiento>Penetración con movimiento"
    ],
    cls: [
      "¿Respeta la lógica de la técnica?|La respeta: turnarse al tocar; atender a la temperatura y la textura; hablar sin puntuar|La contradice: comprobar la erección; buscar el orgasmo; avanzar según el calendario"
    ] },
  { t: "Una técnica para cada problema",
    tip: "En los exámenes se pregunta la correspondencia entre técnica, problema y autor. Parada y arranque es de Semans, y la compresión del glande, de Masters y Johnson: ambas son para la eyaculación precoz, no para la erección. La masturbación dirigida es de LoPiccolo y Lobitz, y la maniobra puente, de Kaplan. Kegel tiene respaldo sólido en la incontinencia, pero con hipertonía primero se relaja.",
    v: [
      "Parada y arranque=Detener la estimulación cerca del punto de no retorno y reanudarla después",
      "Compresión del glande=Presión breve antes de eyacular, propuesta por Masters y Johnson",
      "Maniobra puente=Combinar la penetración con la estimulación simultánea del clítoris",
      "LoPiccolo y Lobitz (1972)=Autores de la masturbación dirigida para la anorgasmia primaria",
      "Semans (1956)=Autor de la técnica que solo interrumpe la estimulación en la eyaculación precoz",
      "Guion sexual=Secuencia repetida de quién empieza, cuándo y cómo",
      "Ejercicios de Kegel=Contraer y relajar los músculos del suelo pélvico",
      "Hipertonía del suelo pélvico=Exceso de tensión muscular, habitual en el vaginismo"
    ],
    g: [
      "La compresión del glande se diseñó para la ___.|eyaculación precoz|disfunción eréctil|eyaculación retardada",
      "La maniobra puente se atribuye a ___.|Kaplan|Semans|Annon",
      "Los ejercicios de Kegel tienen un respaldo sólido en la ___.|incontinencia urinaria|anorgasmia primaria|disfunción eréctil",
      "En el deseo bajo, el trabajo con los frenos parte del modelo de ___.|control dual|miedo y evitación|cuatro fases",
      "Cortar la micción una vez sirve para ___ el músculo del suelo pélvico.|localizar|fortalecer|relajar"
    ],
    tf: [
      "Parada y arranque y compresión comparten objetivo, pero solo la segunda añade una presión en el glande.|V",
      "La maniobra puente se emplea cuando la mujer nunca ha tenido un orgasmo.|F|Se usa cuando el orgasmo llega a solas, pero no en el coito. En la anorgasmia primaria se usa la masturbación dirigida.",
      "Los ejercicios de Kegel consisten solo en contraer, por lo que ayudan en cualquier problema sexual.|F|Consisten en contraer y relajar, y no sirven para todo. Con hipertonía, contraer más puede empeorar el problema.",
      "Perder y recuperar la erección a propósito ayuda a comprobar que perderla no es el final.|V"
    ],
    q: [
      "Irene, de 29 años, hace contracciones de Kegel desde hace meses y su dolor en la penetración ha aumentado. La exploración muestra un suelo pélvico muy tenso. ¿Qué cambio de plan procede?|Relajar primero y exponerse después|Aumentar las series de contracciones|Pasar a la compresión con su pareja|Contraer más un músculo tenso puede empeorar el dolor. Se empieza por la respiración y la relajación.",
      "Una mujer tiene orgasmos a solas y desea tenerlos también durante el coito. ¿Qué técnica específica encaja?|La maniobra puente de Kaplan|La parada y arranque de Semans|La exposición con dilatadores|La maniobra puente estimula el clítoris durante la penetración. Aun así, no llegar solo con el coito no es un trastorno.",
      "Un hombre eyacula a solas, pero no con su pareja, y se le proponen cambios pequeños hacia la situación deseada. ¿Qué técnica es?|Aproximación gradual|Parada y arranque|Compresión del glande|En la eyaculación retardada se avanza desde la situación en la que ocurre hasta la deseada.",
      "¿Qué relación entre técnica y autor es correcta?|Compresión: Masters y Johnson|Parada y arranque: Kaplan|Masturbación dirigida: Semans|Parada y arranque es de Semans, y la masturbación dirigida, de LoPiccolo y Lobitz."
    ],
    inc: [
      "Sobre la exposición con dilatadores|Exige aguantar el dolor hasta habituarse|Emplea los dedos o tamaños crecientes|Puede tener como meta usar un tampón|Se hace siempre sin dolor y bajo el control de la persona. No se trata de aguantar."
    ],
    seq: [
      "Plan ante el dolor con hipertonía del suelo pélvico|Explorar la musculatura>Respirar y aprender a relajarla>Exponerse de forma gradual, al propio ritmo"
    ],
    cls: [
      "Técnica y problema|Eyaculación precoz: parada y arranque; compresión del glande|Dificultad orgásmica: masturbación dirigida; maniobra puente|Vaginismo: exposición con los dedos; dilatadores"
    ] },
  { t: "¿Funciona? Evidencia y mindfulness",
    tip: "La terapia sexual ayuda, pero siempre hay que preguntar con qué se ha comparado. Frente a la lista de espera, el efecto es medio, y la base es mejor en el deseo bajo en mujeres y la anorgasmia femenina. Frente a la educación sexual de apoyo, el mindfulness añade poco, porque mejoran los dos grupos. Faltan comparaciones entre tratamientos activos y datos de hombres, personas LGTB y con discapacidad.",
    v: [
      "Mindfulness=Entrenamiento de la atención al momento presente sin juzgarlo",
      "Lista de espera=Grupo de comparación que aún no recibe tratamiento",
      "Grupo activo=Comparación que recibe otra intervención, como educación sexual de apoyo",
      "Sesgo de publicación=Riesgo de que los estudios sin resultados no lleguen a difundirse",
      "Frühauf et al. (2013)=Reunieron 20 ensayos de intervenciones psicológicas en disfunciones sexuales",
      "Stephenson y Kerth (2017)=Metaanálisis de 11 ensayos con 449 mujeres sobre atención plena",
      "Educación sexual de apoyo=Intervención activa con la que también mejoran las participantes",
      "Chun (2011)=Estudio pequeño de un programa PLISSIT en cáncer ginecológico"
    ],
    g: [
      "Frente a la lista de espera, la terapia sexual obtiene un efecto de tamaño ___.|medio|nulo|muy grande",
      "Las altísimas tasas de éxito de los años ___ no se han repetido en estudios controlados.|setenta|noventa|cuarenta",
      "Faltan comparaciones entre dos tratamientos ___.|activos|breves|farmacológicos",
      "El mindfulness encaja con la focalización sensorial porque ambos vuelven a la ___.|sensación|fantasía|excitación",
      "Para valorar el progreso, el criterio no es la ___ de los encuentros, sino el malestar y la satisfacción.|frecuencia|comodidad|calidad"
    ],
    tf: [
      "Superar a una lista de espera demuestra que una terapia es mejor que otras terapias.|F|Demuestra que tratar es mejor que esperar. Para saber qué tratamiento es mejor hay que comparar dos activos.",
      "La base de pruebas es mejor en el deseo bajo en mujeres y en la anorgasmia femenina.|V",
      "Los ensayos psicológicos sobre disfunciones sexuales incluyen sobre todo a hombres.|F|Es al contrario: hay pocos hombres en estos estudios, y casi no hay datos de personas LGTB o con discapacidad.",
      "Una buena educación sexual en un clima de apoyo es una intervención activa, no un simple placebo.|V"
    ],
    q: [
      "Marcos y Julia preguntan si la terapia «garantiza» que volverá el deseo de ella. ¿Qué respuesta es honesta?|«Suele ayudar más que esperar»|«Si hacéis las tareas, volverá»|«Hay poco que se pueda hacer»|Evita prometer una cura y también transmitir que no hay nada que hacer. Se revisa el avance cada pocas semanas.",
      "En un ensayo mejoran tanto el grupo de mindfulness como el de educación sexual de apoyo. ¿Qué lectura es prudente?|Ambos ayudan y la ventaja propia es pequeña|Ninguno ayuda y todo se debe a un placebo|El mindfulness solo sirve con educación sexual|Brotto et al. (2024) y Chivers et al. (2025) hallaron mejoría en los dos grupos.",
      "¿Qué cautela acompaña al efecto moderado del mindfulness en el metaanálisis de 2017?|Un posible sesgo de publicación|Una muestra formada por hombres|La falta de ensayos aleatorizados|Los estudios sin resultados podrían no haberse publicado, y el efecto real podría ser menor.",
      "¿Qué conclusión sobre PLISSIT se ajusta a los datos?|Organiza bien la ayuda, con pruebas limitadas|Está demostrado en todos los problemas sexuales|Fracasó al estudiarse en contextos médicos|El estudio de Chun (2011) halló mejoría en cáncer ginecológico, pero era pequeño."
    ],
    inc: [
      "Sobre la eficacia de la terapia sexual|El efecto en satisfacción sexual es nulo|Supera a la lista de espera en los síntomas|No se sabe qué componentes causan el cambio|Frühauf et al. (2013) hallaron un efecto medio en los síntomas y también en la satisfacción sexual."
    ],
    seq: [],
    cls: [
      "Lo que se sabe y lo que falta|Con respaldo: tratar supera a esperar; el efecto global es medio|Por aclarar: qué tratamiento es mejor; qué pasa en personas LGTB; qué componentes producen el cambio"
    ] }
] }
,
{ n: 15, t: "Anticoncepción: elegir con información", cap: 6, pir: "baja", mods: [
  { t: "Eficacia real y consejo",
    tip: "El uso perfecto supone emplear el método siempre y sin errores, y el uso típico, como lo hace la gente. La distancia entre ambos se debe sobre todo a la conducta. Con uso típico fallan menos los métodos que no dependen de acordarse, como el implante o el DIU. En el consejo anticonceptivo se informa sin presionar y decide la persona.",
    v: [
      "Uso perfecto=Empleo del método siempre y sin ningún error",
      "Uso típico=Empleo del método como en la vida real, con olvidos y descuidos",
      "Índice de Pearl=Embarazos por cada 100 mujeres que usan un método durante un año",
      "Consejo anticonceptivo=Conversación informada para que la persona elija sin presiones",
      "Categoría 1 de la OMS=Un método puede usarse sin restricción",
      "Categoría 2 de la OMS=Las ventajas del método superan a los riesgos",
      "Categoría 3 de la OMS=Los riesgos del método suelen superar a las ventajas",
      "Categoría 4 de la OMS=El método no debe usarse"
    ],
    g: [
      "Cuanto más ___ es el índice de Pearl, más eficaz es el método.|bajo|alto|variable",
      "Con uso típico, el método reversible que menos falla es ___.|el implante|la píldora|el diafragma",
      "En España, el método que más citan las mujeres es ___.|el preservativo|la píldora|el DIU hormonal",
      "La píldora falla en torno al ___ en un año de uso típico.|7 %|1 %|21 %",
      "Con uso típico fallan menos los métodos que no dependen de la ___.|constancia|edad|prescripción"
    ],
    tf: [
      "La diferencia de fallos entre uso perfecto y uso típico se explica sobre todo por la conducta.|V",
      "Un índice de Pearl alto indica que el método es muy eficaz.|F|Cuenta los embarazos por cada 100 mujeres en un año. Cuanto más alto es, menos eficaz es el método.",
      "Un mismo método puede ser de categoría 1 para una mujer y de categoría 4 para otra.|V",
      "El consejo anticonceptivo debe orientar a la persona hacia el método con menos fallos de la tabla.|F|Se informa de los métodos de larga duración, pero decide la persona. El más eficaz no es el mejor si no lo quiere."
    ],
    q: [
      "Nuria, de 24 años, olvida a menudo la píldora. ¿Qué intervención se ajusta al consejo anticonceptivo?|Preguntarle qué le gusta y qué le cuesta|Indicarle que se cambie a un implante|Advertirle de lo que arriesga si olvida|Explorar sus preferencias y darle a conocer opciones le permite decidir. Seguir con la píldora también es válido.",
      "Un preservativo se rompe porque se colocó mal y hay un embarazo. ¿En qué medida de eficacia se refleja ese fallo?|En la de uso típico|En la de uso perfecto|En ninguna de las dos|El uso típico recoge errores y descuidos. El uso perfecto supone emplear el método siempre y bien.",
      "Para una mujer con cierta enfermedad, los riesgos de un método suelen superar a sus ventajas. ¿Qué categoría de la OMS le corresponde?|La 3|La 2|La 4|En la 2 las ventajas superan a los riesgos, y en la 4 el método no debe usarse.",
      "¿Qué orden, de menos a más fallos con uso típico, es correcto?|Implante, píldora y preservativo externo|Píldora, implante y preservativo externo|Preservativo externo, píldora e implante|Los fallos son del 0,1 % con el implante, del 7 % con la píldora y del 13 % con el preservativo externo."
    ],
    inc: [
      "Sobre la anticoncepción en España (SEC, 2024)|El DIU hormonal es el segundo método más usado|Más de tres de cada cuatro mujeres usa algún método|Los dos más usados dependen mucho de la constancia|El segundo es la píldora (18 %), tras el preservativo. El DIU hormonal queda en el 5 %."
    ],
    seq: [
      "De menos a más fallos con uso típico|Implante>DIU de cobre>Inyectable>Píldora>Preservativo externo>Ningún método"
    ],
    cls: [
      "¿Depende de la constancia de quien lo usa?|Poco o nada: implante; DIU de cobre; vasectomía|Mucho: píldora; preservativo externo; diafragma"
    ] },
  { t: "Métodos naturales, de barrera y espermicidas",
    tip: "Los métodos naturales evitan la penetración sin protección en la ventana fértil, de unos 6 días. El sintotérmico, bien enseñado, funciona mucho mejor que el Ogino. El preservativo es el único método que protege a la vez del embarazo y de las ITS. Los espermicidas son poco eficaces por sí solos, y el nonoxinol-9 no previene el VIH y aumenta las lesiones genitales.",
    v: [
      "Ventana fértil=Periodo de unos 6 días que termina el día de la ovulación",
      "Método Ogino=Calcula los días fértiles con el calendario de ciclos anteriores",
      "Método sintotérmico=Combina la temperatura al despertar y los cambios del moco cervical",
      "Retirada=Sacar el pene de la vagina antes de eyacular",
      "Diafragma=Método de barrera que cubre el cuello del útero",
      "Barrera de látex=Lámina para el sexo oral, que no es un anticonceptivo",
      "Espermicida=Sustancia que inactiva los espermatozoides",
      "Nonoxinol-9=Producto que no previene el VIH y aumenta las lesiones genitales"
    ],
    g: [
      "La ventana fértil termina el día de la ___.|ovulación|menstruación|implantación",
      "Con preservativo de látex deben evitarse los lubricantes de ___, porque lo dañan.|aceite|silicona|agua",
      "El método ___ es poco fiable porque la ovulación no siempre cae el mismo día.|Ogino|sintotérmico|de barrera",
      "Un estudio con 27 voluntarios halló espermatozoides en el ___ de algunos de ellos.|líquido previo|moco cervical|flujo vaginal",
      "La lactancia solo protege bien si es exclusiva, no hay regla y han pasado menos de ___ meses.|seis|doce|nueve"
    ],
    tf: [
      "La retirada protege de las ITS porque la eyaculación ocurre fuera de la vagina.|F|No protege de las ITS. Además, depende del autocontrol y el líquido previo puede contener espermatozoides.",
      "El método sintotérmico exige ciclos observables, buena enseñanza y constancia.|V",
      "Añadir nonoxinol-9 al preservativo refuerza la protección frente al VIH.|F|No previene el VIH y aumenta las lesiones genitales. No se recomienda ni solo ni como refuerzo.",
      "El diafragma no protege de forma fiable frente a las ITS.|V"
    ],
    q: [
      "Hugo, de 22 años, sabe usar el preservativo, pero no lo saca «por no cortar el momento». ¿Qué ayuda más?|Ensayar una frase breve para proponerlo|Repetirle los pasos para colocarlo bien|Recomendarle un espermicida en su lugar|Ya tiene la información. Le falta poder proponerlo, y ensayar «voy a por uno» trabaja esa habilidad.",
      "Una pareja desea un solo método que evite el embarazo y las ITS. ¿Cuál cumple ambas funciones?|El preservativo interno|El DIU de cobre|El diafragma|El preservativo, externo o interno, es el único método que protege a la vez del embarazo y de las ITS.",
      "Una mujer dio a luz hace ocho meses, sigue con lactancia y confía en ella como anticonceptivo. ¿Qué se le explica?|Que ya no protege de forma fiable|Que protege mientras dé el pecho|Que protege si ya tiene la regla|Solo protege bien con lactancia exclusiva, sin regla y en los primeros seis meses tras el parto.",
      "¿Por qué el fallo de los métodos basados en la fertilidad se da como un rango amplio?|Reúne métodos y usuarias muy distintos|Mezcla datos de fertilidad y de ITS|Procede de una muestra muy pequeña|El rango refleja la diferencia entre métodos, como Ogino y sintotérmico, y entre las usuarias."
    ],
    inc: [
      "Sobre el uso correcto del preservativo externo|Basta con ponerlo justo antes de eyacular|Se deja la punta sin aire al colocarlo|Se sujeta por la base al retirarlo|Debe ponerse desde el principio, no solo al final."
    ],
    seq: [
      "Uso del preservativo externo|Ponerlo desde el principio con la punta sin aire>Sujetarlo por la base al retirarlo>Usar uno nuevo en la siguiente penetración"
    ],
    cls: [
      "Tipo de método|Natural: Ogino; sintotérmico|De barrera: preservativo externo; preservativo interno; diafragma"
    ] },
  { t: "Métodos hormonales y DIU",
    tip: "Los combinados llevan estrógeno y gestágeno. El implante, el inyectable y el DIU hormonal, solo gestágeno, que es el principal responsable del efecto anticonceptivo. El DIU de cobre no lleva hormonas e impide sobre todo la fecundación. Los riesgos se explican en cifras absolutas. Sobre el ánimo, los resultados son mixtos y se escucha a la usuaria.",
    v: [
      "Gestágeno=Hormona similar a la progesterona, principal responsable del efecto anticonceptivo",
      "Estrógeno=Hormona que en los combinados sirve sobre todo para estabilizar el sangrado",
      "Método combinado=Contiene dos hormonas, como el parche o el anillo vaginal",
      "Sangrado de privación=Se debe a la bajada de hormonas en el descanso y no es una regla",
      "DIU de cobre=Dispositivo sin hormonas que altera los espermatozoides",
      "DIU hormonal=Dispositivo que libera solo un gestágeno dentro del útero",
      "Trombosis venosa=Formación de coágulos en las venas",
      "Inyectable=Método tras el que la fertilidad puede tardar meses en volver"
    ],
    g: [
      "El DIU hormonal libera ___.|solo gestágeno|solo estrógeno|ambas hormonas",
      "El DIU de cobre actúa sobre todo impidiendo la ___.|fecundación|ovulación|implantación",
      "Los combinados se evitan si hay migraña con ___.|aura|náuseas|insomnio",
      "Los anticonceptivos combinados reducen el cáncer de ovario y el de ___.|endometrio|mama|vejiga",
      "Al explicar los riesgos, conviene dar cifras ___, no solo relativas.|absolutas|aproximadas|históricas"
    ],
    tf: [
      "El sangrado de la semana de descanso de la píldora es una regla verdadera.|F|Es un sangrado de privación por la bajada de hormonas. Se puede no sangrar mientras se usa el método sin daño.",
      "El DIU puede usarse en mujeres jóvenes y sin hijos.|V",
      "Está demostrado que los anticonceptivos hormonales causan depresión.|F|Está en debate: una cohorte halló más riesgo, pero 12 ensayos no encontraron efecto.",
      "El riesgo de trombosis es menor con levonorgestrel que con drospirenona en los combinados.|V"
    ],
    q: [
      "Alba, de 27 años, nota menos deseo desde que cambió de píldora. ¿Qué actitud profesional es adecuada?|Registrar su evolución y animarla a consultar|Decirle que la píldora no influye en el deseo|Confirmarle que la causa es la nueva píldora|Los datos son mixtos. Ni se niega ni se da por segura la causa, y su médica puede cambiarle el método.",
      "Una mujer de 38 años fuma y pide un anticonceptivo hormonal. ¿Qué tipo se evita en su caso?|Los combinados|El DIU hormonal|Los de solo gestágeno|El tabaco a partir de los 35 años es una de las situaciones en las que se evitan los combinados.",
      "El riesgo relativo de cáncer de mama es de 1,20 con anticoncepción hormonal. ¿Qué dato evita el alarmismo?|El número absoluto de casos añadidos|El riesgo tras más de diez años de uso|El porcentaje de mujeres que la utiliza|Equivale a un caso más al año por cada 7.690 mujeres, aunque el riesgo crece con el tiempo de uso.",
      "Una mujer quiere quedarse embarazada nada más dejar el método. ¿Con cuál puede tardar meses en recuperar la fertilidad?|Con el inyectable|Con la píldora combinada|Con el anillo vaginal|La fertilidad vuelve pronto al dejar los métodos hormonales, salvo con el inyectable."
    ],
    inc: [
      "Sobre el DIU|El hormonal combina estrógeno y gestágeno|El de cobre carece por completo de hormonas|Ninguno de los dos protege de las ITS|El DIU hormonal libera solo un gestágeno y no lleva estrógenos."
    ],
    seq: [],
    cls: [
      "Contenido hormonal|Estrógeno y gestágeno: parche; anillo vaginal|Solo gestágeno: implante; inyectable; DIU hormonal|Sin hormonas: DIU de cobre; preservativo"
    ] },
  { t: "Urgencia, esterilización e interrupción del embarazo",
    tip: "La píldora de urgencia retrasa la ovulación, no impide la implantación y no es abortiva. El DIU de cobre es la opción de urgencia más eficaz. La vasectomía es permanente, no cambia el deseo ni la erección y se confirma con un seminograma. En España, la interrupción a petición llega hasta la semana 14. El mejor predictor de la salud mental posterior es la previa.",
    v: [
      "Levonorgestrel=Pastilla de urgencia que se toma hasta 72 horas después",
      "Ulipristal=Pastilla de urgencia que se toma hasta 120 horas después",
      "Anticoncepción de urgencia=Se usa tras una penetración sin protección o un fallo del método",
      "Vasectomía=Corta los conductos que llevan los espermatozoides desde los testículos",
      "Ligadura de trompas=Cirugía que cierra el paso entre los ovarios y el útero",
      "Seminograma=Análisis del semen",
      "Ley Orgánica 1/2023=Eliminó los tres días de reflexión previos a la interrupción",
      "Acompañamiento no directivo=Apoyo que no empuja ni a interrumpir ni a continuar el embarazo"
    ],
    g: [
      "La píldora de urgencia actúa porque ___ la ovulación.|retrasa|adelanta|provoca",
      "La opción de urgencia más eficaz es ___.|el DIU de cobre|el ulipristal|el levonorgestrel",
      "Tras la vasectomía se usa otro método hasta confirmar el resultado con un ___.|seminograma|análisis de sangre|examen físico",
      "Por causas médicas, la interrupción es posible con carácter general hasta la semana ___.|22|14|28",
      "El mejor predictor de la salud mental tras un aborto es la salud mental ___.|previa|de la pareja|de la familia"
    ],
    tf: [
      "La píldora del día después es abortiva porque impide que el embrión se implante.|F|No impide la implantación ni interrumpe un embarazo. Actúa retrasando la ovulación.",
      "Usar varias veces la anticoncepción de urgencia no deja estéril.|V",
      "La vasectomía es eficaz desde el primer día, aunque puede reducir el deseo.|F|No cambia el deseo ni la erección, y hay que usar otro método hasta confirmarla con un seminograma.",
      "Sentir tristeza tras una interrupción del embarazo no equivale a arrepentirse ni a enfermar.|V"
    ],
    q: [
      "Han pasado cuatro días desde una penetración sin protección y una mujer pide anticoncepción de urgencia. ¿Qué pastilla sigue en plazo?|El ulipristal|El levonorgestrel|Ninguna de las dos|El ulipristal llega a las 120 horas y el levonorgestrel, a las 72. El DIU de cobre también sigue siendo posible.",
      "Óscar, de 31 años, no quiere hijos y pide una vasectomía. ¿Qué finalidad tiene la entrevista?|Ayudarle a decidir bien|Convencerle de que espere|Valorar si tiene edad suficiente|Se explora si conoce su carácter permanente y si decide sin presión. Se informa del arrepentimiento, sin negársela.",
      "Una mujer de 20 años quiere interrumpir su embarazo de 10 semanas. ¿Qué establece la ley española vigente?|Puede hacerlo sin espera obligatoria|Debe esperar tres días de reflexión|Debe alegar antes una causa médica|A petición de la mujer es posible hasta la semana 14, y la Ley Orgánica 1/2023 suprimió los tres días de reflexión.",
      "Una mujer duda sobre continuar su embarazo. ¿Qué intervención es coherente con el papel de la psicología?|Preguntar qué necesita para decidir|Aconsejar la opción con menos riesgo|Advertir de que el aborto causa trastornos|Acompañar es no dirigir. Un aborto deseado no causa por sí mismo un trastorno mental."
    ],
    inc: [
      "Sobre la anticoncepción de urgencia|Protege también frente a las ITS|Puede fallar si ya se ha ovulado|Es menos eficaz que un método habitual|No protege de las ITS ni del VIH. Si hubo riesgo, se consulta también por la PEP."
    ],
    seq: [],
    cls: [
      "Tipo de medida|De urgencia: levonorgestrel; ulipristal|Permanente: vasectomía; ligadura de trompas"
    ] }
] }
,
{ n: 16, t: "Infecciones de transmisión sexual y VIH", cap: 6, pir: "media", mods: [
  { t: "Cómo se transmiten y cuántas hay",
    tip: "Se dice «infección» porque muchas no dan síntomas y se transmiten igual. Para un nuevo contagio deben encajar seis eslabones, y prevenir es cortar uno de ellos. En España, la gonorrea y la sífilis se estabilizan y la clamidia sigue subiendo. Un aumento de casos puede deberse a más contagios, a más pruebas o a una vigilancia mejor.",
    v: [
      "ITS=Infección que pasa de una persona a otra sobre todo por contacto sexual",
      "Agente=Bacteria, virus o parásito que causa la infección",
      "Reservorio=Eslabón que corresponde a la persona que tiene el microorganismo",
      "Puerta de salida=Semen, flujo vaginal, sangre o lesión por donde el microorganismo deja el cuerpo",
      "Vía de transmisión=Forma de paso, como el contacto entre mucosas",
      "Puerta de entrada=Vagina, recto, uretra o boca de quien se expone",
      "Persona susceptible=Último eslabón de la cadena, sobre el que actúa la vacuna",
      "Tasa=Casos en relación con el tamaño de la población, útil para comparar años"
    ],
    g: [
      "En la cadena de transmisión, el preservativo actúa sobre la ___.|vía|susceptibilidad|tasa",
      "El tratamiento de la persona infectada actúa sobre el ___.|reservorio|receptor|contacto",
      "La ITS bacteriana con más casos notificados en España en 2025 fue la ___.|clamidia|gonorrea|sífilis",
      "La sífilis congénita pasa al bebé durante ___.|el embarazo|la lactancia|la crianza",
      "La prevención se centra en las ___, no en quién es la persona.|prácticas|edades|identidades"
    ],
    tf: [
      "En España, la gonorrea y la sífilis se estabilizan, mientras que la clamidia sigue subiendo.|V",
      "Un aumento de los casos notificados demuestra que hay más contagios.|F|También puede deberse a más pruebas, incluso sin síntomas, y a una vigilancia mejor. Suelen combinarse.",
      "La clamidia afecta casi siempre a hombres, igual que la gonorrea y la sífilis notificadas.|F|En la clamidia el reparto es casi igual. En la gonorrea y la sífilis los hombres superan el 80 % de los casos.",
      "Quien se hace más pruebas aparece más en las estadísticas de ITS.|V"
    ],
    q: [
      "Laura, de 28 años, recibe un diagnóstico de clamidia sin haber notado nada y sospecha una infidelidad. ¿Qué se le explica?|Que no indica cuándo ni con quién fue|Que la infección tuvo que ser reciente|Que confirma otra relación de su pareja|La infección puede pasar inadvertida mucho tiempo, y el diagnóstico no permite fechar ni atribuir el contagio.",
      "Vacunar a una persona sana corta la cadena de transmisión. ¿En qué eslabón?|La persona susceptible|La puerta de salida|El reservorio|La vacuna reduce la susceptibilidad. El tratamiento actúa sobre el reservorio y el preservativo, sobre la vía.",
      "¿Por qué se prefiere «infección» a «enfermedad» de transmisión sexual?|Muchas se transmiten sin dar síntomas|Todas se curan con un antibiótico|Solo afectan a los órganos genitales|Una persona puede encontrarse bien y transmitirla igual.",
      "Un titular afirma que «se disparan las ITS» en una región que acaba de ampliar las pruebas. ¿Qué lectura es prudente?|Parte del aumento puede ser mayor detección|Todo el aumento refleja nuevos contagios|El aumento es un simple error de registro|El número de casos por sí solo no permite separar contagios, pruebas y vigilancia."
    ],
    inc: [
      "Sobre las ITS en España|Son un problema casi exclusivo de adolescentes|La sífilis congénita es evitable con detección a tiempo|Las tasas permiten comparar unos años con otros|La edad mediana es de 32 años en la gonorrea y de 28 en la clamidia."
    ],
    seq: [
      "Cadena de transmisión|Agente>Reservorio>Puerta de salida>Vía de transmisión>Puerta de entrada>Persona susceptible"
    ],
    cls: [
      "Eslabón de la cadena|Agente: bacteria; virus; parásito|Puerta de salida: semen; flujo vaginal|Puerta de entrada: uretra; recto; boca"
    ] },
  { t: "Bacterias y virus: cuáles se curan",
    tip: "Las ITS por bacterias y parásitos se curan con el tratamiento adecuado. Las víricas se previenen, se controlan o, en algunos casos, se eliminan, como la hepatitis C. En la sífilis, que el chancro desaparezca no significa curación. Del VPH, los tipos 16 y 18 son de alto riesgo, y el 6 y el 11 causan verrugas. La candidiasis y la vaginosis no son ITS propiamente dichas.",
    v: [
      "Clamidia=Infección bacteriana, casi siempre silenciosa en las mujeres",
      "Enfermedad inflamatoria pélvica=Infección de los órganos genitales internos",
      "Chancro=Úlcera que no duele, propia de la sífilis primaria",
      "Sífilis latente=Etapa sin síntomas que sigue a la secundaria",
      "VPH de alto riesgo=Tipos como el 16 y el 18, que pueden causar cáncer si persisten",
      "VPH de bajo riesgo=Tipos como el 6 y el 11, que causan verrugas genitales",
      "Herpes genital=Infección vírica que permanece en el cuerpo y puede reaparecer",
      "Vaginosis=Alteración del equilibrio vaginal que no es una ITS propiamente dicha"
    ],
    g: [
      "La sífilis se trata con ___.|penicilina|antivirales|vacunas",
      "En la gonorrea preocupa el aumento de las ___ a los antibióticos.|resistencias|alergias|recaídas",
      "La erupción en palmas y plantas es propia de la sífilis ___.|secundaria|primaria|latente",
      "La infección por VPH casi siempre ___.|se elimina sola|acaba en cáncer|requiere antibiótico",
      "Entre las infecciones víricas, la ___ se cura hoy en la gran mayoría de los casos.|hepatitis C|infección por VIH|infección por herpes"
    ],
    tf: [
      "Si el chancro desaparece sin tratamiento, la sífilis se ha curado.|F|El chancro se va solo, pero la infección continúa y puede pasar a la secundaria, la latente y la terciaria.",
      "Las verrugas genitales suelen deberse a tipos de VPH de bajo riesgo.|V",
      "Una candidiasis indica que ha habido un contagio en una relación sexual.|F|Es una alteración del equilibrio vaginal que puede aparecer sin contacto sexual.",
      "La clamidia sin tratar puede causar enfermedad inflamatoria pélvica e infertilidad.|V"
    ],
    q: [
      "Iván, de 33 años, tiene gonorrea y no se atreve a avisar a sus parejas. ¿Qué intervención es más útil?|Ensayar con él un mensaje breve|Esperar a que termine su tratamiento|Pedirle que explique cómo se contagió|El mensaje reúne el hecho, lo que se pide y la disponibilidad. Las parejas también necesitan una prueba.",
      "Una paciente con verrugas genitales teme tener cáncer. ¿Qué información es correcta?|Suelen deberse a los tipos 6 y 11|Suelen deberse a los tipos 16 y 18|Son una fase previa del cáncer|Los tipos 6 y 11 son de bajo riesgo. Tener verrugas no significa tener cáncer.",
      "Un hombre tiene una úlcera genital que no le duele. ¿Con qué etapa de la sífilis es compatible?|Con la primaria|Con la latente|Con la terciaria|El chancro, una úlcera indolora, es propio de la primaria. La latente no da síntomas.",
      "¿Qué par reúne una infección que se cura y otra que se controla sin curarse?|Clamidia y VIH|Herpes y gonorrea|Sífilis y tricomoniasis|La clamidia es bacteriana y se cura. El VIH no se cura, pero se controla con tratamiento."
    ],
    inc: [
      "Sobre el VPH|El tipo 6 figura entre los de alto riesgo|El tipo 18 puede causar cáncer si persiste|Un resultado positivo no equivale a cáncer|El 6 y el 11 son de bajo riesgo. Los principales de alto riesgo son el 16 y el 18."
    ],
    seq: [
      "Etapas de la sífilis sin tratar|Primaria, con chancro>Secundaria, con erupción>Latente, sin síntomas>Terciaria, con daños graves"
    ],
    cls: [
      "Tipo de infección|Por bacterias o parásitos, se curan: gonorrea; sífilis; clamidia; tricomoniasis|Víricas: herpes genital; VPH; hepatitis B; mpox"
    ] },
  { t: "VIH hoy: tratar es prevenir",
    tip: "VIH no es sida: el sida es la etapa avanzada de la infección sin tratar, y hoy se puede evitar. El tratamiento no elimina el virus, pero baja la carga viral. Con carga indetectable mantenida no se transmite el VIH por vía sexual, aunque eso no protege de otras ITS. En España, los diagnósticos descienden desde 2013, pero casi la mitad llega tarde.",
    v: [
      "VIH=Virus que ataca los linfocitos CD4",
      "Sida=Etapa avanzada de la infección sin tratar, hoy evitable",
      "Linfocitos CD4=Células que coordinan las defensas",
      "Carga viral=Cantidad de virus en la sangre",
      "Indetectable e intransmisible=Con el virus suprimido por el tratamiento, no hay contagio sexual del VIH",
      "Pareja serodiferente=La formada por una persona con VIH y otra sin él",
      "Seroconversión=Aparición de anticuerpos detectables",
      "Diagnóstico tardío=El que llega cuando el VIH ya ha dañado las defensas"
    ],
    g: [
      "La fase ___ del VIH a veces se parece a una gripe y es muy transmisible.|aguda|crónica|avanzada",
      "Un autotest de VIH positivo debe ___ en un centro sanitario.|confirmarse|repetirse cada mes|registrarse",
      "En España, casi la mitad de los diagnósticos de VIH son ___.|tardíos|precoces|erróneos",
      "El tratamiento antirretroviral ___ la multiplicación del virus.|frena|acelera|imita",
      "Se recomienda hablar de prácticas y no de ___ de riesgo.|grupos|conductas|factores"
    ],
    tf: [
      "Quien tiene VIH puede transmitirlo siempre por vía sexual, aunque siga un tratamiento eficaz.|F|Con tratamiento y carga viral indetectable mantenida no se transmite el VIH por vía sexual.",
      "La fase crónica del VIH puede durar años sin síntomas.|V",
      "Un autotest negativo descarta una infección contraída la semana anterior.|F|No descarta una infección muy reciente. Hay que respetar el plazo del prospecto, unos tres meses.",
      "En España, la tasa de nuevos diagnósticos de VIH desciende desde 2013.|V"
    ],
    q: [
      "Samuel, de 45 años, es indetectable desde hace años y evita las relaciones por miedo a «contagiar», aunque conoce los datos. ¿Qué se trabaja?|El estigma que ha interiorizado|La falta de información médica|La necesidad de aislarse más tiempo|Lo sabe, pero no lo siente. La terapia aborda el estigma, cómo contarlo y un acercamiento gradual a la intimidad.",
      "Una persona indetectable tiene relaciones sin preservativo. ¿Qué afirmación es correcta?|No transmite el VIH, pero caben otras ITS|No transmite el VIH ni ninguna otra ITS|Transmite el VIH con menor probabilidad|La carga viral indetectable se refiere solo al VIH y no protege de otras infecciones.",
      "En PARTNER2 aparecieron 15 infecciones nuevas. ¿Por qué no contradicen su conclusión?|Procedían de fuera de la pareja|Se dieron en parejas sin tratamiento|Se curaron durante el seguimiento|Tras 76.088 coitos anales sin preservativo no hubo ninguna transmisión dentro de la pareja.",
      "¿Qué significa que alguien sea indetectable?|Que las pruebas no hallan virus en su sangre|Que el tratamiento ha eliminado el virus|Que todavía no ha desarrollado anticuerpos|El virus sigue en el cuerpo, pero la carga viral es tan baja que las pruebas no la detectan."
    ],
    inc: [
      "Sobre el VIH y el sida|Tener VIH y tener sida es lo mismo|El sida aparece si la infección no se trata|En el sida hay infecciones oportunistas|El sida es la etapa avanzada de la infección sin tratar, y hoy se puede evitar."
    ],
    seq: [
      "Evolución del VIH sin tratamiento|Aguda, muy transmisible>Crónica, a menudo sin síntomas>Sida, con defensas muy dañadas"
    ],
    cls: [
      "Palabras y estigma|Se recomienda: serodiferente; hablar de prácticas|Se evita: serodiscordante; grupos de riesgo"
    ] },
  { t: "Preservativo, vacunas, PrEP y PEP",
    tip: "La prevención combinada suma herramientas para antes, durante y después. La PrEP se toma antes de una posible exposición y mientras dure el riesgo. La PEP se inicia después, en urgencias, dentro de las primeras 72 horas, y dura 28 días. La PrEP no protege de otras ITS. La Doxi-PEP reduce varias ITS bacterianas, pero no previene el VIH y preocupa por las resistencias.",
    v: [
      "PrEP=Medicación que toma una persona sin VIH antes de una posible exposición",
      "PEP=Medicación que se inicia en las primeras 72 horas tras una posible exposición",
      "Doxi-PEP=Antibiótico tomado tras el sexo para reducir varias ITS bacterianas",
      "Cabotegravir=Fármaco preventivo del VIH que se inyecta cada dos meses",
      "Lenacapavir=Fármaco preventivo del VIH que se inyecta cada seis meses",
      "Prevención combinada=Suma de herramientas que cada persona elige según su vida y su momento",
      "Negociación=Practicar cómo proponer el preservativo o la prueba",
      "Adherencia=Seguir las tomas, por ejemplo uniéndolas a una rutina"
    ],
    g: [
      "La PEP dura ___ días.|28|7|72",
      "Para valorar la PEP hay que acudir cuanto antes a ___.|urgencias|la farmacia|la consulta de psicología",
      "Con uso constante, el preservativo reduce alrededor del ___ la transmisión heterosexual del VIH.|80 %|50 %|20 %",
      "El preservativo protege menos frente al ___, que puede transmitirse por piel no cubierta.|herpes|VIH|gonococo",
      "En España, la vacuna del VPH se administra a los 12 años a ___.|chicas y chicos|chicas solamente|chicos solamente"
    ],
    tf: [
      "La PrEP se dirige a personas que ya tienen VIH, para que no lo transmitan.|F|La toman personas sin VIH con riesgo mantenido. Quien tiene VIH sigue el tratamiento antirretroviral.",
      "La Doxi-PEP previene varias ITS bacterianas, pero no el VIH.|V",
      "La PrEP protege también frente a la clamidia y la gonorrea.|F|La PrEP previene el VIH y no protege de otras ITS.",
      "Vacunarse pronto frente al VPH se asocia a mucho menos cáncer de cuello uterino.|V"
    ],
    q: [
      "Rubén, de 30 años, llama angustiado: anoche se le rompió el preservativo con una pareja ocasional. ¿Qué es lo primero?|Indicarle que acuda hoy a urgencias|Explorar su ansiedad en la próxima cita|Proponerle que inicie la PrEP esta semana|La PEP debe valorarse cuanto antes, dentro de las primeras 72 horas. La conversación tranquila vendrá después.",
      "Una persona sin VIH prevé un riesgo mantenido durante los próximos meses. ¿Qué opción encaja mejor?|La PrEP, con seguimiento sanitario|La PEP, repetida tras cada relación|La Doxi-PEP, por cuenta propia|La PrEP es para el riesgo mantenido y dura mientras exista. La PEP responde a una exposición puntual.",
      "¿Qué preocupación principal limita la extensión de la Doxi-PEP?|Que favorezca resistencias a antibióticos|Que anule el efecto de la vacuna del VPH|Que aumente la transmisión del VIH|Es el punto de debate: reduce ITS en los grupos estudiados, pero podría aumentar la resistencia bacteriana.",
      "Un paciente olvida a menudo la pastilla de la PrEP. ¿Qué estrategia trabaja la adherencia?|Unir la toma a una rutina diaria|Recordarle los riesgos del VIH|Pedirle que evite tener relaciones|Se asocia la toma a una rutina y se prevén los olvidos sin culpa. La información sola cambia poco la conducta."
    ],
    inc: [
      "Sobre la PEP|Puede iniciarse una semana después del riesgo|Se indica tras una exposición puntual|Es para personas que no tienen VIH|El plazo es de 72 horas, y cuanto antes, mejor."
    ],
    seq: [
      "Actuación tras una posible exposición al VIH|Acudir cuanto antes a urgencias>Valorar e iniciar la PEP antes de 72 horas>Completar los 28 días"
    ],
    cls: [
      "Momento de la prevención|Antes: PrEP; vacunas|Durante: preservativo; lubricante|Después: PEP; Doxi-PEP"
    ] }
] }
);

SP.register(window.COURSE);
})({});
