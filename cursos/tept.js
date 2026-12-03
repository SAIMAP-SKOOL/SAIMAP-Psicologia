(function(window){
// SAIMAP Psicología · Trastorno de Estrés Postraumático
// Contenido alineado con el temario SAIMAP «Trastorno de Estrés Postraumático» (v1.0, diciembre de 2026).
// Curso independiente (no es una asignatura del grado).
window.COURSE = {
  id: "tept",
  title: "Trastorno de Estrés Postraumático",
  short: "TEPT",
  area: "Psicopatología, clínica y salud",
  rutas: { grado: null, pir: { bloque: "Clínica, salud e intervención" } },
  temario: "Trastorno-de-Estres-Postraumatico_SAIMAP.pdf",
  capitulos: [
    { n: 1, t: "Antes del diagnóstico: estrés, trauma y la historia de una idea", from: 1, to: 3 },
    { n: 2, t: "El cuadro clínico: qué es el TEPT, cómo se vive y a quién afecta", from: 4, to: 6 },
    { n: 3, t: "¿Por qué unos sí y otros no? Mecanismos y vulnerabilidad", from: 7, to: 9 },
    { n: 4, t: "Diagnosticar con precisión: criterios, TEPT complejo y fronteras", from: 10, to: 12 },
    { n: 5, t: "Niños, adolescentes y evaluación del trauma", from: 13, to: 14 },
    { n: 6, t: "Tratar el TEPT: lo que funciona según la evidencia", from: 15, to: 16 }
  ],
  units: []
};

// SAIMAP Psicología · TEPT · Unidades 01–04
window.COURSE.units.push(
{ n: 1, t: "Cómo nació el trauma psicológico como diagnóstico", cap: 1, pir: "baja", mods: [
  { t: "Accidentes de tren, histeria y neurosis traumática",
    tip: "En el siglo XIX, Erichsen atribuyó a una lesión medular los síntomas de los supervivientes de accidentes de tren («railway spine»). Oppenheim (1889) propuso la neurosis traumática, una alteración funcional sin lesión demostrable. Charcot ligó la histeria a un choque emocional, y Janet describió la disociación de recuerdos abrumadores que no se integran. Lo típico tras un trauma no es reprimir el recuerdo, sino revivirlo sin quererlo.",
    v: [
      "Railway spine=Cuadro tras accidentes de tren que Erichsen atribuyó a una lesión medular",
      "John Erichsen=Cirujano británico que describió los cuadros posteriores a accidentes ferroviarios",
      "Neurosis traumática=Término de Oppenheim (1889) para secuelas nerviosas sin lesión estructural",
      "Hermann Oppenheim=Neurólogo alemán que dio al trauma su primera categoría diagnóstica con nombre",
      "Jean-Martin Charcot=Estudió la histeria en la Salpêtrière y la ligó a un choque emocional",
      "Disociación (Janet)=Separación de recuerdos abrumadores que no se integran en la memoria ordinaria",
      "Pierre Janet=Autor que anticipó los modelos actuales del recuerdo traumático fragmentado",
      "Sigmund Freud=Ligó la histeria a traumas tempranos y después se reorientó hacia la fantasía"
    ],
    g: [
      "Erichsen atribuyó los síntomas de los supervivientes de accidentes de tren a una lesión ___.|medular|cerebral|cardíaca",
      "Oppenheim propuso el término neurosis traumática en ___.|1889|1915|1952",
      "Charcot estudiaba la histeria en el hospital de la ___.|Salpêtrière|Charité|Pitié",
      "Janet llamó ___ al proceso por el que los recuerdos abrumadores quedan sin integrar.|disociación|represión|conversión",
      "Como las compañías ferroviarias podían tener que indemnizar, surgió pronto la sospecha de ___.|simulación|histeria|contagio"
    ],
    tf: [
      "Oppenheim atribuyó la neurosis traumática a una lesión estructural de la médula espinal.|F|La lesión medular era la explicación de Erichsen. Oppenheim propuso una alteración funcional sin lesión demostrable.",
      "Freud relacionó al principio los síntomas histéricos con experiencias traumáticas tempranas.|V",
      "La sospecha de simulación ante el trauma surgió con los soldados de la Primera Guerra Mundial.|F|Surgió ya con el railway spine, porque las compañías ferroviarias podían tener que indemnizar a las víctimas.",
      "Con la neurosis traumática, el trauma se convirtió por primera vez en una categoría diagnóstica con nombre propio.|V"
    ],
    q: [
      "Un viajero de 1880 sale ileso de un descarrilamiento, pero duerme mal, se sobresalta con los silbidos y evita las estaciones. Su médico le busca una lesión en la columna. ¿Qué idea guía esa búsqueda?|El «railway spine» de Erichsen|La neurosis traumática de Oppenheim|La disociación descrita por Janet|Erichsen atribuía estos cuadros a una lesión medular por la sacudida. Oppenheim hablaba de una alteración sin lesión.",
      "¿Qué idea de Janet anticipa los modelos actuales de memoria del TEPT?|El recuerdo fragmentado sin integrar|La fantasía como origen del síntoma|La lesión medular por la sacudida|Janet describió recuerdos abrumadores que quedan separados de la memoria ordinaria y se expresan como síntomas.",
      "¿Por qué perdió peso el trauma real en el psicoanálisis durante décadas?|Freud se reorientó hacia la fantasía|Charcot negó el papel del choque emocional|Janet atribuyó la histeria a una lesión|Freud pasó de los traumas tempranos a la fantasía y el conflicto interno, y el trauma real perdió protagonismo.",
      "¿Con qué relacionó Charcot algunos síntomas histéricos, como parálisis sin causa neurológica?|Con un choque emocional|Con una lesión medular|Con la simulación económica|Observó que aparecían tras sucesos que habían asustado intensamente al paciente."
    ],
    inc: [
      "Sobre las primeras explicaciones del trauma|Oppenheim acuñó el término shell shock|Erichsen habló de una lesión medular|Charcot ligó la histeria a un choque emocional|El shell shock lo popularizó Myers en 1915. Oppenheim propuso la neurosis traumática en 1889."
    ],
    seq: [],
    cls: [
      "Autor del siglo XIX|Erichsen: railway spine; lesión medular|Oppenheim: neurosis traumática; alteración funcional sin lesión|Janet: disociación; recuerdos sin integrar"
    ] },
  { t: "Las guerras mundiales: shell shock y neurosis de combate",
    tip: "En la Primera Guerra Mundial, Myers (1915) popularizó el «shell shock», atribuido al principio al daño cerebral por explosiones. Como aparecía también en soldados que nunca estuvieron cerca de una, se concluyó que pesaba la exposición al peligro, al horror y a la impotencia. En la Segunda Guerra Mundial se habló de neurosis de combate y fatiga de batalla, lo que desplazó el problema a la situación. El DSM-I (1952) incluyó la «gross stress reaction», y el DSM-II (1968) la eliminó.",
    v: [
      "Shell shock=Cuadro de soldados de la Primera Guerra Mundial popularizado por Myers (1915)",
      "Charles Myers=Psicólogo británico que popularizó el término «choque por obús»",
      "Neurosis de guerra=Nombre que subraya el peligro, el horror y la impotencia frente al golpe físico",
      "Neurosis de combate=Término de la Segunda Guerra Mundial para las secuelas del frente",
      "Fatiga de batalla=Término que sugiere que cualquiera llega al límite con una exposición extrema",
      "Gross stress reaction=Categoría del DSM-I (1952) para reacciones a un estrés extraordinario",
      "DSM-II (1968)=Edición que dejó el manual sin categoría específica para las secuelas del trauma",
      "Simulación=Sospecha de que los síntomas se exageran para obtener un beneficio"
    ],
    g: [
      "Myers popularizó el término shell shock en ___.|1915|1889|1944",
      "La hipótesis inicial del shell shock era un daño cerebral por la onda ___.|expansiva|sonora|térmica",
      "El término «fatiga» desplaza el problema del soldado supuestamente débil a la ___.|situación|herencia|voluntad",
      "El DSM-I incluyó la «gross stress reaction» en ___.|1952|1968|1980",
      "Tras el DSM-II, el DSM no tuvo una categoría específica para el trauma justo durante la guerra de ___.|Vietnam|Corea|Argelia"
    ],
    tf: [
      "El shell shock aparecía también en soldados que nunca habían estado cerca de una explosión.|V",
      "El DSM-II (1968) mantuvo la «gross stress reaction» del DSM-I.|F|La eliminó, y durante años no hubo en el DSM una categoría específica para las secuelas del trauma.",
      "El término «fatiga de batalla» atribuía los síntomas a la debilidad de carácter del soldado.|F|Sugería lo contrario: que cualquier persona expuesta el tiempo suficiente a condiciones extremas puede llegar al límite.",
      "En la Primera Guerra Mundial, los síntomas se interpretaban a menudo como cobardía o simulación.|V"
    ],
    q: [
      "Un soldado vuelve del frente con pesadillas y sobresaltos ante cualquier ruido fuerte. En Estados Unidos, en 1970, ¿qué diagnóstico era más probable?|Uno de ansiedad o de personalidad|La «gross stress reaction» del DSM-I|El trastorno de estrés postraumático|El DSM-II había eliminado la categoría y el TEPT aún no existía, así que se usaban otras etiquetas.",
      "¿Por qué se abandonó la explicación física del shell shock?|Aparecía sin exposición a explosiones|Los soldados mejoraban al volver al frente|Se hallaban lesiones medulares en autopsias|Al aparecer en soldados lejos de las explosiones, se concluyó que lo decisivo era la exposición al peligro y al horror.",
      "¿Qué idea del término «fatiga de batalla» conserva el TEPT moderno?|El suceso tiene un papel causal propio|Solo enferman los soldados predispuestos|El cuadro procede de un daño cerebral|«Fatiga» sitúa el problema en la situación extrema. Aun así, la mayoría de los expuestos no desarrolla el trastorno.",
      "¿Qué término corresponde a la Segunda Guerra Mundial?|Neurosis de combate|Neurosis traumática|Railway spine|En la Segunda Guerra Mundial se hablaba de neurosis de combate y fatiga de batalla. La neurosis traumática es de 1889."
    ],
    inc: [
      "Sobre el trauma en las guerras mundiales|El DSM-II mantuvo una categoría específica|Myers popularizó el término shell shock|La fatiga de batalla apunta a la situación|El DSM-II (1968) eliminó la «gross stress reaction» y no quedó una categoría específica para el trauma."
    ],
    seq: [
      "Nombres de las secuelas del trauma|Railway spine>Neurosis traumática>Shell shock>Neurosis de combate>Gross stress reaction"
    ],
    cls: [] },
  { t: "Vietnam, el movimiento de mujeres y el DSM-III",
    tip: "Dos movimientos sociales llevaron el TEPT al DSM-III (1980): los veteranos de Vietnam, apoyados por Shatan y Lifton, y el movimiento de mujeres, con el síndrome del trauma de violación de Burgess y Holmstrom (1974). El DSM-III lo situó entre los trastornos de ansiedad y reconoció por primera vez el papel causal de un factor externo. Herman (1992) propuso una forma compleja de trauma tras la victimización prolongada. Young (1995) lo ve en parte como una construcción sociopolítica, frente a quienes subrayan su validez transcultural.",
    v: [
      "Chaim Shatan=Psiquiatra que apoyó los grupos de conversación de veteranos de Vietnam",
      "Grupos de conversación=Espacios de veteranos donde se describieron intrusiones, evitación y culpa",
      "Trauma de violación=Síndrome descrito por Burgess y Holmstrom (1974), muy parecido al de los veteranos",
      "DSM-III (1980)=Primera edición que incluyó el TEPT, dentro de los trastornos de ansiedad",
      "Factor externo=El suceso, al que el DSM-III reconoció un papel causal en un trastorno mental",
      "Trauma and Recovery=Libro de Herman (1992), origen de la propuesta del TEPT complejo",
      "Construcción sociopolítica=Postura de Young (1995) sobre el origen histórico del diagnóstico",
      "Validez transcultural=Cuadros muy parecidos descritos en épocas y culturas distintas"
    ],
    g: [
      "Burgess y Holmstrom describieron el síndrome del trauma de violación en ___.|1974|1980|1992",
      "El DSM-III incluyó el TEPT dentro de los trastornos ___.|de ansiedad|disociativos|del estado de ánimo",
      "En sus primeras formulaciones, el suceso traumático se entendía como algo ___.|excepcional|cotidiano|inevitable",
      "Herman unió en un mismo análisis el trauma de combate y el de la violencia ___ y doméstica.|sexual|laboral|política",
      "Junto a Shatan, el psiquiatra Robert ___ apoyó los grupos de veteranos de Vietnam.|Lifton|Myers|Young"
    ],
    tf: [
      "El DSM-III situó el TEPT en un capítulo propio de trastornos relacionados con traumas.|F|Lo incluyó dentro de los trastornos de ansiedad. El capítulo propio llegó con el DSM-5 (2013).",
      "El síndrome del trauma de violación era muy parecido al cuadro descrito en los veteranos.|V",
      "La idea de que el suceso traumático queda fuera de la experiencia humana habitual resistió bien los datos.|F|No los resistió: la mayoría de la población vive algún suceso potencialmente traumático a lo largo de su vida.",
      "Que un diagnóstico nazca en un contexto social no impide que describa un fenómeno real.|V"
    ],
    q: [
      "¿Qué conclusión se extrajo al comparar a las víctimas de violación con los veteranos de Vietnam?|El cuadro dependía de la amenaza extrema|El cuadro dependía del tipo de suceso|El cuadro afectaba sobre todo a varones|La coincidencia mostraba que el cuadro no dependía del tipo de suceso, sino de haber vivido una amenaza extrema.",
      "¿Qué novedad de gran alcance supuso el DSM-III?|Un factor externo con papel causal|El criterio A2 de miedo u horror|El subtipo disociativo del TEPT|Por primera vez se reconocía que el suceso tenía un papel causal. El A2 es del DSM-IV, y el subtipo disociativo, del DSM-5.",
      "En un seminario, una alumna sostiene que el TEPT nació de las necesidades de un momento histórico concreto. ¿Qué autor respalda su postura?|Young|Herman|Lifton|Young (1995) defendió que el TEPT es en parte una construcción sociopolítica. Herman propuso el trauma complejo.",
      "¿Qué propuesta de Herman (1992) está en el origen del TEPT complejo?|Un trauma más complejo tras victimización prolongada|Un subtipo disociativo para veteranos de guerra|Unos criterios específicos para niños pequeños|En «Trauma and Recovery» propuso una forma de trauma más compleja tras la victimización prolongada."
    ],
    inc: [
      "Sobre la entrada del TEPT en el DSM-III|Se incluyó como un capítulo independiente|Unificó cuadros de guerra, accidente y agresión|Permitió comparar estudios con criterios comunes|Se incluyó dentro de los trastornos de ansiedad. El capítulo propio es del DSM-5."
    ],
    seq: [],
    cls: [
      "Movimiento que impulsó el DSM-III|Veteranos de Vietnam: Shatan; Lifton; grupos de conversación|Movimiento de mujeres: Burgess y Holmstrom; síndrome del trauma de violación; violencia doméstica"
    ] },
  { t: "Del DSM-IV a la CIE-11: una definición en movimiento",
    tip: "El DSM-IV (1994) añadió el criterio A2 (miedo, indefensión u horror) y el trastorno de estrés agudo, con tres grupos de síntomas. El DSM-5 (2013) creó un capítulo propio, sacó el TEPT de la ansiedad, eliminó el A2, pasó a cuatro grupos y añadió un subtipo disociativo y criterios para niños de 6 años o menos. La CIE-11 adoptó seis síntomas nucleares e incluyó el TEPT complejo, y el DSM-5-TR (2022) añadió el duelo prolongado. Según Kilpatrick et al. (2013), el 88 % de los casos DSM-5 cumplía también el DSM-IV.",
    v: [
      "Criterio A2=Exigencia del DSM-IV de miedo, indefensión u horror ante el suceso",
      "DSM-IV (1994)=Edición que introdujo el trastorno de estrés agudo",
      "DSM-5 (2013)=Edición que sacó el TEPT de los trastornos de ansiedad",
      "CIE-11=Clasificación con seis síntomas nucleares en tres grupos y TEPT complejo",
      "DSM-5-TR (2022)=Edición que añadió al capítulo el trastorno de duelo prolongado",
      "Criterion creep=Ampliación progresiva de lo que se considera suceso traumático",
      "Subtipo disociativo=Novedad del DSM-5, junto a los criterios para niños de 6 años o menos",
      "Kilpatrick et al. (2013)=Hallaron que el 88 % de los casos DSM-5 cumplía también el DSM-IV"
    ],
    g: [
      "El DSM-IV organizaba los síntomas del TEPT en ___ grupos.|tres|cuatro|dos",
      "La CIE-11 se aprobó en 2019 y entró en vigor en ___.|2022|2013|2020",
      "El DSM-5 incluyó criterios específicos para niños de ___ años o menos.|6|3|10",
      "Para frenar el «criterion creep», el DSM-5 excluyó la exposición a través de los medios, salvo la ___.|laboral|familiar|accidental",
      "Según Kilpatrick et al. (2013), cumplían también los criterios del DSM-IV el ___ de los casos DSM-5.|88 %|50 %|25 %"
    ],
    tf: [
      "El criterio A2 sigue vigente en el DSM-5-TR.|F|El DSM-5 lo eliminó porque personas sin miedo ni horror durante el suceso desarrollaban el cuadro completo.",
      "El TEPT salió de los trastornos de ansiedad porque incluye culpa, vergüenza, ira y cambios en la visión de uno mismo.|V",
      "El TEPT complejo apareció como diagnóstico propio en el DSM-5-TR.|F|Lo incluyó la CIE-11. El DSM-5-TR añadió al capítulo el trastorno de duelo prolongado.",
      "Los cambios del DSM-5 alteraron poco quién recibe el diagnóstico de TEPT.|V"
    ],
    q: [
      "Una policía actuó con total calma durante un tiroteo y, meses después, presenta el cuadro completo de TEPT. ¿Qué exigencia del DSM-IV habría dificultado su diagnóstico?|El criterio A2|El grupo de evitación|El grupo de hiperactivación|El A2 exigía miedo, indefensión u horror intensos durante el suceso. Por casos así se eliminó en el DSM-5.",
      "¿Qué cambio introdujo el DSM-IV (1994)?|El trastorno de estrés agudo|El subtipo disociativo|El capítulo propio del trauma|El DSM-IV añadió el A2 y el TEA. El subtipo disociativo y el capítulo propio son del DSM-5.",
      "¿Qué riesgo describe el término «criterion creep»?|Estirar el concepto de trauma|Reducir los síntomas nucleares|Endurecer el criterio de duración|Es la ampliación progresiva del criterio A hasta incluir casi cualquier experiencia negativa.",
      "¿Qué cambio introdujo el DSM-5-TR (2022) en el capítulo del TEPT?|Añadió el trastorno de duelo prolongado|Incorporó el TEPT complejo|Recuperó el criterio A2|Mantuvo la estructura del TEPT y añadió el duelo prolongado. El TEPT complejo es de la CIE-11, y el A2 se eliminó en el DSM-5."
    ],
    inc: [
      "Sobre los cambios del DSM-5|Mantuvo tres grupos de síntomas|Eliminó el criterio A2 del DSM-IV|Añadió un subtipo disociativo|El DSM-5 pasó de tres a cuatro grupos de síntomas."
    ],
    seq: [
      "Hitos en la definición del TEPT|DSM-III (1980)>DSM-IV (1994)>DSM-5 (2013)>CIE-11 (2019)>DSM-5-TR (2022)"
    ],
    cls: [
      "Edición|DSM-IV: criterio A2; trastorno de estrés agudo; tres grupos|DSM-5: capítulo propio; cuatro grupos; subtipo disociativo|CIE-11: seis síntomas nucleares; TEPT complejo"
    ] }
] },
{ n: 2, t: "El estrés: de la alarma corporal a la valoración personal", cap: 1, pir: "media", mods: [
  { t: "Cannon y Selye: lucha-huida y síndrome general de adaptación",
    tip: "Cannon describió la reacción de lucha o huida: el simpático se activa y la médula suprarrenal libera adrenalina para pelear o escapar. También desarrolló el concepto de homeostasis. Selye observó que estresores muy distintos producían una misma respuesta inespecífica, el síndrome general de adaptación, con tres fases: alarma, resistencia y agotamiento. Ninguno de los dos explica por qué la misma situación desborda a unas personas y apenas afecta a otras.",
    v: [
      "Lucha o huida=Activación simpática y adrenal que prepara para enfrentarse al peligro o escapar",
      "Homeostasis=Tendencia del organismo a mantener estables sus condiciones internas",
      "Síndrome general de adaptación=Respuesta inespecífica al estrés en tres fases, descrita por Selye",
      "Fase de alarma=Caída inicial de la resistencia (choque) seguida de su movilización (contrachoque)",
      "Fase de resistencia=Adaptación con un nivel superior al normal y gasto continuado de recursos",
      "Fase de agotamiento=Los recursos se agotan, la resistencia cae y aparecen enfermedad o daño",
      "Eustrés=Activación que estimula y mejora el rendimiento",
      "Distrés=Estrés perjudicial que acaba agotando los recursos"
    ],
    g: [
      "Ante un peligro, la médula suprarrenal libera ___.|adrenalina|cortisol|CRH",
      "Selye observó en animales suprarrenales agrandadas, úlceras gástricas y atrofia del ___.|timo|bazo|hígado",
      "En la fase de alarma, a la caída inicial de la resistencia le sigue el ___.|contrachoque|agotamiento|reajuste",
      "Selye diferenció el eustrés del distrés en ___.|1974|1936|1915",
      "Cannon estudió sobre todo la respuesta ___ ante la amenaza.|inmediata|mantenida|crónica"
    ],
    tf: [
      "En la fase de resistencia, el organismo mantiene un nivel de resistencia inferior al normal.|F|Lo mantiene por encima de lo normal, con un gasto continuado de recursos. La caída llega en el agotamiento.",
      "Selye llegó al síndrome general de adaptación al ver que agentes muy distintos producían una misma respuesta.|V",
      "El modelo transaccional del estrés se debe a Selye.|F|Es de Lazarus y Folkman (1984). Selye formuló el síndrome general de adaptación.",
      "Cannon y Selye tratan el estrés como una respuesta corporal bastante uniforme ante cualquier estresor.|V"
    ],
    q: [
      "Al cruzar una calle, una moto aparece de golpe y Beatriz salta hacia atrás antes de pensar. Su corazón sigue acelerado unos minutos y luego se calma. ¿Qué describe mejor esta respuesta?|La reacción de lucha o huida|La fase de agotamiento del SGA|La carga alostática de McEwen|Es la activación simpática inmediata descrita por Cannon, útil a corto plazo, que después se apaga sola.",
      "¿Qué ocurre en la fase de agotamiento del síndrome general de adaptación?|Cae la resistencia y aparece el daño|Sube la resistencia sobre lo normal|Se alternan el choque y el contrachoque|Si la exposición se prolonga, los recursos se agotan, la resistencia cae y aparecen la enfermedad o el daño.",
      "¿Qué limitación comparten Cannon y Selye?|No explican las diferencias individuales|No estudian ninguna respuesta hormonal|No describen respuestas inmediatas|Tratan el estrés como una respuesta uniforme y no explican por qué la misma situación desborda a unos y no a otros.",
      "Meses de precariedad laboral sin salida acaban agotando los recursos de un trabajador. Según Selye, ¿qué ilustra?|Distrés|Eustrés|Homeostasis|El distrés es el estrés perjudicial. El eustrés moviliza recursos útiles, como ante un examen importante."
    ],
    inc: [
      "Sobre Cannon y Selye|Cannon estudió la corteza suprarrenal|Selye describió tres fases sucesivas|Cannon desarrolló la homeostasis|Cannon estudió el simpático y la médula suprarrenal, que libera adrenalina. El cortisol procede de la corteza."
    ],
    seq: [
      "Fases del síndrome general de adaptación|Alarma>Resistencia>Agotamiento"
    ],
    cls: [
      "Autor|Cannon: lucha o huida; homeostasis; respuesta inmediata|Selye: síndrome general de adaptación; eustrés y distrés; estresores mantenidos"
    ] },
  { t: "Acontecimientos vitales y el modelo transaccional de Lazarus y Folkman",
    tip: "Holmes y Rahe (1967) crearon la Escala de Reajuste Social, que asigna unidades de cambio vital a cada acontecimiento, incluidos los positivos. Su límite es dar el mismo peso a un suceso para todos y olvidar las molestias diarias. Lazarus y Folkman (1984) definen el estrés como una transacción: hay estrés cuando la persona valora que las demandas superan sus recursos. La evaluación primaria valora qué está en juego, y la secundaria, los recursos.",
    v: [
      "SRRS=Escala de Reajuste Social de Holmes y Rahe (1967)",
      "Unidades de cambio vital=Valor de reajuste asignado a cada acontecimiento de la escala",
      "Modelo transaccional=Estrés como relación en que las demandas superan los recursos de la persona",
      "Evaluación primaria=Valoración de lo que está en juego: irrelevante, benigno o estresante",
      "Evaluación secundaria=Valoración de los recursos y opciones para afrontar la situación",
      "Desafío=Valoración de lo estresante como una oportunidad de ganar o crecer",
      "Afrontamiento=Esfuerzos cognitivos y conductuales para manejar las demandas",
      "Reevaluación=Revisión de las valoraciones al cambiar la situación o llegar información"
    ],
    g: [
      "En la SRRS, el acontecimiento que ocupa el primer lugar es la muerte del ___.|cónyuge|padre|hijo",
      "Si el daño ya ha ocurrido, la situación estresante se valora como ___.|daño-pérdida|amenaza|desafío",
      "Pedir información a recursos humanos ante una reestructuración es un afrontamiento centrado en ___.|el problema|la emoción|la valoración",
      "La SRRS incluye sucesos positivos, como casarse, porque también obligan a ___ la vida.|reorganizar|interrumpir|evaluar",
      "Según Lazarus y Folkman, el proceso clave del estrés es la evaluación ___.|cognitiva|fisiológica|social"
    ],
    tf: [
      "La escala de Holmes y Rahe incluye solo sucesos negativos, como divorcios o despidos.|F|Incluye también sucesos positivos, como casarse o tener un hijo, porque también exigen reajuste.",
      "Para Lazarus y Folkman, el estrés no está solo en el suceso ni solo en la persona.|V",
      "El afrontamiento centrado en el problema es siempre más adaptativo que el centrado en la emoción.|F|Ningún tipo de afrontamiento es bueno o malo en sí: depende de si la situación se puede cambiar.",
      "Una crítica a la SRRS es que deja fuera las pequeñas molestias diarias.|V"
    ],
    q: [
      "Dos compañeras reciben el mismo aviso de reestructuración. Una piensa que no tiene recursos y no duerme, y la otra actualiza su currículo. ¿Qué explica mejor la diferencia?|La evaluación y el afrontamiento|Las unidades de cambio vital|La fase del síndrome de Selye|El suceso es idéntico. Cambian la valoración que hace cada una y su forma de afrontarlo, como plantea el modelo transaccional.",
      "¿Qué pregunta responde la evaluación secundaria?|¿Qué puedo hacer?|¿Qué está en juego?|¿Ha cambiado la situación?|La primaria valora qué está en juego, y la secundaria, los recursos y opciones. La reevaluación revisa ambas.",
      "¿Qué crítica principal se hace al enfoque de los acontecimientos vitales?|Ignora el significado personal|Incluye también sucesos positivos|Suma los valores de un periodo|Da el mismo peso a un suceso para todos, aunque un divorcio puede ser una catástrofe para unos y un alivio para otros.",
      "¿Qué modelo del TEPT retoma la idea de valoración subjetiva del modelo transaccional?|El de Ehlers y Clark|El de Foa y Kozak|El de Brewin|Ehlers y Clark sostienen que el TEPT se mantiene en parte por valoraciones negativas del trauma y de sus consecuencias."
    ],
    inc: [
      "Sobre el modelo transaccional|La evaluación primaria valora los recursos|El afrontamiento puede centrarse en la emoción|Las valoraciones se revisan al reevaluar|La primaria valora qué está en juego. Los recursos se valoran en la evaluación secundaria."
    ],
    seq: [
      "Proceso del modelo transaccional|Estresor>Evaluación primaria>Evaluación secundaria>Afrontamiento>Reevaluación"
    ],
    cls: [] },
  { t: "El eje hipotálamo-hipófiso-adrenal y la respuesta simpática",
    tip: "La vía rápida, simpático-adrenomedular, actúa en segundos: la médula suprarrenal libera adrenalina y noradrenalina. La vía lenta, el eje HHA, actúa en minutos: CRH del hipotálamo, ACTH de la hipófisis y cortisol de la corteza suprarrenal, que frena el sistema por retroalimentación negativa. En el TEPT se han descrito CRH y noradrenalina elevadas, y Yehuda propuso hipocortisolismo, pero Meewisse et al. (2007) no hallaron diferencias globales en el cortisol basal: no está siempre alto.",
    v: [
      "CRH=Hormona liberadora de corticotropina, segregada por el hipotálamo",
      "ACTH=Corticotropina que la hipófisis libera a la sangre",
      "Cortisol=Hormona de la corteza suprarrenal que moviliza energía y frena el eje",
      "Retroalimentación negativa=Freno del eje al unirse el cortisol a receptores de hipotálamo e hipófisis",
      "Receptores de glucocorticoides=Lugar de unión del cortisol que permite apagar la respuesta",
      "Médula suprarrenal=Glándula final de la vía rápida, que libera adrenalina y noradrenalina",
      "Hipocortisolismo=Patrón de cortisol bajo descrito por Yehuda en el TEPT",
      "Meewisse et al. (2007)=Metaanálisis sin diferencias globales de cortisol basal en el TEPT"
    ],
    g: [
      "El eje simpático-adrenomedular actúa en ___.|segundos|minutos|horas",
      "En el eje HHA, la hipófisis segrega ___.|ACTH|CRH|cortisol",
      "El cortisol se libera en la ___ suprarrenal.|corteza|médula|cápsula",
      "En el TEPT se han descrito niveles elevados de CRH en el líquido ___.|cefalorraquídeo|sinovial|intersticial",
      "Según Meewisse et al., el cortisol era más bajo en las muestras tomadas por la ___.|tarde|mañana|noche"
    ],
    tf: [
      "En el TEPT, el cortisol basal está elevado de forma general respecto a los controles.|F|Meewisse et al. (2007) no hallaron diferencias globales. Solo era más bajo en algunos subgrupos.",
      "Yehuda describió en el TEPT una mayor sensibilidad a la retroalimentación negativa del eje HHA.|V",
      "La adrenalina procede de la corteza suprarrenal, y el cortisol, de la médula.|F|Es al revés: la médula libera adrenalina, y la corteza, cortisol. Confundirlas es una trampa típica.",
      "Los niveles elevados de noradrenalina en el TEPT encajan con la hiperactivación y los sobresaltos.|V"
    ],
    q: [
      "¿Qué subgrupos mostraron cortisol más bajo en el metaanálisis de Meewisse et al. (2007)?|Mujeres y casos con antecedentes de abuso|Varones y veteranos de guerra recientes|Muestras matutinas y personas mayores|Hallaron niveles más bajos en mujeres, en personas con abuso físico o sexual y en muestras tomadas por la tarde.",
      "En un experimento, se bloquean en un animal los receptores de glucocorticoides del hipotálamo y la hipófisis. ¿Qué cabe esperar?|Que la respuesta de estrés no se frene|Que la médula no libere adrenalina|Que la hipófisis deje de segregar ACTH|Sin la unión del cortisol a esos receptores falla la retroalimentación negativa, y el eje no se apaga.",
      "¿Qué secuencia describe la vía lenta de la respuesta de estrés?|Hipotálamo, hipófisis, corteza suprarrenal|Hipófisis, hipotálamo, médula suprarrenal|Hipotálamo, médula suprarrenal, hipófisis|CRH del hipotálamo, ACTH de la hipófisis y cortisol de la corteza suprarrenal.",
      "¿Qué conclusión prudente se extrae sobre el cortisol en el TEPT?|El eje está alterado, pero no de una sola forma|El cortisol está alto en todos los pacientes|El eje HHA funciona igual que en los controles|Puede ser normal o bajo según el subgrupo. El eje funciona de forma alterada, pero no de una única manera."
    ],
    inc: [
      "Sobre la respuesta fisiológica de estrés|El cortisol estimula la liberación de CRH|La vía simpática actúa en segundos|La ACTH actúa sobre la corteza suprarrenal|El cortisol frena la liberación de CRH y ACTH mediante retroalimentación negativa."
    ],
    seq: [
      "Eje hipotálamo-hipófiso-adrenal|El hipotálamo libera CRH>La hipófisis segrega ACTH>La corteza suprarrenal libera cortisol>El cortisol frena el eje"
    ],
    cls: [
      "Vía de respuesta al estrés|Simpático-adrenomedular: segundos; médula suprarrenal; adrenalina y noradrenalina|Eje HHA: minutos; corteza suprarrenal; CRH, ACTH y cortisol"
    ] },
  { t: "Alostasis, carga alostática y apoyo social",
    tip: "La alostasis es lograr estabilidad a través del cambio, ajustando los valores a lo que exige la situación. McEwen (1998) llamó carga alostática al desgaste por una activación excesiva o mal regulada, y describió cuatro perfiles: estrés repetido, falta de habituación, respuesta que no se apaga y respuesta insuficiente. El apoyo social tiene un efecto directo y otro amortiguador. La falta de apoyo fue el factor más asociado al TEPT en Brewin et al. (2000), con r ≈ 0,40.",
    v: [
      "Alostasis=Estabilidad lograda ajustando los valores a lo que exige la situación",
      "Carga alostática=Desgaste por una activación excesiva o mal regulada de los sistemas de estrés",
      "Estrés repetido=Muchos estresores seguidos sin tiempo de recuperación",
      "Falta de habituación=La respuesta no disminuye ante un estresor que se repite",
      "Respuesta que no se apaga=La activación sigue cuando el estresor ya ha terminado",
      "Respuesta insuficiente=Un sistema responde poco y otros compensan en exceso",
      "Efecto directo=Las relaciones de apoyo favorecen la salud haya o no estrés",
      "Efecto amortiguador=Protección del apoyo social que actúa sobre todo cuando hay estrés"
    ],
    g: [
      "McEwen propuso el concepto de carga alostática en ___.|1998|1984|2007",
      "Una respuesta sana se activa ante el estresor, es proporcionada y se ___ cuando este desaparece.|apaga|mantiene|duplica",
      "En el metaanálisis de Brewin et al. (2000), la falta de apoyo social se asoció con el TEPT con r ≈ ___.|0,40|0,28|0,10",
      "En el metaanálisis de Ozer et al. (2003), el apoyo social se asoció con el TEPT con un r de ___.|−0,28|−0,40|0,40",
      "Sobresaltarse igual cada vez que pasa el tren de al lado ilustra la falta de ___.|habituación|recuperación|regulación"
    ],
    tf: [
      "El efecto amortiguador del apoyo social protege igual haya o no estrés.|F|Eso describe el efecto directo. El amortiguador protege sobre todo cuando hay estrés, al reducir el impacto del estresor.",
      "El daño del estrés depende también de la acumulación y de la regulación de la respuesta a lo largo del tiempo.|V",
      "En el metaanálisis de Brewin et al. (2000), el apoyo social se asoció con el TEPT con un r de −0,28.|F|Ese dato es de Ozer et al. (2003). En Brewin et al. (2000), la falta de apoyo social alcanzó r ≈ 0,40.",
      "La hiperactivación sostenida del TEPT recuerda a los perfiles de falta de habituación y de respuesta que no se apaga.|V"
    ],
    q: [
      "Tras una discusión, Óscar sigue tenso durante horas aunque el conflicto ya se ha resuelto. ¿Qué perfil de McEwen ilustra?|Respuesta que no se apaga|Falta de habituación|Respuesta insuficiente|La activación continúa cuando el estresor ya ha terminado. La falta de habituación es no reducir la respuesta ante su repetición.",
      "Saber que se cuenta con ayuda hace que una situación parezca menos amenazante. ¿Qué efecto del apoyo social ilustra?|Amortiguador|Directo|Alostático|El efecto amortiguador actúa en la evaluación y el afrontamiento cuando hay estrés. Esta distinción apareció en el PIR 2026.",
      "¿En qué se diferencia la alostasis de la homeostasis de Cannon?|Logra estabilidad mediante el cambio|Mantiene los valores en un punto fijo|Solo actúa ante estresores crónicos|La homeostasis sugiere volver a un punto fijo. La alostasis ajusta los valores, como el cortisol a lo largo del día.",
      "¿Qué metaanálisis halló que la falta de apoyo social era el factor más asociado al TEPT?|Brewin et al. (2000)|Ozer et al. (2003)|Meewisse et al. (2007)|En Brewin et al. (2000) alcanzó r ≈ 0,40. En Ozer et al. (2003), el apoyo se asoció con menos TEPT."
    ],
    inc: [
      "Sobre la carga alostática|Depende solo de la intensidad del suceso|Incluye el perfil de estrés repetido|La describió McEwen en 1998|El daño depende también de la acumulación y de la regulación de la respuesta a lo largo del tiempo."
    ],
    seq: [],
    cls: [
      "Perfil de carga alostática|Estrés repetido: turnos encadenados en urgencias; sin tiempo de recuperación|Falta de habituación: sobresalto igual ante el tren de cada día; la respuesta no disminuye|Respuesta que no se apaga: tensión horas después de una discusión; activación tras el estresor"
    ] }
] },
{ n: 3, t: "Cuándo un suceso se considera traumático", cap: 1, pir: "alta", mods: [
  { t: "El criterio A y sus cuatro vías de exposición",
    tip: "El criterio A es la puerta de entrada: sin él no hay TEPT, por intensos que sean los síntomas. Exige exposición a muerte real o amenaza, lesión grave o violencia sexual por experiencia directa, presencia directa, conocimiento de lo ocurrido a un familiar o amigo íntimo (si es muerte, violenta o accidental) o exposición laboral repetida o extrema a detalles aversivos. No cuentan la muerte natural ni la exposición por medios ajena al trabajo.",
    v: [
      "Criterio A=Exposición a muerte real o amenaza, lesión grave o violencia sexual",
      "Experiencia directa=Sufrir uno mismo la agresión, el accidente o la catástrofe",
      "Presencia directa=Ver en persona cómo el suceso le ocurre a otra persona",
      "Conocimiento=Saber que el suceso le ocurrió a un familiar o amigo íntimo",
      "Exposición laboral=Contacto repetido o extremo con detalles aversivos por motivos de trabajo",
      "Muerte natural=Fallecimiento por enfermedad, excluido del criterio aunque sea inesperado",
      "Exposición por medios=Televisión, películas o fotografías, que solo cuentan si son laborales",
      "Puerta de entrada=Papel del criterio A: sin él no puede diagnosticarse un TEPT"
    ],
    g: [
      "Si el familiar murió, para cumplir el criterio A la muerte debe haber sido violenta o ___.|accidental|inesperada|reciente",
      "Ver un atentado por televisión no cumple el criterio A, salvo que la exposición sea ___.|laboral|repetida|prolongada",
      "Un socorrista que recoge restos humanos cumple el criterio A por una exposición ___ a detalles aversivos.|repetida o extrema|indirecta o puntual|mediática o diferida",
      "La muerte natural de un familiar puede dar lugar a un duelo prolongado o a un trastorno de ___.|adaptación|estrés agudo|pánico",
      "La exclusión de la exposición por medios fue la respuesta del ___ al «criterion creep».|DSM-5|DSM-IV|DSM-III"
    ],
    tf: [
      "Enterarse de que el padre ha muerto de un infarto inesperado cumple el criterio A por conocimiento.|F|La muerte natural no cumple el criterio A, aunque sea inesperada. Por conocimiento debe ser violenta o accidental.",
      "Un moderador de contenidos que revisa a diario vídeos de violencia puede cumplir el criterio A.|V",
      "Si no se cumple el criterio A, puede diagnosticarse un TEPT cuando los síntomas son muy intensos.|F|El criterio A es la puerta de entrada: sin él no hay TEPT, por intensos que sean los síntomas.",
      "Saber que un hermano murió en un accidente laboral cumple el criterio A.|V"
    ],
    q: [
      "Andrés pasó varios días viendo en directo la cobertura de una catástrofe en otro país y desde entonces duerme mal. ¿Cumple el criterio A?|No, porque la exposición es mediática|Sí, por exposición repetida a detalles|Sí, si sintió miedo u horror intensos|La exposición por medios solo cuenta si está relacionada con el trabajo. Su malestar es real, pero no cumple A.",
      "Lucía, enfermera de una unidad de quemados, lleva años atendiendo heridas graves y tiene pesadillas e hipervigilancia. ¿Qué vía del criterio A puede cumplir?|Exposición laboral repetida|Presencia directa del suceso|Conocimiento de lo ocurrido|Su contacto repetido con detalles aversivos por motivos de trabajo puede cumplir el criterio A.",
      "¿Qué situación cumple el criterio A del DSM-5-TR?|Presenciar un atropello con un herido grave|Ver un atentado por televisión durante horas|Saber que la abuela murió de una enfermedad|La presencia directa cumple A. La exposición por medios no laboral y la muerte natural, no.",
      "Un policía revisa a diario vídeos de abusos a menores para una investigación. ¿Por qué cumple el criterio A?|Su exposición por medios es laboral|Sintió miedo, indefensión u horror|Es una presencia directa del suceso|La exposición por medios cuenta si está ligada al trabajo. El A2 de miedo u horror ya no existe."
    ],
    inc: [
      "Sobre el criterio A|La muerte natural inesperada lo cumple|Incluye la exposición a violencia sexual|La exposición laboral por medios cuenta|La muerte natural no cumple el criterio A, aunque sea inesperada y muy dolorosa."
    ],
    seq: [],
    cls: [
      "¿Cumple el criterio A?|Sí: sobrevivir a un incendio en casa; presenciar un atropello mortal; moderador que revisa vídeos violentos|No: muerte del padre por un infarto; atentado visto por televisión; despido o ruptura"
    ] },
  { t: "Del trauma único al trauma repetido: la tipología de Terr",
    tip: "Terr (1991) distinguió el trauma tipo I, único, súbito e inesperado, del tipo II, repetido o prolongado y a menudo anticipado. Tras el tipo I son frecuentes los recuerdos detallados y vívidos, y tras el tipo II, la negación, el embotamiento y la disociación. Conviene verlo como un continuo. Herman (1992) propuso el TEPT complejo, que la CIE-11 incluye y el DSM-5-TR no. El tipo II aumenta el riesgo, pero no lleva necesariamente a un TEPT complejo.",
    v: [
      "Lenore Terr=Autora que propuso dos tipos de trauma a partir de su trabajo con niños",
      "Trauma tipo I=Suceso único, súbito e inesperado",
      "Trauma tipo II=Sucesos repetidos o prolongados, a menudo anticipados",
      "Embotamiento emocional=Huella típica del trauma repetido, junto a la negación y la disociación",
      "TEPT complejo=TEPT más alteraciones de la autoorganización, recogido en la CIE-11",
      "Autoorganización=Regulación emocional, visión de uno mismo y relaciones, dañadas en el trauma complejo",
      "Situación intermedia=Caso entre ambos tipos, como un secuestro de varios días",
      "Herman (1992)=Autora que desarrolló el concepto de TEPT complejo"
    ],
    g: [
      "Terr publicó su tipología del trauma en ___.|1991|1992|1980",
      "Un secuestro de varios días es una situación ___ entre el tipo I y el tipo II.|intermedia|excluida|idéntica",
      "Tras un trauma tipo I son frecuentes los recuerdos ___.|detallados|borrosos|ausentes",
      "Tras un trauma tipo II son habituales la negación, el embotamiento y la ___.|disociación|hiperactivación|euforia",
      "El trauma tipo II se asocia a un mayor riesgo de TEPT ___.|complejo|retardado|agudo"
    ],
    tf: [
      "Un trauma tipo II lleva necesariamente a un TEPT complejo.|F|La tipología señala riesgos, no destinos: el trauma tipo II aumenta el riesgo, pero no lo determina.",
      "Tras un trauma tipo II, la disociación puede funcionar como una forma de soportar algo de lo que no se puede escapar.|V",
      "Tras un trauma tipo I son más habituales la negación y el embotamiento que los recuerdos vívidos.|F|Es al revés: tras el tipo I son frecuentes los recuerdos detallados y vívidos, y tras el tipo II, la negación y el embotamiento.",
      "Terr formuló su tipología a partir de su trabajo con niños traumatizados.|V"
    ],
    q: [
      "Sara convivió en su infancia con un padre violento. De adulta recuerda esa época de forma borrosa, se siente «defectuosa» y le cuesta confiar en nadie. ¿Qué tipo de trauma vivió?|Tipo II|Tipo I|Tipo mixto|El trauma repetido y prolongado es de tipo II. Su recuerdo borroso y sus dificultades encajan con esa huella.",
      "Marta sufrió un atraco a punta de navaja y desde entonces revive la escena con todo detalle. ¿Qué huella típica muestra según Terr?|La del trauma tipo I|La del trauma tipo II|La del TEPT complejo|Los recuerdos detallados y vívidos son la huella típica del trauma tipo I, único y súbito.",
      "¿Qué ejemplo corresponde a un trauma tipo I?|Un terremoto|El cautiverio|La violencia de pareja|El tipo I es un suceso único y súbito, como un accidente, un atraco o un terremoto.",
      "¿Cómo se entiende mejor la distinción de Terr?|Como un continuo con casos intermedios|Como dos categorías del todo cerradas|Como dos fases sucesivas del trauma|Hay situaciones intermedias, como un secuestro de varios días, y muchas personas acumulan sucesos de ambos tipos."
    ],
    inc: [
      "Sobre el TEPT complejo|Lo recogen la CIE-11 y el DSM-5-TR|Lo propuso Herman tras la victimización prolongada|Exige alteraciones de la autoorganización|Solo lo incluye la CIE-11. El DSM-5-TR no lo recoge como diagnóstico propio."
    ],
    seq: [],
    cls: [
      "Tipo de trauma (Terr)|Tipo I: accidente de tráfico; atraco; terremoto; recuerdos vívidos|Tipo II: abuso infantil continuado; violencia de pareja; cautiverio; disociación"
    ] },
  { t: "Cuántas personas viven sucesos traumáticos",
    tip: "La exposición a sucesos traumáticos es muy frecuente: 70,4 % en las encuestas de la OMS (Kessler et al., 2017), 89,7 % en Estados Unidos y en torno al 54 % en España (ESEMeD). Pero solo el 5,6 % de los expuestos desarrolla TEPT, con una prevalencia vital del 3,9 % (Koenen et al., 2017). La respuesta más común es la resiliencia, en torno al 65,7 %. Por eso el debriefing de sesión única no tiene sentido como prevención y puede resultar perjudicial.",
    v: [
      "Kessler et al. (2017)=Encuestas de la OMS: el 70,4 % vivió al menos un suceso traumático",
      "Kilpatrick et al. (2013)=Halló un 89,7 % de exposición en Estados Unidos con criterios DSM-5",
      "ESEMeD-España=Estudio de Olaya et al. (2015) con alrededor de un 54 % de exposición",
      "Koenen et al. (2017)=Análisis de 26 encuestas: el 5,6 % de los expuestos desarrolla TEPT",
      "Prevalencia vital=Un 3,9 % de TEPT en el conjunto de la población",
      "Resiliencia=Funcionamiento estable tras el suceso, la respuesta más común (≈65,7 %)",
      "Exposición múltiple=Vivir varios sucesos traumáticos, la norma y no la excepción",
      "Debriefing de sesión única=Intervención inmediata que no previene el TEPT y puede perjudicar"
    ],
    g: [
      "En ESEMeD-España, el suceso traumático más frecuente fue el ___.|accidente de tráfico|robo con violencia|desastre natural",
      "En las Encuestas Mundiales de la OMS (Kessler et al., 2017) participaron unas ___ personas.|69.000|26.000|2.953",
      "Galatzer-Levy, Huang y Bonanno estimaron la resiliencia en torno al ___.|65,7 %|5,6 %|89,7 %",
      "El análisis de Koenen et al. reunió 26 encuestas de ___ países.|24|69|12",
      "El paso de la exposición al trastorno se representa como un ___ muy estrecho.|embudo|círculo|continuo"
    ],
    tf: [
      "La mayoría de las personas que viven un suceso traumático acaban desarrollando un TEPT.|F|Es un mito: solo el 5,6 % de los expuestos desarrolla TEPT, y la respuesta más común es la resiliencia.",
      "Las diferencias entre estudios de exposición dependen de qué sucesos se preguntan, cómo y a qué población.|V",
      "El 70,4 % es la proporción de expuestos que desarrolla TEPT según la OMS.|F|Es la proporción de población expuesta. De los expuestos, solo el 5,6 % desarrolla TEPT.",
      "Tras un accidente, es esperable que casi todos los afectados tengan miedo o insomnio unos días y que la mayoría se recupere sin tratamiento.|V"
    ],
    q: [
      "En un autobús accidentado viajan cuarenta personas. Un servicio propone reunirlas a todas al día siguiente para que relaten lo ocurrido. ¿Qué indica la evidencia?|Que puede resultar perjudicial|Que previene el TEPT en la mayoría|Que solo es útil en los resilientes|El debriefing de sesión única no previene el TEPT y puede dañar. Interesa detectar a quienes no mejoran con las semanas.",
      "¿Qué proporción de los expuestos desarrolla TEPT según Koenen et al. (2017)?|5,6 %|3,9 %|70,4 %|El 3,9 % es la prevalencia en toda la población, y el 70,4 %, la proporción de personas expuestas.",
      "¿Por qué encajan el 70,4 % de exposición y el 5,6 % de TEPT entre los expuestos?|Su producto da en torno al 4 % de prevalencia|Ambos proceden de la misma muestra española|El segundo se calcula sobre toda la población|Si cerca del 70 % está expuesto y algo más del 5 % de ellos desarrolla TEPT, la prevalencia total ronda el 4 %.",
      "¿Qué cifra de exposición se halló en España en el estudio ESEMeD?|Alrededor del 54 %|Alrededor del 89,7 %|Alrededor del 14,1 %|El 89,7 % es de Estados Unidos, y el 14,1 %, la frecuencia del accidente de tráfico en España."
    ],
    inc: [
      "Sobre la exposición al trauma|Un suceso traumático es algo excepcional|La exposición múltiple es la norma|La resiliencia es la respuesta más común|La mayoría de la población vive al menos un suceso traumático. La idea de excepcionalidad no resiste los datos."
    ],
    seq: [],
    cls: [
      "Cifra|Exposición: 70,4 % mundial; 89,7 % en Estados Unidos; 54 % en España|Desarrollo de TEPT: 5,6 % de los expuestos; 3,9 % de la población"
    ] },
  { t: "No todos los sucesos pesan igual: el riesgo condicional",
    tip: "El riesgo condicional es la proporción de expuestos a un tipo concreto de suceso que desarrolla TEPT, y no coincide con su frecuencia. En ESEMeD-España, el accidente de tráfico fue el más frecuente (14,1 %), pero la agresión sexual tuvo el mayor riesgo condicional (16,5 %), con un 3,3 % global. La violencia interpersonal intencionada, la gravedad (r ≈ 0,23) y la repetición aumentan el riesgo, y las mujeres tienen aproximadamente el doble. El riesgo no es destino.",
    v: [
      "Riesgo condicional=Probabilidad de desarrollar TEPT tras un tipo concreto de suceso",
      "Agresión sexual=Suceso con mayor riesgo condicional en España (16,5 %)",
      "Accidente de tráfico=Suceso más frecuente en ESEMeD-España (14,1 % de la población)",
      "Riesgo global español=Un 3,3 % de los expuestos desarrolla TEPT en ESEMeD-España",
      "Conflicto armado=Contexto en el que, según la OMS, el 15,3 % de los expuestos presenta TEPT",
      "Violencia intencionada=Agresión deliberada que socava la confianza y la sensación de seguridad",
      "Gravedad del trauma=Factor con un efecto modesto, r ≈ 0,23, en Brewin et al. (2000)",
      "Riesgo en mujeres=Aproximadamente el doble que en los hombres en la mayoría de los estudios"
    ],
    g: [
      "En ESEMeD-España, el riesgo condicional tras una agresión sexual fue del ___.|16,5 %|14,1 %|3,3 %",
      "Según la OMS, presenta TEPT el ___ de las personas expuestas a un conflicto armado.|15,3 %|5,6 %|65,7 %",
      "La gravedad del trauma tuvo en Brewin et al. (2000) un efecto ___.|modesto|nulo|muy grande",
      "Una agresión deliberada suele implicar más riesgo que un accidente porque cuestiona la ___ en los demás.|confianza|atención|memoria",
      "A escala internacional, el tipo de suceso más asociado al TEPT es la violencia ___.|sexual|urbana|política"
    ],
    tf: [
      "El suceso más frecuente es también el que tiene mayor riesgo condicional.|F|No coinciden: en España, el accidente de tráfico fue el más frecuente, y la agresión sexual, el de mayor riesgo.",
      "En Brewin et al. (2000), la gravedad del trauma pesó menos que la falta de apoyo social o el estrés vital añadido.|V",
      "En la mayoría de los estudios, hombres y mujeres tienen un riesgo de TEPT similar.|F|Las mujeres tienen aproximadamente el doble de riesgo que los hombres en la mayoría de los estudios.",
      "El riesgo condicional responde a qué probabilidad tiene de desarrollar TEPT quien vive un suceso concreto.|V"
    ],
    q: [
      "Elena sufrió un accidente de coche con heridas leves, y Carmen, una agresión sexual. A igualdad de otros factores, ¿qué cabe afirmar?|Carmen tiene mayor riesgo condicional|Las dos tienen el mismo riesgo|Elena tiene mayor riesgo condicional|La agresión sexual tiene el mayor riesgo condicional. Aun así, el apoyo y el tratamiento pueden cambiar el pronóstico.",
      "¿Qué indicador corresponde al accidente de tráfico en ESEMeD-España?|Fue el suceso más frecuente|Tuvo el mayor riesgo condicional|Fue el suceso menos estudiado|Lo vivió el 14,1 % de la población, pero no fue el que más a menudo llevó al trastorno.",
      "¿Por qué la violencia interpersonal intencionada conlleva más riesgo que un accidente?|Cuestiona la confianza y la seguridad|Siempre produce lesiones más graves|Suele ocurrir en la infancia temprana|Una agresión deliberada de otra persona socava la confianza en los demás y la sensación de seguridad.",
      "¿Qué riesgo condicional global se halló en ESEMeD-España?|3,3 %|5,6 %|16,5 %|El 5,6 % es la cifra mundial de Koenen et al. (2017), y el 16,5 %, la de la agresión sexual en España."
    ],
    inc: [
      "Sobre el riesgo condicional|Depende solo del tipo de suceso|Varía mucho entre tipos de suceso|No coincide con la frecuencia del suceso|También influyen la persona y lo que ocurre durante y después, como la disociación peritraumática o el apoyo social."
    ],
    seq: [],
    cls: [
      "Dato de ESEMeD-España|Accidente de tráfico: suceso más frecuente; 14,1 % de la población|Agresión sexual: mayor riesgo condicional; 16,5 % de los expuestos"
    ] }
] },
{ n: 4, t: "El TEPT dentro de su familia diagnóstica", cap: 2, pir: "alta", mods: [
  { t: "Un capítulo propio para el trauma y los estresores",
    tip: "El DSM-5 sacó el TEPT de los trastornos de ansiedad y creó el capítulo «Trastornos relacionados con traumas y factores de estrés», cuyo rasgo común es que la exposición a un estresor figura en los criterios. El TEPT y el TEA exigen un suceso del criterio A, el trastorno de adaptación admite cualquier estresor identificable y el duelo prolongado exige la muerte de alguien cercano. La CIE-11 agrupa los «Trastornos específicamente asociados con el estrés», incluye el TEPT complejo y no considera trastorno la reacción aguda al estrés.",
    v: [
      "Estresor explícito=Rasgo común del capítulo: el suceso figura entre los criterios diagnósticos",
      "Apego reactivo=Niño que apenas busca ni acepta consuelo tras carencias graves de cuidado",
      "Relación social desinhibida=Niño que trata a adultos desconocidos sin la reserva esperable",
      "Trastorno de adaptación=Cuadro que admite cualquier estresor identificable, traumático o no",
      "Duelo prolongado=Cuadro que exige la muerte de una persona cercana, sea cual sea la causa",
      "Conducta temeraria=Síntoma añadido por el DSM-5 que muestra que el TEPT no se reduce al miedo",
      "Bloque CIE-11 del estrés=Trastornos específicamente asociados con el estrés, con el TEPT complejo",
      "Otro trastorno especificado=Cuadro clínicamente relevante que no cumple los criterios completos"
    ],
    g: [
      "El DSM-5-TR conservó el capítulo y le añadió el trastorno de ___.|duelo prolongado|estrés agudo|adaptación",
      "En la CIE-11, la reacción aguda al estrés se codifica entre los factores que influyen en el ___.|estado de salud|curso del TEPT|duelo normal",
      "Muchas personas con TEPT describen sobre todo culpa, vergüenza, ira o ___.|desapego|euforia|pánico",
      "La CIE-11 no tiene un equivalente del trastorno de estrés ___.|agudo|postraumático|prolongado",
      "El trastorno de duelo prolongado exige la muerte de una persona cercana, sea cual sea la ___.|causa|edad|relación"
    ],
    tf: [
      "El trastorno de adaptación exige un suceso que cumpla el criterio A.|F|Admite cualquier estresor identificable, traumático o no. Exigir el criterio A es una trampa típica.",
      "Lo que reúne a los trastornos del capítulo es que el estresor figura de forma explícita en sus criterios.|V",
      "La CIE-11 considera la reacción aguda al estrés un trastorno mental equivalente al TEA.|F|No la considera trastorno mental: la codifica entre los factores que influyen en el estado de salud.",
      "El trastorno de apego reactivo forma parte del capítulo de traumas y factores de estrés del DSM-5-TR.|V"
    ],
    q: [
      "Un hombre sufre un despido inesperado y, dos meses después, presenta tristeza intensa y problemas para rendir. ¿Qué trastorno del capítulo admite este tipo de estresor?|El de adaptación|El de estrés agudo|El TEPT|El despido no cumple el criterio A. Solo el trastorno de adaptación admite cualquier estresor identificable.",
      "¿Qué trastorno exige la muerte de una persona cercana, sea cual sea la causa?|El duelo prolongado|El estrés agudo|El de adaptación|El duelo prolongado no exige el criterio A: la muerte puede ser natural. El TEPT y el TEA sí lo exigen.",
      "¿Por qué el DSM-5 sacó el TEPT de los trastornos de ansiedad?|Porque el miedo no lo explica todo|Porque no exige un estresor previo|Porque la CIE-11 ya lo había hecho|Muchas personas con TEPT describen sobre todo culpa, vergüenza, ira o desapego, y algunas actúan de forma temeraria.",
      "¿Qué diagnóstico incluye el bloque de la CIE-11 y no el capítulo del DSM-5-TR?|El TEPT complejo|El duelo prolongado|El trastorno de adaptación|Ambos incluyen el duelo prolongado y el trastorno de adaptación. Solo la CIE-11 reconoce el TEPT complejo."
    ],
    inc: [
      "Sobre el capítulo del DSM-5-TR|Sus cuadros se definen solo por los síntomas|Exige identificar el acontecimiento desencadenante|El tiempo transcurrido ayuda a distinguir los cuadros|Lo poco habitual del capítulo es que el estresor figura en los criterios: hay que identificar el desencadenante."
    ],
    seq: [],
    cls: [
      "Estresor que exige|Suceso del criterio A: TEPT; trastorno de estrés agudo|Cualquier estresor identificable: trastorno de adaptación|Muerte de una persona cercana: trastorno de duelo prolongado"
    ] },
  { t: "Trastorno de estrés agudo y reacción aguda al estrés",
    tip: "El TEA del DSM-5-TR exige un suceso del criterio A y al menos 9 de 14 síntomas de cinco categorías (intrusión, ánimo negativo, disociación, evitación y alerta), de 3 días a 1 mes tras el suceso. Desde el DSM-5 la disociación ya no es obligatoria, como sí lo era en el DSM-IV. Pasado un mes se valora el TEPT, aunque el TEA no es un paso obligatorio. La CIE-11 habla de reacción aguda al estrés, una respuesta normal que no es trastorno mental. El debriefing de sesión única no previene el TEPT.",
    v: [
      "Trastorno de estrés agudo=Al menos 9 de 14 síntomas entre 3 días y 1 mes tras el suceso",
      "Reacción aguda al estrés=Respuesta transitoria que la CIE-11 no considera trastorno mental",
      "Disociación en el TEA=Categoría obligatoria en el DSM-IV que dejó de serlo en el DSM-5",
      "Estado de ánimo negativo=Dificultad persistente para sentir emociones positivas",
      "Primeros auxilios psicológicos=Intervención indicada en la fase aguda tras el suceso",
      "TCC breve centrada en trauma=Opción para quien tiene síntomas importantes desde las 2–4 semanas",
      "Debriefing de sesión única=Reunir enseguida a los afectados para que hablen, sin efecto preventivo",
      "Rose et al. (2002)=Revisión en la que un ensayo halló más TEPT al año con debriefing"
    ],
    g: [
      "El TEA exige al menos ___ de 14 síntomas.|9|6|5",
      "Los síntomas del TEA se reparten en ___ categorías.|cinco|cuatro|tres",
      "El TEA debe durar entre 3 días y ___ desde el suceso.|1 mes|3 meses|2 semanas",
      "La CIE-11 considera la reacción aguda al estrés una respuesta ___ a una situación anormal.|normal|patológica|retardada",
      "A quien tiene síntomas importantes se le puede ofrecer una TCC breve centrada en el trauma a partir de las ___ semanas.|2–4|6–8|0–1"
    ],
    tf: [
      "Según el DSM-5-TR, el TEA exige al menos un síntoma disociativo.|F|Así era en el DSM-IV. Desde el DSM-5, la disociación es una categoría más y no es obligatoria.",
      "Para el TEA no hace falta tener síntomas de todas las categorías: basta con sumar nueve.|V",
      "Todo TEPT va precedido de un trastorno de estrés agudo.|F|El TEA no es un paso obligatorio: hay quien desarrolla un TEPT sin haber cumplido antes sus criterios.",
      "La reacción aguda al estrés que describe la CIE-11 suele remitir en pocos días.|V"
    ],
    q: [
      "Iván, repartidor de 28 años, choca con su moto. Diez días después tiene pesadillas, se sobresalta con cada frenazo y recuerda el accidente «como en una película», con huecos. Reúne nueve síntomas con deterioro. ¿Qué diagnóstico corresponde?|Trastorno de estrés agudo|TEPT con inicio agudo|Trastorno de adaptación|Han pasado entre 3 días y 1 mes y reúne nueve de los catorce síntomas. Si siguieran a las seis semanas, se valoraría el TEPT.",
      "Tres semanas después de una agresión, una mujer presenta nueve síntomas de intrusión, evitación y alerta, sin ninguno disociativo. Según el DSM-5-TR, ¿puede diagnosticarse un TEA?|Sí, la disociación ya no es obligatoria|No, le falta un síntoma disociativo|No, deben pasar más de cuatro semanas|Desde el DSM-5 basta con sumar nueve síntomas de cualquier categoría. Exigir disociación era propio del DSM-IV.",
      "¿Qué ocurre si los síntomas de un TEA duran más de un mes?|Se valora si se cumplen criterios de TEPT|Se mantiene el TEA con curso crónico|Se diagnostica un trastorno de adaptación|El tiempo es lo que separa el TEA del TEPT. Pasado un mes ya no se habla de TEA.",
      "¿Qué se recomienda en la fase aguda tras un suceso traumático?|Primeros auxilios psicológicos y vigilar|Un debriefing grupal de sesión única|Exposición intensiva en la primera semana|Lo indicado son los primeros auxilios psicológicos y vigilar a quien no mejora. El debriefing puede resultar perjudicial."
    ],
    inc: [
      "Sobre el trastorno de estrés agudo (DSM-5-TR)|No requiere un suceso del criterio A|Dura de 3 días a 1 mes tras el suceso|Exige al menos 9 de sus 14 síntomas|El TEA exige un suceso que cumpla el criterio A, igual que el TEPT."
    ],
    seq: [
      "Cuadros posibles según el tiempo desde el suceso|Reacción en los primeros días>Trastorno de estrés agudo, de 3 días a 1 mes>TEPT, con más de un mes>Expresión retardada, a los 6 meses o más"
    ],
    cls: [
      "Categoría de síntomas del TEA|Intrusión: flashbacks; sueños angustiosos|Disociación: sensación de irrealidad; no recordar partes del suceso|Alerta: hipervigilancia; insomnio; sobresalto exagerado"
    ] },
  { t: "Trastorno de adaptación",
    tip: "El trastorno de adaptación no exige un suceso traumático: basta un estresor identificable. Según el DSM-5-TR, los síntomas aparecen en los 3 meses siguientes, suponen malestar desproporcionado o deterioro y no persisten más de 6 meses tras el cese del estresor, no desde su inicio. La CIE-11 lo define por la preocupación por el estresor y el fallo de adaptación, con inicio en el primer mes, y se evalúa con la ADNM. Tras un suceso del criterio A sigue siendo posible si no se cumplen los criterios completos del TEPT.",
    v: [
      "Estresor identificable=Separación, despido, enfermedad o cambio de ciudad, traumático o no",
      "Malestar desproporcionado=Respuesta excesiva para la gravedad del estresor, según contexto y cultura",
      "Cese del estresor=Momento desde el que se cuentan los 6 meses de duración máxima",
      "Preocupación por el estresor=Pensamientos repetitivos y angustiosos sobre él, núcleo en la CIE-11",
      "Fallo de adaptación=Dificultad para concentrarse, dormir o desenvolverse en la vida diaria",
      "ADNM=Escala Adjustment Disorder – New Module, basada en el enfoque de la CIE-11",
      "Especificador mixto=Combinación de ansiedad y estado de ánimo deprimido como síntomas predominantes",
      "Definición positiva=Enfoque de la CIE-11 por síntomas centrales y no tanto por exclusión"
    ],
    g: [
      "Según el DSM-5-TR, los síntomas aparecen en los ___ siguientes al estresor.|3 meses|6 meses|30 días",
      "Según la CIE-11, el inicio suele producirse en el primer ___ tras el estresor.|mes|trimestre|año",
      "Los síntomas no deben persistir más de 6 meses tras el ___ del estresor.|cese|inicio|pico",
      "Si el estresor es una enfermedad crónica, el trastorno puede mantenerse mientras ___.|dure|se trate|se evalúe",
      "En la CIE-11, la rumiación forma parte de la ___ por el estresor.|preocupación|evitación|reexperimentación"
    ],
    tf: [
      "Los 6 meses de duración máxima del trastorno de adaptación se cuentan desde el inicio del estresor.|F|Se cuentan desde el cese del estresor o de sus consecuencias. Si el estresor continúa, el trastorno puede mantenerse.",
      "Tras un atraco puede diagnosticarse un trastorno de adaptación si no se reúnen los criterios completos del TEPT.|V",
      "La CIE-11 define el trastorno de adaptación sobre todo por exclusión de otros cuadros.|F|Lo define de forma más positiva, por la preocupación por el estresor y el fallo de adaptación.",
      "El DSM-5-TR permite especificar si predomina el ánimo deprimido, la ansiedad o la alteración de la conducta.|V"
    ],
    q: [
      "Pilar, de 52 años, cierra por pérdidas su papelería. En las semanas siguientes llora a diario, da vueltas a lo que pudo hacer distinto y no busca trabajo. No cumple criterios de depresión mayor. ¿Qué diagnóstico es más probable?|Trastorno de adaptación|Trastorno de estrés agudo|TEPT de expresión retardada|No hay suceso del criterio A, los síntomas aparecen en los 3 meses siguientes y le causan deterioro.",
      "Un proceso judicial se alarga dos años y el malestar del afectado continúa todo ese tiempo. ¿Qué ocurre con el diagnóstico de trastorno de adaptación?|Puede mantenerse mientras dure el estresor|Debe retirarse a los 6 meses del inicio|Debe cambiarse por un TEPT crónico|Los 6 meses se cuentan desde el cese del estresor, así que, si este se prolonga, el trastorno puede mantenerse.",
      "¿Qué escala se ha desarrollado para evaluar el trastorno de adaptación según el enfoque de la CIE-11?|ADNM|CAPS-5|PCL-5|La ADNM (Adjustment Disorder – New Module) se preguntó en el PIR 2025. CAPS-5 y PCL-5 evalúan el TEPT.",
      "¿Qué rasgo distingue el trastorno de adaptación del TEPT?|Sus síntomas no siguen un patrón fijo|Su inicio puede ser muy retardado|Exige un suceso del criterio A|El TEPT tiene un patrón definido de 4 grupos y exige el criterio A. La adaptación, síntomas emocionales o conductuales sin patrón fijo."
    ],
    inc: [
      "Sobre el trastorno de adaptación (DSM-5-TR)|Exige un estresor que cumpla el criterio A|Los síntomas aparecen en los 3 meses siguientes|No corresponde a un duelo normal|Admite cualquier estresor identificable, traumático o no. Exigir el criterio A es una trampa típica."
    ],
    seq: [],
    cls: [
      "Rasgo|TEPT: criterio A; patrón de 4 grupos; más de 1 mes; inicio a veces retardado|Trastorno de adaptación: cualquier estresor; sin patrón fijo; inicio en 3 meses"
    ] },
  { t: "Trastorno de duelo prolongado",
    tip: "El DSM-5-TR (2022) incorporó el trastorno de duelo prolongado, que la CIE-11 ya incluía. Su núcleo es el anhelo intenso por el fallecido o la preocupación constante por él, con al menos tres síntomas más, por encima de lo esperable según las normas culturales. El plazo es de 12 meses en adultos según el DSM-5-TR y de 6 en niños y en la CIE-11. Frente al TEPT, predominan la añoranza y la tristeza, y la muerte natural no cumple el criterio A.",
    v: [
      "Anhelo intenso=Núcleo del cuadro, junto a la preocupación constante por el fallecido",
      "Plazo DSM-5-TR en adultos=12 meses desde la muerte",
      "Plazo CIE-11=6 meses desde la muerte, igual que en niños según el DSM",
      "Normas culturales=Referencia que la respuesta debe superar claramente para el diagnóstico",
      "Identidad confusa=Sensación de que una parte de uno mismo ha muerto",
      "Duelo normal=Proceso que en la gran mayoría de los casos no necesita tratamiento",
      "Evitación en el duelo=Evitar lo que confirma que la persona ya no está",
      "Intrusiones en el duelo=Pensamientos que giran en torno a la persona perdida"
    ],
    g: [
      "Además del núcleo, el DSM-5-TR exige al menos ___ síntomas acompañantes.|tres|cinco|dos",
      "Según el DSM-5-TR, en niños y adolescentes el plazo mínimo es de ___.|6 meses|12 meses|3 meses",
      "En el duelo prolongado predominan la añoranza y la ___.|tristeza|amenaza|hiperalerta",
      "En el TEPT se evita lo que recuerda el ___.|peligro|fallecido|duelo",
      "El trastorno de duelo prolongado se incorporó al DSM en ___.|2022|2013|2019"
    ],
    tf: [
      "El duelo prolongado tiene el mismo plazo de 12 meses en el DSM-5-TR para adultos y en la CIE-11.|F|La CIE-11 exige 6 meses. Dar el mismo plazo en ambas clasificaciones es una trampa típica.",
      "Ante la muerte violenta o accidental de un familiar puede convenir evaluar a la vez el duelo prolongado y el TEPT.|V",
      "En el duelo prolongado no hay ningún tipo de evitación.|F|Sí la hay: se evita lo que confirma que la persona ha muerto. En el TEPT se evita lo que recuerda el peligro.",
      "Se teme que el diagnóstico convierta en enfermedad un duelo que solo es largo o culturalmente distinto.|V"
    ],
    q: [
      "Tomás, de 70 años, perdió a su mujer por un cáncer hace catorce meses. Sigue poniendo dos platos en la mesa y siente que sin ella «no queda nada de él». ¿Qué cabe afirmar?|Cumple el plazo de ambas clasificaciones|Solo cumple el plazo de la CIE-11|Cumple también el criterio A del TEPT|Catorce meses superan los 12 del DSM-5-TR y los 6 de la CIE-11. La muerte natural no cumple el criterio A.",
      "¿Qué dato distingue mejor el duelo prolongado del TEPT?|Predominan el anhelo y la añoranza|No aparece ninguna evitación|La muerte debe ser violenta|En el duelo predominan la añoranza y la tristeza, y en el TEPT, el miedo y la sensación de amenaza.",
      "¿Cuánto tiempo debe pasar desde la muerte para diagnosticar un duelo prolongado en un adulto según el DSM-5-TR?|12 meses|6 meses|24 meses|Son 12 meses en adultos. En niños y adolescentes, y en la CIE-11, el plazo es de 6 meses.",
      "Una mujer cuyo hijo murió atropellado revive la escena del accidente y, además, pasa horas pensando en él. ¿Qué conviene hacer?|Evaluar el TEPT y el duelo prolongado|Descartar el TEPT por tratarse de una muerte|Diagnosticar solo un duelo normal|Una muerte accidental puede cumplir el criterio A, así que conviene evaluar los dos trastornos, que pueden coexistir."
    ],
    inc: [
      "Sobre el trastorno de duelo prolongado|Exige que la muerte cumpla el criterio A|La CIE-11 lo incluía antes que el DSM|Debe superar las normas culturales|Exige la muerte de una persona cercana, sea cual sea la causa, también natural."
    ],
    seq: [],
    cls: [
      "Rasgo diferencial|Duelo prolongado: añoranza y tristeza; pensamientos sobre la persona perdida; evitar lo que confirma la muerte|TEPT: miedo y amenaza; revivir escenas del suceso; evitar lo que recuerda el peligro"
    ] }
] }
);

// SAIMAP Psicología · TEPT · Unidades 05–08
window.COURSE.units.push(
{ n: 5, t: "Cómo se vive el TEPT: los cuatro núcleos de síntomas", cap: 2, pir: "alta", mods: [
  { t: "Revivir el suceso: recuerdos intrusivos, pesadillas y flashbacks",
    tip: "El DSM-5-TR organiza los 20 síntomas del TEPT en cuatro grupos (B a E) y exige al menos 1 + 1 + 2 + 2, con una duración de más de un mes. La intrusión (grupo B, cinco síntomas) es el grupo más característico. El recuerdo intrusivo es involuntario, sensorial, fragmentado y se vive como «aquí y ahora», lo que lo distingue de la rumiación.",
    v: [
      "Intrusión=Grupo B del DSM-5-TR, el más característico del trastorno, con cinco síntomas",
      "Flashback=Reacción disociativa en la que se siente o actúa como si el suceso volviera a ocurrir",
      "Criterio A=Exposición al suceso, previa a los cuatro grupos de síntomas",
      "Recuerdo fragmentado=Repetición de unos pocos momentos, sin una secuencia ordenada",
      "Rumiación=Dar vueltas a las causas o consecuencias del suceso",
      "Recuerdo sensorial=Se vive como imágenes, sonidos, olores o sensaciones más que como un relato",
      "Reactividad a señales=Malestar o reacción fisiológica intensa ante lo que recuerda el suceso",
      "Pesadillas postraumáticas=Sueños angustiosos cuyo contenido o emoción tienen que ver con el suceso"
    ],
    g: [
      "El DSM-5-TR exige al menos ___ síntoma de intrusión para diagnosticar un TEPT.|un|dos|tres",
      "Que se repitan unos pocos momentos sin una secuencia ordenada indica que el recuerdo es ___.|fragmentado|involuntario|narrativo",
      "Pensar «¿por qué no entré antes?» es ___, no intrusión.|rumiación|evitación|disociación",
      "Para el diagnóstico, los síntomas deben durar más de ___.|un mes|tres días|seis meses",
      "Que a Javier se le acelere el corazón al oír unas llaves en un portal muestra que el miedo se ha ___.|generalizado|extinguido|disociado"
    ],
    tf: [
      "Las pesadillas del TEPT pueden reproducir solo la emoción del suceso, sin repetir su contenido.|V",
      "Los flashbacks implican siempre una pérdida total de conciencia del entorno.|F|Forman un continuo: desde sentir un instante que se vuelve al lugar hasta perder la conciencia de lo que rodea.",
      "Con la regla 1 + 1 + 2 + 2, dos personas pueden compartir el diagnóstico de TEPT con muy pocos síntomas en común.|V",
      "El grupo de intrusión del DSM-5-TR incluye siete síntomas.|F|Incluye cinco. Los siete síntomas corresponden al grupo D, alteraciones de la cognición y del ánimo."
    ],
    q: [
      "Siete semanas después de un atraco, Javier ve de golpe el brillo de la navaja y huele al atracador mientras se ducha, como si ocurriera de nuevo. ¿Qué rasgo distingue esta experiencia de la rumiación?|La sensación de «aquí y ahora»|La duración superior a un mes|La presencia de culpa intensa|La intrusión es volver a vivir un fragmento del suceso como presente. Rumiar es dar vueltas a sus causas o consecuencias.",
      "Además de los síntomas y la duración, ¿qué recoge el criterio G del TEPT?|Malestar o deterioro significativos|Exclusión de sustancias o afecciones|Exposición directa al suceso|El criterio F es la duración de más de un mes y el H excluye sustancias u otra afección médica.",
      "¿Cuál de estos síntomas pertenece al grupo B, intrusión?|Reacciones fisiológicas ante señales|Respuesta de sobresalto exagerada|Evitación de recordatorios externos|La taquicardia o el sudor ante señales del suceso son el quinto síntoma de intrusión. El sobresalto pertenece al grupo E.",
      "¿Qué grupo del DSM-5-TR se considera el más característico del TEPT?|Intrusión|Evitación|Alerta y reactividad|Revivir el suceso como presente es lo más característico del TEPT. La evitación es obligatoria, y la alerta, compartida con otros cuadros."
    ],
    inc: [
      "Sobre el recuerdo intrusivo del TEPT|Suele vivirse como un relato ordenado|Suele surgir sin que se quiera recordar|Se vive como algo que vuelve a ocurrir|Es fragmentado: se repiten unos pocos momentos, a menudo los de mayor amenaza, sin una secuencia ordenada."
    ],
    seq: [],
    cls: [] },
  { t: "Evitar lo que recuerda el trauma",
    tip: "El grupo C solo tiene dos síntomas, la evitación interna (recuerdos, pensamientos, sentimientos) y la externa (personas, lugares, situaciones), y basta con uno. Desde el DSM-5 es obligatorio, así que no hay TEPT sin evitación. A corto plazo alivia, pero se refuerza negativamente e impide comprobar que el peligro pasó, de modo que el miedo se conserva intacto.",
    v: [
      "Evitación interna=Apartar recuerdos, pensamientos o sentimientos angustiosos sobre el suceso",
      "Evitación externa=Eludir personas, lugares, conversaciones u objetos que recuerdan el suceso",
      "Conducta de seguridad=Acción que reduce la sensación de peligro dentro de la situación temida",
      "Supresión del pensamiento=Intentar no pensar en algo, lo que suele aumentar las intrusiones",
      "Refuerzo negativo=Aumento de una conducta porque retira el malestar",
      "Grupo C=Criterio con dos síntomas, de los que se exige al menos uno",
      "Embotamiento emocional=Compartía grupo con la evitación en el DSM-IV y pasó al grupo D",
      "Consumo de sustancias=Forma sutil de evitar, para dormir o «desconectar»"
    ],
    g: [
      "El DSM-5 hizo ___ el grupo de evitación, de modo que no hay TEPT sin ella.|obligatorio|opcional|secundario",
      "En el DSM-IV, la evitación compartía grupo con el ___ emocional.|embotamiento|malestar|sobresalto",
      "Cruzar el portal solo hablando por teléfono y con las llaves entre los dedos es una conducta de ___.|seguridad|intrusión|alerta",
      "Intentar no pensar en el suceso suele ___ las intrusiones.|aumentar|eliminar|retrasar",
      "La evitación se refuerza ___, porque retira el malestar.|negativamente|positivamente|parcialmente"
    ],
    tf: [
      "Cambiar de canal cuando las noticias hablan de robos es un ejemplo de evitación externa.|V",
      "Puede diagnosticarse TEPT sin evitación si hay muchos síntomas de intrusión y de alerta.|F|Desde el DSM-5 la evitación es obligatoria: hace falta al menos uno de sus dos síntomas.",
      "Las conductas de seguridad no evitan la situación, pero contribuyen a mantener el miedo.|V",
      "El embotamiento emocional sigue en el grupo de evitación en el DSM-5-TR.|F|El DSM-5 separó evitación y embotamiento y llevó el embotamiento al grupo D."
    ],
    q: [
      "Javier ya cruza el portal de su casa, pero siempre hablando por teléfono y con las llaves preparadas entre los dedos. ¿Qué describe?|Una conducta de seguridad|Una evitación externa|Una reacción disociativa|No evita la situación, sino que reduce la sensación de peligro dentro de ella, y así mantiene el miedo.",
      "¿Por qué la evitación conserva intacto el miedo?|Impide comprobar que el peligro pasó|Aumenta la reactividad fisiológica|Borra parte del recuerdo del suceso|El alivio es inmediato, pero sin contacto con lo temido no se aprende que el portal ya no es peligroso.",
      "¿Qué coste social se asocia a evitar hablar del suceso?|Alejarse de quien podría ayudar|Perder el recuerdo del suceso|Desarrollar conducta temeraria|El apoyo social posterior es uno de los factores que más influyen en la evolución del TEPT.",
      "Ponerse a trabajar sin parar para no sentir miedo es una forma de evitación…|interna, de emociones|externa, de situaciones|externa, de actividades|Se dirige a las propias emociones, por lo que es evitación interna."
    ],
    inc: [
      "Sobre la evitación en el TEPT|A largo plazo reduce el miedo al suceso|A corto plazo alivia la tensión|Se repite porque retira el malestar|El alivio es solo a corto plazo: al impedir comprobar que no hay peligro, el miedo se conserva intacto."
    ],
    seq: [],
    cls: [
      "Forma de evitación|Interna: apartar la imagen del atracador; trabajar sin parar para no sentir miedo|Externa: entrar por el garaje; cambiar de tema; no salir al anochecer"
    ] },
  { t: "Culpa, vergüenza y cambios en la forma de pensar y sentir",
    tip: "El grupo D reúne siete síntomas que empiezan o empeoran tras el suceso, y se exigen al menos dos. Es el grupo más numeroso y el que más cambió en el DSM-5, que añadió la culpa distorsionada y el estado emocional negativo persistente. Su amnesia (D1) es parcial y poco específica: lo típico del TEPT no es olvidar, sino no poder dejar de recordar.",
    v: [
      "Grupo D=Alteraciones negativas de la cognición y el ánimo, con siete síntomas",
      "Culpa=Se centra en lo que uno hizo o dejó de hacer",
      "Vergüenza=Se dirige a uno mismo como persona",
      "Sesgo retrospectivo=Juzgar una decisión de segundos con información que solo se tuvo después",
      "Asimilación=Deformar el suceso para que encaje con las creencias previas (Resick)",
      "Sobreacomodación=Cambio excesivo de las creencias sobre los demás o el mundo",
      "Amnesia del criterio D1=Olvido parcial de aspectos del suceso, típicamente disociativo",
      "Embotamiento emocional=Anhedonia, desapego y dificultad para sentir emociones positivas"
    ],
    g: [
      "El grupo D exige al menos ___ síntomas.|dos|cuatro|tres",
      "«Soy patético» expresa ___, dirigida a uno mismo como persona.|vergüenza|culpa|ira",
      "«Si me pasó, algo hice mal» es un ejemplo de ___ según Resick.|asimilación|sobreacomodación|acomodación",
      "La amnesia del criterio D1 es ___: afecta a algunos momentos o detalles del suceso.|parcial|completa|retardada",
      "Algunos síntomas del grupo D, como la pérdida de interés, se solapan con los de la ___.|depresión mayor|fobia específica|psicosis breve"
    ],
    tf: [
      "El DSM-5 añadió al grupo D la culpa distorsionada y el estado emocional negativo persistente.|V",
      "La incapacidad para recordar aspectos importantes del suceso pertenece al grupo de intrusión.|F|Es el síntoma D1, del grupo de cognición y ánimo. Situarla en el grupo B es una trampa típica.",
      "En situaciones de mucho estrés hay detalles que nunca llegan a codificarse bien, sin que haga falta suponer una represión.|V",
      "Lo característico del TEPT es olvidar el suceso, y por eso hay que ayudar a recuperar lo reprimido.|F|La represión no es la norma. Lo característico es no poder dejar de recordar, con recuerdos intrusivos."
    ],
    q: [
      "Javier da un respingo con cualquier portazo, pero no se emociona cuando su hermana le anuncia que va a tener un hijo. ¿Qué perfil ilustra?|Mucha reacción a la amenaza y poca a lo agradable|Embotamiento uniforme ante cualquier emoción|Hiperactivación sin cambios en el estado de ánimo|Reactividad intensa a lo negativo con respuesta atenuada a lo positivo, un perfil preguntado en el PIR 2026.",
      "Tras el atraco, Javier se repite: «Si hubiera mirado antes de abrir el portal, no me habría pasado». ¿En qué se basa típicamente esta culpa?|En un sesgo retrospectivo|En una amnesia disociativa|En una sobreacomodación|Juzga una decisión tomada en segundos con información que solo tuvo después: no podía saber que alguien esperaba.",
      "¿Qué distingue la culpa de la vergüenza en el TEPT?|La culpa apunta a actos y la vergüenza a la persona|La culpa apunta a la persona y la vergüenza a actos|Ambas apuntan a actos, con distinta intensidad|La culpa se centra en lo que uno hizo o dejó de hacer, y la vergüenza se dirige a uno mismo como persona.",
      "¿Qué ayuda a distinguir los síntomas del grupo D de una depresión mayor?|Surgen tras el suceso y conviven con intrusión y evitación|Son más intensos y se mantienen al menos dos años seguidos|Nunca incluyen pérdida de interés ni ánimo negativo|En el TEPT aparecen o empeoran tras el suceso y conviven con intrusiones y evitación ligadas a él."
    ],
    inc: [
      "Sobre el grupo D del DSM-5-TR|La conducta temeraria es uno de sus síntomas|El desapego respecto a los demás es uno de ellos|Incluye un estado emocional negativo persistente|La conducta temeraria o autodestructiva pertenece al grupo E. Colocarla en el D es una trampa típica."
    ],
    seq: [],
    cls: [] },
  { t: "Hiperactivación, disociación y expresión retardada",
    tip: "El grupo E recoge seis síntomas de alerta y reactividad y exige al menos dos. La conducta temeraria o autodestructiva se añadió en el DSM-5. El especificador disociativo exige despersonalización o desrealización persistentes, distintas de los flashbacks, y la expresión retardada se aplica si los criterios completos no se cumplen hasta al menos 6 meses después del suceso.",
    v: [
      "Hipervigilancia=Rastrear de forma constante el entorno en busca de peligros",
      "Conducta temeraria=Síntoma del grupo E añadido en el DSM-5, como conducir a gran velocidad",
      "Despersonalización=Sentirse separado de uno mismo, como observándose desde fuera",
      "Desrealización=El entorno parece irreal, lejano, como un sueño o un decorado",
      "Expresión retardada=Criterios completos 6 meses o más después del suceso",
      "Sensación de amenaza actual=Núcleo al que la CIE-11 reduce el grupo de alerta",
      "Externalización=Factor propuesto para agrupar la conducta temeraria y la impulsividad",
      "Curso demorado=Pocos síntomas iniciales y empeoramiento posterior (≈8,9 %)"
    ],
    g: [
      "El grupo E del DSM-5-TR incluye ___ síntomas.|seis|cinco|siete",
      "La CIE-11 reduce el grupo de alerta a la sensación de amenaza ___.|actual|pasada|futura",
      "Sentarse siempre de cara a la puerta en los bares es un ejemplo de ___.|hipervigilancia|evitación|desrealización",
      "La conducta temeraria muestra que el TEPT no siempre se expresa con ___ y miedo.|retraimiento|irritabilidad|impulsividad",
      "En los estudios de trayectorias, en torno al ___ de las personas sigue un curso demorado.|8,9 %|20,8 %|65,7 %"
    ],
    tf: [
      "Los flashbacks bastan para aplicar el especificador «con síntomas disociativos».|F|El especificador exige despersonalización o desrealización. Los flashbacks son síntomas de intrusión.",
      "La despersonalización y la desrealización del especificador no deben deberse a sustancias.|V",
      "En la expresión retardada pueden haber aparecido algunos síntomas antes de los 6 meses.|V",
      "Estar bien durante el primer mes descarta un TEPT posterior.|F|Existe un curso demorado (≈8,9 %), sobre todo en profesiones expuestas de forma repetida."
    ],
    q: [
      "Una policía local atiende un accidente mortal y se encuentra razonablemente bien durante semanas. Ocho meses después completa el cuadro de TEPT. ¿Qué especificador corresponde?|Con expresión retardada|Con síntomas disociativos|Con inicio agudo|Se aplica cuando los criterios completos no se cumplen hasta al menos 6 meses después, aunque haya síntomas antes.",
      "Un paciente con TEPT cuenta que a menudo su entorno le parece lejano, como un decorado. ¿Qué describe?|Desrealización|Despersonalización|Un flashback|En la desrealización el entorno parece irreal. En la despersonalización es uno mismo quien se siente separado de sí.",
      "¿A qué grupo pertenece la conducta temeraria o autodestructiva?|Alerta y reactividad (E)|Cognición y ánimo (D)|Intrusión (B)|Se añadió en el DSM-5 al grupo E. Situarla en el grupo D es una trampa típica del PIR.",
      "¿Qué factor propio han propuesto algunos análisis factoriales para la conducta temeraria y la impulsividad?|Externalización|Anhedonia|Despersonalización|Algunos análisis factoriales agrupan estos síntomas en un factor de externalización, frecuente en jóvenes."
    ],
    inc: [
      "Sobre los especificadores del TEPT|El disociativo incluye los flashbacks frecuentes|El disociativo exige despersonalización o desrealización|La expresión retardada fija un umbral de 6 meses|Los flashbacks son reacciones disociativas de intrusión, distintas del especificador. Confundirlos es una trampa típica."
    ],
    seq: [],
    cls: [
      "Grupo del DSM-5-TR|Intrusión (B): flashbacks; pesadillas; reactividad fisiológica a señales|Cognición y ánimo (D): amnesia disociativa; culpa distorsionada; desapego|Alerta (E): conducta temeraria; hipervigilancia; alteraciones del sueño"
    ] }
] },
{ n: 6, t: "Epidemiología, grupos de riesgo y evolución", cap: 2, pir: "media", mods: [
  { t: "Prevalencia en Estados Unidos y en el mundo",
    tip: "La prevalencia vital del TEPT es del 7,8 % (Kessler et al., 1995) y del 8,3 % (Kilpatrick et al., 2013) en Estados Unidos, y del 3,9 % en las Encuestas Mundiales de Salud Mental (Koenen et al., 2017). Las cifras dependen de los criterios, el instrumento y la forma de preguntar por el trauma. El dato clave es el riesgo condicional: solo el 5,6 % de los expuestos desarrolla TEPT.",
    v: [
      "Prevalencia vital=Porcentaje que ha cumplido criterios en algún momento de su vida",
      "Prevalencia de 12 meses=Porcentaje que ha cumplido criterios en el último año",
      "Riesgo condicional=Porcentaje de expuestos a un suceso traumático que desarrolla TEPT",
      "Kessler et al. (1995)=Estudio NCS con criterios DSM-III-R y prevalencia vital del 7,8 %",
      "Kilpatrick et al. (2013)=Estudio estadounidense con DSM-5 y prevalencia vital del 8,3 %",
      "Koenen et al. (2017)=Encuestas Mundiales en 24 países, con prevalencia vital del 3,9 %",
      "Violencia sexual=Tipo de suceso más asociado al TEPT",
      "Instrumento diagnóstico=Entrevista que no explora igual exposición y síntomas en todos los estudios"
    ],
    g: [
      "En Kilpatrick et al. (2013), la prevalencia de 12 meses fue del ___.|4,7 %|8,3 %|3,8 %",
      "El estudio NCS de Kessler et al. (1995) incluyó a personas de 15 a ___ años.|54|65|44",
      "La prevalencia ___ se refiere solo al último año.|anual|vital|puntual",
      "Las cifras de prevalencia dependen de los criterios, el instrumento, la forma de preguntar y el tipo de ___.|sucesos|terapeuta|clima",
      "Un estudio alemán de 2025 halló un 4,7 % de probable TEPT tanto con el DSM-5 como con la ___.|CIE-11|CIE-10|DSM-IV"
    ],
    tf: [
      "La prevalencia vital de Estados Unidos duplica de sobra la del conjunto de las Encuestas Mundiales.|V",
      "La mayor prevalencia en Estados Unidos demuestra que allí hay más vulnerabilidad al trauma.|F|No necesariamente: influyen los criterios, el instrumento, la forma de preguntar y el tipo de sucesos.",
      "El estudio NCS de Kessler et al. (1995) usó criterios del DSM-5.|F|Usó criterios del DSM-III-R. El estudio con DSM-5 es el de Kilpatrick et al. (2013).",
      "En Kilpatrick et al. (2013), la prevalencia de TEPT en los últimos 6 meses fue del 3,8 %.|V"
    ],
    q: [
      "Un informe dice que el 3,9 % de la población ha tenido TEPT alguna vez y otro, que el 5,6 % de los expuestos a un trauma lo desarrolla. ¿Qué cifras son?|Prevalencia vital y riesgo condicional|Prevalencia anual y riesgo condicional|Riesgo condicional y prevalencia vital|La primera se refiere a toda la población y la segunda solo a los expuestos. Confundirlas es una trampa típica del PIR.",
      "¿Por qué la exposición detectada por Kilpatrick et al. (2013) fue tan alta?|Recorrieron muchos sucesos al preguntar|Usaron los criterios del DSM-III-R|Estudiaron solo a veteranos de guerra|Cuantos más sucesos se recorren, más exposición se detecta: casi 9 de cada 10 declaraban algún suceso del criterio A.",
      "¿Qué estudio obtuvo una prevalencia vital de TEPT del 3,9 %?|Koenen et al. (2017)|Kessler et al. (1995)|Kilpatrick et al. (2013)|Es la cifra de las Encuestas Mundiales de Salud Mental, con 26 encuestas de 24 países.",
      "¿Qué orden de prevalencia vital, de mayor a menor, es el correcto?|Estados Unidos, mundo, España|Mundo, Estados Unidos, España|Estados Unidos, España, mundo|Estados Unidos ronda el 8 %, el conjunto mundial el 3,9 % y España en torno al 2 %."
    ],
    inc: [
      "Sobre las diferencias de prevalencia entre estudios|Reflejan solo diferencias reales de exposición|Dependen de los criterios diagnósticos|Dependen de la forma de preguntar por el trauma|También influyen los criterios, el instrumento, la forma de preguntar y el tipo de sucesos de cada país."
    ],
    seq: [],
    cls: [
      "Estudio|Kessler et al. (1995): NCS; DSM-III-R; 7,8 %|Kilpatrick et al. (2013): DSM-5; 8,3 %; anual del 4,7 %|Koenen et al. (2017): 24 países; 3,9 %; 5,6 % de los expuestos"
    ] },
  { t: "España: ESEMeD, el 11-M y la DANA de Valencia",
    tip: "En España, el ESEMeD da una prevalencia vital baja: 1,95 % (Haro et al., 2006) y 2,2 % (Olaya et al., 2015). Tras el 11-M, el TEPT en residentes de Madrid fue del 2,3 % atribuible a los atentados y del 1,9 % a las 3 semanas, mucho mayor en víctimas directas. Los estudios de la DANA son cribados, no diagnósticos, y coinciden en que el riesgo crece con la intensidad de la exposición.",
    v: [
      "ESEMeD-España=Encuesta europea con entrevistas estructuradas a población general",
      "Haro et al. (2006)=Prevalencia vital de 1,95 %, con 2,79 % en mujeres y 1,06 % en hombres",
      "Olaya et al. (2015)=Prevalencia vital del 2,2 %, anual del 0,6 % y riesgo condicional del 3,3 %",
      "Miguel-Tobal et al. (2006)=Encuesta telefónica en Madrid con un 2,3 % de TEPT por los atentados",
      "Vázquez, Pérez-Sales y Matt=Hallaron un 1,9 % de probable TEPT a las 3 semanas del 11-M",
      "SEDANA-SM=Estudio de 7.496 personas con un 15,7 % de probable TEPT tras la DANA",
      "Estudio CEU-UCH=Evaluó con la escala EGEP a 313 personas tras la DANA",
      "Cribado=Detección de casos probables con cuestionarios breves, sin entrevista diagnóstica"
    ],
    g: [
      "Haro et al. (2006) hallaron en España una prevalencia vital de TEPT del ___.|1,95 %|2,2 %|3,9 %",
      "Olaya et al. (2015) estimaron en España una prevalencia anual de TEPT del ___.|0,6 %|2,2 %|3,3 %",
      "Tras el 11-M, Miguel-Tobal et al. hallaron un ___ de depresión mayor en residentes de Madrid.|8,0 %|2,3 %|4 %",
      "A las 3 semanas del 11-M aún no podía cumplirse el requisito de duración de más de ___.|un mes|tres meses|seis meses",
      "En SEDANA-SM, el probable TEPT iba del 9 % con afectación moderada al ___ con afectación máxima.|26 %|15,7 %|53,6 %"
    ],
    tf: [
      "Los estudios sobre la DANA de Valencia usaron entrevistas diagnósticas estructuradas.|F|Usaron cuestionarios de cribado: hablan de TEPT probable o síntomas compatibles, con cifras más altas que una entrevista.",
      "España se sitúa entre los países con prevalencia de TEPT baja, por debajo de la media mundial.|V",
      "En el estudio CEU-UCH, los voluntarios mostraron más síntomas compatibles que las víctimas directas.|F|Fue al revés: 53,6 % en víctimas directas, 37,7 % en indirectas y 17,6 % en voluntarios.",
      "SEDANA-SM evaluó a los afectados entre 15 y 18 meses después de la DANA.|V"
    ],
    q: [
      "Una noticia afirma que «más de la mitad de las víctimas directas de la DANA tiene TEPT», citando el estudio CEU-UCH. ¿Qué matiz falta?|Que se trata de síntomas compatibles en un cribado|Que el estudio solo incluyó a voluntarios de limpieza|Que los datos se recogieron antes del primer mes|El CEU-UCH usó la escala EGEP, un cuestionario: habla de síntomas compatibles, no de diagnósticos.",
      "¿Qué prevalencia vital de TEPT dio el análisis de Olaya et al. (2015) del ESEMeD?|2,2 %|1,95 %|3,9 %|Haro et al. (2006) dieron un 1,95 % con la misma encuesta, y el 3,9 % es la cifra mundial de Koenen et al. (2017).",
      "¿Qué patrón general muestran los estudios del 11-M y de la DANA?|Más riesgo cuanto más directa fue la exposición|Riesgo parecido en todos los grupos de residentes|Más riesgo en voluntarios que en víctimas|El riesgo se concentra en quienes vivieron el suceso de cerca y crece con la intensidad de la afectación.",
      "¿Qué proporción del total presentó síntomas compatibles con TEPT en el estudio CEU-UCH?|43,1 %|15,7 %|53,6 %|El 53,6 % corresponde solo a las víctimas directas, y el 15,7 %, al probable TEPT del estudio SEDANA-SM."
    ],
    inc: [
      "Sobre los datos tras el 11-M|El TEPT atribuible superó el 15 % entre residentes|El riesgo se concentró en quienes lo vivieron de cerca|Vázquez et al. hallaron un 1,9 % a las 3 semanas|Miguel-Tobal et al. hallaron un 2,3 % de TEPT atribuible a los atentados en residentes de Madrid."
    ],
    seq: [],
    cls: [
      "Contexto del estudio|11-M: Miguel-Tobal et al. (2006); Vázquez, Pérez-Sales y Matt (2006)|DANA de Valencia: SEDANA-SM; estudio CEU-UCH|Población general: Haro et al. (2006); Olaya et al. (2015)"
    ] },
  { t: "Cuatro trayectorias tras el trauma",
    tip: "Bonanno y su grupo buscan subgrupos de personas con trayectorias parecidas mediante modelos de mezclas de crecimiento latente. Galatzer-Levy, Huang y Bonanno (2018) describieron cuatro: resiliencia (65,7 %), recuperación (20,8 %), crónica (10,6 %) y demorada (8,9 %). Son estimaciones que dependen del modelo y del suceso, pero muestran que la resiliencia es la respuesta más común.",
    v: [
      "Resiliencia=Pocos síntomas desde el principio y funcionamiento estable",
      "Recuperación=Síntomas iniciales elevados que disminuyen poco a poco",
      "Trayectoria crónica=Síntomas elevados que se mantienen a lo largo del tiempo",
      "Trayectoria demorada=Pocos síntomas al principio que aumentan después",
      "Mezclas de crecimiento latente=Técnica que identifica subgrupos con evoluciones parecidas",
      "Galatzer-Levy et al. (2018)=Metaanálisis de 54 estudios y 67 muestras sobre la evolución tras el trauma",
      "George Bonanno=Investigador que popularizó el estudio de trayectorias tras el trauma",
      "Vigilar, cribar y tratar=Estrategia razonable si la mayoría se recupera por sí misma"
    ],
    g: [
      "La trayectoria de recuperación agrupa aproximadamente al ___ de las personas.|20,8 %|10,6 %|65,7 %",
      "La trayectoria ___ corresponde a quienes empeoran más tarde.|demorada|crónica|resiliente",
      "Durante la COVID-19 se replicó el predominio de la resiliencia, pero con menos ___.|recuperación|cronicidad|demora",
      "Como cada porcentaje se combina a partir de estudios distintos, la suma no da exactamente ___.|100|50|90",
      "Resiliencia no significa ausencia total de ___.|malestar|funcionamiento|rutina"
    ],
    tf: [
      "La recuperación es la trayectoria más frecuente tras un suceso potencialmente traumático.|F|La más frecuente es la resiliencia (≈65,7 %). La recuperación es la segunda (≈20,8 %), una trampa típica del PIR.",
      "Muchas personas de la trayectoria de recuperación habrían cumplido criterios de TEA o de TEPT en algún momento.|V",
      "Los porcentajes de las trayectorias son proporciones exactas, independientes del modelo estadístico.|F|Son estimaciones: el número de trayectorias y su tamaño cambian según las decisiones de modelado.",
      "La existencia de un curso demorado aconseja no terminar el seguimiento al primer mes.|V"
    ],
    q: [
      "Tras un incendio en un bloque de pisos, el portero que ayudó a evacuar parecía entero, pero empieza a tener síntomas meses después. ¿Qué trayectoria sigue?|Demorada|Crónica|De recuperación|Pocos síntomas al principio y empeoramiento posterior, el patrón que recoge el especificador de expresión retardada.",
      "Una vecina tiene pesadillas y miedo durante dos meses y mejora poco a poco con el apoyo de su familia. ¿Qué trayectoria sigue?|Recuperación|Resiliencia|Demorada|Síntomas elevados al principio que disminuyen con el tiempo. La resiliencia implica pocos síntomas desde el principio.",
      "¿Qué implicación práctica se deriva de las trayectorias?|Vigilar, cribar y tratar a quien lo necesite|Aplicar intervención intensiva a todos los afectados|Terminar el seguimiento tras el primer mes|Si la mayoría se recupera por sí misma, no tiene sentido intervenir de forma intensiva con todos los afectados.",
      "¿Qué técnica usan Bonanno y su grupo para identificar trayectorias?|Mezclas de crecimiento latente|Medias de síntomas del grupo entero|Análisis factorial confirmatorio|En lugar de calcular la media de todo el grupo, buscan subgrupos de personas con trayectorias parecidas."
    ],
    inc: [
      "Sobre las trayectorias de Galatzer-Levy et al. (2018)|La crónica es la segunda trayectoria más común|Reunieron 54 estudios con 67 muestras distintas|Dos de cada tres siguen la trayectoria resiliente|La segunda es la recuperación (20,8 %). La crónica agrupa al 10,6 % y la demorada al 8,9 %."
    ],
    seq: [
      "Trayectorias de más a menos frecuente|Resiliencia>Recuperación>Crónica>Demorada"
    ],
    cls: [] },
  { t: "Cronicidad, sexo, nivel de renta y acceso al tratamiento",
    tip: "Alrededor de la mitad de los casos de TEPT se vuelve persistente y solo la mitad de los casos graves recibe algún tratamiento (Koenen et al., 2017). Las mujeres tienen aproximadamente el doble de riesgo. Entre los expuestos, el riesgo fue mayor en los países de renta alta (6,9 %) que en los de renta baja y media-baja (3,0 %), un dato sin explicación única.",
    v: [
      "Cronicidad=En torno a la mitad de los casos siguen siendo persistentes",
      "Países de renta alta=Grupo con un 6,9 % de TEPT entre los expuestos",
      "Desventaja social=Ser joven, mujer, no casado, con menos estudios o ingresos o en paro",
      "Renta media-alta=Grupo de países con en torno al 3,9 % de TEPT entre los expuestos",
      "Acceso al tratamiento=Solo la mitad de los casos graves recibe alguna intervención",
      "Psicoterapias centradas en el trauma=Primera opción de tratamiento del TEPT",
      "Barreras para pedir ayuda=Evitación, vergüenza y desconocer que hay tratamientos eficaces",
      "Sexo femenino=Aproximadamente el doble de riesgo de TEPT que el masculino"
    ],
    g: [
      "En España, Haro et al. hallaron una prevalencia vital del 2,79 % en mujeres y del ___ en hombres.|1,06 %|1,95 %|2,2 %",
      "Recibir «algún» tratamiento no garantiza que esté basado en la ___.|evidencia|exposición|entrevista",
      "Entre los expuestos, el riesgo de TEPT fue mayor en los países de renta ___.|alta|baja|media-alta",
      "Entre los factores estudiados para explicar la diferencia por sexo está la exposición a la ___.|violencia sexual|guerra|catástrofe natural",
      "Según Koenen et al. (2017), alrededor de la ___ de los casos de TEPT seguían siendo persistentes.|mitad|cuarta parte|décima parte"
    ],
    tf: [
      "El menor riesgo en los países de renta baja demuestra que allí el trauma pesa menos.|F|No hay explicación única, y en contextos de guerra y desplazamiento forzoso las cifras son muy altas (26,51 %).",
      "La diferencia de riesgo entre sexos se explica por una única causa biológica.|F|No se explica por una sola causa. Entre los factores estudiados está el tipo de sucesos, como la violencia sexual.",
      "Ser joven, no estar casado y estar en paro se asocian a un mayor riesgo de TEPT.|V",
      "Aunque la trayectoria crónica es minoritaria entre los expuestos, entre quienes ya tienen TEPT el riesgo de que se mantenga es alto.|V"
    ],
    q: [
      "Una camarera de 41 años sufrió una agresión sexual hace tres años y nunca lo ha contado. Ha consultado por insomnio y cefaleas y ha recibido hipnóticos. ¿Qué habría acortado el camino al tratamiento?|Preguntar sistemáticamente por la exposición|Aumentar la dosis de los hipnóticos|Esperar a que ella lo cuente por iniciativa|La evitación de la paciente y la falta de cribado en atención primaria se suman. Preguntar con instrumentos breves acorta ese camino.",
      "¿Qué porcentaje de TEPT entre los expuestos se halló en los países de renta alta?|6,9 %|3,0 %|3,9 %|Frente al 3,0 % de los de renta baja y media-baja y en torno al 3,9 % de los de renta media-alta (Koenen et al., 2017).",
      "Según Koenen et al. (2017), ¿qué proporción de los casos graves de TEPT recibe algún tratamiento?|Solo la mitad|Casi todos|Una décima parte|Y recibir algún tratamiento no garantiza que sea uno basado en la evidencia.",
      "¿Qué mensaje doble deja la epidemiología del TEPT?|Pocos expuestos lo desarrollan, pero tiende a cronificarse|Muchos expuestos lo desarrollan, pero suele remitir solo|Pocos expuestos lo desarrollan y casi siempre remite|La mayoría de los expuestos no desarrolla TEPT, pero quien lo desarrolla tiende a seguir con él si no recibe tratamiento."
    ],
    inc: [
      "Sobre la cronicidad y el tratamiento del TEPT|Casi todos los casos remiten solos en un año|La mitad de los casos sigue siendo persistente|La vergüenza y la evitación dificultan pedir ayuda|Alrededor de la mitad de los casos se vuelve persistente, por eso el tratamiento importa."
    ],
    seq: [],
    cls: [] }
] },
{ n: 7, t: "El TEPT en el cerebro y en los genes", cap: 3, pir: "media", mods: [
  { t: "Miedo condicionado y una extinción que falla",
    tip: "Durante el trauma, estímulos neutros se asocian al estímulo incondicionado aversivo y pasan a provocar miedo. La extinción no borra esa asociación: es un nuevo aprendizaje inhibitorio que depende del contexto, por lo que el miedo puede volver por renovación, recuperación espontánea o restablecimiento. En el TEPT el problema está más en corregir el miedo que en adquirirlo.",
    v: [
      "Estímulo incondicionado=Estímulo aversivo, como la agresión, que provoca por sí mismo un miedo intenso",
      "Estímulo condicionado=Señal antes neutra que, por asociación, dispara miedo por sí sola",
      "Extinción=Nuevo aprendizaje inhibitorio que reduce el miedo sin borrar la asociación",
      "Renovación=Retorno del miedo al cambiar del contexto de la extinción a otro",
      "Recuperación espontánea=Retorno del miedo extinguido por el mero paso del tiempo",
      "Restablecimiento=Retorno del miedo tras un estímulo aversivo suelto",
      "Generalización=El miedo se extiende a señales parecidas, como cualquier portal oscuro",
      "Señales de seguridad=Estímulos que indican ausencia de peligro, ante los que cuesta inhibir el miedo"
    ],
    g: [
      "La extinción es un aprendizaje ___ que compite con el original.|inhibitorio|excitatorio|sustitutivo",
      "Un susto con el coche reaviva el miedo a los portales: es un caso de ___.|restablecimiento|renovación|generalización",
      "Practicar la exposición en contextos ___ reduce el riesgo de que el miedo se renueve.|variados|idénticos|neutros",
      "Las personas con TEPT muestran más dificultad para inhibir el miedo ante señales ___.|seguras|amenazantes|ambiguas",
      "Enfrentarse de forma repetida y segura a los recordatorios es, en esencia, un procedimiento de ___.|extinción|generalización|adquisición"
    ],
    tf: [
      "La extinción borra la asociación original entre el estímulo y el peligro.|F|No la borra: es un nuevo aprendizaje inhibitorio que compite con el original. Afirmarlo es una trampa típica.",
      "En el TEPT, el problema parece estar más en corregir el miedo que en adquirirlo.|V",
      "La recuperación espontánea es el retorno del miedo al cambiar del contexto de la extinción a otro.|F|Eso es la renovación. La recuperación espontánea se debe al mero paso del tiempo desde la extinción.",
      "Las personas con TEPT conservan peor la extinción de un día para otro.|V"
    ],
    q: [
      "Nuria superó en su barrio el miedo a los portales, pero lo siente de nuevo al entrar en el portal de una amiga. ¿Qué fenómeno muestra?|Renovación|Restablecimiento|Recuperación espontánea|El cambio del contexto en que se hizo la extinción a otro distinto reactiva el miedo.",
      "Tras meses sin pensar en ello, a un paciente le vuelve el miedo un día sin motivo aparente. ¿Qué fenómeno es?|Recuperación espontánea|Renovación del miedo|Restablecimiento|El miedo extinguido reaparece por el mero paso del tiempo, sin cambio de contexto ni estímulo aversivo nuevo.",
      "En el atraco de Nuria, el olor de la colonia del agresor funciona después como…|estímulo condicionado|estímulo incondicionado|respuesta condicionada|Era neutro y, al asociarse con el atraco, pasó a disparar miedo por sí solo.",
      "¿Por qué conviene practicar la exposición en contextos variados?|Para evitar que el miedo se renueve fuera|Para acelerar la habituación en consulta|Para borrar la asociación original|La extinción depende del contexto: si se hace siempre en la misma consulta, el miedo puede renovarse fuera de ella."
    ],
    inc: [
      "Sobre la extinción del miedo|Elimina por completo la huella del trauma|Depende mucho del contexto en que se adquiere|Puede fallar por el paso del tiempo|La extinción no borra la asociación original. Es un aprendizaje nuevo que compite con ella."
    ],
    seq: [
      "Del condicionamiento a la extinción|Estímulo neutro presente en el trauma>Asociación con el estímulo incondicionado>Miedo ante el estímulo condicionado>Exposición repetida sin consecuencias>Nuevo aprendizaje inhibitorio"
    ],
    cls: [
      "Retorno del miedo|Renovación: cambio de contexto; el portal de una amiga|Recuperación espontánea: paso del tiempo; vuelve sin motivo aparente|Restablecimiento: estímulo aversivo suelto; un susto con el coche"
    ] },
  { t: "Amígdala, hipocampo y corteza prefrontal medial",
    tip: "La amígdala detecta amenazas y dispara la defensa, el hipocampo sitúa la experiencia en su contexto y la corteza prefrontal medial frena a la amígdala. En el TEPT se describen amígdala hiperreactiva, prefrontal medial y cingulada anterior hipoactivas e hipocampo de menor volumen. Gilbertson et al. (2002) sugieren que el hipocampo pequeño es en parte previo. Son diferencias de grupo sin valor diagnóstico.",
    v: [
      "Amígdala=Detecta amenazas, forma asociaciones de miedo y pone en marcha la defensa",
      "Hipocampo=Sitúa la experiencia en su contexto espacial y temporal",
      "Corteza prefrontal medial=Frena a la amígdala y participa en recordar la extinción",
      "Control descendente=Freno que la corteza prefrontal ejerce sobre la respuesta de miedo",
      "Cingulada anterior ventral=Colabora con la prefrontal medial en frenar la amígdala",
      "Gilbertson et al. (2002)=Estudio con gemelos sobre el volumen del hipocampo y el combate",
      "Gemelos discordantes=Pares en los que solo uno estuvo expuesto al combate",
      "Lóbulo temporal medial=Región donde se sitúan, muy próximas, amígdala e hipocampo"
    ],
    g: [
      "En el TEPT, la amígdala se muestra ___.|hiperreactiva|hipoactiva|atrofiada",
      "En el TEPT, el hipocampo tiende a tener un volumen ___.|menor|mayor|normal",
      "Distinguir «aquí y ahora estoy seguro» de «allí y entonces estuve en peligro» depende sobre todo del ___.|hipocampo|hipotálamo|cerebelo",
      "Gilbertson et al. estudiaron gemelos ___ discordantes en la exposición al combate.|monocigóticos|dicigóticos|adoptados",
      "Los hallazgos de neuroimagen en el TEPT son diferencias de ___, con mucho solapamiento.|grupo|caso|sexo"
    ],
    tf: [
      "En el TEPT, la corteza prefrontal medial se muestra hiperactiva y frena en exceso a la amígdala.|F|Es al revés: está hipoactiva y el freno sobre la amígdala es débil, de modo que el miedo cuesta más de apagar.",
      "Gilbertson et al. (2002) sugieren que un hipocampo pequeño es, en parte, un factor previo de vulnerabilidad.|V",
      "Una resonancia magnética permite hoy diagnosticar el TEPT por el volumen del hipocampo.|F|Son diferencias de grupo con mucho solapamiento. El diagnóstico sigue siendo clínico.",
      "La corteza prefrontal medial participa en recordar lo aprendido durante la extinción.|V"
    ],
    q: [
      "Un veterano con TEPT tiene un hipocampo pequeño, y su gemelo idéntico, que nunca fue a la guerra, también. ¿Qué sugiere el dato?|Un factor previo de vulnerabilidad|Una secuela del estrés de combate|Un efecto del tratamiento recibido|Si el gemelo no expuesto también lo tiene, el hipocampo pequeño no es solo consecuencia del trauma (Gilbertson et al., 2002).",
      "¿Qué estructura ejerce el control descendente sobre la amígdala?|Corteza prefrontal medial|Lóbulo temporal medial|Corteza sensorial primaria|La corteza prefrontal medial, junto con la cingulada anterior ventral, frena el miedo cuando ya no hay peligro.",
      "¿Qué patrón resume el circuito del miedo en el TEPT?|Alarma sensible, freno flojo y mal contexto|Alarma débil, freno fuerte y buen contexto|Alarma sensible, freno fuerte y mal contexto|Amígdala hiperreactiva, prefrontal medial hipoactiva e hipocampo que sitúa mal el peligro en el tiempo.",
      "¿Qué función se atribuye al hipocampo en el circuito del miedo?|Situar la experiencia en su contexto|Detectar con rapidez las amenazas|Frenar la respuesta de la amígdala|Detectar amenazas es función de la amígdala, y frenarla, de la corteza prefrontal medial."
    ],
    inc: [
      "Sobre la neuroimagen del TEPT|Permite predecir quién desarrollará el trastorno|Describe una amígdala hiperreactiva|Muestra diferencias de grupo con solapamiento|La neuroimagen no sirve para diagnosticar el TEPT ni para saber quién lo desarrollará."
    ],
    seq: [],
    cls: [
      "Hallazgo en el TEPT|Hiperreactiva: amígdala|Hipoactiva: corteza prefrontal medial; cingulada anterior|Menor volumen: hipocampo"
    ] },
  { t: "Hormonas del estrés y el debate del cortisol",
    tip: "El eje simpático-adrenomedular libera adrenalina y noradrenalina en segundos. El eje HHA sigue la cadena CRH, ACTH y cortisol, y el cortisol lo frena por retroalimentación negativa. En el TEPT se describen CRH y noradrenalina elevadas y mayor sensibilidad a esa retroalimentación. Yehuda habló de hipocortisolismo, pero Meewisse et al. (2007) no hallaron diferencias globales en el cortisol basal.",
    v: [
      "Eje simpático-adrenomedular=Brazo rápido que libera adrenalina y noradrenalina en segundos",
      "CRH=Hormona hipotalámica, elevada en el líquido cefalorraquídeo en el TEPT",
      "ACTH=Hormona hipofisaria que hace liberar cortisol a la corteza suprarrenal",
      "Retroalimentación negativa=Freno del eje HHA por el cortisol mediante receptores glucocorticoides",
      "Hipocortisolismo=Cortisol bajo descrito por Yehuda en personas con TEPT",
      "Meewisse et al. (2007)=Metaanálisis sin diferencias globales en el cortisol basal",
      "Ritmo circadiano=Pico de cortisol por la mañana y descenso a lo largo del día",
      "Noradrenalina=Mensajero aumentado en el TEPT, ligado a hiperactivación y sobresalto"
    ],
    g: [
      "En el TEPT se ha descrito una ___ sensibilidad a la retroalimentación negativa del eje HHA.|mayor|menor|nula",
      "En algunos subgrupos con TEPT, el cortisol puede ser normal o ___.|bajo|alto|nulo",
      "La noradrenalina aumentada encaja con la hiperactivación, el sobresalto y los problemas de ___.|sueño|memoria|apetito",
      "El cortisol sigue un ritmo ___, con un pico por la mañana.|circadiano|ultradiano|estacional",
      "El cortisol frena el eje actuando sobre los receptores ___ del hipotálamo y la hipófisis.|glucocorticoides|noradrenérgicos|dopaminérgicos"
    ],
    tf: [
      "Lo más consistente en el TEPT es un cortisol basal siempre bajo.|F|Meewisse et al. (2007) no hallaron diferencias globales. Lo consistente es la regulación alterada del eje.",
      "Según el modelo clásico de Selye, cabría esperar un exceso de cortisol tras un estrés intenso y prolongado.|V",
      "El tipo de trauma, el tiempo transcurrido y la comorbilidad ayudan a explicar las discrepancias sobre el cortisol.|V",
      "La noradrenalina está disminuida en el TEPT, lo que explica el embotamiento.|F|Está aumentada, lo que encaja con la hiperactivación, el sobresalto exagerado y los problemas de sueño."
    ],
    q: [
      "Varios estudios comparan el cortisol de pacientes con TEPT y de controles con muestras tomadas a horas distintas, y obtienen resultados contradictorios. ¿Qué explicación metodológica es más plausible?|El ritmo circadiano del cortisol|La heredabilidad del cortisol|La retroalimentación positiva del eje|El cortisol tiene un pico por la mañana y desciende a lo largo del día, así que la hora de la muestra cambia mucho los resultados.",
      "Un investigador espera hallar cortisol muy alto en veteranos con TEPT. ¿En qué se apoya esa expectativa?|En el modelo clásico de Selye|En el patrón descrito por Yehuda|En el metaanálisis de Meewisse|Selye hacía pensar en un exceso de cortisol, Yehuda describió hipocortisolismo y Meewisse no halló diferencias globales.",
      "¿Qué conclusión prudente se extrae del debate del cortisol?|Lo constante es la regulación alterada del eje|Lo constante es un cortisol basal siempre alto|Lo constante es un cortisol basal siempre bajo|El TEPT no se caracteriza por un cortisol siempre alto ni siempre bajo, sino por una regulación alterada del eje HHA.",
      "Un bombero con síntomas de TEPT tiene un cortisol normal. ¿Qué cabe concluir?|Que el dato no descarta ni confirma nada|Que se descarta el diagnóstico de TEPT|Que su TEPT es de tipo disociativo|Ninguna prueba hormonal sirve hoy para diagnosticar el TEPT, y el cortisol puede ser normal en quien lo padece."
    ],
    inc: [
      "Sobre las hormonas del estrés en el TEPT|La retroalimentación negativa es menos sensible|La CRH está elevada en el líquido cefalorraquídeo|La noradrenalina está aumentada|Se describe mayor sensibilidad: el cortisol frena con más fuerza la liberación de CRH y ACTH."
    ],
    seq: [],
    cls: [
      "Estado de la evidencia|Apoyada: cortisol más bajo en mujeres; cortisol más bajo tras abuso físico o sexual; cortisol más bajo en muestras de tarde|No apoyada: cortisol alto como regla general; cortisol siempre bajo"
    ] },
  { t: "Gemelos, heredabilidad y genética poligénica",
    tip: "Los estudios de gemelos, como el de True et al. (1993) con el Vietnam Era Twin Registry, muestran una heredabilidad apreciable de los síntomas tras tener en cuenta la exposición. La heredabilidad describe la variabilidad en una población, no a una persona. El mayor GWAS (Nievergelt et al., 2024) halló 95 loci: el riesgo es poligénico, apunta a estrés, inmunidad y miedo, y se solapa con el de la depresión.",
    v: [
      "Gemelos monocigóticos=Comparten prácticamente todos sus genes",
      "Gemelos dicigóticos=Comparten por término medio la mitad de sus genes",
      "Heredabilidad=Proporción de la variabilidad de un rasgo en una población asociada a los genes",
      "True et al. (1993)=Estudio con el Vietnam Era Twin Registry sobre síntomas en veteranos",
      "GWAS=Comparación de millones de variantes genéticas entre personas con y sin un trastorno",
      "Nievergelt et al. (2024)=Mayor estudio genómico del TEPT, con 95 loci de riesgo",
      "Riesgo poligénico=Suma de muchas variantes genéticas, cada una de efecto pequeño",
      "PGC-PTSD=Consorcio que realizó el mayor estudio genómico del TEPT"
    ],
    g: [
      "El GWAS de Nievergelt et al. identificó 95 loci, ___ de ellos nuevos.|80|43|65",
      "El GWAS de Nievergelt et al. propuso ___ genes candidatos.|43|80|137",
      "Los genes implicados apuntan a sistemas de estrés, inmunidad y ___.|miedo|memoria|recompensa",
      "La mayoría de los participantes de los GWAS actuales son de ascendencia ___.|europea|asiática|africana",
      "El TEPT muestra un fuerte solapamiento genético con la ___.|depresión|demencia|epilepsia"
    ],
    tf: [
      "Una heredabilidad apreciable indica qué parte del TEPT de una persona concreta procede de sus genes.|F|La heredabilidad se refiere a la variabilidad en una población, no a la parte del trastorno de un individuo.",
      "El riesgo genético de TEPT solo se expresa si hay exposición a un suceso traumático.|V",
      "El GWAS de Nievergelt et al. (2024) identificó un gen principal del TEPT ligado al cortisol.|F|El riesgo es poligénico: 95 loci de efecto pequeño, ninguno decisivo. No hay «un gen del TEPT».",
      "El solapamiento genético con la depresión ayuda a entender la elevada comorbilidad entre ambos trastornos.|V"
    ],
    q: [
      "Una madre pide un análisis genético para saber si su hijo desarrollará TEPT. ¿Cuál es la respuesta honesta?|No existe una prueba que lo prediga|Solo si se analiza el gen del cortisol|Sí, con una puntuación de los 95 loci|Las variantes conocidas no permiten predecir casos individuales.",
      "¿Qué lógica siguen los estudios de gemelos?|Comparar el parecido de monocigóticos y dicigóticos|Comparar millones de variantes entre casos y controles|Comparar gemelos criados en familias distintas|Si los monocigóticos se parecen más que los dicigóticos, hay influencia genética. Comparar variantes es propio de los GWAS.",
      "¿Qué limitación clara tienen los GWAS actuales del TEPT?|Muestras sobre todo de ascendencia europea|Muestras inferiores a mil casos en total|Ausencia de un grupo de control sano|Esa composición reduce la capacidad de generalizar los hallazgos a otras poblaciones.",
      "¿Cuántos casos de ascendencia europea reunió el GWAS de Nievergelt et al. (2024)?|137.136|1.085.746|1,2 millones|Fueron 137.136 casos y 1.085.746 controles. Más de 1,2 millones es el total con varias ascendencias."
    ],
    inc: [
      "Sobre la genética del TEPT|Un único gen decide quién desarrolla el trastorno|Las variantes tienen cada una un efecto pequeño|La gravedad del suceso modula el riesgo genético|No hay «un gen del TEPT»: el riesgo es poligénico, con muchas variantes de efecto pequeño que se suman."
    ],
    seq: [],
    cls: [
      "Tipo de estudio genético|Gemelos: True et al. (1993); Vietnam Era Twin Registry; Gilbertson et al. (2002)|GWAS: Nievergelt et al. (2024); PGC-PTSD; 95 loci"
    ] }
] },
{ n: 8, t: "Teorías psicológicas del TEPT", cap: 3, pir: "alta", mods: [
  { t: "La teoría bifactorial de Mowrer",
    tip: "Mowrer (1947/1960) explicó el miedo persistente con dos factores. El miedo se adquiere por condicionamiento clásico y se mantiene por condicionamiento operante: la evitación produce alivio, se refuerza negativamente e impide la extinción. Explica la reactividad, la evitación y la lógica de la exposición, pero no las intrusiones, la culpa ni las diferencias individuales.",
    v: [
      "Teoría bifactorial=Miedo adquirido por condicionamiento clásico y mantenido por evitación",
      "Primer factor=Adquisición del miedo por condicionamiento clásico",
      "Segundo factor=Mantenimiento del miedo por condicionamiento operante",
      "Refuerzo negativo=Aumento de una conducta porque retira o evita un estado desagradable",
      "Alivio=Consecuencia inmediata de evitar, que refuerza la evitación",
      "Mowrer (1947/1960)=Autor de la teoría de los dos factores sobre el miedo persistente",
      "Miedo «congelado»=Miedo que no se extingue porque se impide el contacto con lo temido",
      "Exposición=Tratamiento que bloquea la evitación y facilita el contacto seguro con lo temido"
    ],
    g: [
      "Según Mowrer, la evitación se mantiene por refuerzo ___.|negativo|positivo|intermitente",
      "El segundo factor de la teoría corresponde al condicionamiento ___.|operante|clásico|vicario",
      "Al evitar, la persona nunca se expone al estímulo condicionado sin consecuencias, de modo que se impide la ___.|extinción|adquisición|generalización",
      "La teoría bifactorial no se formuló para el TEPT, pero sigue siendo la base de los tratamientos de ___.|exposición|relajación|apoyo",
      "La culpa, la vergüenza y la ira quedan fuera del modelo porque no son respuestas de ___ condicionado.|miedo|alivio|refuerzo"
    ],
    tf: [
      "La teoría bifactorial explica bien por qué el recuerdo intrusivo se vive como presente.|F|Es una de sus limitaciones: no explica por qué el recuerdo irrumpe solo y se vive como presente.",
      "Según Mowrer, la evitación produce placer y se refuerza positivamente.|F|Produce alivio al retirar el malestar, es decir, se refuerza negativamente.",
      "Los modelos posteriores incorporan el significado del trauma, pero conservan la idea de que la evitación mantiene el problema.|V",
      "La teoría bifactorial no aclara por qué, ante el mismo suceso, unos desarrollan TEPT y otros no.|V"
    ],
    q: [
      "Tras un accidente en una rotonda, Jorge da un rodeo de quince minutos para no pasar por ella y siente alivio cada vez. Según Mowrer, ¿por qué persiste su miedo?|El rodeo impide comprobar que la rotonda es segura|El alivio extingue poco a poco el miedo condicionado|El rodeo refuerza positivamente la conducta de conducir|La evitación se refuerza negativamente y, al impedir el contacto con lo temido, bloquea la extinción.",
      "¿Qué rasgo del TEPT explica mal la teoría bifactorial?|La culpa y la vergüenza|La evitación creciente|La reactividad a recordatorios|La culpa, la vergüenza y la ira no son respuestas de miedo condicionado, y el modelo no incluye significados.",
      "¿Qué tipo de condicionamiento explica la adquisición del miedo en la teoría de Mowrer?|Clásico|Operante|Vicario|El primer factor es el condicionamiento clásico. El operante explica el mantenimiento por evitación.",
      "¿Qué implicación terapéutica se deriva de la teoría bifactorial?|Bloquear la evitación y exponer a lo temido|Reforzar el alivio hasta que el miedo ceda|Cambiar solo las creencias sobre el mundo|Si la evitación impide la extinción, el tratamiento debe facilitar el contacto repetido y seguro con lo temido."
    ],
    inc: [
      "Sobre la teoría bifactorial|Se formuló pensando específicamente en el TEPT|Explica la persistencia del miedo durante años|Explica la tendencia de la evitación a crecer|No se formuló pensando en el TEPT, aunque se aplicó pronto a él."
    ],
    seq: [
      "Teoría bifactorial de Mowrer|Estímulo neutro asociado al trauma>Miedo condicionado>Evitación>Alivio y refuerzo negativo>Persistencia del miedo sin extinción"
    ],
    cls: [
      "Factor de Mowrer|Primer factor: condicionamiento clásico; adquisición del miedo|Segundo factor: condicionamiento operante; evitación reforzada negativamente"
    ] },
  { t: "Procesamiento emocional y la red de miedo",
    tip: "Sobre la teoría bioinformacional de Lang (1979), Foa y Kozak (1986) formularon la teoría del procesamiento emocional, aplicada al TEPT por Foa y Rothbaum (1998). El miedo es una red con estímulos, respuestas y significados. Para cambiarla hay que activarla e incorporar información incompatible. Hoy se matiza que la exposición no borra la red, sino que crea un aprendizaje inhibitorio.",
    v: [
      "Red de miedo=Estructura de memoria con estímulos, respuestas y significados ligados al peligro",
      "Teoría bioinformacional=Propuesta de Lang (1979) de que las emociones se guardan como redes",
      "Foa y Kozak (1986)=Autores de la teoría del procesamiento emocional",
      "Foa y Rothbaum (1998)=Aplicaron esa teoría al TEPT y destacaron dos significados dañinos",
      "Activación=Acceder al recuerdo y sentir el miedo asociado",
      "Información incompatible=Datos que contradicen los elementos patológicos de la red",
      "Exposición imaginal=Activa la red a través del recuerdo del trauma",
      "Chemtob et al. (1988)=Propusieron una teoría de la red asociativa del TEPT"
    ],
    g: [
      "Según la teoría, el miedo se representa como una estructura con estímulos, respuestas y ___.|significados|recuerdos|conductas",
      "Tradicionalmente se tomó como indicador de procesamiento la ___ del miedo.|habituación|generalización|supresión",
      "La exposición ___ activa la red de miedo con los estímulos reales.|en vivo|imaginal|interoceptiva",
      "La red de miedo del TEPT es muy extensa y ___ la modificación.|resiste|facilita|ignora",
      "Foa y Rothbaum destacaron dos significados dañinos: el mundo es extremadamente peligroso y uno mismo es ___.|incompetente|culpable|despreciable"
    ],
    tf: [
      "Según Foa y Kozak, para modificar una red de miedo conviene no activarla hasta que el paciente esté estable.|F|Sin activación no hay nada que corregir: la red debe activarse y recibir información incompatible.",
      "La investigación actual indica que la habituación dentro de la sesión no es imprescindible para mejorar.|V",
      "En el TEPT la red de miedo contiene asociaciones erróneas entre estímulos inofensivos y peligro.|V",
      "La teoría del procesamiento emocional propone dos sistemas de memoria que funcionan en paralelo.|F|Esa es la representación dual de Brewin. Foa y Kozak proponen una red con estímulos, respuestas y significados."
    ],
    q: [
      "Una paciente cree que recordar la agresión la «volverá loca». En la exposición imaginal comprueba que el malestar sube y baja y que sigue siendo ella misma. Según Foa y Kozak, ¿qué ha ocurrido?|La red se activó y recibió información incompatible|La red se suprimió hasta que el miedo desapareció|La red se sustituyó por otra de relajación|Activar el recuerdo y comprobar que no ocurre lo temido aporta información que corrige la red de miedo.",
      "En la red de miedo, la idea «no puedo protegerme» es un ejemplo de…|significado|estímulo|respuesta|Los significados son lo que los estímulos y las respuestas quieren decir para la persona.",
      "¿Qué tratamiento se apoya en la teoría del procesamiento emocional?|La exposición prolongada|La terapia de procesamiento cognitivo|La terapia cognitiva de Ehlers y Clark|La teoría de Foa y Kozak sustenta la exposición prolongada. La TPC procede de Resick.",
      "¿Qué ha matizado la investigación posterior sobre la teoría?|La exposición crea un aprendizaje inhibitorio nuevo|La exposición borra por completo la red de miedo|La habituación en sesión es imprescindible para mejorar|No se borra la red: se crea un aprendizaje que compite con ella, y lo decisivo es lo que se aprende."
    ],
    inc: [
      "Sobre la red de miedo patológica del TEPT|La activan muy pocos estímulos|Incluye respuestas muy intensas|Resiste la modificación|Es muy extensa, de modo que muchos estímulos la activan."
    ],
    seq: [
      "Cambio de la red de miedo|Activación de la red>Llegada de información incompatible>Red modificada"
    ],
    cls: [
      "Elemento de la red de miedo|Estímulos: el portal; el cuchillo; la voz del agresor|Respuestas: taquicardia; huir; gritar|Significados: «esto es peligroso»; «no puedo protegerme»"
    ] },
  { t: "La representación dual de Brewin",
    tip: "Brewin, Dalgleish y Joseph (1996) propusieron que el trauma se guarda en dos sistemas de memoria en paralelo. La memoria verbalmente accesible es consciente, narrativa y editable, y la situacionalmente accesible es sensorial, involuntaria y activada por claves. En la versión de 2010, el estrés refuerza las S-reps y debilita las C-reps, que dependen del hipocampo, y la imagen suelta da lugar al flashback.",
    v: [
      "VAM=Memoria del trauma consciente, narrativa, contextualizada y editable",
      "SAM=Memoria sensorial e involuntaria del trauma, activada por claves",
      "C-reps=Representaciones abstractas y contextualizadas que dependen del hipocampo",
      "S-reps=Representaciones cercanas a la percepción, ligadas a regiones sensoriales y emocionales",
      "Brewin, Dalgleish y Joseph=Autores de la teoría de la representación dual (1996)",
      "Brewin et al. (2010)=Reformulación de la teoría en términos cercanos a la neurociencia",
      "Integración=Objetivo terapéutico de unir las imágenes sensoriales a un contexto pasado",
      "Flashback=Imagen sensorial suelta, sin ancla temporal, que se vive como presente"
    ],
    g: [
      "La memoria ___ accesible se expresa en recuerdos intrusivos, flashbacks y pesadillas.|situacionalmente|verbalmente|semánticamente",
      "Las C-reps dependen sobre todo de la región del ___.|hipocampo|hipotálamo|cerebelo",
      "En el trauma, el estrés extremo refuerza las S-reps y ___ las C-reps.|debilita|refuerza|duplica",
      "Como la atención se estrecha durante una amenaza grave, la VAM suele ser ___.|limitada|exhaustiva|sensorial",
      "Contar el suceso con huecos y desorden depende de la memoria ___ accesible.|verbalmente|situacionalmente|perceptivamente"
    ],
    tf: [
      "La teoría de la representación dual fue propuesta por Foa y Rothbaum.|F|Es de Brewin, Dalgleish y Joseph (1996). Foa formuló la del procesamiento emocional, una trampa típica.",
      "La SAM puede recuperarse a voluntad cuando la persona se lo propone.|F|No puede recuperarse a voluntad: se dispara cuando aparecen claves parecidas a las del trauma.",
      "Según Brewin, la VAM es editable: se integra con otros conocimientos.|V",
      "En el PIR 2025 se preguntó por la teoría que plantea dos sistemas de memoria en paralelo.|V"
    ],
    q: [
      "Un sanitario cuenta con huecos un accidente en el que murió un niño, pero al oír una sirena ve de golpe la cara del niño, como si estuviera allí. ¿Qué memoria explica esta segunda experiencia?|La situacionalmente accesible|La verbalmente accesible|La memoria semántica general|La SAM es sensorial e involuntaria y se dispara ante claves como la sirena. El relato con huecos procede de la VAM.",
      "En la versión de 2010, ¿por qué se produce un flashback?|Una S-rep se activa sin una C-rep que la sitúe|Una C-rep se activa sin una S-rep que la acompañe|La VAM recupera un recuerdo antes reprimido|La imagen sensorial queda suelta, sin ancla temporal, y cuando una clave la activa se vive como si ocurriera ahora.",
      "¿Cuál es el objetivo terapéutico según la representación dual?|Integrar ambos sistemas de memoria|Suprimir la memoria situacional|Reforzar solo el relato verbal|Recuperar el recuerdo de forma deliberada y segura para que las S-reps queden unidas a C-reps que las sitúen en el pasado.",
      "¿Qué rasgo corresponde a la VAM y no a la SAM?|Es editable y se integra con lo ya sabido|Se vive como si ocurriera en el presente|Se activa de forma involuntaria por claves|La VAM es consciente, narrativa y editable. Vivirse como presente y activarse por claves es propio de la SAM."
    ],
    inc: [
      "Sobre la memoria situacionalmente accesible|Es narrativa y está bien situada en el tiempo|Guarda información sensorial y corporal|Se activa por claves parecidas a las del trauma|Está poco contextualizada y se vive como presente. Ser narrativa y estar situada en el tiempo es propio de la VAM."
    ],
    seq: [],
    cls: [
      "Sistema de memoria|Verbalmente accesible: consciente; narrativa; editable; relato con lagunas|Situacionalmente accesible: involuntaria; sensorial; activada por claves; flashbacks"
    ] },
  { t: "El modelo cognitivo de Ehlers y Clark y la propuesta de Resick",
    tip: "Para Ehlers y Clark (2000), el TEPT persiste porque el trauma se procesa de un modo que produce una sensación de amenaza actual. La generan las valoraciones negativas del trauma y sus secuelas y una memoria mal elaborada, y la mantienen estrategias como la supresión, la rumiación y las conductas de seguridad. Resick distingue asimilación, acomodación (el objetivo terapéutico) y sobreacomodación.",
    v: [
      "Sensación de amenaza actual=Núcleo del modelo de Ehlers y Clark: el peligro se vive como presente",
      "Valoraciones negativas=Interpretaciones del trauma o sus secuelas, como «me estoy volviendo loco»",
      "Priming perceptivo=Facilidad para detectar estímulos parecidos a los del trauma",
      "Memoria mal elaborada=Recuerdo poco contextualizado y mal integrado con otros recuerdos",
      "Asimilación=Cambiar el recuerdo para encajarlo en las creencias previas",
      "Acomodación=Ajuste equilibrado de las creencias, objetivo de la terapia",
      "Sobreacomodación=Cambio excesivo de las creencias, como «nadie es de fiar»",
      "Puntos de estancamiento=Creencias por asimilación o sobreacomodación que trabaja la TPC"
    ],
    g: [
      "En el modelo de Ehlers y Clark, la culpa, la vergüenza y la ira son formas de amenaza ___.|interna|externa|física",
      "Dormir con la luz encendida es, según Ehlers y Clark, una conducta de ___.|seguridad|rumiación|supresión",
      "Los puntos de estancamiento de la TPC se trabajan sobre todo en ___ temas.|cinco|tres|siete",
      "Resick explicó el choque del trauma con las creencias previas desde una teoría ___.|socio-cognitiva|bifactorial|bioinformacional",
      "La culpa es uno de los ejemplos más típicos de ___.|asimilación|sobreacomodación|acomodación"
    ],
    tf: [
      "Ehlers y Clark sitúan en el centro del TEPT la hiperreactividad de la amígdala.|F|El núcleo es la sensación de amenaza actual, producida por valoraciones negativas y una memoria mal elaborada.",
      "Según Ehlers y Clark, la rumiación y la supresión de pensamientos contribuyen a mantener el trastorno.|V",
      "Para Resick, la sobreacomodación es el objetivo terapéutico.|F|El objetivo es la acomodación, un ajuste equilibrado. La sobreacomodación cambia las creencias en exceso.",
      "Por el intenso aprendizaje asociativo, las intrusiones pueden aparecer ante claves que la persona no identifica.|V"
    ],
    q: [
      "Una mujer agredida al volver del trabajo siente pánico en una tienda sin saber por qué. Un hombre llevaba una chaqueta parecida a la del agresor. ¿Qué elemento del modelo de Ehlers y Clark lo explica mejor?|La memoria mal elaborada del trauma|Las valoraciones negativas sobre sí misma|Las conductas de seguridad que mantiene|El priming perceptivo y el aprendizaje asociativo hacen que claves no identificadas disparen el miedo.",
      "Tras una agresión, una paciente concluye: «Fue culpa mía, a la gente buena no le pasan estas cosas». Según Resick, ¿qué proceso es?|Asimilación|Sobreacomodación|Acomodación|Cambia el recuerdo para encajarlo en sus creencias previas. «Nadie es de fiar» sería sobreacomodación.",
      "¿Qué pregunta de partida plantean Ehlers y Clark?|Por qué se siente amenaza si el trauma ya pasó|Por qué unos desarrollan TEPT y otros no|Por qué la evitación se refuerza negativamente|Su respuesta es que el trauma se procesa de un modo que produce una sensación de amenaza actual.",
      "¿Qué estrategias, según Ehlers y Clark, mantienen la sensación de amenaza?|Supresión, rumiación y conductas de seguridad|Exposición, reestructuración y acomodación|Habituación, integración y elaboración|Buscan reducir la amenaza, pero impiden cambiar las valoraciones y elaborar la memoria del trauma."
    ],
    inc: [
      "Sobre la propuesta de Resick|La asimilación cambia las creencias en exceso|La acomodación es el objetivo terapéutico|La culpa es un ejemplo típico de asimilación|La asimilación cambia el recuerdo para encajarlo en las creencias previas. Cambiarlas en exceso es sobreacomodación."
    ],
    seq: [],
    cls: [
      "Proceso según Resick|Asimilación: «fue culpa mía»; «a la gente buena no le pasan estas cosas»|Acomodación: «hice lo que pude»; «a veces ocurren cosas malas a quien no las merece»|Sobreacomodación: «nadie es de fiar»; «ningún lugar es seguro»"
    ] }
] }
);

// SAIMAP Psicología · TEPT · Unidades 09–12
window.COURSE.units.push(
{ n: 9, t: "Vulnerabilidad, protección y crecimiento", cap: 3, pir: "media", mods: [
  { t: "Lo que se trae antes del trauma",
    tip: "Solo una minoría de los expuestos desarrolla TEPT, en torno al 5,6 %. El metaanálisis de Brewin, Andrews y Valentine (2000) examinó 14 factores de riesgo: todos tenían efectos modestos y los previos pesaban menos que los que actúan durante y después del suceso. Los antecedentes psiquiátricos y el abuso infantil predecían de forma consistente, y el sexo, la edad o la etnia, solo en algunas poblaciones. Un factor de riesgo describe grupos, no predice a una persona concreta.",
    v: [
      "Factor pretraumático=Variable previa al suceso asociada a un mayor riesgo de TEPT",
      "Brewin et al. (2000)=Metaanálisis de 14 factores de riesgo, todos con efectos modestos",
      "Ozer et al. (2003)=Metaanálisis que añadió los antecedentes familiares, con r de 0,17",
      "Antecedentes psiquiátricos=Factor personal previo con efecto pequeño pero consistente",
      "Abuso en la infancia=Adversidad temprana que aumenta el riesgo ante traumas posteriores",
      "Sexo femenino=Se asocia a un riesgo en torno al doble, con peso variable según la población",
      "Desventaja social=Ser joven, mujer, no casado, con menos estudios o ingresos o desempleado",
      "Gilbertson et al. (2002)=Datos de gemelos que apuntan a un hipocampo menor como vulnerabilidad previa"
    ],
    g: [
      "El metaanálisis de Brewin, Andrews y Valentine (2000) examinó ___ factores de riesgo.|14|17|20",
      "Los antecedentes psiquiátricos personales predecían el TEPT de forma ___, aunque con efectos pequeños.|consistente|variable|decisiva",
      "En Brewin et al. (2000), el sexo, la edad y la etnia predecían solo en algunas ___.|poblaciones|terapias|décadas",
      "Ozer et al. (2003) hallaron para los antecedentes psicopatológicos familiares una correlación de ___.|0,17|0,35|0,40",
      "Parte del mayor riesgo de las mujeres se debe al tipo de ___, como la violencia sexual.|exposición|personalidad|tratamiento"
    ],
    tf: [
      "Según Brewin et al. (2000), los factores previos al trauma pesan más que los que actúan durante y después.|F|Es la trampa típica: los factores peritraumáticos y postraumáticos pesaban más que los previos.",
      "El abuso en la infancia predecía el TEPT de forma consistente, aunque con un efecto pequeño.|V",
      "El sexo femenino actúa de manera uniforme en todas las poblaciones estudiadas.|F|En Brewin et al. (2000) el sexo predecía solo en algunas poblaciones, según el tipo de trauma y la muestra.",
      "La desventaja social se asocia tanto a más exposición a sucesos traumáticos como a menos recursos para recuperarse.|V"
    ],
    q: [
      "Dos policías intervienen en el mismo tiroteo y solo uno tiene antecedentes de depresión. ¿Qué cabe concluir sobre él?|Algo más de riesgo, sin poder predecir su caso|Un TEPT casi seguro, por sus antecedentes|El mismo riesgo, porque el suceso fue igual|Un factor previo eleva algo el riesgo en el grupo, pero lo que ocurra durante y después influirá más en su evolución.",
      "¿Cuál fue la conclusión general de Brewin et al. (2000) sobre los factores de riesgo?|Todos tenían efectos modestos|El abuso infantil era decisivo|El sexo era el más potente|Ningún factor era decisivo por sí solo, y los que actúan durante y después del trauma pesaban más que los previos.",
      "¿Qué factor previo de tipo biológico sugieren los datos de gemelos?|Un hipocampo de menor volumen|Una amígdala de menor tamaño|Un cortisol basal siempre alto|Gilbertson et al. (2002) apuntaron a un hipocampo menor como posible vulnerabilidad previa al suceso.",
      "¿Qué dato de la historia previa encaja mejor como indicador negativo de recuperación tras un trauma?|Abuso sexual intrafamiliar repetido en la infancia|Un accidente de tráfico leve en la adolescencia|Un nivel de estudios universitario y estable|El abuso en la infancia predice el TEPT de forma consistente. Fue la respuesta del PIR 2026 (pregunta 124)."
    ],
    inc: [
      "Sobre los factores pretraumáticos|Permiten predecir qué hará una persona concreta|El abuso en la infancia aumenta el riesgo posterior|Su efecto interactúa con el grado de exposición|Un factor de riesgo es una asociación estadística en grupos y no sirve para predecir un caso individual."
    ],
    seq: [],
    cls: [
      "Factor previo en Brewin et al. (2000)|Predice de forma consistente: antecedentes psiquiátricos; abuso en la infancia|Predice solo en algunas poblaciones: sexo; edad; etnia"
    ] },
  { t: "Lo que ocurre durante y después: disociación peritraumática y apoyo social",
    tip: "Lo que se vive durante el suceso y lo que se encuentra después predicen mejor el TEPT que lo que la persona trae. En Brewin et al. (2000) el predictor más potente fue la falta de apoyo social (r ≈ 0,40), y en Ozer et al. (2003), la disociación peritraumática (r de 0,35). Son correlaciones modestas, a menudo retrospectivas y sin valor causal demostrado, pero señalan factores modificables, como el apoyo y el estrés añadido.",
    v: [
      "Disociación peritraumática=Irrealidad o desconexión durante el suceso, mayor predictor en Ozer (2003)",
      "Emociones peritraumáticas=Miedo, indefensión u horror extremos durante el suceso",
      "Amenaza vital percibida=Creencia, durante el suceso, de que uno se iba a morir",
      "Gravedad del trauma=Duración, intensidad, lesiones o número de muertos del suceso",
      "Falta de apoyo social=Predictor más potente en Brewin et al. (2000), con r ≈ 0,40",
      "Estrés vital posterior=Problemas económicos, despido, juicios o mudanzas forzadas tras el suceso",
      "Efecto amortiguador=Reducción del impacto de los estresores gracias al apoyo de otros",
      "Efecto directo=Vía por la que el apoyo favorece el bienestar con independencia del estrés"
    ],
    g: [
      "En el metaanálisis de Ozer et al. (2003), la disociación peritraumática alcanzó una correlación de ___.|0,35|0,26|0,40",
      "La gravedad del trauma mostró en Brewin et al. (2000) una correlación aproximada de ___.|0,23|0,32|0,17",
      "En la amenaza vital percibida cuenta la ___ de la persona, no solo el peligro objetivo.|creencia|historia|edad",
      "Las reacciones de culpa, incredulidad o ___ pueden hacer más daño que la falta de apoyo.|rechazo|consuelo|compañía",
      "Si la persona se desconecta durante el suceso, la experiencia se codifica de forma más ___.|fragmentada|elaborada|contextualizada"
    ],
    tf: [
      "La disociación peritraumática fue el predictor más fuerte en el metaanálisis de Brewin et al. (2000).|F|Lo fue en Ozer et al. (2003). En Brewin et al. (2000) el más potente fue la falta de apoyo social.",
      "El apoyo social recibido se asocia a menos TEPT, con una correlación negativa de 0,28 en Ozer et al. (2003).|V",
      "Como muchas medidas son retrospectivas, quien tiene más síntomas puede recordar más disociación o menos apoyo.|V",
      "Las correlaciones de los factores peritraumáticos demuestran que la disociación causa el TEPT.|F|Son correlaciones modestas y a menudo retrospectivas, y una correlación no demuestra causalidad."
    ],
    q: [
      "Tras la DANA, dos vecinos pierden su casa. Uno vive con su familia, que le ayuda con el seguro, y el otro vive solo, espera meses la indemnización y pierde el empleo. ¿Qué explica que el segundo tenga más riesgo?|Falta de apoyo y estrés posterior|Mayor gravedad del suceso vivido|Disociación durante la riada|Vivieron el mismo suceso, pero el segundo acumula dos de los factores postraumáticos de más peso.",
      "Según Ozer et al. (2003), ¿qué factores peritraumáticos correlacionaron en torno a 0,26 con el TEPT?|Emociones intensas y amenaza vital percibida|Disociación y gravedad del trauma|Apoyo social y estrés vital posterior|La disociación alcanzó 0,35. La gravedad (0,23) y el estrés posterior (0,32) proceden de Brewin et al. (2000).",
      "Tras una agresión sexual, ¿qué factor postraumático puede reducir el riesgo de TEPT?|Que la víctima sea creída y acompañada|Que relate el suceso en detalle de inmediato|Que evite hablar de lo ocurrido con nadie|Importa la calidad del apoyo: ser creída y acompañada puede reducir el riesgo, y el rechazo, aumentarlo.",
      "¿Por qué el apoyo social destaca entre los predictores del TEPT?|Porque es sólido y modificable|Porque es el único peritraumático|Porque mide la gravedad objetiva|Es uno de los predictores más sólidos y el más modificable, de modo que se puede intervenir sobre él."
    ],
    inc: [
      "Sobre los predictores peri y postraumáticos|Los factores previos predicen mejor que los posteriores|La amenaza vital percibida correlaciona en torno a 0,26|El estrés vital posterior correlaciona en torno a 0,32|Es al revés: lo que se vive durante el suceso y lo que se encuentra después predice mejor que lo previo."
    ],
    seq: [],
    cls: [
      "Momento del factor de riesgo|Pretraumático: antecedentes psiquiátricos; abuso en la infancia; antecedentes familiares|Peritraumático: disociación; amenaza vital percibida; gravedad del trauma|Postraumático: falta de apoyo social; estrés vital posterior"
    ] },
  { t: "La resiliencia como respuesta más común",
    tip: "La resiliencia, una trayectoria estable de funcionamiento sano tras un suceso potencialmente traumático, es la respuesta más frecuente. El metaanálisis de Galatzer-Levy, Huang y Bonanno (2018) estimó un 65,7 % de resiliencia, un 20,8 % de recuperación, un 10,6 % de cronicidad y un 8,9 % de trayectoria demorada. No es ausencia de malestar ni un rasgo fijo, y no equivale a recuperación.",
    v: [
      "Resiliencia=Trayectoria estable de funcionamiento sano tras un suceso potencialmente traumático",
      "Rasgo fijo=Lo que la resiliencia no es: puede darse ante un suceso y no ante otro",
      "Malestar breve=Insomnio o inquietud unos días, compatible con una respuesta resiliente",
      "Visión clásica=Idea de que lo normal tras un trauma era un malestar prolongado",
      "Fortaleza moral=Lo que la resiliencia no prueba: llamar «débil» a quien enferma es dañino",
      "Seguimiento de riesgo=Vigilancia que justifica la existencia de una trayectoria demorada",
      "Flexibilidad de afrontamiento=Capacidad de usar estrategias distintas según lo que pida cada situación",
      "Optimismo=Factor protector asociado a la resiliencia junto al apoyo y la flexibilidad"
    ],
    g: [
      "La resiliencia se entiende como una trayectoria estable de funcionamiento ___ tras el suceso.|sano|óptimo|excepcional",
      "Entre los factores protectores figuran el apoyo social, la flexibilidad de afrontamiento y el ___.|optimismo|perfeccionismo|neuroticismo",
      "Durante mucho tiempo se consideró que no tener síntomas tras un trauma era raro o ___.|sospechoso|deseable|esperable",
      "Que la mayoría no necesite tratamiento va en contra de intervenir con todos de forma ___.|rutinaria|tardía|grupal",
      "La trayectoria ___ justifica el seguimiento de los grupos de riesgo aunque no tengan síntomas al principio.|demorada|crónica|resiliente"
    ],
    tf: [
      "La resiliencia implica no sentir malestar alguno tras el suceso.|F|Puede haber malestar, insomnio o pensamientos sobre lo ocurrido unos días, sin una alteración prolongada del funcionamiento.",
      "Durante mucho tiempo se supuso que no tener síntomas tras un trauma era lo más habitual.|F|Se suponía lo contrario: que lo normal era un malestar prolongado y que la ausencia de síntomas era rara o sospechosa.",
      "La resiliencia es un rasgo fijo que una persona tiene o no tiene ante cualquier suceso.|F|No es un rasgo fijo: alguien puede mostrar resiliencia ante un suceso y no ante otro.",
      "El apoyo social es a la vez un factor protector y, en su ausencia, el que más riesgo predice.|V"
    ],
    q: [
      "Tras un incendio en su edificio, Rosario duerme mal unas noches y habla mucho de lo ocurrido. A las dos semanas ha vuelto al trabajo y no revive ni evita nada. ¿Qué trayectoria muestra?|Resiliencia|Recuperación|Demorada|Mantiene su funcionamiento sin alteración prolongada. Es la respuesta más habitual y no necesita terapia.",
      "Un hombre tuvo síntomas intensos el primer mes tras un accidente, que remitieron poco a poco a lo largo del año. ¿Qué trayectoria describe?|Recuperación|Resiliencia|Crónica|En la recuperación hay síntomas importantes que remiten de forma gradual. La resiliencia no tiene esa alteración inicial.",
      "Tras un atentado, una bombera alterna según el momento entre hablar de lo ocurrido y distraerse con su rutina. ¿Qué factor protector ilustra?|La flexibilidad de afrontamiento|El efecto directo del apoyo social|La evitación como conducta de seguridad|Usar estrategias distintas según lo que pida cada situación, en lugar de recurrir siempre a la misma, se asocia a la resiliencia.",
      "¿Qué implicación práctica tiene que la resiliencia sea la trayectoria más frecuente?|La mayoría no necesita tratamiento|Debe intervenirse con todos los expuestos|El seguimiento posterior es innecesario|Va contra intervenir con todos de forma rutinaria, aunque la trayectoria demorada justifica el seguimiento."
    ],
    inc: [
      "Sobre la resiliencia tras el trauma|Desarrollar TEPT indica falta de fortaleza moral|Puede coexistir con malestar breve tras el suceso|Se asocia a la flexibilidad de afrontamiento|Considerar «débil» a quien desarrolla TEPT es incorrecto y dañino. La resiliencia no es una prueba de fortaleza moral."
    ],
    seq: [],
    cls: [
      "Trayectoria tras el trauma|Pocos síntomas al inicio: resiliencia; demorada|Muchos síntomas al inicio: recuperación; crónica"
    ] },
  { t: "Crecimiento postraumático: cambio real o ilusión",
    tip: "Tedeschi y Calhoun (1996) llamaron crecimiento postraumático a los cambios positivos que resultan de la lucha con una situación muy adversa, no del suceso en sí. Lo miden con el PTGI, de cinco dominios. El crecimiento no es resiliencia, puede convivir con síntomas de TEPT y no debe imponerse. Se debate si el cambio autoinformado y retrospectivo es real o una ilusión positiva.",
    v: [
      "Crecimiento postraumático=Cambios positivos que resultan de la lucha con un suceso muy adverso",
      "PTGI=Inventario de Tedeschi y Calhoun que evalúa cinco dominios de cambio positivo",
      "Relación con los demás=Dominio de quien dice «ahora sé quién está a mi lado»",
      "Nuevas posibilidades=Dominio de cambios como dedicarse a lo que de verdad importa",
      "Fortaleza personal=Dominio que recoge la idea «si he superado esto, puedo con mucho»",
      "Cambio espiritual=Dominio de preguntas nuevas sobre el sentido de la vida",
      "Apreciación de la vida=Dominio de valorar más las cosas pequeñas de cada día",
      "Ilusión positiva=Crecimiento percibido como forma de afrontar más que como cambio objetivo"
    ],
    g: [
      "Tedeschi y Calhoun propusieron el concepto de crecimiento postraumático en ___.|1996|1992|2018",
      "Según Tedeschi y Calhoun, el crecimiento surge de la ___ con la situación adversa, no del suceso en sí.|lucha|huida|identificación",
      "El PTGI pide a la persona que estime ella misma su cambio de forma ___.|retrospectiva|prospectiva|observacional",
      "Valorar más las cosas pequeñas de cada día corresponde al dominio de apreciación de la ___.|vida|familia|salud",
      "Para saber si el crecimiento es real habría que medir a las personas ___ del suceso.|antes y después|solo después|durante y después"
    ],
    tf: [
      "El crecimiento postraumático y la resiliencia son dos nombres para la misma trayectoria.|F|La persona resiliente mantiene su funcionamiento, y la que crece describe un cambio más allá de su estado previo.",
      "Una persona puede tener síntomas de TEPT y, a la vez, describir cambios positivos.|V",
      "Animar a la víctima a «encontrar el lado bueno» es una meta terapéutica recomendada.|F|No es una obligación ni una meta impuesta: puede hacer sentir que el sufrimiento no es legítimo.",
      "La deseabilidad social es una de las influencias que pueden sesgar el crecimiento autoinformado.|V"
    ],
    q: [
      "Álvaro sobrevivió a un accidente de montaña en el que murió un amigo. Un año después valora más a su familia y ha dejado un trabajo que no le llenaba, pero tiene pesadillas y evita la montaña. ¿Qué actitud clínica es adecuada?|Respetar su sentido y tratar el TEPT|Descartar el TEPT por su crecimiento|Cuestionar que sus cambios sean reales|El crecimiento puede convivir con el malestar: sus cambios pueden ser genuinos y, a la vez, necesitar tratamiento.",
      "¿Cuál es la principal crítica metodológica al PTGI?|Se basa en un autoinforme retrospectivo|Solo evalúa síntomas negativos del trauma|Se aplica únicamente a menores|La persona estima su propio cambio respecto a antes, lo que puede reflejar una ilusión positiva más que un cambio objetivo.",
      "Una superviviente dice: «Si he superado esto, puedo con mucho». ¿Qué dominio del PTGI refleja?|Fortaleza personal|Nuevas posibilidades|Apreciación de la vida|Sentirse más capaz tras haber superado la adversidad corresponde al dominio de fortaleza personal.",
      "¿Cuál es el estado actual del debate sobre el crecimiento postraumático?|La pregunta sigue abierta|Se ha demostrado que es ilusorio|Se ha confirmado como cambio objetivo|Unos lo ven en parte como ilusión positiva y otros defienden cambios reales en valores. Faltan medidas previas al suceso."
    ],
    inc: [
      "Sobre el crecimiento postraumático|Crecimiento y TEPT son polos de una misma dimensión|Puede coexistir con síntomas que requieren tratamiento|El PTGI evalúa cinco dominios de cambio positivo|No son polos de una misma dimensión: alguien puede tener síntomas de TEPT y describir cambios positivos."
    ],
    seq: [],
    cls: [
      "Crecimiento postraumático|Dominios del PTGI: relación con los demás; fortaleza personal; apreciación de la vida|Posibles sesgos: deseabilidad social; deseo de dar sentido; recuerdo impreciso del antes"
    ] }
] },
{ n: 10, t: "DSM-5-TR y CIE-11: dos formas de definir el TEPT", cap: 4, pir: "alta", mods: [
  { t: "Los criterios del DSM-5-TR paso a paso",
    tip: "El DSM-5-TR (APA, 2022) define el TEPT con ocho criterios, de la A a la H. El A exige exposición a muerte, lesión grave o violencia sexual por una de cuatro vías. Los criterios B a E reúnen 20 síntomas en cuatro grupos, con la regla mínima 1 + 1 + 2 + 2. El F exige más de un mes, el G malestar o deterioro, y el H excluye sustancias y otras afecciones. Hay dos especificadores: con síntomas disociativos y con expresión retardada.",
    v: [
      "Criterios del DSM-5-TR=Ocho, de la A a la H, que se recorren en orden",
      "Regla mínima de síntomas=Uno de intrusión, uno de evitación, dos de cognición y ánimo y dos de alerta",
      "Criterio F=Duración de las alteraciones superior a un mes",
      "Criterio G=Malestar clínicamente significativo o deterioro social o laboral",
      "Criterio H=Exclusión de efectos de sustancias o de otra afección médica",
      "Especificador=Precisión añadida al diagnóstico, como los síntomas disociativos",
      "Síntoma ligado al suceso=El que empieza o empeora tras el trauma y se relaciona con él",
      "Criterios B a E=Los 20 síntomas del TEPT, repartidos en cuatro grupos"
    ],
    g: [
      "El DSM-5-TR describe ___ síntomas de TEPT repartidos en cuatro grupos.|20|17|14",
      "El grupo D, alteraciones negativas de cognición y estado de ánimo, incluye ___ síntomas.|7|5|6",
      "El grupo de evitación tiene dos síntomas y exige como mínimo ___.|uno|dos|ninguno",
      "Si el cuadro aparece entre los 3 días y el mes tras el suceso, procede un trastorno de estrés ___.|agudo|postraumático|adaptativo",
      "El criterio G exige malestar clínicamente significativo o ___ social, laboral o de otras áreas.|deterioro|abandono|retraimiento"
    ],
    tf: [
      "Unas pesadillas sobre exámenes cuentan como síntoma de intrusión en alguien que sufrió un incendio.|F|Los síntomas deben estar ligados al suceso y haber empezado o empeorado después de él.",
      "El criterio G exige a la vez malestar clínicamente significativo y deterioro laboral.|F|Basta con uno de los dos: malestar clínicamente significativo o deterioro social, laboral o de otras áreas.",
      "Todos los síntomas del TEPT deben haber empezado o empeorado después del suceso.|V",
      "El grupo de alerta y reactividad incluye la conducta temeraria y los problemas de concentración.|V"
    ],
    q: [
      "Rosa sufrió un atraco a punta de navaja hace dos meses. Tiene recuerdos intrusivos, cambió de turno para no estar sola de noche, se culpa, apenas disfruta, se sobresalta, duerme mal y ha pedido varias bajas. Sin sustancias ni otra enfermedad, ¿qué diagnóstico procede?|TEPT|Trastorno de estrés agudo|Trastorno de adaptación|Cumple el criterio A y la regla 1 + 1 + 2 + 2, dura más de un mes y causa deterioro: TEPT según el DSM-5-TR.",
      "¿Qué combinación mínima exige el DSM-5-TR en intrusión, evitación, cognición y ánimo, y alerta?|1 + 1 + 2 + 2|1 + 2 + 2 + 1|2 + 1 + 1 + 2|Al menos un síntoma de intrusión, uno de evitación, dos de cognición y ánimo y dos de alerta.",
      "Un paciente cumple los criterios de TEPT y además vive el entorno como irreal de forma persistente. ¿Qué especificador se añade?|Con síntomas disociativos|Con expresión retardada|De curso crónico|La desrealización o la despersonalización persistentes o recurrentes definen el especificador con síntomas disociativos.",
      "¿Qué descarta el criterio H del DSM-5-TR?|Efectos de sustancias u otra afección|Síntomas iniciados antes del suceso|Malestar sin deterioro funcional|El H excluye que el cuadro se deba a sustancias, como alcohol o medicación, o a otra afección médica."
    ],
    inc: [
      "Sobre los criterios del DSM-5-TR|El TEPT exige una duración mínima de tres meses|El criterio G exige malestar o deterioro significativo|El criterio A admite cuatro vías de exposición|El criterio F exige que las alteraciones duren más de un mes, no tres meses."
    ],
    seq: [
      "Criterios del TEPT en el DSM-5-TR|Exposición (A)>Intrusión (B)>Evitación (C)>Cognición y ánimo (D)>Alerta (E)>Duración (F)>Importancia clínica (G)>Exclusión (H)"
    ],
    cls: [
      "Grupo de síntomas del DSM-5-TR|Intrusión: pesadillas; flashbacks; reacción física ante señales|Cognición y ánimo: amnesia parcial; culpa distorsionada; desapego|Alerta: hipervigilancia; sobresalto; conducta temeraria"
    ] },
  { t: "El modelo reducido de la CIE-11",
    tip: "La CIE-11 (OMS, 2019, en vigor desde 2022) sitúa el TEPT entre los trastornos específicamente asociados con el estrés y lo define con seis síntomas nucleares en tres grupos: reexperimentación en el presente, evitación y sensación persistente de amenaza actual. Exige al menos varias semanas y deterioro. Deja fuera los síntomas compartidos con depresión y ansiedad, no tiene grupo D ni subtipo disociativo, pero añade el TEPT complejo.",
    v: [
      "Reexperimentación en el presente=Revivir el suceso como si ocurriera ahora, con emociones y sensaciones intensas",
      "Sensación de amenaza actual=Hipervigilancia o sobresalto exagerado, tercer grupo de la CIE-11",
      "Modelo minimalista=Seis síntomas nucleares que dejan fuera los compartidos con otros trastornos",
      "Capítulo de la CIE-11=Trastornos específicamente asociados con el estrés",
      "Varias semanas=Duración mínima del TEPT en la CIE-11, menos precisa que la del DSM",
      "Duelo prolongado (CIE-11)=Exige 6 meses tras la muerte, frente a 12 del DSM-5-TR en adultos",
      "Estudio alemán de 2025=Halló un 4,7 % de probable TEPT tanto con el DSM-5 como con la CIE-11",
      "Criterios para menores=El DSM-5-TR los tiene para niños de 6 años o menos, y la CIE-11 no"
    ],
    g: [
      "La CIE-11 define el TEPT con ___ síntomas nucleares.|seis|veinte|nueve",
      "La CIE-11 define el suceso como uno o varios acontecimientos extremadamente amenazantes u ___.|horribles|inesperados|repetidos",
      "La CIE-11 no tiene un equivalente del grupo ___ del DSM-5-TR.|D|B|C",
      "En la CIE-11 no basta con recordar el suceso: la persona lo ___ como si ocurriera ahora.|revive|rumia|evita",
      "En la CIE-11, la sensación de amenaza actual se manifiesta como hipervigilancia o ___ exagerado.|sobresalto|insomnio|enfado"
    ],
    tf: [
      "La CIE-11 incluye un subtipo disociativo del TEPT, igual que el DSM-5-TR.|F|El DSM-5-TR recoge la disociación como especificador. La CIE-11 no tiene subtipo disociativo.",
      "La CIE-11 deja fuera el insomnio y la irritabilidad porque aparecen también en la depresión y la ansiedad.|V",
      "Que la prevalencia coincida con ambos sistemas implica que identifican a las mismas personas.|F|Con dos definiciones distintas, una parte de los casos cumple solo una de ellas.",
      "La definición del suceso en la CIE-11 es más general que el criterio A del DSM-5-TR.|V"
    ],
    q: [
      "Tras un atraco, Marisa piensa mucho en lo ocurrido, evita la gasolinera de noche y se sobresalta, pero nunca siente que el atraco esté pasando de nuevo. ¿Cumple el TEPT de la CIE-11?|No, le falta la reexperimentación en el presente|Sí, porque cumple evitación y amenaza actual|Sí, porque darle vueltas cuenta como intrusión|Pensar mucho en el suceso no basta: la CIE-11 exige revivirlo como si estuviera ocurriendo ahora.",
      "¿Qué grupos de síntomas forman el TEPT de la CIE-11?|Reexperimentación, evitación y amenaza actual|Intrusión, evitación, ánimo y alerta|Reexperimentación, embotamiento e hiperactivación|Tres grupos con dos síntomas cada uno. Los cuatro grupos son del DSM-5-TR, y el embotamiento era del DSM-IV.",
      "¿Qué argumento principal sostiene el modelo reducido de la CIE-11?|Quedarse con lo específico del TEPT|Facilitar el cribado en atención primaria|Unificarlo con el trastorno de adaptación|Si los síntomas compartidos con depresión y ansiedad pesan mucho, el TEPT se confunde con ellas.",
      "¿Qué duración exige la CIE-11 para el TEPT?|Al menos varias semanas|Más de un mes exacto|Al menos seis meses|«Al menos varias semanas» es menos preciso que el «más de un mes» del DSM-5-TR y deja margen al juicio clínico."
    ],
    inc: [
      "Sobre la CIE-11 frente al DSM-5-TR|Solo la CIE-11 fija criterios por edad|Solo la CIE-11 incluye el TEPT complejo|Ambas incluyen el trastorno de duelo prolongado|Los criterios para niños de 6 años o menos son del DSM-5-TR. La CIE-11 no fija criterios por edad."
    ],
    seq: [],
    cls: [
      "Clasificación|DSM-5-TR: 20 síntomas; cuatro grupos; más de un mes; especificador disociativo|CIE-11: seis síntomas; tres grupos; al menos varias semanas; TEPT complejo"
    ] },
  { t: "Qué cambió respecto al DSM-IV",
    tip: "El DSM-IV (1994) incluía el TEPT entre los trastornos de ansiedad. El DSM-5 (2013), y con él el DSM-5-TR, lo llevó a los trastornos relacionados con traumas y factores de estrés, eliminó el criterio A2, pasó de 3 a 4 grupos y de 17 a 20 síntomas y cambió los especificadores. Kilpatrick et al. (2013) hallaron que el 88 % de quienes cumplían el DSM-5 cumplían también el DSM-IV.",
    v: [
      "Criterio A2=Requisito del DSM-IV de miedo, indefensión u horror, eliminado en el DSM-5",
      "Criterio A1=Exposición al suceso, precisada en el DSM-5 con la violencia sexual explícita",
      "Evitación y embotamiento=Grupo del DSM-IV que el DSM-5 dividió en los grupos C y D",
      "Culpa distorsionada=Síntoma añadido en el DSM-5, dirigido hacia uno mismo o hacia otros",
      "Conducta temeraria o autodestructiva=Síntoma de alerta añadido en el DSM-5",
      "Estado emocional negativo persistente=Síntoma añadido en el DSM-5 al grupo de cognición y ánimo",
      "Kilpatrick et al. (2013)=Muestra nacional de EE. UU. con un 88 % de coincidencia entre DSM-5 y DSM-IV",
      "Inicio demorado=Especificador del DSM-IV renombrado en el DSM-5 como expresión retardada"
    ],
    g: [
      "El DSM-IV describía ___ síntomas de TEPT en tres grupos.|17|20|14",
      "En el DSM-IV, el TEPT estaba entre los trastornos de ___.|ansiedad|adaptación|personalidad",
      "Kilpatrick et al. (2013) aplicaron ambos sistemas a una muestra de ___ personas.|2.953|1.589|2.590",
      "El DSM-5 suprimió los especificadores de agudo y ___.|crónico|disociativo|retardado",
      "El especificador de inicio demorado del DSM-IV pasó a llamarse expresión ___.|retardada|disociativa|crónica"
    ],
    tf: [
      "El DSM-5 mantuvo el criterio A2, aunque lo hizo más flexible.|F|Lo suprimió: muchos militares, policías o personas que se quedan «en blanco» no describen esas emociones y desarrollan el trastorno.",
      "La salida del TEPT de los trastornos de ansiedad reconoce que el miedo no es su única emoción.|V",
      "Según Kilpatrick et al. (2013), todos los casos DSM-IV seguían cumpliendo los criterios del DSM-5.|F|La continuidad es alta, no total: el cambio del criterio A y la exigencia de evitación dejan fuera a algunas personas.",
      "El DSM-5-TR mantiene los cambios que el DSM-5 introdujo en el TEPT respecto al DSM-IV.|V"
    ],
    q: [
      "Un estudio antiguo agrupa síntomas en «evitación y embotamiento», como el DSM-IV. ¿En qué grupos del DSM-5 se repartirían?|Evitación (C) y cognición y ánimo (D)|Intrusión (B) y evitación (C)|Cognición y ánimo (D) y alerta (E)|El DSM-5 dividió el antiguo grupo en la evitación activa (C) y las alteraciones negativas de cognición y ánimo (D).",
      "Un estudio antiguo solo diagnostica TEPT si hubo miedo intenso, indefensión u horror durante el suceso. ¿Qué criterio aplica?|El A2 del DSM-IV|El A1 del DSM-5|El A del DSM-5-TR|El A2 del DSM-IV exigía esa respuesta emocional. El DSM-5 lo eliminó y solo exige la exposición.",
      "¿Qué precisó el DSM-5 al reformular el criterio A1?|Que la violencia sexual figure de forma explícita|Que la exposición por medios cuente siempre|Que se exija miedo intenso durante el suceso|Nombró la violencia sexual, limitó la muerte de un allegado a la violenta o accidental y la exposición por medios a la laboral.",
      "¿Qué cambio en los especificadores introdujo el DSM-5?|Añadir el subtipo disociativo|Añadir el especificador crónico|Suprimir el inicio retardado|Desaparecieron agudo y crónico, se añadió el disociativo y el inicio demorado pasó a llamarse expresión retardada."
    ],
    inc: [
      "Sobre los síntomas añadidos en el DSM-5|Se añadió la hipervigilancia ante peligros|Se añadió la culpa distorsionada|Se añadió la conducta temeraria|Los tres nuevos fueron la culpa distorsionada, el estado emocional negativo persistente y la conducta temeraria. La hipervigilancia ya existía."
    ],
    seq: [],
    cls: [
      "Sistema|DSM-IV: trastornos de ansiedad; criterio A2; 17 síntomas; especificador crónico|DSM-5: capítulo de traumas y estrés; 20 síntomas; subtipo disociativo; expresión retardada"
    ] },
  { t: "Heterogeneidad, estructura factorial y críticas",
    tip: "Galatzer-Levy y Bryant (2013) calcularon 636.120 combinaciones de síntomas que cumplen el DSM-5, de modo que dos pacientes pueden compartir diagnóstico con pocos síntomas en común. Los análisis factoriales a menudo prefieren modelos de seis o siete factores a los cuatro grupos. El solapamiento con depresión y ansiedad inspiró el modelo de la CIE-11, que a su vez identifica a personas distintas. Y se debate la amplitud del criterio A («criterion creep»).",
    v: [
      "Heterogeneidad=Personas muy distintas pueden recibir la misma etiqueta diagnóstica",
      "Galatzer-Levy y Bryant (2013)=Calcularon 636.120 combinaciones posibles de síntomas del DSM-5",
      "Estructura factorial=Organización de los síntomas que revelan los análisis factoriales",
      "Factor de anhedonia=Pérdida de interés y de emociones positivas, separada en algunos modelos",
      "Conducta externalizante=Factor que agrupa la irritabilidad y la conducta temeraria",
      "Soberón et al. (2016)=Estudiaron la estructura factorial del TEPT en víctimas españolas",
      "Criterion creep=Tendencia a ampliar lo que se considera suceso traumático",
      "Solapamiento sintomático=Síntomas de D y E que también son criterios de depresión o de TAG"
    ],
    g: [
      "Galatzer-Levy y Bryant (2013) calcularon ___ combinaciones posibles de síntomas.|636.120|63.612|6.120",
      "Varios análisis factoriales encuentran mejor ajuste en modelos de seis o ___ factores.|siete|cinco|tres",
      "Si el criterio A es demasiado amplio, el diagnóstico pierde ___.|especificidad|sensibilidad|fiabilidad",
      "Si el criterio A es demasiado ___, deja sin diagnóstico a personas con síntomas idénticos.|estrecho|amplio|preciso",
      "La heterogeneidad dificulta encontrar ___ biológicos o predictores claros.|marcadores|tratamientos|síntomas"
    ],
    tf: [
      "Los análisis factoriales confirmatorios respaldan siempre los cuatro grupos del DSM-5 como la mejor solución.|F|No siempre: varios trabajos ajustan mejor con seis o siete factores, como anhedonia y conducta externalizante.",
      "El modelo reducido de la CIE-11 deja fuera síntomas, como la culpa, que muchos pacientes viven como lo más incapacitante.|V",
      "Las críticas de heterogeneidad y estructura factorial niegan la existencia del TEPT.|F|No la niegan: señalan que su frontera es en parte convencional y que conviene evaluar los síntomas concretos.",
      "El solapamiento de síntomas con la depresión infla la comorbilidad del TEPT.|V"
    ],
    q: [
      "Javier y Marta sobrevivieron al mismo accidente y ambos cumplen criterios de TEPT, pero apenas comparten síntomas. ¿Qué crítica ilustra?|La heterogeneidad del diagnóstico|La amplitud del criterio A|El solapamiento con la depresión|Con 636.120 combinaciones posibles, dos personas pueden tener el mismo diagnóstico y muy pocos síntomas en común.",
      "Una persona ve una y otra vez en el móvil imágenes de un atentado y tiene síntomas intensos, pero no cumple el criterio A. ¿Qué debate ilustra?|El del criterion creep|El de la heterogeneidad|El de la estructura factorial|El debate es hasta dónde debe llegar el criterio A: demasiado amplio resta especificidad, y demasiado estrecho deja fuera casos.",
      "¿Por qué el debate factorial no es solo técnico?|Pone en entredicho la regla de mínimos por grupo|Obliga a añadir síntomas al criterio A|Elimina la necesidad del criterio de duración|Si los grupos no reflejan la estructura real del trastorno, exigir un mínimo por grupo queda en entredicho.",
      "¿Qué crítica se dirige al modelo reducido de la CIE-11?|Deja fuera la culpa y el embotamiento|Incluye demasiados síntomas inespecíficos|Exige una duración demasiado precisa|Deja fuera síntomas que muchos pacientes viven como los más incapacitantes, y además identifica a personas distintas."
    ],
    inc: [
      "Sobre las críticas al diagnóstico|Los cuatro grupos tienen apoyo factorial unánime|El criterio A amplio resta especificidad al diagnóstico|La anhedonia aparece como factor en algunos modelos|Los análisis factoriales no siempre respaldan los cuatro grupos, y varios prefieren seis o siete factores."
    ],
    seq: [],
    cls: [
      "Crítica al diagnóstico|Heterogeneidad: 636.120 combinaciones; Galatzer-Levy y Bryant|Estructura factorial: seis o siete factores; anhedonia; Soberón et al.|Amplitud del criterio A: criterion creep; exposición por medios"
    ] }
] },
{ n: 11, t: "TEPT complejo y poblaciones especialmente expuestas", cap: 4, pir: "alta", mods: [
  { t: "Del trauma prolongado al TEPT complejo de la CIE-11",
    tip: "Herman (1992) propuso el TEPT complejo para supervivientes de trauma prolongado e interpersonal. El DSM-IV no lo incorporó como diagnóstico, y la CIE-11 es la primera clasificación que lo reconoce. Exige todos los requisitos del TEPT más alteraciones graves y persistentes de la autoorganización. Suele seguir a traumas prolongados de los que es difícil escapar, pero se diagnostica por los síntomas, no por la historia.",
    v: [
      "Situación traumática prolongada=Abuso repetido, violencia de pareja, tortura, cautiverio o trata",
      "Estatus en debate=Duda sobre si es una entidad distinta o una forma más grave del TEPT",
      "Herman (1992)=Propuso un nuevo diagnóstico para el trauma prolongado e interpersonal",
      "Primera clasificación=Papel de la CIE-11, la primera que lo reconoce como trastorno",
      "Supervivientes de trauma interpersonal=Población en la que Herman observó cambios más profundos",
      "ESTSS (2023)=Fuente de una prevalencia del 0,5 al 14 %, con un valor típico del 3 %",
      "Diagnósticos excluyentes=En la CIE-11 se diagnostica TEPT o su forma compleja, nunca ambos",
      "Rasgos asociados=Forma en que el DSM-IV recogió la propuesta de Herman, sin diagnóstico propio"
    ],
    g: [
      "El TEPT complejo fue propuesto por ___ en 1992.|Herman|Terr|Cloitre",
      "El ITQ incluye 6 ítems de TEPT y 6 de alteraciones de la ___.|autoorganización|regulación emocional|identidad personal",
      "En la mayoría de los estudios poblacionales, el TEPT complejo ronda el ___.|3 %|14 %|0,5 %",
      "El suceso típico del TEPT complejo es prolongado o repetido y del que es difícil o imposible ___.|escapar|recordar|hablar",
      "El DSM-5-TR recoge varios síntomas del TEPT complejo dentro del grupo ___ del TEPT.|D|B|E"
    ],
    tf: [
      "La prevalencia de probable TEPT complejo es parecida en todas las muestras estudiadas.|F|Varía mucho, del 0,5 % al 14 %, con cifras más altas en muestras clínicas y con trauma prolongado (ESTSS, 2023).",
      "La CIE-11 no exige un tipo concreto de trauma para diagnosticar el TEPT complejo.|V",
      "En la CIE-11 no puede diagnosticarse a la vez TEPT y TEPT complejo.|V",
      "Herman describió el TEPT complejo sobre todo en supervivientes de accidentes únicos.|F|Lo describió en supervivientes de trauma prolongado e interpersonal, con cambios en emociones, autoimagen y relaciones."
    ],
    q: [
      "Sara sufrió malos tratos de su padrastro durante años. Tiene pesadillas, evita discusiones y se sobresalta, pero lo que más le pesa es estallar en llanto sin motivo, sentirse «defectuosa» y alejarse de quien se le acerca. ¿Qué diagnóstico recibiría con la CIE-11?|TEPT complejo|TEPT con subtipo disociativo|Trastorno límite de la personalidad|Cumple el TEPT y añade desregulación afectiva, autoconcepto negativo y dificultades en las relaciones.",
      "Con el DSM-5-TR, un cuadro como el de Sara se diagnosticaría como…|TEPT, quizá con otros diagnósticos|TEPT complejo, con especificador|trastorno de estrés agudo crónico|El DSM-5-TR no incluye el TEPT complejo: sus síntomas propios se recogen en parte en el grupo D.",
      "¿Qué debate sigue abierto sobre el TEPT complejo?|Si es una entidad distinta o un TEPT grave|Si requiere un trauma infantil documentado|Si debe incluir ya el criterio A2 del DSM-IV|Su estatus sigue en debate, y el DSM-5-TR, de momento, ha optado por no incluirlo.",
      "¿Qué dos partes tiene la definición de TEPT complejo de la CIE-11?|TEPT y alteraciones de la autoorganización|Trauma tipo II y síntomas de personalidad límite|Síntomas disociativos y trauma infantil repetido|Primero se cumplen todos los requisitos del TEPT, y además hay alteraciones graves y persistentes de la autoorganización."
    ],
    inc: [
      "Sobre el TEPT complejo|Lo incorporó como diagnóstico propio el DSM-IV|Herman lo propuso para trauma prolongado|Su prevalencia varía mucho según la muestra|El DSM-IV lo discutió, pero lo recogió como rasgos asociados al TEPT. La CIE-11 es la primera en reconocerlo."
    ],
    seq: [
      "Del concepto al diagnóstico de TEPT complejo|Terr distingue los traumas tipo I y II (1991)>Herman propone el TEPT complejo (1992)>El DSM-IV lo recoge como rasgos asociados (1994)>La CIE-11 lo reconoce como trastorno (2019)"
    ],
    cls: [
      "Componente del TEPT complejo|Síntomas del TEPT: reexperimentación; evitación; amenaza actual|Autoorganización: desregulación afectiva; autoconcepto negativo; dificultades en las relaciones"
    ] },
  { t: "Alteraciones de la autoorganización y frontera con el trastorno límite",
    tip: "Las alteraciones de la autoorganización (DSO) distinguen el TEPT complejo del TEPT: desregulación afectiva, autoconcepto negativo y dificultades en las relaciones. El TEPT complejo contiene al TEPT y no puede diagnosticarse sin sus síntomas nucleares. Frente al TLP, la imagen de sí es negativa y estable, no inestable, y ante la cercanía la persona se aleja en lugar de aferrarse por miedo al abandono.",
    v: [
      "Desregulación afectiva=Emociones intensas y difíciles de calmar, o embotamiento y disociación ante el estrés",
      "Autoconcepto negativo=Creencia estable de no valer, con vergüenza, culpa o sensación de fracaso",
      "Dificultades en las relaciones=Problemas para sentirse cerca de otros y tendencia a evitar la intimidad",
      "DSO=Siglas inglesas de las alteraciones de la autoorganización",
      "Hipoactivación=Polo de la desregulación con embotamiento y episodios disociativos",
      "Identidad inestable=Imagen de sí que cambia de forma marcada, propia del TLP",
      "Miedo al abandono=Rasgo relacional del TLP, ausente entre las alteraciones del TEPT complejo",
      "Relaciones intensas e inestables=Patrón relacional típico del trastorno límite"
    ],
    g: [
      "Ante la cercanía, quien tiene TEPT complejo tiende a ___.|alejarse|aferrarse|idealizar",
      "En el TEPT complejo, la imagen de sí mismo es negativa y ___.|estable|inestable|grandiosa",
      "Las autolesiones pueden aparecer en el TEPT complejo, pero no son ___.|centrales|reales|peligrosas",
      "En el TLP, la relación con el trauma es frecuente, pero no ___.|exigida|habitual|posible",
      "La desregulación afectiva puede presentarse como hiperactivación o como ___.|hipoactivación|hipervigilancia|hiperactividad"
    ],
    tf: [
      "Con problemas graves de regulación y relación, puede diagnosticarse TEPT complejo aunque falte la reexperimentación.|F|El TEPT complejo contiene al TEPT: sin reexperimentación, evitación y amenaza actual no puede diagnosticarse.",
      "Los síntomas nucleares del TEPT son necesarios en el TEPT complejo, pero no en el TLP.|V",
      "El miedo intenso al abandono es una de las tres alteraciones de la autoorganización.|F|Es característico del TLP. Las DSO son desregulación afectiva, autoconcepto negativo y dificultades relacionales.",
      "El TEPT complejo y el TLP pueden coexistir en la misma persona.|V"
    ],
    q: [
      "Irene cambia de opinión sobre sí misma varias veces al día, se ha cortado tras discusiones y envía decenas de mensajes cuando teme que la dejen. No tiene recuerdos intrusivos del abuso que sufrió. ¿Con qué encaja mejor?|Trastorno límite de la personalidad|TEPT complejo de la CIE-11|TEPT con especificador disociativo|Identidad inestable, autolesiones y miedo al abandono, sin síntomas nucleares de TEPT, orientan al TLP.",
      "Elena se siente «sucia» y sin valor desde hace años, vive sola por decisión propia, evita las reuniones familiares y tiene flashbacks del abuso infantil. ¿Con qué encaja su perfil?|TEPT complejo|Trastorno límite|Trastorno de adaptación|Autoconcepto negativo estable, evitación de la intimidad y síntomas nucleares de TEPT encajan con el TEPT complejo.",
      "¿Qué pregunta de entrevista ayuda más a separar TEPT complejo y TLP?|Qué hace ante la cercanía|Cuántas parejas ha tenido|Si recuerda bien su infancia|Quien tiene TEPT complejo tiende a alejarse y protegerse, y quien tiene un TLP, a aferrarse y temer que el otro se vaya.",
      "¿Qué implica para el tratamiento distinguir bien TEPT complejo y TLP?|Terapias centradas en el trauma o específicas del TLP|Estabilización larga obligatoria o exposición directa|Fármacos en uno y psicoterapia en el otro|El TEPT complejo se aborda con terapias centradas en el trauma, a veces adaptadas, y el TLP, con tratamientos específicos."
    ],
    inc: [
      "Sobre las alteraciones de la autoorganización|Incluyen las relaciones intensas con miedo al abandono|Incluyen creencias de ser alguien derrotado o sin valor|Pueden manifestarse como embotamiento ante el estrés|Las relaciones intensas con miedo al abandono son propias del TLP. En el TEPT complejo predomina la evitación de la intimidad."
    ],
    seq: [],
    cls: [
      "Rasgo|TEPT complejo: autoconcepto negativo estable; evitación de la intimidad; síntomas nucleares de TEPT|Trastorno límite: identidad inestable; miedo al abandono; autolesiones características"
    ] },
  { t: "Militares, violencia sexual y violencia de género",
    tip: "En militares, la lesión cerebral leve por explosiones se solapa con el TEPT, y el trastorno es más persistente: tras TPC o exposición prolongada, entre el 60 % y el 72 % conservaba el diagnóstico (Steenkamp et al., 2015). La agresión sexual es el suceso de mayor riesgo condicional en España (≈16,5 %, Olaya et al., 2015). En la violencia de género la amenaza puede seguir presente, y hay que valorar la seguridad antes de interpretar la hipervigilancia.",
    v: [
      "Pregunta directa=Forma respetuosa de explorar una violencia sexual que la víctima no relata",
      "Steenkamp et al. (2015)=Revisión de ensayos con veteranos tratados con TPC o exposición prolongada",
      "Olaya et al. (2015)=Análisis de ESEMeD que situó la agresión sexual en un riesgo de ≈16,5 %",
      "EGS-R=Escala de Echeburúa et al. (2016), validada con víctimas de agresión sexual o violencia familiar",
      "Lesión cerebral traumática leve=Daño frecuente por explosiones, con síntomas que se solapan con el TEPT",
      "Seguridad actual=Lo que el clínico debe valorar antes de interpretar la hipervigilancia",
      "Violencia de género=Violencia en la pareja, a menudo repetida y prolongada, con rasgos de trauma tipo II",
      "Exposición en combate=Amenaza vital, muerte de compañeros, daño causado y escenas aversivas repetidas"
    ],
    g: [
      "En la revisión de Steenkamp et al. (2015), entre el 60 % y el ___ de los veteranos conservaba el diagnóstico.|72 %|50 %|88 %",
      "En militares, la lesión cerebral traumática leve se debe con frecuencia a ___.|explosiones|caídas|infecciones",
      "Steenkamp et al. (2015) revisaron ensayos de TPC y de exposición ___ en veteranos.|prolongada|narrativa|interoceptiva",
      "Si el agresor sigue cerca, la hipervigilancia puede ser una respuesta ___ a un peligro real.|ajustada|desproporcionada|disociativa",
      "Muchas víctimas de violencia sexual no relatan la agresión si no se les pregunta de forma ___ y respetuosa.|directa|indirecta|repetida"
    ],
    tf: [
      "Tras TPC o exposición prolongada, casi ningún veterano conservaba el diagnóstico de TEPT.|F|Hubo mejoría clínica, pero aproximadamente dos tercios (60–72 %) conservaba el diagnóstico.",
      "La culpa, el aislamiento y la dependencia económica de la víctima de violencia de género pueden confundirse con síntomas depresivos.|V",
      "La violencia de género suele reunir las condiciones de un trauma tipo I.|F|Suele ser repetida, prolongada, de alguien cercano y difícil de escapar: reúne condiciones del tipo II y del TEPT complejo.",
      "La vergüenza y la culpa que acompañan a la violencia sexual dificultan pedir ayuda.|V"
    ],
    q: [
      "Carmen acude al centro de salud por insomnio y cefaleas. Al preguntarle por su casa cuenta que su marido la insulta y la empuja desde hace años. Tiene pesadillas y vive en alerta. ¿Qué debe valorarse, además de los síntomas?|Su seguridad actual|Su consumo de cafeína|Su historia académica|Si la amenaza sigue presente, la alerta puede ser ajustada. Hay que valorar la seguridad y los síntomas de TEPT y TEPT complejo.",
      "¿Qué dos aspectos complican el diagnóstico de TEPT en militares?|Lesión cerebral leve y mayor persistencia|Ausencia de criterio A y baja prevalencia|Disociación obligatoria y curso breve|Las explosiones causan lesiones con síntomas solapados, y el TEPT tiende a ser más persistente en este grupo.",
      "Una paciente consulta por depresión, consumo de alcohol y problemas sexuales sin mencionar ningún trauma. ¿Qué conviene hacer?|Preguntar de forma directa y respetuosa|Esperar a que lo cuente por sí misma|Descartar un TEPT por falta de relato|Muchas víctimas de violencia sexual no relatan la agresión si no se les pregunta, y el clínico ve solo sus consecuencias.",
      "¿Por qué la violencia sexual tiene tanto peso en el TEPT?|Es interpersonal, intencionada y corporal|Es el suceso más frecuente en la población|Suele ocurrir en contextos de catástrofe|Es violencia interpersonal e intencionada, ataca la integridad corporal y se acompaña de vergüenza y culpa."
    ],
    inc: [
      "Sobre los grupos especialmente expuestos|La violencia sexual tiene un riesgo condicional bajo|El combate combina varias fuentes distintas de trauma|La EGS-R se validó con víctimas españolas de violencia|La agresión sexual fue el suceso de mayor riesgo condicional en España, alrededor del 16,5 % frente al 3,3 % medio."
    ],
    seq: [],
    cls: [
      "Grupo|Militares: lesión cerebral leve por explosiones; TEPT más persistente|Violencia de género: amenaza que puede persistir; dependencia económica; aislamiento social"
    ] },
  { t: "Refugiados, catástrofes, terrorismo y profesionales sanitarios",
    tip: "En refugiados y supervivientes de guerra, Hoppen et al. (2021) estimaron un 26,51 % de TEPT y un 23,31 % de depresión. Tras la DANA, el probable TEPT creció con la exposición (del 9 % al 26 %), aunque con cribados. Tras el 11-M, en la población general, el TEPT atribuible fue del 2,3 % y la depresión, del 8,0 %. Los sanitarios cumplen el criterio A por exposición laboral repetida, pero los datos de la pandemia son muy heterogéneos.",
    v: [
      "Hoppen et al. (2021)=Metaanálisis con 26,51 % de TEPT y 23,31 % de depresión en refugiados",
      "Hoppen y Morina (2019)=Estimaron 354 millones de supervivientes de guerra con TEPT o depresión",
      "NET=Terapia de exposición narrativa, pensada para traumas múltiples",
      "Estrés de acogida=Incertidumbre legal, falta de trabajo y discriminación en el país receptor",
      "Gradiente de exposición=A más pérdida en una catástrofe, más riesgo de síntomas",
      "Muestras de conveniencia=Limitación de los estudios en línea con sanitarios durante la pandemia",
      "Medida de la exposición=Factor que, según Vázquez et al., cambia mucho las cifras tras el 11-M",
      "Cuestionario de cribado=Identifica casos probables, no diagnósticos confirmados por entrevista"
    ],
    g: [
      "En refugiados, Hoppen et al. (2021) estimaron una depresión mayor del ___.|23,31 %|26,51 %|15,3 %",
      "En el país de acogida, los refugiados afrontan incertidumbre legal, falta de trabajo y ___.|discriminación|hiperactivación|disociación",
      "Para personas con traumas múltiples se desarrolló la terapia de exposición ___.|narrativa|prolongada|escrita",
      "Vázquez et al. advirtieron de cuánto influye en las cifras cómo se define y se mide la ___.|exposición|depresión|resiliencia",
      "Los estudios de sanitarios en la pandemia usaron sobre todo cuestionarios en línea con muestras de ___.|conveniencia|probabilidad|referencia"
    ],
    tf: [
      "Hoppen y Morina (2019) estimaron unos 35 millones de supervivientes de guerra con TEPT o depresión.|F|Estimaron unos 354 millones de adultos supervivientes de guerra con TEPT, depresión mayor o ambos.",
      "Las cifras de SEDANA-SM proceden de cuestionarios de cribado y señalan casos probables.|V",
      "Seguir con angustia las noticias de la pandemia cumple el criterio A por exposición repetida.|F|La exposición por medios no cumple el criterio A salvo que sea por trabajo, aunque cause malestar.",
      "Las tasas de síntomas postraumáticos en sanitarios durante la COVID-19 fueron muy heterogéneas.|V"
    ],
    q: [
      "Pablo, enfermero de UCI en la pandemia, vio morir a muchos pacientes. Meses después tiene imágenes intrusivas, evita el hospital en sus días libres y se siente desconectado. ¿Por qué vía cumple el criterio A?|Exposición laboral repetida a lo aversivo|Presencia directa de un suceso único|Conocimiento de lo ocurrido a un allegado|Es la vía de exposición repetida o extrema a detalles aversivos por motivos laborales, propia de sanitarios y rescatadores.",
      "¿Qué prevalencia puntual de TEPT estimaron Hoppen et al. (2021) en refugiados y supervivientes de guerra?|26,51 %|15,3 %|23,31 %|El 23,31 % corresponde a la depresión mayor, y el 15,3 %, a la estimación de la OMS en expuestos a conflictos.",
      "¿Qué lección diagnóstica deja el estudio SEDANA-SM tras la DANA?|A más pérdida, más riesgo|Casi todos los afectados tienen TEPT|La exposición no influye en los síntomas|Del 9 % con afectación moderada al 26 % con afectación máxima: el gradiente de exposición es la lección clave.",
      "¿Qué exige la evaluación del TEPT en refugiados?|Intérpretes e instrumentos adaptados|Aplicar solo los criterios del DSM-IV|Evitar preguntar por el país de origen|Hacen falta intérpretes cuando procede, instrumentos adaptados y atención a cómo cada cultura expresa el malestar."
    ],
    inc: [
      "Sobre el TEPT en refugiados y supervivientes de guerra|Su prevalencia es parecida a la de la población general|Suelen acumular traumas antes, durante y tras la huida|Su evaluación exige intérpretes e instrumentos adaptados|Hoppen et al. (2021) estimaron un 26,51 % de TEPT, muy por encima de la población general."
    ],
    seq: [],
    cls: [
      "Población estudiada|Refugiados: Hoppen et al. (2021); 26,51 % de TEPT|Catástrofes: SEDANA-SM; 15,7 % de probable TEPT|Terrorismo: Miguel-Tobal et al. (2006); 2,3 % de TEPT atribuible"
    ] }
] },
{ n: 12, t: "Fronteras diagnósticas y trastornos asociados", cap: 4, pir: "alta", mods: [
  { t: "TEPT frente a otros cuadros ligados al estrés",
    tip: "El diagnóstico diferencial empieza por tres preguntas: qué suceso hubo, cuánto tiempo ha pasado y qué síntomas hay. Sin criterio A no hay TEPT, y lo habitual es un trastorno de adaptación. Con criterio A, entre 3 días y un mes procede el trastorno de estrés agudo, y después, el TEPT. El trastorno de adaptación también puede seguir a un suceso traumático. El duelo prolongado gira en torno al anhelo, y el TEPT, en torno a la amenaza.",
    v: [
      "Trastorno de adaptación=Malestar o deterioro tras un estresor, con inicio en 3 meses y fin en 6 tras su cese",
      "Primera pregunta=¿Cumple el suceso el criterio A?, punto de partida del diferencial",
      "Duelo prolongado=Anhelo y preocupación por el fallecido más allá de 12 meses (DSM) o 6 (CIE-11)",
      "Diagnóstico diferencial=Proceso de descartar trastornos que podrían explicar mejor los síntomas",
      "Anhelo=Núcleo del duelo prolongado, dirigido a la persona fallecida",
      "Amenaza=Núcleo del TEPT frente al duelo: miedo, revivir la escena y evitar lo que la recuerda",
      "Estresor no traumático=Despido, ruptura o muerte natural, que no cumplen el criterio A",
      "Heurístico de disponibilidad=Juzgar más probable lo que se recuerda con facilidad, como casos recientes"
    ],
    g: [
      "El diferencial se apoya en qué suceso hubo, cuánto tiempo ha pasado y qué ___ hay.|síntomas|apoyos|antecedentes",
      "Una ruptura, un despido o una muerte natural son estresores que no cumplen el criterio ___.|A|B|F",
      "En la CIE-11, si además hay alteraciones de la autoorganización, el diagnóstico es TEPT ___.|complejo|disociativo|crónico",
      "Frente al duelo prolongado, el núcleo del TEPT es la ___.|amenaza|añoranza|tristeza",
      "El núcleo del duelo prolongado es el ___ de la persona fallecida.|anhelo|temor|olvido"
    ],
    tf: [
      "El trastorno de adaptación solo puede diagnosticarse si el estresor no es traumático.|F|Es una trampa típica: también procede si el estresor cumple el criterio A, pero el cuadro no alcanza el umbral de otro trastorno.",
      "Una enfermedad no grave de un familiar no cumple el criterio A del TEPT.|V",
      "Si el estresor no cumple el criterio A, lo habitual es valorar un trastorno de adaptación.|V",
      "En el árbol diferencial, la duración del cuadro se valora antes de comprobar el criterio A.|F|El primer paso es comprobar si el suceso cumple el criterio A. Después se valora cuánto tiempo ha pasado."
    ],
    q: [
      "Luis fue despedido hace dos meses tras 20 años en su empresa. Duerme mal, piensa en ello sin parar y le cuesta concentrarse. ¿Qué diagnóstico debe considerarse?|Trastorno de adaptación|Trastorno de estrés agudo|TEPT con expresión retardada|El despido no cumple el criterio A y el malestar aparece en los 3 meses siguientes: trastorno de adaptación.",
      "Dos semanas después de un atraco con arma, una mujer reúne nueve síntomas de intrusión, evitación y disociación que le impiden trabajar. ¿Qué diagnóstico es posible?|Trastorno de estrés agudo|TEPT de inicio inmediato|Trastorno de adaptación|Con criterio A y entre 3 días y un mes tras el suceso, el diagnóstico posible es el trastorno de estrés agudo, no el TEPT.",
      "Tras un accidente grave, un hombre tiene intrusiones y alerta desde hace tres meses, pero ningún síntoma de evitación. ¿Qué diagnóstico permite el DSM-5-TR?|Trastorno de adaptación|TEPT sin especificador|Trastorno de estrés agudo|Si el suceso cumple el criterio A pero falta la evitación, no hay TEPT y puede diagnosticarse un trastorno de adaptación.",
      "Un residente que acaba de ver varios casos de TEPT empieza a diagnosticarlo en casi todos sus pacientes. ¿Qué sesgo muestra?|Heurístico de disponibilidad|Heurístico de representatividad|Efecto de anclaje|Apareció en el PIR 2026 (pregunta 4): los casos recientes, más fáciles de recordar, inflan la probabilidad estimada."
    ],
    inc: [
      "Sobre los cuadros ligados al estrés|El TEA se diagnostica a partir del primer mes|El TEPT exige un estresor que cumpla el criterio A|El duelo prolongado gira en torno al anhelo|El TEA se diagnostica entre los 3 días y el mes. Si los síntomas pasan del mes, el diagnóstico pasa a ser TEPT."
    ],
    seq: [
      "Árbol de decisión del diagnóstico diferencial|¿Cumple el estresor el criterio A?>¿Cuánto tiempo ha pasado?>¿Se cumplen todos los criterios del TEPT?>¿Hay alteraciones de la autoorganización?"
    ],
    cls: [
      "Cuadro|Trastorno de estrés agudo: criterio A; de 3 días a 1 mes; 9 de 14 síntomas|Trastorno de adaptación: cualquier estresor; inicio en 3 meses; fin en 6 tras el cese|Duelo prolongado: muerte de un ser querido; anhelo; 12 meses en el DSM-5-TR"
    ] },
  { t: "TEPT frente a depresión, ansiedad, TOC y psicosis",
    tip: "Fuera de su capítulo, la pregunta clave es si los síntomas están ligados a un trauma concreto y llevan el sello de la reexperimentación y la evitación. La rumiación depresiva es verbal y repetitiva, y el recuerdo intrusivo, sensorial, fragmentado y vivido aquí y ahora. El TAG mira al futuro, el pánico teme a las sensaciones corporales y la obsesión del TOC no reproduce un suceso real. El flashback, a diferencia de la alucinación, reproduce el suceso y se reconoce como recuerdo.",
    v: [
      "Rumiación=Pensamiento verbal y repetitivo sobre causas y consecuencias, típico de la depresión",
      "Recuerdo intrusivo=Fragmento sensorial que se vive como si ocurriera aquí y ahora",
      "Preocupación del TAG=Ansiedad orientada al futuro y extendida a muchos temas",
      "Miedo en el pánico=Temor dirigido a las propias sensaciones corporales",
      "Obsesión=Pensamiento intrusivo vivido como ajeno que no reproduce un suceso real",
      "Flashback=Reexperimentación sensorial del suceso que luego se reconoce como recuerdo",
      "Alucinación psicótica=Percepción no limitada al trauma, acompañada de delirios o desorganización",
      "Especificador disociativo=Opción cuando la disociación acompaña a un TEPT completo"
    ],
    g: [
      "La preocupación del TAG mira al ___, y la alerta del TEPT nace de un suceso pasado.|futuro|presente|cuerpo",
      "En el trastorno de pánico, el miedo se dirige a las propias sensaciones ___.|corporales|auditivas|visuales",
      "Si la disociación es el cuadro principal sin síntomas de TEPT, se valora un trastorno ___.|disociativo|psicótico|adaptativo",
      "El recuerdo intrusivo del TEPT es sensorial y ___, a diferencia de la rumiación.|fragmentado|abstracto|ordenado",
      "La idea de haber atropellado a alguien sin que haya ocurrido es una ___ del TOC.|obsesión|compulsión|alucinación"
    ],
    tf: [
      "La pérdida de interés y los problemas de sueño bastan para distinguir el TEPT de la depresión.|F|Son síntomas compartidos. Lo que la depresión no tiene son intrusiones y evitación ligadas al trauma.",
      "En el TEPT también hay crisis de ansiedad, que suelen activarse con recordatorios del trauma.|V",
      "Si una víctima oye los gritos de su agresor, hay que orientar el diagnóstico hacia la psicosis.|F|Si reproduce el suceso, se dispara con claves y se reconoce como recuerdo, es reexperimentación del TEPT.",
      "La depresión mayor y el TEPT coexisten con frecuencia.|V"
    ],
    q: [
      "Ana «oye» a veces la voz del hombre que la agredió hace un año, sobre todo al pasar por el parque donde ocurrió, y sabe que no está allí. No hay delirios ni desorganización. ¿Qué es?|Reexperimentación postraumática|Alucinación auditiva psicótica|Obsesión de contenido agresivo|Reproduce el suceso, se dispara con claves y se reconoce como recuerdo: es un fenómeno de reexperimentación del TEPT.",
      "Un paciente piensa a menudo «¿por qué me pasa esto a mí?» y repasa causas y consecuencias. ¿Qué describe?|Rumiación depresiva|Recuerdo intrusivo|Flashback disociativo|Es pensamiento verbal y repetitivo. El recuerdo intrusivo es sensorial, fragmentado y se vive aquí y ahora.",
      "¿Qué rasgo diferencia mejor el TEPT de la depresión mayor?|Intrusiones y evitación ligadas al trauma|Pérdida de interés por las actividades|Problemas de sueño y de concentración|La depresión comparte la anhedonia y los problemas de sueño, pero no las intrusiones ni la evitación ligadas al trauma.",
      "Una mujer sin trauma previo tiene crisis con miedo a sufrir un infarto que aparecen sin desencadenante claro. ¿Hacia qué orienta?|Trastorno de pánico|TEPT|Ansiedad generalizada|En el pánico el miedo se dirige a las sensaciones corporales. En el TEPT las crisis se activan con recordatorios del trauma."
    ],
    inc: [
      "Sobre el diagnóstico diferencial del TEPT|La obsesión del TOC reproduce un suceso real vivido|El flashback suele dispararse ante claves del suceso|La alucinación psicótica no se limita al trauma|La obsesión no reproduce un suceso real. En el TEPT, la intrusión es un recuerdo de algo que pasó."
    ],
    seq: [],
    cls: [
      "Fenómeno intrusivo|Flashback del TEPT: reproduce el suceso; claves del trauma; se reconoce como recuerdo|Alucinación psicótica: no limitada al trauma; delirios; desorganización|Obsesión del TOC: vivida como ajena; no reproduce un hecho real"
    ] },
  { t: "Lesión cerebral leve, simulación y contexto forense",
    tip: "Tras una conmoción, la lesión cerebral leve y el TEPT comparten síntomas y pueden coexistir, sobre todo en militares. La amnesia postconmocional se debe a la lesión, y la disociativa del criterio D1, a razones psicológicas. La simulación busca un beneficio externo, no es un trastorno mental y se concluye por la convergencia de indicios, nunca por uno solo. En el ámbito forense se prefieren entrevistas estructuradas, y son decisivos el criterio A y la relación causal.",
    v: [
      "Amnesia postconmocional=Pérdida de memoria del suceso causada por una lesión cerebral",
      "Amnesia disociativa=Olvido de aspectos importantes del suceso por razones psicológicas",
      "Criterio D1=Síntoma de amnesia que excluye olvidos por traumatismo, alcohol o drogas",
      "Simulación=Producción intencionada de síntomas falsos o exagerados por un beneficio externo",
      "Escalas de validez=Índices de un inventario que detectan respuestas exageradas o incoherentes",
      "Relato de manual=Descripción que repite los criterios con exactitud, sin ejemplos propios",
      "Relación causal=Que los síntomas aparecieran o empeoraran tras el suceso y no existieran antes",
      "Contexto de compensación=Litigio o reclamación que eleva la sospecha de simulación"
    ],
    g: [
      "La amnesia postconmocional suele cubrir un periodo ___ alrededor del golpe.|continuo|parcial|selectivo",
      "En el ámbito pericial se prefieren entrevistas estructuradas como la ___ a los autoinformes.|CAPS-5|PCL-5|ITQ",
      "Las puntuaciones anómalas en escalas de ___ del MMPI-2-RF son una señal de alerta.|validez|fiabilidad|gravedad",
      "El TEPT se presta a la simulación porque sus síntomas son en gran parte ___.|subjetivos|biológicos|visibles",
      "La simulación se concluye a partir de la ___ de varias fuentes, nunca por un solo indicio.|convergencia|discrepancia|ausencia"
    ],
    tf: [
      "La simulación no es un trastorno mental, sino la producción intencionada de síntomas para obtener un beneficio externo.|V",
      "Estar en un juicio basta para concluir que una persona simula su TEPT.|F|Sospechar no es diagnosticar: alguien puede estar en un juicio y tener un TEPT real.",
      "En el contexto forense, los ítems de un autoinforme son transparentes y fáciles de exagerar o de minimizar.|V",
      "La lesión cerebral leve y el TEPT no pueden coexistir tras el mismo suceso.|F|Pueden coexistir, algo frecuente en militares. La evaluación neurológica y neuropsicológica ayuda a separarlos."
    ],
    q: [
      "Tras un accidente leve, un hombre que reclama una indemnización puntúa al máximo en todos los ítems, usa las palabras de los criterios sin ejemplos propios y su pareja cuenta que conduce con normalidad. ¿Qué procede?|Evaluar más antes de concluir nada|Diagnosticar simulación de inmediato|Diagnosticar TEPT por su puntuación|Hay varios indicios que justifican una evaluación más completa, pero la simulación solo se concluye por convergencia.",
      "Un soldado expuesto a una explosión no recuerda un periodo continuo alrededor del golpe. ¿Cuenta como síntoma D1?|No, es amnesia postconmocional|Sí, es una amnesia disociativa típica|Sí, si el olvido dura más de un mes|El criterio D1 excluye los olvidos por traumatismo craneal. Un periodo continuo alrededor del golpe orienta a la lesión.",
      "¿Qué dato aumenta más la sospecha de simulación de un TEPT?|Una reclamación de indemnización|Pesadillas relacionadas con el suceso|Síntomas depresivos asociados al TEPT|El contexto de compensación es una señal de alerta, aunque por sí solo no basta para concluir que hay simulación.",
      "¿Qué exige el diagnóstico forense de TEPT además de los síntomas?|Establecer la relación causal|Un autoinforme de puntuación alta|La ausencia de litigio previo|Hay que mostrar que los síntomas aparecieron o empeoraron tras el suceso y que no existían antes."
    ],
    inc: [
      "Sobre el contexto forense|Los autoinformes superan a las entrevistas|El criterio A se vuelve decisivo|Conviene contrastar con informes y testigos|Las entrevistas estructuradas, como la CAPS-5 o la EGS-R, son preferibles: los ítems de un cuestionario son fáciles de exagerar."
    ],
    seq: [],
    cls: [
      "Tipo de amnesia|Postconmocional: lesión cerebral; periodo continuo alrededor del golpe|Disociativa: razones psicológicas; criterio D1; aspectos importantes del suceso"
    ] },
  { t: "Comorbilidad: depresión, sustancias y riesgo suicida",
    tip: "En el TEPT la comorbilidad es la norma: la mayoría cumple criterios de otro trastorno a lo largo de la vida. La depresión mayor es el más frecuente, por síntomas compartidos, factores de riesgo comunes y bases genéticas solapadas (Nievergelt et al., 2024). El consumo de sustancias se explica a menudo con la hipótesis de la automedicación. El riesgo suicida debe evaluarse siempre y repetirse durante el tratamiento.",
    v: [
      "Comorbilidad=Presencia simultánea de dos o más trastornos en la misma persona",
      "Hipótesis de la automedicación=Propuesta de que el consumo de sustancias alivia los síntomas del TEPT",
      "Nievergelt et al. (2024)=Gran estudio genético con fuerte solapamiento entre TEPT y depresión",
      "Seeking Safety=Programa integrado para TEPT y consumo de sustancias",
      "Criterio E2=Conducta temeraria o autodestructiva, señal de alarma de riesgo suicida",
      "Señales de alarma=Desesperanza, vergüenza intensa, conducta temeraria y aislamiento",
      "Depresión mayor=Trastorno asociado al TEPT con más frecuencia",
      "Factores de riesgo comunes=Estrés posterior o falta de apoyo, compartidos por TEPT y depresión"
    ],
    g: [
      "Son señales de alarma de riesgo suicida la desesperanza, la vergüenza intensa, la conducta temeraria y el ___.|aislamiento|optimismo|perfeccionismo",
      "Según una fuente secundaria, alrededor del ___ de las víctimas directas del 11-M presentaba TEPT y depresión a la vez.|18,8 %|8,0 %|26,5 %",
      "El alivio que dan las sustancias es breve, porque la ___ aumenta la activación.|abstinencia|tolerancia|intoxicación",
      "En el TEPT, la comorbilidad es la ___, no la excepción.|norma|causa|meta",
      "El riesgo suicida aumenta sobre todo si el TEPT coincide con ___ o con consumo de sustancias.|depresión|psicosis|insomnio"
    ],
    tf: [
      "La cifra difundida en un congreso de que la mitad de los TEPT evoluciona a depresión grave es un dato firme.|F|Sin un estudio revisado no es un dato firme, y conviene desconfiar de cifras llamativas sin publicar.",
      "Ante otros trastornos que no mejoran, conviene buscar un TEPT no detectado.|V",
      "Basta con evaluar el riesgo suicida una vez, al inicio de la intervención.|F|Forma parte de cualquier valoración de una persona con TEPT y debe repetirse durante el tratamiento.",
      "El consumo de sustancias puede impedir el procesamiento del trauma.|V"
    ],
    q: [
      "Jorge, policía local, bebe cada noche «para poder dormir». Desde un accidente con varios fallecidos hace un año tiene pesadillas, evita esa carretera, está irritable y ha pensado que «todos estarían mejor sin él». ¿Qué es prioritario?|Valorar de inmediato el riesgo suicida|Tratar solo el consumo de alcohol|Esperar a que deje de beber para evaluar|Tiene TEPT, problema de alcohol y riesgo suicida. Hay que valorarlo ya, y tratar solo el alcohol haría probable la recaída.",
      "¿Qué sostiene la hipótesis de la automedicación?|El consumo sigue al TEPT para aliviarlo|El TEPT aparece por el consumo previo|Ambos dependen solo de los genes|El consumo se usaría para dormir o apagar los recuerdos. La dirección de la relación sigue en debate.",
      "¿Qué explica, entre otras cosas, el solapamiento entre TEPT y depresión?|Bases genéticas compartidas|Un mismo tratamiento farmacológico|La ausencia de criterio A en ambos|Además de síntomas compartidos y factores de riesgo comunes, Nievergelt et al. (2024) hallaron un fuerte solapamiento genético.",
      "¿Qué programa se diseñó para la comorbilidad entre TEPT y consumo de sustancias?|Seeking Safety|Terapia de exposición narrativa|Procesamiento cognitivo|Seeking Safety es un programa integrado. La NET se pensó para personas con traumas múltiples, como los refugiados."
    ],
    inc: [
      "Sobre la comorbilidad del TEPT|Las sustancias son la comorbilidad más frecuente|La depresión es la comorbilidad más frecuente|La conducta temeraria es señal de alarma|El trastorno asociado más frecuente es la depresión mayor. El consumo de sustancias es otro compañero habitual."
    ],
    seq: [],
    cls: [
      "Explicación del solapamiento con la depresión|Síntomas compartidos: pérdida de interés; problemas de sueño; irritabilidad|Factores comunes: estrés posterior; falta de apoyo social|Bases genéticas: solapamiento genético; Nievergelt et al. (2024)"
    ] }
] }
);

// SAIMAP Psicología · TEPT · Unidades 13–16
window.COURSE.units.push(
{ n: 13, t: "Niños y adolescentes expuestos a trauma", cap: 5, pir: "alta", mods: [
  { t: "Cómo cambia la expresión del trauma con la edad",
    tip: "Con la edad cambia sobre todo el canal por el que sale el malestar, porque cambian el lenguaje, la memoria autobiográfica, la regulación emocional y la dependencia de los adultos. En los pequeños predominan el juego postraumático, las regresiones y el miedo a separarse, y la reacción pasa mucho por la figura de cuidado. En la adolescencia el cuadro se acerca al del adulto, con vergüenza y conductas de riesgo. El TEPT es más frecuente tras sucesos interpersonales y en chicas adolescentes.",
    v: [
      "Juego postraumático=Juego literal y repetitivo que reproduce el suceso, sin placer ni resolución",
      "Regresión=Pérdida de habilidades ya adquiridas, como el control de esfínteres",
      "Sueños sin contenido reconocible=Pesadillas de las que el niño despierta asustado sin saber contar el tema",
      "Recreación en el juego=Forma que pueden adoptar las reacciones disociativas en los niños",
      "Figura de cuidado=Adulto al que el niño mira para saber si el peligro ha terminado",
      "Cuidador que calma=Factor de protección: un adulto capaz de serenarse y de serenar al niño",
      "Canal del malestar=Vía por la que se expresa el trauma, que cambia con la etapa del desarrollo",
      "Sucesos interpersonales=Abuso o agresión, más ligados al TEPT infantil que accidentes o catástrofes"
    ],
    g: [
      "Según el DSM-5-TR, en niños mayores de 6 años los recuerdos intrusivos pueden aparecer como juego ___.|repetitivo|simbólico|cooperativo",
      "Volver a mojar la cama tras un incendio en casa es un ejemplo de ___.|regresión|evitación|disociación",
      "Las conductas temerarias o autodestructivas, que el DSM-5 incorporó al grupo de ___, son muy visibles en la adolescencia.|alerta|intrusión|evitación",
      "En la adolescencia, la prevalencia de TEPT es mayor en ___.|chicas|chicos|hijos únicos",
      "En la edad escolar, el dolor de tripa antes de ir al colegio es una queja ___ frecuente.|física|disociativa|regresiva"
    ],
    tf: [
      "El juego postraumático suele dejar al niño más tranquilo al terminar, como una forma de descarga.|F|Es poco placentero y no resuelve nada: a menudo el niño acaba más inquieto que al empezar.",
      "Un niño que no habla del suceso puede estar expresándolo por otras vías, como el juego o la evitación.|V",
      "El TEPT infantil es más frecuente tras accidentes y catástrofes que tras abusos o agresiones.|F|Es al revés: es más frecuente tras sucesos interpersonales, como el abuso o la agresión. Es una trampa PIR típica.",
      "Un cuidador desbordado por su propio malestar tiene más difícil ofrecer seguridad al niño.|V"
    ],
    q: [
      "Un niño de ocho años vio cómo atropellaban a su padre, que se recuperó. Semanas después juega cada tarde a que un camión arrolla a un muñeco. ¿Cómo se interpreta?|Como juego postraumático|Como juego simbólico normal|Como una regresión evolutiva|Reproduce la escena de forma literal y repetitiva, sin variarla ni resolverla. Es una forma de reexperimentación.",
      "¿Qué rasgo distingue el juego postraumático del juego normal?|Es literal y poco placentero|Es imaginativo y cambia cada vez|Se juega siempre con otros niños|Repite la misma escena sin variarla ni resolverla, y a menudo deja al niño más inquieto que al empezar.",
      "¿Por qué el tratamiento del trauma infantil incluye casi siempre a los padres?|Porque la reacción pasa por la figura de cuidado|Porque el niño pequeño no puede hablar en sesión|Porque la ley exige siempre su presencia en sesión|El niño mira al adulto para saber si el peligro ha terminado, y un cuidador que calma es un factor de protección.",
      "En la adolescencia, ¿qué lleva a muchos chicos y chicas a ocultar lo ocurrido?|La vergüenza|La amnesia disociativa|La falta de lenguaje|El cuadro se parece cada vez más al del adulto, pero la vergüenza hace que muchos adolescentes oculten el suceso."
    ],
    inc: [
      "Sobre la expresión del trauma según la edad|En la adolescencia predominan las regresiones y el juego|En la primera infancia es frecuente el miedo a separarse|En la edad escolar aparecen quejas físicas y culpa|Las regresiones y el juego postraumático son típicos de la primera infancia. En la adolescencia el cuadro se acerca al del adulto."
    ],
    seq: [],
    cls: [
      "Etapa del desarrollo|Primera infancia: regresiones; miedo a separarse; rabietas intensas|Edad escolar: quejas físicas; bajada del rendimiento; preocupación por la seguridad|Adolescencia: conductas de riesgo; consumo de sustancias; autolesiones"
    ] },
  { t: "Criterios para menores de 6 años",
    tip: "El DSM-5 (2013) introdujo criterios específicos para el TEPT en niños de 6 años o menos, que el DSM-5-TR mantiene, basados en conducta observable y en la información de los cuidadores. Basta un síntoma de intrusión, uno de un grupo combinado de seis que funde evitación y cognición y ánimo, y dos de alerta, sin conducta temeraria. No se incluye la exposición laboral. La CIE-11 no tiene criterios distintos por edad.",
    v: [
      "Criterio C combinado=Grupo único de seis síntomas de evitación y ánimo, del que basta uno",
      "Restricción del juego=Forma que toma en el niño pequeño la pérdida de interés por actividades",
      "Rabietas extremas=Forma que pueden adoptar la irritabilidad o los arrebatos de ira a esta edad",
      "Conducta observable=Base de los criterios infantiles, ante la falta de palabras para describir emociones",
      "Exposición laboral=Vía del criterio A que no se aplica a los menores de 6 años",
      "Cuidadores principales=Personas cuyo suceso, presenciado o conocido, expone al niño pequeño",
      "Retraimiento social=Uno de los seis síntomas del grupo combinado en 6 años o menos",
      "Deterioro en menores=Afecta a la relación con padres, hermanos o compañeros, o a la conducta escolar"
    ],
    g: [
      "En niños de 6 años o menos, el grupo de alerta exige ___ síntomas.|dos|tres|uno",
      "El conjunto de criterios para niños de 6 años o menos se introdujo en el ___.|DSM-5|DSM-IV|DSM-5-TR",
      "En menores de 6 años, ver el suceso por televisión o en el móvil ___ como exposición.|no cuenta|cuenta siempre|cuenta a veces",
      "Del grupo combinado de seis síntomas basta con ___.|uno|dos|tres",
      "Los criterios para 6 años o menos se apoyan en la conducta observable y en la información de los ___.|cuidadores|maestros|pediatras"
    ],
    tf: [
      "En niños de 6 años o menos se exigen al menos dos síntomas de alteraciones de cognición y estado de ánimo.|F|Es la trampa típica: evitación y ánimo se funden en un grupo de seis síntomas, y basta uno.",
      "La conducta temeraria o autodestructiva no figura en los criterios de alerta para niños de 6 años o menos.|V",
      "Las creencias negativas exageradas sobre uno mismo forman parte del grupo combinado en menores de 6 años.|F|Desaparecen por ser difíciles de evaluar a esa edad, igual que la culpa distorsionada.",
      "En menores de 6 años, saber que el suceso le ocurrió a uno de los padres puede cumplir el criterio A.|V"
    ],
    q: [
      "Una niña de tres años presenció el ataque de un perro a su madre. Seis semanas después evita el parque, tiene rabietas nuevas, se despierta gritando y sus peluches «muerden» a una muñeca. ¿Qué se concluye?|Cumple criterios con los de 6 años o menos|Queda por debajo del umbral diagnóstico|Solo cumple un trastorno de estrés agudo|Tiene intrusión en el juego, un síntoma del grupo combinado y dos de alerta, durante más de un mes.",
      "¿Qué vía de exposición del criterio A NO se aplica a los menores de 6 años?|La exposición laboral a detalles|Presenciar lo ocurrido al cuidador|Saber que le ocurrió a un cuidador|La exposición laboral repetida a detalles aversivos no tiene sentido a esta edad y no se incluye.",
      "¿Qué duración exigen los criterios para niños de 6 años o menos?|Más de un mes|Más de tres meses|Más de dos semanas|La duración es la misma que en los mayores de 6 años y en los adultos: más de un mes.",
      "¿En qué se diferencia el enfoque de la CIE-11 en los niños pequeños?|Usa la misma descripción y el clínico la adapta|Exige un síntoma de cada uno de sus tres grupos|Añade un grupo propio de juego postraumático|La CIE-11 no establece criterios distintos por edad, a diferencia del DSM-5-TR."
    ],
    inc: [
      "Sobre los criterios para 6 años o menos|El grupo de alerta incluye la conducta temeraria|Las rabietas extremas cuentan como irritabilidad|La restricción del juego es un síntoma del grupo combinado|La conducta temeraria o autodestructiva se excluye de los criterios para niños de 6 años o menos."
    ],
    seq: [],
    cls: [
      "Grupo del DSM-5-TR en 6 años o menos|Grupo combinado: restricción del juego; retraimiento social; evitación de personas|Alerta: rabietas extremas; hipervigilancia; alteración del sueño"
    ] },
  { t: "Experiencias adversas en la infancia: el estudio ACE",
    tip: "Felitti et al. (1998), con Kaiser Permanente y los CDC, relacionaron siete categorías de adversidad antes de los 18 años con la salud adulta en 8.056 personas. La puntuación ACE suma categorías sin ponderar gravedad ni frecuencia y mostró una relación dosis-respuesta, con riesgos mucho mayores desde cuatro categorías. Sus límites son los datos retrospectivos y autoinformados, el diseño correlacional y que no predice el futuro de una persona concreta.",
    v: [
      "Estudio ACE=Trabajo de Felitti et al. (1998) que relacionó adversidad infantil y salud adulta",
      "Puntuación ACE=Número de categorías de adversidad vividas, sin ponderar gravedad ni frecuencia",
      "Relación dosis-respuesta=A más categorías de adversidad, mayor riesgo de conductas de riesgo y enfermedad",
      "Kaiser Permanente=Aseguradora sanitaria que llevó a cabo el estudio con los CDC",
      "Disfunción en el hogar=Grupo con violencia contra la madre, consumo, trastorno mental o cárcel",
      "Maltrato=Grupo de adversidad con abuso psicológico, físico y sexual",
      "Atención informada sobre el trauma=Enfoque de servicios sanitarios, sociales y educativos impulsado por el ACE",
      "Inespecificidad=La adversidad infantil se asocia a depresión, consumo o enfermedad física, no solo a TEPT"
    ],
    g: [
      "El cuestionario ACE se envió a 13.494 adultos y entraron en el análisis final ___.|8.056|9.508|5.508",
      "El estudio ACE preguntaba por ___ categorías de experiencias adversas antes de los 18 años.|siete|diez|cinco",
      "Las personas con ___ o más categorías presentaban riesgos mucho mayores que las que no tenían ninguna.|cuatro|dos|seis",
      "El diseño del estudio ACE es ___, por lo que no prueba que cada adversidad cause cada enfermedad.|correlacional|experimental|cuasiexperimental",
      "Versiones posteriores del cuestionario añadieron categorías como la ___ o la separación de los padres.|negligencia|mudanza|hospitalización"
    ],
    tf: [
      "En la puntuación ACE, años de abuso sexual pesan más que un divorcio conflictivo.|F|La puntuación suma categorías sin ponderar: ambas cuentan lo mismo, uno de los límites del estudio.",
      "En el estudio ACE, las adversidades infantiles tendían a presentarse juntas.|V",
      "Una puntuación ACE de cuatro o más permite predecir que esa persona desarrollará un trastorno.|F|Describe riesgos en poblaciones. Muchos adultos con cuatro o más categorías no desarrollan ningún trastorno.",
      "El estudio ACE relacionó la adversidad infantil tanto con enfermedades físicas como psicológicas.|V"
    ],
    q: [
      "Un pediatra propone usar la puntuación ACE de un niño para pronosticar si de adulto tendrá una enfermedad. ¿Qué objeción es la más sólida?|Describe riesgos poblacionales, no individuales|Solo es válida en adultos con TEPT ya diagnosticado|Ignora el abuso sexual, la adversidad más grave|La puntuación no predice el futuro de una persona concreta. Su uso fuera de la investigación poblacional está en debate.",
      "¿Cuál de estas categorías pertenece al grupo de disfunción en el hogar?|Encarcelamiento de un miembro|Abuso psicológico del menor|Abuso físico por un cuidador|Violencia contra la madre, consumo, trastorno mental o intento de suicidio y encarcelamiento forman la disfunción en el hogar.",
      "¿Con qué concepto de Terr enlaza el efecto acumulativo hallado en el estudio ACE?|Trauma de tipo II|Trauma de tipo I|Trauma vicario|La adversidad repetida y prolongada es el trauma de tipo II de Terr (1991), que enlaza con el TEPT complejo.",
      "¿Qué límite del estudio ACE afecta a la calidad de los datos?|Son retrospectivos y autoinformados|Proceden solo de pacientes con TEPT|Se limitan a enfermedades físicas|Los adultos informaban de su infancia, con los sesgos de recuerdo que eso implica."
    ],
    inc: [
      "Sobre el estudio ACE|Halló que la adversidad infantil es un factor específico del TEPT|Se realizó con Kaiser Permanente y los CDC|Mostró una relación dosis-respuesta con la salud adulta|La adversidad infantil se asoció a muchos problemas, como depresión, consumo o enfermedad física. No es un factor específico."
    ],
    seq: [],
    cls: [
      "Grupo de adversidad del estudio ACE|Maltrato: abuso psicológico; abuso físico; abuso sexual|Disfunción en el hogar: violencia contra la madre; convivir con abuso de sustancias; encarcelamiento de un miembro"
    ] },
  { t: "Tratar el trauma infantil: TF-CBT y otras opciones",
    tip: "La TF-CBT de Cohen, Mannarino y Deblinger es el tratamiento de primera elección en niños y adolescentes con TEPT. Combina sesiones paralelas con el menor y su cuidador no agresor con algunas conjuntas, y sus ocho componentes PRACTICE siguen una lógica de exposición gradual. La exposición in vivo solo se usa con situaciones seguras. Otras opciones son la terapia centrada en claves traumáticas y la elaboración simbólica con juego, dibujo y cuentos.",
    v: [
      "TF-CBT=Terapia cognitivo-conductual centrada en el trauma, primera elección en menores",
      "PRACTICE=Acrónimo de los ocho componentes de la TF-CBT",
      "Cuidador no agresor=Adulto que participa en sesiones paralelas y conjuntas con el menor",
      "Sesiones conjuntas=Componente en el que el menor comparte su narrativa con el cuidador",
      "Narrativa del trauma=Relato del suceso, como un «libro», que ocupa la parte central de la terapia",
      "Mejora de la seguridad=Componente con más peso si el agresor sigue en el entorno",
      "Terapia de claves traumáticas=Trabaja los estímulos que disparan reacciones, sobre todo en exposición crónica",
      "Elaboración simbólica=Uso terapéutico del juego, el dibujo y los cuentos con los más pequeños"
    ],
    g: [
      "La TF-CBT fue desarrollada por Cohen, Mannarino y ___.|Deblinger|Resick|Cloitre",
      "La lógica del orden de los componentes PRACTICE es la exposición ___.|gradual|masiva|imaginal",
      "La exposición in vivo de la TF-CBT solo se usa con situaciones que el menor evita por miedo y que son ___.|seguras|nuevas|lejanas",
      "Nombrar el suceso en la ___ ya es un primer paso de exposición.|psicoeducación|relajación|regulación",
      "La TF-CBT combina sesiones paralelas con el menor y su cuidador no agresor y algunas sesiones ___.|conjuntas|grupales|escolares"
    ],
    tf: [
      "En la TF-CBT, la exposición al recuerdo empieza solo cuando se llega a la narrativa del trauma.|F|La exposición está presente desde el principio: nombrar el suceso en la psicoeducación ya es un primer paso.",
      "En la TF-CBT, el cuidador aprende a dejar de reforzar sin querer la evitación del menor.|V",
      "Con los niños pequeños, el juego y el dibujo se usan en terapia como mera descarga emocional.|F|Permiten una elaboración simbólica del suceso, siempre con un objetivo terapéutico y no como mera descarga.",
      "Igual que en adultos, los fármacos no son la primera opción para el TEPT infantil.|V"
    ],
    q: [
      "Una niña de once años que sufrió abusos lee a su madre el «libro» que ha escrito sobre lo ocurrido, tras preparar la sesión. ¿Qué componente de la TF-CBT es?|Sesiones conjuntas|Mejora de la seguridad|Psicoeducación y parentalidad|En las sesiones conjuntas el menor comparte la narrativa con el cuidador, que ha preparado antes cómo responder.",
      "Al releer su relato, una niña piensa «no lo conté antes porque soy cobarde». ¿Qué componente aborda mejor esa idea?|Afrontamiento cognitivo|Expresión y regulación afectiva|Mejora de la seguridad|El trabajo cognitivo la ayuda a ver que tenía miedo y que el responsable es el adulto.",
      "¿Qué situación sería adecuada para la exposición in vivo en la TF-CBT?|Dormir con la luz apagada|Visitar al agresor en su casa|Volver solo al lugar de un peligro real|Solo se usa con situaciones seguras que el menor evita por miedo, nunca con situaciones de peligro real.",
      "Un niño con exposición crónica a la violencia reacciona con fuerza ante estímulos que le recuerdan el trauma. ¿Qué alternativa trabaja esos disparadores?|La terapia centrada en claves traumáticas|La terapia de exposición narrativa (NET)|La inoculación de estrés de Meichenbaum|Trabaja con los estímulos que disparan las reacciones de trauma y su control, sobre todo en exposición crónica."
    ],
    inc: [
      "Sobre la TF-CBT|Se aplica solo con el menor, sin el cuidador|Es el tratamiento de primera elección en menores|La mejora de la seguridad pesa más si persiste el riesgo|La participación del cuidador no agresor es un rasgo distintivo, en sesiones paralelas y conjuntas."
    ],
    seq: [
      "Componentes PRACTICE de la TF-CBT|Psicoeducación y parentalidad>Relajación>Expresión y regulación afectiva>Afrontamiento cognitivo>Narrativa del trauma y procesamiento>Exposición in vivo>Sesiones conjuntas>Mejora de la seguridad"
    ],
    cls: [] }
] },
{ n: 14, t: "Instrumentos para evaluar trauma y TEPT", cap: 5, pir: "media", mods: [
  { t: "Medir la exposición y cribar: LEC-5 y PC-PTSD-5",
    tip: "Evaluar el TEPT es un proceso con preguntas sucesivas, cada una con sus instrumentos. La LEC-5 registra sucesos potencialmente traumáticos y la vía de exposición a cada uno, ayuda a elegir el suceso índice y no diagnostica nada. El PC-PTSD-5 es un cribado de cinco preguntas de sí o no para atención primaria. Un cribado positivo indica un «probable TEPT», no un diagnóstico, y suele dar cifras más altas que las entrevistas.",
    v: [
      "LEC-5=Lista de sucesos potencialmente traumáticos con la vía de exposición a cada uno",
      "Suceso índice=El que más malestar causa ahora, sobre el que se evalúan los síntomas",
      "PC-PTSD-5=Cribado de cinco preguntas de sí o no diseñado para atención primaria",
      "Cribado=Identificación rápida de casos probables para derivarlos a una evaluación completa",
      "Probable TEPT=Resultado de un cribado positivo, pendiente de confirmar con entrevista",
      "Exposición múltiple=Haber vivido varios sucesos traumáticos, lo que es la norma",
      "Vías de exposición=Le ocurrió, lo presenció, lo supo de alguien cercano o fue por trabajo",
      "Cribado inclusivo=Acepta derivar a quien luego no cumple criterios para no perder casos reales"
    ],
    g: [
      "El PC-PTSD-5 pregunta por los síntomas del último ___.|mes|año|trimestre",
      "Las opciones de exposición de la LEC-5 reproducen las vías del criterio ___.|A|B|E",
      "Un cribado positivo no es un diagnóstico, sino un ___ TEPT.|probable|leve|subclínico",
      "Una lista de sucesos no ___ nada, sino que sitúa el punto de partida.|diagnostica|registra|ordena",
      "El PC-PTSD-5 se contesta en un par de ___.|minutos|horas|sesiones"
    ],
    tf: [
      "Un cribado positivo en el PC-PTSD-5 equivale a un diagnóstico de TEPT.|F|Indica un probable TEPT. El diagnóstico exige una entrevista que compruebe criterio A, duración y deterioro.",
      "Medir la exposición por separado evita confundir exposición con trastorno.|V",
      "La LEC-5 mide la gravedad de los síntomas de TEPT en el último mes.|F|Es una lista de exposición: recoge sucesos y vías de exposición, no síntomas. Confundirlas es una trampa PIR.",
      "Los cribados suelen dar cifras más altas que las entrevistas diagnósticas.|V"
    ],
    q: [
      "Una mujer acude a su médica de familia por insomnio cuatro meses después de un atraco con cuchillo y responde «sí» a cuatro preguntas del PC-PTSD-5. ¿Qué procede?|Derivarla a una evaluación especializada|Diagnosticar TEPT y empezar el tratamiento|Descartar TEPT porque no hay pesadillas|Un cribado positivo no es un diagnóstico, pero justifica una evaluación completa con entrevista.",
      "¿Qué información recoge la LEC-5 para cada suceso?|Cómo se expuso la persona|Cuánto malestar causa hoy|Con qué frecuencia lo recuerda|Indica si le ocurrió, lo presenció, supo que le ocurrió a alguien cercano o formó parte de su trabajo.",
      "¿Por qué un buen cribado prefiere pecar de inclusivo?|Para no pasar por alto casos reales|Para confirmar antes el diagnóstico|Para reducir el número de derivaciones|Se acepta derivar a algunas personas que luego no cumplen criterios a cambio de no dejar fuera a quien sí los cumple.",
      "Un estudio halla un 15,7 % de probable TEPT tras la DANA con un cuestionario. ¿Cómo debe leerse?|Como casos probables por confirmar|Como prevalencia diagnóstica real|Como trastorno de estrés agudo|Se obtuvo con cribados y cuestionarios, no con entrevistas, que suelen dar cifras más bajas."
    ],
    inc: [
      "Sobre la exposición y el cribado|La LEC-5 permite diagnosticar el TEPT|El PC-PTSD-5 tiene cinco preguntas de sí o no|La exposición múltiple es la norma|La LEC-5 no diagnostica nada: registra sucesos y vías de exposición y ayuda a elegir el suceso índice."
    ],
    seq: [],
    cls: [] },
  { t: "Entrevistas: CAPS-5, SCID-5 y EGS-R",
    tip: "La entrevista clínica estructurada es el método de referencia para diagnosticar el TEPT. La CAPS-5 (Weathers et al., 2013/2018) es el patrón oro, con 30 ítems y una gravedad de 0 a 4 por síntoma que combina frecuencia e intensidad. La SCID-5 recorre muchos trastornos y evalúa la comorbilidad, pero da poco detalle de gravedad. La EGS-R de Echeburúa et al. (2016) es una entrevista española de 21 ítems validada en víctimas.",
    v: [
      "CAPS-5=Entrevista de referencia para el TEPT del DSM-5, con 30 ítems",
      "Gravedad de 0 a 4=Puntuación de cada síntoma de la CAPS-5 que combina frecuencia e intensidad",
      "Umbral de presencia=En la CAPS-5, un síntoma cuenta desde una puntuación de 2 (moderado)",
      "Regla diagnóstica del DSM-5=Al menos 1 de intrusión, 1 de evitación, 2 de ánimo y 2 de alerta",
      "SCID-5=Entrevista para los principales trastornos del DSM-5 que valora la comorbilidad",
      "EGS-R=Entrevista estructurada española de 21 ítems adaptada al DSM-5",
      "CAPS-CA-5=Versión de la entrevista de referencia adaptada a niños y adolescentes",
      "Entrevista estructurada=Método de referencia que liga cada síntoma al suceso y reduce errores"
    ],
    g: [
      "La CAPS-5 tiene ___ ítems.|30|20|21",
      "Los datos de la EGS-R proceden de 526 víctimas de agresión sexual o violencia ___.|familiar|laboral|escolar",
      "La consistencia interna de la EGS-R es un alfa de ___.|0,91|0,78|1,27",
      "El análisis factorial confirmatorio de la EGS-R apoya los ___ núcleos del DSM-5.|cuatro|tres|seis",
      "La principal ventaja de la SCID-5 en el TEPT es que evalúa a la vez la ___.|comorbilidad|simulación|exposición"
    ],
    tf: [
      "En la CAPS-5, frecuencia e intensidad se puntúan por separado y nunca se combinan.|F|El clínico las combina en una única puntuación de gravedad de 0 a 4 por síntoma.",
      "La CAPS-5 da a la vez un diagnóstico y una puntuación total de gravedad útil antes y después del tratamiento.|V",
      "La SCID-5 es una entrevista específica del trauma con gran detalle sobre la gravedad de cada síntoma.|F|No es específica del trauma: recorre muchos trastornos y da menos detalle sobre la gravedad.",
      "La EGS-R es más breve que la CAPS-5.|V"
    ],
    q: [
      "Una psicóloga necesita confirmar un TEPT y cuantificar su gravedad para compararla al final de la terapia. ¿Qué instrumento elige?|La CAPS-5|La PCL-5|La LEC-5|La CAPS-5 es la entrevista de referencia y da a la vez diagnóstico y gravedad total. La PCL-5 es un autoinforme.",
      "¿Desde qué puntuación se considera presente un síntoma en la CAPS-5?|Desde 2, moderado|Desde 1, leve|Desde 3, grave|Cada síntoma se puntúa de 0 a 4 y se considera presente desde una puntuación de 2 (moderado).",
      "Si interesa diagnosticar el TEPT y a la vez detectar otros trastornos, ¿qué entrevista conviene?|La SCID-5|La EGS-R|La CAPS-CA-5|La SCID-5 recorre los principales trastornos del DSM-5 en módulos, lo que permite valorar la comorbilidad.",
      "¿Qué ventaja ofrece la entrevista estructurada frente al autoinforme?|Permite distinguir intrusión de rumiación|Es más rápida, barata y fácil de repetir|No exige formación ni tiempo al evaluador|Permite pedir ejemplos y ligar cada síntoma al suceso. A cambio exige más tiempo y formación."
    ],
    inc: [
      "Sobre la EGS-R|Tiene los mismos 30 ítems que la CAPS-5|Se validó en víctimas de violencia|Apoya los cuatro núcleos del DSM-5|La EGS-R tiene 21 ítems y es más breve que la CAPS-5, que tiene 30."
    ],
    seq: [],
    cls: [
      "Tipo de instrumento|Entrevista: CAPS-5; SCID-5; EGS-R; CAPS-CA-5|Autoinforme: PCL-5; IES-R; ITQ; EGEP"
    ] },
  { t: "Autoinformes: PCL-5, IES-R, ITQ y EGEP",
    tip: "Los autoinformes son rápidos, baratos y fáciles de repetir, ideales para cribar, investigar y seguir el tratamiento, pero no sustituyen a la entrevista. La PCL-5 tiene 20 ítems, uno por síntoma del DSM-5, con un total de 0 a 80. La IES-R amplía la escala de Horowitz con la hiperactivación. El ITQ (Cloitre et al., 2018) evalúa el TEPT y el TEPT complejo de la CIE-11, que son excluyentes. La EGEP es un instrumento español.",
    v: [
      "PCL-5=Autoinforme de 20 ítems, uno por síntoma del DSM-5, con un total de 0 a 80",
      "IES-R=Escala de Weiss y Marmar que añade la hiperactivación a la de Horowitz",
      "ITQ=Autoinforme de 18 ítems para TEPT y TEPT complejo de la CIE-11",
      "Alteraciones de la autoorganización=Desregulación afectiva, autoconcepto negativo y dificultades relacionales",
      "EGEP=Instrumento español que evalúa sucesos, síntomas y funcionamiento",
      "ADNM=Autoinforme para el trastorno de adaptación, sin exigir el criterio A",
      "CPSS-5=Autoinforme de síntomas de TEPT para niños y adolescentes",
      "ITQ-CA=Versión para menores del cuestionario ligado a la CIE-11"
    ],
    g: [
      "En el ITQ, un grupo se considera presente con 2 o más puntos en al menos ___ de sus ítems.|uno|dos|tres",
      "La IES-R tiene ___ ítems.|22|20|18",
      "La escala original de Horowitz (1979) medía intrusión y ___.|evitación|hiperactivación|disociación",
      "La PCL-5 puntúa cada ítem de 0 a 4, con un total de 0 a ___.|80|20|100",
      "El ITQ incluye, además de los ítems de síntomas, varios ítems de ___ funcional.|deterioro|riesgo|historial"
    ],
    tf: [
      "La PCL-5 es una entrevista estructurada para el diagnóstico del TEPT.|F|Es un autoinforme. Considerarla una entrevista es una trampa PIR típica. La entrevista de referencia es la CAPS-5.",
      "El ITQ está ligado al DSM-5 y evalúa sus cuatro grupos de síntomas.|F|Está ligado a la CIE-11: evalúa sus tres grupos de TEPT y las alteraciones de la autoorganización.",
      "La IES-R es anterior al DSM-5 y no recoge los cuatro grupos actuales.|V",
      "Los puntos de corte de la PCL-5 varían según la población.|V"
    ],
    q: [
      "Un estudio tras una inundación evalúa sucesos vividos, síntomas y funcionamiento con un instrumento español. ¿Cuál es?|La EGEP|La IES-R|El ITQ|La EGEP es española y evalúa sucesos, síntomas y funcionamiento. La IES-R mide el impacto del suceso, y el ITQ, la CIE-11.",
      "En el ITQ, una persona tiene presentes los grupos de TEPT y de autoorganización, con deterioro en ambos. ¿Qué diagnóstico CIE-11 recibe?|Solo TEPT complejo|TEPT y TEPT complejo|Solo TEPT con disociación|Los dos diagnósticos son excluyentes: quien cumple TEPT complejo recibe solo ese diagnóstico.",
      "¿Qué grupo de síntomas añadió la IES-R a la escala original de Horowitz?|Hiperactivación|Embotamiento afectivo|Disociación peritraumática|Horowitz (1979) medía intrusión y evitación. Weiss y Marmar añadieron la hiperactivación.",
      "¿Cuántos ítems de síntomas de TEPT incluye el ITQ y cómo se reparten?|Seis, dos por cada grupo|Veinte, uno por síntoma|Nueve, tres por cada grupo|Seis ítems de TEPT (reexperimentación, evitación y amenaza actual) y otros seis de autoorganización."
    ],
    inc: [
      "Sobre los autoinformes|Sustituyen a la entrevista para el diagnóstico|Son ideales para el seguimiento del tratamiento|Dependen de cómo entiende la persona cada pregunta|Son rápidos y fáciles de repetir, pero no sustituyen a la entrevista para el diagnóstico."
    ],
    seq: [],
    cls: [
      "Grupo del ITQ|TEPT: reexperimentación; evitación; sensación de amenaza actual|Autoorganización: desregulación afectiva; autoconcepto negativo; dificultades relacionales"
    ] },
  { t: "Simulación, seguimiento del cambio y uso clínico",
    tip: "En contextos de compensación económica, litigios o procedimientos penales hay que evaluar siempre la simulación, aunque no sea frecuente en clínica. Ningún indicio aislado la prueba: se combinan entrevista, escalas de validez como las del MMPI-2-RF e información de otras fuentes. La PCL-5 periódica sigue el cambio y la CAPS-5 final comprueba si se mantiene el diagnóstico, porque se puede mejorar mucho y seguir cumpliendo criterios.",
    v: [
      "Simulación=Fingir o exagerar síntomas ante un incentivo externo",
      "MMPI-2-RF=Inventario amplio cuyas escalas de validez detectan sobredeclaración",
      "Síntomas «de manual»=Relato muy literal y pobre en ejemplos concretos, indicio de simulación",
      "Incoherencia entre fuentes=Lo informado no coincide con lo observado o con otros informes",
      "Seguimiento del cambio=Medir la gravedad al inicio, durante y al final para ajustar la terapia",
      "Factores de mantenimiento=Evitación, valoraciones negativas y apoyo social que orientan el tratamiento",
      "Medidas psicofisiológicas=Reactividad cardiaca ante un relato grabado, propia de la investigación",
      "Riesgo suicida=Aspecto que se evalúa siempre dentro de la comorbilidad y el riesgo"
    ],
    g: [
      "En contextos de compensación económica, litigios o seguros hay un ___ externo para exagerar síntomas.|incentivo|control|límite",
      "Los protocolos centrados en el trauma suelen aplicar la ___ de forma periódica, a menudo cada semana.|PCL-5|CAPS-5|LEC-5",
      "Repetir la ___ al final del tratamiento permite comprobar si se mantiene el diagnóstico.|CAPS-5|PCL-5|LEC-5",
      "Las escalas de validez del MMPI-2-RF detectan la sobredeclaración de síntomas raros o ___.|improbables|crónicos|leves",
      "Etiquetar por error a una víctima real como ___ causa un daño considerable.|simuladora|resiliente|disociativa"
    ],
    tf: [
      "La simulación es frecuente en la práctica clínica con pacientes con TEPT.|F|No es frecuente en clínica. En contextos de compensación o litigio, sin embargo, hay que evaluarla siempre.",
      "Un relato de síntomas muy literal y con pocos ejemplos concretos basta para concluir que hay simulación.|F|Ningún indicio aislado prueba la simulación: hay que combinar entrevista, escalas de validez y otras fuentes.",
      "Puede haber una mejoría clínica clara aunque la persona siga cumpliendo criterios de TEPT.|V",
      "Las medidas psicofisiológicas se usan en investigación, pero no forman parte de la práctica clínica habitual.|V"
    ],
    q: [
      "Un hombre que reclama una indemnización dice no poder salir de casa, pero los informes laborales describen que trabaja con normalidad. ¿Qué indica este dato?|Una incoherencia entre fuentes|Un síntoma de evitación grave|Una prueba de que simula|Es un indicio de posible simulación, pero ningún indicio aislado la prueba. Hay que combinar varias fuentes.",
      "A mitad de terapia, la PCL-5 de una paciente ha bajado de forma clara, pero sigue evitando la gasolinera donde la atracaron. ¿Qué hace la psicóloga?|Centra las sesiones siguientes en esa evitación|Da el alta porque la puntuación ha mejorado|Repite la LEC-5 para buscar otro suceso índice|La evaluación acompaña todo el tratamiento y orienta los objetivos, como la evitación que se mantiene.",
      "En una evaluación completa del TEPT, ¿qué se evalúa siempre dentro de la comorbilidad y el riesgo?|El riesgo suicida|La reactividad cardiaca|La simulación|Además de la depresión y el consumo de sustancias, el riesgo suicida se evalúa siempre.",
      "¿Qué combinación es la adecuada para valorar una posible simulación?|Entrevista, escalas de validez y otras fuentes|Un autoinforme de síntomas aplicado dos veces|Medidas psicofisiológicas en la primera sesión|Ningún indicio aislado basta: se combinan entrevista, autoinformes con escalas de validez e información externa."
    ],
    inc: [
      "Sobre la evaluación del TEPT en la clínica|La evaluación termina cuando se confirma el diagnóstico|La PCL-5 periódica permite ajustar la intervención|El diagnóstico especifica si hay expresión retardada|La evaluación no termina con el diagnóstico: acompaña todo el tratamiento con medidas repetidas."
    ],
    seq: [
      "Secuencia de una evaluación completa del TEPT|Exposición y suceso índice>Cribado>Diagnóstico con entrevista>Gravedad y deterioro>Comorbilidad y riesgo>Factores de mantenimiento>Seguimiento"
    ],
    cls: [] }
] },
{ n: 15, t: "Psicoterapias centradas en el trauma", cap: 6, pir: "alta", mods: [
  { t: "Exposición prolongada de Foa",
    tip: "La exposición prolongada de Foa se basa en la teoría del procesamiento emocional (Foa y Kozak, 1986): hay que activar la red de miedo y aportar información incompatible con ella. Desde el aprendizaje, la extinción es un nuevo aprendizaje inhibitorio, no un borrado, y por eso el miedo puede volver. El protocolo tiene 8–15 sesiones de unos 90 minutos, con exposición en vivo jerarquizada y exposición imaginal grabada. Obtiene 1++/A en la revisión española.",
    v: [
      "Exposición prolongada=Protocolo de Foa de 8 a 15 sesiones de unos 90 minutos",
      "Información incompatible=Lo que la persona comprueba y contradice la red de miedo activada",
      "Jerarquía=Lista de situaciones evitadas, ordenada de menor a mayor malestar",
      "Reentrenamiento de la respiración=Respiración lenta para manejar la activación, sin ser el núcleo",
      "Exposición en vivo=Afrontar por orden situaciones evitadas que son objetivamente seguras",
      "USA=Escala de 0 a 100 con la que se ordenan las situaciones de la jerarquía",
      "Exposición imaginal=Narrar el suceso en primera persona y en presente, con los ojos cerrados",
      "Procesamiento posterior=Comentar lo surgido tras narrar, como culpa, vergüenza o detalles evitados"
    ],
    g: [
      "Las sesiones de la exposición prolongada duran unos ___ minutos.|90|50|60",
      "La narración imaginal se ___ para que la persona la escuche entre sesiones.|graba|resume|escribe",
      "El reentrenamiento de la ___ ayuda a manejar la activación, pero no es el núcleo de la terapia.|respiración|atención|relajación",
      "En la revisión de Fonseca-Pedrero et al. (2021), la EP obtiene un nivel ___.|1++/A|1+/A|D",
      "La teoría del procesamiento emocional fue formulada por Foa y ___ (1986).|Kozak|Resick|Brewin"
    ],
    tf: [
      "En la exposición prolongada, la narración imaginal se hace en tercera persona y en pasado.|F|Se narra en primera persona y en presente, con los ojos cerrados, varias veces en la misma sesión.",
      "La jerarquía de exposición en vivo incluye solo situaciones evitadas que son objetivamente seguras.|V",
      "La exposición prolongada se basa en la teoría de la representación dual de Brewin.|F|Se basa en el procesamiento emocional de Foa y Kozak. Atribuir a Foa la representación dual es una trampa PIR.",
      "El protocolo de exposición prolongada suele constar de 8 a 15 sesiones.|V"
    ],
    q: [
      "Un hombre de 34 años no conduce desde un accidente en un cruce hace ocho meses, tiene pesadillas y da rodeos para evitar esa calle. ¿Qué terapia encaja como primera elección?|La exposición prolongada|La inoculación de estrés|Un debriefing individual|En el PIR 2026, un TEPT tras un accidente de tráfico se resolvía con exposición prolongada, con 1++/A en la revisión española.",
      "En la jerarquía de un caso de accidente, ¿qué situación iría al final?|Pasar por el cruce del accidente|Sentarse en el coche parado|Ir de copiloto por una calle tranquila|Las situaciones se ordenan por USA: pasar por el cruce del accidente tenía 90, y sentarse en el coche parado, 35.",
      "¿Qué dos condiciones exige el procesamiento emocional para modificar la red de miedo?|Activarla y aportar información incompatible|Relajarse y evitar los recordatorios|Escribir el relato y leerlo al terapeuta|La persona comprueba que recordar no es revivir, que el malestar se tolera y que lo evitado ya no es peligroso.",
      "Tras una exposición imaginal aparece el pensamiento «debí frenar antes». ¿En qué componente se trabaja?|En el procesamiento posterior|En la psicoeducación inicial|En la exposición en vivo|Tras cada exposición imaginal se comenta lo que ha surgido, como la culpa o los detalles que antes se evitaban."
    ],
    inc: [
      "Sobre la exposición prolongada|La respiración lenta es el núcleo de la terapia|La narración se hace en primera persona y en presente|La jerarquía se ordena con unidades subjetivas de ansiedad|El reentrenamiento de la respiración ayuda en el día a día, pero no es el núcleo de la terapia."
    ],
    seq: [
      "Jerarquía de exposición en vivo tras un accidente de tráfico|Ver fotos de coches>Sentarse en el coche parado>Ir de copiloto por una calle tranquila>Conducir por una calle tranquila>Conducir por una avenida>Pasar por el cruce del accidente"
    ],
    cls: [] },
  { t: "Terapia de procesamiento cognitivo de Resick",
    tip: "La TPC de Resick parte de una teoría socio-cognitiva: el trauma choca con las creencias previas y la persona resuelve el choque por asimilación, acomodación o sobreacomodación. La meta es la acomodación, y para ello se trabajan los puntos de estancamiento, como la culpa por el suceso o las generalizaciones extremas. Son 12 sesiones con declaración de impacto, hojas ABC, diálogo socrático y cinco temas. Obtiene 1+/A en la revisión española.",
    v: [
      "Foco de la TPC=Creencias y significados del trauma, frente al recuerdo en la EP",
      "Meta de la TPC=Acomodación: ajustar las creencias de forma equilibrada",
      "Cinco temas=Seguridad, confianza, poder y control, estima e intimidad",
      "Punto de estancamiento=Creencia que bloquea la recuperación, como culparse del suceso",
      "Declaración de impacto=Escrito inicial sobre por qué ocurrió el suceso y cómo cambió las creencias",
      "Hojas ABC=Registros que relacionan sucesos, pensamientos y emociones",
      "Diálogo socrático=Preguntas con las que el terapeuta cuestiona las creencias que bloquean",
      "TPC-A=Versión de la terapia que añade un relato escrito del trauma"
    ],
    g: [
      "El protocolo estándar de la TPC tiene ___ sesiones.|12|8|15",
      "«El mundo es justo, así que algo haría yo para merecerlo» es un ejemplo de ___.|asimilación|acomodación|sobreacomodación",
      "«Nadie es de fiar, ningún lugar es seguro» es un ejemplo de ___.|sobreacomodación|asimilación|acomodación",
      "La TPC parte de una teoría ___ del TEPT.|socio-cognitiva|psicodinámica|neurobiológica",
      "En la segunda mitad, la TPC recorre cinco temas: seguridad, confianza, poder y control, estima e ___.|intimidad|identidad|integridad"
    ],
    tf: [
      "La TPC parte de la teoría bifactorial de Mowrer.|F|Parte de una teoría socio-cognitiva: el trauma choca con las creencias previas sobre uno mismo, los demás y el mundo.",
      "En la TPC, el terapeuta cuestiona los puntos de estancamiento mediante diálogo socrático.|V",
      "La TPC solo puede aplicarse si incluye un relato escrito del trauma.|F|La versión TPC-A añade el relato escrito, pero la terapia también se aplica sin él.",
      "Las hojas ABC relacionan sucesos, pensamientos y emociones.|V"
    ],
    q: [
      "Tras una agresión sexual, una paciente escribe «si no hubiera bebido, no habría pasado». En la TPC, ¿cómo se clasifica?|Punto de estancamiento por asimilación|Acomodación equilibrada de creencias|Recuerdo intrusivo del criterio B|Culparse del suceso es el punto de estancamiento típico de la asimilación, como se preguntó en el PIR 2026.",
      "La misma paciente afirma «no puedo confiar en ningún hombre». ¿Qué proceso refleja?|Sobreacomodación|Asimilación de la culpa|Acomodación equilibrada|Es una generalización extrema. El trabajo en terapia busca matizarla hacia una prudencia proporcionada.",
      "¿En qué se diferencia sobre todo la TPC de la exposición prolongada?|En su foco en creencias y significados|En que trata el TEPT con un protocolo breve|En que es una terapia cognitivo-conductual|Las dos son TCC breves centradas en el trauma. La TPC se centra en las creencias, y la EP, en el recuerdo y lo evitado.",
      "¿Cómo se aborda en la TPC la culpa de una paciente agredida?|Con preguntas sobre quién decidió agredir|Rebatiéndola de forma directa y firme|Con exposición en vivo a la calle del suceso|No se discute de forma directa: el diálogo socrático desplaza la culpa hacia quien cometió la agresión."
    ],
    inc: [
      "Sobre la terapia de procesamiento cognitivo|Su técnica clave es la exposición imaginal grabada|Empieza con una declaración de impacto|Usa hojas ABC para relacionar sucesos y emociones|La exposición imaginal grabada es propia de la EP de Foa. La TPC trabaja puntos de estancamiento con hojas ABC."
    ],
    seq: [
      "Temas de la segunda mitad de la TPC|Seguridad>Confianza>Poder y control>Estima>Intimidad"
    ],
    cls: [
      "Terapia|Exposición prolongada: Foa; red de miedo; exposición imaginal y en vivo; 8–15 sesiones|Procesamiento cognitivo: Resick; teoría socio-cognitiva; hojas ABC; 12 sesiones"
    ] },
  { t: "Terapia cognitiva de Ehlers y Clark y EMDR",
    tip: "La terapia cognitiva de Ehlers y Clark (2000) actúa sobre la sensación de amenaza actual: modifica las valoraciones negativas, actualiza los puntos calientes de la memoria, enseña a discriminar desencadenantes, visita el lugar y retira las conductas de seguridad, en hasta unas 12 sesiones. El EMDR de Shapiro (1989) combina el recuerdo con estimulación bilateral en 8 fases. Es eficaz, pero no solo por los movimientos oculares, que añaden un efecto moderado (Lee y Cuijpers, 2013).",
    v: [
      "Visitar el lugar=Técnica que ayuda a situar el suceso en el pasado",
      "Puntos calientes=Momentos de máximo malestar del recuerdo que se actualizan con información nueva",
      "Discriminar desencadenantes=Distinguir el «entonces» del «ahora» cuando un estímulo dispara el recuerdo",
      "Conductas de seguridad=Estrategias que impiden comprobar que la amenaza ya no existe",
      "EMDR=Terapia de Shapiro (1989) en 8 fases que combina recuerdo y estimulación bilateral",
      "Estimulación bilateral=Movimientos oculares, sonidos o toques alternos mientras se evoca el recuerdo",
      "Memoria de trabajo (EMDR)=Una tarea simultánea haría el recuerdo menos vívido y menos intenso",
      "Lee y Cuijpers (2013)=Metaanálisis que halló un efecto moderado de los movimientos oculares"
    ],
    g: [
      "El EMDR fue propuesto por Shapiro en ___.|1989|1986|2000",
      "Según Ehlers y Clark, el TEPT persiste cuando el trauma produce una sensación de amenaza ___.|actual|pasada|difusa",
      "En la terapia cognitiva, ___ el lugar del trauma ayuda a situar el suceso en el pasado.|visitar|evitar|imaginar",
      "Según Lee y Cuijpers (2013), los movimientos oculares añaden un efecto de d ≈ ___ en estudios clínicos.|0,41|0,91|0,83",
      "El componente central del EMDR es mantener el recuerdo en mente, algo que comparte con la ___.|exposición|relajación|hipnosis"
    ],
    tf: [
      "La eficacia del EMDR se debe sobre todo a los movimientos oculares.|F|Su componente central es mantener el recuerdo, como en la exposición. Los movimientos añaden un efecto moderado.",
      "En la terapia de Ehlers y Clark se buscan los momentos de máximo malestar del recuerdo y se les añade información actual.|V",
      "El mecanismo por el que actúan los movimientos oculares del EMDR ya está establecido.|F|Sigue en debate. La hipótesis de la memoria de trabajo es una explicación propuesta, no demostrada.",
      "En el EMDR, la estimulación bilateral puede hacerse con sonidos o toques alternos.|V"
    ],
    q: [
      "Un hombre que sufrió un atraco en un portal siente pánico al oír unas llaves a su espalda. En terapia aprende a fijarse en las diferencias entre la situación actual y la de entonces. ¿Qué técnica es?|Discriminar los desencadenantes|Actualizar los puntos calientes|Instalar una creencia positiva|Es una técnica de la terapia cognitiva de Ehlers y Clark para distinguir el «entonces» del «ahora».",
      "Una paciente recuerda «creí que iba a morir» y añade «pero sobreviví y estoy a salvo». ¿Qué técnica se aplica?|Actualizar los puntos calientes|Discriminar los desencadenantes|Detectar un punto de estancamiento|Se añade al momento de máximo malestar la información que hoy conoce y que entonces no tenía.",
      "¿Qué fase del EMDR sigue inmediatamente a la desensibilización?|La instalación|El examen corporal|La evaluación|Las fases son historia, preparación, evaluación, desensibilización, instalación, examen corporal, cierre y reevaluación.",
      "Según la hipótesis de la memoria de trabajo, ¿por qué ayudarían los movimientos oculares?|La tarea simultánea resta viveza al recuerdo|Sincronizan la actividad de ambos hemisferios|Provocan una relajación muscular profunda|Recordar mientras se hace una tarea que consume recursos haría el recuerdo menos vívido e intenso. El mecanismo sigue en debate."
    ],
    inc: [
      "Sobre la terapia cognitiva y el EMDR|La TC fomenta las conductas de seguridad|El EMDR sigue un protocolo estructurado de 8 fases|La terapia cognitiva dura hasta unas 12 sesiones|La terapia cognitiva ayuda a abandonar las conductas de seguridad, que impiden comprobar que la amenaza ya no existe."
    ],
    seq: [
      "Fases del EMDR|Historia>Preparación>Evaluación>Desensibilización>Instalación>Examen corporal>Cierre>Reevaluación"
    ],
    cls: [
      "Terapia|Terapia cognitiva: puntos calientes; discriminar desencadenantes; visitar el lugar|EMDR: estimulación bilateral; instalación de una creencia positiva; examen corporal"
    ] },
  { t: "NET, escritura terapéutica y comparación entre terapias",
    tip: "La NET de Schauer, Neuner y Elbert se diseñó para traumas múltiples, como los de los refugiados, y organiza la biografía en una línea de vida. La WET de Sloan y Marx tiene 5 sesiones de escritura y no es inferior a la TPC ni a la EP. Lewis et al. (2020) sitúan la TPC, la terapia cognitiva y la EP como las de mayor evidencia. El abandono medio es del 16 %, sin empeoramiento sistemático, aunque mejorar no siempre es dejar de cumplir criterios.",
    v: [
      "NET=Terapia de exposición narrativa para traumas múltiples, con una línea de vida",
      "Línea de vida=Biografía con acontecimientos positivos y traumáticos situados en su tiempo",
      "WET=Terapia de exposición escrita de 5 sesiones, de Sloan y Marx",
      "No inferioridad=Resultado que no es peor que el del tratamiento de comparación",
      "Terapia centrada en el presente=Aborda problemas actuales sin trabajar el recuerdo traumático",
      "Lewis et al. (2020)=Metaanálisis en red de 114 ECA sobre terapias para el TEPT",
      "Inoculación de estrés=Entrenamiento de Meichenbaum en afrontamiento de la ansiedad",
      "Abandono medio=16 % en los ensayos controlados de terapias para el TEPT"
    ],
    g: [
      "En el ensayo de Sloan et al. (2023), el abandono fue del 12,5 % con WET frente al ___ con EP.|35,6 %|16 %|60 %",
      "La WET ha mostrado no inferioridad frente a la TPC y frente a la ___.|EP|NET|TCC",
      "La terapia centrada en el presente nació como condición de control ___ en los ensayos.|activo|pasivo|placebo",
      "Cusack et al. (2016) calificaron de ___ la evidencia para el EMDR y la NET.|moderada|elevada|limitada",
      "La revisión española asigna un grado de recomendación ___ a Seeking Safety y a la inoculación de estrés.|D|A|B"
    ],
    tf: [
      "La NET se diseñó sobre todo para personas con un único trauma reciente.|F|Se diseñó para traumas múltiples, en especial refugiados y supervivientes de guerra.",
      "El metaanálisis en red de Lewis, Roberts, Andrew, Starling y Bisson (2020) incluyó 114 ensayos controlados.|V",
      "El abandono medio del 16 % muestra que la exposición retraumatiza a buena parte de los pacientes.|F|Un 16 % es un abandono bajo, y no hay pruebas de empeoramiento sistemático con la exposición.",
      "La NET organiza la biografía como una línea de vida con sucesos positivos y traumáticos.|V"
    ],
    q: [
      "Un refugiado ha sufrido varios sucesos traumáticos durante la guerra y la huida. ¿Qué terapia se diseñó para casos así?|La terapia de exposición narrativa|La terapia de exposición escrita|La terapia centrada en el presente|La NET se diseñó para traumas múltiples y reconstruye la biografía completa como una línea de vida.",
      "¿Qué terapia consiste en un protocolo de solo 5 sesiones de escritura sobre el trauma?|La WET|La NET|La TPC-A|La WET de Sloan y Marx mostró no inferioridad frente a la TPC (2018) y frente a la EP (2023).",
      "¿Qué terapia nació como condición de control activo en los ensayos y hoy sugiere la VA/DoD?|La centrada en el presente|La inoculación de estrés|Seeking Safety|Aborda problemas actuales sin trabajar el recuerdo traumático. Apareció en el PIR 2026 como control activo.",
      "¿Qué abandono medio hallaron Lewis, Roberts, Gibson y Bisson (2020) en los ensayos de terapias para el TEPT?|16 %|35,6 %|12,5 %|El 35,6 % y el 12,5 % son los abandonos de la EP y de la WET en el ensayo de Sloan et al. (2023)."
    ],
    inc: [
      "Sobre la comparación entre terapias|El EMDR tiene la evidencia más alta según Cusack|TPC, terapia cognitiva y EP son las de mayor evidencia|El EMDR produce un efecto clínicamente importante|Cusack et al. (2016) calificaron de alta la evidencia de la exposición, la TPC y la terapia cognitiva, y de moderada la del EMDR."
    ],
    seq: [],
    cls: [
      "Calidad de la evidencia según Cusack et al. (2016)|Alta: exposición; TPC; terapia cognitiva; TCC mixta|Moderada: EMDR; NET"
    ] }
] },
{ n: 16, t: "Intervención temprana, fármacos y guías clínicas", cap: 6, pir: "alta", mods: [
  { t: "Primeros auxilios psicológicos y el fracaso del debriefing",
    tip: "La mayoría de los expuestos sigue una trayectoria de resiliencia (≈65,7 %) o se recupera sin ayuda especializada (≈20,8 %). La revisión Cochrane de Rose et al. (2002) mostró que el debriefing de sesión única no previene el TEPT, y en un ensayo el grupo que lo recibió tenía más TEPT al año. Lo indicado son los primeros auxilios psicológicos de Hobfoll et al. (2007) y después vigilar, cribar y tratar, con TCC breve desde las 2–4 semanas si hay síntomas importantes.",
    v: [
      "Debriefing psicológico=Sesión única tras el trauma para relatarlo con detalle, que no previene el TEPT",
      "Primeros auxilios psicológicos=Apoyo práctico y humano inicial, que no es una terapia",
      "Hobfoll et al. (2007)=Autores de los cinco principios de la intervención inicial",
      "Rose et al. (2002)=Revisión Cochrane que desaconsejó la intervención grupal o individual de sesión única",
      "Vigilar, cribar y tratar=Seguimiento de los afectados y tratamiento solo de quien mantiene síntomas",
      "Conexión=Principio de restablecer el apoyo social, con un apoyo empírico especialmente sólido",
      "Esperanza=Principio de mantener expectativas realistas de mejora",
      "Autoeficacia=Principio de recuperar el control implicando a los afectados en tareas"
    ],
    g: [
      "La revisión Cochrane sobre el debriefing es de Rose, Bisson, Churchill y ___ (2002).|Wessely|Hobfoll|Brewin",
      "Tras los primeros auxilios psicológicos, la estrategia es vigilar, ___ y tratar.|cribar|esperar|informar",
      "Ofrecer información clara y un espacio tranquilo responde al principio de ___.|calma|conexión|esperanza",
      "Ayudar a localizar a los familiares responde al principio de ___.|conexión|calma|seguridad",
      "Implicar a los afectados en tareas concretas responde al principio de ___.|eficacia|calma|esperanza"
    ],
    tf: [
      "El problema del debriefing es que hablar del trauma es perjudicial en sí mismo.|F|No es que hablar sea malo: forzar a todos a relatarlo de inmediato y en una sola sesión no ayuda y puede perjudicar.",
      "Si aparece el TEPT, las terapias centradas en el trauma están indicadas con independencia del tiempo transcurrido.|V",
      "Los primeros auxilios psicológicos son una terapia breve para prevenir el TEPT.|F|No son una terapia, sino una forma de apoyo práctico y humano basada en cinco principios.",
      "Explicar que la mayoría de los afectados se recupera responde al principio de esperanza.|V"
    ],
    q: [
      "Tras el incendio de un edificio, ¿qué actuación inicial es la recomendada con los vecinos?|Mantas, información y contacto con familias|Una sesión grupal para relatar lo vivido|Derivar a todos a terapia de exposición|Se aplican los primeros auxilios psicológicos sin pedir el relato, y después se hace seguimiento y cribado.",
      "Un afectado por un atentado consulta dos años después con TEPT y cree que ya es tarde para tratarlo. ¿Qué se le indica?|Terapia centrada en el trauma|Solo seguimiento sin intervenir|Fármacos como primera elección|Nunca es demasiado tarde: el tratamiento de elección no depende del tiempo transcurrido (PIR 2025).",
      "¿Qué resultado se observó en uno de los ensayos de la revisión de Rose et al. (2002)?|Más TEPT al año con debriefing|Menos TEPT al mes con debriefing|Igual TEPT con debriefing grupal|El grupo que recibió debriefing presentaba más TEPT al año. Los autores pidieron que cesara el obligatorio.",
      "¿Qué principio de Hobfoll et al. (2007) tiene un apoyo empírico especialmente sólido?|La conexión|La calma|La esperanza|La falta de apoyo social es uno de los predictores más potentes del TEPT (Brewin et al., 2000)."
    ],
    inc: [
      "Sobre los principios de Hobfoll et al. (2007)|Incluyen relatar el suceso con todo detalle|Incluyen promover la sensación de seguridad|Incluyen la autoeficacia y la eficacia comunitaria|Forzar el relato detallado es propio del debriefing. Los principios son seguridad, calma, eficacia, conexión y esperanza."
    ],
    seq: [
      "Estrategia tras un suceso traumático colectivo|Primeros auxilios psicológicos>Seguimiento de los afectados>Cribado de quienes mantienen síntomas>Terapia centrada en el trauma"
    ],
    cls: [
      "Intervención inicial|Recomendada: primeros auxilios psicológicos; seguimiento; cribado|Desaconsejada: debriefing de sesión única; relato obligatorio de lo vivido"
    ] },
  { t: "TEPT complejo: ¿tratamiento por fases o directo?",
    tip: "El TEPT complejo de la CIE-11 añade alteraciones de la autoorganización y su prevalencia probable ronda el 3 %, entre el 0,5 % y el 14 % según la muestra. El modelo por fases propone estabilización, procesamiento e integración, con STAIR de Cloitre como ejemplo. La alternativa es el tratamiento directo con adaptaciones, como formatos intensivos y grounding. No hay pruebas sólidas de que una estabilización larga sea necesaria, y las guías recomiendan terapias centradas en el trauma adaptadas.",
    v: [
      "Modelo por fases=Estabilización previa, procesamiento del trauma e integración",
      "Estabilización=Crear seguridad y entrenar regulación emocional y de relación",
      "STAIR=Entrenamiento de Cloitre en regulación afectiva e interpersonal previo al trauma",
      "Grounding=Anclaje en el presente mediante los sentidos, útil ante la disociación",
      "Formato intensivo=Varias sesiones concentradas en pocos días",
      "Integración=Fase final del modelo por fases: reconstruir la vida y las relaciones",
      "Tratamiento directo adaptado=Terapia centrada en el trauma iniciada pronto y ajustada a cada caso",
      "Alianza terapéutica=Aspecto que el tratamiento directo adaptado cuida de forma especial"
    ],
    g: [
      "El tratamiento directo propone formatos ___, con varias sesiones en pocos días.|intensivos|espaciados|grupales",
      "STAIR fue desarrollado por ___.|Cloitre|Resick|Shapiro",
      "El riesgo que quiere evitar el tratamiento directo es el retraso y la ___.|cronificación|disociación|retraumatización",
      "El argumento del modelo por fases es que una persona muy desregulada podría ___ al exponerse sin herramientas.|desbordarse|disociarse|recuperarse",
      "Una fase breve de preparación puede ser útil, pero no debe convertirse en una espera ___.|indefinida|breve|pactada"
    ],
    tf: [
      "La evidencia demuestra que en el TEPT complejo siempre hace falta una estabilización larga antes de abordar el trauma.|F|No hay pruebas sólidas de que sea necesaria. Darlo por demostrado es una trampa PIR.",
      "Retrasar la terapia centrada en el trauma puede transmitir que la persona es «demasiado frágil».|V",
      "Las terapias centradas en el trauma están contraindicadas en el TEPT complejo.|F|Las guías las recomiendan con las adaptaciones que requiera cada caso.",
      "El TEPT complejo suele seguir a traumas prolongados o repetidos de los que es difícil escapar.|V"
    ],
    q: [
      "Una mujer de 34 años con abusos repetidos en la infancia tiene pesadillas y evitación, se siente «sin valor» y le cuesta mantener amistades. ¿Qué enfoque apoya más la evidencia como norma?|Pocas sesiones de preparación y terapia del trauma|Meses de estabilización antes de los recuerdos|Solo regulación emocional, sin tocar el trauma|Pactar la seguridad y practicar grounding en pocas sesiones y pasar al trauma, sin excluir que algunos necesiten más preparación.",
      "Según el PIR 2025, ¿en qué consiste la estabilización en el TEPT complejo?|Crear seguridad y entrenar habilidades|Procesar los recuerdos más antiguos|Reconstruir la vida y las relaciones|La estabilización precede al procesamiento. Reconstruir la vida corresponde a la fase de integración.",
      "¿Qué adaptación propone el tratamiento directo ante la disociación?|El grounding|El debriefing|La hipnosis|El grounding ancla en el presente mediante los sentidos. También se proponen formatos intensivos.",
      "¿Qué coste se atribuye a retrasar la terapia centrada en el trauma en el TEPT complejo?|Más tiempo con síntomas y más abandono|Más riesgo de desbordamiento emocional|Una alianza peor desde el principio|Además, transmite el mensaje implícito de que la persona es «demasiado frágil» para afrontar su historia."
    ],
    inc: [
      "Sobre el tratamiento directo adaptado|Exige meses de estabilización previa|Propone formatos intensivos|Cuida especialmente la alianza terapéutica|Propone adaptar la terapia en lugar de una estabilización larga, con formatos intensivos y grounding."
    ],
    seq: [
      "Modelo por fases del TEPT complejo|Estabilización>Procesamiento del trauma>Integración"
    ],
    cls: [
      "Enfoque del TEPT complejo|Modelo por fases: primero estabilizar; STAIR; evitar el desbordamiento|Tratamiento directo adaptado: abordar el trauma pronto; formato intensivo; grounding"
    ] },
  { t: "Psicofármacos y tratamientos emergentes",
    tip: "La sertralina y la paroxetina son los únicos fármacos aprobados por la FDA para el TEPT, y la VA/DoD sugiere además la venlafaxina, pero no son la primera elección. Merz et al. (2019) hallaron equivalencia a corto plazo y ventaja de la psicoterapia en el seguimiento. La prazosina no superó al placebo (Raskind et al., 2018). Se desaconsejan las benzodiacepinas y el cannabis. La FDA no aprobó la MDMA asistida en 2024.",
    v: [
      "Sertralina y paroxetina=Únicos fármacos aprobados por la FDA para el TEPT",
      "Venlafaxina=Antidepresivo que la VA/DoD (2023) sugiere además de los aprobados",
      "Prazosina=Antagonista alfa-1 adrenérgico sugerido solo para las pesadillas",
      "Raskind et al. (2018)=Ensayo de 304 participantes sin diferencias del antagonista alfa-1 frente a placebo",
      "Merz et al. (2019)=Metaanálisis con equivalencia a corto plazo y ventaja de la psicoterapia después",
      "Desenmascaramiento funcional=Pérdida del ciego porque los efectos revelan quién recibió el fármaco",
      "Benzodiacepinas=Desaconsejadas porque pueden interferir con el aprendizaje de extinción",
      "MAPP2=Ensayo de fase 3 de MDMA asistida con 104 participantes y d ≈ 0,7"
    ],
    g: [
      "El comité asesor de la FDA votó contra la eficacia de la MDMA asistida por ___.|9–2|10–1|8–3",
      "Alrededor del ___ de los participantes en los ensayos de MDMA la había consumido antes.|40 %|16 %|70 %",
      "Merz et al. (2019) hallaron una ventaja de la psicoterapia en el seguimiento con una DME de ___.|−0,83|0,41|−0,91",
      "Las benzodiacepinas pueden interferir con el aprendizaje de ___ en el que se basa la exposición.|extinción|evitación|condicionamiento",
      "La FDA comunicó que no aprobaba la MDMA asistida el 9 de ___ de 2024.|agosto|junio|septiembre"
    ],
    tf: [
      "Los fármacos son una opción razonable cuando la persona no puede o no quiere hacer psicoterapia.|V",
      "El ensayo de Raskind et al. (2018) confirmó la eficacia de la prazosina para las pesadillas.|F|No halló diferencias frente a placebo en pesadillas ni en sueño. La VA/DoD aún la sugiere, una decisión discutida.",
      "Según Merz et al. (2019), la psicoterapia supera a los fármacos ya a corto plazo.|F|A corto plazo son equivalentes. La ventaja de la psicoterapia aparece en el seguimiento.",
      "La estimulación magnética transcraneal se considera experimental en el TEPT.|V"
    ],
    q: [
      "Un paciente con TEPT pide algo para dormir y su médico duda entre varios fármacos. ¿Qué opción desaconseja la VA/DoD (2023)?|Una benzodiacepina|Prazosina para pesadillas|Sertralina|Las benzodiacepinas no tratan el trastorno y pueden interferir con la extinción en la que se basa la exposición.",
      "¿Qué problema metodológico comprometió el doble ciego en los ensayos de MDMA?|El desenmascaramiento funcional|El abandono masivo de los pacientes|La falta de un grupo con placebo|Los efectos de la MDMA eran tan evidentes que los participantes sabían si la habían recibido.",
      "¿Cómo se suele interpretar la ventaja de la psicoterapia en el seguimiento?|Lo aprendido se mantiene tras terminar|Los fármacos pierden eficacia con el uso|La psicoterapia actúa más deprisa|Una interpretación habitual es que lo aprendido en terapia se mantiene después de terminarla.",
      "¿Qué papel da la VA/DoD (2023) a la prazosina?|Sugerida solo para las pesadillas|Recomendada como tratamiento global|Desaconsejada en cualquier uso|La sugiere para las pesadillas y la desaconseja como tratamiento global, pese al ensayo negativo de Raskind."
    ],
    inc: [
      "Sobre los fármacos en el TEPT|Son el tratamiento de primera elección|Sertralina y paroxetina están aprobadas por la FDA|Ninguno ha demostrado superar a la psicoterapia|La psicoterapia centrada en el trauma va primero. Los fármacos no son la primera elección."
    ],
    seq: [
      "Historia de la MDMA asistida para el TEPT|MAPP1 (2021)>MAPP2 (2023)>Voto en contra del comité asesor (junio de 2024)>No aprobación de la FDA (agosto de 2024)>Carta de la FDA con los motivos (septiembre de 2025)"
    ],
    cls: [
      "Postura de la VA/DoD (2023) sobre fármacos|Sugeridos: sertralina; paroxetina; venlafaxina|Desaconsejados: benzodiacepinas; cannabis; ketamina; risperidona"
    ] },
  { t: "Qué recomiendan las guías y conclusiones del curso",
    tip: "Las guías de NICE (2018), APA (2017), ISTSS (2019), Phoenix Australia (2020) y VA/DoD (2023), y en España la revisión de Fonseca-Pedrero et al. (2021), coinciden en que las psicoterapias individuales centradas en el trauma son la primera línea. La VA/DoD recomienda TPC, EP y EMDR y sugiere terapia cognitiva, terapia centrada en el presente y WET. La idea central del curso es que el trauma es frecuente, pero el TEPT no es la respuesta habitual.",
    v: [
      "NICE NG116=Guía clínica británica sobre el TEPT publicada en 2018",
      "Fonseca-Pedrero et al. (2021)=Revisión española de tratamientos psicológicos empíricamente apoyados",
      "Recomendadas por la VA/DoD=TPC, exposición prolongada y EMDR",
      "Sugeridas por la VA/DoD=Terapia cognitiva, terapia centrada en el presente y WET",
      "Grado D=Recomendación española para Seeking Safety y la inoculación de estrés",
      "Phoenix Australia (2020)=Guía australiana que también sitúa primero las terapias centradas en el trauma",
      "APA (2017)=Guía estadounidense sobre el TEPT que coincide en la primera línea",
      "Primera línea=Lugar que las guías dan a las psicoterapias individuales centradas en el trauma"
    ],
    g: [
      "La guía de la ISTSS sobre el TEPT es de ___.|2019|2017|2018",
      "La revisión española otorga un nivel ___ a la TPC y al EMDR.|1+/A|1++/A|D",
      "La VA/DoD (2023) ___ la terapia cognitiva, la terapia centrada en el presente y la WET.|sugiere|recomienda|desaconseja",
      "Las diferencias entre las guías son de ___, no de fondo.|matiz|calidad|objetivo",
      "Las terapias eficaces del TEPT comparten reducir la ___, que impide corregir el miedo.|evitación|memoria|alianza"
    ],
    tf: [
      "Las guías principales sitúan los fármacos por delante de la psicoterapia en el TEPT.|F|Coinciden en lo contrario: las psicoterapias individuales centradas en el trauma son la primera línea.",
      "La VA/DoD (2023) recomienda la TPC, la EP y el EMDR.|V",
      "Según la VA/DoD (2023), la WET es una terapia recomendada, al mismo nivel que la TPC.|F|La WET es sugerida. Las recomendadas son la TPC, la exposición prolongada y el EMDR.",
      "La guía NICE sobre el TEPT (NG116) se publicó en 2018.|V"
    ],
    q: [
      "Un servicio quiere ofrecer a un paciente con TEPT una terapia recomendada, y no solo sugerida, por la VA/DoD (2023). ¿Cuál elige?|El EMDR|La WET|La terapia cognitiva|La VA/DoD recomienda TPC, EP y EMDR, y sugiere terapia cognitiva, terapia centrada en el presente y WET.",
      "Un clínico consulta las guías NICE y VA/DoD para elegir la primera línea en un adulto con TEPT. ¿Qué encontrará?|Ambas sitúan primero las terapias del trauma|NICE prioriza los fármacos y VA/DoD no|Ambas recomiendan empezar por la prazosina|Las guías coinciden en lo esencial: psicoterapias individuales centradas en el trauma, por delante de los fármacos.",
      "Según las conclusiones del curso, ¿qué explica que unas personas desarrollen TEPT y otras no?|Muchos factores de efecto pequeño|Un gen de gran efecto para el TEPT|La gravedad del suceso por sí sola|Influyen la gravedad, la disociación peritraumática, el estrés posterior, una genética poligénica y, sobre todo, el apoyo social.",
      "Según las conclusiones del curso, ¿por qué no sirve hacer hablar a todos tras una tragedia?|Porque la mayoría se recupera sin ayuda|Porque hablar del trauma siempre daña|Porque el TEPT nunca aparece antes del año|Lo indicado es acompañar, cribar y tratar a quien lo necesita, en el momento en que lo necesite."
    ],
    inc: [
      "Sobre las guías clínicas|Difieren en el fondo sobre la primera línea|Incluyen la guía NICE NG116 de 2018|En España la referencia es Fonseca-Pedrero et al.|Todas coinciden en lo esencial y sus diferencias son de matiz, no de fondo."
    ],
    seq: [],
    cls: [
      "Postura de la VA/DoD (2023) sobre psicoterapias|Recomendadas: TPC; exposición prolongada; EMDR|Sugeridas: terapia cognitiva; terapia centrada en el presente; WET"
    ] }
] }
);

SP.register(window.COURSE);
})({});
