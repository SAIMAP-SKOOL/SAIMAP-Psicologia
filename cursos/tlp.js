(function(window){
// SAIMAP Psicología · Trastorno límite de la personalidad
// Contenido alineado con el temario SAIMAP «Trastorno límite de la personalidad: comprender, evaluar y tratar» (v1.0, diciembre de 2026).
// Curso de la ruta de especialización en trauma (no es una asignatura del grado). Solo educativo: no sirve para diagnosticar ni capacita para hacer terapia.
window.COURSE = {
  id: "tlp",
  title: "Trastorno límite de la personalidad",
  short: "TLP",
  area: "Trauma e intervención especializada",
  rutas: { grado: null, pir: null },
  temario: "Trastorno-Limite-de-la-Personalidad_SAIMAP.pdf",
  capitulos: [
    { n: 1, t: "Un diagnóstico con historia", from: 1, to: 2 },
    { n: 2, t: "Cómo se vive por dentro", from: 3, to: 4 },
    { n: 3, t: "Por qué aparece", from: 5, to: 8 },
    { n: 4, t: "Evolución y complicaciones", from: 9, to: 11 },
    { n: 5, t: "Evaluar y empezar a tratar", from: 12, to: 13 },
    { n: 6, t: "Más terapias, crisis y entorno", from: 14, to: 16 }
  ],
  units: []
};

// SAIMAP Psicología · Trastorno límite de la personalidad · Unidades 01–04
window.COURSE.units.push(
{ n: 1, t: "Qué es el trastorno límite y de dónde viene", cap: 1, pir: "media", mods: [
  { t: "Un nombre nacido en la frontera",
    tip: "«Límite» aludía a la frontera entre neurosis y psicosis, una idea hoy abandonada. Stern (1938) y Knight (1953) usaron el término, y Kernberg (1967) le dio otro sentido: un nivel de funcionamiento más amplio que el TLP. Gunderson y Singer (1975) describieron seis rasgos, y Spitzer y sus colaboradores (1979) separaron el TLP del trastorno esquizotípico. El DSM-III (1980) lo hizo diagnóstico oficial.",
    v: [
      "Stern (1938)=Habló de un «grupo límite» de pacientes que no encajaban en los mapas de su época",
      "Knight (1953)=Usó la expresión «estados límite»",
      "Organización límite=Nivel de funcionamiento psíquico de Kernberg que abarca varios trastornos",
      "Gunderson y Singer (1975)=Propusieron seis rasgos para reconocer el cuadro en una entrevista",
      "Spitzer, Endicott y Gibbon (1979)=Compararon 808 pacientes y 808 controles y separaron dos usos del término",
      "DSM-III (1980)=Manual en el que el TLP pasa a ser un diagnóstico oficial",
      "Linehan (1993)=Publicó la teoría biosocial y el manual de la terapia dialéctica conductual",
      "F60.3 de la CIE-10=Inestabilidad emocional de la personalidad, con tipo impulsivo y tipo límite"
    ],
    g: [
      "En su origen, el término «límite» aludía a la frontera entre las neurosis y las ___.|psicosis|adicciones|psicopatías",
      "Spitzer, Endicott y Gibbon separaron lo que hoy llamamos TLP del trastorno ___.|esquizotípico|antisocial|bipolar",
      "La CIE-10 llamó al cuadro trastorno de ___ emocional de la personalidad.|inestabilidad|desregulación|labilidad",
      "Los dos tipos de la categoría F60.3 de la CIE-10 son el límite y el ___.|impulsivo|explosivo|disocial",
      "La organización límite de la personalidad fue descrita por ___ en 1967.|Kernberg|Gunderson|Linehan"
    ],
    tf: [
      "La organización límite de Kernberg es más amplia que el TLP actual y abarca varios trastornos de la personalidad.|V",
      "El TLP se convirtió en diagnóstico oficial con la publicación de los seis rasgos de Gunderson y Singer.|F|Fue el DSM-III (1980). Los seis rasgos de 1975 eran una propuesta para reconocer el cuadro en una entrevista.",
      "Entre los seis rasgos de Gunderson y Singer figuraban las experiencias psicóticas breves y cierta adaptación social.|V",
      "El nombre «límite» se conserva porque la frontera entre neurosis y psicosis sigue vigente en los manuales.|F|Esa idea está abandonada. El nombre se quedó por costumbre."
    ],
    q: [
      "Rosario, de 58 años, lee «trastorno límite» en un informe y teme estar a punto de «volverse loca». ¿Qué respuesta del psicólogo es la más ajustada?|Contarle que el nombre viene de una clasificación ya abandonada|Contarle que el nombre indica una forma leve y tratable de psicosis|Contarle que el nombre señala el grado máximo de gravedad del cuadro|El término aludía a la frontera entre neurosis y psicosis, que ya no se sostiene. Explicarlo puede ser la primera intervención útil.",
      "¿Qué aportación corresponde a Gunderson y Singer?|Seis rasgos observables para la entrevista|Una teoría biosocial sobre las emociones|Un nivel estructural de la personalidad|En 1975 describieron lo que un clínico puede observar y preguntar. La teoría biosocial es de Linehan, y el nivel, de Kernberg.",
      "¿Cuál es el orden cronológico correcto?|Stern, Knight, Kernberg|Knight, Kernberg, Stern|Kernberg, Stern, Knight|Stern habló del «grupo límite» en 1938, Knight de «estados límite» en 1953 y Kernberg de organización límite en 1967.",
      "¿Qué cambio de pregunta se asocia al trabajo de Linehan en 1993?|De dónde clasificar a la persona a cómo ayudarla|De cómo tratar a la persona a dónde clasificarla|De qué rasgos observar a qué frontera trazar|Interesaba ya qué le ocurre a la persona con sus emociones y cómo se la puede ayudar, no solo dónde clasificarla."
    ],
    inc: [
      "Sobre la historia del término «límite»|Kernberg lo usó como nombre de un diagnóstico concreto|Stern habló de un «grupo límite» de pacientes en 1938|La CIE-10 prefirió un nombre distinto y más descriptivo|Para Kernberg, la organización límite es un nivel de funcionamiento psíquico, no un diagnóstico concreto."
    ],
    seq: [
      "Historia del diagnóstico|Stern y el «grupo límite»>Knight y los «estados límite»>Kernberg y la organización límite>Seis rasgos de Gunderson y Singer>DSM-III>Manual de la TDC de Linehan>Entrada en vigor de la CIE-11"
    ],
    cls: [] },
  { t: "La idea central: inestabilidad",
    tip: "El TLP es un patrón persistente de inestabilidad en las emociones, la imagen de uno mismo y las relaciones, con impulsividad marcada, sufrimiento y deterioro. Cambia el estado y permanece la tendencia a cambiar. Persistente no significa para siempre: la mayoría deja de cumplir los criterios con los años, aunque la recuperación social y laboral suele ir más despacio.",
    v: [
      "TLP=Patrón persistente de inestabilidad emocional, de identidad y de relaciones, con impulsividad",
      "Inestabilidad emocional=El ánimo cambia deprisa y con fuerza, muchas veces por lo que ocurre con otros",
      "Imagen inestable de sí=Metas, valores y opinión sobre la propia valía que cambian de forma brusca",
      "Relaciones inestables=La cercanía se desea mucho y también asusta",
      "Impulsividad=Actuar bajo una emoción intensa antes de sopesar las consecuencias",
      "Patrón persistente=Tendencia que se mantiene en el tiempo y aparece en ámbitos distintos",
      "Remisión=Dejar de cumplir los criterios diagnósticos con el paso del tiempo",
      "Recuperación social y laboral=Mejoría de la vida diaria que suele ir más despacio que la de los criterios"
    ],
    g: [
      "Si hubiera que resumir el TLP en una sola palabra, sería ___.|inestabilidad|agresividad|dependencia",
      "En el TLP lo que cambia es el estado, y lo que permanece es la ___ a cambiar.|tendencia|resistencia|negativa",
      "El acto impulsivo puede traer un alivio ___ y un coste posterior.|inmediato|duradero|tardío",
      "La diferencia con los rasgos que cualquiera reconoce en sí está en la intensidad, la frecuencia, la persistencia y el ___.|deterioro|carácter|origen",
      "En las relaciones, la cercanía se desea mucho y también ___.|asusta|aburre|cansa"
    ],
    tf: [
      "Que el patrón sea persistente significa que el TLP dura toda la vida.|F|La mayoría de las personas deja de cumplir los criterios con los años. Persistente no quiere decir para siempre.",
      "Una época de crisis tras una ruptura dolorosa no basta para hablar de TLP.|V",
      "El TLP se considera hoy una forma leve de psicosis.|F|Es una de las cosas que el TLP no es. Describe inestabilidad e impulsividad, no una psicosis atenuada.",
      "No reconocerse en todos los rasgos de una lista no descarta el trastorno.|V"
    ],
    q: [
      "Hugo, de 34 años, pasa en minutos de la preocupación a la certeza de que su pareja lo va a dejar. Le ocurre desde los veinte años, también con amigos y jefes. ¿Qué puede concluirse?|Hay un patrón que merece una evaluación completa|Hay datos suficientes para cerrar el diagnóstico de TLP|Hay un problema de celos limitado a su relación de pareja|La duración y los ámbitos distintos indican un patrón. Eso no cierra un diagnóstico, pero justifica una evaluación completa.",
      "Una mujer ya no cumple criterios de TLP, pero sigue sin poder mantener un empleo. ¿Cómo se entiende?|Ha remitido sin una recuperación completa|Se ha recuperado sin llegar a remitir|Sigue teniendo un TLP no reconocido|Dejar de cumplir criterios no equivale a recuperar la vida social y laboral, que suele ir más despacio.",
      "¿Qué distingue la alteración de la imagen de uno mismo de la duda corriente sobre el futuro?|La falta de un suelo firme desde el que decidir|La necesidad de tomarse tiempo para decidir|La presencia de varias opciones atractivas|En el TLP no se trata de dudar entre opciones, sino de no tener una base estable desde la que decidir.",
      "¿Por qué la definición de TLP parece una paradoja?|Describe un patrón estable de inestabilidad|Une emociones intensas y calma habitual|Combina actos impulsivos con reflexión|Lo que se mantiene es la tendencia al cambio. Por eso hay que mirar la trayectoria y no una mala semana."
    ],
    inc: [
      "Sobre lo que define el TLP|La mayoría de quienes lo tienen es violenta con los demás|Una persona con TLP puede ser también un padre atento|El ánimo cambia muchas veces según lo que pasa con otros|El TLP no es sinónimo de violencia. La mayoría de las personas con TLP no es violenta con los demás."
    ],
    seq: [],
    cls: [] },
  { t: "Cuántas personas y quiénes",
    tip: "En la población general, el TLP afecta a alrededor de dos de cada cien personas. La proporción sube a cerca del 12 % en consultas ambulatorias y del 22 % en hospitalización psiquiátrica. En la clínica se ven más mujeres, pero en la comunidad el reparto es más equilibrado, y en los hombres hay riesgo de infradiagnóstico. Las relaciones con pobreza, desempleo o estudios son asociaciones, no causas demostradas.",
    v: [
      "Prevalencia comunitaria=En torno al 2,4 % en un metaanálisis de 12 estudios, con amplio rango",
      "Consultas ambulatorias=Ámbito en el que cerca de un 12 % de los pacientes tiene TLP",
      "Hospitalización psiquiátrica=Ámbito en el que la proporción de TLP ronda el 22 %",
      "Infradiagnóstico=Casos que no se reconocen, riesgo señalado sobre todo en hombres",
      "Asociación=Relación entre dos hechos que no dice cuál causa cuál",
      "Hombres con TLP=Más consumo de sustancias, temperamento explosivo y rasgos antisociales",
      "Mujeres con TLP=Más trastornos alimentarios, del ánimo, de ansiedad y estrés postraumático",
      "Muestra clínica=Personas atendidas en servicios, que no representan a todas las que tienen TLP"
    ],
    g: [
      "La frecuencia del TLP en la población general se resume en alrededor de ___ de cada cien personas.|dos|doce|siete",
      "La proporción de personas con TLP es mayor en la ___ que en la población general.|hospitalización|vejez|comunidad",
      "En la población general, el reparto del TLP entre mujeres y hombres es más ___ que en la clínica.|equilibrado|desigual|variable",
      "La frecuencia del diagnóstico ___ con la edad.|disminuye|aumenta|se mantiene",
      "En el estudio danés, el coste ya era elevado ___ años antes del diagnóstico.|cinco|dieciséis|dos"
    ],
    tf: [
      "La mayor presencia de mujeres en las consultas demuestra que el TLP es mucho más frecuente en ellas en la población general.|F|En la comunidad el reparto es más equilibrado. Puede influir quién pide ayuda y a qué servicio llega.",
      "Lo que se ve en una planta de hospitalización no representa a todas las personas con TLP.|V",
      "Los datos demuestran que el desempleo y los pocos estudios causan el TLP.|F|Son asociaciones: no dicen qué influye en qué, ni si ocurren ambas cosas.",
      "En la estimación catalana, la mayor parte del coste no correspondía a la atención de salud mental.|V"
    ],
    q: [
      "Mateo, de 41 años, acude a un centro de adicciones. Se atienden su consumo y sus estallidos, pero nadie pregunta por el miedo a perder a su hermano. ¿Qué riesgo ilustra el caso?|El infradiagnóstico del TLP en hombres|El sobrediagnóstico del TLP en adicciones|La remisión espontánea del TLP en hombres|En los hombres puede atenderse el consumo o la ira sin que nadie explore el vacío o el miedo al abandono.",
      "Un estudio halla un 22 % de personas con TLP. ¿En qué lugar es más probable que se haya hecho?|En una planta de psiquiatría|En una encuesta comunitaria|En una consulta ambulatoria|La proporción ronda el 22 % en hospitalización, el 12 % en consultas ambulatorias y el 2 % en la población general.",
      "¿Cómo se interpreta la diferencia entre hombres y mujeres en los problemas que acompañan al TLP?|Como diferencias de promedio|Como dos trastornos distintos|Como dos niveles de gravedad|Son tendencias de grupo dentro del mismo trastorno. No describen a cada persona ni separan dos cuadros.",
      "¿Por qué no se pueden comparar entre sí los costes calculados en Cataluña y en Dinamarca?|Porque difieren el país y el método|Porque solo uno incluía a personas con TLP|Porque ambos medían solo atención psiquiátrica|Proceden de países y métodos diferentes, así que las cifras no se pueden comparar directamente."
    ],
    inc: [
      "Sobre la frecuencia del TLP|Es más alta en la comunidad que en los servicios de salud mental|Los estudios comunitarios ofrecen cifras bastante distintas entre sí|Es mayor con menos nivel socioeconómico, sin que eso pruebe una causa|Es al revés: sube en consultas y más aún en hospitalización, porque quien sufre más pide más ayuda."
    ],
    seq: [],
    cls: [
      "Lo que acompaña al TLP con más frecuencia|Hombres: consumo de sustancias; temperamento explosivo; rasgos antisociales|Mujeres: trastornos alimentarios; trastornos de ansiedad; estrés postraumático"
    ] },
  { t: "Lo que pesa una etiqueta",
    tip: "Un diagnóstico puede aliviar y orientar, pero la etiqueta también puede cerrar la mirada de los demás. En el estudio de Lam et al. (2016), 265 profesionales vieron el mismo vídeo, y quienes habían leído la etiqueta TLP dieron menos razones para el optimismo. La solución no es callar el diagnóstico, sino usarlo bien, también en el lenguaje.",
    v: [
      "Lam et al. (2016)=265 profesionales vieron un mismo vídeo con distinta información previa",
      "Filtrar la información=Una queja razonable pasa a leerse como un síntoma",
      "Rebajar la expectativa=Se ofrece menos porque se cree que nada va a funcionar",
      "Tapar otros problemas=Un dolor físico o una depresión quedan sin explorar",
      "Interiorizar la etiqueta=La persona acaba pensando que ella es el problema",
      "Callar el diagnóstico=Retrasa el tratamiento y deja a la persona sin explicación",
      "Usar bien el diagnóstico=Comunicarlo con un lenguaje que abra la conversación, sin eufemismos",
      "«Tiene un TLP»=Forma de nombrar el diagnóstico que no reduce a la persona a él"
    ],
    g: [
      "En el estudio de Lam et al. (2016), leer la etiqueta TLP redujo las razones para el ___.|optimismo|ingreso|diagnóstico",
      "La persona del vídeo de Lam et al. presentaba pánico y ___.|agorafobia|depresión|disociación",
      "El estudio de Lam et al. midió ___ ante un vídeo, no la conducta en una consulta real.|opiniones|emociones|habilidades",
      "Cuando un dolor físico queda sin explorar por la etiqueta, esta ___ otros problemas.|tapa|descubre|resume",
      "Entender lo que alguien necesita es compatible con poner un ___ claro.|límite|diagnóstico|castigo"
    ],
    tf: [
      "En el estudio de Lam et al., la descripción de las conductas sin etiqueta redujo el optimismo tanto como la etiqueta.|F|Quienes leyeron la etiqueta fueron menos optimistas que los otros dos grupos, incluido el de la descripción sola.",
      "Un diagnóstico puede aliviar porque da nombre a lo que ocurre y orienta el tratamiento.|V",
      "Para evitar el estigma, lo más recomendable es no comunicar el diagnóstico a la persona.|F|Callarlo retrasa el tratamiento y deja a la persona sin una explicación. Se trata de usarlo bien.",
      "Preguntar qué intentaba conseguir alguien con su conducta no exige aprobar esa conducta.|V"
    ],
    q: [
      "Noa, de 27 años, llega a urgencias con un fuerte dolor abdominal. Al ver «TLP» en su historia, un residente lo atribuye a la ansiedad. ¿Qué conviene hacer?|Explorarla igual que a cualquier paciente|Tratar primero la ansiedad y luego el dolor|Derivarla a psiquiatría antes de explorarla|La etiqueta puede tapar un problema físico. Ayuda preguntarse qué se haría si esa línea no estuviera en la historia.",
      "¿Qué se mantuvo igual para los tres grupos del estudio de Lam et al. (2016)?|El vídeo que vieron|La información previa|La valoración que hicieron|El vídeo era idéntico. Cambió la información previa, y la etiqueta empeoró la valoración.",
      "En un equipo alguien dice de una persona con TLP: «Quiere llamar la atención». ¿Qué reformulación es la más adecuada?|«Necesita algo, averigüemos qué»|«Busca apoyo, conviene no reforzarlo»|«Exagera, esperemos a que se calme»|La frase original cierra la conversación. La alternativa busca la necesidad que hay detrás sin juzgar a la persona.",
      "Un equipo ofrece menos sesiones a una persona porque «con un TLP no va a funcionar nada». ¿Qué efecto de la etiqueta es?|Rebaja la expectativa|Filtra la información|Se interioriza|Creer que nada va a funcionar lleva a ofrecer menos. Filtrar sería leer una queja razonable como un síntoma."
    ],
    inc: [
      "Sobre el uso de la etiqueta diagnóstica|Conviene cambiarla por eufemismos para reducir el estigma|Puede permitir encontrar a personas con experiencias parecidas|Puede hacer que una queja razonable se lea como un síntoma|La solución no es ocultar el diagnóstico ni usar eufemismos, sino emplearlo bien."
    ],
    seq: [],
    cls: [
      "¿Qué hace la frase del profesional?|Cierra la conversación: «Es un límite»; «Es un paciente difícil»; «Viene mucho, será ansiedad»|La abre: «Necesita algo, averigüemos qué»; «El tratamiento está siendo difícil, veamos por qué»; «¿Qué otra vía tenía?»"
    ] }
] },
{ n: 2, t: "Cómo se diagnostica hoy", cap: 1, pir: "alta", mods: [
  { t: "Nueve criterios, cuatro áreas",
    tip: "El DSM-5-TR pide cinco o más de nueve criterios dentro de un patrón generalizado, y ninguno es obligatorio. El criterio 4 (impulsividad) no cuenta la conducta suicida ni la autolesión, que recoge el 5. La inestabilidad afectiva dura horas y rara vez más de unos días, y las ideas paranoides son transitorias y ligadas al estrés. Antes de los 18 años se exige al menos un año de duración.",
    v: [
      "Regla de cinco de nueve=Número mínimo de criterios del DSM-5-TR para diagnosticar un TLP",
      "Criterio 1=Esfuerzos desesperados por evitar el desamparo, real o imaginado",
      "Criterio 2=Relaciones inestables e intensas que alternan idealización y devaluación",
      "Criterio 4=Impulsividad en dos o más áreas potencialmente dañinas",
      "Criterio 5=Conducta suicida recurrente o autolesión",
      "Criterio 6=Inestabilidad afectiva por reactividad del ánimo, con episodios de horas",
      "Criterio 7=Sensación crónica de vacío",
      "Criterio 9=Ideas paranoides transitorias por estrés o síntomas disociativos graves"
    ],
    g: [
      "El DSM-5-TR exige ___ o más de los nueve criterios para diagnosticar un TLP.|cinco|cuatro|seis",
      "El criterio de impulsividad pide que afecte a ___ o más áreas potencialmente dañinas.|dos|tres|cuatro",
      "Antes de los 18 años, el DSM pide que el patrón dure al menos ___.|un año|dos años|seis meses",
      "El único trastorno de la personalidad que exige ser adulto para diagnosticarse es el ___.|antisocial|límite|esquizotípico",
      "Los episodios de inestabilidad afectiva suelen durar ___.|horas|semanas|meses"
    ],
    tf: [
      "Para diagnosticar un TLP es imprescindible que haya autolesión o conducta suicida.|F|El criterio 5 no es obligatorio. Hay personas con TLP que nunca se han autolesionado.",
      "La autolesión no debe contarse también dentro del criterio de impulsividad.|V",
      "El DSM prohíbe diagnosticar un TLP antes de los 18 años.|F|Lo permite si el patrón dura al menos un año. La excepción que exige ser adulto es el trastorno antisocial.",
      "La agrupación de los criterios en cuatro áreas es didáctica y no aparece en el manual.|V"
    ],
    q: [
      "Lucía, de 16 años, tiene cambios de ánimo desde hace cuatro meses, tras mudarse de ciudad. Antes no los había. ¿Qué actuación es la más adecuada?|Ofrecer apoyo ya y revisar más adelante|Diagnosticar un TLP e iniciar su tratamiento|Esperar a los 18 años para volver a valorarla|No se cumple el año ni hay un patrón en distintos ámbitos, pero eso no significa que no necesite ayuda.",
      "Un hombre de 40 años pasa tres semanas seguidas con el ánimo muy elevado, sin relación con lo que ocurre a su alrededor. ¿Qué sugiere este dato?|Pensar en un cuadro distinto del TLP|Dar por cumplido el sexto criterio|Dar por cumplido el noveno criterio|El criterio 6 habla de horas y de reactividad. Un ánimo elevado durante semanas invita a pensar en otros cuadros.",
      "Una persona cumple el criterio 5 y gasta de forma impulsiva, sin otra área de impulsividad. ¿Cómo se valora el criterio 4?|No se cumple, porque falta otra área|Se cumple, porque la autolesión cuenta|Se cumple, porque basta con un área|La impulsividad debe afectar a dos o más áreas, y la autolesión no cuenta porque ya la recoge el criterio 5.",
      "Un paciente dice: «Me enfado mucho». ¿Qué hace falta para valorar el criterio 8?|Ejemplos, frecuencia y consecuencias|El acuerdo de un familiar cercano|Que el enfado aparezca en la entrevista|Cada criterio necesita ejemplos, frecuencia, duración y consecuencias. La frase sola no basta."
    ],
    inc: [
      "Sobre los criterios del DSM-5-TR|La inestabilidad afectiva consiste en episodios de varias semanas|El desamparo que se intenta evitar puede ser real o imaginado|El patrón empieza al inicio de la edad adulta y en contextos diversos|Los episodios duran horas y rara vez más de unos días."
    ],
    seq: [],
    cls: [
      "¿Qué criterio describe?|Criterio 4 (impulsividad): gastos excesivos; atracones; conducción temeraria|Criterio 5: autolesión; conducta suicida recurrente|Criterio 9: ideas paranoides por estrés; síntomas disociativos graves"
    ] },
  { t: "Un diagnóstico, muchas caras",
    tip: "Pedir cinco de nueve criterios da 256 combinaciones posibles, y dos personas pueden compartir un solo criterio. Es un cálculo combinatorio, no un dato sobre pacientes. Como el grupo es heterogéneo, el nombre no basta para planificar: hace falta una formulación individual. Quien queda por debajo del umbral también puede necesitar ayuda.",
    v: [
      "Heterogeneidad=Mismo diagnóstico con perfiles muy distintos",
      "256=Combinaciones de criterios que cumplen el requisito diagnóstico",
      "Un solo criterio=Mínimo que pueden compartir dos personas con el mismo diagnóstico de TLP",
      "Formulación individual=Explica cómo empezó el problema, qué lo dispara y qué lo mantiene",
      "«TLP silencioso»=Expresión de internet para un sufrimiento poco visible, sin valor oficial",
      "Criterio diagnóstico=Convención útil para comunicarse, investigar y decidir",
      "Cuatro criterios=Situación por debajo del umbral, que puede implicar un sufrimiento parecido",
      "Promedio de un estudio=Dato de grupo que no asegura el resultado en una persona concreta"
    ],
    g: [
      "Hay ___ combinaciones posibles de criterios que permiten diagnosticar un TLP.|256|126|512",
      "Dos personas con diagnóstico de TLP pueden compartir como mínimo ___ de los nueve criterios.|uno|tres|cinco",
      "Para planificar el tratamiento, el diagnóstico debe completarse con una ___ individual.|formulación|etiqueta|puntuación",
      "Según el manual, quien cumple ___ criterios no tiene un TLP, aunque pueda sufrir de forma parecida.|cuatro|cinco|seis",
      "Reconocer el TLP solo cuando hay autolesión o ira visible es fruto de un ___.|estereotipo|consenso|criterio"
    ],
    tf: [
      "Las 256 combinaciones se han observado con la misma frecuencia en pacientes reales.|F|Es un cálculo combinatorio. No todas son igual de frecuentes, porque los criterios tienden a aparecer juntos.",
      "La heterogeneidad también se da en otros diagnósticos, como la depresión mayor.|V",
      "El «TLP silencioso» es un subtipo reconocido por el DSM-5-TR.|F|No es un diagnóstico oficial de ningún manual, aunque la experiencia que describe merece ser escuchada.",
      "Que una terapia funcione bien en un grupo no garantiza que sirva a una persona concreta.|V"
    ],
    q: [
      "Julián, de 66 años, siente vacío, se aferra a otros por miedo a quedarse solo y se culpa en silencio. Lleva años con otros diagnósticos. ¿Por qué pudo pasar desapercibido?|No coincide con la imagen habitual del TLP|El TLP no puede diagnosticarse a su edad|Sin ira visible no se cumplen los criterios|Su sufrimiento es silencioso, y su edad y su sexo no encajan con el estereotipo. Ningún criterio concreto es obligatorio.",
      "Una persona cumple los criterios del 1 al 5, y otra, del 5 al 9. ¿Qué ilustra este ejemplo?|La heterogeneidad del diagnóstico|La escasa fiabilidad del diagnóstico|La existencia de dos subtipos oficiales|Ambas tienen el mismo diagnóstico y solo coinciden en un criterio. Eso no dice nada sobre el acuerdo entre evaluadores.",
      "Una mujer cumple cuatro criterios y sufre mucho. ¿Qué postura es la más adecuada?|Ofrecerle ayuda aunque no llegue al umbral|Añadirle un quinto criterio para poder atenderla|Darle el alta porque no tiene el diagnóstico|El corte ayuda a investigar, pero no debería decidir por sí solo quién recibe ayuda.",
      "¿Para qué sirve la formulación individual en el TLP?|Para saber qué dispara y mantiene el problema|Para sustituir al recuento de criterios del manual|Para confirmar a qué subtipo pertenece la persona|El nombre no dice qué es lo más urgente. La formulación completa el diagnóstico, no lo sustituye."
    ],
    inc: [
      "Sobre la heterogeneidad del TLP|Demuestra que el diagnóstico carece de validez|Obliga a mirar más allá del nombre del trastorno|Se debe en parte a pedir varios criterios de una lista|La heterogeneidad ocurre en cualquier diagnóstico que pida «varios de una lista» y no lo invalida."
    ],
    seq: [],
    cls: [] },
  { t: "De las categorías a las dimensiones",
    tip: "Conviven tres propuestas. La sección II del DSM-5-TR usa la categoría de nueve criterios. El modelo alternativo (sección III) combina deterioro del funcionamiento (criterio A) y rasgos (criterio B). La CIE-11 elimina las categorías y valora la gravedad, con dominios opcionales y un patrón límite que se añade y no es un diagnóstico por sí solo.",
    v: [
      "Sistema categorial=Pregunta si alguien tiene o no un trastorno",
      "Sistema dimensional=Pregunta cuánto y de qué manera",
      "AMPD=Modelo alternativo de la sección III del DSM-5: funcionamiento más rasgos",
      "Criterio A del AMPD=Deterioro en dos o más de estos: identidad, autodirección, empatía, intimidad",
      "Criterio B del AMPD=Cuatro o más de siete rasgos, con impulsividad, riesgo u hostilidad",
      "Gravedad en la CIE-11=Trastorno de la personalidad leve, moderado o grave",
      "Dominios de la CIE-11=Afectividad negativa, desapego, disocialidad, desinhibición y anancastia",
      "Patrón límite (6D11.5)=Especificador que se añade a un trastorno o dificultad de la personalidad"
    ],
    g: [
      "El modelo alternativo de los trastornos de la personalidad figura en la sección ___ del DSM-5.|III|II|I",
      "El criterio A del modelo alternativo exige un deterioro ___ o mayor del funcionamiento de la personalidad.|moderado|leve|grave",
      "El criterio B del modelo alternativo pide ___ o más de siete rasgos.|cuatro|cinco|tres",
      "Como orientación, la CIE-11 habla de una perturbación de la personalidad de ___ o más.|dos años|un año|cinco años",
      "En la CIE-11, un trastorno de la personalidad se clasifica ante todo por su ___.|gravedad|categoría|origen"
    ],
    tf: [
      "En la CIE-11, el patrón límite puede darse como diagnóstico por sí solo.|F|Se añade a un trastorno o a una dificultad de la personalidad ya identificados.",
      "Los rasgos del patrón límite de la CIE-11 calcan los nueve criterios del DSM.|V",
      "En el modelo alternativo, uno de los rasgos presentes debe ser labilidad emocional, ansiedad o depresividad.|F|Al menos uno debe ser impulsividad, asunción de riesgos u hostilidad.",
      "Hay debate sobre si el patrón límite se conservó por razones prácticas o por una necesidad clínica.|V"
    ],
    q: [
      "Un informe dice: «Trastorno de la personalidad moderado, con afectividad negativa, desinhibición y patrón límite». ¿Qué sistema se ha usado?|La CIE-11|La CIE-10|El DSM-5-TR, sección II|Indica gravedad, dominios y patrón límite, como hace la CIE-11. La CIE-10 hablaría de inestabilidad emocional.",
      "Teresa, de 45 años, lee «inestabilidad emocional de la personalidad» en un informe y «TLP» en otro, y cree que tiene dos trastornos. ¿Qué conviene explicarle?|Que son nombres de sistemas distintos|Que uno es más grave que el otro|Que el segundo informe corrige al primero|La CIE-10 usa un nombre y el DSM otro. Conviene aclararlo para que no crea que tiene varios diagnósticos.",
      "¿Cuál de estos elementos pertenece al criterio A del modelo alternativo?|La empatía|La hostilidad|La depresividad|El criterio A valora identidad, autodirección, empatía e intimidad. Hostilidad y depresividad son rasgos del criterio B.",
      "¿Cuál de estos es un dominio de rasgos de la CIE-11?|La anancastia|La autodirección|La intimidad|Los cinco dominios son afectividad negativa, desapego, disocialidad, desinhibición y anancastia."
    ],
    inc: [
      "Sobre el diagnóstico en la CIE-11|El patrón límite es uno de sus cinco dominios de rasgos|Las antiguas categorías de trastornos de la personalidad desaparecen|Los dominios se añaden cuando resulta útil para describir a la persona|El patrón límite es un especificador aparte, que se añade a un trastorno o dificultad de la personalidad."
    ],
    seq: [
      "Pasos del diagnóstico en la CIE-11|Decidir si hay un trastorno de la personalidad>Establecer la gravedad>Añadir los dominios de rasgos si resulta útil>Añadir el patrón límite si procede"
    ],
    cls: [
      "Modelo alternativo del DSM-5|Criterio A (funcionamiento): identidad; autodirección; empatía; intimidad|Criterio B (rasgos): labilidad emocional; inseguridad de separación; asunción de riesgos; hostilidad"
    ] },
  { t: "¿Es un diagnóstico fiable?",
    tip: "La fiabilidad es el acuerdo entre evaluadores, y la validez, el grado en que el diagnóstico describe algo real y distinto. Con una entrevista semiestructurada, el TLP se diagnostica de forma fiable. La validez se debate: en Sharp et al. (2015), los criterios límite cargaron solo en el factor general. El TLP se diagnostica de más y también de menos.",
    v: [
      "Fiabilidad=Grado en que dos evaluadores llegan a la misma conclusión",
      "Validez=Grado en que el diagnóstico describe algo real y distinto de otras cosas",
      "Entrevista semiestructurada=Método con el que el TLP se diagnostica de forma fiable",
      "Zimmerman y Mattia (1999)=Compararon entrevista clínica libre y estructurada en una misma consulta",
      "Sharp et al. (2015)=Analizaron criterios de trastornos de la personalidad en 966 pacientes ingresados",
      "Factor general=Recoge lo que los trastornos de la personalidad tienen en común",
      "Diagnosticar de más=Error probable si basta una autolesión o el enfado del profesional",
      "Diagnosticar de menos=Error probable cuando nadie hace las preguntas"
    ],
    g: [
      "Que dos evaluadores coincidan ante la misma persona es una cuestión de ___.|fiabilidad|validez|gravedad",
      "Con entrevista estructurada, Zimmerman y Mattia hallaron ___ diagnósticos de TLP que con entrevista libre.|más|menos|los mismos",
      "En el estudio de Sharp et al., los criterios límite cargaron solo en el factor ___.|general|específico|afectivo",
      "Conviene no decidir el diagnóstico solo en plena ___ ni bajo los efectos de una sustancia.|crisis|remisión|adolescencia",
      "Sentirse agotado tras una entrevista es un dato sobre ella, no un ___ diagnóstico.|criterio|consenso|método"
    ],
    tf: [
      "Un diagnóstico puede ser fiable y tener una validez discutida.|V",
      "Sharp et al. (2015) demostraron que el TLP no existe como trastorno.|F|Es un único estudio con pacientes ingresados. La cuestión sigue abierta, y el sufrimiento no es dudoso.",
      "En un mismo servicio, el TLP puede diagnosticarse de más y también de menos.|V",
      "Los grupos de Zimmerman y Mattia estaban formados por las mismas personas, evaluadas dos veces.|F|Eran personas distintas: 500 con entrevista libre y 409 con estructurada. La comparación no es perfecta."
    ],
    q: [
      "Tras una primera cita con Karim, de 38 años, la psiquiatra dice: «Me dejó agotada, seguro que es un TLP». ¿Qué debería hacer el equipo?|Hacer una evaluación estructurada con ejemplos|Confirmar el TLP por la reacción de la psiquiatra|Descartar el TLP por la edad y el sexo de Karim|El cansancio no es un criterio. El diagnóstico necesita una evaluación con tiempo, ejemplos y la línea de su vida.",
      "Dos psicólogas entrevistan por separado a la misma persona y llegan al mismo diagnóstico. ¿Qué apoya este resultado?|La fiabilidad del diagnóstico|La validez del diagnóstico|La estabilidad del diagnóstico|El acuerdo entre evaluadores es fiabilidad. Que el diagnóstico describa algo real y distinto es otra pregunta.",
      "¿Qué interpretación plantean los datos de Sharp et al. (2015)?|El TLP como expresión central de la patología|El TLP como un trastorno del estado de ánimo|El TLP como un factor propio e independiente|Los criterios límite no formaron un factor propio. El TLP podría expresar lo común a la patología de la personalidad.",
      "¿Qué explica mejor que la entrevista estructurada detectara más casos de TLP?|Sin preguntas ordenadas, el TLP se escapa|Con preguntas ordenadas, el TLP se exagera|La entrevista libre dura mucho más tiempo|Es la lectura razonable del estudio de Zimmerman y Mattia (1999): si no se pregunta de forma ordenada, hay casos que pasan inadvertidos."
    ],
    inc: [
      "Sobre las pautas para reducir errores diagnósticos|Mantener el diagnóstico sin cambios, porque es permanente|Pedir ejemplos concretos y de ámbitos distintos de la vida|Preguntar lo mismo a hombres, mujeres, jóvenes y mayores|El diagnóstico se revisa con el tiempo. No es una marca permanente."
    ],
    seq: [],
    cls: [
      "¿Fiabilidad o validez?|Fiabilidad: acuerdo entre evaluadores; mejora con entrevista semiestructurada|Validez: ¿describe algo real?; ¿es distinto de otros cuadros?; debate del factor general"
    ] }
] },
{ n: 3, t: "Emociones, impulsos y mente bajo presión", cap: 2, pir: "baja", mods: [
  { t: "Subir deprisa, bajar despacio",
    tip: "Las emociones del TLP son las de todos, pero cambia su recorrido. Linehan resumió la vulnerabilidad emocional en alta sensibilidad, alta reactividad y retorno lento a la calma. La tensión que no baja se acumula para el siguiente contratiempo. Los cambios duran horas y responden a lo que pasa alrededor, sobre todo en las relaciones.",
    v: [
      "Vulnerabilidad emocional=Alta sensibilidad, alta reactividad y retorno lento a la calma (Linehan, 1993)",
      "Alta sensibilidad=Basta un estímulo pequeño para poner en marcha la emoción",
      "Alta reactividad=La respuesta es intensa y ocupa toda la atención",
      "Retorno lento a la calma=La emoción sigue alta mucho después de terminar el suceso",
      "Tensión aversiva=Malestar y activación intensos que se viven como difíciles de soportar",
      "Stiglmayr et al. (2005)=Hallaron en el TLP tensión más frecuente, intensa, rápida y duradera",
      "Vergüenza=Emoción central y a menudo invisible, que puede esconderse tras el enfado",
      "Santangelo et al. (2020)=Apuntan que la inestabilidad de la autoestima podría ser más específica"
    ],
    g: [
      "El rechazo, estar solo y el ___ son los tres sucesos que Stiglmayr et al. relacionaron con la tensión aversiva.|fracaso|cansancio|conflicto",
      "Si la tensión no ha bajado, el siguiente contratiempo empieza desde ___.|más arriba|la calma|más abajo",
      "La emoción más visible del TLP suele ser la ___.|ira|culpa|vergüenza",
      "La inestabilidad afectiva del TLP responde sobre todo a lo que ocurre en ___.|las relaciones|las estaciones|los ritmos de sueño",
      "En personas ya remitidas, la inestabilidad de la ___ era menor que en la fase aguda.|autoestima|atención|ira"
    ],
    tf: [
      "Los tres sucesos estudiados por Stiglmayr et al. explicaban todos los estados de tensión aversiva.|F|Explicaban el 39 % de los sucesos que habían aparecido antes de esos estados.",
      "La inestabilidad afectiva aparece también en otros trastornos.|V",
      "Remitir del TLP implica dejar de tener emociones intensas.|F|En Santangelo et al. la inestabilidad afectiva era similar en personas remitidas. Se puede mejorar mucho y seguir teniéndolas.",
      "En el TLP, la ira suele ir seguida de culpa y de vergüenza.|V"
    ],
    q: [
      "Andrés, de 44 años, recibe una queja por la mañana y le da vueltas todo el día. A las seis grita a su hija por un cambio de planes. ¿Qué rasgo explica mejor que ya estuviera en un 8 de tensión?|El retorno lento a la calma|La baja sensibilidad emocional|La falta de reactividad al entorno|La tensión de la mañana no había bajado, y el siguiente contratiempo empezó desde más arriba.",
      "¿Qué ritmo de los cambios de ánimo encaja con la inestabilidad afectiva del TLP?|Horas, en respuesta a sucesos|Semanas, sin desencadenante|Meses, con intervalos estables|Los cambios son reactivos y duran horas, rara vez más de unos días. Esto ayuda a distinguirlos de los episodios bipolares.",
      "Una mujer responde con enfado a una crítica y después falta a la cita. Su terapeuta solo aborda el enfado. ¿Qué puede quedar sin atender?|La vergüenza|La euforia|La disociación|La vergüenza puede esconderse detrás del enfado o de no acudir a la cita. Si solo se responde a la ira, queda sin atender.",
      "Según Santangelo et al. (2020), ¿qué podría ser más específico del TLP?|La inestabilidad de la autoestima|La inestabilidad del ánimo a lo largo del día|La intensidad de las emociones negativas|Era menor en personas remitidas que en fase aguda. La inestabilidad afectiva era similar en ambos grupos."
    ],
    inc: [
      "Sobre la vulnerabilidad emocional descrita por Linehan|Incluye un retorno rápido a la calma tras el suceso|Incluye una respuesta intensa que ocupa la atención|Incluye una emoción que se dispara con poco estímulo|El retorno a la calma es lento: la emoción sigue alta mucho después de que el suceso haya terminado."
    ],
    seq: [],
    cls: [] },
  { t: "Intentos de calmarse que no calman",
    tip: "Regular una emoción es influir en cuál sentimos, cuánto dura y qué hacemos con ella. En el TLP se usan menos la reevaluación, la solución de problemas y la aceptación, y más la supresión, la rumiación y la evitación (Daros y Williams, 2019). Estas últimas alivian un rato y mantienen el problema. Con la tensión muy alta, primero se nombra y se reconoce la emoción, y razonar viene después.",
    v: [
      "Regulación emocional=Influir en qué emoción sentimos, cuánto dura y qué hacemos con ella",
      "Reevaluación=Buscar otra explicación de lo ocurrido, como «quizá no me ha visto»",
      "Aceptación=Permitir la emoción: «Estoy triste, y puedo estarlo un rato»",
      "Supresión=Ocultar la emoción a los demás, que no pueden responder a lo que no ven",
      "Rumiación=Dar vueltas a un malestar sin avanzar hacia una solución",
      "Evitación=Calma enseguida y deja el asunto pendiente, que mañana dará más miedo",
      "Daros y Williams (2019)=Reunieron 93 estudios sobre estrategias de regulación emocional",
      "Ebner-Priemer et al. (2007)=Registro de 24 horas con diario electrónico en 50 mujeres con TLP y 50 controles"
    ],
    g: [
      "En el grupo con TLP, el ___ de los descensos desde un ánimo muy bueno acabó en ánimo negativo.|48 %|39 %|9 %",
      "Repasar una discusión toda la noche es un ejemplo de ___.|rumiación|supresión|reevaluación",
      "No abrir un mensaje por miedo a lo que diga es una forma de ___.|evitación|aceptación|rumiación",
      "Los síntomas de TLP se asocian a un uso ___ de la solución de problemas.|menor|mayor|igual",
      "Poner buena cara y tragar es un ejemplo de ___.|supresión|aceptación|evitación"
    ],
    tf: [
      "El 48 % del estudio de Ebner-Priemer et al. indica la proporción de personas con TLP que tuvo un mal día.|F|Se refiere a los descensos desde un ánimo muy bueno, no a las personas ni al tiempo que pasan mal.",
      "Frente a otros trastornos mentales, los síntomas de TLP se asocian a más rumiación y evitación.|V",
      "Daros y Williams (2019) demostraron que la rumiación causa el TLP.|F|Es una asociación: no dice qué fue primero.",
      "Decir «cálmate» suele ayudar poco, porque la persona ya lo está intentando.|V"
    ],
    q: [
      "Lucía, de 16 años, suspende un examen. En casa dice que le da igual, repasa cada pregunta hasta las tres y al día siguiente falta a clase. ¿Qué estrategias ha usado, por este orden?|Supresión, rumiación, evitación|Evitación, supresión, rumiación|Aceptación, reevaluación, supresión|Oculta lo que siente, le da vueltas sin avanzar y elude la situación. Las tres alivian un rato y dejan el problema pendiente.",
      "Un padre ve a su hijo con una tensión muy alta. ¿Qué conviene hacer antes de hablar del problema?|Nombrar la emoción y reconocerla|Pedirle que razone con frialdad|Proponerle varias soluciones rápidas|Primero se nombra, se reconoce que tiene sentido y se baja la tensión del cuerpo. Con mucha tensión, razonar cuesta a cualquiera.",
      "¿Qué límite tiene el estudio de Ebner-Priemer et al. (2007)?|Solo participaron mujeres durante un día|Carecía de un grupo de comparación|Preguntaba por el ánimo de años atrás|Fueron 24 horas y solo mujeres. Sí hubo grupo de control, y el diario electrónico registraba el estado del momento.",
      "¿Por qué la evitación mantiene el problema?|Calma pronto y deja el asunto pendiente|Impide a los demás ver lo que se siente|Mantiene viva la herida al darle vueltas|Alivia enseguida, pero mañana el asunto dará más miedo. Ocultar lo que se siente es suprimir, y dar vueltas, rumiar."
    ],
    inc: [
      "Sobre las estrategias de regulación en el TLP|La supresión se usa menos que en otras personas|La aceptación se usa menos que en otras personas|La evitación funciona un rato y deja el asunto pendiente|La supresión se usa más, igual que la rumiación y la evitación."
    ],
    seq: [
      "Qué ayuda más que decir «cálmate»|Nombrar la emoción>Reconocer que tiene sentido>Bajar la tensión del cuerpo>Pensar en el problema"
    ],
    cls: [
      "Estrategias asociadas a los síntomas de TLP|Uso menor: reevaluar; resolver problemas; aceptar|Uso mayor: suprimir; rumiar; evitar"
    ] },
  { t: "Actuar antes de pensar",
    tip: "La impulsividad del TLP casi siempre tiene un contexto emocional: la urgencia es la tendencia a actuar deprisa bajo una emoción intensa. El acto se repite porque quita algo desagradable, es decir, por refuerzo negativo, que no debe confundirse con el castigo. El coste llega tarde y aumenta la vulnerabilidad. Cada eslabón de la cadena ofrece una salida.",
    v: [
      "Urgencia=Tendencia a actuar deprisa bajo una emoción intensa",
      "Refuerzo negativo=Una conducta se repite porque elimina o reduce algo desagradable",
      "Castigo=Consecuencia que reduce la conducta",
      "Desencadenante=Suceso que despierta la emoción intensa y pone en marcha la cadena",
      "Alivio breve=Eslabón que mantiene la cadena del acto impulsivo",
      "Coste posterior=Deuda, discusión o culpa que llega tarde y aumenta la vulnerabilidad",
      "Ganar tiempo=Salida en la urgencia que no elimina el impulso, pero abre una opción",
      "Barreras decididas en calma=Salida en el acto, como no llevar encima la tarjeta"
    ],
    g: [
      "La pieza que mantiene la cadena impulsiva es el ___.|alivio|coste|suceso",
      "El castigo ___ la conducta, a diferencia del refuerzo negativo.|reduce|mantiene|aumenta",
      "En el momento de la urgencia, lo ___ pesa más que lo que vendrá.|inmediato|razonable|habitual",
      "Aplazar diez minutos una compra impulsiva es una salida en el eslabón de la ___.|urgencia|emoción|revisión",
      "La impulsividad no es exclusiva del TLP y aparece también, por ejemplo, en el ___.|TDAH|duelo|insomnio"
    ],
    tf: [
      "El refuerzo negativo disminuye la probabilidad de que un acto se repita.|F|La aumenta, porque el acto quita algo desagradable. Lo que reduce la conducta es el castigo.",
      "Saber que una conducta le hace daño basta para que la persona deje de repetirla.|F|Saberlo no basta: en la urgencia, el alivio inmediato pesa más que un coste que llega tarde.",
      "Un sermón después de un acto impulsivo puede añadir vergüenza, que es otro desencadenante.|V",
      "La autolesión se entiende en parte con el esquema del alivio, pero tiene funciones propias y exige valorar el riesgo.|V"
    ],
    q: [
      "Ramón, de 29 años, espera noticias de su novio, compra un viaje que no puede pagar y durante un rato se siente mejor. ¿Qué explica que tienda a repetirlo?|El refuerzo negativo|El castigo negativo|La falta de información|La compra elimina por un rato un estado desagradable, y eso hace más probable que se repita.",
      "Para prevenir compras impulsivas, una mujer decide en un día tranquilo quitar la tarjeta guardada en el móvil. ¿En qué eslabón actúa la medida?|En el acto|En la emoción|En el desencadenante|Es una barrera decidida en calma, que dificulta el acto. No modifica la emoción ni el suceso que la despierta.",
      "¿Qué dato apunta a que un acto espontáneo forma parte del problema?|Su repetición, el daño y el malestar|Su rareza, la sorpresa y el coste|Su rapidez, la novedad y el placer|No todo acto espontáneo es un síntoma. Importan la repetición, el daño y su relación con el malestar.",
      "Una familia dice: «Sabe que le hace daño y lo repite». ¿Qué explicación es la más ajustada?|El alivio llega antes que el coste|La persona no entiende el coste|El coste actúa como un premio|El alivio es inmediato, y el coste aparece horas o días después. En la urgencia, lo inmediato pesa más."
    ],
    inc: [
      "Sobre la cadena del acto impulsivo|El coste posterior reduce la vulnerabilidad de la persona|Cuidar el sueño y la comida es una salida previa al suceso|Nombrar y puntuar la emoción es una de sus salidas posibles|El coste deja a la persona más vulnerable para la próxima vez."
    ],
    seq: [
      "Cadena del acto impulsivo|Desencadenante>Emoción intensa>Urgencia>Acto>Alivio breve>Coste que aumenta la vulnerabilidad"
    ],
    cls: [
      "¿En qué punto de la cadena actúa?|Antes del desencadenante: cuidar el sueño; cuidar la comida|En la emoción: ponerle nombre; puntuarla|Después del acto: revisar lo ocurrido con curiosidad; evitar el sermón"
    ] },
  { t: "Cuando la realidad se aleja",
    tip: "El noveno criterio recoge síntomas disociativos graves o ideas paranoides transitorias relacionadas con el estrés. La disociación aparece en unos dos tercios de las personas con TLP y no es universal. Oír voces no implica esquizofrenia ni es algo fingido. Si la experiencia dura o no guarda relación con el estrés, hay que ampliar la evaluación.",
    v: [
      "Disociación=Desconexión entre conciencia, memoria, cuerpo o percepción",
      "Despersonalización=Sentirse como si uno se viera desde fuera",
      "Desrealización=Sentir el entorno como irreal o de decorado",
      "Laguna de memoria=Hueco en el recuerdo de un rato",
      "Ideas paranoides=Sospechas intensas que surgen en un momento de tensión",
      "Dos tercios=Proporción aproximada de personas con TLP que presenta disociación",
      "Volver al presente=Primer paso al acompañar a alguien que se disocia",
      "Menor percepción del dolor=Fenómeno corporal frecuente en el TLP, aun distinguiendo bien su intensidad"
    ],
    g: [
      "«Lo de alrededor parecía un decorado» describe una ___.|desrealización|despersonalización|idea paranoide",
      "Según el noveno criterio, las ideas paranoides son ___.|transitorias|permanentes|delirantes",
      "En un seguimiento de 24 años, la disociación ___ de forma notable.|disminuyó|aumentó|reapareció",
      "La disociación aparece en unos ___ de las personas con TLP.|dos tercios|dos quintos|nueve décimos",
      "Cuando alguien se disocia, no conviene tocarle sin su ___.|permiso|familia|diagnóstico"
    ],
    tf: [
      "Que una persona con TLP oiga voces indica que tiene además una esquizofrenia.|F|No la implica. Se pregunta con calma cuándo ocurre, qué dicen las voces y cómo le afectan.",
      "Todas las personas con TLP presentan disociación.|F|Aparece en unos dos tercios, así que no es universal.",
      "En 326 pacientes ambulatorios con TLP, las alucinaciones y los delirios eran a menudo intermitentes o persistentes.|V",
      "Muchas personas con TLP perciben menos el dolor, aunque distinguen bien su intensidad.|V"
    ],
    q: [
      "Pilar, de 67 años, se queda callada y con la mirada fija al contar que su hijo se muda. ¿Qué debe hacer primero la enfermera?|Ayudarla a volver al presente|Profundizar en lo que recuerda|Dejarla sola hasta que se recupere|Se habla despacio, se dice su nombre y dónde está, y se le invita a describir lo que ve. No es momento de ahondar en el dolor.",
      "Un hombre con TLP cree que lo vigilan desde hace meses, también cuando está tranquilo, y su convicción no cede. ¿Qué procede?|Ampliar la evaluación|Atribuirlo al noveno criterio|Esperar a que baje el estrés|La experiencia es continua y sin relación con el estrés. El noveno criterio habla de ideas transitorias ligadas a él.",
      "«A veces es como si me viera desde fuera de mi cuerpo». ¿Qué experiencia describe la persona?|Despersonalización|Desrealización|Laguna de memoria|En la despersonalización uno se siente ajeno a sí mismo. En la desrealización, lo irreal es el entorno.",
      "Una persona con TLP cuenta que oye voces cuando está muy tensa. ¿Qué respuesta profesional es la adecuada?|Preguntar cuándo ocurre y cómo le afecta|Diagnosticar una esquizofrenia de entrada|Tratarlo como una exageración pasajera|Oír voces no implica esquizofrenia ni debe despacharse como fingido. Se pregunta con calma y con interés."
    ],
    inc: [
      "Sobre el noveno criterio del DSM-5-TR|Exige que haya a la vez disociación e ideas paranoides|Vincula las ideas paranoides con momentos de estrés|Habla de síntomas disociativos que han de ser graves|Basta una de las dos: ideas paranoides transitorias ligadas al estrés o síntomas disociativos graves."
    ],
    seq: [],
    cls: [
      "¿Qué experiencia describe?|Despersonalización: verse desde fuera; sentirse ajeno a uno mismo|Desrealización: entorno irreal; todo parece un decorado|Idea paranoide: «van contra mí»; «se han puesto de acuerdo»"
    ] }
] },
{ n: 4, t: "Identidad, vacío y relaciones", cap: 2, pir: "baja", mods: [
  { t: "No saber quién soy",
    tip: "En la alteración de la identidad del TLP cambian de golpe metas, valores e imagen de uno mismo, y falla la continuidad. La difusión de identidad de Kernberg es propia de la organización límite, más amplia que el TLP. La exploración adolescente, la diversidad sexual y de género y los cambios vitales no son síntomas.",
    v: [
      "Identidad=Sensación de ser la misma persona a lo largo del tiempo y en situaciones distintas",
      "Alteración de la identidad=Cambios bruscos y persistentes de metas, valores e imagen de uno mismo",
      "Difusión de identidad=Falta de una imagen integrada de sí y de los demás, según Kernberg",
      "Exploración adolescente=Probar estilos, grupos y creencias, algo propio de la edad",
      "Diversidad sexual y de género=No es un síntoma de TLP, y tampoco lo es tomarse tiempo para contarla",
      "Cambios vitales=Migración, separación o jubilación, que llevan a preguntarse quién es uno",
      "Preguntas concretas=Ayudan más que «¿quién es usted?», que puede bloquear a cualquiera",
      "Cualidades propias=Sensibilidad, humor o capacidad de cuidar, sobre las que se puede construir"
    ],
    g: [
      "La difusión de identidad es un concepto de ___.|Kernberg|Linehan|Gunderson",
      "Una identidad sana cambia con los años, pero conserva cierta ___.|continuidad|rigidez|perfección",
      "En la adolescencia preocupa un patrón ___, con sufrimiento y otros criterios.|persistente|novedoso|visible",
      "Al nombrar las cualidades de una persona conviene dar ___, porque el halago genérico suena vacío.|ejemplos reales|muchos elogios|consejos breves",
      "Es difícil elegir unos estudios o decir que no cuando no se sabe qué se ___.|quiere|teme|finge"
    ],
    tf: [
      "La difusión de identidad equivale al diagnóstico de TLP.|F|Define la organización límite de Kernberg, más amplia que el TLP y común a varios trastornos.",
      "Adoptar los gustos de quien se tiene al lado y sentirse perdido cuando falta puede reflejar una identidad inestable.|V",
      "Cambiar de estilo y de grupo durante un curso indica una alteración de la identidad en un adolescente.|F|Explorar es propio de la edad. Preocupa un patrón persistente, con sufrimiento y otros criterios.",
      "La sensibilidad o el humor de una persona con TLP son rasgos suyos, no una cara amable del trastorno.|V"
    ],
    q: [
      "Alba, mujer trans de 20 años, tiene clara su identidad de género desde hace años. Cada mes cambia lo que piensa de su valía, sus planes y sus opiniones. ¿En qué debe centrarse el trabajo sobre la identidad?|En los cambios de valía, planes y opiniones|En los motivos de su identidad de género|En ambos, porque forman un mismo síntoma|La identidad de género no es un síntoma. La inestabilidad está en la imagen de sí misma, los planes y las opiniones.",
      "¿Qué pregunta ayuda más a explorar la identidad en consulta?|«¿Qué cosas suyas se mantienen con el tiempo?»|«¿Quién es usted en realidad y desde cuándo?»|«¿Por qué cambia usted tanto de opinión?»|Las preguntas concretas sobre lo que permanece son más fáciles de responder que un «¿quién es usted?».",
      "Tras jubilarse, un hombre de 65 años sin otros problemas se pregunta quién es ahora. ¿Cómo se interpreta?|Como una respuesta a un cambio vital|Como una difusión de la identidad|Como un criterio cumplido de TLP|Una jubilación, una migración o una separación obligan a cualquiera a preguntarse quién es.",
      "Una mujer con TLP ha dejado varios estudios. ¿Qué lectura es la más ajustada?|Puede ser un intento de encontrar un sitio|Es una prueba de su falta de voluntad|Es un capricho que conviene no comentar|Algunas decisiones que parecen caprichos son intentos de encontrar un sitio cuando no se sabe qué se quiere."
    ],
    inc: [
      "Sobre la identidad en el TLP|Tomarse tiempo para entender la propia orientación es un síntoma|La opinión sobre la propia valía puede cambiar de una semana a otra|Conviene buscar en la persona lo que hay y no solo lo que falta|Ni la orientación sexual ni tomarse tiempo para entenderla o contarla son síntomas de TLP."
    ],
    seq: [],
    cls: [
      "¿Apunta a una alteración de la identidad?|Sí apunta a ella: valores que cambian de golpe una y otra vez; no saber qué se quiere sin la otra persona|No es un síntoma: ser trans; probar estilos a los 15 años; replantearse la vida tras migrar"
    ] },
  { t: "El vacío y la soledad",
    tip: "El vacío crónico es una sensación persistente de hueco, distinta de la tristeza, el aburrimiento y la soledad. Es un malestar silencioso: las conductas impulsivas se resuelven antes, y el vacío y la soledad tardan más (Zanarini et al., 2007). Por eso contar solo las crisis engaña. Conviene preguntar por él de forma directa y no llenarlo con consejos rápidos.",
    v: [
      "Vacío crónico=Sensación persistente de hueco o falta de contenido, que vuelve aun acompañado",
      "Tristeza=Dolor por una pérdida o un fracaso concretos",
      "Aburrimiento=Falta de estímulo o de interés que se alivia con una actividad atractiva",
      "Soledad=Malestar por sentir que faltan vínculos, aunque la agenda esté llena",
      "Aislamiento=Falta de contacto con otros, que no equivale a sentirse solo",
      "Zanarini et al. (2007)=Observaron que la impulsividad se resolvía antes que el vacío",
      "Reinhard et al. (2022)=Revisión que asocia la soledad a la gravedad de los síntomas",
      "Actividades con sentido=Junto a vínculos y compromisos pequeños, le quitan terreno al vacío"
    ],
    g: [
      "La tristeza se distingue del vacío porque suele responder a una ___ concreta.|pérdida|tarea|persona",
      "Según Zanarini et al. (2007), se resuelven antes las conductas ___.|impulsivas|solitarias|dependientes",
      "Quien se siente solo está ___ atento al rechazo.|más|menos|igual de",
      "Para el vacío, un consejo rápido como «búscate una afición» suele ser ___.|poco útil|muy eficaz|suficiente",
      "Conviene construir vínculos que no dependan de ___.|una sola persona|varias personas|gente cercana"
    ],
    tf: [
      "Cuando desaparecen las crisis, puede darse por resuelto el vacío.|F|El vacío y la soledad suelen tardar más en mejorar que las conductas impulsivas.",
      "Una persona puede tener la agenda llena y sentirse sola.|V",
      "El vacío crónico es la forma que toma la tristeza en el TLP.|F|Se solapan, pero en la tristeza hay dolor por una pérdida concreta. En el vacío predomina la falta de sentido o conexión.",
      "Conviene preguntar por el vacío de forma directa, porque pocas personas lo mencionan.|V"
    ],
    q: [
      "Anselmo, de 58 años, lleva más de un año sin crisis. Dice que los domingos son «como si no hubiera nadie en casa, y me incluyo a mí». ¿Qué conviene hacer?|Mantener el seguimiento y trabajar el vacío|Espaciar las citas, porque ya se ha recuperado|Reiniciar el tratamiento, porque ha recaído|No está peor: ha mejorado en lo visible y ahora se nota el vacío, que suele tardar más en ceder.",
      "Una joven se siente hueca incluso rodeada de amigos a los que quiere, y no ha perdido nada reciente. ¿Qué estado encaja mejor?|Vacío|Tristeza|Aburrimiento|El vacío vuelve aun estando acompañado. La tristeza se liga a una pérdida, y el aburrimiento, a la falta de estímulo.",
      "¿Por qué el vacío puede pasar desapercibido para un servicio?|No provoca visitas a urgencias|Desaparece antes que las crisis|Solo aparece en personas mayores|Es un malestar silencioso. Si solo se cuentan crisis, parecerá que todo va bien cuando queda mucho por hacer.",
      "¿Cómo se mantiene el círculo de la soledad?|Esperar rechazo reduce los acercamientos|Tener compañía aumenta el aislamiento|Pedir ayuda provoca siempre el rechazo|Quien espera rechazo se acerca con recelo o no se acerca, y tiene menos ocasiones de comprobar que lo quieren bien."
    ],
    inc: [
      "Sobre el vacío y la soledad|El vacío suele resolverse antes que la autolesión|El vacío puede llevar a comprar o a comer en exceso|La soledad se asocia a la gravedad de los síntomas|Es al revés: las conductas impulsivas, incluida la autolesión, se resuelven antes que el vacío."
    ],
    seq: [],
    cls: [
      "¿Qué estado predomina?|Vacío: falta de sentido; vuelve aun acompañado|Tristeza: dolor por una pérdida; alivia el consuelo|Soledad: falta de vínculo; alivia sentirse visto por alguien"
    ] },
  { t: "El miedo a que se vayan",
    tip: "El DSM-5-TR habla de esfuerzos por evitar un desamparo real o imaginado, e imaginado no significa fingido. En el ciclo del miedo al abandono, una señal ambigua se lee como rechazo y la reacción puede alejar a la otra persona. El TLP se asocia a un apego inseguro, que no equivale a un TLP ni es exclusivo de él. El ciclo se puede cortar en cualquier punto y desde los dos lados.",
    v: [
      "Miedo al abandono=Temor intenso a una pérdida real o imaginada del vínculo",
      "Desamparo imaginado=Pérdida que puede no estar ocurriendo, aunque el pánico sí sea auténtico",
      "Idealización=Ver a alguien como perfecto: «la única que me entiende»",
      "Devaluación=Ver a la misma persona como despreciable: «una egoísta como todos»",
      "Apego inseguro=Dificultad para confiar en que el otro estará disponible, sin ser un diagnóstico",
      "Agrawal et al. (2004)=Revisión de 13 estudios sobre apego y TLP",
      "Señal ambigua=Demora o tono seco que puede leerse como rechazo e iniciar el ciclo",
      "Información concreta=Lo que calma más que una gran promesa: «Te escribo a las diez»"
    ],
    g: [
      "El DSM-5-TR habla de esfuerzos por evitar un desamparo real o ___.|imaginado|fingido|futuro",
      "En los 13 estudios de Agrawal et al., el TLP se asociaba a un apego ___.|inseguro|seguro|variable",
      "El ciclo del miedo al abandono empieza con una señal ___ que se lee como rechazo.|ambigua|hostil|repetida",
      "Ante el miedo de la otra persona, lo ___ calma más que las grandes promesas.|previsible|emotivo|inesperado",
      "Los estilos de apego más asociados al TLP son el no resuelto, el preocupado y el ___.|temeroso|seguro|ambivalente"
    ],
    tf: [
      "Que el desamparo sea «imaginado» significa que la persona finge su malestar.|F|El abandono puede no estar ocurriendo, pero el pánico es real.",
      "Un apego inseguro es frecuente en personas sin ningún trastorno.|V",
      "En el ciclo del miedo al abandono, el rechazo que percibe la persona nunca es real.|F|A veces el rechazo es real y la persona lo ha leído bien.",
      "En la idealización y la devaluación, cada versión de la otra persona se siente verdadera en su momento.|V"
    ],
    q: [
      "Marta vuelve cansada de un viaje y apenas habla. Sonia piensa «ya no me quiere», le escribe once mensajes y le pide que se vaya. ¿Qué intervención de Sonia cortaría antes el ciclo?|Preguntar si está cansada o le pasa algo|Esperar en silencio a que Marta lo adivine|Exigirle una promesa de que no se irá|Preguntar por la señal ambigua permite comprobar la lectura antes de que la reacción aleje a la otra persona.",
      "¿Qué frase abre mejor una conversación cuando aparece el miedo?|«Me he asustado al no saber de ti»|«Nunca me avisas porque no te importo»|«Si me quisieras, habrías contestado»|Nombrar el miedo antes de actuar abre la conversación. Los reproches y las acusaciones la cierran.",
      "Una terapeuta se irá de vacaciones y atiende a un hombre con TLP. ¿Qué conviene hacer?|Avisar con tiempo y hablar de lo que significa|Avisar el último día para no preocuparle|Evitar el tema y explicarlo a la vuelta|El profesional avisa con antelación de vacaciones, cambios y finales, y pregunta qué han significado.",
      "¿Qué puede concluirse de la revisión de Agrawal et al. (2004)?|El apego inseguro se asocia al TLP|El apego inseguro basta para tener un TLP|El apego inseguro es exclusivo del TLP|Es una asociación hallada en los 13 estudios. Un apego inseguro no equivale a un TLP ni es exclusivo de él."
    ],
    inc: [
      "Sobre el ciclo del miedo al abandono|Solo puede cortarlo la persona que siente el miedo|La reacción puede acabar alejando a la otra persona|Quien reclama busca una señal de que el vínculo sigue|Puede cortarse desde los dos lados y en cualquier punto, también con ayuda del profesional."
    ],
    seq: [
      "Ciclo del miedo al abandono|Aparece una señal ambigua>Se lee como rechazo>Surge una emoción intensa>La reacción aleja a la otra persona>El miedo se confirma"
    ],
    cls: [
      "¿Abre o cierra la conversación?|Abre: «Me he asustado al no saber de ti»; «¿Estás cansada o te pasa algo conmigo?»; «Necesito media hora y vuelvo»|Cierra: «Eres un mentiroso»; marcharse sin decir cuándo se vuelve"
    ] },
  { t: "Leer la mente de los demás",
    tip: "No hay un déficit general claro para reconocer emociones en el TLP: los resultados son mixtos. Lo mejor apoyado es un sesgo negativo ante caras neutras o ambiguas. La capacidad de entender la conducta por los estados mentales, o mentalización, depende del contexto y puede perderse en una discusión. Para acompañar una lectura dolorosa se empieza por reconocer la emoción.",
    v: [
      "Sesgo negativo=Tendencia a leer como hostiles las señales neutras o ambiguas",
      "Mentalización=Entender la conducta por los estados mentales que hay detrás",
      "King-Casas et al. (2008)=Estudiaron la confianza con un juego económico por rondas",
      "Ínsula anterior=Región que en el TLP no respondía a las ofertas bajas recibidas en el juego",
      "Mitchell et al. (2014)=Metaanálisis sin déficit significativo para las emociones negativas",
      "Domes et al. (2009)=Revisión que describe dificultades sutiles para reconocer emociones",
      "Separar visto y deducido=Preguntar «¿qué ha pasado exactamente?» ante una lectura dolorosa",
      "Recuperar la duda=Pasar de una certeza a varias hipótesis y luego comprobarlas"
    ],
    g: [
      "En el TLP, las caras ___ tienden a verse como hostiles o de rechazo.|neutras|alegres|conocidas",
      "En el juego de King-Casas et al., la cooperación se ___ con más facilidad con participantes con TLP.|rompía|reparaba|mantenía",
      "Los resultados sobre el reconocimiento de emociones en el TLP son ___.|mixtos|concluyentes|inexistentes",
      "La mentalización puede ser buena en calma y perderse en una ___ con alguien importante.|discusión|celebración|comida",
      "Al acompañar una lectura dolorosa, el primer paso es ___ la emoción.|reconocer|corregir|discutir"
    ],
    tf: [
      "Está demostrado que las personas con TLP tienen un déficit general para reconocer las emociones ajenas.|F|Los resultados son mixtos. Lo mejor apoyado es el sesgo negativo ante lo neutro o ambiguo.",
      "En el juego de confianza, la ínsula anterior de los participantes con TLP respondía a lo que ellos devolvían.|V",
      "El objetivo de buscar otras explicaciones es que la persona piense en positivo.|F|Se trata de recuperar la duda: pasar de una certeza a varias hipótesis y comprobarlas.",
      "Corregir de entrada una lectura dolorosa puede vivirse como otro rechazo.|V"
    ],
    q: [
      "Sergio, de 35 años, calla al ver que la terapeuta mira el reloj y dice: «Está deseando que me vaya». ¿Qué respuesta es la más adecuada?|«Lo he mirado, y entiendo que haya parecido eso»|«Eso no es así, no debería pensar esas cosas de mí»|«No he mirado el reloj, se lo ha imaginado usted»|Reconoce el hecho y la emoción sin defenderse ni negarlo con prisa. Después puede ofrecer otra explicación.",
      "Una amiga no saluda a Clara por la calle, y Clara está segura de que la odia. Ya se ha reconocido su emoción. ¿Qué viene a continuación?|Separar lo visto de lo deducido|Preguntar directamente a la amiga|Asegurarle que no pasa nada|Primero se reconoce la emoción y luego se separa el hecho de la deducción. Comprobarlo con la otra persona es el último paso.",
      "En un juego de confianza, la ínsula anterior de los participantes con TLP no respondía a las ofertas bajas que recibían. ¿Qué interpretación se propuso?|Esas ofertas no les extrañaban|Esas ofertas les causaban alegría|Esas ofertas no se entendían|Una interpretación es que no esperaban otra cosa. Es un juego de laboratorio y no dice nada de una persona concreta.",
      "¿Dónde se nota más la dificultad para leer a los demás en el TLP?|Donde falta información|Donde la emoción es clara|Donde la cara es alegre|Ante lo ambiguo, la persona completa el hueco con lo que teme. Para emociones negativas no se halló un déficit significativo."
    ],
    inc: [
      "Sobre la lectura de los demás en el TLP|El juego de confianza prueba que la persona no sabe confiar|El sesgo negativo aparece sobre todo ante señales ambiguas|Muchos autores creen que depende de la activación emocional|Es un juego de laboratorio y no permite afirmar eso de una persona concreta."
    ],
    seq: [
      "Cómo acompañar una lectura dolorosa|Reconocer la emoción>Separar lo visto de lo deducido>Buscar juntos otras dos explicaciones>Comprobar con la otra persona, si se puede"
    ],
    cls: [] }
] }
);

// SAIMAP Psicología · Trastorno límite de la personalidad · Unidades 05–08
window.COURSE.units.push(
{ n: 5, t: "Emoción y mentalización: dos modelos", cap: 3, pir: "media", mods: [
  { t: "La teoría biosocial de Linehan",
    tip: "Para Linehan (1993), el TLP es sobre todo un problema de desregulación emocional generalizada. Nace de la transacción, repetida durante años, entre una vulnerabilidad emocional y un ambiente invalidante: no es una suma, sino una influencia en los dos sentidos. Crowell, Beauchaine y Linehan (2009) le añadieron una mirada evolutiva. Que la terapia inspirada en ella funcione no prueba que su explicación del origen sea exacta.",
    v: [
      "Teoría biosocial=Modelo de Linehan (1993) en el que se apoya la terapia dialéctica conductual",
      "Vulnerabilidad emocional=Disposición de partida con alta sensibilidad, alta reactividad y calma lenta",
      "Ambiente invalidante=Entorno que trata a menudo la experiencia interna como falsa o exagerada",
      "Transacción=Influencia repetida en los dos sentidos entre la persona y su entorno",
      "Alta sensibilidad=Reaccionar ante estímulos pequeños",
      "Alta reactividad=Responder con mucha intensidad emocional",
      "Dialéctica=Equilibrio entre aceptar a la persona y ayudarla a cambiar",
      "Crowell et al. (2009)=Actualización evolutiva del modelo, que sitúa primero la impulsividad"
    ],
    g: [
      "Según Linehan, el TLP es sobre todo un problema de desregulación ___ generalizada.|emocional|cognitiva|conductual",
      "El tercer rasgo de la vulnerabilidad emocional es el retorno ___ a la calma.|lento|brusco|rápido",
      "En la propuesta de Crowell et al. (2009), la vulnerabilidad temprana se expresa primero como ___.|impulsividad|disociación|sensación de vacío",
      "La relación entre vulnerabilidad y ambiente se describe como una ___.|transacción|suma|sustitución",
      "Para demostrar la transacción completa haría falta ___ a las personas durante años.|seguir|tratar|separar"
    ],
    tf: [
      "La vulnerabilidad emocional es ya una forma leve de TLP.|F|Es una disposición, no una enfermedad. Muchas personas sensibles nunca desarrollan un TLP.",
      "En la teoría biosocial, un niño que se altera mucho también influye en cómo responden sus cuidadores.|V",
      "La eficacia de la terapia dialéctica conductual demuestra que la teoría biosocial acierta sobre el origen del TLP.|F|Que una terapia inspirada en una teoría funcione no prueba que su explicación causal sea exacta.",
      "El modelo entiende muchas conductas impulsivas como intentos de aliviar un malestar insoportable, sin aprobarlas.|V"
    ],
    q: [
      "Tomás, de 41 años, dice: «Soy así de bruto, no hay más». ¿Qué respuesta aplica mejor la teoría biosocial?|Separar con él lo que traía y lo que aprendió en su casa|Explicarle que su carácter se debe solo a la forma en que le criaron|Explicarle que su carácter es heredado y que conviene aceptarlo así|El modelo cruza disposición y ambiente. Atribuirlo todo a uno de los dos es la trampa típica.",
      "¿Qué tres rasgos forman la vulnerabilidad emocional?|Alta sensibilidad, alta reactividad y retorno lento a la calma|Alta impulsividad, baja empatía y retorno rápido a la calma|Baja sensibilidad, alta reactividad y dificultad para calmarse|Se reacciona a estímulos pequeños, con una respuesta intensa y con una vuelta lenta a la calma.",
      "¿Qué problema tiene pedir solo cambio, según la dialéctica de Linehan?|La persona vuelve a oír que lo que siente está mal|La persona deja de necesitar que se valide su emoción|La persona pierde la motivación al sentirse aceptada|Si solo se acepta, en cambio, el sufrimiento sigue igual. Hacen falta las dos cosas a la vez.",
      "¿Cómo explica este modelo la inestabilidad de la identidad?|Cuesta saber quién se es sin confiar en lo que se siente|Las imágenes buenas y malas se mantienen separadas|Los esquemas tempranos se activan todos a la vez|El modelo la ordena alrededor de la emoción. La separación de imágenes es la escisión de Kernberg."
    ],
    inc: [
      "Sobre la teoría biosocial|El ambiente invalidante basta por sí solo para causar un TLP|La vulnerabilidad y el entorno se influyen durante años|La actualización de 2009 describe una vía de riesgo, no un guion|Ningún componente basta solo: el TLP surge de la transacción entre vulnerabilidad y ambiente."
    ],
    seq: [
      "La transacción biosocial en una familia|El niño se altera mucho>Los adultos se agotan>Los adultos responden peor>El niño, peor entendido, se altera más"
    ],
    cls: [
      "Componentes de la teoría biosocial|Vulnerabilidad emocional: reaccionar a estímulos pequeños; respuesta muy intensa; retorno lento a la calma|Ambiente invalidante: tratar lo sentido como falso; ver la emoción como exagerada; considerar inaceptable la experiencia"
    ] },
  { t: "Qué es invalidar",
    tip: "Invalidar es transmitir a alguien que lo que siente, piensa o necesita no es correcto, no importa o no existe. En la teoría biosocial pesa el patrón, no el episodio aislado. Puede ocurrir sin mala intención y también fuera de la familia. Validar no es dar la razón: se reconoce la emoción y se mantiene el límite.",
    v: [
      "Invalidar=Transmitir que lo que alguien siente, piensa o necesita no es correcto o no importa",
      "Validar=Reconocer la emoción del otro sin que eso suponga darle la razón",
      "Autoinvalidación=Reñirse por sentir y fijarse metas emocionales imposibles",
      "Refuerzo intermitente=Atender la escalada solo a veces, lo que la hace muy resistente",
      "Simplificar la solución=Responder al malestar con un «es cuestión de proponérselo»",
      "Trivializar=Quitar importancia a la emoción, como al decir «qué tontería»",
      "Desajuste=Falta de encaje sin mala intención, como una familia tranquila y un hijo intenso",
      "Negligencia y maltrato=Formas más extremas de invalidación, que exigen protección"
    ],
    g: [
      "En la teoría biosocial, lo que pesa de la invalidación es el ___.|patrón|episodio|motivo",
      "«No tienes miedo, tienes sueño» es un ejemplo de ___ la experiencia.|negar|castigar|reforzar",
      "Validar supone reconocer la emoción y mantener el ___.|límite|silencio|acuerdo",
      "Si la tristeza tranquila no recibe atención y los gritos sí, se refuerza la ___.|escalada|calma|confianza",
      "Con el tiempo, la persona invalidada aprende a desconfiar de su propia ___.|percepción|memoria|inteligencia"
    ],
    tf: [
      "Un ambiente puede invalidar sin mala intención, por puro desajuste.|V",
      "Validar a quien grita en una discusión equivale a aceptar su conducta.|F|Validar no es dar la razón: se reconoce el enfado y se mantiene el límite sobre los gritos.",
      "La invalidación también puede venir de la escuela, de la pareja o de la consulta.|V",
      "Quien aprende que solo la crisis recibe atención hace un cálculo consciente.|F|Es un aprendizaje por refuerzo intermitente y no implica un cálculo consciente."
    ],
    q: [
      "Aitana, de 16 años, llora al salir de clase y su madre quiere animarla. Según la teoría biosocial, ¿qué frase conviene decir primero?|«Ha tenido que ser duro. ¿Quieres contármelo?»|«Venga, que tú puedes con esto y con mucho más»|«Mañana lo verás de otra manera, ya lo comprobarás»|Primero reconocer, después animar. Las otras frases, aunque bienintencionadas, pasan por encima de lo que siente.",
      "Un joven grita en una discusión familiar. ¿Qué respuesta valida y mantiene el límite?|«Veo tu enfado y quiero oírte sin gritos»|«Tienes razón, puedes gritar si lo necesitas»|«Cuando estés tranquilo, verás que no era nada»|Se reconoce la emoción sin aceptar cualquier conducta. Dar la razón o restar importancia no es validar.",
      "¿Por qué resiste tanto la escalada que solo se atiende a veces?|Porque se aprendió con refuerzo intermitente|Porque se planificó de forma consciente|Porque se castigó desde el principio|Si pedir ayuda en voz baja no sirve y la crisis sí, se aprende que solo la crisis cuenta.",
      "Una persona tiene un diagnóstico de TLP y su familia parece correcta. ¿Qué postura pide el modelo sobre un posible maltrato?|No darlo por supuesto ni descartarlo|Darlo por probado por el diagnóstico|Descartarlo por el trato que se observa|Ni hubo maltrato porque hay un TLP, ni se descarta porque la familia parezca correcta."
    ],
    inc: [
      "Sobre la invalidación|La teoría biosocial la presenta como culpa de los padres|Suele dejar sin aprender a poner nombre a las emociones|Las familias también pueden haberla sufrido en los servicios|Es una mala lectura: la teoría describe un desajuste entre vulnerabilidad y entorno, no reparte culpas."
    ],
    seq: [],
    cls: [
      "¿Valida o invalida?|Valida: «Te has quedado esperando y duele»; «Se te nota cansada»; «Veo que estás muy enfadado»|Invalida: «Qué tontería, ya llamará»; «Si no has hecho nada hoy»; «Es cuestión de proponérselo»"
    ] },
  { t: "Entender mentes, la propia y la ajena",
    tip: "Mentalizar es entender la conducta, propia y ajena, a partir de estados mentales. Fonagy y Bateman aplicaron el concepto al TLP: la capacidad no está ausente, sino que se pierde con el estrés y, sobre todo, cuando se activa el apego. La señal de una buena mentalización no es acertar siempre, sino conservar la duda. La confianza epistémica es la disposición a considerar fiable y relevante lo que otro nos transmite.",
    v: [
      "Mentalización=Entender la conducta propia y ajena a partir de deseos, creencias y emociones",
      "Hipermentalización=Atribuir a los demás más intenciones de las que justifican los indicios",
      "Confianza epistémica=Disposición a considerar fiable y relevante lo que otro nos transmite",
      "Opacidad de las mentes=Idea de que podemos hacer conjeturas, pero no leer el pensamiento",
      "Fonagy y Bateman=Autores que aplicaron la mentalización al TLP",
      "Activación del apego=Lo que ocurre cuando está en juego una relación importante",
      "Mitchell et al. (2014)=Revisión que recoge aciertos en escenas sociales complejas de laboratorio",
      "Estados mentales=Deseos, creencias, emociones e intenciones que explican la conducta"
    ],
    g: [
      "Una buena mentalización se reconoce porque conserva la ___.|duda|certeza|distancia",
      "La hipermentalización se ha descrito sobre todo en ___ con rasgos límite.|adolescentes|jubilados|cuidadores",
      "Quien ha crecido con mensajes contradictorios tiene motivos para cerrar su confianza ___.|epistémica|terapéutica|corporal",
      "En el TLP, la mentalización cae sobre todo cuando se activa el ___.|apego|juicio|recuerdo",
      "Según el modelo, un niño aprende qué siente porque alguien se lo devuelve con respuestas ___.|ajustadas|idénticas|neutrales"
    ],
    tf: [
      "Mentalizar incluye también comprender lo que le pasa a uno mismo.|V",
      "Una persona con TLP carece de la capacidad de mentalizar en cualquier situación.|F|No está ausente: se pierde en ciertas condiciones, como el estrés o la activación del apego.",
      "La confianza epistémica se incorporó al modelo después que la mentalización.|V",
      "Si alguien mentaliza mal de adulto, puede deducirse cómo fue su infancia.|F|El papel del cuidado temprano es una hipótesis de desarrollo, no una regla que permita deducir la infancia."
    ],
    q: [
      "Rubén, de 29 años, recibe un «luego hablamos» y pasa dos horas seguro de que su novio va a dejarle. ¿Qué le interesa más a su terapeuta?|El momento en que la duda pasó a ser certeza|La intención que tenía el novio con su mensaje|El número de mensajes que Rubén escribió después|Importa más localizar cuándo se perdió la mentalización que averiguar qué pensaba el otro.",
      "«Ha puesto un punto al final del mensaje: ya no me quiere». ¿Qué ilustra?|Hipermentalización|Modo teleológico|Modo simulado|Se atribuyen más intenciones de las que justifican los indicios. Es fallar por exceso.",
      "Un paciente rechaza las propuestas de su psicóloga. ¿Qué lectura sugiere la confianza epistémica?|Quizá aún no tiene razones para fiarse|Quizá no tiene interés en mejorar|Quizá no ha entendido las propuestas|La confianza se gana cuando la persona se siente entendida como alguien concreto, no como un diagnóstico.",
      "¿Qué aporta la revisión de Mitchell et al. (2014) a este modelo?|Encaja con una capacidad conservada, sin probar cuándo falla|Demuestra que la capacidad se pierde al activarse el apego|Muestra un déficit general al atribuir estados mentales|Recoge aciertos en escenas sociales complejas, pero no pone a prueba la pérdida en ciertos momentos."
    ],
    inc: [
      "Sobre la mentalización|Mentalizar bien consiste en acertar lo que piensa el otro|Puede fallar por defecto y también por exceso|Puede conservarse con las amigas y perderse con la pareja|Las mentes son opacas: la señal de buena mentalización es conservar la duda y la curiosidad."
    ],
    seq: [],
    cls: [] },
  { t: "Tres formas de perder la perspectiva",
    tip: "Cuando la mentalización falla reaparecen los modos prementalizadores: equivalencia psíquica (lo que pienso es lo que es), modo simulado (palabras sin conexión con lo vivido) y modo teleológico (solo cuenta lo que se ve). Son estados pasajeros por los que cualquiera puede pasar, no tipos de persona. Primero se baja la activación, y la reflexión llega después.",
    v: [
      "Modos prementalizadores=Maneras tempranas de vivir la mente que reaparecen al perder la perspectiva",
      "Equivalencia psíquica=Lo pensado o sentido se vive como si fuera un hecho",
      "Modo simulado=Hablar de los sentimientos con soltura, pero sin conexión con lo vivido",
      "Modo teleológico=Solo los actos visibles prueban las intenciones y el afecto",
      "Validar y abrir posibilidades=Lo que más ayuda ante la equivalencia psíquica",
      "Volver a lo concreto=Lo que más ayuda ante el modo simulado",
      "Reconocer la necesidad=Lo que ayuda ante el modo teleológico, sin quedar atrapado en la prueba",
      "Certeza absoluta=Seguridad total sobre lo que piensa otro, una pista de que falla la mentalización"
    ],
    g: [
      "«Siento que me odia, luego me odia» corresponde a la equivalencia ___.|psíquica|teleológica|simulada",
      "«Si te importara, vendrías ahora» corresponde al modo ___.|teleológico|simulado|psíquico",
      "Ante el modo simulado conviene parar y volver a lo ___.|concreto|teórico|biográfico",
      "Los modos prementalizadores son ___ por los que cualquiera puede pasar.|estados|rasgos|diagnósticos",
      "En esos momentos, las interpretaciones ___ suelen sobrar.|complejas|breves|sencillas"
    ],
    tf: [
      "Un profesional asustado también puede caer en un modo prementalizador.|V",
      "En la equivalencia psíquica, lo más eficaz es discutir los hechos desde el principio.|F|La persona nota que se le niega algo evidente. Ayuda más validar primero la emoción y abrir después otra posibilidad.",
      "Usar un vocabulario psicológico impecable asegura que la persona está mentalizando.|F|Puede ser modo simulado: se habla con soltura, pero nada parece tocar a quien habla.",
      "Los modos prementalizadores pueden combinarse y cambiar en minutos.|V"
    ],
    q: [
      "Milagros, de 67 años, dice a su psicólogo: «Hoy no me ha sonreído. Quiere darme el alta». ¿Qué respuesta ayuda más?|Admitir que venía serio y separar lo visto de lo concluido|Asegurarle que se equivoca y que sí le ha sonreído al entrar|Interpretar que revive el rechazo de una figura de su infancia|Notó algo real. Se valida lo que vio, se ofrece otra explicación y se evitan interpretaciones complejas.",
      "Un paciente cuenta su infancia como quien cuenta una película, con términos técnicos y sin emoción aparente. ¿Qué modo sugiere?|Modo simulado|Modo teleológico|Equivalencia psíquica|Las palabras no conectan con lo vivido. El riesgo es que las sesiones parezcan profundas sin que nada cambie.",
      "¿Qué diferencia la equivalencia psíquica del modo teleológico?|En la primera manda lo sentido, y en el segundo, lo visible|En la primera manda lo visible, y en el segundo, lo sentido|En la primera falta emoción, y en el segundo, vocabulario|Es la distinción que conviene fijar para el examen: lo que se siente frente a lo que se ve.",
      "Una persona pide que le adelanten la cita como prueba de que importa, y hoy no es posible. ¿Qué respuesta encaja mejor?|«Necesitas saber que me importa. Veamos cómo pasas la tarde»|«No hace falta que te lo demuestre: ya deberías saberlo»|«Adelanto la cita ahora mismo para que veas que me importas»|En el modo teleológico se reconoce la necesidad que hay detrás sin quedar atrapado en la prueba."
    ],
    inc: [
      "Sobre los modos prementalizadores|Permiten clasificar a las personas con TLP en tres tipos|Aparecen con más facilidad en relaciones importantes|Se detectan por palabras como «siempre», «nunca» o «todos»|No son tipos de persona ni diagnósticos, sino estados pasajeros por los que cualquiera puede pasar."
    ],
    seq: [],
    cls: [
      "Modos prementalizadores|Equivalencia psíquica: «Siento que me odia, luego me odia»; no hay lugar para el «quizá»|Modo simulado: hablar sin conexión con lo vivido; sesiones que parecen profundas sin cambios|Modo teleológico: «Si te importara, vendrías ahora»; una llamada vale y unas palabras no"
    ] }
] },
{ n: 6, t: "Estructura, esquemas y sensibilidad al rechazo", cap: 3, pir: "media", mods: [
  { t: "Kernberg y la organización límite",
    tip: "Kernberg (1967) describió la organización límite de la personalidad como una estructura, no como una lista de síntomas. Comparte con la psicótica la identidad difusa y las defensas primitivas, y con la neurótica un juicio de realidad en general conservado. La trampa más habitual es equipararla con el TLP: la organización límite es un nivel de funcionamiento más amplio, que abarca varios trastornos.",
    v: [
      "Organización límite=Nivel de funcionamiento de Kernberg que abarca varios trastornos de personalidad",
      "Difusión de identidad=Imágenes parciales y contradictorias de sí y de los demás, sin integrar",
      "Juicio de realidad=Capacidad de distinguir lo interno de lo externo y lo propio de lo ajeno",
      "Defensas primitivas=Protecciones tempranas en el desarrollo que giran en torno a la escisión",
      "Represión=Defensa en la que se apoya el nivel neurótico",
      "Organización neurótica=Nivel con una idea de sí y de los demás con matices y estable en el tiempo",
      "Organización psicótica=Nivel en el que se pierde el juicio de realidad",
      "STIPO=Entrevista con la que un estudio español evaluó la organización de la personalidad"
    ],
    g: [
      "Kernberg propuso el concepto de organización límite de la personalidad en ___.|1967|1993|2008",
      "El criterio que separa la organización límite de la psicótica es el juicio de ___.|realidad|identidad|valor",
      "La organización límite comparte con la neurótica un juicio de realidad en general ___.|conservado|perdido|difuso",
      "En el estudio de Ferrer et al. (2018), la organización se relacionó sobre todo con las dificultades ___.|relacionales|cognitivas|laborales",
      "En Kernberg, «primitivas» significa que esas defensas son ___ en el desarrollo.|tempranas|tardías|anómalas"
    ],
    tf: [
      "En la organización límite, el juicio de realidad puede tener fallos pasajeros bajo estrés.|V",
      "Organización límite de la personalidad es el nombre que dio Kernberg al actual diagnóstico de TLP.|F|Es un nivel de funcionamiento más amplio que abarca varios trastornos. El TLP es un diagnóstico con criterios concretos.",
      "Las organizaciones límite y psicótica comparten la difusión de identidad.|V",
      "Las organizaciones límite y neurótica comparten el predominio de la represión.|F|La represión es propia del nivel neurótico. En el límite predominan las defensas primitivas en torno a la escisión."
    ],
    q: [
      "Joaquín, de 58 años, describe a sus parejas de forma contradictoria y cumple tres criterios de TLP. ¿Qué anotación es más correcta?|Dificultades de identidad y relación, sin diagnóstico de TLP|Diagnóstico de TLP, porque su organización es de nivel límite|Organización psicótica, porque sus relatos se contradicen|La organización límite no equivale al diagnóstico. La estructura sirve para entender, no para ampliar la etiqueta.",
      "¿Cuáles son los tres criterios con los que Kernberg compara los niveles?|Identidad, defensas y juicio de realidad|Emoción, conducta y relaciones|Apego, temperamento y defensas|La pregunta es si la identidad está integrada, qué defensas predominan y si se conserva el juicio de realidad.",
      "Alguien tiene identidad difusa, usa la escisión y distingue lo interno de lo externo. ¿Qué nivel sugiere?|Límite|Psicótico|Neurótico|El juicio de realidad conservado lo separa del nivel psicótico, y la identidad difusa, del neurótico.",
      "¿Qué cabe concluir del estudio español con 206 pacientes de Ferrer et al. (2018)?|Que diagnóstico y estructura pueden complementarse|Que la estructura causa las dificultades relacionales|Que diagnóstico y estructura son equivalentes|Es un único estudio y la relación hallada no indica qué causa qué."
    ],
    inc: [
      "Sobre la organización límite|El juicio de realidad está perdido de forma estable|La identidad muestra imágenes parciales sin integrar|Las propuestas dimensionales actuales también valoran la identidad|El juicio de realidad se conserva en general, con fallos pasajeros. Se pierde en la organización psicótica."
    ],
    seq: [],
    cls: [
      "Niveles de organización de Kernberg|Neurótica: identidad integrada; defensas basadas en la represión|Límite: identidad difusa con juicio de realidad conservado; fallos pasajeros bajo estrés|Psicótica: pérdida del juicio de realidad"
    ] },
  { t: "Escisión y otras defensas",
    tip: "La escisión mantiene separadas las imágenes buenas y malas de uno mismo o del otro, y protege lo bueno de la rabia. A su alrededor operan la idealización primitiva, la devaluación, la identificación proyectiva, la negación y la omnipotencia. Actúan en gran parte fuera de la conciencia, así que no son mentiras ni estrategias. Ayuda sostener las dos caras a la vez, no defender la contraria.",
    v: [
      "Escisión=Defensa que mantiene separado lo bueno y lo malo de uno mismo o del otro",
      "Idealización primitiva=Ver al otro como totalmente bueno",
      "Devaluación=Quitar todo valor a quien antes lo tenía",
      "Identificación proyectiva=Atribuir a otro algo propio y empujarle en la interacción a sentirlo",
      "Negación=Apartar algo sabido sin sentir su peso",
      "Omnipotencia=Sentirse por encima del daño o de la ayuda",
      "Díada=Imagen de sí e imagen del otro unidas por un afecto",
      "Inversión de papeles=Quien se sentía desatendido pasa a tratar al otro con frialdad"
    ],
    g: [
      "«Ayer estaba mal, pero eso no cuenta» es un ejemplo de ___.|negación|devaluación|omnipotencia",
      "El trabajo con díadas en la relación terapéutica es el núcleo de la psicoterapia focalizada en la ___.|transferencia|mentalización|compasión",
      "Una díada une una imagen de sí, una imagen del otro y un ___.|afecto|recuerdo|límite",
      "«Usted es la única que me entiende» puede reflejar una ___ primitiva.|idealización|devaluación|negación",
      "La división de un equipo se previene con acuerdos claros y ___.|comunicación|interpretación|distancia"
    ],
    tf: [
      "La escisión puede afectar también a la imagen que la persona tiene de sí misma.|V",
      "Quien usa la escisión sabe que exagera y lo hace como estrategia.|F|Es un mito: actúa en gran parte sin conciencia y la persona cree lo que dice en ese momento.",
      "La escisión es una defensa exclusiva de las personas con TLP.|F|Bajo presión, muchas personas piensan en blanco y negro, por ejemplo sobre una expareja o un jefe.",
      "La identificación proyectiva le sirve al profesional como pregunta, no como prueba.|V"
    ],
    q: [
      "Naiara, de 24 años, dice que su terapeuta «es igual que todas» porque ha cancelado una cita. ¿Qué intervención ayuda a integrar?|Reconocer el fallo y recordar que antes se sentía segura allí|Demostrarle con ejemplos que su enfado no tiene fundamento|Pedir disculpas muchas veces hasta que se le pase el enfado|Se trata de sostener las dos caras a la vez. Discutir o disculparse en exceso no une lo separado.",
      "Un paciente dice «está enfadado conmigo» y su trato acaba irritando al profesional. ¿Qué defensa describe Kernberg?|Identificación proyectiva|Idealización primitiva|Omnipotencia|No es solo atribuir un sentimiento: la interacción acaba empujando al otro a sentirlo.",
      "Dos profesionales discuten tras oír relatos muy distintos de una misma persona. ¿Qué conviene hacer antes de decir «nos está escindiendo»?|Revisar los criterios comunes y la comunicación del equipo|Contrastar con la persona cuál de los dos relatos es falso|Decidir cuál de los dos profesionales seguirá con el caso|La división suele necesitar dos partes para crecer, así que hay que mirar también la parte del equipo.",
      "Según Kernberg, ¿qué función cumple la escisión?|Proteger lo bueno al no mezclarlo con la rabia|Expulsar los recuerdos dolorosos de la memoria|Conseguir que los demás actúen de cierta forma|El coste es que el mundo se vuelve inestable, porque cada cambio de lado borra lo anterior."
    ],
    inc: [
      "Sobre las defensas del nivel límite|Ante la escisión conviene defender la cara contraria|En una díada, los papeles se invierten con facilidad|La escisión puede alternar «soy genial» y «soy basura»|Defender lo contrario solo invita a cambiar de bando. Ayuda sostener las dos caras a la vez."
    ],
    seq: [],
    cls: [
      "¿Qué defensa refleja la frase?|Idealización primitiva: «Usted es la única que me entiende»; «Es perfecto»|Devaluación: «No sirve para nada, como todos»; «Es cruel y siempre lo fue»|Omnipotencia: «No necesito a nadie»"
    ] },
  { t: "Los modos de la terapia de esquemas",
    tip: "Para Young, cuando las necesidades emocionales básicas no se cubren de forma repetida se forman esquemas tempranos desadaptativos, que son estables. El modo es el estado que domina en un momento dado: el esquema se parece al clima, y el modo, al tiempo que hace hoy. En el TLP se describen cinco modos. Son una metáfora clínica, no personalidades distintas.",
    v: [
      "Esquema temprano desadaptativo=Patrón estable de recuerdos y creencias por necesidades no cubiertas",
      "Modo=Estado emocional y forma de afrontar que dominan en un momento dado",
      "Niño abandonado o vulnerable=Concentra el miedo, la tristeza y la soledad, y necesita cuidado",
      "Niño enfadado e impulsivo=Protesta porque algo esencial falta, con una ira que llega sin filtro",
      "Voz punitiva=Crítica interiorizada a la que la terapia intenta quitar fuerza",
      "Protector desapegado=Desconecta para no sentir y puede confundirse con mejoría",
      "Adulto sano=Cuida, pone límites, calma y decide, aunque al inicio suele ser débil",
      "Jeffrey Young=Autor que parte de las necesidades emocionales básicas no cubiertas"
    ],
    g: [
      "El esquema se parece al clima, y el ___, al tiempo que hace hoy.|modo|rasgo|síntoma",
      "«Me da igual, estoy bien» suele ser la voz del protector ___.|desapegado|punitivo|impulsivo",
      "Al protector desapegado se le ___ con respeto, sin derribarlo.|rodea|vigila|enfrenta",
      "Casi todo el tratamiento consiste en hacer crecer al adulto ___.|sano|punitivo|vulnerable",
      "Los modos se entienden como una ___ clínica, una manera compartida de nombrar cambios de estado.|metáfora|categoría|prueba"
    ],
    tf: [
      "El nombre «padre o madre punitivo» es un retrato literal de los padres.|F|Es una voz interiorizada, que puede venir de cuidadores, compañeros u otras experiencias.",
      "La calma del protector desapegado puede confundirse con una mejoría.|V",
      "Los cambios de modo implican la presencia de un trastorno disociativo.|F|No son personalidades distintas ni implican un trastorno disociativo: son una metáfora clínica.",
      "En el TLP, los esquemas activos pueden ser muchos y cambiar deprisa.|V"
    ],
    q: [
      "Hugo, de 35 años, pierde un pedido, se insulta toda la noche y a la mañana siguiente no siente nada ni acude al trabajo. ¿Qué recorrido describe?|De la voz punitiva al protector desapegado|Del protector desapegado al adulto sano|Del niño enfadado a la voz punitiva|Primero la crítica interiorizada y después la desconexión. Debajo estaba el miedo del niño vulnerable.",
      "¿Qué distingue un esquema de un modo?|El esquema es estable, y el modo, momentáneo|El esquema es consciente, y el modo, inconsciente|El esquema es emocional, y el modo, conductual|Confundirlos es una trampa típica. El modo es lo que domina en un momento dado.",
      "Una paciente se queja con razón de un retraso y el terapeuta contesta «eso lo dice tu niño enfadado». ¿Cuál es el problema?|Usa el modo para no escuchar una queja justa|Nombra un modo que no se describe en el TLP|Debería haber hablado de esquemas y no de modos|Antes de poner nombre a un modo conviene preguntarse si la persona tiene razón.",
      "¿Qué busca la terapia con el niño enfadado e impulsivo?|Darle salida y ver qué necesidad señala|Quitarle fuerza hasta que deje de aparecer|Rodearlo con respeto para que no moleste|Su ira lleva un mensaje. Se le da salida sin aceptar que haga daño."
    ],
    inc: [
      "Sobre los modos en el TLP|El adulto sano suele ser el modo más fuerte al empezar|El niño vulnerable es la parte que más cuidado necesita|A algunas personas el lenguaje de «niño» les parece infantil|Al inicio el adulto sano suele ser débil. Casi todo el tratamiento consiste en hacerlo crecer."
    ],
    seq: [],
    cls: [
      "¿Qué modo es?|Voz punitiva: «Lo has hecho mal, no vales»; crítica interiorizada|Protector desapegado: «Me da igual, estoy bien»; desconectar para no sentir|Adulto sano: calmarse con un tono amable; poner límites y decidir"
    ] },
  { t: "La hipersensibilidad interpersonal",
    tip: "Gunderson y Lyons-Ruth (2008) situaron el foco en la reacción intensa a los estresores de las relaciones. El manejo psiquiátrico general la enseña como cuatro estados: conectado, amenazado, solo y desesperado. Es un mapa didáctico, no un recorrido obligatorio, y el apoyo puede invertir el camino. Los cinco modelos de estas unidades iluminan partes distintas y coinciden en mezclar disposición y entorno.",
    v: [
      "Hipersensibilidad interpersonal=Disposición a reaccionar con intensidad a los estresores de las relaciones",
      "Estado conectado=Se siente cuidado, tiende a idealizar y sigue atento a señales de rechazo",
      "Estado amenazado=Percibe distancia o crítica, con ira, autolesión o petición de ayuda",
      "Estado solo=El apoyo se vive como perdido y puede haber disociación o ideas paranoides",
      "Estado desesperado=No ve salida, el riesgo suicida es alto y necesita sostén inmediato",
      "Gunderson y Lyons-Ruth=Autores que propusieron en 2008 este modelo centrado en las relaciones",
      "GPM=Siglas en inglés del manejo psiquiátrico general, que enseña los cuatro estados",
      "Factor general=Donde cargaron los criterios límite en el estudio de Sharp et al. (2015)"
    ],
    g: [
      "Tras el estado «amenazado», la secuencia didáctica sitúa el estado «___».|solo|desesperado|conectado",
      "Ante un empeoramiento brusco, la pregunta útil es «¿qué ha pasado en tus ___?».|relaciones|recuerdos|rutinas",
      "Con alguien en el estado «solo», lo primero es recuperar el ___.|contacto|conflicto|análisis",
      "La secuencia de cuatro estados se entiende como un mapa ___.|didáctico|diagnóstico|pronóstico",
      "La disociación, las ideas paranoides y la impulsividad se sitúan sobre todo en el estado «___».|solo|amenazado|conectado"
    ],
    tf: [
      "En el estado «conectado», la persona sigue atenta a cualquier señal de rechazo.|V",
      "Las personas con TLP recorren siempre los cuatro estados en el mismo orden.|F|Es un mapa didáctico: no siempre se recorren los cuatro pasos ni en ese orden.",
      "Solo hace falta preguntar por el suicidio cuando la persona está en el cuarto estado.|F|Si hay ideas de suicidio, se pregunta por el riesgo en cualquiera de los cuatro estados.",
      "La hipersensibilidad interpersonal se considera en parte constitucional y se desarrolla con el cuidado temprano.|V"
    ],
    q: [
      "Lola, mujer trans de 45 años, ingresó dos veces «sin desencadenante claro». ¿Qué propone este modelo?|Revisar qué ocurrió en sus relaciones los días previos|Buscar una causa médica que explique los dos ingresos|Dar por hecho que su identidad de género es el problema|En su caso, una hermana dejó de contestarle y su psiquiatra se jubiló. Los síntomas dejan de parecer caprichosos.",
      "Un hombre dice que no ve salida y que nadie puede ayudarle. ¿Qué corresponde según la secuencia?|Ofrecer sostén inmediato y valorar el riesgo|Explorar el conflicto con calma en la próxima cita|Esperar a que recupere por sí mismo el contacto|Es el estado desesperado. En España, el 024 atiende la conducta suicida las 24 horas y el 112 las emergencias.",
      "¿Qué modelo pone el foco en la reacción a la pérdida percibida de apoyo?|El de Gunderson y Lyons-Ruth|El de Fonagy y Bateman|El de Young|El de Fonagy y Bateman se centra en la pérdida de perspectiva, y el de Young, en las necesidades no cubiertas.",
      "¿Qué hallaron Sharp et al. (2015) en 966 pacientes ingresados?|Que los criterios límite cargaban solo en el factor general|Que los criterios límite formaban un factor propio y separado|Que la organización límite causaba la gravedad general|Alimenta el debate sobre si el TLP es una categoría propia o la forma general de la patología de la personalidad."
    ],
    inc: [
      "Sobre los cinco modelos de estas unidades|Un buen clínico los aplica todos a la vez|Coinciden en combinar disposición y entorno|Sitúan el disparo de muchos síntomas en la relación|Un buen clínico escoge el que explica mejor lo que le ocurre a esa persona y comprueba con ella si encaja."
    ],
    seq: [
      "Secuencia didáctica de la hipersensibilidad interpersonal|Conectado>Amenazado>Solo>Desesperado"
    ],
    cls: [
      "¿Qué modelo pone ahí el foco?|Mentalización: pérdida de perspectiva sobre las mentes; confianza epistémica|Kernberg: identidad difusa; escisión|Esquemas: necesidades no cubiertas; cambios de modo"
    ] }
] },
{ n: 7, t: "Genes, infancia y entorno", cap: 3, pir: "baja", mods: [
  { t: "Lo que se hereda y lo que no",
    tip: "El TLP es en parte heredable: Skoglund et al. (2021) estimaron una heredabilidad del 46 % con registros de Suecia. Esa cifra describe a qué se deben las diferencias en una población, no el porcentaje genético del trastorno de una persona. Influyen muchas variantes, cada una muy poco, y ninguna prueba genética diagnostica ni predice el TLP.",
    v: [
      "Heredabilidad=Parte de las diferencias entre personas de una población que se asocia a los genes",
      "Ambiente único=Experiencias que una persona no comparte con sus hermanos",
      "Puntuación poligénica=Suma del efecto de muchas variantes del genoma, que explica el 4,6 % de la variación",
      "Razón de riesgo=Cuántas veces es más frecuente un suceso en un grupo que en otro",
      "Skoglund et al. (2021)=Estudio familiar con registros de más de 1,8 millones de personas en Suecia",
      "Distel et al. (2008)=Estudio de rasgos límite en gemelos de tres países",
      "Streit et al. (2026)=Estudio que halló 11 regiones del genoma asociadas al TLP",
      "Efecto repartido=Influyen muchas variantes, cada una muy poco"
    ],
    g: [
      "Skoglund et al. (2021) estimaron para el diagnóstico de TLP una heredabilidad del ___.|46 %|4,6 %|64 %",
      "La parte no heredable se atribuyó en ese estudio al ambiente ___.|único|compartido|prenatal",
      "Distel et al. (2008) estudiaron en gemelos los ___ límite, no el diagnóstico.|rasgos|ingresos|genes",
      "Un estudio con casos y controles de ascendencia europea encontró ___ regiones del genoma asociadas al TLP.|11|46|97",
      "La razón de riesgo de 4,7 se refiere a tener ___ con el diagnóstico.|un hermano|un primo|un abuelo"
    ],
    tf: [
      "Una razón de riesgo de 4,7 en los hermanos implica que lo habitual es que también tengan TLP.|F|El riesgo de partida es bajo. Multiplicado por cinco, sigue dejando fuera a la mayoría de los hermanos.",
      "Parte de la señal genética del TLP se comparte con el TEPT, la depresión y el TDAH.|V",
      "Una heredabilidad del 46 % significa que el 46 % del trastorno de cada persona es genético.|F|Describe a qué se deben las diferencias en una población. No reparte causas dentro de un individuo.",
      "En el estudio sueco, el riesgo bajaba en general al alejarse el parentesco.|V"
    ],
    q: [
      "Fermín, de 58 años, cree que ha «transmitido» el TLP a su hija. ¿Qué respuesta es más fiel a los datos?|Que los genes influyen, pero no se eligen ni deciden solos|Que los genes no cuentan y que no debe preocuparse por ello|Que casi la mitad del trastorno de su hija viene de sus genes|Negar la influencia genética sería falso, y repartir porcentajes en una persona es un mal uso de la heredabilidad.",
      "Una empresa ofrece un test genético para saber si un hijo tendrá TLP. ¿Qué objeción es correcta?|La puntuación poligénica predice muy poco|No se ha hallado ninguna región asociada|El TLP depende de un gen aún por aislar|Se conocen 11 regiones, pero la puntuación explica el 4,6 % de la variación. No existe «el gen del TLP».",
      "¿Por qué no son intercambiables las cifras del 46 % y del 42 %?|Una mide diagnósticos, y la otra, rasgos|Una mide genes, y la otra, ambiente|Una mide causas, y la otra, asociaciones|Skoglund et al. midieron diagnósticos y Distel et al., rasgos. Aun así, apuntan en la misma dirección.",
      "¿Qué cautela exige el dato de los gemelos en el estudio sueco?|El margen de error es enorme|El riesgo hallado fue nulo|Solo incluyó a mellizos|En los idénticos va de 1,6 a 83,8, así que esas cifras solo orientan."
    ],
    inc: [
      "Sobre la genética del TLP|La heredabilidad indica la probabilidad de cada hijo|Lo que puede heredarse es una disposición|Ninguna prueba genética diagnostica el TLP|La heredabilidad describe diferencias en una población, no la probabilidad de un hijo concreto."
    ],
    seq: [],
    cls: [
      "¿De qué estudio es el dato?|Skoglund et al. (2021): registros de Suecia; heredabilidad del 46 %; riesgo según el parentesco|Distel et al. (2008): gemelos de tres países; 42 % de la variación; rasgos límite|Streit et al. (2026): 11 regiones del genoma; puntuación poligénica del 4,6 %"
    ] },
  { t: "La adversidad en la infancia",
    tip: "La adversidad infantil es frecuente en el TLP, pero no es ni necesaria ni suficiente. En Porter et al. (2020), la asociación cambia según con quién se compare: una odds ratio de 13,91 en casos y controles frente a personas sin trastorno, y de 2,56 en población general. Las asociaciones más altas fueron las del abuso emocional y la negligencia. Casi todo se basa en el recuerdo adulto, que puede inflar la asociación.",
    v: [
      "Adversidad infantil=Conjunto de experiencias como maltrato, abuso, negligencia o clima de miedo",
      "Abuso emocional=Humillar, aterrorizar o rechazar de forma repetida",
      "Negligencia=Falta de cuidado, cuando nadie atiende, protege o consuela",
      "Odds ratio=Medida de asociación en la que el valor 1 indica ausencia de diferencia",
      "Sesgo de recuerdo=Influencia del estado actual en lo que se cuenta del pasado",
      "Estudio de casos y controles=Compara a personas ya diagnosticadas con otras sin el trastorno",
      "Estudio epidemiológico=Investigación hecha con población general",
      "Porter et al. (2020)=Metaanálisis de 97 estudios sobre adversidad infantil y TLP"
    ],
    g: [
      "En Porter et al. (2020), la asociación más alta con el TLP fue la del abuso ___.|emocional|sexual|físico",
      "En los estudios epidemiológicos, la odds ratio entre adversidad y TLP era de ___.|2,56|13,91|38,11",
      "Frente a otros pacientes psiquiátricos, la adversidad en el TLP es ___ frecuente.|algo más|algo menos|igual de",
      "La adversidad infantil es un factor de riesgo ___, no una firma del TLP.|compartido|exclusivo|necesario",
      "En una odds ratio, el valor ___ indica que no hay diferencia entre los grupos.|1|0|100"
    ],
    tf: [
      "El abuso sexual fue el tipo de adversidad más asociado al TLP en Porter et al. (2020).|F|Las asociaciones más altas fueron las del abuso emocional y la negligencia.",
      "Los estudios de casos y controles tienden a agrandar el contraste.|V",
      "Hablar de sesgo de recuerdo significa que la persona miente sobre su infancia.|F|El ánimo actual y la búsqueda de una explicación influyen en lo que cualquiera recuerda. No es mentir.",
      "La negligencia se pregunta menos que el abuso físico o sexual por ser menos visible.|V"
    ],
    q: [
      "Íñigo, de 41 años, dice que su infancia fue «normal», pero cuenta que su padre pasaba semanas sin hablarle. ¿Qué conviene hacer?|Preguntarle cómo se las arregló, sin ponerle nombre deprisa|Corregirle y explicarle que sufrió un abuso emocional|Dar por buena su primera respuesta y cambiar de tema|Se pregunta también por lo que faltó, sin exigir detalles ni corregir su relato.",
      "¿Por qué la odds ratio baja de 13,91 a 2,56 según el tipo de estudio?|Porque cambia el grupo con el que se compara|Porque la población general recuerda mejor su infancia|Porque en la población general no existe adversidad|En casos y controles se compara con personas a menudo elegidas por estar bien, y eso agranda el contraste.",
      "Una paciente con TLP dice que no recuerda abusos. ¿Qué lectura es correcta?|El diagnóstico no permite deducir que los hubiera|El olvido indica que probablemente estén ocultos|El diagnóstico debe revisarse por falta de causa|No se deduce el abuso del diagnóstico ni se insinúan recuerdos. La adversidad no es necesaria.",
      "En las cohortes retrospectivas de Porter et al., el intervalo incluye el 1. ¿Qué implica?|Que el resultado no es concluyente|Que la asociación es muy fuerte|Que la adversidad protege del TLP|El 1 indica ausencia de diferencia. Si el intervalo lo incluye, no puede afirmarse una asociación."
    ],
    inc: [
      "Sobre la adversidad infantil y el TLP|Está presente en la historia de todas las personas con TLP|Es frecuente en muchos trastornos mentales|Obliga a proteger primero si hay un menor en riesgo hoy|Muchas personas con TLP han sufrido adversidad, pero no todas."
    ],
    seq: [],
    cls: [
      "Tipo de adversidad|Abuso emocional: humillar; aterrorizar; rechazar de forma repetida|Negligencia: nadie atiende; nadie protege; nadie consuela"
    ] },
  { t: "¿Causa o asociación?",
    tip: "Que maltrato y TLP vayan juntos admite varias lecturas compatibles: efecto directo, influencia genética común, interacción y sesgo de recuerdo. Bornovalova et al. (2013) casi no hallaron indicios de efecto causal directo sobre los rasgos, y Belsky et al. (2012) sí observaron mediación ambiental, mayor con antecedentes psiquiátricos familiares. La lectura más aceptada es multifactorial. Nada de ello resta gravedad al maltrato.",
    v: [
      "Gemelos discordantes=Parejas en las que solo uno vivió la experiencia estudiada",
      "Interacción genes-ambiente=El efecto de una experiencia cambia según la predisposición de cada persona",
      "Influencia genética común=Los mismos genes influyen en el clima familiar y en los rasgos del hijo",
      "Efecto directo=Lectura según la cual el maltrato contribuye a producir los rasgos",
      "Bornovalova et al. (2013)=Hallaron poco o ningún indicio de efecto causal directo del abuso",
      "Belsky et al. (2012)=Siguieron a 1.116 parejas de gemelos hasta los 12 años",
      "Origen multifactorial=Idea de que ninguna causa única explica el TLP y varias se combinan",
      "Asociación=Relación entre dos hechos que no prueba que uno produzca el otro"
    ],
    g: [
      "Si el abuso fuera la causa directa, el gemelo que lo sufrió mostraría ___ rasgos límite que su hermano.|más|menos|iguales",
      "Bornovalova et al. (2013) explicaron mejor la asociación por influencias ___ comunes.|genéticas|escolares|culturales",
      "En Belsky et al. (2012), el trato duro hasta los 10 años predecía rasgos límite a los ___.|12|18|5",
      "En Belsky et al. (2012), la relación era más fuerte con antecedentes psiquiátricos ___.|familiares|escolares|personales",
      "El estudio de Bornovalova et al. (2013) habla de rasgos y del ___ de una muestra, no de una biografía.|promedio|origen|máximo"
    ],
    tf: [
      "Belsky et al. (2012) se basaron en los recuerdos de personas adultas.|F|Siguieron a los gemelos hasta los 12 años, sin depender del recuerdo adulto.",
      "Los resultados de Bornovalova et al. (2013) se refieren a rasgos límite, no al trastorno diagnosticado.|V",
      "Si no se demuestra que el maltrato cause el TLP, puede considerarse menos grave.|F|El maltrato es grave por lo que es, no por el diagnóstico que lo siga.",
      "Dos personas con el mismo diagnóstico de TLP pueden haber llegado por caminos diferentes.|V"
    ],
    q: [
      "Irene, de 29 años, sufrió maltrato y su hermano también, pero él no tiene diagnóstico. Ella concluye: «La débil soy yo». ¿Qué lectura es más adecuada?|No vivieron lo mismo y partían de temperamentos distintos|Si él está bien, el maltrato de aquella casa no fue tan grave|Si él está bien, el TLP de Irene tiene que ser hereditario|Encaja con la interacción entre predisposición y experiencia. Que él esté bien no resta verdad a lo que ella pasó.",
      "¿Qué permite estudiar el diseño de gemelos discordantes?|Si el abuso produce los rasgos por sí mismo|Si el recuerdo del abuso es exacto o no|Si el TLP es más frecuente en los gemelos|Compara a hermanos en los que solo uno sufrió abuso. Si el efecto fuera directo, ese tendría más rasgos.",
      "«El mismo trato duro pesa más en quien ya era vulnerable». ¿Qué explicación resume la frase?|Interacción|Sesgo de recuerdo|Influencia genética común|En la influencia genética común, los mismos genes afectan al ambiente familiar y a los rasgos.",
      "¿Qué conclusión conjunta permiten Bornovalova et al. y Belsky et al.?|Que «¿genes o crianza?» es una pregunta mal planteada|Que el segundo estudio invalida los datos del primero|Que la crianza no influye en los rasgos límite del hijo|Difieren en edades, medidas y muestras. La lectura más aceptada es la de un origen multifactorial."
    ],
    inc: [
      "Sobre la relación entre maltrato y TLP|Las distintas explicaciones se excluyen entre sí|Dar por hecho el maltrato daña a familias que no lo ejercieron|Prevenirlo no necesita que se demuestre una causa única|Efecto directo, genes comunes, interacción y sesgo de recuerdo pueden ser ciertos a la vez."
    ],
    seq: [],
    cls: [
      "¿Qué estudio de gemelos lo describe?|Bornovalova et al. (2013): gemelos discordantes; casi sin efecto causal directo; influencias genéticas comunes|Belsky et al. (2012): seguimiento hasta los 12 años; mediación ambiental; más fuerte con antecedentes familiares"
    ] },
  { t: "Señales tempranas y familias",
    tip: "En Belsky et al. (2012), los niños con más rasgos límite a los 12 años ya mostraban a los 5 más impulsividad, más problemas emocionales y peor función cognitiva. Son señales inespecíficas: sirven para ofrecer apoyo, no para etiquetar. Tampoco los estudios sobre madres con TLP dicen que no puedan criar bien. Riesgo no es destino.",
    v: [
      "Señal inespecífica=Indicio que puede preceder a muchas evoluciones distintas",
      "Impulsividad a los 5 años=Indicio previo hallado en niños con más rasgos límite a los 12",
      "Infurna et al. (2016)=Estudio de 91 chicas adolescentes ingresadas y sus familias",
      "Eyden et al. (2016)=Revisión de 33 estudios sobre madres con TLP o con rasgos límite",
      "Bozzatello et al. (2021)=Revisión que combina rasgos del niño y adversidades del entorno",
      "Apoyo a la crianza=Tratamiento accesible, visitas que acompañan y otra persona adulta disponible",
      "Factor de riesgo=Aquello que aumenta una probabilidad sin cerrarla",
      "Reparar=Volver tras un mal momento y explicar al niño lo ocurrido con palabras sencillas"
    ],
    g: [
      "Los niños con más rasgos límite a los 12 años habían mostrado a los 5 peor función ___.|cognitiva|auditiva|motora",
      "Detectar una señal temprana sirve para ofrecer ___.|apoyo|diagnóstico|pronóstico",
      "Infurna et al. (2016) relacionaron el TLP de las chicas con los síntomas psiquiátricos del ___.|padre|hermano|tutor",
      "La evidencia de Eyden et al. (2016) se centra en las madres y apenas informa sobre los ___.|padres|abuelos|hermanos",
      "Las visitas de apoyo a la crianza deben ___ en vez de vigilar.|acompañar|corregir|evaluar"
    ],
    tf: [
      "Un niño impulsivo de 5 años tendrá, con toda probabilidad, un TLP de adulto.|F|Es una señal inespecífica. Lo más probable es que no tenga un TLP.",
      "El malestar entre un hijo muy intenso y sus padres viaja en las dos direcciones.|V",
      "La revisión de Eyden et al. (2016) demuestra que una madre con TLP no puede criar bien.|F|Habla de promedios, con evidencia heterogénea. La respuesta que ayuda es el apoyo a la crianza.",
      "Infurna et al. (2016) relacionaron el TLP con el poco cuidado que las madres habían recibido de niñas.|V"
    ],
    q: [
      "Una niña de 5 años es impulsiva y tiene muchos problemas emocionales. ¿Qué es lo más adecuado?|Apoyar a la niña y a su familia sin etiquetar el futuro|Registrar un diagnóstico temprano para ganar tiempo|Esperar a la adolescencia para poder intervenir mejor|Las señales son inespecíficas: justifican ayudar ahora, no adelantar un diagnóstico.",
      "Elvira, de 33 años, tiene TLP y teme que su hija de 6 «vaya a ser como ella». ¿Qué objetivo es más realista?|Saber reparar después de un mal momento|No equivocarse nunca delante de la niña|Dejar la crianza en manos de su esposa|El plan incluye avisar, que su esposa tome el relevo y volver después a explicar lo ocurrido.",
      "¿Qué límite tiene la evidencia sobre crianza y TLP revisada por Eyden et al. (2016)?|Es heterogénea y se centra en las madres|Es muy uniforme y se centra en los padres|Es experimental y excluye a los hijos|Por eso apenas informa sobre los padres, y sus resultados son promedios.",
      "¿Qué significa que «riesgo no es destino»?|Que un factor sube la probabilidad sin cerrarla|Que un factor solo actúa si hay antecedentes|Que un factor deja de influir en la edad adulta|Por eso son metas razonables reducir la violencia, tratar el malestar de los padres y enseñar a manejar emociones."
    ],
    inc: [
      "Sobre las señales tempranas|Permiten adelantar el diagnóstico de TLP en la infancia|Conviene preguntar quién ayuda al niño a calmarse|También hay que saber si está seguro en casa y en el colegio|Ninguna señal es específica: sirven para ofrecer apoyo, no para poner una etiqueta por adelantado."
    ],
    seq: [
      "Plan de una madre con TLP y su pareja para los días malos|La madre avisa>Su pareja toma el relevo>Todo pasa>La madre vuelve y explica a la niña lo ocurrido"
    ],
    cls: [] }
] },
{ n: 8, t: "Cerebro, cuerpo y estrés", cap: 3, pir: "baja", mods: [
  { t: "Alarma y freno",
    tip: "Ante estímulos negativos, Schulze et al. (2016) hallaron en el TLP, en promedio, más activación de la amígdala izquierda y del cingulado posterior y menos de la corteza prefrontal dorsolateral. La imagen de alarma y freno es una interpretación y una simplificación. La medicación cambia el resultado, y la influencia entre cerebro y experiencia va en las dos direcciones.",
    v: [
      "Amígdala=Región temporal profunda que participa en detectar lo relevante o amenazante",
      "Corteza prefrontal=Participa en planificar, inhibir impulsos y reinterpretar lo que ocurre",
      "Corteza prefrontal dorsolateral=Parte asociada al control más deliberado, menos activa ante lo negativo",
      "Cingulado posterior=Se relaciona con procesos centrados en uno mismo, como recordar",
      "Modelo de alarma y freno=Imagen que resume una respuesta límbica alta y un control menor",
      "Schulze et al. (2016)=Metaanálisis de 19 estudios funcionales ante estímulos negativos",
      "Redes cerebrales=Conjuntos de regiones que se influyen mutuamente y hacen varias cosas a la vez",
      "Muestras sin medicación=Aquellas en las que se veía la mayor activación de la amígdala"
    ],
    g: [
      "En Schulze et al. (2016), la amígdala con mayor activación en el TLP fue la ___.|izquierda|derecha|posterior",
      "La parte de la corteza prefrontal menos activa ante lo negativo fue la ___.|dorsolateral|medial|orbital",
      "Además de la amígdala, mostró más activación el cingulado ___.|posterior|anterior|medial",
      "La mayor activación de la amígdala se veía en las muestras ___ medicación.|sin|con|tras",
      "Hablar de «freno» es una ___ de los datos, no algo que se vea en la imagen.|interpretación|medida|réplica"
    ],
    tf: [
      "La amígdala responde solo a estímulos amenazantes.|F|También responde a cosas agradables o nuevas. Participa en detectar lo relevante.",
      "Una menor activación prefrontal puede deberse a que se usa otra estrategia.|V",
      "Que la amígdala no aparezca más activa en muestras medicadas prueba que los fármacos tratan el TLP.|F|No prueba que los fármacos «arreglen» la amígdala ni que traten el TLP. Indica que importa el estado al medir.",
      "Una diferencia cerebral vista en adultos puede ser consecuencia de años de estrés.|V"
    ],
    q: [
      "Omar, de 26 años, gritó en el trabajo tras una corrección y se llama «monstruo». ¿Qué uso de la metáfora de alarma y freno le ayuda?|Ver que el freno llegó tarde y practicar cómo ganar tiempo|Concluir que su cerebro es así y que no cabe hacer nada|Entender que no necesita disculparse por lo que ocurrió|Bien explicada, la metáfora alivia y abre opciones. No quita la responsabilidad ni encierra a la persona.",
      "¿Qué patrón hallaron Schulze et al. (2016) ante estímulos negativos?|Más amígdala y menos prefrontal dorsolateral|Menos amígdala y más prefrontal dorsolateral|Más amígdala y más prefrontal dorsolateral|Es el esquema de alarma más activa y freno más débil, siempre como diferencia media entre grupos.",
      "¿Con qué concepto de la teoría biosocial es coherente este modelo cerebral?|La vulnerabilidad emocional|El ambiente invalidante|El refuerzo intermitente|La emoción sube deprisa y cuesta bajarla. Pero que encaje no basta para darlo por demostrado.",
      "¿Por qué se dice que el modelo de alarma y freno es una simplificación?|Porque el cerebro funciona como redes que se influyen|Porque la amígdala no participa en las emociones|Porque los estudios no hallaron ninguna diferencia|No hay una pieza que se enciende y otra que apaga, sino redes que hacen muchas cosas a la vez."
    ],
    inc: [
      "Sobre el modelo de alarma y freno|Demuestra que el TLP se origina en la amígdala|Se apoya en diferencias medias entre grupos|Puede aliviar a la persona si se explica bien|El modelo no aclara el origen: la diferencia puede ser causa, consecuencia o ambas cosas."
    ],
    seq: [],
    cls: [
      "Hallazgo medio ante estímulos negativos en el TLP|Más activación: amígdala izquierda; cingulado posterior|Menos activación: corteza prefrontal dorsolateral"
    ] },
  { t: "Lo que muestran las imágenes",
    tip: "La neuroimagen estructural mide forma y volumen, y la funcional, cambios de actividad durante una tarea. Los colores son un cálculo estadístico de grupo, no una foto del trastorno. Las diferencias de volumen no son constantes, y la hiperactivación límbica aparece también en el TEPT. Hay indicios preliminares de cambio con entrenamiento en reevaluación cognitiva.",
    v: [
      "Neuroimagen estructural=Mide la forma y el volumen de las regiones del cerebro",
      "Neuroimagen funcional=Mide cambios de actividad mientras la persona hace una tarea",
      "Transdiagnóstico=Que aparece en varios trastornos y no es propio de uno solo",
      "Reevaluación cognitiva=Buscar otra manera de entender una situación para que duela menos",
      "Schulze et al. (2019)=Hallaron hiperactivación límbica tanto en el TLP como en el TEPT",
      "Nunes et al. (2009)=Describieron menor volumen de hipocampo y amígdala",
      "Denny et al. (2016)=Estudio sin diferencias de volumen en la amígdala",
      "Denny et al. (2024)=Entrenaron a 22 personas con TLP en cinco sesiones"
    ],
    g: [
      "Schulze et al. (2019) hallaron hiperactivación límbica en el TLP y también en el ___.|TEPT|TDAH|TOC",
      "En la depresión, la amígdala aparecía ___ activa en Schulze et al. (2019).|menos|más|igual de",
      "Medir el volumen del hipocampo corresponde a la neuroimagen ___.|estructural|funcional|dinámica",
      "Las diferencias de volumen descritas en el TLP ___ constantes.|no son|son muy|son casi",
      "Los resultados de Denny et al. (2024) deben considerarse ___.|preliminares|definitivos|negativos"
    ],
    tf: [
      "Los colores de una neuroimagen funcional son el resultado de un cálculo estadístico.|V",
      "La hiperactividad de la amígdala es un hallazgo específico del TLP.|F|También se observa en el TEPT. Buena parte de lo que se ve es transdiagnóstico.",
      "Todos los estudios coinciden en que la amígdala tiene menor volumen en el TLP.|F|No coinciden: Nunes et al. (2009) la hallan menor y Denny et al. (2016) no ven diferencias.",
      "Los diagnósticos se definieron por síntomas y no por mecanismos cerebrales.|V"
    ],
    q: [
      "Mercedes, de 67 años, trae un artículo sobre «el cerebro límite» hecho con 24 mujeres jóvenes y pregunta si a su edad ya no tiene remedio. ¿Qué es correcto decirle?|Que ese estudio no habla de su edad ni de lo que puede mejorar|Que a su edad los cambios cerebrales ya no son reversibles|Que una resonancia aclararía si los resultados la incluyen|La primera pregunta útil es cuántas personas participaron y quiénes eran.",
      "Un titular dice que «la terapia repara el cerebro límite» a partir de Denny et al. (2024). ¿Qué objeción es más precisa?|Lo que las personas decían sentir no cambió de forma clara|Los índices cerebrales se alejaron de los de los controles|El estudio evaluó una terapia completa sin grupo de control|Participaron 22 personas con TLP en cinco sesiones. Es un resultado preliminar, no una terapia completa.",
      "¿Qué explica en parte que los estudios de volumen no coincidan?|Las muestras pequeñas y las técnicas distintas|El uso de escáneres sin validez en psiquiatría|La inclusión de personas sin diagnóstico previo|También influyen las diferencias de edad, medicación y otros diagnósticos entre participantes.",
      "¿Qué indica mejor si una terapia ayuda a una persona con TLP?|Que sufre menos y vive mejor|Que su amígdala se activa menos|Que su volumen cerebral aumenta|Eso se pregunta y se mide con entrevistas y cuestionarios. No hace falta una imagen."
    ],
    inc: [
      "Sobre la neuroimagen en el TLP|Una imagen en color es una foto directa del trastorno|Conviene mirar si los participantes tomaban medicación|Importa saber si el resultado se ha repetido en otro grupo|Los colores son casi siempre promedios de un grupo comparado con otro, obtenidos con cálculos estadísticos."
    ],
    seq: [],
    cls: [
      "Tipo de neuroimagen|Estructural: volumen de la amígdala; forma del hipocampo|Funcional: actividad al mirar caras; respuesta ante estímulos negativos"
    ] },
  { t: "Hormonas, estrés y dolor",
    tip: "En el TLP, la regulación del estrés parece diferente, pero sin un patrón único de cortisol: Thomas et al. (2019) hallan niveles basales más bajos, y Drews et al. (2019), una producción continua más alta y una respuesta amortiguada. La oxitocina da resultados heterogéneos y no es un tratamiento. El alivio que sigue a la autolesión existe y tiene un correlato corporal, y explicarlo no es justificarla.",
    v: [
      "Eje HHA=Sistema de respuesta al estrés que une hipotálamo, hipófisis y suprarrenales",
      "Cortisol=Hormona que ayuda a movilizar energía ante una amenaza",
      "Oxitocina=Hormona ligada al vínculo, sin uso como tratamiento del TLP",
      "Thomas et al. (2019)=Síntesis de 12 estudios que halló niveles basales más bajos",
      "Drews et al. (2019)=Síntesis de 37 estudios con respuesta amortiguada al estrés psicosocial",
      "Reitz et al. (2015)=Estudio pequeño de laboratorio sobre el alivio de la tensión",
      "Retos psicosociales=Situaciones de prueba como hablar en público",
      "024=Teléfono gratuito que atiende la conducta suicida en España las 24 horas"
    ],
    g: [
      "Thomas et al. (2019) encontraron en el TLP un cortisol basal más ___ que en los controles.|bajo|alto|estable",
      "Drews et al. (2019) describieron una producción continua de cortisol más ___.|alta|baja|breve",
      "Ante retos psicosociales, la respuesta de cortisol aparecía ___.|amortiguada|exagerada|adelantada",
      "Los estudios sobre oxitocina en el TLP dan resultados ___.|heterogéneos|uniformes|concluyentes",
      "Muchas personas con TLP perciben menos el dolor físico, aunque distinguen bien su ___.|intensidad|causa|duración"
    ],
    tf: [
      "Un análisis de cortisol puede descartar un TLP, aunque no confirmarlo.|F|Una analítica de cortisol no diagnostica ni descarta un TLP. No hay un patrón único.",
      "Una medida suelta de cortisol y una medida acumulada captan cosas distintas.|V",
      "La menor percepción del dolor descrita en el TLP indica que la persona finge.|F|Ni finge ni es insensible: percibe menos el dolor, pero distingue bien su intensidad.",
      "El cortisol cambia con la hora, el sueño, el tabaco y los fármacos.|V"
    ],
    q: [
      "Pau, de 17 años, se autolesionó hace una semana y teme que la enfermera piense mal de él. ¿Qué respuesta es más adecuada?|Preguntar qué sentía, ver su seguridad hoy y avisar al equipo|Quitarle importancia para que no se sienta juzgado ni observado|Pedirle que prometa no repetirlo antes de seguir la conversación|Se comprende el alivio que buscaba y se ofrece otra vía, con su conocimiento y cuidando su seguridad.",
      "¿Qué aporta el estudio de Reitz et al. (2015)?|Que el alivio tiene un correlato en el cuerpo|Que la autolesión es una vía eficaz a largo plazo|Que el alivio aparece por igual en los hombres|Es pequeño, de laboratorio y solo con mujeres. El alivio es breve y mantiene la conducta.",
      "¿Cómo se concilian los resultados de Thomas et al. y Drews et al. sobre el cortisol?|En parte miden cosas distintas, y no hay un patrón único|El segundo corrige un error de cálculo del primero|Los dos describen un cortisol elevado en el TLP|Lo razonable es concluir que la regulación del estrés parece diferente, sin un patrón único.",
      "Alguien propone la oxitocina como tratamiento del TLP. ¿Qué respuesta es correcta?|No lo es: las muestras son pequeñas y el efecto, variable|Lo es, porque interviene en el vínculo y en la confianza|No lo es, porque aún no se ha estudiado en el TLP|El efecto parece depender de la persona y del contexto (Bertsch y Herpertz, 2018)."
    ],
    inc: [
      "Sobre el alivio que sigue a la autolesión|Comprenderlo equivale a justificar la conducta|Es breve y deja el problema donde estaba|Conocerlo permite buscar otras vías para bajar la tensión|Explicar no es justificar. El alivio es real, pero breve, y mantiene la conducta."
    ],
    seq: [
      "Respuesta del eje HHA al estrés|Aparece una amenaza>El eje pone en marcha una cadena de señales>Se libera cortisol>El propio sistema se apaga"
    ],
    cls: [
      "¿Qué síntesis sobre el cortisol lo describe?|Thomas et al. (2019): 12 estudios; nivel basal más bajo|Drews et al. (2019): 37 estudios; producción continua más alta; respuesta amortiguada"
    ] },
  { t: "Qué no puede decir el cerebro",
    tip: "Ningún biomarcador identifica hoy el TLP: los estudios comparan promedios de grupos que se solapan mucho. Casi todos son transversales, así que no indican qué fue antes, y las muestras son pequeñas y sobre todo de mujeres. El diagnóstico es clínico. La biología no quita ni da legitimidad al sufrimiento, y tampoco anula la capacidad de cambio.",
    v: [
      "Biomarcador=Medida biológica que permitiría identificar un trastorno, inexistente en el TLP",
      "Estudio transversal=Mide una sola vez, cuando el trastorno ya está presente",
      "Evaluación clínica=Entrevista, historia y contexto con los que se hace el diagnóstico",
      "Promedio de grupo=Dato que no permite clasificar a una persona concreta",
      "Solapamiento=Coincidencia amplia de valores entre las personas con y sin el trastorno",
      "Extrapolación=Aplicar sin más a hombres o mayores datos obtenidos en mujeres",
      "Correlato cerebral=Actividad que acompaña a todo lo que hacemos, también a aprender",
      "Legitimidad del sufrimiento=Lo que no depende de que un escáner muestre algo"
    ],
    g: [
      "Los estudios ___ no permiten saber qué fue antes, el trastorno o la diferencia cerebral.|transversales|genéticos|longitudinales",
      "Las muestras de estos estudios están formadas sobre todo por ___.|mujeres|hombres|mayores",
      "Una resonancia normal ___ el diagnóstico de TLP.|no descarta|descarta|confirma",
      "El diagnóstico del TLP se hace con una evaluación ___.|clínica|genética|hormonal",
      "En lugar de «es un desequilibrio químico», conviene decir que ___ lo explica.|ninguna sustancia|una hormona|la serotonina"
    ],
    tf: [
      "Una diferencia significativa entre grupos permite clasificar a cada persona.|F|Los grupos se solapan mucho, como ocurre con la estatura media de hombres y mujeres.",
      "Una prueba médica puede estar indicada para descartar una enfermedad física.|V",
      "Si el TLP tiene un correlato cerebral, la persona no puede cambiar.|F|Todo lo que hacemos tiene un correlato cerebral, también aprender. La mayoría mejora con el tiempo.",
      "El estrés crónico y los fármacos también dejan huella en las medidas biológicas.|V"
    ],
    q: [
      "Los padres de Leo, de 19 años, piden una resonancia para «salir de dudas». ¿Qué respuesta es correcta?|La prueba no confirma ni descarta, y aclaran más las entrevistas|La prueba no confirma, pero un resultado normal lo descartaría|La prueba solo sirve si Leo lleva un tiempo sin medicación|El diagnóstico es clínico. Un resultado normal tampoco significa que Leo se lo invente.",
      "¿Qué frase transmite mejor los hallazgos a una persona con TLP?|«Tu alarma parece más sensible, y eso puede cambiar»|«Tu cerebro está dañado, y por eso reaccionas así»|«Lo tuyo es biológico, así que no depende de tu vida»|Evita la idea de daño fijo y la separación entre biología e historia, que van juntas.",
      "¿Por qué no pueden estos estudios señalar la causa del TLP?|Porque casi todos miden una sola vez|Porque casi todos usan datos genéticos|Porque casi todos excluyen a mujeres|Son transversales: miden cuando el trastorno ya está presente y no muestran qué fue antes.",
      "Una clínica ofrece, previo pago, un mapa cerebral para «confirmar» un TLP. ¿Qué conviene pensar?|Que hoy ningún marcador lo confirma|Que solo sería fiable en adultos|Que serviría si se repite dos veces|Conviene desconfiar también de los tests genéticos y las analíticas que prometen confirmarlo."
    ],
    inc: [
      "Sobre los límites de la biología en el TLP|El trastorno es real solo si se ve en un escáner|Se sabe menos de los hombres y de las personas mayores|Las entrevistas bien hechas pueden ser fiables|El sufrimiento no necesita un escáner. Los trastornos se definen por la experiencia, la conducta y sus consecuencias."
    ],
    seq: [],
    cls: [
      "¿Lo puede ofrecer hoy la biología del TLP?|Sí: diferencias medias entre grupos; ideas para comprender mejor|No: un diagnóstico individual; la causa del trastorno; un marcador que lo confirme"
    ] }
] }
);

// SAIMAP Psicología · Trastorno límite de la personalidad · Unidades 09–12
window.COURSE.units.push(
{ n: 9, t: "El curso a lo largo de la vida", cap: 4, pir: "media", mods: [
  { t: "Remitir y recuperarse",
    tip: "La remisión es dejar de cumplir los criterios durante un tiempo fijado. La recuperación exige, además, un buen funcionamiento social y laboral. En el McLean, con 290 pacientes ingresados al inicio, el 86 % alcanzó en 10 años una remisión de cuatro años o más y el 50 % se recuperó. Otros estudios dan remisiones menores, pero también mayoritarias, y ninguna cifra es un pronóstico individual.",
    v: [
      "Remisión=Dejar de cumplir los criterios del trastorno durante un tiempo fijado",
      "Recuperación=Ausencia de criterios más buen funcionamiento social y laboral",
      "Recaída=Volver a cumplir los criterios después de haber remitido",
      "Estudio McLean=Seguimiento de 290 personas con TLP que estaban ingresadas al empezar",
      "CLPS=Seguimiento estadounidense de 10 años con 175 personas con TLP",
      "Mary Zanarini=Investigadora que dirigió el seguimiento del hospital McLean",
      "Álvarez-Tomás et al. (2019)=Metaanálisis español de 11 estudios con remisiones del 50 al 70 %",
      "Asociación de grupo=Relación estadística que no fija el pronóstico de una persona concreta"
    ],
    g: [
      "En el McLean, a los 10 años, la recuperación llegó al ___.|50 %|86 %|93 %",
      "Tras cuatro años de remisión, en el McLean recayó el ___.|15 %|34 %|50 %",
      "En el CLPS, a los 10 años había remitido el ___ de las personas con TLP.|85 %|60 %|12 %",
      "En el metaanálisis de Álvarez-Tomás et al., las personas más ___ remitían más.|jóvenes|mayores|graves",
      "Las personas del estudio McLean estaban ___ al comenzar el seguimiento.|ingresadas|en remisión|sin tratar"
    ],
    tf: [
      "Una persona puede haber remitido y seguir sin trabajo, sin amistades o sin saber qué quiere hacer.|V",
      "En el McLean, la recuperación resultó más estable que la remisión de cuatro años.|F|Fue más frágil: la perdió el 34 % de quienes la lograron, y tras cuatro años de remisión recayó el 15 %.",
      "Haber sufrido abuso sexual en la infancia impide alcanzar la remisión.|F|Su ausencia se asoció con una remisión más temprana, pero es una asociación de grupo y no impide mejorar.",
      "En el CLPS, el funcionamiento social seguía muy afectado aunque la mayoría había remitido.|V"
    ],
    q: [
      "Omar, de 36 años, lleva tres sin crisis ni criterios suficientes, pero pasa los domingos solo y no ha vuelto a trabajar. ¿Cómo se describe su situación?|Ha remitido sin recuperarse|Se ha recuperado sin remitir|Ha recaído tras recuperarse|La remisión habla de síntomas. Sin un buen funcionamiento social y laboral no se habla de recuperación.",
      "¿Por qué no se comparan sin más el 93 % del McLean y el 50-70 % del metaanálisis español?|Difieren en diseño, definición y tratamiento|Uno mide la recuperación y el otro, recaídas|Uno estudia el TLP y el otro, varios trastornos|Los estudios difieren en su diseño, en cómo definen la remisión y en el tratamiento recibido.",
      "En el McLean, el 93 % de remisión a los 10 años corresponde a una duración mínima de…|dos años|cuatro años|ocho años|El 93 % alcanzó una remisión de al menos dos años, y el 86 %, de al menos cuatro.",
      "¿Qué mensaje sobre el pronóstico es fiel a los datos?|Lo más frecuente es que los síntomas mejoren|Al ceder los síntomas, la vida social se normaliza|Las recaídas son la norma tras una remisión larga|La mayoría remite y las recaídas no son la norma tras una remisión larga, pero estar mejor no equivale a tener la vida deseada."
    ],
    inc: [
      "Sobre los estudios de seguimiento|A los 16 años, la recuperación igualaba a la de otros trastornos de la personalidad|Una buena trayectoria laboral suele acompañar a una mejor evolución|En el CLPS recayó el 12 % de las personas a lo largo de 10 años|A los 16 años la recuperación era del 40-60 % en el TLP y del 75-85 % en otros trastornos de la personalidad."
    ],
    seq: [],
    cls: [
      "Remisión o recuperación|Remisión: se define por los criterios; habla de síntomas; 86 % en el McLean con cuatro años o más|Recuperación: añade el funcionamiento social y laboral; habla de vida cotidiana; 50 % en el McLean a los 10 años"
    ] },
  { t: "Lo que mejora antes y lo que tarda",
    tip: "En el McLean, los síntomas agudos (autolesiones, intentos e impulsividad) cedieron antes que los temperamentales (vacío, ira, soledad y dependencia). El CLPS no lo confirmó: allí los nueve criterios bajaron a un ritmo parecido. Seguir sintiendo vacío tras dejar la autolesión no es un fracaso del tratamiento. La mejoría rara vez es una línea recta y conviene comparar periodos largos.",
    v: [
      "Síntomas agudos=Manifestaciones de momentos de crisis que suelen ceder antes",
      "Síntomas temperamentales=Rasgos parecidos a un clima de fondo que suelen tardar más en mejorar",
      "Etapa de crisis frecuentes=Urgencias, rupturas y conductas de riesgo; pide seguridad y un marco claro",
      "Zanarini et al. (2007)=Trabajo del McLean que describió dos ritmos de mejoría",
      "Gunderson et al. (2011)=Trabajo del CLPS en el que los nueve criterios bajaron a ritmo parecido",
      "Etapa de estabilización=Menos crisis y más conciencia del vacío, según una división didáctica",
      "Construcción de una vida=Etapa de empleo, vínculos y proyectos propios",
      "Comparar periodos largos=Mirar cuántas crisis hubo este año y cuántas el anterior"
    ],
    g: [
      "La intolerancia a estar solo pertenece a los síntomas ___.|temperamentales|agudos|disociativos",
      "Según el McLean, entre lo que suele mejorar antes están ___.|los intentos de suicidio|los problemas de dependencia|los sentimientos de soledad",
      "En el CLPS, los nueve criterios descendieron a un ritmo ___.|parecido|opuesto|irregular",
      "En la etapa de construcción de una vida, el profesional acompaña, espacia y prepara ___.|el alta|el ingreso|el cribado",
      "La división de la evolución en etapas es ___: no todas las personas pasan por ellas ni en ese orden.|didáctica|diagnóstica|normativa"
    ],
    tf: [
      "Según el McLean, la ira y el vacío tardan más en mejorar que las autolesiones.|V",
      "Todos los estudios de seguimiento coinciden en que los síntomas agudos ceden antes que los temperamentales.|F|Lo observó el McLean, pero en el CLPS los nueve criterios bajaron a un ritmo parecido.",
      "Cuando cesan las crisis conviene retirar todo el apoyo para favorecer la autonomía.|F|Puede dejar sola a la persona justo cuando empieza el trabajo sobre relaciones, ocupación e identidad.",
      "Las causas del desfase entre síntomas y funcionamiento son plausibles, pero no están probadas una a una.|V"
    ],
    q: [
      "Lidia, de 29 años, dice que no ha avanzado tras una discusión. Hace un año acabó en urgencias, y esta vez llamó a su hermana y durmió. ¿Qué hace mejor la terapeuta?|Revisar con ella el registro del año|Tratar el episodio como una recaída|Aconsejarle que no piense más en ello|Comparar periodos largos permite ver que la respuesta ha cambiado, aunque la ira siga ahí y haya que trabajarla.",
      "Un padre pregunta por qué su hijo sigue mal si ya no se autolesiona. ¿Qué respuesta encaja con los datos del McLean?|El vacío suele tardar más en ceder|El tratamiento no ha hecho efecto|El diagnóstico debió de ser otro|Menos crisis visibles no significa que ya no haya sufrimiento. El vacío, la soledad y la ira suelen tardar más.",
      "¿Qué pareja contiene solo síntomas temperamentales?|Ira y miedo a estar a solas|Vacío e intentos de suicidio|Soledad y conductas impulsivas|Los intentos y las conductas impulsivas son manifestaciones agudas, que suelen mejorar antes.",
      "¿Qué factor se propone para explicar el desfase entre síntomas y funcionamiento?|Los años de crisis interrumpen estudios y empleos|La remisión hace que se pierda interés por el trabajo|Los síntomas agudos reaparecen al buscar un empleo|Es una explicación plausible, junto con las amistades perdidas, el vacío persistente y el estigma, no una causa probada."
    ],
    inc: [
      "Sobre los ritmos de mejoría|El vacío persistente indica que el tratamiento ha fracasado|Una mala semana tras meses buenos no devuelve al inicio|El trabajo sobre la identidad puede seguir al cese de las crisis|Dejar de autolesionarse y seguir sintiendo vacío es una secuencia frecuente, no un fracaso."
    ],
    seq: [
      "Etapas didácticas de la evolución|Antes del diagnóstico>Crisis frecuentes>Estabilización>Construcción de una vida"
    ],
    cls: [
      "Ritmo de mejoría según el McLean|Suele mejorar antes: autolesiones; intentos de suicidio; otras conductas impulsivas|Suele tardar más: vacío; ira; intolerancia a estar solo; problemas de dependencia"
    ] },
  { t: "De la adolescencia a la vejez",
    tip: "El TLP suele empezar después de los 12 años y puede diagnosticarse en la adolescencia con fiabilidad y validez. En el ensayo MOBY mejoraron los tres grupos, sin ventaja de la psicoterapia especializada en el funcionamiento a los 12 meses, y el servicio para jóvenes logró más asistencia. En la madurez tienden a bajar la impulsividad y la autolesión y ganan peso los problemas interpersonales. La edad no sustituye a la evaluación.",
    v: [
      "Kaess et al. (2014)=Respaldan la fiabilidad y validez del diagnóstico en la adolescencia",
      "Guilé et al. (2018)=Sitúan la prevalencia en la adolescencia en torno al 3 %",
      "Ensayo MOBY=Comparó tres formas de atención en 139 jóvenes de 15 a 25 años",
      "Intervención temprana=Atención accesible y adaptada a jóvenes en las primeras fases",
      "Edad adulta joven=Suele ser el tramo con más crisis y relaciones intensas",
      "Edad madura y vejez=Baja la impulsividad y ganan peso los problemas interpersonales",
      "Adolescencia corriente=Trae discusiones y dudas, pero no un patrón persistente que daña",
      "Videler et al. (2019)=Describen cómo se manifiesta el trastorno en edades avanzadas"
    ],
    g: [
      "El TLP suele empezar después de los ___ años.|12|18|25",
      "En el ensayo MOBY, la psicoterapia especializada no dio ventaja en el ___ a los 12 meses.|funcionamiento|diagnóstico|consumo",
      "En MOBY, el servicio especializado en jóvenes logró una mayor ___.|asistencia|remisión|prevalencia",
      "La etapa de la vida menos estudiada en el TLP es la ___.|vejez|adolescencia|juventud",
      "En la edad madura tiende a disminuir la ___.|impulsividad|soledad|depresión"
    ],
    tf: [
      "El TLP no puede diagnosticarse antes de los 18 años.|F|Hay acuerdo en que puede diagnosticarse en la adolescencia con fiabilidad y validez.",
      "En MOBY mejoraron los tres grupos de jóvenes.|V",
      "En la vejez, el malestar puede llegar como quejas físicas, depresión o soledad y ser más difícil de reconocer.|V",
      "Dudar de la propia orientación sexual en la adolescencia es un indicio de alteración de la identidad.|F|Explorar la identidad es propio de la edad, y ser gay, lesbiana, bisexual o trans no es un síntoma."
    ],
    q: [
      "Ramiro, viudo de 68 años, tiene relaciones intensas con rupturas bruscas y vacío desde los 20. ¿Qué haría un equipo prudente?|Evaluar con una entrevista semiestructurada|Descartar el TLP por la edad que tiene|Atribuirlo todo al duelo por su viudez|El TLP no desaparece a los 50. La edad no debe sustituir a la evaluación, ni en jóvenes ni en mayores.",
      "¿Qué diferencia un TLP de la adolescencia corriente?|Un patrón persistente que daña varias áreas|La presencia de cambios de humor y dudas|Las discusiones con la familia y los amigos|Las discusiones, las dudas y los cambios de humor son corrientes. Lo distinto es el patrón persistente y dañino.",
      "¿Qué porcentajes de asistencia y finalización comparó MOBY?|47,8 % en el servicio juvenil y 19,2 % en el otro|19,2 % en el servicio juvenil y 47,8 % en el otro|47,8 % en los dos tipos de servicio comparados|El servicio especializado en jóvenes logró que más personas acudieran y completaran la atención.",
      "¿Cómo conviene tratar los estudios y el empleo en la edad adulta joven?|Atenderlos desde el principio|Aplazarlos hasta la remisión|Dejarlos fuera del tratamiento|Es el momento de estudiar, trabajar y formar pareja, así que no conviene esperar a que «primero se cure»."
    ],
    inc: [
      "Sobre el TLP según la edad|En la vejez tienden a aumentar la impulsividad y la autolesión|La prevalencia en la adolescencia ronda el 3 %|Los servicios accesibles y pensados para jóvenes aportan mucho|Es al revés: tienden a bajar la impulsividad y la autolesión y ganan peso los problemas interpersonales."
    ],
    seq: [],
    cls: [] },
  { t: "La salud del cuerpo",
    tip: "El suicidio no es el único riesgo: en los seguimientos más largos, las demás causas de muerte suman más vidas. En el McLean, a los 24 años había muerto por suicidio el 5,9 % y por otras causas el 14,0 %. En Dinamarca, la mortalidad de pacientes atendidos en hospitales fue 8,3 veces la esperada. Estos estudios no aíslan una causa. Cuidar la salud física forma parte del tratamiento, sin usar los datos como amenaza.",
    v: [
      "Temes et al. (2019)=Mortalidad a los 24 años en la muestra del McLean",
      "Kjær et al. (2020)=Registro danés de 10.545 pacientes con TLP atendidos en hospitales",
      "Mortalidad de 8,3 veces=Comparación con la población general en personas atendidas en hospital",
      "Otras causas de muerte=Más del doble que las debidas al suicidio en el McLean a los 24 años",
      "Médico de referencia=Profesional de atención primaria que conoce a la persona",
      "Atribución apresurada=Achacar un síntoma físico a la ansiedad por una etiqueta psiquiátrica",
      "Atención al sueño=Cuidado útil porque dormir mal empeora la regulación del día siguiente",
      "Papel del psicólogo=Preguntar, animar y coordinarse, sin hacer el seguimiento médico"
    ],
    g: [
      "En el McLean, a los 24 años había muerto por causas distintas del suicidio el ___.|14,0 %|5,9 %|1,4 %",
      "En el registro danés, la mortalidad fue ___ veces la esperada.|8,3|5,9|2,4",
      "Los datos daneses proceden de personas atendidas en ___.|hospitales|ambulatorios|residencias",
      "Las revisiones de tensión, peso y analítica importan sobre todo si la persona toma ___.|medicación|suplementos|infusiones",
      "La ayuda para dejar de fumar conviene ofrecerla sin ___.|reproche|permiso|compañía"
    ],
    tf: [
      "En el seguimiento de 24 años del McLean murieron más personas con TLP por suicidio que por el resto de causas.|F|Murió por suicidio el 5,9 % y por otras causas el 14,0 %, más del doble.",
      "La mortalidad del registro danés incluye todas las causas de muerte.|V",
      "Cualquier persona con TLP tiene 8,3 veces más riesgo de morir que la población general.|F|El dato es de pacientes atendidos en hospital, que suelen estar más graves, y no se aplica a cada persona.",
      "Haberse sentido juzgado en una consulta puede retrasar la vuelta al médico.|V"
    ],
    q: [
      "Jon, de 47 años, evita el centro de salud desde que le dijeron que «lo suyo era de los nervios». ¿Qué hace mejor su terapeuta?|Ensayar con él cómo explicar sus síntomas|Encargarse de su seguimiento médico|Advertirle de que el TLP acorta la vida|El psicólogo ayuda con los obstáculos emocionales y se coordina. No sustituye al médico ni usa los datos como amenaza.",
      "¿Qué concluyen los estudios de mortalidad sobre las causas?|Describen la diferencia sin aislar una causa|Atribuyen la diferencia al tabaco y al peso|Demuestran que se debe a los medicamentos|Tabaco, corazón, sueño, medicación, pobreza o mala atención son factores que es sensato vigilar, no causas aisladas.",
      "En el McLean, a los 24 años, ¿qué porcentaje de personas con otros trastornos de la personalidad había muerto por suicidio?|1,4 %|5,5 %|14,0 %|Fue del 1,4 %, frente al 5,9 % en el TLP. El 5,5 % corresponde a otras causas en ese mismo grupo.",
      "¿Qué formulación es preferible al hablar de la salud física?|«Vamos a cuidar tu cuerpo como parte del tratamiento»|«Si no cambias de hábitos, tu vida será mucho más corta»|«De tu cuerpo hablaremos cuando ya estés bien del todo»|Asustar no indica qué hacer. Es mejor incluir el cuerpo en el plan y empezar por lo que resulte más fácil."
    ],
    inc: [
      "Sobre la salud física en el plan de tratamiento|Conviene dejarla para cuando los síntomas hayan remitido|Incluye preguntas respetuosas sobre salud sexual|Contempla una actividad física posible y agradable|El cuidado de la salud física forma parte del tratamiento del TLP, no es un añadido posterior."
    ],
    seq: [],
    cls: [] }
] },
{ n: 10, t: "Autolesión y conducta suicida", cap: 4, pir: "media", mods: [
  { t: "Distinguir sin restar importancia",
    tip: "La autolesión sin intención suicida y el intento se diferencian por la intención de morir, no por la gravedad física. Se relacionan, pueden darse en la misma persona y las dos exigen preguntar y actuar. La ambivalencia se trata como posible riesgo. Una autolesión no basta para diagnosticar un TLP. En España, el 024 atiende la conducta suicida las 24 horas, y el 112, las emergencias.",
    v: [
      "Ideación suicida=Pensamientos sobre la propia muerte o el suicidio, con o sin plan",
      "Autolesión sin intención suicida=Daño que la persona se causa a propósito sin querer morir",
      "Intento de suicidio=Conducta contra uno mismo con alguna intención de morir, aunque sea parcial",
      "Ambivalencia=Respuestas como «no lo sé» sobre la intención, que se tratan como posible riesgo",
      "024=Teléfono español gratuito de atención a la conducta suicida, 24 horas y con chat",
      "112=Teléfono al que se llama ante una emergencia",
      "Criterio 5=Reúne en el DSM-5-TR la conducta suicida recurrente y la autolesión",
      "«Murió por suicidio»=Expresión respetuosa recomendada para los informes"
    ],
    g: [
      "La diferencia central entre autolesión sin intención suicida e intento es la ___.|intención|gravedad|frecuencia",
      "La autolesión sin intención suicida ___ el riesgo de un intento posterior.|aumenta|reduce|descarta",
      "En España, el teléfono gratuito de atención a la conducta suicida es el ___.|024|112|010",
      "En un informe es preferible escribir «conducta autolesiva» y describir su ___.|función|parecido|edad",
      "La autolesión y la conducta suicida se recogen en el criterio ___ del TLP.|5|4|9"
    ],
    tf: [
      "Una conducta con una intención de morir parcial o ambivalente puede ser un intento de suicidio.|V",
      "Una lesión leve permite descartar que hubiera intención suicida.|F|La diferencia está en la intención, no en la gravedad física. Hay que preguntar con claridad.",
      "Hay personas con TLP que nunca se han autolesionado.|V",
      "Preguntar «no estarás pensando en una tontería, ¿verdad?» facilita que la persona hable.|F|Las fórmulas que esperan un «no» cierran la conversación. Conviene preguntar de forma abierta y directa."
    ],
    q: [
      "Andrea, de 16 años, cuenta a la orientadora que se autolesionó y que no quería morir. ¿Cuál es el paso más adecuado?|Preguntarle también por el suicidio|Prometerle que guardará el secreto|Anotar que cumple criterios de TLP|Pueden darse ambas en la misma persona. No se promete secreto ni se diagnostica a partir de una autolesión.",
      "A la pregunta sobre si quería morir, un hombre de 50 años responde «me daba igual». ¿Cómo debe entenderse?|Como un posible riesgo de suicidio|Como una falta de sinceridad|Como una ausencia de intención|La ambivalencia es información y conviene tratarla como posible riesgo, no como falta de sinceridad.",
      "¿Qué afirmación sobre el criterio 5 es correcta?|No es obligatorio para el diagnóstico|Se cumple solo si hubo un intento|Basta por sí mismo para diagnosticar|Es uno de los nueve criterios e incluye conducta suicida y autolesiva. Ninguna de ellas es obligatoria ni suficiente.",
      "¿Qué pregunta explora mejor la intención?|«¿Había alguna parte de ti que quería morir?»|«No pensarías en hacer una tontería, ¿verdad?»|«¿Te das cuenta de lo que sufre tu familia?»|Es clara y admite la ambivalencia. Las otras esperan un «no» o añaden culpa."
    ],
    inc: [
      "Sobre la autolesión y el intento|Son grados distintos de una misma escala de gravedad física|Pueden darse en la misma persona con pocos días de diferencia|Distinguirlas no equivale a ordenarlas por importancia|Se diferencian por la intención y por la función más frecuente, no por la gravedad física."
    ],
    seq: [],
    cls: [
      "Conceptos según la intención|Autolesión sin intención suicida: daño a propósito sin querer morir; su función más frecuente es regular la emoción|Intento de suicidio: hay alguna intención de morir; la intención puede ser ambivalente|Ideación suicida: pensamientos sobre la propia muerte; puede incluir o no un plan"
    ] },
  { t: "Para qué sirve la autolesión",
    tip: "Entender la función no es aprobar la conducta, sino el paso previo para encontrar otra respuesta. Klonsky (2007) revisó 18 estudios: la regulación emocional tuvo el apoyo más sólido, el autocastigo un apoyo fuerte y las demás funciones, modesto. El alivio explica la repetición por refuerzo negativo. Es falso que sea «para llamar la atención»: muchas autolesiones se ocultan y, si hay un mensaje, suele ser una petición de ayuda.",
    v: [
      "Función de la conducta=Lo que se consigue con ella, como aliviarse o castigarse",
      "Klonsky (2007)=Revisión de 18 estudios sobre los motivos de la autolesión",
      "Regulación emocional=Función con más apoyo: malestar intenso antes y alivio después",
      "Autocastigo=Función con apoyo fuerte, ligada a la ira o el desprecio hacia uno mismo",
      "Influencia en otros=Función con apoyo modesto que rara vez explica por sí sola la conducta",
      "Refuerzo negativo=Una conducta se repite porque retira un malestar",
      "Tolerancia al malestar=Habilidades útiles si la función es bajar la activación",
      "Anclarse en el presente=Aprendizaje útil si la función es salir de la disociación"
    ],
    g: [
      "La función de la autolesión con el apoyo más sólido es ___.|regular la emoción|influir en otros|buscar sensaciones",
      "En la revisión de Klonsky, el autocastigo tuvo un apoyo ___.|fuerte|modesto|nulo",
      "La repetición por el alivio que sigue a la conducta se explica por el refuerzo ___.|negativo|positivo|social",
      "En la muestra del McLean, se había autolesionado alguna vez el ___ de los pacientes ingresados con TLP.|91 %|52 %|37 %",
      "Si la persona se castiga, el trabajo se orienta a la autocrítica y la ___.|vergüenza|disociación|impulsividad"
    ],
    tf: [
      "En una misma persona pueden coincidir varias funciones y cambiar con el tiempo.|V",
      "El 91 % de todas las personas con TLP se ha autolesionado alguna vez.|F|El dato procede de personas ingresadas en el McLean y no vale para todas las que tienen TLP.",
      "En la muestra ingresada del McLean, el 37 % de quienes se habían autolesionado empezó ya de adulto.|V",
      "La mayoría de las autolesiones se explican por el deseo de llamar la atención.|F|Es un mito. Influir en otros tuvo un apoyo modesto y muchas autolesiones se ocultan."
    ],
    q: [
      "Iker, de 24 años, se autolesiona tras críticas, con la idea «soy un desastre» y asco hacia sí mismo, y no lo cuenta. ¿Qué función parece principal?|Castigarse y rebajar la vergüenza|Influir en la conducta de su familia|Buscar sensaciones o marcar límites|La crítica, el desprecio hacia sí mismo y el secreto apuntan al autocastigo, no a un mensaje para los demás.",
      "Una mujer de 45 años dice: «Me sentía irreal y quería volver». ¿Qué ayuda encaja mejor con esa función?|Aprender a anclarse en el presente|Practicar cómo pedir ayuda a otros|Trabajar la autocrítica y la culpa|La función es salir de la disociación. Comprenderla orienta la ayuda que se ofrece.",
      "¿Por qué la autolesión se repite pese a sus costes?|Porque retira de momento un malestar|Porque añade una recompensa social|Porque resuelve el problema original|Es refuerzo negativo. El problema original sigue ahí, y la vergüenza posterior puede disparar otra crisis.",
      "Si una autolesión contiene un mensaje para otros, ¿qué respuesta es la más sensata?|Enseñar a pedir ayuda y atenderla|Ignorar la conducta para no premiarla|Pactar un castigo si vuelve a ocurrir|Suele ser una petición de ayuda que no encontró otras palabras. Ignorarla puede ocultar un riesgo de suicidio."
    ],
    inc: [
      "Sobre la revisión de Klonsky (2007)|Reunió solo estudios de personas con TLP|Dio un apoyo modesto a la función de frenar el suicidio|Encontró malestar antes de la conducta y alivio después|Reunió 18 estudios de poblaciones diversas, no solo de personas con TLP."
    ],
    seq: [],
    cls: [
      "Apoyo en la revisión de Klonsky (2007)|Sólido o fuerte: regular la emoción; castigarse|Modesto: salir de la disociación; influir en otros; frenar el suicidio; buscar sensaciones"
    ] },
  { t: "El riesgo de suicidio",
    tip: "En el metaanálisis de Lak et al. (2025), con muestras sobre todo clínicas, murió por suicidio en torno al 6 %. El «hasta el 10 %» procede de estudios retrospectivos. El riesgo es alto, pero la gran mayoría no muere por suicidio. Los intentos previos se asocian a más riesgo, no a menos. Las escalas no bastan para predecir en una persona concreta, y es útil preguntar qué ha cambiado respecto al nivel habitual.",
    v: [
      "Lak et al. (2025)=Metaanálisis de 35 estudios y 34.832 personas con TLP",
      "Estudios retrospectivos=Origen de la cifra de mortalidad por suicidio de «hasta el 10 %»",
      "Estudios de seguimiento=Miran hacia delante y dan una muerte por suicidio del 3 al 6 %",
      "Pompili et al. (2005)=Hallaron más riesgo en las primeras fases del seguimiento",
      "Black et al. (2004)=Advierten de que muchos intentos no indican poco deseo de morir",
      "Riesgo crónico=Nivel habitual de pensamientos de suicidio de esa persona",
      "Riesgo agudo=Lo que hoy ha cambiado respecto al nivel de otras semanas",
      "Escalas de riesgo=Ordenan la conversación, pero no deciden por sí solas"
    ],
    g: [
      "Según Lak et al. (2025), ha hecho algún intento de suicidio el ___ de las personas con TLP estudiadas.|52 %|80 %|6 %",
      "El metaanálisis reciente sitúa la muerte por suicidio en torno al ___.|6 %|10 %|15 %",
      "Pompili et al. hallaron más riesgo en las ___ fases del seguimiento.|primeras|últimas|intermedias",
      "Las muestras del metaanálisis de Lak et al. son sobre todo ___.|clínicas|escolares|laborales",
      "El riesgo agudo se valora comparándolo con el riesgo ___ de la persona.|crónico|familiar|genético"
    ],
    tf: [
      "La gran mayoría de las personas con TLP no muere por suicidio.|V",
      "Quien ha hecho muchos intentos tiene poco deseo de morir.|F|Es un error peligroso: los intentos previos se asocian a un riesgo mayor y la repetición no protege.",
      "Una puntuación baja en una escala de riesgo permite dar el alta con seguridad.|F|Las escalas no aciertan lo suficiente en el caso individual y no deben decidir por sí solas.",
      "La desesperanza y el consumo de sustancias figuran entre los factores asociados a un riesgo mayor.|V"
    ],
    q: [
      "Mercedes, de 58 años, repite su frase habitual, «no me importaría no estar», pero su hermana se muda y ha vuelto a beber. ¿Qué indica?|Un riesgo agudo sobre el crónico|Un riesgo crónico sin cambios|Un riesgo menor por costumbre|La frase es la de siempre, pero su situación no. Lo decisivo es qué ha cambiado respecto al nivel habitual.",
      "Un texto afirma que muere por suicidio «hasta el 10 %». ¿De dónde procede esa cifra?|De estudios retrospectivos|De metaanálisis recientes|De seguimientos largos|Los estudios que siguen a los pacientes hacia delante dan del 3 al 6 %, y el metaanálisis reciente, en torno al 6 %.",
      "¿Qué implicación práctica tiene el hallazgo de Pompili et al.?|No dejar huecos al inicio ni tras un alta|Esperar a la estabilización para intervenir|Espaciar las citas en las primeras semanas|Encontraron más riesgo en las primeras fases del seguimiento, lo que apoya una atención continuada.",
      "Alguien piensa en el suicidio desde hace años. ¿Qué pregunta informa mejor sobre hoy?|«¿En qué se diferencia hoy de otras semanas?»|«¿Sigues pensando en ello como siempre?»|«¿Cuántos años hace que piensas en ello?»|Primero se conoce el nivel habitual y después se pregunta qué ha cambiado."
    ],
    inc: [
      "Sobre los datos de suicidio en el TLP|Los porcentajes no dependen de a quién se estudia|La ideación suicida ronda el 80 % en el metaanálisis|El margen de la muerte por suicidio va del 4 al 8 %|Los porcentajes varían según a quién se estudia y durante cuánto tiempo. Las muestras clínicas reúnen a las personas más graves."
    ],
    seq: [],
    cls: [] },
  { t: "Responder y planificar la seguridad",
    tip: "La respuesta a una autolesión empieza por la calma y la atención física. Después se pregunta por la intención y la función, sin sermón, premio ni castigo, y más tarde se hace el análisis en cadena. El plan de seguridad de Stanley y Brown tiene seis pasos, es concreto y se revisa tras cada crisis. No es un contrato de no suicidio ni sustituye al tratamiento, y faltan ensayos aleatorizados en el TLP.",
    v: [
      "Plan de seguridad=Seis pasos escritos con la persona antes de la siguiente crisis",
      "Stanley y Brown=Autores del plan de seguridad",
      "Contrato de no suicidio=Promesa de no hacerse daño que no dice qué hacer en una crisis",
      "Análisis en cadena=Reconstrucción posterior de los pasos para ver dónde cabía otra salida",
      "Contacto previsible=Atención que se ofrece también cuando la persona está bien",
      "Señales de alerta=Primer paso del plan, propio de cada persona",
      "Entorno seguro=Sexto paso del plan, acordado con calma",
      "Stanley et al. (2018)=Estudio de cohortes con veteranos atendidos en urgencias"
    ],
    g: [
      "El plan de seguridad de Stanley y Brown consta de ___ pasos.|seis|cuatro|nueve",
      "El primer paso del plan de seguridad son las ___.|señales de alerta|personas y lugares|llamadas a urgencias",
      "El análisis en cadena se hace cuando baja la ___.|activación|medicación|confianza",
      "El estudio de Stanley et al. (2018) fue de cohortes, sin asignación ___.|al azar|por edad|por sexo",
      "El plan de seguridad se revisa después de cada ___.|crisis|receta|alta"
    ],
    tf: [
      "En el estudio de Stanley et al. (2018) con veteranos, la conducta suicida a los seis meses fue del 3,03 % con plan y llamadas y del 5,29 % con la atención habitual.|V",
      "El contrato de no suicidio es otro nombre del plan de seguridad.|F|El contrato es una promesa. El plan ofrece pasos concretos para una crisis.",
      "Hacer esperar a quien se ha autolesionado «para que aprenda» es un castigo que daña la confianza.|V",
      "La eficacia del plan de seguridad en el TLP está demostrada con ensayos aleatorizados.|F|Faltan esos ensayos: el estudio de Stanley et al. (2018) era de cohortes, con veteranos, y no específico del TLP."
    ],
    q: [
      "Bruno, de 31 años, usó dos pasos de su plan en una mala noche. ¿Qué conviene preguntarle en la siguiente visita?|Qué ayudó, qué sobró y qué cambiar|Por qué no cumplió todos los pasos|Si promete usar el plan completo|El plan se prueba y se revisa tras cada crisis. No es un examen de cumplimiento ni una promesa.",
      "¿Qué anotación es más útil en un plan de seguridad?|«Pasear a la perra por el parque»|«Distraerme con cualquier cosa»|«Llamar a alguien de confianza»|Un buen plan es concreto. Las otras dos anotaciones son vagas y no dicen qué hacer ni a quién llamar.",
      "Un joven solo recibe atención de su equipo cuando se hace daño. ¿Cómo se corrige?|Con contacto previsible cuando está bien|Con menos atención cuando se hace daño|Con avisos de alta si vuelve a hacerlo|Atender peor o amenazar con el alta son castigos. Lo útil es ofrecer contacto que no dependa del daño.",
      "¿Qué lógica sigue el orden de los pasos del plan de seguridad?|De los recursos propios a la ayuda de otros|De los servicios de urgencia a la familia|De la ayuda profesional a la que uno se da|Va de lo que la persona puede hacer sola a la ayuda de otros, y añade un entorno más seguro."
    ],
    inc: [
      "Sobre la respuesta a una autolesión|El análisis en cadena se hace antes de atender la lesión|La lesión se atiende con el mismo respeto que cualquier otra|Se evitan tanto los reproches como los castigos|El análisis en cadena llega más tarde, cuando baja la activación. Antes van la calma y la atención física."
    ],
    seq: [
      "Los seis pasos del plan de seguridad|Señales de alerta>Recursos propios>Personas y lugares>A quién pedir ayuda>Profesionales y servicios>Entorno seguro"
    ],
    cls: [
      "Plan o contrato|Plan de seguridad: seis pasos; se escribe con la persona; se revisa tras cada crisis|Contrato de no suicidio: promesa de no hacerse daño; puede llevar a ocultar una recaída; no dice qué hacer en una crisis"
    ] }
] },
{ n: 11, t: "Lo que acompaña y lo que se confunde", cap: 4, pir: "media", mods: [
  { t: "Casi nunca viene solo",
    tip: "La comorbilidad es la norma en el TLP. A lo largo de la vida, los trastornos de ansiedad aparecen en el 85 %, los del ánimo en el 83 % y los de consumo en el 78 %, pero eso no significa que estén presentes hoy. El reparto cambia según el sexo y no debe usarse como filtro. Al tratar el TLP, la depresión suele mejorar, y exigir abstinencia completa antes de ayudar deja a muchas personas sin atención.",
    v: [
      "Comorbilidad=Presencia de más de un trastorno en la misma persona",
      "Trastornos de ansiedad=Los más frecuentes junto al TLP a lo largo de la vida, con un 85 %",
      "Trastornos del ánimo=Acompañan al TLP en el 83 % de las personas a lo largo de la vida",
      "Consumo de sustancias=Presente en el 78 % a lo largo de la vida y más frecuente en hombres",
      "Trastornos alimentarios=Más frecuentes en las mujeres ingresadas con TLP",
      "Cifra de toda la vida=Dato que no informa de lo que está presente en este momento",
      "Depresión en el TLP=Suele teñirse de vacío, ira y soledad",
      "Modelos dimensionales=Describen gravedad y rasgos en vez de acumular etiquetas"
    ],
    g: [
      "Los trastornos más frecuentes junto al TLP a lo largo de la vida son los de ___.|ansiedad|consumo|alimentación",
      "Entre 379 pacientes ingresados con TLP, el TEPT era común, pero no ___.|universal|tratable|evaluable",
      "En esa muestra ingresada, el consumo de sustancias fue más frecuente en ___.|los hombres|las mujeres|los mayores",
      "Al tratar el TLP, la depresión suele ___.|mejorar|agravarse|mantenerse",
      "Ante el consumo y el TLP, lo sensato es ___ los dos tratamientos.|coordinar|alternar|aplazar"
    ],
    tf: [
      "Los porcentajes de la comorbilidad suman más de 100 porque los trastornos se solapan.|V",
      "Que el 85 % presente ansiedad a lo largo de la vida significa que la tiene en la actualidad.|F|Significa que la ha tenido en algún momento, no que esté presente hoy.",
      "Antes de ofrecer ayuda para el TLP hay que exigir la abstinencia completa.|F|Deja a muchas personas entre dos servicios. Lo sensato es coordinar los dos tratamientos.",
      "Atribuir todo al TLP puede dejar sin tratar una depresión grave.|V"
    ],
    q: [
      "Hugo, de 33 años, trae cuatro informes: depresión, ansiedad, alcohol y rasgos impulsivos. ¿Qué ayuda más a ordenar el caso?|Contar una semana mala de principio a fin|Tratar cada diagnóstico en un servicio|Esperar a que deje el alcohol del todo|La secuencia muestra qué sostiene al resto y permite un plan que atienda a la vez el alcohol y lo que lo dispara.",
      "Ante una lista larga de diagnósticos, ¿qué pregunta va primero?|Qué es urgente|Qué es más frecuente|Qué es más antiguo|Primero lo urgente, después lo que sostiene al resto y, por último, lo que tiene un tratamiento propio.",
      "¿Qué hallaron Zimmerman et al. (2005) en pacientes con algún trastorno de la personalidad?|Que la mayoría recibía más de uno|Que el TLP explicaba los demás|Que casi todos recibían solo uno|La mayoría recibía más de un trastorno de la personalidad. Es un argumento a favor de lo dimensional.",
      "¿Cómo conviene usar las diferencias de comorbilidad según el sexo?|Para preguntar más cosas|Para descartar diagnósticos|Para elegir el fármaco|Ayudan si sirven para preguntar más y estorban si se convierten en un filtro que tapa un TLP."
    ],
    inc: [
      "Sobre las explicaciones de la comorbilidad|Está probado que el TLP causa los demás trastornos|Hay vulnerabilidades genéticas y ambientales compartidas|Los manuales separan síntomas que se parecen|Hay varias explicaciones compatibles: vulnerabilidades comunes, un problema que favorece otro y límites de las categorías."
    ],
    seq: [
      "Tres preguntas ante varios diagnósticos|Qué es urgente>Qué sostiene al resto>Qué tiene un tratamiento propio que no debe esperar"
    ],
    cls: [] },
  { t: "Trastorno bipolar y TDAH",
    tip: "En el trastorno bipolar hay episodios de días o semanas con cambios de energía y menos necesidad de dormir. En el TLP, el ánimo cambia en horas y suele responder a algo relacional. El TDAH empieza en la infancia y aparece en varios ámbitos. Pueden coexistir: cerca de una de cada cinco personas con TLP tiene también trastorno bipolar. La desregulación emocional no es exclusiva del TLP.",
    v: [
      "Trastorno bipolar=Episodios de manía o hipomanía y de depresión de días o semanas",
      "Hipomanía=Periodo de ánimo y energía elevados, menos grave que la manía, con poco sueño",
      "Episodio=Periodo con principio y fin, distinto del funcionamiento habitual",
      "Reactividad del ánimo=Cambios emocionales de horas en respuesta a sucesos, a menudo relacionales",
      "TDAH=Inatención e inquietud desde la infancia, en varios ámbitos",
      "Desregulación emocional=Dificultad para modular emociones, no exclusiva del TLP",
      "Fornaro et al. (2016)=Metaanálisis sobre la coexistencia de TLP y trastorno bipolar",
      "Autismo=Diferencias sociales desde la infancia, rutinas y sensibilidad sensorial"
    ],
    g: [
      "En el TLP, los cambios de ánimo suelen durar ___.|horas|semanas|meses",
      "Dormir muy poco durante días sin sentir cansancio orienta hacia ___.|la manía|el TLP|el TDAH",
      "Según Fornaro et al., tenía también trastorno bipolar el ___ de las personas con TLP.|18,5 %|30,2 %|52 %",
      "La inatención que apunta a TDAH está presente desde la ___.|infancia|juventud|ruptura",
      "Entre 460 adultos con TDAH, la desregulación emocional afectaba a ___.|dos de cada tres|uno de cada cinco|uno de cada diez"
    ],
    tf: [
      "El TLP y el trastorno bipolar son diagnósticos excluyentes.|F|Pueden coexistir: ocurre en cerca de uno de cada cinco casos.",
      "La impulsividad aparece tanto en el TLP como en el TDAH.|V",
      "El TLP es una bipolaridad mal diagnosticada.|F|Son dos trastornos diferentes, y la mayoría de las personas con TLP no tiene trastorno bipolar.",
      "Entre las crisis del TLP suelen persistir el vacío, las dudas de identidad y el miedo al abandono.|V"
    ],
    q: [
      "Vicente, de 41 años, tiene un diagnóstico de bipolar. Su línea del tiempo muestra cambios de dos o tres horas tras discusiones, sin semanas de energía desbordante. ¿Qué sugiere?|Reevaluar, porque apunta a un TLP|Mantener el diagnóstico de bipolar|Cambiarlo por un diagnóstico de TDAH|La duración en horas y la reactividad relacional orientan al TLP. La medicación se revisa con la psiquiatra y sin prisas.",
      "Una mujer de 26 años pasó nueve días con mucha energía, casi sin dormir y sin cansancio, y todos lo notaron. ¿Qué orienta?|Un episodio de tipo bipolar|Una crisis relacional del TLP|Una inquietud propia del TDAH|Los días seguidos de energía elevada con poca necesidad de sueño sugieren un episodio.",
      "¿Qué dato inclina hacia el TLP frente al TDAH?|El miedo intenso al abandono|La impulsividad bajo tensión|La desregulación emocional|El miedo al abandono, la autolesión y la identidad inestable apuntan a TLP. Los otros dos rasgos aparecen en ambos.",
      "¿Qué riesgo tiene llamar TLP a un trastorno bipolar?|Dejar sin tratar episodios graves|Retrasar la psicoterapia indicada|Recibir años de medicación de más|Los otros dos costes son los del error contrario, llamar bipolar a un TLP."
    ],
    inc: [
      "Sobre el diagnóstico diferencial|La desregulación emocional es exclusiva del TLP|Un rasgo aislado no decide entre los cuadros|En algunas mujeres el autismo se ha confundido con el TLP|La desregulación emocional también es frecuente en el TDAH, así que no decide por sí sola."
    ],
    seq: [],
    cls: [
      "Qué orienta a cada cuadro|TLP: cambios de ánimo en horas; reacción a lo relacional; miedo al abandono|Trastorno bipolar: episodios de días o semanas; energía con poco sueño; cambio sin motivo claro|TDAH: inatención desde la infancia; inatención en varios ámbitos; inquietud que viene de la niñez"
    ] },
  { t: "Trauma y TEPT complejo",
    tip: "El TEPT complejo de la CIE-11 exige exposición traumática y los tres grupos de síntomas del TEPT, más problemas de emoción, imagen de sí y relaciones. Su autoconcepto es negativo y estable, y en las relaciones predomina la distancia. En el TLP, el trauma es frecuente, no necesario, la imagen de sí cambia y hay esfuerzos por evitar el abandono. Son cuadros distintos que pueden coexistir, aunque se debate hasta qué punto se separan.",
    v: [
      "TEPT complejo=Diagnóstico CIE-11: TEPT más problemas de emoción, imagen de sí y relaciones",
      "Síntomas del TEPT=Reexperimentación, evitación y sensación de amenaza actual",
      "Exposición traumática=Requisito del TEPT complejo que no es necesario en el TLP",
      "Autoconcepto estable y negativo=«No valgo nada», siempre, propio del TEPT complejo",
      "Evitación del abandono=Esfuerzos propios del TLP que ayudan a diferenciarlo",
      "Cloitre et al. (2014)=Hallaron grupos distintos en 280 mujeres con abuso en la infancia",
      "Jowett et al. (2020)=Hallaron grupos con síntomas mezclados en 195 personas",
      "Ford y Courtois (2021)=Concluyen que son cuadros distintos y que a veces se dan juntos"
    ],
    g: [
      "En el TEPT complejo, la imagen de sí tiende a ser negativa y ___.|estable|cambiante|idealizada",
      "En las relaciones del TEPT complejo predomina la ___.|distancia|intensidad|inestabilidad",
      "En la encuesta de Pagura et al., tenía también TEPT el ___ de las personas con TLP.|30,2 %|24,2 %|70 %",
      "La CIE-11 exige para el TEPT complejo los ___ grupos de síntomas del TEPT.|tres|dos|cinco",
      "Uno de los síntomas que inclinaba hacia el TLP en Cloitre et al. fue la ___.|impulsividad|reexperimentación|hipervigilancia"
    ],
    tf: [
      "En la encuesta estadounidense de Pagura et al., la mayoría de las personas con TLP no tenía TEPT.|V",
      "Un diagnóstico de TLP permite deducir que hubo un trauma.|F|El trauma es frecuente en el TLP, pero no necesario, y no debe deducirse del diagnóstico.",
      "El TEPT complejo es el nombre que la CIE-11 da al TLP.|F|Es un cuadro distinto, con exposición traumática y síntomas de TEPT, que puede coexistir con el TLP.",
      "Tener TLP no es motivo para quedar excluido del tratamiento del trauma.|V"
    ],
    q: [
      "Salma, de 38 años, sufrió violencia. Tiene pesadillas, evita su antiguo barrio, se siente «rota» siempre igual y prefiere no acercarse a nadie. ¿Qué encaja mejor?|Un TEPT complejo|Un TLP sin trauma|Un trastorno bipolar|Hay trauma, síntomas de TEPT, imagen negativa y estable y distancia en las relaciones.",
      "Eva, de 35 años, vivió violencia y no reexperimenta. Pasa de adorar a sus amigas a sentirse traicionada, no sabe quién es y teme que se vayan. ¿Qué encaja mejor?|Un TLP|Un TEPT complejo|Un TEPT simple|Sin reexperimentación no se cumple el TEPT. La inestabilidad y el miedo al abandono orientan al TLP.",
      "Una persona prefiere el nombre «TEPT complejo» porque le parece menos estigmatizante. ¿Qué es lo más prudente?|Combatir el estigma sin usar una etiqueta inexacta|Cambiar la etiqueta por la que resulte más amable|Usar las dos etiquetas para no tener que decidir|Si el estigma es el problema, hay que combatirlo, no esquivarlo con un diagnóstico que no corresponde.",
      "¿Qué se debate sobre el TEPT complejo y el TLP?|Hasta qué punto se separan|Si el trauma existe en el TLP|Si la CIE-11 recoge el primero|Cloitre et al. hallaron grupos diferenciados, y Jowett et al., síntomas mezclados."
    ],
    inc: [
      "Sobre la coincidencia de TEPT y TLP|Con ambos, la calidad de vida era similar a la de tener solo uno|Con ambos había más intentos de suicidio que con uno solo|Hay terapias estudiadas para tratar las dos cosas|En Pagura et al. (2010), con los dos cuadros la calidad de vida era peor y había más intentos de suicidio."
    ],
    seq: [],
    cls: [
      "TEPT complejo o TLP|TEPT complejo: exposición traumática obligatoria; imagen de sí negativa y estable; distancia en las relaciones|TLP: trauma frecuente, no necesario; imagen de sí cambiante; esfuerzos por evitar el abandono"
    ] },
  { t: "Diferenciar paso a paso",
    tip: "La primera regla es dibujar la línea del tiempo: un trastorno de la personalidad es un patrón persistente, y un episodio tiene principio y fin. La segunda es no diagnosticar solo en plena crisis ni en intoxicación, aunque la evaluación debe completarse después. Oír voces bajo estrés no implica esquizofrenia. La reacción del profesional no es un criterio. Un buen diagnóstico diferencial cambia el plan.",
    v: [
      "Diagnóstico diferencial=Método para distinguir cuadros parecidos o reconocer que coexisten",
      "Línea del tiempo=Registro ordenado de hechos vitales y síntomas, con inicio y duración",
      "Trastorno de la personalidad=Patrón persistente y presente en contextos diversos",
      "«Valorar TLP»=Anotación adecuada en urgencias, con una explicación del motivo",
      "Ideas paranoides del TLP=Desconfianza breve y ligada al estrés",
      "Sesgo por la reacción propia=Trampa de tomar la irritación del profesional como un criterio",
      "Sesgo por el sexo=Trampa de pensar solo en antisocial o consumo ante un hombre",
      "Diagnóstico útil=El que cambia el plan de lo que se va a hacer"
    ],
    g: [
      "La primera regla del diagnóstico diferencial es dibujar la ___.|línea del tiempo|escala de riesgo|lista de fármacos",
      "Un inicio en la adolescencia o la juventud orienta hacia ___.|el TLP|el TDAH|el autismo",
      "Ante la duda, orienta más la línea del tiempo que la ___ de la crisis.|intensidad|duración|fecha",
      "Un cuadro que empieza a partir de un hecho concreto hace pensar en ___.|reacciones al trauma|TDAH en adultos|rasgos del autismo",
      "En el TLP, las ideas paranoides son breves y ligadas al ___.|estrés|sueño|carácter"
    ],
    tf: [
      "Si se cumplen dos cuadros, se anotan los dos y se decide por dónde empezar.|V",
      "Oír voces en un momento de angustia descarta el TLP e indica esquizofrenia.|F|Puede ocurrir en el TLP bajo estrés. Se pregunta por la duración, el contexto y la convicción.",
      "Una crisis intensa en urgencias basta para confirmar un TLP.|F|Confirmarlo exige más tiempo y otra entrevista. En urgencias se puede escribir «valorar TLP».",
      "Dejar la duda sin completar la evaluación tras la crisis también es un error.|V"
    ],
    q: [
      "Nadia, de 19 años, llega a urgencias tras una ruptura, ha bebido y dice que oye una voz. ¿Qué es lo más prudente?|Atender la seguridad y evaluar después|Confirmar un TLP antes de darle el alta|Diagnosticar una psicosis y derivarla|La intoxicación y la crisis distorsionan la valoración. La ayuda empieza ese día y la evaluación se completa después.",
      "Un clínico piensa en TLP porque un paciente de 60 años le irrita. ¿Qué error comete?|Usar su reacción como criterio|Ignorar la edad del paciente|Confundir episodio y patrón|«Me irrita, luego es TLP» es una trampa: la reacción del profesional no es un criterio.",
      "¿Qué distingue un trastorno de la personalidad de un episodio?|Es un patrón persistente en varios contextos|Tiene un principio y un fin reconocibles|Alcanza una mayor intensidad en las crisis|El episodio tiene principio y fin. El trastorno de la personalidad es persistente y aparece en contextos diversos.",
      "¿Cómo se reconoce un buen diagnóstico diferencial?|Porque modifica lo que se va a hacer|Porque deja un único diagnóstico|Porque se cierra en la primera visita|Si la conclusión no cambia el plan, probablemente falta algo. Pueden anotarse dos cuadros si se cumplen."
    ],
    inc: [
      "Sobre los sesgos del evaluador|La duda sobre la orientación sexual prueba una identidad alterada|Un diagnóstico previo puede ser erróneo o incompleto|Una autolesión puede deberse a depresión, trauma o autismo|La diversidad sexual no es un síntoma ni demuestra una alteración de la identidad."
    ],
    seq: [
      "Pasos del diagnóstico diferencial|Descartar lo urgente o médico>Desde cuándo ocurre>Cuánto dura cada cambio>Qué lo dispara>Qué queda entre crisis>Decidir si es uno, otro o los dos"
    ],
    cls: [] }
] },
{ n: 12, t: "Evaluar con método y con respeto", cap: 5, pir: "media", mods: [
  { t: "Un recorrido en seis pasos",
    tip: "Diagnosticar exige comprobar un patrón: inicio temprano, persistencia, contextos distintos y sufrimiento o deterioro. El recorrido va del motivo y la seguridad a la devolución, pasando por la historia, la entrevista semiestructurada, lo que acompaña y la vida diaria. La seguridad se revisa en todo el proceso. Se pregunta por el trauma con permiso, y en plena crisis se cuida el riesgo y se aplaza la conclusión.",
    v: [
      "Motivo y seguridad=Primer paso: qué trae a la persona hoy y si hay riesgo",
      "Historia y cronología=Segundo paso: situar cada cambio en una fecha",
      "Entrevista semiestructurada=Tercer paso: recorrer criterio a criterio y pedir ejemplos",
      "Lo que acompaña=Cuarto paso: depresión, ansiedad, trauma, bipolar, TDAH, consumo y salud",
      "Vida diaria=Quinto paso: cómo funciona, con quién cuenta y qué se le da bien",
      "Devolución y plan=Último paso: explicar lo hallado y decidir juntos cómo seguir",
      "Patrón=Inicio temprano, persistencia, varios contextos y sufrimiento o deterioro",
      "Informante cercano=Persona que aporta otra mirada si quien consulta lo desea"
    ],
    g: [
      "El recorrido de evaluación empieza por el motivo de consulta y la ___.|seguridad|devolución|entrevista",
      "Por el trauma se pregunta con permiso y sin forzar ___.|detalles|citas|firmas",
      "La seguridad se revisa ___ de la evaluación.|en todo el proceso|solo al principio|solo al final",
      "Situar cada cambio en una fecha ayuda a separar un patrón estable de un ___.|episodio|criterio|rasgo",
      "En el tercer paso se recorren los criterios y se piden ___ concretos.|ejemplos|permisos|informes"
    ],
    tf: [
      "En plena crisis conviene cuidar la seguridad y dejar la conclusión diagnóstica para más adelante.|V",
      "Un síntoma llamativo, como una autolesión, es prueba suficiente de TLP.|F|Es un criterio posible, no una prueba suficiente. Hay que comprobar un patrón.",
      "El abuso en la infancia puede deducirse a partir del diagnóstico de TLP.|F|Muchas personas con TLP han sufrido adversidad, pero no todas, así que no se deduce.",
      "Los hombres y las personas mayores pueden quedar sin evaluar por no encajar en la imagen típica.|V"
    ],
    q: [
      "Tomás, de 61 años, llega derivado por «mal carácter» y la psicóloga nota malestar ante él. ¿Qué debe hacer ella con ese malestar?|No usarlo como dato diagnóstico|Tomarlo como indicio de un TLP|Derivar el caso a otro servicio|Diagnosticar por lo que siente el profesional habla del clínico, no de la persona. Hay que preguntar por su historia.",
      "Una mujer acude en plena ruptura y tras haber bebido. ¿Qué se hace con la evaluación?|Recoger datos y aplazar la conclusión|Fijar el diagnóstico en esa entrevista|Aplazar toda la atención a otro día|Se recoge información y se cuida la seguridad. En ese estado casi cualquiera puede parecer impulsivo o desconfiado.",
      "¿Qué conjunto hay que comprobar para hablar de TLP?|Un patrón temprano, persistente y con deterioro|Un episodio reciente, intenso y con deterioro|Un síntoma grave, repetido y con autolesión|Se comprueba que empezó pronto, se mantiene, aparece en contextos distintos y causa sufrimiento o deterioro.",
      "¿Qué se explora en el paso de la vida diaria?|También los apoyos y lo que se le da bien|Solo los síntomas que interfieren en casa|Solo los tratamientos que ha recibido antes|Se pregunta cómo funciona la persona, con quién cuenta y qué se le da bien, no solo por las dificultades."
    ],
    inc: [
      "Sobre el recorrido de evaluación|El orden de los pasos es fijo y cada uno se cierra antes del siguiente|La autolesión y las ideas de suicidio se preguntan de forma directa|El recorrido termina con una devolución y un plan compartido|El orden es orientativo y la seguridad se revisa en todo el proceso."
    ],
    seq: [
      "Seis pasos para evaluar|Motivo y seguridad>Historia y línea del tiempo>Entrevista semiestructurada>Lo que acompaña>Vida diaria>Devolución y plan"
    ],
    cls: [] },
  { t: "Entrevistas y cuestionarios",
    tip: "Cada instrumento responde a una pregunta. El MSI-BPD criba. La SCID-5-PD, la IPDE y la DIB-R diagnostican. El BSL-23, la ZAN-BPD y la BPDSI miden gravedad y cambio. El PID-5 y la LPFS describen dimensiones, y la STIPO explora la organización de la personalidad, un concepto más amplio que el TLP. Con entrevista estructurada, el TLP se detecta más que con la entrevista libre.",
    v: [
      "MSI-BPD=Autoinforme de cribado de 10 ítems, con punto de corte de 7",
      "DIB-R=Entrevista diagnóstica validada en español con 156 pacientes y corte de 6 o más",
      "BSL-23=Autoinforme de 23 ítems que mide la gravedad y es sensible al cambio",
      "ZAN-BPD=Entrevista que puntúa los nueve criterios de 0 a 4 según la última semana",
      "BPDSI=Entrevista de gravedad que se usa en ensayos clínicos",
      "PID-5=Instrumento que recoge rasgos de personalidad",
      "LPFS=Escala del nivel de funcionamiento de la personalidad",
      "STIPO=Entrevista ligada al modelo de Kernberg sobre la organización de la personalidad"
    ],
    g: [
      "Para saber si merece la pena evaluar más se usa ___.|el MSI-BPD|la DIB-R|la BPDSI",
      "La puntuación total de la ZAN-BPD va de 0 a ___.|36|23|10",
      "La versión española de la DIB-R obtuvo una especificidad de ___.|0,94|0,81|0,69",
      "La SCID-5-PD y la IPDE son entrevistas ___.|semiestructuradas|proyectivas|de cribado",
      "La ZAN-BPD se refiere a ___.|la última semana|el último año|toda la vida"
    ],
    tf: [
      "Zimmerman y Mattia (1999) hallaron que el TLP se diagnosticaba más con entrevista estructurada que con entrevista libre.|V",
      "La STIPO es una entrevista específica para diagnosticar el TLP.|F|Explora la organización de la personalidad, que es un concepto más amplio que el TLP.",
      "Una puntuación baja en el BSL-23 basta para descartar un TLP.|F|Mide gravedad y puede reflejar una buena racha. No sustituye a la entrevista diagnóstica.",
      "El MSI-BPD se estudió con personas que ya habían recibido tratamiento.|V"
    ],
    q: [
      "Una psicóloga quiere saber si un paciente de 40 años, ya diagnosticado, mejora con la terapia. ¿Qué instrumento elige?|El BSL-23|El MSI-BPD|La IPDE|El BSL-23 mide gravedad y es sensible al cambio. El MSI-BPD criba y la IPDE diagnostica.",
      "Leire, de 17 años, sale con una chica y piensa cómo contarlo en casa. También describe cambios bruscos de metas y valores. ¿Qué debe explorar la evaluación como posible síntoma?|Los cambios de metas y valores|Las dudas sobre cómo contarlo|La relación con otra chica|Su orientación y la preocupación por contarlo no son un síntoma. Los cambios bruscos de metas y valores sí se exploran.",
      "¿Qué pregunta abre mejor el criterio de miedo al abandono?|«¿Qué te pasa si alguien tarda en contestar?»|«¿Es usted una persona muy dependiente?»|«¿Por qué necesita tanto a los demás?»|Un ejemplo cotidiano invita a pensar. Un criterio leído como una acusación produce defensa.",
      "Tras un «sí» a un criterio, ¿qué tres comprobaciones se hacen?|Desde cuándo, en qué situaciones y con qué consecuencias|Con quién, cuántas veces al día y con qué medicación|En qué fecha exacta, en qué lugar y con qué testigos|Sirven para saber si hay un patrón persistente, en contextos distintos y con deterioro."
    ],
    inc: [
      "Sobre los instrumentos del TLP|La ZAN-BPD es un autoinforme de cribado|El PID-5 encaja con los modelos dimensionales|La DIB-R tiene una versión española validada|La ZAN-BPD es una entrevista que mide gravedad: el clínico puntúa los nueve criterios en la última semana."
    ],
    seq: [],
    cls: [
      "Para qué sirve cada instrumento|Cribar: MSI-BPD|Diagnosticar: DIB-R; SCID-5-PD; IPDE|Medir gravedad y cambio: BSL-23; ZAN-BPD; BPDSI"
    ] },
  { t: "Lo que un cribado no dice",
    tip: "Un cribado selecciona a quién conviene evaluar mejor, no diagnostica. El valor predictivo positivo depende de la prevalencia. En un cálculo ilustrativo con 1.000 personas en consulta y una prevalencia del 12 %, de 229 positivos solo 97 tendrían TLP, el 42 %. Un negativo tampoco cierra la cuestión. Los falsos positivos suelen ser personas que también sufren y necesitan otra respuesta.",
    v: [
      "Cribado=Prueba breve que señala a quién conviene evaluar mejor",
      "Sensibilidad=De las personas que tienen el trastorno, cuántas dan positivo",
      "Especificidad=De las personas que no tienen el trastorno, cuántas dan negativo",
      "Valor predictivo positivo=De las personas que dan positivo, cuántas tienen el trastorno",
      "Prevalencia=Lo frecuente que es el trastorno en el lugar donde se usa la prueba",
      "Falso positivo=Persona que supera el corte sin tener el trastorno",
      "Falso negativo=Persona con el trastorno que no llega al punto de corte",
      "69,5 %=Proporción de personas con TLP en la muestra donde se estudió el MSI-BPD"
    ],
    g: [
      "En el ejemplo de 1.000 personas en consulta, tendría TLP el ___ de los positivos.|42 %|81 %|85 %",
      "Si baja la prevalencia, el valor predictivo positivo ___.|baja|sube|se mantiene",
      "En una consulta ambulatoria, la prevalencia del ejemplo es del ___.|12 %|42 %|3 %",
      "Al lector de un resultado positivo le interesa sobre todo ___.|el valor predictivo|la sensibilidad|la especificidad",
      "En el ejemplo, unas ___ personas con TLP darían negativo.|23|97|132"
    ],
    tf: [
      "El valor predictivo positivo puede cambiar aunque la sensibilidad y la especificidad sean las mismas.|V",
      "Una sensibilidad de 0,81 significa que el 81 % de quienes dan positivo tiene TLP.|F|Significa que da positivo el 81 % de quienes lo tienen. Lo otro es el valor predictivo positivo.",
      "Un resultado negativo en el cribado cierra la cuestión.|F|Hay falsos negativos. Si la historia apunta a un TLP, conviene seguir evaluando.",
      "Una persona con TEPT o TDAH puede dar un falso positivo en un cribado de TLP.|V"
    ],
    q: [
      "Bilal, de 24 años, sacó un 8 en un cuestionario de internet y pregunta si tiene TLP. ¿Qué respuesta es la más adecuada?|«Vale la pena mirarlo con calma»|«Con un 8, el diagnóstico es claro»|«Esos cuestionarios no sirven de nada»|Un positivo no es un diagnóstico ni algo que se pueda ignorar. Indica que conviene una evaluación completa.",
      "¿Por qué hay tantos falsos positivos en el ejemplo de la consulta?|Porque el grupo sin TLP es mucho mayor|Porque el cuestionario está mal traducido|Porque la sensibilidad es demasiado baja|Un pequeño porcentaje de error aplicado a 880 personas sin TLP da unas 132 con resultado positivo.",
      "¿Dónde significaría menos un positivo en el MSI-BPD?|En la población general|En la muestra original|En una consulta ambulatoria|La prevalencia es menor en la población general, y con ella baja el valor predictivo positivo.",
      "¿Qué puede escribirse en un informe tras un cribado positivo?|Que conviene una evaluación completa|Que la persona tiene un probable TLP|Que cumple los nueve criterios del TLP|No se escribe «TLP» a partir de un cuestionario. Se ofrece la evaluación completa o se deriva para que se haga."
    ],
    inc: [
      "Sobre el cálculo de la consulta con 1.000 personas|Es el resultado de un estudio publicado con el MSI-BPD|Supone que la sensibilidad no varía según la consulta|Parte de 120 personas con TLP y 880 sin él|Es un cálculo ilustrativo. En la práctica, la sensibilidad y la especificidad pueden variar con las personas que acuden."
    ],
    seq: [],
    cls: [
      "Ejemplo de 1.000 personas con prevalencia del 12 %|Con TLP: 120 personas en total; 97 con resultado positivo; 23 con resultado negativo|Sin TLP: 880 personas en total; 132 con resultado positivo"
    ] },
  { t: "Formular y contar el diagnóstico",
    tip: "El diagnóstico pone un nombre y la formulación cuenta cómo encajan las piezas en esta persona: vulnerabilidad, historia, desencadenantes, mantenedores y fortalezas. Es una hipótesis compartida que se corrige, no un veredicto ni una prueba de la causa. El diagnóstico se comunica, con tiempo, ejemplos propios, pronóstico honesto y plan. Que alguien discrepe no lo confirma ni lo desmiente.",
    v: [
      "Formulación=Hipótesis compartida sobre cómo surgen y se mantienen las dificultades",
      "Vulnerabilidad=Lo que hace más sensible a la persona, como emociones intensas desde niño",
      "Desencadenantes=Lo que enciende la crisis, como un mensaje sin contestar",
      "Mantenedores=Lo que hace que el problema se repita, como un alivio que aísla",
      "Fortalezas=Aquello con lo que la persona cuenta para avanzar",
      "Keepers et al. (2024)=Resumen de la guía de la APA que aconseja hablar del diagnóstico",
      "Conversación colaborativa=Forma recomendada de comunicar el diagnóstico, con psicoeducación",
      "«Rasgos a valorar»=Nota ambigua que, sin explicación, deja sola a la familia con la duda"
    ],
    g: [
      "La formulación es una ___ que se corrige cuando algo no encaja.|hipótesis|prueba|sentencia",
      "Dos personas con TLP pueden compartir un solo ___.|criterio|tratamiento|pronóstico",
      "Romper antes de que le dejen, que alivia y aísla, es un ejemplo de ___.|mantenedor|desencadenante|fortaleza",
      "Al contar el diagnóstico conviene partir de los ___ de la persona.|ejemplos|informes|errores",
      "Las críticas de la jefa que encienden una crisis son un ___.|desencadenante|mantenedor|criterio"
    ],
    tf: [
      "La historia recogida en una formulación orienta el trabajo, pero no prueba por qué apareció el trastorno.|V",
      "Es mejor callar el diagnóstico, porque la persona se lo tomará mal.|F|La guía de la APA recomienda hablarlo de forma colaborativa. Callarlo retrasa la ayuda y puede dañar la confianza.",
      "Que la persona rechace el diagnóstico confirma que es correcto.|F|El desacuerdo no lo confirma ni lo desmiente. Es información para seguir hablando.",
      "Con adolescentes, el diagnóstico se usa con cuidado, pero no se evita.|V"
    ],
    q: [
      "Marcos, de 29 años, rompe sus relaciones antes de que le dejen. Eso le alivia y le aísla. ¿En qué elemento de la formulación se anota?|En los mantenedores|En las fortalezas|En los desencadenantes|El alivio hace que el patrón se repita. Los desencadenantes serían los mensajes sin contestar o las críticas.",
      "Un hombre de 52 años recibe el diagnóstico y dice que no se reconoce en él. ¿Qué hace mejor la psicóloga?|Preguntar qué le encaja y qué no|Tomar el rechazo como un síntoma|Retirar el diagnóstico sin más|El desacuerdo no confirma ni desmiente. Conviene seguir hablando y dejar abierta una segunda cita.",
      "¿Cómo se habla del pronóstico con honestidad?|Los síntomas suelen mejorar y la vida social cuesta más|Los síntomas se mantienen y la vida social mejora pronto|Los síntomas y la vida social mejoran siempre a la vez|La mayoría mejora mucho en los síntomas. Recuperar trabajo, estudios o relaciones suele costar más.",
      "¿Por qué no basta el nombre del diagnóstico para planear el tratamiento?|Porque dos personas con TLP pueden ser muy distintas|Porque el diagnóstico no puede hacerse con fiabilidad|Porque el nombre cambia según quién haga la entrevista|Pueden compartir un solo criterio. La formulación muestra cómo encajan las piezas en cada persona."
    ],
    inc: [
      "Sobre la comunicación del diagnóstico|Conviene empezar leyendo la lista de criterios|Conviene explicar qué opciones de tratamiento hay|Conviene preguntar qué ha oído la persona sobre el TLP|Se parte de los ejemplos de la persona, no de una lista de criterios."
    ],
    seq: [
      "Pasos para contar el diagnóstico|Reservar tiempo y preguntar qué sabe>Partir de sus ejemplos>Explicar el nombre>Hablar del pronóstico>Decir que hay tratamiento>Preguntar qué le encaja y qué no"
    ],
    cls: [] }
] }
);

// SAIMAP Psicología · Trastorno límite de la personalidad · Unidades 13–16
window.COURSE.units.push(
{ n: 13, t: "Psicoterapia y terapia dialéctica conductual", cap: 5, pir: "alta", mods: [
  { t: "Qué recomiendan las guías",
    tip: "La psicoterapia estructurada es el tratamiento de primera elección del TLP: tiene un modelo claro, un marco pactado y unos objetivos. NICE (2009) no recomienda fármacos específicamente para el TLP, y la APA (2024) los admite solo como complemento, con límite de tiempo y para un síntoma medible. La duración está en debate: 6 meses de TDC no fueron inferiores a 12, lo que no significa que sean mejores ni que baste cualquier intervención breve.",
    v: [
      "Psicoterapia estructurada=Terapia con modelo claro, marco pactado y objetivos, de primera elección en el TLP",
      "NICE=Instituto británico cuya guía de 2009 no recomienda fármacos específicamente para el TLP",
      "Guía de la APA=Documento de 2024 que admite la medicación como complemento limitado en el tiempo",
      "Código 1B=Recomendación con confianza intermedia, asignada a la psicoterapia estructurada",
      "Código 2C=Sugerencia con la confianza más baja, asignada al fármaco como complemento",
      "No inferioridad=Una opción no es peor que otra más allá de un margen fijado de antemano",
      "McMain et al. (2022)=Ensayo que comparó 6 y 12 meses de terapia dialéctica conductual",
      "Atención organizada=Referente, plan escrito, psicoeducación y citas previsibles si falta terapia especializada"
    ],
    g: [
      "En el código de la APA, el número 2 indica una ___.|sugerencia|obligación|excepción",
      "En el código de la APA, la letra indica la ___ en la evidencia.|confianza|fuerza|antigüedad",
      "NICE desaconseja las psicoterapias de menos de ___ meses fuera de un servicio adecuado.|tres|seis|doce",
      "Según la APA, el fármaco se dirige a un síntoma ___.|medible|nuclear|crónico",
      "NICE anunció en 2026 que revisará su guía para adaptarla a la ___.|CIE-11|CIE-10|DSM-5"
    ],
    tf: [
      "NICE es más restrictiva que la APA con la medicación en el TLP.|V",
      "Que 6 meses de TDC no fueran inferiores a 12 demuestra que la versión corta es mejor.|F|No inferior solo indica que no resultó peor más allá del margen fijado de antemano.",
      "La APA da el mismo código a la psicoterapia estructurada que al fármaco como complemento.|F|La psicoterapia recibe un 1B, y el fármaco como complemento, un 2C.",
      "Una guía describe lo deseable, pero no garantiza que exista una plaza en la zona.|V"
    ],
    q: [
      "Rosa, de 47 años, pregunta si le van a dar algo para el TLP. ¿Qué respuesta se ajusta a las guías?|Lo más respaldado es una terapia con un plan claro|Lo más respaldado es una medicación bien ajustada|Lo más respaldado es un ingreso con seguimiento|La psicoterapia estructurada es la primera elección. El fármaco puede ayudar en un problema concreto y se valora con psiquiatría.",
      "¿Qué distingue a una psicoterapia estructurada de una conversación amable que consuela?|El modelo, el marco y los objetivos|La calidez y la empatía del terapeuta|La duración mínima de doce meses|Hablar con alguien amable puede consolar, pero falta un modelo claro, un marco pactado y unos objetivos.",
      "En la zona de Martín, de 31 años, no hay terapia especializada. ¿Qué puede ofrecerle su centro mientras tanto?|Referente, plan escrito y citas previsibles|Lista de espera y revisión al quedar plaza|Medicación hasta que pueda iniciar terapia|Se puede dar atención organizada: un profesional de referencia, plan escrito, psicoeducación y citas previsibles.",
      "¿Qué encontraron Crawford et al. (2026) sobre una intervención breve de hasta diez sesiones?|Que no superó al tratamiento habitual|Que no fue inferior a un año de TDC|Que superó al tratamiento habitual|Se estudió en personas con probable trastorno de la personalidad y no superó al tratamiento habitual."
    ],
    inc: [
      "Sobre las guías NICE (2009) y APA (2024)|NICE aconseja un fármaco como primer paso del tratamiento|La APA pide un plan documentado y centrado en la persona|NICE insiste en anticipar los finales y los cambios|NICE no recomienda fármacos específicamente para el TLP ni para sus síntomas."
    ],
    seq: [],
    cls: [
      "¿Qué guía lo dice?|NICE (2009): no usar fármacos específicamente para el TLP; evitar terapias de menos de tres meses sin un servicio adecuado; anticipar finales y cambios|APA (2024): fármaco como complemento con plazo; psicoterapia estructurada con código 1B; conversación sobre el diagnóstico"
    ] },
  { t: "Cuánto ayuda la psicoterapia",
    tip: "La psicoterapia ayuda, con efectos modestos y una evidencia de calidad baja. En la revisión Cochrane de 2020 mejoraron varios resultados, pero solo la gravedad alcanzó un tamaño clínicamente relevante. En Cristea et al. (2017) la TDC y las terapias psicodinámicas obtuvieron intervalos que se solapan, así que no hay una ganadora. Cerca de la mitad no responde a un tratamiento, y eso obliga a medir y ajustar, no a hablar de personas intratables.",
    v: [
      "g de Hedges=Diferencia entre grupos medida en desviaciones típicas",
      "Storebø et al. (2020)=Revisión Cochrane de 75 ensayos de psicoterapia en el TLP",
      "Cristea et al. (2017)=Metaanálisis con efectos modestos, inestables y afectados por sesgos",
      "Efecto mediano=Valor de referencia de 0,5 en una medida estandarizada",
      "Woodbridge et al. (2022)=Revisión en la que cerca de la mitad no respondió al tratamiento",
      "Iliakis et al. (2021)=Revisión que situó el abandono en torno al 22,3 % en el conjunto de estudios",
      "Signo negativo del efecto=En Leichsenring et al. (2023), indica menos síntomas que con el tratamiento habitual",
      "Intervalos solapados=Resultado que impide afirmar que una terapia supere a otra"
    ],
    g: [
      "En la revisión Cochrane de 2020, solo la mejoría en ___ alcanzó un tamaño clínicamente relevante.|la gravedad|la autolesión|el funcionamiento",
      "Como referencia habitual, una g de ___ se considera un efecto grande.|0,8|0,5|0,2",
      "En Cristea et al. (2017), la psicoterapia como tratamiento independiente obtuvo un efecto de ___.|0,32|0,65|0,80",
      "En la revisión de Woodbridge et al. (2022), cerca de ___ de los participantes no respondió.|la mitad|un tercio|un décimo",
      "Según Cristea et al. (2017), los sesgos ___ los efectos de la psicoterapia.|inflan|ocultan|anulan"
    ],
    tf: [
      "La revisión Cochrane de 2020 no encontró diferencias claras entre tipos de psicoterapia.|V",
      "En Cristea et al. (2017), las terapias psicodinámicas demostraron ser superiores a la TDC.|F|Obtuvieron 0,41 y 0,34, con intervalos solapados: esa diferencia no permite declarar una mejor.",
      "El abandono fue mayor en los ensayos ambulatorios que en el conjunto de los estudios revisados.|V",
      "No responder a una terapia indica que el TLP de esa persona es intratable.|F|Puede fallar el momento, el formato, la relación terapéutica o el objetivo elegido."
    ],
    q: [
      "Fernando, de 36 años, lleva cuatro meses en terapia y su BSL-23 apenas se mueve. ¿Qué conviene hacer?|Revisar con él qué ocurre y fijar una fecha|Mantener el plan sin comentarle el resultado|Darle el alta porque la terapia no le sirve|La medida sirve para corregir el rumbo a tiempo. Si no hay cambios en la fecha acordada, se valora otra opción.",
      "¿Cómo se explica que Leichsenring et al. (2023) dé efectos mayores que Cristea et al. (2017)?|Reúnen otros estudios y otra comparación|La psicoterapia mejoró entre 2017 y 2023|Uno de los dos trabajos tiene que ser erróneo|No se contradicen, y por eso tampoco conviene poner ambas cifras en la misma lista.",
      "Un titular dice que la psicoterapia del TLP tiene un efecto grande y bien demostrado. ¿Qué corrige Storebø et al. (2020)?|La calidad de la evidencia era baja|La terapia no mejoró ningún resultado|La autolesión empeoró con la terapia|Hubo mejoría en varios resultados, pero la evidencia era de calidad baja y solo la gravedad mejoró de forma relevante.",
      "¿Qué consecuencia práctica se extrae de las cifras de abandono y de falta de respuesta?|Medir el progreso y tener un plan B|Reservar la terapia a los casos leves|Empezar siempre por la medicación|Son datos incómodos y útiles: obligan a medir, a hablar pronto de las ganas de dejarlo y a tener alternativas."
    ],
    inc: [
      "Sobre la eficacia de la psicoterapia en el TLP|Sus efectos son grandes y se conocen con mucha precisión|Mejoró la autolesión frente al tratamiento habitual|Añadida al tratamiento habitual obtuvo un efecto de 0,40|Los efectos son modestos, los intervalos, anchos, y los autores los consideran inestables."
    ],
    seq: [],
    cls: [] },
  { t: "Aceptar y cambiar a la vez",
    tip: "Marsha Linehan creó la TDC para personas con conducta suicida. Sostiene a la vez la aceptación y el cambio, y combina base conductual, validación y atención plena. Tiene cuatro modalidades: terapia individual, grupo de habilidades, consulta telefónica y equipo de consulta para terapeutas. En su jerarquía, lo que interfiere en la terapia va antes que lo que daña la calidad de vida, y solo lo que amenaza la vida pasa por delante.",
    v: [
      "Marsha Linehan=Creadora de la terapia dialéctica conductual",
      "Dialéctica=Sostener a la vez posturas que parecen opuestas, como la aceptación y el cambio",
      "Jerarquía de objetivos=Orden de la TDC: vida, terapia, calidad de vida y habilidades",
      "Análisis en cadena=Reconstrucción de los eslabones que llevan a una conducta y de sus consecuencias",
      "Equipo de consulta=Modalidad de la TDC dirigida a apoyar a los terapeutas",
      "Consulta telefónica=Modalidad que lleva las habilidades a la vida diaria cuando hacen falta",
      "Grupo de habilidades=Modalidad para aprender y practicar, con un formato parecido a una clase",
      "Conductas que interfieren=Faltas o incumplimientos de la persona o del terapeuta que dificultan el tratamiento"
    ],
    g: [
      "Tras las conductas que amenazan la vida, la TDC aborda las que ___.|interfieren en la terapia|dañan la calidad de vida|frenan las habilidades",
      "El equipo de consulta de la TDC se dirige a los ___.|terapeutas|familiares|pacientes",
      "En el análisis en cadena, haber dormido tres horas es un ejemplo de ___.|vulnerabilidad|desencadenante|consecuencia",
      "La terapia ___ mantiene la motivación y trabaja los objetivos por orden.|individual|telefónica|grupal",
      "El modelo explicativo de la TDC es la teoría ___.|biosocial|del apego|de los esquemas"
    ],
    tf: [
      "Que el terapeuta llegue tarde también cuenta como conducta que interfiere en la terapia.|V",
      "El análisis en cadena busca quién fue responsable de la conducta problema.|F|Busca los puntos donde la cadena podría haberse roto, no un culpable.",
      "La TDC completa incluye terapia individual, grupo, consulta telefónica y equipo de consulta.|V",
      "En la jerarquía de la TDC, la calidad de vida se trabaja antes que lo que interfiere en la terapia.|F|Es al revés: primero la vida, después la terapia, luego la calidad de vida y al final las habilidades."
    ],
    q: [
      "Óscar, de 41 años, no tiene riesgo vital actual, falta a la mitad de las sesiones y tiene deudas. Según la TDC, ¿qué se aborda primero?|Las faltas a las sesiones|Las deudas acumuladas|Las habilidades sociales|Sin riesgo para la vida, lo primero es lo que interfiere en la terapia. Las deudas afectan a la calidad de vida.",
      "Tras una autolesión, Noa ya está a salvo y atendida. ¿Qué respuesta de su terapeuta refleja la dialéctica de la TDC?|«Entiendo tu miedo y busquemos otra manera»|«Entiendo tu miedo y no hace falta cambiar nada»|«Lo urgente es que esto no vuelva a ocurrir»|En una sola frase caben la aceptación, que valida el miedo, y el cambio, que busca otra salida.",
      "En el análisis en cadena, el mensaje «luego hablamos» que precede a la angustia es…|el desencadenante|la vulnerabilidad|la consecuencia|El desencadenante inicia la cadena. La vulnerabilidad es el estado previo, por ejemplo haber dormido poco.",
      "¿Por qué Linehan añadió la aceptación a una terapia de base conductual?|Porque buscar solo el cambio puede sonar a crítica|Porque las técnicas de cambio no servían en el TLP|Porque aceptar hace innecesario aprender habilidades|Solo cambio puede sonar a «lo haces todo mal», y solo comprensión puede dejar a la persona donde estaba."
    ],
    inc: [
      "Sobre la TDC de Linehan|El equipo de consulta reúne a la persona con su familia|La validación forma parte de los ingredientes de la terapia|Se desarrolló con personas que presentaban conducta suicida|El equipo de consulta es para los terapeutas: les apoya y cuida la calidad del tratamiento."
    ],
    seq: [
      "Jerarquía de objetivos de la TDC en la primera fase|Conductas que amenazan la vida>Conductas que interfieren en la terapia>Conductas que dañan la calidad de vida>Aumento de las habilidades"
    ],
    cls: [
      "Análisis en cadena de una conducta problema|Vulnerabilidad y desencadenante: había dormido tres horas; su novia le escribió «luego hablamos»|Pensamientos, sensaciones y actos: pensó «me va a dejar»; notó un nudo en el pecho; se encerró|Consecuencias: sintió alivio; más tarde sintió vergüenza"
    ] },
  { t: "Habilidades y pruebas de la TDC",
    tip: "Atención plena y tolerancia al malestar son módulos de aceptación, y regulación emocional y eficacia interpersonal, de cambio. La TDC reduce la autolesión y el uso de servicios de crisis, sin un efecto claro sobre la ideación suicida. Frente a otro tratamiento bien organizado, el manejo psiquiátrico general, no hubo diferencias. Tolerar el malestar no es aguantarse: sirve para pasar un momento crítico sin empeorarlo.",
    v: [
      "Atención plena=Módulo para observar y describir lo que ocurre sin juzgarlo",
      "Mente sabia=Integración de la mente emocional y la mente racional",
      "Tolerancia al malestar=Módulo para atravesar un momento muy duro sin empeorarlo",
      "Regulación emocional=Módulo para entender lo que se siente y cambiarlo cuando conviene",
      "Eficacia interpersonal=Módulo para pedir, decir que no y negociar cuidando la relación",
      "Comprobar los hechos=Habilidad que contrasta si lo que se siente se ajusta a la situación",
      "Acción opuesta=Hacer lo contrario de lo que pide el impulso si la emoción no se ajusta",
      "DeCou et al. (2019)=Metaanálisis de 18 ensayos de TDC sobre violencia autodirigida y uso de crisis"
    ],
    g: [
      "Hacer lo contrario de lo que pide el impulso pertenece al módulo de ___.|regulación emocional|tolerancia al malestar|eficacia interpersonal",
      "En la comparación de McMain et al. (2009), la TDC y el manejo psiquiátrico general ___.|no se diferenciaron|se combinaron|se alternaron",
      "En el metaanálisis de DeCou et al. (2019), la TDC no tuvo un efecto claro sobre la ___.|ideación suicida|conducta autolesiva|atención de crisis",
      "La mente sabia integra la mente emocional y la mente ___.|racional|corporal|social",
      "En el ensayo con adolescentes de McCauley et al. (2018), la ventaja de la TDC se vio a los ___ meses.|6|12|24"
    ],
    tf: [
      "En Linehan et al. (1991), la depresión bajó en los dos grupos por igual.|V",
      "La atención plena se considera un módulo orientado al cambio.|F|Atención plena y tolerancia al malestar se orientan a la aceptación.",
      "En Linehan et al. (2015), los formatos con habilidades redujeron más la autolesión.|V",
      "La tolerancia al malestar enseña a soportar una situación injusta o dañina.|F|Sirve para pasar un momento crítico. Si la situación daña, la meta es cambiarla o salir de ella con seguridad."
    ],
    q: [
      "Germán, de 54 años, se enfada por un «no puedo quedar» y comprueba que su amigo trabaja esa tarde. ¿Qué módulo aplica en ese paso?|Regulación emocional|Tolerancia al malestar|Eficacia interpersonal|Comprobar los hechos es una habilidad de regulación emocional. Esperar antes de contestar sería tolerancia al malestar.",
      "¿Qué resultado obtuvo el ensayo de Linehan et al. (2006) con 101 mujeres?|La mitad de probabilidad de un intento de suicidio|La mitad de probabilidad de seguir con depresión|Los mismos resultados que la terapia por expertos|La TDC se comparó con terapia aplicada por expertos y redujo a la mitad la probabilidad de un intento de suicidio.",
      "¿Por qué ayuda a entender el resultado de McMain et al. (2009) saber con qué se comparó la TDC?|El rival era un tratamiento bien organizado|El rival era una lista de espera sin atención|El rival era una versión más corta de la TDC|Se comparó con el manejo psiquiátrico general y no con una atención cualquiera, así que era más difícil ganar.",
      "¿Qué limita aplicar a los hombres parte de los datos sobre la TDC?|Varios ensayos incluyeron solo a mujeres|Los hombres abandonaron en mayor medida|Los hombres respondieron peor a las habilidades|Los ensayos de 2006 y 2015, por ejemplo, se hicieron solo con mujeres, y eso limita lo que sabemos de los hombres."
    ],
    inc: [
      "Sobre los ensayos de la TDC|El de 1991 halló ventaja de la TDC en ideación suicida|El de 1991 halló más permanencia en el tratamiento|El de 2015 comparó formatos con y sin habilidades|En 1991 no hubo diferencias en depresión, desesperanza ni ideación, que bajaron en ambos grupos."
    ],
    seq: [],
    cls: [
      "Módulos y habilidades de la TDC según su énfasis|Aceptación: atención plena; tolerancia al malestar; observar sin juzgar|Cambio: regulación emocional; eficacia interpersonal; acción opuesta"
    ] }
] },
{ n: 14, t: "Otras psicoterapias con ensayos", cap: 6, pir: "media", mods: [
  { t: "Terapia basada en la mentalización",
    tip: "La TBM, de Bateman y Fonagy, ayuda a recuperar la capacidad de entender los estados mentales cuando el apego y el estrés la hacen caer. El terapeuta mantiene una postura de no saber, para y rebobina, vigila la activación y reconoce sus errores. El seguimiento a ocho años fue muy favorable, pero con solo 41 pacientes. Frente a un manejo clínico estructurado mejoraron los dos grupos.",
    v: [
      "Mentalizar=Entender la conducta propia y ajena en términos de estados mentales",
      "Bateman y Fonagy=Autores que desarrollaron la terapia basada en la mentalización",
      "Postura de no saber=Curiosidad del terapeuta, que no da por sabido lo que piensa o siente otra persona",
      "Parar y rebobinar=Detener la conversación y volver al último punto en que ambos podían pensar",
      "Vigilar la activación=Bajar la intensidad emocional antes de ofrecer una interpretación compleja",
      "Reconocer errores propios=Forma de mostrar que las mentes son opacas también para el terapeuta",
      "Hospital de día=Lugar del primer ensayo de la TBM, que duró 18 meses",
      "Juul et al. (2023)=Ensayo que no halló diferencias entre 5 y 14 meses de TBM"
    ],
    g: [
      "En el TLP, la mentalización se pierde sobre todo cuando se activan el ___ y el estrés.|apego|sueño|recuerdo",
      "Con una emoción muy alta, la TBM aconseja primero ___.|bajar la intensidad|ofrecer una interpretación|buscar el origen",
      "El formato habitual de la TBM combina sesiones individuales y ___.|de grupo|de familia|telefónicas",
      "El seguimiento de la TBM a ocho años contó con ___ pacientes.|41|134|166",
      "Pasar de una certeza dolorosa a una ___ resume el movimiento que busca la TBM.|pregunta|renuncia|respuesta"
    ],
    tf: [
      "En el TLP, la capacidad de mentalizar falta de forma permanente.|F|No falta siempre: se pierde sobre todo cuando se activan el apego y el estrés.",
      "A los ocho años, el funcionamiento social seguía limitado pese a la mejoría de los síntomas.|V",
      "En el ensayo ambulatorio de 2009, solo mejoró el grupo que recibió TBM.|F|Mejoraron los dos grupos, y la TBM lo hizo más deprisa en intentos de suicidio e ingresos.",
      "El grupo resulta exigente porque varias mentes opinan a la vez, y eso sirve de entrenamiento.|V"
    ],
    q: [
      "Andrés, de 45 años, llega furioso: «Mi hermano no me ha felicitado. Le doy igual». ¿Qué respuesta es propia de la TBM?|«¿Qué pasó justo antes de verlo tan claro?»|«Seguro que tu hermano se olvidó sin querer»|«Es lógico, tu hermano nunca te ha valorado»|La TBM no discute la conclusión ni la da por buena: rebobina con curiosidad hasta donde aún se podía pensar.",
      "¿Qué prudencia exige el seguimiento de la TBM a ocho años?|La muestra era pequeña|El grupo de TBM empeoró|El plazo fue demasiado corto|Las diferencias fueron grandes, pero se siguió a 41 pacientes y el funcionamiento social seguía limitado.",
      "¿Por qué se acortó la distancia entre grupos en el ensayo ambulatorio de Bateman y Fonagy (2009)?|Porque el tratamiento de comparación era bueno|Porque la versión ambulatoria perdió su eficacia|Porque los participantes no tenían TLP completo|El rival era un manejo clínico estructurado. Con una comparación exigente, la distancia se reduce.",
      "Una terapeuta de TBM no entiende lo que su paciente quería decir. ¿Qué hace?|Lo reconoce en voz alta y pregunta|Lo interpreta según la transferencia|Lo pasa por alto para no alterarle|Reconocer los errores propios muestra que las mentes son opacas para todos."
    ],
    inc: [
      "Sobre la terapia basada en la mentalización|Su técnica central es la reparentalización limitada|Su primer ensayo se hizo en un hospital de día|Trabaja con deseos, creencias e intenciones|La reparentalización limitada es propia de la terapia de esquemas de Young."
    ],
    seq: [],
    cls: [] },
  { t: "Transferencia y esquemas",
    tip: "La TFP nace del modelo de Kernberg: empieza con un contrato, observa las díadas que se activan con el terapeuta y usa clarificación, confrontación e interpretación. La terapia de esquemas, de Jeffrey Young, trabaja con modos y con la reparentalización limitada para fortalecer al adulto sano. Confrontar en la TFP es señalar con tacto una contradicción, no enfrentarse. En Arntz et al. (2022) destacó el formato que combinaba sesiones individuales y de grupo.",
    v: [
      "Focalizada en la transferencia=Terapia que integra imágenes partidas de sí y de otros en la relación terapéutica",
      "Contrato=Acuerdo inicial de la TFP sobre qué hará cada uno y cómo se actuará si hay riesgo",
      "Díada=Pareja de papeles que se activa con el terapeuta, como indefenso ante juez",
      "Clarificación=Técnica que pide concretar lo que está confuso",
      "Confrontación en la TFP=Señalar con tacto una contradicción, sin que suponga un enfrentamiento",
      "Reparentalización limitada=Ofrecer calidez, guía y estabilidad dentro de los límites profesionales",
      "Imaginación con reescritura=Técnica que revive un recuerdo doloroso y cambia su desenlace",
      "Confrontación empática=Entender de dónde viene una conducta y a la vez señalar su coste"
    ],
    g: [
      "La TFP nace del modelo de ___.|Kernberg|Young|Fonagy",
      "La meta de la terapia de esquemas es fortalecer al ___.|adulto sano|protector desapegado|progenitor punitivo",
      "En la comparación de Clarkin et al. (2007), solo la TFP aumentó el apego seguro y la función ___.|reflexiva|ejecutiva|social",
      "En la TFP, proponer un significado que una las piezas es una ___.|interpretación|clarificación|confrontación",
      "En Doering et al. (2010), la autolesión ___ en ninguno de los dos grupos.|no cambió|no se midió|no apareció"
    ],
    tf: [
      "En Clarkin et al. (2007) hubo mejoría con TFP, con TDC y con terapia de apoyo.|V",
      "Confrontar en la TFP equivale a enfrentarse a la persona cuando se contradice.|F|Consiste en señalar con tacto una contradicción.",
      "En Giesen-Bloo et al. (2006), la TFP tuvo menos abandono que la terapia de esquemas.|F|Fue al revés: la terapia de esquemas obtuvo mejores resultados y menos abandono.",
      "En Arntz et al. (2022), el formato sobre todo grupal no se diferenció del tratamiento habitual.|V"
    ],
    q: [
      "Carmen, de 61 años, se llama «inútil» cuando olvida algo. Su terapeuta coloca una silla para esa voz. ¿Qué terapia aplica?|Terapia de esquemas|Terapia de la transferencia|Terapia de la mentalización|Los diálogos con sillas son una técnica experiencial de la terapia de esquemas.",
      "Un paciente dice confiar en su terapeuta, pero le oculta lo que le molesta. Ella señala con tacto esa contradicción. ¿Qué técnica de la TFP usa?|La confrontación|La clarificación|La interpretación|Clarificar sería pedir que concrete, e interpretar, proponer un significado que una las piezas.",
      "¿Por qué no basta leer el efecto medio de 0,73 en Arntz et al. (2022)?|Oculta la diferencia entre los dos formatos|Incluye a personas sin diagnóstico de TLP|Procede de un estudio con muy poca muestra|El formato combinado logró 1,14 y el sobre todo grupal 0,30, con un intervalo que incluye el cero.",
      "El «progenitor punitivo» y el «protector desapegado» son…|modos de la terapia de esquemas|díadas de la psicoterapia de Kernberg|estados de la mente en la TBM|Los modos son estados que se alternan. En el TLP se trabaja también con el niño abandonado y el niño enfadado."
    ],
    inc: [
      "Sobre la psicoterapia focalizada en la transferencia|Fortalece al adulto sano mediante el trabajo con modos|Comienza con un contrato que aclara el papel de cada uno|Tuvo menos abandono que la terapia de la comunidad|El trabajo con modos y el adulto sano son propios de la terapia de esquemas."
    ],
    seq: [],
    cls: [
      "¿De qué terapia es propio?|TBM: postura de no saber; parar y rebobinar|TFP: contrato inicial; observar díadas; clarificación|Esquemas: trabajo con modos; reparentalización limitada; diálogos con sillas"
    ] },
  { t: "Opciones más sencillas y tratamiento del trauma",
    tip: "El manejo psiquiátrico general (GPM), de Gunderson y Links, está pensado para clínicos no especializados: explica el TLP desde la hipersensibilidad interpersonal y pone primero el trabajo o los estudios. STEPPS y priovi se añaden al tratamiento, no lo sustituyen. Tener TLP no excluye del tratamiento del trauma, siempre con plan de seguridad, habilidades suficientes y acuerdo. Tampoco hay que buscar un trauma en todo el mundo.",
    v: [
      "Manejo psiquiátrico general=Tratamiento generalista con psicoeducación, foco interpersonal y metas de vida",
      "Gunderson y Links=Autores del manejo psiquiátrico general",
      "Hipersensibilidad interpersonal=Idea con la que el GPM explica el trastorno",
      "STEPPS=Programa de grupo que se añade al tratamiento que ya se recibe",
      "Terapia cognitivo-analítica=Opción estudiada por Chanen et al. en jóvenes de 15 a 18 años",
      "priovi=Programa digital alemán que se añadió al tratamiento de 580 personas",
      "Bohus et al. (2020)=Ensayo de TDC-TEPT y procesamiento cognitivo en mujeres con TEPT por abuso infantil",
      "Soler et al. (2026)=Estudio español de factibilidad con habilidades y EMDR"
    ],
    g: [
      "El GPM suele basarse en una sesión ___.|semanal|diaria|mensual",
      "La prioridad del GPM es primero ___, después el amor.|el trabajo o los estudios|la familia o los amigos|el trauma o el duelo",
      "STEPPS mejoró ___, pero no hubo diferencias en autolesión ni en ingresos.|los síntomas|los intentos|la hospitalización",
      "El estudio de Soler et al. (2026) mide ___, no eficacia.|factibilidad|gravedad|fiabilidad",
      "En el piloto de Harned et al. (2014), a la TDC se le añadió ___.|exposición|medicación|hipnosis"
    ],
    tf: [
      "El GPM pide a la persona que no tenga pareja mientras dure el tratamiento.|F|Prioriza el trabajo o los estudios porque dan estructura, pero no prohíbe enamorarse.",
      "En el ensayo de McMain et al. (2009) no se hallaron diferencias entre el GPM y la TDC.|V",
      "Hay que esperar a que remita el TLP para poder tratar un TEPT asociado.|F|Tener TLP no excluye del tratamiento del trauma, con plan de seguridad, habilidades y acuerdo.",
      "En Bohus et al. (2020), no todas las participantes tenían un TLP completo.|V"
    ],
    q: [
      "Mireia, de 34 años, lleva seis pidiendo ayuda para las pesadillas de su TEPT y siempre oye «cuando estés mejor». ¿Qué encaja con los datos actuales?|Revisar el riesgo, pactar un plan y poner fecha|Esperar a que pase un año sin ninguna crisis|Tratar solo el TLP y dejar aparte el trauma|La espera podía no terminar nunca. Tener TLP no excluye del tratamiento del trauma.",
      "¿Qué muestra el estudio de la terapia cognitivo-analítica en jóvenes (Chanen et al., 2008)?|No difería de un buen cuidado clínico a los 24 meses|Superaba con claridad al cuidado clínico a los 24 meses|Era peor que un buen cuidado clínico a los 24 meses|La mejoría quizá fue más rápida. Un cuidado general bien organizado no es «no hacer nada».",
      "Hugo, de 26 años, usa un programa digital de apoyo y plantea dejar la terapia. ¿Qué sugieren los datos de priovi?|Que es un complemento, no un sustituto|Que es tan eficaz como una terapia completa|Que carece de cualquier efecto demostrado|Se añadió al tratamiento. A los tres meses el efecto era pequeño y hubo menos intentos de suicidio.",
      "¿Qué razón práctica da el GPM para empezar por el trabajo o los estudios?|Dan estructura e identidad|Evitan pensar en el trauma|Hacen innecesaria la terapia|Una ocupación ofrece además contactos menos explosivos que una relación de pareja."
    ],
    inc: [
      "Sobre el tratamiento del TEPT en personas con TLP|El EMDR ha demostrado ser la opción más eficaz|Hace falta un plan de seguridad y acuerdo con la persona|TDC-TEPT tuvo una ventaja pequeña en Bohus et al. (2020)|El estudio español de habilidades y EMDR solo mide factibilidad, no eficacia."
    ],
    seq: [],
    cls: [] },
  { t: "¿Hay una terapia mejor?",
    tip: "Ninguna terapia gana con claridad: las comparaciones entre TDC y esquemas no hallaron diferencias significativas y la revisión de Setkowski et al. (2023) tampoco encontró una ganadora. Pero no hallar diferencias no demuestra que sean iguales, y no inferior no es mejor. Los ingredientes comunes son una explicación razonable, aunque no demostrada, y no equivalen a «todo vale». La elección depende de la disponibilidad, el riesgo, las preferencias y lo que la persona pueda sostener.",
    v: [
      "BOOTS=Ensayo neerlandés de TDC y terapia de esquemas con 204 personas de nueve centros",
      "Setkowski et al. (2023)=Revisión de 43 estudios en la que ninguna terapia destacó con claridad",
      "Assmann et al. (2024)=Comparación de TDC y terapia de esquemas en 164 personas",
      "Ingredientes comunes=Marco, foco, validación, coherencia y supervisión que comparten las terapias",
      "Ausencia de diferencia=Resultado que no permite declarar una mejor ni prueba la igualdad",
      "Coherencia del equipo=Ingrediente común por el que los profesionales responden de forma concertada",
      "Papel activo=Lo que las terapias con ensayos piden a la persona que las recibe",
      "Encaje del tratamiento=Ajuste entre la terapia y la vida, los objetivos y el momento de la persona"
    ],
    g: [
      "En el ensayo BOOTS, a los tres años ___ entre la TDC y la terapia de esquemas.|no había diferencia|ganaba la TDC|ganaban los esquemas",
      "Que los ingredientes comunes expliquen los resultados es una idea razonable, aunque no ___.|demostrada|publicada|discutida",
      "En BOOTS, el abandono a los dos años fue ___.|alto|bajo|nulo",
      "La idea central de la terapia de esquemas son las ___ sin cubrir.|necesidades básicas|emociones intensas|relaciones objetales",
      "No se pueden ordenar las terapias comparando ___ de ensayos distintos.|porcentajes|objetivos|manuales"
    ],
    tf: [
      "Que un ensayo no halle diferencias entre dos terapias demuestra que son iguales.|F|Solo indica que ese estudio no permite declarar una mejor.",
      "En BOOTS la mejoría fue grande en ambos grupos.|V",
      "Los ingredientes comunes implican que cualquier intervención breve basta.|F|En Crawford et al. (2026), una intervención breve no superó al tratamiento habitual.",
      "La supervisión de quien trata se cuenta entre los ingredientes comunes.|V"
    ],
    q: [
      "Sergio, de 27 años, dejó una TDC porque el grupo le hacía perder dos tardes de trabajo. ¿Qué conviene hacer?|Acordar un formato que pueda sostener|Insistir en la misma TDC por tener más ensayos|Anotar en su historia que no es adherente|Preguntar el motivo cambia la respuesta. Lo adecuado es un tratamiento con metas y revisión que encaje en su vida.",
      "Un folleto afirma que la TBM es mejor porque su ensayo dio un porcentaje más alto que el de otra terapia. ¿Qué falla?|Se comparan ensayos con personas y medidas distintas|Se comparan terapias con el mismo marco teórico|Se comparan terapias que nunca se han investigado|Entre ensayos cambian las personas, el grupo de comparación y la forma de medir.",
      "Una terapia no le ha funcionado a Iván, de 33 años. ¿Qué lectura es la más correcta?|Hay que revisar encaje, objetivos y momento|Hay que asumir que su caso no tiene remedio|Hay que concluir que esa terapia no es eficaz|También conviene revisar la comorbilidad. Que una terapia falle no define a la persona ni a la terapia.",
      "¿Qué dato matiza la idea de que solo funciona la TDC?|En comparaciones directas no superó a los esquemas|En comparaciones directas resultó peor que las demás|En la mayoría de sus ensayos no logró ningún efecto|Tampoco se diferenció del manejo psiquiátrico general en McMain et al. (2009)."
    ],
    inc: [
      "Sobre las comparaciones entre terapias para el TLP|Setkowski et al. (2023) señalaron una clara ganadora|No inferior no quiere decir que un tratamiento sea mejor|Se debate cuánta terapia hace falta en cada caso|En sus 43 estudios y 3.273 personas, ninguna terapia destacó de forma clara."
    ],
    seq: [],
    cls: [
      "Idea central y origen de cada terapia|TDC: desregulación emocional; conductual y dialéctico|TFP: imágenes partidas de sí y de los demás; relaciones objetales|Esquemas: necesidades básicas sin cubrir; cognitivo e integrador"
    ] }
] },
{ n: 15, t: "Fármacos, crisis y niveles de atención", cap: 6, pir: "media", mods: [
  { t: "Lo que no hacen los fármacos",
    tip: "Ningún fármaco ha mostrado una mejora constante del núcleo del TLP. La revisión Cochrane de 2022 concluyó que quizá no haya diferencia con el placebo en los resultados principales, con certeza muy baja, y en el ensayo LABILE la lamotrigina y el placebo terminaron casi igual al año. En debate quedan algunas señales a corto plazo en ira o impulsividad, que no equivalen a tratar el trastorno. Tomar medicación no es un error ni una debilidad.",
    v: [
      "Núcleo del TLP=Inestabilidad emocional, de la identidad y de las relaciones, junto con la impulsividad",
      "Polifarmacia=Uso simultáneo de varios fármacos, a veces acumulados sin revisar",
      "LABILE=Ensayo de lamotrigina frente a placebo en TLP, sin diferencias al cabo de un año",
      "Metaanálisis en red=Síntesis que compara varios tratamientos de forma directa e indirecta",
      "ZAN-BPD=Escala de gravedad de 0 a 36 usada en el ensayo de lamotrigina",
      "Stoffers-Winterling et al. (2022)=Revisión Cochrane de 46 ensayos de fármacos en el TLP",
      "Gerolymos et al. (2026)=Síntesis de 35 ensayos con señales a corto plazo en ira o impulsividad",
      "Riffer et al. (2019)=Estudio en un hospital austriaco sobre el uso de varios fármacos a la vez"
    ],
    g: [
      "La certeza de la revisión Cochrane de 2022 sobre fármacos fue muy ___.|baja|alta|estable",
      "Al año de empezar el ensayo LABILE, solo alrededor de ___ seguía tomando el tratamiento.|un tercio|la mitad|un décimo",
      "En Gerolymos et al. (2026), las señales favorables aparecieron en ira o ___.|impulsividad|identidad|vacío",
      "Gerolymos et al. (2026) aconsejan no priorizar ___ para el TLP en general.|alprazolam|lamotrigina|melatonina",
      "En Riffer et al. (2019), la polifarmacia ___ los diagnósticos asociados.|no se relacionaba con|aumentaba según|se explicaba por"
    ],
    tf: [
      "La revisión Cochrane de 2022 cierra el asunto: está probado que los fármacos no sirven en el TLP.|F|No halló un beneficio claro, pero la certeza era muy baja y no permite darlo por cerrado.",
      "Las señales de Gerolymos et al. (2026) se refieren a semanas y a síntomas concretos.|V",
      "En Riffer et al. (2019), tomar más fármacos empeoró el resultado del ingreso.|F|Los autores no hallaron ese empeoramiento. Era además un solo hospital.",
      "El metilfenidato puede tener una indicación concreta si la persona tiene también un TDAH.|V"
    ],
    q: [
      "Rubén, de 29 años, toma cuatro fármacos y dice: «A mí no me hacen nada, debo de ser un caso perdido». ¿Qué respuesta es adecuada?|«Le pedíamos a la medicación algo que no sabe hacer»|«Todavía no hemos encontrado el fármaco que cura el TLP»|«La medicación suele tardar años en tratar el TLP»|Ningún fármaco trata el núcleo del TLP. No es un fallo suyo, y conviene revisar para qué toma cada uno.",
      "¿Qué matiz hay que añadir al resultado del ensayo LABILE?|Muchos dejaron de tomar el tratamiento|Muchos no tenían un diagnóstico de TLP|Muchos recibieron también psicoterapia|Solo un 36 % seguía tomándolo al año. No dice qué habría pasado si todo el mundo lo hubiera tomado.",
      "¿Qué ayuda a explicar que se recete tanto en el TLP?|Sufrimiento, prisa y pocas plazas de terapia|Ensayos sólidos sobre el núcleo del trastorno|Las recomendaciones firmes de la guía NICE|Influye también la comorbilidad, aunque no lo explica todo. No hay una sola razón.",
      "¿Qué opción describe mejor los datos sobre lamotrigina en el TLP?|Terminó casi igual que el placebo al año|Estabilizó el ánimo mejor que el placebo|Aumentó la gravedad frente al placebo|Las medias en la ZAN-BPD fueron 11,3 y 11,5 en Crawford et al. (2018)."
    ],
    inc: [
      "Sobre los fármacos en el TLP|Los antipsicóticos son el tratamiento de elección del TLP|Ninguno mejora de forma constante el núcleo del trastorno|La comorbilidad puede requerir medicación en algunos casos|La primera elección es la psicoterapia estructurada. Los fármacos son, como mucho, un complemento."
    ],
    seq: [],
    cls: [] },
  { t: "Prescribir con cabeza",
    tip: "Si se usa un fármaco, debe ser un complemento, con plazo, un objetivo medible y una revisión de seguridad. La comorbilidad bien diagnosticada se trata: negar toda medicación también es un error. Las benzodiacepinas exigen cautela por la dependencia y la posible desinhibición. En España el psicólogo no receta ni aconseja cambios de dosis, y nadie debería dejar un fármaco de golpe por su cuenta.",
    v: [
      "Complemento=Papel del fármaco según la APA, siempre junto a la psicoterapia",
      "Objetivo medible=Lo que debería cambiar con el fármaco y cómo se sabrá",
      "Desinhibición=Aumento de la impulsividad, posible con benzodiacepinas en algunas personas",
      "Dependencia=Riesgo de las benzodiacepinas que aconseja usarlas con cautela",
      "Un fármaco cada vez=Regla que permite saber por qué se mejora o se empeora",
      "Poner plazo=Regla que fija cuándo se revisa un fármaco y cómo se retiraría",
      "Retirada brusca=Interrupción de golpe que puede causar problemas",
      "Papel del psicólogo=Preguntar, observar cambios y transmitirlos con permiso a quien prescribe"
    ],
    g: [
      "Las benzodiacepinas pueden producir en algunas personas ___.|desinhibición|disociación|mutismo",
      "En una crisis, NICE limita el uso de sedantes a ___ como mucho, según las fuentes secundarias.|una semana|un mes|un trimestre",
      "El psicólogo puede ayudar a la persona a preparar las ___ para la consulta médica.|preguntas|recetas|dosis",
      "Antes de iniciar un fármaco, la APA propone ___ el caso.|revisar|cerrar|derivar",
      "Si hay un trastorno bipolar asociado, la medicación ___.|tiene un papel propio|pierde su sentido|debe retirarse"
    ],
    tf: [
      "Que los fármacos no traten el TLP es motivo suficiente para dejarlos por cuenta propia.|F|Puede haber otro motivo para tomarlos, y dejarlos de golpe puede causar problemas. Hay que pedir revisión.",
      "Una revisión de la medicación puede concluir que un fármaco está justificado y se mantiene.|V",
      "En España, el psicólogo puede aconsejar una reducción gradual si la dosis es alta.|F|No receta ni aconseja subir, bajar o suspender una dosis. Facilita la revisión con quien prescribe.",
      "Un bajón de horas tras una discusión no equivale a un episodio depresivo mayor.|V"
    ],
    q: [
      "Pilar, de 67 años, se nota torpe por las mañanas y ha pensado tirar su ansiolítico. ¿Qué debe hacer su psicólogo?|Ayudarla a preparar una cita con su médica|Proponerle una retirada lenta y vigilada|Animarla a dejarlo, dado el tiempo que lleva|El psicólogo no opina sobre la dosis. Anota con ella lo que nota y facilita la revisión médica.",
      "Marcos, de 24 años, tiene TLP y una depresión mayor bien diagnosticada. ¿Qué es correcto sobre la medicación?|Puede estar indicada para la depresión|Debe evitarse porque también tiene TLP|Sustituye a la psicoterapia del TLP|Negar toda medicación es otra trampa: la comorbilidad bien diagnosticada se trata.",
      "Una psiquiatra evita introducir dos fármacos a la vez. ¿Qué busca con ello?|Saber a qué se debe un cambio|Cumplir un plazo de una semana|Evitar que se cree dependencia|Con un fármaco cada vez se puede saber por qué mejora o empeora la persona.",
      "¿En qué se diferencian NICE y la APA sobre la medicación?|NICE no la recomienda para los síntomas del TLP|NICE la admite como complemento con un plazo|NICE la sitúa al mismo nivel que la psicoterapia|La APA admite un uso limitado. Ambas comparten que la medicación no ocupa el centro."
    ],
    inc: [
      "Sobre una prescripción prudente en el TLP|Conviene mantener el fármaco sin fecha si hay mejoría|Conviene definir qué debería cambiar y cómo se sabrá|Conviene revisar los tratamientos previos y los actuales|Un fármaco puede mantenerse, pero con un motivo, una meta y una fecha para volver a mirarlo."
    ],
    seq: [],
    cls: [
      "¿Le corresponde al psicólogo en España?|Sí le corresponde: preguntar qué toma la persona; transmitir cambios con permiso; ayudar a preparar la consulta médica|No le corresponde: aconsejar que baje la dosis; recetar un ansiolítico; indicar que suspenda un fármaco"
    ] },
  { t: "Una crisis, paso a paso",
    tip: "Una crisis es un momento en que el malestar supera los recursos disponibles. Orden orientativo: calma, seguridad, validar, entender, un paso pequeño y contacto. Ante un peligro inmediato, la seguridad va primero. Preguntar por el suicidio no lo provoca. En España, el 024 atiende la conducta suicida y el 112, el peligro inmediato. Es mejor ofrecer menos y cumplirlo que prometer una disponibilidad imposible.",
    v: [
      "Crisis=Momento en que el malestar supera los recursos disponibles de la persona",
      "024=Línea española gratuita de atención a la conducta suicida, las 24 horas y con chat",
      "112=Teléfono al que se llama si el peligro es inmediato",
      "Riesgo agudo sobre crónico=Lo que ha cambiado hoy respecto a lo habitual en esa persona",
      "Minimizar=Responder con frases como «mañana ni te acordarás»",
      "Sermonear=Responder con reproches como «con todo lo que tienes, no puedes ponerte así»",
      "Paso pequeño=Algo posible en las próximas horas, mejor si lo elige la persona",
      "Contacto posterior=Cita en pocos días y plan por escrito tras el momento más difícil"
    ],
    g: [
      "La crisis en el TLP suele tener un desencadenante ___.|interpersonal|hormonal|económico",
      "Al validar en una crisis, se valida la ___.|emoción|conducta|decisión",
      "Si el peligro es inmediato, en España se llama al ___.|112|024|016",
      "En plena crisis, para entender qué pasa conviene buscar ___.|el desencadenante de hoy|el origen en la infancia|el diagnóstico asociado",
      "Prometer una disponibilidad imposible puede confirmar el miedo al ___.|abandono|contacto|ingreso"
    ],
    tf: [
      "Preguntar con claridad por las ideas de suicidio puede provocarlas.|F|Preguntar no las provoca, y permite saber qué ha cambiado hoy respecto a lo habitual.",
      "El 024 atiende también por chat y de forma gratuita.|V",
      "La noche de una crisis es buen momento para decidir un cambio completo de tratamiento.|F|Decidir a lo grande esa misma noche empeora las cosas. Es mejor un paso pequeño y posible.",
      "Ante un peligro inmediato, la seguridad va antes que los demás pasos.|V"
    ],
    q: [
      "Lucía, de 19 años, llega muy angustiada porque su novia le ha pedido un tiempo. Con ella ya calmada, ¿qué hace ahora la psicóloga?|Le pregunta si ha pensado en suicidarse|Le pide que cuente cómo fue su infancia|Le propone decidir si rompe la relación|Tras la calma va la seguridad. Preguntar no provoca las ideas de suicidio.",
      "Un padre le dice a su hijo Bruno, de 20 años, en plena crisis: «Mañana ni te acordarás». ¿Qué está haciendo?|Minimizar|Validar|Sermonear|Suele decirse con buena intención, pero resta importancia a lo que para él es una emergencia.",
      "¿Qué oferta de una terapeuta es más útil en una crisis?|«Te llamo mañana a las diez, como hemos quedado»|«Llámame siempre que quieras, a cualquier hora»|«Cuando se te pase del todo, pides otra cita»|Una promesa imposible se rompe y refuerza el temor. Es mejor ofrecer menos y cumplirlo.",
      "La crisis ha bajado, pero el problema con la pareja sigue ahí. ¿Cómo se interpreta?|La crisis ya permite trabajar el problema|La intervención en la crisis ha fallado|La persona necesita un ingreso prolongado|El objetivo era pasar la ola con seguridad, no resolver una vida entera esa tarde."
    ],
    inc: [
      "Sobre la actuación en una crisis|Conviene repasar cuanto antes la historia de la infancia|Conviene hablar despacio y reducir la gente alrededor|Conviene acordar una cita para los días siguientes|Se busca el desencadenante de hoy. La infancia no es para ese momento."
    ],
    seq: [
      "Seis pasos ante una crisis sin peligro inmediato|Calma>Seguridad>Validar>Entender el desencadenante>Un paso pequeño>Contacto posterior"
    ],
    cls: [
      "Frases en una crisis|Ayudan: «con lo que ha pasado, tiene sentido que estés así»; «¿qué ha ocurrido hoy?»; «nos vemos el jueves»|Empeoran: «mañana ni te acordarás»; «llámame siempre, a cualquier hora»; «con todo lo que tienes, no puedes ponerte así»"
    ] },
  { t: "Ingresos, continuidad y despedidas",
    tip: "No hay ensayos que muestren que el ingreso prevenga el suicidio en el TLP, y eso obliga a decidir caso por caso, no a descartarlo. Puede estar indicado ante un riesgo agudo no manejable fuera, síntomas psicóticos o comorbilidad grave, y funciona mejor si es breve, pactado y con un objetivo. La atención escalonada es una propuesta organizativa, y se puede entrar en cualquier peldaño. Los finales se planifican, porque pueden reactivar el miedo al abandono.",
    v: [
      "Ingreso breve autosolicitado=Estancia corta que pide la persona según unas condiciones pactadas de antemano",
      "Atención escalonada=Organización que ajusta la intensidad de la ayuda a la necesidad de cada momento",
      "Hospital de día=Más intensidad de tratamiento sin dejar la vida en casa",
      "Paris (2019)=Autor que recuerda que faltan ensayos sobre el ingreso como prevención del suicidio",
      "Westling et al. (2019)=Estudio sueco que no redujo los días de hospital frente a lo habitual",
      "Terapia especializada=Escalón indicado si la gravedad persiste tras la atención general",
      "Final planificado=Cierre avisado con tiempo, por fases y con sesiones más espaciadas",
      "Reunión a tres=Encuentro que presenta en persona al siguiente profesional"
    ],
    g: [
      "El ingreso funciona mejor si es ___, pactado y con un objetivo claro.|breve|completo|indefinido",
      "El ingreso breve autosolicitado se ha estudiado en ___.|Suecia|Alemania|Austria",
      "Para la mayoría, el primer escalón es la atención ___ bien informada.|general|hospitalaria|especializada",
      "Antes de terminar, se aconseja ___ las sesiones en vez de cortar.|espaciar|duplicar|acortar",
      "Un cambio de terapeuta puede reactivar el miedo ___.|al abandono|al hospital|al fármaco"
    ],
    tf: [
      "Como no hay ensayos que prueben que el ingreso prevenga el suicidio, debe evitarse siempre.|F|La falta de ensayos no prueba que sea inútil. Puede estar indicado si el riesgo agudo no es manejable fuera.",
      "«Dormir, revisar la medicación y cerrar la cita del jueves» es un buen objetivo de ingreso.|V",
      "Una persona con riesgo alto debe pasar antes por los escalones inferiores.|F|Se puede subir o bajar según el momento, sin recorrer los demás peldaños.",
      "La propuesta de cuatro escalones es organizativa y no resulta de un ensayo.|V"
    ],
    q: [
      "Tomás, de 52 años, falta a dos sesiones después de saber que su terapeuta cambia de centro. ¿Qué respuesta es la más útil?|Llamarle y hablar de lo que supone la despedida|Darle de alta por falta de interés en la terapia|Esperar a que él explique por qué no ha venido|Los finales pueden reactivar el miedo al abandono. No venir puede doler menos que despedirse.",
      "En 62 personas, el uso del ingreso autosolicitado bajó durante cuatro años. ¿Qué se puede concluir?|Que bajó, sin poder atribuirlo al programa|Que el programa redujo los ingresos|Que el programa previene el suicidio|Al ser solo un seguimiento, no permite saber si el descenso se debe al programa.",
      "Adela, de 44 años, necesita más intensidad de tratamiento y quiere seguir viviendo en casa. ¿Qué recurso encaja mejor?|El hospital de día|El ingreso breve|La atención general|El hospital de día da más intensidad sin dejar la vida en casa. El ingreso breve se reserva al riesgo agudo.",
      "¿Qué caracteriza al ingreso breve autosolicitado?|No hay que demostrar que se está peor|No hay que acordar condiciones previas|No hay límite para la duración del ingreso|La persona acuerda de antemano unas condiciones y puede pedir unos días de hospital."
    ],
    inc: [
      "Sobre el ingreso en el TLP|Un buen objetivo es ingresar «hasta estar bien»|Puede apartar del trabajo, los vínculos y la terapia|Puede estar indicado si hay síntomas psicóticos|«Hasta estar bien» no es un objetivo. Hace falta uno concreto, breve y pactado."
    ],
    seq: [
      "Escalones de atención, de menor a mayor intensidad|Atención general bien informada>Terapia especializada>Hospital de día>Ingreso breve"
    ],
    cls: [] }
] },
{ n: 16, t: "Familia, estigma y recuperación", cap: 6, pir: "baja", mods: [
  { t: "Quienes cuidan",
    tip: "Quienes cuidan presentan carga, duelo, ansiedad y depresión, y necesitan atención propia. Esos datos describen un sufrimiento, no reparten culpas: el origen del TLP es multifactorial. Programas como Family Connections o MBT-FACTS ofrecen información y habilidades, aunque no está claro cuánto superan a otras formas de apoyo. El secreto profesional no impide escuchar a la familia ni darle información general.",
    v: [
      "Carga del cuidador=Impacto emocional, físico, social y económico de cuidar a otra persona",
      "Family Connections=Programa para familiares con información, habilidades y apoyo mutuo",
      "MBT-FACTS=Cinco sesiones basadas en la mentalización que imparten familiares formados",
      "Bailey y Grenyer (2013)=Revisión de seis estudios con 465 cuidadores",
      "Duelo del cuidador=Pena por los planes imaginados, la relación de antes o la tranquilidad",
      "Guillén et al. (2024)=Ensayo español aleatorizado de un programa para familiares",
      "Empoderamiento familiar=Única medida que destacó en el seguimiento del ensayo español",
      "Secreto profesional=Límite a lo que se cuenta de la persona adulta en tratamiento"
    ],
    g: [
      "En Bailey y Grenyer (2013), la carga superaba en torno a ___ desviación típica la de otros cuidadores.|media|una|doble",
      "MBT-FACTS lo imparten ___ formados.|familiares|psiquiatras|voluntarios",
      "En Hoffman et al. (2005) bajaron la carga y el duelo y aumentó la sensación de ___.|dominio|culpa|compañía",
      "El origen del TLP es ___, y por eso no cabe culpar a la familia.|multifactorial|hereditario|desconocido",
      "En el embarazo y el posparto, una revisión localizó solo ___ estudios sobre intervenciones.|siete|veinte|cincuenta"
    ],
    tf: [
      "Bailey y Grenyer (2013) demostraron que la forma de cuidar causa el TLP.|F|Su revisión describe el malestar de quienes cuidan, no las causas del trastorno.",
      "El duelo de quienes cuidan puede aparecer aunque nadie haya muerto.|V",
      "El secreto profesional impide que el psicólogo escuche a los familiares de un adulto.|F|Limita lo que se cuenta de la persona, pero no escuchar ni dar información general.",
      "En el ensayo español, al terminar no hubo diferencias significativas con el otro programa.|V"
    ],
    q: [
      "Rosa, madre de Gabriel, de 23 años y con TLP, cree que si no le contesta en un minuto lo que ocurra será culpa suya. ¿Qué la ayuda más?|Acordar con él qué hará ella y a quién más llamar|Dejar de contestar para que él aprenda a esperar|Estar disponible todo el día hasta que él mejore|Repartir la responsabilidad y prever los recursos de urgencia permite seguir ahí a largo plazo.",
      "El padre de una paciente adulta pide hablar con su psicóloga. ¿Qué puede hacer ella sin faltar al secreto profesional?|Escucharle y darle información general|Contarle lo tratado en la última sesión|Negarse a cualquier contacto con él|El secreto limita lo que se cuenta de la persona, no la escucha ni la información general.",
      "¿Qué limita las conclusiones del estudio de Hoffman et al. (2005)?|Comparó el antes con el después|Incluyó solo a personas con TLP|Halló un aumento de la carga|Eran además solo 44 participantes. Sin grupo de comparación, los cambios se interpretan con cautela.",
      "Alba, de 30 años, tiene TLP y acaba de ser madre. ¿Qué enfoque es el más adecuado?|Ofrecerle apoyo pronto si lo necesita|Vigilarla por tener ese diagnóstico|Desaconsejarle que cuide ella sola|El diagnóstico no equivale a incapacidad para cuidar. Ofrecer apoyo pronto es más útil que vigilar."
    ],
    inc: [
      "Sobre las familias y los cuidadores|Lo más honesto es decirles que no pueden hacer nada|Family Connections incluye información y apoyo mutuo|Cuidarse permite acompañar durante más tiempo|«Es culpa vuestra» y «no podéis hacer nada» son dos mensajes falsos."
    ],
    seq: [],
    cls: [] },
  { t: "Validar y poner límites",
    tip: "Validar es reconocer que una emoción tiene sentido, no aprobar una conducta, dar la razón ni ceder. Poner un límite es decir qué haré yo y qué no, para proteger algo, sin buscar que el otro sufra. Las dos cosas se necesitan, y el orden ayuda: primero la emoción, después el límite. Si hay riesgo de suicidio, la seguridad pasa por delante de cualquier pacto.",
    v: [
      "Validar=Reconocer que una emoción tiene sentido, sin aprobar por ello la conducta",
      "Límite=Decir de forma clara y previsible qué haré y qué no, para proteger algo",
      "Castigo=Respuesta que busca que el otro sufra por lo que hizo",
      "Hablar en primera persona=Decir «no contesto a partir de las doce» en vez de «no respetas nada»",
      "Avisar antes=Anunciar un límite en calma y no en plena discusión",
      "Explicar qué sí=Añadir una alternativa al no, como «mañana desayunamos juntos»",
      "Reparar=Volver y reconocer «antes te he hablado mal»",
      "Invalidar=Responder a una emoción con frases como «no es para tanto»"
    ],
    g: [
      "Poner límites sin validar suele sonar a ___.|rechazo|permiso|consuelo",
      "Al combinar ambas cosas, primero va ___.|la emoción|el límite|el consejo",
      "Un límite que cambia cada día crea más ___ que no tenerlo.|inseguridad|confianza|obediencia",
      "A diferencia del castigo, el límite ___ algo.|protege|prohíbe|compensa",
      "Un límite improvisado en plena discusión parece una ___.|represalia|validación|promesa"
    ],
    tf: [
      "Quien valida una emoción está dando la razón a la otra persona.|F|Reconoce que la emoción tiene sentido, sin aprobar la conducta ni aceptar una petición.",
      "Hay situaciones en que basta con validar y no hace falta ningún límite.|V",
      "Un pacto sobre horarios debe mantenerse aunque aparezca riesgo de suicidio.|F|Con riesgo de suicidio, la seguridad pasa por delante de cualquier pacto sobre horarios.",
      "La persona con TLP también puede validar a quien la cuida.|V"
    ],
    q: [
      "Diego, de 28 años, grita durante una discusión. ¿Qué frase valida y pone un límite a la vez?|«Veo que estás muy enfadado. Seguimos sin gritos»|«Estás fuera de ti. Vete hasta que te calmes»|«Tienes razón en todo. Haré lo que me pides»|Nombra la emoción y fija una condición clara. Las otras frases invalidan o ceden.",
      "Elena, que tiene TLP, se angustia cuando su pareja, Nuria, sale con compañeras. ¿Qué acuerdo les conviene más?|Dos mensajes fijos, pactados una tarde tranquila|No responder nunca, para que Elena se acostumbre|Volver a casa siempre que Elena escriba angustiada|Un límite previsible, avisado en calma y que se cumple da pruebas repetidas de que Nuria vuelve.",
      "Un hijo le dice a su madre «me odias». ¿Qué respuesta valida sin dar la razón?|«Te has sentido rechazado cuando me he ido»|«Puede que sí, ya no sé ni lo que siento»|«Con todo lo que hago, no digas tonterías»|Se valida lo que se puede validar, el rechazo sentido, sin confirmar una interpretación.",
      "¿Qué diferencia un límite de un castigo?|El límite busca proteger, y el castigo, hacer sufrir|El límite se improvisa, y el castigo se avisa antes|El límite lo pone un profesional, y el castigo, la familia|El límite protege el descanso, el dinero, el respeto o la propia relación."
    ],
    inc: [
      "Sobre cómo poner límites|El mejor momento es en plena discusión|Conviene prometer solo lo que se pueda mantener|Ayuda explicar también qué sí se ofrece|Un límite se entiende si se anuncia en calma. Improvisado en la discusión parece una represalia."
    ],
    seq: [],
    cls: [
      "¿Valida o invalida?|Valida: «te hacía ilusión y duele»; «te sientes muy solo ahora»; «entiendo que te haya dolido»|Invalida: «no es para tanto»; «estás fuera de ti»; «siempre igual»"
    ] },
  { t: "Estigma y equipos",
    tip: "La mayoría de los estudios revisados por Sansone y Sansone (2013) encontró actitudes profesionales negativas hacia el TLP. El estigma estructural está en normas y costumbres que excluyen, aunque nadie tenga mala intención. La contratransferencia puede llevar al rescate o al rechazo. Cuando un equipo discrepa, ayuda juntar escenas concretas y pactar un plan, no atribuirlo a una maniobra de la persona.",
    v: [
      "Estigma estructural=Normas y prácticas que excluyen o ponen barreras, aunque no haya mala intención",
      "Contratransferencia=Reacciones emocionales del profesional ante la persona a la que atiende",
      "Rescate=Extremo que lleva al profesional a saltarse los propios límites",
      "Rechazo=Extremo que lleva al profesional a buscar motivos para derivar",
      "Sansone y Sansone (2013)=Revisión sobre actitudes profesionales, negativas en la mayoría de los estudios",
      "Klein et al. (2022)=Autores que describen el estigma en reglas y costumbres de los servicios",
      "Lenguaje descriptivo=Escribir «tiene un diagnóstico de TLP» en vez de usar una etiqueta",
      "Plan compartido=Documento que el equipo y la persona conocen y han elaborado juntos"
    ],
    g: [
      "Buscar motivos para derivar es una muestra de ___.|rechazo|rescate|escisión",
      "La formación mejora las actitudes, sobre todo si explica el ___ real.|pronóstico|tratamiento|origen",
      "Con las reuniones breves, el equipo busca acordar respuestas ___.|coherentes|inmediatas|individuales",
      "Que una persona desconfíe de un servicio nuevo puede ser simplemente ___.|memoria|escisión|rechazo",
      "El estigma ___ está en las reglas, no solo en las actitudes.|estructural|internalizado|profesional"
    ],
    tf: [
      "El estigma estructural requiere que algún profesional tenga mala intención.|F|Son reglas y costumbres que excluyen o ponen barreras aunque nadie tenga mala intención.",
      "Un mismo profesional puede pasar del rescate al rechazo en unas semanas.|V",
      "La división de un equipo se debe a una maniobra calculada de la persona con TLP.|F|La escisión no es calculada. Cada profesional ha visto una parte, y falta juntarlas.",
      "Reconocer el estigma es compatible con admitir que el trabajo puede ser intenso.|V"
    ],
    q: [
      "En una planta, el equipo discute sobre Joaquín, de 58 años: unos lo ven encantador y otros no lo soportan. ¿Qué ayuda más?|Que cada uno cuente una escena concreta|Que decida quien lleve más años en el equipo|Que cada uno le trate según su propio criterio|Al juntar escenas sin adjetivos se descubre el patrón y se puede acordar una respuesta común.",
      "¿Qué anotación en la historia describe en vez de juzgar?|«Se ha autolesionado y no sabemos la función»|«Se ha autolesionado para conseguir atención»|«Se ha autolesionado porque es un caso difícil»|Describir abre preguntas. Atribuir una intención sin saberla las cierra.",
      "Una psicóloga contesta de madrugada, alarga las sesiones y siente que solo ella puede ayudar a Álex, de 21 años. ¿Qué extremo refleja?|El rescate|El rechazo|La escisión|El rescate lleva a saltarse los propios límites. La supervisión regular ayuda a detectarlo.",
      "Un centro no admite a personas con TLP en sus grupos por norma interna. ¿De qué es ejemplo?|De estigma estructural|De contratransferencia|De atención escalonada|La norma excluye por sí misma, con independencia de la intención de cada profesional."
    ],
    inc: [
      "Sobre el estigma y los equipos|La supervisión solo hace falta cuando surge un conflicto|El plan escrito debe conocerlo también la persona|Se puede pedir una segunda opinión y explicaciones|La supervisión que ayuda es regular, no solo cuando hay un incendio."
    ],
    seq: [],
    cls: [
      "Lenguaje en la historia clínica|Describe: «tiene un diagnóstico de TLP»; «teme el alta»; «al equipo le está costando ayudarle»|Juzga: «es un límite»; «manipula»; «paciente difícil»"
    ] },
  { t: "Una vida que merezca la pena",
    tip: "La mayoría alcanza la remisión de los síntomas, pero la recuperación en sentido amplio, que suma buen funcionamiento social y laboral, es menos frecuente y más lenta. La recuperación personal consiste en construir una vida con sentido, haya o no síntomas residuales. La vida propia es parte del tratamiento, no el premio por terminarlo. Mejorar no es una línea recta, y una recaída no devuelve al principio.",
    v: [
      "Remisión=Dejar de cumplir los criterios diagnósticos durante un tiempo definido",
      "Recuperación personal=Construir una vida con sentido, aunque queden algunos síntomas",
      "Recuperación en sentido amplio=Menos síntomas y además buen funcionamiento social y laboral",
      "Ng et al. (2016)=Revisión de 19 estudios sobre lo que la propia gente entiende por recuperarse",
      "Mapa de la recuperación=Esquema orientativo de seis áreas en torno a una vida propia",
      "Recaída=Vuelta de los síntomas que no borra lo aprendido",
      "Fortalezas=Sensibilidad, intensidad, humor o capacidad de cuidar que la persona valora",
      "Pregunta del martes=Imaginar una tarde corriente dentro de un año para orientar las metas"
    ],
    g: [
      "La remisión de los síntomas es más ___ que la recuperación social y laboral.|frecuente|lenta|tardía",
      "La vida propia es ___ del tratamiento.|parte|el premio|el final",
      "La recuperación personal admite que queden algunos ___.|síntomas|ingresos|fármacos",
      "El mapa de la recuperación es ___, no un resultado de investigación.|orientativo|obligatorio|estadístico",
      "Un voluntariado de dos horas aporta estructura, identidad y relaciones con menos ___.|carga|apoyo|sentido"
    ],
    tf: [
      "Conviene esperar a estar bien para volver a estudiar, trabajar o hacer amigos.|F|Esperar puede alargar el problema. Se empieza con pasos pequeños y los apoyos necesarios.",
      "Los criterios clínicos de recuperación permiten comparar estudios.|V",
      "Una recaída tras meses buenos devuelve a la persona a la casilla de salida.|F|Conoce mejor sus señales, tiene habilidades y sabe a quién llamar.",
      "La vivienda, el dinero y los horarios del centro también influyen en la recuperación.|V"
    ],
    q: [
      "Iker, de 38 años, lleva cinco sin ingresos, trabaja media jornada y aún tiene tardes malas. ¿Qué concepto describe mejor su situación?|Recuperación personal|Ausencia de mejoría|Curación sin síntomas|Construye una vida con sentido aunque queden síntomas. La recuperación personal no exige que desaparezcan.",
      "Sara, de 25 años, lleva un año sin autolesionarse y se siente perdida. ¿Cómo se entiende ese vacío?|Señala la siguiente tarea de la terapia|Demuestra que la terapia ha fallado|Indica que la remisión no era real|La crisis ocupaba un espacio que ahora está en blanco. Toca pensar qué ponerle a esa vida.",
      "Un titular dice: «La mayoría se recupera del TLP», y cita datos de remisión. ¿Qué error comete?|Confunde remisión con recuperación|Confunde remisión con respuesta|Confunde recuperación con recaída|La mayoría alcanza la remisión. La recuperación con buen funcionamiento es menos frecuente y más lenta.",
      "¿Qué concluyeron Ng et al. (2016)?|Se ha investigado poco qué entiende la gente por recuperarse|Se ha demostrado que la recuperación personal es infrecuente|Se ha acordado una definición única de recuperación|Revisaron 19 estudios con 1.122 participantes. Falta investigar qué valora la gente más allá de los síntomas."
    ],
    inc: [
      "Sobre la recuperación en el TLP|Las áreas de la vida deben recuperarse en un orden fijo|La terapia no pretende apagar la intensidad de nadie|Se puede preguntar por las metas desde la primera cita|El mapa de la recuperación no tiene un orden obligatorio y sirve para conversar."
    ],
    seq: [],
    cls: [
      "¿Remisión o recuperación personal?|Remisión: se define por los síntomas; exige un tiempo definido; dejar de cumplir criterios|Recuperación personal: admite síntomas residuales; construir una vida con sentido; mira la vida en conjunto"
    ] }
] }
);

SP.register(window.COURSE);
})({});
