(function(window){
// SAIMAP Psicología · Psicología del Trabajo y las Organizaciones
// Contenido alineado con el temario SAIMAP «Psicología del Trabajo y las Organizaciones» (v1.0, diciembre de 2026).
window.COURSE = {
  id: "trabajo",
  title: "Psicología del Trabajo y las Organizaciones",
  short: "Psicología del Trabajo",
  area: "Psicología aplicada",
  rutas: { grado: { curso: 3 }, pir: { bloque: "Desarrollo y social" } },
  temario: "Psicologia-del-Trabajo-y-las-Organizaciones_SAIMAP.pdf",
  capitulos: [
    { n: 1, t: "Estudiar el trabajo: un campo con historia", from: 1, to: 2 },
    { n: 2, t: "Repartir el trabajo: puestos, tiempos y papeles", from: 3, to: 4 },
    { n: 3, t: "Por qué trabajamos y cómo lo vivimos", from: 5, to: 6 },
    { n: 4, t: "De las ganas al rendimiento", from: 7, to: 8 },
    { n: 5, t: "Poder, influencia y liderazgo", from: 9, to: 10 },
    { n: 6, t: "Cuando el trabajo enferma", from: 11, to: 13 },
    { n: 7, t: "Organizaciones con energía y capaces de cambiar", from: 14, to: 16 }
  ],
  units: []
};

// SAIMAP Psicología · Psicología del Trabajo · Unidades 01–04
window.COURSE.units.push(
{ n: 1, t: "La psicología en el lugar de trabajo", cap: 1, pir: "baja", mods: [
  { t: "Personas, grupos y organizaciones",
    tip: "La psicología del trabajo y de las organizaciones (PTO) estudia la conducta y la experiencia en contextos laborales y organizativos, también en el voluntariado. Trabaja en tres niveles anidados: individual, grupal y organizacional. Elegir mal el nivel lleva a soluciones que no resuelven nada. Persigue una doble meta, bienestar y eficacia, que a menudo se refuerzan, pero no siempre.",
    v: [
      "PTO=Estudio de la conducta y la experiencia en contextos laborales y organizativos",
      "Organización=Personas que coordinan su actividad con cierta estabilidad para alcanzar unos fines",
      "Nivel individual=Escala de la motivación, la satisfacción, las aptitudes y el estrés",
      "Nivel grupal=Escala del liderazgo, el conflicto, los roles y la cooperación",
      "Nivel organizacional=Escala de la cultura, la estructura, las políticas de personal y el cambio",
      "Doble meta=Bienestar de quienes trabajan y eficacia del conjunto",
      "Psicología diferencial=Rama que aporta al campo la medida de aptitudes y rasgos",
      "Psicología experimental=Rama que aporta el conocimiento sobre atención, aprendizaje y fatiga"
    ],
    g: [
      "La cultura y las políticas de personal se estudian en el nivel ___.|organizacional|interpersonal|individual",
      "De la psicología ___ toma la PTO el estudio de los grupos, las normas y la influencia.|social|diferencial|experimental",
      "Los tres niveles de análisis están ___, de modo que un mismo problema suele atravesarlos.|anidados|aislados|enfrentados",
      "El liderazgo y los roles son fenómenos propios del nivel ___.|grupal|individual|organizacional",
      "Si los errores aumentan porque la empresa premia la velocidad y no la ___, la causa es organizacional.|exactitud|cantidad|rapidez"
    ],
    tf: [
      "El voluntariado puede estudiarse con las herramientas de la psicología del trabajo y de las organizaciones.|V",
      "La PTO se limita a la empresa privada, porque solo en ella hay organizaciones en sentido estricto.|F|También son organizaciones un hospital, un sindicato, una cooperativa agrícola o una ONG.",
      "Bienestar y eficacia son metas incompatibles: lo que gana una lo pierde la otra.|F|A menudo se refuerzan, aunque no siempre. Tampoco conviene prometer que nunca habrá tensión.",
      "Un mismo problema laboral puede tener a la vez causas individuales, grupales y organizacionales.|V"
    ],
    q: [
      "En un laboratorio de prótesis suben los defectos. La dirección encarga un curso de atención, pero la empresa paga por pieza entregada y no mira la calidad. ¿En qué nivel está la causa más probable?|Organizacional|Individual|Grupal|La política de primas premia la rapidez. Un curso actúa sobre las personas y deja intacta la causa.",
      "En una cocina de hospital, los dos turnos no se hablan y nadie avisa de las incidencias. ¿Qué tipo de explicación de los errores es esta?|Una explicación grupal|Una explicación individual|Una explicación organizacional|Se refiere a la cooperación y la comunicación entre personas. Sería organizacional si apuntara a una política o a la estructura.",
      "¿Por qué es frecuente buscar la causa de un problema laboral solo en las personas?|Porque es lo más visible|Porque es lo más estable|Porque es lo más medible|Explicar la conducta por la persona y descuidar la situación es una tendencia que estudia la Psicología Social.",
      "Un ritmo muy alto mejora la producción del mes, pero deteriora la salud a lo largo del año. ¿Qué postura encaja con la PTO?|La salud no se canjea por resultados|La eficacia prevalece a corto plazo|Las dos metas nunca chocan de verdad|Cuando las metas chocan, la salud no es una variable más que se pueda intercambiar por producción."
    ],
    inc: [
      "Sobre la PTO como disciplina|Es aplicada, sin teorías propias|Dialoga con la ergonomía y el derecho|Estudia lo que se hace y lo que se vive|Es básica y aplicada: elabora teorías sobre la conducta laboral y, a la vez, ayuda a tomar decisiones."
    ],
    seq: [],
    cls: [
      "Nivel de análisis|Individual: motivación; satisfacción; aptitudes|Grupal: liderazgo; conflicto; cooperación|Organizacional: cultura; estructura; políticas de personal"
    ] },
  { t: "Un campo con muchos nombres",
    tip: "Las denominaciones del campo no son sinónimos perfectos: reflejan épocas, países y maneras de entender el trabajo. El modelo europeo, elaborado por la red ENOP, distingue tres áreas según la relación que estudian: personal (persona-organización), trabajo (persona-tarea) y organizaciones (personas entre sí). Las áreas dicen qué relación se estudia, y los niveles, a qué escala. Recursos humanos es una función de la empresa, no la disciplina.",
    v: [
      "Psicología del personal=Área de la relación persona-organización: selección, formación y carrera",
      "Psicología del trabajo=Área de la relación persona-tarea: diseño del puesto, carga, ergonomía y turnos",
      "Psicología de las organizaciones=Área de la relación entre personas: liderazgo, clima, cultura y cambio",
      "ENOP=Red que elaboró el modelo europeo para la formación de profesionales",
      "SIOP=División 14 de la American Psychological Association",
      "Psicología ocupacional=Denominación británica centrada en la orientación y el bienestar",
      "Psicología industrial=Nombre estadounidense heredado de la fábrica y sus condiciones físicas",
      "Recursos humanos=Función de la empresa en la que trabajan profesionales de varias disciplinas"
    ],
    g: [
      "En el modelo europeo, la ergonomía pertenece a la psicología ___.|del trabajo|del personal|de las organizaciones",
      "Las áreas del modelo europeo indican qué ___ se estudia.|relación|escala|época",
      "La psicología ocupacional es la denominación propia de la tradición ___.|británica|alemana|estadounidense",
      "El adjetivo «___» se añadió para incluir temas como el liderazgo, la cultura o el cambio.|organizacional|ocupacional|industrial",
      "La selección y la carrera forman parte de la psicología ___.|del personal|del trabajo|de las organizaciones"
    ],
    tf: [
      "La selección pertenece al área de personal y puede analizarse en los tres niveles.|V",
      "Las tres áreas del modelo europeo son otro nombre de los tres niveles de análisis.|F|Los niveles indican a qué escala se analiza un fenómeno, y las áreas, qué relación se estudia.",
      "PTO y recursos humanos son dos nombres de la misma profesión.|F|Recursos humanos es una función empresarial. La PTO es una disciplina que se ejerce también fuera de esos departamentos.",
      "La fórmula europea «trabajo y organizaciones» distingue la actividad del sistema en el que se realiza.|V"
    ],
    q: [
      "En una residencia con mucha rotación, una psicóloga mide la carga física y revisa los turnos de noche. ¿En qué área del modelo europeo trabaja?|Psicología del trabajo|Psicología del personal|Psicología de las organizaciones|Carga y turnos afectan a la relación persona-tarea. La de personal revisaría cómo se elige y se acoge a la plantilla.",
      "¿Cuál de estos temas corresponde a la psicología de las organizaciones en el modelo europeo?|El clima laboral|La formación|Los turnos|El clima trata de la relación entre personas. La formación es del área de personal y los turnos, de la del trabajo.",
      "¿Qué subrayaba la psicotecnia europea de las primeras décadas del siglo XX?|La medida de aptitudes|El cambio organizacional|El bienestar en la ocupación|Medía aptitudes para orientar y seleccionar. El acento en el bienestar es propio de la tradición ocupacional británica.",
      "¿Por qué se quedó pequeño el adjetivo «industrial»?|La mayoría del empleo salió de la industria|La selección dejó de interesar al campo|Las fábricas dejaron de contratar psicólogos|Además, se quiso incluir el liderazgo, la cultura o el cambio, y de ahí «industrial-organizacional»."
    ],
    inc: [
      "Sobre las áreas del modelo europeo|El liderazgo es psicología del personal|El diseño del puesto es psicología del trabajo|La evaluación es psicología del personal|El liderazgo pertenece a la psicología de las organizaciones, centrada en la relación entre personas."
    ],
    seq: [],
    cls: [
      "Áreas del modelo europeo|Personal: selección; formación; carrera|Trabajo: carga; ergonomía; turnos|Organizaciones: liderazgo; clima; cultura"
    ] },
  { t: "A qué se dedica",
    tip: "La PTO se ejerce en selección, formación, orientación, salud, ergonomía, desarrollo organizacional, mediación o consumo, desde dentro o desde fuera de la organización. La intervención empieza por analizar la demanda, porque quien la encarga suele traer ya una solución. Quien paga no siempre es la persona evaluada, y de ahí los deberes éticos. Si un puesto enferma, lo primero es modificar las condiciones.",
    v: [
      "Análisis de la demanda=Primer paso: averiguar cuál es el problema antes de aceptar la solución pedida",
      "Intervención desde dentro=La hace alguien de la plantilla, que conoce mejor la historia y los matices",
      "Intervención desde fuera=Consultoría, con más distancia, pero menos contexto y menos tiempo",
      "Confidencialidad=Deber que se incumple si un informe deja identificadas a las personas",
      "Orientación y carrera=Ámbito que busca salidas para quien ha perdido su empleo",
      "Ergonomía=Ámbito que adapta la tarea a las capacidades de quien la hace",
      "Desarrollo organizacional=Ámbito que prepara y evalúa los cambios",
      "Prevención psicosocial=Ámbito que busca qué condiciones de trabajo dañan a la plantilla"
    ],
    g: [
      "La intervención profesional empieza por analizar la ___.|demanda|plantilla|estructura",
      "Cuando un puesto enferma, lo primero es modificar las ___ que causan el daño.|condiciones|actitudes|aptitudes",
      "Quien interviene desde fuera suele tener más ___, pero menos contexto.|distancia|confianza|autoridad",
      "La empresa no tiene por qué conocer el ___ de una persona con un problema de salud mental.|diagnóstico|desempeño|horario",
      "Las medidas para comprobar el resultado deben estar previstas ___ la intervención.|antes de|durante|después de"
    ],
    tf: [
      "Reforzar los recursos de la persona puede complementar el cambio de las condiciones dañinas, pero no sustituirlo.|V",
      "Como la empresa paga la evaluación, las obligaciones éticas del profesional son solo con ella.|F|Las consecuencias recaen también en las personas evaluadas, a las que se debe explicar el uso de sus datos.",
      "Si detecta un problema de salud mental en un empleado, el psicólogo del trabajo debe tratarlo en la propia empresa.|F|Es un límite de competencia: procede orientar a la persona hacia los servicios adecuados.",
      "En la evaluación de un problema laboral conviene combinar entrevistas, cuestionarios, registros y observación.|V"
    ],
    q: [
      "Una cadena de gimnasios pide un taller de trato al público por las quejas. Los registros muestran que casi todas llegan los lunes, con una sola persona en recepción. ¿Qué procede?|Reorganizar los horarios de ese día|Impartir el taller a toda la plantilla|Evaluar la motivación de recepción|La demanda traía ya una solución que no toca la causa. Analizarla con los registros lleva a los horarios.",
      "Un informe de clima desglosa las respuestas de un equipo de tres personas. ¿Qué principio se vulnera?|La confidencialidad|La validez de la prueba|La competencia profesional|Con un grupo tan pequeño, las respuestas dejan identificadas a las personas aunque no aparezcan sus nombres.",
      "Una empresa con una carga de trabajo imposible encarga sesiones de relajación. ¿Cuál es la principal objeción?|Encubren un problema de organización|Exigen formación clínica especializada|Carecen de medidas de la satisfacción|Una intervención individual no elimina el riesgo si el origen está en la carga de trabajo.",
      "¿Qué ventaja suele tener quien interviene como parte de la plantilla?|Conoce mejor los matices|Mantiene mayor distancia|Evita los dilemas éticos|La distancia es la ventaja de quien viene de fuera. Los dilemas éticos existen en los dos casos."
    ],
    inc: [
      "Sobre los deberes al evaluar a personas en la empresa|Pedir todos los datos que puedan servir|Usar pruebas válidas para el fin perseguido|Explicar para qué se usarán los datos|Solo deben pedirse los datos necesarios para el fin que se persigue."
    ],
    seq: [
      "Secuencia de una intervención|Analizar la demanda>Evaluar con varias fuentes>Intervenir en el nivel adecuado>Comprobar el resultado"
    ],
    cls: [] },
  { t: "Investigar dentro de una empresa",
    tip: "Un cuestionario aplicado una sola vez no permite afirmar que una condición de trabajo cause un resultado: caben la causalidad inversa, una tercera variable y la varianza de método común. Las respuestas de un mismo equipo no son independientes, y de ahí los modelos multinivel. La práctica basada en la evidencia combina ciencia, datos locales, experiencia y valores de los afectados.",
    v: [
      "Investigación-acción=Ciclo de diagnóstico, acción y evaluación con los implicados, asociado a Lewin",
      "Varianza de método común=Parecido entre medidas que comparten fuente, momento o formato",
      "Causalidad inversa=El supuesto efecto es en realidad lo que influye en la supuesta causa",
      "Modelos multinivel=Análisis que tienen en cuenta que las personas están anidadas en equipos",
      "Correlación corregida (ρ)=Relación estimada si se eliminan artefactos como la falta de fiabilidad",
      "Práctica basada en la evidencia=Decidir con ciencia, datos locales, experiencia y valores de los afectados",
      "Diseño longitudinal=Ordena los hechos en el tiempo, pero pierde participantes, y no al azar",
      "Diseño cuasiexperimental=Evalúa cambios reales en grupos que podían diferir antes"
    ],
    g: [
      "La investigación-acción se asocia a Kurt ___.|Lewin|Likert|Leavitt",
      "En un metaanálisis, la correlación corregida suele ser ___ que la observada.|mayor|menor|más variable",
      "El diseño ___ con cuestionario es rápido y barato, pero no indica qué causa qué.|transversal|longitudinal|cualitativo",
      "La práctica basada en la evidencia la ha defendido en este campo Rob ___.|Briner|Karasek|Kellogg",
      "Los estudios ___ captan significados y matices, pero no estiman frecuencias ni efectos.|cualitativos|transversales|longitudinales"
    ],
    tf: [
      "Que los equipos con más conflicto rindan menos demuestra que las personas con más conflicto rinden menos.|F|Es un error de razonamiento: lo que ocurre entre equipos no tiene por qué ocurrir entre personas.",
      "Una encuesta en la plantilla puede subestimar un problema porque quienes peor estaban ya se han ido o están de baja.|V",
      "La correlación corregida de un metaanálisis prueba causalidad, a diferencia de la observada.|F|Corrige artefactos como la falta de fiabilidad, pero ninguna de las dos prueba causalidad por sí sola.",
      "Combinar fuentes y separar las medidas en el tiempo reduce la varianza de método común, aunque no la elimina.|V"
    ],
    q: [
      "En una aseguradora, 300 empleados puntúan una sola vez el apoyo de su mando y su cansancio, y ambas medidas correlacionan en negativo. Quizá quien está agotado percibe menos apoyo. ¿Qué plantea esta objeción?|Causalidad inversa|Una tercera variable|Varianza de método común|El cansancio influiría en el apoyo percibido, y no al revés. Una tercera variable sería, por ejemplo, la falta de personal.",
      "¿Qué diseño da mejor base para hablar de causas en una empresa, aunque cueste sortear y aislar a los grupos?|El experimento de campo|El cuasiexperimento|El estudio longitudinal|Asigna al azar. En el cuasiexperimento los grupos podían diferir antes, y el longitudinal ordena los hechos sin manipular.",
      "¿Por qué las respuestas de los miembros de un mismo equipo no son independientes?|Comparten jefatura, normas y cargas|Rellenan el mismo cuestionario anónimo|Proceden de una muestra de voluntarios|Ese contexto compartido hace que se parezcan entre sí, y los modelos multinivel lo tienen en cuenta.",
      "Una directora ha decidido implantar un programa y pide «los estudios que lo apoyen». ¿Qué falla respecto a la práctica basada en la evidencia?|Solo busca datos que confirman su decisión|Recurre a la ciencia y no a su experiencia|Debería aplicar los estudios como una receta|Seleccionar lo favorable a una decisión ya tomada es lo contrario del enfoque. Tampoco consiste en aplicar recetas."
    ],
    inc: [
      "Sobre los diseños en la empresa|El longitudinal pierde participantes al azar|El cuasiexperimental evalúa cambios reales|El cualitativo no estima frecuencias|En los estudios longitudinales se pierden participantes, pero no al azar, y eso puede sesgar los resultados."
    ],
    seq: [
      "Ciclo de la investigación-acción|Diagnosticar con los implicados>Actuar>Evaluar el efecto>Volver a empezar con lo aprendido"
    ],
    cls: [] }
] },
{ n: 2, t: "Del cronómetro al algoritmo", cap: 1, pir: "baja", mods: [
  { t: "Pioneros y psicotecnia",
    tip: "La disciplina nació ligada a la publicidad, la selección y la eficiencia, con Scott y Münsterberg, antes de Hawthorne. Münsterberg evaluó a conductores de tranvía con una tarea que simulaba el puesto, antecedente de las muestras de trabajo. En la Primera Guerra Mundial se aplicaron el Army Alpha, verbal, y el Army Beta, no verbal. La psicotecnia ajustaba la persona al puesto, en una sola dirección.",
    v: [
      "Walter Dill Scott=Aplicó la psicología a la publicidad y más tarde a la selección de personal",
      "Hugo Münsterberg=Autor de Psychology and Industrial Efficiency (1913)",
      "Huarte de San Juan=Autor del Examen de ingenios (1575), precursor de la orientación profesional",
      "Army Alpha=Test colectivo verbal de la Primera Guerra Mundial",
      "Army Beta=Test colectivo no verbal, para quienes no leían inglés",
      "Robert Yerkes=Dirigió la aplicación de tests colectivos en el ejército estadounidense",
      "Psicotecnia=Aplicación de la psicología a problemas prácticos, sobre todo orientar y seleccionar",
      "Muestra de trabajo=Evaluar a alguien haciendo algo parecido a lo que hará en el puesto"
    ],
    g: [
      "El test del ejército pensado para quienes no leían inglés fue el Army ___.|Beta|Alpha|Gamma",
      "Münsterberg evaluó a conductores de ___ con una tarea que simulaba las exigencias de atención.|tranvía|avión|camión",
      "El primer campo al que Scott aplicó la psicología fue la ___.|publicidad|orientación|selección",
      "El Journal of Applied Psychology nació en ___.|1917|1903|1924",
      "El impulsor de los tests mentales que representa la medida de las diferencias es ___.|Cattell|Taylor|Mayo"
    ],
    tf: [
      "Los estudios de Hawthorne fundaron la psicología del trabajo.|F|Comenzaron en 1924. Scott y Münsterberg son anteriores.",
      "La psicotecnia sustituyó la recomendación y el parentesco por pruebas iguales para todos.|V",
      "La psicotecnia se preguntaba sobre todo cómo cambiar el puesto para adaptarlo a la persona.|F|Entendía el ajuste en una sola dirección: buscaba a quien resistiera el puesto.",
      "Las puntuaciones de los tests del ejército dependían mucho de la escolarización y la cultura.|V"
    ],
    q: [
      "Para contratar a un repartidor de bombonas, una empresa le pide que haga un tramo de ruta con carga simulada. ¿Qué antecedente histórico tiene este método?|La prueba de los conductores de Münsterberg|Los tests colectivos del equipo de Yerkes|Los análisis de movimientos de los Gilbreth|Es una muestra de trabajo: se evalúa a alguien haciendo algo parecido a lo que hará en el puesto.",
      "¿Qué error de interpretación dejó como lección la experiencia de los tests del ejército?|Tomar la cultura por inteligencia innata|Tomar la fatiga por falta de aptitud|Tomar la motivación por experiencia|Unas puntuaciones muy dependientes de la escolarización y la cultura se leyeron como inteligencia innata.",
      "¿Cuál era una de las tres cuestiones que planteó Münsterberg?|Hallar a la persona adecuada para el trabajo|Separar la planificación de la ejecución|Diseñar a la vez la técnica y lo social|Las otras dos: crear las condiciones en que rinda mejor y lograr el efecto buscado en el mercado.",
      "¿Qué limitación tenía la psicotecnia además de ajustar solo la persona al puesto?|Medía sobre todo aptitudes sueltas|Atendía solo a las normas del grupo|Dependía de entrevistas sin estructura|Prestaba menos atención a la motivación, al grupo o al contexto."
    ],
    inc: [
      "Sobre los pioneros del campo|Scott comenzó por la selección militar|Münsterberg publicó primero en alemán|Huarte de San Juan escribió en el siglo XVI|Scott empezó por la publicidad (1903, 1908) y más tarde se ocupó de la selección de personal."
    ],
    seq: [
      "Primeros hitos de la disciplina|Examen de ingenios de Huarte de San Juan>Scott y la publicidad>Obra de Münsterberg en alemán>Nace el Journal of Applied Psychology>Comienzan los estudios de Hawthorne"
    ],
    cls: [] },
  { t: "Taylor, Hawthorne y sus leyendas",
    tip: "La organización científica del trabajo de Taylor (1911) cronometraba, seleccionaba, separaba planificación y ejecución y pagaba por rendimiento. En la sala de relés de Hawthorne cambiaron a la vez descansos, supervisión, incentivos y grupo, así que no se puede aislar una causa ni probar el «efecto Hawthorne». La sala de bobinas mostró que las normas del grupo pueden pesar más que los incentivos.",
    v: [
      "Organización científica del trabajo=Propuesta de Taylor: cronometrar, seleccionar, separar funciones y pagar por rendir",
      "Efecto Hawthorne=Supuesta mejora por saberse observado, que los datos originales no prueban",
      "Sala de relés=Fase con un grupo pequeño de trabajadoras al que se modificaron las condiciones",
      "Sala de bobinas=Fase en que se observó a un grupo de hombres sin cambiar sus condiciones",
      "Variables confundidas=Factores que cambian a la vez e impiden aislar una causa",
      "Lillian Gilbreth=Pionera de la ergonomía que quiso reducir movimientos y fatiga",
      "Jones (1992)=Apenas halló pruebas del efecto al reanalizar la sala de relés",
      "Levitt y List (2011)=Recuperaron los registros de iluminación, que se creían perdidos"
    ],
    g: [
      "En los estudios de Hawthorne de 1924 a 1927 no se halló una relación clara entre la ___ y la producción.|iluminación|supervisión|temperatura",
      "En la sala de bobinas, el grupo ___ la producción con normas informales.|limitaba|aumentaba|registraba",
      "Para Taylor, la limitación deliberada del ritmo se debía en buena parte al temor a que se rebajara el ___.|pago por pieza|número de puestos|tiempo de descanso",
      "Los Gilbreth analizaban los movimientos para eliminar los innecesarios y reducir también la ___.|fatiga|plantilla|supervisión",
      "Los estudios de Hawthorne se realizaron en una planta de la ___ Electric.|Western|General|Eastern"
    ],
    tf: [
      "Levitt y List confirmaron en los registros de iluminación los patrones famosos de Hawthorne.|F|Comprobaron que esos patrones no estaban allí. Quedaban, como mucho, indicios sutiles.",
      "La reactividad a la medida es un problema real, aunque Hawthorne no la demostrara.|V",
      "Elton Mayo diseñó los estudios de Hawthorne y los dirigió desde su primera fase.|F|Se asocian a su nombre, pero Mayo se incorporó cuando ya habían empezado.",
      "En la sala de relés, el pago pasó a depender del resultado de un grupo reducido.|V"
    ],
    q: [
      "Una empresa instala cámaras y, la misma semana, acorta los turnos y sube las primas. La producción mejora y la gerencia lo atribuye a «sentirse observado». ¿Qué falla?|Las causas posibles están confundidas|La muestra de empleados es voluntaria|La producción no es una medida válida|Como en la sala de relés, varios factores cambiaron a la vez y no se puede aislar el efecto de uno.",
      "Una empacadora rinde por encima del resto y sus compañeras le piden que afloje, aunque pierda la prima. ¿Qué fase de Hawthorne ilustra?|La sala de bobinas|La sala de relés|La de iluminación|Las normas del grupo pueden pesar más que los incentivos individuales, la enseñanza de la sala de bobinas.",
      "¿Qué coste tuvo la separación entre planificación y ejecución de Taylor?|Vació el trabajo de decisiones|Redujo la producción de las fábricas|Aumentó la arbitrariedad del capataz|El método podía aumentar la producción y sustituía la arbitrariedad por reglas, pero volvía monótono el trabajo.",
      "¿En qué se distinguió la sala de bobinas de la sala de relés?|No se cambiaron las condiciones|No se registró la producción|No se observó a un grupo|En bobinas se observó a un grupo de hombres sin modificar nada. En relés se fueron cambiando las condiciones."
    ],
    inc: [
      "Sobre la propuesta de Taylor|Confía el método al criterio del operario|Estudia cada tarea con cronómetro|Paga a cada operario según su rendimiento|La dirección fija la mejor manera de hacer la tarea y el taller la ejecuta."
    ],
    seq: [
      "Fases de los estudios de Hawthorne|Iluminación>Sala de relés>Programa de entrevistas>Sala de bobinas"
    ],
    cls: [] },
  { t: "Las personas pasan al centro",
    tip: "Las relaciones humanas destacaron el grupo informal, el trato y la pertenencia, con el riesgo de descuidar salarios, poder y tareas. Las teorías X e Y de McGregor son supuestos de quien dirige, no tipos de empleado. El enfoque sociotécnico de Trist y Bamforth sostiene que hay que diseñar a la vez lo técnico y lo social. Desde los setenta, el interés pasa al contenido del puesto y a la salud.",
    v: [
      "Relaciones humanas=Escuela que destaca el grupo informal, el trato de los mandos y la pertenencia",
      "Teoría X=Supuesto de quien dirige: las personas evitan el trabajo",
      "Teoría Y=Supuesto de quien dirige: las personas pueden implicarse y asumir responsabilidades",
      "Enfoque sociotécnico=Los sistemas técnico y social deben diseñarse a la vez",
      "Factores humanos=Estudio de cómo adaptar máquinas y entornos a las capacidades de las personas",
      "Teoría de campo=Para Lewin, la conducta es función de la persona y de su entorno",
      "Likert=Describió cuatro sistemas de dirección, de explotador a participativo",
      "Centros de evaluación=Combinan varias pruebas y ejercicios prácticos para seleccionar"
    ],
    g: [
      "Trist y Bamforth (1951) estudiaron la mecanización de las ___ británicas.|minas de carbón|fábricas textiles|líneas de montaje",
      "El sistema de Likert con mayor participación es el ___.|participativo|consultivo|benevolente",
      "Los factores humanos invirtieron el planteamiento de la ___ al adaptar la máquina a la persona.|psicotecnia|ergonomía|sociotécnica",
      "Trist y Bamforth pertenecían al Instituto ___ de Londres.|Tavistock|Cicero|Hawthorne",
      "Los estudios sobre climas de liderazgo de 1939 son de Lewin, Lippitt y ___.|White|Trist|Likert"
    ],
    tf: [
      "Las teorías X e Y clasifican a los empleados en poco motivados y muy motivados.|F|Son supuestos de quien dirige sobre las personas que trabajan, no dos tipos de empleado.",
      "La teoría X tiende a cumplirse sola, porque vigilar y no consultar lleva al equipo a hacer lo justo.|V",
      "En las minas, la técnica más avanzada dio los resultados esperados pese a separar a los equipos.|F|Los equipos perdieron cohesión y los resultados fueron peores de lo esperado.",
      "A las relaciones humanas se les reprochó dejar en segundo plano los salarios, el poder y las tareas.|V"
    ],
    q: [
      "Un hotel instala una aplicación de incidencias que funciona bien, pero elimina el repaso matinal entre recepción y mantenimiento. Aumentan los fallos. ¿Qué enfoque lo explica mejor?|El sociotécnico|El de las teorías X e Y|El de la organización científica|Se cambió la técnica sin mirar qué función social cumplía aquella reunión. Hay que diseñar ambos sistemas a la vez.",
      "Varios pilotos competentes cometen el mismo error con un mando. ¿Qué propondrían los factores humanos?|Rediseñar la cabina|Seleccionar mejor|Reforzar la disciplina|Si personas capaces fallan igual, quizá el problema esté en el diseño, no en ellas.",
      "Nuria, encargada de un almacén, cree que su equipo se escaquea, lo vigila y no le consulta nada. ¿Qué describe esta situación?|Una jefa guiada por la teoría X|Un equipo propio de la teoría X|Una jefa con un sistema consultivo|La teoría X está en las creencias de quien dirige. El sistema consultivo de Likert implicaría pedir opinión.",
      "¿Cuál es el orden de los sistemas de Likert, de menos a más participación?|Explotador, benevolente, consultivo, participativo|Explotador, consultivo, benevolente, participativo|Benevolente, explotador, participativo, consultivo|Los cuatro sistemas de dirección van de menos a más participación, con el explotador y el participativo en los extremos."
    ],
    inc: [
      "Sobre el enfoque sociotécnico|Propone optimizar primero la técnica|Nace del estudio de Trist y Bamforth|Une un sistema técnico y otro social|Optimizar solo uno de los dos sistemas perjudica al conjunto, por lo que hay que diseñarlos a la vez."
    ],
    seq: [
      "Del clima a las demandas y los recursos|Climas de liderazgo de Lewin, Lippitt y White>Minas de Trist y Bamforth>Teorías X e Y de McGregor>Modelo de Hackman y Oldham>Medida del burnout de Maslach y Jackson>Modelo de demandas y recursos laborales"
    ],
    cls: [
      "¿De quién es la aportación?|McGregor: teoría X; teoría Y|Trist y Bamforth: minas de carbón; enfoque sociotécnico|Lewin: teoría de campo; investigación-acción"
    ] },
  { t: "Europa, España y el trabajo digital",
    tip: "En España, la psicotecnia fue una puerta de entrada de la psicología científica, con Mira y López, Germain, Mallart y Mercedes Rodrigo, hasta que la Guerra Civil truncó su desarrollo. Hoy la gestión algorítmica dirige, evalúa y disciplina, con ecos de Taylor. La IA generativa mejora la rapidez en tareas concretas, pero el resultado depende también de cómo se organiza el trabajo.",
    v: [
      "Mercedes Rodrigo=Primera psicóloga titulada en España y figura de la psicotecnia",
      "Emilio Mira y López=Vinculado al instituto de orientación profesional de Barcelona",
      "José Germain=Médico y figura central del instituto de Madrid",
      "José Mallart=Impulsor de la orientación y de la organización del trabajo",
      "Gestión algorítmica=Uso de programas para asignar, vigilar, evaluar o sancionar el trabajo",
      "Función de dirigir=Restringir y recomendar, como ocultar el destino y sugerir la ruta",
      "Función de evaluar=Registrar y puntuar, como ordenar a los repartidores por nota",
      "Función de disciplinar=Reemplazar y recompensar, como dejar sin pedidos a quien baja de nota"
    ],
    g: [
      "Kellogg et al. (2020) describen ___ mecanismos, agrupados en tres funciones.|seis|cuatro|nueve",
      "En la atención al cliente con IA generativa ganaron sobre todo los agentes ___ expertos.|menos|más|igual de",
      "La Revista de Psicología del Trabajo y de las Organizaciones apareció en ___.|1985|1978|1917",
      "Según la Encuesta de Población Activa, en 2025 trabajó desde casa el ___ de las personas ocupadas en España.|15,6 %|7,9 %|40 %",
      "Tras la Guerra Civil, Mira y López y Rodrigo continuaron su labor en ___.|América|Francia|Londres"
    ],
    tf: [
      "En la gestión algorítmica, la regla que se aplica puede ser desconocida para quien la sufre.|V",
      "En el experimento de Noy y Zhang (2023), la IA aceleró la escritura a costa de empeorar su calidad.|F|El tiempo bajó alrededor de un 40 % y la calidad mejoró un 18 %.",
      "La tecnología determina por sí sola los resultados del trabajo digital.|F|Hay acuerdo en que importa cómo se organiza el trabajo a su alrededor: quién decide, qué tareas cambian y qué margen queda.",
      "Está en debate qué ocurrirá a largo plazo con la autonomía y el aprendizaje si la IA resuelve las tareas sencillas.|V"
    ],
    q: [
      "Una plataforma de limpieza deja de enviar avisos a quien rechaza tres servicios seguidos. En los términos de Kellogg et al. (2020), ¿qué función cumple?|Disciplinar|Evaluar|Dirigir|Reemplazar y recompensar son mecanismos de disciplina. Evaluar sería solo registrar y puntuar los rechazos.",
      "Una aplicación oculta al conductor el destino y le sugiere la ruta. ¿Qué función ejerce?|Dirigir|Disciplinar|Evaluar|Restringir la información y recomendar son los dos mecanismos de dirección.",
      "¿Qué diferencia a la gestión algorítmica del taylorismo?|La medida es continua|Se mide cada gesto|Se separa decidir de ejecutar|Medir gestos y separar a quien decide de quien ejecuta son los parecidos. Cambian la continuidad y la opacidad de la regla.",
      "¿Qué hallaron Brynjolfsson et al. (2025) en los agentes de atención al cliente más expertos?|Una pequeña pérdida de calidad|La mayor subida de productividad|Una caída fuerte de la rapidez|La productividad subió un 15 % de media, sobre todo entre los menos expertos."
    ],
    inc: [
      "Sobre la psicotecnia española|La Guerra Civil la impulsó desde el Estado|Mira y López trabajó en Barcelona|José Germain era médico de formación|La guerra truncó su desarrollo y la recuperación fue lenta, con facultades propias entre 1978 y 1980."
    ],
    seq: [],
    cls: [
      "Función de la gestión algorítmica|Dirigir: restringir; recomendar|Evaluar: registrar; puntuar|Disciplinar: reemplazar; recompensar"
    ] }
] },
{ n: 3, t: "Tareas y puestos", cap: 2, pir: "media", mods: [
  { t: "De la tarea al puesto",
    tip: "Una tarea es una actividad con objetivo, principio y final, y un puesto, el conjunto de tareas que se asigna a una persona. El puesto se define antes que su ocupante y suele ser estable. La ocupación agrupa puestos parecidos de distintas organizaciones, el rol recoge lo que esperan los demás y la competencia, lo que hace falta para hacerlo bien. El reparto de tareas es una decisión y podría ser otro.",
    v: [
      "Tarea=Actividad con un objetivo reconocible, un principio y un final",
      "Puesto=Conjunto de tareas asignado a una persona y definido antes que su ocupante",
      "Ocupación=Agrupa puestos parecidos de organizaciones distintas",
      "Rol=Conducta que los demás esperan, aunque no esté escrita",
      "Competencias=Conocimientos, destrezas y actitudes que permiten un buen desempeño",
      "Cuello azul=Etiqueta del trabajo manual u operativo",
      "Cuello blanco=Etiqueta del trabajo administrativo o intelectual",
      "Cuello dorado=Etiqueta de las ocupaciones muy cualificadas que crean conocimiento"
    ],
    g: [
      "La pieza más pequeña que interesa al diseño del trabajo es la ___.|tarea|ocupación|competencia",
      "Un puesto se define ___ que su ocupante.|antes|después|a la vez",
      "El desarrollo de software es un ejemplo de trabajo de cuello ___.|dorado|azul|blanco",
      "«Auxiliar de veterinaria», sin más precisión, designa una ___.|ocupación|tarea|competencia",
      "Cuando cambian las personas, el ___ suele permanecer, aunque se ajuste con el tiempo.|puesto|desempeño|ocupante"
    ],
    tf: [
      "El rol de una persona puede incluir conductas que nadie ha firmado ni escrito.|V",
      "Si Julián habla alemán, la descripción de su puesto debe exigir alemán.|F|Es describir el puesto a partir de quien lo ocupa. Hay que ver qué requieren las tareas.",
      "Las etiquetas de cuello azul, blanco y dorado son tipos puros que no se mezclan en un mismo trabajo.|F|Son orientativas: quien repara ascensores usa las manos, diagnostica y consulta esquemas digitales.",
      "La mayoría de las tareas combina esfuerzo físico y mental.|V"
    ],
    q: [
      "En una ludoteca, todos cuentan con que Leire consuele a los niños que lloran, aunque nadie se lo haya encargado. ¿De qué se trata?|De su rol|De su puesto|De su ocupación|El rol es la conducta que esperan los demás y rebasa el papel escrito. El puesto reúne las tareas asignadas.",
      "«Recepcionista del turno de noche del hotel Miramar» es un ejemplo de…|puesto|tarea|ocupación|Designa las tareas asignadas a una persona en una organización concreta. La ocupación sería «recepcionista de hotel».",
      "«Manejar con calma a un animal asustado» responde a la pregunta «¿qué hace falta para hacerlo bien?». ¿Qué término ilustra?|Competencia|Ocupación|Tarea|Las competencias son los conocimientos, destrezas y actitudes que permiten un buen desempeño.",
      "En una panadería, una persona solo amasa, otra solo hornea y otra solo despacha, y todas quieren irse. Antes de sustituirlas, ¿qué conviene revisar?|El diseño de los puestos|Las aptitudes de cada una|La motivación de la plantilla|El aburrimiento puede estar en cómo se repartieron las tareas. Mirar solo a la persona lleva a menudo a formar o sustituir en vano."
    ],
    inc: [
      "Sobre el puesto de trabajo|Es un hecho natural que no se elige|Suele mantenerse aunque cambien las personas|Agrupa tareas asignadas a una persona|Alguien decidió juntar unas tareas y separar otras, y podría haberlo hecho de otro modo."
    ],
    seq: [],
    cls: [
      "¿Tarea, competencia u ocupación?|Tarea: revisar una factura; calibrar una báscula|Competencia: saber negociar; dominar un idioma|Ocupación: auxiliar de veterinaria; recepcionista de hotel"
    ] },
  { t: "Especializar a lo ancho y a lo alto",
    tip: "La especialización horizontal depende de la amplitud, es decir, de cuántas tareas distintas hay, y la vertical, del control sobre el método, el ritmo o la calidad. Son independientes: hacer muchas cosas no equivale a decidir sobre ellas. La ampliación suma tareas del mismo nivel, el enriquecimiento añade control y responsabilidad y la rotación solo cambia quién ocupa cada puesto.",
    v: [
      "Especialización horizontal=Grado en que un puesto se limita a pocas tareas distintas",
      "Especialización vertical=Grado en que se separa la ejecución de la decisión sobre el trabajo",
      "Amplitud=Cantidad de tareas distintas que incluye un puesto",
      "Control=Cuánto decide la persona sobre el método, el orden, el ritmo o la calidad",
      "Rotación=Alternar a las personas entre puestos sin transformar ninguno",
      "Ampliación=Sumar al puesto más tareas del mismo nivel",
      "Enriquecimiento=Rediseño que aumenta el control y la responsabilidad",
      "Adam Smith (1776)=Ilustró las ventajas de dividir el trabajo con la fabricación de alfileres"
    ],
    g: [
      "Un puesto muy especializado en horizontal tiene ___ amplitud.|poca|mucha|media",
      "La ampliación actúa sobre la dimensión ___ del puesto.|horizontal|vertical|temporal",
      "Quien afina pianos tiene poca amplitud y ___ control.|mucho|poco|nulo",
      "Alternar cada dos horas entre los tapones y las etiquetas es un caso de ___.|rotación|ampliación|enriquecimiento",
      "Enriquecer sin ___ ni medios traslada responsabilidad sin capacidad de responder.|formación|supervisión|incentivos"
    ],
    tf: [
      "La amplitud y el control de un puesto son independientes, y su cruce da cuatro combinaciones.|V",
      "Darle a un operario más tareas del mismo nivel es enriquecer su puesto.|F|Es ampliarlo. Enriquecer exige aumentar el control y la responsabilidad.",
      "Un puesto muy especializado en vertical es aquel en el que se decide mucho.|F|Es al revés: la alta especialización vertical implica poco control.",
      "La rotación puede repartir posturas forzadas si los puestos son realmente distintos.|V"
    ],
    q: [
      "Óscar solo cosía bolsillos. Ahora también revisa la calidad, ajusta la máquina y planifica el lote. ¿Qué se ha hecho con su puesto?|Enriquecerlo|Ampliarlo|Rotarlo|Ha ganado control y responsabilidad, la dimensión vertical. Coser además los cuellos habría sido ampliar.",
      "Quien hace refuerzos en un hotel pasa en un día por lavandería, comedor y almacén, siempre con instrucciones cerradas. ¿Cómo es su puesto?|De mucha amplitud y poco control|De poca amplitud y poco control|De mucha amplitud y mucho control|Alterna muchas tareas, pero no decide sobre ellas. Variar no equivale a tener margen de decisión.",
      "Un almacén deja que cada persona ordene su propia ruta de preparación. ¿Qué ha cambiado en el puesto?|Ha subido el control sin sumar tareas|Ha subido la amplitud sin ganar control|Ha empezado una rotación entre puestos|Decidir el orden del trabajo es control, la dimensión vertical, y no se ha añadido ninguna tarea.",
      "¿Qué riesgo tiene ampliar un puesto sin revisar los tiempos?|Que solo aumente la carga|Que suba demasiado el control|Que se pierda especialización vertical|Más tareas del mismo nivel en el mismo tiempo pueden limitarse a sumar carga."
    ],
    inc: [
      "Sobre las ventajas de dividir el trabajo|Facilita ver el resultado final|Acorta el tiempo de aprendizaje|Hace más fácil sustituir a alguien|Es justo el coste: la división extrema lleva a la desconexión con el resultado, además de a la monotonía."
    ],
    seq: [],
    cls: [
      "Estrategia de rediseño|Rotación: alternar puestos cada dos horas; cambiar quién ocupa cada puesto|Ampliación: poner tapones y etiquetas; más tareas del mismo nivel|Enriquecimiento: revisar la calidad; planificar el lote"
    ] },
  { t: "Analizar un puesto",
    tip: "El análisis de puestos estudia el puesto, no a la persona. La descripción recoge qué se hace, y la especificación, qué se requiere, y la segunda debe deducirse de la primera. Cada método tiene su punto ciego, así que conviene combinar varios y contar con quienes ocupan el puesto. Los incidentes críticos (Flanagan, 1954) recogen conductas muy eficaces o muy ineficaces.",
    v: [
      "Análisis de puestos=Procedimiento sistemático para recoger, ordenar y valorar en qué consiste un trabajo",
      "Descripción del puesto=Documento que recoge qué se hace: finalidad, tareas, medios y condiciones",
      "Especificación del puesto=Documento que recoge qué se requiere: conocimientos, destrezas y aptitudes",
      "Incidentes críticos=Técnica que recoge episodios de conducta muy eficaz o muy ineficaz",
      "PAQ=Cuestionario de McCormick que describe cualquier puesto con los mismos elementos",
      "O∗NET=Base de datos pública de ocupaciones estadounidense",
      "Diario de actividades=Muestra el reparto del tiempo, pero exige constancia a quien lo rellena",
      "Observación=Capta la conducta real, pero mal el trabajo mental"
    ],
    g: [
      "La técnica de los incidentes críticos procede de ___.|Flanagan|McCormick|Humphrey",
      "La especificación del puesto debe deducirse de la ___.|descripción|entrevista|evaluación",
      "Para comparar muchos puestos entre sí, el método más indicado es el ___.|cuestionario estandarizado|diario de actividades|relato de incidentes",
      "Los incidentes críticos recogen lo excepcional, no la ___.|rutina|conducta|eficacia",
      "La entrevista aporta motivos y excepciones, pero depende del ___ de quien habla.|recuerdo|ritmo|rendimiento"
    ],
    tf: [
      "Averiguar si Marta hace bien su trabajo es objeto del análisis de puestos.|F|Eso corresponde a la evaluación del desempeño. El análisis estudia el puesto, no a la persona.",
      "Un requisito sin relación con las tareas del puesto puede discriminar.|V",
      "Las bases de datos como O∗NET sustituyen el estudio del puesto concreto.|F|Sirven de punto de partida, pero no sustituyen el estudio del puesto concreto.",
      "El análisis de un puesto caduca, y hay que revisarlo si una herramienta digital asume parte de las tareas.|V"
    ],
    q: [
      "Un informe sobre el puesto de vigilante nocturno enumera las rondas, el parte de incidencias, el ruido y el horario. ¿Qué documento es?|La descripción|La especificación|La evaluación|Recoge qué se hace y en qué condiciones. La especificación recogería los requisitos.",
      "Una floristería exige un grado universitario para montar ramos y nadie sabe decir qué tarea lo justifica. ¿Qué se ha hecho mal?|Fijar un requisito no deducido de las tareas|Redactar las tareas antes que los requisitos|Consultar a quienes ocupan el puesto|La especificación debe deducirse de la descripción. Un requisito sin base reduce candidaturas válidas y puede discriminar.",
      "Se pide a varios socorristas que cuenten episodios en los que una actuación fue decisiva, qué hicieron y qué ocurrió después. ¿Qué técnica es?|Incidentes críticos|Diario de actividades|Cuestionario PAQ|Se relatan episodios concretos con sus conductas y consecuencias. El diario registra el reparto del tiempo a lo largo de días.",
      "¿Qué método es menos adecuado para captar el trabajo mental de una traductora?|La observación|La entrevista|El diario|La observación recoge la conducta visible y las condiciones, pero capta mal el trabajo mental."
    ],
    inc: [
      "Sobre las fuentes de información del análisis|Basta con la versión de la jefatura|La descripción oficial puede estar anticuada|El ocupante del puesto puede callar algo por miedo|La jefatura puede idealizar el trabajo. Hay que incluir a quienes ocupan el puesto y contrastar varias fuentes."
    ],
    seq: [],
    cls: [
      "¿Descripción o especificación?|Descripción: finalidad del puesto; tareas; ruido y horario|Especificación: conocimientos; destrezas; aptitudes"
    ] },
  { t: "Puestos que motivan",
    tip: "En el modelo de Hackman y Oldham (1976), variedad, identidad y significado llevan a la significatividad, la autonomía, a la responsabilidad, y la retroalimentación, al conocimiento de los resultados. En el PPM, los tres primeros rasgos se promedian y se compensan, mientras que la autonomía y la retroalimentación multiplican. Es una guía, no una medida exacta de la motivación.",
    v: [
      "Variedad de destrezas=Cuántas capacidades diferentes exige el puesto",
      "Identidad de la tarea=Completar algo reconocible de principio a fin",
      "Significado de la tarea=Cuánto afecta el trabajo a la vida de otras personas",
      "Autonomía=Libertad para decidir cómo y cuándo hacer el trabajo",
      "Retroalimentación=Información clara sobre la eficacia, sobre todo la que da el propio trabajo",
      "Necesidad de crecimiento=Moderador del modelo: deseo de aprender y desarrollarse",
      "PPM=Índice que promedia tres rasgos del puesto y multiplica por los otros dos",
      "Job crafting=Cambios que cada cual introduce por iniciativa propia en su trabajo"
    ],
    g: [
      "En el modelo de Hackman y Oldham, la autonomía lleva a la ___.|responsabilidad|significatividad|retroalimentación",
      "En la fórmula del PPM, la variedad, la identidad y el significado se ___.|promedian|multiplican|restan",
      "Con escalas de 1 a 7, el valor máximo del PPM es ___.|343|147|49",
      "En Humphrey et al. (2007), las catorce características explicaban de media el ___ de la varianza de actitudes y conductas.|43 %|19 %|78 %",
      "El job crafting lo describieron ___ y Dutton en 2001.|Wrzesniewski|Humphrey|Oldham"
    ],
    tf: [
      "Un puesto con variedad muy baja tiene necesariamente un PPM casi nulo.|F|La variedad se compensa con la identidad y el significado. Lo que hunde el índice es una autonomía o retroalimentación casi nulas.",
      "Fried y Ferris (1987) apoyaron los efectos generales del modelo más que la correspondencia entre cada rasgo y su estado.|V",
      "Un PPM de 150 indica un 50 % más de motivación que uno de 100.|F|El PPM ordena ideas, pero no es una medida exacta de la motivación.",
      "La satisfacción con el salario, la seguridad y la supervisión modera los efectos del modelo.|V"
    ],
    q: [
      "El puesto de Amaia puntúa 5 en variedad, 2 en identidad, 5 en significado, 6 en autonomía y 3 en retroalimentación. ¿Cuál es su PPM?|72|21|216|La media de los tres primeros es 4, y 4 × 6 × 3 da 72. Sumar los cinco da 21, y olvidar dividir entre 3, 216.",
      "Un puesto supuesto tiene 5 en variedad, identidad y significado, 2 en autonomía y 6 en retroalimentación. ¿Qué rasgo conviene subir un punto para elevar más el PPM?|La autonomía|La retroalimentación|La identidad|El PPM es 60. Subiría a 90 con la autonomía, a 70 con la retroalimentación y a 64 con la identidad.",
      "Un soldador nunca sabe si sus piezas pasaron el control de calidad. ¿Qué estado psicológico crítico se resiente?|El conocimiento de los resultados|La responsabilidad por los resultados|La significatividad del trabajo|Depende de la retroalimentación. La responsabilidad depende de la autonomía.",
      "Una empresa enriquece el puesto de Bruno, que teme ser despedido el mes próximo, y no mejora nada. ¿Cómo lo explica el modelo?|Por un moderador, el contexto|Por un rasgo, la variedad|Por un estado, la responsabilidad|La satisfacción con el contexto, que incluye la seguridad, modera los efectos, junto con las habilidades y la necesidad de crecimiento."
    ],
    inc: [
      "Sobre los rasgos y los estados del modelo|La identidad lleva a la responsabilidad|El significado lleva a la significatividad|La variedad lleva a la significatividad|A la responsabilidad lleva la autonomía. Variedad, identidad y significado alimentan la significatividad."
    ],
    seq: [
      "Cómo calcular el PPM|Puntuar los cinco rasgos de 1 a 7>Promediar variedad, identidad y significado>Multiplicar por la autonomía y la retroalimentación>Interpretar con cautela y con quien ocupa el puesto"
    ],
    cls: [
      "Rasgo del puesto y estado psicológico|Significatividad: variedad; identidad; significado|Responsabilidad: autonomía|Conocimiento de los resultados: retroalimentación"
    ] }
] },
{ n: 4, t: "Horarios, papeles y estructura", cap: 2, pir: "media", mods: [
  { t: "Jornada, turnos y descanso",
    tip: "El tiempo de trabajo se analiza por su duración, distribución, ritmo y previsibilidad. En España, a diciembre de 2026, la jornada ordinaria máxima es de 40 horas semanales de promedio anual. Trabajar 55 horas o más se asocia con más riesgo de ictus y, en menor medida, de cardiopatía. La noche choca con el ritmo circadiano, y rotar hacia delante suele tolerarse mejor.",
    v: [
      "Ritmo circadiano=Ciclo biológico de unas 24 horas que regula el sueño, la temperatura y la alerta",
      "Rotación hacia delante=Cambio de turno en el orden mañana, tarde y noche",
      "Cronotipo=Tendencia a ser más matutino o vespertino",
      "Sistema discontinuo=Turnos que paran por la noche y el fin de semana",
      "Sistema semicontinuo=Turnos que cubren las 24 horas, pero paran el fin de semana",
      "Sistema continuo=Turnos que no se interrumpen nunca",
      "Previsibilidad=Antelación con la que se conoce el horario",
      "Tiempo social=El que marcan los horarios escolares, las comidas y los fines de semana"
    ],
    g: [
      "Trabajar 55 horas o más se asoció sobre todo con un mayor riesgo de ___.|ictus|cardiopatía coronaria|diabetes",
      "La alerta toca su mínimo hacia las ___ de la madrugada.|cuatro|doce|seis",
      "En España, a diciembre de 2026, la jornada ordinaria máxima es de ___ horas semanales de promedio anual.|40|37,5|35",
      "Rotar hacia delante se tolera mejor porque es más fácil ___ el sueño.|retrasar|adelantar|acortar",
      "El número de horas que se trabaja es la ___ de la jornada.|duración|distribución|previsibilidad"
    ],
    tf: [
      "El turno de mañana carece de inconvenientes para el sueño.|F|Obliga a madrugar mucho y suele recortar el sueño. A las seis la alerta sigue siendo baja.",
      "El 40 % más de riesgo cardiovascular en el trabajo a turnos que estimaron Bøggild y Knutsson (1999) es una asociación, no la prueba de una causa única.|V",
      "Si a alguien le gusta su trabajo, hacer 55 horas semanales es solo cuestión de aguante.|F|Las jornadas muy largas se asocian con daño cardiovascular: es un asunto de salud laboral, no solo de carácter.",
      "Las 745.000 muertes atribuidas a las jornadas largas en 2016 son estimaciones de un modelo, no un recuento.|V"
    ],
    q: [
      "Una papelera funciona las 24 horas de lunes a viernes y cierra el fin de semana. ¿Qué sistema de turnos tiene?|Semicontinuo|Continuo|Discontinuo|El discontinuo para también por la noche, y el continuo no se interrumpe nunca.",
      "Dos camareras trabajan las mismas horas, pero una conoce su horario con un mes de antelación y la otra, la víspera. ¿En qué dimensión difieren?|En la previsibilidad|En la distribución|En el ritmo|La distribución es cuándo se trabaja, y el ritmo, con qué intensidad y pausas.",
      "Un hospital quiere mejorar los cuadrantes de enfermería. ¿Qué propuesta se ajusta a los criterios de diseño?|Pasar de mañana a tarde y a noche|Pasar de noche a tarde y a mañana|Dejar lo más delicado para las cuatro|Es la rotación hacia delante. Las tareas delicadas deben evitar el mínimo de alerta, hacia las cuatro.",
      "¿Qué hallaron Kivimäki et al. (2015) al comparar 55 horas o más con 35-40?|RR de 1,33 en ictus y 1,13 en cardiopatía|RR de 1,13 en ictus y 1,33 en cardiopatía|RR de 1,33 tanto en ictus como en cardiopatía|El riesgo aumentó más para el ictus y, en menor medida, para la cardiopatía coronaria."
    ],
    inc: [
      "Sobre la jornada en España a diciembre de 2026|La reducción a 37,5 horas está en vigor|El Congreso rechazó el proyecto en 2025|Un convenio puede fijar jornadas más cortas|El Congreso rechazó el proyecto el 10 de septiembre de 2025, y la jornada máxima sigue en 40 horas de promedio anual."
    ],
    seq: [],
    cls: [
      "Los tres tiempos del trabajo|Biológico: ritmo circadiano; alerta; temperatura|Social: horarios escolares; comidas; fines de semana|Psicológico: cómo percibe cada persona sus horas; cómo organiza cada persona sus horas"
    ] },
  { t: "Teletrabajo y semana de cuatro días",
    tip: "Los estudios sobre teletrabajo dan efectos pequeños y sobre todo positivos, que dependen de la dosis, la tarea y la visibilidad. La jornada reducida recorta horas, y la semana comprimida reparte las mismas en menos días. Fan et al. (2025) hallaron mejoras con la primera, pero con empresas voluntarias y sin sorteo. La pregunta útil es para qué tareas, con qué dosis y para quién.",
    v: [
      "Teletrabajo=Trabajo a distancia realizado principalmente con medios digitales",
      "Jornada reducida=Menos horas de trabajo, habitualmente con el mismo salario",
      "Semana comprimida=Mismas horas en menos días, con jornadas más largas",
      "Ley 10/2021=Regula el trabajo a distancia cuando es regular",
      "Desconexión digital=Derecho reconocido en el artículo 88 de la Ley Orgánica 3/2018",
      "Gajendran y Harrison (2007)=Metaanálisis de 46 estudios con efectos pequeños y sobre todo positivos",
      "Bloom et al. (2015)=Ensayo con voluntarios de atención telefónica: +13 % de rendimiento y menos ascensos",
      "Bloom et al. (2024)=Ensayo de trabajo híbrido con un tercio menos de abandonos"
    ],
    g: [
      "Con más de ___ días de teletrabajo por semana empeoraba la relación con los compañeros.|2,5|1,5|4,5",
      "En el ensayo de atención telefónica, el rendimiento subió un ___ con el teletrabajo.|13 %|33 %|46 %",
      "Hacer las mismas horas en cuatro días es una semana ___.|comprimida|reducida|híbrida",
      "Los beneficios del teletrabajo en el metaanálisis de 2007 se debían en parte a una mayor ___.|autonomía|retribución|supervisión",
      "El estudio de Fan et al. (2025) es un ___.|cuasiexperimento|metaanálisis|ensayo aleatorizado"
    ],
    tf: [
      "En el ensayo híbrido de 2024, el trabajo en casa mejoró el rendimiento y los ascensos.|F|Redujo los abandonos en un tercio, sin efecto en el rendimiento ni en los ascensos.",
      "En el ensayo de 2015, quienes teletrabajaban ascendían menos a igual rendimiento.|V",
      "La semana comprimida supone trabajar menos horas con el mismo salario.|F|Eso es la jornada reducida. La comprimida mantiene las horas en menos días.",
      "La desconexión digital se reconoce en la Ley Orgánica 3/2018, y el trabajo a distancia regular, en la Ley 10/2021.|V"
    ],
    q: [
      "Una gestoría pasa de cinco días de ocho horas a cuatro días de diez, con igual sueldo. ¿Qué fórmula aplica?|Semana comprimida|Jornada reducida|Trabajo híbrido|Son las mismas 40 horas en menos días. En la jornada reducida habría menos horas.",
      "¿Por qué no puede afirmarse que la mejora hallada por Fan et al. (2025) ocurriría en cualquier empresa?|Las empresas participaron voluntariamente|Les faltaron empresas de comparación|Solo se midió la producción semanal|Hubo 12 empresas de comparación y se midió la salud, pero quizá se apuntaron las ya dispuestas a reorganizarse.",
      "Desde que teletrabaja, Iván rinde lo mismo, pero su jefe asciende a quienes ve por el pasillo. ¿Qué matiz ilustra?|La visibilidad|La dosis|La tarea|Si se asciende a quien se ve, teletrabajar puede salir caro aunque se rinda igual.",
      "Una oficina cierra los viernes, pero mantiene la misma carga de trabajo en cuatro días. ¿Qué cabe esperar?|Que la mejora se reduzca o se pierda|Que el descanso sea mayor que antes|Que la productividad suba sin costes|Importa cómo se reduce el tiempo: eliminar reuniones inútiles da descanso real, y comprimir la carga, no."
    ],
    inc: [
      "Sobre la evidencia del teletrabajo|La dosis alta mejoraba la relación con los compañeros|El ensayo de 2015 redujo a la mitad los abandonos|El metaanálisis de 2007 reunió 46 estudios|Con más de 2,5 días mejoraba la conciliación, pero empeoraba la relación con los compañeros."
    ],
    seq: [],
    cls: [
      "¿Qué fórmula de cuatro días es?|Jornada reducida: menos horas totales; fórmula estudiada por Fan et al. (2025)|Semana comprimida: mismas horas totales; jornadas más largas"
    ] },
  { t: "Lo que se espera de ti: el rol",
    tip: "El rol laboral es el conjunto de conductas que los demás esperan de quien ocupa una posición. Se transmite en un ciclo: expectativas, envío, recepción y conducta. Si falla aparecen la ambigüedad (falta información), la sobrecarga (se pide más de lo que se puede) y el conflicto (expectativas incompatibles). El conflicto puede ser intraemisor, interemisor, interrol o persona-rol.",
    v: [
      "Conjunto de rol=Personas que envían expectativas a quien ocupa una posición",
      "Persona focal=Quien ocupa la posición y recibe las expectativas",
      "Ambigüedad de rol=Falta información sobre qué se espera, con qué prioridad o criterio",
      "Sobrecarga de rol=Se espera más de lo que permiten el tiempo o los medios",
      "Conflicto intraemisor=Una misma persona pide cosas incompatibles",
      "Conflicto interemisor=Dos personas piden cosas opuestas",
      "Conflicto interrol=Chocan dos papeles de la misma persona",
      "Conflicto persona-rol=Lo que se pide choca con los propios valores"
    ],
    g: [
      "El episodio de rol fue descrito por ___.|Katz y Kahn|Trist y Bamforth|Hackman y Oldham",
      "La ambigüedad de rol se reduce ___ tareas, prioridades y criterios.|aclarando|quitando|repartiendo",
      "En la fase de ___, la persona focal percibe e interpreta lo que se espera de ella.|recepción|envío|conducta",
      "La confianza y la claridad son factores ___ del proceso de rol.|interpersonales|organizativos|personales",
      "En el conflicto de rol, las demandas son claras, pero ___.|incompatibles|insuficientes|excesivas"
    ],
    tf: [
      "El conflicto interrol se da cuando dos jefes piden cosas opuestas a la misma persona.|F|Ese es el interemisor. En el interrol chocan dos papeles de la misma persona, como el laboral y el familiar.",
      "El episodio de rol es un ciclo, porque la conducta de la persona modifica las expectativas.|V",
      "El rol enviado y el rol recibido coinciden si no hay mala voluntad.|F|Pueden no coincidir sin mala voluntad, por un fallo entre el envío y la recepción.",
      "La sobrecarga de rol se resuelve quitando tareas o añadiendo recursos.|V"
    ],
    q: [
      "El jefe de Teo le pide que revise cada informe a fondo y que entregue treinta antes de comer. ¿Qué tipo de conflicto sufre?|Intraemisor|Interemisor|Interrol|Las exigencias incompatibles vienen de la misma persona. Sería interemisor si procedieran de dos.",
      "Lucía empieza en un museo y nadie le dice qué es prioritario ni cómo se valorará su trabajo. ¿Qué problema de rol tiene?|Ambigüedad|Conflicto|Sobrecarga|Falta información. En el conflicto las demandas serían claras, pero incompatibles entre sí.",
      "A una comercial le ordenan ocultar a los clientes un defecto del producto, y ella lo considera inmoral. ¿Qué conflicto vive?|Persona-rol|Interrol|Intraemisor|Lo que se le exige choca con sus propios valores, no con otro papel suyo.",
      "Compras exige a Raúl ahorrar y Seguridad le exige renovar el material cada semana. ¿Qué medida ataca la causa?|Que ambos departamentos se pongan de acuerdo|Que Raúl haga un curso de gestión del tiempo|Que Raúl aprenda a soportar mejor la presión|El conflicto interemisor se resuelve entre quienes mandan. Un curso no concilia dos órdenes contradictorias."
    ],
    inc: [
      "Sobre los problemas de rol|La ambigüedad es un exceso de demandas claras|La sobrecarga supera los medios disponibles|El conflicto interrol enfrenta dos papeles propios|En la ambigüedad falta información sobre lo que se espera. El exceso de demandas es la sobrecarga."
    ],
    seq: [
      "El episodio de rol|El conjunto de rol forma sus expectativas>Las comunica a la persona focal>La persona focal las percibe e interpreta>Responde con su conducta"
    ],
    cls: [
      "Problema de rol|Ambigüedad: no sabe qué es prioritario; desconoce el criterio de valoración|Sobrecarga: faltan horas para lo pedido; faltan medios para lo pedido|Conflicto: dos jefes piden lo opuesto; la reunión choca con la recogida de su hija"
    ] },
  { t: "Las piezas de una organización",
    tip: "Toda organización es un sistema abierto que recibe, transforma y devuelve. Leavitt (1965) la resume en un rombo de tarea, estructura, tecnología y personas interdependientes. Mintzberg (1979) distingue cinco partes, y la confusión habitual es entre tecnoestructura, que estandariza el trabajo ajeno, y personal de apoyo, que presta servicios fuera del flujo principal. Junto a lo formal está siempre lo informal.",
    v: [
      "Sistema abierto=Recibe del entorno, transforma y devuelve productos o servicios",
      "Rombo de Leavitt=Tarea, estructura, tecnología y personas, interdependientes",
      "Cúspide estratégica=Parte que fija el rumbo general",
      "Línea media=Parte que conecta la dirección con la base",
      "Núcleo operativo=Parte que realiza el trabajo básico",
      "Tecnoestructura=Parte que diseña normas y sistemas para el trabajo de otros",
      "Personal de apoyo=Parte que presta servicios fuera del flujo principal",
      "Organización informal=Relaciones, normas e influencias que no figuran en el organigrama"
    ],
    g: [
      "La idea central del rombo de Leavitt es la ___ de sus componentes.|interdependencia|jerarquía|estandarización",
      "En una cadena de residencias, la cocina forma parte ___.|del personal de apoyo|de la tecnoestructura|del núcleo operativo",
      "En el rombo de Leavitt, el reparto de la autoridad y la comunicación corresponde a la ___.|estructura|tarea|tecnología",
      "Las versiones posteriores del rombo de Leavitt añaden el ___.|entorno|liderazgo|salario",
      "El mapa de las cinco partes de la organización es de ___.|Mintzberg|Leavitt|McGregor"
    ],
    tf: [
      "La organización informal siempre perjudica a la formal.|F|Puede ayudar o estorbar: transmite conocimiento y apoyo, pero también puede excluir o proteger abusos.",
      "Un pequeño taller puede reducirse a cúspide estratégica y núcleo operativo.|V",
      "Un club de ajedrez con junta directiva no llega a ser una organización.|F|Lo es: hay coordinación estable hacia unos fines.",
      "El organigrama indica quién firma, pero no a quién se pregunta cuando algo falla.|V"
    ],
    q: [
      "Un archivo municipal cambia las fichas de papel por un programa y solo presupuesta el programa. Surgen quejas y se habla de «resistencia». ¿Qué diría Leavitt?|Que al mover la tecnología se mueve el resto|Que la tecnología decide la forma del sistema|Que las personas deben cambiar en primer lugar|Cambian también la tarea, la estructura y las personas. Los cuatro componentes son interdependientes.",
      "En una cadena de clínicas, el equipo que diseña los protocolos que siguen todos los centros es, según Mintzberg, parte de…|la tecnoestructura|el personal de apoyo|la línea media|Estandariza el trabajo de otros. El personal de apoyo presta servicios como la cocina o la asesoría jurídica.",
      "Quienes dirigen cada centro de una cadena de residencias y hacen de enlace con la dirección general forman…|la línea media|la cúspide estratégica|la tecnoestructura|Conecta la cúspide, que es la dirección general, con el núcleo operativo.",
      "En un taller nadie supera cierto ritmo para no dejar mal al resto, aunque ningún documento lo dice. ¿Qué plano de la organización lo explica?|El informal|El formal|El estratégico|Es una norma tácita del grupo, como las que se vieron en la sala de bobinas de Hawthorne."
    ],
    inc: [
      "Sobre las partes de Mintzberg|La asesoría jurídica es tecnoestructura|La enfermería de una residencia es núcleo operativo|La dirección general es cúspide estratégica|Es personal de apoyo: presta un servicio fuera del flujo principal, sin estandarizar el trabajo ajeno."
    ],
    seq: [],
    cls: [
      "Partes de la organización|Núcleo operativo: auxiliares; enfermería|Tecnoestructura: calidad; planificación|Personal de apoyo: cocina; asesoría jurídica"
    ] }
] }
);

// SAIMAP Psicología · Psicología del Trabajo · Unidades 05–08
window.COURSE.units.push(
{ n: 5, t: "El sentido de trabajar", cap: 3, pir: "baja", mods: [
  { t: "Una idea que cambia con la historia",
    tip: "Trabajar es hacer un esfuerzo para producir bienes, prestar servicios o atender necesidades, aunque no se cobre. El empleo es más concreto: trabajo retribuido dentro de una relación reconocida. El significado del trabajo es una construcción social que cambia con la historia, y las concepciones antiguas no desaparecen, sino que conviven. La etimología informa del origen de la palabra, no de cómo se vive hoy el trabajo.",
    v: [
      "Trabajar=Esforzarse para producir bienes, prestar servicios o atender necesidades, se cobre o no",
      "Empleo=Actividad a cambio de una retribución, dentro de una relación socialmente reconocida",
      "Alienación=Situación de quien no decide qué ni cómo produce ni es dueño del resultado, según Marx",
      "Tesis de Weber=Ciertas corrientes protestantes favorecieron una mentalidad propicia al capitalismo",
      "Tripalium=Instrumento de tortura hecho con tres maderos del que deriva la palabra «trabajar»",
      "Construcción social=Significado que se aprende en la familia, la escuela y los medios y que cambia",
      "Reforma y Edad Moderna=Época en la que el trabajo se entiende como deber moral y vocación",
      "Industrialización=Época del asalariado sometido al reloj, con ingresos, explotación y conflicto"
    ],
    g: [
      "Cuidar de un padre en casa sin cobrar es trabajo, pero no es ___.|empleo|esfuerzo|servicio",
      "Weber relacionó el origen de la mentalidad capitalista con ciertas corrientes del ___.|protestantismo|catolicismo|judaísmo",
      "Que en Grecia el trabajo manual fuera impropio del ciudadano ideal es la visión de ___.|las élites|los artesanos|los campesinos",
      "El cristianismo medieval ligó el esfuerzo a la caída y a la ___.|penitencia|vocación|alienación",
      "En el siglo XX, el trabajo se concibe como vía de desarrollo personal y como ___ social.|derecho|castigo|privilegio"
    ],
    tf: [
      "Organizar un banco de alimentos como voluntaria es trabajar, aunque no sea un empleo.|V",
      "La tesis de Weber sobre la ética protestante es un hecho establecido con experimentos.|F|Es una tesis histórica influyente y discutida, no un hecho comprobado con experimentos.",
      "Las concepciones del trabajo se sustituyen: cada época elimina la idea de la anterior.|F|Las concepciones antiguas conviven con las nuevas: una misma persona puede expresar deber, necesidad y realización.",
      "En la Edad Media, los monasterios y los gremios también dieron dignidad al trabajo.|V"
    ],
    q: [
      "Julia monta piezas cuyo diseño no conoce, a un ritmo que fija otro y para un producto que no es suyo. ¿Qué concepto describe mejor su situación?|Alienación|Vocación|Penitencia|Para Marx, está alienado quien no decide qué produce ni cómo, ni es dueño del resultado.",
      "¿Qué consecuencia tiene confundir trabajo con empleo?|Se oculta el trabajo doméstico y de cuidados|Se sobrevalora el voluntariado frente al salario|Se niega el carácter social de la retribución|Si solo cuenta lo retribuido, se vuelve invisible buena parte del trabajo, en especial el doméstico y el de cuidados.",
      "¿Qué vieron ciertas corrientes protestantes en el éxito profesional, según la tesis de Weber?|Un signo de la gracia divina|Una forma de penitencia|Una amenaza para la fe|Ver en la disciplina y el éxito un signo de la gracia habría favorecido una mentalidad propicia al capitalismo.",
      "Un artesano dice que su oficio le llena, que madrugar «es lo que toca» y que cerraría si no tuviera que pagar el alquiler. ¿Qué ilustra?|La convivencia de varios significados|La alienación propia de la industria|El paso del deber a la vocación|Aparecen a la vez realización personal, deber y necesidad: las concepciones históricas conviven."
    ],
    inc: [
      "Sobre la historia de la idea de trabajo|La etimología prueba que trabajar es penoso por naturaleza|El significado del trabajo cambia con la economía y las leyes|El papel de la Reforma en el origen del capitalismo se discute|El origen de una palabra informa sobre quienes empezaron a usarla, no sobre lo que se siente hoy al trabajar."
    ],
    seq: [
      "Idea dominante del trabajo en Occidente, de la más antigua a la más reciente|Impropio del ciudadano ideal>Esfuerzo ligado a la caída y la penitencia>Deber moral y vocación>Empleo asalariado sometido al reloj>Derecho social y vía de desarrollo personal"
    ],
    cls: [] },
  { t: "Lo que da un empleo además de dinero",
    tip: "Para Jahoda, el empleo tiene una función manifiesta, los ingresos, y cinco latentes: estructura del tiempo, contacto social, propósito colectivo, estatus e identidad, y actividad regular. Su modelo predice que perderlo daña la salud mental también por la privación latente. Los datos lo apoyan, pero dejan mucho sin explicar y no prueban por sí solos la causa. Al modelo se le critica que descuida a la persona como agente y que puede idealizar cualquier empleo.",
    v: [
      "Función manifiesta=Motivo declarado para trabajar, que en Jahoda son los ingresos",
      "Funciones latentes=Las que el empleo cumple sin que nadie lo contrate para eso",
      "Pregunta de la lotería=Cuestión sobre si se seguiría trabajando tras heredar dinero suficiente",
      "Estructura del tiempo=Horarios que ordenan el día, la semana y el descanso",
      "Propósito colectivo=Participar en metas que superan las de una sola persona",
      "Contacto social=Relaciones regulares con personas de fuera de la familia",
      "Privación latente=Pérdida de los beneficios no económicos del empleo al quedarse sin él",
      "Marienthal=Pueblo austriaco golpeado por el cierre de su fábrica y estudiado en los años treinta"
    ],
    g: [
      "La función manifiesta del empleo, según Jahoda, son los ___.|ingresos|contactos|horarios",
      "En Paul et al. (2023), las funciones manifiesta y latentes explicaban en conjunto un ___ de la variación en salud mental.|19 %|9 %|81 %",
      "La pregunta de la lotería procede del estudio de ___ (1955).|Morse y Weiss|Deci y Ryan|Coch y French",
      "Tener un lugar reconocido en la sociedad corresponde a la función latente de ___.|estatus e identidad|propósito colectivo|actividad regular",
      "Una de las críticas a Jahoda es que presta poca atención a la persona como ___.|agente|paciente|consumidora"
    ],
    tf: [
      "Estar obligado a hacer cosas es, para Jahoda, una de las funciones latentes del empleo.|V",
      "La mayoría de los encuestados por Morse y Weiss dijo que dejaría de trabajar si heredara dinero suficiente.|F|La mayoría respondió que seguiría trabajando, aunque la pregunta recoge intenciones en una situación imaginaria.",
      "Como los ingresos son la función más visible, Jahoda los consideró menos importantes que las latentes.|F|Que sea la función manifiesta, la más visible, no la hace menos importante.",
      "Dos personas con el mismo sueldo pueden obtener de su empleo funciones latentes muy distintas.|V"
    ],
    q: [
      "Tras cerrar su tienda, Elvira cobra una renta igual a su antiguo sueldo, pero confunde los días y no sabe cuándo descansar. ¿Qué función ha perdido?|La estructura del tiempo|El propósito colectivo|La función manifiesta|Los ingresos se mantienen. Faltan los horarios que ordenaban el día, la semana y el descanso.",
      "¿Cuál es el principal límite de la pregunta de la lotería?|Recoge intenciones imaginadas|Mide solo el apego al sueldo|Exige una muestra sin empleo|Recoge lo que la gente dice que haría. Puede reflejar deseo de quedar bien o dificultad para imaginar otra vida.",
      "¿Qué permite concluir el estudio de Paul et al. (2023) sobre el modelo de Jahoda?|Que lo apoya, sin demostrar la causa|Que lo refuta, por explicar un 19 %|Que lo demuestra, al medir privación|La proporción es apreciable, pero es una asociación y deja un 81 % a otros factores.",
      "Un repartidor trabaja solo, con rutas imprevisibles y sin compañeros fijos. ¿Qué crítica a Jahoda ilustra?|Que puede idealizar cualquier trabajo|Que olvida la función de los ingresos|Que niega el valor del contacto social|Un puesto aislado, imprevisible y mal considerado ofrece poco contacto, poca estructura y poco estatus."
    ],
    inc: [
      "Sobre las funciones del empleo según Jahoda|Los ingresos son una de las cinco funciones latentes|El contacto social se refiere a personas ajenas a la familia|La pérdida de funciones latentes contribuye al malestar|Es la trampa típica: los ingresos son la función manifiesta, no una de las latentes."
    ],
    seq: [],
    cls: [
      "Funciones del empleo según Jahoda|Manifiesta: ingresos|Latentes: estructura del tiempo; contacto social; propósito colectivo; estatus e identidad; actividad regular"
    ] },
  { t: "Cuánto importa, qué se debe y qué se busca",
    tip: "El equipo MOW (1987) estudió el significado del trabajo en ocho países: centralidad, normas sociales, y resultados valorados y metas. La centralidad absoluta valora el trabajo en sí mismo y la relativa lo compara con otras áreas de la vida. Wrzesniewski et al. (1997) distinguen vivirlo como empleo, carrera o vocación, tres orientaciones que aparecen incluso en la misma ocupación y que no forman una escala de mejor a peor.",
    v: [
      "Centralidad absoluta=Importancia del trabajo en la vida, valorado en sí mismo",
      "Centralidad relativa=Importancia del trabajo comparada con la familia, el ocio u otras áreas",
      "Trabajo como deber=Norma que subraya lo que la persona debe a la sociedad",
      "Trabajo como derecho=Norma que subraya lo que la sociedad debe a la persona",
      "Metas expresivas=Buscar tareas interesantes, autonomía y uso de las propias capacidades",
      "Metas instrumentales=Buscar en el empleo un buen sueldo y estabilidad",
      "Orientación de carrera=Vivir el trabajo como un camino de ascenso, prestigio y logro",
      "Orientación vocacional=Vivir el trabajo como algo valioso en sí mismo y parte de la identidad"
    ],
    g: [
      "Repartir 100 puntos entre familia, trabajo, ocio, comunidad y religión mide la centralidad ___.|relativa|absoluta|normativa",
      "El estudio del equipo MOW (1987) se realizó en ___ países.|ocho|tres|veinte",
      "Buscar un horario adecuado y un entorno sin ruido es una meta ___.|de comodidad|expresiva|de desarrollo",
      "La adicción al trabajo combina exceso y ___.|compulsión|vocación|centralidad",
      "Aprender y promocionar son metas de ___.|desarrollo|comodidad|estabilidad"
    ],
    tf: [
      "Dos personas con la misma centralidad absoluta pueden tener centralidades relativas muy distintas.|V",
      "El artículo 35 de la Constitución española reconoce el derecho al trabajo, pero no el deber de trabajar.|F|Reconoce a la vez el deber de trabajar y el derecho al trabajo: ambas normas no se excluyen.",
      "Vivir el trabajo como vocación es la orientación más sana y carece de riesgos.|F|Puede llevar a aceptar peores condiciones o a poner límites con más dificultad, y las orientaciones no son una escala.",
      "Dar mucha importancia al propio oficio es compatible con desconectar de él sin esfuerzo.|V"
    ],
    q: [
      "Nora y Pilar son celadoras. Nora dice que trabaja para pagar sus viajes, y Pilar, que su puesto forma parte de quien es. ¿Qué muestran?|Empleo y vocación en una misma ocupación|Carrera y vocación en una misma ocupación|Empleo y carrera según el puesto ocupado|Para Nora es un medio de vida y para Pilar, parte de su identidad: la orientación no depende solo del puesto.",
      "¿Qué pregunta mide la centralidad absoluta?|Qué importancia tiene trabajar en su vida|Cuántos puntos de 100 da al trabajo y al ocio|Qué debe ofrecer la sociedad a quien trabaja|La absoluta valora el trabajo en sí mismo. Repartir puntos mide la relativa, y lo tercero, una norma social.",
      "Una persona opina que las empresas deberían garantizar formación y voz en las decisiones. ¿Qué dimensión del MOW expresa?|El trabajo como derecho|El trabajo como deber|La centralidad absoluta|La norma de derecho recoge lo que la sociedad debe a la persona: empleo digno, formación y voz.",
      "¿Qué dimensión estudiada por el equipo MOW ha recibido menos atención?|La identificación con los roles|La centralidad del trabajo|Las normas sobre el trabajo|Es la identificación con la tarea, la empresa, la profesión o el salario."
    ],
    inc: [
      "Sobre el significado del trabajo|La centralidad mide el apego a un puesto concreto|La centralidad cambia según la cultura y la etapa vital|Las normas de deber y de derecho no se excluyen|La centralidad es la importancia del trabajo en la vida de la persona, no de un puesto concreto."
    ],
    seq: [],
    cls: [
      "Tipo de meta laboral|Expresivas o intrínsecas: tareas interesantes; autonomía; uso de las capacidades|Económicas o instrumentales: buen sueldo; estabilidad|De desarrollo: aprender; promocionar"
    ] },
  { t: "Cuando falta el trabajo",
    tip: "El desempleo se asocia a peor bienestar psicológico y físico, y los estudios longitudinales muestran que la salud mental tiende a empeorar al perder el empleo y a mejorar al recuperarlo. Es una tendencia media, modulada por la duración, la centralidad del trabajo, los recursos de afrontamiento y la valoración de la situación. La inseguridad laboral también se asocia a peor salud y peores actitudes, aunque el despido no llegue a producirse.",
    v: [
      "Desempleo=Situación de quien no tiene empleo, lo busca y está disponible para trabajar",
      "Inseguridad laboral=Preocupación por perder el puesto o sus condiciones, aunque se conserve",
      "McKee-Ryan et al. (2005)=Reunieron 104 estudios sobre el bienestar de las personas en paro",
      "Sverke et al. (2002)=Metaanálisis sobre las consecuencias de temer por el propio puesto",
      "Selección=Hipótesis de que las personas con peor salud pierden antes el empleo",
      "Recursos de afrontamiento=Apoyo social, medios económicos, tiempo organizado y confianza en uno mismo",
      "Valoración=Modo de vivir la pérdida del empleo, como un bache o como un fracaso personal",
      "Intervención organizacional=Avisar con tiempo, informar con claridad y apoyar la recolocación"
    ],
    g: [
      "Entre las personas en paro, una mayor centralidad del trabajo se asocia a ___ malestar.|más|menos|igual",
      "El metaanálisis de ___ (2009) confirmó el deterioro de la salud mental en el desempleo.|Paul y Moser|Morse y Weiss|Meyer y Allen",
      "Para saber si el paro precede al malestar son más informativos los estudios ___.|longitudinales|transversales|de caso único",
      "La inseguridad laboral se asocia en menor grado a cambios en la ___.|conducta laboral|salud mental|actitud laboral",
      "En McKee-Ryan et al. (2005), la ___ no apareció como moderador.|cuantía de la prestación|duración del desempleo|centralidad del trabajo"
    ],
    tf: [
      "Al recuperar un empleo, la salud mental tiende a mejorar.|V",
      "Como la peor salud puede preceder al despido, el efecto del paro queda explicado por la selección.|F|La selección existe, pero no basta para explicar la diferencia que muestran los estudios longitudinales.",
      "Que la prestación no fuera un moderador demuestra que la ayuda económica no influye en el malestar.|F|El análisis puede ser poco sensible, y la estrechez económica figura entre los factores asociados al malestar.",
      "Una plantilla que pasa meses oyendo rumores de cierre ya sufre un riesgo psicosocial.|V"
    ],
    q: [
      "Dos compañeros son despedidos a la vez. Hugo vivía para la fábrica y se aísla por vergüenza. Inés mantiene horarios y amistades. ¿Qué factor protege a Inés?|Sus recursos de afrontamiento|Su mayor centralidad laboral|La menor duración de su paro|El apoyo social y el tiempo organizado son recursos que protegen. Una centralidad alta se asocia a más malestar.",
      "Un servicio de orientación trabaja solo la actitud de las personas despedidas por un cierre de fábrica. ¿Qué riesgo corre?|Reducir a lo personal un problema colectivo|Aumentar la selección por mala salud previa|Sobrevalorar el papel de las organizaciones|La orientación ayuda a afrontar el paro, pero hacen falta también los niveles de organización y sociedad.",
      "¿Cuál de estas medidas corresponde al nivel de la organización?|Apoyar la recolocación|Entrenar la búsqueda de empleo|Ofrecer protección económica|Entrenar la búsqueda corresponde al nivel de la persona, y la protección económica, al de la sociedad.",
      "Una persona sin empleo acaba de jubilarse y no busca trabajo. ¿Está en situación de desempleo?|No, porque no lo busca|Sí, porque no tiene empleo|Sí, si conserva la salud|El desempleo exige no tener empleo, buscarlo y estar disponible para trabajar."
    ],
    inc: [
      "Sobre el desempleo y la salud mental|Toda persona en paro acaba desarrollando problemas|La duración influye en la relación con la salud mental|También se observa un peor bienestar físico|El daño es una tendencia media: no todas las personas en paro desarrollan problemas, y el paro no es un trastorno."
    ],
    seq: [],
    cls: [
      "Nivel de intervención ante el desempleo|Persona: mantener rutinas y contactos; revisar la culpa excesiva|Organización: avisar con tiempo; informar con claridad|Sociedad: empleo de calidad; servicios de orientación"
    ] }
] },
{ n: 6, t: "Lo que sentimos hacia el trabajo", cap: 3, pir: "media", mods: [
  { t: "Estar satisfecho",
    tip: "La satisfacción laboral es un estado emocional positivo que resulta de valorar el propio trabajo (Locke, 1976): una actitud, no una conducta. Puede medirse de forma global o por facetas. Su correlación corregida con el rendimiento es de 0,30 (Judge et al., 2001): positiva y moderada, con un 9 % de varianza compartida y sin causalidad demostrada. La relación es más fuerte en los trabajos complejos.",
    v: [
      "Satisfacción laboral=Estado emocional positivo que resulta de valorar el propio trabajo (Locke, 1976)",
      "Medida global=Pregunta por el trabajo en conjunto, sin separar aspectos",
      "Medida por facetas=Divide el trabajo en aspectos como tarea, sueldo o supervisión",
      "JDI=Instrumento con cinco facetas: tarea, sueldo, promoción, supervisión y compañeros",
      "MSQ=Instrumento que ofrece puntuación intrínseca, extrínseca y general",
      "S20/23=Cuestionario en español de Meliá y Peiró, con 23 ítems",
      "Varianza compartida=Cuadrado de la correlación, un 9 % cuando esta vale 0,30",
      "Tercera variable=Factor, como un buen diseño del puesto, que mejora satisfacción y rendimiento"
    ],
    g: [
      "Judge et al. (2001) hallaron una correlación corregida entre satisfacción y rendimiento de ___.|0,30|0,09|0,54",
      "La satisfacción laboral es una ___, con una parte evaluativa y otra afectiva.|actitud|conducta|aptitud",
      "La relación entre satisfacción y rendimiento es más fuerte en los trabajos ___.|complejos|repetitivos|manuales",
      "Según Judge et al. (2010), la relación entre sueldo y satisfacción es ___.|débil|fuerte|negativa",
      "Para intervenir, informan más las medidas de satisfacción ___.|por facetas|globales|de conjunto"
    ],
    tf: [
      "Parte de la satisfacción es relativamente estable: hay personas que tienden a estar más satisfechas en empleos distintos.|V",
      "Una correlación de 0,30 significa que la satisfacción explica el 30 % del rendimiento.|F|La varianza compartida es el cuadrado de la correlación: un 9 %. Además, no indica qué causa qué.",
      "Rendir bien y que se reconozca puede ser una causa de la satisfacción.|V",
      "El absentismo y la dimisión son componentes de la satisfacción laboral.|F|Son conductas con muchas otras causas posibles, y la satisfacción es una actitud."
    ],
    q: [
      "Una consultora asegura que subir la satisfacción de la plantilla aumentará el rendimiento «porque la correlación es de 0,30». ¿Qué objeción es la correcta?|La correlación no aclara qué causa qué|La correlación es demasiado baja para ser real|La correlación solo vale en cadenas de montaje|La relación es real y moderada, pero caben la causa inversa, la influencia mutua y una tercera variable.",
      "Un hospital quiere saber si el descontento viene de los turnos, del sueldo o de la supervisión. ¿Qué medida necesita?|Una medida por facetas|Una medida global|Una medida de absentismo|Las facetas muestran qué aspecto falla. Se puede puntuar bien en conjunto y estar muy descontento con uno.",
      "¿Por qué la relación con el rendimiento es más débil en una cadena de ritmo fijo?|La máquina deja poco margen a la persona|La plantilla suele estar siempre insatisfecha|El rendimiento no se puede medir con fiabilidad|Si la máquina marca la producción, las diferencias individuales apenas se notan.",
      "¿Con qué se relaciona la satisfacción de forma modesta?|Con menos absentismo y rotación|Con menos edad y experiencia|Con más ausencias y dimisiones|También se relaciona con el bienestar, y por eso merece cuidarse aunque no aumente la producción."
    ],
    inc: [
      "Sobre la satisfacción laboral|El sueldo es su determinante más potente|Incluye una parte evaluativa y otra afectiva|Influye la diferencia entre lo esperado y lo obtenido|La relación del sueldo con la satisfacción es débil (Judge et al., 2010), aunque un salario insuficiente sí importa."
    ],
    seq: [],
    cls: [
      "Qué mide cada instrumento de satisfacción|JDI: faceta de promoción; faceta de supervisión; faceta de compañeros|MSQ: satisfacción intrínseca; satisfacción extrínseca; satisfacción general"
    ] },
  { t: "Vínculos, pactos y justicia",
    tip: "El compromiso organizacional tiene tres componentes: afectivo (quiero quedarme), de continuidad (me costaría irme) y normativo (debo quedarme). El contrato psicológico reúne creencias sobre obligaciones mutuas: su ruptura es percibir un incumplimiento, y la violación, la reacción emocional intensa que puede seguir. La justicia organizacional puede ser distributiva, procedimental, interpersonal o informativa.",
    v: [
      "Compromiso afectivo=Vínculo por apego e identificación con la organización",
      "Compromiso de continuidad=Vínculo por los costes de marcharse y la falta de alternativas",
      "Compromiso normativo=Vínculo por el sentido de obligación de quedarse",
      "Contrato psicológico=Creencias de la persona sobre las obligaciones mutuas con la organización",
      "Violación del contrato=Ira, decepción o sensación de traición que puede seguir a una ruptura",
      "Justicia distributiva=Percepción de que el reparto es equitativo",
      "Justicia procedimental=Percepción de que se decide con criterios coherentes, sin sesgos y con voz",
      "Justicia interpersonal=Percepción de que se trata a las personas con respeto"
    ],
    g: [
      "«No me voy porque perdería la antigüedad» expresa compromiso ___.|de continuidad|normativo|afectivo",
      "El componente del compromiso que mejor se asocia con el rendimiento y la asistencia es el ___.|afectivo|normativo|de continuidad",
      "El contrato psicológico ___ es abierto, duradero y basado en la lealtad.|relacional|transaccional|distributivo",
      "El concepto de contrato psicológico fue desarrollado por ___.|Denise Rousseau|Marie Jahoda|Peter Warr",
      "Dar explicaciones sinceras y a tiempo corresponde a la justicia ___.|informativa|interpersonal|distributiva"
    ],
    tf: [
      "Una misma persona puede puntuar alto en los tres componentes del compromiso.|V",
      "En Zhao et al. (2007), la ruptura del contrato psicológico se asoció también a la rotación real.|F|Se asoció a todos los resultados estudiados salvo la rotación real: querer irse no basta si no hay adónde ir.",
      "El contrato psicológico es el anexo escrito en el que la empresa detalla sus promesas.|F|Son creencias de la persona, no están escritas y puede que la empresa ni las conozca.",
      "Colquitt et al. señalan la confianza como mediadora entre la justicia y las conductas laborales.|V"
    ],
    q: [
      "A Berta le pagaron el curso de especialización y, aunque tiene ofertas mejores, cree que no estaría bien marcharse ahora. ¿Qué compromiso predomina?|Normativo|Afectivo|De continuidad|La retiene un sentido de obligación. No alega apego ni los costes de marcharse.",
      "A Saúl le prometieron de palabra un traslado que no llega. Constata que la empresa no ha cumplido, sin enfado alguno. ¿Qué ha ocurrido?|Una ruptura sin violación|Una violación sin ruptura|Una ruptura del contrato legal|La ruptura es percibir el incumplimiento. La violación es la reacción emocional intensa que puede seguir.",
      "Un equipo considera correcta la cuantía de los pluses, pero denuncia que se fijó con criterios distintos para cada persona. ¿Qué justicia falla?|La procedimental|La distributiva|La interpersonal|El reparto se acepta. Falla el modo de decidir, que debe ser coherente y sin sesgos.",
      "¿Cómo debe entenderse la renuncia silenciosa?|Limitarse a lo pactado, sin esfuerzos extra|Incumplir las tareas pactadas sin avisar|Abandonar el puesto sin comunicarlo antes|Es un nombre nuevo para una conducta conocida (Serenko, 2023). No es, por sí sola, un incumplimiento."
    ],
    inc: [
      "Sobre el compromiso organizacional|Es lo mismo que el engagement con la tarea|Hace más probable permanecer en la organización|El de continuidad crece si faltan alternativas|El compromiso vincula con la organización, y el engagement, con la propia actividad."
    ],
    seq: [],
    cls: [
      "Componente del compromiso|Afectivo: quiero quedarme; identificación con la organización|De continuidad: me costaría irme; falta de alternativas|Normativo: debo quedarme; sentido de obligación"
    ] },
  { t: "Las vitaminas de Warr",
    tip: "Warr (1987) compara el entorno laboral con las vitaminas: la carencia perjudica, pero el exceso actúa de dos modos. Las CE (dinero, seguridad física y posición social valorada) se estabilizan en una meseta, y las AD (control, habilidades, demandas, variedad, claridad y contacto) bajan con el exceso. La idea práctica es que más no siempre es mejor, aunque las pruebas de la parte descendente son desiguales.",
    v: [
      "Vitaminas CE=Características de efecto constante: el bienestar sube y se queda en una meseta",
      "Vitaminas AD=Características con decremento adicional: en exceso, el bienestar baja",
      "Meseta=Tramo en que aumentar una característica ya no mejora el bienestar",
      "Posición social valorada=Característica cuya falta daña, pero cuyo prestigio no resulta tóxico",
      "Exceso de control=Tener que decidirlo todo, en el extremo alto de una característica AD",
      "Exceso de variedad=Dispersión, el extremo opuesto a la monotonía",
      "Exceso de claridad=Entorno rígido y previsible",
      "Exceso de contacto social=Falta de intimidad, el extremo opuesto al aislamiento"
    ],
    g: [
      "En el modelo de Warr, el dinero es una vitamina de tipo ___.|CE|AD|AB",
      "La lista original de Warr tenía ___ características.|nueve|doce|cinco",
      "El exceso de demandas externas lleva a la ___.|sobrecarga|monotonía|dispersión",
      "Según Killingsworth et al. (2023), el estancamiento del bienestar con la renta solo aparece en el grupo ___.|menos feliz|más feliz|más rico",
      "La parte de la curva de Warr con pruebas más desiguales es la ___.|descendente|ascendente|horizontal"
    ],
    tf: [
      "El uso de habilidades es de tipo AD: va del desaprovechamiento a la exigencia continua.|V",
      "Según Warr, un exceso de seguridad física acaba perjudicando la salud mental.|F|La seguridad física es de tipo CE: su falta daña, pero la seguridad no sobra.",
      "Warr amplió su lista con el apoyo de la supervisión, las perspectivas de carrera y la equidad.|V",
      "El modelo de Warr fija en qué punto exacto empieza a dañar cada vitamina AD.|F|No fija dónde está el punto óptimo, que varía entre personas y puestos."
    ],
    q: [
      "Óscar pasó de no decidir nada a decidir solo hasta en las emergencias, y ahora está agotado. ¿Qué haría quien aplique el modelo de Warr?|Ajustar la dosis de control|Devolverle al puesto inicial|Aumentar más su autonomía|El control es AD: daña tanto la carencia como el exceso. La solución es ajustar la dosis, no volver al inicio.",
      "¿Qué trío contiene solo características de tipo CE?|Dinero, seguridad física y posición valorada|Dinero, claridad del entorno y seguridad física|Posición valorada, control y contacto social|Son las tres CE de la lista original. La claridad, el control y el contacto social son de tipo AD.",
      "¿Qué límite del modelo señala que las características se estudian por separado?|Que en la realidad se combinan|Que las CE resultan tóxicas|Que el dinero no es medible|De esas combinaciones se ocupan otros modelos, como los de estrés y bienestar de unidades posteriores.",
      "¿Qué aporta el trabajo de Killingsworth, Kahneman y Mellers (2023)?|Prudencia al fijar una meseta del dinero|Una prueba directa del modelo de Warr|La confirmación del tope de 75.000 dólares|Trata de la renta en general: en la mayoría, el bienestar sigue subiendo con el logaritmo del ingreso."
    ],
    inc: [
      "Sobre el modelo vitamínico de Warr|El dinero empieza a dañar a partir de cierto nivel|La carencia de cualquier característica perjudica|La dosis adecuada depende del punto de partida|El dinero es de tipo CE: deja de sumar, pero no perjudica. Es la trampa PIR típica."
    ],
    seq: [],
    cls: [
      "Tipo de vitamina laboral|CE: dinero; seguridad física; posición social valorada|AD: oportunidad de control; variedad; demandas externas; claridad del entorno; contacto social"
    ] },
  { t: "Edad, valores y generaciones",
    tip: "Los valores laborales (intrínsecos, extrínsecos, sociales y de prestigio) importan según lo que ofrece el entorno: es el ajuste persona-entorno. La edad influye en las prioridades, pero las diferencias entre generaciones son pequeñas o nulas (Costanza et al., 2012). Además, hablar de generaciones mezcla tres efectos, edad, periodo y cohorte, que una encuesta de un solo momento no puede separar.",
    v: [
      "Valores intrínsecos=Dar importancia al interés, la autonomía y el crecimiento",
      "Valores extrínsecos=Dar importancia al sueldo y la seguridad",
      "Ajuste persona-entorno=Encaje de alguien con el puesto, la organización, el grupo o el supervisor",
      "Atracción-selección-desgaste=Modelo de Schneider (1987) sobre por qué la plantilla se homogeneiza",
      "Efecto de edad=Cambios ligados al momento vital de la persona",
      "Efecto de periodo=Sucesos que afectan a todos a la vez, como una pandemia",
      "Efecto de cohorte=Huella común de haber nacido y crecido en una misma época",
      "Edadismo=Formar menos a los mayores o desconfiar de los jóvenes por sus años"
    ],
    g: [
      "Kristof-Brown et al. (2005) distinguieron ___ formas de ajuste.|cuatro|tres|seis",
      "La influencia y el reconocimiento son valores laborales ___.|de prestigio|sociales|intrínsecos",
      "Que una pandemia extienda el teletrabajo en toda la población es un efecto de ___.|periodo|cohorte|edad",
      "Según Schneider (1987), con el tiempo la plantilla se vuelve más ___.|homogénea|diversa|inestable",
      "Si se conocen la edad y el año, queda fijada la ___.|cohorte|carrera|centralidad"
    ],
    tf: [
      "Se puede encajar bien con el puesto y con el grupo, pero no con la organización.|V",
      "El metaanálisis de Costanza et al. (2012) halló grandes diferencias de compromiso entre generaciones.|F|Halló diferencias pequeñas o nulas en satisfacción, compromiso e intención de irse.",
      "Seguir a las mismas personas durante años elimina la confusión entre edad, periodo y cohorte.|F|Ayuda, pero no la elimina: si se conocen la edad y el año, la cohorte queda fijada.",
      "Decir que alguien «no encaja aquí» puede ocultar un sesgo en la selección.|V"
    ],
    q: [
      "Un estudio ficticio halla que quienes empezaron a trabajar en plena crisis siguen siendo más cautos décadas después que otras promociones. ¿Qué efecto sugiere?|De cohorte|De periodo|De edad|Es la huella de una época de entrada compartida, como incorporarse al mercado laboral durante una crisis.",
      "A Marina le gustan sus tareas y sus compañeros, pero choca con la manera de mandar de su jefe directo. ¿Qué ajuste falla?|Con el supervisor|Con la organización|Con el grupo|Kristof-Brown et al. distinguen ajuste al puesto, a la organización, al grupo y al supervisor.",
      "¿Qué riesgo implica el proceso de atracción, selección y desgaste?|Perder diversidad de ideas|Aumentar los conflictos|Reducir la convivencia|La homogeneidad facilita la convivencia, pero puede reducir la diversidad de ideas.",
      "¿Qué resulta más útil que recurrir a etiquetas generacionales?|Preguntar a cada persona qué valora|Diseñar un puesto distinto por cohorte|Agrupar la plantilla por tramos de edad|Las etiquetas tienen fronteras arbitrarias y pueden alimentar el edadismo."
    ],
    inc: [
      "Sobre la edad y los valores laborales|La edad permite predecir qué quiere cada persona|Al principio de la carrera suele pesar más aprender|Más tarde puede ganar peso transmitir la experiencia|Son tendencias medias con mucha variación: ni la edad ni el género permiten adivinar qué quiere alguien."
    ],
    seq: [
      "Cómo se homogeneiza una plantilla según Schneider (1987)|Las personas se acercan a organizaciones afines>La organización elige a quienes encajan>Quienes no encajan se marchan>La plantilla se vuelve más homogénea"
    ],
    cls: [
      "Tipo de valor laboral|Intrínsecos: interés; autonomía; crecimiento|Extrínsecos: sueldo; seguridad|De prestigio: influencia; reconocimiento"
    ] }
] },
{ n: 7, t: "Qué nos mueve a trabajar", cap: 4, pir: "alta", mods: [
  { t: "Teorías de las necesidades",
    tip: "Las teorías de contenido preguntan qué motiva, y las de proceso, cómo se decide, compara y persiste. Maslow ordenó cinco necesidades, pero los datos apenas respaldan ese orden. Alderfer las redujo a tres (ERG) y añadió la frustración-regresión. McClelland describió tres motivos aprendidos, logro, afiliación y poder, y Atkinson predijo que quien tiene una necesidad de logro superior a su miedo al fracaso prefiere dificultad intermedia.",
    v: [
      "Motivación laboral=Fuerzas que inician, dirigen, dan intensidad y mantienen la conducta de trabajo",
      "Teorías de contenido=Preguntan qué motiva y responden con listas de necesidades o factores",
      "Teorías de proceso=Preguntan cómo se llega a decidir, comparar y persistir",
      "ERG=Siglas de las tres necesidades de Alderfer: existencia, relación y crecimiento",
      "Frustración-regresión=Al bloquearse una necesidad superior, gana peso otra más básica",
      "Motivo de logro=Deseo aprendido de superar un criterio de excelencia",
      "Motivo de afiliación=Búsqueda de relaciones cordiales y aceptación",
      "Motivo de poder=Deseo aprendido de influir en otras personas"
    ],
    g: [
      "Según McClelland, los motivos de logro, afiliación y poder son ___.|aprendidos|innatos|jerárquicos",
      "Quien hace una tarea porque le interesa por sí misma tiene motivación ___.|intrínseca|extrínseca|introyectada",
      "Según Atkinson, con alta necesidad de logro y poco miedo al fracaso se eligen tareas de dificultad ___.|intermedia|máxima|mínima",
      "En la teoría ERG, la G corresponde a la necesidad de ___.|crecimiento|existencia|relación",
      "Wahba y Bridwell (1976) hallaron poco apoyo a la ___ de Maslow en contextos laborales.|jerarquía|autonomía|regresión"
    ],
    tf: [
      "La motivación no se observa directamente: se infiere de la elección, el esfuerzo y la persistencia.|V",
      "Maslow dibujó en 1943 la pirámide con la que hoy se representa su teoría.|F|Describió una jerarquía, pero el dibujo de la pirámide no es suyo.",
      "Alderfer sostiene que solo una necesidad puede estar activa en cada momento.|F|Su teoría ERG admite que varias necesidades estén activas a la vez.",
      "Una persona con motivo de afiliación alto puede evitar decisiones que enfrenten al equipo.|V"
    ],
    q: [
      "A Fermín le niegan durante años los proyectos con los que quería aprender. Deja de pedirlos y se vuelca en su grupo de compañeros. ¿Qué concepto lo explica?|Frustración-regresión|Motivo de afiliación|Autorrealización|Para Alderfer, si no se satisface el crecimiento, aumenta el peso de una necesidad más básica, como la relación.",
      "Una comercial con mucha necesidad de logro y poco miedo al fracaso elige a qué cliente visitar. ¿A cuál prefiere según Atkinson?|Al que duda y exige preparar bien la visita|Al que compra siempre, sin ningún esfuerzo|Al que nunca ha querido recibir a nadie|Lo muy fácil no tiene mérito y en lo casi imposible apenas hay opciones de éxito.",
      "¿Qué distingue a McClelland de Maslow?|Propone motivos aprendidos, no una escalera|Propone cinco niveles, no tres motivos|Propone necesidades innatas, no aprendidas|Los tres motivos pesan de forma distinta en cada persona y no forman una jerarquía.",
      "¿Cuál es el punto débil de las teorías de las necesidades?|La predicción de la conducta|La descripción de las necesidades|La atención a las diferencias|Saber qué valora alguien no dice cuánto se esforzará mañana ni en qué tarea."
    ],
    inc: [
      "Sobre las teorías de las necesidades|El orden de Maslow está bien respaldado en el trabajo|Alderfer trabaja con tres necesidades en lugar de cinco|El motivo de logro se asocia a querer información sobre cómo va|La revisión de Wahba y Bridwell (1976) halló poco apoyo: se pueden buscar a la vez seguridad, compañía y sentido."
    ],
    seq: [
      "Orden de las necesidades propuesto por Maslow, de la más básica a la superior|Fisiológicas>De seguridad>Sociales>De estima>De autorrealización"
    ],
    cls: [
      "Motivo de McClelland que se refleja en la conducta|Logro: prefiere retos realistas; pide información sobre cómo va|Afiliación: cuida el ambiente; evita decisiones que enfrenten|Poder: busca influir; quiere puestos desde los que decidir"
    ] },
  { t: "Herzberg a examen",
    tip: "Herzberg separó los factores motivadores, ligados al contenido de la tarea, de los de higiene, ligados al contexto. Lo contrario de la insatisfacción es la no insatisfacción, y lo contrario de la satisfacción, la no satisfacción. La crítica central es que el resultado depende del método de incidentes críticos (House y Wigdor, 1967). Como orientación práctica, impulsó el enriquecimiento del puesto.",
    v: [
      "Teoría bifactorial=Satisfacción e insatisfacción son dos dimensiones, no dos extremos de una línea",
      "Factores motivadores=Aspectos del contenido de la tarea que producen satisfacción",
      "Factores de higiene=Aspectos del contexto que evitan la insatisfacción",
      "Incidentes críticos=Técnica de contar episodios especialmente buenos o malos en el trabajo",
      "No insatisfacción=Lo máximo que se alcanza al mejorar solo el contexto del trabajo",
      "No satisfacción=Lo contrario de la satisfacción en la teoría de Herzberg",
      "House y Wigdor (1967)=Criticaron que el resultado de Herzberg dependía del método",
      "Enriquecimiento del puesto=Dar más control, responsabilidad y oportunidades de logro"
    ],
    g: [
      "Para Herzberg, lo contrario de la satisfacción es la ___.|no satisfacción|insatisfacción|no insatisfacción",
      "La supervisión y la política de la empresa son factores de ___.|higiene|motivación|contenido",
      "Los entrevistados por Herzberg y su equipo eran ingenieros y ___.|contables|enfermeros|vendedores",
      "Los factores motivadores se vinculan al ___ de la tarea.|contenido|contexto|horario",
      "La crítica de House y Wigdor (1967) se apoya en que al recordar atribuimos lo malo ___.|al entorno|a nosotros|al azar"
    ],
    tf: [
      "La responsabilidad y el avance son factores motivadores en la teoría de Herzberg.|V",
      "Según Herzberg, mejorar las condiciones de trabajo basta para que la plantilla se sienta satisfecha.|F|Las condiciones son un factor de higiene: su mejora lleva, como mucho, a la no insatisfacción.",
      "Herzberg demostró que los factores motivadores elevan el rendimiento.|F|La teoría explica sobre todo satisfacción. Que de ahí se siga más rendimiento no queda demostrado.",
      "Una subida de sueldo puede vivirse como reconocimiento, lo que cuestiona la separación de Herzberg.|V"
    ],
    q: [
      "Una clínica renueva el mobiliario, ordena los turnos y sube el sueldo. Según Herzberg, ¿qué cabe esperar?|Menos quejas, pero no entusiasmo|Más satisfacción, pero igual queja|Más logro, pero menos cooperación|Son factores de higiene: reducen la insatisfacción. Para satisfacer habría que tocar el trabajo mismo.",
      "¿Cuál es la crítica central a los datos de Herzberg?|Que dependen de cómo se preguntó|Que proceden de un solo trabajador|Que ignoran los factores de contexto|Al recordar, nos atribuimos lo bueno y cargamos lo malo al entorno, y eso ya podría producir dos listas.",
      "Siguiendo a Herzberg, ¿qué cambio busca la satisfacción de una gestora?|Llevar sus expedientes de principio a fin|Tener un despacho con mejor climatización|Cobrar el mismo plus que sus compañeras|Dar control y responsabilidad actúa sobre el contenido. El despacho y el plus pertenecen al contexto.",
      "¿Qué queda hoy de la teoría bifactorial?|Su orientación práctica sobre el puesto|Su descripción de dos sistemas separados|Su demostración del efecto en el rendimiento|Como descripción de dos sistemas queda poco, pero desplazó la atención hacia el trabajo mismo."
    ],
    inc: [
      "Sobre la teoría de Herzberg|Que el sueldo sea higiene lo convierte en secundario|Da poca importancia a las diferencias entre personas|El logro y el reconocimiento son factores motivadores|La propia teoría avisa de que, si el contexto falla, hay insatisfacción: el sueldo no se sustituye con ánimos."
    ],
    seq: [],
    cls: [
      "Factores según Herzberg|Higiene: sueldo; supervisión; política de la empresa; condiciones de trabajo|Motivadores: logro; reconocimiento; responsabilidad; avance; el propio trabajo"
    ] },
  { t: "Calcular, comparar y juzgar",
    tip: "En la teoría de Vroom, la motivación es el producto de expectativa (esfuerzo y rendimiento), instrumentalidad (rendimiento y resultado) y valencia (atractivo del resultado): si una vale cero, el producto es cero. Sirve para diagnosticar, aunque multiplicar no predice claramente mejor que los componentes por separado. Adams añade la comparación: se juzga la proporción percibida entre lo que se recibe y lo que se aporta frente a un referente.",
    v: [
      "Expectativa=Probabilidad percibida de que el esfuerzo lleve a rendir bien",
      "Instrumentalidad=Creencia de que rendir bien llevará a un resultado determinado",
      "Valencia=Atractivo que se anticipa de un resultado",
      "Teoría VIE=Propuesta de Vroom (1964) que multiplica tres creencias",
      "Teoría de la equidad=Propuesta de Adams sobre la comparación de razones con otra persona",
      "Referente=Persona con la que se compara la propia razón de resultados y aportaciones",
      "Reinterpretación=Reducir la inequidad pensando «él tiene más experiencia»",
      "Van Eerde y Thierry (1996)=Metaanálisis de 77 estudios sobre la teoría de las expectativas"
    ],
    g: [
      "«Si lo consigo, ¿me lo reconocerán?» es la pregunta de la ___.|instrumentalidad|expectativa|valencia",
      "Con expectativa 0,5, instrumentalidad 0,8 y valencia 5, el producto de Vroom es ___.|2|4|6,3",
      "Una expectativa baja pide sobre todo ___.|formación y medios|cumplir lo prometido|cambiar el premio",
      "En la equidad de Adams no cuenta la cantidad absoluta, sino la proporción ___.|percibida|pactada|media",
      "Según Adams, también puede sentir malestar quien sale ___ en la comparación.|favorecido|empatado|ignorado"
    ],
    tf: [
      "En el modelo de Vroom, una valencia muy alta compensa una instrumentalidad nula.|F|Los tres componentes se multiplican: si uno vale cero, el producto es cero.",
      "Los componentes de la teoría VIE por separado predicen tan bien como su producto, o mejor.|V",
      "Según Adams, quien gana más que su referente se sentirá siempre mejor tratado que él.|F|Cuenta la razón entre lo recibido y lo aportado: ganar más con muchas más horas puede vivirse como injusto.",
      "Cambiar de referente es una reacción posible ante la inequidad.|V"
    ],
    q: [
      "Aitor sabe que alcanzará el objetivo y desea la prima, pero el año pasado no se pagó a nadie. ¿Qué componente conviene reforzar?|La instrumentalidad|La expectativa|La valencia|Duda de que rendir lleve a la prima. Hay que cumplir lo prometido, por ejemplo con criterios por escrito.",
      "Eva recibe 1.200 euros por 20 horas semanales y Raúl, 1.750 por 35 en un puesto igual. Según Adams, ¿quién puede sentirse peor tratado?|Raúl, porque su razón es de 50 frente a 60|Eva, porque cobra 550 euros menos|Ninguno, porque ocupan el mismo puesto|1.200 entre 20 son 60, y 1.750 entre 35 son 50. Raúl gana más, pero su proporción es menor.",
      "A Candela le ofrecen formación, pero sigue sin esforzarse: cree que lo logrará y que la premiarán, y el premio no le interesa. ¿Qué falla?|La valencia|La expectativa|La instrumentalidad|Tiene la confianza y cree en la promesa. El resultado carece de atractivo: hay que preguntar qué valora.",
      "Si rendir más trae una prima deseada y también cansancio, ¿cómo se calcula la motivación?|Se suman los I × V y se multiplica por E|Se suman E, I y V de cada resultado|Se multiplica E solo por el mejor I × V|Con varios resultados, se suman sus productos I × V antes de multiplicar por la expectativa."
    ],
    inc: [
      "Sobre la teoría de las expectativas|Sus números miden una cantidad real de motivación|Sirve para diagnosticar dónde conviene intervenir|Sus correlaciones son más bajas de lo que se creía|Los números sirven para ordenar las preguntas y decidir dónde intervenir, no para medir la motivación real."
    ],
    seq: [
      "Cálculo de la motivación cuando rendir tiene varios resultados|Estimar la instrumentalidad y la valencia de cada resultado>Multiplicar ambas en cada resultado>Sumar los productos>Multiplicar la suma por la expectativa>Interpretar dónde conviene intervenir"
    ],
    cls: [
      "Componente de la teoría de Vroom|Expectativa: une esfuerzo y rendimiento; mejora con formación y medios|Instrumentalidad: une rendimiento y resultado; mejora al cumplir lo prometido|Valencia: atractivo del resultado; exige preguntar qué se valora"
    ] },
  { t: "Metas y motivación autónoma",
    tip: "Las metas específicas y difíciles hacen rendir más que las vagas si hay capacidad, compromiso e información sobre el progreso, aunque pueden estrechar la atención o fomentar conductas poco éticas. La autodeterminación distingue tipos de motivación: las regulaciones externa e introyectada son controladas, y la identificada, la integrada y la intrínseca, autónomas. La frontera decisiva está entre evitar la culpa y valorar lo que se hace.",
    v: [
      "Establecimiento de metas=Teoría de Locke y Latham sobre los objetivos específicos y difíciles",
      "Metas de aprendizaje=Piden encontrar estrategias y convienen en tareas nuevas y complejas",
      "Regulación externa=Actuar para lograr un premio o evitar una sanción",
      "Regulación introyectada=Actuar para evitar la culpa o buscar aprobación",
      "Regulación identificada=Actuar porque se acepta y valora la actividad",
      "Regulación integrada=Actuar porque la actividad forma parte de quien se es",
      "Autonomía=Actuar con sensación de voluntad propia, no trabajar a solas",
      "Desmotivación=No ver sentido a la tarea y hacerla por inercia o no hacerla"
    ],
    g: [
      "La frontera entre motivación controlada y autónoma está entre la regulación introyectada y la ___.|identificada|externa|intrínseca",
      "Las tres necesidades básicas de Deci y Ryan son autonomía, competencia y ___.|relación|logro|seguridad",
      "Las metas individuales centradas en el propio resultado ___ al grupo interdependiente.|perjudican|benefician|no afectan",
      "Ordóñez et al. (2009) advierten de que las metas pueden favorecer conductas poco ___.|éticas|rápidas|visibles",
      "Además de capacidad e información sobre el progreso, las metas necesitan ___ con ellas.|compromiso|diversión|competencia"
    ],
    tf: [
      "Una tarea pesada puede hacerse con motivación autónoma si se comparte su valor.|V",
      "La regulación introyectada es autónoma porque la presión procede de la propia persona.|F|Es controlada: se actúa para evitar la culpa o buscar aprobación, no porque se valore la actividad.",
      "En Kleingeld et al. (2011), las metas específicas y difíciles superaron a las vagas también en los grupos.|V",
      "En tareas nuevas y complejas, lo más eficaz es exigir un resultado alto desde el principio.|F|Exigir un resultado puede bloquear. Suelen funcionar mejor las metas de aprendizaje."
    ],
    q: [
      "Un conductor revisa los frenos cada mañana porque se sentiría culpable si no lo hiciera. ¿Qué regulación muestra?|Introyectada|Identificada|Externa|Le mueve evitar la culpa. Sería identificada si lo hiciera por considerar importante la seguridad.",
      "Una bibliotecaria cataloga donaciones, tarea que le aburre, porque cree valioso que el barrio acceda a ellas. ¿Qué regulación es?|Identificada|Intrínseca|Introyectada|Acepta y valora el propósito. No le mueve el disfrute de la tarea ni la culpa.",
      "Un servicio telefónico exige solo llamadas breves y quedan muchos problemas sin resolver. ¿Qué límite de las metas ilustra?|El estrechamiento de la atención|La falta de una meta específica|El exceso de metas de aprendizaje|La meta es específica, pero está mal elegida: concentra la atención en lo que mide y descuida el resto.",
      "¿Qué ayuda a que una tarea poco grata se haga con motivación autónoma?|Explicar las razones y dar margen de elección|Añadir una sanción clara si no se realiza|Apelar a la culpa de quien la descuide|También ayuda reconocer las dificultades. Sanción y culpa remiten a formas de motivación controlada."
    ],
    inc: [
      "Sobre la teoría de la autodeterminación|La autonomía consiste en trabajar a solas|La regulación externa es motivación controlada|La regulación integrada es motivación autónoma|Autonomía es actuar con sensación de voluntad propia, no trabajar sin compañía."
    ],
    seq: [
      "Continuo de regulación, de menos a más autodeterminada|Desmotivación>Regulación externa>Regulación introyectada>Regulación identificada>Regulación integrada>Motivación intrínseca"
    ],
    cls: [
      "Tipo de motivación según Deci y Ryan|Controlada: regulación externa; regulación introyectada|Autónoma: regulación identificada; regulación integrada; motivación intrínseca"
    ] }
] },
{ n: 8, t: "Motivar, elegir y evaluar", cap: 4, pir: "media", mods: [
  { t: "Pagar y reconocer",
    tip: "El dinero sí motiva: los incentivos se relacionan con la cantidad de rendimiento, pero no con la calidad (Jenkins et al., 1998). Las recompensas tangibles y esperadas pueden reducir la motivación intrínseca, mientras que el feedback positivo la aumenta (Deci et al., 1999). Ambos motores pueden convivir: los incentivos predicen más la cantidad, y la motivación intrínseca, la calidad.",
    v: [
      "Sistema retributivo=Reglas con las que una organización compensa el trabajo",
      "Retribución fija=Parte del pago que da seguridad porque no depende de resultados",
      "Retribución variable=Parte del salario que depende de resultados individuales o de grupo",
      "Incentivo de grupo=Favorece la ayuda mutua, pero algunos pueden esforzarse menos",
      "Incentivo individual=Hace visible el vínculo entre esfuerzo y pago, pero puede dificultar la cooperación",
      "Deci et al. (1999)=Reunieron 128 estudios sobre recompensas y motivación intrínseca",
      "Reconocimiento creíble=El que es concreto, cercano en el tiempo y sincero",
      "Directiva (UE) 2023/970=Refuerza la transparencia salarial entre mujeres y hombres"
    ],
    g: [
      "En Jenkins et al. (1998), los incentivos mostraron una correlación corregida de ___ con la cantidad de rendimiento.|0,34|0,09|0,62",
      "Las recompensas que redujeron la motivación intrínseca fueron las tangibles y ___.|esperadas|inesperadas|verbales",
      "Según Cerasoli et al. (2014), la motivación intrínseca predice sobre todo la ___ del rendimiento.|calidad|cantidad|rapidez",
      "En Deci et al. (1999), el feedback positivo ___ la motivación intrínseca.|aumentó|redujo|no alteró",
      "A diciembre de 2026, las ofertas de empleo en España deben indicar la ___.|retribución inicial|plantilla total|retribución anterior"
    ],
    tf: [
      "Los incentivos ayudan más cuando la tarea es fácil de cuantificar.|V",
      "La investigación demuestra que el dinero no motiva y solo evita la insatisfacción.|F|Los incentivos se relacionan con la cantidad de rendimiento (0,34 corregida). No apareció relación con la calidad.",
      "Desde noviembre de 2026, una empresa en España puede prohibir que su plantilla revele lo que cobra.|F|Nadie puede impedirlo: así lo recoge el Real Decreto-ley 39/2026, en vigor desde el 19 de noviembre de 2026.",
      "Los incentivos y la motivación intrínseca pueden convivir en un mismo puesto.|V"
    ],
    q: [
      "Un taller paga un plus por cada prenda cosida. Se cosen más, pero aumentan las devoluciones por defectos. ¿Qué explica mejor el resultado?|El plus mejoró lo medido y descuidó lo demás|El plus redujo la cantidad al dañar el interés|El plus era de grupo y frenó la ayuda mutua|Los incentivos se asocian a la cantidad, no a la calidad, y existe el riesgo de descuidar lo que no se mide.",
      "¿Cuál de estos mensajes es un reconocimiento más creíble?|«Tu aviso de ayer evitó parar la línea»|«Sois los mejores, como siempre digo»|«Este año habéis estado muy motivados»|Es concreto, cercano en el tiempo e informa de algo. Los elogios generales aportan poco.",
      "Un equipo reparte la prima a partes iguales y hay quien aporta menos porque no se nota. ¿Qué sistema se usa?|Retribución variable de grupo|Retribución variable individual|Retribución fija por antigüedad|La de grupo favorece la ayuda mutua, aunque algunos pueden esforzarse menos si su parte no se distingue.",
      "Una empresa necesita diagnósticos muy cuidadosos más que muchos. Según Cerasoli et al. (2014), ¿qué conviene cuidar sobre todo?|La motivación intrínseca|El incentivo por unidades|La recompensa esperada|La motivación intrínseca predice más la calidad, y los incentivos, la cantidad."
    ],
    inc: [
      "Sobre las recompensas y el interés por la tarea|Todo sueldo destruye la motivación intrínseca|El efecto negativo se da con recompensas esperadas|Muchas tareas no despertaban interés al principio|El hallazgo no convierte el sueldo en un problema: un salario digno es la base de la relación laboral."
    ],
    seq: [],
    cls: [
      "Motor del rendimiento según Cerasoli et al. (2014)|Incentivos: predicen más la cantidad; útiles si es fácil contar|Motivación intrínseca: predice más la calidad; útil si importa cómo de bien se hace"
    ] },
  { t: "Rediseñar el puesto y dar voz",
    tip: "El enriquecimiento da más control y responsabilidad a una persona, y el grupo semiautónomo se lo da al equipo. Añadir tareas del mismo nivel es solo ampliar, y dar responsabilidad sin medios es sobrecargar. La participación se relaciona con la satisfacción y, en menor medida, con la productividad (Miller y Monge, 1986). Su riesgo es la participación aparente, pedir opinión cuando todo está decidido.",
    v: [
      "Enriquecimiento=Aumento del control y la responsabilidad, no solo del número de tareas",
      "Ampliación=Añadir al puesto tareas del mismo nivel, sin más capacidad de decisión",
      "Grupo semiautónomo=Equipo que recibe una meta y organiza por su cuenta cómo alcanzarla",
      "Job crafting=Ajuste por iniciativa propia de las tareas y relaciones del trabajo",
      "Círculos de calidad=Pocas personas de una sección que se reúnen para resolver un fallo repetido",
      "Plan Scanlon=Une un sistema de sugerencias con un incentivo de grupo por los ahorros",
      "Survey feedback=Preguntar, devolver los resultados a la plantilla y decidir con ellos",
      "Participación aparente=Pedir opinión cuando todo está ya decidido"
    ],
    g: [
      "El estudio de Coch y French (1948) se hizo en una fábrica de ___.|pijamas|ascensores|bicicletas",
      "Según Miller y Monge (1986), la participación se relaciona más con la ___ que con la productividad.|satisfacción|calidad|rotación",
      "Dar más responsabilidad sin tiempo, medios ni reconocimiento no es enriquecer, es ___.|sobrecargar|ampliar|rotar",
      "En el plan Scanlon, la plantilla comparte los ___ que consigue.|ahorros|puestos|turnos",
      "El enriquecimiento da el control a una persona, y el grupo semiautónomo, al ___.|equipo|supervisor|cliente"
    ],
    tf: [
      "En la fábrica Harwood, los grupos que participaron en preparar el cambio se adaptaron mejor.|V",
      "El job crafting exime a la empresa de organizar bien el trabajo.|F|Es valioso, pero no sustituye a la obligación de la empresa de organizar bien el trabajo.",
      "Con una buena participación directa, la representación legal de la plantilla deja de ser necesaria.|F|La participación directa no reemplaza a la representación legal: cumplen funciones distintas.",
      "Conviene informar de qué ocurrió con cada propuesta, también con las rechazadas.|V"
    ],
    q: [
      "Un cajero de supermercado pasa también a colocar cestas y reponer bolsas, sin decidir nada nuevo. ¿Qué se ha hecho con su puesto?|Ampliarlo|Enriquecerlo|Rotarlo|Se suman tareas del mismo nivel. Enriquecer exigiría más control y responsabilidad.",
      "Seis técnicas reciben la meta semanal y deciden ellas el reparto, los imprevistos y las prioridades, y responden juntas. ¿Qué estrategia es?|Un grupo semiautónomo|Un círculo de calidad|Un plan Scanlon|El equipo recibe una meta y se organiza. El círculo de calidad solo analiza un problema y propone mejoras.",
      "La dirección decide trasladar la sede y después abre una encuesta para que la plantilla opine sobre el traslado. ¿Qué riesgo hay?|Que se dañe la confianza|Que suba la productividad|Que se vacíe la encuesta|Es participación aparente. Es preferible decir con claridad qué se puede cambiar, qué no y por qué.",
      "¿Por dónde debería empezar el rediseño de un puesto?|Por un diagnóstico del puesto y su ocupante|Por añadir tareas que rompan la monotonía|Por ofrecer un incentivo ligado al grupo|Hay que saber qué le falta al puesto y qué desea quien lo ocupa."
    ],
    inc: [
      "Sobre el estudio de Coch y French (1948)|Garantiza el mismo resultado en cualquier empresa|Los cambios de método provocaban resistencia|Comparó grupos que participaron con otro que no|Fue un estudio en una fábrica concreta, así que no garantiza el mismo resultado en cualquier sitio."
    ],
    seq: [
      "Devolución de datos de encuestas (survey feedback)|Preguntar a la plantilla>Devolverle los resultados>Decidir con ellos"
    ],
    cls: [
      "Qué cambia en el puesto|Ampliación: más tareas del mismo nivel; igual capacidad de decisión|Enriquecimiento: más control individual; revisar la propia calidad|Grupo semiautónomo: meta para el equipo; reparto interno de tareas"
    ] },
  { t: "Qué significa rendir bien",
    tip: "El desempeño es la conducta relevante para las metas de la organización (Campbell, 1990), no sus resultados. Tiene tres componentes: de tarea, contextual y conducta contraproductiva, que exige voluntariedad. La ciudadanía y la conducta contraproductiva no son extremos de una línea (ρ de −0,32). Depende de la capacidad, la motivación y la oportunidad, que es fácil olvidar.",
    v: [
      "Desempeño=Conducta relevante para las metas de la organización (Campbell, 1990)",
      "Eficacia=Valoración de los resultados logrados",
      "Productividad=Relación entre los resultados y los recursos empleados",
      "Desempeño de tarea=Actividades propias del puesto, también llamadas intrarrol",
      "Desempeño contextual=Conductas que sostienen el entorno social, como ayudar o proponer mejoras",
      "Conducta contraproductiva=Acto voluntario que daña a la organización o a sus miembros",
      "Oportunidad=Medios, información, tiempo y apoyo para poder trabajar bien",
      "Ciudadanía organizacional=Concepto de Organ (1988) muy próximo al rendimiento extrarrol"
    ],
    g: [
      "El desempeño es ___, y sus resultados dependen también de otras cosas.|conducta|resultado|actitud",
      "La relación media entre ciudadanía y conducta contraproductiva es negativa y ___.|moderada|muy alta|casi nula",
      "El desempeño contextual se conoce también como desempeño ___.|extrarrol|intrarrol|de tarea",
      "El desempeño es función de la capacidad, la motivación y la ___.|oportunidad|satisfacción|antigüedad",
      "Relacionar los resultados con los recursos empleados es medir la ___.|productividad|eficacia|ciudadanía"
    ],
    tf: [
      "Faltar al trabajo por estar enfermo no es una conducta contraproductiva.|V",
      "Quien ayuda mucho a sus compañeros no puede mostrar conductas contraproductivas.|F|No son extremos de una misma línea: se puede ayudar y, a la vez, llevarse material. Conviene medirlas por separado.",
      "Está demostrado que la ciudadanía causa mejores resultados en las unidades de trabajo.|F|Se asocia con mejores resultados y menor rotación (Podsakoff et al., 2009), pero no es una prueba de causa.",
      "Quedarse más tarde puede pasar de gesto voluntario a trabajo no reconocido.|V"
    ],
    q: [
      "Dos comerciales trabajan igual de bien, pero uno vende el doble por tener una zona en expansión. ¿En qué difieren?|En los resultados, no en el desempeño|En el desempeño, no en los resultados|En la motivación y en la capacidad|El desempeño es la conducta. Las cifras de venta dependen también del territorio.",
      "Un administrativo capaz y con ganas entrega tarde porque el programa se bloquea a diario. ¿Qué factor falla?|La oportunidad|La motivación|La capacidad|La oportunidad incluye medios, información, tiempo y apoyo. Antes de «motivar» hay que comprobar que se puede trabajar bien.",
      "¿Cuál de estas acciones es desempeño contextual en una farmacéutica?|Orientar a una compañera recién llegada|Dispensar la medicación indicada|Explicar a un paciente cómo tomarla|Ayudar sostiene el entorno social. Dispensar y explicar son actividades propias del puesto.",
      "Una técnica denuncia ante la inspección un riesgo que su empresa ocultaba. ¿Cómo se clasifica esa acción?|No es contraproductiva, aunque incomode|Es contraproductiva, por ser voluntaria|Es contraproductiva, si daña la imagen|Denunciar un riesgo o ejercer un derecho puede incomodar a la empresa, pero no es una conducta de este tipo."
    ],
    inc: [
      "Sobre la conducta contraproductiva|Incluye los errores por falta de formación|Incluye los actos que humillan a un compañero|Se relaciona de forma negativa con la ciudadanía|La voluntariedad es esencial: equivocarse por falta de formación no es conducta contraproductiva."
    ],
    seq: [],
    cls: [
      "Componente del desempeño en una farmacia|De tarea: dispensar la medicación; explicar cómo tomarla|Contextual: ayudar a quien llega nuevo; proponer mejoras|Contraproductiva: robar; sabotear; humillar a un compañero"
    ] },
  { t: "Elegir, formar y evaluar a las personas",
    tip: "La selección empieza por el análisis del puesto y exige fiabilidad, validez de criterio y vigilar el impacto adverso. En Sackett et al. (2022), la entrevista estructurada queda primera (0,42), por delante de la capacidad cognitiva (0,31). La formación se evalúa con los cuatro niveles de Kirkpatrick. En la evaluación del desempeño, el halo tiñe todos los aspectos de una persona, y la indulgencia puntúa alto a casi todas.",
    v: [
      "Validez de criterio=Relación de un método de selección con el desempeño en el puesto",
      "Impacto adverso=Que un método neutro en apariencia descarte más a un grupo que a otro",
      "Entrevista estructurada=Mismas preguntas, ligadas al puesto, y criterios de puntuación previos",
      "Transferencia=Aplicación de lo aprendido en la formación al puesto",
      "Halo=Una impresión general tiñe todos los aspectos evaluados",
      "Error de contraste=Se juzga a alguien según a quién se evaluó justo antes",
      "Escalas BARS=Aquellas cuyos puntos se describen con conductas concretas",
      "Evaluación de 360 grados=Reúne la visión de superiores, iguales, personas a cargo y la propia"
    ],
    g: [
      "En Sackett et al. (2022), el método con mayor validez media fue la ___.|entrevista estructurada|muestra de trabajo|capacidad cognitiva",
      "El rasgo que predijo el desempeño en todos los grupos estudiados por Barrick y Mount (1991) fue la ___.|responsabilidad|extraversión|amabilidad",
      "Comprobar si lo aprendido se aplica en el puesto es el nivel de ___ de Kirkpatrick.|conducta|aprendizaje|resultados",
      "Que pese más lo ocurrido en las últimas semanas es el error de ___.|recencia|contraste|halo",
      "Sackett et al. (2022) revisaron cómo se habían corregido los datos por ___.|restricción de rango|falta de fiabilidad|sesgo de publicación"
    ],
    tf: [
      "Conviene separar la evaluación que orienta el desarrollo de la que decide los sueldos.|V",
      "El feedback mejora el rendimiento en todos los casos, siempre que sea frecuente.|F|De media mejora (d de 0,41), pero más de un tercio de las intervenciones lo empeoró (Kluger y DeNisi, 1996).",
      "Según Sackett et al. (2022), la validez de muchos métodos de selección se había subestimado.|F|Estaba inflada: casi todos los valores medios bajan entre 0,10 y 0,20, y cambia el orden.",
      "Hay pocas pruebas de que evaluar, por sí solo, mejore el rendimiento de la organización.|V"
    ],
    q: [
      "Un jefe puntúa con sobresaliente a casi toda su plantilla en todos los apartados. ¿Qué error comete?|Indulgencia|Halo|Contraste|La indulgencia puntúa alto a casi todos. En el halo, una impresión sobre una persona tiñe todos sus aspectos.",
      "Un curso recibe elogios y el alumnado supera el examen, pero nadie cambia su forma de trabajar. ¿Qué niveles de Kirkpatrick se han alcanzado?|Reacción y aprendizaje|Aprendizaje y conducta|Reacción y resultados|Gusta y se sabe, pero no se aplica: falta la transferencia al puesto.",
      "Una prueba de fuerza innecesaria para el puesto descarta a muchas más mujeres que hombres. ¿Qué problema plantea?|Impacto adverso|Tendencia central|Restricción de rango|Un método aparentemente neutro descarta en mayor proporción a un grupo.",
      "¿Qué comentario es más probable que mejore el rendimiento, según lo que proponen Kluger y DeNisi?|«Falta la fuente en la tabla 2»|«Eres muy descuidado con todo»|«Los demás sí valen para esto»|El feedback pierde eficacia cuando desvía la atención de la tarea hacia la propia persona."
    ],
    inc: [
      "Sobre los métodos de selección|La entrevista libre supera en validez a la estructurada|Una validez de 0,42 aconseja combinar varios métodos|Los biodatos preguntan por la trayectoria de la persona|La entrevista libre es menos válida: cambian las preguntas y pesan la simpatía y la primera impresión."
    ],
    seq: [
      "Proceso de selección riguroso|Análisis del puesto>Reclutamiento de candidaturas>Pruebas>Decisión>Seguimiento"
    ],
    cls: [
      "Nivel de evaluación de Kirkpatrick|Reacción: el curso gusta; valoración positiva al terminar|Aprendizaje: se sabe más; examen superado|Conducta: se aplica en el puesto; cambia la forma de trabajar"
    ] }
] }
);

// SAIMAP Psicología · Psicología del Trabajo · Unidades 09–12
window.COURSE.units.push(
{ n: 9, t: "Dirigir e influir", cap: 5, pir: "alta", mods: [
  { t: "Tener un cargo o tener influencia",
    tip: "El liderazgo es un proceso de influencia hacia una meta común y depende de que los demás la acepten. Dirigir es ocupar un cargo formal, que se recibe por nombramiento. Se puede dirigir sin liderar y liderar sin cargo, y emerger como líder no garantiza ser eficaz. El romance del liderazgo avisa de que solemos atribuir de más al líder los éxitos y los fracasos.",
    v: [
      "Liderazgo=Proceso de influencia sobre otras personas hacia una meta común",
      "Dirección=Ejercicio de un cargo formal: planificar, organizar, coordinar y controlar",
      "Liderazgo emergente=Surge de la interacción del grupo, sin necesidad de un cargo",
      "Liderazgo formal=El que acompaña a un puesto de mando reconocido por la organización",
      "Emergencia=Que el grupo vea a alguien como líder",
      "Eficacia=Que el grupo funcione bien con la persona que lo guía",
      "Romance del liderazgo=Tendencia a atribuir de más a quien manda los éxitos y los fracasos extremos",
      "Nombramiento=Vía por la que se recibe un cargo de dirección"
    ],
    g: [
      "El liderazgo tiene su origen en el ___ del grupo.|reconocimiento|nombramiento|rendimiento",
      "La pregunta típica de la ___ es cómo y cuándo se hacen las cosas.|dirección|influencia|emergencia",
      "Conseguir algo solo para uno mismo no es liderar, porque falta la meta ___.|compartida|planificada|alcanzable",
      "Que el grupo vea a alguien como líder se llama ___.|emergencia|eficacia|dirección",
      "El romance del liderazgo se parece al sesgo de ___, porque se ve a la persona y se olvida la situación.|correspondencia|confirmación|disponibilidad"
    ],
    tf: [
      "Quien más habla en la primera reunión puede emerger como líder y resultar después poco eficaz.|V",
      "El liderazgo se define como una cualidad estable que la persona lleva consigo.|F|Es un proceso de influencia hacia una meta común, no una cualidad que alguien lleva puesta.",
      "Que dirigir y liderar son papeles incompatibles es una conclusión aceptada por todos los autores.|F|Se debate: otros autores creen que son funciones que una misma persona puede combinar.",
      "Una persona puede ocupar un cargo directivo sin que el equipo la reconozca como líder.|V"
    ],
    q: [
      "En un almacén, Julia firma los turnos como encargada, pero en una avería todo el equipo sigue las propuestas de Samir, que no tiene cargo. ¿Qué describe mejor la situación?|Samir lidera y Julia dirige|Samir dirige y Julia lidera|Samir y Julia dirigen a la vez|Julia tiene el cargo formal. La influencia de Samir surge del grupo: es liderazgo emergente.",
      "Una cadena triplica sus ventas y la prensa lo atribuye todo al genio de su directora, sin mencionar el mercado ni la plantilla. ¿Qué fenómeno ilustra?|El romance del liderazgo|El liderazgo emergente|El liderazgo transaccional|Meindl et al. (1985) llamaron así a la tendencia a atribuir de más al líder los éxitos y fracasos extremos.",
      "¿Qué respuesta de los demás es más propia del liderazgo que de la dirección?|Seguir por convicción|Cumplir lo acordado|Obedecer por temor|Cumplir lo acordado es la respuesta típica a la dirección. Obedecer por temor remite al poder coercitivo.",
      "Un equipo va mal y la empresa piensa en relevar a su jefa. ¿Qué conviene hacer antes?|Revisar la carga, los medios y los papeles|Buscar a alguien con más rasgos de líder|Dejar que emerja un líder sin cargo alguno|El relevo puede ser necesario, pero antes hay que preguntar por carga, plantilla, medios y claridad de los papeles."
    ],
    inc: [
      "Sobre dirección y liderazgo|El liderazgo exige un nombramiento|La dirección incluye planificar y controlar|Un mismo equipo necesita ambas funciones|El nombramiento da origen a la dirección. El liderazgo depende de que el grupo reconozca la influencia."
    ],
    seq: [],
    cls: [
      "¿Dirección o liderazgo?|Dirección: origen en el nombramiento; ordenar, prever y controlar; preguntarse cómo y cuándo|Liderazgo: reconocimiento del grupo; dar sentido y movilizar; preguntarse hacia dónde y por qué"
    ] },
  { t: "De dónde sale el poder",
    tip: "El poder es la capacidad de influir en la conducta de otros y puede existir sin usarse. French y Raven (1959) distinguieron cinco bases: recompensa, coercitivo y legítimo, ligadas al puesto, y referente y experto, ligadas a la persona. Raven añadió en 1965 el informativo. El referente nace de la identificación, no de la autoridad ni de la experiencia.",
    v: [
      "Poder=Capacidad de influir en la conducta de otros, que puede existir sin usarse",
      "Poder de recompensa=Se acepta la influencia porque el otro puede dar algo que se valora",
      "Poder coercitivo=Se acepta la influencia porque el otro puede castigar",
      "Poder legítimo=Se acepta porque el cargo da derecho a pedirlo",
      "Poder referente=Se acepta por identificación con la persona o deseo de parecerse a ella",
      "Poder experto=Se acepta porque se cree que el otro sabe más",
      "Poder informativo=Se acepta porque convence el contenido del mensaje, no quien lo da",
      "Bases posicionales=Dependen del puesto y suelen perderse al dejarlo"
    ],
    g: [
      "El poder referente nace de la ___ con la persona.|identificación|negociación|subordinación",
      "La base que Raven añadió en 1965 fue el poder ___.|informativo|referente|legítimo",
      "El poder ___ exige vigilancia, porque la conducta tiende a desaparecer cuando nadie mira.|coercitivo|referente|informativo",
      "El poder experto y el referente son bases ___.|personales|posicionales|formales",
      "El poder ___ funciona dentro de los límites que se reconocen al cargo.|legítimo|experto|referente"
    ],
    tf: [
      "El poder referente consiste en ser la persona con más autoridad o conocimientos del grupo.|F|Nace de la identificación y el aprecio. La autoridad remite al poder legítimo y el saber, al experto.",
      "El poder legítimo puede actuar aunque quien ocupa el cargo resulte antipático.|V",
      "La clasificación original de French y Raven (1959) incluía seis bases del poder.|F|Incluía cinco. Raven añadió la sexta, el poder informativo, en 1965.",
      "Abusar del castigo puede arruinar el poder referente que se había ganado.|V"
    ],
    q: [
      "Una enfermera en prácticas imita la forma de hablar con los pacientes de una compañera sin cargo, porque la admira y quiere ser como ella. ¿Qué base del poder actúa?|Referente|Legítimo|Informativo|La influencia se apoya en la identificación. El legítimo exigiría un cargo y el informativo, un argumento convincente.",
      "Un equipo cambia su forma de embalar porque los datos de un informe anónimo le convencen de que así se rompe menos material. ¿Qué poder ha actuado?|El informativo|El experto|El legítimo|Convence el contenido, no la fuente. Sería experto si se siguiera por venir de alguien que sabe más.",
      "Un mando se jubila. ¿Qué base del poder es más probable que conserve ante sus antiguos compañeros?|El poder experto|El poder legítimo|El poder de recompensa|Las bases personales, experto y referente, van con la persona. Las posicionales suelen perderse al dejar el puesto.",
      "¿Qué bases favorecen más la aceptación interna y necesitan menos control?|Experto y referente|Legítimo y recompensa|Coercitivo y legítimo|El coercitivo logra como mucho conformidad, y la recompensa depende de que siga llegando."
    ],
    inc: [
      "Sobre el poder en el trabajo|Tener poder basta para liderar|Las bases del poder pueden combinarse|El poder puede existir sin usarse|Quien obtiene obediencia con amenazas tiene poder, pero difícilmente el grupo le sigue hacia una meta común."
    ],
    seq: [],
    cls: [
      "Bases del poder|Posicionales: recompensa; coercitivo; legítimo|Personales: referente; experto"
    ] },
  { t: "¿Se nace líder?",
    tip: "El enfoque de rasgos buscó las cualidades estables de los líderes. Stogdill (1948) concluyó que no bastan, porque también cuenta la situación, sin negar que importen. En Judge et al. (2002) la extraversión es el rasgo más asociado (0,31), y los cinco grandes juntos alcanzan 0,48. Son probabilidades, no un destino: las conductas explican más que los rasgos y se pueden aprender.",
    v: [
      "Enfoque de rasgos=Busca las características estables que separan a los líderes de los demás",
      "Idea del «gran hombre»=Creencia de que la historia la mueven personas excepcionales",
      "Stogdill (1948)=Concluyó que los rasgos por sí solos no bastan y que cuenta la situación",
      "Judge et al. (2002)=Relacionaron los cinco grandes con el liderazgo en 73 muestras",
      "Extraversión=Rasgo con la correlación más alta con el liderazgo (0,31)",
      "Amabilidad=Rasgo de los cinco grandes que apenas se relaciona con el liderazgo (0,08)",
      "DeRue et al. (2011)=Hallaron que las conductas explican más la eficacia que los rasgos",
      "Lacerenza et al. (2017)=Metaanálisis de 335 muestras sobre formación de líderes"
    ],
    g: [
      "Entre los cinco grandes, el que se asocia en sentido negativo con el liderazgo es ___.|el neuroticismo|la amabilidad|la apertura",
      "Los cinco rasgos juntos alcanzan con el liderazgo una correlación múltiple de ___.|0,48|0,31|0,77",
      "La correlación corregida entre inteligencia y liderazgo fue de ___, menor de lo que se suponía.|0,27|0,48|0,08",
      "Tras la extraversión, el rasgo más asociado con el liderazgo es la ___ (0,28).|responsabilidad|amabilidad|inteligencia",
      "La formación en liderazgo funciona mejor si parte de un análisis de ___.|necesidades|personalidad|resultados"
    ],
    tf: [
      "Stogdill (1948) demostró que los rasgos son irrelevantes para el liderazgo.|F|Concluyó que no bastan por sí solos y que cuenta la situación. No dijo que fueran irrelevantes.",
      "Parte de la relación entre rasgos y liderazgo puede deberse a la imagen que el grupo tiene de un líder.|V",
      "Los cinco grandes explican en conjunto cerca de la mitad de la varianza del liderazgo.|F|0,48 es la correlación múltiple. Equivale a un 23 % de varianza compartida y deja fuera el 77 %.",
      "La formación en liderazgo mejora el aprendizaje, la transferencia al puesto y los resultados.|V"
    ],
    q: [
      "Una empresa descarta a Nuria para un puesto de mando porque es introvertida y «los líderes nacen». ¿Qué objeción se apoya mejor en los datos?|El rasgo indica probabilidad, no destino|La extraversión no guarda relación alguna|La introversión favorece más el liderazgo|La extraversión se asocia con el liderazgo, pero deja mucho sin explicar, y hay introvertidos que lideran bien.",
      "¿Qué explica mejor la eficacia del líder, según DeRue et al. (2011)?|Sus conductas|Sus rasgos|Su inteligencia|Las conductas explican más varianza de la eficacia que los rasgos y, además, se aprenden.",
      "¿Qué programa de formación en liderazgo reúne más condiciones de eficacia?|Sesiones espaciadas con práctica y feedback|Una jornada intensiva con un líder famoso|Un test de personalidad con su informe final|Funciona mejor si parte de un análisis de necesidades e incluye práctica, feedback y sesiones espaciadas.",
      "¿Qué dos herramientas reavivaron el interés por los rasgos?|Los cinco grandes y el metaanálisis|La escala LPC y los estudios de campo|El cuestionario MLQ y los experimentos|Un modelo común de personalidad y el metaanálisis permitieron reunir y comparar los estudios."
    ],
    inc: [
      "Sobre los rasgos y el liderazgo|Los datos prueban que la extraversión lo causa|La apertura se asocia de forma positiva (0,24)|La inteligencia pesa menos de lo que se creía|Son asociaciones: no demuestran que el rasgo cause el liderazgo."
    ],
    seq: [
      "Hitos de la investigación sobre rasgos y liderazgo|Idea del «gran hombre»>Revisión de Stogdill>Metaanálisis de Judge et al. con los cinco grandes>Comparación de rasgos y conductas de DeRue et al.>Metaanálisis sobre formación de Lacerenza et al."
    ],
    cls: [] },
  { t: "Lo que hacen quienes lideran",
    tip: "Lewin, Lippitt y White (1939) compararon en Iowa los estilos autoritario, democrático y laissez-faire. Ohio halló dos dimensiones independientes, consideración e iniciación de estructura. Michigan situó al principio empleado y producción en un mismo continuo. En la rejilla de Blake y Mouton, el primer número es la producción y el segundo, las personas. Su límite es suponer un estilo mejor en cualquier circunstancia.",
    v: [
      "Estilo autoritario=El líder decide solo y ordena paso a paso",
      "Estilo democrático=El líder propone, escucha y decide con el grupo",
      "Laissez-faire=El líder deja hacer y casi no interviene",
      "Consideración=Conducta que muestra respeto, confianza e interés por las personas",
      "Iniciación de estructura=Conducta que define tareas, plazos, normas y responsabilidades",
      "Estudios de Michigan=Distinguieron líderes centrados en el empleado y en la producción",
      "Estilo 9,1=Autoridad-obediencia: los resultados por encima de todo",
      "Estilo 1,9=Club social: buen ambiente y poca exigencia"
    ],
    g: [
      "La consideración se asocia sobre todo con la ___.|satisfacción|producción|formación",
      "En la rejilla de Blake y Mouton, el primer número indica el interés por ___.|la producción|las personas|el equipo",
      "Los estudios de Ohio trataron sus dos dimensiones como ___.|independientes|opuestas|equivalentes",
      "Blake y Mouton proponían como ideal el estilo ___.|9,9|5,5|9,1",
      "En Iowa, al salir el adulto de la sala, el trabajo caía con el líder ___.|autoritario|democrático|laissez-faire"
    ],
    tf: [
      "En el estudio de Iowa, el estilo democrático mantenía el trabajo cuando el líder se ausentaba.|V",
      "Según los estudios de Ohio, quien puntúa alto en consideración puntúa bajo en iniciación de estructura.|F|Son dimensiones independientes: se puede ser alto en las dos, en una o en ninguna.",
      "La iniciación de estructura correlaciona más que la consideración con los resultados del liderazgo.|F|Es al revés: 0,48 en la consideración y 0,29 en la estructura (Judge, Piccolo e Ilies, 2004).",
      "Un mando puede volverse más considerado porque su equipo rinde bien, y no solo al revés.|V"
    ],
    q: [
      "Héctor fija plazos exigentes y vigila cada entrega, pero no se interesa por cómo está su equipo. ¿Dónde lo situaría la rejilla?|En el 9,1|En el 1,9|En el 5,5|El primer número es la producción (9) y el segundo, las personas (1): autoridad-obediencia.",
      "Una coordinadora puntúa alto en respeto y confianza y también en definir tareas y plazos. ¿Qué modelo no podía representarla en su primera versión?|El de Michigan|El de Ohio|El de Blake y Mouton|El primer planteamiento de Michigan situaba ambas orientaciones en los extremos de un mismo continuo.",
      "¿Qué estilo resultó el menos eficaz en el estudio de Iowa?|El laissez-faire|El autoritario|El democrático|El autoritario lograba producción alta en presencia del líder. Dejar hacer fue el menos eficaz de los tres.",
      "¿Qué debilidad comparten los enfoques conductuales como la rejilla?|Suponen un estilo mejor en todo caso|Suponen que el estilo no se aprende|Suponen que la conducta no influye|No tienen en cuenta la situación. De esa insatisfacción nacen los modelos de contingencia."
    ],
    inc: [
      "Sobre los estudios clásicos de conducta|En Iowa se estudió a mandos de empresas|En Michigan se distinguió empleado y producción|En Ohio se describió la iniciación de estructura|El estudio de Iowa se hizo con clubes de niños de 10 y 11 años, dirigidos por adultos."
    ],
    seq: [],
    cls: [
      "Estilos de Lewin, Lippitt y White|Autoritario: decide solo; más hostilidad o apatía; el trabajo cae en su ausencia|Democrático: decide con el grupo; mejor clima; el trabajo sigue en su ausencia|Laissez-faire: casi no interviene; el menos eficaz"
    ] }
] },
{ n: 10, t: "Líderes, situaciones y seguidores", cap: 5, pir: "alta", mods: [
  { t: "Fiedler: elegir la situación",
    tip: "Para Fiedler, cada persona tiene un estilo estable, que mide con la escala LPC: alto indica orientación a la relación y bajo, a la tarea. La situación depende, por orden de peso, de la relación líder-miembros, la estructura de la tarea y el poder del puesto. La orientación a la tarea funciona mejor en los dos extremos y la orientación a la relación, en las situaciones intermedias. Si no hay encaje, se cambia la situación.",
    v: [
      "Enfoques de contingencia=Sostienen que cada estilo encaja mejor o peor según la situación",
      "LPC=Escala del compañero menos preferido, que describe el estilo de quien responde",
      "LPC alto=Indica orientación a la relación",
      "LPC bajo=Indica orientación a la tarea",
      "Octante=Cada una de las ocho situaciones que combinan las tres variables de Fiedler",
      "Relación líder-miembros=Variable situacional con más peso en el modelo",
      "Poder del puesto=Variable situacional con menos peso: permite premiar, sancionar o decidir",
      "Peters et al. (1985)=Metaanálisis con apoyo mejor en laboratorio que en campo"
    ],
    g: [
      "En el octante VIII, el modelo predice más eficacia con una orientación a la ___.|tarea|relación|participación",
      "La variable situacional de más peso para Fiedler es la ___.|relación líder-miembros|estructura de la tarea|autoridad del puesto",
      "Al combinar las tres variables de Fiedler resultan ___ situaciones.|ocho|cuatro|seis",
      "Para Fiedler, el estilo del líder es bastante ___.|estable|flexible|ambiguo",
      "La orientación a la relación resulta más eficaz en las situaciones ___.|intermedias|extremas|favorables"
    ],
    tf: [
      "La escala LPC mide las cualidades del compañero con el que peor se ha trabajado.|F|No mide al compañero, sino el estilo de quien responde al describirlo.",
      "La orientación a la tarea es más eficaz solo en las situaciones muy favorables.|F|También lo es en el extremo contrario, el muy desfavorable (octante VIII).",
      "El apoyo empírico al modelo de Fiedler es parcial y mejor en el laboratorio que en el campo.|V",
      "Si el estilo no encaja con la situación, Fiedler recomienda cambiar la situación o asignar a otra persona.|V"
    ],
    q: [
      "Óscar describe con dureza al compañero con el que peor ha trabajado. Según Fiedler, ¿qué indica?|LPC bajo, orientado a la tarea|LPC alto, orientado a la tarea|LPC bajo, orientado a la relación|Describir con dureza al compañero menos preferido da un LPC bajo, señal de orientación a la tarea.",
      "Vera coordina un coro vecinal: se lleva muy bien con todos, nadie sabe cómo organizar la gira y ella no puede premiar ni sancionar. ¿Qué estilo predice Fiedler como más eficaz?|Orientado a la relación|Orientado a la tarea|Orientado al logro|Relación buena, tarea no estructurada y poder débil es el octante IV, en el que conviene la orientación a la relación.",
      "Un coro con buena relación, tarea confusa y una coordinadora sin poder redacta un manual con fases y plazos. ¿Qué ocurre según Fiedler?|Pasa a convenir la orientación a la tarea|Sigue conviniendo la orientación relacional|Pasa a ser indiferente el estilo del líder|Con la tarea estructurada, la situación pasa del octante IV al II, donde funciona mejor la orientación a la tarea.",
      "¿Por qué conviene la orientación a la tarea en la situación más desfavorable?|Hace falta alguien que imponga orden|El grupo ya está dispuesto a colaborar|Lo decisivo es ganarse la confianza|Si todo va en contra, hace falta imponer orden. Que el grupo esté dispuesto es la razón en el extremo favorable."
    ],
    inc: [
      "Sobre el modelo de Fiedler|Propone entrenar al líder para cambiar de estilo|Considera tres variables de la situación|Deja abierta la duda de qué mide el LPC|Para Fiedler cambiar el estilo es muy difícil. Lo razonable es cambiar la situación o asignar a otra persona."
    ],
    seq: [
      "Variables situacionales de Fiedler, de mayor a menor peso|Relación líder-miembros>Estructura de la tarea>Poder del puesto"
    ],
    cls: [
      "Orientación más eficaz según el octante|A la tarea: octante I; octante II; octante III; octante VIII|A la relación: octante IV; octante V; octante VI"
    ] },
  { t: "Adaptarse al equipo y a la decisión",
    tip: "Estos tres modelos confían en que el líder puede cambiar su conducta. Hersey y Blanchard adaptan el estilo a la preparación de cada colaborador para una tarea, aunque con poco apoyo empírico. House propone despejar el camino y aportar lo que falta. Vroom y Yetton recomiendan cuánta participación dar en cada decisión.",
    v: [
      "Liderazgo situacional=Modelo de Hersey y Blanchard que adapta el estilo a la preparación",
      "Madurez o preparación=Capacidad y disposición de un colaborador para una tarea concreta",
      "Persuadir=Estilo con mucha conducta de tarea y mucha de relación",
      "Delegar=Estilo con poca conducta de tarea y poca de relación",
      "Teoría del camino-meta=House: aclarar qué hay que hacer, quitar obstáculos y aportar lo que falta",
      "Conducta directiva=Aclara qué se espera y ayuda cuando la tarea es ambigua",
      "Conducta de apoyo=Cuida el bienestar y es útil en tareas pesadas o monótonas",
      "Vroom y Yetton (1973)=Modelo normativo sobre cuánta participación dar en una decisión"
    ],
    g: [
      "La teoría del camino-meta se apoya en las ___ de Vroom.|expectativas|necesidades|atribuciones",
      "Con una preparación media-alta, Hersey y Blanchard proponen el estilo de ___.|participar|persuadir|delegar",
      "El estilo de dirigir combina mucha conducta de tarea y ___ de relación.|poca|mucha|igual",
      "El modelo de Vroom y Yetton es ___, porque recomienda qué hacer.|normativo|descriptivo|transaccional",
      "En House, fijar retos altos y expresar confianza es la conducta ___.|orientada al logro|participativa|directiva"
    ],
    tf: [
      "En el liderazgo situacional, la preparación describe a la persona entera, sea cual sea la tarea.|F|Se refiere a una tarea concreta: un veterano puede necesitar guía con un programa nuevo.",
      "El éxito del liderazgo situacional en los cursos de empresa no equivale a un buen respaldo empírico.|V",
      "Según House, cada líder tiene una sola de las cuatro conductas y debe buscar el puesto adecuado.|F|Una misma persona puede usar las cuatro. Buscar el encaje con un estilo estable es propio de Fiedler.",
      "La conducta directiva sobra cuando la tarea ya está clara.|V"
    ],
    q: [
      "Elena lleva veinte años de contable, domina su trabajo y lo hace con ganas. Estrena un programa que no conoce y no se ve capaz de usarlo. Según Hersey y Blanchard, ¿qué estilo conviene con ese programa?|Dirigir|Delegar|Participar|La preparación se valora para cada tarea. Con el programa nuevo es baja y pide mucha conducta de tarea y poca de relación.",
      "Un cambio de horarios solo funcionará si el equipo lo acepta, y a la directora le falta información. ¿Qué sugiere el modelo de Vroom y Yetton?|Dar más participación al equipo|Decidir a solas y con rapidez|Delegar según la madurez de cada uno|La falta de información y la necesidad de aceptación aconsejan más participación. La madurez es de Hersey y Blanchard.",
      "¿Qué diferencia a Fiedler de Hersey y Blanchard, House y Vroom y Yetton?|En Fiedler se ajusta la situación|En Fiedler se ajusta la conducta|En Fiedler no cuenta la situación|En los otros tres modelos es la conducta del líder la que se ajusta a la situación.",
      "Un jefe explica con detalle a un equipo experto lo que ya sabe hacer. Según la teoría del camino-meta, ¿qué es probable?|Que se viva como control|Que se viva como un reto|Que se viva como apoyo|La regla es aportar lo que falta. Dar instrucciones que sobran se vive como control, no como ayuda."
    ],
    inc: [
      "Sobre los modelos que adaptan la conducta|Consultarlo todo carece de costes|House inició la teoría del camino-meta|Vecchio halló poco apoyo al situacional|Consultar consume tiempo y puede parecer teatro si la decisión ya estaba tomada."
    ],
    seq: [
      "Estilos de Hersey y Blanchard, de menor a mayor preparación del colaborador|Dirigir>Persuadir>Participar>Delegar"
    ],
    cls: [
      "Modelos que adaptan la conducta del líder|Hersey y Blanchard: preparación del colaborador; delegar; persuadir|House: despejar el camino; conducta directiva; conducta de apoyo|Vroom y Yetton: grado de participación; calidad técnica y aceptación de la decisión"
    ] },
  { t: "Transformar, intercambiar y relacionarse",
    tip: "El liderazgo transaccional es un intercambio: recompensa contingente y dirección por excepción, activa o pasiva. El transformacional moviliza hacia una meta colectiva con cuatro componentes. El laissez-faire es ausencia de liderazgo y se asocia con peores resultados. La recompensa contingente (0,39) queda cerca del transformacional (0,44). El LMX mira la calidad de la relación con cada persona.",
    v: [
      "Recompensa contingente=Acordar qué se espera y reconocerlo cuando se logra",
      "Dirección por excepción activa=Vigilar para detectar los errores e intervenir ante ellos",
      "Dirección por excepción pasiva=Esperar a que el problema estalle para intervenir",
      "Influencia idealizada=Actuar como modelo y generar confianza",
      "Motivación inspiradora=Transmitir una visión con sentido",
      "Estimulación intelectual=Animar a cuestionar supuestos y probar ideas",
      "Consideración individualizada=Atender a las necesidades y al desarrollo de cada persona",
      "LMX=Calidad de la relación de intercambio entre el líder y cada miembro"
    ],
    g: [
      "La dirección por excepción forma parte del liderazgo ___.|transaccional|transformacional|situacional",
      "En el modelo de Bass, el laissez-faire equivale a la ___ de liderazgo.|ausencia|delegación|excepción",
      "El liderazgo transformacional y la recompensa contingente correlacionan ___, lo que hace dudar de que se midan por separado.|0,80|0,44|0,39",
      "El instrumento habitual para medir el liderazgo transformacional, el transaccional y el laissez-faire es el ___.|MLQ|LPC|LMX",
      "El riesgo principal de las relaciones desiguales que describe el LMX es el ___.|favoritismo|autoritarismo|conformismo"
    ],
    tf: [
      "La dirección por excepción pasiva y el laissez-faire son dos nombres de la misma conducta.|F|La primera es transaccional: interviene cuando el problema estalla. El segundo es ausencia de liderazgo.",
      "El laissez-faire se asocia con peores resultados, así que no hacer nada no es neutro.|V",
      "El liderazgo transaccional es perjudicial y debe sustituirse por el transformacional.|F|Son complementarios: la recompensa contingente (0,39) queda cerca del transformacional (0,44).",
      "La asociación entre LMX y rendimiento de tarea se mantiene con medidas objetivas, aunque baja.|V"
    ],
    q: [
      "Raquel revisa a diario los pedidos en busca de fallos y solo habla con su equipo cuando detecta uno. ¿Qué conducta muestra?|Dirección por excepción activa|Dirección por excepción pasiva|Recompensa contingente|Vigila para detectar los errores. Sería pasiva si esperase a que el problema estallara.",
      "Un jefe de taller pide a su equipo que cuestione las rutinas y pruebe soluciones propias. ¿Qué componente transformacional aplica?|Estimulación intelectual|Motivación inspiradora|Consideración individualizada|Animar a cuestionar supuestos es estimulación intelectual. La motivación inspiradora transmite una visión con sentido.",
      "¿Qué unidad de análisis propone la teoría del intercambio líder-miembro?|La relación con cada persona|El estilo general del líder|La situación en que se trabaja|Un mismo jefe puede tener una relación de confianza con unos y un trato contractual con otros.",
      "En Martin et al. (2016), ¿con qué resultado tuvo el LMX una asociación negativa?|Conductas contraproductivas|Conductas de ciudadanía|Rendimiento de tarea objetivo|Fue de −0,24 con las contraproductivas. Con ciudadanía (0,34) y rendimiento objetivo (0,24) fue positiva."
    ],
    inc: [
      "Sobre el liderazgo transformacional|Su definición y su medida no se discuten|Burns lo distinguió en el ámbito político|Bass lo llevó a las organizaciones en 1985|Van Knippenberg y Sitkin (2013) critican una definición confusa y una medida que mezcla conducta y efecto."
    ],
    seq: [
      "Cómo ha ido cambiando el foco de los estudios sobre liderazgo|La persona que lidera>Lo que hace>La situación>La relación con quienes la siguen"
    ],
    cls: [
      "Modelo de Bass|Transformacional: influencia idealizada; motivación inspiradora; estimulación intelectual; consideración individualizada|Transaccional: recompensa contingente; dirección por excepción activa; dirección por excepción pasiva"
    ] },
  { t: "Liderazgos positivos, destructivos y género",
    tip: "Los liderazgos auténtico, ético y de servicio se solapan mucho con el transformacional, y el de servicio es el que mejor justifica su aportación. La supervisión abusiva es hostilidad sostenida, sin agresión física, según la perciben los subordinados. No hay diferencias globales de eficacia entre mujeres y hombres, pero sí un doble rasero que explica la congruencia de rol.",
    v: [
      "Liderazgo de servicio=Da prioridad a las necesidades y al desarrollo de los seguidores (Greenleaf)",
      "Liderazgo auténtico=Actúa con coherencia, conciencia de sí y transparencia",
      "Liderazgo ético=Da ejemplo de conducta íntegra y la exige en las decisiones",
      "Liderazgo carismático=Moviliza con una visión y una presencia que despiertan adhesión",
      "Liderazgo destructivo=Conductas de mando que dañan a las personas, a la organización o a ambas",
      "Supervisión abusiva=Hostilidad verbal y no verbal sostenida de un mando, sin agresión física",
      "Congruencia de rol=Teoría del desajuste entre lo que se espera del líder y de las mujeres",
      "Agencia=Decisión, ambición y dominio, rasgos que se asocian con mandar"
    ],
    g: [
      "La supervisión abusiva se define por lo que perciben los ___.|subordinados|superiores|observadores",
      "Según la congruencia de rol, de las mujeres se espera sobre todo ___.|calidez|agencia|dominio",
      "Frente al transformacional, el que mejor justifica una aportación propia es el liderazgo ___.|de servicio|auténtico|ético",
      "En las encuestas de Estados Unidos analizadas por Eagly et al. (2020) persiste la ventaja masculina en ___.|agencia|competencia|calidez",
      "En las autoevaluaciones de eficacia como líderes, ellas se puntúan ___ ellos.|por debajo de|por encima de|al nivel de"
    ],
    tf: [
      "Un mal día de un mando, con un grito aislado, basta para hablar de supervisión abusiva.|F|La hostilidad ha de ser sostenida: lo que cuenta es el patrón, no un episodio.",
      "Los liderazgos auténtico y ético se solapan mucho con el transformacional.|V",
      "Los hombres son, en conjunto, líderes más eficaces que las mujeres.|F|Paustian-Underdahl et al. (2014), con 99 muestras, no hallaron diferencias globales de eficacia.",
      "El carisma indica cuánto se sigue a alguien, no hacia dónde lleva.|V"
    ],
    q: [
      "Marta y Luis rechazan con la misma firmeza una propuesta. De él dicen que «tiene autoridad» y de ella, que «es antipática». ¿Qué explica mejor la diferencia?|La congruencia de rol|El romance del liderazgo|El liderazgo destructivo|Eagly y Karau (2002): la firmeza encaja con lo que se espera de un líder, pero choca con la calidez esperada en ellas.",
      "Durante meses, un supervisor ridiculiza a una empleada en público, se atribuye sus méritos y le retira la palabra. ¿Cómo lo llamaría Tepper?|Supervisión abusiva|Agresión física laboral|Dirección por excepción|Es hostilidad verbal y no verbal sostenida por parte de un mando. La definición excluye la agresión física.",
      "Según Paustian-Underdahl et al. (2014), ¿qué ocurre cuando la eficacia la evalúan otras personas?|Ellas puntúan algo mejor|Ellos puntúan algo mejor|Ambos puntúan exactamente igual|No hay diferencias globales, pero el resultado cambia según quién evalúa. En la autoevaluación, ellos se puntúan más.",
      "¿Qué práctica reduce el doble rasero al evaluar a los mandos?|Usar conductas concretas y criterios comunes|Preguntar quién tiene «madera de líder»|Dar más peso a la agencia que a la calidez|Es la misma lógica de la entrevista estructurada: los mismos criterios para todas las personas."
    ],
    inc: [
      "Sobre los liderazgos dañinos|Se evitan solo con corregir al mando|El carisma puede silenciar las críticas|Pueden dañar también a la organización|También hacen falta canales de denuncia fiables, límites claros y consecuencias en la organización."
    ],
    seq: [],
    cls: [
      "Liderazgos con dimensión moral|De servicio: prioridad a las necesidades de los seguidores; propuesta de Greenleaf|Auténtico: conciencia de sí; transparencia; coherencia|Ético: ejemplo de integridad; integridad exigida al decidir"
    ] }
] },
{ n: 11, t: "Demandas y recursos", cap: 6, pir: "alta", mods: [
  { t: "Estresor, tensión y daño",
    tip: "El estresor es la condición que exige adaptarse, la tensión es la reacción de la persona y el daño, la consecuencia duradera. El estrés se ha estudiado como respuesta (Selye: alarma, resistencia y agotamiento), como estímulo y como transacción entre persona y entorno, la visión dominante hoy. Que la valoración cuente no significa que el estrés «esté en la cabeza».",
    v: [
      "Estresor=Condición del trabajo o del entorno que exige una adaptación",
      "Tensión=Reacción fisiológica, emocional, cognitiva o conductual de la persona",
      "Daño=Consecuencia duradera cuando la reacción se mantiene sin recuperación",
      "Síndrome general de adaptación=Respuesta en tres fases descrita por Hans Selye",
      "Distrés=Forma dañina del estrés, según Selye",
      "Eustrés=Forma de estrés asociada a una activación favorable",
      "Enfoque transaccional=Estudia la relación entre la persona y su entorno y cómo se valora",
      "Presentismo=Acudir a trabajar enfermo o sin estar en condiciones"
    ],
    g: [
      "La segunda fase del síndrome general de adaptación es la de ___.|resistencia|agotamiento|alarma",
      "Estudiar el ruido o los contratiempos diarios es entender el estrés como ___.|estímulo|respuesta|transacción",
      "Fumar más por la presión del trabajo es una tensión de tipo ___.|conductual|cognitivo|fisiológico",
      "El síndrome general de adaptación entiende el estrés como ___.|respuesta|estímulo|transacción",
      "Los porcentajes de estrés de la encuesta OSH Pulse 2025 son ___.|autoinformes|diagnósticos|bajas médicas"
    ],
    tf: [
      "Si dos personas reaccionan de forma distinta ante la misma carga, el problema no es objetivo.|F|Un turno con la mitad de la plantilla es un problema objetivo, aunque no todos reaccionen igual.",
      "El presentismo tiene costes aunque no aparezca en las estadísticas de bajas.|V",
      "Los 12.000 millones de días perdidos que calcula la OMS se deben a la depresión y la ansiedad causadas por el empleo.|F|La cifra incluye todos los casos de depresión y ansiedad, sea cual sea su origen.",
      "Los despistes causados por una sobrecarga son una tensión de tipo cognitivo.|V"
    ],
    q: [
      "A Pilar le cambian cada día los pedidos sin avisar. Termina con la mandíbula apretada y, tras un año, sufre insomnio y pide la baja. ¿Cuál es el estresor?|El cambio de los pedidos|La mandíbula apretada|El insomnio y la baja|El cambio imprevisto exige adaptarse. La mandíbula apretada es la tensión, y el insomnio con baja, el daño.",
      "Una empresa ofrece una sesión de relajación a una plantilla con plazos imposibles. ¿Sobre qué actúa la medida?|Sobre la tensión|Sobre el estresor|Sobre la demanda|La relajación alivia la reacción de la persona. Actuar sobre el estresor sería hacer viables los plazos.",
      "¿Cuál de estos enfoques del estrés es el dominante en la actualidad?|El transaccional|El de respuesta|El de estímulo|Lazarus y Folkman (1984): importa cómo se valora la situación y con qué se cuenta para afrontarla.",
      "¿Cómo debe leerse que un 29 % refiera estrés, depresión o ansiedad ligados al trabajo (OSH Pulse 2025)?|Como percepción del problema|Como prevalencia de trastornos|Como tasa de bajas laborales|Son autoinformes: indican cuánta gente percibe el problema, no cuántas personas tienen un trastorno."
    ],
    inc: [
      "Sobre las ideas de Selye|El agotamiento precede a la resistencia|El distrés es la forma dañina del estrés|La respuesta comienza con la alarma|El orden es alarma, resistencia y agotamiento."
    ],
    seq: [
      "Fases del síndrome general de adaptación de Selye|Alarma>Resistencia>Agotamiento"
    ],
    cls: [
      "Del estresor al daño|Estresor: plazo imposible; cliente agresivo|Tensión: pulso acelerado; irritabilidad puntual; despistes|Daño: enfermedad cardiovascular; insomnio crónico con baja"
    ] },
  { t: "Demandas que retan y demandas que bloquean",
    tip: "Las demandas exigen un esfuerzo sostenido y tienen un coste. Los retos (carga, presión de tiempo, responsabilidad) se asocian con más engagement y los obstáculos (ambigüedad, conflicto de rol, trabas) con menos, pero ambos se asocian con más burnout. En el trabajo emocional, la actuación superficial finge y la profunda intenta sentir. El tecnoestrés tiene cinco fuentes.",
    v: [
      "Demandas laborales=Aspectos del trabajo que exigen un esfuerzo sostenido y tienen un coste",
      "Demanda-reto=Exigencia que cansa, pero permite aprender o lograr algo",
      "Demanda-obstáculo=Exigencia que frena la tarea sin ofrecer una ganancia a cambio",
      "Trabajo emocional=Regular las emociones que se muestran porque el puesto lo exige",
      "Actuación superficial=Fingir la emoción que exige el puesto sin sentirla",
      "Actuación profunda=Intentar sentir de verdad la emoción que se muestra",
      "Disonancia emocional=Distancia entre lo que se siente y lo que se expresa",
      "Tecnoestrés=Malestar ligado al uso de tecnologías en el trabajo"
    ],
    g: [
      "Tanto las demandas-reto como las demandas-obstáculo se asocian con más ___.|burnout|engagement|aprendizaje",
      "En el tecnoestrés, estar siempre localizable se llama ___.|invasión|sobrecarga|incertidumbre",
      "La ambigüedad de rol es una demanda-___.|obstáculo|reto|recurso",
      "La inseguridad en el empleo es una demanda de tipo ___.|organizativo|social|de tarea",
      "El concepto de trabajo emocional procede de ___.|Hochschild|Hobfoll|Greenhaus"
    ],
    tf: [
      "Un reto que motiva protege del desgaste.|F|Las demandas-reto se asocian a la vez con más engagement y con más burnout.",
      "La misma responsabilidad puede vivirse como reto con apoyo y como obstáculo sin él.|V",
      "El tecnoestrés se reduce, en esencia, a no saber de informática.|F|La complejidad es solo una de sus cinco fuentes. Una experta puede sufrir invasión y sobrecarga.",
      "La actuación superficial se asocia con peor bienestar y peores actitudes.|V"
    ],
    q: [
      "Un azafato, ante un pasajero grosero, piensa que quizá tenga miedo a volar e intenta sentir simpatía por él. ¿Qué estrategia usa?|Actuación profunda|Actuación superficial|Disonancia emocional|Intenta sentir lo que muestra. En la superficial sonreiría sin sentirlo, con más disonancia emocional.",
      "Irene disfruta con un concurso que la obliga a trabajar contrarreloj y acaba exhausta. ¿Qué predice mejor el metaanálisis de Crawford et al. (2010)?|Más engagement y más burnout|Más engagement y menos burnout|Menos engagement y más burnout|La presión de tiempo es una demanda-reto. La última opción describe las demandas-obstáculo.",
      "¿Qué demanda se clasifica como reto?|La presión de tiempo|Las trabas administrativas|El conflicto de rol|Los retos son carga, presión de tiempo y responsabilidad. Las otras dos frenan sin aportar nada.",
      "Una programadora experta teme que una aplicación nueva acabe haciendo su trabajo. ¿Qué fuente de tecnoestrés es?|Inseguridad|Incertidumbre|Complejidad|La inseguridad es el temor a ser sustituido. La incertidumbre se refiere a los cambios continuos de sistema."
    ],
    inc: [
      "Sobre las demandas laborales|Un puesto sin demandas es el ideal|Un cuidado familiar es extraorganizativo|La monotonía es una demanda de tarea|Las demandas no son malas en sí mismas: un puesto sin ninguna exigencia también resulta empobrecedor."
    ],
    seq: [],
    cls: [
      "Reto u obstáculo según Crawford et al. (2010)|Demanda-reto: carga de trabajo; presión de tiempo; responsabilidad|Demanda-obstáculo: ambigüedad; conflicto de rol; trabas administrativas"
    ] },
  { t: "Recursos del puesto y de la persona",
    tip: "Los recursos laborales ayudan a alcanzar metas, reducen las demandas o su coste y favorecen el aprendizaje. El capital psicológico reúne esperanza, autoeficacia, resiliencia y optimismo. Según Hobfoll (1989), el estrés surge cuando los recursos se pierden, peligran o se invierten sin fruto, y perder pesa más que ganar. Los recursos personales no sustituyen a los laborales.",
    v: [
      "Recursos laborales=Ayudan a alcanzar metas, reducen las demandas y favorecen el aprendizaje",
      "Recursos personales=Características de la persona que la ayudan a manejar las demandas",
      "Capital psicológico=Conjunto de esperanza, autoeficacia, resiliencia y optimismo",
      "Esperanza=Energía para perseguir metas y capacidad de buscar caminos alternativos",
      "Resiliencia=Capacidad de recuperarse tras un contratiempo",
      "Conservación de recursos=Teoría de Hobfoll sobre obtener, conservar y proteger lo que se valora",
      "Espiral de pérdida=Quien tiene pocos recursos queda más expuesto a perder otros",
      "Apoyo instrumental=Ayuda práctica, como echar una mano con la tarea"
    ],
    g: [
      "La autonomía y la retroalimentación son recursos del nivel de ___.|tarea|organización|persona",
      "Creerse capaz de realizar una tarea concreta es ___.|autoeficacia|optimismo|esperanza",
      "Las espirales de ganancia suelen avanzar más ___ que las de pérdida.|despacio|deprisa|lejos",
      "Explicar a un compañero cómo se hace un trámite es apoyo ___.|informativo|emocional|instrumental",
      "La relación del PsyCap con el bienestar se apoya sobre todo en datos de tipo ___.|correlacional|experimental|fisiológico"
    ],
    tf: [
      "Según Hobfoll, ganar un recurso afecta tanto como perderlo.|F|Perder pesa más que ganar: es el principio de primacía de la pérdida.",
      "Los recursos laborales se asocian con más engagement y con menos burnout.|V",
      "Un taller de resiliencia compensa la falta de personal en una residencia.|F|Los recursos personales no sustituyen a los laborales: el taller no crea más manos.",
      "Un buen puesto puede alimentar el capital psicológico, y no solo al revés.|V"
    ],
    q: [
      "Un repartidor no da abasto con los pedidos de Navidad. ¿Qué apoyo se ajusta mejor a su necesidad?|Instrumental|Emocional|De valoración|El apoyo debe ajustarse a lo que falta: aquí sirve más otro par de manos que una palmada en la espalda.",
      "Tras perder un cliente importante, Adela se rehace en pocos días y vuelve a su ritmo. ¿Qué componente del PsyCap muestra?|Resiliencia|Optimismo|Esperanza|Es recuperarse tras un contratiempo. La esperanza es buscar metas y caminos alternativos.",
      "Un camarero con mal horario duerme poco, comete errores y pierde las mesas con más propinas. ¿Qué idea lo explica?|La espiral de pérdida|El afrontamiento evitativo|La disonancia emocional|Según la conservación de recursos, quien tiene pocos recursos está más expuesto a nuevas pérdidas.",
      "¿Qué supuesto genera estrés según la conservación de recursos?|Invertir sin obtener lo esperado|Ganar recursos con demasiada rapidez|Tener una tarea variada y autónoma|El estrés aparece cuando los recursos se pierden, corren peligro o se invierten sin el fruto esperado."
    ],
    inc: [
      "Sobre el capital psicológico|Incluye el apoyo social como componente|Incluye un optimismo de tipo realista|Se asocia con menos estrés y ansiedad|El apoyo social es un recurso social. El PsyCap reúne esperanza, autoeficacia, resiliencia y optimismo."
    ],
    seq: [],
    cls: [
      "Nivel del recurso laboral|Tarea: autonomía; variedad; retroalimentación|Social: apoyo de compañeros; buen liderazgo|Organizativo: formación; promoción; horarios previsibles"
    ] },
  { t: "Conciliar, desconectar y recuperarse",
    tip: "El conflicto trabajo-familia puede ser de tiempo, de tensión o de conducta, y va en las dos direcciones. También hay enriquecimiento entre ambos ámbitos. Recuperarse depende de cuatro experiencias: desconexión psicológica, relajación, dominio y control. La adicción al trabajo combina exceso y compulsión, así que trabajar muchas horas no basta.",
    v: [
      "Conflicto trabajo-familia=Las exigencias de un ámbito dificultan cumplir con el otro",
      "Enriquecimiento=Habilidades, ánimo o recursos de un ámbito mejoran el otro",
      "Recuperación=Vuelta de la activación a su nivel inicial tras el esfuerzo",
      "Desconexión psicológica=Dejar de pensar en el trabajo durante el tiempo libre",
      "Dominio=Aprender o practicar algo que suponga un reto distinto al laboral",
      "Control del tiempo libre=Decidir uno mismo qué hacer fuera del trabajo",
      "Adicción al trabajo=Trabajar en exceso y de forma compulsiva, con malestar al parar",
      "Artículo 88=Recoge la desconexión digital en la Ley Orgánica 3/2018"
    ],
    g: [
      "Hablar en casa con el tono de mando del trabajo es un conflicto de ___.|conducta|tensión|tiempo",
      "Apuntarse a clases de cerámica tras el trabajo es una experiencia de ___.|dominio|control|relajación",
      "Las políticas de conciliación pensadas solo para ___ tienden a perpetuar el reparto desigual de los cuidados.|las mujeres|los mandos|los jóvenes",
      "Las intervenciones para desconectar tienen un efecto entre pequeño y ___.|moderado|muy grande|nulo",
      "En Clark et al. (2016), la adicción al trabajo se asoció con ___.|el perfeccionismo|la responsabilidad|el género"
    ],
    tf: [
      "Basta con salir del lugar de trabajo para que haya desconexión psicológica.|F|Consiste en dejar de pensar en el trabajo, no solo en salir de él. Se puede estar en casa y no desconectar.",
      "La familia también puede interferir en el trabajo.|V",
      "La adicción al trabajo es un trastorno reconocido en el DSM-5-TR.|F|No figura como trastorno en el DSM-5-TR. Se define por trabajar en exceso y de forma compulsiva.",
      "Los estresores laborales dificultan desconectar justo cuando más falta haría descansar.|V"
    ],
    q: [
      "Nadia no puede ir a la función de su hijo porque la han convocado a una reunión a esa hora. ¿Qué tipo de conflicto es?|De tiempo|De tensión|De conducta|Las dos obligaciones coinciden en el horario. Sería de tensión si llegara a casa sin paciencia por el cansancio.",
      "Iván dobla turnos para pagar el alquiler y descansa sin malestar cuando libra. ¿Puede hablarse de adicción al trabajo?|No, porque falta la compulsión|Sí, porque trabaja en exceso|Sí, porque hay una necesidad|La adicción exige trabajar en exceso y de forma compulsiva, con malestar al parar. Muchas horas no bastan.",
      "¿Qué distingue el engagement de la adicción al trabajo?|Hay disfrute y se puede desconectar|Hay menos implicación en la tarea|Hay un «tengo que» que no cede|En la adicción domina un «tengo que». En el engagement hay disfrute y se puede desconectar.",
      "Una empresa espera respuesta a medianoche y ofrece un curso de meditación. ¿Qué crítica es más adecuada?|La organización impide la desconexión|La meditación aumenta la activación|La desconexión no puede mejorarse|Es contradictorio. El derecho a desconectar solo es útil si cargas y plazos permiten ejercerlo."
    ],
    inc: [
      "Sobre la conciliación|Consiste solo en reducir horas de trabajo|Influye el trato del mando ante un imprevisto|Influye que los horarios sean previsibles|No es solo restar horas: cuentan la previsibilidad, la flexibilidad real y el trato del mando."
    ],
    seq: [],
    cls: [
      "Forma del conflicto trabajo-familia|De tiempo: una reunión coincide con la salida del colegio; un turno coincide con la cena familiar|De tensión: llegar sin paciencia por el agotamiento; estar irritable en casa tras la jornada|De conducta: usar en casa el tono de mando de la obra"
    ] }
] },
{ n: 12, t: "Explicar y prevenir el estrés laboral", cap: 6, pir: "alta", mods: [
  { t: "Valorar y afrontar",
    tip: "Para Lazarus y Folkman (1984), hay estrés cuando la persona valora que algo le importa y que desborda o pone a prueba sus recursos. La evaluación primaria pregunta si le afecta y la secundaria, qué puede hacer. Los nombres no indican importancia ni un orden fijo. El afrontamiento se centra en el problema o en la emoción, se define por el esfuerzo y no por el éxito, y lleva a una reevaluación.",
    v: [
      "Evaluación primaria=Valoración de si la situación afecta a la persona y qué se juega en ella",
      "Evaluación secundaria=Valoración de los recursos y opciones para manejar la situación",
      "Amenaza=Perjuicio que todavía no ha ocurrido, pero puede ocurrir",
      "Desafío=Valoración de que en la situación hay algo que ganar",
      "Afrontamiento=Esfuerzo cognitivo y conductual para manejar las exigencias",
      "Centrado en el problema=Estrategia que intenta modificar la situación",
      "Centrado en la emoción=Estrategia que intenta regular el malestar",
      "Reevaluación=Nueva valoración de la situación con la información obtenida"
    ],
    g: [
      "Preguntarse por el tiempo y la ayuda disponibles es propio de la evaluación ___.|secundaria|primaria|final",
      "Un perjuicio que ya ha ocurrido se valora como ___.|daño|amenaza|desafío",
      "El afrontamiento se define por el ___, no por el éxito.|esfuerzo|resultado|alivio",
      "Buscar un aprendizaje en lo ocurrido es un afrontamiento centrado en el ___.|significado|problema|control",
      "La evitación alivia a corto plazo, pero suele ___ el problema si este tiene solución.|mantener|resolver|prevenir"
    ],
    tf: [
      "La evaluación primaria se llama así porque es la más importante.|F|Los nombres no indican importancia ni un orden fijo. Ambas evaluaciones se influyen.",
      "Saber que habrá formación puede convertir una amenaza en un desafío.|V",
      "El afrontamiento centrado en el problema es siempre más adaptativo que el centrado en la emoción.|F|Si la situación no depende de la persona, regular la emoción puede ser lo más adaptativo.",
      "Un intento de afrontamiento que fracasa sigue siendo afrontamiento.|V"
    ],
    q: [
      "Ante una inspección, Gonzalo se pregunta si el resultado puede costarle el puesto. ¿Qué está haciendo según Lazarus y Folkman?|Una evaluación primaria|Una evaluación secundaria|Una reevaluación|Valora si le afecta y qué se juega. La secundaria respondería a con qué recursos cuenta para manejarla.",
      "Le comunican a Teresa el cierre ya decidido de su planta, que no puede evitar. ¿Qué afrontamiento puede ser el más adaptativo?|Regular el malestar que siente|Negociar que no haya cierre|Trabajar más para impedirlo|Cuando la situación no puede cambiarse, el afrontamiento centrado en la emoción puede ser el más adaptativo.",
      "Ocho de cada diez empleados de un departamento valoran la carga como inasumible. ¿Qué es lo más sensato?|Examinar la carga de trabajo|Entrenar su valoración primaria|Corregir su percepción errónea|Usado como única herramienta, el modelo puede llevar a corregir percepciones en vez de la situación.",
      "¿Cuál es un afrontamiento centrado en el problema ante un cambio de programa?|Pedir un curso y practicar|Desahogarse con una amiga|Tomar distancia del asunto|Intenta modificar la situación. Desahogarse y tomar distancia regulan el malestar."
    ],
    inc: [
      "Sobre el modelo transaccional|El estrés depende solo de la situación|La valoración puede cambiar con el tiempo|Una situación puede valorarse como benigna|El estrés surge de la relación entre la persona y la situación, según cómo se valora y con qué recursos se cuenta."
    ],
    seq: [
      "Recorrido del modelo de Lazarus y Folkman|Situación>Valoración>Afrontamiento>Resultado>Reevaluación"
    ],
    cls: [
      "Tipo de afrontamiento|Centrado en el problema: pedir un curso; negociar el calendario; practicar|Centrado en la emoción: desahogarse; relajarse; tomar distancia; evitar el tema"
    ] },
  { t: "Control, apoyo y recompensa",
    tip: "Karasek (1979) cruza demandas y control: la alta tensión une demandas altas y control bajo, y el trabajo activo, demandas y control altos. Johnson y Hall añadieron el apoyo social. Siegrist (1996) ve riesgo cuando un esfuerzo alto recibe poca recompensa en dinero, estima, seguridad o promoción, y añade la sobreimplicación. La relación de la alta tensión con la cardiopatía es consistente, pero modesta.",
    v: [
      "Alta tensión=Combinación de demandas altas y control bajo",
      "Trabajo activo=Demandas altas con control alto, que favorece el aprendizaje",
      "Trabajo pasivo=Demandas bajas con control bajo, que puede hacer perder habilidades",
      "Baja tensión=Demandas bajas con control alto",
      "Iso-strain=Demandas altas, control bajo y aislamiento",
      "Desequilibrio esfuerzo-recompensa=Dar mucho y recibir poco dinero, estima, seguridad o promoción",
      "Sobreimplicación=Patrón personal de entrega excesiva, con dificultad para desconectar",
      "Ajuste persona-entorno=Sitúa el estrés en el desencaje entre el puesto y la persona"
    ],
    g: [
      "La sobreimplicación pertenece al modelo de ___.|Siegrist|Karasek|Lazarus",
      "Johnson y Hall (1988) añadieron al modelo demanda-control el ___.|apoyo social|salario justo|ajuste personal",
      "En Karasek, el control incluye la autonomía y el uso de ___.|habilidades|recompensas|emociones",
      "La lectura del modelo de Karasek con más respaldo es que los efectos de demandas y control se ___.|suman|anulan|amortiguan",
      "En Kivimäki et al. (2012), la fracción de cardiopatía atribuible a la alta tensión fue del ___.|3,4 %|23 %|14,6 %"
    ],
    tf: [
      "En el modelo de Karasek, el trabajo activo se caracteriza por demandas bajas y control alto.|F|El activo tiene demandas y control altos. Demandas bajas y control alto es baja tensión.",
      "Un puesto con mucha autonomía puede ser de riesgo según el modelo de Siegrist.|V",
      "Está bien establecido que el control amortigua el efecto de las demandas.|F|Se debate. La suma de efectos tiene más respaldo que la interacción (Van der Doef y Maes, 1999).",
      "El desequilibrio esfuerzo-recompensa predice un mayor riesgo de depresión en estudios de cohortes.|V"
    ],
    q: [
      "Una investigadora decide cómo y cuándo trabaja, rinde mucho y encadena contratos temporales. ¿Qué modelo detecta mejor su riesgo?|Esfuerzo-recompensa|Demanda-control|Demanda-control-apoyo|Tiene control alto, así que Karasek no vería alta tensión. Siegrist sí ve mucho esfuerzo y poca seguridad.",
      "Un vigilante pasa la noche ante una sala vacía y no puede decidir nada sobre su tarea. ¿Qué tipo de trabajo es en Karasek?|Pasivo|De baja tensión|De alta tensión|Combina demandas bajas y control bajo. En la baja tensión, el control sería alto.",
      "¿Qué situación describe el iso-strain?|Demandas altas, poco control y aislamiento|Esfuerzo alto, poca estima y sobreimplicación|Demandas bajas, poco control y aislamiento|Es la alta tensión con falta de apoyo social, la peor situación del modelo ampliado por Johnson y Hall.",
      "¿Cómo se resume la relación entre alta tensión y cardiopatía coronaria en Kivimäki et al. (2012)?|Consistente, pero modesta|Intensa, como la del tabaco|Inexistente en las cohortes|La razón de riesgo fue de 1,23, y la fracción atribuible, mucho menor que la del tabaco."
    ],
    inc: [
      "Sobre el modelo de Siegrist|Su variable central es la latitud de decisión|Entiende el trabajo como un intercambio|Considera la estima una vía de recompensa|La latitud de decisión, o control, es propia del modelo de Karasek."
    ],
    seq: [],
    cls: [
      "Modelo de estrés laboral|Karasek: control; trabajo pasivo; alta tensión|Siegrist: recompensa; sobreimplicación; trabajo como intercambio"
    ] },
  { t: "Acoso en el trabajo",
    tip: "El mobbing es una hostilidad sistemática y prolongada contra alguien con dificultad para defenderse. Lo definen la repetición, la duración y el desequilibrio de poder, así que una bronca aislada no lo es, aunque pueda merecer sanción. El criterio de Leymann (semanal, unos seis meses) es una convención de investigación, no un plazo para actuar. La prevalencia depende de cómo se pregunte.",
    v: [
      "Mobbing=Hostilidad repetida y prolongada contra alguien con dificultad para defenderse",
      "Criterio de Leymann=Conductas al menos semanales durante unos seis meses",
      "Acoso descendente=El que ejerce un superior sobre un subordinado",
      "Acoso horizontal=El que se produce entre iguales",
      "Acoso ascendente=El que ejerce el equipo contra un mando",
      "NAQ-R=Instrumento que pregunta por conductas negativas concretas",
      "LIPT=Instrumento de Leymann para evaluar el acoso",
      "Convenio 190 de la OIT=Protege de la violencia y el acoso aunque ocurran una sola vez"
    ],
    g: [
      "Los tres elementos que ayudan a reconocer el acoso son repetición, duración y ___ de poder.|desequilibrio|legitimidad|reparto",
      "Preguntar por el acoso sin dar una definición ___ la prevalencia obtenida.|aumenta|reduce|iguala",
      "Si un equipo hostiga durante meses a su jefa, el acoso es ___.|ascendente|descendente|horizontal",
      "La prevalencia media del acoso en Nielsen et al. (2010) fue del ___.|14,6 %|11,3 %|18,1 %",
      "A diciembre de 2026, el artículo 173.1 del Código Penal castiga el acoso laboral grave y ___.|reiterado|puntual|anónimo"
    ],
    tf: [
      "Una bronca aislada del jefe ya constituye mobbing.|F|Puede ser inaceptable y sancionable, pero el acoso es repetido, prolongado y con desequilibrio de poder.",
      "El desequilibrio de poder puede crearse durante el propio proceso de acoso.|V",
      "Hay que esperar a que se cumplan seis meses de hostigamiento para poder intervenir.|F|Los seis meses de Leymann son una convención de investigación, no un plazo para actuar.",
      "Una peor salud mental previa aumenta el riesgo de sufrir acoso, sin que eso culpe a la víctima.|V"
    ],
    q: [
      "Durante diez meses, los compañeros de Bruno no lo convocan a las reuniones, difunden rumores sobre él y le ocultan información. ¿Cómo se clasifica?|Acoso horizontal|Acoso ascendente|Conflicto entre iguales|Hay repetición, duración e indefensión, y procede de iguales. En un conflicto, las partes están en igualdad.",
      "Dos diseñadoras con el mismo poder discuten durante semanas por un proyecto. ¿Qué valoración es la adecuada?|Es un conflicto que debe gestionarse|Es acoso horizontal de baja gravedad|Es una tensión normal que no requiere nada|No hay desequilibrio de poder ni indefensión, pero conviene gestionarlo antes de que escale.",
      "Una encuesta da un 18 % de acoso y otra, un 11 %. La primera no definía el término y la segunda sí. ¿Qué puede concluirse?|Que no son comparables sin más|Que el acoso ha disminuido|Que la primera mide casos graves|La prevalencia depende de cómo se pregunte: con métodos distintos no tiene sentido comparar.",
      "A diciembre de 2026, ¿en qué es más amplio el Convenio 190 de la OIT que el concepto psicológico de acoso?|Abarca hechos que ocurren una sola vez|Se limita a conductas de un superior|Exige una hostilidad de seis meses|El concepto psicológico, el penal y el preventivo no coinciden exactamente."
    ],
    inc: [
      "Sobre las causas y la prevención del acoso|Basta con detectar el perfil del acosador|Lo favorecen los roles confusos y la pasividad|Requiere una investigación imparcial|El acoso prospera en ciertas condiciones organizativas. Hacen falta normas, formación y un procedimiento de denuncia."
    ],
    seq: [],
    cls: [
      "Dirección del acoso|Descendente: una directora humilla durante meses a un administrativo|Horizontal: tres cajeros aíslan durante meses a otro cajero|Ascendente: una plantilla hostiga durante meses a su encargado"
    ] },
  { t: "Evaluar los riesgos y prevenir",
    tip: "Los factores psicosociales son neutros, pasan a ser factores de riesgo si están mal diseñados y los riesgos psicosociales tienen una probabilidad alta de dañar. La evaluación mide condiciones de trabajo, no personas. La prevención primaria actúa sobre la causa, la secundaria refuerza los recursos y la terciaria repara el daño. La ley prioriza el origen y la protección colectiva.",
    v: [
      "Factor psicosocial=Condición organizativa del trabajo, neutra en sí misma",
      "Factor de riesgo psicosocial=Condición organizativa mal diseñada que puede dañar",
      "Riesgo psicosocial=Situación con una probabilidad alta de dañar, como la violencia o el acoso",
      "Prevención primaria=Elimina o reduce la causa en su origen",
      "Prevención secundaria=Aumenta los recursos para afrontar el riesgo",
      "Prevención terciaria=Repara el daño y facilita la vuelta al trabajo",
      "FPSICO 4.1=Método del INSST que mide nueve factores",
      "CoPsoQ-istas21=Adaptación del cuestionario de Copenhague"
    ],
    g: [
      "Entrenar a los mandos para manejar situaciones difíciles es prevención ___.|secundaria|primaria|terciaria",
      "La Ley 31/1995 antepone la protección ___ a la individual.|colectiva|personal|económica",
      "El horario, sin más, es un factor psicosocial ___.|neutro|dañino|protector",
      "A los 24 meses, el programa de bienestar de Reif et al. (2020) ___ las medidas de salud física.|no mejoró|sí mejoró|empeoró",
      "En Richardson y Rothstein (2008), las intervenciones con mayor efecto fueron las ___.|cognitivo-conductuales|de relajación y descanso|de rediseño del puesto"
    ],
    tf: [
      "El FPSICO permite diagnosticar qué empleados sufren un trastorno por estrés.|F|Evalúa condiciones de trabajo, no personas. No sirve para diagnosticar a nadie.",
      "A diciembre de 2026, la ley española obliga a evaluar los riesgos psicosociales, sin imponer un cuestionario.|V",
      "Los factores psicosociales son, por definición, perjudiciales para la salud.|F|Son neutros: pueden favorecer o perjudicar. Dañan cuando están mal diseñados.",
      "La reincorporación gradual tras una baja es una medida de prevención terciaria.|V"
    ],
    q: [
      "En un centro de llamadas se adapta la plantilla a las horas punta para evitar la sobrecarga. ¿Qué nivel de prevención es?|Primaria|Secundaria|Terciaria|Reduce la causa. Formar para manejar llamadas agresivas sería secundaria, y la atención psicológica tras el daño, terciaria.",
      "Un hotel cambia los turnos de un día para otro, lo que puede perjudicar a la plantilla. ¿Cómo se denomina esa condición?|Factor de riesgo psicosocial|Factor psicosocial neutro|Riesgo psicosocial consumado|El horario es un factor neutro, pero mal diseñado pasa a ser factor de riesgo. Los riesgos son el estrés crónico o el acoso.",
      "¿Qué función tiene el Criterio Técnico 104/2021 (situación a diciembre de 2026)?|Orientar a la Inspección de Trabajo|Fijar una lista obligatoria de evaluación|Aprobar el método FPSICO como único|No es una lista obligatoria para evaluar. Entre los métodos conocidos están FPSICO y CoPsoQ-istas21.",
      "¿Qué lectura de los programas individuales es más prudente?|Pueden aliviar, pero no corrigen la causa|Mejoran la salud física de forma segura|Carecen de todo efecto sobre el estrés|El entrenamiento cognitivo-conductual puede aliviar el estrés, pero no corrige una plantilla insuficiente."
    ],
    inc: [
      "Sobre una buena evaluación psicosocial|Termina con la entrega del informe|Cuenta con la participación de la plantilla|Combina cuestionarios, entrevistas y observación|Debe terminar en un plan con responsables, plazos y seguimiento."
    ],
    seq: [],
    cls: [
      "Nivel de prevención|Primaria: ajustar la plantilla a las horas punta; dar margen para salirse del guion|Secundaria: formar en manejo de llamadas agresivas; entrenar a los mandos|Terciaria: atención psicológica a quien ya sufre el daño; reincorporación gradual"
    ] }
] }
);

// SAIMAP Psicología · Psicología del Trabajo · Unidades 13–16
window.COURSE.units.push(
{ n: 13, t: "Quemarse por el trabajo", cap: 6, pir: "alta", mods: [
  { t: "Tres dimensiones y un fenómeno laboral",
    tip: "El burnout es una respuesta al estrés laboral crónico que no se ha logrado manejar. Maslach y Jackson (1981) describen tres dimensiones: agotamiento emocional, despersonalización y baja realización personal. La tercera va al revés: las dos primeras empeoran al subir y la realización personal, al bajar. La CIE-11 lo recoge como fenómeno ocupacional, no como enfermedad.",
    v: [
      "Burnout=Respuesta al estrés laboral crónico que no se ha logrado manejar",
      "Agotamiento emocional=Sensación de no tener ya nada que dar en el trabajo",
      "Despersonalización=Trato frío, distante o cínico hacia las personas a las que se atiende",
      "Baja realización personal=Impresión de hacer mal el trabajo y de no conseguir nada valioso",
      "Cinismo=Distancia hacia el propio trabajo, no hacia los usuarios, en la versión general",
      "Fenómeno ocupacional=Categoría de la CIE-11 (QD85) reservada al contexto laboral, no una enfermedad",
      "Boreout=Aburrimiento laboral por falta de estímulo, no por exceso de demandas",
      "Freudenberger (1974)=Describió el desgaste del voluntariado de una clínica gratuita de Nueva York"
    ],
    g: [
      "En la versión general del burnout, la realización personal pasa a llamarse ___.|eficacia profesional|autoestima laboral|satisfacción laboral",
      "De las tres dimensiones de Maslach y Jackson, la que empeora cuando baja es la ___.|realización personal|despersonalización|fatiga emocional",
      "Frente al burnout, el estrés laboral puede ser ___ y ceder cuando baja la demanda.|breve|crónico|cínico",
      "La CIE-11 describe el burnout con agotamiento, distancia mental o cinismo y menor ___ profesional.|eficacia|vocación|autonomía",
      "La depresión suele afectar a ___ de la vida, a diferencia del burnout.|todos los ámbitos|un solo ámbito|los fines de semana"
    ],
    tf: [
      "El DSM-5-TR incluye el burnout entre los trastornos mentales relacionados con el estrés.|F|El DSM-5-TR no lo recoge como trastorno mental.",
      "Al ampliarse el concepto a trabajos sin usuarios, la despersonalización pasó a formularse como cinismo.|V",
      "Una puntuación alta en realización personal es uno de los signos del burnout.|F|Es la baja realización personal. Altas son el agotamiento y la despersonalización.",
      "El cansancio, por intenso que sea, no incluye por sí mismo cinismo ni sensación de ineficacia.|V"
    ],
    q: [
      "Aitana, educadora social, llega exhausta, llama «casos» a los chicos del centro y cree que su labor no sirve. En su tiempo libre sigue disfrutando. ¿Qué patrón sugiere?|Burnout, sin dejar de valorar una depresión|Depresión, porque ya afecta a su trabajo diario|Fatiga, porque el descanso conserva su disfrute|Hay agotamiento, trato distante e ineficacia ligados al trabajo. Aun así conviene valorar la depresión, porque pueden coincidir.",
      "¿Qué perfil corresponde al burnout en el esquema de Maslach y Jackson?|Agotamiento y despersonalización altos, y realización baja|Agotamiento alto, y despersonalización y realización bajas|Agotamiento, despersonalización y realización altos|Las dos primeras dimensiones empeoran al subir, y la realización personal, al bajar.",
      "¿Qué diferencia la despersonalización del cinismo en las versiones del burnout?|El objeto de la distancia, usuarios o trabajo|La intensidad de la distancia, leve o grave|El momento en que surge, inicial o tardío|La despersonalización se dirige a las personas atendidas. El cinismo de la versión general, al propio trabajo.",
      "Un vigilante pasa turnos enteros sin nada que hacer y se siente vacío por falta de estímulo. ¿Qué concepto lo describe mejor?|Boreout|Burnout|Cinismo|El boreout o aburrimiento laboral nace de la falta de estímulo, no del exceso de demandas."
    ],
    inc: [
      "Sobre el burnout en la CIE-11|Puede aplicarse a cualquier ámbito vital|Figura como un fenómeno ocupacional|Incluye el agotamiento entre sus rasgos|La CIE-11 lo reserva al contexto laboral y lo describe con agotamiento, distancia mental o cinismo y menor eficacia."
    ],
    seq: [],
    cls: [
      "Puntuación en un perfil de burnout|Puntúa alto: agotamiento emocional; despersonalización; cinismo|Puntúa bajo: realización personal; eficacia profesional"
    ] },
  { t: "Cómo se llega y qué consecuencias tiene",
    tip: "La investigación apunta sobre todo a las condiciones de trabajo, que Maslach y Leiter ordenan en seis áreas de desajuste: carga, control, recompensa, comunidad, justicia y valores. Las cinco fases de la NTP 704 narran una trayectoria, pero no son etapas obligadas. Gil-Monte añade la culpa, que distingue el perfil 2 del perfil 1. Los estudios prospectivos muestran asociaciones con problemas posteriores, no causas probadas.",
    v: [
      "Áreas de desajuste=Carga, control, recompensa, comunidad, justicia y valores",
      "Desajuste de control=Poca capacidad de decidir sobre el propio trabajo",
      "Desajuste de valores=Choque entre lo que se cree y lo que se pide hacer",
      "Desajuste de comunidad=Aislamiento o conflicto con las personas del entorno laboral",
      "Indolencia=Indiferencia hacia las personas atendidas, según Gil-Monte",
      "Perfil 1 de Gil-Monte=Sin culpa relevante: se puede seguir trabajando, aunque sea mal",
      "Perfil 2 de Gil-Monte=Aparece la culpa y el deterioro suele ser mayor",
      "NTP 704=Nota técnica española de prevención que describe cinco fases del síndrome"
    ],
    g: [
      "Lo habitual es situar primero el ___ y ver el cinismo como una forma de protegerse.|agotamiento|aislamiento|desinterés",
      "Según Guthier et al. (2020), el efecto del burnout sobre los estresores percibidos fue ___ que el inverso.|mayor|menor|más breve",
      "En el modelo de Gil-Monte, lo que separa los dos perfiles es la presencia de ___.|culpa|indolencia|desgaste psíquico",
      "Que los festivos recaigan siempre en las mismas personas es un desajuste de ___.|justicia|comunidad|recompensa",
      "En los estudios prospectivos, el burnout se asoció con cardiopatía, dolor y ___.|diabetes tipo 2|asma bronquial|epilepsia focal"
    ],
    tf: [
      "Las fases de la NTP 704 están validadas como etapas por las que pasa toda persona que se quema.|F|Sirven para narrar una trayectoria. Hay quien se quema sin haber empezado con entusiasmo.",
      "Las características personales pueden influir en la vulnerabilidad, pero no explican por sí solas el burnout.|V",
      "Que el burnout se mida antes que la cardiopatía demuestra que la causa.|F|Refuerza la hipótesis, pero otros factores podrían explicar parte de la asociación.",
      "Una persona ya quemada puede vivir como más pesado el mismo trabajo, lo que alimenta un círculo.|V"
    ],
    q: [
      "Bruno, comercial de un banco, debe colocar a jubilados un producto que considera perjudicial. Tiene tiempo, buen sueldo y un equipo unido. ¿Qué área está desajustada?|Valores|Recompensa|Comunidad|Choca lo que cree con lo que se le pide. Sueldo y equipo no plantean problemas, así que no es recompensa ni comunidad.",
      "Una profesora quemada trata con indiferencia a su alumnado y se reprocha cada día haberse vuelto así. Según Gil-Monte, ¿qué caso es?|Perfil 2, con peor pronóstico|Perfil 1, con peor pronóstico|Perfil 2, con deterioro leve|La culpa por la indolencia caracteriza el perfil 2, en el que el deterioro suele ser mayor.",
      "Nadie comenta nunca un proyecto bien hecho. Según Maslach y Leiter, ¿en qué área está el desajuste?|Recompensa|Comunidad|Control|La recompensa abarca la falta de pago, de reconocimiento o de satisfacción.",
      "¿Qué hallaron Guthier, Dormann y Voelkle (2020) sobre estresores y burnout?|Una influencia en los dos sentidos|Una influencia solo de los estresores|Una ausencia de relación en el tiempo|En 48 estudios longitudinales, el efecto de los estresores fue pequeño y el del burnout sobre los estresores percibidos, mayor."
    ],
    inc: [
      "Sobre el modelo de Gil-Monte|La culpa es relevante en los dos perfiles|La ilusión por el trabajo aparece disminuida|La indolencia se dirige a las personas atendidas|La culpa solo es relevante en el perfil 2. En el perfil 1, la persona puede seguir trabajando aunque lo haga mal."
    ],
    seq: [
      "Fases del burnout según la NTP 704|Entusiasmo>Estancamiento>Frustración>Apatía>Quemado"
    ],
    cls: [
      "Problemas asociados al burnout en estudios prospectivos|Físicos: cardiopatía; diabetes tipo 2; dolor|Psicológicos: insomnio; síntomas depresivos|Laborales: absentismo"
    ] },
  { t: "Medir sin diagnosticar de más",
    tip: "El MBI para profesiones asistenciales tiene 22 ítems (9, 5 y 8), se responde por frecuencia y se lee como un perfil, sin sumar las tres dimensiones. Otros cuestionarios parten de otra idea del síndrome: OLBI, CBI, CESQT y BAT. Ninguno diagnostica por sí solo: una evaluación seria combina cuestionario, entrevista y análisis del puesto.",
    v: [
      "MBI=Instrumento clásico de 22 ítems en su versión para profesiones asistenciales",
      "MBI-GS=Versión general que mide agotamiento, cinismo y eficacia profesional",
      "OLBI=Cuestionario de dos dimensiones: agotamiento y desvinculación del trabajo",
      "CBI=Mide el desgaste personal, el ligado al trabajo y el ligado a las personas atendidas",
      "CESQT=Mide ilusión por el trabajo, desgaste psíquico, indolencia y culpa",
      "BAT=Mide agotamiento, distancia mental y deterioro cognitivo y emocional",
      "Lectura en perfil=Interpretar una puntuación por dimensión en vez de un total",
      "Rotenstein et al. (2018)=Hallaron al menos 142 definiciones distintas en 182 estudios de médicos"
    ],
    g: [
      "De los 22 ítems del MBI, ___ corresponden a la despersonalización.|5|8|9",
      "El MBI pregunta por la ___ con que se vive cada situación.|frecuencia|gravedad|duración",
      "El cuestionario que incluye fallos de atención o memoria es el ___.|BAT|CBI|OLBI",
      "Además del cuestionario y la entrevista, una evaluación seria incluye el análisis del ___.|puesto|salario|historial",
      "El BAT se desarrolló con 1.500 personas trabajadoras de ___.|Flandes|Utrecht|Nueva York"
    ],
    tf: [
      "La puntuación total del MBI, suma de sus 22 ítems, resume bien la gravedad del burnout.|F|La realización personal puntúa en dirección contraria: se lee un perfil con una puntuación por dimensión.",
      "Las grandes diferencias de prevalencia entre estudios muestran que el burnout no es un problema real.|F|Muestran que no hay una cifra única, porque cambian los instrumentos y los criterios.",
      "El CESQT procede del modelo de Gil-Monte, y el OLBI se vincula al trabajo de Demerouti.|V",
      "Una puntuación alta en un cuestionario de burnout puede esconder un duelo o un problema médico.|V"
    ],
    q: [
      "En un centro de llamadas, el equipo de tarde puntúa muy alto en agotamiento. ¿Qué paso orienta mejor la solución?|Revisar sus turnos, pausas y carga|Identificar a las personas más débiles|Comunicar el diagnóstico a cada una|Sin el análisis del puesto, el informe solo pone una etiqueta. El cuestionario no diagnostica ni sirve para señalar a nadie.",
      "Un titular dice que «la mitad de los médicos está quemada». ¿Qué falta para poder interpretarlo?|El instrumento y el criterio usados|El hospital y la especialidad de origen|La edad y la antigüedad de los médicos|Con definiciones tan dispares, la prevalencia del agotamiento emocional iba del 0 % al 86,2 % según el estudio.",
      "¿Qué tienen en común los puntos de corte basados en el tercio superior de la muestra?|Siempre señalan casos altos|Nunca señalan casos altos|Solo señalan casos clínicos|Son arbitrarios: un tercio saldrá siempre alto, esté como esté la plantilla.",
      "¿Cómo se reparten los 22 ítems del MBI asistencial?|9 agotamiento, 5 despersonalización y 8 realización|8 agotamiento, 9 despersonalización y 5 realización|9 agotamiento, 8 despersonalización y 5 realización|La despersonalización es la escala más corta, con 5 ítems, y el agotamiento emocional, la más larga, con 9."
    ],
    inc: [
      "Sobre la evaluación del burnout|Los resultados se dan con nombre y apellidos|Los cuestionarios habituales son autoinformes|La entrevista explora lo que pasa fuera del trabajo|Los resultados se dan por grupos bastante amplios para que nadie sea identificable."
    ],
    seq: [],
    cls: [
      "Cuestionario al que pertenece cada componente|MBI: despersonalización; realización personal|CESQT: indolencia; culpa; ilusión por el trabajo|BAT: distancia mental; deterioro cognitivo; deterioro emocional"
    ] },
  { t: "Intervenir en la persona y en la organización",
    tip: "Las medidas se clasifican por su momento (primaria, secundaria o terciaria) y por su destinatario (persona u organización). En personal médico, las intervenciones organizativas redujeron más el burnout que las individuales (Panagioti et al., 2017), aunque ambas ayudaron. La regla práctica es primero el origen y después la persona, sin hacer esperar a quien ya sufre.",
    v: [
      "Prevención primaria=Actúa sobre las causas, como la carga, la plantilla o los roles",
      "Prevención secundaria=Refuerza los recursos y responde a los primeros signos",
      "Prevención terciaria=Ayuda a recuperarse a quien ya está afectado",
      "Panagioti et al. (2017)=Metaanálisis que halló mayor efecto en las medidas dirigidas a la organización",
      "Aust et al. (2023)=Evidencia de calidad alta a favor de las intervenciones organizativas",
      "West et al. (2016)=Reunieron ensayos y cohortes de médicos: el burnout global bajó del 54 % al 44 %",
      "Artículo 156.2 e)=Vía de la LGSS para reconocer el burnout como accidente de trabajo (diciembre de 2026)",
      "Vuelta gradual=Reincorporación tras una baja con el puesto adaptado"
    ],
    g: [
      "La regla práctica para intervenir es «primero el ___, después la persona».|origen|síntoma|mando",
      "En West et al. (2016), el burnout global de los médicos bajó del 54 % al ___.|44 %|34 %|18 %",
      "En Panagioti et al. (2017), el efecto de las intervenciones sobre la organización fue de ___.|−0,45|−0,18|−0,62",
      "Tras una baja por burnout, volver al mismo puesto en las mismas condiciones invita a ___.|recaer|negociar|desconectar",
      "Los datos de Panagioti et al. (2017) proceden de profesionales de la ___.|medicina|enseñanza|hostelería"
    ],
    tf: [
      "En Panagioti et al. (2017), las intervenciones dirigidas al individuo no tuvieron efecto, porque su intervalo incluía el cero.|F|Su efecto fue pequeño, −0,18, pero el intervalo, de −0,32 a −0,03, no incluye el cero.",
      "En España, a diciembre de 2026, el reconocimiento del burnout como accidente de trabajo exige probar el vínculo laboral.|V",
      "Que un tribunal reconozca el burnout como accidente de trabajo lo convierte en un diagnóstico clínico.|F|Es una calificación jurídica y no cambia su estatus clínico.",
      "Quien ya está afectado necesita ayuda sin esperar a que termine la reorganización del servicio.|V"
    ],
    q: [
      "En una planta de hospital, cada enfermera cubre el trabajo de dos. La dirección ofrece un curso de respiración. ¿Qué valoración es la adecuada?|Puede aliviar, pero deja intacta la causa|Es prevención primaria dirigida a la causa|Es inútil, porque lo individual nunca ayuda|Lo individual tiene un efecto pequeño, no nulo. Falta actuar sobre el origen, que es la carga.",
      "¿Qué medida es prevención primaria dirigida a la organización?|Ajustar la carga y los horarios|Crear un grupo de apoyo mutuo|Adaptar el puesto tras la baja|El grupo de apoyo es secundario y se dirige a la persona. Adaptar el puesto tras la baja es terciario.",
      "¿Por qué no se pueden trasladar sin más los datos de Panagioti et al. (2017) a un almacén?|Solo estudiaron personal médico|Solo estudiaron medidas individuales|Solo estudiaron un centro de trabajo|La dirección del resultado es útil, pero la muestra era de profesionales de la medicina.",
      "¿Qué limita las conclusiones causales de parte de la revisión de West et al. (2016)?|Sus cohortes sin sorteo|Sus ensayos aleatorizados|Sus medidas fisiológicas|Incluyó 15 ensayos aleatorizados y 37 cohortes. Sin asignación al azar, las conclusiones causales son más débiles."
    ],
    inc: [
      "Sobre la intervención en el burnout|La atención psicológica confidencial debe ser obligatoria|La participación en los cuadrantes da voz al equipo|La medida antes y después permite evaluar el plan|El apoyo psicológico ha de ser confidencial y voluntario."
    ],
    seq: [],
    cls: [
      "Nivel de prevención|Primaria: ajustar la plantilla; clarificar los roles|Secundaria: grupos de apoyo; formar a los mandos; manejo del estrés|Terciaria: atención psicológica; vuelta gradual al puesto"
    ] }
] },
{ n: 14, t: "Trabajar con energía", cap: 7, pir: "media", mods: [
  { t: "Creerse capaz",
    tip: "La autoeficacia es la confianza en la propia capacidad para organizar y ejecutar lo que exige una situación (Bandura, 1977, 1997). No es autoestima ni expectativa de resultado. Se alimenta de cuatro fuentes, de mayor a menor fuerza: experiencias de dominio, experiencia vicaria, persuasión verbal y estados fisiológicos y afectivos. Su aportación propia al rendimiento es pequeña (Judge et al., 2007).",
    v: [
      "Autoeficacia=Confianza en poder organizar y ejecutar las acciones que exige una situación",
      "Expectativa de resultado=Creencia sobre lo que ocurrirá si se actúa",
      "Locus de control=Creencia sobre si los resultados dependen de la propia conducta o de algo externo",
      "Experiencias de dominio=Haber logrado algo con esfuerzo propio, la fuente más potente",
      "Experiencia vicaria=Ver que alguien parecido a uno lo consigue",
      "Persuasión verbal=Recibir ánimo creíble y realista de otra persona",
      "Generalidad=Dimensión que indica a cuántas situaciones se extiende la confianza",
      "Eficacia colectiva=Creencia compartida de un equipo en su capacidad conjunta"
    ],
    g: [
      "La autoeficacia predice mejor la conducta si se mide para una tarea ___.|concreta|habitual|compleja",
      "El grado de seguridad con que alguien se cree capaz es la ___ de la autoeficacia.|fuerza|generalidad|dificultad",
      "Al controlar inteligencia, personalidad y experiencia, la aportación de la autoeficacia se nota sobre todo en tareas ___.|sencillas|complejas|creativas",
      "Un éxito atribuido a la ___ apenas refuerza la autoeficacia.|suerte|práctica|estrategia",
      "La escala de autoeficacia de Schwarzer y Jerusalem (1995) es de tipo ___.|general|laboral|académico"
    ],
    tf: [
      "La eficacia colectiva de un equipo es la media de las autoeficacias de sus miembros.|F|Es una creencia compartida en la capacidad conjunta. Puede ser baja en un equipo de personas muy seguras.",
      "Parte de la relación entre autoeficacia y rendimiento se debe a que rendir bien aumenta la confianza.|V",
      "Una autoestima alta implica una autoeficacia alta en las tareas del puesto.|F|La autoestima valora a la persona. Alguien puede quererse mucho y saberse torpe en una tarea.",
      "Un exceso de confianza puede reducir la preparación de una misma persona, según Vancouver et al. (2014).|V"
    ],
    q: [
      "«Sé redactar un buen informe, pero la dirección no lo va a leer». ¿Qué muestra esta persona?|Autoeficacia alta y expectativa de resultado baja|Autoeficacia baja y expectativa de resultado alta|Autoestima alta y optimismo general también alto|Confía en su capacidad, no en las consecuencias de ejercerla. Es la trampa PIR clásica del tema.",
      "Noa teme hablar ante clientes. Su tutora le explica que el pulso acelerado es activación y no una señal de incapacidad. ¿Sobre qué fuente actúa?|Los estados fisiológicos|La experiencia vicaria|Las experiencias de dominio|Reinterpretar las propias sensaciones actúa sobre los estados fisiológicos y afectivos, la cuarta fuente.",
      "¿Qué programa aprovecha mejor la fuente más potente de autoeficacia?|Tareas graduadas con ayuda inicial|Vídeos de compañeros con éxito|Mensajes de ánimo de la jefatura|Las tareas graduadas facilitan logros propios, es decir, experiencias de dominio. Las otras son vicaria y persuasión.",
      "¿Qué fracaso daña menos la autoeficacia?|El atribuido a una estrategia mejorable|El atribuido a una incapacidad permanente|El atribuido a una falta estable de talento|La persona interpreta sus experiencias: una estrategia se puede cambiar y una incapacidad fija, no."
    ],
    inc: [
      "Sobre la autoeficacia según Bandura|Equivale a la competencia real de la persona|Influye en la persistencia ante los obstáculos|Influye en las tareas que la persona elige|Se alimenta de la competencia real, pero no equivale a ella: dos personas igual de formadas pueden diferir en lo que creen."
    ],
    seq: [
      "Fuentes de la autoeficacia, de mayor a menor fuerza|Experiencias de dominio>Experiencia vicaria>Persuasión verbal>Estados fisiológicos y afectivos"
    ],
    cls: [
      "Tipo de creencia|Autoeficacia: puedo preparar bien la propuesta; soy capaz de explicar el producto|Expectativa de resultado: si la preparo bien nos darán el contrato; si lo explico bien el cliente lo comprará"
    ] },
  { t: "Vigor, dedicación y absorción",
    tip: "El engagement es un estado mental positivo y persistente, relacionado con el trabajo, con tres dimensiones: vigor, dedicación y absorción (Schaufeli et al., 2002). El vigor y la dedicación son el núcleo. No es satisfacción, compromiso organizacional, adicción al trabajo ni flow. Se mide con la UWES, y se discute si es el polo opuesto del burnout o un estado distinto.",
    v: [
      "Engagement=Estado mental positivo y persistente de vigor, dedicación y absorción",
      "Vigor=Energía, disposición a esforzarse y persistencia ante las dificultades",
      "Dedicación=Implicación, entusiasmo y sensación de que el trabajo tiene significado",
      "Absorción=Concentración plena: el tiempo pasa deprisa y cuesta dejar la tarea",
      "Adicción al trabajo=Exceso de trabajo por compulsión, con malestar al parar",
      "Flow=Experiencia breve e intensa ligada a una actividad concreta",
      "UWES=Cuestionario de Utrecht con versiones de 17, 9 y 3 ítems",
      "Kahn (1990)=Describió la presencia física, mental y emocional en el papel laboral"
    ],
    g: [
      "El núcleo del engagement lo forman el vigor y la ___.|dedicación|absorción|satisfacción",
      "El objeto del compromiso organizacional es la ___, no la tarea.|organización|profesión|jefatura",
      "Frente a la satisfacción, que puede ser tranquila, el engagement incluye ___.|activación|compulsión|valoración",
      "La UWES pregunta por la ___ de cada experiencia.|frecuencia|intensidad|antigüedad",
      "La UWES de ___ ítems está pensada para encuestas amplias.|3|9|17"
    ],
    tf: [
      "La absorción es una forma leve de adicción al trabajo, porque en ambas cuesta dejar la tarea.|F|En la absorción falta la compulsión y el malestar al parar, que son lo propio de la adicción.",
      "Una persona puede tener mucho engagement y, a la vez, querer marcharse de su empresa.|V",
      "Está demostrado que el engagement es el polo opuesto del burnout y que basta con medir uno de los dos.|F|Es una de las dos posturas. La otra los ve como estados distintos con relación negativa.",
      "Una puntuación baja en la UWES puede informar de un mal puesto, no de un mal profesional.|V"
    ],
    q: [
      "Ciro y Vera salen tarde de la oficina. Ciro disfruta y desconecta al llegar a casa. Vera se siente culpable cuando descansa. ¿Qué describe mejor a cada uno?|Ciro, engagement, y Vera, adicción|Ciro, adicción, y Vera, engagement|Ciro, flow, y Vera, absorción|Las horas coinciden. Lo decisivo es la compulsión y el malestar al parar, que solo aparecen en Vera.",
      "Un programador pierde la noción del tiempo durante una hora resolviendo un error difícil. ¿Qué término encaja mejor con ese episodio?|Flow|Dedicación|Compromiso|El flow es una experiencia breve e intensa ligada a una actividad, mientras que el engagement es un estado persistente.",
      "¿Qué permite concluir Harter et al. (2002) con sus 7.939 unidades de negocio?|Que hay asociación con los resultados|Que el engagement causa los resultados|Que los resultados no guardan relación|Son asociaciones, con datos y medida de una consultora, y la causalidad puede ir en ambos sentidos.",
      "¿Por qué se evita traducir engagement como «compromiso»?|Porque alude al vínculo con la organización|Porque alude a la adicción al propio trabajo|Porque alude a un estado muy breve e intenso|En la disciplina, «compromiso» designa ya el vínculo con la organización."
    ],
    inc: [
      "Sobre el debate en torno al engagement|Cole et al. (2012) niegan su solapamiento con el burnout|Christian et al. (2011) defienden que añade predicción|Se discute su parecido con la satisfacción laboral|Cole et al. (2012) advierten precisamente de que se solapa mucho con el burnout."
    ],
    seq: [],
    cls: [
      "Dimensiones de cada estado|Engagement: vigor; dedicación; absorción|Burnout: agotamiento; cinismo; baja eficacia profesional"
    ] },
  { t: "Demandas, recursos y espirales",
    tip: "El modelo de demandas y recursos laborales (DRL) describe dos procesos: las demandas altas y mantenidas llevan al agotamiento, y los recursos, al engagement. Además, los recursos amortiguan las demandas y motivan más cuando estas son altas. En el tiempo hay espirales de ganancia y de pérdida. Su flexibilidad es también su límite: indica dónde mirar, pero no por qué actúa un recurso.",
    v: [
      "Demandas laborales=Aspectos del puesto que exigen un esfuerzo sostenido y tienen un coste",
      "Recursos laborales=Ayudan a lograr metas, reducen costes o permiten aprender",
      "Deterioro de la salud=Proceso que va de las demandas altas al agotamiento y a un peor rendimiento",
      "Proceso motivacional=Camino que va de los recursos al engagement y al mejor rendimiento",
      "Capital psicológico=Esperanza, optimismo, resiliencia y autoeficacia en conjunto",
      "Espiral de ganancia=Refuerzo mutuo en el tiempo entre recursos, autoeficacia y engagement",
      "Autosabotaje=Conductas de quien está agotado que levantan obstáculos propios",
      "Job crafting=Modificar por iniciativa propia las tareas, las relaciones o el sentido del trabajo"
    ],
    g: [
      "Los recursos motivan más cuando las demandas son ___.|altas|bajas|estables",
      "Poder fijar pausas reduce el peso de una avalancha de llamadas: el recurso ___ la demanda.|amortigua|elimina|sustituye",
      "En el modelo DRL, la resiliencia y el optimismo son recursos ___.|personales|laborales|sociales",
      "Tims et al. (2012) describen el job crafting como buscar recursos y ___, y reducir obstáculos.|retos|ascensos|incentivos",
      "La espiral de pérdida suele empezar en unas ___ excesivas.|demandas|recompensas|expectativas"
    ],
    tf: [
      "El concepto de autosabotaje implica que la persona agotada es la responsable de su espiral de pérdida.|F|No debe usarse para culpar: la espiral suele empezar en unas demandas excesivas.",
      "Una ventaja del DRL es que sirve para puestos muy distintos, cada uno con sus demandas y recursos.|V",
      "El DRL explica por sí solo por qué un recurso concreto produce un determinado efecto.|F|Ese es su límite: indica dónde mirar, pero no explica por sí solo el mecanismo.",
      "La retroalimentación y el desarrollo profesional se consideran recursos del puesto.|V"
    ],
    q: [
      "A Teo, cocinero, le dejan rediseñar un menú. Sale bien, confía más en sí mismo, propone otro cambio y su jefa le da más margen. ¿Qué describe el caso?|Una espiral de ganancia|Un proceso de deterioro|Un efecto amortiguador|Recursos, autoeficacia y engagement se refuerzan entre sí a lo largo del tiempo.",
      "Según el DRL, ¿por dónde pasa el proceso de deterioro de la salud?|Por el agotamiento|Por el engagement|Por el autosabotaje|Las demandas altas y mantenidas llevan al agotamiento y, desde ahí, a problemas de salud y peor rendimiento.",
      "Una recepcionista reorganiza por su cuenta el orden de sus tareas y pide aprender un idioma para atender a más clientes. ¿Qué hace?|Job crafting|Autosabotaje|Persuasión verbal|Modifica por iniciativa propia sus tareas y busca más retos y recursos.",
      "Dos equipos afrontan la misma carga alta. Uno tiene autonomía y apoyo, y el otro no. ¿Qué predice el DRL para el primero?|Menos agotamiento y más motivación|Menos agotamiento y menos motivación|Igual agotamiento y más absentismo|Los recursos amortiguan las demandas y, además, motivan más cuando estas son altas."
    ],
    inc: [
      "Sobre las demandas y los recursos laborales|Las interrupciones frecuentes son un recurso|El trato con personas difíciles es una demanda|La autonomía para decidir es un recurso|Las interrupciones exigen un esfuerzo sostenido y tienen un coste: son una demanda."
    ],
    seq: [
      "Espiral de pérdida en el modelo DRL|Demandas excesivas>Agotamiento>Errores y evitación de la ayuda>Nuevas demandas"
    ],
    cls: [
      "Elementos del modelo DRL|Demandas: carga; interrupciones; trato con personas difíciles|Recursos del puesto: autonomía; apoyo; retroalimentación|Recursos personales: autoeficacia; optimismo; resiliencia"
    ] },
  { t: "Intervenciones positivas con rigor",
    tip: "Las intervenciones positivas buscan aumentar lo que funciona y complementan la prevención del daño, no la sustituyen. Su efecto medio sobre el engagement es pequeño pero positivo (Knight et al., 2017). Antes de empezar hay que diagnosticar, corregir los riesgos en su origen, garantizar la voluntariedad, prever un mecanismo y planear la evaluación.",
    v: [
      "Intervenciones positivas=Buscan aumentar lo que funciona, además de reparar lo que falla",
      "Modelo HERO=Organización saludable y resiliente con tres componentes relacionados",
      "Positividad obligatoria=Exigir alegría sin cambiar las condiciones de trabajo",
      "Knight et al. (2017)=14 estudios con un efecto medio de 0,29 sobre el engagement",
      "Oprea et al. (2019)=Revisión en que los programas aumentaron el job crafting en 0,26",
      "Fleming (2024)=Encuesta en que quienes usaban programas de bienestar no estaban mejor",
      "Resultados saludables=Componente de HERO que es a la vez económico y social",
      "Promoción de la salud=Hábitos, relajación o atención plena, siempre voluntarios"
    ],
    g: [
      "En Knight et al. (2017), dieron mejores resultados los programas ___.|en grupo|en línea|individuales",
      "Exigir alegría sin cambiar las condiciones añade una demanda más: la de ___.|fingir|competir|producir",
      "Si hay un riesgo, debe corregirse ___ antes de entrenar a nadie para soportarlo.|en su origen|en la persona|en el mando",
      "Prevenir el daño y promover el bienestar son objetivos ___.|complementarios|alternativos|incompatibles",
      "Para saber si una intervención ha servido hacen falta medida previa, seguimiento y grupo de ___.|comparación|discusión|apoyo mutuo"
    ],
    tf: [
      "La encuesta de Fleming (2024) demuestra que los programas individuales de bienestar son inútiles.|F|Quizá se apunta quien peor se encuentra. Obliga a pedir pruebas, no a darlos por inútiles.",
      "Formar a los mandos para apoyar y reconocer es uno de los puntos en que puede actuar una intervención positiva.|V",
      "Que un programa aumente el job crafting prueba que los participantes se encontrarán mejor.|F|Es un paso intermedio, no una prueba de mayor bienestar.",
      "El modelo HERO combina prácticas saludables, personas y equipos saludables y resultados saludables.|V"
    ],
    q: [
      "Una empresa de limpieza con la mitad de la plantilla necesaria ofrece un taller de optimismo. Las valoraciones son buenas y las bajas aumentan. ¿Qué debió ir primero?|Ajustar la carga de trabajo|Hacer obligatorio el taller|Alargar el taller en el tiempo|Primero se corrige el riesgo en su origen. Que guste un curso no indica que resuelva el problema.",
      "¿Cómo se resume el efecto de las intervenciones sobre el engagement en Knight et al. (2017)?|Pequeño y positivo|Grande y positivo|Nulo en conjunto|El efecto medio fue de 0,29, con un intervalo de 0,12 a 0,46 que no incluye el cero.",
      "¿Qué ejemplo indica un mecanismo esperado en una intervención positiva?|Más autonomía para elevar el engagement|Más talleres para completar el catálogo|Más encuestas para cumplir el calendario|Hay que prever cómo actuará, como más autonomía, más engagement y menos intención de irse.",
      "Un taller de autoeficacia basado en sus cuatro fuentes, ¿en qué punto del DRL interviene?|En los recursos personales|En los recursos del puesto|En la promoción de la salud|La autoeficacia es un recurso personal. El trabajo con fortalezas y el coaching actúan en ese mismo punto."
    ],
    inc: [
      "Sobre las condiciones de una intervención positiva|Debe ser visible quién participa con entusiasmo|Debe partir de un diagnóstico del problema|Debe prever cómo se comprobará su efecto|Ha de ser voluntaria y confidencial: nadie debería tener que demostrar entusiasmo ante su jefe."
    ],
    seq: [],
    cls: [
      "Punto en que actúa la intervención|Recursos personales: talleres de autoeficacia; trabajo con fortalezas; coaching|Recursos del puesto: más autonomía; mejor retroalimentación; oportunidades de desarrollo|Promoción de la salud: relajación; atención plena"
    ] }
] },
{ n: 15, t: "Cultura y clima", cap: 7, pir: "baja", mods: [
  { t: "Los tres niveles de Schein",
    tip: "La cultura organizacional es el conjunto de supuestos básicos que un grupo aprende al resolver su adaptación externa y su integración interna, y que enseña a los nuevos. Schein distingue artefactos, valores declarados y supuestos básicos, de lo visible a lo profundo. Los artefactos se ven con facilidad, pero se interpretan con dificultad, y cuando valores y supuestos chocan, la gente aprende de los supuestos.",
    v: [
      "Cultura organizacional=Supuestos que un grupo aprende al resolver sus problemas y enseña a quien llega",
      "Artefactos=Espacios, ropa, jerga o rituales, fáciles de ver y difíciles de interpretar",
      "Valores declarados=Lo que la organización dice que importa, en lemas, códigos y estrategias",
      "Supuestos básicos=Creencias que casi nadie formula y que se notan cuando alguien las incumple",
      "Adaptación externa=Tipo de problema que consiste en sobrevivir en el entorno",
      "Integración interna=Tipo de problema que consiste en funcionar como grupo",
      "Atracción-selección-desgaste=Modelo de Schneider (1987): se elige a gente parecida y quien no encaja se va",
      "Metamorfosis=Etapa en que se adoptan papeles y normas hasta sentirse de la casa"
    ],
    g: [
      "Para Schein, el nivel más profundo de la cultura son los ___.|supuestos básicos|valores declarados|artefactos visibles",
      "La etapa en que la persona contrasta su idea previa con la realidad es la de ___.|encuentro|anticipación|metamorfosis",
      "Los grupos con reglas propias dentro de una misma organización forman ___.|subculturas|subclimas|subsistemas",
      "La cultura se transmite a quienes llegan mediante la ___.|socialización|formalización|negociación",
      "Cambiar los supuestos es lento porque cuestiona lo que daba ___.|seguridad|autoridad|beneficios"
    ],
    tf: [
      "Los valores declarados son el nivel más profundo, porque expresan lo que la organización cree de verdad.|F|Dicen lo que la organización afirma que importa. Lo más profundo son los supuestos básicos.",
      "Una oficina sin despachos puede expresar igualdad, ahorro o ganas de vigilar.|V",
      "Como los artefactos están a la vista, basta con observarlos para descifrar una cultura.|F|Se ven con facilidad, pero se interpretan con dificultad: hay que preguntar y ver qué ocurre en un conflicto.",
      "Una acogida honesta reduce el choque de la etapa de encuentro.|V"
    ],
    q: [
      "Una consultora proclama «aquí se concilia», pero quien pide reducción de jornada deja de recibir buenos clientes. ¿Qué nivel guía la conducta?|El supuesto de que conciliar se paga|El valor de la conciliación proclamada|El artefacto del lema en la pared|Cuando el valor declarado choca con el supuesto, la gente aprende del segundo.",
      "El uniforme y las anécdotas que se cuentan en la cafetería de una empresa son…|artefactos|valores declarados|supuestos básicos|Los artefactos son lo que se ve, se oye y se siente al entrar: ropa, jerga, rituales o anécdotas.",
      "Antes de entrar en un bufete, Elsa se imagina cómo será por lo que le cuentan. ¿En qué etapa de la socialización está?|Anticipatoria|Encuentro|Metamorfosis|La etapa anticipatoria es previa a la entrada. El encuentro contrasta esa idea con la realidad.",
      "¿Qué dos tipos de problemas resuelve un grupo al formar su cultura, según Schein?|Adaptación externa e integración interna|Selección externa y promoción interna|Negociación externa y disciplina interna|La adaptación externa es sobrevivir en el entorno, y la integración interna, funcionar como grupo."
    ],
    inc: [
      "Sobre el origen y el cambio de la cultura|Un lema nuevo modifica pronto los supuestos|Los fundadores imponen sus primeras soluciones|Lo que premian los mandos también la moldea|Cambiar el lema es rápido, pero los supuestos cambian despacio. El mural no modifica nada si el control sigue igual."
    ],
    seq: [
      "Etapas de la socialización|Anticipatoria>Encuentro>Metamorfosis"
    ],
    cls: [
      "Niveles de la cultura según Schein|Artefactos: jerga; rituales; distribución de los espacios|Valores declarados: lemas; códigos; estrategias|Supuestos básicos: creencias que nadie formula; lo que se nota al incumplirlo"
    ] },
  { t: "Comparar culturas",
    tip: "El modelo de valores en competencia cruza flexibilidad frente a control y orientación interna frente a externa, y da cuatro culturas: clan, adhocracia, mercado y jerarquía. Casi todas las organizaciones las mezclan. El OCAI mide su peso relativo repartiendo 100 puntos. La cultura nacional de Hofstede describe promedios de países, y aplicarlos a una persona es una falacia ecológica.",
    v: [
      "Clan=Cultura flexible e interna que valora cohesión y participación",
      "Adhocracia=Cultura flexible y externa que valora innovación, iniciativa y riesgo",
      "Mercado=Cultura de control y externa, guiada por metas, competencia y resultados",
      "Jerarquía=Cultura de control e interna que valora normas, estabilidad y eficiencia",
      "OCAI=Cuestionario que reparte 100 puntos entre cuatro descripciones de cultura",
      "Hofstede (1980)=Comparó países con encuestas a empleados de una multinacional",
      "Falacia ecológica=Deducir cómo es una persona a partir del promedio de su grupo",
      "Hartnell et al. (2011)=84 estudios: asociación con la eficacia y apoyo desigual al modelo"
    ],
    g: [
      "Clan y adhocracia comparten la ___ y difieren en la orientación.|flexibilidad|jerarquía|estabilidad",
      "Mercado y jerarquía coinciden en el polo de ___.|control|innovación|participación",
      "El OCAI se responde dos veces: sobre la situación actual y sobre la ___.|deseada|anterior|temida",
      "El modelo de Hofstede incluye hoy ___ dimensiones.|seis|cuatro|cinco",
      "El modelo de valores en competencia nació del estudio de los criterios de ___.|eficacia|selección|liderazgo"
    ],
    tf: [
      "Una cultura de mercado es la propia de las empresas que venden productos.|F|«Mercado» indica que la organización se guía por la competencia y los resultados, no que venda cosas.",
      "En el OCAI, subir en una cultura obliga a bajar en otra, porque los puntos se reparten.|V",
      "Como los valores compiten, una organización solo puede tener una de las cuatro culturas.|F|Casi todas las mezclan en distinta proporción: los valores compiten, pero no se excluyen.",
      "Los métodos cualitativos ayudan a descubrir supuestos que después una encuesta puede comprobar.|V"
    ],
    q: [
      "Una cooperativa de vivienda cuida la participación de sus socios y deja mucho margen para adaptarse, mirando sobre todo hacia dentro. ¿Qué cultura predomina?|Clan|Adhocracia|Jerarquía|El clan es flexible y de orientación interna. La adhocracia también es flexible, pero mira hacia fuera.",
      "Una directiva espera que un fichaje sea muy individualista «porque lo es su país». ¿Qué error comete?|Una falacia ecológica|Un cambio de referente|Un sesgo de acuerdo|Las dimensiones de Hofstede describen promedios de países y no dicen nada seguro sobre una persona concreta.",
      "¿Qué indica una puntuación alta en clan en el OCAI?|Su peso frente a las otras tres|Su intensidad frente a otras empresas|Su eficacia frente a las otras tres|Al repartir 100 puntos, el perfil muestra el peso relativo de cada cultura, no su intensidad.",
      "¿Qué se puede concluir de Hartnell et al. (2011)?|Tres culturas se asocian con la eficacia|Las culturas no se asocian con la eficacia|Las culturas producen siempre la eficacia|Clan, adhocracia y mercado se asociaban con criterios de eficacia, pero son asociaciones, no recetas."
    ],
    inc: [
      "Sobre la comparación de culturas|Schein propone compararlas con cuatro tipos|Cameron y Quinn aplicaron el modelo a la cultura|El OCI y el DOCS son otros cuestionarios|Schein propone descifrar cada cultura desde dentro. Los cuatro tipos son del modelo de valores en competencia."
    ],
    seq: [],
    cls: [
      "Valores de cada cultura|Clan: cohesión; participación; desarrollo de las personas|Adhocracia: innovación; iniciativa; riesgo|Jerarquía: normas; estabilidad; eficiencia"
    ] },
  { t: "El clima y cómo se mide",
    tip: "El clima recoge cómo se perciben las normas, las prácticas y los procedimientos, y qué conductas se premian. El clima psicológico es individual, y el organizacional, compartido: no basta con una media, hay que demostrar acuerdo, por ejemplo con el rwg. Conviene redactar los ítems sobre el grupo y preguntarse «¿clima para qué?», como en los climas de servicio o de seguridad.",
    v: [
      "Clima psicológico=Percepción de cada persona sobre las políticas y prácticas de su entorno",
      "Clima organizacional=Percepción compartida del entorno, que exige demostrar acuerdo",
      "rwg=Índice que valora el acuerdo dentro de un grupo",
      "CCI=Indica cuánta variación se debe a pertenecer a un grupo u otro",
      "Cambio de referente=Redactar el ítem sobre el grupo y no sobre uno mismo (Chan, 1998)",
      "Climas estratégicos=Climas específicos que responden a la pregunta «¿clima para qué?»",
      "Seguridad psicológica=Creencia compartida de que se puede discrepar o admitir errores sin castigo",
      "Subclimas=Percepciones compartidas distintas dentro de una misma unidad"
    ],
    g: [
      "El índice que valora el acuerdo dentro de un grupo es el ___.|rwg|OCAI|CCI",
      "Para conocer el clima de un equipo, el ítem debe tomar como referente el ___.|equipo|encuestado|puesto",
      "En Christian et al. (2009), lo que más se asoció con los accidentes fue el clima de seguridad del ___.|grupo|individuo|sector",
      "Edmondson (1999) vinculó la seguridad psicológica de los equipos al ___.|aprendizaje|salario|absentismo",
      "Que en un grupo las ideas nuevas reciban tiempo y recursos indica un clima de ___.|innovación|seguridad|justicia"
    ],
    tf: [
      "La media de un grupo basta para afirmar que existe un clima compartido.|F|Hay que demostrar acuerdo: la misma media puede ocultar respuestas opuestas.",
      "La gente llega a compartir percepciones, en parte, porque comenta lo que pasa y construye una interpretación común.|V",
      "La seguridad psicológica es el clima que da prioridad a la prevención de accidentes cuando hay prisa.|F|Ese es el clima de seguridad. La psicológica es poder preguntar o admitir errores sin castigo.",
      "El clima incluye la percepción de las prácticas, estén o no escritas.|V"
    ],
    q: [
      "En un equipo de seis personas, las respuestas sobre apoyo son 1, 1, 1, 5, 5 y 5, con media de 3. ¿Qué conclusión es correcta?|No hay un clima de apoyo compartido|El clima de apoyo es intermedio y sólido|El clima de apoyo es alto y compartido|Nadie ha respondido 3: hay dos percepciones opuestas, y ese es el hallazgo que conviene investigar.",
      "¿Qué ítem aplica el cambio de referente?|«En mi equipo se escuchan las propuestas»|«Mi jefe tiene en cuenta mis propuestas»|«Estoy contento con cómo me escuchan»|El referente es el grupo. Las otras dos preguntan por la experiencia de quien responde.",
      "En un taller, las normas de prevención son excelentes, pero todos ven que con prisa se ignoran y se premia acabar antes. ¿Cómo es su clima de seguridad?|Bajo, porque la prevención no pesa|Alto, porque las normas son buenas|Intermedio, por la media de ambos|El clima recoge lo que se percibe que se espera y se premia, no lo que dicen las normas escritas.",
      "¿Qué informa la correlación intraclase (CCI) al estudiar el clima?|La variación debida al grupo|La satisfacción media del grupo|La gravedad de los desacuerdos|La CCI indica cuánta variación se debe a pertenecer a un grupo u otro. El rwg valora el acuerdo interno."
    ],
    inc: [
      "Sobre los niveles del clima|El clima psicológico es siempre compartido|El clima de equipo exige mostrar acuerdo|El referente puede ser el departamento|El clima psicológico es la percepción de cada persona. El compartido es el de equipo u organizacional."
    ],
    seq: [],
    cls: [
      "Referente del ítem|La persona: recibo ayuda cuando la necesito; mi jefa me informa de mis resultados|El grupo: en mi equipo se ayuda a quien lo necesita; en mi equipo se comparten los errores"
    ] },
  { t: "Dos conceptos que se complementan",
    tip: "La cultura pregunta por qué hacemos esto así, y el clima, cómo son aquí las cosas. La cultura es más profunda, lenta de cambiar y se estudia sobre todo con métodos cualitativos. El clima describe el entorno, mientras que la satisfacción evalúa la propia experiencia. El clima tiene nivel, alto o bajo, y fuerza, el grado de acuerdo.",
    v: [
      "Nivel del clima=Propiedad que indica si es alto o bajo",
      "Fuerza del clima=Grado de acuerdo entre quienes lo perciben",
      "Pregunta de la cultura=¿Por qué hacemos esto así?",
      "Pregunta del clima=¿Cómo son aquí las cosas?",
      "Satisfacción=Evaluación de la propia experiencia, no descripción del entorno",
      "Parker et al. (2003)=121 muestras que relacionan el clima psicológico con actitudes y rendimiento",
      "Schneider et al. (2002)=118 sucursales bancarias con apoyo parcial a la idea de la fuerza",
      "Schneider et al. (2026)=Proponen integrar cultura y clima en lugar de elegir uno"
    ],
    g: [
      "El estudio de la cultura procede de la antropología y la sociología, y el del clima, de la ___.|psicología|economía|lingüística",
      "Para intervenir, el clima es una buena entrada porque las ___ se pueden cambiar directamente.|prácticas|creencias|emociones",
      "El clima ___ el entorno y la satisfacción evalúa la propia experiencia.|describe|valora|prescribe",
      "En teoría, un clima ___ guía más la conducta, porque todos reciben el mismo mensaje.|fuerte|alto|positivo",
      "En un diagnóstico conviene mirar la ___ de las respuestas, y no solo las medias.|dispersión|rapidez|redacción"
    ],
    tf: [
      "Medir el clima consiste en averiguar si la plantilla está contenta.|F|El clima recoge cómo se perciben políticas y prácticas. Estar contento es satisfacción.",
      "Unas prácticas nuevas, mantenidas mucho tiempo, pueden acabar modificando los supuestos.|V",
      "Un clima fuerte es, por definición, un clima favorable.|F|La fuerza indica cuánto acuerdo hay. Que sea alto o bajo es el nivel.",
      "Parte de la investigación ha llamado clima organizacional a lo que eran percepciones individuales.|V"
    ],
    q: [
      "Hugo reconoce que en su empresa todo está muy ordenado y reglado, y lo detesta. ¿Qué muestra el caso?|Que clima y satisfacción no son lo mismo|Que cultura y clima coinciden por completo|Que un clima fuerte aumenta la satisfacción|Describe el entorno como ordenado, que es clima, y lo evalúa negativamente, que es satisfacción.",
      "En una empresa de reparto se percibe que se premia la rapidez. Detrás está la idea no escrita de que «el cliente enfadado es peor que el riesgo». ¿Qué es esa idea?|Cultura, por ser un supuesto|Clima, por ser una percepción|Satisfacción, por ser una valoración|La percepción de lo que se premia es clima. El supuesto que nadie ha escrito es cultura.",
      "En un equipo todos coinciden en que el apoyo es muy escaso. ¿Cómo es su clima de apoyo?|De nivel bajo y fuerza alta|De nivel alto y fuerza baja|De nivel bajo y fuerza baja|El nivel es bajo porque hay poco apoyo, y la fuerza es alta porque hay mucho acuerdo.",
      "¿Qué decisión va primero al diagnosticar el clima?|Fijar el nivel y el referente|Devolver los datos al equipo|Completar con entrevistas|Primero se decide si interesa el equipo, el departamento o la organización. Después, las facetas y la medida."
    ],
    inc: [
      "Sobre las diferencias entre cultura y clima|El clima cambia más despacio que la cultura|La cultura suele estudiarse de forma cualitativa|El clima resulta más fácil de expresar|Es al revés: la cultura cambia despacio y el clima, más deprisa."
    ],
    seq: [],
    cls: [
      "Cultura o clima|Cultura: supuestos y valores; cambio lento; método cualitativo|Clima: percepciones de las prácticas; cambio más rápido; encuesta|Satisfacción: evaluación de la propia experiencia"
    ] }
] },
{ n: 16, t: "Cambiar una organización", cap: 7, pir: "media", mods: [
  { t: "Por qué y cómo se cambia",
    tip: "Un cambio se clasifica por su origen, planificado o no, y por su alcance: de primer orden, un ajuste, o de segundo orden, una transformación del esquema. En el campo de fuerzas de Lewin suele ser más eficaz reducir lo que frena que empujar más. Las tres fases de descongelar, cambiar y recongelar se le atribuyen, pero no las desarrolló como tal. Los ocho pasos de Kotter son una guía profesional, no una teoría contrastada.",
    v: [
      "Cambio de primer orden=Ajuste dentro del mismo esquema de funcionamiento",
      "Cambio de segundo orden=Transformación del propio esquema, no un simple ajuste",
      "Cambio evolutivo=Ajuste no planificado, como cambiar de proveedor porque el habitual cierra",
      "Cambio revolucionario=Transformación no planificada, como reconvertirse tras perder el negocio",
      "Parte emergente=Lo que surge sobre la marcha cuando la gente adapta un cambio planificado",
      "Campo de fuerzas=Análisis de lo que impulsa y lo que frena un cambio, propuesto por Lewin",
      "Kotter (1996)=Guía de ocho pasos que empieza por crear urgencia",
      "Desarrollo organizacional=Cambio planificado y participativo para mejorar a la vez eficacia y salud"
    ],
    g: [
      "Un cambio planificado y de primer orden es un cambio de ___.|desarrollo|transformación|revolución",
      "Según el campo de fuerzas, suele ser más eficaz ___ las fuerzas que frenan.|reducir|ignorar|compensar",
      "En el ciclo del desarrollo organizacional, tras el diagnóstico viene la ___.|devolución|evaluación|acción",
      "Las fuerzas que sostienen una situación actual están en ___.|equilibrio|conflicto|aumento",
      "El último de los pasos de Kotter es anclar los cambios en la ___.|cultura|estructura|estrategia"
    ],
    tf: [
      "Lewin formuló y desarrolló el modelo de descongelar, cambiar y recongelar que recogen los manuales.|F|Según Cummings et al. (2016), no lo desarrolló como tal: tomó forma después de su muerte.",
      "La investigación sobre gestión del cambio tiene, en general, baja calidad metodológica.|V",
      "Todo cambio de segundo orden es planificado.|F|También puede ser no planificado: es el cambio revolucionario de Porras y Robertson (1992).",
      "Introducir un programa informático puede alterar quién decide y cómo se trata a los pacientes.|V"
    ],
    q: [
      "Una imprenta decide, con un plan a tres años, dejar de imprimir y convertirse en escuela de diseño. ¿Qué cambio es según Porras y Robertson?|De transformación|De desarrollo|Revolucionario|Es planificado y altera el esquema básico. El revolucionario también lo altera, pero no está planificado.",
      "En una farmacia, el personal teme perder su puesto por un robot dispensador. Según el campo de fuerzas, ¿qué conviene más?|Garantizar los puestos y formar|Repetir las ventajas del robot|Adelantar la fecha de entrada|Reducir las fuerzas que frenan suele ser más eficaz. Presionar más suele aumentar la tensión.",
      "¿Cómo debe presentarse la guía de Kotter?|Como una guía práctica poco contrastada|Como una teoría con amplio respaldo empírico|Como un modelo atribuido por error a Lewin|Ordena bien las tareas, pero nace de la experiencia profesional más que de una teoría contrastada.",
      "¿Qué rasgo es propio del desarrollo organizacional?|Busca a la vez eficacia y salud|Surge como respuesta imprevista|Deja fuera a quienes trabajan|Es un esfuerzo planificado, que abarca la organización y cuenta con la participación de quienes la forman."
    ],
    inc: [
      "Sobre las tres fases atribuidas a Lewin|Las desarrolló como teoría en sus escritos|Aparecen en casi todos los manuales|Pueden usarse como metáfora sencilla|Cummings et al. (2016) compararon sus escritos con lo que se le atribuye y concluyeron que no las desarrolló como tal."
    ],
    seq: [
      "Los ocho pasos de Kotter (1996)|Crear urgencia>Formar una coalición>Definir una visión>Comunicar la visión>Quitar obstáculos>Lograr éxitos a corto plazo>Consolidar los éxitos>Anclarlos en la cultura"
    ],
    cls: [
      "Tipos de cambio de Porras y Robertson (1992)|Planificado: de desarrollo; de transformación|No planificado: evolutivo; revolucionario"
    ] },
  { t: "Entender la resistencia",
    tip: "Lo que suele molestar no es el cambio en sí, sino lo que se pierde, lo que no se sabe y cómo se impone. La resistencia puede contener información útil y no solo un obstáculo. Hay diferencias individuales (Oreg, 2003), pero antes de atribuir el problema a la persona hay que examinar el plan. Ayudan la participación real, explicar el porqué, la justicia y los recursos.",
    v: [
      "Resistencia al cambio=Oposición abierta o encubierta que puede aportar información útil",
      "Pérdida=Causa de oposición ligada a empleo, ingresos, estatus o dominio de una tarea",
      "Incertidumbre=Causa de oposición por falta de información sobre qué pasará y cuándo",
      "Desacuerdo razonado=Quien conoce el trabajo ve un fallo que el plan ignora",
      "Oreg (2003)=Creó una escala de la disposición individual a oponerse a los cambios",
      "Rigidez cognitiva=Una de las facetas de la escala de Oreg, junto a la búsqueda de rutina",
      "Coch y French (1948)=Estudio clásico sobre participación en una fábrica de pijamas",
      "Participación real=Abrir a debate lo que de verdad está sin decidir y aclarar lo que no"
    ],
    g: [
      "La forma de resistencia más engañosa es ___.|el silencio|la crítica|el retraso",
      "La oposición por un reparto desigual de los costes nace de la ___ percibida.|injusticia|incertidumbre|pérdida",
      "Pedir opiniones cuando todo está decidido enseña que hablar no ___.|sirve|cuesta|molesta",
      "Un cambio supone también una ___, por lo que conviene rebajar la carga en la transición.|demanda|recompensa|amenaza",
      "La causa de resistencia más desaprovechada es el ___ razonado.|desacuerdo|entusiasmo|cansancio"
    ],
    tf: [
      "Las personas se resisten por naturaleza a cualquier cambio.|F|Muchas cambian de casa o de ciudad con ilusión. Molesta lo que se pierde, lo que no se sabe y cómo se impone.",
      "Si el equipo carece de seguridad psicológica, es fácil confundir el silencio con aceptación.|V",
      "Una puntuación alta en la escala de Oreg permite descartar las quejas de esa persona sobre un plan.|F|La escala no autoriza a convertir en rasgo de carácter lo que es una queja fundada.",
      "A veces la mejor respuesta a la resistencia es modificar o abandonar el cambio.|V"
    ],
    q: [
      "El personal de un almacén rechaza unas estanterías nuevas porque las carretillas no caben entre ellas. La dirección habla de «miedo a lo nuevo». ¿Qué causa pasa por alto?|Un desacuerdo razonado|Una rigidez cognitiva|Una búsqueda de rutina|Quien conoce el trabajo ve un fallo que el plan ignora. Las otras dos son facetas individuales de la escala de Oreg.",
      "Una empresa ha decidido cambiar de programa en octubre, sin marcha atrás. ¿Qué comunicación es la más adecuada?|Decir qué está decidido y debatir el resto|Pedir opinión sobre si conviene el cambio|Anunciar el cambio cuando ya esté en marcha|La participación debe ser real: se aclara lo no negociable y se abre a debate lo que sí lo es.",
      "Es la cuarta reorganización «definitiva» en cinco años y nadie cree en ella. ¿Qué causa de resistencia predomina?|Las malas experiencias|La injusticia percibida|La pérdida de estatus|Los planes definitivos sucesivos agotan la confianza. No se habla de reparto desigual ni de estatus.",
      "¿Qué actuación corresponde a la palanca de la justicia?|Permitir reclamaciones sobre el plan|Dar tiempo para aprender el sistema|Contar los motivos reales del cambio|La justicia incluye criterios claros, posibilidad de reclamar y trato respetuoso. Las otras son recursos y explicación."
    ],
    inc: [
      "Sobre la disposición a la resistencia de Oreg (2003)|Incluye la culpa por oponerse al cambio|Incluye la búsqueda de rutina|Incluye el enfoque en molestias inmediatas|Sus facetas son búsqueda de rutina, reacción emocional, enfoque a corto plazo y rigidez cognitiva."
    ],
    seq: [],
    cls: [
      "Origen de la resistencia|Disposición individual: búsqueda de rutina; rigidez cognitiva; reacción emocional ante el cambio impuesto|Situación y plan: pérdida de estatus; falta de información; reparto desigual de los costes"
    ] },
  { t: "Conflicto y negociación",
    tip: "El conflicto de relación se asocia con peor rendimiento y satisfacción, mientras que el efecto del de tarea se discute. Los cinco estilos cruzan el interés por lo propio y por lo del otro: colaborar es alto en ambos y comprometerse, intermedio. La negociación distributiva reparte algo fijo y la integrativa crea valor a partir de los intereses. Entre los procedimientos con un tercero, solo en el arbitraje decide esa persona.",
    v: [
      "Conflicto de tarea=Discrepancias sobre el contenido del trabajo",
      "Conflicto de proceso=Discrepancias sobre quién hace qué y con qué recursos",
      "Conflicto de relación=Tensiones personales, antipatías y reproches",
      "Negociación distributiva=Se reparte algo fijo: lo que gana una parte lo pierde la otra",
      "Negociación integrativa=Explora los intereses de fondo para crear valor",
      "MAAN o BATNA=Mejor alternativa disponible si no se llega a un pacto",
      "Precio de reserva=Límite a partir del cual es preferible no pactar",
      "Arbitraje=Procedimiento en el que el tercero toma la decisión"
    ],
    g: [
      "Interés bajo por lo propio y alto por lo del otro define el estilo de ___.|ceder|evitar|competir",
      "Evitar puede convenir si el asunto es ___ o los ánimos están encendidos.|trivial|urgente|complejo",
      "En la negociación integrativa se pasa de las posiciones a los ___.|intereses|derechos|porcentajes",
      "Si quien vende acepta desde 500 € y quien compra paga hasta 620 €, la zona de posible acuerdo es de ___ €.|120|560|1.120",
      "Parar una máquina insegura, por urgencia, justifica el estilo de ___.|competir|colaborar|transigir"
    ],
    tf: [
      "Comprometerse y colaborar son dos nombres del mismo estilo, con interés alto por ambas partes.|F|Colaborar combina dos intereses altos y comprometerse, dos intermedios.",
      "En la mediación, el tercero facilita el diálogo, pero la decisión es de las partes.|V",
      "Está demostrado que el conflicto de tarea mejora el rendimiento de los equipos.|F|Se discute: De Dreu y Weingart (2003) lo hallaron perjudicial y de Wit et al. (2012), no en general.",
      "Un caso de acoso requiere un procedimiento de protección, no una mediación entre iguales.|V"
    ],
    q: [
      "Dos diseñadoras quieren la única sala los martes. Al hablar, una descubre que necesita la pizarra y la otra, silencio, y se reparten pizarra portátil y sala. ¿Qué han hecho?|Una negociación integrativa|Una negociación distributiva|Un arbitraje entre iguales|Exploraron los intereses detrás de las posiciones y ambas obtienen lo que necesitan, sin repartir una pérdida.",
      "Dos jefes de turno discuten el presupuesto, cada uno renuncia a una parte y cierran en un punto intermedio. ¿Qué estilo usan?|Comprometerse|Colaborar|Ceder|Ambos renuncian a algo: intereses intermedios. Colaborar buscaría satisfacer por completo los de los dos.",
      "Una traductora acepta un encargo desde 700 € y el cliente paga como máximo 650 €. ¿Qué se concluye?|No hay zona de posible acuerdo|Hay una zona de acuerdo de 50 €|El acuerdo justo está en 675 €|El mínimo de ella supera el máximo del cliente. Los 50 € son la distancia que los separa.",
      "En un equipo se multiplican los reproches y las burlas personales. ¿Qué predice la investigación?|Peor rendimiento y menos satisfacción|Mejor rendimiento y menos satisfacción|Igual rendimiento y más satisfacción|El conflicto de relación perjudica ambos (De Dreu y Weingart, 2003, y de Wit et al., 2012)."
    ],
    inc: [
      "Sobre los estilos de gestión del conflicto|Colaborar es el mejor estilo en toda situación|Ceder conviene si importa mucho más al otro|Transigir sirve con prisa y fuerzas parecidas|Ningún estilo es el mejor siempre. Colaborar exige tiempo y confianza."
    ],
    seq: [],
    cls: [
      "Interés por lo propio en cada estilo|Alto: colaborar; competir|Medio: comprometerse|Bajo: ceder; evitar"
    ] },
  { t: "Devolver datos, indagar y evaluar",
    tip: "La encuesta con devolución entrega los resultados a cada equipo, que los interpreta y acuerda acciones: sin esos pasos genera desconfianza. La indagación apreciativa parte de lo que funciona con su ciclo 4-D, pero puede silenciar problemas. Para saber si un cambio ha servido hacen falta línea base, comparación, seguimiento y medidas de salud y de eficacia.",
    v: [
      "Encuesta con devolución=Medir, entregar los datos a los equipos y acordar acciones con ellos",
      "Floyd Mann=Autor de Michigan ligado al origen de la encuesta con devolución",
      "Indagación apreciativa=Cambio que parte de cuándo ha funcionado mejor la organización",
      "Ciclo 4-D=Descubrir, soñar, diseñar y destinar",
      "Destinar=Poner en marcha lo diseñado y sostenerlo",
      "Línea base=Medida tomada antes de empezar la intervención",
      "Neuman et al. (1989)=126 estudios: combinar técnicas funciona mejor que aplicar una sola",
      "Hughes (2011)=No halló prueba válida de que fracase el 70 % de los cambios"
    ],
    g: [
      "La indagación apreciativa la propusieron Cooperrider y ___.|Srivastva|Robertson|Kassam",
      "En el ciclo 4-D, después de descubrir viene ___.|soñar|diseñar|destinar",
      "El riesgo principal de la indagación apreciativa es silenciar los ___.|problemas|éxitos|acuerdos",
      "Los pasos decisivos de la encuesta con devolución son devolver los datos y acordar ___.|acciones|sanciones|objetivos",
      "Según Neuman et al. (1989), los programas modificaban menos la ___ que otras actitudes.|satisfacción|participación|implicación"
    ],
    tf: [
      "Los datos empíricos sitúan en torno al 70 % la tasa de cambios organizacionales que fracasan.|F|Hughes (2011) rastreó cinco fuentes y no halló prueba válida. No se conoce una tasa única.",
      "Una encuesta sin devolución ni acciones hace que la siguiente se conteste peor.|V",
      "Bushe y Kassam (2005) hallaron un cambio transformador en la mayoría de los casos de indagación apreciativa.|F|Solo lo mostraban 7 de los 20 casos revisados, un 35 %.",
      "Medir a la vez salud y eficacia evita que una mejora se pague con la otra.|V"
    ],
    q: [
      "Tras un programa, la autonomía percibida sube de 2,9 a 3,5 en los talleres participantes y de 3,0 a 3,2 en los de comparación. ¿Qué mejora se le atribuye?|0,4|0,6|0,3|Es 0,6 menos 0,2, si ambos grupos hubieran evolucionado igual sin el programa. El 0,3 solo compara las medias finales.",
      "En un servicio con denuncias de acoso, la dirección propone preguntar solo por «los mejores momentos». ¿Qué objeción es la principal?|Silencia un problema grave|Exige un cuestionario previo|Carece de un ciclo de trabajo|Es el riesgo principal de la indagación apreciativa. Con acoso o sobrecarga resulta ofensivo.",
      "¿Qué uso pervierte la encuesta con devolución?|Buscar culpables con los datos|Acordar un plazo y un indicador|Garantizar a todos el anonimato|Es uno de sus riesgos, junto a prometer lo que no depende del equipo. Lo demás forma parte del método.",
      "Una empresa anuncia una mejora de 0,5 puntos tras su programa, medida antes y después en los centros que participaron. ¿Qué elemento falta?|Un grupo de comparación|Una línea base inicial|Un cuestionario anónimo|La subida pudo deberse a otra causa, como un nuevo convenio. Línea base sí hay, porque se midió antes."
    ],
    inc: [
      "Sobre la encuesta con devolución|Los resultados se reservan a la dirección|Las acciones llevan responsable y plazo|El proceso termina volviendo a medir|Los datos pertenecen también a quienes los han dado y se devuelven a cada equipo."
    ],
    seq: [
      "Pasos de la encuesta con devolución|Acordar objetivos y garantizar el anonimato>Medir con cuestionario y entrevistas>Devolver los resultados a cada equipo>Interpretarlos juntos y acordar acciones>Revisar lo hecho y volver a medir"
    ],
    cls: [
      "Técnica de desarrollo organizacional|Encuesta con devolución: parte de datos de cuestionario; nació en la Universidad de Michigan; interpreta los resultados en equipo|Indagación apreciativa: parte de lo que funciona; sigue el ciclo 4-D; puede silenciar los problemas"
    ] }
] }
);

SP.register(window.COURSE);
})({});
