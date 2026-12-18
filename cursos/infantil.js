(function(window){
// SAIMAP Psicología · Valoración e Intervención en Psicología Infantil
// Contenido alineado con el temario SAIMAP «Valoración e Intervención en Psicología Infantil» (v1.0, diciembre de 2026).
window.COURSE = {
  id: "infantil",
  title: "Valoración e Intervención en Psicología Infantil",
  short: "Psicología Infantil",
  area: "Psicopatología, clínica y salud",
  rutas: { grado: { curso: 3 }, pir: { bloque: "Clínica, salud e intervención" } },
  temario: "Valoracion-e-Intervencion-en-Psicologia-Infantil_SAIMAP.pdf",
  capitulos: [
    { n: 1, t: "Ordenar y evaluar el malestar en la infancia", from: 1, to: 2 },
    { n: 2, t: "Cuando comer se convierte en un problema", from: 3, to: 4 },
    { n: 3, t: "Aprender a controlar los esfínteres", from: 5, to: 6 },
    { n: 4, t: "Atención, impulsividad y conducta desafiante", from: 7, to: 8 },
    { n: 5, t: "Miedo y ansiedad: comprender y exponerse", from: 9, to: 10 },
    { n: 6, t: "Tristeza, irritabilidad y riesgo de suicidio", from: 11, to: 12 },
    { n: 7, t: "Autismo: comprender y apoyar", from: 13, to: 14 },
    { n: 8, t: "Infancias adversas y psicosis tempranas", from: 15, to: 16 }
  ],
  units: []
};

// SAIMAP Psicología · Psicología Infantil · Unidades 01–04
window.COURSE.units.push(
{ n: 1, t: "Cómo se ordena el malestar infantil", cap: 1, pir: "media", mods: [
  { t: "Cuándo una conducta se vuelve un problema",
    tip: "En la infancia, la misma conducta cambia de significado según el momento evolutivo. Para decidir si es un problema se aplican cinco filtros sucesivos: edad y etapa, frecuencia e intensidad, duración, malestar o deterioro, y contexto y cultura. La psicopatología evolutiva (Sroufe y Rutter, 1984) mira trayectorias, y la formulación de las cuatro P ordena el caso sin confundir un factor de riesgo con una causa.",
    v: [
      "Psicopatología evolutiva=Enfoque que estudia trayectorias y no fotos fijas (Sroufe y Rutter, 1984)",
      "Continuidad homotípica=El mismo problema se mantiene con la misma forma a lo largo del tiempo",
      "Continuidad heterotípica=El problema persiste, pero cambia de forma con la edad",
      "Equifinalidad=Caminos de desarrollo distintos que llevan a un mismo resultado",
      "Multifinalidad=Un mismo factor que lleva a resultados diferentes",
      "Factor predisponente=Lo que hace vulnerable, como un temperamento inhibido",
      "Factor precipitante=Lo que desencadena el problema, como un cambio de colegio",
      "Factor mantenedor=Lo que hace que el problema siga, como evitar las situaciones temidas"
    ],
    g: [
      "Mojar la cama a los 3 años es esperable, y a los 9 años es un ___.|motivo de consulta|rasgo del temperamento|factor protector",
      "Los términos equifinalidad y multifinalidad se asocian a Cicchetti y ___ (1996).|Rogosch|Rutter|Sroufe",
      "En la formulación de las cuatro P, una tutora atenta es un factor ___.|protector|precipitante|mantenedor",
      "El primer filtro compara al niño con su nivel de ___, no solo con su edad cronológica.|desarrollo|inteligencia|escolaridad",
      "Una ansiedad infantil que da paso a una depresión adolescente ilustra la continuidad ___.|heterotípica|homotípica|multifinal"
    ],
    tf: [
      "Un factor de riesgo se asocia con más probabilidad de problema, pero no equivale a una causa.|V",
      "La psicopatología evolutiva fue propuesta por Cicchetti y Rogosch en 1996.|F|Se atribuye a Sroufe y Rutter (1984). Cicchetti y Rogosch (1996) se asocian a la equifinalidad y la multifinalidad.",
      "El primer filtro compara la conducta con la de otros niños de la misma edad cronológica, sin más.|F|Se compara con la mayoría de los niños de su nivel de desarrollo, no solo de su edad cronológica.",
      "Tres hermanos que reaccionan de forma distinta a un divorcio difícil ilustran la multifinalidad.|V"
    ],
    q: [
      "Vera, de 6 años, llora y se niega a entrar en clase cada mañana desde hace cinco días, tras mudarse de ciudad. Por la tarde juega con normalidad. ¿Qué filtro no supera con claridad?|La duración|La frecuencia|Ninguno|Ocurre a diario, así que pasa el filtro de la frecuencia, pero dura días y sigue a un cambio reciente: falla el de la duración.",
      "Dos chicas con depresión, una tras un acoso y otra sin un desencadenante claro, ilustran…|La equifinalidad|La multifinalidad|La continuidad homotípica|Caminos distintos llevan al mismo resultado. La multifinalidad describe lo contrario: un mismo factor, resultados distintos.",
      "En la formulación de un caso, evitar las situaciones temidas se clasifica como factor…|Mantenedor|Precipitante|Predisponente|Lo que hace que el problema siga es mantenedor. El precipitante lo desencadena y el predisponente hace vulnerable.",
      "¿Cuál es el error más frecuente al usar la formulación de las cuatro P?|Tomar un factor de riesgo por causa|Olvidar los factores predisponentes|Incluir los factores protectores|Un factor de riesgo solo se asocia con más probabilidad de problema. Confundirlo con una causa es el error más habitual."
    ],
    inc: [
      "Sobre la psicopatología evolutiva|Conocer un factor de riesgo permite prever el destino del niño|La misma conducta cambia de significado según el momento evolutivo|Un problema puede mantenerse en el tiempo y cambiar de forma|La multifinalidad muestra que un mismo factor lleva a resultados distintos: no permite adivinar el destino de un niño concreto."
    ],
    seq: [
      "De una conducta a un problema|Edad y etapa>Frecuencia e intensidad>Duración>Malestar o deterioro>Contexto y cultura"
    ],
    cls: [
      "Tipo de continuidad|Homotípica: ansiedad social a los 8 y a los 14 años; el problema conserva su forma|Heterotípica: ansiedad infantil y depresión adolescente; el problema cambia de forma"
    ] },
  { t: "Categorías: DSM-5-TR y CIE-11",
    tip: "Un sistema categorial decide si un trastorno está presente o ausente. Da un lenguaje común, pero sus umbrales son en parte arbitrarios y la comorbilidad es la norma. El DSM-5 (2013) eliminó los ejes, adoptó el enfoque del ciclo vital y creó los trastornos del neurodesarrollo. La CIE-11, en vigor desde enero de 2022, usa descripciones clínicas con requisitos esenciales en lugar de recuentos.",
    v: [
      "Sistema categorial=Decide si un trastorno está presente o ausente según unos criterios",
      "Comorbilidad=Presencia de varios trastornos a la vez, la norma y no la excepción",
      "Enfoque del ciclo vital=Organización sin capítulo propio de trastornos de inicio en la infancia",
      "Trastornos del neurodesarrollo=Bloque que reúne discapacidad intelectual, autismo, TDAH o tics",
      "DSM-5-TR=Revisión de texto de 2022 que añadió el trastorno de duelo prolongado",
      "CIE-11=Clasificación de la OMS de todas las enfermedades, en vigor desde enero de 2022",
      "TEPT complejo=Categoría de la CIE-11 que el DSM no recoge como propia",
      "Discapacidad intelectual=Término actual que sustituye a «retraso mental», aún presente en la CIE-10"
    ],
    g: [
      "El sistema multiaxial perteneció al DSM-III, al DSM-IV y al ___.|DSM-IV-TR|DSM-5|DSM-5-TR",
      "En el DSM-5, los tics se incluyen entre los trastornos ___ del neurodesarrollo.|motores|de la comunicación|del aprendizaje",
      "El DSM-5-TR aclaró que el criterio A del autismo exige ___ déficits de comunicación social.|los tres|dos de los tres|uno de los tres",
      "La CIE-11 está en vigor desde enero de ___.|2022|2013|2019",
      "El trastorno del espectro autista del DSM-5 reunió el autismo y el síndrome de ___.|Asperger|Rett|Tourette"
    ],
    tf: [
      "La CIE-11, como el DSM, clasifica solo trastornos mentales.|F|La CIE clasifica todas las enfermedades, y los trastornos mentales son uno de sus capítulos.",
      "La CIE-11 incluye el TEPT complejo, que el DSM no recoge como categoría propia.|V",
      "El DSM-5 conservó el capítulo de trastornos de inicio en la infancia, la niñez o la adolescencia.|F|Desapareció con el enfoque del ciclo vital, y sus cuadros se repartieron entre otros capítulos, como ansiedad o alimentación.",
      "Los problemas de la conducta alimentaria de la infancia pasaron en el DSM-5 al capítulo general de alimentación.|V"
    ],
    q: [
      "Un clínico prefiere descripciones clínicas con requisitos esenciales a los recuentos de síntomas. ¿Qué sistema elige y qué puede perder?|CIE-11, a costa de fiabilidad|DSM-5-TR, a costa de validez|CIE-11, a costa de validez|La flexibilidad de la CIE-11 puede ganar en validez y perder en fiabilidad. Los recuentos con umbral fijo son propios del DSM.",
      "Un informe de 2024 describe a Raúl, de 8 años, con un diagnóstico «en el eje II del DSM-5». ¿Qué error contiene?|El DSM-5 ya no usa ejes|El eje II es el de salud física|Los ejes solo se usan con adultos|Desde 2013 el DSM no es multiaxial, aunque algunos manuales sigan describiéndolo así. El DSM-5-TR mantuvo ese formato.",
      "¿Qué cambio del DSM-5 afectó a la ansiedad de separación?|Pasó a los trastornos de ansiedad|Pasó al bloque del neurodesarrollo|Se fusionó con el mutismo selectivo|Con el enfoque del ciclo vital, la ansiedad de separación y el mutismo selectivo pasaron al capítulo de ansiedad.",
      "¿Cuál de estos límites corresponde a los sistemas categoriales en la infancia?|Criterios diseñados pensando en adultos|Falta de un lenguaje común entre clínicos|Imposibilidad de comparar investigaciones|El lenguaje común y la comparación entre estudios son ventajas. Muchos criterios se trasladaron desde adultos a la infancia."
    ],
    inc: [
      "Sobre el DSM-5 y la CIE-11|La CIE-11 usa recuentos de síntomas como el DSM|Ambos adoptan la lógica del ciclo vital|Ambos incluyen un bloque de neurodesarrollo|La CIE-11 usa descripciones clínicas con requisitos esenciales, más flexibles que los recuentos del DSM-5-TR."
    ],
    seq: [],
    cls: [
      "DSM-5-TR o CIE-11|DSM-5-TR: criterios con recuentos; solo trastornos mentales; Asociación Americana de Psiquiatría|CIE-11: requisitos esenciales; todas las enfermedades; Organización Mundial de la Salud; TEPT complejo"
    ] },
  { t: "Sistemas pensados para la infancia",
    tip: "Desde mediados del siglo XX hubo clasificaciones propias de la infancia, atentas al desarrollo, que no sustituyeron al DSM ni a la CIE. La más útil hoy en la primera infancia es la DC:0-5 (Zero to Three, 2016), que cubre de 0 a 5 años, es multiaxial y valora la relación con los cuidadores. Valorar la relación no significa culpar a la familia, sino saber dónde apoyar.",
    v: [
      "Líneas de desarrollo=Propuesta de Anna Freud (1965) de valorar el avance evolutivo, no síntomas sueltos",
      "GAP=Clasificación de 1966 que distinguía respuestas sanas, reactivas y desviaciones del desarrollo",
      "CFTMEA=Clasificación francesa y biaxial de Misès (1988)",
      "DC:0-5=Sistema multiaxial de 0 a 5 años que incluye la relación con los cuidadores",
      "Esquema multiaxial infantil=Propuesta descriptiva de Rutter et al. (1969) en el marco de la OMS",
      "Organización evolutiva del bebé=Sistema de Greenspan y Lourie (1981) sobre cómo el bebé organiza su experiencia",
      "Zero to Three=Organización que publicó en 2016 la clasificación para la primera infancia",
      "CIE-10 para niños=Versión con seis ejes derivada del esquema de Rutter et al."
    ],
    g: [
      "La CFTMEA de Misès es una clasificación ___.|biaxial|multiaxial|dimensional",
      "La DC:0-5 cubre desde el nacimiento hasta los ___ años.|5|3|6",
      "Las líneas de desarrollo de Anna Freud tienen una orientación ___.|psicoanalítica|conductual|descriptiva",
      "El esquema de Rutter et al. dio lugar a una versión de la CIE-10 para niños con ___ ejes.|seis|cinco|tres",
      "Greenspan y Lourie (1981) describieron la organización evolutiva del ___.|bebé|adolescente|escolar"
    ],
    tf: [
      "La DC:0-5 ha sustituido al DSM y a la CIE en los servicios públicos de salud mental infantil.|F|Ningún sistema infantil sustituyó al DSM ni a la CIE, que siguen siendo la referencia en investigación y sanidad pública.",
      "La DC:0-5 valora el contexto relacional con los cuidadores, la salud física, los estresores y el desarrollo.|V",
      "El GAP (1966) tenía una orientación conductual y descriptiva.|F|Su orientación era psicodinámica y evolutiva. La descriptiva corresponde al esquema multiaxial de Rutter et al. (1969).",
      "Las clasificaciones para recién nacidos y bebés, psicosomáticas o conductuales, tuvieron poca difusión.|V"
    ],
    q: [
      "Noa, de 20 meses, duerme mal y llora al separarse de su padre, que atraviesa una depresión. ¿Qué añade la DC:0-5 frente al DSM?|Describir la relación y el estrés de ambos|Atribuir el problema al estado del padre|Sustituir el diagnóstico por una escala|Valora el contexto relacional para saber dónde apoyar, sin culpar al cuidador ni renunciar al diagnóstico clínico.",
      "¿Qué sistema registraba por separado síndrome, desarrollo, nivel intelectual, salud física, situación psicosocial y funcionamiento?|El esquema de Rutter et al.|La clasificación de Misès|Las líneas de Anna Freud|Es el esquema multiaxial infantil de 1969, que dio lugar a una versión de la CIE-10 para niños con seis ejes.",
      "¿Qué orientación tiene la DC:0-5?|Evolutiva y relacional|Psicodinámica y francesa|Descriptiva y categorial|Se centra en el desarrollo y en la relación con los cuidadores. La orientación psicodinámica francesa es la de la CFTMEA.",
      "¿Qué idea aportó el GAP (1966)?|Distinguir lo sano, lo reactivo y las desviaciones|Valorar la relación del bebé con sus cuidadores|Clasificar en un eje clínico y otro de factores|La relación con los cuidadores es la idea de la DC:0-5, y los dos ejes, la de la CFTMEA de Misès."
    ],
    inc: [
      "Sobre los sistemas pensados para la infancia|La DC:0-5 es una clasificación dimensional sin ejes|La CFTMEA distingue categorías clínicas y factores asociados|Anna Freud valoraba el avance en líneas evolutivas|La DC:0-5 es multiaxial: junto al diagnóstico valora la relación, la salud física, los estresores y el desarrollo."
    ],
    seq: [
      "Clasificaciones y la infancia, por orden cronológico|Líneas de desarrollo de Anna Freud>GAP>DSM-III multiaxial>CFTMEA de Misès>DSM-5 sin ejes>DC:0-5>HiTOP"
    ],
    cls: [] },
  { t: "Dimensiones: internalizar y externalizar",
    tip: "El enfoque dimensional pregunta cuánto de cada problema presenta el niño frente a otros de su edad y sexo. Achenbach y Edelbrock hallaron, con análisis factorial, ocho síndromes de banda estrecha y dos de banda ancha, internalizante y externalizante. Los problemas sociales, de pensamiento y de atención no pertenecen a ninguna banda, una trampa PIR clásica. Los cuestionarios ASEBA expresan los resultados en puntuaciones T.",
    v: [
      "Enfoque dimensional=Valora cuánto de cada problema presenta el niño frente a otros de su edad y sexo",
      "Análisis factorial=Técnica que agrupa las conductas que tienden a aparecer juntas",
      "Banda estrecha=Cada una de las ocho agrupaciones concretas de conductas que covarían",
      "Banda internalizante=Ansiedad-depresión, retraimiento-depresión y quejas somáticas",
      "Banda externalizante=Conducta de romper normas y conducta agresiva",
      "YSR=Autoinforme ASEBA para jóvenes de 11 a 18 años",
      "HiTOP=Jerarquía de espectros propuesta por Kotov et al. (2017)",
      "Factor p=Posible tendencia general a la psicopatología, común a distintos trastornos"
    ],
    g: [
      "El CBCL lo responden los padres, y el TRF, el ___.|profesorado|propio menor|pediatra",
      "En el CBCL, una banda ancha está en rango clínico desde una puntuación T de ___.|64|60|70",
      "En los síndromes de banda estrecha, el rango clínico empieza en una T de ___.|70|64|65",
      "Las puntuaciones T tienen media 50 y desviación típica ___.|10|15|5",
      "En la cohorte de Dunedin, el ___ de quienes tuvieron un trastorno acumuló diagnósticos comórbidos hasta los 45 años.|85 %|59 %|86 %"
    ],
    tf: [
      "En el modelo de Achenbach, los problemas de atención forman parte de la banda externalizante.|F|Atención, problemas sociales y problemas de pensamiento quedan fuera de las dos bandas anchas.",
      "Las quejas somáticas forman parte de la banda internalizante.|V",
      "Que el factor p sea una causa común real de distintos trastornos es un hecho establecido.|F|Sigue abierto si es una causa común real o solo un resumen estadístico de que los trastornos tienden a coincidir.",
      "Categorías y dimensiones no se excluyen: el cuestionario sirve para cribar y describir, y la entrevista, para decidir.|V"
    ],
    q: [
      "Hugo, de 9 años, puntúa alto en conducta agresiva, problemas de atención y retraimiento en el CBCL. ¿Qué ventaja ofrece aquí el perfil dimensional?|Muestra las tres áreas a la vez|Confirma el diagnóstico de TDAH|Sitúa la atención en lo externalizante|Un diagnóstico categorial podría quedarse en el TDAH y olvidar el aislamiento. El perfil dimensional muestra las tres áreas.",
      "¿Qué espectros incluye la HiTOP además del internalizante y el externalizante?|Pensamiento, desapego y somatomorfo|Atención, conducta y somatomorfo|Neurodesarrollo, ansiedad y ánimo|Kotov et al. (2017) proponen cinco espectros: internalizante, externalizante, trastorno del pensamiento, desapego y somatomorfo.",
      "Una banda ancha del CBCL da una puntuación T de 61. ¿Cómo se interpreta?|Rango límite|Rango clínico|Rango normal|En las bandas anchas del CBCL, de 60 a 63 es rango límite y desde 64, rango clínico.",
      "¿Qué síndrome pertenece a la banda externalizante?|Conducta de romper normas|Problemas de atención|Retraimiento-depresión|La externalizante reúne romper normas y conducta agresiva. La atención no pertenece a ninguna banda y el retraimiento es internalizante."
    ],
    inc: [
      "Sobre los cuestionarios ASEBA|El YSR lo responde el profesorado|El CBCL lo responden los padres|Usan contenidos paralelos entre informantes|El YSR es un autoinforme para jóvenes de 11 a 18 años. El profesorado responde el TRF."
    ],
    seq: [],
    cls: [
      "Síndromes del modelo de Achenbach|Internalizante: ansiedad-depresión; retraimiento-depresión; quejas somáticas|Externalizante: conducta de romper normas; conducta agresiva|Ninguna banda: problemas sociales; problemas de pensamiento; problemas de atención"
    ] }
] },
{ n: 2, t: "Evaluar a un niño es evaluar un contexto", cap: 1, pir: "alta", mods: [
  { t: "Muchos informantes, pocas coincidencias",
    tip: "La evaluación infantil empieza por saber qué preocupa y a quién. Los informantes coinciden poco: De Los Reyes et al. (2015) hallaron en 341 estudios una correlación media de 0,28, algo menor en lo internalizante. La discrepancia no es solo error ni significa que alguien mienta, así que se integra, sin promediar ni elegir al informante «más fiable».",
    v: [
      "Evaluación multiinformante=Recogida de datos de padres, profesorado y el propio menor sobre la misma conducta",
      "Motivo de consulta=Lo que preocupa a quien pide la cita, que puede diferir entre adultos y niño",
      "Correlación media de 0,28=Acuerdo entre informantes hallado en 341 estudios (De Los Reyes et al., 2015)",
      "Achenbach, McConaughy y Howell=Mostraron en 1987 más acuerdo entre informantes de un mismo contexto",
      "Informante adulto=Fuente útil sobre desobediencia, agresividad o hiperactividad",
      "Autoinforme del menor=Fuente clave sobre ansiedad o tristeza, sobre todo desde la edad escolar",
      "Confidencialidad con adolescentes=Se explica antes que un riesgo grave para él u otros se compartirá",
      "Puntuación z=Distancia a la media en desviaciones típicas: PD menos media, entre la DT"
    ],
    g: [
      "El acuerdo entre informantes es mayor cuando ven al niño en el mismo ___.|contexto|curso escolar|momento del día",
      "En De Los Reyes et al. (2015), el acuerdo fue de 0,25 en lo internalizante y de ___ en lo externalizante.|0,30|0,28|0,20",
      "Para la ansiedad o la tristeza, el ___ aporta información que los adultos no tienen.|propio menor|profesorado|pediatra",
      "Con adolescentes conviene ver a solas al ___ durante parte de la entrevista.|menor|padre|tutor",
      "En el ejemplo resuelto del temario, una puntuación z de 2,25 corresponde a una puntuación T de ___.|72,5|62,5|70"
    ],
    tf: [
      "Si la madre y la tutora discrepan, lo correcto es promediar sus puntuaciones.|F|La discrepancia es una pista: no se promedia ni se elige un informante, se entrevista al menor y se observa.",
      "El acuerdo entre informantes es algo mayor en los problemas externalizantes que en los internalizantes.|V",
      "La información de un profesor con treinta alumnos que pasa por alto a una niña callada carece de valor.|F|Cada informe refleja también a quien lo da. Eso no invalida su información: la sitúa.",
      "Quien pide la cita en la evaluación infantil casi nunca es el propio niño.|V"
    ],
    q: [
      "Martina, de 11 años, puntúa en rango clínico de ansiedad según su padre y en rango normal según su tutor. ¿Qué conviene hacer?|Entrevistarla y observar cuándo aparece|Quedarse con el informe del tutor|Promediar las dos puntuaciones T|La discrepancia es información: quizá contiene la ansiedad en clase y la descarga en casa. Hay que preguntarle a ella y observar.",
      "Un adolescente de 15 años acude con sus padres. ¿Qué debe explicársele antes de verle a solas?|Qué se compartirá ante un riesgo grave|Que todo lo que cuente será secreto siempre|Que sus padres conocerán cuanto diga|Se explica qué es confidencial y qué no: si hay un riesgo grave para él o para otros, la información se compartirá.",
      "¿Para qué conducta suelen ser buenos informantes los adultos?|La desobediencia|La tristeza persistente|Los miedos que oculta|Lo externalizante se ve desde fuera. Para la tristeza o el miedo, el menor aporta información que los adultos no tienen.",
      "Supuesto: en un baremo de media 8 y desviación típica 3, una niña obtiene una PD de 14. ¿Qué puntuación T le corresponde?|70|66|76|z vale (14 − 8) / 3, es decir 2, y T vale 50 + 10 × 2, es decir 70."
    ],
    inc: [
      "Sobre la discrepancia entre informantes|Indica que uno de los informantes miente|Puede reflejar que el niño cambia según el lugar|Puede reflejar exigencias distintas de cada adulto|El desacuerdo es la norma y suele indicar que la conducta cambia según el lugar o la persona."
    ],
    seq: [
      "De la puntuación directa a la puntuación T|Restar la media del baremo a la PD>Dividir entre la desviación típica para obtener z>Multiplicar z por 10 y sumar 50>Comparar la T con los rangos límite y clínico>Integrar la discrepancia con otros informantes"
    ],
    cls: [] },
  { t: "Entrevistas, escalas y observación",
    tip: "Ningún instrumento basta por sí solo. Las entrevistas estructuradas, semiestructuradas y breves sirven para diagnosticar, mientras que las escalas de cribado como el SDQ señalan riesgo, no diagnostican. El análisis funcional pregunta para qué le sirve la conducta al niño, y las pruebas cognitivas y del desarrollo se usan ante sospechas concretas.",
    v: [
      "DISC=Entrevista estructurada de preguntas fijas, útil en investigación",
      "K-SADS-PL=Entrevista semiestructurada por separado a padres y menor (Kaufman et al., 1997)",
      "MINI-KID=Entrevista breve que duró unos 34 minutos en su validación",
      "SDQ=Escala de 25 ítems de Goodman (1997) que incluye una fortaleza prosocial",
      "SENA=Escala de cribado española con versiones para varios informantes (Fernández-Pinto et al., 2015)",
      "Registro A-B-C=Anotación del antecedente, la conducta y la consecuencia",
      "Escala Bayley=Prueba del desarrollo de 1 a 42 meses, con edad corregida en prematuros",
      "Análisis funcional=Estudio de los antecedentes y consecuencias que mantienen una conducta"
    ],
    g: [
      "La MINI-KID duró unos 34 minutos frente a los ___ minutos de la K-SADS.|103|64|45",
      "El SDQ tiene 25 ítems repartidos en ___ escalas.|cinco|cuatro|seis",
      "En un prematuro, la escala Bayley se aplica con la edad ___.|corregida|cronológica|mental",
      "El dibujo y el juego sirven para crear vínculo, pero no permiten ___.|diagnosticar|abrir temas|observar",
      "La K-SADS-PL tiene una versión española adaptada al DSM-5 (de la Peña et al., ___).|2018|2010|1997"
    ],
    tf: [
      "Un cuestionario de cribado como el SDQ permite establecer un diagnóstico si la puntuación es alta.|F|Un cribado señala riesgo, no diagnostica. El diagnóstico exige entrevista y evaluación clínica.",
      "La K-SADS-PL se aplica por separado a los padres y al menor.|V",
      "La escala Bayley evalúa el desarrollo desde el nacimiento hasta los 6 años.|F|Evalúa el desarrollo de 1 a 42 meses, y en los prematuros se usa la edad corregida.",
      "Las pruebas cognitivas se usan ante la sospecha de discapacidad intelectual o de dificultades de aprendizaje.|V"
    ],
    q: [
      "Leo, de 7 años, lanza los rotuladores cada vez que se le pide ordenar la mesa, y entonces su madre ordena por él. ¿Qué mantiene la conducta?|La consecuencia|El antecedente|La propia orden|En el registro A-B-C, que la madre ordene por él es la consecuencia que refuerza lanzar los rotuladores.",
      "Un equipo de investigación necesita diagnósticos fiables con preguntas fijas e idénticas. ¿Qué instrumento encaja mejor?|La DISC|La K-SADS-PL|El SDQ|Es una entrevista estructurada. La K-SADS-PL deja margen al juicio clínico y el SDQ es un cribado.",
      "¿Qué escala del SDQ mide una fortaleza y no una dificultad?|La conducta prosocial|Los síntomas emocionales|Los problemas con compañeros|El SDQ tiene cuatro escalas de dificultades y una de conducta prosocial, que mide una fortaleza.",
      "Supuesto: un bebé de 10 meses de edad cronológica nació dos meses antes de tiempo. ¿Con qué edad se valora en la Bayley?|8 meses|10 meses|12 meses|En los prematuros se usa la edad corregida: los 10 meses menos los 2 de adelanto."
    ],
    inc: [
      "Sobre los instrumentos de evaluación infantil|El SDQ es una entrevista semiestructurada|La MINI-KID es una entrevista diagnóstica breve|La DICA es una entrevista semiestructurada|El SDQ es una escala de cribado amplio. Las entrevistas semiestructuradas son la K-SADS-PL o la DICA."
    ],
    seq: [
      "Secuencia razonable de evaluación|Motivo y demanda>Historia del desarrollo, médica, escolar y familiar>Cribado amplio con varios informantes>Instrumentos específicos>Diagnóstico diferencial>Formulación con las cuatro P>Devolución"
    ],
    cls: [
      "Tipo de técnica|Entrevista diagnóstica: DISC; K-SADS-PL; DICA; MINI-KID|Escala de cribado: SDQ; CBCL; BASC-3; SENA|Prueba cognitiva o del desarrollo: WISC-V; WPPSI-IV; Bayley"
    ] },
  { t: "Cuántos menores y desde qué edad",
    tip: "Uno de cada ocho menores de países de renta alta tiene un trastorno mental, y solo el 44,2 % recibe algún servicio (Barican et al., 2022). La ansiedad es el más frecuente. El 34,6 % de los trastornos empieza antes de los 14 años y el 48,4 %, antes de los 18, con un pico hacia los 14,5 años (Solmi et al., 2022). Los síntomas medidos con cuestionarios no son prevalencias de trastornos.",
    v: [
      "Barican et al. (2022)=Metaanálisis con 61.545 menores que estimó un 12,7 % con algún trastorno",
      "Polanczyk et al. (2015)=Estimación mundial previa del 13,4 % de menores con trastorno",
      "EPINED=Estudio español con un 1,53 % estimado de autismo en escolares",
      "Solmi et al. (2022)=Metaanálisis de 192 estudios sobre la edad de inicio de los trastornos",
      "Pico de inicio=En torno a los 14,5 años, según 708.561 personas estudiadas",
      "Cohorte de Dunedin=Seguimiento neozelandés con un 86 % de participantes con algún trastorno",
      "Racine et al. (2021)=Síntomas depresivos elevados en el 25,2 % de menores en la pandemia",
      "Catalá-López et al. (2012)=Metaanálisis español que estimó un 6,8 % de TDAH"
    ],
    g: [
      "Según Barican et al. (2022), el trastorno más frecuente en menores fue ___.|la ansiedad|el TDAH|la depresión",
      "Solo el ___ de los menores con un trastorno recibía algún servicio.|44,2 %|12,7 %|59 %",
      "Antes de los 14 años empieza el ___ de los trastornos del neurodesarrollo.|61,5 %|34,6 %|15,8 %",
      "En el estudio EPINED, solo el ___ de los escolares tenía un diagnóstico previo de autismo.|0,83 %|1,53 %|6,8 %",
      "En el metaanálisis de Solmi et al., los trastornos que más tarde empiezan son los ___.|psicóticos|alimentarios|de ansiedad"
    ],
    tf: [
      "El 25,2 % de menores con síntomas depresivos en la pandemia equivale a la prevalencia de depresión diagnosticada.|F|Son síntomas medidos con cuestionarios, no trastornos diagnosticados (Racine et al., 2021).",
      "La suma de las prevalencias por trastorno supera el total porque muchos menores tienen más de un trastorno.|V",
      "En la estimación de Polanczyk et al. (2015), la región y el año explicaban buena parte de las diferencias entre estudios.|F|Ni el año ni la región explicaban las diferencias entre estudios.",
      "En la cohorte de Dunedin, el 59 % de quienes tuvieron un trastorno empezó en la adolescencia.|V"
    ],
    q: [
      "Una consejería quiere priorizar la detección del grupo que más casos inicia antes de los 14 años. Según Solmi et al. (2022), ¿cuál es?|Los del neurodesarrollo|Los de ansiedad y miedo|Los de la alimentación|El 61,5 % de los del neurodesarrollo empieza antes de los 14, frente al 38,1 % de la ansiedad y el 15,8 % de la alimentación.",
      "¿Qué grupo concentra su inicio en la adolescencia y la juventud, con solo un 15,8 % antes de los 14 años?|La alimentación|La ansiedad|El neurodesarrollo|Antes de los 18 años empieza el 48,1 % de los trastornos alimentarios y antes de los 25, el 82,4 %.",
      "Barican et al. (2022) estimaron que, en países de renta alta, tiene un trastorno mental…|Uno de cada ocho menores|Uno de cada cuatro menores|Uno de cada veinte menores|El 12,7 % equivale a uno de cada ocho. La cifra se refiere a menores de 4 a 18 años.",
      "¿Qué porcentaje de todos los trastornos mentales empieza antes de los 25 años?|62,5 %|48,4 %|34,6 %|Son, respectivamente, los porcentajes antes de los 25, los 18 y los 14 años (Solmi et al., 2022)."
    ],
    inc: [
      "Sobre la edad de inicio de los trastornos|La psicosis suele empezar antes de los 14 años|La ansiedad arranca pronto en el desarrollo|El neurodesarrollo se manifiesta casi siempre en la infancia|Solo el 3,0 % de las psicosis empieza antes de los 14 años. Suele empezar más tarde, aunque hay formas tempranas."
    ],
    seq: [],
    cls: [] },
  { t: "Elegir tratamiento y proteger al menor",
    tip: "La división 53 de la APA ordena los tratamientos en cinco niveles de evidencia, que cambian con el problema y la edad. La terapia con menores funciona, con un efecto medio de 0,46, más modesto en casos complejos (Weisz et al., 2017). A diciembre de 2026, la LOPIVI obliga a comunicar de inmediato los indicios de violencia, la Ley 41/2002 fija los 16 años para consentir y el artículo 156 del Código Civil regula el caso de un progenitor investigado por violencia.",
    v: [
      "Bien establecido=Nivel 1: superior en ensayos de calidad de dos equipos independientes",
      "Probablemente eficaz=Nivel 2: superior en ensayos de calidad sin replicación independiente suficiente",
      "Experimental=Nivel 4: sin ensayos que muestren su eficacia",
      "Eficacia cuestionable=Nivel 5: hay ensayos de calidad que no la muestran",
      "Enfoque modular=Elegir módulos según el problema y lo que ocurre en cada sesión",
      "LOPIVI=Ley Orgánica 8/2021 de protección de la infancia frente a la violencia",
      "Coordinador de bienestar=Figura creada por la LOPIVI en los centros educativos",
      "Deber cualificado=Obligación reforzada de comunicar en sanidad, educación y servicios sociales"
    ],
    g: [
      "El efecto medio de la terapia con menores fue de 0,46, y en la ansiedad, de ___.|0,61|0,29|0,15",
      "Según la Ley 41/2002, desde los ___ años no cabe el consentimiento por representación, salvo excepciones.|16|14|18",
      "El artículo 15 de la LOPIVI obliga a comunicar ___ los indicios de violencia contra un menor.|de inmediato|en 72 horas|por escrito",
      "Un efecto de 0,46 equivale a un ___ de probabilidad de que un menor tratado mejore más que uno sin tratar.|63 %|46 %|73 %",
      "La división 53 de la APA corresponde a la psicología clínica infantil y ___.|adolescente|escolar|familiar"
    ],
    tf: [
      "Cuando el menor tenía problemas múltiples, el efecto medio de la terapia fue de 0,15, sin significación.|V",
      "Si un progenitor está investigado por violencia contra el otro, sigue haciendo falta el consentimiento de ambos.|F|Basta el consentimiento del otro progenitor, informando antes al primero (artículo 156 del Código Civil).",
      "Para un mismo problema, el nivel de evidencia de una terapia es siempre igual en niños y en adolescentes.|F|Cambia con la edad: la TCC para la depresión puede estar bien establecida en adolescentes y solo posiblemente en niños.",
      "En el ensayo de Weisz et al. (2012), el enfoque modular superó a la atención habitual y a los manuales estándar.|V"
    ],
    q: [
      "Los padres de Irene, de 9 años, están separados y la madre está investigada por violencia contra el padre. Él pide atención psicológica para la niña. ¿Qué procede?|Basta el del padre, informando antes a la madre|Hace falta el de los dos progenitores, por escrito|Basta el de Irene, tras escuchar a ambos padres|Lo establece el artículo 156 del Código Civil. Irene debe ser escuchada, pero su consentimiento solo se exigiría por encima de los 16 años.",
      "Una terapia tiene algún ensayo favorable, pero las pruebas son aún limitadas. ¿Qué nivel le corresponde?|Posiblemente eficaz|Probablemente eficaz|Experimental|Es el nivel 3. El 2 exige ensayos de calidad favorables y el 4 carece de ensayos que muestren eficacia.",
      "Un chico de 17 años, no emancipado, rechaza una intervención psicológica que sus padres desean. Según la Ley 41/2002, ¿quién consiente?|El propio chico|Sus dos progenitores|El juez de menores|Desde los 16 años no cabe el consentimiento por representación, salvo las excepciones legales.",
      "¿Qué tratamiento superó a la atención habitual y a los manuales estándar en el ensayo de Weisz et al. (2012)?|El enfoque modular|La TCC protocolizada|La terapia familiar|El enfoque modular los superó en ese ensayo, aunque esa ventaja no siempre se ha replicado."
    ],
    inc: [
      "Sobre la LOPIVI, a diciembre de 2026|Solo obliga a comunicar a sanitarios y docentes|Crea el coordinador de bienestar en los centros|Establece un deber cualificado en servicios sociales|El deber de comunicar alcanza a toda persona. Para quienes trabajan en sanidad, educación y servicios sociales es cualificado."
    ],
    seq: [],
    cls: [
      "Niveles de evidencia de la división 53|Con ensayos favorables: bien establecido; probablemente eficaz; posiblemente eficaz|Sin eficacia demostrada: experimental; de eficacia cuestionable"
    ] }
] },
{ n: 3, t: "Anorexia y bulimia", cap: 2, pir: "alta", mods: [
  { t: "Diagnóstico y señales de alarma",
    tip: "La anorexia nerviosa se apoya en restricción con peso significativamente bajo, miedo intenso a engordar y alteración de la vivencia del cuerpo, y la amenorrea ya no es criterio. La bulimia exige atracones y conductas compensatorias semanales durante tres meses, y si hay peso bajo el diagnóstico es anorexia con atracones/purgas. Bradicardia, hipotensión, hipotermia, hipopotasemia o síncope exigen derivación médica urgente.",
    v: [
      "Anorexia nerviosa=Restricción con peso muy bajo, miedo a engordar y alteración de la vivencia corporal",
      "Subtipo restrictivo=Anorexia sin atracones ni purgas en los últimos tres meses",
      "Atracón=Ingesta claramente excesiva en un periodo concreto con pérdida de control",
      "Conducta compensatoria=Vómito, laxantes, ayuno o ejercicio excesivo para no engordar",
      "Bulimia nerviosa=Atracones y compensación semanales durante tres meses, sin peso bajo",
      "Bradicardia=Pulso muy lento, señal de riesgo médico que exige derivación urgente",
      "Hipopotasemia=Potasio bajo, más probable si hay vómitos o laxantes",
      "Amenorrea=Ausencia de regla, retirada como criterio por excluir a chicos y niñas sin menarquia"
    ],
    g: [
      "En un menor que crece, no ___ el peso esperado ya es una señal de aviso.|ganar|perder|mantener",
      "La bulimia de gravedad moderada supone de 4 a ___ conductas compensatorias por semana.|7|8|13",
      "Los dos subtipos de anorexia se distinguen según los últimos ___ meses.|tres|seis|doce",
      "En la bulimia, la autoevaluación depende en exceso de la figura y el ___.|peso|carácter|rendimiento",
      "La hipopotasemia es más probable si hay vómitos o se usan ___.|laxantes|dietas|suplementos"
    ],
    tf: [
      "Para diagnosticar bulimia, los atracones deben darse a diario durante al menos un mes.|F|Atracones y compensación deben darse al menos una vez por semana durante tres meses.",
      "Una persona con anorexia puede pasar del subtipo restrictivo al de atracones/purgas.|V",
      "La bulimia suele detectarse antes que la anorexia porque el peso baja de forma visible.|F|Pasa más inadvertida: el peso suele ser normal y los episodios, secretos.",
      "Comer a solas y los rituales con la comida son señales tempranas que suelen notar la familia o el centro.|V"
    ],
    q: [
      "Carla, de 16 años y con peso bajo, se da atracones y se provoca el vómito varias veces por semana. ¿Qué diagnóstico corresponde?|AN, subtipo atracones/purgas|Bulimia nerviosa, gravedad moderada|Trastorno por atracón con purgas|Con peso bajo, atracones y purgas definen un subtipo de anorexia. La bulimia no ocurre solo durante episodios de anorexia.",
      "Álex, de 14 años, nada a diario, se enfada si cambia la hora de la cena y un día se desmaya en el vestuario. ¿Qué indica el síncope?|Riesgo médico y derivación urgente|Una señal temprana para vigilar|Un efecto normal del entrenamiento|El síncope, como la bradicardia o la hipotermia, es señal de riesgo médico. Ser chico y deportista no descarta la anorexia.",
      "¿Por qué se retiró la amenorrea como criterio de anorexia?|Excluía a chicos y niñas sin regla|Su medición era poco fiable en clínica|Solo aparecía en el subtipo restrictivo|Dejaba fuera a los chicos, a las niñas que aún no tienen la regla y a quienes toman anticonceptivos.",
      "Una bulimia con 10 conductas compensatorias semanales se clasifica como…|Grave|Moderada|Extrema|De 8 a 13 es grave. La moderada va de 4 a 7 y la extrema empieza en 14."
    ],
    inc: [
      "Sobre los criterios de la anorexia nerviosa|Exige reconocer el miedo a engordar|Incluye la restricción con peso bajo|Incluye alterar la vivencia del cuerpo|El miedo puede no reconocerse: bastan conductas persistentes que impiden ganar peso."
    ],
    seq: [],
    cls: [
      "Señales en la anorexia|Señal temprana: saltarse comidas; comer a solas; rituales con la comida; ejercicio que no se puede interrumpir|Riesgo médico urgente: bradicardia; hipotensión; hipotermia; hipopotasemia; síncope"
    ] },
  { t: "Riesgo, mantenimiento y curso",
    tip: "Los TCA se entienden desde un modelo biopsicosocial en el que factores genéticos, psicológicos y socioculturales suman riesgo, sin ser causas suficientes ni culpa de la familia. El modelo transdiagnóstico de Fairburn et al. (2003) sitúa en el núcleo la sobrevaloración del peso y la figura, que alimenta el bucle de restricción, atracones y compensación. La anorexia multiplica casi por seis el riesgo de morir y una de cada cinco muertes es por suicidio (ante ideas de suicidio, en España atiende el 024).",
    v: [
      "Heredabilidad de la anorexia=En torno al 50–60 % en estudios de gemelos",
      "Origen metabopsiquiátrico=Correlaciones genéticas con rasgos metabólicos, no solo psiquiátricos",
      "Modelo transdiagnóstico=Explica el mantenimiento de anorexia, bulimia y cuadros intermedios",
      "Sobrevaloración del peso=Juzgarse sobre todo por el cuerpo y su control, núcleo del modelo de Fairburn",
      "Crossover diagnóstico=Paso de una misma persona de un TCA a otro a lo largo del tiempo",
      "Perfeccionismo clínico=Uno de los cuatro mantenedores que rodean el núcleo del modelo",
      "Razón de mortalidad estandarizada=Riesgo de morir frente a la población de la misma edad y sexo",
      "Galmiche et al. (2019)=Prevalencia vital de TCA del 8,4 % en mujeres y del 2,2 % en hombres"
    ],
    g: [
      "Un gran estudio genómico identificó ___ regiones de riesgo para la anorexia (Watson et al., 2019).|8|5|12",
      "En el modelo transdiagnóstico, el hambre acumulada por la restricción favorece los ___.|atracones|vómitos|rituales",
      "La razón de mortalidad estandarizada de la anorexia fue de ___ (Arcelus et al., 2011).|5,86|1,93|3,3",
      "Solmi et al. (2024) hallaron mejor pronóstico en los pacientes más ___.|jóvenes|graves|mayores",
      "Tras la pandemia, los ingresos por anorexia en niñas alemanas seguían en 2023 un ___ por encima de los niveles previos.|40 %|20 %|60 %"
    ],
    tf: [
      "El ideal de delgadez es una causa suficiente de la anorexia, porque todas las adolescentes lo reciben.|F|Es un factor de riesgo: casi todas las adolescentes están expuestas a él y solo una minoría enferma.",
      "La intolerancia emocional es uno de los cuatro mantenedores del modelo transdiagnóstico.|V",
      "Algunos materiales atribuyen a adolescentes porcentajes de TCA que proceden de adultos estadounidenses.|V",
      "En la anorexia, la mortalidad es de 1,7 muertes por 1.000 personas-año.|F|Es de 5,1. La cifra de 1,7 corresponde a la bulimia nerviosa (Arcelus et al., 2011)."
    ],
    q: [
      "Julia, de 17 años, empezó con una anorexia restrictiva y dos años después presenta atracones y purgas. ¿Qué concepto lo describe?|Crossover diagnóstico|Continuidad homotípica|Multifinalidad|Muchas personas migran entre diagnósticos de TCA, algo que encaja con el modelo transdiagnóstico (Solmi et al., 2024).",
      "¿Qué ocupa el núcleo del modelo de Fairburn et al. (2003)?|La sobrevaloración del peso y la figura|La intolerancia a las emociones intensas|Las dificultades en las relaciones|Perfeccionismo, autoestima, intolerancia emocional y dificultades interpersonales rodean el núcleo como mantenedores.",
      "En la anorexia, ¿qué proporción de las muertes fue por suicidio según Arcelus et al. (2011)?|Una de cada cinco|Una de cada diez|Una de cada dos|Por eso la evaluación de la anorexia incluye el riesgo suicida.",
      "¿Por qué Watson et al. (2019) hablan de un origen «metabopsiquiátrico» de la anorexia?|Por sus correlaciones genéticas metabólicas|Por su elevada heredabilidad en gemelos|Por su relación con el ideal de delgadez|Hallaron correlaciones genéticas con rasgos metabólicos, no solo psiquiátricos."
    ],
    inc: [
      "Sobre el riesgo de los TCA|Un conflicto familiar suele ser su causa principal|El perfeccionismo es un factor psicológico de riesgo|Las burlas sobre el cuerpo son un factor sociocultural|No hay una causa única, y buscar un culpable en la familia no tiene base."
    ],
    seq: [],
    cls: [
      "Factores de riesgo de los TCA|Genéticos: heredabilidad del 50–60 %; regiones de riesgo genómicas|Psicológicos: perfeccionismo; rasgos obsesivos; baja autoestima|Socioculturales: ideal de delgadez; burlas sobre el cuerpo"
    ] },
  { t: "La familia como recurso",
    tip: "El FBT, nacido en el Hospital Maudsley de Londres, trata a los progenitores como el recurso principal y no como la causa. Ocupa unas 20 sesiones en 6 a 12 meses, en tres fases: padres al mando de la comida, devolución gradual del control y adolescencia sin el trastorno. En la anorexia no supera a la terapia individual al terminar, sino a los 6 y 12 meses, y las guías lo sitúan en primera línea.",
    v: [
      "Agnosticismo sobre la causa=No se busca un culpable, se actúa sobre lo que mantiene el trastorno",
      "Externalizar el trastorno=Presentar la anorexia como algo separado del hijo o la hija",
      "Postura no autoritaria=El terapeuta asesora y confía en el saber de la familia",
      "Foco pragmático=Recuperar primero la nutrición y el peso, y después todo lo demás",
      "Hospital Maudsley=Centro londinense donde nació el tratamiento basado en la familia",
      "Primera fase del FBT=Los padres se encargan de la comida y acompañan cada toma",
      "Tercera fase del FBT=Se trabaja la adolescencia y la autonomía sin el trastorno",
      "Entorno menos intensivo=Lugar más ligero que sea seguro, casi siempre el ambulatorio"
    ],
    g: [
      "El FBT ocupa unas 20 sesiones repartidas en ___ meses.|6 a 12|3 a 6|12 a 18",
      "Lock et al. (2010) compararon el FBT con una terapia individual centrada en el ___.|adolescente|síntoma|peso",
      "La guía NICE NG69 recomienda para la anorexia en menores una terapia ___ centrada en la AN.|familiar|cognitiva|grupal",
      "En la segunda fase del FBT, el control de la comida vuelve poco a poco al ___.|adolescente|terapeuta|pediatra",
      "En la bulimia adolescente, a los 12 meses la diferencia entre FBT y TCC ya no fue ___.|significativa|favorable|medible"
    ],
    tf: [
      "En la anorexia, el FBT supera a la terapia individual ya al terminar el tratamiento.|F|Al terminar no hubo diferencias en remisión completa. La ventaja apareció a los 6 y 12 meses (Lock et al., 2010).",
      "Externalizar el trastorno ayuda a ser firme con la anorexia sin enfadarse con la persona.|V",
      "La revisión Cochrane de Fisher et al. (2019) califica de alta la certeza de que el FBT supera a otras terapias.|F|La califica de baja o muy baja: no hay pruebas suficientes de que supere a otras terapias.",
      "En la bulimia adolescente, el FBT logró antes que la TCC la abstinencia de atracones y purgas.|V"
    ],
    q: [
      "Los padres de Lara, de 14 años, deciden qué se come en casa y la acompañan en cada comida mientras recupera la nutrición. ¿En qué fase del FBT están?|La primera|La segunda|La tercera|En la primera fase los padres están al mando de la alimentación. En la segunda, el control vuelve poco a poco a la adolescente.",
      "Al terminar el tratamiento, la abstinencia en la bulimia adolescente fue del 39 % con FBT. ¿Y con TCC?|20 %|32 %|44 %|Le Grange et al. (2015): FBT 39, 44 y 49 % y TCC 20, 25 y 32 %, al terminar, a los 6 y a los 12 meses.",
      "¿Qué principio del FBT implica no buscar un culpable en la familia?|El agnosticismo sobre la causa|La externalización del trastorno|La postura no autoritaria del terapeuta|Los progenitores no son la causa, sino el recurso. Se actúa sobre lo que mantiene el trastorno.",
      "Según la guía canadiense (Couturier et al., 2020), ¿dónde debe tratarse una anorexia adolescente médicamente estable?|En el ambulatorio, si es seguro|En una unidad de hospitalización|En un hospital de día, por norma|Se pronuncia a favor del FBT y del entorno menos intensivo que sea seguro: casi siempre, el ambulatorio."
    ],
    inc: [
      "Sobre el FBT|El terapeuta dirige y decide el menú de la familia|Los padres están al mando de la comida al principio|La nutrición y el peso se recuperan primero|El terapeuta adopta una postura no autoritaria: asesora y confía en el saber de la familia."
    ],
    seq: [
      "Fases del FBT|Los padres se encargan de la comida>El control vuelve poco a poco al adolescente>Se trabaja la adolescencia sin el trastorno"
    ],
    cls: [] },
  { t: "Otras terapias y sus límites",
    tip: "La TCC mejorada (TCC-E) deriva del modelo transdiagnóstico, es individual y se organiza en cuatro etapas: arranque, revisión, núcleo y cierre. Dura unas 20 sesiones, unas 40 si hay bajo peso, y otras terapias tienen menos apoyo en menores. Ningún fármaco trata el núcleo de la anorexia y la medicación nunca debe ser el único tratamiento. Se prefiere el ambulatorio, y el ingreso queda para casos como la inestabilidad médica o el fracaso de opciones menos intensivas.",
    v: [
      "TCC-E=Terapia individual derivada del modelo transdiagnóstico, adaptada a cada formulación",
      "Etapa de arranque=Formular el caso, establecer una alimentación regular y empezar autorregistros",
      "Etapa de núcleo=Trabajar la sobrevaloración, la restricción y los desencadenantes",
      "Etapa de cierre=Consolidar lo logrado y preparar un plan frente a las recaídas",
      "TCC-E ampliada=Versión con módulos para los cuatro mantenedores del modelo",
      "Ensayo ANTOP=Estudio de terapia psicodinámica focal en mujeres adultas con anorexia",
      "Síndrome de realimentación=Riesgo al recuperar la nutrición tras una restricción grave",
      "Autoayuda guiada=Primer escalón basado en la TCC, útil en la bulimia y los atracones"
    ],
    g: [
      "La TCC-E dura unas 20 sesiones, y unas ___ si hay bajo peso.|40|30|60",
      "La DBT es útil cuando hay desregulación emocional o ___.|autolesiones|bajo peso|atracones",
      "La terapia interpersonal se ha estudiado sobre todo en adultos con bulimia y ___.|atracones|anorexia|ARFID",
      "Le Grange et al. (2022) compararon TCC-E y FBT en un estudio no ___.|aleatorizado|longitudinal|publicado",
      "Los fármacos pueden usarse para problemas ___, como la depresión.|asociados|nucleares|alimentarios"
    ],
    tf: [
      "La TCC-E se aplica igual en adolescentes que en adultos, sin participación de la familia.|F|En adolescentes, la familia participa en algunas sesiones.",
      "En el estudio de Le Grange et al. (2022), el FBT logró más ganancia de peso que la TCC-E.|V",
      "El ensayo ANTOP demostró la eficacia de la terapia psicodinámica focal en adolescentes con anorexia.|F|Se hizo con mujeres adultas, a los 5 años muchas seguían enfermas y no hay ensayos en adolescentes.",
      "La bulimia casi siempre se trata de forma ambulatoria.|V"
    ],
    q: [
      "La familia de Sofía, de 16 años y con anorexia, no puede supervisar las comidas. ¿Qué alternativa propone la NICE?|TCC individual para TCA|Medicación como tratamiento único|Psicodinámica focal del ANTOP|Si la terapia familiar no es aceptable o no funciona, propone TCC individual para TCA o terapia centrada en el adolescente.",
      "¿Por qué la diferencia entre TCC-E y FBT de Le Grange et al. (2022) debe leerse con cautela?|No hubo asignación al azar|La muestra era de adultos|No se midió el peso|Sin aleatorización, la diferencia podría deberse a quién recibió cada tratamiento.",
      "¿En qué etapa de la TCC-E se valora el progreso y se decide en qué centrarse?|Revisión|Arranque|Núcleo|La revisión es la segunda etapa, entre el arranque y el trabajo central del núcleo.",
      "¿Qué motivo justifica el ingreso de una adolescente con un TCA?|La inestabilidad médica|El subtipo con purgas|Un diagnóstico de bulimia|Se prefiere el ambulatorio, y la bulimia casi siempre se trata así. El ingreso se reserva para la inestabilidad médica, entre otros motivos."
    ],
    inc: [
      "Sobre las terapias de los TCA en menores|Lo eficaz en adultas se traslada sin más a niñas|A menor edad, más peso tiene el papel parental|La autoayuda guiada es un primer escalón en la bulimia|El tratamiento de una niña exige contar con la familia y ajustarse a su desarrollo."
    ],
    seq: [
      "Etapas de la TCC-E|Arranque>Revisión>Núcleo>Cierre"
    ],
    cls: [] }
] },
{ n: 4, t: "Más allá de la delgadez", cap: 2, pir: "media", mods: [
  { t: "Atracones y cuadros especificados",
    tip: "El trastorno por atracón comparte con la bulimia los atracones, pero no la compensación regular, y no equivale a obesidad. En menores pesa más la pérdida de control que la cantidad. Quien sufre sin cumplir un cuadro completo recibe un OSFED, como la anorexia atípica, que cumple todos los criterios de la anorexia salvo el peso bajo y no es leve por tener un peso normal.",
    v: [
      "Trastorno por atracón=Atracones semanales durante tres meses, con malestar y sin compensación regular",
      "Pérdida de control=Sensación de no poder parar, aunque lo ingerido no sea extraordinario",
      "OSFED=Categoría especificada para TCA con deterioro que no cumplen un cuadro completo",
      "Anorexia atípica=Todos los criterios de la anorexia salvo el peso bajo, pese a una pérdida importante",
      "Trastorno por purgas=Purgas recurrentes sin atracones",
      "Síndrome de ingestión nocturna=Comer tras despertarse o en exceso tras la cena, con conciencia de hacerlo",
      "Categoría no especificada=Se usa cuando el clínico no indica el motivo",
      "Lee et al. (2026)=Metaanálisis con malestar comparable entre anorexia atípica y típica"
    ],
    g: [
      "Para el trastorno por atracón se exigen al menos ___ rasgos asociados, como comer a solas por vergüenza.|tres|dos|cuatro",
      "En menores se atiende más a la pérdida de control que a la ___ de comida.|cantidad|calidad|variedad",
      "La bulimia de baja frecuencia o de duración limitada es un ejemplo de ___.|OSFED|ARFID|TCA no especificado",
      "Como primer escalón en el trastorno por atracón es útil la autoayuda ___ basada en la TCC.|guiada|grupal|familiar",
      "En el trastorno por atracón, el peso es ___.|variable|siempre alto|siempre normal"
    ],
    tf: [
      "La mayoría de las personas con obesidad cumple criterios de trastorno por atracón.|F|Hay personas con TA y peso medio, y la mayoría de las personas con obesidad no tiene un TA.",
      "La anorexia atípica tiene complicaciones parecidas a las de la típica, aunque menos frecuentes.|V",
      "Con un peso normal, la anorexia atípica es una forma leve que basta con vigilar.|F|Su malestar es comparable al de la típica. El peso actual no mide la gravedad: importan lo perdido y la velocidad.",
      "Las purgas recurrentes sin atracones se clasifican como trastorno por purgas dentro del OSFED.|V"
    ],
    q: [
      "Pau, de 15 años, tenía un peso por encima de la media, hizo una dieta muy estricta tras meses de burlas y ahora le aterra recuperar peso. Su peso está «en la media». ¿Qué se sospecha?|Anorexia atípica|Trastorno por atracón|Trastorno por purgas|Cumple los criterios de la anorexia salvo el peso bajo. Felicitarle por adelgazar puede retrasar el diagnóstico.",
      "Marc, de 16 años, se da atracones con pérdida de control cada semana desde hace cinco meses, siente culpa y nunca compensa. ¿Qué diagnóstico encaja?|Trastorno por atracón|Bulimia de baja frecuencia|Síndrome de ingestión nocturna|Sin compensación regular no puede ser bulimia. Cumple la frecuencia, la duración y el malestar del TA.",
      "¿Qué distingue la bulimia del trastorno por atracón?|La compensación regular|La pérdida de control|La frecuencia semanal|Ambos tienen atracones semanales con pérdida de control durante tres meses. Solo la bulimia exige compensar.",
      "Un adolescente se despierta de madrugada y come en exceso, consciente de lo que hace. ¿Qué especificación del OSFED encaja?|Síndrome de ingestión nocturna|Trastorno por purgas|Atracón de baja frecuencia|Comer tras despertarse por la noche, con conciencia de hacerlo, define este síndrome."
    ],
    inc: [
      "Sobre el trastorno por atracón|Equivale a glotonería o a falta de voluntad|Exige malestar intenso por los atracones|Excluye la compensación regular|No es glotonería ni falta de voluntad, sino un trastorno con criterios definidos."
    ],
    seq: [],
    cls: [
      "Bulimia o trastorno por atracón|Bulimia nerviosa: compensación regular; autoevaluación centrada en la figura como criterio; peso habitualmente normal|Trastorno por atracón: sin compensación regular; peso variable; malestar intenso por los atracones"
    ] },
  { t: "Evitar o restringir la comida",
    tip: "El ARFID describe a menores que comen muy poco o muy pocos alimentos sin miedo a engordar, con consecuencias físicas o sociales. Thomas et al. (2017) describen tres perfiles combinables: sensorial, poco interés y miedo a las consecuencias. La pregunta clave es por qué no come, siempre descartando una causa médica, y su tratamiento con TCC-AR o FBT adaptado tiene por ahora evidencia preliminar.",
    v: [
      "ARFID=Restricción sin miedo a engordar, con consecuencias físicas o sociales",
      "Perfil sensorial=Rechazo intenso de texturas, olores, sabores o colores",
      "Perfil de poco interés=Poco apetito y escaso placer al comer",
      "Miedo a las consecuencias=Temor a atragantarse, vomitar o sentir dolor al comer",
      "Neofobia alimentaria=Desconfianza hacia lo nuevo, habitual entre los dos y los seis años",
      "TCC-AR=TCC adaptada a la evitación o restricción de la ingesta",
      "Grupo médico agudo=Subgrupo del 52 % hallado por Katzman et al. (2022) en una muestra pediátrica",
      "Kurz et al. (2015)=Cribado con un 3,2 % de escolares suizos con rasgos por autoinforme"
    ],
    g: [
      "La diferencia clave entre el ARFID y la anorexia es la ausencia de ___.|miedo a engordar|pérdida de peso importante|déficit nutricional",
      "En la muestra de Katzman et al. (2022), el perfil ___ fue minoritario, con un 6,9 %.|sensorial|de poco interés|médico agudo",
      "El ARFID coexiste a menudo con ansiedad o con ___.|autismo|bulimia|pica",
      "En el perfil de miedo se aplica una ___ gradual, como en la ansiedad.|exposición|restricción|relajación",
      "En el perfil sensorial se ofrecen alimentos ___ a los ya aceptados.|parecidos|contrarios|ajenos"
    ],
    tf: [
      "Un adolescente con ARFID puede estar delgado, pero no quiere estarlo.|V",
      "La neofobia de un niño de 4 años que crece bien y come en los cumpleaños justifica diagnosticar ARFID.|F|La selectividad propia de la edad no tiene consecuencias: el niño crece bien y su vida social no se resiente.",
      "El 3,2 % de Kurz et al. (2015) es la prevalencia de ARFID diagnosticado en escolares suizos.|F|Procede de un autoinforme de rasgos: es una cifra de cribado, no de diagnósticos.",
      "Si el ARFID coexiste con una enfermedad médica, la restricción debe superar lo que esta explicaría.|V"
    ],
    q: [
      "Rayan, de 8 años, solo acepta alimentos blandos y de color claro y ha dejado de comer en el comedor escolar. No le preocupa su figura. ¿Qué perfil de ARFID sugiere?|Sensorial|Poco interés|Miedo a las consecuencias|Rechaza texturas y colores. El de poco interés implica escaso apetito y el de miedo, temor a atragantarse o vomitar.",
      "Elia, de 11 años, se olvida de comer, se llena enseguida y no disfruta de las comidas. ¿Qué abordaje encaja con su perfil?|Estructurar las comidas|Exponer texturas parecidas|Exposición al atragantamiento|En el perfil de poco interés se estructuran las comidas. La exposición se reserva para los perfiles sensorial y de miedo.",
      "¿Cuál de estas NO es una consecuencia que cuente para el ARFID?|Miedo a ganar peso|Déficit nutricional|Dependencia de suplementos|El miedo a engordar orienta a la anorexia. Pérdida de peso, déficit, suplementos o interferencia social sí cuentan.",
      "Un niño come muy poco durante una crisis familiar en la que falta comida en casa. ¿Puede diagnosticarse ARFID?|No, se explica por falta de alimentos|Sí, si hay pérdida de peso importante|Sí, si dura más de un mes|El ARFID no se diagnostica si la restricción se explica por falta de alimentos o por una práctica cultural."
    ],
    inc: [
      "Sobre el ARFID|Implica alteración de la imagen corporal|Puede causar interferencia social marcada|Puede requerir alimentación por sonda|No hay miedo a engordar ni preocupación por la figura: eso orientaría a la anorexia."
    ],
    seq: [],
    cls: [
      "Perfiles de ARFID|Sensorial: rechaza texturas; rechaza olores o colores; solo alimentos crujientes|Poco interés: escaso apetito; se llena enseguida; poco placer al comer|Miedo a las consecuencias: temor a atragantarse; solo purés tras atragantarse; miedo a vomitar"
    ] },
  { t: "Pica y rumiación",
    tip: "La pica es comer de forma persistente sustancias no nutritivas y no alimentarias durante al menos un mes, de forma impropia del desarrollo, por lo que no se diagnostica antes de los 2 años. La rumiación es la regurgitación repetida y sin esfuerzo durante al menos un mes, sin causa digestiva que la explique. En ambas la evaluación empieza por el médico, y el tratamiento conductual se basa en el análisis funcional o en una respuesta incompatible.",
    v: [
      "Pica=Ingesta persistente de sustancias no nutritivas al menos un mes",
      "Rumiación=Regurgitación repetida y sin esfuerzo, sin causa médica, al menos un mes",
      "Refuerzo automático=La conducta se mantiene por la propia sensación que produce",
      "Refuerzo diferencial=Reforzar conductas alternativas o incompatibles con la conducta problema",
      "Enriquecer el entorno=Ofrecer al niño otras fuentes de estimulación",
      "Respiración diafragmática=Técnica que dificulta regurgitar mientras se practica",
      "Respuesta incompatible=Conducta que no puede darse a la vez que la que se quiere reducir",
      "Delaney et al. (2015)=Pica y rumiación poco frecuentes entre quienes buscan tratamiento por TCA"
    ],
    g: [
      "La pica puede causar intoxicaciones, por ejemplo con ___ antigua.|pintura|madera|tela",
      "La pica y la rumiación exigen una duración mínima de ___.|un mes|tres meses|seis meses",
      "La pica se mantiene a menudo por refuerzo ___ y no por la atención de los demás.|automático|negativo|social",
      "En la pica, el pediatra descarta carencias como la de ___.|hierro|calcio|vitamina D",
      "En la rumiación, el alimento vuelve a la boca sin náuseas ni ___.|arcadas|dolor|hambre"
    ],
    tf: [
      "La pica se diagnostica siempre que aparezca junto a una discapacidad intelectual o un autismo.|F|Con otro trastorno, solo se diagnostica si es lo bastante grave para requerir atención propia.",
      "La rumiación puede darse en adolescentes y adultos sin discapacidad intelectual.|V",
      "Puede diagnosticarse rumiación aunque un reflujo gastroesofágico explique la regurgitación.|F|No debe deberse a una enfermedad digestiva como el reflujo. Por eso el primer paso es la evaluación médica.",
      "Si comer tierra es una práctica cultural aceptada, no cuenta para diagnosticar pica.|V"
    ],
    q: [
      "Iván, de 7 años y con discapacidad intelectual, come trozos de papel sobre todo cuando está solo y sin actividad. ¿Qué plan encaja con el análisis funcional?|Ocupar sus ratos libres y reforzar alternativas|Reñirle cada vez que se lleve el papel a la boca|Retirarle la atención cada vez que coma papel|Parece mantenerse por refuerzo automático en ratos sin estímulos: se enriquece el entorno y se refuerzan conductas alternativas.",
      "Claudia, de 13 años, regurgita tras casi todas las comidas sin náuseas y evita comer con sus amigas. El digestivo descarta causa orgánica. ¿Qué técnica tiene más apoyo?|Respiración diafragmática|Exposición a texturas|Restricción de la comida|Practicada al notar la sensación previa, funciona como respuesta incompatible. Restringir la comida agravaría la malnutrición.",
      "¿Por qué se recomienda no diagnosticar la pica antes de los 2 años?|Los bebés se llevan todo a la boca|Los análisis médicos no son fiables|Los riesgos médicos son menores|Antes de esa edad, llevarse objetos a la boca es propio del desarrollo y no impropio de él.",
      "¿Cuál de estos es un riesgo médico propio de la pica?|Obstrucción intestinal|Síndrome de realimentación|Hipotermia por bajo peso|También intoxicaciones, parásitos y lesiones dentales. Las otras opciones se asocian a la restricción alimentaria."
    ],
    inc: [
      "Sobre la pica y la rumiación|Son frecuentes entre quienes tratan un TCA|La evaluación de ambas empieza por el médico|La rumiación puede aparecer en bebés|Son poco frecuentes en esa población (Delaney et al., 2015), pero conviene preguntar porque a menudo nadie lo hace."
    ],
    seq: [],
    cls: [
      "Pica o rumiación|Pica: tierra o tiza; hilos o pelo; no antes de los 2 años; refuerzo automático|Rumiación: regurgitación sin esfuerzo; masticar de nuevo; respiración diafragmática; descartar reflujo"
    ] },
  { t: "Cribar y prevenir",
    tip: "Cribar no es diagnosticar: un cribado señala a quién evaluar, y el diagnóstico exige entrevista clínica, exploración física y valoración del deterioro. En el SCOFF, cinco preguntas de sí o no, dos o más positivas indican que hay que evaluar. La prevención con más apoyo es la basada en la disonancia cognitiva, como el Body Project, y las charlas alarmistas o que detallan conductas pueden empeorar las cosas.",
    v: [
      "Cribado=Identifica a quién conviene evaluar con más detalle",
      "SCOFF=Cinco preguntas de sí o no, con dos positivas como aviso (Morgan et al., 1999)",
      "ChEAT=Versión del EAT adaptada a niños en edad escolar",
      "EDE-Q=Autoinforme derivado de la entrevista EDE para valorar gravedad y cambio",
      "Prevención universal=Dirigida a todos, por ejemplo a un curso entero",
      "Prevención selectiva=Dirigida a grupos con más riesgo, como chicas muy insatisfechas con su cuerpo",
      "Prevención indicada=Dirigida a quienes ya muestran síntomas iniciales",
      "Body Project=Programa en el que se argumenta contra el ideal de delgadez"
    ],
    g: [
      "En el SCOFF, ___ o más respuestas positivas indican que hay que evaluar.|dos|tres|una",
      "El EAT-26 es un cuestionario de actitudes ante la ___.|comida|imagen corporal|actividad física",
      "Stice et al. (2019) hallaron un efecto de 0,57 sobre la ___ del ideal de delgadez.|interiorización|prevalencia|difusión",
      "Sobre los síntomas de TCA, el efecto de la prevención por disonancia fue de ___.|0,31|0,57|0,46",
      "En casa ayuda que las conversaciones giren en torno a la salud y no en torno al ___.|peso|deporte|horario"
    ],
    tf: [
      "El 22,36 % de López-Gil et al. (2023) es la prevalencia de TCA en niños y adolescentes.|F|Mide conducta alimentaria alterada con cribados como el SCOFF, no diagnósticos clínicos.",
      "Un SCOFF negativo descarta un trastorno de la conducta alimentaria.|F|Un cribado no diagnostica ni descarta un TCA. Solo indica a quién conviene evaluar con más detalle.",
      "Las charlas que describen conductas con detalle pueden empeorar las cosas porque enseñan lo que se quiere evitar.|V",
      "El SCOFF pregunta, entre otras cosas, por los vómitos y por la pérdida de control al comer.|V"
    ],
    q: [
      "En un instituto, Valeria, de 15 años, da dos respuestas positivas en el SCOFF. ¿Qué debe hacer la orientadora?|Proponer una evaluación completa|Comunicarle que tiene un TCA|Repetir el SCOFF a final de curso|Un cribado positivo indica a quién evaluar. Hablar con ella y su familia y derivar al centro de salud es el uso correcto.",
      "Un programa se aplica a todas las alumnas y alumnos de 3.º de ESO de un instituto. ¿Qué nivel de prevención es?|Universal|Selectiva|Indicada|Se dirige a todos. La selectiva se centra en grupos de más riesgo y la indicada, en quienes ya tienen síntomas iniciales.",
      "¿Por qué funciona la prevención por disonancia cognitiva?|Defender lo contrario resta fuerza al ideal|Informa con detalle de los riesgos médicos|Enseña a vigilar lo que se come cada día|Las participantes argumentan contra el ideal de delgadez y, al defender lo contrario de lo que creían, ese ideal pierde fuerza.",
      "¿Qué instrumento conviene para seguir el cambio y valorar la gravedad de un TCA?|El EDE-Q|El SCOFF|El ChEAT|El EDE-Q deriva de la entrevista EDE. El SCOFF y el ChEAT son instrumentos de cribado."
    ],
    inc: [
      "Sobre el cribado de los TCA|Un SCOFF positivo ya es un diagnóstico|El ChEAT se usa en niños en edad escolar|El EAT-26 se usa en adolescentes y adultos|El diagnóstico exige entrevista clínica, exploración física y valoración del deterioro."
    ],
    seq: [],
    cls: [
      "Niveles de prevención|Universal: todo un curso; toda la población escolar|Selectiva: adolescentes muy insatisfechas con su cuerpo; grupos con más riesgo|Indicada: síntomas iniciales; primeros signos de un TCA"
    ] }
] }
);

// SAIMAP Psicología · Psicología Infantil · Unidades 05–08
window.COURSE.units.push(
{ n: 5, t: "Mojar la cama: la enuresis", cap: 3, pir: "alta", mods: [
  { t: "Cómo se aprende a controlar",
    tip: "El control de esfínteres depende de la maduración, la práctica y la reacción de la familia, y sigue un orden estable: heces de noche, heces de día, orina de día y orina de noche. La continencia nocturna llega la última porque no se entrena despierto. Mojar la cama se explica por tres mecanismos que pueden sumarse (mucha orina nocturna, vejiga hiperactiva o pequeña y dificultad para despertar), con un peso genético importante.",
    v: [
      "Poliuria nocturna=Producción excesiva de orina mientras el niño duerme",
      "Vasopresina=Hormona antidiurética que reduce la producción de orina durante el sueño",
      "Vejiga hiperactiva=Se contrae antes de estar llena o admite menos volumen del esperado",
      "Dificultad para despertar=Elemento común: la señal de vejiga llena no alcanza el umbral para levantarse",
      "Continencia nocturna=Último control en adquirirse, porque no puede entrenarse despierto",
      "Control fecal nocturno=Primer control de esfínteres que suele adquirirse",
      "Carga familiar=Antecedente frecuente de un progenitor o un hermano que mojó la cama",
      "Vaciado reflejo=Forma en que el recién nacido evacúa la vejiga y el intestino"
    ],
    g: [
      "Lo primero que suele controlar un niño son las heces ___.|por la noche|durante el día|tras las comidas",
      "La continencia ___ es la última en llegar porque no se entrena despierto.|nocturna|diurna|fecal",
      "En parte de los casos de enuresis, la ___ no reduce lo suficiente la orina durante el sueño.|vasopresina|desmopresina|imipramina",
      "En la cohorte de Butler y Heron (2008), mojaba la cama alguna noche el ___ de los niños de 9,5 años.|9,5 %|30 %|2 %",
      "El elemento común a los tres mecanismos de la enuresis es la dificultad para ___.|despertar|retener|vaciar"
    ],
    tf: [
      "La continencia urinaria diurna se adquiere después de la nocturna.|F|Es al revés: la orina de noche es el último control, porque exige producir poca orina dormido o despertar con la vejiga llena.",
      "Que un niño de cuatro años que ya va solo al baño moje alguna noche entra dentro de lo esperable.|V",
      "De noche, la enuresis es más frecuente en las chicas que en los chicos.|F|Es al contrario: la enuresis nocturna es más frecuente en los chicos.",
      "Un estudio del genoma completo identificó regiones asociadas a la enuresis nocturna (Jørgensen et al., 2021).|V"
    ],
    q: [
      "Lucas, de 8 años, nunca ha pasado una semana seco, de día no tiene escapes y no lo despierta ni el despertador. Su madre mojó la cama de niña. ¿Qué perfil sugiere?|Dificultad para despertar y herencia|Vejiga hiperactiva por urgencia diurna|Recaída reactiva a un estrés reciente|No hay escapes de día ni estrés previo. El sueño profundo y el antecedente materno apuntan a dificultad para despertar con carga familiar.",
      "¿Por qué la continencia nocturna es la última en adquirirse?|Porque no se puede entrenar despierto|Porque el control fecal la retrasa|Porque depende solo de la voluntad del niño|Exige producir poca orina durmiendo o despertar con la vejiga llena, algo que no se practica de día.",
      "Según Jørgensen et al. (2021), ¿qué proporción de niños de 7 años tiene enuresis nocturna?|Entre el 10 y el 16 %|Alrededor del 30 %|Hasta un 2 %|El 30 % es mojar alguna noche a los 4,5 años (Butler y Heron, 2008) y el 2 %, la persistencia en la edad adulta.",
      "¿Qué relación tiene un acontecimiento estresante, como una mudanza, con la enuresis?|Puede preceder a una recaída en un niño seco|Es la causa principal de la enuresis primaria|Explica la mayoría de los casos persistentes|El estrés puede preceder a una recaída. Además, el malestar emocional también puede ser consecuencia de la enuresis, no solo su causa."
    ],
    inc: [
      "Sobre la enuresis nocturna|Es una forma de llamar la atención|Tiene una base genética importante|El niño moja la cama dormido|Es involuntaria y tiene base genética (Jørgensen et al., 2021). Castigar o ridiculizar aumenta la vergüenza y dificulta el tratamiento."
    ],
    seq: [
      "Orden habitual del control de esfínteres|Heces por la noche>Heces durante el día>Orina durante el día>Orina por la noche"
    ],
    cls: [] },
  { t: "Tipos y diagnóstico",
    tip: "El DSM-5-TR exige emisión repetida de orina, involuntaria o intencionada, al menos dos veces por semana durante tres meses (o con malestar o deterioro), desde los 5 años y sin sustancia ni afección médica que la explique. Es primaria si nunca hubo seis meses secos y secundaria si reaparece tras ellos. La ICCS separa la forma monosintomática de la no monosintomática, en la que los síntomas de día se tratan antes.",
    v: [
      "Enuresis primaria=El niño nunca ha estado seco seis meses seguidos",
      "Enuresis secundaria=Reaparición de los escapes tras al menos seis meses seco",
      "Monosintomática=Solo moja de noche y la vejiga funciona bien de día",
      "No monosintomática=Moja de noche y además tiene urgencia, escapes o frecuencia anómala de día",
      "Incontinencia de urgencia=Ganas repentinas que no dan tiempo a llegar al baño",
      "Aplazamiento de la micción=Retrasar ir al baño, a menudo absorto jugando, hasta que se escapa",
      "ICCS=Sociedad internacional que propone una terminología más precisa (Austin et al., 2016)",
      "Incontinencia urinaria diurna=Término de la ICCS para los escapes de orina durante el día"
    ],
    g: [
      "El DSM-5-TR no diagnostica la enuresis antes de los ___ años.|5|4|6",
      "La frecuencia mínima de la enuresis es de dos veces por semana durante ___ meses seguidos.|tres|seis|doce",
      "Para hablar de enuresis secundaria debe haber un periodo seco de al menos ___ meses.|seis|tres|doce",
      "La guía de la ICCS sitúa el tratamiento activo hacia los ___ años, aproximadamente.|6|5|8",
      "Con síntomas de vejiga durante el día, la enuresis es ___ según la ICCS.|no monosintomática|monosintomática|secundaria"
    ],
    tf: [
      "El criterio del DSM-5-TR admite que la emisión sea intencionada, aunque en la práctica la nocturna es involuntaria.|V",
      "Un niño de 4 años que moja la cama cuatro noches por semana desde hace seis meses cumple criterios de enuresis.|F|Por debajo de los 5 años, de edad cronológica o de desarrollo, no se diagnostica, por mucho que moje.",
      "La ICCS reserva el término «enuresis» para los escapes durante el sueño.|V",
      "Si un niño moja menos de dos veces por semana, no puede diagnosticarse enuresis en ningún caso.|F|También basta que cause malestar o deterioro clínicamente significativo en lo social, lo escolar u otras áreas."
    ],
    q: [
      "Irene, de 8 años, estuvo un año entero seca. Desde hace cuatro meses moja la cama tres noches por semana y de día corre al baño con urgencia. ¿Cómo se clasifica?|Secundaria y no monosintomática|Primaria y no monosintomática|Secundaria y monosintomática|Hubo más de seis meses secos, así que es secundaria. La urgencia diurna la hace no monosintomática.",
      "¿Qué implica en la práctica que una enuresis sea no monosintomática?|Tratar antes los síntomas diurnos|Empezar directamente por la alarma|Esperar a que cumpla los 6 años|Con urgencias de día, empezar por la alarma nocturna suele fracasar: primero se tratan los síntomas de vejiga diurnos.",
      "¿Qué excluye el último criterio del DSM-5-TR para la enuresis?|Un diurético o una afección como la diabetes|Un acontecimiento estresante reciente|Los escapes que se producen durante el día|El estrés puede preceder a la enuresis secundaria y los escapes de día se especifican. Lo excluido son sustancias y afecciones médicas.",
      "Un niño retrasa ir al baño porque está absorto jugando y se le escapa la orina por la tarde. ¿Cómo lo describe el DSM-5-TR?|Aplazamiento de la micción|Incontinencia de urgencia|Enuresis nocturna secundaria|En la urgencia, las ganas son repentinas y no dan tiempo. Aquí el niño pospone ir hasta que se le escapa."
    ],
    inc: [
      "Sobre los tipos de enuresis|La primaria reaparece tras un periodo seco|La monosintomática se trata directamente|La CIE-11 coincide en lo esencial con el DSM|La que reaparece tras seis meses secos es la secundaria. La primaria nunca alcanzó seis meses seguidos sin mojar."
    ],
    seq: [],
    cls: [
      "Enuresis según la historia del control|Primaria: nunca ha estado seis meses seco; la forma más frecuente|Secundaria: vuelve tras seis meses seco; obliga a buscar qué ha cambiado; puede seguir a una infección"
    ] },
  { t: "Evaluar antes de tratar",
    tip: "Antes de tratar hay que descartar causas médicas, detectar problemas que deben tratarse primero y comprobar que la familia y el niño pueden seguir el plan. El diario miccional separa la forma monosintomática de la que no lo es, y el registro de noches secas y mojadas da la línea base. Un goteo continuo, el dolor o la pérdida de peso exigen derivar a medicina sin esperar.",
    v: [
      "Diario miccional=Registro de bebida, micciones, volumen, urgencia y escapes durante varios días",
      "Registro de noches=Anotación de noches secas y mojadas que sirve de línea base",
      "Goteo continuo=Escape de día y de noche que puede indicar una anomalía estructural",
      "Apnea=Pausas al respirar durante el sueño, con ronquidos, asociadas a la enuresis",
      "Recto lleno=Por estreñimiento, presiona la vejiga y dificulta el control",
      "Sed excesiva=Junto con orina abundante, obliga a descartar una diabetes",
      "Escozor al orinar=Junto con fiebre o dolor, sugiere una infección urinaria",
      "Asociación con el TDAH=Relación frecuente, pero no causal, entre incontinencia y problemas de conducta"
    ],
    g: [
      "Si la familia llega a psicología sin informe médico, lo primero es pedir la revisión ___.|pediátrica|neurológica|psiquiátrica",
      "El diario ___ permite separar la forma monosintomática de la que no lo es.|miccional|de sueño|de comidas",
      "Los ronquidos y las pausas al respirar pueden indicar una ___ asociada a la enuresis.|apnea|epilepsia|diabetes",
      "La relación entre incontinencia y TDAH hallada por von Gontard et al. (2020) es una ___.|asociación|causa|consecuencia",
      "El registro de noches secas y mojadas da la ___ con la que se compara el tratamiento.|línea base|meta final|norma de edad"
    ],
    tf: [
      "Una enuresis con goteo continuo de día y de noche puede manejarse primero con medidas básicas en casa.|F|El goteo continuo puede indicar una anomalía estructural y exige derivar a medicina sin esperar.",
      "El estreñimiento puede dificultar el control de la vejiga porque el recto lleno la presiona.|V",
      "Según von Gontard et al. (2020), el TDAH es una de las causas de la enuresis.|F|Hallaron una asociación, no una relación causal: el TDAH no hace que se moje la cama, ni a la inversa.",
      "Un niño con TDAH puede tener más dificultades para seguir un tratamiento con muchos pasos, como la alarma.|V"
    ],
    q: [
      "Hugo, de 9 años, lleva dos meses con una alarma sin resultado. Ronca mucho y defeca cada cuatro días. ¿Qué conviene hacer?|Tratar antes estreñimiento y ronquidos|Mantener la alarma hasta los tres meses|Cambiar la alarma por la cama seca sola|La alarma no era mala, se aplicó demasiado pronto. Y la cama seca sin alarma no tiene apoyo.",
      "¿Qué señal obliga a descartar una diabetes en un niño que moja la cama?|Sed excesiva y orina abundante|Ronquidos con pausas al respirar|Escozor y fiebre al orinar|Los ronquidos apuntan a una apnea y el escozor con fiebre, a una infección urinaria.",
      "¿Para qué sirve preguntar por la actitud de la familia antes de tratar?|Para ver si puede sostener el plan|Para confirmar el tipo de enuresis|Para descartar una causa médica|Se valora si hay castigos o burlas, si el niño quiere dejar de mojar y si la familia puede levantarse de noche.",
      "¿Cuál de estas metas suele motivar más a un niño con enuresis?|Ir a la excursión de fin de curso|Dejar de mojar la cama cuanto antes|Pasar catorce noches secas seguidas|Muchos niños dejan de ir a campamentos. Una meta ligada a lo que la enuresis les impide motiva más que «dejar de mojar»."
    ],
    inc: [
      "Sobre la evaluación de la enuresis|Puede empezarse sin revisión pediátrica|El diario miccional se lleva varios días|El dolor obliga a derivar a medicina|Si la familia acude sin informe médico, lo primero es pedir la revisión pediátrica."
    ],
    seq: [],
    cls: [] },
  { t: "Alarma, desmopresina y cama seca",
    tip: "Primero se tratan el estreñimiento y los síntomas de día. En la enuresis monosintomática, tras las medidas básicas, la alarma y la desmopresina son la primera línea. La alarma es lenta y se mantiene hasta 14 noches secas seguidas, y la desmopresina es rápida, pero su efecto no se mantiene al retirarla. La cama seca solo tiene apoyo si incluye la alarma, y levantar al niño de noche no enseña a estar seco.",
    v: [
      "Alarma=Sensor que suena con las primeras gotas y despierta al niño",
      "Desmopresina=Análogo de la vasopresina que reduce la orina producida por la noche",
      "Cama seca=Paquete operante intensivo de Azrin, Sneed y Foxx (1974)",
      "Sobreaprendizaje=Beber algo más antes de dormir, ya seco y con alarma, para prevenir recaídas",
      "Práctica positiva=Ensayo repetido de ir al baño incluido en el paquete de Azrin",
      "Entrenamiento en retención=Aguantar cada vez más de día para ampliar la vejiga, sin apoyo suficiente",
      "Imipramina=Tricíclico que nunca es primera línea por su toxicidad",
      "Mowrer y Mowrer=Autores que describieron la alarma en 1938"
    ],
    g: [
      "NICE CG111 recomienda mantener la alarma hasta lograr ___ noches secas seguidas.|14|7|28",
      "El progreso con la alarma se valora a las ___ semanas.|4|2|12",
      "En su origen, la alarma se explicó como condicionamiento ___.|clásico|operante|vicario",
      "Sin la ___, no hay pruebas de que la cama seca funcione (Glazener et al., 2004).|alarma|desmopresina|limpieza",
      "Shepard et al. (2017) clasifican levantar al niño por la noche como tratamiento ___ eficaz.|posiblemente|probablemente|escasamente"
    ],
    tf: [
      "La desmopresina mantiene su efecto meses después de retirarla.|F|Es rápida, pero el efecto no se mantiene al retirarla (Glazener y Evans, 2002). Es la trampa PIR típica.",
      "La revisión Cochrane de Caldwell et al. (2020) demuestra que la alarma es superior a la desmopresina.|F|Concluye que no está claro que la supere, aunque con la alarma hubo menos efectos adversos.",
      "NICE CG111 aconseja reforzar conductas que el niño controla, como orinar antes de acostarse, y no las noches secas.|V",
      "Si a los 3 meses de alarma no hay mejoría, NICE CG111 aconseja no continuar con ella.|V"
    ],
    q: [
      "Los padres de Pablo, de 10 años, necesitan que esté seco en un campamento dentro de dos semanas. ¿Qué opción de primera línea encaja mejor?|La desmopresina, por su rapidez|La alarma, por su efecto duradero|La cama seca, por su intensidad|La desmopresina es rápida y útil antes de un campamento. La alarma es lenta y la cama seca exige la alarma y tiempo.",
      "Unos padres levantan a su hija cada noche a las doce para que orine. ¿Qué indica NICE CG111?|Evita la cama mojada, no enseña|Es el tratamiento de primera línea|Favorece la sequedad a largo plazo|La niña orina medio dormida y no aprende a responder a su vejiga. Por eso no es tratamiento de la enuresis.",
      "¿Qué diferencia teórica separa la alarma de la cama seca?|Clásico frente a operante|Operante frente a clásico|Vicario frente a clásico|La alarma se explicó por condicionamiento clásico y la cama seca es un paquete de corte operante.",
      "¿Para qué se usa el sobreaprendizaje con la alarma?|Para que el control resista una vejiga más llena|Para acortar la fase inicial del tratamiento|Para sustituir los despertares de los adultos|Ya seco, el niño bebe algo más antes de acostarse sin retirar la alarma, lo que previene recaídas."
    ],
    inc: [
      "Sobre los tratamientos de la enuresis|La imipramina es una opción de primera línea|La alarma es lenta y exige implicar a la familia|La desmopresina obliga a limitar la bebida esa noche|Los tricíclicos como la imipramina no son nunca primera línea, por su toxicidad."
    ],
    seq: [
      "Ruta de tratamiento de la enuresis|Tratar estreñimiento y síntomas de día>Medidas básicas en la monosintomática>Alarma o desmopresina según la familia>Revisión a las 4 semanas>Mantener la alarma hasta 14 noches secas"
    ],
    cls: [
      "Nivel de apoyo según Shepard et al. (2017)|Bien establecidos: alarma; cama seca|Probable o posiblemente eficaces: entrenamiento de amplio espectro en el hogar; levantar al niño por la noche|Cuestionables: entrenamiento en retención; hipnosis"
    ] }
] },
{ n: 6, t: "Escapes de heces: la encopresis", cap: 3, pir: "alta", mods: [
  { t: "Retener y rebosar",
    tip: "La encopresis más frecuente es retentiva: va unida a un estreñimiento funcional y los escapes son involuntarios. Una defecación dolorosa lleva a aguantar, las heces se endurecen, el recto se dilata y avisa menos, y las heces blandas rebosan alrededor de la masa. La forma no retentiva, sin estreñimiento, se describe aparte en Roma IV.",
    v: [
      "Encopresis=Emisión repetida de heces en lugares inapropiados a una edad en que deberían controlarse",
      "Estreñimiento funcional=Dificultad para evacuar sin causa orgánica que la explique",
      "Rebosamiento=Salida de heces blandas alrededor de una masa dura retenida en el recto",
      "Recto dilatado=Estado que envía menos señal de ganas y embota la sensibilidad",
      "Conducta de retención=Cruzar las piernas, ponerse de puntillas o esconderse al notar las ganas",
      "Roma IV=Criterios que clasifican los trastornos digestivos funcionales (Hyams et al., 2016)",
      "Forma no retentiva=Escapes de heces de consistencia normal sin estreñimiento",
      "Astringentes=Fármacos que empeorarían unos escapes confundidos con diarrea"
    ],
    g: [
      "En la mayoría de los casos, la encopresis es ___ y va unida a estreñimiento.|retentiva|no retentiva|primaria",
      "Los escapes por rebosamiento pueden confundirse con una ___.|diarrea|infección|alergia",
      "Un recto dilatado envía ___ señal de ganas.|menos|más|tanta",
      "La cifra del 8,17 % de Bloem et al. (2025) describe el estreñimiento funcional, no la ___.|encopresis|enuresis|diarrea",
      "La incontinencia fecal no retentiva se describe como cuadro aparte en los criterios de ___.|Roma IV|la ICCS|NICE CG111"
    ],
    tf: [
      "En la encopresis retentiva, el niño suele notar los escapes y decide no avisar.|F|A menudo ni los nota: la sensibilidad del recto está embotada. Preguntarle por qué no avisó no tiene respuesta.",
      "La encopresis es más frecuente en los chicos.|V",
      "Muchos niños con estreñimiento funcional no tienen escapes de heces.|V",
      "Un niño mantiene siempre la misma forma de encopresis a lo largo del tiempo.|F|Puede pasar de una forma a otra, y no siempre es fácil separarlas al principio. Por eso la evaluación médica va primero."
    ],
    q: [
      "Leo, de 6 años, evita el baño desde una deposición muy dolorosa. Al notar ganas se queda rígido junto a la mesa y le encuentran la ropa manchada. ¿Qué explica mejor el cuadro?|El círculo de la retención|Un descuido por pura pereza|Una encopresis no retentiva|El dolor lleva a aguantar, el recto se dilata y avisa menos, y las heces blandas rebosan sin que el niño lo note.",
      "¿Por qué tratar con astringentes los escapes de un niño retentivo empeoraría el problema?|Porque el escape es rebosamiento|Porque los astringentes causan dolor|Porque el niño no está estreñido|Los escapes son heces blandas que se filtran alrededor de la masa dura. Endurecerlas agravaría la retención.",
      "¿Qué hace que el círculo de la retención se alimente solo?|Los regaños aumentan la tensión y la retención|Las heces blandas estimulan las ganas de ir|El recto dilatado recupera la sensibilidad|La vergüenza y los regaños cierran el círculo por el lado emocional: la tensión ante el baño refuerza el aguantar.",
      "¿Qué caracteriza la incontinencia fecal no retentiva?|Heces normales sin estreñimiento|Heces duras con recto dilatado|Escapes líquidos por rebosamiento|En ella pesan más los factores emocionales y de conducta. El recto dilatado y el rebosamiento son propios de la retentiva."
    ],
    inc: [
      "Sobre la encopresis retentiva|Suele empezar por un deseo de desafiar|Puede empezar por una deposición dolorosa|Va unida a un estreñimiento funcional|El inicio suele ser algo pequeño, como una deposición dolorosa, un baño sin pestillo o un viaje. La realidad es casi la contraria a la rebeldía."
    ],
    seq: [
      "El círculo de la retención|La defecación duele>El niño aguanta>Las heces se endurecen y el recto se dilata>Disminuye la señal de ganas>Rebosan heces blandas sin control>La vergüenza y los regaños aumentan la retención"
    ],
    cls: [] },
  { t: "Evaluación médica y psicológica",
    tip: "El DSM-5-TR exige emisión repetida de heces en lugares inapropiados, al menos una vez al mes durante tres meses, desde los 4 años, sin sustancia ni afección médica que lo explique salvo por un mecanismo de estreñimiento. Se especifica con o sin estreñimiento e incontinencia por rebosamiento. La evaluación empieza en pediatría, que busca signos de alarma orgánicos, y sigue con la psicológica: hábitos, miedos, colegio, estrés y reacciones familiares.",
    v: [
      "Hirschsprung=Alteración congénita de los nervios del intestino que impide evacuar con normalidad",
      "Fallo de medro=Crecimiento insuficiente, signo de alarma de causa orgánica",
      "Signos de alarma=Indicios de causa orgánica, como un abdomen muy distendido",
      "Especificador con estreñimiento=Forma acompañada de incontinencia por rebosamiento",
      "Miedo al retrete=Temor a la cisterna, a caerse o al dolor que lleva a evitar el baño",
      "Registro de deposiciones=Anotación diaria de deposiciones en el inodoro, escapes y ratos sentado",
      "Luchas de poder=Conflicto en torno al baño, más relevante en la forma no retentiva",
      "Protocolo de protección=Pauta que se sigue si la entrevista revela indicios de maltrato o abuso"
    ],
    g: [
      "El DSM-5-TR diagnostica la encopresis desde los ___ años.|4|5|3",
      "La encopresis exige al menos un episodio al ___ durante tres meses.|mes|día|trimestre",
      "La encopresis se diagnostica antes que la enuresis porque el control ___ se adquiere antes.|intestinal|urinario|nocturno",
      "Un inicio de los problemas desde el periodo de ___ apunta a una causa orgánica.|recién nacido|preescolar|escolar",
      "El trabajo psicológico tiene sentido cuando la causa médica está descartada y el estreñimiento está en ___.|tratamiento|remisión|estudio"
    ],
    tf: [
      "La encopresis y la enuresis coinciden en exigir una duración de tres meses.|V",
      "El DSM-5-TR excluye la encopresis si los escapes se deben a cualquier afección médica, incluido el estreñimiento.|F|La exclusión tiene una salvedad: se admite la afección cuyo mecanismo implica estreñimiento.",
      "Existen muchos instrumentos específicos y validados para evaluar la encopresis.|F|Apenas existen. Se usan registros y escalas generales de problemas emocionales y de conducta para valorar lo que la acompaña.",
      "Las burlas o el acoso en el colegio por el olor forman parte de lo que explora la evaluación psicológica.|V"
    ],
    q: [
      "Sara, de 7 años, tiene escapes de heces normales dos veces al mes desde que nació su hermano hace cinco meses. No está estreñida y la exploración es normal. ¿Qué especificador encaja?|Sin estreñimiento ni rebosamiento|Con estreñimiento y rebosamiento|Una enuresis secundaria diurna|Heces normales, sin estreñimiento y con exploración normal encajan en la forma no retentiva.",
      "Un niño de 4 años y medio tiene un escape de heces al mes desde hace cuatro meses, sin causa médica. ¿Cumple el umbral del DSM-5-TR?|Sí, por edad, frecuencia y duración|No, porque exige dos episodios semanales|No, porque exige haber cumplido 5 años|Desde los 4 años, un episodio al mes durante tres meses. Dos por semana y 5 años son cifras de la enuresis.",
      "¿Qué valora el pediatra en la exploración inicial?|Si hay una masa fecal retenida|Si hay luchas de poder en casa|Si el niño teme la cisterna|El médico pregunta por las heces, explora el abdomen y valora si hay masa retenida. Lo demás corresponde a la evaluación psicológica.",
      "Durante la entrevista por una encopresis aparecen indicios de abuso. ¿Qué procede?|Seguir el protocolo de protección|Centrarse solo en el estreñimiento|Esperar a que acabe el tratamiento|Deben explorarse con cuidado y seguir el protocolo de protección del menor (Unidad 15)."
    ],
    inc: [
      "Sobre el diagnóstico de la encopresis|Exige dos episodios por semana|Admite escapes intencionados|Exige una edad mínima de 4 años|Dos por semana es la frecuencia de la enuresis. La encopresis pide un episodio al mes durante tres meses."
    ],
    seq: [],
    cls: [
      "Criterios del DSM-5-TR|Enuresis: desde los 5 años; dos veces por semana; orina en la cama o la ropa|Encopresis: desde los 4 años; una vez al mes; heces en la ropa o el suelo"
    ] },
  { t: "Laxantes y hábitos",
    tip: "La encopresis retentiva se trata combinando medicina y conducta en cinco pasos: explicar sin culpa, desimpactar, laxante de mantenimiento durante meses, entrenamiento en hábitos y retirada gradual. El entrenamiento en hábitos es operante: sentarse en el inodoro 5–10 minutos después de las comidas, con postura, registro y refuerzo. En la forma no retentiva no se usan laxantes.",
    v: [
      "Desimpactación=Vaciado médico del recto de la masa fecal retenida",
      "Laxante osmótico=Fármaco de mantenimiento, como el macrogol, que ablanda las heces",
      "Entrenamiento en hábitos=Sentarse tras las comidas con postura, registro y refuerzo, de base operante",
      "Taburete=Apoyo para los pies que deja las rodillas algo más altas que las caderas",
      "Explicar sin culpa=Dibujar el círculo de la retención con el niño y la familia",
      "Retirada gradual=Reducción paulatina del laxante con un plan ante recaídas",
      "Momento de sentarse=Entre 5 y 10 minutos después de comer, cuando el intestino se activa",
      "Revisión de Brazzelli=Cochrane de 2011: conducta más laxantes mejora a los laxantes solos"
    ],
    g: [
      "El entrenamiento en hábitos defecatorios se basa en el condicionamiento ___.|operante|clásico|vicario",
      "El laxante de mantenimiento suele durar ___, porque el recto tarda en recuperar el tono.|meses|días|semanas",
      "Sin ___ el recto, el rebosamiento continúa aunque se refuercen los hábitos.|desimpactar|registrar|explorar",
      "En la forma no retentiva no se usan ___.|laxantes|registros|refuerzos",
      "Se refuerzan conductas que el niño controla, como ___ en el inodoro.|sentarse|aguantar|no mancharse"
    ],
    tf: [
      "Retirar el laxante en cuanto mejoran los escapes es una causa frecuente de recaída.|V",
      "La pauta y la dosis del laxante las decide el psicólogo junto con la familia.|F|Son competencia médica. El psicólogo trabaja la explicación, los hábitos, el registro y el refuerzo.",
      "El entrenamiento en hábitos se basa en el condicionamiento clásico, como la alarma de la enuresis.|F|Es operante: se refuerzan conductas como sentarse y defecar en el inodoro. El clásico se asocia a la alarma.",
      "Una recaída por un viaje o un cambio de dieta no significa que el tratamiento haya fracasado.|V"
    ],
    q: [
      "Tras la desimpactación, Álex, de 7 años, toma laxante y se sienta en el inodoro después de cenar. ¿Qué conviene reforzar con pegatinas?|Los ratos sentado y las deposiciones|Solo los días sin ningún escape|La ropa limpia al final de la semana|Se refuerzan conductas que el niño controla, como sentarse e intentarlo, y las deposiciones en el inodoro.",
      "¿Qué concluye la revisión Cochrane de Brazzelli et al. (2011)?|Conducta y laxantes superan a laxantes solos|Los laxantes solos bastan en la retentiva|La conducta sola supera a la combinación|Ninguna de las dos basta por sí sola. La intervención conductual unida a los laxantes mejora los resultados.",
      "¿Para qué sirve el paso de explicar sin culpa?|Para que el problema sea el estreñimiento|Para que el niño asuma su responsabilidad|Para sustituir la desimpactación médica|El niño deja de ser el acusado y pasa a formar parte del equipo que resuelve el problema.",
      "¿Qué postura se recomienda al sentarse en el inodoro?|Pies en taburete y rodillas altas|Piernas colgando y espalda recta|De puntillas, con las piernas juntas|Esa postura facilita el empuje. Ponerse de puntillas o cruzar las piernas es lo que hace el niño para retener."
    ],
    inc: [
      "Sobre el tratamiento de la encopresis|La no retentiva se trata con laxantes|El laxante se retira de forma gradual|Se sienta al niño tras las comidas|Sin estreñimiento, los laxantes solo darían heces más blandas y más escapes."
    ],
    seq: [
      "Tratamiento de la encopresis retentiva|Explicar sin culpa>Desimpactar>Laxante de mantenimiento>Entrenamiento en hábitos>Retirada gradual"
    ],
    cls: [
      "Tratamiento según la forma de encopresis|Retentiva: desimpactación; laxante de mantenimiento durante meses; postura con taburete|No retentiva: sin laxantes; refuerzo de las deposiciones en el inodoro; trabajar el estrés y la oposición"
    ] },
  { t: "Lo que no añade nada",
    tip: "El biofeedback no debe ser rutina: Shepard et al. (2017) lo consideran probablemente eficaz, pero la revisión Cochrane de Brazzelli et al. (2011) no halla beneficio añadido al tratamiento convencional, porque cada fuente responde a una pregunta distinta. Castigar, pedir más esfuerzo con el recto dilatado, dar laxantes en la forma no retentiva o esperar sin tratar tampoco ayudan.",
    v: [
      "Biofeedback=Sensores que muestran la actividad del esfínter para aprender a relajarlo",
      "Beneficio añadido=Lo que un tratamiento aporta sobre lo que ya funciona",
      "Clasificación por niveles=Valora si hay estudios controlados con buenos resultados",
      "Esfínter externo=Músculo que algunos niños retenedores contraen al empujar en vez de relajarlo",
      "Castigo por escapes=Error que cierra el círculo de la retención por su lado emocional",
      "Colaborar en la limpieza=Parte de la autonomía del niño, siempre sin tono de sanción",
      "Esperar sin tratar=Opción que deja el recto dilatado y consolida el círculo",
      "Desesperanza=Obstáculo real en familias con varios intentos fallidos previos"
    ],
    g: [
      "Shepard et al. (2017) etiquetan el biofeedback como ___ eficaz.|probablemente|posiblemente|claramente",
      "La revisión de Brazzelli et al. (2011) no halla beneficio ___ con el biofeedback.|añadido|inicial|aparente",
      "La regla práctica es que el biofeedback no debe ser ___.|rutina|especializado|excepcional",
      "Pedirle más esfuerzo no funciona mientras el recto esté ___.|dilatado|vacío|irritado",
      "En la encopresis retentiva, esperar sin tratar deja que el círculo se ___.|consolide|rompa|invierta"
    ],
    tf: [
      "La contradicción sobre el biofeedback se debe a que una de las dos fuentes estudió la enuresis.|F|Cada fuente aplica un criterio distinto: una valora si funciona en estudios controlados y la otra, si añade algo a lo convencional.",
      "Pedir al niño que colabore en la limpieza como parte de su autonomía, sin tono de sanción, es distinto de castigarlo.|V",
      "Como ocurre a veces con la enuresis, en la encopresis retentiva conviene esperar a que se le pase.|F|Esperar deja el recto dilatado y consolida el círculo. Cuanto antes se rompe, mejor.",
      "El biofeedback puede plantearse en casos concretos, estudiados por especialistas, con dificultad persistente para relajar el esfínter.|V"
    ],
    q: [
      "La familia de Mario, de 8 años, le riñe delante de sus hermanos cada vez que hay un escape. ¿Qué efecto es más probable?|Más vergüenza y más retención|Menos escapes por miedo a la bronca|Ningún efecto sobre la retención|Los regaños cierran el círculo por su lado emocional y castigan algo que, en la forma retentiva, el niño ni nota.",
      "¿Qué pregunta responde la revisión Cochrane de Brazzelli et al. (2011) sobre el biofeedback?|Si añadirlo mejora lo que ya se consigue|Si supera a la lista de espera en ensayos|Si funciona en estudios controlados aislados|La de si funciona en estudios controlados es la pregunta de las clasificaciones por niveles, como la de Shepard et al. (2017).",
      "¿Qué busca enseñar el biofeedback en la encopresis?|Relajar el esfínter externo al empujar|Contraer el esfínter al notar ganas|Retener las heces durante más tiempo|Algunos niños que llevan tiempo reteniendo contraen el esfínter al empujar en lugar de relajarlo.",
      "Los padres de Inés, de 6 años, con estreñimiento y escapes, le piden que se esfuerce más. ¿Por qué no funciona?|No le llega la señal de ganas|No quiere colaborar con ellos|Le faltan premios suficientes|Con el recto dilatado, la señal no le llega. La voluntad entra en juego al reforzar conductas que sí puede hacer."
    ],
    inc: [
      "Sobre lo que no añade nada en la encopresis|El biofeedback es el tratamiento de elección|Los laxantes no ayudan en la no retentiva|Los castigos aumentan la retención|Es la trampa PIR: no debe ser rutina, porque no aporta beneficio añadido al tratamiento convencional."
    ],
    seq: [],
    cls: [] }
] },
{ n: 7, t: "Entender el TDAH", cap: 4, pir: "alta", mods: [
  { t: "Qué es y cómo se diagnostica",
    tip: "El TDAH es un trastorno del neurodesarrollo con inatención, hiperactividad-impulsividad o ambas, más intensas de lo esperable y con deterioro. El DSM-5-TR pide seis síntomas de una lista (cinco desde los 17 años) durante seis meses, algunos antes de los 12 años y en dos o más contextos. Se habla de presentaciones, no de subtipos, y ya puede diagnosticarse junto al autismo. El diagnóstico es clínico.",
    v: [
      "Presentación=Perfil actual de síntomas que puede cambiar con los años",
      "Criterio de inicio=Algunos síntomas presentes antes de los 12 años",
      "Trastorno hipercinético=Etiqueta de la CIE-10 que exigía a la vez inatención e hiperactividad",
      "6A05=Código del TDAH en la CIE-11, entre los trastornos del neurodesarrollo",
      "Dos contextos=Requisito de síntomas en ámbitos como casa, colegio o actividades con amigos",
      "Diagnóstico clínico=Basado en la historia, varios informantes y la exclusión de otras causas",
      "Cinco síntomas=Umbral por lista que basta desde los 17 años",
      "Remisión parcial=Especificador que se indica si procede, junto con la gravedad"
    ],
    g: [
      "El DSM-5 cambió la palabra «subtipo» por «___».|presentación|categoría|modalidad",
      "Desde el DSM-5, algunos síntomas deben estar presentes antes de los ___ años.|12|7|17",
      "Los síntomas deben durar al menos ___ meses.|seis|tres|doce",
      "La CIE-11 sustituye el antiguo trastorno ___ de la CIE-10.|hipercinético|disocial|negativista",
      "Ninguna prueba de imagen, de sangre o de ordenador confirma el TDAH, porque el diagnóstico es ___.|clínico|genético|biológico"
    ],
    tf: [
      "Según el DSM-5-TR, un niño autista que cumple los criterios de TDAH recibe ambos diagnósticos.|V",
      "El DSM-5-TR mantiene la edad de inicio de los 7 años que fijaba el DSM-IV.|F|La elevó a los 12 años. Dar los 7 años del DSM-IV es una trampa PIR típica.",
      "La CIE-10 era más exigente que la CIE-11 porque pedía a la vez inatención e hiperactividad.|V",
      "Un niño con síntomas intensos solo en el colegio cumple el criterio de contextos del DSM-5-TR.|F|Hacen falta síntomas en dos o más contextos, como casa, colegio o actividades con amigos."
    ],
    q: [
      "Elena, de 10 años, no molesta en clase, deja las tareas a medias y pierde el material, también en casa y desde hace años. Cumple seis síntomas de inatención y tres de hiperactividad. ¿Qué presentación tiene?|Predominio de inatención|Combinada|Predominio de hiperactividad|Seis o más síntomas de inatención y menos de seis de hiperactividad-impulsividad definen el predominio de inatención.",
      "¿Por qué el DSM-5 habla de «presentación» y no de «subtipo»?|Porque el perfil cambia con los años|Porque la CIE-11 ya no emplea ese término|Porque ahora basta con un solo contexto|El perfil de una misma persona puede cambiar con la edad y con las exigencias de cada etapa.",
      "Una chica de 18 años tiene cinco síntomas de inatención desde la infancia, en casa y en el trabajo, con deterioro claro. ¿Cumple el umbral de síntomas?|Sí, desde los 17 años bastan cinco|No, siempre hacen falta seis|No, el umbral adulto es de cuatro|Desde los 17 años, el umbral baja a cinco síntomas de una lista.",
      "¿Qué cambio del DSM-5 sobre el autismo aparece a menudo en los exámenes?|Permite diagnosticar ambos a la vez|Excluye el TDAH cuando hay autismo|Solo lo permite si el autismo es leve|El DSM-IV excluía el TDAH ante el autismo. Ahora, si se cumplen ambos criterios, se dan los dos diagnósticos."
    ],
    inc: [
      "Sobre el diagnóstico del TDAH|Un test de ordenador puede confirmarlo|Exige interferencia en el funcionamiento|Se especifica la gravedad actual|Es clínico: ninguna prueba de imagen, de sangre o de ordenador lo confirma o lo descarta."
    ],
    seq: [],
    cls: [
      "Síntomas del TDAH según el DSM-5-TR|Inatención: errores por descuido; pierde objetos; parece no escuchar; evita el esfuerzo mental sostenido|Hiperactividad-impulsividad: habla en exceso; responde antes de acabar la pregunta; le cuesta esperar su turno; se levanta cuando debería seguir sentado"
    ] },
  { t: "Cuántos, quiénes y hasta cuándo",
    tip: "Las estimaciones de prevalencia rondan el 3–5 % según el método: criterios, informantes, exigencia de deterioro y forma de recogida. Con criterios estandarizados la prevalencia no ha aumentado en tres décadas, y lo que crece es el diagnóstico registrado. Se diagnostica más en chicos, las chicas se identifican más tarde y las comorbilidades son habituales. En el MTA, el curso más frecuente hasta unos 25 años fue fluctuante.",
    v: [
      "Polanczyk et al. (2015)=Metaanálisis mundial que estimó un 3,4 % de menores con el trastorno",
      "Catalá-López et al. (2012)=Revisión española que dio un 6,8 %, con IC del 4,9 al 8,8 %",
      "Diagnóstico administrativo=Caso registrado en los servicios, distinto de la prevalencia con criterios",
      "Curso fluctuante=Alternancia de periodos de remisión y de recaída",
      "Recuperación sostenida=Patrón del 9,1 % de los participantes del MTA",
      "Persistencia estable=Mantenimiento de los síntomas, en el 10,8 % del MTA",
      "Inquietud interna=Forma que suele tomar la hiperactividad motora con la edad",
      "Comorbilidad=Trastorno que acompaña al TDAH, como el negativista desafiante o la ansiedad"
    ],
    g: [
      "En el MTA, el ___ % de los participantes fluctuó entre remisión y recaída.|63,8|10,8|9,1",
      "Barican et al. (2022) obtuvieron un 3,7 % en países de renta ___.|alta|media|baja",
      "Contar solo síntomas da cifras más ___ que exigir deterioro.|altas|bajas|estables",
      "Con la edad, la hiperactividad motora suele ___, mientras la inatención tiende a mantenerse.|atenuarse|agravarse|desaparecer",
      "El TDAH se diagnostica más en ___, y las chicas se identifican menos y más tarde.|chicos|adolescentes|adultos"
    ],
    tf: [
      "La prevalencia del TDAH con criterios estandarizados se ha duplicado en las tres últimas décadas.|F|No ha aumentado (Polanczyk et al., 2014). Lo que crece es el diagnóstico registrado en los sistemas sanitarios.",
      "La diferencia entre el 3,4 % mundial y el 6,8 % español refleja sobre todo decisiones de método.|V",
      "En el seguimiento del MTA, la persistencia estable de los síntomas fue el patrón más frecuente.|F|Fue el fluctuante (63,8 %). La persistencia estable afectó al 10,8 % y la recuperación sostenida, al 9,1 %.",
      "Un diagnóstico de TDAH no cierra la evaluación, porque obliga a buscar lo que lo acompaña.|V"
    ],
    q: [
      "Daniel, de 16 años, estuvo dos cursos sin síntomas relevantes y ahora, en 1.º de bachillerato, vuelve a no entregar los trabajos. ¿Qué patrón del MTA ilustra?|El curso fluctuante|La persistencia estable|La recuperación sostenida|Lo más frecuente fue alternar remisión y recaída: los síntomas suben y bajan con las exigencias de cada etapa.",
      "¿Qué explica sobre todo que las prevalencias del TDAH varíen entre estudios?|Las decisiones de método|El aumento real de los casos|Las diferencias genéticas entre países|Influyen los criterios, quién informa, si se exige deterioro y cómo se recogen los datos.",
      "¿Qué riesgo corren las chicas con TDAH?|Que se lea su dificultad como despiste|Que se las diagnostique antes que a ellos|Que reciban más medicación que los chicos|Se identifican menos y más tarde: su dificultad se interpreta como despiste, timidez o falta de interés.",
      "Un adolescente con TDAH ya no se levanta de la silla, pero sigue sin organizarse. ¿Cómo se interpreta?|Ha cambiado la forma del trastorno|El trastorno ha remitido por completo|Era un error del diagnóstico inicial|La hiperactividad motora se atenúa y deja paso a inquietud interna, mientras la atención y la organización tienden a mantenerse."
    ],
    inc: [
      "Sobre la epidemiología del TDAH|El TDAH suele aparecer sin comorbilidad|Se diagnostica con más frecuencia en chicos|Las estimaciones rondan el 3–5 % según el método|Rara vez llega solo: negativismo desafiante, ansiedad, dificultades de aprendizaje, tics, autismo y problemas de sueño."
    ],
    seq: [],
    cls: [] },
  { t: "Genes, cerebro y contexto",
    tip: "El TDAH es muy heredable y poligénico: 27 regiones genómicas, cada una con un efecto mínimo (Demontis et al., 2023). Heredable no significa inmodificable y no hay test genético. Las diferencias cerebrales son pequeñas, de grupo y con mucho solapamiento, así que ninguna neuroimagen diagnostica. El contexto modula cuánto se nota, pero el azúcar, las pantallas o unos malos padres no causan el trastorno.",
    v: [
      "Poligénico=Riesgo debido a la suma de muchas variantes comunes de efecto pequeño",
      "Heredabilidad=Describe el origen de las diferencias en una población, no el destino de un niño",
      "Demontis et al. (2023)=Mayor estudio del genoma, con 27 regiones asociadas al riesgo",
      "Hoogman et al. (2017)=Análisis de imagen con volúmenes subcorticales algo menores de promedio",
      "Batstra et al. (2017)=Crítica a presentar esos datos como prueba de un «cerebro distinto»",
      "Solapamiento=La mayoría con TDAH tiene volúmenes cerebrales dentro de lo habitual",
      "Riesgo perinatal=Prematuridad, bajo peso al nacer o exposición prenatal al alcohol",
      "Modelo multicausal=Vulnerabilidad sobre todo genética que el entorno expresa más o menos"
    ],
    g: [
      "El mayor estudio del genoma identificó ___ regiones relacionadas con el riesgo de TDAH.|27|252|9",
      "Las diferencias de volumen de Hoogman et al. (2017) eran mayores en ___.|niños que en adultos|adultos que en niños|chicas que en chicos",
      "Heredable no significa ___.|inmodificable|poligénico|frecuente",
      "Las pantallas pueden robar ___ o tiempo de estudio, pero no explican el TDAH.|sueño|atención|memoria",
      "La crianza ___ la conducta, pero no es la causa del trastorno.|modula|determina|origina"
    ],
    tf: [
      "Las variantes genéticas conocidas permiten diagnosticar el TDAH mediante un test.|F|No hay test genético: cada variante aporta un efecto mínimo y no sirve para diagnosticar a nadie.",
      "La prematuridad y el bajo peso al nacer se asocian a un riesgo mayor de TDAH, aunque la mayoría de los expuestos no lo desarrolla.|V",
      "Los hallazgos de Hoogman et al. (2017) permiten identificar con una resonancia a un niño con TDAH.|F|Las diferencias son pequeñas, de grupo y con mucho solapamiento. Ninguna neuroimagen diagnostica el TDAH.",
      "La relación entre la impulsividad del niño y los choques con los adultos va en las dos direcciones.|V"
    ],
    q: [
      "Al oír cómo describen a su hijo Marcos, de 8 años, el padre dice que él era «igual» de niño. ¿Cómo debe usarse este dato?|Como pista de apoyos que puede necesitar|Como prueba de que lo causó la crianza|Como motivo para descartar el TDAH|No es repartir culpas: refleja la herencia, y un padre con rasgos de TDAH puede necesitar apoyos para aplicar las pautas.",
      "Unos padres leen que el TDAH es muy heredable y concluyen que su hija no mejorará. ¿Qué error cometen?|Confundir heredable con inmodificable|Confundir poligénico con monogénico|Confundir riesgo con prevalencia|La heredabilidad describe de dónde vienen las diferencias en una población, no si un niño concreto mejorará con apoyo.",
      "¿Qué significa que el TDAH sea poligénico?|Muchas variantes suman efectos pequeños|Un gen principal explica casi todo el riesgo|Hay 27 genes que lo causan por separado|Las 27 regiones identificadas aportan cada una un efecto mínimo. El riesgo surge de su suma.",
      "¿Qué afirmación sobre el contexto es correcta?|Modula cuánto se nota el trastorno|Causa por sí solo el trastorno|No influye en un trastorno genético|Un aula numerosa con tareas largas exige más autocontrol. El contexto no causa el trastorno, pero modula su expresión."
    ],
    inc: [
      "Sobre las causas del TDAH|El azúcar puede provocar el trastorno|El modelo actual es multicausal|El alcohol prenatal es un factor de riesgo|No hay pruebas de que el azúcar provoque el TDAH. Tampoco lo causan las pantallas ni unos malos padres."
    ],
    seq: [],
    cls: [
      "Qué se sabe de las causas del TDAH|Con apoyo: alta heredabilidad; muchas variantes de efecto pequeño; prematuridad como factor de riesgo|Sin apoyo como causa: el azúcar; las pantallas; unos malos padres"
    ] },
  { t: "Cuatro maneras de explicar el TDAH",
    tip: "Barkley (1997) sitúa el núcleo en la inhibición de respuesta, de la que dependen cuatro funciones ejecutivas, y lo propuso para las presentaciones con hiperactividad-impulsividad. Los déficits ejecutivos no son necesarios ni suficientes (Willcutt et al., 2005). Sonuga-Barke (2003) propone una vía dual, ejecutiva y de aversión a la demora, Sergeant un modelo cognitivo-energético y Quay un BIS débil. Son complementarios y no diagnostican.",
    v: [
      "Inhibición de respuesta=Capacidad de frenar o detener una respuesta, núcleo del modelo de Barkley",
      "Habla interna=Memoria de trabajo verbal con la que uno se da instrucciones",
      "Reconstitución=Analizar conductas y combinarlas para crear otras nuevas",
      "Aversión a la demora=Malestar ante la espera que lleva a preferir la recompensa inmediata",
      "Modelo cognitivo-energético=Propuesta de Sergeant centrada en activación, arousal y esfuerzo",
      "BIS=Sistema sensible a las señales de castigo y de falta de premio",
      "BAS=Sistema de activación sensible a las recompensas",
      "Heterogeneidad=Distintos niños llegan a síntomas parecidos por caminos distintos"
    ],
    g: [
      "Barkley propuso su modelo para las presentaciones con ___, no para la inatenta pura.|hiperactividad-impulsividad|predominio de inatención|déficit de atención sostenida",
      "En el metaanálisis de Willcutt et al. (2005), las diferencias en tareas ejecutivas fueron de tamaño ___.|medio|grande|nulo",
      "Según Quay, en el TDAH el sistema de ___ conductual sería débil.|inhibición|activación|recompensa",
      "El modelo de vía dual es de ___.|Sonuga-Barke|Willcutt et al.|Hoogman et al.",
      "Para Barkley, el TDAH no es un problema de saber qué hacer, sino de hacerlo en el ___ oportuno.|momento|lugar|orden"
    ],
    tf: [
      "Según Willcutt et al. (2005), todos los niños con TDAH fallan en las pruebas ejecutivas.|F|Los déficits ejecutivos no son necesarios ni suficientes: muchos con TDAH rinden bien y muchos sin TDAH rinden mal.",
      "El modelo BIS/BAS de Quay parte de la teoría de Gray.|V",
      "El modelo cognitivo-energético de Sergeant sitúa el núcleo en la aversión a la demora.|F|La aversión a la demora es de Sonuga-Barke. Sergeant se centra en la activación, el arousal y el esfuerzo.",
      "Los modelos explicativos describen promedios de grupo y no sirven para diagnosticar a una persona.|V"
    ],
    q: [
      "Nora puede elegir un cromo ahora o tres al final del día y elige uno ahora, aunque entiende la cuenta. ¿Qué modelo lo explica mejor?|La vía dual de Sonuga-Barke|La inhibición de Barkley|El BIS débil de Quay|Esperar le resulta especialmente desagradable: es la vía motivacional de aversión a la demora. Por eso sirven los refuerzos inmediatos.",
      "¿Qué intervención se deriva del modelo de inhibición conductual?|Ayudas externas en el punto de la acción|Tareas breves y variadas|Evaluar perfiles sin darlos por supuestos|Si el fallo está en frenar la respuesta, la ayuda debe estar donde y cuando se actúa. Las tareas breves derivan de Sergeant.",
      "¿Qué función del modelo de Barkley permite calmarse o motivarse sin un premio externo inmediato?|Autorregulación del afecto y la motivación|Memoria de trabajo no verbal y anticipación|Reconstitución de conductas nuevas|La memoria de trabajo no verbal mantiene imágenes para anticipar, y la reconstitución combina conductas para crear otras.",
      "¿Qué sugiere el modelo BIS/BAS para intervenir?|Consecuencias claras e inmediatas|Tareas breves y muy variadas|Ayudas en el punto de la acción|Si las señales de castigo frenan poco la conducta, conviene que las consecuencias sean claras e inmediatas."
    ],
    inc: [
      "Sobre los modelos del TDAH|Cada modelo explica todos los casos|Los modelos son complementarios|Barkley sitúa el núcleo en la inhibición|El TDAH es heterogéneo: ningún modelo da cuenta de todos los casos, aunque cada uno orienta la intervención."
    ],
    seq: [],
    cls: [
      "Vías del modelo de Sonuga-Barke|Ejecutiva: déficit de control inhibitorio; problemas ejecutivos|Motivacional: aversión a la demora; preferir la recompensa inmediata; llenar la espera con estímulos propios"
    ] }
] },
{ n: 8, t: "Ayudar en el TDAH y en la conducta desafiante", cap: 4, pir: "alta", mods: [
  { t: "Evaluar paso a paso",
    tip: "La evaluación del TDAH combina entrevistas con los padres y con el menor, información del centro, escalas, observación, exploración médica y pruebas de rendimiento. Las escalas criban y cuantifican, y pruebas como el CPT o el d2 describen el rendimiento, pero ninguna diagnostica. El diferencial incluye ansiedad, sueño, aprendizaje, trauma, edad relativa y déficit sensorial. Si se cumplen el negativismo desafiante y la desregulación disruptiva del ánimo, se diagnostica solo la segunda.",
    v: [
      "CPT=Test de ejecución continua que describe el rendimiento sin diagnosticar",
      "SDQ=Cuestionario de cribado amplio de problemas emocionales y de conducta",
      "Edad relativa=Ser el más pequeño de la clase hace parecer inmaduro lo propio de la edad",
      "Discrepancia entre informantes=Desacuerdo entre padres y docentes que aporta información",
      "Negativista desafiante=Enfado o irritabilidad, discusiones y desafío durante al menos seis meses",
      "Desregulación disruptiva del ánimo=Irritabilidad casi diaria con tres o más estallidos semanales",
      "Punto de corte=Valor de una escala que, superado, no equivale a un diagnóstico",
      "Diagnóstico diferencial=Búsqueda de otras explicaciones del despiste o la inquietud"
    ],
    g: [
      "La desregulación disruptiva del ánimo exige síntomas durante ___ meses.|doce|seis|tres",
      "La desregulación disruptiva del ánimo se diagnostica entre los 6 y los ___ años.|18|12|10",
      "Las escalas Conners, ADHD-RS o SNAP-IV sirven para ___ los síntomas.|cuantificar|diagnosticar|explicar",
      "La regla de los dos contextos se apoya en la información del ___.|centro escolar|pediatra|propio niño",
      "En la evaluación del TDAH, el ___ se usa como cribado amplio de problemas.|SDQ|ADHD-RS|SNAP-IV"
    ],
    tf: [
      "Superar el punto de corte en una escala de TDAH equivale a un diagnóstico.|F|Las escalas criban y cuantifican. El diagnóstico exige historia, varios informantes, contextos, deterioro y descartar otras causas.",
      "Un CPT bajo puede deberse a ansiedad o cansancio, no necesariamente al TDAH.|V",
      "Cuando padres y docentes discrepan, hay que descartar el informe menos fiable.|F|La discrepancia es información: si los síntomas solo aparecen en un contexto, hay que preguntarse qué ocurre en él.",
      "La ansiedad, las dificultades de aprendizaje o el autismo pueden darse a la vez que el TDAH.|V"
    ],
    q: [
      "El colegio de Rubén, de 7 años, lo ve muy inquieto, pero en casa no. Es el menor de su clase y duerme poco desde que nació su hermana. ¿Qué conviene hacer?|Revisar el sueño y revalorar en meses|Diagnosticar TDAH por el informe escolar|Iniciar medicación de forma preventiva|Sin dos contextos claros, con edad relativa y falta de sueño, conviene revisar el sueño y volver a valorarlo antes de hablar de TDAH.",
      "Un chico de 12 años tiene irritabilidad casi diaria y cuatro estallidos por semana desde hace un año, en casa y en clase, y también cumple el negativismo desafiante. ¿Qué se diagnostica?|Solo la desregulación disruptiva|Ambos trastornos a la vez|Solo el negativismo desafiante|Si se cumplen los criterios de ambos, el DSM-5-TR indica diagnosticar solo la desregulación disruptiva del ánimo.",
      "¿Qué puede explicar un CPT normal en un niño con TDAH evaluado en consulta?|La tarea novedosa con un adulto delante|Un error en la corrección de la prueba|La ausencia segura del trastorno|En consulta, con un adulto y una tarea nueva, muchos niños rinden mejor que en clase. Un CPT normal no descarta el TDAH.",
      "Una niña desconecta ante la lectura, pero atiende bien en matemáticas y en el recreo. ¿Qué hipótesis debe explorarse primero?|Una dificultad de aprendizaje|Un TDAH con predominio inatento|Un déficit sensorial de la vista|Desconectar ante la lectura y no ante todo apunta a una dificultad específica de aprendizaje, no a una inatención generalizada."
    ],
    inc: [
      "Sobre la evaluación del TDAH|El d2 permite confirmar el diagnóstico|La observación puede hacerse en el aula|La exploración médica incluye la audición|Las pruebas de rendimiento describen cómo rinde el niño en una tarea, pero no diagnostican."
    ],
    seq: [
      "Pasos de la evaluación del TDAH|Entrevista con los progenitores>Entrevista con el menor>Información del centro>Escalas>Observación>Exploración médica>Pruebas de rendimiento"
    ],
    cls: [
      "Negativismo desafiante frente a desregulación disruptiva|Negativista desafiante: discusiones y desafío; a veces deseo de venganza; al menos seis meses|Desregulación disruptiva del ánimo: irritabilidad casi diaria; tres o más estallidos por semana; doce meses en dos contextos"
    ] },
  { t: "Medicación: qué hace y qué no",
    tip: "La medicación es el tratamiento con mayor efecto sobre los síntomas nucleares a corto plazo, y el metilfenidato es la primera opción en menores (Cortese et al., 2018). Exige vigilar talla, peso, tensión arterial, frecuencia cardiaca, sueño y apetito. Por debajo de los 5 años (NICE) o de los 6 (AAP), la primera línea es el entrenamiento parental. En el MTA, la ventaja de los 14 meses había desaparecido a los 6–8 años de seguimiento.",
    v: [
      "Metilfenidato=Estimulante, primera opción en niños y adolescentes por eficacia y tolerabilidad",
      "Atomoxetina y guanfacina=Las dos alternativas no estimulantes",
      "Síntomas nucleares=Inatención, hiperactividad e impulsividad, diana principal del fármaco",
      "Estudio MTA=Ensayo de 1999 con 579 niños asignados al azar durante 14 meses",
      "Molina et al. (2009)=Seguimiento a los 6–8 años en el que las diferencias habían desaparecido",
      "Cortese et al. (2018)=Metaanálisis en red que comparó los fármacos disponibles",
      "NICE NG87=Guía que no medica a menores de 5 años sin segunda opinión especializada",
      "Tratamiento combinado=Ventajas modestas en otras áreas y posibilidad de dosis menores"
    ],
    g: [
      "El MTA asignó al azar a 579 niños con presentación ___.|combinada|inatenta|hiperactiva",
      "La fase aleatorizada del MTA duró ___ meses.|14|6|24",
      "Según la AAP (Wolraich et al., 2019), la primera línea es el entrenamiento parental por debajo de los ___ años.|6|5|4",
      "La lisdexanfetamina es, como el metilfenidato, un fármaco ___.|estimulante|no estimulante|antidepresivo",
      "En adolescentes, la medicación se da con su ___, junto con apoyos escolares y psicológicos.|acuerdo|tutor|pediatra"
    ],
    tf: [
      "En el seguimiento del MTA a los 6–8 años, el tratamiento combinado seguía siendo superior.|F|Las diferencias iniciales habían desaparecido y el tratamiento recibido al principio no predecía el resultado (Molina et al., 2009).",
      "El seguimiento del MTA demuestra que la medicación no sirve.|F|Tras la fase aleatorizada cada familia decidió su tratamiento, así que el seguimiento ya no compara grupos equivalentes.",
      "Que un niño mejore con la medicación no prueba que tenga TDAH.|V",
      "La medicación reduce la inatención mientras actúa, pero no enseña habilidades que el niño no tiene.|V"
    ],
    q: [
      "Valeria, de 4 años, tiene un TDAH moderado. ¿Qué indica NICE NG87 como primera línea?|Entrenamiento parental en grupo|Metilfenidato con control médico|Neurofeedback antes que fármacos|Por debajo de los 5 años, primero entrenamiento parental, preferiblemente en grupo, y no medicar sin segunda opinión especializada.",
      "Lucía, de 13 años, atiende mejor con metilfenidato, pero sigue olvidando las entregas. ¿Qué conviene añadir?|Entrenamiento en organización|Un segundo fármaco estimulante|Cambiar a un no estimulante|El fármaco da la oportunidad de aprender la habilidad, no la da hecha. En adolescentes se añaden organización y acuerdos con el centro.",
      "¿Qué permiten concluir los datos observacionales de menor mortalidad con la medicación (Li et al., 2024)?|Una asociación, no una relación causal|Que la medicación reduce la mortalidad|Que el riesgo cardiovascular es nulo|Al ser observacionales no prueban causa: quienes toman la medicación pueden diferir en otros aspectos.",
      "¿Qué aportó el tratamiento combinado en el MTA frente a la medicación sola?|Ventajas modestas y dosis menores|Mayor reducción de síntomas nucleares|Diferencias mantenidas a los 8 años|La medicación ajustada ya reducía los síntomas nucleares. El combinado aportó ventajas modestas en otras áreas y dosis menores."
    ],
    inc: [
      "Sobre la medicación en el TDAH|Sustituye los apoyos en el aula y en casa|Facilita que funcionen otras intervenciones|Exige controlar talla, peso y tensión|No sustituye los apoyos: reduce los síntomas mientras actúa y facilita que funcionen las demás intervenciones."
    ],
    seq: [],
    cls: [
      "Primera línea según la edad|Preescolares: entrenamiento parental en grupo; no medicar sin segunda opinión especializada|Escolares: medicación o intervención conductual, a menudo juntas|Adolescentes: medicación con su acuerdo; apoyos escolares y psicológicos"
    ] },
  { t: "Padres, aula y ciclo coercitivo",
    tip: "Patterson describió el ciclo coercitivo: el niño protesta y escala, el adulto cede, el niño queda reforzado y el adulto, reforzado negativamente al cesar la protesta. Es un refuerzo mutuo e intermitente, sin culpables. Los programas de entrenamiento parental, como la PCIT, lo rompen. La intervención conductual mejora la crianza positiva y los problemas de conducta, pero no tiene un efecto claro en los síntomas nucleares valorados a ciegas.",
    v: [
      "Ciclo coercitivo=Escalada en que el niño protesta, el adulto cede y ambos quedan reforzados",
      "Refuerzo negativo del adulto=Alivio que obtiene al cesar la protesta tras ceder",
      "Refuerzo intermitente=Ceder solo a veces, lo que hace la protesta más resistente",
      "PCIT=Terapia de interacción padres-hijos en dos fases de juego",
      "Economía de fichas=Puntos por conductas pactadas, canjeables por privilegios",
      "Coste de respuesta=Pérdida de puntos por conductas pactadas de antemano",
      "Tiempo fuera=Retirada breve y predecible, sin gritos ni humillación",
      "Tarjeta casa-escuela=El docente valora objetivos concretos y en casa se refuerzan"
    ],
    g: [
      "En la primera fase de la PCIT, el juego está dirigido por el ___.|niño|adulto|terapeuta",
      "Al ceder ante la rabieta, el adulto queda reforzado ___.|negativamente|positivamente|socialmente",
      "Según Daley et al. (2014), el tamaño del efecto en crianza positiva fue de ___.|0,63|0,31|0,46",
      "En la PCIT, el juego es el contexto de ___, no un premio.|aprendizaje|evaluación|descanso",
      "Retirar la atención a las quejas sin importancia consiste en ___ lo menor.|ignorar|castigar|premiar"
    ],
    tf: [
      "En la PCIT, el terapeuta guía a los padres en directo desde fuera de la sala.|V",
      "La intervención conductual reduce con claridad los síntomas nucleares valorados por evaluadores ciegos.|F|Con evaluadores ciegos no hay un efecto claro (Sonuga-Barke et al., 2013). Sí mejora la crianza y la conducta.",
      "En el ciclo coercitivo, el niño aprende que gritar funciona porque se libra de la orden o consigue lo que quería.|V",
      "Como el adulto cede siempre, la protesta se extingue con rapidez.|F|Cede solo a veces: el refuerzo intermitente hace la protesta más resistente y cada vez más intensa."
    ],
    q: [
      "La madre de Gael, de 5 años, le pide que recoja los juguetes. Él grita, ella repite y al final los recoge ella. ¿Qué aprende la madre?|Que ceder acaba con su malestar|Que repetir la orden funciona|Que gritar resulta eficaz|Es refuerzo negativo: ceder retira la protesta, que era aversiva para ella. Quien aprende que gritar funciona es el niño.",
      "¿Cómo se resume bien el efecto de la intervención conductual en el TDAH?|Mejora la crianza y la conducta|Cura los síntomas nucleares del TDAH|No sirve para nada en el TDAH|Ni «no sirve» ni «cura»: mejora la crianza positiva (0,63) y los problemas de conducta (0,31) según Daley et al. (2014).",
      "En la segunda fase de la PCIT, ¿qué practican los padres?|Órdenes claras y consecuencias coherentes|Elogiar y seguir la iniciativa del niño|Retirar el juego como castigo|La primera fase es el juego dirigido por el niño, con elogios y descripciones. La segunda la dirige el adulto.",
      "¿Qué ajuste escolar es adecuado para un alumno con TDAH?|Fragmentar las tareas largas|Sentarlo junto a la ventana|Quitarle las pausas activas|Sirven sentarse lejos de distracciones y cerca del docente, fragmentar las tareas, pausas con movimiento y tiempo extra."
    ],
    inc: [
      "Sobre las técnicas de entrenamiento parental|El tiempo fuera se acompaña de un sermón|La atención positiva elogia de inmediato|El coste de respuesta se pacta antes|El tiempo fuera es breve, predecible y sin gritos ni humillación."
    ],
    seq: [
      "El ciclo coercitivo|El adulto da una orden>El niño protesta y escala>El adulto cede>El niño queda reforzado>El adulto queda reforzado negativamente"
    ],
    cls: [
      "Fases de la PCIT|Dirigida por el niño: elogiar; describir; seguir su iniciativa|Dirigida por el adulto: órdenes claras; consecuencias coherentes"
    ] },
  { t: "Más fama que pruebas",
    tip: "La pregunta clave es si el niño mejora cuando lo valora alguien que no sabe qué tratamiento recibió. El entrenamiento cognitivo mejora lo entrenado, pero apenas se transfiere. El neurofeedback no muestra efecto específico con evaluación ciega, las dietas y el omega-3 tienen efectos nulos o pequeños y las autoinstrucciones, apoyo débil en niños. El daño principal es el coste de oportunidad.",
    v: [
      "Evaluador ciego=Quien valora el resultado sin saber qué tratamiento recibió cada participante",
      "Transferencia=Paso de la mejora en tareas entrenadas a los síntomas o al rendimiento escolar",
      "Neurofeedback=Modificar la propia actividad eléctrica cerebral vista en pantalla para avanzar un juego",
      "Coste de oportunidad=Lo que se deja de hacer mientras se aplica una terapia sin efecto",
      "Efectos inespecíficos=Atención, expectativas y rutina de las sesiones",
      "Autoinstrucciones=Enseñar al niño a hablarse a sí mismo para guiar su conducta",
      "Westwood et al. (2025)=Metaanálisis sin beneficio clínico del neurofeedback con evaluación ciega",
      "Dieta de eliminación=Retirada de alimentos con efecto nulo o pequeño y posibles costes nutricionales"
    ],
    g: [
      "La mejora del entrenamiento cognitivo apenas se transfiere cuando se usan medidas ciegas u ___.|objetivas|subjetivas|parentales",
      "Un ensayo doble ciego de 2021 con ___ participantes no halló ventaja del neurofeedback frente a una versión simulada.|144|579|252",
      "Las dietas de eliminación tienen efectos ___ sobre los síntomas.|nulos o pequeños|moderados|grandes y estables",
      "El daño principal de una terapia sin efecto es el coste de ___.|oportunidad|reposición|adhesión",
      "Los padres que invierten tiempo, dinero y esperanza tienden a ___ progresos.|ver|negar|exigir"
    ],
    tf: [
      "El neurofeedback cura el TDAH sin necesidad de fármacos.|F|Con evaluadores ciegos no aporta beneficio clínicamente relevante (Westwood et al., 2025). Las mejoras reflejan efectos inespecíficos.",
      "Retirar alimentos a un niño sin indicación médica puede tener costes en su nutrición y en la vida familiar.|V",
      "Las autoinstrucciones tienen un apoyo empírico sólido en niños con TDAH.|F|Su apoyo es débil: como sugiere Barkley, el problema no es saber qué decirse, sino hacerlo en el momento justo.",
      "Un niño que entrena la memoria de trabajo con un juego suele mejorar en ese juego.|V"
    ],
    q: [
      "La familia de Adrián, de 9 años, pregunta por cuarenta sesiones de neurofeedback. ¿Cuál es la respuesta profesional?|Informar de los datos y del coste|Prohibirlo y desaconsejar la consulta|Recomendarlo junto a la medicación|No se trata de burlarse ni de prohibir: se informa de los ensayos con evaluadores ciegos, del tiempo, del dinero y de lo que se deja de hacer.",
      "¿Por qué los evaluadores ciegos son clave en este campo?|Porque las familias tienden a ver progresos|Porque los niños ignoran qué tratamiento reciben|Porque abaratan el coste de los ensayos|Quien invierte tiempo, dinero y esperanza tiende a ver mejoras. El evaluador ciego valora sin saber qué recibió el niño.",
      "¿A qué se atribuyen las mejoras que las familias observan con el neurofeedback?|A efectos inespecíficos y expectativas|A la normalización de la actividad cerebral|A la mejora de la memoria de trabajo|Atención, expectativas y la rutina de las sesiones explican las mejoras. Con evaluación ciega no hay efecto específico.",
      "¿Qué muestran los datos sobre el entrenamiento cognitivo por ordenador?|Mejora lo entrenado con poca transferencia|Mejora el rendimiento escolar a largo plazo|No mejora ni siquiera las tareas entrenadas|El niño mejora en las tareas entrenadas, pero apenas se transfiere a síntomas o notas con medidas ciegas (Cortese et al., 2015)."
    ],
    inc: [
      "Sobre las intervenciones con poca evidencia|El neurofeedback supera al simulado|El omega-3 tiene un efecto nulo o pequeño|Las autoinstrucciones tienen apoyo débil|Un ensayo doble ciego de 2021 no lo distinguió de una versión simulada, y el metaanálisis de Westwood et al. (2025) tampoco halló beneficio."
    ],
    seq: [],
    cls: [] }
] }
);

// SAIMAP Psicología · Psicología Infantil · Unidades 09–12
window.COURSE.units.push(
{ n: 9, t: "Miedos y ansiedad", cap: 5, pir: "alta", mods: [
  { t: "Del miedo normal al trastorno",
    tip: "El miedo responde a un peligro presente y la ansiedad anticipa uno futuro. Ambos tienen un componente físico, uno cognitivo y uno conductual. Cada etapa trae sus miedos evolutivos, que pasan de lo concreto a lo abstracto y de lo físico a lo social. Un miedo es clínico cuando es desproporcionado, persistente, interfiere y organiza la vida en torno a la evitación, y lo que más pesa es la interferencia y la evitación.",
    v: [
      "Miedo=Respuesta a un peligro presente, como el perro que ladra delante",
      "Ansiedad=Respuesta orientada al futuro, como preocuparse por lo que pasará mañana",
      "Miedo evolutivo=Temor esperable para la edad, transitorio y sin interferencia importante",
      "Desproporción=Temor excesivo para la amenaza real y para la edad del niño",
      "Persistencia=Duración de semanas o meses, no de unos pocos días",
      "Interferencia=Afectación de la escuela, la familia o las amistades",
      "Evitación=Organizar la vida alrededor de no exponerse a lo temido",
      "Componente cognitivo=Lo que el niño piensa ante lo temido, como «me va a morder»"
    ],
    g: [
      "Entre los 2 y los 4 años son típicos los miedos a los animales y a la ___.|oscuridad|evaluación social|enfermedad",
      "Desde los 8 meses aparece el miedo a las personas ___.|extrañas|mayores|ruidosas",
      "El miedo más típico de la adolescencia es el miedo a la ___.|evaluación social|pérdida de apoyo|separación",
      "De los criterios clínicos, los que más pesan son la interferencia y la ___.|evitación|persistencia|desproporción",
      "Según Solmi et al. (2022), el 38,1 % de los trastornos de ansiedad y miedo empieza antes de los ___ años.|14|18|10"
    ],
    tf: [
      "Que un niño de tres años no quiera dormir sin luz indica ya un trastorno de ansiedad.|F|Es un miedo evolutivo esperable: el miedo a la oscuridad es típico entre los 2 y los 4 años.",
      "En países de renta alta, los trastornos de ansiedad son el grupo más común en la infancia, con un 5,2 %.|V",
      "En el estudio español de Canals et al. (2019), la mayoría de los preadolescentes con ansiedad había buscado ayuda.|F|Solo el 33,3 % la había buscado. El niño ansioso no molesta, calla y evita, y pasa desapercibido.",
      "Un miedo intenso pero breve tras un susto suele pasar solo.|V"
    ],
    q: [
      "Marta, de 11 años, llora media hora al ver un perro en una foto y ha dejado el fútbol porque el campo está junto a un parque. Lleva así meses. ¿Qué la separa de un miedo evolutivo?|La interferencia y la evitación|La edad a la que aparece el miedo|El tipo de estímulo que lo provoca|Los perros pueden asustar a cualquier edad. Lo clínico es la desproporción, la persistencia y, sobre todo, cuánto interfiere y organiza su vida.",
      "¿Hacia dónde se desplazan los miedos con el desarrollo?|De lo físico a lo social|De lo social a lo físico|De lo abstracto a lo concreto|Van de lo concreto a lo abstracto y de lo físico a lo social, de los ruidos y la separación al miedo a ser juzgado.",
      "¿Qué componente de la ansiedad describe un dolor de tripa antes de salir de casa?|El físico|El cognitivo|El conductual|Lo que se siente en el cuerpo es físico, lo que se piensa es cognitivo y lo que se hace, como negarse a salir, es conductual.",
      "¿Por qué la ansiedad infantil suele llegar tarde a consulta?|Porque el niño ansioso no molesta|Porque casi siempre remite sola|Porque empieza en la adolescencia|El niño ansioso calla y evita, y la consulta llega cuando la evitación ya ha cerrado puertas. Además, empieza pronto."
    ],
    inc: [
      "Sobre los miedos evolutivos|El miedo a la evaluación social es típico de los 2–4 años|Los miedos a seres imaginarios son típicos de los 4–6 años|Desde los 8 meses aparece el miedo a la separación|El miedo a la evaluación social es propio de la adolescencia. Entre los 2 y los 4 años dominan los animales y la oscuridad."
    ],
    seq: [],
    cls: [
      "Miedos evolutivos por etapa|Primer año: ruidos fuertes; pérdida brusca de apoyo; personas extrañas; separación|De 2 a 6 años: animales; oscuridad; seres imaginarios; tormentas|De 6 años a la adolescencia: daño físico; enfermedad; escuela; evaluación social"
    ] },
  { t: "Cómo se presentan en la infancia",
    tip: "El DSM-5-TR y la CIE-11 incluyen la ansiedad por separación y el mutismo selectivo en el grupo general de ansiedad, porque pueden darse a cualquier edad. En menores cambian duraciones y umbrales: 4 semanas en la separación, 1 mes en el mutismo sin contar el primero de escuela, 1 síntoma asociado en la generalizada y miedo con iguales en la social. El rechazo escolar no es un diagnóstico, sino una conducta con cuatro funciones posibles.",
    v: [
      "Ansiedad por separación=Malestar excesivo al separarse y miedo a que algo malo les pase a los padres",
      "Mutismo selectivo=No hablar en situaciones concretas, como el colegio, aunque sí en casa",
      "Fobia específica=Miedo intenso a un objeto o situación, que puede expresarse con rabietas",
      "Ansiedad social=Miedo a ser evaluado, que en menores debe darse también con iguales",
      "Ansiedad generalizada=Preocupación difícil de controlar sobre muchos temas",
      "Pánico=Ataques inesperados seguidos de preocupación por tener otros",
      "Rechazo escolar=Conducta de evitar el colegio con distintas funciones, no un diagnóstico",
      "Modelo funcional=Propuesta de Kearney y Silverman con cuatro funciones del rechazo escolar"
    ],
    g: [
      "En menores, la ansiedad por separación exige una duración mínima de ___.|4 semanas|6 meses|2 semanas",
      "En el niño con ansiedad generalizada basta con ___ de los 6 síntomas asociados.|uno|dos|tres",
      "En la ansiedad social infantil, el miedo debe aparecer con ___, no solo con adultos.|iguales|desconocidos|familiares",
      "El pánico y la agorafobia son raros antes de la ___.|pubertad|escolarización|edad adulta",
      "Faltar a clase para jugar a los videojuegos es un rechazo escolar mantenido por refuerzo ___.|positivo|negativo|intermitente"
    ],
    tf: [
      "En la fobia específica infantil hace falta que el niño reconozca que su miedo es excesivo.|F|Es uno de los matices infantiles del DSM-5-TR: el niño no tiene por qué reconocer que su miedo es excesivo.",
      "El mutismo selectivo es un trastorno de ansiedad y no una forma de desafío.|V",
      "En un niño de 9 años, la ansiedad por separación exige al menos 6 meses de evolución.|F|Seis meses es el criterio para adultos. En menores bastan 4 semanas, y confundirlos es la trampa PIR más típica.",
      "En los niños pequeños, la ansiedad se expresa sobre todo con quejas físicas e inquietud.|V"
    ],
    q: [
      "Nerea, de 5 años, habla con normalidad en casa, pero lleva mes y medio callada en el colegio, que empezó en septiembre. ¿Qué es lo más prudente?|Vigilar, aún no cumple la duración|Diagnosticar mutismo selectivo ya|Tratarlo como un acto de desafío|El mutismo exige 1 mes sin contar el primero de escuela. Y no es desafío: el niño quiere hablar y no puede.",
      "Álex, de 10 años, falta a clase porque teme leer en voz alta y que se rían de él. Según Kearney y Silverman, ¿qué función cumple su rechazo?|Escapar de la evaluación|Obtener refuerzos externos|Conseguir atención parental|Escapar de situaciones sociales o de evaluación se mantiene por refuerzo negativo, igual que evitar el malestar que provoca el colegio.",
      "¿Por qué el DSM-5-TR exige que, en la ansiedad social infantil, el miedo aparezca con iguales?|Para no confundirla con la timidez|Porque los adultos no evalúan al niño|Porque con iguales hay más pánico|Exigir el miedo con otros niños evita convertir en trastorno la timidez ante los adultos.",
      "Sea cual sea la función del rechazo escolar, ¿qué urge siempre?|Una vuelta gradual al aula|Un cambio de centro escolar|Una baja médica temporal|Identificar la función orienta la intervención, pero cada día de ausencia hace más difícil el siguiente."
    ],
    inc: [
      "Sobre las duraciones mínimas del DSM-5-TR en menores|La ansiedad generalizada exige 4 semanas|El mutismo exige 1 mes sin el primero de escuela|La fobia específica exige 6 meses|La ansiedad generalizada exige 6 meses. Las 4 semanas son el criterio de la ansiedad por separación en menores."
    ],
    seq: [],
    cls: [
      "Duración mínima en menores (DSM-5-TR)|Cuatro semanas o un mes: ansiedad por separación; mutismo selectivo; pánico|Seis meses: fobia específica; ansiedad social; ansiedad generalizada"
    ] },
  { t: "Temperamento, familia y aprendizaje",
    tip: "La ansiedad infantil combina una vulnerabilidad moderadamente heredable, experiencias de aprendizaje y, sobre todo, un mecanismo que la mantiene: la evitación. La inhibición conductual de Kagan es el factor temperamental mejor estudiado, pero la mayoría de los niños inhibidos no desarrolla un trastorno. La acomodación familiar nace del cariño y mantiene el miedo, y la relación con la familia es bidireccional y de asociación, no de causa.",
    v: [
      "Inhibición conductual=Tendencia a retraerse y quedarse cerca del adulto ante lo nuevo (Kagan)",
      "Condicionamiento directo=Adquirir un miedo tras una mala experiencia, como una mordedura",
      "Aprendizaje vicario=Adquirir un miedo al ver asustarse a otra persona",
      "Vía informativa=Adquirir un miedo por mensajes de peligro de los demás",
      "Acomodación familiar=Cambios de la familia para evitar el malestar del niño que mantienen el miedo",
      "Refuerzo negativo=Aumento de una conducta porque retira un malestar",
      "Conducta de seguridad=Acción sutil que impide comprobar que lo temido no ocurre",
      "Sesgo interpretativo=Tendencia a leer como peligroso lo ambiguo"
    ],
    g: [
      "La inhibición conductual fue descrita por ___.|Kagan|Rachman|Kendall",
      "Rachman (1977) describió ___ vías de adquisición del miedo.|tres|dos|cuatro",
      "En el metaanálisis de Clauss y Blackford (2012), la inhibición se asoció con una razón de odds de ___ para la ansiedad social.|7,59|1,59|0,75",
      "Responder siempre por el niño cuando le preguntan es un ejemplo de ___ familiar.|acomodación|negligencia|coerción",
      "La heredabilidad de la ansiedad infantil es ___.|moderada|nula|muy alta"
    ],
    tf: [
      "La mayoría de los niños con inhibición conductual acaba desarrollando ansiedad social.|F|Es un factor de riesgo sólido, pero una asociación de grupo: la mayoría de los niños inhibidos no desarrolla un trastorno.",
      "Muchos niños con fobias no recuerdan ningún desencadenante de su miedo.|V",
      "La relación es unidireccional: los padres sobreprotectores causan la ansiedad de sus hijos.|F|Es bidireccional y de asociación, porque un niño muy ansioso empuja a protegerle más. Los padres no son el problema.",
      "Llevar siempre una botella de agua «por si me mareo» es una forma sutil de evitación.|V"
    ],
    q: [
      "Pablo, de 6 años, empezó a temer las avispas después de ver a su hermana mayor gritar ante una. ¿Qué vía de Rachman explica mejor su miedo?|Aprendizaje vicario|Vía informativa|Condicionamiento directo|Ver a otra persona asustarse es modelado. La vía informativa son mensajes de peligro, y la directa, una mala experiencia propia.",
      "Lía, de 10 años, teme vomitar y se niega a comer en el comedor del colegio. Al negarse, su ansiedad baja enseguida. ¿Qué mantiene la evitación?|El refuerzo negativo del alivio|El refuerzo positivo del comedor|El castigo por comer en público|El alivio retira el malestar y aumenta la evitación. Además, nunca comprueba que podía comer allí sin vomitar.",
      "¿Qué se halló a los 7–10 años con el programa Cool Little Kids aplicado a escala comunitaria (Bayer et al., 2022)?|Su efecto inicial se había perdido|Su efecto se había duplicado|Seguía igual en todos los grupos|Con 545 familias, el efecto se perdió, salvo quizá en hijos de padres ansiosos. Sigue abierto a quién dirigir la prevención.",
      "¿Qué efecto tiene la acomodación familiar?|Alivia ahora y mantiene el miedo|Alivia ahora y reduce el miedo|Aumenta el malestar y lo reduce|Nace del cariño y alivia en el momento, pero mantiene el problema. Los padres suelen ser la mejor vía para resolverlo."
    ],
    inc: [
      "Sobre los factores de la ansiedad infantil|La inhibición conductual equivale a un trastorno|Los niños ansiosos atienden antes a las amenazas|La evitación es la pieza central del mantenimiento|Es la trampa PIR: la inhibición es un factor de riesgo temperamental, no un diagnóstico ni un sinónimo de trastorno."
    ],
    seq: [
      "Ciclo de la evitación|Aparece la situación temida>Sube la ansiedad>El niño evita o escapa>La ansiedad baja de golpe>El alivio refuerza la evitación>La creencia de peligro queda intacta"
    ],
    cls: [
      "Vías de adquisición del miedo (Rachman)|Condicionamiento directo: le muerde un perro; se atraganta comiendo|Aprendizaje vicario: ve gritar a su hermano ante una avispa; ve asustarse a su madre en el ascensor|Vía informativa: le repiten «los perros muerden»; oye advertencias de peligro"
    ] },
  { t: "Entrevistas y escalas",
    tip: "Evaluar la ansiedad exige varios informantes, varios métodos y atención al contexto, y en los problemas internalizantes el acuerdo entre informantes es especialmente bajo. La ADIS-C/P es la entrevista de referencia y sirve de base al análisis funcional. Las escalas criban, cuantifican y miden el cambio, pero una puntuación alta no es un diagnóstico. Antes de hablar de ansiedad hay que descartar causas médicas y amenazas reales, como el acoso.",
    v: [
      "ADIS-C/P=Entrevista semiestructurada de referencia, con versión para el niño y para los padres",
      "SCAS=Autoinforme de Spence con seis factores de ansiedad y versión para padres",
      "RCADS=Escala de ansiedad y depresión según categorías DSM",
      "STAIC=Escala que distingue la ansiedad estado de la ansiedad rasgo",
      "CASI=Escala de sensibilidad a la ansiedad, relevante en el pánico",
      "FSSC-R=Inventario de objetos y situaciones temidos",
      "Termómetro del miedo=Escala de 0 a 10 con la que el niño puntúa cada situación",
      "Aproximación conductual=Prueba que observa hasta dónde llega el niño ante lo temido"
    ],
    g: [
      "La escala centrada en el miedo a la evaluación negativa y la evitación social es la ___.|SASC-R|FSSC-R|STAIC",
      "La SCAS fue desarrollada por ___ (1998).|Spence|Kovacs|Kendall",
      "Con las puntuaciones del termómetro se construye la ___ de exposición.|jerarquía|formulación|línea base",
      "Una puntuación alta en una escala de ansiedad es un ___, no un diagnóstico.|cribado|criterio|síntoma",
      "La RCADS resulta útil por la frecuente ___ entre ansiedad y depresión.|comorbilidad|confusión|equivalencia"
    ],
    tf: [
      "La SCAS de Spence es un autoinforme que también tiene versión para padres.|V",
      "La ADIS-C/P permite diagnosticar los trastornos de ansiedad y los más frecuentes en comorbilidad.|V",
      "La STAIC mide la sensibilidad a la ansiedad, es decir, el miedo a las propias sensaciones físicas.|F|Eso lo mide la CASI. La STAIC distingue la ansiedad estado de la ansiedad rasgo.",
      "Antes de diagnosticar ansiedad hay que descartar causas médicas y efectos de sustancias.|V"
    ],
    q: [
      "Mateo, de 12 años, puntúa alto en ansiedad social y, a solas, cuenta que unos compañeros le graban y difunden los vídeos. ¿Cuál es la prioridad?|Protegerle del acoso|Exponerle en el aula|Aplicar la ADIS-C/P|Ante un acoso real la ansiedad no es desproporcionada, sino una respuesta razonable a una amenaza que hay que atajar.",
      "En el análisis funcional de la ansiedad infantil, ¿qué pregunta es clave?|Qué pasa justo tras evitar|Qué miedos tuvo a los tres años|Qué puntuación saca en la SCAS|Se busca qué mantiene el problema: qué ocurre después de evitar y quién acomoda y cómo.",
      "Un niño con inquietud y falta de concentración puntúa alto en ansiedad generalizada. ¿Qué cuadro conviene descartar en especial?|Un TDAH|Un autismo|Un mutismo|La inquietud y la falta de concentración pueden deberse a un TDAH. El retraimiento social haría pensar en autismo o depresión.",
      "¿Qué instrumento elegirías para medir el miedo a objetos y situaciones concretos?|La FSSC-R|La CASI|La SCARED|La FSSC-R es un inventario de miedos concretos. La CASI mide la sensibilidad a la ansiedad y la SCARED, síntomas de varios trastornos."
    ],
    inc: [
      "Sobre las medidas de proceso en la ansiedad infantil|El termómetro del miedo va de 0 a 100|Los registros recogen situaciones y pensamientos|La aproximación conductual observa la conducta|El termómetro del miedo va de 0 a 10, a veces con caras o colores para los más pequeños."
    ],
    seq: [],
    cls: [
      "Tipo de instrumento|Entrevista: ADIS-C/P|Escalas: SCAS; SCARED; RCADS; STAIC; SASC-R; FSSC-R; CASI|Medidas de proceso: termómetro del miedo; aproximación conductual; registros diarios"
    ] }
] },
{ n: 10, t: "Tratar la ansiedad", cap: 5, pir: "alta", mods: [
  { t: "La exposición en el centro",
    tip: "La TCC es el tratamiento psicológico con más apoyo para la ansiedad infantil, y la exposición es su ingrediente activo: a más tiempo de exposición en las sesiones, mayor efecto (Whiteside et al., 2020). Se organiza en una escalera construida con el termómetro del miedo. Según el aprendizaje inhibitorio, el miedo no se borra, sino que se crea un recuerdo nuevo que compite con él. La relajación no es un requisito previo.",
    v: [
      "Exposición gradual=Enfrentarse a lo temido de forma planificada, de menor a mayor dificultad",
      "Jerarquía=Lista de situaciones temidas ordenadas según el termómetro del miedo",
      "Habituación=Explicación clásica: la ansiedad baja sola si se permanece en la situación",
      "Aprendizaje inhibitorio=Nuevo recuerdo de seguridad que compite con el miedo sin borrarlo",
      "Violar la expectativa=Comparar lo que el niño cree que pasará con lo que ocurre",
      "Señales de seguridad=Apoyos, como la mano de la madre, que se retiran al avanzar",
      "Modelado=La terapeuta hace primero la conducta y el niño se acerca después",
      "Exposición en vivo=Formato preferible frente a la imaginación o la realidad virtual"
    ],
    g: [
      "En el metaanálisis de Weisz et al. (2017), el efecto de la psicoterapia en la ansiedad infantil fue de ___.|0,61|0,29|0,46",
      "Según Whiteside et al. (2020), los programas que incluían ___ obtuvieron efectos menores.|relajación|exposición|tareas",
      "Cuanto mayor es la ___ ante el resultado, más aprende el niño.|sorpresa|calma|confianza",
      "Para generalizar el aprendizaje conviene ___ los contextos de exposición.|variar|repetir|reducir",
      "La exposición nunca se abandona a mitad, porque enseña que ___ funciona.|escapar|respirar|distraerse"
    ],
    tf: [
      "En la exposición conviene esperar a que la ansiedad baje del todo antes de terminar cada ejercicio.|F|Lo importante es comprobar que se puede tolerar y que lo temido no sucede, no que la ansiedad desaparezca.",
      "Según el aprendizaje inhibitorio, la exposición no borra el miedo antiguo.|V",
      "Antes de exponer a un niño hay que enseñarle a relajarse para que no lo pase mal.|F|Es un mito: la relajación no es un requisito y puede restar eficacia. La exposición se gradúa para que sea tolerable.",
      "La exposición se acuerda con el niño y nunca se hace ante un peligro real.|V"
    ],
    q: [
      "Inés, de 7 años, teme a los perros. Antes de acercarse a uno, su psicólogo le pregunta qué cree que pasará, y después lo comparan con lo ocurrido. ¿Qué principio aplica?|Violar la expectativa|Habituación pura|Retirar señales de seguridad|Contrastar la predicción con lo ocurrido busca la sorpresa, que según el aprendizaje inhibitorio aumenta lo aprendido.",
      "Según Whiteside et al. (2020), ¿qué ingrediente explica la eficacia de la TCC para la ansiedad infantil?|La exposición|La relajación|La psicoeducación|Con 75 estudios, el efecto crecía con el tiempo de exposición en sesión, sobre todo con práctica entre sesiones.",
      "Durante la exposición, un niño pide sujetar la mano de su madre en todos los ejercicios. ¿Qué conviene a medida que avanza?|Retirar esa señal|Mantenerla siempre|Sustituirla por relajación|Las señales de seguridad se retiran poco a poco, porque el niño les atribuye que no haya pasado nada.",
      "¿Con qué peldaño se empieza una escalera de exposición?|Uno que asusta pero se ve capaz|El que no provoca ningún miedo|El más temido de la jerarquía|Se empieza por un reto asumible, que se repite hasta que deja de serlo antes de subir al siguiente."
    ],
    inc: [
      "Sobre la exposición en la ansiedad infantil|Debe abandonarse si la ansiedad sube mucho|Puede hacerse en imaginación o con vídeos|Debe practicarse también entre sesiones|No se abandona a mitad de un ejercicio, porque eso enseña que escapar funciona."
    ],
    seq: [
      "Un ejercicio de exposición|Construir la jerarquía con el termómetro del miedo>Elegir un peldaño que asusta pero se ve capaz>Preguntar qué cree que pasará>Hacerlo sin escapar ni conductas de seguridad>Comparar lo ocurrido con lo esperado>Repetir y subir al peldaño siguiente"
    ],
    cls: [] },
  { t: "El gato valiente y otros programas",
    tip: "El Coping Cat de Kendall, «El gato valiente» en español, combina aprendizaje de habilidades y práctica en exposición, y resume las habilidades en el plan FEAR, o TEMOR. En el CAMS, la combinación de TCC y sertralina fue la mejor opción, pero el seguimiento CAMELS mostró muchas recaídas. La TCC supera a la lista de espera, aunque no se ha demostrado que supere a la atención habitual ni a otros tratamientos activos.",
    v: [
      "Coping Cat=Programa de Kendall en dos mitades: habilidades y práctica en exposición",
      "Plan FEAR=Cuatro pasos para afrontar el miedo, adaptados en castellano como TEMOR",
      "Cool Kids=TCC estructurada con una parte importante para los padres",
      "FRIENDS=Programa grupal aplicado también en la escuela con fines preventivos",
      "No Worries!=Programa para la ansiedad generalizada en adolescentes",
      "Take ACTION=TCC grupal para niños y adolescentes con sesiones para las familias",
      "CAMS=Ensayo con 488 menores que comparó TCC, sertralina, combinación y placebo",
      "CAMELS=Seguimiento a largo plazo con solo un 22 % en remisión estable"
    ],
    g: [
      "El primer ensayo controlado del Coping Cat se aplicó a 47 niños en ___ sesiones individuales.|16|8|24",
      "En el CAMS, el ___ de quienes recibieron la combinación mejoró mucho o muchísimo.|80,7 %|60,6 %|54,9 %",
      "En el seguimiento CAMELS, el ___ había recaído en algún momento.|48 %|22 %|30 %",
      "El programa Cool Little Kids se dirige a los padres de preescolares ___.|inhibidos|hiperactivos|desafiantes",
      "La revisión Cochrane de James et al. (2020) confirma que la TCC supera a la ___.|lista de espera|atención habitual|terapia activa"
    ],
    tf: [
      "En el CAMS, la TCC sola no superó al placebo.|F|La TCC sola y la sertralina sola también superaron al placebo, aunque la combinación fue la mejor opción.",
      "El Protocolo Unificado para adolescentes es un enfoque transdiagnóstico.|V",
      "La revisión de James et al. (2020) demostró que la TCC es superior a la atención habitual.|F|Solo confirmó que supera a la lista de espera. No halló pruebas de que supere a la atención habitual ni a otras terapias.",
      "En el Coping Cat, la exposición se practica primero en imaginación y después en vivo.|V"
    ],
    q: [
      "Nicolás, de 15 años, tiene ansiedad generalizada. Su psicóloga busca un programa específico para su cuadro y su edad. ¿Cuál encaja mejor?|No Worries!|Cool Little Kids|FRIENDS|No Worries! se dirige a la ansiedad generalizada adolescente. Cool Little Kids es para padres de preescolares inhibidos.",
      "¿Qué conclusión práctica se deriva del seguimiento CAMELS (Ginsburg et al., 2018)?|Prevenir recaídas y revisar|Retirar el tratamiento pronto|Mantener solo la sertralina|Solo el 22 % seguía en remisión estable y el 48 % había recaído: la ansiedad infantil se trata bien, pero a menudo vuelve.",
      "¿Qué pregunta corresponde al último paso del plan FEAR o TEMOR?|¿Cómo lo he hecho y qué me merezco?|¿Qué puedo hacer o pensar que me ayude?|¿Me estoy asustando en este momento?|Los pasos son notar el miedo, detectar lo temido, buscar qué ayuda y, al final, valorar y premiar el propio esfuerzo.",
      "¿A qué población se dirigió el CAMS (Walkup et al., 2008)?|7–17 años, separación, generalizada o social|9–13 años, fobia específica, pánico o social|5–11 años, mutismo, separación o social|Asignó al azar a 488 menores durante 12 semanas. Los 9–13 años corresponden al primer ensayo del Coping Cat."
    ],
    inc: [
      "Sobre los programas para la ansiedad infantil|FRIENDS es para la ansiedad generalizada adolescente|Cool Kids tiene una parte importante para los padres|Take ACTION incluye sesiones para las familias|FRIENDS es un programa en grupo aplicado también en la escuela con fines preventivos. El de la generalizada adolescente es No Worries!"
    ],
    seq: [
      "Plan FEAR o TEMOR del Coping Cat|¿Me estoy asustando?>¿Qué temo que pase?>¿Qué puedo hacer o pensar que me ayude?>¿Cómo lo he hecho y qué me merezco?"
    ],
    cls: [] },
  { t: "Fobias, pánico y mutismo",
    tip: "La fobia específica responde muy bien a la exposición y admite el tratamiento en una sola sesión de Öst, con modelado participante. En el pánico adolescente, el PCT-A combina psicoeducación, exposición interoceptiva y exposición en vivo, y enseñar a respirar para que no venga el ataque puede volverse una conducta de seguridad. El mutismo selectivo se trata en el colegio con desvanecimiento de estímulos, moldeamiento y refuerzo, y cuanto antes, mejor.",
    v: [
      "Tratamiento en una sesión=Exposición intensiva de hasta tres horas para la fobia específica (Öst, 1989)",
      "Modelado participante=La terapeuta hace cada paso y guía al niño para que lo repita",
      "PCT-A=Tratamiento del pánico adaptado a adolescentes por Pincus, Mattis y Ollendick",
      "Exposición interoceptiva=Provocar a propósito las sensaciones corporales temidas",
      "Desvanecimiento de estímulos=Introducir poco a poco personas nuevas mientras el niño sigue hablando",
      "Moldeamiento=Reforzar aproximaciones sucesivas, de los gestos a la voz normal",
      "Comunicación desenfocada=Interacción sin presión directa para hablar (Oerbeck et al., 2014)",
      "ASPECT=Ensayo británico en que la sesión única no fue inferior a la TCC estándar"
    ],
    g: [
      "En el metaanálisis de Öst y Ollendick (2017), los formatos breves tuvieron menos ___.|abandonos|recaídas|mejorías",
      "En el ensayo de Oerbeck et al. (2014), los resultados fueron mejores cuanto más ___ era el niño.|pequeño|mayor|tímido",
      "Girar en una silla hasta marearse es un ejercicio de exposición ___.|interoceptiva|en imaginación|en vivo",
      "La sesión única de Öst va precedida de una ___.|evaluación|relajación|medicación",
      "En la ansiedad social, los compañeros del grupo son a la vez público y ___.|apoyo|jurado|modelo"
    ],
    tf: [
      "En el ensayo ASPECT, la sesión única fue inferior a la TCC de varias sesiones a los seis meses.|F|No fue inferior. Con 268 menores, rindió como la TCC de varias sesiones (Wright et al., 2023).",
      "En el mutismo selectivo conviene que los padres hablen por el niño para reducir su malestar.|F|Hablar por él mantiene el problema, igual que dejar de dirigirse a él. Presionar y castigar aumentan la ansiedad.",
      "Enseñar a respirar «para que no venga el ataque» puede convertirse en una conducta de seguridad.|V",
      "El tratamiento conductual del mutismo selectivo tuvo un efecto grande sobre el habla en la escuela (Iimura et al., 2025).|V"
    ],
    q: [
      "Lucía, de 5 años, solo habla con su padre en el aula vacía. Poco a poco entra la maestra, primero hasta la puerta y luego más cerca. ¿Qué técnica se usa?|Desvanecimiento de estímulos|Moldeamiento por aproximaciones|Modelado participante de Öst|Se introduce una persona nueva mientras la niña sigue hablando. En el moldeamiento se refuerzan aproximaciones a la voz normal.",
      "Rubén, de 16 años, sufre ataques de pánico. Su psicólogo le pide subir escaleras corriendo para notar el pulso rápido. ¿Qué busca?|Ver que esas sensaciones no dañan|Aprender a evitar esas sensaciones|Cansarle para que luego se relaje|La exposición interoceptiva provoca las sensaciones temidas para comprobar que son molestas pero inofensivas.",
      "¿Qué resultado obtuvieron los formatos breves o intensivos para la fobia específica en Öst y Ollendick (2017)?|Igual que la TCC estándar|Mejor que la TCC estándar|Peor que la TCC estándar|La diferencia fue de 0,01, con menos abandonos (2,3 % frente a 6,5 %).",
      "¿A qué se expone el adolescente en la exposición interoceptiva?|A las sensaciones temidas|A las situaciones evitadas|A recuerdos del primer ataque|Las situaciones evitadas son el blanco de la exposición en vivo. Confundir ambas es la trampa típica del PIR."
    ],
    inc: [
      "Sobre el tratamiento del mutismo selectivo|Castigar el silencio motiva el habla|Se refuerza cada intento al instante|La maestra es la colaboradora principal|Castigar el silencio, igual que obligar al niño a hablar, aumenta la ansiedad."
    ],
    seq: [],
    cls: [
      "Técnica clave por cuadro|Fobia específica: sesión única de Öst; modelado participante|Pánico: exposición interoceptiva; psicoeducación sobre el ciclo del pánico|Mutismo selectivo: desvanecimiento de estímulos; moldeamiento"
    ] },
  { t: "Padres, escuela, internet y fármacos",
    tip: "Implicar a la familia no es culparla, sino aprovecharla. SPACE trabaja solo con los padres para reducir la acomodación, y la TCC guiada por los padres les enseña a aplicar el tratamiento en casa. La escuela es aliada imprescindible en el rechazo escolar y el mutismo, aunque la prevención universal tiene un efecto incierto. Los ISRS y los IRSN superan al placebo y se reservan para casos graves o sin respuesta, siempre con intervención psicológica.",
    v: [
      "SPACE=Tratamiento solo con padres que reduce la acomodación familiar",
      "Mensaje de apoyo=Combinación de aceptación y confianza, como «sé que puedes hacerlo»",
      "TCC guiada por los padres=Los padres aprenden a aplicar en casa los principios del tratamiento",
      "ISRS=Antidepresivos que, junto a los IRSN, superan al placebo en la ansiedad infantil",
      "Benzodiacepinas=Fármacos que no se recomiendan de forma rutinaria en menores",
      "Formato digital=Vía que llega a más familias y abarata, sin ser un sustituto universal",
      "Prevención universal=Programa escolar para todo el alumnado, de efecto incierto",
      "Vuelta gradual=Regreso progresivo al aula que el profesorado ayuda a aplicar"
    ],
    g: [
      "SPACE resulta útil sobre todo cuando el niño se ___ a participar.|niega|anima|adapta",
      "Los ISRS y los IRSN superan al placebo con un tamaño del efecto de ___ (Strawn et al., 2015).|0,62|0,29|0,95",
      "En preescolares se recomienda trabajar sobre todo a través de los ___.|padres|iguales|profesores",
      "El Protocolo Unificado aplicado en aulas de Madrid no mostró ___ frente al grupo de comparación.|diferencias|abandonos|efectos adversos",
      "La TCC guiada por los padres con apoyo digital resultó más ___ que la atención habitual.|barata|eficaz|lenta"
    ],
    tf: [
      "Implicar a los padres en el tratamiento de la ansiedad supone reconocer que ellos causaron el problema.|F|Implicarlos no es culparlos, sino aprovecharlos: suelen ser la mejor vía para resolver el problema.",
      "En el ensayo de Creswell et al. (2024), con 444 familias, la TCC guiada por padres con apoyo digital no fue inferior a la atención habitual.|V",
      "Las benzodiacepinas son una opción rutinaria para la ansiedad infantil cuando falla la terapia.|F|No se recomiendan de forma rutinaria en menores. Los ISRS e IRSN se reservan para casos graves, siempre con psicoterapia.",
      "En la práctica, los fármacos para la ansiedad infantil se acompañan siempre de intervención psicológica.|V"
    ],
    q: [
      "Los padres de Carla, de 9 años, la acompañan a todas partes y responden por ella. Carla se niega a ir a terapia. ¿Qué enfoque encaja mejor?|SPACE con los padres|Coping Cat individual|Sertralina sola|SPACE trabaja solo con los padres para reducir la acomodación, y es útil cuando el niño se niega a participar.",
      "¿Qué tipo de mensaje enseña SPACE a los padres?|«Sé que te da miedo y que puedes»|«Si te da miedo, hoy no vas»|«No hay nada que temer, venga»|Combina aceptación y confianza y sustituye a la acomodación. La segunda opción acomoda y la tercera niega el miedo.",
      "¿Cuándo se reservan los fármacos en la ansiedad infantil?|En casos graves o sin respuesta|Como primera opción en todos|Solo en preescolares inhibidos|También cuando no es posible aplicar psicoterapia, y siempre junto a la intervención psicológica.",
      "¿Cómo conviene ofrecer los formatos digitales?|Como una vía más por pasos|Como sustituto universal|Solo tras fracasar la TCC|Llegan a más familias y abaratan, pero no equivalen en todos los casos: en el mutismo rindieron menos que en persona."
    ],
    inc: [
      "Sobre la escuela en la ansiedad infantil|La prevención universal tiene un efecto probado|El colegio es imprescindible en el rechazo escolar|El profesorado ayuda en el desvanecimiento de estímulos|La prevención universal en la escuela tiene un efecto incierto: el Protocolo Unificado en aulas de Madrid no mostró diferencias."
    ],
    seq: [],
    cls: [] }
] },
{ n: 11, t: "Depresión en la infancia y la adolescencia", cap: 6, pir: "alta", mods: [
  { t: "Cómo cambia con la edad",
    tip: "La depresión aparece en la infancia, pero no siempre se parece a la del adulto: el DSM-5-TR admite el ánimo irritable y, en vez de pérdida de peso, no alcanzar el aumento esperado. La distimia exige un año en menores, frente a dos en adultos. Los síntomas cognitivos aumentan con la edad, y antes de diagnosticar hay que descartar duelo, trastorno de adaptación, bipolaridad, desregulación disruptiva y causas médicas.",
    v: [
      "Depresión anaclítica=Cuadro descrito por Spitz en bebés separados de sus cuidadores",
      "Ánimo irritable=Equivalente infantil del ánimo deprimido admitido por el DSM-5-TR",
      "Distimia=Trastorno depresivo persistente, que en menores exige un año",
      "Anhedonia=Pérdida de interés o de placer en lo que antes gustaba",
      "Trastorno de adaptación=Síntomas ligados a un cambio reciente sin criterios de episodio depresivo",
      "Desregulación disruptiva del ánimo=Irritabilidad casi diaria con estallidos graves, de inicio antes de los 10 años",
      "Trastorno mixto=Cuadro de ansiedad y depresión recogido en la CIE-11",
      "Episodio depresivo mayor=Cinco síntomas durante dos semanas, con ánimo bajo o pérdida de interés"
    ],
    g: [
      "En la distimia, los menores necesitan al menos ___ de evolución.|un año|dos años|seis meses",
      "En vez de perder peso, en menores cuenta no alcanzar el ___ esperado.|aumento|apetito|desarrollo",
      "Las estimaciones de trastorno depresivo infantojuvenil van del 1,3 % al ___.|2,6 %|5,2 %|34 %",
      "Entre los 6 y los 9 años, en el duelo, el niño va comprendiendo que la muerte es ___.|irreversible|contagiosa|imaginaria",
      "Los síntomas ___, como la culpa o la desesperanza, aumentan con la edad.|cognitivos|somáticos|conductuales"
    ],
    tf: [
      "Los niños no se deprimen: lo que tienen es mal humor o una mala racha.|F|Es un mito. La depresión aparece en la infancia, y confundirla con mal carácter retrasa la ayuda.",
      "Según Shorey et al. (2022), el 34 % de los adolescentes refiere síntomas depresivos elevados.|V",
      "En el trastorno de desregulación disruptiva del estado de ánimo, los estallidos empiezan después de los 10 años.|F|El inicio es antes de los 10 años, y el diagnóstico se hace entre los 6 y los 18 años.",
      "Antes de la pubertad, la frecuencia de depresión es parecida en ambos sexos.|V"
    ],
    q: [
      "Bruno, de 8 años, lleva dos meses llegando del colegio enfadado, ha dejado el baloncesto y se queja de dolor de tripa. El pediatra descarta causa médica. ¿Qué debe sospecharse?|Una depresión|Un negativismo desafiante|Un trastorno de adaptación|La irritabilidad con pérdida de interés y quejas físicas es una forma típica de la depresión en edad escolar.",
      "¿Cómo suele manifestarse la depresión en un preescolar?|Con juego pobre y retraimiento|Con ideas de muerte explícitas|Con consumo de sustancias|En bebés y preescolares dominan el retraimiento, el juego pobre y los cambios de sueño y apetito. Lo demás es más propio de la adolescencia.",
      "Lucas, de 10 años, lleva tres semanas irritable a diario y ha perdido el interés por el fútbol, aunque no parece triste. ¿Qué es lo correcto?|En menores, el ánimo irritable puede sustituir al ánimo triste|Sin tristeza explícita no se puede valorar una depresión|La irritabilidad descarta la depresión y apunta a un negativismo|En la infancia, el DSM-5-TR admite el ánimo irritable en lugar del triste. Junto con la pérdida de interés, debe hacer pensar en depresión.",
      "Ante un adolescente con ánimo bajo, ¿qué conviene explorar para el diagnóstico diferencial con el trastorno bipolar?|Episodios previos de euforia|Caídas previas del rendimiento|Quejas físicas frecuentes|Hay que preguntar por episodios de euforia o de energía desbordada y por los antecedentes familiares."
    ],
    inc: [
      "Sobre la depresión infantil en el DSM-5-TR|La distimia exige dos años en menores|El ánimo puede ser irritable en vez de triste|El episodio exige al menos dos semanas|En menores la distimia exige un año, frente a dos en adultos. Es una trampa PIR clásica."
    ],
    seq: [],
    cls: [
      "Manifestación según la etapa|Bebé y preescolar: retraimiento; juego pobre; alteraciones del sueño y del apetito|Edad escolar: irritabilidad; quejas físicas; caída del rendimiento; aburrimiento constante|Adolescencia: anhedonia; desesperanza; aislamiento; consumo de sustancias"
    ] },
  { t: "Evaluar el estado de ánimo",
    tip: "La tristeza se ve poco desde fuera, y en lo internalizante el acuerdo entre informantes es más bajo que en lo externalizante. Desde los 7 u 8 años, el propio menor suele ser el mejor informante de lo interno. La entrevista, como la K-SADS-PL, comprueba criterios, y las escalas criban y siguen la evolución, pero no diagnostican. La evaluación incluye siempre preguntar por el riesgo de suicidio, y ante una crisis está el 024.",
    v: [
      "K-SADS-PL=Entrevista semiestructurada que comprueba criterios y explora otros trastornos",
      "CDI=Autoinforme de Kovacs para la depresión entre los 7 y los 17 años",
      "RADS-2=Autoinforme de Reynolds para la depresión en adolescentes",
      "CDS=Escala de Lang y Tisher con dimensiones positivas y negativas",
      "BDI-II=Autoinforme de depresión utilizable desde los 13 años",
      "PHQ-A=Autoinforme breve de cribado en atención primaria o en el centro escolar",
      "CDRS-R=Escala heteroaplicada que puntúa el clínico tras entrevistar al menor y a la familia",
      "Formulación=Hipótesis sobre qué mantiene el ánimo bajo en un caso concreto"
    ],
    g: [
      "La ___ es un autoinforme breve para el cribado en atención primaria o en el centro escolar.|PHQ-A|CDRS-R|CDI-2",
      "Por debajo de los ___ años pesan más el relato familiar, la observación y el juego.|7 u 8|12 o 13|4 o 5",
      "La CDRS-R es una escala ___.|heteroaplicada|de autoinforme|proyectiva",
      "Una puntuación baja no descarta nada si el menor ___ o no entiende las preguntas.|minimiza|exagera|repite",
      "La formulación se devuelve al menor y a la ___ con palabras comprensibles.|familia|escuela|tutora"
    ],
    tf: [
      "El PHQ-A es una escala heteroaplicada que puntúa el clínico.|F|Es un autoinforme breve de cribado. La escala heteroaplicada es la CDRS-R.",
      "En lo interno, el propio menor suele ser el mejor informante si su edad lo permite.|V",
      "Una puntuación por encima del punto de corte del CDI confirma un trastorno depresivo.|F|Indica que hay que profundizar. La escala no diagnostica: el diagnóstico lo da la entrevista con varios informantes.",
      "La evaluación de un menor con ánimo bajo incluye preguntar siempre por el riesgo de suicidio de forma directa.|V"
    ],
    q: [
      "Elena, de 14 años, puntúa alto en el PHQ-A en un cribado del instituto. Su madre lo atribuye a la adolescencia. ¿Qué paso sigue?|Entrevista con varias fuentes|Empezar la TCC individual|Atribuirlo a la adolescencia|La puntuación abre la puerta, pero el diagnóstico lo da la entrevista, con información de la familia y del centro.",
      "¿Qué escala de depresión es heteroaplicada?|La CDRS-R|El CDI|La RADS-2|La puntúa el clínico tras entrevistar al menor y a la familia. El CDI y la RADS-2 son autoinformes.",
      "Un profesor solo ve despistes en Dani, de 10 años, que en consulta cuenta que llora cada noche. ¿Qué explica mejor la discrepancia?|La tristeza se ve poco desde fuera|El niño exagera para llamar la atención|El profesor no conoce al alumno|En lo internalizante el acuerdo es bajo, y la discrepancia informa de lo que ocurre en cada contexto.",
      "¿Para qué sirve sobre todo la formulación en la depresión infantil?|Para orientar el tratamiento|Para obtener una puntuación|Para sustituir la entrevista|Explica qué mantiene el ánimo bajo en ese caso, por ejemplo la retirada de actividades o un acoso que nadie ha detectado."
    ],
    inc: [
      "Sobre los instrumentos de depresión infantojuvenil|El BDI-II se usa desde los 7 años|El CDI abarca de los 7 a los 17 años|El MFQ sirve para el cribado breve|El BDI-II se usa desde los 13 años. Desde los 7 años se aplica el CDI."
    ],
    seq: [],
    cls: [
      "Tipo de instrumento|Autoinforme: CDI; RADS-2; CDS; BDI-II; PHQ-A|Heteroaplicada: CDRS-R|Entrevista semiestructurada: K-SADS-PL"
    ] },
  { t: "Terapias con apoyo empírico",
    tip: "La psicoterapia con menores funciona, pero en la depresión su efecto es pequeño, de 0,29. En adolescentes, la TCC y la terapia interpersonal están bien establecidas, mientras que en niños la TCC solo es posiblemente eficaz (Weersing et al., 2017). La IPT-A trabaja duelo, disputas, transiciones o déficits, y la ABFT repara el vínculo con los padres. En el ensayo IMPACT, ninguna terapia superó a las demás.",
    v: [
      "Activación conductual=Recuperar actividades gratificantes para romper el círculo de la retirada",
      "Reestructuración cognitiva=Detectar y examinar pensamientos como «no le caigo bien a nadie»",
      "IPT-A=Terapia interpersonal para adolescentes desarrollada por Laura Mufson",
      "FB-IPT=Versión familiar de la terapia interpersonal para niños de 7 a 12 años",
      "ABFT=Terapia familiar de Guy Diamond que repara la confianza con los padres",
      "Disputas interpersonales=Área de la IPT-A centrada en los conflictos de relación",
      "Transiciones=Área de la IPT-A con cambios como el de centro o la separación parental",
      "IMPACT=Ensayo en que TCC, psicoanalítica breve y psicosocial breve no difirieron"
    ],
    g: [
      "Según Weersing et al. (2017), en niños la TCC para la depresión es ___ eficaz.|posiblemente|probablemente|claramente",
      "La IPT-A suele durar entre 12 y ___ sesiones.|16|20|24",
      "La terapia familiar basada en el apego fue desarrollada por ___.|Guy Diamond|Laura Mufson|John Bowlby",
      "La activación conductual sola es una opción ___ en jóvenes (Tindall et al., 2017).|prometedora|bien establecida|desaconsejada",
      "En el ensayo IMPACT, la comparación final se hizo ___ meses después de terminar.|doce|seis|tres"
    ],
    tf: [
      "En niños, la TCC para la depresión es un tratamiento bien establecido.|F|Solo en adolescentes. En niños ningún tratamiento llega a bien establecido ni a probablemente eficaz.",
      "Según Weisz et al. (2017), el efecto de la psicoterapia en la depresión infantojuvenil fue de 0,29.|V",
      "En el ensayo IMPACT, la TCC superó a la psicoterapia psicoanalítica breve a los doce meses.|F|Doce meses después de terminar, ninguna de las tres terapias superó a las demás (Goodyer et al., 2017).",
      "La IPT-A trabaja una de cuatro áreas: duelo, disputas, transiciones o déficits.|V"
    ],
    q: [
      "Sofía, de 15 años, se deprimió tras cambiar de instituto y perder a su grupo de amigos. Su terapeuta trabaja con ella esa transición en 12 a 16 sesiones. ¿Qué terapia es?|IPT-A|ABFT|FB-IPT|La IPT-A aborda transiciones como el cambio de centro. La FB-IPT es para niños de 7 a 12 años, con los padres en sesión.",
      "En el ensayo de Russon et al. (2023), ¿quiénes evolucionaron mejor en depresión con ABFT que con terapia de apoyo?|Los adolescentes LGB o en duda|Los niños de 7 a 12 años|Los adolescentes sin ideación|Fue un ensayo exploratorio con 129 adolescentes. Es un resultado prometedor, no definitivo.",
      "¿Cuál es la lógica de la activación conductual?|Romper la retirada empezando por la conducta|Cambiar primero los pensamientos negativos|Mejorar el ánimo antes de actuar|La retirada reduce el refuerzo y el ánimo bajo favorece más retirada. Se actúa aunque al principio no apetezca.",
      "¿Qué componente cierra la TCC para la depresión?|La prevención de recaídas|La psicoeducación|La activación conductual|Reconocer las señales tempranas y tener un plan cierra la TCC, que empieza por la psicoeducación."
    ],
    inc: [
      "Sobre las terapias para la depresión infantojuvenil|La FB-IPT es para adolescentes de 13 a 18 años|La ABFT busca reparar el vínculo con los padres|En adolescentes la TCC está bien establecida|La FB-IPT es la versión familiar para niños de 7 a 12 años, con los progenitores en sesión (Dietz, 2020)."
    ],
    seq: [],
    cls: [
      "¿IPT-A o TCC?|IPT-A: duelo; disputas interpersonales; transiciones; déficits de relación|TCC: activación conductual; reestructuración cognitiva; resolución de problemas; prevención de recaídas"
    ] },
  { t: "Fármacos y atención por pasos",
    tip: "La guía NICE NG134 gradúa la atención según la gravedad, y en los casos graves la fluoxetina puede añadirse, siempre junto a la terapia psicológica. En España, a diciembre de 2026, está autorizada desde los 8 años para la depresión moderada o grave que no responde a 4–6 sesiones de psicoterapia. En el TADS la combinación fue la más eficaz a las 12 semanas, pero la ventaja casi desapareció a las 36. Al principio se vigila cada semana, y ante una crisis está el 024.",
    v: [
      "Espera vigilante=Observación breve en la depresión leve antes de ofrecer terapia",
      "Atención colaborativa=Primaria y salud mental comparten el caso con un gestor de seguimiento",
      "Fluoxetina=ISRS que más destacó en Zhou et al. (2020), aunque con confianza baja",
      "Paroxetina=Antidepresivo que no se recomienda en menores",
      "TADS=Ensayo con 439 adolescentes que comparó fluoxetina, TCC, combinación y placebo",
      "NICE NG134=Guía que organiza por pasos la atención a la depresión infantojuvenil",
      "Atención por pasos=Ajustar la intensidad del tratamiento a la gravedad y a la respuesta",
      "Señales de alarma=Cambios como más inquietud o comentarios sobre la muerte que deben comunicarse"
    ],
    g: [
      "En el TADS, la respuesta a las 12 semanas con fluoxetina más TCC fue del ___.|71,0 %|60,6 %|43,2 %",
      "En los ensayos, los antidepresivos aumentaron la ideación o los intentos en un ___ respecto al placebo (Bridge et al., 2007).|0,7 %|7 %|1,4 %",
      "Ese aumento equivale a un caso adicional por cada ___ menores tratados.|143|14|1.430",
      "En la depresión moderada o grave de 12 a 18 años, NICE recomienda TCC individual durante al menos ___ meses.|tres|seis|dos",
      "En el TADS, la TCC sola no se distinguió con claridad del ___ a las 12 semanas.|placebo|tratamiento combinado|fármaco solo"
    ],
    tf: [
      "En el TADS, la ventaja de la combinación sobre la TCC sola se mantuvo intacta a las 36 semanas.|F|A las 36 semanas, las diferencias entre los tres tratamientos activos casi habían desaparecido (March et al., 2007).",
      "En los ensayos analizados por Bridge et al. (2007) no hubo ningún suicidio.|V",
      "En España, la fluoxetina está autorizada para menores como alternativa a la psicoterapia.|F|Se autoriza desde los 8 años si no hay respuesta tras 4–6 sesiones de psicoterapia, y siempre combinada con ella.",
      "La atención colaborativa mejoró la respuesta a los 12 meses en adolescentes atendidos en primaria (Richardson et al., 2014).|V"
    ],
    q: [
      "Marcos, de 15 años, no mejora tras seis sesiones de TCC por una depresión grave, y su psiquiatra añade fluoxetina. ¿Qué conviene acordar?|Revisión semanal al principio|Suspender la TCC por ahora|Revisar cada tres meses|Se vigila cada semana al principio, se informa a la familia de las señales de alarma y se mantiene la psicoterapia.",
      "Según la NICE NG134, ¿qué se propone primero ante una depresión leve?|Espera vigilante breve|Fluoxetina junto a la TCC|TCC individual de tres meses|Si no mejora, se ofrece TCC digital o terapia de grupo. La TCC individual es para la moderada o grave de 12 a 18 años.",
      "¿Qué concluyó la revisión Cochrane de Hetrick et al. (2021) sobre los antidepresivos nuevos?|Pequeñas diferencias con el placebo|Grandes diferencias con el placebo|Ventaja clara sobre la TCC sola|Halló diferencias pequeñas frente al placebo en la mayoría. El balance de los antidepresivos en menores sigue en debate.",
      "¿Qué antidepresivo está autorizado en España para la depresión desde los 8 años, a diciembre de 2026?|La fluoxetina|La paroxetina|El metilfenidato|Según la AEMPS, la fluoxetina, para la depresión moderada o grave sin respuesta a la psicoterapia. La paroxetina no se recomienda."
    ],
    inc: [
      "Sobre la guía NICE NG134|La depresión leve empieza con fluoxetina|Si se usa, la fluoxetina va junto a la terapia|La leve puede tratarse con TCC digital|En la depresión leve se propone primero una espera vigilante breve y, si no mejora, TCC digital o terapia de grupo."
    ],
    seq: [
      "Atención por pasos (NICE NG134)|Depresión leve con espera vigilante breve>Si no mejora, TCC digital o terapia de grupo>Moderada o grave, terapia psicológica individual o familiar>Grave, añadir fluoxetina sin retirar la terapia"
    ],
    cls: [] }
] },
{ n: 12, t: "Suicidio y autolesión", cap: 6, pir: "alta", mods: [
  { t: "Palabras precisas y datos",
    tip: "Se dice muerte por suicidio, no «cometer» ni «consumado», y autolesión no suicida en lugar de parasuicidio. Lo que separa un intento de una autolesión no suicida es la intención, no la gravedad de la lesión. Las chicas tienen más ideación e intentos y los chicos, más muertes, y no hay que mezclar datos españoles con mundiales. Si alguien lo necesita, el 024 atiende gratis las 24 horas.",
    v: [
      "Ideación pasiva=Desear estar muerto o no despertar, sin pensar en hacer nada",
      "Ideación activa=Pensar en quitarse la vida, con o sin plan",
      "Intento interrumpido=Otra persona o una circunstancia detiene el acto antes de completarlo",
      "Intento abortado=La propia persona se detiene antes de completarlo",
      "Conducta preparatoria=Actos para preparar un intento, sin llegar a iniciarlo",
      "Autolesión no suicida=Daño deliberado al propio cuerpo sin intención de morir",
      "Paradoja de género=Más ideación e intentos en chicas y más muertes por suicidio en chicos",
      "Línea 024=Teléfono gratuito de atención a la conducta suicida, activo las 24 horas"
    ],
    g: [
      "Según Lim et al. (2019), el ___ de los adolescentes se ha autolesionado alguna vez.|22,1 %|18 %|6 %",
      "En España, en 2024, hubo ___ muertes por suicidio entre los 15 y los 29 años.|332|302|288",
      "A escala mundial, la OMS sitúa el suicidio como la ___ causa de muerte entre los 15 y los 29 años.|tercera|primera|segunda",
      "El término «parasuicidio» ya no se recomienda porque ___ conductas distintas.|mezclaba|excluía|ignoraba",
      "Lo que separa un intento de una autolesión no suicida es la ___.|intención|gravedad|frecuencia"
    ],
    tf: [
      "Una lesión leve nunca puede considerarse un intento de suicidio.|F|Lo que define el intento es la intención de morir, no la gravedad. Una lesión leve puede ser un intento.",
      "Quien se autolesiona solo busca llamar la atención.|F|Es un mito. Suele ocultarse, su función habitual es aliviar emociones intensas y es un factor de riesgo de intento posterior.",
      "En la lista de causas del INE, el suicidio es la primera causa concreta de muerte entre los 15 y los 29 años en España.|V",
      "El DSM-5-TR recoge la autolesión no suicida entre las afecciones que requieren más estudio.|V"
    ],
    q: [
      "Leo, de 16 años, piensa en quitarse la vida y llega a iniciar un acto, pero se detiene él mismo antes de completarlo. ¿Cómo se clasifica según la C-SSRS?|Intento abortado|Intento interrumpido|Conducta preparatoria|Es abortado cuando la propia persona se detiene. Si lo detiene otra persona o una circunstancia, es interrumpido.",
      "¿Cuál es la forma recomendada de nombrar el fallecimiento?|Muerte por suicidio|Suicidio consumado|Cometer suicidio|«Cometer» evoca un delito, y «consumado» o «exitoso» lo presentan como un logro.",
      "Sobre la frase «el suicidio es la tercera causa de muerte entre los 15 y los 29 años», ¿qué es correcto?|Se refiere al mundo, según la OMS|Se refiere a España, según el INE|Se refiere a Europa, según el INE|En España, según el INE, es la primera causa concreta a esa edad. Las listas de causas no se construyen igual.",
      "¿Qué describe la paradoja de género?|Ellas más intentos, ellos más muertes|Ellos más intentos, ellas más muertes|Igual frecuencia en ambos sexos|Las chicas presentan más ideación e intentos y los chicos, más muertes por suicidio. Invertirla es una trampa PIR."
    ],
    inc: [
      "Sobre los datos de suicidio en España|La muerte por suicidio es frecuente en la infancia|En 2025 la línea 024 atendió más de 200.000 contactos|En 2023 hubo 354 muertes entre los 15 y los 29 años|Es rara en la infancia y aumenta con la edad: en 2024 hubo 12 muertes entre los 10 y los 14 años."
    ],
    seq: [],
    cls: [
      "¿Ideación, intento o ANS?|Ideación: desear no despertar; pensar en quitarse la vida sin actuar|Intento: conducta lesiva con alguna intención de morir; intento abortado; intento interrumpido|ANS: daño deliberado sin intención de morir; lesión para aliviar emociones intensas"
    ] },
  { t: "Riesgo, protección y teorías",
    tip: "El intento previo, la autolesión, la depresión, el consumo, el abuso, el acoso, el rechazo por orientación o identidad, el acceso a medios y el contagio son factores de riesgo, pero predicen apenas mejor que el azar (Franklin et al., 2017). Las teorías de la ideación a la acción, de Joiner, O'Connor y Klonsky y May, separan el deseo del paso al acto. Reforzar la conexión reduce el deseo y limitar los medios dificulta el acto. Ante una crisis, el 024.",
    v: [
      "Pertenencia frustrada=Sentirse solo o sin un lugar entre los demás (Joiner)",
      "Carga percibida=Creer que uno es un peso para los otros",
      "Capacidad adquirida=Menor miedo a la muerte y al dolor que permite pasar al intento",
      "Atrapamiento=Sensación de no ver salida en el modelo de O'Connor",
      "Moderadores volitivos=Factores como la impulsividad que facilitan el paso al acto",
      "Teoría de los tres pasos=Modelo de Klonsky y May: dolor y desesperanza, conexión y capacidad",
      "Contagio=Exposición al suicidio de alguien cercano o a coberturas sensacionalistas",
      "Motivos para vivir=Razones personales para seguir adelante, factor de protección"
    ],
    g: [
      "La teoría interpersonal del suicidio fue propuesta por ___ (2005).|Joiner|O'Connor|Beck",
      "Según Franklin et al. (2017), los factores de riesgo predicen apenas mejor que el ___.|azar|clínico|cribado",
      "El modelo motivacional-volitivo sitúa el origen de la ideación en la derrota y el ___.|atrapamiento|aislamiento|perfeccionismo",
      "En la teoría de los tres pasos, la ideación se intensifica si el dolor supera a la ___.|conexión|desesperanza|capacidad",
      "Según O'Connor, el acceso a medios y la impulsividad son moderadores ___.|volitivos|motivacionales|cognitivos"
    ],
    tf: [
      "La teoría de la desesperanza de Beck es una teoría de la ideación a la acción.|F|Explica bien la aparición de la ideación, pero no el paso al acto. Incluirla es la trampa PIR típica.",
      "Según Joiner, la pertenencia frustrada y la carga percibida bastan para que se produzca un intento.|F|Generan el deseo de morir. Para el intento hace falta además la capacidad adquirida.",
      "Conocer los factores de riesgo sirve para comprender y planificar la ayuda, no para clasificar a una persona.|V",
      "El vínculo con la familia y con el centro escolar es un factor de protección.|V"
    ],
    q: [
      "Diego, de 17 años, piensa a menudo en morir porque se siente una carga para su familia y sin sitio entre sus amigos. Nunca se ha autolesionado. Según Joiner, ¿qué falta para un mayor riesgo de intento?|La capacidad adquirida|La pertenencia frustrada|La carga percibida|Ya tiene el deseo, fruto de la carga percibida y la pertenencia frustrada. El paso al intento exige además capacidad adquirida.",
      "¿Qué consecuencia práctica comparten las teorías de la ideación a la acción?|Limitar los medios dificulta el acto|Predecir con escalas quién lo intentará|Reducir la desesperanza basta siempre|Además, reforzar la conexión con otras personas reduce el deseo. Ninguna permite predecir a escala individual.",
      "En la teoría de los tres pasos de Klonsky y May, ¿qué genera la ideación?|El dolor con desesperanza|La capacidad práctica|La carga percibida sola|Se intensifica si el dolor supera a la conexión, y el intento exige capacidad por disposición, experiencia o facilidad práctica.",
      "En la muestra de Nock et al. (2013), más del 55 % de los adolescentes con conducta suicida ya había empezado un tratamiento. ¿Qué implica?|Cada consulta permite preguntar|Los servicios no ven a estos jóvenes|El trastorno mental es poco común|La mayoría tenía además un trastorno mental previo. Cada consulta es una oportunidad de preguntar."
    ],
    inc: [
      "Sobre los factores de riesgo de suicidio en la adolescencia|Permiten predecir quién lo intentará|El intento previo es uno de ellos|El acoso escolar es uno de ellos|Predicen apenas mejor que el azar (Franklin et al., 2017). Sirven para comprender, no para clasificar a una persona."
    ],
    seq: [],
    cls: [
      "Factores de riesgo y de protección|Riesgo: intento previo; autolesión no suicida; depresión; acoso escolar; acceso a medios; contagio|Protección: vínculo con la familia; vínculo con el centro escolar; resolución de problemas; motivos para vivir"
    ] },
  { t: "Preguntar, valorar y planificar la seguridad",
    tip: "Preguntar por el suicidio de forma directa, tranquila y gradual no induce ideación (Dazzi et al., 2014). Se exploran deseo, plan, acceso a medios, intención, antecedentes y motivos para vivir, primero a solas con el menor y tras explicar los límites de la confidencialidad. La NICE NG225 desaconseja usar escalas para predecir o clasificar el riesgo y pide evaluación psicosocial y un plan de seguridad, que incluye siempre el 024.",
    v: [
      "Plan de seguridad=Documento escalonado y personal para afrontar una crisis (Stanley y Brown)",
      "NICE NG225=Guía que desaconseja usar escalas para predecir el suicidio",
      "Evaluación psicosocial=Valoración completa centrada en las necesidades de la persona",
      "C-SSRS=Escala útil para describir la ideación y la conducta con un lenguaje común",
      "Contrato de no suicidio=Acuerdo antiguo que no ha demostrado proteger y da falsa tranquilidad",
      "Límites de la confidencialidad=Lo contado queda en consulta salvo que su vida corra peligro",
      "Coordinador de bienestar=Figura escolar prevista por la LOPIVI ante la autolesión y el suicidio",
      "Frenos=Personas, proyectos o creencias que retienen ante el deseo de morir"
    ],
    g: [
      "Según Dazzi et al. (2014), preguntar directamente por el suicidio ___ ideación.|no induce|suele inducir|refuerza la",
      "El plan de seguridad de Stanley y Brown (2012) tiene ___ escalones.|seis|cuatro|ocho",
      "El último escalón del plan, hacer seguro el ___, se acuerda con la familia.|entorno|horario|colegio",
      "Se habla primero ___ con el menor y después con la familia.|a solas|en grupo|por escrito",
      "En los centros educativos, la LOPIVI prevé un coordinador de ___.|bienestar|convivencia|orientación"
    ],
    tf: [
      "La NICE NG225 recomienda clasificar a los menores en riesgo bajo, medio o alto para decidir quién recibe ayuda.|F|Lo desaconseja. Propone una evaluación psicosocial centrada en las necesidades y un plan de seguridad.",
      "El plan de seguridad va de menor a mayor ayuda externa.|V",
      "Los contratos de no suicidio son una alternativa válida al plan de seguridad.|F|No han demostrado proteger y pueden dar una falsa tranquilidad. El plan de seguridad los sustituye.",
      "Si hay intención y plan o un intento reciente, la derivación es urgente y no se deja solo al menor.|V"
    ],
    q: [
      "Alba, de 15 años, cuenta que desde una ruptura piensa que «sería mejor no estar», sin plan ni intención. ¿Qué es lo más indicado?|Elaborar con ella un plan de seguridad|Pasarle una escala para predecir el riesgo|Hacerle firmar un contrato de no suicidio|Sin intención ni plan, se hace una evaluación psicosocial y un plan de seguridad con sus palabras, y se cita pronto.",
      "Un adolescente de 16 años refiere intención y plan de quitarse la vida y vive sin supervisión adulta. ¿Qué procede?|Derivación urgente sin dejarle solo|Plan de seguridad y cita en un mes|Esperar a la próxima sesión semanal|Intención y plan, un intento reciente, síntomas psicóticos o falta de supervisión exigen derivación urgente.",
      "¿Para qué sigue siendo útil la C-SSRS según el enfoque de la NICE NG225?|Describir con lenguaje común|Predecir quién lo intentará|Decidir quién recibe ayuda|Sirve para describir la ideación y la conducta con un lenguaje común, no para adivinar el futuro ni para repartir la ayuda.",
      "¿Qué se explica al menor antes de empezar a preguntar?|Qué no quedará en secreto|Qué escala se le pasará|Cuál es su diagnóstico|Se explican los límites de la confidencialidad: lo que cuente quedará en consulta salvo que su vida corra peligro."
    ],
    inc: [
      "Sobre cómo preguntar por el suicidio|Conviene usar rodeos para no sugerir la idea|Se pregunta de forma directa y tranquila|Se exploran también los motivos para vivir|Preguntar de forma directa y gradual no induce ideación y facilita pedir ayuda. Los rodeos no protegen."
    ],
    seq: [
      "Plan de seguridad de Stanley y Brown|Reconocer las señales de alarma propias>Lo que puedo hacer solo>Personas y lugares que distraen>A quién pedir ayuda>Profesionales y línea 024>Hacer seguro el entorno"
    ],
    cls: [] },
  { t: "Terapias y prevención en la escuela",
    tip: "La DBT-A, adaptada por Miller, Rathus y Linehan, es la terapia con más apoyo para adolescentes con autolesiones repetidas o conducta suicida. Su efecto es claro al terminar, pero deja de ser significativo a los 6–12 meses. En prevención, restringir el acceso a medios es lo mejor apoyado y el programa YAM redujo intentos e ideación grave, mientras que el mindfulness universal no mejoró la salud mental. Los medios deben informar sin sensacionalismo y con recursos como el 024.",
    v: [
      "DBT-A=Terapia dialéctico-conductual para adolescentes con grupo multifamiliar",
      "Grupo multifamiliar=Sesiones de habilidades con el adolescente y sus progenitores",
      "Asesoramiento telefónico=Apoyo para aplicar las habilidades durante las crisis",
      "Equipo de consulta=Componente de la DBT-A dirigido a los terapeutas",
      "YAM=Programa de aula para reconocer el malestar y pedir ayuda",
      "SEYLE=Ensayo europeo por conglomerados que evaluó el programa YAM",
      "Efecto Werther=Aumento de suicidios tras coberturas sensacionalistas o detalladas",
      "Efecto Papageno=Efecto protector de las historias de superación de una crisis"
    ],
    g: [
      "En el ensayo SEYLE, el YAM redujo los intentos de suicidio con una razón de odds de ___.|0,45|0,50|0,90",
      "En el ensayo MYRIAD, el entrenamiento universal en ___ no mejoró la salud mental.|atención plena|habilidades sociales|relajación",
      "El módulo propio para familias de la DBT-A trata cómo encontrar el ___.|término medio|apoyo social|diagnóstico",
      "La medida preventiva mejor apoyada a nivel poblacional es restringir el acceso a ___.|medios|internet|alcohol",
      "La revisión Cochrane de Witt et al. (2021) es más ___ con la calidad de la evidencia.|prudente|optimista|favorable"
    ],
    tf: [
      "En el ensayo de McCauley et al. (2018), la DBT-A mantuvo una ventaja significativa a los 12 meses.|F|Superó a la terapia de apoyo al terminar, pero a los 6 y 12 meses la diferencia ya no era significativa.",
      "El grupo de habilidades de la DBT-A incluye atención plena, tolerancia al malestar, regulación emocional y eficacia interpersonal.|V",
      "Todo programa universal de prevención escolar mejora la salud mental del alumnado.|F|En el MYRIAD, con 8.376 alumnos, el mindfulness universal no mejoró la salud mental frente a la enseñanza habitual.",
      "En la información sobre suicidio se recomienda no describir métodos y acompañarla de recursos como el 024.|V"
    ],
    q: [
      "Valeria, de 16 años, se autolesiona de forma repetida y tiene grandes dificultades para regular sus emociones. ¿Qué terapia tiene más apoyo?|La DBT-A|La IPT-A|La FB-IPT|La DBT-A combina terapia individual, grupo multifamiliar, asesoramiento telefónico y equipo de consulta.",
      "Un periódico publica la historia de un joven que superó una crisis suicida y cuenta cómo pidió ayuda. ¿Qué efecto se espera?|El efecto Papageno|El efecto Werther|El efecto de contagio|Las historias de superación protegen. El efecto Werther es el aumento de suicidios tras coberturas sensacionalistas.",
      "¿Qué diseño tuvo el ensayo SEYLE?|Por conglomerados|Individual aleatorio|Cuasiexperimental|Se asignaron centros escolares enteros a cada condición. El diseño por conglomerados se estudia en Métodos y Diseños.",
      "Además de aplicar la DBT-A, ¿qué se trata en un adolescente con conducta suicida?|Lo que alimenta el riesgo|Solo la autolesión visible|Solo las crisis agudas|Se tratan la depresión, el consumo, el acoso o el conflicto familiar, y la familia aprende a actuar ante una crisis."
    ],
    inc: [
      "Sobre la DBT-A|Se aplica sin participación de la familia|Incluye un equipo de consulta para terapeutas|Ofrece asesoramiento telefónico en crisis|Incluye un grupo multifamiliar de habilidades con el adolescente y sus progenitores, con un módulo propio para familias."
    ],
    seq: [],
    cls: [] }
] }
);

// SAIMAP Psicología · Psicología Infantil · Unidades 13–16
window.COURSE.units.push(
{ n: 13, t: "Comprender el autismo", cap: 7, pir: "alta", mods: [
  { t: "Dos dominios y muchos perfiles",
    tip: "El DSM-5 (2013) reunió el trastorno autista, el síndrome de Asperger, el desintegrativo infantil y el TGD no especificado en el trastorno del espectro autista, y el DSM-5-TR lo mantiene. El dominio A, comunicación social, exige los tres déficits, y el B, patrones restringidos, al menos dos de cuatro. El nivel de apoyo (1, 2 o 3) se indica por separado para cada dominio.",
    v: [
      "Espectro autista=Categoría única que reúne perfiles muy distintos en lenguaje, cognición y apoyos",
      "Nivel de apoyo=Grado 1, 2 o 3 de ayuda, indicado por separado para cada dominio",
      "Ecolalia=Repetición de palabras o frases oídas, de inmediato o tiempo después",
      "Inversión pronominal=Decir «¿quieres agua?» para pedirla",
      "Coprolalia=Síntoma de algunos casos de tics que no es típico del autismo",
      "Trastorno de la comunicación social=Fallo en el uso social del lenguaje sin patrones restringidos actuales ni pasados",
      "Doble empatía=Idea de Milton de que la incomprensión entre autistas y no autistas es mutua",
      "Coherencia central débil=Propuesta de Frith de un procesamiento centrado en el detalle más que en el conjunto"
    ],
    g: [
      "Para el dominio A del DSM-5-TR hacen falta ___ déficits de comunicación social.|los tres|dos de los tres|uno de los tres",
      "Del dominio B, patrones restringidos y repetitivos, bastan ___.|dos de cuatro|tres de cuatro|uno de cuatro",
      "En 1943, ___ describió a once niños con «trastornos autistas del contacto afectivo».|Kanner|Frith|Milton",
      "La dificultad para atribuir creencias e intenciones a otros es la base de la teoría de ___.|la mente|la doble empatía|la coherencia central",
      "Taparse los oídos con la batidora es un ejemplo de ___ sensorial del dominio B.|hiperreactividad|hiporreactividad|insensibilidad"
    ],
    tf: [
      "La CIE-11 usa una única categoría y especifica si hay discapacidad intelectual y cómo es el lenguaje funcional.|V",
      "La coprolalia es uno de los rasgos característicos del lenguaje autista.|F|No es típica del autismo, sino de algunos casos de tics. Sí lo son la ecolalia, la inversión pronominal y las dificultades pragmáticas.",
      "El nivel de apoyo se indica una sola vez para el conjunto del diagnóstico.|F|Se indica por separado para cada dominio, comunicación social y patrones restringidos.",
      "Los síntomas deben estar presentes desde el desarrollo temprano, aunque puedan no hacerse evidentes hasta que las exigencias sociales superan las capacidades.|V"
    ],
    q: [
      "Lucía, de 7 años, no ajusta lo que dice a quien la escucha e interpreta todo al pie de la letra, pero nunca ha tenido rutinas rígidas ni intereses restringidos. ¿Qué diagnóstico encaja mejor?|Trastorno de la comunicación social|Autismo con necesidad de apoyo de nivel 1|Un trastorno del lenguaje|Falla el uso social del lenguaje sin patrones restringidos actuales ni pasados. Si se cumplen los criterios de TEA, no se diagnostican ambos.",
      "¿Qué teoría sostiene que el desajuste en la comprensión social va en las dos direcciones?|Doble empatía de Milton|Teoría de la mente de Baron-Cohen|Coherencia central débil de Frith|Corrige la idea de que las personas autistas no quieren amigos. Muchas desean relacionarse, y el desajuste es mutuo.",
      "¿Qué limitación señala el temario sobre la explicación por funciones ejecutivas?|Sus problemas no son exclusivos del autismo|Explica también los síntomas sensoriales|Se centra en el detalle frente al conjunto|Flexibilidad y planificación fallan también en otros cuadros. El detalle frente al conjunto es la coherencia central débil de Frith.",
      "Un niño de 6 años dice «¿quieres agua?» cuando es él quien quiere beber. ¿Qué rasgo del lenguaje muestra?|Inversión pronominal|Prosodia peculiar|Coprolalia|Es el ejemplo clásico de inversión pronominal. La coprolalia no es típica del autismo, sino de algunos casos de tics."
    ],
    inc: [
      "Sobre los criterios DSM-5-TR del autismo|Del dominio A bastan dos de los tres déficits|Del dominio B bastan dos de cuatro|No debe explicarse mejor por una discapacidad intelectual|Es la trampa PIR típica. En el dominio A hacen falta los tres déficits, y en el B bastan dos de cuatro."
    ],
    seq: [],
    cls: [
      "Dominio del DSM-5-TR|A. Comunicación social: reciprocidad socioemocional; comunicación no verbal; desarrollar y mantener relaciones|B. Patrones restringidos: estereotipias; insistencia en la invariancia; intereses intensos; reactividad sensorial"
    ] },
  { t: "Prevalencia, sexo y causas",
    tip: "Las cifras dependen del método: alrededor de 1 de cada 100 en el mundo (Zeidan et al., 2022), 1 de cada 31 en la vigilancia de EE. UU. y un 1,53 % en el estudio español EPINED. La enorme variación entre zonas indica que la cifra mide sobre todo detección. La heredabilidad va del 64 % al 91 % (Tick et al., 2016), sin «un gen del autismo», y ni las vacunas ni la crianza lo causan.",
    v: [
      "Heredabilidad=Parte de la variación explicada por genes, del 64 % al 91 % en gemelos",
      "Camuflaje=Imitar gestos, guiones o intereses aceptados para pasar desapercibida",
      "Loomes et al. (2017)=Metaanálisis que sitúa la proporción por sexos cerca de 3:1",
      "EPINED=Estudio en muestra escolar española que halló un 1,53 %",
      "Valproato=Antiepiléptico cuya exposición prenatal se asocia con más autismo",
      "Comparación entre hermanos=Diseño que controla genes y familia compartidos para descartar confusiones",
      "Madre nevera=Idea histórica sin apoyo que culpaba a madres supuestamente frías",
      "Tick et al. (2016)=Metaanálisis con gemelos que estimó la heredabilidad del autismo"
    ],
    g: [
      "En la vigilancia de EE. UU. de 2022, la prevalencia a los 8 años fue de 1 de cada ___.|31|100|65",
      "Dentro de EE. UU., la prevalencia variaba de 9,7 a ___ por 1.000 según el lugar.|53,1|32,2|91,0",
      "El informe de Shaw et al. (2025) identificaba el autismo unas ___ veces más en niños que en niñas.|3,4|4,0|1,5",
      "Una asociación que desaparece al comparar ___ se debía probablemente a factores compartidos.|hermanos|países|sexos",
      "Según Tick et al. (2016), la heredabilidad del autismo va del 64 % al ___.|91 %|74 %|100 %"
    ],
    tf: [
      "Las diferencias de 9,7 a 53,1 por 1.000 entre zonas de EE. UU. se explican sobre todo por la genética.|F|Reflejan servicios y formas de identificar. La cifra mide sobre todo detección.",
      "Si el aumento de diagnósticos incluye también un aumento real, y de qué tamaño, sigue en discusión.|V",
      "Una heredabilidad alta implica que el ambiente no cuenta y que el pronóstico está escrito.|F|Intervienen muchas variantes comunes y raras. Heredable no significa que el ambiente no cuente ni que el pronóstico esté escrito.",
      "Camuflar rasgos autistas tiene costes como cansancio, ansiedad y un diagnóstico tardío.|V"
    ],
    q: [
      "Tras el diagnóstico de su hija, unos padres preguntan «¿qué hicimos mal?». ¿Qué respuesta se basa en las pruebas?|Que no hicieron nada mal|Que influyó una crianza poco afectuosa|Que la vacuna triple vírica pudo influir|La «madre nevera» carece de apoyo, y Taylor et al. (2014) y Hviid et al. (2019) no hallaron asociación con las vacunas.",
      "Según Loomes et al. (2017), ¿por qué la proporción real se acerca más a 3:1 que al 4:1 clásico?|Muchas niñas quedan sin diagnosticar|Las niñas tienen menos heredabilidad|Los criterios se hicieron más estrictos|Una explicación propuesta es el camuflaje. Cuánto pesa en la menor detección de las niñas sigue en debate.",
      "¿Qué significa una heredabilidad del 64 % al 91 %?|Que los genes explican mucha variación|Que existe un único gen responsable|Que el ambiente no influye en nada|Intervienen muchas variantes, comunes y raras, que influyen en cómo se construyen las redes cerebrales.",
      "¿Cuál de estos factores se asocia con más probabilidad de autismo?|La edad avanzada de los padres|La vacuna triple vírica|El paracetamol en la gestación|También la prematuridad y el valproato prenatal. Las otras dos sospechas no se sostienen al controlar las confusiones."
    ],
    inc: [
      "Sobre las cifras de prevalencia|La cifra de EE. UU. refleja sobre todo genes|Dependen del método de la fuente|El estudio EPINED halló un 1,53 % en España|La variación de 9,7 a 53,1 por 1.000 dentro del país refleja servicios y detección, no genética."
    ],
    seq: [],
    cls: [] },
  { t: "Señales tempranas y cribado",
    tip: "A los 6 meses no hay diferencias, pero entre los 6 y los 12 disminuyen la mirada a la cara, la sonrisa social y la respuesta al nombre (Ozonoff et al., 2010). No señalar para mostrar hacia los 14–18 meses es una señal clave, y perder palabras o habilidades sociales a cualquier edad obliga a derivar. El M-CHAT-R/F criba entre los 16 y los 30 meses, y cribar no es diagnosticar.",
    v: [
      "Atención conjunta=Señalar algo para que el adulto lo mire y compartir el interés",
      "M-CHAT-R/F=Cuestionario de 20 preguntas para familias de niños de 16 a 30 meses",
      "Entrevista de seguimiento=Repaso con la familia de los ítems fallados con ejemplos concretos",
      "Sensibilidad=Proporción de niños autistas que el cribado detecta, 0,83 en el M-CHAT-R/F",
      "Especificidad=Proporción de niños no autistas que el cribado descarta, 0,94 en el M-CHAT-R/F",
      "SCQ=Cuestionario familiar para una edad mental de al menos 2 años",
      "CAST=Cuestionario para la familia pensado para la edad escolar",
      "CSBS-DP=Perfil de comunicación y conducta simbólica en los primeros años"
    ],
    g: [
      "En el M-CHAT-R/F, una puntuación de 0 a 2 indica riesgo ___.|bajo|medio|alto",
      "Con 8 a 20 puntos en el M-CHAT-R/F se deriva ___ a evaluación diagnóstica.|directamente|tras la entrevista|al cumplir 30 meses",
      "Tras la entrevista de seguimiento, se deriva si la puntuación sigue siendo de ___ o más.|2|3|8",
      "Según Ozonoff et al. (2010), a los ___ meses no había diferencias en los bebés que después recibieron el diagnóstico.|6|12|18",
      "Señalar un avión para que el adulto lo mire, no para que se lo den, es una muestra de atención ___.|conjunta|sostenida|selectiva"
    ],
    tf: [
      "La pérdida de palabras o de habilidades sociales solo preocupa si ocurre antes de los 2 años.|F|Es motivo de derivación a cualquier edad.",
      "Un M-CHAT-R/F negativo descarta el autismo aunque la familia y la escuela sigan preocupadas.|F|Un cribado negativo no cierra el tema. Si la preocupación sigue, se vuelve a valorar.",
      "Un niño derivado tras el cribado puede empezar atención temprana antes de tener un diagnóstico cerrado.|V",
      "Con una sensibilidad de 0,83, el M-CHAT-R/F deja sin detectar a algunos niños autistas.|V"
    ],
    q: [
      "Bruno, de 22 meses, obtiene 9 puntos en el M-CHAT-R/F. ¿Qué procede?|Derivarlo directamente a evaluación|Hacer la entrevista de seguimiento|Repetir el cuestionario a los 30 meses|De 8 a 20 puntos se deriva directamente a evaluación diagnóstica y a atención temprana. La entrevista es para 3 a 7 puntos.",
      "Una niña de 17 meses obtiene 5 puntos y, tras la entrevista de seguimiento, mantiene 3 fallos. ¿Qué se hace?|Se deriva a evaluación|Se considera riesgo bajo|Se le diagnostica autismo|Si tras la entrevista la puntuación sigue siendo de 2 o más, se deriva. Un resultado positivo no es un diagnóstico.",
      "¿Qué instrumento de detección está pensado para la edad escolar?|CAST|SCQ|M-CHAT-R/F|El SCQ exige una edad mental de al menos 2 años y el M-CHAT-R/F se usa de los 16 a los 30 meses.",
      "Según Wieckowski et al. (2023), ¿qué implica la precisión del M-CHAT-R/F?|Que algunos positivos no tendrán autismo|Que todo positivo equivale a un diagnóstico|Que no se le escapa ningún niño autista|Con sensibilidad de 0,83 y especificidad de 0,94, detecta a la mayoría, se le escapan algunos y hay falsos positivos."
    ],
    inc: [
      "Sobre las señales tempranas|El autismo puede detectarse al nacer|La pérdida de habilidades obliga a derivar|El juego simbólico escaso es una señal de alerta|El autismo no se ve al nacer. A los 6 meses no había diferencias, que aparecen entre los 6 y los 12 meses."
    ],
    seq: [
      "Ruta del M-CHAT-R/F|Aplicar el cuestionario entre 16 y 30 meses>Puntuar los 20 ítems>Entrevista de seguimiento si puntúa de 3 a 7>Derivar si se mantienen 2 o más fallos>Evaluación diagnóstica y atención temprana"
    ],
    cls: [] },
  { t: "Diagnóstico en equipo",
    tip: "El diagnóstico es clínico: no hay análisis ni prueba de imagen que lo confirme y ningún test basta solo. Un equipo reconstruye la historia del desarrollo (ADI-R, entrevista a cuidadores), observa de forma estandarizada (ADOS-2, desde los 12 meses) y valora inteligencia, lenguaje, conducta adaptativa, audición y salud física. Termina con un informe y una devolución a la familia y al propio niño.",
    v: [
      "ADI-R=Entrevista semiestructurada a cuidadores, con edad mental de al menos 2 años",
      "ADOS-2=Observación semiestructurada con actividades que crean ocasiones de comunicarse",
      "Módulo T=Versión para niños pequeños, desde los 12 meses hasta unos 30, sin frases",
      "Módulo 4=Versión para adolescentes y adultos con lenguaje fluido",
      "Vineland-3=Instrumento para valorar la conducta adaptativa",
      "IDEA=Instrumento de Ángel Rivière que gradúa dimensiones del espectro y orienta la intervención",
      "Devolución=Explicación a la familia del diagnóstico, las fortalezas y los apoyos",
      "Diagnóstico clínico=El que no confirma ningún análisis, imagen ni test aislado"
    ],
    g: [
      "La ADI-R es una ___ semiestructurada a los cuidadores.|entrevista|observación|escala",
      "El ADOS-2 tiene ___ módulos que se eligen por edad y nivel de lenguaje.|cinco|cuatro|seis",
      "El módulo ___ del ADOS-2 es para niños con frases, pero sin fluidez.|2|1|3",
      "Según Kamp-Becker et al. (2018), la precisión del ADOS-2 baja en los casos ___.|complejos|leves|tempranos",
      "Con discapacidad intelectual, hay autismo solo si la comunicación social está por ___ de lo esperable para el nivel general.|debajo|encima|delante"
    ],
    tf: [
      "Una puntuación del ADOS-2 por encima del punto de corte confirma el diagnóstico.|F|Ni una puntuación por encima lo confirma ni una por debajo lo descarta. El diagnóstico lo hace un equipo.",
      "El ADOS-2 puede aplicarse desde los 12 meses con el módulo para niños pequeños.|V",
      "En la ansiedad social la persona no entiende las claves sociales, igual que en el autismo.|F|En la ansiedad social las claves sociales se entienden, pero se teme la evaluación.",
      "Un niño con pérdida auditiva suele intentar comunicarse con gestos y mirada.|V"
    ],
    q: [
      "Iker, de 9 años, tiene un diagnóstico de TDAH. La historia muestra intereses exclusivos por los planos del metro, angustia ante cambios de ruta y juego solitario desde pequeño, y el ADOS-2 y la ADI-R apoyan el autismo. ¿Qué concluye el equipo?|Que tiene ambos diagnósticos|Que el TDAH excluye el autismo|Que el autismo sustituye al TDAH|Desde el DSM-5 pueden diagnosticarse juntos. El TDAH puede imitar la desconexión social, pero también coexistir con el autismo.",
      "Un niño de 4 años habla con frases, pero sin fluidez. ¿Qué módulo del ADOS-2 corresponde?|Módulo 2|Módulo 1|Módulo T|El módulo 1 es para quien no tiene lenguaje de frases y el T, para niños pequeños de 12 a unos 30 meses sin frases.",
      "¿Qué distingue al ADOS-2 de la ADI-R?|Observa al niño en actividades|Recoge la historia de los cuidadores|Exige edad mental de 2 años|La ADI-R es una entrevista a cuidadores que exige edad mental de al menos 2 años. Confundirlas es una trampa PIR.",
      "Un niño con dificultades de lenguaje busca comunicarse con gestos y mirada. ¿Qué explicación encaja mejor?|Un trastorno del lenguaje|Trastorno de la comunicación social|Ansiedad social|El deseo de comunicarse con gestos y mirada orienta a un trastorno del lenguaje o a una pérdida auditiva, no al autismo."
    ],
    inc: [
      "Sobre la valoración del funcionamiento|Incluye un análisis de sangre que confirma el autismo|Incluye la audición y la salud física|Puede incluir estudios genéticos o neuropediátricos|No hay análisis de sangre ni prueba de imagen que confirme el autismo. Los estudios genéticos se piden según el caso."
    ],
    seq: [
      "Pasos del diagnóstico en equipo|Historia del desarrollo con la ADI-R>Observación estandarizada con el ADOS-2>Valoración del funcionamiento>Informe y devolución a la familia"
    ],
    cls: [] }
] },
{ n: 14, t: "Apoyos en el autismo", cap: 7, pir: "alta", mods: [
  { t: "Conductual, evolutivo y naturalista",
    tip: "El objetivo es mejorar la comunicación, la autonomía y el bienestar, no que el niño «parezca normal». ABA es un conjunto de principios del aprendizaje, no un programa. Los ensayos discretos enseñan habilidades concretas que no siempre se generalizan, y el estudio de Lovaas (1987) no fue aleatorizado. Las NDBI (Schreibman et al., 2015), como el modelo Denver, JASPER, PRT o ImPACT, intervienen en rutinas y juegos siguiendo al niño.",
    v: [
      "ABA=Principios del aprendizaje aplicados, no un programa concreto",
      "Ensayos discretos=Instrucción breve, respuesta y consecuencia inmediata",
      "EIBI=Intervención conductual temprana intensiva popularizada por Lovaas (1987)",
      "PRT=Programa de Koegel que trabaja motivación e iniciativa en situaciones naturales",
      "NDBI=Grupo de Schreibman et al. (2015) que une aprendizaje y desarrollo en rutinas",
      "JASPER=NDBI centrada en atención conjunta, juego simbólico y regulación",
      "ESDM=Modelo Denver de inicio temprano, una NDBI",
      "Neurodiversidad=Perspectiva que inspira el objetivo de bienestar en vez de normalizar"
    ],
    g: [
      "El estudio de Lovaas (1987) tenía 19 niños en el grupo intensivo y la asignación no fue ___.|aleatoria|voluntaria|ciega",
      "En el PRT, si el niño dice «pelota», el refuerzo es ___.|la pelota|un elogio|una ficha",
      "En el primer ensayo del modelo Denver, el grupo tratado ganó ___ puntos de desarrollo a los dos años.|17,6|7,0|28,0",
      "La réplica multicéntrica del modelo Denver (Rogers et al., 2019) solo confirmó en parte la mejora del ___.|lenguaje|cociente intelectual|juego simbólico",
      "Hume et al. (2021) admiten diseños de caso único y recogen ___ prácticas con evidencia.|28|13|49"
    ],
    tf: [
      "ABA es un programa concreto con un manual único de aplicación.|F|Es un conjunto de principios del aprendizaje, presentes en casi todos los programas conductuales.",
      "Lo aprendido en ensayos discretos en la mesa no siempre se generaliza a casa o al parque.|V",
      "Project AIM (Sandbank et al., 2023) solo incluyó diseños de grupo.|V",
      "Hume et al. (2021) y Project AIM se contradicen porque uno de los dos analizó mal los datos.|F|Responden a preguntas distintas. El caso único mira una conducta concreta y los ensayos de grupo, el desarrollo general."
    ],
    q: [
      "Una terapeuta deja el vaso a la vista pero fuera del alcance de Dani, espera, le ayuda señalándolo y retira esa ayuda en los intentos siguientes. ¿Qué está aplicando?|Principios del ABA|El sistema PECS|Enseñanza TEACCH|Ordenar el entorno, ayudar y retirar la ayuda y reforzar la petición son piezas de casi todos los programas conductuales.",
      "¿Cuál de estos programas es una NDBI?|JASPER|EIBI de Lovaas|TEACCH|JASPER trabaja atención conjunta, juego simbólico y regulación en rutinas. La EIBI es conductual y TEACCH, enseñanza estructurada.",
      "¿Qué encontró Project AIM al exigir solo diseños de grupo?|Apoyo a las NDBI en comunicación social|Efectos grandes de la EIBI en el desarrollo|Ninguna intervención con efecto alguno|Halló también apoyo a las conductuales y evolutivas en algunos resultados, con mucho riesgo de sesgo.",
      "¿Por qué importa la réplica de Rogers et al. (2019) del modelo Denver?|Solo confirmó en parte la mejora|Duplicó el efecto del primer ensayo|Mostró que el modelo era perjudicial|El primer ensayo (Dawson et al., 2010) dio 17,6 frente a 7,0 puntos, pero la réplica solo confirmó en parte el lenguaje."
    ],
    inc: [
      "Sobre el estudio de Lovaas (1987)|Asignó a los niños al azar|Aplicó muchas horas semanales durante años|Sus resultados no se han reproducido con igual magnitud|La asignación no fue aleatoria. Es una trampa PIR típica, y limita las conclusiones."
    ],
    seq: [],
    cls: [
      "Enfoque de intervención|Conductual: ensayos discretos; EIBI de Lovaas|Naturalista evolutivo (NDBI): modelo Denver; JASPER; PRT|Mediado por padres: PACT; Hanen"
    ] },
  { t: "Familias, iguales y habilidades sociales",
    tip: "Los programas mediados por padres enseñan a crear ocasiones de comunicación en el baño, la comida o el juego, sin culpar a la familia. El PACT mantiene menor gravedad años después (Pickles et al., 2016) y en Hanen los padres son los agentes de la intervención. En edad escolar entran los iguales y los grupos de habilidades sociales, que mejoran más el saber qué hacer que el hacerlo.",
    v: [
      "PACT=Programa con vídeos del juego familiar que ajusta a los padres a la atención del niño",
      "Hanen=Programa en que los padres son agentes de la intervención en la vida diaria",
      "ImPACT=Formación a padres que combina técnicas evolutivas y conductuales",
      "Mediación por iguales=Enseñar a compañeros a iniciar juegos y responder al niño autista",
      "PEERS=Programa para adolescentes, con sus padres, para hacer y mantener amistades",
      "Historias sociales=Relatos breves que describen una situación social y lo que suele ocurrir",
      "Gates et al. (2017)=Metaanálisis de grupos de habilidades sociales con g de 0,51",
      "Respiro=Apoyo que alivia por un tiempo a la familia de los cuidados"
    ],
    g: [
      "En el seguimiento del PACT, el tamaño del efecto en la gravedad de los síntomas fue de ___.|0,55|0,51|0,80",
      "El metaanálisis de Gates et al. (2017) halló un efecto global ___.|moderado|grande|nulo",
      "En el ensayo de Wright et al. (2025), las historias sociales no mejoraron la escala social ___.|principal|parental|docente",
      "El programa PEERS recibió apoyo en un ensayo ___ (Yoo et al., 2014).|coreano|británico|español",
      "La guía NICE ___ considera la intervención mediada por iguales en edad escolar.|CG170|CG155|CG120"
    ],
    tf: [
      "Los programas mediados por padres pretenden convertirlos en terapeutas a tiempo completo.|F|Ofrecen estrategias para una interacción que ya existe, sin convertirlos en terapeutas ni responsabilizarlos del autismo.",
      "En Gates et al. (2017), los informes de los docentes confirmaban la mejora de los grupos de habilidades sociales.|F|Los informes de los docentes no cambiaban, y mejoraba más saber qué hacer que hacerlo en situaciones reales.",
      "La intervención mediada por iguales encaja con la idea de doble empatía.|V",
      "En el ensayo de Wright et al. (2025), las historias sociales sí mejoraron el objetivo personal fijado para cada niño.|V"
    ],
    q: [
      "Los padres de Mateo, de 3 años, aprenden en grupo a ponerse a su altura y a comentar lo que él mira en vez de hacerle preguntas. ¿Qué apoyo reciben?|Un programa mediado por padres|Un grupo de habilidades sociales|Una intervención por iguales|Se forma a los padres para crear ocasiones de comunicación en una interacción que ya existe, sin culparlos.",
      "Sara, de 15 años, sabe en el grupo cómo unirse a una conversación, pero no lo consigue en el recreo. ¿Qué limitación de los grupos de habilidades sociales refleja?|La poca generalización|La falta de efecto global|El efecto nulo en la gravedad|Gates et al. hallaron g de 0,51, pero mejoraba más el saber que el hacer. Ayudan la práctica en el instituto y compañeros informados.",
      "¿Qué programa es el mejor estudiado a largo plazo?|PACT|Hanen|PEERS|En el seguimiento, el grupo tratado tenía menor gravedad, con un tamaño del efecto de 0,55 (Pickles et al., 2016).",
      "¿Qué rasgo del programa Hanen se preguntó en la convocatoria PIR de enero de 2026?|Los padres son los agentes|Lo aplica un terapeuta en el centro|Lo aplican los compañeros de clase|Los padres aprenden a esperar, seguir la iniciativa del niño y ajustar su lenguaje en la vida diaria."
    ],
    inc: [
      "Sobre el apoyo a las familias|Los programas parentales parten de culpar a los padres|Las familias necesitan respiro y atención a su estrés|La familia pasa con el niño más horas que un profesional|No los responsabilizan del autismo. Ofrecen estrategias para una interacción que ya existe."
    ],
    seq: [],
    cls: [
      "Apoyo según la etapa|Niños pequeños y sus padres: PACT; Hanen|Edad escolar y adolescencia: grupos de habilidades sociales; historias sociales; PEERS"
    ] },
  { t: "Comunicación aumentativa y enseñanza estructurada",
    tip: "Los SAAC complementan (aumentativos) o sustituyen (alternativos) el habla, sin ayuda, como los signos, o con ayuda, como pictogramas o tabletas con voz. El PECS avanza en seis fases y mejora más la comunicación que el habla (Flippin et al., 2010). TEACCH, de Schopler, no es un SAAC: es enseñanza estructurada del espacio, el tiempo y las tareas, con efectos pequeños. Los pictogramas no frenan el habla.",
    v: [
      "SAAC=Sistemas que complementan o sustituyen el habla con signos, pictogramas o aparatos",
      "Aumentativo=Que complementa el habla",
      "Alternativo=Que sustituye al habla cuando no aparece",
      "PECS=Comunicación por intercambio de imágenes en seis fases",
      "Habla signada=Método de Schaeffer en que el adulto produce a la vez signo y palabra",
      "TEACCH=Enfoque de Schopler que organiza espacio, tiempo y tareas con claves visuales",
      "Agenda visual=Fotos o imágenes que indican qué viene ahora y después",
      "Sistema de trabajo=Indica cuánto hay que hacer y cuándo se termina"
    ],
    g: [
      "En la fase ___ del PECS, el niño construye frases con una tira: «quiero» más el objeto.|4|3|5",
      "Un tablero de pictogramas es un SAAC ___.|con ayuda|sin ayuda|gestual",
      "El metaanálisis de Virués-Ortega et al. (2013) halló efectos ___ de TEACCH.|pequeños|grandes|nulos",
      "Según Flippin et al. (2010), el PECS mejora sobre todo la ___.|comunicación|habla|imitación",
      "La ___ visual de la tarea indica cómo se hace, por ejemplo con una plantilla.|estructura|agenda|secuencia"
    ],
    tf: [
      "TEACCH es un sistema alternativo de comunicación basado en pictogramas.|F|Es enseñanza estructurada que organiza espacio, tiempo y tareas. Clasificarlo como SAAC es la trampa PIR típica.",
      "En la sexta fase del PECS, el niño comenta lo que ve u oye, no solo pide.|V",
      "En la revisión de Millar et al. (2006), una parte de los casos perdió habla al usar comunicación aumentativa.|F|Ninguno de los 27 casos con datos analizables perdió habla y el 89 % la mejoró.",
      "Las agendas visuales pueden ser útiles también en el aula ordinaria.|V"
    ],
    q: [
      "Vera, de 4 años, no habla y se golpea cuando no la entienden. Su familia teme que los pictogramas le resten palabras. ¿Qué indican las pruebas?|No frenan el habla y reducen la frustración|Frenan el habla, aunque mejoren la conducta|Solo sirven cuando el habla ya ha aparecido|Los SAAC dan una forma de comunicarse mientras aparece el habla. En Millar et al. (2006), nadie perdió habla.",
      "¿Cómo produce el adulto el signo y la palabra en el habla signada de Schaeffer?|A la vez|Primero el signo|Solo el signo|Lo signado y lo hablado van juntos desde el principio, y el niño aprende primero a signar para pedir.",
      "Un alumno tiene tres bandejas a la izquierda y deja las acabadas a la derecha. ¿Qué componente de TEACCH es?|Sistema de trabajo|Agenda visual|Organización física|Responde a cuánto hay que hacer y cuándo se termina. La agenda dice qué viene después y la organización física, dónde se hace.",
      "¿Qué se enseña en la segunda fase del PECS?|Ir a buscar al adulto y el cuaderno|Discriminar entre varias imágenes|Responder a «¿qué quieres?»|La fase 2 aumenta distancia y persistencia. Discriminar imágenes es la fase 3 y responder a la pregunta, la 5."
    ],
    inc: [
      "Sobre el PECS|Garantiza que aparezcan palabras|Avanza en seis fases|Empieza con ayuda física en el intercambio|Enseña a comunicarse, que es el objetivo, pero la mejora del habla es escasa (Flippin et al., 2010)."
    ],
    seq: [
      "Fases del PECS|Intercambiar una imagen por el objeto>Aumentar distancia y persistencia>Discriminar entre imágenes>Construir frases con «quiero»>Responder a «¿qué quieres?»>Comentar lo que se ve o se oye"
    ],
    cls: [
      "Tipo de apoyo|SAAC: PECS; habla signada; tablero de pictogramas|Enseñanza estructurada: TEACCH; agenda visual; sistema de trabajo"
    ] },
  { t: "Pseudoterapias y derechos",
    tip: "La guía NICE CG170 desaconseja fármacos para los síntomas nucleares, dietas sin gluten ni caseína, neurofeedback, integración auditiva, quelación, cámara hiperbárica y secretina. El MMS es dióxido de cloro y puede causar lesiones graves. Risperidona y aripiprazol se reservan para la irritabilidad grave. La comunicación facilitada no funciona, y la Convención de la ONU (2006) reconoce educación inclusiva, ajustes razonables y participación.",
    v: [
      "Comunicación facilitada=Técnica en que los mensajes los produce quien sostiene la mano",
      "MMS=Producto de dióxido de cloro que equivale a dar lejía al niño",
      "Leucovorina=Aprobada por la FDA en marzo de 2026 para la deficiencia de folato por FOLR1",
      "TIME-A=Ensayo con 364 niños en que la musicoterapia no mejoró los síntomas",
      "Ajustes razonables=Adaptaciones que reconoce la Convención de la ONU de 2006",
      "Irritabilidad grave=Indicación a la que se limitan risperidona y aripiprazol en el autismo",
      "Bottema-Beutel et al. (2021)=Vieron que los ensayos apenas registran efectos adversos",
      "Quelación=Procedimiento que NICE CG170 desaconseja como tratamiento del autismo"
    ],
    g: [
      "La revisión de Schlosser et al. (2014) concluyó que en la comunicación facilitada los mensajes los produce ___.|quien facilita|la persona autista|el propio teclado",
      "NICE CG170 desaconseja el neurofeedback y la integración auditiva para el ___.|lenguaje|sueño|movimiento",
      "Risperidona y aripiprazol se usan solo para la ___ grave.|irritabilidad|ansiedad|inatención",
      "La Convención de la ONU sobre los derechos de las personas con discapacidad es de ___.|2006|2013|1994",
      "La revisión Cochrane de Geretsegger et al. (2022) sugiere que la musicoterapia quizá mejore la valoración ___.|global|motora|escolar"
    ],
    tf: [
      "A diciembre de 2026, la leucovorina está aprobada por la FDA como tratamiento del autismo.|F|Se aprobó en marzo de 2026 para la deficiencia cerebral de folato por alteraciones de FOLR1, no para el autismo.",
      "Las dietas sin gluten ni caseína figuran entre lo que NICE CG170 desaconseja para los síntomas nucleares.|V",
      "Respetar las estereotipias que no hacen daño, como balancearse para calmarse, forma parte del enfoque de derechos.|V",
      "Las terapias con pruebas registran de forma sistemática sus efectos adversos en los ensayos.|F|Bottema-Beutel et al. (2021) vieron que los ensayos de intervención temprana apenas los registran."
    ],
    q: [
      "Una familia cuenta que le han ofrecido MMS para «curar» el autismo de su hijo. ¿Qué debe hacer el profesional?|Informar con claridad y proteger al menor|Respetar su decisión sin dar una opinión|Probarlo a la vez que los demás apoyos|El MMS es dióxido de cloro y puede causar lesiones graves. Si hay riesgo para el menor, hay que actuar para protegerlo.",
      "¿Qué pregunta ayuda a reconocer una pseudoterapia?|¿Se apoya en testimonios en vez de ensayos?|¿La aplica un profesional con titulación?|¿Se usa desde hace más de diez años?|También ayudan otras: ¿promete curar?, ¿sirve para todo?, ¿pide abandonar otros apoyos?, ¿es muy cara?",
      "¿Qué concluyó el ensayo TIME-A sobre la musicoterapia?|No tuvo efecto en los síntomas|Mejoró mucho la comunicación social|Fue perjudicial para los niños|Con 364 niños, no halló efecto (Bieleninik et al., 2017). Puede ser una actividad valiosa, no un tratamiento del núcleo.",
      "Un adolescente autista con agresiones intensas recibe risperidona. ¿Qué es correcto?|Trata la irritabilidad grave|Trata los síntomas nucleares|Mejora la comunicación social|Los fármacos no tratan el núcleo del autismo. Risperidona y aripiprazol se reservan para la irritabilidad grave."
    ],
    inc: [
      "Sobre lo que hace la guía NICE CG170|Desaconseja la mediación por iguales|Desaconseja la cámara hiperbárica|Desaconseja las dietas sin caseína|NICE CG170 considera la intervención mediada por iguales en edad escolar. Sí desaconseja la cámara hiperbárica y esas dietas."
    ],
    seq: [],
    cls: [] }
] },
{ n: 15, t: "Infancias adversas", cap: 8, pir: "alta", mods: [
  { t: "Qué cuenta como adversidad",
    tip: "El estudio ACE (Felitti et al., 1998) empezó con 7 categorías, y hoy se usan 10 en tres bloques: abuso, negligencia y disfunción del hogar. La puntuación ACE suma categorías sin edad, duración ni gravedad y deja fuera la pobreza, el acoso o la discriminación. McLaughlin et al. distinguen amenaza y privación. Los recuerdos adultos y los registros prospectivos apenas coinciden (κ de 0,19).",
    v: [
      "Adversidad infantil=Experiencias que amenazan la seguridad del niño o le privan de lo que necesita",
      "Estudio ACE=Trabajo de Felitti et al. (1998) sobre lo vivido antes de los 18 años",
      "Puntuación ACE=Número de categorías marcadas, de 0 a 10",
      "Disfunción del hogar=Bloque con violencia contra la madre, consumo, enfermedad mental y otras",
      "Amenaza=Daño o riesgo de daño a la integridad, como el abuso o presenciar violencia",
      "Privación=Falta de los estímulos y cuidados que el desarrollo espera",
      "Medida prospectiva=Registro tomado durante la infancia, como los de protección",
      "Madigan et al. (2023)=Metaanálisis de 206 estudios que confirma lo frecuente de la adversidad"
    ],
    g: [
      "La primera publicación del estudio ACE usó ___ categorías.|7|10|5",
      "En el estudio ACE, la negligencia puede ser física o ___.|emocional|sexual|económica",
      "En el estudio ACE original, más de la mitad refería al menos una experiencia y una cuarta parte, ___ o más.|dos|tres|cuatro",
      "La crianza en instituciones con poco personal es un ejemplo de ___.|privación|amenaza|disfunción",
      "En Baldwin et al. (2019), el acuerdo entre recuerdos adultos y medidas prospectivas fue pobre, con un κ de ___.|0,19|0,58|0,94"
    ],
    tf: [
      "La puntuación ACE pondera cada experiencia según su duración y gravedad.|F|Suma lo mismo un divorcio sin conflicto que años de abuso sexual, sin recoger edad, duración ni gravedad.",
      "La pobreza y el acoso escolar no figuran entre las 10 categorías ACE habituales.|V",
      "El acuerdo pobre hallado por Baldwin et al. (2019) indica que los recuerdos adultos son falsos.|F|Indica que ambas vías señalan en buena parte a personas distintas. Ninguna fuente es un registro completo.",
      "Presenciar violencia se incluye en la dimensión de amenaza de McLaughlin et al.|V"
    ],
    q: [
      "Lara, de 8 años, vive con su madre. Sus padres se separaron, su padre está en prisión y la familia ha cambiado de piso tres veces por no poder pagar el alquiler. ¿Qué puntuación ACE obtiene?|2|3|4|Cuentan la separación y el encarcelamiento. La pobreza y la inestabilidad de la vivienda, que quizá pesan más, no son categorías ACE.",
      "¿En qué bloque ACE se incluye el encarcelamiento de un familiar?|Disfunción del hogar|Negligencia emocional|Abuso emocional|La disfunción del hogar incluye violencia contra la madre, consumo, enfermedad mental, separación y encarcelamiento.",
      "¿Qué ordena el modelo de McLaughlin et al. (2019, 2020) en lugar de contar categorías?|El tipo de experiencia|La edad de inicio|El número de fuentes|Pregunta qué tipo de experiencia es, amenaza o privación, en vez de sumar categorías.",
      "Un estudio mide el maltrato solo con registros de protección. ¿Qué limitación tiene?|Solo recoge lo que alguien detectó|Depende del ánimo actual del adulto|Sobrestima siempre el maltrato|Los registros recogen lo detectado y los recuerdos dependen de la memoria y del ánimo actual."
    ],
    inc: [
      "Sobre la puntuación ACE|Recoge la duración de cada experiencia|Suma el número de categorías, de 0 a 10|Su sencillez es a la vez su debilidad|No recoge edad, duración ni gravedad. Un divorcio sin conflicto suma lo mismo que años de abuso."
    ],
    seq: [],
    cls: [
      "Dimensión de adversidad|Amenaza: abuso físico; abuso sexual; presenciar violencia|Privación: negligencia; institución con poco personal"
    ] },
  { t: "Estrés, cerebro y cuerpo",
    tip: "El estrés puede ser positivo, tolerable o tóxico, y el tóxico es una activación frecuente o prolongada sin un adulto que la amortigüe. En el eje HHA, el hipotálamo libera CRH, la hipófisis ACTH y la corteza suprarrenal cortisol, que frena a los dos primeros por retroalimentación negativa. El maltrato puede asociarse con cortisol alto o bajo, así que el cortisol no es un marcador diagnóstico.",
    v: [
      "Estrés tolerable=Activación intensa ante un hecho grave, amortiguada por adultos que acompañan",
      "Estrés tóxico=Activación frecuente o prolongada sin un adulto que la amortigüe",
      "CRH=Hormona liberadora de corticotropina, segregada por el hipotálamo",
      "ACTH=Corticotropina que segrega la hipófisis",
      "Retroalimentación negativa=Freno del cortisol sobre hipotálamo e hipófisis que apaga la respuesta",
      "Hipocortisolismo=Cortisol bajo o curva diaria aplanada",
      "Redes de control=Circuitos frontales y parietales de la atención y las funciones ejecutivas",
      "Trastorno de apego reactivo=Niño inhibido que apenas busca consuelo tras un cuidado insuficiente extremo"
    ],
    g: [
      "La corteza suprarrenal responde a la ACTH liberando ___.|cortisol|CRH|adrenalina",
      "La amenaza se asocia de forma más regular con menor volumen de la amígdala y del ___.|hipocampo|tálamo|cerebelo",
      "La privación se relaciona más con cambios en las redes de control frontales y ___.|parietales|occipitales|temporales",
      "Una actuación en el colegio suele provocar un estrés ___.|positivo|tolerable|tóxico",
      "La revisión de McLaughlin et al. (2019) sobre cerebro y adversidad reunió ___ estudios.|109|206|49"
    ],
    tf: [
      "Una muestra de saliva con cortisol alto permite confirmar que un niño ha sufrido maltrato.|F|La adversidad se asocia con cortisol alto o bajo. El cortisol no es un marcador diagnóstico.",
      "El estrés tóxico es un diagnóstico del DSM-5-TR.|F|No es un diagnóstico, sino una forma de describir por qué la adversidad mantenida podría dañar la salud.",
      "El trastorno de apego reactivo es raro incluso en la negligencia grave.|V",
      "Según Oh et al. (2018), la adversidad se asocia ya en la infancia con más asma e infecciones.|V"
    ],
    q: [
      "Elsa, de 6 años, criada en una institución con poco personal, se acerca sin reparos a adultos extraños y se iría con ellos. ¿Qué diagnóstico se valora?|Trastorno de relación social desinhibida|Un trastorno de apego reactivo|Un trastorno de ansiedad por separación|Ambos trastornos exigen cuidado insuficiente extremo. El apego reactivo es el del niño inhibido que apenas busca consuelo.",
      "¿Qué requisito exige el trastorno de apego reactivo pero no el de relación social desinhibida?|Inicio antes de los 5 años|Desarrollo de al menos 9 meses|Cuidado insuficiente extremo|Los dos exigen cuidado insuficiente extremo y un desarrollo de al menos 9 meses. Solo el apego reactivo pide inicio antes de los 5.",
      "Un niño de 9 años no se concentra, pega en el patio y falta a clase por dolores sin causa médica. ¿Qué debe incluir siempre su historia clínica?|Preguntas sobre experiencias difíciles|Una determinación de cortisol en saliva|Una prueba de imagen cerebral completa|La adversidad rara vez llega con su nombre. Puede parecer un TDAH o un problema de conducta, y a veces coexiste con ellos.",
      "¿Qué ocurre en la retroalimentación negativa del eje HHA?|El cortisol apaga la respuesta|La ACTH estimula al hipotálamo|La CRH frena la corteza suprarrenal|El cortisol frena al hipotálamo y a la hipófisis, de modo que el sistema se enciende y se apaga."
    ],
    inc: [
      "Sobre la adversidad y el cerebro|Produce lesiones visibles en cada niño|Amenaza y privación siguen patrones distintos|Son diferencias de grupo|No son lesiones visibles en un niño concreto ni un «cerebro dañado para siempre», sino diferencias de grupo."
    ],
    seq: [
      "Eje hipotálamo-hipófiso-adrenal|El hipotálamo libera CRH>La hipófisis segrega ACTH>La corteza suprarrenal libera cortisol>El cortisol frena al hipotálamo y a la hipófisis"
    ],
    cls: [
      "Tipo de respuesta de estrés|Positiva: reto breve; actuación en el colegio|Tolerable: hecho grave; hospitalización con adultos que acompañan|Tóxica: activación prolongada sin amortiguar; adulto como fuente de amenaza"
    ] },
  { t: "Riesgo no es destino",
    tip: "Hughes et al. (2017) hallaron asociaciones muy variables entre cuatro o más experiencias adversas y la salud, débiles para la obesidad y muy fuertes para el consumo problemático de drogas. Con diseños cuasiexperimentales, el efecto del maltrato baja de 0,56 a 0,31, pero no desaparece (Baldwin et al., 2023). A nivel individual, la puntuación ACE apenas clasifica (AUC de 0,58 a 0,60).",
    v: [
      "AUC=Área bajo la curva, con 0,50 para el azar y 1 para una clasificación perfecta",
      "Correlación gen-ambiente=Genes compartidos que influyen en el hogar y en el riesgo de los hijos",
      "Multifinalidad=Un mismo factor que lleva a resultados muy distintos",
      "Experiencias infantiles positivas=Sentirse escuchado o contar con adultos que se interesan por uno",
      "Proyecto de Bucarest=Ensayo aleatorizado de acogida frente a institución (Nelson et al., 2007)",
      "Diseño cuasiexperimental=Estudio que controla factores de confusión, como comparar hermanos",
      "Anda et al. (2020)=Autores del ACE que advierten contra clasificar a individuos con él",
      "Hailes et al. (2019)=Mostraron que ningún problema tras el abuso sexual es inevitable"
    ],
    g: [
      "En Baldwin et al. (2023), el efecto del maltrato sobre la salud mental bajó de 0,56 a ___.|0,31|0,19|0,05",
      "Un AUC de ___ equivale a lanzar una moneda.|0,50|0,60|1,00",
      "En el proyecto de Bucarest, el beneficio fue mayor si los niños salían de la institución antes de los ___ años.|2|4|6",
      "Las experiencias infantiles positivas se asociaron con mejor salud mental adulta en ___ de adversidad.|todos los niveles|los niveles bajos|los niveles altos",
      "La asociación de cuatro o más experiencias adversas fue ___ para el consumo problemático de drogas.|muy fuerte|muy débil|moderada"
    ],
    tf: [
      "Al controlar los factores de confusión, el efecto del maltrato sobre la salud mental desaparece.|F|Se reduce de 0,56 a 0,31, pero no desaparece. Hay un efecto causal pequeño o moderado.",
      "Una persona con una puntuación ACE alta enfermará con mucha probabilidad.|F|El riesgo es de grupo. A nivel individual la puntuación clasifica mal, y muchas personas con puntuación alta están bien.",
      "El proyecto de Bucarest permite hablar de causa porque asignó a los niños al azar.|V",
      "Que parte de la asociación se deba a la correlación gen-ambiente no hace inútil intervenir.|V"
    ],
    q: [
      "Un centro de salud propone usar la puntuación ACE para decidir qué niños recibirán seguimiento intensivo, porque los que puntúan 4 o más «acabarán mal». ¿Qué objeción es correcta?|Clasifica mal a cada persona|No se asocia con el riesgo de grupo|Solo es válida en población adulta|Con un AUC de 0,58 a 0,60 (Baldwin et al., 2021) sirve para grupos, no para predecir a una persona. Sus autores advierten contra ese uso.",
      "¿Qué indica que un AUC sea de 0,60?|Apenas supera al azar|Clasifica casi a la perfección|Explica el 60 % de la salud|Un AUC de 0,50 equivale a lanzar una moneda y uno de 1, a una clasificación perfecta.",
      "¿Qué mostraron Warrier et al. (2021)?|Que pesa la correlación gen-ambiente|Que el maltrato no tiene efecto|Que los genes no influyen en nada|Los genes que comparten progenitores e hijos influyen en el ambiente de casa y en el riesgo. El maltrato no lo explica todo.",
      "En el proyecto de Bucarest, ¿qué grupo mejoró más en desarrollo cognitivo?|Los acogidos antes de los 2 años|Los que siguieron en la institución|Los acogidos después de los 5 años|Los acogidos mejoraron, y más cuanto antes salieron, sobre todo antes de los 2 años (Nelson et al., 2007)."
    ],
    inc: [
      "Sobre riesgo y destino|El abuso sexual hace inevitables ciertos problemas|La adversidad acumulada se asocia con peor salud|Asociación no equivale a causa|Se asocia con muchos problemas posteriores, pero ninguno es inevitable (Hailes et al., 2019)."
    ],
    seq: [],
    cls: [
      "Nivel de la conclusión|Grupo: más riesgo medio con puntuación alta; asociación con peor salud|Individuo: clasificación escasa; AUC de 0,58 a 0,60; multifinalidad"
    ] },
  { t: "Detectar, comunicar y tratar",
    tip: "No hay perfil del niño maltratado ni prueba que demuestre un abuso, solo indicios inespecíficos. Si el niño cuenta algo, preguntas abiertas, nada que sugiera la respuesta y repetir lo mínimo. A diciembre de 2026, la LOPIVI (Ley Orgánica 8/2021, artículo 15) obliga a comunicar de inmediato los indicios de violencia, sin exigir certeza. Con la seguridad garantizada, la TF-CBT es el tratamiento con más apoyo.",
    v: [
      "LOPIVI=Ley Orgánica 8/2021 que, a diciembre de 2026, obliga a comunicar indicios de violencia",
      "TF-CBT=TCC centrada en el trauma, de Cohen, Mannarino y Deblinger",
      "PRACTICE=Sigla de los componentes de la TCC centrada en el trauma",
      "Pregunta abierta=Invitación como «Cuéntame más», que no sugiere la respuesta",
      "Indicios=Señales inespecíficas, como lesiones sin explicación coherente",
      "Exposición en vivo=Componente I de PRACTICE ante recordatorios evitados",
      "EMDR=Tratamiento eficaz del trauma infantil, con efecto menor que la TCC individual",
      "Apoyo inespecífico=Opción que no mostró beneficio en Mavranezouli et al. (2020)"
    ],
    g: [
      "La LOPIVI regula el deber de comunicar en su artículo ___.|15|8|24",
      "En PRACTICE, la T corresponde a la narración y ___ del trauma.|procesamiento|exposición|prevención",
      "La TF-CBT trabaja con el niño y con el progenitor o cuidador que no ha ejercido la ___.|violencia|tutela|custodia",
      "En los más pequeños, el juego sirve para ___ las técnicas, no para sustituirlas.|adaptar|evaluar|reforzar",
      "En Deblinger et al. (2006), la mejoría se mantenía al ___ de terminar.|año|mes|trimestre"
    ],
    tf: [
      "Según la LOPIVI, a diciembre de 2026, para comunicar una sospecha de violencia hace falta tener certeza.|F|Basta con indicios razonables. La valoración corresponde a los servicios de protección o a la justicia.",
      "Preguntar «¿Te tocó tu tío?» es adecuado si el niño ya ha empezado a contar algo.|F|Sugiere la respuesta, y los pequeños son sensibles a la sugestión. Se usan preguntas abiertas.",
      "La primera condición del tratamiento del trauma es la seguridad del niño.|V",
      "La exploración forense corresponde a profesionales especializados, no al clínico que detecta.|V"
    ],
    q: [
      "Omar, de 10 años, presenció durante dos años la violencia de su padre contra su madre y ahora tiene pesadillas y evita la calle donde vivían. Ya están a salvo. ¿Qué tratamiento tiene más apoyo?|TCC centrada en el trauma|EMDR como primera opción|Terapia de apoyo inespecífica|En Mavranezouli et al. (2020), la TCC individual centrada en el trauma fue la mejor. El EMDR funciona con un efecto menor.",
      "Una maestra promete a un niño que guardará su secreto para que se lo cuente todo. ¿Qué error comete?|Prometer un secreto que no podrá guardar|Usar preguntas demasiado abiertas con él|Anotar sus palabras exactas|No se promete un secreto que no se podrá guardar. Las preguntas abiertas y anotar sus palabras son lo adecuado.",
      "¿A qué componente de PRACTICE corresponde la E?|Mejorar la seguridad futura|Expresión y regulación afectiva|Exposición en vivo a recordatorios|La expresión y regulación afectiva es la A y la exposición en vivo, la I.",
      "Según la LOPIVI, ¿a quién corresponde valorar los indicios comunicados?|Protección o justicia|El clínico que detecta|El colegio del menor|La comunicación no exige certeza. El clínico detecta, protege y comunica, y la valoración corresponde a protección o a la justicia."
    ],
    inc: [
      "Sobre la detección del maltrato|Hay pruebas psicológicas que demuestran un abuso|Ningún indicio es específico|Se pregunta por la vida del niño sin interrogar|No existe un perfil del niño maltratado ni una prueba psicológica que demuestre un abuso."
    ],
    seq: [],
    cls: [
      "Ante un niño que empieza a contar|Adecuado: «Cuéntame más»; «¿Qué pasó después?»; anotar sus palabras exactas|Inadecuado: «¿Te tocó tu tío?»; prometer guardar el secreto; repetir entrevistas"
    ] }
] },
{ n: 16, t: "Psicosis de inicio temprano", cap: 8, pir: "media", mods: [
  { t: "Inicio temprano y muy temprano",
    tip: "La esquizofrenia de inicio temprano (EOS) empieza antes de los 18 años y la de inicio muy temprano (VEOS), antes de los 13. Los criterios son los mismos que en los adultos, pero en el niño puede no haber caída, sino que no alcance el nivel esperable. Suele empezar de forma insidiosa, con retrasos premórbidos, alucinaciones auditivas y delirios poco elaborados, y su curso es peor.",
    v: [
      "EOS=Esquizofrenia que comienza antes de los 18 años",
      "VEOS=Esquizofrenia que comienza antes de los 13 años",
      "Inicio insidioso=Cambio lento, de meses, más que un brote brusco",
      "Retrasos premórbidos=Dificultades sociales, motoras o del lenguaje previas al cuadro",
      "Síntomas negativos=Aplanamiento afectivo o falta de iniciativa",
      "Deleción 22q11.2=Variante rara presente en torno al 4 % de los casos de inicio infantil",
      "Solmi et al. (2022)=Metaanálisis sobre la edad de inicio de los trastornos psicóticos",
      "Cannabis de alta potencia=Su consumo diario se asocia con más casos de psicosis (Di Forti et al., 2019)"
    ],
    g: [
      "Según Solmi et al. (2022), solo el ___ de los trastornos psicóticos primarios se inicia antes de los 14 años.|3 %|12,3 %|17 %",
      "La heredabilidad de la esquizofrenia se sitúa entre el 60 % y el ___.|80 %|91 %|70 %",
      "En los menores, los delirios suelen ser ___ elaborados que en el adulto.|menos|más|igual de",
      "Según Clemmensen et al. (2012), el curso de la esquizofrenia de inicio temprano suele ser ___ que el de inicio adulto.|peor|mejor|igual",
      "Para hablar de inicio muy temprano, la esquizofrenia debe empezar antes de los ___ años.|13|14|18"
    ],
    tf: [
      "En un niño, el criterio de deterioro puede cumplirse si no alcanza el nivel esperable para su edad.|V",
      "La esquizofrenia de inicio temprano se diagnostica con criterios propios, distintos de los del adulto.|F|Los criterios son los mismos que en los adultos (McClellan et al., 2013), con la adaptación del nivel esperable.",
      "Tener un compañero inventado a los 4 años es un síntoma psicótico.|F|Es normal en niños pequeños. Importan el malestar, la convicción, la interferencia y si distingue juego y realidad.",
      "No hay apoyo para la idea de que un estilo de crianza cause la esquizofrenia.|V"
    ],
    q: [
      "Irene, de 11 años, presenta desde hace meses delirios y alucinaciones, con pérdida del funcionamiento. Si se confirma una esquizofrenia, ¿cómo se clasifica?|De inicio muy temprano|De inicio temprano, no muy temprano|De inicio en la edad adulta|Antes de los 13 años es de inicio muy temprano. El inicio temprano abarca todo lo anterior a los 18.",
      "Andrés, de 16 años, lleva meses dejando el baloncesto y encerrándose en su cuarto, y ahora oye dos voces que comentan lo que hace. ¿Qué rasgo de la presentación en menores refleja ese cambio lento previo?|Inicio insidioso|Retraso premórbido|Brote brusco|Lo habitual es un cambio lento, de meses. Los retrasos premórbidos son dificultades anteriores, sociales, motoras o del lenguaje.",
      "¿Qué factor ambiental se asocia con más casos de psicosis según Di Forti et al. (2019)?|Cannabis diario de alta potencia|Un estilo de crianza autoritario|El uso de pantallas por la noche|El consumo diario, sobre todo de cannabis de alta potencia, se asocia con más casos de psicosis. Ninguna forma de criar causa la esquizofrenia, aunque el ambiente familiar puede influir en el curso.",
      "¿Qué porcentaje de los trastornos psicóticos primarios se inicia antes de los 18 años (Solmi et al., 2022)?|12,3 %|3 %|35 %|El 3 % se inicia antes de los 14 años. Es poco frecuente en la infancia y más habitual al final de la adolescencia."
    ],
    inc: [
      "Sobre la presentación en menores|Los delirios suelen estar muy sistematizados|Son frecuentes las alucinaciones auditivas|Los síntomas negativos pueden parecer desinterés|En los menores, los delirios son menos elaborados y menos sistematizados que en el adulto."
    ],
    seq: [],
    cls: [
      "Edad de inicio de la esquizofrenia|Muy temprano (VEOS): antes de los 13 años; a los 11 años; a los 12 años|Temprano, no muy temprano: a los 14 años; a los 16 años; a los 17 años"
    ] },
  { t: "Experiencias psicóticas y alto riesgo",
    tip: "Las experiencias psicóticas aisladas son frecuentes (17 % de 9 a 12 años y 7,5 % de 13 a 18) y casi siempre pasajeras (Kelleher et al., 2012). Triplican el riesgo de cualquier trastorno mental, no solo de psicosis, y funcionan como marcador de malestar. Del alto riesgo clínico transita a psicosis un 25 % a 3 años y un 35 % a 10, así que la mayoría no transita. Oír voces no es tener esquizofrenia.",
    v: [
      "Experiencia psicótica=Percepción o creencia psicótica aislada y casi siempre pasajera",
      "Alto riesgo clínico=Síntomas atenuados o breves, o vulnerabilidad con deterioro, en quien pide ayuda",
      "Síntomas atenuados=Ideas inusuales o suspicacia con cierta duda, sin convicción plena",
      "Transición=Paso del alto riesgo clínico a un trastorno psicótico establecido",
      "Marcador de malestar=Señal general que suele acompañar a ansiedad, trauma, acoso o falta de sueño",
      "Healy et al. (2019)=Hallaron unas tres veces más riesgo de cualquier trastorno mental",
      "Salazar de Pablo (2021)=Metaanálisis sobre la transición del alto riesgo a la psicosis",
      "Etiqueta prepsicótica=Rótulo con costes de estigma, miedo y expectativas bajas"
    ],
    g: [
      "Según Kelleher et al. (2012), refería experiencias psicóticas el ___ de los niños de 9 a 12 años.|17 %|7,5 %|25 %",
      "En el alto riesgo clínico, transita a psicosis el 25 % a los 3 años y el ___ a los 10.|35 %|50 %|65 %",
      "Healy et al. (2019) hallaron una OR de ___ para cualquier trastorno mental posterior.|3,08|1,50|8,30",
      "La vulnerabilidad genética cuenta como alto riesgo si se une a un ___ reciente del funcionamiento.|deterioro|estancamiento|repunte",
      "Las experiencias psicóticas en los menores suelen ser ___ y desaparecer sin tratamiento.|pasajeras|crónicas|progresivas"
    ],
    tf: [
      "La mayoría de las personas en alto riesgo clínico acaba desarrollando una psicosis.|F|El 25 % transita a los 3 años y el 35 % a los 10. La mayoría no transita, aunque muchas siguen necesitando ayuda.",
      "Las experiencias psicóticas en la infancia se asocian solo con un mayor riesgo de psicosis.|F|Healy et al. (2019) hallaron unas tres veces más riesgo de cualquier trastorno mental, no solo de psicosis.",
      "Los porcentajes de Kelleher et al. y de Salazar de Pablo et al. proceden de muestras distintas y no pueden encadenarse.|V",
      "Los síntomas psicóticos breves que remiten solos pueden definir un alto riesgo clínico.|V"
    ],
    q: [
      "Nora, de 11 años, oye a veces al acostarse una voz que dice su nombre. Sabe que «no es real», duerme mal desde que sufre acoso y no hay deterioro. ¿Qué es lo indicado?|Tratar insomnio y acoso y hacer seguimiento|Iniciar un antipsicótico de forma preventiva|Derivar a un servicio de primer episodio|Es una experiencia psicótica aislada. Se trata lo presente, se vigila y se explica que es frecuente y no equivale a esquizofrenia.",
      "Un adolescente que pide ayuda tiene suspicacia e ideas inusuales, pero duda de ellas. ¿Cómo se clasifica?|Alto riesgo por síntomas atenuados|Esquizofrenia de inicio temprano|Experiencia psicótica aislada|Sin la convicción plena de un delirio y en alguien que busca ayuda, son síntomas atenuados de alto riesgo clínico.",
      "¿Qué respuesta conviene ante un niño con experiencias psicóticas aisladas?|Explorar qué más le pasa|Quitarle importancia|Derivar por esquizofrenia|Suelen acompañar a ansiedad, depresión, trauma, acoso o falta de sueño. Ni alarmarse ni quitarles importancia.",
      "¿Por qué los servicios de alto riesgo evitan etiquetar al menor como «prepsicótico»?|Por el estigma y el miedo|Porque el riesgo es nulo|Porque impide tratar la ansiedad|La etiqueta tiene costes de estigma, miedo y expectativas bajas, aunque el riesgo sea mayor que en la población general."
    ],
    inc: [
      "Sobre el alto riesgo clínico|Basta con una experiencia psicótica aislada|Se identifica en personas que buscan ayuda|Incluye síntomas atenuados o breves|Hace falta buscar ayuda y tener síntomas atenuados o breves, o vulnerabilidad genética con deterioro reciente."
    ],
    seq: [],
    cls: [
      "Escalón del continuo|Experiencia psicótica: oír el nombre al acostarse; frecuente y pasajera|Alto riesgo clínico: síntomas atenuados; síntomas breves que remiten; vulnerabilidad genética con deterioro"
    ] },
  { t: "Evaluación y diagnóstico diferencial",
    tip: "La evaluación tiene tres frentes: psiquiátrico (entrevistas, historia, consumo, antecedentes), físico (exploración neurológica, tóxicos, analítica y, según el caso, EEG, neuroimagen o genética) y psicológico (cognitivo y neuropsicológico). Las pruebas proyectivas no sirven para diagnosticar una psicosis. Hay que descartar causas tratables como la encefalitis anti-NMDA y revisar el diagnóstico con seguimiento longitudinal.",
    v: [
      "Encefalitis anti-NMDA=Enfermedad autoinmune que puede debutar con síntomas psiquiátricos",
      "Seguimiento longitudinal=Revisar la hipótesis diagnóstica con el tiempo",
      "Evaluación neuropsicológica=Describe intelecto, atención y memoria para planificar apoyos",
      "Pruebas proyectivas=Instrumentos que no sirven para diagnosticar una psicosis",
      "Disociación=Fenómeno ligado al trauma, que no es sinónimo de esquizofrenia",
      "Analítica de partida=Base para vigilar después los efectos metabólicos de los fármacos",
      "Análisis de tóxicos=Parte de la evaluación física ante la sospecha de psicosis",
      "Entrevista estructurada=Herramienta que ayuda a no olvidar áreas"
    ],
    g: [
      "Para añadir esquizofrenia a un diagnóstico de autismo, el DSM-5-TR exige delirios o alucinaciones claros durante al menos ___.|un mes|una semana|seis meses",
      "En el TOC, el niño reconoce en general que sus ideas son ___.|excesivas|reales|ajenas",
      "En el estrés postraumático, las voces y las imágenes intrusas se ligan a un ___ concreto.|trauma|consumo|fármaco",
      "La evaluación cognitiva no diagnostica la esquizofrenia, pero ayuda a planificar los apoyos ___.|escolares|farmacológicos|forenses",
      "En la depresión o la manía con síntomas psicóticos, estos siguen el curso del ___.|ánimo|consumo|sueño"
    ],
    tf: [
      "Las pruebas proyectivas son útiles para confirmar una psicosis cuando la entrevista no es concluyente.|F|No sirven para diagnosticar una psicosis. La evaluación psicológica útil es la cognitiva y neuropsicológica.",
      "Autismo y esquizofrenia son diagnósticos excluyentes.|F|Pueden coexistir si hay delirios o alucinaciones claros durante al menos un mes.",
      "Conviene preguntar con palabras sencillas, como «¿Alguna vez oyes cosas que otras personas no oyen?».|V",
      "Como el diagnóstico en la infancia puede cambiar, se recomienda revisarlo con el tiempo.|V"
    ],
    q: [
      "Clara, de 13 años, presenta en pocos días ideas de que la vigilan, conducta desorganizada y una crisis convulsiva. ¿Qué debe descartarse con urgencia?|Una encefalitis anti-NMDA|Una esquizofrenia de inicio muy temprano|Un trastorno de estrés postraumático|Es una enfermedad autoinmune que puede debutar con síntomas psiquiátricos y requiere tratamiento médico urgente.",
      "Un adolescente autista interpreta al pie de la letra una broma y habla sin parar de trenes. ¿Cómo se valora?|No son delirios|Son delirios de referencia|Son alucinaciones|Los intereses intensos y el pensamiento literal no son delirios. Solo se añade esquizofrenia con síntomas psicóticos claros.",
      "¿Qué ayuda a distinguir la imaginación normal de un síntoma psicótico?|La presencia de malestar|La edad exacta del niño|Que el amigo tenga nombre|Importan el malestar, la convicción, la interferencia y que el niño distinga o no el juego de la realidad.",
      "¿Qué orienta hacia un TOC frente a una psicosis?|Reconocer que las ideas son excesivas|Ideas que siguen el curso del ánimo|Síntomas ligados a la abstinencia|En el TOC hay además compulsiones. Las ideas ligadas al ánimo orientan a un trastorno del ánimo y las de la abstinencia, a consumo."
    ],
    inc: [
      "Sobre la evaluación física|Sobra si los síntomas son psiquiátricos|Incluye análisis de tóxicos|Puede requerir un electroencefalograma|Muchas enfermedades producen síntomas psicóticos y algunas son tratables, como la encefalitis anti-NMDA."
    ],
    seq: [],
    cls: [
      "Frente de evaluación|Psiquiátrico: entrevistas con menor y familia; historia del desarrollo; consumo de sustancias|Físico: exploración neurológica; análisis de tóxicos; electroencefalograma|Psicológico: evaluación cognitiva; evaluación neuropsicológica"
    ] },
  { t: "Un tratamiento integral",
    tip: "Los servicios de intervención temprana superan a la atención habitual en los 13 resultados de Correll et al. (2018), y conviene acortar la psicosis no tratada. En el TEOSS, los antipsicóticos de segunda generación no superaron a la molindona y engordaron más, y solo el 12 % seguía con su fármaco al año. NICE CG155 ofrece el antipsicótico junto a intervención familiar y TCC individual, y la vuelta al colegio sigue un plan.",
    v: [
      "Psicosis no tratada=Tiempo entre los primeros síntomas y el primer tratamiento adecuado",
      "TEOSS=Ensayo de Sikich et al. (2008) con molindona, risperidona y olanzapina",
      "Clozapina=Opción más eficaz en los casos resistentes",
      "NICE CG155=Guía para menores con psicosis",
      "Intervención familiar=Psicoeducación, manejo de crisis y comunicación, en al menos 10 sesiones",
      "MAPS=Ensayo piloto que comparó antipsicótico, terapia psicológica y su combinación",
      "Rehabilitación cognitiva=Mejora sobre todo el funcionamiento y, en menor medida, los síntomas",
      "Correll et al. (2018)=Metaanálisis que favorece la intervención temprana en 13 resultados"
    ],
    g: [
      "En el TEOSS respondió el 50 % con molindona, el 46 % con risperidona y el ___ con olanzapina.|34 %|12 %|41 %",
      "En la continuación del TEOSS, solo el ___ seguía con el fármaco asignado a las 52 semanas.|12 %|34 %|25 %",
      "NICE CG155 pide una intervención familiar de al menos ___ sesiones.|10|6|20",
      "En un ensayo con niños, la clozapina superó a la olanzapina sobre todo en síntomas ___.|negativos|positivos|afectivos",
      "La guía NICE recoge el aripiprazol a partir de los ___ años.|15|13|18"
    ],
    tf: [
      "Los antipsicóticos de segunda generación fueron más eficaces que la molindona en el TEOSS.|F|No la superaron y produjeron más aumento de peso (Sikich et al., 2008).",
      "El ensayo MAPS demostró que la terapia psicológica sola basta en adolescentes.|F|Mostró que la comparación es factible, pero no tenía tamaño suficiente para concluir cuál es mejor.",
      "La intervención familiar de NICE CG155 no parte de culpar a la familia.|V",
      "Los efectos metabólicos de los antipsicóticos exigen controles periódicos de peso, glucosa y lípidos.|V"
    ],
    q: [
      "Daniel, de 15 años, tiene un primer episodio de esquizofrenia y fuma cannabis a diario. ¿Qué plan se ajusta a NICE CG155?|Antipsicótico, TCC y sesiones familiares|Antipsicótico solo, sin terapia psicológica|TCC sola, sin controles ni familia|Se suman un servicio de intervención temprana, controles de peso y analítica, dejar el cannabis y una vuelta gradual al instituto.",
      "Un adolescente con esquizofrenia no responde a los antipsicóticos y se considera un caso resistente. ¿Qué opción es la más eficaz?|Clozapina|Molindona|Olanzapina|En los casos resistentes, la clozapina es la opción más eficaz (Krause et al., 2018).",
      "Según Anagnostopoulou et al. (2019), ¿qué mejoran sobre todo la rehabilitación cognitiva y la TCC?|El funcionamiento|Los síntomas positivos|La adherencia al fármaco|Mejoran sobre todo el funcionamiento y, en menor medida, los síntomas.",
      "¿Qué medida facilita la vuelta al colegio?|Un horario flexible y progresivo|Volver a jornada completa ya|Evitar el contacto familia-centro|Ayudan también un adulto de referencia, aulas con menos estímulos, exámenes adaptados y comunicación entre familia, centro y equipo."
    ],
    inc: [
      "Sobre los servicios de intervención temprana|Igualan a la atención habitual|Superan a la atención habitual en 13 resultados|Buscan acortar la psicosis no tratada|En el metaanálisis de Correll et al. (2018) superan a la atención habitual en los 13 resultados analizados."
    ],
    seq: [],
    cls: [
      "Pieza del tratamiento|Farmacológica: antipsicótico; controles metabólicos; clozapina si hay resistencia|Psicológica y familiar: TCC individual; intervención familiar; rehabilitación cognitiva|Escolar: horario progresivo; adulto de referencia; adaptación de exámenes"
    ] }
] }
);

SP.register(window.COURSE);
})({});
