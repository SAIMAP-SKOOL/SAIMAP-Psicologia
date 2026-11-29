(function(window){
// SAIMAP Psicología · Psicología Clínica
// Contenido alineado con el temario SAIMAP «Psicología Clínica» (v1.0, noviembre de 2026).
window.COURSE = {
  id: "clinica",
  title: "Psicología Clínica",
  short: "Clínica",
  area: "Psicopatología, clínica y salud",
  rutas: { grado: { curso: 3 }, pir: { bloque: "Clínica, salud e intervención" } },
  temario: "Psicologia-Clinica_SAIMAP.pdf",
  capitulos: [
    { n: 1, t: "La psicología clínica como ciencia y profesión", from: 1, to: 2 },
    { n: 2, t: "Evaluar, formular y medir el cambio", from: 3, to: 7 },
    { n: 3, t: "Depresión y bipolaridad: tratar, sostener y prevenir", from: 8, to: 10 },
    { n: 4, t: "Miedo y preocupación: intervenir en la ansiedad", from: 11, to: 12 },
    { n: 5, t: "Psicosis: intervención, recuperación y riesgo", from: 13, to: 14 },
    { n: 6, t: "Consumo de sustancias: dependencia, tratamiento y prevención", from: 15, to: 16 }
  ],
  units: []
};

// SAIMAP Psicología · Clínica · Unidades 01–04
window.COURSE.units.push(
{ n: 1, t: "Qué es la psicología clínica y quién la ejerce en España", cap: 1, pir: "media", mods: [
  { t: "Una definición de la especialidad y sus funciones",
    tip: "La psicología clínica aplica el conocimiento científico sobre la conducta, la cognición y la emoción a comprender y aliviar el sufrimiento psicológico. La División 12 de la APA la presenta como una especialidad que integra ciencia, teoría y práctica. Su trabajo no se reduce a la terapia: incluye evaluación, formulación, tratamiento, prevención, investigación, docencia, peritaje y gestión.",
    v: [
      "Psicología clínica=Rama que aplica la ciencia de la conducta a comprender y aliviar el sufrimiento",
      "División 12 de la APA=Society of Clinical Psychology, que la define integrando ciencia, teoría y práctica",
      "Formulación=Explicación de por qué aparece y se mantiene el problema en una persona concreta",
      "Peritaje=Informe a un tribunal sobre el estado psicológico de una persona",
      "Prevención=Reducir la aparición de problemas en grupos de riesgo",
      "Base científica=El clínico formula hipótesis sobre cada caso y las pone a prueba",
      "Amplitud=Abarca todas las edades y desde problemas leves hasta trastornos mentales graves",
      "Integración=Se nutre de psicología básica, psicopatología, psicobiología y metodología"
    ],
    g: [
      "La División 12 de la APA presenta la psicología clínica como una especialidad que integra ciencia, teoría y ___.|práctica|docencia|gestión",
      "Explicar por qué aparece y se mantiene el problema de una persona concreta es la función de ___.|formulación|evaluación|prevención",
      "Valorar para un tribunal las secuelas psicológicas de un accidente es una tarea de ___.|peritaje|gestión|formulación",
      "Coordinar un programa de primeros episodios es un ejemplo de la función de ___.|gestión|prevención|tratamiento",
      "Un taller para cuidadores con sobrecarga es un ejemplo de la función de ___.|prevención|docencia|formulación"
    ],
    tf: [
      "Según las definiciones de la APA, la psicología clínica abarca todas las edades e incluye asesoramiento, docencia e investigación.|V",
      "Relacionar la evitación de un paciente con el alivio que le produce es un ejemplo de la función de tratamiento.|F|Es formulación: explicar por qué aparece y se mantiene el problema en esa persona.",
      "Dejar al alta pautas para detectar señales de recaída es una tarea de prevención.|V",
      "En España, el ámbito de la psicología clínica se limita al hospital y a los centros de salud mental.|F|También trabaja en atención primaria, adicciones, rehabilitación, hospitales de día, interconsulta y consulta privada."
    ],
    q: [
      "Una psicóloga mide cada pocas semanas con un autoinforme si las crisis de angustia de Lucía disminuyen. ¿Qué hace?|Evaluar el cambio|Formular el caso|Prevenir recaídas|Medir si la paciente mejora a lo largo del tratamiento es evaluación del cambio. La prevención llega al alta, con pautas ante señales de recaída.",
      "Explorar si el insomnio de un paciente forma parte de una depresión corresponde a la función de…|evaluación y diagnóstico|formulación del caso|tratamiento con apoyo|Recoger y valorar información con entrevistas, pruebas y observación es evaluación y diagnóstico.",
      "¿Qué rasgo de la psicología clínica refleja que el clínico no aplique recetas, sino que pruebe hipótesis sobre cada caso?|Base científica|Amplitud|Integración|La práctica se apoya en la investigación y, a la vez, la genera.",
      "¿Qué enfoque adopta el temario de Psicología Clínica?|Clínico-aplicado: evaluar y tratar|Psicopatológico: criterios y curso|Etiológico: causas y factores|Criterios diagnósticos, curso y etiología se estudiaron en Psicopatología y aquí solo se recuerdan cuando hace falta."
    ],
    inc: [
      "Sobre las funciones del psicólogo clínico|La formulación consiste en recoger datos con pruebas y entrevistas|El peritaje informa a un tribunal sobre el estado psicológico|La gestión incluye organizar servicios y programas|Recoger datos con pruebas y entrevistas es evaluación. La formulación explica por qué aparece y se mantiene el problema."
    ],
    seq: [],
    cls: [] },
  { t: "Psicología clínica, de la salud, psiquiatría y sanidad general",
    tip: "Hay cuatro figuras que no deben confundirse. El PEPC nace con el RD 2490/1998 y se obtiene vía PIR, y el PGS lo crea la Ley 33/2011 y se alcanza con un máster. El psiquiatra es un médico formado vía MIR y el único de los tres que prescribe. La psicología de la salud no es un título, sino un área de conocimiento sobre la enfermedad física y las conductas de salud.",
    v: [
      "PEPC=Especialista en Psicología Clínica, título obtenido tras el PIR y cuatro años de residencia",
      "PGS=Profesión sanitaria creada por la Ley 33/2011, a la que se accede por máster",
      "Psiquiatra=Médico especialista vía MIR que puede prescribir fármacos",
      "Psicología de la salud=Área de conocimiento sobre enfermedad física y conductas de salud, no un título",
      "RD 2490/1998=Norma que crea el título de especialista en Psicología Clínica",
      "Ley 33/2011=Ley General de Salud Pública que crea el PGS en su disposición adicional séptima",
      "Orden ECD/1070/2013=Norma que regula el Máster en Psicología General Sanitaria",
      "Grado en Psicología=Formación de base que, por sí sola, no habilita para la actividad sanitaria"
    ],
    g: [
      "El PGS se creó en la disposición adicional ___ de la Ley 33/2011.|séptima|quinta|novena",
      "El campo natural del Psicólogo General Sanitario es la sanidad privada y ___.|concertada|pública|hospitalaria",
      "De las figuras de la salud mental comparadas, solo el ___ puede prescribir fármacos.|psiquiatra|PEPC|PGS",
      "La psicología de la salud se centra en los factores psicológicos de la enfermedad ___.|física|mental|psicótica",
      "Para ser especialista en Psicología Clínica hay que superar el PIR y completar ___ años de residencia.|cuatro|tres|cinco"
    ],
    tf: [
      "La Ley 33/2011 reserva al especialista el ejercicio especializado de la psicología clínica en el SNS.|V",
      "El Máster en Psicología General Sanitaria equivale al título de especialista cuando se ejerce en la sanidad privada.|F|El máster habilita para la práctica sanitaria general, pero el título de especialista solo se obtiene por residencia.",
      "Un graduado en Psicología sin máster ni especialidad no está habilitado para la actividad sanitaria.|V",
      "El PEPC puede prescribir psicofármacos en el SNS, a diferencia del PGS.|F|Ningún psicólogo prescribe, ni el PEPC ni el PGS. Solo el psiquiatra, como médico, puede hacerlo."
    ],
    q: [
      "Andrés, graduado en Psicología, quiere abrir en poco más de un año una consulta privada sin pasar por la residencia. ¿Qué vía le corresponde?|El Máster en Psicología General Sanitaria|El examen PIR y cuatro años de residencia|La especialidad médica por la vía MIR|El máster PGS habilita para la práctica sanitaria, cuyo campo natural es la sanidad privada y concertada.",
      "¿Qué norma regula el Máster en Psicología General Sanitaria?|Orden ECD/1070/2013|Orden SAS/1620/2009|Real Decreto 2490/1998|La Orden SAS/1620/2009 aprueba el programa formativo del especialista y el RD 2490/1998 crea su título.",
      "Un paciente de una consulta de PGS necesita medicación. ¿Quién puede indicarla?|Un médico|El propio PGS|Un PEPC del SNS|Ninguna figura de psicólogo puede recetar: si un paciente necesita medicación, la indica un médico.",
      "¿Qué es la psicología de la salud?|Un área de conocimiento|Una profesión regulada|Un título de especialista|No es un título ni una profesión regulada, sino un área centrada en la enfermedad física y las conductas de salud."
    ],
    inc: [
      "Sobre las figuras de la salud mental en España|El PGS ejerce sobre todo en el SNS con capacidad especializada|El psiquiatra accede a su especialidad tras el examen MIR|La psicología de la salud estudia la adherencia y el dolor crónico|El campo natural del PGS es la sanidad privada y concertada. La Ley 33/2011 reserva al especialista el ejercicio especializado en el SNS."
    ],
    seq: [],
    cls: [
      "Figura profesional|PEPC: RD 2490/1998; PIR y residencia de 4 años; SNS y cualquier ámbito|PGS: Ley 33/2011; Máster PGS; sanidad privada y concertada|Psiquiatra: Grado en Medicina; MIR y residencia; prescribe fármacos"
    ] },
  { t: "El camino al especialista: PIR, residencia y marco legal",
    tip: "La formación sanitaria especializada se basa en la residencia: aprender trabajando, con contrato, supervisión y responsabilidad creciente. El marco legal combina el RD 2490/1998, la LOPS (Ley 44/2003), la Orden SAS/1620/2009 y la Ley 33/2011. La convocatoria 2026-2027 ofertó 293 plazas, y la especialidad de Psicología Clínica de la Infancia y la Adolescencia no existe todavía: solo se promueve.",
    v: [
      "Residencia=Formación en servicios acreditados con contrato, supervisión y responsabilidad progresiva",
      "Ley 44/2003 (LOPS)=Ordena las profesiones sanitarias y la formación sanitaria especializada",
      "Orden SAS/1620/2009=Aprueba el programa formativo de la especialidad, con 4 años de residencia",
      "RD 689/2021=Crea la especialidad médica de Psiquiatría Infantil y de la Adolescencia",
      "Orden SND/854/2026=Convocatoria PIR 2026-2027, publicada en el BOE el 10 de agosto de 2026",
      "Plazas PIR 2026-2027=293 en total: 269 en centros públicos y 24 en privados",
      "Examen PIR 2027=200 preguntas más 10 de reserva, fijado para el 23 de enero de 2027",
      "Plan de Acción 2025-2027=Plan del SNS que promueve una especialidad clínica infantojuvenil aún inexistente"
    ],
    g: [
      "La convocatoria PIR 2026-2027 ofertó ___ plazas, un 4,6 % más que la anterior.|293|280|269",
      "De las plazas PIR 2026-2027, ___ se reservaron al turno de discapacidad.|29|24|39",
      "Las listas provisionales del PIR 2026-2027 recogían ___ admitidos, más de trece por plaza.|3.922|2.932|4.922",
      "El programa formativo de la especialidad lo aprueba la Orden ___.|SAS/1620/2009|ECD/1070/2013|SND/854/2026",
      "La ___ ordena las profesiones sanitarias y la formación sanitaria especializada.|Ley 44/2003|Ley 33/2011|Ley 41/2002"
    ],
    tf: [
      "La especialidad de Psicología Clínica de la Infancia y la Adolescencia se creó con el RD 689/2021.|F|El RD 689/2021 creó la especialidad médica de Psiquiatría Infantil y de la Adolescencia. La psicológica solo se promueve.",
      "El Plan de Acción de Salud Mental 2025-2027 recoge el objetivo de promover una especialidad clínica infantojuvenil.|V",
      "La residencia incluye rotaciones con población adulta e infantojuvenil, en régimen ambulatorio y de hospitalización.|V",
      "El residente PIR se forma sin contrato, como alumno de un programa de posgrado.|F|La residencia es remunerada: el residente aprende trabajando con contrato, supervisión y responsabilidad progresiva."
    ],
    q: [
      "Marta termina sus cuatro años de residencia tras aprobar el PIR. ¿Qué obtiene y para qué la habilita?|El título de especialista, para plazas del SNS|El título de PGS, para ejercer en la privada|Un máster oficial, para empezar el doctorado|El Ministerio le concede el título de especialista, que la habilita para presentarse a las plazas de psicología clínica del sistema público.",
      "¿Cuántas plazas tuvo la convocatoria PIR anterior a la de 2026-2027?|280|293|269|Las 293 plazas de 2026-2027 supusieron un aumento del 4,6 % respecto a las 280 de la convocatoria anterior.",
      "Sobre una especialidad de Psicología Clínica de la Infancia y la Adolescencia, es correcto que…|se promueve, pero aún no existe|existe desde el RD 689/2021|se creó con la Orden SAS/1620/2009|El Plan de Acción 2025-2027 la promueve. El RD 689/2021 creó la especialidad médica de Psiquiatría Infantil y de la Adolescencia.",
      "¿Qué consecuencia tiene que haya menos de trescientas plazas PIR al año?|Los especialistas aumentan despacio|La formación pierde homogeneidad|La residencia se acorta a tres años|La vía PIR garantiza una formación homogénea y supervisada, pero el número de especialistas crece despacio y eso condiciona los recursos."
    ],
    inc: [
      "Sobre la convocatoria PIR 2026-2027|Se publicó mediante la Orden SAS/1620/2009|Ofertó 269 plazas en centros públicos|Su examen se fijó para el 23 de enero de 2027|La convocatoria es la Orden SND/854/2026. La Orden SAS/1620/2009 aprueba el programa formativo de la especialidad."
    ],
    seq: [
      "Camino al título de especialista|Grado en Psicología>Examen PIR>Elección de unidad docente>Residencia de cuatro años>Título de especialista"
    ],
    cls: [] },
  { t: "Recursos, ratios y planes de salud mental en el SNS",
    tip: "La ratio de psicólogos clínicos en el SNS es baja, pero su cifra exacta depende de la fuente: unos 6 por 100.000 según el Defensor del Pueblo y unos 3,4 según prensa de 2026 con datos del REPS, no oficiales. Las diferencias entre comunidades son grandes. La «media europea de 18» es antigua y no comparable, porque cada país define de forma distinta al psicólogo clínico.",
    v: [
      "Defensor del Pueblo=Fuente que sitúa la ratio del SNS en torno a 6 por 100.000 habitantes",
      "REPS=Registro Estatal de Profesionales Sanitarios, base de la estimación de prensa de 3,4",
      "ANPIR=Asociación Nacional de Psicólogos Clínicos y Residentes, con datos por comunidades",
      "Media europea de 18=Cifra antigua y no comparable que circula sobre Europa",
      "Equidad territorial=Que el mismo problema reciba atención muy distinta según dónde se viva",
      "Estrategia de Salud Mental=Marco general del SNS 2022-2026, con objetivos y líneas estratégicas",
      "Plan de Acción 2022-2024=Primeras medidas concretas para desplegar la Estrategia",
      "Cuidados escalonados=Modelo para organizar mejor recursos escasos en atención primaria"
    ],
    g: [
      "Según el Defensor del Pueblo, la ratio de psicólogos clínicos en el SNS ronda los ___ por 100.000 habitantes.|6|3,4|18",
      "Según datos de ANPIR, Cataluña y Navarra superan los ___ psicólogos clínicos por 100.000 habitantes.|10|18|6",
      "Andalucía y ___ rondan los 3 psicólogos clínicos por 100.000 habitantes.|Galicia|Navarra|Cataluña",
      "Antes de comparar la ratio española con la de otros países habría que homogeneizar las ___.|titulaciones|poblaciones|retribuciones",
      "El Plan de Acción de Salud Mental ___ promueve una especialidad infantojuvenil de psicología clínica.|2025-2027|2022-2024|2022-2026"
    ],
    tf: [
      "La cifra de 3,4 psicólogos clínicos por 100.000 habitantes es un dato oficial del Ministerio de Sanidad.|F|Procede de prensa de 2026 basada en el REPS. Es una cifra no oficial que no ha podido verificarse.",
      "Las dos estimaciones de la ratio española no son comparables porque cuentan figuras, dispositivos y fechas distintos.|V",
      "La media europea de 18 por 100.000 permite cuantificar con precisión el déficit español.|F|Es un dato antiguo y no comparable, porque cada país define de forma distinta al psicólogo clínico.",
      "La ratio baja se traduce en listas de espera largas y en intervalos amplios entre sesiones.|V"
    ],
    q: [
      "Un titular afirma que «España tiene cinco veces menos psicólogos que Europa». ¿Qué conclusión es más prudente?|Hay pocos, pero faltan datos homogéneos|El dato es exacto si procede del REPS|La ratio española equivale a la europea|Hay pocos psicólogos clínicos en el SNS y grandes diferencias territoriales, pero faltan datos homogéneos para cuantificar el déficit.",
      "¿Qué documento del SNS fija el marco general de objetivos y líneas estratégicas?|La Estrategia de Salud Mental 2022-2026|El Plan de Acción de Salud Mental 2022-2024|El Plan de Acción de Salud Mental 2025-2027|Los planes de acción despliegan la Estrategia con medidas concretas.",
      "¿Por qué la diferencia de ratios entre Navarra y Galicia se considera un problema de equidad?|La atención varía según dónde se viva|Cada comunidad usa una fuente distinta|Las plazas PIR solo se ofertan en Navarra|Que dos personas con el mismo problema reciban una atención muy distinta según dónde vivan es un problema de equidad.",
      "¿Qué aporta el Plan de Acción de Salud Mental 2025-2027?|Más recursos y mejor acceso a la psicoterapia|Las primeras medidas para desplegar la Estrategia|El marco general de objetivos del SNS hasta 2026|Además, promueve una especialidad infantojuvenil. Las primeras medidas eran del Plan 2022-2024 y el marco general es la Estrategia."
    ],
    inc: [
      "Sobre los recursos de salud mental en el SNS|La media europea de 18 es actual y comparable|La ratio ronda los 6 según el Defensor del Pueblo|Los planes reconocen que faltan profesionales|La cifra de 18 es antigua y no comparable, porque cada país define de forma distinta al psicólogo clínico."
    ],
    seq: [],
    cls: [] }
] },
{ n: 2, t: "De Witmer a la práctica basada en la evidencia", cap: 1, pir: "media", mods: [
  { t: "Laboratorios, test y la primera clínica (1879-1920)",
    tip: "La psicología clínica nace de tres tradiciones: la psicología experimental (Wundt, Leipzig, 1879), las diferencias individuales (Galton, Cattell, Binet y Simon) y la medicina mental (Kraepelin). Witmer abrió en 1896 la primera clínica psicológica y en 1907 empleó el término «psicología clínica», por lo que se le considera el fundador. Freud y Watson abren las dos escuelas que marcarán el siglo.",
    v: [
      "Wilhelm Wundt=Abrió en 1879 en Leipzig el laboratorio que simboliza la psicología científica",
      "Lightner Witmer=Fundador de la disciplina, abrió la primera clínica psicológica en 1896",
      "Francis Galton=Midió estadísticamente la variación entre personas y sentó las bases de la psicometría",
      "James McKeen Cattell=Acuñó en 1890 la expresión «test mental»",
      "Binet y Simon=Autores de la escala de 1905, primer test de inteligencia de uso práctico",
      "Emil Kraepelin=Clasificó los trastornos por síntomas y curso y separó la demencia precoz",
      "The Psychological Clinic=Revista fundada por Witmer en 1907",
      "Pequeño Albert=Caso de Watson y Rayner (1920) de miedo adquirido por condicionamiento clásico"
    ],
    g: [
      "La escala de Binet y Simon se diseñó para identificar a los escolares franceses que necesitaban apoyo ___.|educativo|médico|psiquiátrico",
      "Witmer empleó el término «psicología clínica» en su revista, fundada en ___.|1907|1896|1913",
      "Kraepelin separó la demencia precoz de la locura ___.|maníaco-depresiva|histérica|epiléptica",
      "Watson publicó en ___ el manifiesto del conductismo.|1913|1920|1905",
      "Jung y ___ se separaron de Freud para crear escuelas propias.|Adler|Watson|Kraepelin"
    ],
    tf: [
      "Wundt atendía pacientes en su laboratorio de Leipzig y aplicaba allí sus métodos experimentales.|F|Wundt no se ocupó de pacientes. Aportó la idea de que los procesos mentales pueden estudiarse con método experimental.",
      "La primera clínica de Witmer se dedicaba sobre todo a niños con dificultades escolares.|V",
      "Cattell acuñó la expresión «test mental» en 1905, el mismo año de la escala de Binet y Simon.|F|Cattell la acuñó en 1890. En 1905 apareció la escala de Binet y Simon.",
      "El experimento del pequeño Albert inspiró décadas después los tratamientos de exposición.|V"
    ],
    q: [
      "Ante un niño que no avanza en lectura, un psicólogo busca qué falla, prueba un procedimiento de enseñanza y comprueba si mejora. ¿De quién es este método?|De Witmer|De Wundt|De Binet|Evaluar, intervenir y comprobar el efecto era el método de Witmer, y sigue siendo la secuencia básica del trabajo clínico.",
      "¿En qué basó Kraepelin su clasificación de los trastornos mentales?|En sus síntomas y su curso|En sus causas inconscientes|En la conducta observable|Su nosología descriptiva, basada en los síntomas y sobre todo en el curso, es la antecesora de los sistemas diagnósticos actuales.",
      "¿Por qué se considera a Witmer el fundador de la psicología clínica?|Abrió la primera clínica y dio nombre a la disciplina|Abrió el primer laboratorio de psicología experimental|Creó el primer test de inteligencia de uso práctico|El laboratorio es de Wundt (1879) y el primer test de inteligencia práctico, de Binet y Simon (1905).",
      "¿Qué aportó Wundt a la clínica, aunque no se ocupara de pacientes?|Que la mente puede estudiarse con método experimental|La primera clasificación de los trastornos mentales|La expresión «test mental» para medir diferencias|La clasificación descriptiva es de Kraepelin y la expresión «test mental», de Cattell."
    ],
    inc: [
      "Sobre los orígenes de la psicología clínica|Galton acuñó en 1890 la expresión «test mental»|Witmer abrió su clínica en la Universidad de Pensilvania|Binet y Simon publicaron su escala en 1905|Fue Cattell quien acuñó «test mental» en 1890. Galton sentó las bases de la psicometría."
    ],
    seq: [
      "Hitos fundacionales|Laboratorio de Wundt (1879)>Test mental de Cattell (1890)>Clínica de Witmer (1896)>Escala de Binet y Simon (1905)>Revista de Witmer (1907)>Manifiesto conductista (1913)"
    ],
    cls: [] },
  { t: "Guerras, veteranos y el modelo de Boulder (1920-1960)",
    tip: "La Primera Guerra Mundial impulsó la medición a gran escala con el Army Alpha y el Beta (Yerkes, 1917), y entre guerras el psicólogo fue ante todo un evaluador. La Segunda Guerra Mundial y la Veterans Administration lo convirtieron en terapeuta. En 1949, la Conferencia de Boulder adoptó el modelo científico-profesional, y en 1951 Rogers propuso la terapia centrada en el cliente.",
    v: [
      "Army Alpha=Test colectivo verbal de 1917 para reclutas que sabían leer",
      "Army Beta=Test colectivo no verbal para analfabetos o quienes no dominaban el inglés",
      "Robert Yerkes=Dirigió el grupo que preparó los test colectivos del ejército de EE. UU.",
      "Child guidance clinics=Centros de orientación infantil para problemas de conducta y aprendizaje",
      "Veterans Administration=Financió la formación de clínicos y les abrió puestos asistenciales",
      "Modelo de Boulder=Formación científico-profesional adoptada en 1949",
      "Terapia centrada en el cliente=Propuesta de Rogers (1951) que sitúa el motor del cambio en la relación",
      "MMPI=Inventario de personalidad publicado en 1943, de los más usados en clínica"
    ],
    g: [
      "El test de manchas de Rorschach se publicó en ___.|1921|1935|1939",
      "El TAT fue creado por Morgan y ___ en 1935.|Murray|Wechsler|Yerkes",
      "La escala ___ (1939) es la antecesora de las escalas Wechsler actuales.|Wechsler-Bellevue|Stanford-Binet|Army Alpha",
      "Para Rogers, el cambio depende de la empatía, la aceptación incondicional y la ___ del terapeuta.|autenticidad|directividad|neutralidad",
      "En los años de entreguerras, ___ formuló los principios del condicionamiento operante.|Skinner|Watson|Wolpe"
    ],
    tf: [
      "La Primera Guerra Mundial impulsó la psicología clínica por la necesidad de tratar, y la Segunda, por la de medir.|F|Fue al revés: la primera, por la necesidad de medir, y la segunda, por la de tratar.",
      "Entre 1920 y 1940 el psicólogo clínico era ante todo un evaluador.|V",
      "El modelo de Boulder exigía formar al clínico a la vez como investigador y como profesional.|V",
      "El modelo de Boulder dio respaldo al título de PsyD, que prioriza la práctica sobre la investigación.|F|El PsyD se asocia a Vail (1973). Boulder (1949) adoptó el modelo científico-profesional."
    ],
    q: [
      "Un psicólogo de los años treinta aplica test de inteligencia a niños derivados por la escuela y redacta informes. ¿Qué papel profesional refleja?|El de evaluador|El de terapeuta|El de investigador|Entre 1920 y 1940 el psicólogo era ante todo un evaluador. Tratar llegó con los veteranos de la Segunda Guerra Mundial.",
      "¿Para quién se diseñó el Army Beta?|Reclutas analfabetos o sin inglés|Oficiales con alto nivel verbal|Veteranos con secuelas de guerra|Era la versión no verbal. El Army Alpha, verbal, se aplicaba a los reclutas que sabían leer.",
      "¿Qué institución hizo que el psicólogo pasara de aplicar test a tratar tras la Segunda Guerra Mundial?|La Veterans Administration|La División 12 de la APA|La Conferencia de Vail|Necesitó muchos más profesionales de los que existían, financió su formación y les abrió puestos asistenciales.",
      "¿Qué modelo de formación se adoptó en Boulder en 1949?|Científico-profesional|Profesional, con PsyD|Basado en la evidencia|El clínico se forma como investigador y como profesional. El modelo profesional con PsyD corresponde a Vail (1973)."
    ],
    inc: [
      "Sobre el periodo 1920-1960|El MMPI se publicó en 1951, junto a la terapia de Rogers|El Army Alpha era un test verbal para reclutas que sabían leer|Rogers impulsó la psicología humanista junto a Maslow|El MMPI se publicó en 1943. En 1951 Rogers propuso la terapia centrada en el cliente."
    ],
    seq: [
      "Hitos de 1917 a 1951|Army Alpha y Beta (1917)>Rorschach (1921)>TAT (1935)>Wechsler-Bellevue (1939)>MMPI (1943)>Conferencia de Boulder (1949)>Terapia centrada en el cliente (1951)"
    ],
    cls: [
      "Aportación de cada guerra|Primera Guerra Mundial: Army Alpha; Army Beta; evaluación a gran escala|Segunda Guerra Mundial: Veterans Administration; formación financiada de clínicos; paso a tratar"
    ] },
  { t: "Eysenck, Smith y Glass y el pájaro Dodo (1950-1980)",
    tip: "Eysenck (1952) sostuvo que la psicoterapia no superaba la remisión espontánea, en una revisión muy criticada. Smith y Glass (1977) lo refutaron con un metaanálisis de 375 estudios: efecto medio de 0,68, con el paciente medio tratado mejor que el 75 % de los no tratados. El veredicto del Dodo es idea de Rosenzweig (1936), popularizada por Luborsky et al. (1975), y hoy es bastante cierto en depresión, pero falso para la exposición en ansiedad, TOC y TEPT.",
    v: [
      "Remisión espontánea=Mejoría sin tratamiento, base del argumento de Eysenck",
      "Metaanálisis=Síntesis cuantitativa de estudios mediante tamaños del efecto",
      "Veredicto del pájaro Dodo=Las psicoterapias logran resultados similares por sus factores comunes",
      "Saul Rosenzweig=Propuso en 1936 la idea de que todas las terapias funcionan parecido",
      "Luborsky, Singer y Luborsky=Popularizaron en 1975 el nombre del veredicto del Dodo",
      "Desensibilización sistemática=Tratamiento de Wolpe (1958) para las fobias",
      "Terapia racional emotiva=Terapia de Ellis centrada en las creencias irracionales, hoy TREC",
      "Conferencia de Vail=Aceptó en 1973 un modelo profesional que respaldó el título de PsyD"
    ],
    g: [
      "Smith y Glass reunieron 375 estudios y calcularon ___ tamaños del efecto.|833|375|680",
      "El efecto medio de la psicoterapia frente a no tratamiento fue de ___ desviaciones típicas.|0,68|0,75|0,28",
      "Según Eysenck, aproximadamente ___ de los pacientes neuróticos mejoraban sin tratamiento.|dos tercios|la mitad|tres cuartos",
      "El manual de la terapia cognitiva de la depresión de Beck se publicó en ___.|1979|1958|1973",
      "La TCC integró las aportaciones del aprendizaje social de Bandura y ___.|Rotter|Neisser|Wolpe"
    ],
    tf: [
      "Smith y Glass confirmaron con su metaanálisis la conclusión de Eysenck.|F|Lo refutaron: el paciente medio tratado acababa mejor que el 75 % de los no tratados.",
      "La revisión de Eysenck fue muy criticada porque comparaba grupos y criterios de mejoría muy distintos.|V",
      "Smith y Glass apenas encontraron diferencias de eficacia entre los distintos tipos de terapia.|V",
      "Wolpe describió la desensibilización sistemática en 1979, el mismo año del manual de Beck.|F|Wolpe la describió en 1958. En 1979 se publicó el manual de la terapia cognitiva de la depresión de Beck."
    ],
    q: [
      "¿A quién pertenece originalmente la idea del veredicto del pájaro Dodo?|A Rosenzweig (1936)|A Luborsky et al. (1975)|A Smith y Glass (1977)|Rosenzweig la propuso. Luborsky, Singer y Luborsky la difundieron y popularizaron el nombre.",
      "Un estudio compara dos psicoterapias bien aplicadas para la depresión y otro, terapias con y sin exposición para el TOC. ¿Qué cabe esperar hoy?|Similares en depresión y mejor la exposición en TOC|Similares en los dos casos, por los factores comunes|Mejor la TCC en los dos, por sus técnicas específicas|El veredicto del Dodo es bastante cierto en la depresión y falso para la exposición en ansiedad, TOC y TEPT.",
      "¿Qué significa que el paciente medio tratado superara al 75 % de los no tratados?|Que el efecto medio fue de 0,68|Que el 75 % de los tratados mejoró|Que la terapia triplicó la remisión|Un efecto de 0,68 desviaciones típicas sitúa al paciente medio tratado por encima del 75 % de los no tratados.",
      "¿Qué modelo de formación aceptó la Conferencia de Vail en 1973?|Profesional, asociado al PsyD|Científico-profesional, con doctorado|Basado en la evidencia, de la APA|Vail priorizó la práctica sobre la investigación. El modelo científico-profesional es el de Boulder (1949)."
    ],
    inc: [
      "Sobre la terapia de conducta y la cognitiva|La desensibilización sistemática fue obra de Ellis|Beck formuló la terapia cognitiva de la depresión|Wolpe describió en 1958 un tratamiento para fobias|La desensibilización sistemática es de Wolpe (1958). Ellis desarrolló la terapia racional emotiva."
    ],
    seq: [
      "El debate sobre la eficacia|Rosenzweig (1936)>Eysenck (1952)>Luborsky et al. (1975)>Smith y Glass (1977)"
    ],
    cls: [] },
  { t: "Tratamientos con apoyo empírico y la psicología clínica en España",
    tip: "La Task Force de la División 12 (1995) y Chambless y Hollon (1998) distinguieron tratamientos bien establecidos, con al menos dos ECA de grupos independientes, manual y muestra definida, y probablemente eficaces. Exigir grupos independientes controla el sesgo de lealtad. En 2006 la APA definió la práctica basada en la evidencia como la integración de la mejor investigación, la pericia clínica y las características y preferencias del paciente.",
    v: [
      "Bien establecido=Dos o más ECA de grupos independientes, con manual y muestra definida",
      "Probablemente eficaz=Un solo ECA, varios del mismo grupo o superioridad frente a lista de espera",
      "Sesgo de lealtad=Quien crea un tratamiento tiende a obtener mejores resultados con él",
      "Práctica basada en la evidencia=Integra investigación, pericia clínica y características del paciente (APA, 2006)",
      "Guías NICE=Recomendaciones británicas de tratamiento para cada problema",
      "Terapias de tercera generación=Etiqueta de Hayes (2004) para la ACT o la terapia basada en atención plena",
      "Terapia dialéctica conductual=Tratamiento de Linehan para el trastorno límite de la personalidad",
      "Colegio Oficial de Psicólogos=Institución profesional creada en España en 1980"
    ],
    g: [
      "La Task Force de la División 12 de la APA se creó en ___.|1995|1998|2006",
      "Un tratamiento bien establecido debe superar a placebo o a otro tratamiento, o ser ___ a uno ya establecido.|equivalente|complementario|previo",
      "La formación por residencia empezó como experiencia en ___ a comienzos de los años ochenta.|Asturias|Madrid|Cataluña",
      "El «Manual de tratamientos psicológicos» de 2021 lo coordinó ___.|Fonseca-Pedrero|Pérez Álvarez|Fernández Hermida",
      "Con los estudios de menor riesgo de sesgo, la TCC no es superior a todas las psicoterapias en depresión (Cuijpers et al., ___).|2023|2006|2021"
    ],
    tf: [
      "Dos ECA del mismo grupo de investigación bastan para considerar un tratamiento bien establecido.|F|Varios ECA del mismo grupo solo permiten hablar de probablemente eficaz. Hacen falta grupos independientes.",
      "A los listados de tratamientos con apoyo empírico se les criticó que favorecían terapias breves y manualizadas.|V",
      "En España, el título de especialista en Psicología Clínica llegó antes que el Colegio Oficial de Psicólogos.|F|El Colegio se creó en 1980, y el título de especialista llegó con el RD 2490/1998.",
      "En 2022 entró en vigor la CIE-11 y se publicó el DSM-5-TR.|V"
    ],
    q: [
      "Un hombre de 50 años con depresión rechaza la medicación y prefiere un formato individual. Según la APA (2006), ¿qué debe guiar la elección?|Investigación, pericia clínica y preferencias|Solo el tratamiento mejor situado en las listas|La orientación teórica del terapeuta|La práctica basada en la evidencia integra la mejor investigación, la pericia clínica y las características, cultura y preferencias del paciente.",
      "Un tratamiento supera a la lista de espera en dos ensayos. Según Chambless y Hollon, se considera…|probablemente eficaz|bien establecido|eficaz si tiene manual|La superioridad frente a lista de espera solo permite hablar de probablemente eficaz.",
      "¿Qué busca controlar la exigencia de ECA de grupos independientes?|El sesgo de lealtad|El efecto placebo|La remisión espontánea|Quien crea un tratamiento tiende a obtener mejores resultados con él.",
      "¿Qué obra de 2003 fue influyente en España en la difusión de la práctica basada en la evidencia?|La guía de Pérez Álvarez y colaboradores|El manual coordinado por Fonseca-Pedrero|El programa formativo de la Orden SAS|Es la «Guía de tratamientos psicológicos eficaces». El manual coordinado por Fonseca-Pedrero es de 2021."
    ],
    inc: [
      "Sobre los criterios de Chambless y Hollon (1998)|Uno bien establecido puede apoyarse en un solo ECA con manual|Uno bien establecido exige una muestra bien definida|Uno probablemente eficaz puede basarse en varios ECA del mismo grupo|Un solo ECA solo permite hablar de probablemente eficaz. Bien establecido exige al menos dos ECA de grupos independientes."
    ],
    seq: [],
    cls: [
      "Criterio de Chambless y Hollon|Bien establecido: dos ECA de grupos independientes; equivalente a uno ya establecido; manual y muestra definida|Probablemente eficaz: un solo ECA; varios ECA del mismo grupo; superior a lista de espera"
    ] }
] },
{ n: 3, t: "La entrevista y la observación en la consulta", cap: 2, pir: "alta", mods: [
  { t: "Grados de estructura: de la entrevista libre a la SCID-5",
    tip: "Las entrevistas forman un continuo de estructura. En la libre, el clínico decide sobre la marcha. En la semiestructurada (SCID-5, ADIS-5) sigue un guion, pero juzga él si se cumple cada criterio. En la estructurada (MINI, CIDI), un algoritmo convierte respuestas cerradas en diagnóstico. Más estructura da más fiabilidad, pero no garantiza la validez.",
    v: [
      "Entrevista libre=El clínico decide sobre la marcha qué explorar y cómo",
      "Entrevista semiestructurada=Guion ligado a criterios en el que el clínico juzga si cada uno se cumple",
      "Entrevista estructurada=Preguntas literales, orden fijo y respuestas cerradas codificadas por algoritmo",
      "SCID-5=Entrevista clínica para el DSM-5, semiestructurada pese a su nombre",
      "ADIS-5=Semiestructurada para ansiedad y trastornos relacionados que además gradúa la gravedad",
      "MINI=Estructurada breve, de unos 15-20 minutos, para cribado e investigación",
      "CIDI=Estructurada de la OMS pensada para entrevistadores legos entrenados",
      "Validez=Grado en que los evaluadores no solo coinciden, sino que aciertan"
    ],
    g: [
      "Pese a su nombre en inglés, la SCID-5 es una entrevista ___.|semiestructurada|estructurada|libre",
      "La CIDI de la OMS está pensada para que la apliquen entrevistadores ___ entrenados.|legos|clínicos|psiquiatras",
      "En la entrevista estructurada, quien decide si se cumple cada criterio es ___.|el algoritmo|el clínico|el paciente",
      "La fiabilidad es una condición necesaria para la validez, pero no ___.|suficiente|previa|posible",
      "En la entrevista libre, las preguntas pueden acabar buscando confirmar la hipótesis ___.|inicial|alternativa|nula"
    ],
    tf: [
      "La MINI y la CIDI son entrevistas estructuradas.|V",
      "Si dos entrevistadores coinciden usando una entrevista estructurada, su diagnóstico es necesariamente válido.|F|Dos evaluadores pueden coincidir en un error: la fiabilidad es necesaria, pero no suficiente para la validez.",
      "La entrevista libre favorece el clima de confianza, pero depende mucho de la pericia del entrevistador.|V",
      "La ADIS-5 es una entrevista estructurada que aplican legos en grandes encuestas epidemiológicas.|F|La ADIS-5 es semiestructurada, para ansiedad y trastornos relacionados. La pensada para legos es la CIDI."
    ],
    q: [
      "Alguien consulta por «agotamiento» y cuenta de pasada que evita el supermercado. ¿Qué es lo habitual en la práctica asistencial?|Tramo abierto y luego módulos semiestructurados|Pasar la CIDI completa desde el inicio|Mantener una entrevista libre hasta el final|Se combina un tramo abierto con módulos de una entrevista semiestructurada, aquí de depresión y agorafobia, para comprobar la sospecha.",
      "Una gran encuesta epidemiológica necesita una entrevista que puedan aplicar entrevistadores no clínicos. ¿Cuál encaja mejor?|La CIDI|La SCID-5|La ADIS-5|La CIDI de la OMS está pensada para entrevistadores legos entrenados. La SCID-5 y la ADIS-5 exigen juicio clínico.",
      "¿Qué se pierde al aumentar la estructura de una entrevista?|Capacidad para explorar matices|Fiabilidad entre entrevistadores|Acuerdo en el diagnóstico|Se gana fiabilidad, pero se pierde capacidad para explorar matices y aclarar malentendidos.",
      "¿Qué rasgo distingue a la ADIS-5 de la SCID-5?|Gradúa además la gravedad|Es una entrevista estructurada|La aplican entrevistadores legos|Ambas son semiestructuradas. La ADIS-5 se centra en la ansiedad y trastornos relacionados y además gradúa la gravedad."
    ],
    inc: [
      "Sobre los tipos de entrevista|La SCID-5 deja la codificación final a un algoritmo|La MINI dura unos 15-20 minutos|La entrevista libre permite seguir lo inesperado|En la SCID-5, semiestructurada, el clínico juzga si se cumple cada criterio. El algoritmo decide en las estructuradas."
    ],
    seq: [],
    cls: [
      "Grado de estructura|Libre: sin guion; preguntas decididas sobre la marcha|Semiestructurada: SCID-5; SCID-5-CV; ADIS-5|Estructurada: MINI; CIDI"
    ] },
  { t: "Cuánto coinciden los clínicos: fiabilidad diagnóstica",
    tip: "La fiabilidad interjueces compara a clínicos que valoran el mismo material, y la test-retest, dos evaluaciones de la misma persona. El kappa corrige el acuerdo esperable por azar. En los ensayos de campo del DSM-5 (Regier et al., 2013), con un diseño test-retest exigente, el TEPT obtuvo 0,67, pero la depresión mayor 0,28 y el TAG 0,20, y el significado de esos valores bajos se debate.",
    v: [
      "Fiabilidad interjueces=Acuerdo entre evaluadores que valoran el mismo material",
      "Fiabilidad test-retest=Estabilidad del diagnóstico al evaluar a la misma persona dos veces",
      "Kappa=Índice de acuerdo corregido por azar, de 0 (azar) a 1 (acuerdo perfecto)",
      "Varianza de información=Desacuerdo porque los clínicos obtienen datos distintos al preguntar distinto",
      "Varianza de criterio=Desacuerdo por aplicar reglas distintas a los mismos datos",
      "DSM-III (1980)=Introdujo de forma sistemática los criterios diagnósticos explícitos",
      "Regier et al. (2013)=Autores de los ensayos de campo de fiabilidad del DSM-5",
      "Banda cuestionable=Kappa entre 0,20 y 0,39 en los ensayos de campo del DSM-5"
    ],
    g: [
      "En los ensayos de campo del DSM-5, el TEPT alcanzó un kappa de ___.|0,67|0,56|0,46",
      "La depresión mayor obtuvo un kappa de ___ en los ensayos de campo del DSM-5.|0,28|0,20|0,40",
      "Las entrevistas semiestructuradas reducen sobre todo la varianza de ___.|información|criterio|respuesta",
      "En los ensayos de campo del DSM-5, un kappa por debajo de 0,20 se consideraba ___.|inaceptable|cuestionable|aceptable",
      "El trastorno bipolar I quedó en torno a 0,56, en la banda ___.|buena|muy buena|cuestionable"
    ],
    tf: [
      "En los ensayos de campo del DSM-5, dos clínicos valoraban la misma grabación de cada paciente.|F|Dos clínicos distintos entrevistaban por separado al paciente en ocasiones diferentes: un diseño test-retest.",
      "El TAG obtuvo en los ensayos de campo del DSM-5 un kappa situado en la banda cuestionable.|V",
      "El porcentaje simple de acuerdo engaña porque incluye coincidencias que se producen por azar.|V",
      "Los criterios diagnósticos explícitos del DSM-III redujeron sobre todo la varianza de información.|F|Redujeron la varianza de criterio. La de información la reducen las entrevistas semiestructuradas."
    ],
    q: [
      "Dos clínicos coinciden en el 90 % de los casos y el azar explicaría un 60 %. ¿Cuál es el kappa?|0,75|0,30|0,90|Se resta el azar al acuerdo observado y se divide por lo que queda hasta 1: 0,30 entre 0,40, es decir, 0,75.",
      "Llega un informe previo con un diagnóstico de depresión mayor. ¿Qué actitud es coherente con los ensayos de campo del DSM-5?|Tratarlo como hipótesis que hay que comprobar|Aceptarlo, pues la categoría es muy fiable|Descartarlo, pues su kappa es inaceptable|Con un kappa de 0,28, en la banda cuestionable, el diagnóstico es una hipótesis que conviene comprobar y completar con medidas de gravedad.",
      "Dos psiquiatras ven al mismo paciente, pero solo uno pregunta por el sueño, y llegan a diagnósticos distintos. ¿Qué fuente de desacuerdo es?|Varianza de información|Varianza de criterio|Fiabilidad test-retest|Obtienen datos distintos porque preguntan cosas distintas. La varianza de criterio surge al aplicar reglas distintas a los mismos datos.",
      "¿Qué explicación de los kappas bajos defiende que reflejan la fragilidad de algunas categorías?|Límites difusos y síntomas comunes|Un método más exigente que antes|Falta de entrenamiento de los clínicos|Cuando el límite entre lo normal y lo patológico es gradual y los síntomas son comunes, pequeñas diferencias cambian el diagnóstico."
    ],
    inc: [
      "Sobre los ensayos de campo del DSM-5|El TAG alcanzó la banda muy buena, como el TEPT|La esquizofrenia rondó un kappa de 0,46|El consumo de alcohol rondó un kappa de 0,40|El TAG obtuvo 0,20, en la banda cuestionable. Solo el TEPT, con 0,67, llegó a la banda muy buena."
    ],
    seq: [],
    cls: [
      "Banda de kappa en los ensayos de campo del DSM-5|Muy buena: TEPT|Buena: trastorno bipolar I; esquizofrenia; trastorno por consumo de alcohol|Cuestionable: depresión mayor; TAG"
    ] },
  { t: "Observar y registrar la conducta",
    tip: "La observación conductual exige una definición operativa: observable, medible y sin interpretaciones. Se clasifica por contexto, papel del observador, momento, conocimiento del evaluado y formato, y se registra por frecuencia, duración, latencia, intensidad o intervalos. El autorregistro accede a lo que solo conoce el paciente y es reactivo: anotar cambia la conducta.",
    v: [
      "Definición operativa=Descripción de la conducta observable, medible y sin interpretaciones",
      "Observación análoga=Observación en consulta o simulación, más controlable que la naturalista",
      "Test de evitación conductual=Acercamiento paso a paso al estímulo temido, registrando hasta dónde llega",
      "Latencia=Tiempo que tarda la conducta en aparecer tras una señal",
      "Muestreo por intervalos=Anotar si la conducta aparece en cada tramo del periodo",
      "Deriva del observador=Reinterpretación progresiva de la definición por cada observador",
      "Reactividad=Cambio de la conducta por saberse observada o registrada",
      "EMA=Avisos del móvil varias veces al día que reducen el sesgo de recuerdo"
    ],
    g: [
      "Registrar cuánto tarda un niño en empezar los deberes tras pedírselo mide la ___.|latencia|duración|frecuencia",
      "Contar las comprobaciones de la puerta en una tarde es un registro de ___.|frecuencia|duración|intensidad",
      "La observación ___ es más representativa, y la análoga, más controlable.|naturalista|encubierta|estructurada",
      "La observación encubierta exige una justificación ___ clara.|ética|técnica|económica",
      "El muestreo por intervalos es útil cuando la conducta es muy frecuente o no tiene un ___ claro.|principio|objetivo|contexto"
    ],
    tf: [
      "«Tiene rabietas» es una definición operativa adecuada para que dos observadores cuenten lo mismo.|F|No es observable ni medible. Sí sirve «llora gritando o se tira al suelo durante más de 30 segundos».",
      "La reactividad a la observación suele atenuarse con la habituación.|V",
      "Quien autorregistra cada cigarrillo suele fumar menos, lo que supone una ventaja terapéutica y un sesgo en la línea base.|V",
      "La observación participante altera menos la situación que la no participante.|F|Participar da acceso, pero altera más la situación."
    ],
    q: [
      "Tras varias semanas codificando conductas en un aula, un observador cuenta como «interrupción» lo que al principio no contaba. ¿Qué amenaza es?|Deriva del observador|Reactividad|Efecto de expectativas|Con el tiempo, cada observador reinterpreta la definición a su manera. La reactividad afecta al observado, no al observador.",
      "¿Qué tres requisitos debe cumplir un autorregistro?|Sencillo, inmediato y revisado en sesión|Detallado, semanal y revisado al alta|Breve, retrospectivo y sin revisión|Debe ser sencillo, hacerse de inmediato, cerca del momento en que ocurre la conducta, y revisarse en la sesión.",
      "¿Qué ventaja principal aporta la evaluación ecológica momentánea?|Reduce el sesgo de recuerdo|Elimina la reactividad del registro|Sustituye a la entrevista clínica|El móvil avisa varias veces al día y la persona responde sobre su estado y su contexto en ese momento.",
      "En un registro interesa saber cuántos minutos dura cada episodio de llanto de un niño. ¿Qué dimensión se registra?|Duración|Latencia|Intensidad|La duración mide cuánto dura cada episodio. La latencia mide cuánto tarda la conducta en aparecer tras una señal."
    ],
    inc: [
      "Sobre la observación conductual|La observación indirecta se registra en el mismo momento|El acuerdo entre observadores puede expresarse con kappa|La narrativa sirve para explorar y la estructurada, para contrastar|La observación directa se hace en el momento. La indirecta usa grabaciones o informes y depende de su calidad."
    ],
    seq: [],
    cls: [
      "Dimensión de registro|Frecuencia: comprobaciones de la puerta en una tarde; cigarrillos fumados al día|Duración: minutos de llanto por episodio; tiempo que dura cada rabieta|Latencia: tiempo hasta empezar los deberes; tiempo hasta dormirse al acostarse"
    ] },
  { t: "Habilidades del entrevistador y primera sesión",
    tip: "Las microhabilidades básicas son las preguntas abiertas y cerradas en embudo, la escucha activa, la paráfrasis y el reflejo, la clarificación, el resumen y la validación. Hay que evitar preguntas múltiples o sugestivas, consejos prematuros y jerga. La primera sesión recorre encuadre, motivo de consulta, historia, funcionamiento, antecedentes, riesgo y cierre, y la pregunta por el suicidio se hace de forma directa, porque no induce la idea.",
    v: [
      "Embudo=Avance de las preguntas de lo general a lo concreto",
      "Paráfrasis=Devolver con otras palabras lo que la persona ha dicho",
      "Reflejo=Devolver la emoción que la persona transmite",
      "Validación=Reconocer que la reacción tiene sentido desde su situación, sin aprobarlo todo",
      "Pregunta sugestiva=La que induce la respuesta, como «¿verdad que se siente culpable?»",
      "Encuadre=Presentación, duración, confidencialidad y sus límites, y consentimiento informado",
      "Ley 41/2002=Ley de autonomía del paciente que regula el consentimiento informado",
      "Exploración del estado mental=Revisión de aspecto, lenguaje, ánimo, pensamiento, percepción, cognición y juicio"
    ],
    g: [
      "«O sea, que desde el traslado casi no sale» es un ejemplo de ___.|paráfrasis|reflejo|validación",
      "«Parece que esto le tiene muy cansada» es un ejemplo de ___.|reflejo|paráfrasis|resumen",
      "«¿Duerme bien, come bien y sale?» es una pregunta ___ que conviene evitar.|múltiple|sugestiva|abierta",
      "La confidencialidad puede romperse ante un riesgo grave para la persona o para otros, o por requerimiento ___.|judicial|familiar|laboral",
      "En el bloque de ___ se pregunta qué le trae a la persona y, sobre todo, por qué ahora.|motivo de consulta|historia del problema|encuadre"
    ],
    tf: [
      "La exploración del estado mental se limita a valorar el ánimo y el pensamiento.|F|Incluye aspecto, lenguaje, ánimo y afecto, pensamiento, percepción, cognición, conciencia del problema y juicio.",
      "Validar implica reconocer que la reacción de la persona tiene sentido, sin necesidad de estar de acuerdo con todo.|V",
      "Los límites de la confidencialidad conviene explicarlos solo cuando llega a ser necesario romperla.|F|Conviene explicarlos desde el principio, en el encuadre de la primera sesión.",
      "Los prejuicios del entrevistador sobre la cultura o la religión de la persona pueden traducirse en preguntas sesgadas.|V"
    ],
    q: [
      "Javier, de 22 años, acude porque «su madre ha insistido». ¿Cómo conviene empezar la entrevista?|Preguntándole qué espera él de la visita|Repasando una lista completa de síntomas|Explicándole las ventajas de la terapia|Así puede aparecer un objetivo propio, como dormir mejor antes de los exámenes. Con una lista de síntomas contestaría con monosílabos.",
      "¿En qué bloque de la primera sesión se exploran las ideas de muerte, las autolesiones y el riesgo para terceros?|Riesgo|Antecedentes|Funcionamiento|Los antecedentes recogen tratamientos previos, salud física, medicación y consumo. El funcionamiento, trabajo, relaciones, ocio y autocuidado.",
      "¿Qué ley regula en España el consentimiento informado de los pacientes?|Ley 41/2002|Ley 44/2003|Ley 33/2011|La Ley 41/2002 es la de autonomía del paciente. La 44/2003 ordena las profesiones sanitarias y la 33/2011 crea el PGS.",
      "Tras varios minutos de preguntas abiertas, una psicóloga pregunta «¿cuántas horas duerme?». ¿Qué estrategia sigue?|Avance en embudo|Pregunta sugestiva|Pregunta múltiple|Lo habitual es avanzar de lo general a lo concreto: las abiertas dan amplitud y las cerradas precisan datos."
    ],
    inc: [
      "Sobre la primera sesión|El suicidio solo se explora si el paciente lo saca|El cierre incluye resumen, impresiones y próxima cita|El encuadre incluye el consentimiento informado|Ante indicios de malestar intenso, se pregunta por el suicidio de forma directa y sin rodeos, sin esperar a que lo mencione."
    ],
    seq: [
      "Estructura orientativa de la primera sesión|Encuadre>Motivo de consulta>Historia del problema>Funcionamiento>Antecedentes>Riesgo>Cierre"
    ],
    cls: [
      "Recurso del entrevistador|Recomendado: escucha activa; paráfrasis; validación; resumen|A evitar: preguntas múltiples; preguntas sugestivas; consejos prematuros; jerga"
    ] }
] },
{ n: 4, t: "Instrumentos de medida, neuropsicología e informantes", cap: 2, pir: "alta", mods: [
  { t: "Autoinformes de cribado y gravedad por trastorno",
    tip: "Los autoinformes los contesta el paciente, y las escalas heteroaplicadas (HAM-D, MADRS, YMRS) las puntúa el clínico. Un instrumento de cribado señala a quién evaluar más a fondo y uno de gravedad cuantifica un cuadro ya identificado. Cribar no es diagnosticar: el valor predictivo positivo depende de la prevalencia, y la sensibilidad no.",
    v: [
      "Escala heteroaplicada=Instrumento que puntúa el clínico tras entrevistar u observar",
      "Cribado=Detección de quién probablemente tiene el problema y necesita más evaluación",
      "Sensibilidad=Proporción de casos reales que el test detecta",
      "Especificidad=Proporción de no casos que el test descarta",
      "Valor predictivo positivo=Probabilidad de tener el problema si el test da positivo",
      "YMRS=Escala heteroaplicada de gravedad de la manía",
      "MDQ=Cuestionario autoaplicado de cribado de la bipolaridad",
      "PANSS=Escala de psicosis de 30 ítems: 7 positivos, 7 negativos y 16 generales"
    ],
    g: [
      "En el PHQ-9, una puntuación de ___ o más se usa para el cribado.|10|8|5",
      "En la HADS, ___ o más en una subescala indica un caso probable.|11|8|10",
      "En el AUDIT, ___ o más señala un consumo de riesgo de alcohol.|8|2|4",
      "En el BDI-II, en la adaptación de Sanz y Vázquez, 20-28 corresponde a depresión ___.|moderada|leve|grave",
      "En el CAST, 4 o más puntos indican un consumo problemático de ___.|cannabis|alcohol|cocaína"
    ],
    tf: [
      "La sensibilidad de un test disminuye cuando se aplica en una población con menor prevalencia.|F|La sensibilidad no depende de la prevalencia. Lo que cambia con ella es el valor predictivo.",
      "La YMRS la rellena el paciente para cribar la bipolaridad.|F|La YMRS la puntúa el clínico para medir la gravedad de la manía. El cribado autoaplicado es el MDQ.",
      "Las escalas heteroaplicadas son útiles cuando la persona no puede informar con fiabilidad, como en un episodio maníaco.|V",
      "El FQ, cuestionario de miedos y fobias, es de Marks y Mathews (1979).|V"
    ],
    q: [
      "Un cuestionario con sensibilidad y especificidad del 88 % se aplica a 1.000 personas, 50 de ellas con depresión. ¿Qué parte de los positivos son casos reales?|Alrededor del 28 %|Alrededor del 88 %|Alrededor del 50 %|Detecta a 44 casos, pero da positivo en 114 de los 950 sin depresión. De 158 positivos, solo 44 son casos reales.",
      "Un paciente en pleno episodio maníaco no puede informar con fiabilidad. ¿Qué instrumento conviene para medir la gravedad?|La YMRS|El MDQ|El PHQ-9|La YMRS la puntúa el clínico. El MDQ es un cribado autoaplicado de bipolaridad y el PHQ-9, un autoinforme de depresión.",
      "¿Qué evalúa la ASI?|La sensibilidad a la ansiedad|La gravedad del pánico|La preocupación patológica|La gravedad del pánico la mide la PDSS y la preocupación, el PSWQ.",
      "Un mismo test se aplica en una unidad especializada con muchos más casos que la población general. ¿Qué cambia?|Sube su valor predictivo positivo|Aumenta su sensibilidad diagnóstica|Disminuye su especificidad diagnóstica|Con más casos reales, la mayoría de los positivos aciertan. Sensibilidad y especificidad no dependen de la prevalencia."
    ],
    inc: [
      "Sobre los instrumentos por trastorno|El MDQ lo puntúa el clínico tras entrevistar|El AUDIT es un cuestionario de la OMS de 10 ítems|La HADS tiene dos subescalas de 7 ítems|El MDQ es un cribado autoaplicado de bipolaridad. La escala heteroaplicada de gravedad de la manía es la YMRS."
    ],
    seq: [],
    cls: [
      "Quién responde|Autoaplicado: MDQ; BDI-II; PHQ-9; GAD-7|Heteroaplicado: YMRS; HAM-D; MADRS"
    ] },
  { t: "Inventarios amplios y escalas de seguimiento",
    tip: "Los inventarios amplios (MMPI-3, MCMI-IV, SCL-90-R) recorren muchas áreas, y el MMPI-3 destaca por sus escalas de validez. Para seguir la evolución se usan escalas breves y sensibles al cambio, como el OQ-45, el CORE-OM, el ORS y la SRS. El funcionamiento se mide con el WHODAS 2.0, que el DSM-5 propuso en lugar de la EEAG, y la calidad de vida, con medidas genéricas o específicas.",
    v: [
      "MMPI-3=Inventario de 2020 con 335 ítems y escalas de validez, muy usado en peritaje",
      "Escalas de validez=Detectan inconsistencia, exageración o una imagen demasiado favorable",
      "MCMI-IV=Inventario de Millon sobre patrones de personalidad y síndromes clínicos",
      "SCL-90-R=Listado de 90 síntomas agrupados en nueve dimensiones",
      "OQ-45=Seguimiento sesión a sesión de síntomas, relaciones y desempeño de roles",
      "CORE-10=Versión breve del CORE-OM que se aplica en cada sesión",
      "ORS y SRS=Escalas muy breves de resultado global y de valoración de la sesión",
      "WHODAS 2.0=Medida de discapacidad de la OMS propuesta por el DSM-5 en lugar de la EEAG"
    ],
    g: [
      "El CORE-OM consta de ___ ítems y tiene versión española.|34|45|90",
      "El MMPI-3, publicado en 2020, consta de ___ ítems.|335|567|90",
      "El DSM-5 retiró la ___ y propuso como alternativa el WHODAS 2.0.|EEAG|SCL-90-R|CORE-OM",
      "El WHOQOL-BREF y el SF-36 son medidas ___ de calidad de vida.|genéricas|específicas|heteroaplicadas",
      "La retroalimentación rutinaria mejora los resultados de forma modesta pero ___ (de Jong et al., 2021).|consistente|inmediata|irregular"
    ],
    tf: [
      "El MMPI-3 es muy usado en contextos periciales gracias a sus escalas de validez.|V",
      "Las escalas de seguimiento deben ser largas y exhaustivas para captar bien el cambio.|F|Deben ser breves, sensibles al cambio y aplicables de forma periódica. Los largos son los inventarios amplios.",
      "Dos personas con la misma puntuación de depresión pueden diferir mucho en cuánto les afecta en el trabajo o en casa.|V",
      "El SCL-90-R agrupa sus 90 síntomas en cinco dimensiones.|F|Los agrupa en nueve dimensiones, de la somatización al psicoticismo, con índices globales de malestar."
    ],
    q: [
      "Un servicio quiere saber si un paciente ha recuperado su vida cotidiana tras el tratamiento, más allá de los síntomas. ¿Qué medida encaja?|El WHODAS 2.0|El SCL-90-R|El MMPI-3|Para valorar si la persona ha recuperado su vida se usa una medida de funcionamiento, como el WHODAS 2.0 de la OMS.",
      "¿Qué instrumentos están pensados para la retroalimentación en cada sesión con muy pocos ítems?|ORS y SRS|MMPI-3|MCMI-IV|ORS y SRS miden el resultado global y la valoración de la sesión. MMPI-3 y MCMI-IV son inventarios amplios y largos.",
      "¿Cuál de estas dimensiones pertenece al SCL-90-R?|Ideación paranoide|Desempeño de roles|Movilidad|El desempeño de roles es un área del OQ-45 y la movilidad, del WHODAS 2.0.",
      "¿Qué combinación sigue la lógica de elegir cada instrumento según la pregunta?|CORE-OM al inicio y al final, PHQ-9 cada dos sesiones|MMPI-3 en cada sesión para seguir de cerca el cambio|WHODAS 2.0 cada semana como medida de los síntomas|Para ver si el tratamiento funciona se repite una escala breve. El MMPI-3 es largo y el WHODAS 2.0 mide funcionamiento."
    ],
    inc: [
      "Sobre los inventarios amplios|El MCMI-IV agrupa 90 síntomas en nueve áreas|El MMPI-3 es heredero del MMPI original de 1943|El SCL-90-R ofrece índices globales de malestar|El listado de 90 síntomas en nueve dimensiones es el SCL-90-R. El MCMI-IV es el inventario de Millon sobre personalidad."
    ],
    seq: [],
    cls: [
      "Tipo de instrumento|Inventario amplio: MMPI-3; MCMI-IV; SCL-90-R|Escala de seguimiento: OQ-45; CORE-10; ORS y SRS|Funcionamiento y calidad de vida: WHODAS 2.0; WHOQOL-BREF; SF-36"
    ] },
  { t: "La exploración neuropsicológica en clínica",
    tip: "Las alteraciones cognitivas son frecuentes en la depresión, la bipolaridad, la esquizofrenia y el consumo de sustancias, y pueden persistir cuando mejoran los síntomas emocionales. Como no forman parte de los criterios diagnósticos, la exploración neuropsicológica no diagnostica estos trastornos: sirve para la línea base, el pronóstico, el seguimiento y el diagnóstico diferencial. Las pruebas se organizan en cribado, baterías generales y pruebas específicas.",
    v: [
      "MoCA=Cribado más sensible que el MMSE a los déficits leves, sobre todo ejecutivos",
      "MMSE=La prueba de cribado cognitivo más conocida",
      "MATRICS (MCCB)=Batería de consenso para medir el efecto de los tratamientos en la esquizofrenia",
      "Batería general=Perfil amplio de funciones que exige horas y formación especializada",
      "Figura de Rey=Prueba específica de memoria",
      "Test de Wisconsin=Prueba específica de funciones ejecutivas",
      "Línea base=Estado cognitivo de la persona antes de empezar el tratamiento",
      "Diagnóstico diferencial=Distinguir quejas de memoria por depresión de un deterioro incipiente"
    ],
    g: [
      "En la esquizofrenia, el déficit ___ predice el funcionamiento cotidiano mejor que los síntomas positivos.|cognitivo|afectivo|motor",
      "Las pruebas de dígitos y de ejecución continua exploran la ___.|atención|percepción|praxia",
      "El RAVLT es una prueba específica de ___.|memoria|atención|lenguaje",
      "La Halstead-Reitan y la Luria-Nebraska son ___ neuropsicológicas.|baterías generales|pruebas de cribado|pruebas específicas",
      "Un resultado bajo en un cribado puede deberse a la escolaridad, a la ansiedad o a una depresión ___.|grave|leve|reciente"
    ],
    tf: [
      "La exploración neuropsicológica permite confirmar el diagnóstico de esquizofrenia.|F|El rendimiento cognitivo no es criterio diagnóstico. La exploración orienta el plan y el pronóstico, pero no diagnostica.",
      "Las alteraciones cognitivas pueden persistir cuando los síntomas emocionales ya han mejorado.|V",
      "Un resultado normal en el MMSE descarta déficits cognitivos sutiles.|F|El cribado tiene escasa profundidad: un resultado normal no descarta déficits sutiles.",
      "Al interpretar los resultados hay que considerar el esfuerzo, el nivel educativo, la medicación y el estado clínico.|V"
    ],
    q: [
      "Un hombre de 45 años en tratamiento por consumo de alcohol dice que «se le olvida todo». ¿Qué pauta es la adecuada?|Cribar a las dos semanas y repetir a los tres meses|Batería completa el primer día, aún consumiendo|Esperar un año de abstinencia antes de explorar|Un cribado tras dos semanas de abstinencia orienta, y repetirlo muestra si hay recuperación y si conviene apoyarse en material escrito.",
      "Se sospecha un deterioro cognitivo ligero de predominio ejecutivo. ¿Qué cribado se prefiere?|El MoCA|El MMSE|El test del reloj|El MoCA es más sensible que el MMSE a los déficits leves, sobre todo ejecutivos.",
      "Una paciente con un déficit de planificación empieza una terapia. ¿Qué adaptación es coherente con su perfil?|Instrucciones escritas y recordatorios|Sesiones más largas y menos frecuentes|Tareas abiertas y menos pautadas|Un déficit de memoria o planificación pide instrucciones escritas, sesiones más estructuradas y recordatorios.",
      "¿Para qué se usa sobre todo la batería MATRICS en la esquizofrenia?|Medir el efecto de los tratamientos|Diagnosticar la esquizofrenia|Cribar el deterioro en atención primaria|Reúne pruebas de velocidad, atención, memoria, razonamiento y cognición social, y se usa sobre todo para medir el efecto de los tratamientos."
    ],
    inc: [
      "Sobre los niveles de exploración neuropsicológica|El test de Stroop es una prueba de cribado global|El WAIS forma parte de las baterías generales|El test del reloj es una prueba de cribado|El Stroop es una prueba específica de funciones ejecutivas. Entre los cribados están el MMSE, el MoCA y el test del reloj."
    ],
    seq: [],
    cls: [
      "Nivel de la prueba|Cribado: MMSE; MoCA; test del reloj|Batería general: WAIS; Halstead-Reitan; D-KEFS|Prueba específica: figura de Rey; Stroop; RAVLT"
    ] },
  { t: "Familiares, docentes y evaluación multimétodo",
    tip: "Los informantes observan bien la conducta visible, y el paciente informa mejor de su experiencia interna. Son clave en la infancia, cuando hay baja conciencia del problema y en personas mayores o con deterioro. Coinciden solo de forma moderada, y el desacuerdo es información. Ningún método basta por sí solo, y el triple sistema de respuesta (Lang, 1968) recuerda que lo cognitivo, lo fisiológico y lo motor no siempre van juntos.",
    v: [
      "CBCL=Cuestionario para padres, paralelo al TRF y al YSR",
      "TRF=Versión para profesores de ese sistema de cuestionarios paralelos",
      "YSR=Versión del sistema paralelo que responde el propio menor",
      "Triple sistema de respuesta=Modelo de Lang (1968): sistemas cognitivo, fisiológico y motor",
      "Evaluación multimétodo=Combinar métodos e informantes para compensar los sesgos de cada uno",
      "Desacuerdo entre informantes=Dato que orienta sobre cómo cambia la conducta según el contexto",
      "Sistema motor=Lo que la persona hace",
      "Sistema fisiológico=Lo que la persona nota en su cuerpo"
    ],
    g: [
      "Los informantes coinciden menos cuando se trata de síntomas ___, como la ansiedad o la tristeza.|internos|visibles|motores",
      "El sesgo principal de la observación como método es la ___.|reactividad|deseabilidad|perspectiva",
      "El sesgo principal del autoinforme es la deseabilidad y la falta de ___ del problema.|conciencia|cronología|gravedad",
      "Alguien dice que ya no teme conducir y sigue evitando la autovía, de modo que su sistema ___ no acompaña al cognitivo.|motor|fisiológico|emocional",
      "Por regla general, lo que la persona dice de su vida se toma como ___ salvo que haya motivos para dudar.|cierto|dudoso|irrelevante"
    ],
    tf: [
      "Si un adolescente y sus padres discrepan sobre su ansiedad, una de las dos fuentes está mintiendo.|F|El desacuerdo es información: quizá el adolescente oculte su malestar en casa, o la conducta dependa del contexto.",
      "Recurrir a informantes exige informar al paciente y pedir su consentimiento.|V",
      "Los informantes suelen informar mejor que el propio paciente de lo que este siente y piensa.|F|Es al revés: los informantes observan bien la conducta visible y el paciente informa mejor de su experiencia interna.",
      "Cuando alguien minimiza su consumo de sustancias, la familia aporta la cronología y los cambios respecto al funcionamiento previo.|V"
    ],
    q: [
      "El profesor describe a un niño inquieto en clase, pero la familia no lo nota en casa. ¿Qué interpretación es más adecuada?|La conducta puede depender del contexto escolar|El profesor exagera y su informe no es válido|La familia oculta el problema por deseabilidad|Los informantes ven a la persona en contextos distintos, y el desacuerdo orienta la evaluación.",
      "¿En cuál de estas situaciones son especialmente importantes los informantes?|Episodio maníaco con baja conciencia del problema|Fobia específica en un adulto que la describe bien|Duelo reciente en una persona que lo relata con detalle|Con baja conciencia del problema, el relato propio puede ser parcial, y la familia aporta la cronología.",
      "¿Qué sesgo principal se atribuye a la entrevista como método de evaluación?|Varianza del entrevistador|Reactividad del evaluado|Esfuerzo y escolaridad|La reactividad es el sesgo de la observación, y el esfuerzo y la escolaridad, de las pruebas neuropsicológicas.",
      "¿Qué paso cierra la evaluación y conecta con la formulación del caso?|Integrar los datos en una descripción coherente|Elegir el instrumento con mejor punto de corte|Repetir la entrevista con otro evaluador|Reunir los datos en una descripción coherente permite formular hipótesis sobre el mantenimiento del problema (Unidad 5)."
    ],
    inc: [
      "Sobre los informantes y la evaluación multimétodo|Los informantes suelen coincidir mucho en síntomas internos|Las pruebas neuropsicológicas dependen del esfuerzo y la medicación|Los informantes aportan conducta visible y cronología|Coinciden solo de forma moderada, sobre todo cuando se trata de síntomas internos como la ansiedad o la tristeza."
    ],
    seq: [],
    cls: [
      "Quién informa mejor|Paciente: qué siente; qué piensa; cuánto le cuesta|Informantes: si sale de casa; cuánto bebe; cómo reacciona en una discusión"
    ] }
] }
);

// SAIMAP Psicología · Clínica · Unidades 05–08
window.COURSE.units.push(
{ n: 5, t: "Formular el caso y planificar la intervención", cap: 2, pir: "alta", mods: [
  { t: "Análisis funcional del problema",
    tip: "Un diagnóstico dice qué le pasa a la persona, pero no por qué le sigue pasando a ella. El análisis funcional, de tradición conductual, busca las relaciones entre la conducta problema y las variables que la controlan, sobre todo las modificables, con el esquema antecedentes-conducta-consecuencias (ABC). Es una hipótesis individual y provisional que se revisa con los datos. En el escape, el alivio inmediato actúa como refuerzo negativo.",
    v: [
      "Formulación del caso=Hipótesis que conecta los datos de la evaluación con la intervención",
      "Análisis funcional=Relaciones entre la conducta problema y las variables que la controlan",
      "Antecedentes=Situaciones, estímulos y estados que preceden a la conducta y la hacen más probable",
      "Consecuencias=Lo que ocurre después de la conducta y la mantiene o la reduce",
      "Refuerzo negativo=Aumento de una conducta porque elimina o reduce un estado aversivo",
      "Castigo=Consecuencia que reduce la probabilidad de que la conducta se repita",
      "Modelo SORC=Añade entre estímulo y respuesta las variables del propio organismo",
      "Descripción operativa=Qué hace, piensa o siente la persona, con frecuencia, duración e intensidad"
    ],
    g: [
      "En el esquema ABC, la letra B procede del término inglés ___.|behavior|baseline|belief",
      "Los modelos ampliados de tipo ___ añaden las variables del organismo entre estímulo y respuesta.|SORC|ABC|SMART",
      "Haynes insistió en que el análisis funcional es una hipótesis individual y ___.|provisional|definitiva|universal",
      "Las consecuencias ___ suelen mantener la conducta aunque las demoradas sean negativas.|inmediatas|aversivas|ocultas",
      "La historia de la persona explica, pero lo que se puede cambiar está en el ___.|presente|pasado|futuro"
    ],
    tf: [
      "El alivio que sigue a escapar del metro mantiene la conducta por castigo negativo.|F|Es refuerzo negativo: escapar elimina un estado aversivo y por eso la conducta se repite.",
      "Dos personas con el mismo diagnóstico de pánico pueden necesitar planes de tratamiento distintos.|V",
      "Un adolescente puede saltarse clases por funciones distintas, como evitar la ansiedad, estar con amigos o huir de un acoso.|V",
      "En el análisis funcional se priorizan las variables históricas, porque explican el origen del problema.|F|Se priorizan las modificables: la historia explica, pero lo que se puede cambiar está en el presente."
    ],
    q: [
      "Una mujer nota palpitaciones en un vagón lleno, piensa que se va a desmayar y se baja en la siguiente parada. ¿Qué consecuencia a largo plazo predice el análisis funcional?|Que la creencia catastrófica se mantenga|Que la creencia se extinga con el tiempo|Que el alivio reduzca la evitación futura|Como nunca se queda en el vagón, nunca comprueba que no se desmaya, y la creencia «me habría desmayado» sigue intacta.",
      "¿Qué descripción de la conducta problema es adecuada para un análisis funcional?|«El martes salí del metro a los tres minutos»|«Lo paso fatal cuando voy en transporte»|«Tengo un trastorno de pánico desde hace años»|Hay que definir la conducta con ejemplos concretos y recientes. Una queja general o un diagnóstico no bastan.",
      "Si el plan derivado de un análisis funcional no produce cambios, ¿qué conviene plantearse?|Que la hipótesis era errónea|Que el paciente no colabora|Que el diagnóstico era falso|El análisis funcional es una hipótesis que se comprueba. Si el plan basado en él falla, quizá la hipótesis era errónea.",
      "¿Qué objetivos se deducen del análisis funcional del pánico en el metro?|Exposición sin escape ni conductas de seguridad|Evitar el metro hasta que cedan los síntomas|Relajación antes de cada trayecto en vagón|Se deducen la exposición sin escape ni conductas de seguridad y la revisión de la interpretación de las palpitaciones."
    ],
    inc: [
      "Sobre el análisis funcional|Es una explicación definitiva que no se revisa|Describe la conducta con frecuencia, duración e intensidad|Se aplica también a atracones y consumo de sustancias|Es una hipótesis individual y provisional que se revisa con los datos, como insistió Haynes."
    ],
    seq: [],
    cls: [
      "Análisis funcional del pánico en el metro|Antecedentes: vagón lleno; calor; palpitaciones|Conducta: salir en la siguiente parada; comprobar el pulso|Consecuencias: alivio inmediato; creencia catastrófica intacta; más evitación"
    ] },
  { t: "La formulación cognitiva y colaborativa",
    tip: "La formulación cognitiva añade los significados: creencias, supuestos e interpretaciones. Kuyken, Padesky y Dudley (2009) la describen como un crisol que funde teoría e investigación con la experiencia del paciente, y proponen niveles de conceptualización (descriptivo, explicativo transversal y explicativo longitudinal), empirismo colaborativo e incorporación de las fortalezas. Es una hipótesis de trabajo: los clínicos coinciden menos en las explicaciones que en los problemas.",
    v: [
      "Persons (1989)=Propuso una lista de problemas y una hipótesis sobre sus mecanismos",
      "Crisol=Metáfora que funde teoría e investigación con la experiencia del paciente",
      "Empirismo colaborativo=Formulación construida con el paciente y contrastada con los datos",
      "Nivel descriptivo=Recoge los problemas y las fortalezas de la persona",
      "Explicativo transversal=Nivel de los desencadenantes y los factores de mantenimiento actuales",
      "Explicativo longitudinal=Nivel de la vulnerabilidad de la persona y de lo que la protege",
      "Factores perpetuadores=Variables actuales que mantienen el problema, principal blanco de la intervención",
      "Factores precipitantes=En las cinco P, lo que desencadenó el problema"
    ],
    g: [
      "Kuyken, Padesky y Dudley publicaron su modelo de conceptualización colaborativa en ___.|2009|1989|1979",
      "En las cinco P, los factores ___ corresponden a la vulnerabilidad.|predisponentes|precipitantes|perpetuadores",
      "En problemas recientes y bien delimitados, la formulación ___ puede bastar.|transversal|longitudinal|histórica",
      "Ante un correo crítico del jefe piensa «no valgo para esto» y deja de responder mensajes. Es un ejemplo del nivel ___.|explicativo transversal|explicativo longitudinal|descriptivo",
      "La formulación compartida suele reducir la ___ del paciente al explicarle el círculo que mantiene el problema.|culpa|adherencia|confianza"
    ],
    tf: [
      "Los clínicos que formulan el mismo caso coinciden más en las hipótesis explicativas que en los problemas descritos.|F|Es al revés: coinciden bien en los problemas descritos y menos en las hipótesis explicativas.",
      "Está bien demostrado que formular el caso mejora los resultados del tratamiento.|F|La evidencia de que formular mejore los resultados es todavía limitada, y es un punto en debate.",
      "El modelo de Kuyken, Padesky y Dudley incorpora las fortalezas del paciente, no solo sus déficits.|V",
      "Los factores perpetuadores son el blanco principal de la intervención porque se pueden cambiar en el presente.|V"
    ],
    q: [
      "Una paciente cree que «solo vale si lo hace perfecto», creencia formada en una familia muy exigente. ¿En qué nivel de la formulación se sitúa este dato?|Explicativo longitudinal|Explicativo transversal|Descriptivo|El nivel longitudinal explica por qué la persona es vulnerable y qué la protege, como sus creencias y su historia.",
      "¿Qué recoge el nivel descriptivo de la formulación colaborativa?|Problemas y fortalezas|Desencadenantes y mantenimiento|Predisposición y protección|El descriptivo responde qué problemas y qué fortalezas tiene la persona. Lo demás corresponde a los niveles explicativos.",
      "¿Qué propuso Persons (1989) para organizar la formulación de casos?|Una lista de problemas y una hipótesis de mecanismos|Tres niveles de conceptualización y un crisol|El esquema de antecedentes, conducta y consecuencias|Persons propuso una lista de problemas y una hipótesis sobre los mecanismos que los producen y mantienen, que se pone a prueba.",
      "Tras un despido, Luis bebe cada noche para dormir y eso empeora su ánimo. En el esquema de las cinco P, ¿qué es ese consumo nocturno?|Un factor perpetuador|Un factor precipitante|Un factor predisponente|Mantiene el problema en el presente, así que es un factor perpetuador. El despido sería el precipitante."
    ],
    inc: [
      "Sobre la formulación colaborativa|Se presenta como una verdad sobre la persona|Se construye con el paciente y se contrasta con datos|Avanza de lo descriptivo a lo explicativo|Por sus límites de fiabilidad y de evidencia, se presenta como una hipótesis de trabajo, no como una verdad sobre la persona."
    ],
    seq: [
      "Niveles de conceptualización de Kuyken, Padesky y Dudley|Descriptivo>Explicativo transversal>Explicativo longitudinal"
    ],
    cls: [
      "Nivel de la formulación|Descriptivo: problemas; fortalezas|Explicativo transversal: desencadenantes; factores de mantenimiento|Explicativo longitudinal: factores de predisposición; factores de protección"
    ] },
  { t: "La alianza de trabajo: metas, tareas y vínculo",
    tip: "Bordin (1979) dio a la alianza, nacida en la tradición psicoanalítica, una formulación transteórica con tres componentes: acuerdo en las metas, acuerdo en las tareas y vínculo. La alianza no es simpatía. Su correlación con el resultado es de 0,278 (Flückiger et al., 2018), uno de los hallazgos más sólidos, pero equivale a en torno al 8 % de la varianza. Se debate si causa el cambio, lo refleja o depende del terapeuta.",
    v: [
      "Alianza terapéutica=Relación de colaboración entre paciente y terapeuta orientada al cambio",
      "Bordin (1979)=Formuló la alianza de forma transteórica, válida para cualquier enfoque",
      "Acuerdo en las tareas=Ambos aceptan qué se va a hacer para llegar a las metas",
      "Vínculo=Confianza, respeto y aprecio mutuos que permiten sostener el trabajo",
      "WAI=Inventario de Horvath y Greenberg construido a partir de los componentes de Bordin",
      "Causalidad inversa=Quien mejora pronto valora mejor la relación, y no al revés",
      "Ruptura de retirada=El paciente se calla, llega tarde o da la razón sin convicción",
      "Ruptura de confrontación=El paciente se queja o critica la terapia o al terapeuta"
    ],
    g: [
      "El metaanálisis de Flückiger et al. (2018) sobre alianza y resultado incluyó ___ estudios.|295|375|409",
      "Una correlación de 0,278 explica en torno al ___ de la varianza del resultado.|8 %|28 %|50 %",
      "En las intervenciones por internet, la correlación entre alianza y resultado fue prácticamente ___.|igual|menor|nula",
      "Safran y Muran (2000) describieron rupturas de ___ y de confrontación.|retirada|acuerdo|vínculo",
      "El concepto de alianza terapéutica nació en la tradición ___.|psicoanalítica|conductual|humanista"
    ],
    tf: [
      "Si el paciente aprecia mucho a su terapeuta, la alianza es fuerte aunque rechace la tarea propuesta.|F|La alianza no es simpatía: sin acuerdo en las tareas es débil, aunque la relación sea cordial.",
      "Abordar abiertamente una ruptura de la alianza suele fortalecer la relación en lugar de dañarla.|V",
      "Con una correlación de 0,278, la alianza explica la mayor parte del cambio en psicoterapia.|F|Esa correlación explica en torno al 8 % de la varianza y deja cerca del 92 % sin explicar.",
      "La alianza puede medirse con cuestionarios que contestan el paciente, el terapeuta o un observador.|V"
    ],
    q: [
      "Un paciente dice apreciar mucho a su terapeuta, pero repite «no pienso subirme al metro». ¿Cómo está la alianza?|Débil, sin acuerdo en las tareas|Fuerte, porque el vínculo es cordial|Fuerte, porque comparten las metas|Aunque la relación sea cordial, sin acuerdo en las tareas la alianza es débil. Confundirla con simpatía es la trampa típica.",
      "¿Qué tres componentes de la alianza propuso Bordin (1979)?|Metas, tareas y vínculo|Empatía, autenticidad y aceptación|Encuadre, transferencia y vínculo|Empatía, autenticidad y aceptación son las condiciones de Rogers, no los componentes de Bordin.",
      "Un paciente empieza a llegar tarde y da la razón al terapeuta sin convicción. ¿Qué ocurre según Safran y Muran?|Una ruptura de retirada|Una ruptura de confrontación|Una reparación de la alianza|Callarse, llegar tarde o asentir sin convicción son señales de retirada. Quejarse o criticar sería confrontación.",
      "¿Qué hipótesis atribuye parte de la asociación entre alianza y resultado a que quien mejora pronto valora mejor la relación?|La causalidad inversa|El efecto terapeuta|El veredicto del Dodo|Según esta hipótesis, la alianza podría reflejar el cambio en lugar de causarlo."
    ],
    inc: [
      "Sobre la alianza de Bordin|Es exclusiva de las terapias psicodinámicas|Es válida para cualquier enfoque terapéutico|Incluye el acuerdo en metas y en tareas|Aunque el concepto naciera en el psicoanálisis, Bordin lo formuló de forma transteórica, válida para cualquier enfoque."
    ],
    seq: [],
    cls: [
      "Componente de la alianza según Bordin|Metas: hacia dónde va la terapia|Tareas: exposición; registro de pensamientos; explorar la relación con la madre|Vínculo: confianza; respeto; aprecio mutuo"
    ] },
  { t: "Objetivos, plan y decisión compartida",
    tip: "Los objetivos terapéuticos son el puente entre la formulación y la intervención: se acuerdan con el paciente, reflejan lo que le importa y pueden comprobarse, por ejemplo con el formato SMART. Se jerarquizan con la seguridad primero. El plan se elige según la práctica basada en la evidencia y mediante una decisión compartida, y no es definitivo: se revisa periódicamente con datos.",
    v: [
      "Objetivos terapéuticos=Puente acordado y comprobable entre la formulación y la intervención",
      "Formato SMART=Específico, medible, alcanzable, relevante y con plazo",
      "Seguridad primero=Abordar el riesgo de suicidio, autolesiones o violencia antes que nada",
      "Conductas que interfieren=Faltar a las sesiones o consumir antes de venir",
      "División en pasos=Partir las metas vagas o lejanas en pasos realizables",
      "Pericia clínica=Adaptar el tratamiento a la formulación y a las circunstancias del caso",
      "Decisión compartida=Elección del tratamiento entre clínico y paciente según evidencia y preferencias",
      "Consentimiento informado=Autorización del paciente que se apoya en una decisión informada y compartida"
    ],
    g: [
      "En los objetivos SMART, la letra T significa ___.|con plazo|tolerable|terapéutico",
      "«Hacer el trayecto completo al menos cuatro días por semana» ilustra la letra ___ de SMART.|M|A|S",
      "Los objetivos se formulan mejor como ___ de conductas deseadas.|aumentos|reducciones|registros",
      "En una persona con depresión y consumo de alcohol, puede ser prioritario reducir el consumo si impide que funcione la ___.|activación conductual|reestructuración cognitiva|exposición gradual",
      "Una decisión informada y compartida mejora la ___ y respeta la autonomía.|adherencia|fiabilidad|validez"
    ],
    tf: [
      "«No estar triste» es un objetivo terapéutico bien formulado.|F|Se prefieren aumentos de conductas deseadas, como «salir dos tardes por semana con amigos», a la desaparición del malestar.",
      "Tras la seguridad, las conductas que interfieren con la terapia suelen abordarse antes que los problemas de calidad de vida.|V",
      "En la decisión compartida, el clínico elige el tratamiento y después informa al paciente.|F|Se decide con el paciente: el clínico informa de las opciones y su eficacia, y el paciente aporta valores y preferencias.",
      "Si las escalas de seguimiento muestran que el paciente no avanza, hay que reconsiderar la formulación, la alianza o la intervención.|V"
    ],
    q: [
      "Una paciente con atracones falta a una de cada dos sesiones y refiere además conflictos laborales. No hay riesgo para su seguridad. ¿Qué se prioriza?|Las faltas a las sesiones|Los conflictos laborales|Los atracones semanales|Tras la seguridad suelen ir las conductas que interfieren con la terapia, como faltar a las sesiones.",
      "¿Qué tres componentes integra la práctica basada en la evidencia (APA, 2006)?|Investigación, pericia y preferencias del paciente|Investigación, guías clínicas y manual de tratamiento|Diagnóstico, formulación y alianza terapéutica|Integra la mejor investigación, la pericia clínica y las características, la cultura y las preferencias del paciente.",
      "Ante una depresión moderada, una paciente prefiere psicoterapia en lugar de antidepresivos. ¿Qué principio guía la respuesta del clínico?|La decisión compartida|La seguridad primero|El criterio SMART|El clínico informa de las opciones razonables y la paciente aporta sus valores y preferencias, lo que mejora la adherencia.",
      "¿Qué debe especificar un plan de tratamiento, además de la intervención?|Formato, frecuencia, duración y medida del progreso|Diagnóstico, pronóstico y antecedentes familiares|Teoría de referencia, autor y año del manual|El plan concreta el formato (individual, grupal, en línea), la frecuencia, la duración aproximada y cómo se medirá el progreso."
    ],
    inc: [
      "Sobre los objetivos y el plan|El plan es definitivo una vez acordado|Los objetivos deben poder comprobarse|Las metas lejanas se dividen en pasos|El plan no es definitivo: se revisa periódicamente con datos y se ajusta si el paciente no avanza."
    ],
    seq: [
      "Jerarquía de objetivos|Seguridad (suicidio, autolesiones o violencia)>Conductas que interfieren con la terapia>Problemas que más afectan a la calidad de vida"
    ],
    cls: [
      "Componente de la práctica basada en la evidencia|Investigación: tratamientos con apoyo empírico para el problema|Pericia clínica: adaptar a la formulación; adaptar a las circunstancias del caso|Paciente: características; cultura; preferencias"
    ] }
] },
{ n: 6, t: "¿Funciona? Medir el cambio y detectar el deterioro", cap: 2, pir: "alta", mods: [
  { t: "Cambio fiable y clínicamente significativo",
    tip: "La significación estadística indica que una diferencia media difícilmente se debe al azar, no que cada paciente haya cambiado de forma importante. Jacobson y Truax (1991) valoran el cambio caso a caso. El cambio es fiable si el valor absoluto del índice de cambio fiable (ICF) supera 1,96, y es clínicamente significativo si, además, la puntuación cruza el punto de corte hacia el rango funcional. Así, cada paciente queda recuperado, mejorado, sin cambio o deteriorado.",
    v: [
      "Índice de cambio fiable=Diferencia post menos pre dividida por el error típico de la diferencia",
      "Umbral de 1,96=Por encima, el cambio tendría menos de un 5 % de probabilidad de deberse al error",
      "Error típico de medida=Desviación típica por la raíz de uno menos la fiabilidad",
      "Criterio a=Más de 2 DT de la media disfuncional, en dirección a la funcionalidad",
      "Criterio b=Dentro de 2 DT de la media de la población funcional",
      "Criterio c=Punto intermedio entre ambas poblaciones, ponderado por sus desviaciones típicas",
      "Paciente recuperado=Cambio fiable de mejoría con cruce del punto de corte",
      "Paciente mejorado=Cambio fiable de mejoría sin cruzar el punto de corte"
    ],
    g: [
      "El cambio es fiable si el valor absoluto del ICF supera ___.|1,96|1,64|2,58",
      "El criterio ___ se usa cuando solo hay datos de la población clínica.|a|b|c",
      "Con una DT de 8 y una fiabilidad de 0,90, cualquier cambio de unos ___ puntos o más es fiable.|7|3|10",
      "Para calcular el error típico de medida suele usarse la fiabilidad ___.|test-retest|interjueces|de consistencia",
      "El método de Jacobson y Truax se aplica ___, no a la media del grupo.|caso a caso|por ensayos|por sesiones"
    ],
    tf: [
      "Con una muestra grande, una mejoría media de dos puntos puede ser significativa y dejar a casi todos con síntomas moderados.|V",
      "Un cambio fiable garantiza que el paciente ha pasado al rango funcional.|F|Puede ser fiable y dejar a la persona en el rango clínico: para ser clínicamente significativo debe cruzar el punto de corte.",
      "El tamaño del efecto de un ensayo indica qué le ha pasado a cada paciente.|F|No lo dice: por eso el método de Jacobson y Truax se aplica caso a caso.",
      "Según este método, alguien puede recuperarse en síntomas y seguir con problemas laborales.|V"
    ],
    q: [
      "En un cuestionario, el cambio mínimo fiable es de 7 puntos. Sara pasa de 30 a 21, pero sigue por encima del punto de corte c. ¿En qué categoría queda?|Mejorada|Recuperada|Sin cambio|Su cambio de 9 puntos es fiable, pero al no cruzar el punto de corte no es clínicamente significativo.",
      "En un cuestionario, el cambio mínimo fiable es de 9 puntos. Un paciente pasa de 32 a 25. ¿Cómo es su cambio?|No fiable, dentro del error de medida|Fiable, pero no clínicamente significativo|Fiable y clínicamente significativo|Un cambio de 7 puntos no alcanza el umbral de 9, así que puede deberse al error de medida.",
      "¿Qué marca el criterio c de Jacobson y Truax?|El punto en que es más probable ser de la población funcional|El punto a 2 DT de la media de la población disfuncional|El cambio mínimo que supera el error típico de la diferencia|Marca el punto a partir del cual es más probable pertenecer a la población funcional que a la disfuncional.",
      "¿Cómo se calcula el error típico de la diferencia (Sdif)?|La raíz de dos veces el error típico al cuadrado|Error típico de medida multiplicado por 1,96|Desviación típica por la raíz de la fiabilidad|Sdif es la raíz de 2 · ET². El ET se obtiene como DT · √(1 − r), no con la raíz de la fiabilidad."
    ],
    inc: [
      "Sobre el método de Jacobson y Truax|Se aplica a la media del grupo, no a cada caso|Combina el cambio fiable con un punto de corte|Depende de las normas y la fiabilidad elegidas|Se aplica caso a caso: valora si cada paciente cambia más allá del error de medida y pasa al rango funcional."
    ],
    seq: [
      "Cálculo del cambio fiable|Calcular el error típico de medida>Calcular el error típico de la diferencia>Dividir la diferencia post-pre por Sdif>Comparar el valor absoluto con 1,96"
    ],
    cls: [] },
  { t: "Respuesta, remisión, recaída y recurrencia",
    tip: "Frank et al. (1991) propusieron, a partir de la depresión mayor, definiciones operativas de los hitos de un episodio tratado: respuesta, remisión, recuperación, recaída y recurrencia. La recaída es la vuelta de los síntomas plenos durante la remisión, dentro del mismo episodio. La recurrencia es un episodio nuevo tras la recuperación. La primera justifica una fase de continuación, y la segunda, estrategias de mantenimiento.",
    v: [
      "Respuesta=Mejoría sustancial de los síntomas, aunque no desaparezcan",
      "Remisión=Síntomas mínimos, bajo un umbral bajo, durante un periodo breve",
      "Recuperación=Remisión mantenida durante un periodo suficiente, que da el episodio por terminado",
      "Recaída=Vuelta de los síntomas plenos durante la remisión, en el mismo episodio",
      "Recurrencia=Episodio nuevo que aparece después de la recuperación",
      "Ganancia súbita=Mejoría grande y estable entre dos sesiones consecutivas",
      "Fase de continuación=Mantener el tratamiento tras la remisión porque el episodio no ha terminado",
      "Seguimiento=Medida posterior al final que indica si los efectos se mantienen o se diluyen"
    ],
    g: [
      "En muchos ensayos, la respuesta se operativiza como una reducción de al menos el ___ en la escala de gravedad.|50 %|25 %|75 %",
      "Tang y DeRubeis (1999) describieron las ganancias súbitas en la terapia ___ de la depresión.|cognitiva|interpersonal|conductual",
      "La respuesta sin remisión deja síntomas ___.|residuales|crónicos|nuevos",
      "Una recurrencia justifica estrategias de ___, como la MBCT.|mantenimiento|continuación|respuesta",
      "Una evaluación completa del cambio incluye al menos pretratamiento, postratamiento y ___.|seguimiento|monitorización|cribado"
    ],
    tf: [
      "Una recaída indica que el episodio no había terminado y que se retiró el tratamiento demasiado pronto.|V",
      "Un episodio nuevo que aparece dos años después de recuperarse es una recaída.|F|Tras la recuperación, un episodio nuevo es una recurrencia. La recaída ocurre durante la remisión, antes de recuperarse.",
      "Los pacientes con ganancias súbitas tendían a terminar peor el tratamiento.|F|Tendían a terminar mejor. Además, para el clínico un retroceso aislado no indica fracaso.",
      "El objetivo del tratamiento no es solo lograr la respuesta, sino la remisión.|V"
    ],
    q: [
      "Hugo remite en marzo y en mayo, sin haberse recuperado, vuelve a estar como al principio. ¿Qué ha ocurrido?|Una recaída|Una recurrencia|Una respuesta parcial|Vuelven los síntomas plenos durante la remisión, dentro del mismo episodio. La recurrencia exige una recuperación previa.",
      "¿Qué distingue la remisión de la recuperación?|Cuánto dura el periodo con síntomas mínimos|La intensidad de los síntomas residuales|El tratamiento que se ha aplicado|La recuperación es una remisión mantenida durante un periodo suficiente, y solo entonces se da el episodio por terminado.",
      "Un paciente reduce un 55 % su puntuación de gravedad, pero sigue por encima del umbral de remisión. ¿Qué hito ha alcanzado?|Respuesta|Remisión|Recuperación|Una reducción de al menos el 50 % suele definir la respuesta, pero sin remisión quedan síntomas residuales.",
      "¿De qué trastorno partieron Frank et al. (1991) para definir los hitos del curso?|De la depresión mayor|Del trastorno bipolar|Del trastorno de pánico|Las definiciones se propusieron para la depresión mayor y después se extendieron a otros trastornos."
    ],
    inc: [
      "Sobre la forma del cambio|Un retroceso aislado indica fracaso terapéutico|Lo habitual es un descenso con avances y retrocesos|El cambio también se ve en las relaciones|El cambio pocas veces es una línea recta, y para el clínico un retroceso aislado no indica fracaso."
    ],
    seq: [
      "Curso de un episodio tratado|Episodio>Respuesta>Remisión>Recuperación>Recurrencia"
    ],
    cls: [
      "Hito del curso|Recaída: mismo episodio; durante la remisión; fase de continuación|Recurrencia: episodio nuevo; después de la recuperación; estrategias de mantenimiento"
    ] },
  { t: "Monitorización rutinaria y retroalimentación",
    tip: "Medir solo al principio y al final llega tarde para corregir. La monitorización rutinaria aplica una medida breve en cada sesión, o cada pocas, compara al paciente con una trayectoria esperada y emite una alerta cuando no va según lo previsto. Según de Jong et al. (2021), el feedback tiene un efecto pequeño pero robusto sobre los síntomas (d de 0,15), que sube con herramientas de apoyo clínico (g de 0,36).",
    v: [
      "Monitorización rutinaria=Medida breve y periódica del progreso para ajustar el tratamiento mientras dura",
      "Feedback de resultados=El terapeuta recibe de forma sistemática los datos de progreso",
      "Trayectoria esperada=Evolución prevista a partir de muchos pacientes con gravedad inicial parecida",
      "Banda de tolerancia=Margen alrededor de la evolución prevista del paciente",
      "Not on track=Paciente que se aparta de lo previsto hacia el empeoramiento",
      "Herramientas de apoyo clínico=Guías que, ante una alerta, revisan alianza, motivación o apoyo social",
      "CORE-OM=Instrumento breve de resultados que cuenta con versión española",
      "ORS=Escala del sistema PCOMS, con el que el feedback mostró efectos mayores"
    ],
    g: [
      "El metaanálisis de de Jong et al. (2021) reunió 58 estudios y ___ pacientes.|21.699|30.000|52.702",
      "En los pacientes que no iban según lo previsto, el efecto del feedback fue d de ___.|0,17|0,36|0,60",
      "El feedback se asoció a una reducción modesta de los ___.|abandonos|ingresos|diagnósticos",
      "La impresión clínica por sí sola puede pasar por alto un empeoramiento ___.|gradual|súbito|transitorio",
      "Pedir al paciente su opinión sobre la sesión y la ___ es otra forma de feedback.|relación|medicación|derivación"
    ],
    tf: [
      "La monitorización rutinaria es en sí misma un tratamiento con efectos grandes sobre los síntomas.|F|Medir no es un tratamiento: mejora las decisiones, con un efecto pequeño pero robusto (d de 0,15).",
      "El efecto del feedback es mayor cuando la alerta se acompaña de herramientas de apoyo clínico.|V",
      "Conviene revisar los resultados de la escala con el paciente en la propia sesión.|V",
      "Para monitorizar conviene un instrumento largo y exhaustivo que capte todos los síntomas.|F|Se recomienda un instrumento corto y sensible al cambio que el paciente complete en pocos minutos."
    ],
    q: [
      "Elena completa el CORE-OM cada dos semanas y en la sexta sesión sale de la banda esperada. ¿Qué conviene hacer?|Comentarlo con ella y ajustar el plan|Esperar a la evaluación postratamiento|Cambiar de instrumento de medida|Ante la alerta se revisa con la paciente: contó que trabaja de noche y apenas duerme, y el plan se ajustó.",
      "¿Qué efecto tuvo el feedback acompañado de herramientas de apoyo clínico según de Jong et al. (2021)?|g de 0,36|d de 0,15|d de 0,17|El feedback en conjunto logra d de 0,15, y 0,17 en quienes no van según lo previsto. Con herramientas de apoyo sube a g de 0,36.",
      "¿Qué dispara la señal de alerta en un sistema de feedback?|Apartarse de la trayectoria esperada|Puntuar por encima del corte clínico|No completar el cuestionario a tiempo|La alerta surge cuando el paciente se sale de la banda de tolerancia hacia el empeoramiento.",
      "¿Por qué no basta con medir al principio y al final del tratamiento?|Porque llega tarde para corregirlo|Porque el pretratamiento no es fiable|Porque el seguimiento lo sustituye|Sirve para saber si el tratamiento funcionó, pero no permite corregirlo mientras está en marcha."
    ],
    inc: [
      "Sobre la monitorización rutinaria|El feedback no influye en los abandonos|El CORE-OM cuenta con una versión española|PCOMS mostró efectos mayores con la escala ORS|El feedback se asoció a una reducción modesta de los abandonos."
    ],
    seq: [
      "Funcionamiento de un sistema de feedback|Aplicar una medida breve>Comparar con la trayectoria esperada>Emitir una alerta si se sale de la banda>Revisar el caso con herramientas de apoyo clínico"
    ],
    cls: [] },
  { t: "Cuando la terapia empeora: deterioro y efectos adversos",
    tip: "Una parte de los pacientes empeora durante la psicoterapia: según estimaciones aproximadas de Lambert, un 5-10 % de los adultos y un 15-25 % de los niños y adolescentes. Conviene distinguir el deterioro (empeoramiento fiable, sea cual sea su causa), el efecto adverso (atribuible al tratamiento), el efecto secundario (esperable en un tratamiento bien aplicado) y la mala praxis (apartarse de las normas técnicas o éticas).",
    v: [
      "Deterioro=Empeoramiento fiable durante o tras el tratamiento, sea cual sea su causa",
      "Efecto adverso=Consecuencia perjudicial atribuible al tratamiento",
      "Efecto secundario=Consecuencia no deseada pero esperable de un tratamiento bien aplicado",
      "Mala praxis=Actuación que se aparta de las normas técnicas o éticas de la profesión",
      "Lambert=Autor de las estimaciones sobre la proporción de pacientes que empeoran",
      "Consentimiento informado=Debe incluir los posibles efectos no deseados del tratamiento",
      "Supervisión=Revisión de los casos difíciles con otros profesionales para prevenir el daño",
      "Derivar=Enviar a otro recurso cuando el tratamiento no funciona"
    ],
    g: [
      "Según Lambert, empeora durante el tratamiento en torno a un ___ de los niños y adolescentes.|15-25 %|5-10 %|30-40 %",
      "El deterioro se identifica como un cambio ___ en la dirección del empeoramiento.|fiable|clínico|súbito",
      "Un efecto secundario debe anticiparse y explicarse en el ___.|consentimiento informado|contrato terapéutico|informe de alta clínica",
      "La dependencia excesiva del terapeuta es un ejemplo de efecto ___.|adverso|secundario|placebo",
      "Romper la confidencialidad sin motivo legal es un ejemplo de ___.|mala praxis|efecto adverso|deterioro"
    ],
    tf: [
      "La psicoterapia, en el peor de los casos, no sirve de nada, pero no empeora a nadie.|F|Es falso: una parte de los pacientes empeora, en torno al 5-10 % de los adultos según Lambert.",
      "No todo el empeoramiento durante la terapia lo causa el tratamiento.|V",
      "Los efectos adversos que no son síntomas, como el deterioro de las relaciones, requieren preguntar por ellos de forma explícita.|V",
      "La mayoría de los ensayos han registrado de forma sistemática los efectos adversos de la psicoterapia.|F|Muchos ensayos no los han registrado de forma sistemática, y cómo definirlos y registrarlos sigue en debate."
    ],
    q: [
      "A Rubén se le avisó de que la exposición le haría pasar un mal rato al principio, y así ocurre en las primeras sesiones. ¿Qué es ese malestar?|Un efecto secundario esperable|Un efecto adverso del tratamiento|Un deterioro fiable del paciente|Es una consecuencia esperable de un tratamiento bien aplicado, anticipada en el consentimiento informado.",
      "Al final de la terapia, el ICF de una paciente indica un empeoramiento fiable. ¿Qué debe hacerse antes de concluir nada?|Investigar la causa del empeoramiento|Registrarlo como mala praxis|Atribuirlo al tratamiento aplicado|El deterioro obliga a investigar la causa: puede deberse al curso del trastorno o a acontecimientos vitales graves.",
      "¿Qué factor de la relación se asocia al deterioro durante la terapia?|Las rupturas de la alianza no reparadas|Las ganancias súbitas entre sesiones|El uso de instrumentos de monitorización|La investigación relaciona el deterioro con las rupturas de la alianza que no se reparan.",
      "¿Qué exige un efecto adverso, a diferencia de un efecto secundario?|Revisar el plan de tratamiento|Explicarlo solo en el consentimiento|Mantener el plan sin cambios|Un efecto secundario se anticipa y forma parte del tratamiento. Un efecto adverso exige revisar el plan."
    ],
    inc: [
      "Sobre la prevención del deterioro|Admitir que la terapia puede dañar la desacredita|La supervisión ayuda en los casos difíciles|Conviene estar dispuesto a cambiar de enfoque|Cualquier intervención con efectos reales puede perjudicar si se aplica mal: reconocerlo no desacredita la psicoterapia."
    ],
    seq: [],
    cls: [
      "Tipo de consecuencia|Efecto adverso: síntomas nuevos; dependencia excesiva del terapeuta; conflictos de pareja inducidos|Efecto secundario: malestar transitorio al inicio de la exposición|Mala praxis: aplicar una técnica sin indicación; romper la confidencialidad sin motivo legal"
    ] }
] },
{ n: 7, t: "Por qué funcionan las psicoterapias", cap: 2, pir: "alta", mods: [
  { t: "Factores comunes y modelo contextual",
    tip: "Smith y Glass (1977) refutaron a Eysenck (1952): la psicoterapia funciona, y la pregunta abierta es por qué. Rosenzweig (1936) atribuyó los resultados parecidos a factores comunes, y Luborsky et al. (1975) popularizaron la etiqueta del Dodo. Wampold e Imel (2015) oponen el modelo médico, de ingredientes específicos, al contextual, con tres vías: relación real, expectativas y acciones saludables. El Dodo es bastante cierto en la depresión, pero no para la exposición en la ansiedad, el TOC y el TEPT.",
    v: [
      "Factores comunes=Elementos compartidos por las terapias, como la relación o las expectativas",
      "Modelo contextual=Explica el cambio por la relación real, las expectativas y las acciones saludables",
      "Rosenzweig (1936)=Propuso que terapias distintas rinden parecido por elementos compartidos",
      "Luborsky et al. (1975)=Popularizaron la etiqueta del Dodo al revisar comparaciones entre terapias",
      "Modelo médico=La terapia actúa por ingredientes específicos dirigidos a un mecanismo",
      "Relación real=Vínculo genuino con alguien que se interesa por el paciente",
      "Expectativas=Surgen de una explicación convincente y de un tratamiento coherente con ella",
      "Acciones saludables=Conductas que el tratamiento lleva a hacer, como afrontar lo evitado"
    ],
    g: [
      "Según el modelo ___, el resultado depende sobre todo de ingredientes específicos, como con un fármaco.|médico|contextual|humanista",
      "Wampold e Imel describieron el modelo médico y el modelo contextual en ___.|2015|1975|2018",
      "En el modelo contextual, la técnica es el ___ que da credibilidad a la explicación.|vehículo|ingrediente|obstáculo",
      "El factor común más estudiado es la ___.|alianza terapéutica|expectativa de mejora|empatía del terapeuta",
      "En la depresión, el veredicto del Dodo es ___ cierto.|bastante|totalmente|poco"
    ],
    tf: [
      "En el modelo contextual, las expectativas de mejora surgen sobre todo de la simpatía del terapeuta.|F|Surgen de una explicación convincente del problema junto con un tratamiento coherente con ella.",
      "El veredicto del Dodo lo propusieron originalmente Luborsky, Singer y Luborsky (1975).|F|Lo propuso Rosenzweig (1936). Luborsky et al. (1975) popularizaron la etiqueta.",
      "En el modelo contextual, la técnica no desaparece, sino que organiza las acciones saludables.|V",
      "En los trastornos de ansiedad, el TOC y el TEPT, la exposición muestra efectos específicos que no se explican solo por la relación.|V"
    ],
    q: [
      "Un terapeuta establece una relación cálida con un paciente con pánico, pero evita proponer exposición para no incomodarle. ¿Qué le falta?|El ingrediente que el problema necesita|Una relación real con el paciente|Expectativas basadas en una explicación|La relación es buena, pero le falta la exposición, el ingrediente específico que este problema necesita.",
      "¿Cuáles son las tres vías del modelo contextual?|Relación real, expectativas y acciones saludables|Diagnóstico, técnica específica y adherencia al manual|Alianza, medicación y apoyo social|Son las vías de Wampold e Imel (2015). La técnica actúa como vehículo de las expectativas y las acciones.",
      "¿Qué ejemplo corresponde a una acción saludable del modelo contextual?|Retomar actividades abandonadas|Confiar en un terapeuta cercano|Creer en una explicación convincente|Afrontar lo evitado o retomar actividades son acciones saludables. Lo demás corresponde a la relación real y a las expectativas.",
      "¿Qué explicación alternativa se plantea a la correlación entre alianza y resultado?|Que el cambio temprano mejore la alianza|Que la alianza dependa del diagnóstico|Que la técnica anule el efecto de la alianza|Un paciente que mejora pronto valora mejor la relación (causalidad inversa), y algunos terapeutas logran ambas cosas."
    ],
    inc: [
      "Sobre el veredicto del Dodo|Se cumple igual en todos los trastornos|Es bastante cierto en la depresión|No se cumple para la exposición en el TEPT|No se cumple igual: en ansiedad, TOC y TEPT, los tratamientos con exposición superan a los que no la incluyen."
    ],
    seq: [],
    cls: [
      "Modelo explicativo|Modelo médico: ingredientes específicos; mecanismo psicológico concreto; analogía con un fármaco|Modelo contextual: relación real; expectativas; acciones saludables"
    ] },
  { t: "Sesgos que inflan la eficacia",
    tip: "Los metaanálisis que examinan la calidad de cada ensayo muestran que las psicoterapias funcionan, pero con efectos menores de lo que se creía, por sesgos como el control débil, la lealtad del investigador, la evaluación no ciega o el sesgo de publicación. En Cuijpers et al. (2023), con 409 ensayos, la TCC para la depresión obtuvo g de 0,60 en los estudios de bajo riesgo y 0,47 tras ajustar por publicación, sin superar a otras psicoterapias.",
    v: [
      "Control débil=Comparar con lista de espera, un comparador fácil de superar",
      "Sesgo de lealtad=Mejores resultados con la terapia que el investigador defiende",
      "Evaluación no ciega=El evaluador sabe qué recibió cada paciente y puede puntuar a favor",
      "Sesgo de publicación=Los estudios con resultados positivos se publican más",
      "Registro previo=Inscribir el ensayo antes de realizarlo para frenar la publicación selectiva",
      "Intención de tratar=Análisis que incluye a todos los pacientes asignados al azar",
      "Cuijpers et al. (2023)=Metaanálisis de 409 ensayos de TCC para la depresión con 52.702 pacientes",
      "Muestras pequeñas=Dan efectos inestables, y los positivos llegan más a la literatura"
    ],
    g: [
      "En Cuijpers et al. (2023), alrededor del ___ de los ensayos tenía algún riesgo de sesgo.|70 %|41 %|25 %",
      "Tras ajustar por sesgo de publicación, el efecto de la TCC para la depresión quedó en g de ___.|0,47|0,60|0,68",
      "En la TCC para la psicosis, el efecto baja a −0,15 al considerar solo los estudios con evaluación ___.|ciega|abierta|externa",
      "El sesgo de lealtad se controla con equipos ___ y comparaciones entre defensores de ambas terapias.|independientes|ciegos|ampliados",
      "En Cuijpers et al. (2026), el riesgo relativo de respuesta frente a control a los 5 años fue de ___.|1,14|1,68|0,47"
    ],
    tf: [
      "Usar una lista de espera como grupo control tiende a inflar el efecto aparente del tratamiento.|V",
      "En los estudios de bajo riesgo de sesgo, la TCC fue superior a las demás psicoterapias para la depresión.|F|No fue superior. Que la TCC supere a todas en depresión no se sostiene con los datos de mejor calidad.",
      "Según Cuijpers et al. (2026), los efectos de la psicoterapia para la depresión desaparecen al año.|F|Se mantienen, aunque se atenúan: la diferencia seguía siendo significativa hasta unos 4,5 años.",
      "Un efecto de g de 0,60 frente a control se considera moderado.|V"
    ],
    q: [
      "Un ensayo pequeño, dirigido por el creador de una terapia, la compara con lista de espera y halla un efecto enorme. ¿Qué conclusión es más prudente?|Que el efecto probablemente está inflado|Que la terapia supera a las demás|Que el efecto se mantendrá a largo plazo|Control débil, lealtad del investigador y muestra pequeña inflan el efecto. Pesan más los metaanálisis por riesgo de sesgo.",
      "¿Cómo se controla el sesgo de publicación?|Registro previo y métodos de ajuste|Evaluadores que desconocen la condición|Comparar con el tratamiento habitual|Se corrige con el registro previo de ensayos y métodos de ajuste en el metaanálisis. Los evaluadores ciegos controlan otro sesgo.",
      "¿Qué porcentaje de ensayos tenía alto riesgo de sesgo en el metaanálisis de Cuijpers et al. (2026)?|41,4 %|70 %|25 %|Fue el 41,4 %. El 70 % con algún riesgo de sesgo corresponde a Cuijpers et al. (2023).",
      "¿Cómo se controla el sesgo del control débil?|Con tratamiento habitual u otra terapia|Con evaluadores que desconocen la condición|Con el registro previo del ensayo|La lista de espera es fácil de superar. Se compara con tratamiento habitual, placebo psicológico u otra terapia."
    ],
    inc: [
      "Sobre los sesgos en los ensayos|La evaluación no ciega tiende a reducir el efecto|La lista de espera es un comparador fácil de superar|Los estudios pequeños dan efectos inestables|El evaluador que sabe qué recibió cada paciente puede puntuar más favorablemente, lo que infla el efecto."
    ],
    seq: [],
    cls: [
      "Elemento del ensayo|Infla el efecto: lista de espera; evaluación no ciega; muestras pequeñas|Lo controla: registro previo; evaluadores ciegos; análisis por intención de tratar"
    ] },
  { t: "Eficacia, efectividad y efecto terapeuta",
    tip: "La eficacia pregunta si un tratamiento funciona en condiciones ideales, con ensayos aleatorizados y alta validez interna. La efectividad pregunta si funciona en la práctica habitual, con validez externa, y suele dar efectos menores, a menudo en torno a la mitad. El efecto terapeuta es la parte de la variabilidad de los resultados que depende de quién aplica la terapia: un pequeño porcentaje, en torno al 5 % según algunas estimaciones.",
    v: [
      "Eficacia=Efecto en condiciones controladas, propias de un ensayo aleatorizado",
      "Efectividad=Efecto en la práctica clínica habitual, con pacientes y servicios reales",
      "Validez interna=Permite atribuir el efecto al tratamiento",
      "Validez externa=Permite generalizar los resultados a la práctica",
      "Ensayo pragmático=Prueba un tratamiento en servicios reales con pocos criterios de exclusión",
      "Efecto terapeuta=Variabilidad de los resultados que se debe a quién aplica el tratamiento",
      "Baldwin e Imel (2013)=Estimaron en torno a un 5 % la varianza debida al profesional",
      "Pacientes agrupados=Anidados por terapeuta, algo que, si se ignora, da conclusiones optimistas"
    ],
    g: [
      "Los efectos en la práctica real suelen ser, de forma aproximada, ___ de los de los ensayos.|la mitad|el doble|el triple",
      "El efecto terapeuta es ___ en los ensayos, donde los terapeutas están seleccionados y supervisados.|algo menor|algo mayor|idéntico",
      "Según Baldwin e Imel (2013), el efecto terapeuta ronda el ___ de la varianza de los resultados.|5 %|25 %|50 %",
      "La práctica basada en la evidencia fue definida por la ___ en 2006.|APA|OMS|NICE",
      "En un ensayo de eficacia, los pacientes se seleccionan con criterios de ___ estrictos.|exclusión|derivación|gravedad"
    ],
    tf: [
      "Un ensayo de eficacia destaca por su validez externa, y uno de efectividad, por su validez interna.|F|Es al revés: la eficacia prima la validez interna, y la efectividad, la externa.",
      "Ignorar que los pacientes están agrupados por terapeuta puede llevar a conclusiones demasiado optimistas.|V",
      "El efecto terapeuta demuestra que las técnicas específicas no importan.|F|No contradice la importancia de las técnicas: muestra que también importa cómo y quién aplica el tratamiento.",
      "Parte de la correlación entre alianza y resultado podría deberse a que algunos terapeutas son mejores en ambas cosas.|V"
    ],
    q: [
      "En un servicio con cuatro psicólogas que aplican el mismo programa, una tiene sistemáticamente más pacientes que no mejoran. ¿Qué es lo más adecuado?|Revisar sus casos en supervisión|Concluir que es mala profesional|Sustituir el programa por otro|Refleja el efecto terapeuta. No significa que sea mala profesional, pero merece la pena revisar sus casos en supervisión.",
      "Un protocolo probado en adultos jóvenes sin comorbilidad se va a aplicar a una persona mayor con dolor crónico. ¿Qué procede según la práctica basada en la evidencia?|Adaptarlo con pericia clínica|Aplicarlo sin cambios|Descartarlo por falta de evidencia|La evidencia de eficacia es el punto de partida, no una receta: se integra con la pericia y las características del paciente.",
      "¿Qué diseño responde a si un tratamiento funciona en la práctica habitual?|Ensayo pragmático o naturalista|Ensayo controlado aleatorizado|Análisis de componentes|La efectividad se estudia con ensayos pragmáticos o estudios naturalistas. El ensayo aleatorizado típico mide la eficacia.",
      "¿Qué terapeutas participan típicamente en un ensayo de eficacia?|Entrenados en el manual y supervisados|Profesionales con formación diversa|Del servicio, sin supervisión específica|En los ensayos de eficacia los terapeutas están entrenados y supervisados. En la práctica habitual, la formación es diversa."
    ],
    inc: [
      "Sobre la efectividad|Se estudia con criterios de exclusión estrictos|Incluye pacientes con comorbilidad y problemas sociales|Permite generalizar los resultados a la práctica|Los criterios de exclusión estrictos son propios de los ensayos de eficacia, no de los estudios de efectividad."
    ],
    seq: [],
    cls: [
      "Tipo de estudio|Eficacia: ensayo controlado aleatorizado; criterios de exclusión estrictos; validez interna|Efectividad: ensayo pragmático; pacientes con comorbilidad; validez externa"
    ] },
  { t: "Cuidados escalonados y el ensayo PsicAP",
    tip: "Los cuidados escalonados ofrecen primero la intervención menos intensiva con probabilidades razonables de funcionar, monitorizan la respuesta y suben de escalón si no hay mejoría, o empiezan arriba si la gravedad o el riesgo lo exigen. En España, el ensayo PsicAP (Cano-Vindel et al., 2022) añadió al tratamiento habitual 7 sesiones grupales de TCC transdiagnóstica en atención primaria, con efectos moderados, mantenidos al año y coste-efectivos.",
    v: [
      "Cuidados escalonados=Primero la intervención eficaz menos intensiva, que se intensifica si no hay mejoría",
      "Cuidados estratificados=Asignan el escalón inicial según la gravedad y otros predictores",
      "NHS Talking Therapies=Nombre que recibe desde 2023 el programa inglés IAPT",
      "PsicAP=Ensayo español de TCC grupal transdiagnóstica en atención primaria",
      "Cano-Vindel et al. (2022)=Autores del ensayo con 1.061 adultos en 22 centros de salud",
      "TCC transdiagnóstica=Siete sesiones grupales de 90 minutos en el ensayo español",
      "Atención primaria=Puerta de entrada a la que llegan sobre todo los problemas emocionales comunes",
      "Escalón alto=Punto de inicio cuando la gravedad o el riesgo lo exigen"
    ],
    g: [
      "El ensayo PsicAP comparó el tratamiento habitual con ese tratamiento más ___ sesiones grupales.|7|12|16",
      "Cada sesión grupal de PsicAP duraba ___ minutos.|90|60|45",
      "Al terminar el tratamiento, el efecto de PsicAP en ansiedad fue d de ___.|−0,65|−0,58|−0,40",
      "A los 12 meses, el efecto de PsicAP en depresión fue d de ___.|−0,36|−0,44|−0,58",
      "El programa IAPT se rebautizó en ___ como NHS Talking Therapies.|2023|2016|2025"
    ],
    tf: [
      "Por su diseño, con pacientes y centros reales, PsicAP es un ensayo de efectividad.|V",
      "En los cuidados escalonados, todos los pacientes empiezan obligatoriamente por el escalón más bajo.|F|Se puede empezar directamente en un escalón alto si la gravedad o el riesgo lo exigen.",
      "Los efectos de PsicAP desaparecieron a los 12 meses.|F|Se mantuvieron algo atenuados: en ansiedad, por ejemplo, pasaron de −0,65 al terminar a −0,44 al año.",
      "Una crítica a los cuidados escalonados es que pueden retrasar el tratamiento adecuado a quien necesitaba más intensidad.|V"
    ],
    q: [
      "Nuria consulta a su médica de familia por nerviosismo, insomnio y tristeza. El PHQ-9 y el GAD-7 indican síntomas moderados sin riesgo de suicidio. ¿Qué paso sigue en un modelo escalonado?|Un grupo de TCC transdiagnóstica|Derivación directa a salud mental|Terapia individual de alta intensidad|Se empieza por la intervención menos intensiva. Si con la monitorización no mejora, se pasa a terapia individual o a salud mental.",
      "¿Qué propuesta intenta evitar que el escalón bajo retrase el tratamiento a quien necesita más intensidad?|Los cuidados estratificados|Los ensayos pragmáticos|Las listas de espera|Los cuidados estratificados asignan el escalón inicial según la gravedad y otros predictores.",
      "¿Dónde se realizó el ensayo PsicAP?|En 22 centros de atención primaria|En unidades de salud mental|En consultas privadas de psicología|Participaron 1.061 adultos en 22 centros de atención primaria, la puerta de entrada de los problemas emocionales comunes.",
      "¿Qué resultado de PsicAP tuvo el menor efecto al terminar el tratamiento?|La somatización|La depresión|La ansiedad|Los efectos al terminar fueron −0,65 en ansiedad, −0,58 en depresión y −0,40 en somatización."
    ],
    inc: [
      "Sobre los cuidados escalonados|Reservan los escalones bajos a los casos graves|Monitorizan la respuesta de forma sistemática|Suben de escalón si la persona no mejora|La mayoría se atiende en los escalones inferiores, y los recursos especializados se reservan para quien los necesita."
    ],
    seq: [
      "Pirámide de cuidados escalonados, de la base a la cúspide|Detección y seguimiento activo en atención primaria>Intervenciones de baja intensidad>Intervenciones de alta intensidad>Equipos especializados de salud mental"
    ],
    cls: [] }
] },
{ n: 8, t: "Tratamiento psicológico de la depresión", cap: 3, pir: "alta", mods: [
  { t: "Recordatorio clínico y evaluación de la depresión",
    tip: "El episodio depresivo mayor exige al menos dos semanas con cinco o más de nueve síntomas, uno de ellos ánimo deprimido o anhedonia. El DSM-5 eliminó la exclusión por duelo y creó el trastorno depresivo persistente. Como el acuerdo diagnóstico fue bajo (κ de 0,28), la evaluación combina entrevista, autoinformes y allegados. Los autoinformes criban y miden la gravedad, pero no diagnostican, y siempre se explora el riesgo de suicidio y la historia de manía.",
    v: [
      "Anhedonia=Pérdida de interés o de placer",
      "Exclusión por duelo=Criterio que el DSM-5 eliminó del diagnóstico de episodio depresivo",
      "Trastorno depresivo persistente=Reúne la distimia y la depresión mayor crónica (DSM-5)",
      "Duelo prolongado=Trastorno añadido por el DSM-5-TR en el capítulo de trauma y estrés",
      "Trastorno mixto depresivo y ansioso=Categoría que incluye la CIE-11",
      "BDI-II=Autoinforme de gravedad con cortes 0-13, 14-19, 20-28 y 29-63",
      "PHQ-9=Autoinforme con cortes en 5, 10, 15 y 20, positivo de cribado desde 10",
      "MDQ=Cuestionario de cribado de antecedentes de manía o hipomanía"
    ],
    g: [
      "El episodio depresivo mayor exige cinco o más síntomas de una lista de ___.|nueve|siete|doce",
      "Una puntuación de 22 en el BDI-II indica una depresión ___.|moderada|leve|grave",
      "La CIE-11 está en vigor desde el 1 de enero de ___.|2022|2019|2013",
      "El ___ es útil en pacientes con enfermedad física.|HADS|MDQ|BDI-II",
      "Para diagnosticar un trastorno depresivo mayor, nunca debe haber existido un episodio ___.|maníaco o hipomaníaco|psicótico o disociativo|ansioso o mixto"
    ],
    tf: [
      "Una puntuación de 15 en el PHQ-9 permite diagnosticar un trastorno depresivo mayor.|F|Los autoinformes criban y miden la gravedad, pero no diagnostican: una puntuación alta obliga a explorar.",
      "Eliminar la exclusión por duelo convierte la pena en enfermedad.|F|Obliga a valorar si, además del duelo, hay un episodio depresivo que merece tratamiento.",
      "La información de allegados ayuda a detectar episodios previos de euforia que el paciente no considera un problema.|V",
      "El último ítem del PHQ-9 sirve de alarma, pero no sustituye a la pregunta clínica directa por el suicidio.|V"
    ],
    q: [
      "Marta, de 38 años, obtiene 17 en el PHQ-9, ha dejado sus clases de baile y no presenta ideación suicida. ¿Qué permite concluir esa puntuación?|Que es positivo de cribado y debe explorarse|Que tiene ya un trastorno depresivo mayor confirmado|Que no requiere ninguna evaluación adicional|Supera el valor de 10, positivo de cribado, pero los autoinformes no diagnostican: orientan la exploración clínica.",
      "¿Qué error frecuente pretende evitar la pregunta por antecedentes de manía o hipomanía?|Tratar como unipolar una depresión bipolar|Confundir la depresión con un duelo normal|Pasar por alto una causa tiroidea|Tratar como unipolar una depresión bipolar es un error frecuente. El MDQ y la entrevista a familiares ayudan a evitarlo.",
      "¿Qué cambio introdujo el DSM-5-TR (2022)?|El trastorno de duelo prolongado|El trastorno depresivo persistente|El trastorno mixto depresivo y ansioso|El trastorno depresivo persistente es del DSM-5 (2013), y el mixto depresivo y ansioso, de la CIE-11.",
      "¿Cuál es el valor principal de los autoinformes durante el tratamiento de la depresión?|El seguimiento sesión a sesión|El diagnóstico diferencial del cuadro|La detección de la manía|Criban y miden la gravedad, pero su valor principal en tratamiento es seguir el cambio en cada sesión."
    ],
    inc: [
      "Sobre la evaluación inicial de la depresión|Un diagnóstico tras una charla libre es fiable|Conviene descartar causas médicas y consumo de sustancias|Hay que valorar curso, funcionamiento y evitación|Con un κ de 0,28 en los ensayos de campo, un diagnóstico apresurado tras una conversación libre es poco fiable."
    ],
    seq: [],
    cls: [
      "Cambio en las clasificaciones|DSM-5: fin de la exclusión por duelo; trastorno depresivo persistente|DSM-5-TR: trastorno de duelo prolongado; códigos de conducta suicida y autolesión|CIE-11: trastorno mixto depresivo y ansioso"
    ] },
  { t: "Terapia cognitiva y activación conductual",
    tip: "La terapia cognitiva de Beck et al. (1979) trabaja la tríada cognitiva, los esquemas y las distorsiones mediante empirismo colaborativo y experimentos conductuales. La activación conductual procede de Lewinsohn, que propuso la pérdida de refuerzo positivo, y del análisis de componentes de Jacobson et al. (1996), en el que la activación sola rindió como el paquete completo. En el ensayo COBRA (2016), aplicada por no especialistas, no fue inferior a la TCC y costó menos.",
    v: [
      "Tríada cognitiva=Visión negativa de uno mismo, del mundo y del futuro",
      "Esquemas=Creencias estables y latentes que se activan ante sucesos estresantes",
      "Distorsiones cognitivas=Errores sistemáticos como la abstracción selectiva o la sobregeneralización",
      "Experimento conductual=Comprobar en la vida real una predicción del paciente",
      "Lewinsohn=Atribuyó la depresión a la pérdida de refuerzo positivo contingente",
      "Análisis de componentes=Diseño que compara un tratamiento completo con sus partes",
      "Ensayo COBRA=Activación por no especialistas, no inferior a la TCC de expertos (2016)",
      "Martell y colaboradores=Desarrollaron la activación conductual como tratamiento independiente"
    ],
    g: [
      "En el ensayo COBRA, la diferencia entre tratamientos fue de solo ___ puntos en el PHQ-9.|0,1|1,3|1,5",
      "El manual de terapia cognitiva de la depresión de Beck et al. se publicó en ___.|1979|1996|1989",
      "El estudio de ___ et al. (2006) reforzó la activación conductual en depresiones más graves.|Dimidjian|Jacobson|Richards",
      "En la activación conductual, las actividades se programan según los ___ de la persona, no solo por ser agradables.|valores|esquemas|síntomas",
      "Las sesiones de terapia cognitiva tratan primero la actividad y el ánimo, después los pensamientos automáticos y al final las ___.|creencias nucleares|distorsiones|tareas para casa"
    ],
    tf: [
      "La activación conductual como modelo propio procede de Beck, que la incluyó en su manual de 1979.|F|Beck incluyó la programación de actividades, pero el modelo propio procede de Lewinsohn y Jacobson.",
      "En el análisis de componentes de Jacobson et al. (1996), el paquete completo superó claramente a la activación sola.|F|La activación sola obtuvo resultados comparables al paquete completo, lo que cuestionó la reestructuración.",
      "La activación conductual trata la rumiación como una conducta, con sus desencadenantes y sus alternativas.|V",
      "La activación conductual requiere menos formación y es más fácil de diseminar que la terapia cognitiva.|V"
    ],
    q: [
      "Marta cree que «nadie notaría que falto al baile», y su terapeuta le propone escribir a una compañera para ver qué ocurre. ¿Qué técnica es?|Un experimento conductual|Una programación de actividades|Un análisis de situaciones|Permite comprobar en la vida real una predicción, dentro del empirismo colaborativo de Beck.",
      "¿Qué cuestionó el análisis de componentes de Jacobson et al. (1996)?|Que la reestructuración fuera imprescindible|Que la activación fuera eficaz en la depresión grave|Que la terapia cognitiva superara al placebo|La activación sola rindió como el paquete completo, lo que puso en duda la necesidad de reestructurar las creencias.",
      "¿Qué mantiene la depresión según Lewinsohn?|La pérdida de refuerzo positivo contingente|La activación de esquemas latentes|La orientación negativa ante los problemas|La persona hace menos cosas gratificantes, recibe menos refuerzo, se siente peor y vuelve a reducir su actividad.",
      "¿Qué ventaja práctica mostró el ensayo COBRA para los sistemas públicos?|Menor coste con no especialistas|Mayor eficacia que la TCC experta|Menos abandonos que la medicación|La activación aplicada por profesionales sin formación especializada no fue inferior a la TCC experta y costó menos."
    ],
    inc: [
      "Sobre la terapia cognitiva de Beck|Evita poner a prueba los pensamientos del paciente|Las sesiones son estructuradas, con agenda y tareas|Incluye la abstracción selectiva entre las distorsiones|Se basa en el empirismo colaborativo: los pensamientos se tratan como hipótesis que se ponen a prueba."
    ],
    seq: [],
    cls: [
      "Tratamiento de la depresión|Terapia cognitiva: Beck et al. (1979); tríada cognitiva; reestructuración y experimentos|Activación conductual: Lewinsohn; Jacobson et al. (1996); programación guiada por valores"
    ] },
  { t: "Terapia interpersonal, solución de problemas y CBASP",
    tip: "La terapia interpersonal (TIP) de Klerman y Weissman relaciona el inicio de los síntomas con un problema interpersonal actual y trabaja una de cuatro áreas: duelo, disputas, transiciones de rol o déficits interpersonales. La solución de problemas de D'Zurilla y Nezu entrena una orientación constructiva y una secuencia de pasos. El CBASP de McCullough, diseñado para la depresión crónica, usa el análisis de situaciones. En depresión las psicoterapias rinden parecido, y la elección se basa en la formulación.",
    v: [
      "Terapia interpersonal=Terapia de Klerman y Weissman centrada en un problema relacional actual",
      "Duelo=Área de la TIP para la muerte de un ser querido con elaboración complicada",
      "Disputas interpersonales=Área de la TIP para un conflicto prolongado con la pareja, un hijo o un jefe",
      "Transición de rol=Área de la TIP centrada en un cambio vital, como la jubilación",
      "Déficits interpersonales=Área de la TIP para el aislamiento y las pocas relaciones satisfactorias",
      "Orientación negativa=Ver los problemas cotidianos como amenazas insuperables",
      "CBASP=Psicoterapia de McCullough diseñada para la depresión crónica",
      "Análisis de situaciones=Compara el resultado real de un episodio interpersonal con el deseado"
    ],
    g: [
      "La terapia de solución de problemas fue desarrollada por D'Zurilla y ___.|Nezu|Weissman|McCullough",
      "En la TIP, el objetivo en las disputas interpersonales es aclarar expectativas y ___.|negociar|elaborar la pérdida|reducir el aislamiento",
      "Según el CBASP, la persona con depresión crónica vive los problemas como algo que le ___, no como algo en lo que participa.|ocurre|preocupa|motiva",
      "La TIP es breve, estructurada y centrada en el ___.|presente|pasado|futuro",
      "En el CBASP, el terapeuta usa su propia ___ en la sesión para mostrar al paciente el efecto que tiene en los demás.|reacción|historia|teoría"
    ],
    tf: [
      "La TIP busca interpretar los conflictos infantiles que explican la depresión actual.|F|No interpreta conflictos infantiles: relaciona los síntomas con un problema interpersonal actual.",
      "La solución de problemas se adapta bien a atención primaria y a personas mayores o con enfermedad física.|V",
      "El CBASP se diseñó para prevenir recaídas en personas en remisión.|F|Se diseñó para la depresión crónica. La prevención de recaídas en remisión es el campo de la MBCT.",
      "En depresión, el veredicto del Dodo se acerca bastante a la realidad.|V"
    ],
    q: [
      "Julián, de 64 años, empieza a deprimirse a los pocos meses de jubilarse. ¿Qué área de la TIP se trabajaría?|Transición de rol|Déficits interpersonales|Duelo|Ha perdido estructura, reconocimiento y compañeros: se trabaja aceptar la pérdida del rol antiguo y dominar el nuevo.",
      "Una paciente con depresión vive desbordada por deudas, trámites y problemas prácticos que ve como amenazas insuperables. ¿Qué terapia encaja mejor?|Solución de problemas|Terapia interpersonal|CBASP|La solución de problemas encaja cuando la persona está desbordada por dificultades prácticas y tiene una orientación negativa.",
      "¿Cuál es el primer paso de la terapia de solución de problemas?|Definir el problema de forma concreta|Generar alternativas sin juzgarlas|Valorar las alternativas y decidir|La secuencia es definir el problema, generar alternativas, valorarlas y decidir y, por último, aplicar la decisión y comprobarla.",
      "¿Qué terapia se apoya en el análisis de situaciones?|El CBASP de McCullough|La TIP de Klerman y Weissman|La activación de Martell|El análisis de situaciones es la técnica central del CBASP, diseñado para la depresión crónica."
    ],
    inc: [
      "Sobre la elección de la terapia en depresión|La TCC es superior en los estudios de bajo riesgo|La TIP encaja cuando el problema central es relacional|El CBASP se indica en la depresión crónica|En los estudios de bajo riesgo de sesgo, la TCC no mostró superioridad clara sobre otras psicoterapias (Cuijpers et al., 2023)."
    ],
    seq: [
      "Pasos de la terapia de solución de problemas|Definir el problema de forma concreta>Generar alternativas sin juzgarlas>Valorar las alternativas y decidir>Ponerla en práctica y comprobar el resultado"
    ],
    cls: [
      "Terapia|TIP: Klerman y Weissman; cuatro áreas interpersonales|Solución de problemas: D'Zurilla y Nezu; orientación negativa|CBASP: McCullough; depresión crónica; análisis de situaciones"
    ] },
  { t: "Psicoterapia, fármacos, ejercicio y prevención de recaídas",
    tip: "A corto plazo, psicoterapia y antidepresivos tienen eficacia similar, la combinación es superior y, al retirar el tratamiento, la psicoterapia mantiene mejor sus efectos. El ejercicio muestra efectos moderados, pero con confianza baja o muy baja (Noetel et al., 2024). Para prevenir recaídas y recurrencias se mantienen o espacian las sesiones, se tratan los síntomas residuales y se aplica la MBCT, pensada para personas en remisión con varios episodios previos.",
    v: [
      "Cipriani et al. (2018)=Metaanálisis en red: 21 antidepresivos superiores al placebo, con efectos modestos",
      "Tratamiento combinado=Psicoterapia más fármacos, superior a cada uno por separado",
      "Noetel et al. (2024)=Metaanálisis en red de 218 ensayos sobre ejercicio y depresión",
      "Síntomas residuales=Restos sintomáticos tras la respuesta que predicen la vuelta del episodio",
      "MBCT=Terapia cognitiva basada en mindfulness para personas en remisión",
      "MBSR=Reducción del estrés basada en mindfulness, no diseñada para la depresión",
      "Kuyken et al. (2016)=Metaanálisis de datos individuales de 9 ensayos sobre la MBCT",
      "Guía de Práctica Clínica=Documento del SNS de 2014 sobre el manejo de la depresión en el adulto"
    ],
    g: [
      "Según Kuyken et al. (2016), la MBCT reduce el riesgo de recaída con un HR de ___.|0,69|0,79|1,14",
      "En el metaanálisis de Noetel et al. (2024), caminar o correr obtuvo un efecto g de ___.|−0,62|−0,55|−0,49",
      "Frente a otros tratamientos activos, la ventaja de la MBCT es ___.|menor|mayor|nula",
      "La MBCT no busca cambiar el contenido de los pensamientos, sino la ___ con ellos.|relación|lucha|identificación",
      "En depresiones graves o resistentes se emplean la terapia electroconvulsiva o la ___.|esketamina|clozapina|naltrexona"
    ],
    tf: [
      "Al retirar el tratamiento, los efectos de los antidepresivos se mantienen mejor que los de la psicoterapia.|F|Es al revés: al retirar el tratamiento, los efectos de la psicoterapia se mantienen mejor.",
      "La MBCT es una versión del MBSR para el estrés laboral.|F|Toma prácticas del MBSR, pero combina atención plena y terapia cognitiva para prevenir recaídas en personas en remisión.",
      "En el metaanálisis de Kuyken et al. (2016), la MBCT redujo el riesgo de recaída en las 60 semanas siguientes.|V",
      "En el metaanálisis de Noetel et al. (2024), la confianza en la evidencia sobre el ejercicio fue baja o muy baja.|V"
    ],
    q: [
      "Carmen ha tenido tres episodios depresivos y lleva cuatro meses en remisión. ¿Qué programa específico es el más estudiado para prevenir que vuelva?|La MBCT|El MBSR|El CBASP|La MBCT está pensada para personas en remisión con varios episodios previos. El MBSR no se diseñó para la depresión.",
      "¿Qué indica que la ventaja de la MBCT frente a otros tratamientos activos sea menor (HR de 0,79)?|Que parte del beneficio es común a otras intervenciones|Que la MBCT solo funciona durante el episodio agudo|Que el MBSR obtiene mejores resultados que la MBCT|Indica que parte del beneficio se debe a recibir cualquier intervención estructurada.",
      "A una paciente con anhedonia intensa le recomiendan empezar a correr. ¿Qué es lo más adecuado?|Integrar el ejercicio en una activación gradual|Sustituir la psicoterapia por ejercicio intenso|Descartar el ejercicio por falta de evidencia|Difícilmente empezará a correr por recomendación: el ejercicio funciona mejor dentro de un plan de activación gradual.",
      "¿Qué tres ideas resumen la comparación entre psicoterapia y fármacos?|Eficacia similar, combinación superior y psicoterapia más duradera|Fármacos superiores, combinación igual y efectos similares al retirar|Psicoterapia superior, combinación inferior y fármacos más duraderos|Son las tres ideas de los trabajos de Cuijpers y colaboradores entre 2020 y 2023."
    ],
    inc: [
      "Sobre la prevención de recaídas|Conviene interrumpir las sesiones en cuanto hay remisión|Los síntomas residuales predicen la vuelta del episodio|La MBCT reduce el riesgo de recaída en remisión|Conviene mantener o espaciar las sesiones tras la remisión, en lugar de interrumpirlas de golpe."
    ],
    seq: [],
    cls: [
      "Programa de mindfulness|MBCT: personas en remisión; varios episodios previos; prevención de recaídas|MBSR: reducción del estrés; no diseñado para la depresión"
    ] }
] }
);

// SAIMAP Psicología · Clínica · Unidades 09–12
window.COURSE.units.push(
{ n: 9, t: "Trastorno bipolar y riesgo de suicidio en consulta", cap: 3, pir: "alta", mods: [
  { t: "El trastorno bipolar en la práctica clínica",
    tip: "El trastorno bipolar I exige al menos un episodio maníaco, y el II, uno hipomaníaco y uno depresivo mayor. El problema clínico más común es la depresión bipolar tomada por unipolar, porque la hipomanía se recuerda como una época «buena», y tratarla solo con antidepresivos puede favorecer un viraje. El tratamiento es ante todo farmacológico, y la psicoterapia, adyuvante: adherencia, sueño regular, pródromos, sustancias y riesgo de suicidio.",
    v: [
      "Eutimia=Periodo entre episodios con síntomas atenuados o ausentes",
      "Viraje=Paso de la fase depresiva a la maníaca o hipomaníaca, a veces por antidepresivos",
      "Trastorno bipolar I=Requiere al menos un episodio maníaco, con o sin depresiones",
      "Trastorno bipolar II=Requiere al menos un episodio hipomaníaco y uno depresivo mayor",
      "Características mixtas=Especificador del DSM-5 que sustituye al antiguo episodio mixto",
      "MDQ=Cuestionario autoaplicado de cribado de episodios de elevación del ánimo",
      "YMRS=Escala heteroaplicada que mide la gravedad de los síntomas maníacos",
      "Gráfico vital=Línea temporal de episodios, acontecimientos vitales y cambios de medicación"
    ],
    g: [
      "La manía dura al menos ___, o cualquier tiempo si exige hospitalización.|una semana|cuatro días|dos semanas",
      "En el DSM-5, el criterio A de la manía exige, además del ánimo elevado o irritable, un aumento de la ___ o la energía.|actividad|autoestima|impulsividad",
      "En el trastorno bipolar, el consumo de sustancias es muy frecuente y se asocia a un ___ curso.|peor|mejor|similar",
      "La privación de ___ puede desencadenar o agravar un episodio maníaco.|sueño|alimento|contacto social",
      "La base del tratamiento del trastorno bipolar es ___.|farmacológica|psicoterapéutica|psicoeducativa"
    ],
    tf: [
      "En el trastorno bipolar II, los episodios depresivos son necesarios para el diagnóstico.|V",
      "El problema diagnóstico más común en el trastorno bipolar es que la manía pase inadvertida.|F|Lo más común es tomar la depresión bipolar por unipolar. La manía difícilmente pasa inadvertida, la hipomanía sí.",
      "Una puntuación positiva en el MDQ basta para diagnosticar un trastorno bipolar.|F|El MDQ es un cribado autoaplicado: obliga a explorar posibles episodios de elevación, pero no diagnostica.",
      "En el trastorno bipolar, el riesgo de suicidio es mayor sobre todo en las fases depresivas y mixtas.|V"
    ],
    q: [
      "Un estudiante de 22 años consulta por depresión. Su madre cuenta que un verano durmió cuatro horas durante dos semanas y gastó sus ahorros en un proyecto, algo que él recuerda como «el mejor verano». ¿Qué conviene hacer?|Explorar a fondo un posible trastorno bipolar|Iniciar un tratamiento solo con antidepresivos|Aplicar la YMRS para confirmar el diagnóstico|El dato de elevación, aportado por la familia, cambia el diagnóstico y el plan. La YMRS mide gravedad, no diagnostica.",
      "¿Qué diferencia al MDQ de la YMRS?|El MDQ criba y lo responde el paciente|El MDQ mide gravedad y lo aplica el clínico|El MDQ diagnostica y lo aplica un allegado|El MDQ es un cribado autoaplicado. La YMRS es heteroaplicada y mide la gravedad de la manía en alguien ya diagnosticado.",
      "¿Por qué la psicoterapia se considera adyuvante en el trastorno bipolar?|Complementa la medicación, no la sustituye|Sustituye a la medicación durante la eutimia|Solo se aplica durante las fases maníacas|Mejora la adherencia, reduce recaídas y ayuda a recuperar el funcionamiento, sobre la base del tratamiento farmacológico.",
      "El gráfico vital de una paciente muestra episodios maníacos tras épocas de exámenes con poco sueño. ¿Qué objetivo psicológico se refuerza?|La regularidad del sueño y las rutinas|La exposición a la incertidumbre|La revisión de las creencias de autoestima|La privación de sueño puede desencadenar episodios maníacos, y el gráfico vital permite ver ese patrón."
    ],
    inc: [
      "Sobre el trastorno bipolar en el DSM-5|Mantiene el episodio mixto como categoría propia|La manía exige más actividad o energía|La hipomanía no produce un deterioro grave|El DSM-5 sustituyó el episodio mixto por el especificador «con características mixtas»."
    ],
    seq: [],
    cls: [
      "Trastorno bipolar|Tipo I: al menos un episodio maníaco; depresiones no necesarias; posible hospitalización|Tipo II: episodio hipomaníaco; episodio depresivo mayor necesario; sin deterioro grave"
    ] },
  { t: "Psicoeducación y terapias adyuvantes",
    tip: "La psicoeducación es un programa estructurado, normalmente grupal, no un folleto. Colom et al. (2003) la compararon en 120 pacientes eutímicos con reuniones sin estructura: la recurrencia a dos años fue del 67 % frente al 92 %, y el beneficio se mantuvo a cinco años. En STEP-BD (Miklowitz et al., 2007), tres terapias intensivas (FFT, IPSRT y TCC) superaron al cuidado colaborativo breve en la depresión bipolar y rindieron de forma parecida entre sí.",
    v: [
      "Psicoeducación=Programa estructurado, normalmente grupal, para entender y manejar el trastorno",
      "Colom et al. (2003)=Ensayo del grupo de Barcelona con 120 pacientes eutímicos y 21 sesiones grupales",
      "STEP-BD=Programa estadounidense con 293 pacientes en fase depresiva que recibían medicación",
      "Cuidado colaborativo breve=Intervención psicoeducativa mínima usada como comparación en STEP-BD",
      "FFT=Terapia de Miklowitz centrada en la comunicación y la solución de problemas en el hogar",
      "IPSRT=Terapia de Frank que une la terapia interpersonal y la regularidad de los ritmos",
      "Litio=Estabilizador de referencia al que se atribuye un efecto protector frente al suicidio",
      "Emoción expresada=Concepto del clima familiar con el que enlaza la FFT, estudiado en la psicosis"
    ],
    g: [
      "En Colom et al. (2003), la recurrencia a dos años fue del 67 % con psicoeducación frente al ___ con el grupo no estructurado.|92 %|78 %|51 %",
      "Colom et al. asignaron a los pacientes a ___ sesiones de psicoeducación grupal.|21|12|16",
      "A cinco años, los pacientes con psicoeducación tuvieron de media ___ recurrencias frente a 8,37.|3,86|5,12|1,54",
      "En STEP-BD, la recuperación al año fue del 64,4 % con psicoterapia intensiva frente al ___ con cuidado colaborativo breve.|51,5 %|35,6 %|67 %",
      "La IPSRT combina la terapia interpersonal con un registro diario de ___.|horarios|pensamientos|síntomas"
    ],
    tf: [
      "En Colom et al. (2003), el grupo control era una lista de espera sin atención.|F|Era un grupo de reuniones sin estructura, con atención y contacto social, lo que hace exigente la comparación.",
      "En STEP-BD, las tres psicoterapias intensivas rindieron de forma parecida entre sí.|V",
      "La terapia interpersonal y de ritmos sociales fue desarrollada por Miklowitz.|F|La IPSRT es de Frank. Miklowitz es el autor de la terapia centrada en la familia (FFT).",
      "Los pacientes del estudio de Colom et al. (2003) mantenían su tratamiento farmacológico habitual.|V"
    ],
    q: [
      "Un paciente con trastorno bipolar trabaja a turnos y acaba de volver de un viaje transoceánico. ¿Qué terapia se centra en el riesgo que suponen estos cambios?|La IPSRT de Frank|La FFT de Miklowitz|La TCC con pródromos|La IPSRT parte de que los cambios bruscos de rutina desajustan los ritmos biológicos y pueden precipitar episodios.",
      "¿Qué mostró el seguimiento a cinco años de Colom et al. (2009)?|Que el beneficio de la psicoeducación se mantenía|Que el beneficio desaparecía a partir de dos años|Que ambos grupos acababan por igualarse|Hubo 3,86 recurrencias de media frente a 8,37, y 154 días de enfermedad aguda frente a 586.",
      "¿Qué se debate a partir de los resultados de STEP-BD?|Si las terapias comparten un núcleo común|Si la psicoterapia puede sustituir al litio|Si la psicoeducación aumenta las recurrencias|Como FFT, IPSRT y TCC rindieron parecido, se discute si comparten psicoeducación, regularidad y apoyo.",
      "Una paciente eutímica quiere dejar el litio porque echa de menos la energía de la hipomanía. ¿Qué favorece más la adherencia?|Explorar sus razones y decidir con el psiquiatra|Insistir en que el fármaco es imprescindible|Sustituir el litio por psicoeducación grupal|La adherencia mejora al entender para qué sirve el fármaco, explorar las razones para dejarlo y compartir decisiones."
    ],
    inc: [
      "Sobre STEP-BD|Comparó las terapias con una lista de espera|Estudió a pacientes en fase depresiva|Incluyó la FFT, la IPSRT y la TCC|La comparación fue un cuidado colaborativo breve, una intervención psicoeducativa mínima, no una lista de espera."
    ],
    seq: [],
    cls: [
      "Terapia adyuvante|FFT: Miklowitz; psicoeducación familiar; comunicación en el hogar|IPSRT: Frank; ritmos sociales; registro diario de horarios"
    ] },
  { t: "Evaluar el riesgo de suicidio",
    tip: "Hay que preguntar directamente por el suicidio: hacerlo no induce la idea ni aumenta el riesgo, y los eufemismos dificultan una respuesta sincera. La gravedad va de los deseos pasivos de muerte a la conducta, y la C-SSRS recorre ese continuo. Ninguna escala predice quién se suicidará, porque con sucesos raros el valor predictivo positivo es bajo, así que el clínico elabora una formulación individual del riesgo.",
    v: [
      "Deseos de muerte=Nivel menos grave y pasivo, como «ojalá no despertara»",
      "Intención=Grado en que la persona piensa llevar a cabo la idea suicida",
      "Plan=Cuándo, dónde y cómo, y si se han hecho preparativos",
      "C-SSRS=Escala Columbia que recorre de forma estructurada el continuo de gravedad",
      "Valor predictivo positivo=Proporción de casos señalados que presentan el suceso, baja si es raro",
      "Señal de alarma=Cambio reciente que indica un peligro suicida próximo",
      "Factores de protección=Razones y recursos para vivir, como hijos, vínculos o proyectos",
      "Formulación del riesgo=Descripción individual de factores, señales, protección y contexto"
    ],
    g: [
      "La primera regla es preguntar con claridad, por ejemplo: «¿Ha pensado en ___?».|quitarse la vida|hacer alguna tontería|irse lejos de aquí",
      "Despedirse, regalar objetos o buscar medios son ___.|señales de alarma|factores de riesgo|factores de protección",
      "Los intentos previos y los antecedentes familiares son factores de riesgo, rasgos ___ o históricos.|estables|recientes|protectores",
      "Las escalas de riesgo sirven para estructurar la exploración y ___, no para decidir quién recibe atención.|registrar|predecir|diagnosticar",
      "El DSM-5-TR permite codificar la conducta suicida y la autolesión no suicida, aunque no sean ___.|diagnósticos|síntomas|urgencias"
    ],
    tf: [
      "Preguntar directamente por el suicidio puede inducir la idea en personas vulnerables.|F|Preguntar no induce ideación ni aumenta el riesgo, y muchas personas sienten alivio al poder hablar de ello.",
      "Con una escala bastante precisa puede predecirse qué paciente concreto se suicidará.|F|El suicidio es poco frecuente: incluso con una prueba precisa, el valor predictivo positivo es bajo.",
      "La mayoría de las personas clasificadas como de alto riesgo no llegará a suicidarse.|V",
      "Cuando hay riesgo grave, el clínico no debe prometer confidencialidad absoluta.|V"
    ],
    q: [
      "Al final de una sesión, una paciente con depresión comenta que «a veces sería más fácil no estar». ¿Qué debe hacer el terapeuta?|Preguntar ya si ha pensado en quitarse la vida|Anotarlo y retomarlo en la próxima sesión|Evitar el tema para no inducir la idea|No se deja para la semana siguiente: se pregunta directamente por ideación, intención, plan y qué la frena.",
      "¿Cuál de estos datos indica un nivel más grave en el continuo?|Haber hecho preparativos|Tener ideación activa|Desear no despertar|Los preparativos forman parte del plan, por encima de la ideación activa y de los deseos pasivos de muerte.",
      "¿Por qué las escalas de riesgo no predicen el suicidio individual?|Porque el suicidio es un suceso poco frecuente|Porque no tienen fiabilidad entre evaluadores|Porque los pacientes ocultan siempre su intención|Con sucesos raros, incluso una prueba bastante precisa tiene un valor predictivo positivo bajo.",
      "En la formulación del riesgo, ¿dónde se sitúa que un paciente haya regalado esta semana sus objetos más queridos?|Señales de alarma|Factores de riesgo|Contexto|Es un cambio reciente que indica peligro próximo. Los factores de riesgo son rasgos estables o históricos."
    ],
    inc: [
      "Sobre la evaluación del riesgo de suicidio|Una puntuación baja en la escala excluye el riesgo|Los eufemismos dificultan una respuesta sincera|La evaluación es también una intervención|Algunas personas clasificadas de «bajo riesgo» sí se suicidan: las escalas estructuran y registran, no deciden."
    ],
    seq: [
      "Continuo de gravedad suicida|Deseos de muerte>Ideación suicida activa>Intención>Plan>Conducta"
    ],
    cls: [
      "Elemento de la formulación del riesgo|Factores de riesgo: intentos previos; trastorno mental; antecedentes familiares|Señales de alarma: despedidas; regalar objetos; búsqueda de medios|Factores de protección: hijos; creencias; proyectos"
    ] },
  { t: "Plan de seguridad e intervención en crisis",
    tip: "El plan de seguridad de Stanley y Brown se redacta junto con el paciente, con sus palabras, y organiza seis pasos que se usan en orden si el anterior no basta. Termina con hacer el entorno seguro, porque restringir el acceso a los medios es de las medidas con más apoyo. No es un contrato de no suicidio. En una crisis, el objetivo es que la persona esté segura hoy, y tras un alta o un intento conviene un contacto de seguimiento próximo.",
    v: [
      "Plan de seguridad=Pasos escritos con el paciente para actuar en una crisis suicida",
      "Stanley y Brown=Autores del modelo de plan de seguridad más difundido",
      "Estrategias internas=Lo que la persona puede hacer sola para distraerse o calmarse",
      "Restricción de medios=Limitar el acceso a aquello con lo que la persona podría hacerse daño",
      "024=Línea gratuita y confidencial de atención a la conducta suicida, 24 horas",
      "112=Teléfono de emergencias cuando hay un peligro inmediato",
      "Contrato de no suicidio=Promesa del paciente, algo que el plan de seguridad no es",
      "Contacto de seguimiento=Llamada o cita en pocos días tras un alta o un intento"
    ],
    g: [
      "El plan de seguridad de Stanley y Brown tiene ___ pasos.|seis|cinco|cuatro",
      "Ir a casa de una vecina sin hablar de la crisis corresponde al paso de personas y lugares que ___.|distraen|ayudan|protegen",
      "Pedir a un familiar que custodie la medicación es un ejemplo de ___ del acceso a los medios.|restricción|supervisión|evaluación",
      "Las crisis suicidas suelen ser intensas pero ___ en el tiempo.|limitadas|crecientes|estables",
      "En una crisis, el objetivo no es resolver los problemas de fondo, sino que la persona esté segura ___.|hoy|siempre|mañana"
    ],
    tf: [
      "El plan de seguridad equivale a un contrato de no suicidio firmado por el paciente.|F|No se basa en una promesa del paciente, sino en estrategias y recursos concretos.",
      "El plan se escribe con las palabras del paciente y se guarda en un lugar accesible, como el móvil.|V",
      "El periodo que sigue a un alta hospitalaria o a un intento es especialmente delicado.|V",
      "El primer paso del plan de seguridad es contactar con profesionales y servicios de emergencia.|F|El primero es identificar las señales de alarma. Los profesionales y servicios son el quinto paso."
    ],
    q: [
      "Un paciente en plena crisis refiere un plan concreto, tiene acceso a medios y no puede comprometerse con ningún plan de seguridad. ¿Qué procede?|Derivar a urgencias|Adelantar la próxima cita|Firmar un contrato de no suicidio|La derivación a urgencias se reserva para el riesgo inminente o cuando la persona no puede comprometerse con un plan.",
      "¿Por qué la restricción de medios previene el suicidio?|Pone distancia entre el impulso y el medio|Elimina de forma definitiva la ideación|Sustituye al tratamiento del trastorno de base|Las crisis son intensas pero limitadas: poner distancia entre impulso y medio da tiempo a que pasen.",
      "Una paciente anota que, si pasa la noche sin dormir y piensa que es una carga, saldrá a caminar con su lista de música. ¿Qué dos pasos del plan ha escrito?|Señales de alarma y estrategias internas|Estrategias internas y entorno seguro|Señales de alarma y personas que distraen|La noche sin dormir y el pensamiento anuncian la crisis, y caminar o escuchar música lo hace ella sola.",
      "¿Qué recurso de ayuda en España se usa cuando hay un peligro inmediato?|El 112|El 024|El centro de salud|El 112 es el teléfono de emergencias. El 024 es la línea de atención a la conducta suicida, disponible las 24 horas."
    ],
    inc: [
      "Sobre la intervención en crisis|Conviene proponer soluciones antes de validar|Se evalúa el consumo de alcohol en ese momento|Se implica a un allegado con permiso del paciente|Primero se escucha y se valida el sufrimiento, y después se proponen soluciones."
    ],
    seq: [
      "Plan de seguridad de Stanley y Brown|Señales de alarma>Estrategias internas>Personas y lugares que distraen>Familiares o amigos a quienes pedir ayuda>Profesionales y servicios>Hacer el entorno seguro"
    ],
    cls: [] }
] },
{ n: 10, t: "Vulnerabilidad, resiliencia y prevención en el ánimo", cap: 3, pir: "media", mods: [
  { t: "Estrés, adversidad y estilos cognitivos",
    tip: "Los factores de riesgo sirven en consulta para formular por qué alguien se ha deprimido y decidir dónde intervenir. Conviene separar las vulnerabilidades biológicas, psicológicas y sociales de los desencadenantes, que explican el momento de inicio. La heredabilidad es poligénica e interactúa con el estrés. Los esquemas negativos de Beck (diátesis-estrés) y la rumiación de Nolen-Hoeksema son modificables, y la mayoría de los datos son correlacionales.",
    v: [
      "Vulnerabilidad=Factor biológico, psicológico o social que predispone al trastorno",
      "Desencadenante=Suceso que explica el momento de inicio del episodio",
      "Diátesis-estrés=Una vulnerabilidad latente se activa ante un suceso estresante",
      "Rumiación=Respuesta repetitiva y pasiva al ánimo bajo, centrada en causas y consecuencias",
      "Nolen-Hoeksema=Autora de la teoría de los estilos de respuesta ante el ánimo bajo",
      "Distracción activa=Respuesta al ánimo bajo que, frente a la rumiación, lo acorta",
      "Neuroticismo=Tendencia estable a experimentar emociones negativas ante el estrés",
      "Herencia poligénica=Muchas variantes de efecto pequeño que interactúan con los estresores"
    ],
    g: [
      "La heredabilidad es mayor en el trastorno ___ que en la depresión.|bipolar|de pánico|de ansiedad",
      "La relación entre enfermedad física y depresión es ___.|bidireccional|unidireccional|secundaria",
      "En el modelo de Beck, la creencia «solo valgo si me quieren» puede permanecer ___ durante años.|latente|consciente|activa",
      "Nolen-Hoeksema relacionó la rumiación con la mayor frecuencia de depresión en ___.|las mujeres|los adolescentes|los mayores",
      "La adversidad infantil y la desventaja socioeconómica son factores de vulnerabilidad ___.|social|biológica|psicológica"
    ],
    tf: [
      "La depresión se explica por el déficit químico de un único neurotransmisor.|F|No se sostiene esa explicación simple: la vulnerabilidad biológica es poligénica e interactúa con los estresores.",
      "Los acontecimientos vitales estresantes preceden con frecuencia a los episodios depresivos, sobre todo a los primeros.|V",
      "La rumiación acorta el ánimo bajo porque ayuda a entender sus causas.|F|La rumiación lo prolonga e intensifica. Lo acortan la distracción activa o la solución de problemas.",
      "La mayoría de los factores de riesgo del ánimo se han estudiado con diseños correlacionales.|V"
    ],
    q: [
      "Un hombre de 30 años ha tenido dos depresiones, tras una ruptura y tras un despido. Su padre tuvo depresión, él rumia por la noche y tras cada pérdida deja de ver a sus amigos. ¿Qué dianas de prevención señala la formulación?|La rumiación nocturna y el aislamiento|La carga genética y el historial del padre|La ruptura y el despido ya ocurridos|Las vulnerabilidades modificables son las dianas: la rumiación y el aislamiento que sigue a cada pérdida.",
      "¿Qué tipo de factor es una ruptura sentimental en la formulación de un episodio?|Un desencadenante|Una vulnerabilidad social|Una vulnerabilidad psicológica|Las pérdidas y los conflictos explican el momento de inicio del episodio.",
      "Darle vueltas a «¿por qué me siento así?, ¿qué me pasa?» es, según Nolen-Hoeksema, un…|estilo de respuesta rumiativo|esquema negativo latente|recurso de distracción|La rumiación es un estilo de respuesta repetitivo y pasivo centrado en los síntomas, sus causas y sus consecuencias.",
      "¿Qué factor de vulnerabilidad se considera transdiagnóstico?|El neuroticismo|La responsabilidad|El optimismo realista|El neuroticismo es una vulnerabilidad transdiagnóstica. La responsabilidad parece actuar en sentido protector."
    ],
    inc: [
      "Sobre la genética del ánimo|Depende de un único gen|La heredabilidad es real|Interactúa con el estrés|No depende de un gen único: intervienen muchas variantes de efecto pequeño."
    ],
    seq: [],
    cls: [
      "Tipo de factor|Vulnerabilidad: antecedentes familiares; neuroticismo; adversidad infantil|Desencadenante: pérdidas; conflictos; enfermedad grave"
    ] },
  { t: "Apoyo social, sueño y actividad física",
    tip: "Algunos factores de protección pueden introducirse en terapia. El apoyo social, el más estudiado, actúa según Cohen y Wills (1985) de forma directa o amortiguando el estrés, y en clínica importa más su calidad que su cantidad. El insomnio es síntoma y también factor de riesgo de depresión, y en el trastorno bipolar la pérdida de sueño puede precipitar la manía. La actividad física regular protege, y otros recursos tienen una evidencia heterogénea y correlacional.",
    v: [
      "Factor de protección=Recurso que reduce la probabilidad de que un trastorno aparezca o empeore",
      "Efecto directo=El apoyo social beneficia el bienestar haya o no estrés",
      "Amortiguamiento=El apoyo protege sobre todo reduciendo el impacto del estrés",
      "Cohen y Wills (1985)=Autores de las dos hipótesis sobre cómo actúa el apoyo social",
      "Integración social=Estar inserto en una red, ligado sobre todo al efecto directo",
      "Apoyo percibido=Ayuda que se cree disponible ante un problema, ligada al amortiguamiento",
      "Autocompasión=Tratarse con comprensión ante los errores, frente a la autocrítica dura",
      "Insomnio persistente=Síntoma de depresión y también factor de riesgo de un episodio"
    ],
    g: [
      "En clínica importa más la ___ del apoyo social que su cantidad.|calidad|frecuencia|duración",
      "En el trastorno bipolar, la pérdida de sueño puede precipitar episodios ___.|maníacos|depresivos|ansiosos",
      "El sedentarismo, sobre todo el de actividades ___ y poco significativas, va en sentido contrario a la protección.|pasivas|sociales|físicas",
      "En la manía aparece un optimismo ___ que no es protector.|desmedido|realista|moderado",
      "Conviene tratar el insomnio como objetivo ___, no solo esperar a que mejore con el ánimo.|propio|secundario|final"
    ],
    tf: [
      "De las dos hipótesis de Cohen y Wills, solo la del amortiguamiento ha recibido apoyo empírico.|F|Las dos tienen apoyo: la integración social se relaciona con el efecto directo, y el apoyo percibido, con el amortiguamiento.",
      "Una sola persona de confianza puede proteger más que una red amplia y superficial.|V",
      "El insomnio es solo un síntoma de la depresión y desaparece al mejorar el ánimo.|F|También es un factor de riesgo, y conviene tratarlo como objetivo propio en lugar de esperar a que mejore.",
      "La evidencia sobre el optimismo o el contacto con la naturaleza procede en buena parte de estudios correlacionales.|V"
    ],
    q: [
      "Una mujer de 52 años en remisión de una depresión duerme mal, ha dejado de ver a sus amigas y pasa las tardes en casa. ¿Qué plan de mantenimiento es el más adecuado?|Tratar el insomnio y retomar actividades con sentido|Esperar a que el sueño mejore con el ánimo|Ampliar su red con muchos conocidos nuevos|Trabajar el insomnio, retomar la caminata con una amiga y una actividad con sentido activa tres factores de protección.",
      "Una persona bien integrada en su red social tiene mejor bienestar aunque no atraviese ningún problema. ¿Qué hipótesis ilustra?|El efecto directo|El amortiguamiento|La diátesis-estrés|El efecto directo beneficia el bienestar en cualquier circunstancia, haya o no estrés.",
      "¿Qué lógica sigue introducir actividades con sentido personal para prevenir la depresión?|La de la activación conductual|La de la reestructuración cognitiva|La de la terapia de ritmos sociales|Las actividades con sentido, introducidas con cuidado en la rutina, mejoran el ánimo: es activación conductual aplicada.",
      "¿Por qué interesa la exposición a la luz en el trastorno bipolar?|Por su relación con los ritmos circadianos|Porque puede sustituir al estabilizador|Porque reduce la emoción expresada|El contacto con la naturaleza y la luz interesa en el trastorno bipolar por su relación con los ritmos circadianos."
    ],
    inc: [
      "Sobre los factores de protección|Son recetas universales para todos los pacientes|Algunos pueden introducirse en terapia|Conviene reforzarlos según los valores del paciente|Su evidencia es heterogénea: se exploran y refuerzan cuando encajan con los valores del paciente."
    ],
    seq: [],
    cls: [
      "Hipótesis de Cohen y Wills|Efecto directo: haya o no estrés; integración social|Amortiguamiento: sobre todo ante el estrés; apoyo percibido"
    ] },
  { t: "Niveles de prevención: universal, selectiva e indicada",
    tip: "La clasificación en primaria, secundaria y terciaria mezcla prevención y tratamiento. Gordon (1983) clasificó la prevención según a quién se dirige: universal (toda la población), selectiva (grupos con un factor de riesgo conocido) e indicada (personas con síntomas que aún no cumplen criterios). El informe del IOM (Mrazek y Haggerty, 1994) la integró en un espectro que añade tratamiento y mantenimiento. Con criterios completos ya no es prevención, sino tratamiento.",
    v: [
      "Prevención universal=Dirigida a toda una población o grupo entero sin seleccionar por riesgo",
      "Prevención selectiva=Dirigida a grupos con un riesgo superior a la media por un factor conocido",
      "Prevención indicada=Dirigida a personas con síntomas que aún no cumplen criterios",
      "Gordon (1983)=Clasificó la prevención según el riesgo del grupo destinatario",
      "Mrazek y Haggerty (1994)=Informe del IOM que integró la prevención en un espectro de intervención",
      "Mantenimiento=Tramo del espectro con adherencia, prevención de recaídas y cuidados posteriores",
      "Prevención primaria=En la clasificación médica clásica, evitar que aparezca el trastorno",
      "Prevención terciaria=Reducir las consecuencias del trastorno, hoy recogida en el mantenimiento"
    ],
    g: [
      "Un programa de habilidades emocionales para todos los alumnos de un instituto es prevención ___.|universal|selectiva|indicada",
      "Atender a cuidadores de personas dependientes es un ejemplo de prevención ___.|selectiva|universal|indicada",
      "Gordon reservaba la prevención indicada para personas con un ___ de riesgo individual.|marcador|síntoma|grupo",
      "La prevención ___ no estigmatiza, pero su coste por caso evitado es alto.|universal|selectiva|indicada",
      "En el espectro del IOM, la prevención termina cuando la persona cumple ___.|criterios diagnósticos|un año de síntomas|el cribado inicial"
    ],
    tf: [
      "Un programa para hijos de padres con depresión, sin síntomas actuales, es prevención indicada.|F|Es selectiva: se dirige a un grupo con un factor de riesgo conocido. Sería indicada si ya tuvieran síntomas.",
      "La definición de prevención indicada como dirigida a síntomas subclínicos procede del informe del IOM.|V",
      "Uno de los límites de la prevención indicada es que requiere un cribado previo.|V",
      "La clasificación de Gordon es otro nombre de la clasificación en prevención primaria, secundaria y terciaria.|F|Son distintas: Gordon clasifica según a quién se dirige, y la clásica mezcla la prevención con el tratamiento."
    ],
    q: [
      "En un instituto se ofrece un programa breve de TCC a quienes puntúan alto en un cuestionario de síntomas depresivos sin cumplir criterios. ¿Qué nivel es?|Indicada|Selectiva|Tratamiento|Se dirige a personas con síntomas iniciales detectados en un cribado que aún no cumplen criterios.",
      "Un grupo para alumnos cuyos padres atraviesan un divorcio conflictivo es prevención…|selectiva|indicada|universal|Se dirige a un grupo con un factor de riesgo conocido, sin seleccionar por síntomas.",
      "¿Por qué se impuso la clasificación de Gordon sobre la clásica?|La clásica mezcla prevención y tratamiento|La clásica no incluía la prevención escolar|La de Gordon añadía la rehabilitación|La clasificación heredada de la medicina mezcla la prevención con el tratamiento, y la de Gordon atiende a quién se dirige.",
      "¿Qué error se comete al comparar sin más el tamaño del efecto de un programa universal y de uno indicado?|Ignorar que parten de poblaciones distintas|Ignorar que ambos usan las mismas técnicas|Ignorar que el universal estigmatiza más|Un programa universal y uno indicado no pueden compararse sin tener en cuenta el riesgo de partida."
    ],
    inc: [
      "Sobre los niveles de prevención|La prevención indicada exige criterios completos|La selectiva puede etiquetar a sus participantes|La universal llega a todos sin señalar a nadie|Con criterios completos ya es tratamiento. La indicada se dirige a síntomas que aún no cumplen criterios."
    ],
    seq: [
      "Espectro de intervención del IOM|Prevención universal>Prevención selectiva>Prevención indicada>Tratamiento>Mantenimiento"
    ],
    cls: [
      "Nivel de prevención|Universal: todo el alumnado; taller sobre emociones|Selectiva: hijos de padres con depresión; personas recién desempleadas|Indicada: síntomas subclínicos; cribado previo"
    ] },
  { t: "Prevenir la depresión en la práctica",
    tip: "La prevención de la depresión es posible, pero modesta. Los programas universales escolares tienen efectos pequeños que se desvanecen, y los indicados obtienen más con menos participantes, por lo que se consideran más eficientes, aunque se debate. Los programas eficaces usan componentes de la TCC y de la terapia interpersonal. En consulta, la prevención es indicada en atención primaria, selectiva en grupos de riesgo, de recaídas y del suicidio, y se apoya en un plan escrito de prevención de recaídas.",
    v: [
      "Programa universal escolar=Intervención para todo el alumnado con efectos pequeños y poco duraderos",
      "Programa indicado=Intervención para síntomas iniciales, considerada más eficiente",
      "Cuidados escalonados=Modelo que ofrece primero intervenciones de baja intensidad",
      "Autoayuda guiada=Intervención de baja intensidad para síntomas subclínicos en atención primaria",
      "Plan de prevención de recaídas=Señales personales, qué hacer y cuándo pedir ayuda, por escrito",
      "MBCT=Opción para prevenir recaídas y recurrencias tras la remisión de una depresión",
      "Estrategia de Salud Mental=Marco del SNS 2022-2026 que incluye prevención y acceso a psicoterapia",
      "Señales personales=Cambios propios que anuncian una recaída, como dormir peor o cancelar planes"
    ],
    g: [
      "Los programas ___ suelen obtener efectos mayores con menos participantes.|indicados|universales|selectivos",
      "La mayoría de los programas eficaces combinan componentes de la TCC y de la terapia ___.|interpersonal|psicodinámica|sistémica",
      "El Plan de Acción de Salud Mental abarca el periodo 2025-___.|2027|2026|2030",
      "La ratio de psicólogos clínicos en el sistema público sigue siendo ___.|baja|adecuada|alta",
      "El plan de prevención de recaídas es la versión preventiva del plan de ___.|seguridad|tratamiento|crisis"
    ],
    tf: [
      "Los programas universales escolares previenen la depresión de forma duradera.|F|Tienen efectos pequeños que suelen desvanecerse con el tiempo. Los indicados son más eficientes.",
      "Que la prevención indicada sea preferible a la universal está fuera de debate.|F|Se debate: los programas universales tienen otras ventajas, como no estigmatizar y mejorar el clima de los centros.",
      "En el espectro del IOM, la prevención de recaídas tras la remisión corresponde al mantenimiento.|V",
      "La reducción de la rumiación es uno de los componentes habituales de los programas preventivos eficaces.|V"
    ],
    q: [
      "Al acabar la terapia, una paciente acuerda que, si deja el baile y pasa las tardes en el sofá más de una semana, retomará su registro de actividades, y si en dos semanas no mejora, pedirá cita. ¿Qué ha elaborado?|Un plan de prevención de recaídas|Un plan de seguridad de Stanley y Brown|Un programa de prevención selectiva|Recoge sus señales personales, qué hacer si aparecen y cuándo pedir ayuda profesional.",
      "¿Cuándo tiene más sentido la prevención universal?|Al actuar sobre el entorno, como el acoso|Como curso breve y aislado en el aula|Cuando se dirige a síntomas subclínicos|Lo universal tiene más sentido cuando actúa sobre el clima escolar o el acoso que como curso breve aislado.",
      "Detectar síntomas subclínicos en atención primaria y ofrecer autoayuda guiada es prevención…|indicada|selectiva|universal|Se dirige a personas con síntomas iniciales, dentro de un modelo de cuidados escalonados.",
      "¿Qué intervenciones cobran importancia por la baja ratio de psicólogos clínicos?|Las breves y grupales|Las individuales y largas|Las solo farmacológicas|Con pocos especialistas, importan las intervenciones breves, grupales y aplicables por más profesionales."
    ],
    inc: [
      "Sobre la prevención en la consulta|La prevención del suicidio se limita a aplicar escalas|Atender pronto a hijos de pacientes es prevención selectiva|La MBCT puede prevenir recaídas tras la remisión|La prevención del suicidio incluye restricción de medios, plan de seguridad y seguimiento tras una crisis o un alta."
    ],
    seq: [
      "Plan de prevención de recaídas|Identificar las señales personales>Aplicar lo aprendido si aparecen>Pedir ayuda profesional si no mejora"
    ],
    cls: [
      "Programa de prevención de la depresión|Universal escolar: efectos pequeños; tienden a desvanecerse; no estigmatiza|Indicado: síntomas iniciales; más eficiente; requiere cribado"
    ] }
] },
{ n: 11, t: "Preocupación crónica y miedo a la evaluación social", cap: 4, pir: "alta", mods: [
  { t: "TAG: qué mantiene la preocupación",
    tip: "El TAG es un diagnóstico poco fiable, con una kappa de 0,20 en los ensayos de campo del DSM-5. Para Dugas, la variable central es la intolerancia a la incertidumbre, que dispara las preguntas «¿y si…?» y una preocupación mantenida por creencias positivas, orientación negativa a los problemas y evitación cognitiva. Wells (1995) distingue la preocupación de tipo 1 de la de tipo 2 o metapreocupación, que diferencia al TAG de la preocupación normal.",
    v: [
      "Intolerancia a la incertidumbre=Reaccionar de forma negativa ante situaciones de desenlace desconocido",
      "Orientación negativa a los problemas=Verlos como amenazas, dudar de la propia capacidad y tolerar mal la frustración",
      "Evitación cognitiva=Suprimir o distraer pensamientos e imágenes temidos sin procesar el miedo",
      "Preocupación de tipo 1=La que se refiere a sucesos externos y síntomas físicos",
      "Metapreocupación=Preocuparse por la propia preocupación, o tipo 2",
      "Creencias metacognitivas=Ideas sobre preocuparse, positivas o de incontrolabilidad y peligro",
      "Reaseguración=Preguntar, comprobar o buscar en internet, que calma la duda solo un momento",
      "GAD-7=Cuestionario de gravedad con cortes orientativos de 5, 10 y 15"
    ],
    g: [
      "Enviar mensajes para comprobar que todos están bien es una búsqueda de ___.|reaseguración|evitación cognitiva|metapreocupación",
      "La preocupación del TAG está presente la mayoría de los días durante al menos ___.|seis meses|un mes|dos años",
      "Para Dugas, la intolerancia a la incertidumbre alimenta las preguntas ___.|«¿y si…?»|«¿por qué yo?»|«¿qué pensarán?»",
      "Sustituir las imágenes temidas por un discurso verbal abstracto es una forma de ___.|evitación cognitiva|reaseguración|metapreocupación",
      "La preocupación se mantiene por refuerzo ___: casi nada de lo temido ocurre y se atribuye a haberse preocupado.|negativo|positivo|intermitente"
    ],
    tf: [
      "La preocupación de tipo 2 es la variable central del modelo de Dugas.|F|La metapreocupación es del modelo metacognitivo de Wells. Para Dugas, lo central es la intolerancia a la incertidumbre.",
      "Para Dugas, la orientación negativa a los problemas es sobre todo un déficit de habilidades para resolverlos.|F|Es más bien una actitud: ver los problemas como amenazas, dudar de la propia capacidad y tolerar mal la frustración.",
      "Muchos pacientes con TAG consultan por síntomas físicos o insomnio, no por «preocupación».|V",
      "En el modelo de Wells, las creencias positivas llevan a usar la preocupación como estrategia.|V"
    ],
    q: [
      "Una administrativa de 41 años pasa horas pensando en que su madre enferme. Cree que preocuparse «es ser responsable», pero teme estar «volviéndose loca» de tanto pensar. Según Wells, ¿qué refleja ese temor?|Una metapreocupación|Una preocupación de tipo 1|Una orientación negativa|Temer perder el control por preocuparse es preocupación de tipo 2, ligada a creencias negativas de incontrolabilidad y peligro.",
      "¿Qué distingue al TAG de la preocupación normal según Wells?|Las creencias negativas sobre preocuparse|El número de temas que preocupan|La falta de habilidades de solución|Las creencias negativas sobre la incontrolabilidad y el peligro generan la metapreocupación, propia del TAG.",
      "¿Qué resulta inaceptable para una persona con alta intolerancia a la incertidumbre?|Que algo malo sea posible aunque improbable|Que algo malo sea muy probable y grave|Que los demás noten su preocupación|Para Dugas, basta con que lo negativo sea posible, aunque poco probable, para que resulte inaceptable.",
      "¿Qué permiten el PSWQ y el GAD-7 en el TAG?|Medir gravedad y cambio, sin diagnosticar|Diagnosticar el TAG con alta fiabilidad|Distinguir el modelo de Dugas del de Wells|Miden la gravedad y el cambio y sirven de cribado, pero no diagnostican."
    ],
    inc: [
      "Sobre lo que mantiene la preocupación en el TAG|La reaseguración resuelve la duda de forma duradera|La evitación cognitiva impide procesar el miedo|Las creencias positivas sostienen la preocupación|Preguntar, comprobar o buscar en internet calma la duda solo por un momento."
    ],
    seq: [],
    cls: [
      "Modelo del TAG|Dugas: intolerancia a la incertidumbre; orientación negativa a los problemas; evitación cognitiva|Wells (1995): preocupación de tipo 2; creencias metacognitivas negativas"
    ] },
  { t: "Tratamientos para el TAG",
    tip: "La TCC y la relajación aplicada son la primera opción psicológica para el TAG en guías como NICE, y la terapia metacognitiva es una alternativa prometedora. La TCC de Dugas trabaja en secuencia la incertidumbre, las creencias positivas, la solución de problemas y la exposición en imaginación. La terapia metacognitiva cambia la relación con las preocupaciones, no su contenido. La relajación aplicada de Öst (1987) es una habilidad de afrontamiento, no un ejercicio de descanso.",
    v: [
      "Relajación aplicada=Relajación entrenada por fases hasta aplicarse en segundos ante la ansiedad",
      "Öst (1987)=Diseñó la relajación aplicada como habilidad de afrontamiento",
      "Exposición a la incertidumbre=Hacer a propósito cosas de desenlace incierto y comprobar qué ocurre",
      "Exposición en imaginación=Afrontar el peor escenario de las preocupaciones hipotéticas",
      "Aplazamiento=Posponer la preocupación a un momento fijo del día para mostrar que se controla",
      "Mindfulness desapegado=Observar un pensamiento sin analizarlo ni responder a él",
      "Terapia metacognitiva=Enfoque de Wells que trabaja la relación con las preocupaciones",
      "Benzodiacepinas=Fármacos cuyo uso prolongado desaconsejan las guías en el TAG"
    ],
    g: [
      "Las guías desaconsejan el uso ___ de benzodiacepinas en el TAG.|prolongado|ocasional|combinado",
      "La solución de problemas se aplica a las preocupaciones sobre problemas ___.|actuales|hipotéticos|pasados",
      "Elegir un restaurante sin leer reseñas es un ejercicio de exposición a la ___.|incertidumbre|preocupación|evaluación",
      "La relajación aplicada empieza por la relajación muscular ___.|progresiva|autógena|pasiva",
      "En el modelo escalonado de NICE, los casos leves empiezan con psicoeducación y ___.|autoayuda guiada|TCC individual|fármacos ISRS"
    ],
    tf: [
      "La terapia metacognitiva discute el contenido de cada preocupación para mostrar que es improbable.|F|No discute el contenido, sino la relación con las preocupaciones: aplazamiento, experimentos de control y mindfulness desapegado.",
      "Öst diseñó la relajación aplicada como un ejercicio de descanso para practicar en casa.|F|La diseñó como una habilidad de afrontamiento que se aplica en segundos en situaciones reales.",
      "La evidencia de la terapia metacognitiva procede de menos ensayos, en buena parte del grupo de su autor.|V",
      "La TCC y la relajación aplicada figuran como primera opción psicológica para el TAG en la guía NICE.|V"
    ],
    q: [
      "Una paciente con TAG pasa dos días preocupándose «lo normal» y dos aplazando la preocupación a las ocho de la tarde, para comparar qué pasa con sus responsabilidades. ¿Qué pone a prueba?|Una creencia positiva sobre preocuparse|Su intolerancia a las sensaciones físicas|Una creencia sobre la evaluación social|Comprueba si preocuparse «es ser responsable», una creencia positiva sobre la utilidad de la preocupación.",
      "¿Qué técnica del protocolo de Dugas reduce la evitación cognitiva?|Exponerse en imaginación al peor escenario|Resolver los problemas actuales paso a paso|Relajarse ante las primeras señales|La exposición en imaginación a las preocupaciones hipotéticas reduce la evitación cognitiva.",
      "¿Cuál es la diana principal de la terapia metacognitiva?|Las creencias sobre la preocupación|La activación y la tensión física|La intolerancia a la incertidumbre|Trabaja la preocupación de tipo 2 y las creencias sobre su incontrolabilidad y peligro.",
      "Posponer la preocupación a un momento fijo del día sirve sobre todo para demostrar que…|se puede controlar|es siempre inútil|carece de contenido|El aplazamiento desmiente la creencia de incontrolabilidad, núcleo de la metapreocupación."
    ],
    inc: [
      "Sobre los fármacos en el TAG|Las benzodiacepinas son la opción de mantenimiento|Los ISRS son una opción farmacológica|Se eligen según preferencia y respuesta|Las guías desaconsejan el uso prolongado de benzodiacepinas."
    ],
    seq: [
      "Protocolo de TCC de Dugas|Psicoeducación y autoobservación>Exposición a la incertidumbre>Reevaluación de las creencias positivas>Solución de problemas>Exposición en imaginación"
    ],
    cls: [
      "Tratamiento del TAG|TCC centrada en la incertidumbre: exposición a la incertidumbre; exposición en imaginación|Terapia metacognitiva: aplazamiento; mindfulness desapegado|Relajación aplicada: relajación progresiva abreviada; aplicación en situaciones reales"
    ] },
  { t: "Ansiedad social: autofocalización y conductas de seguridad",
    tip: "El DSM-5 añadió el especificador «solo actuación» y suprimió el requisito de que el adulto reconozca su miedo como excesivo. Según Clark y Wells (1995), la situación activa supuestos que hacen percibir peligro, y la ansiedad se mantiene por el procesamiento de uno mismo como objeto social, las conductas de seguridad y los síntomas, a lo que se suma el procesamiento anticipatorio y posterior. Rapee y Heimberg (1997) dan más peso a la vigilancia de señales externas de amenaza.",
    v: [
      "Impresión sentida=Imagen negativa de uno mismo, a menudo vista desde fuera, tomada por real",
      "Conducta de seguridad=Acción para evitar el desastre temido que impide desconfirmarlo",
      "Procesamiento anticipatorio=Repaso temeroso de la situación antes de que llegue",
      "Procesamiento posterior=Revisión sesgada de una interacción, seleccionando lo negativo",
      "Normas excesivas=Supuestos como «debo parecer siempre seguro»",
      "Creencias condicionales=Supuestos del tipo «si me callo, pensarán que soy aburrido»",
      "Creencias incondicionales=Supuestos globales sobre uno mismo, como «soy raro»",
      "Rapee y Heimberg (1997)=Modelo de la imagen ante la audiencia comparada con el estándar esperado"
    ],
    g: [
      "El DSM-5 añadió a la ansiedad social el especificador «solo ___».|actuación|interacción|evaluación",
      "En el DSM-5, la desproporción del miedo la juzga ___.|el clínico|el paciente|un allegado",
      "La ansiedad social se solapa mucho con el trastorno de la personalidad ___.|evitativa|dependiente|esquizoide",
      "Una conducta de seguridad impide comprobar que el desastre no ocurre, a veces ___ lo temido y hace parecer distante.|produce|elimina|aplaza",
      "La gravedad de la ansiedad social se mide con la LSAS o el ___.|SPIN|PSWQ|PDSS"
    ],
    tf: [
      "Según el DSM-5, el adulto con ansiedad social debe reconocer que su miedo es excesivo.|F|El DSM-5 suprimió ese requisito: ahora es el clínico quien juzga la desproporción.",
      "Todos los pacientes con ansiedad social presentan déficits de habilidades sociales.|F|Muchos saben qué hacer, pero el miedo se lo impide. No todos tienen déficits de habilidades.",
      "Según Clark y Wells, al autofocalizarse la persona deja de atender a las reacciones reales de los demás.|V",
      "Frente al de Clark y Wells, el modelo de Rapee y Heimberg da más peso a las señales externas de amenaza.|V"
    ],
    q: [
      "Un estudiante lee su presentación sin levantar la vista y agarrado al atril. Cree que se le notaba el temblor de la voz y esa noche repasa cada fallo, aunque nadie recuerda el temblor. ¿Qué proceso muestra ese repaso nocturno?|Procesamiento posterior|Procesamiento anticipatorio|Vigilancia de señales externas|Revisar después la interacción seleccionando lo negativo es procesamiento posterior.",
      "¿Por qué persiste la ansiedad social aunque la persona se exponga a diario a situaciones sociales?|Las conductas de seguridad impiden desconfirmar|Las exposiciones diarias son demasiado breves|La persona carece siempre de habilidades|Según Clark y Wells, la autofocalización y las conductas de seguridad impiden comprobar que el desastre no ocurre.",
      "Una paciente con ansiedad social está pendiente de cualquier gesto de aburrimiento de su audiencia. ¿Qué modelo da más peso a este proceso?|El de Rapee y Heimberg|El de Clark y Wells|El de Dugas|Rapee y Heimberg dan más peso a la vigilancia de señales externas de amenaza. Clark y Wells destacan la atención hacia dentro.",
      "«Si me callo, pensarán que soy aburrido» es, en el modelo de Clark y Wells, una…|creencia condicional|norma excesiva|creencia incondicional|Tiene la forma «si…, entonces…». «Debo parecer siempre seguro» sería una norma excesiva, y «soy raro», incondicional."
    ],
    inc: [
      "Sobre el modelo de Clark y Wells|La atención se dirige sobre todo hacia fuera|La impresión sentida se toma por lo que ven los demás|Los síntomas se leen como señales de fracaso|En el procesamiento de uno mismo como objeto social, la atención se dirige hacia dentro."
    ],
    seq: [],
    cls: [
      "Supuesto en el modelo de Clark y Wells|Norma excesiva: debo parecer siempre seguro|Creencia condicional: si me callo, pensarán que soy aburrido|Creencia incondicional: soy raro"
    ] },
  { t: "Terapia cognitiva de la ansiedad social y alternativas",
    tip: "La terapia cognitiva de Clark es individual y se apoya más en experimentos que en la discusión verbal: formulación, experimento de las conductas de seguridad, retroalimentación con vídeo, atención externa, experimentos conductuales y trabajo con el procesamiento anticipatorio y posterior. En el metaanálisis en red de Mayo-Wilson et al. (2014), la TCC individual obtuvo los mejores resultados entre las psicoterapias y superó al placebo psicológico, y NICE la recomienda como primera línea.",
    v: [
      "Retroalimentación con vídeo=Verse grabado tras predecir la propia imagen para corregir la autoimagen",
      "Experimento de conductas de seguridad=Conversar una vez con ellas y otra sin ellas para comparar",
      "Atención externa=Entrenamiento para dirigir el foco hacia la tarea y los demás",
      "Mayo-Wilson et al. (2014)=Metaanálisis en red con 101 ensayos aleatorizados y 13.164 adultos",
      "Placebo psicológico=Comparación que controla la relación y las expectativas",
      "Lista de espera=Comparación poco exigente que infla los efectos",
      "Programa de Heimberg=Referencia de la TCC grupal, con público real para exponerse",
      "DME=Diferencia de medias estandarizada, negativa cuando hay menos síntomas"
    ],
    g: [
      "Frente a lista de espera, la TCC individual obtuvo una DME de ___.|−1,19|−0,92|−0,62",
      "Frente a placebo psicológico, la TCC individual obtuvo una DME de ___.|−0,56|−0,72|−1,19",
      "En la retroalimentación con vídeo, el paciente se observa como lo haría ___.|un desconocido|su terapeuta|un amigo",
      "El entrenamiento en habilidades sociales tiene sentido cuando hay déficits ___ de conducta.|reales|percibidos|leves",
      "La terapia cognitiva de Clark se apoya más en experimentos que en la discusión ___.|verbal|grupal|teórica"
    ],
    tf: [
      "Que la TCC individual supere al placebo psicológico indica efectos específicos más allá de la relación.|V",
      "La DME de −1,19 frente a lista de espera es lo que cabe esperar de la TCC frente a otro tratamiento.|F|Las comparaciones con lista de espera inflan los efectos: frente a placebo psicológico, la DME fue de −0,56.",
      "En la ansiedad social, lo que cura es la buena relación con el terapeuta, y la técnica da igual.|F|La alianza correlaciona de forma moderada con el resultado, y la TCC individual supera a los placebos psicológicos.",
      "La psicoterapia psicodinámica es una opción para quien no acepta o no responde a la TCC.|V"
    ],
    q: [
      "Un estudiante predice que en el vídeo se verá «temblando y rojo, un desastre», y aparece serio, pero tranquilo. ¿Qué corrige este procedimiento?|La distancia entre impresión sentida e imagen real|El déficit de habilidades para hablar en público|La intolerancia a la incertidumbre sobre su nota|La retroalimentación con vídeo contrasta la impresión sentida con la imagen real y corrige la autoimagen.",
      "En el experimento de las conductas de seguridad, ¿qué suele ocurrir en la conversación sin ellas y con la atención fuera?|Menos ansiedad y aspecto más natural|Más ansiedad, pero mejor rendimiento|La misma ansiedad y más torpeza|El paciente suele sentirse menos ansioso, y parecer más natural, en la conversación sin conductas de seguridad.",
      "¿Cuándo está indicado el entrenamiento en habilidades sociales en la ansiedad social?|Cuando hay déficits reales de conducta|Como tratamiento estándar de primera línea|Cuando no es posible la TCC grupal|No es el tratamiento estándar: se usa si la evaluación muestra déficits reales de conducta.",
      "¿Qué ventaja ofrece la TCC grupal de Heimberg?|Un público real para las exposiciones|Mejores resultados que la individual|Menor necesidad de exponerse|Los grupos aportan público real, pero la TCC individual obtuvo mejores resultados (−1,19 frente a −0,92 con lista de espera)."
    ],
    inc: [
      "Sobre el metaanálisis de Mayo-Wilson et al. (2014)|La psicodinámica igualó a la TCC individual|Incluyó 101 ensayos aleatorizados|Comparó psicoterapias y fármacos|La psicoterapia psicodinámica mostró efectos menores, con una DME de −0,62 frente a lista de espera."
    ],
    seq: [
      "Terapia cognitiva de Clark para la ansiedad social|Formulación personalizada>Experimento de las conductas de seguridad>Retroalimentación con vídeo>Entrenamiento en atención externa>Experimentos conductuales>Reducción del procesamiento anticipatorio y posterior"
    ],
    cls: [
      "Comparación de la TCC individual|Frente a lista de espera: DME de −1,19|Frente a placebo: psicológico −0,56; farmacológico −0,72"
    ] }
] },
{ n: 12, t: "Pánico, fobias y el arte de la exposición", cap: 4, pir: "alta", mods: [
  { t: "Pánico y agorafobia: el círculo de la catástrofe",
    tip: "El trastorno de pánico exige ataques inesperados y recurrentes seguidos de al menos un mes de preocupación o cambios de conducta. El DSM-5 separó pánico y agorafobia y convirtió el ataque de pánico en un especificador. Para Clark (1986), el ataque se debe a la interpretación catastrófica de sensaciones corporales, en un círculo vicioso. Lo mantienen las conductas de seguridad y la evitación, y la sensibilidad a la ansiedad es una vulnerabilidad transdiagnóstica.",
    v: [
      "Interpretación catastrófica=Leer sensaciones corporales normales como signo de un peligro inminente",
      "Agorafobia=Miedo a situaciones de las que sería difícil escapar o recibir ayuda",
      "Sensibilidad a la ansiedad=Miedo a las propias sensaciones ansiosas por creerlas dañinas",
      "Hipervigilancia interoceptiva=Vigilar las propias sensaciones y, por ello, detectarlas más",
      "Aprensión=Estado ante la amenaza que activa el organismo en el círculo del pánico",
      "PDSS=Escala de gravedad del trastorno de pánico",
      "FQ=Cuestionario de Marks y Mathews que mide la evitación",
      "Autorregistro de ataques=Anotar situación, sensaciones, pensamiento y conducta de cada ataque"
    ],
    g: [
      "El trastorno de pánico exige al menos ___ de preocupación por nuevos ataques o de cambios de conducta.|un mes|seis meses|dos semanas",
      "Para Clark, la sensación de irrealidad se interpreta como el inicio de la ___.|locura|muerte|asfixia",
      "Notar el corazón tras subir una escalera es un estímulo ___ que puede iniciar el círculo.|interno|externo|condicionado",
      "Como vulnerabilidad del pánico destaca la ___ a la ansiedad, un factor transdiagnóstico.|sensibilidad|intolerancia|exposición",
      "Los ataques parecen surgir «de la nada» porque el desencadenante suele ser una sensación ___.|normal|intensa|extraña"
    ],
    tf: [
      "En el DSM-5, el ataque de pánico es un diagnóstico independiente.|F|Es un especificador aplicable a cualquier trastorno: un ataque de pánico no es un diagnóstico.",
      "El DSM-5 separó el trastorno de pánico y la agorafobia como diagnósticos independientes.|V",
      "El modelo cognitivo del pánico es el de Clark y Wells (1995).|F|El del pánico es de Clark (1986). Clark y Wells (1995) propusieron el modelo de la ansiedad social.",
      "Quien teme sus sensaciones corporales las vigila y, al vigilarlas, las detecta más.|V"
    ],
    q: [
      "Una mujer de 34 años tuvo su primer ataque en el metro. Ahora va en autobús, se sienta junto a la puerta y lleva un ansiolítico que casi nunca toma. ¿Qué papel tiene el ansiolítico?|Es una conducta de seguridad|Es una evitación agorafóbica|Es un estímulo interno|Le atribuye que la catástrofe no ocurra, lo que le impide comprobar que las sensaciones son inofensivas.",
      "¿Qué orden sigue el círculo del pánico de Clark tras percibir una amenaza?|Aprensión, sensaciones, interpretación|Sensaciones, aprensión, interpretación|Interpretación, aprensión, sensaciones|La amenaza produce aprensión, esta genera sensaciones, y su interpretación catastrófica aumenta la amenaza.",
      "Un paciente afirma: «Si no me hubiera sentado, me habría desmayado». ¿Qué explica esta atribución?|Por qué se mantiene el miedo|Por qué surge el primer ataque|Por qué el ataque es inesperado|Atribuir a la conducta de seguridad que la catástrofe no ocurriera mantiene la creencia de peligro.",
      "¿Qué instrumento evalúa la evitación en el pánico con agorafobia?|El FQ|El ASI|La PDSS|El FQ es de Marks y Mathews. La PDSS mide la gravedad del pánico, y el ASI, la sensibilidad a la ansiedad."
    ],
    inc: [
      "Sobre el trastorno de pánico|Basta con un ataque aislado para diagnosticarlo|Los ataques deben ser inesperados y recurrentes|Hay que descartar sustancias y causas médicas|Exige ataques inesperados y recurrentes. Desde el DSM-5, un ataque no es un diagnóstico."
    ],
    seq: [
      "Círculo del pánico de Clark (1986)|Estímulo percibido como amenaza>Aprensión>Sensaciones corporales>Interpretación catastrófica"
    ],
    cls: [
      "Instrumento de evaluación|PDSS: gravedad del pánico|ASI: sensibilidad a la ansiedad|FQ: evitación agorafóbica"
    ] },
  { t: "Control del pánico y exposición interoceptiva",
    tip: "La TCC es el tratamiento psicológico de elección del pánico, en la versión cognitiva de Clark o en el control del pánico del grupo de Barlow. Su componente más característico es la exposición interoceptiva: provocar las sensaciones temidas para comprobar que son molestas pero inofensivas, sin conductas de seguridad. El entrenamiento en respiración se considera hoy prescindible y, usado para evitar el ataque, funciona como conducta de seguridad. La agorafobia se trata con exposición en vivo graduada.",
    v: [
      "Exposición interoceptiva=Provocar a propósito las sensaciones temidas para comprobar que son inofensivas",
      "Control del pánico=Programa de TCC desarrollado por el grupo de Barlow",
      "Hiperventilación pautada=Ejercicio que produce mareo, hormigueo y sensación de irrealidad",
      "Silla giratoria=Ejercicio que produce mareo, inestabilidad y náuseas",
      "Pajita estrecha=Ejercicio para provocar falta de aire y sensación de ahogo",
      "Correr en el sitio=Ejercicio que provoca taquicardia, calor y sudoración",
      "Entrenamiento en respiración=Componente hoy prescindible del tratamiento del pánico",
      "Autoexposición=Práctica de exposición que el paciente hace por su cuenta entre sesiones"
    ],
    g: [
      "El objetivo de la exposición interoceptiva no es aguantar hasta que baje, sino comprobar que lo temido no ___.|sucede|aumenta|regresa",
      "Saber que la hiperventilación produce mareo y hormigueo ya reduce la ___.|amenaza|activación|evitación",
      "En la agorafobia, el acompañante se retira de forma progresiva porque también es una señal de ___.|seguridad|alarma|peligro",
      "Preguntar «¿cuántas veces te has desmayado?» reestructura la ___ atribuida a la catástrofe.|probabilidad|gravedad|duración",
      "El tratamiento farmacológico habitual del pánico son los ___.|ISRS|neurolépticos|betabloqueantes"
    ],
    tf: [
      "La mejoría en el tratamiento del pánico se debe sobre todo al entrenamiento en respiración.|F|La respiración es prescindible: el cambio se debe a la exposición y a la corrección de la interpretación catastrófica.",
      "Los ejercicios interoceptivos se eligen según las sensaciones que más se parecen a las del ataque de cada paciente.|V",
      "Las benzodiacepinas «por si acaso» ayudan a desconfirmar la catástrofe porque reducen la ansiedad.|F|El paciente les atribuye que la catástrofe no ocurra, como a una conducta de seguridad.",
      "La terapia cognitiva de Clark y el control del pánico de Barlow comparten la exposición interoceptiva.|V"
    ],
    q: [
      "Una paciente que teme desmayarse en el metro nota con la hiperventilación pautada un mareo «idéntico» al del ataque. ¿Qué cabe esperar con las repeticiones?|Que baje su predicción de desmayo|Que necesite respirar más despacio|Que aumente su evitación del metro|Al comprobar que lo temido no ocurre, la predicción de desmayo baja con las repeticiones.",
      "¿Qué ejercicio interoceptivo es más adecuado para alguien que teme sobre todo la taquicardia?|Correr en el sitio|Girar en una silla|Respirar por una pajita|Correr o subir escaleras produce taquicardia, calor y sudoración. Girar produce mareo, y la pajita, falta de aire.",
      "Un paciente practica la respiración lenta en cuanto nota palpitaciones, «para que no me dé el ataque». ¿Cómo funciona esa respiración?|Como conducta de seguridad|Como exposición interoceptiva|Como reestructuración cognitiva|Usada para evitar el ataque, mantiene la creencia de que las sensaciones son peligrosas.",
      "¿Qué tratamiento se usa para la agorafobia?|Exposición en vivo graduada|Desensibilización en imaginación|Entrenamiento en respiración|Una jerarquía de situaciones evitadas que se recorre de forma sistemática y repetida, con autoexposición entre sesiones."
    ],
    inc: [
      "Sobre el tratamiento del pánico|Lo característico es la relajación muscular|La psicoeducación usa los datos del paciente|Se retiran las conductas de seguridad|El componente más característico es la exposición interoceptiva."
    ],
    seq: [],
    cls: [
      "Ejercicio interoceptivo|Hiperventilar: mareo; hormigueo; irrealidad|Pajita estrecha: falta de aire; ahogo|Correr en el sitio: taquicardia; calor; sudoración"
    ] },
  { t: "Fobias específicas: de la desensibilización a la sesión única",
    tip: "El DSM-5 distingue cinco tipos de fobia específica, el trastorno de ansiedad más común. Wolpe (1958) explicaba la desensibilización sistemática por inhibición recíproca, pero el ingrediente activo es la exposición. La exposición en vivo, preferiblemente graduada, es el tratamiento de elección, y Öst (1989) mostró que muchas fobias se tratan en una sesión de unas tres horas. La fobia a la sangre tiene una respuesta bifásica que puede causar un desmayo vasovagal, y se trata con tensión aplicada.",
    v: [
      "Desensibilización sistemática=Exposición en imaginación a una jerarquía temida mientras se está relajado",
      "Inhibición recíproca=Explicación de Wolpe: la relajación, incompatible con la ansiedad, la sustituye",
      "Tratamiento en una sesión=Exposición intensiva y graduada de unas tres horas como máximo",
      "Tensión aplicada=Tensar los músculos para elevar la tensión arterial y prevenir el desmayo",
      "Respuesta bifásica=Subida inicial de frecuencia cardiaca y tensión seguida de una caída brusca",
      "Preparación=Teoría de Seligman (1971) sobre miedos a estímulos peligrosos para la especie",
      "Modelado=El terapeuta se acerca primero al estímulo y el paciente le imita",
      "Inundación=Exposición intensa desde el principio, sin gradación"
    ],
    g: [
      "El DSM-5 distingue ___ tipos de fobia específica.|cinco|cuatro|seis",
      "Rachman (1977) describió tres vías de adquisición: condicionamiento directo, aprendizaje vicario y transmisión de ___.|información|creencias|conductas",
      "Se prefiere la exposición graduada a la intensa porque es más aceptable y tiene menos ___.|abandonos|recaídas|efectos",
      "La tensión aplicada la propusieron Öst y ___ en 1987.|Sterner|Barlow|Craske",
      "La desensibilización sistemática sigue siendo útil cuando el paciente aún no acepta la exposición ___.|directa|gradual|imaginada"
    ],
    tf: [
      "Wolpe explicaba la eficacia de la desensibilización sistemática por habituación.|F|La explicaba por inhibición recíproca: la relajación, incompatible con la ansiedad, la iría sustituyendo.",
      "La relajación es imprescindible para que la desensibilización sistemática funcione.|F|La investigación mostró que no es imprescindible: el ingrediente activo es la exposición.",
      "En la fobia a la sangre existe un riesgo real de desmayo que no se da en las demás fobias.|V",
      "La fobia específica es el trastorno de ansiedad más común.|V"
    ],
    q: [
      "Un hombre de 28 años con fobia a los perros pasa una sesión larga en la que mira a un perro desde lejos, observa cómo el terapeuta lo acaricia y termina dándole de comer. ¿Qué procedimiento se ha usado?|Tratamiento en una sesión de Öst|Desensibilización sistemática de Wolpe|Inundación sin gradación previa|Es exposición intensiva y graduada en una sola sesión, con modelado, según Öst (1989).",
      "¿Por qué se usa la tensión aplicada en la fobia a la sangre y las inyecciones?|La tensión arterial puede caer de golpe|El paciente no tolera ninguna exposición|La relajación agrava la taquicardia inicial|La respuesta es bifásica: tras la subida inicial, la caída brusca puede causar un síncope vasovagal.",
      "Una niña desarrolla miedo a las arañas tras ver la reacción de pánico de su madre ante una. Según Rachman, ¿qué vía de adquisición actúa?|Aprendizaje vicario|Condicionamiento directo|Transmisión de información|Aprender el miedo observando la reacción de otra persona es aprendizaje vicario.",
      "¿Qué explica la teoría de la preparación de Seligman?|Que los miedos se concentren en ciertos estímulos|Que la relajación inhiba la ansiedad|Que el miedo se aprenda solo por observación|Los miedos se concentran en estímulos peligrosos en la historia de la especie, como las serpientes o las alturas."
    ],
    inc: [
      "Sobre la exposición en vivo|Se permite el escape si la ansiedad es alta|Es el tratamiento de elección en las fobias|Se combina a menudo con el modelado|Consiste en un contacto directo, prolongado y repetido, sin escape ni conductas de seguridad."
    ],
    seq: [],
    cls: [
      "Procedimiento para fobias|Desensibilización sistemática: Wolpe (1958); en imaginación; inhibición recíproca|Tratamiento en una sesión: Öst (1989); unas tres horas; modelado|Tensión aplicada: Öst y Sterner (1987); fobia a la sangre; prevenir el desmayo"
    ] },
  { t: "Aprendizaje inhibitorio, realidad virtual y protocolo unificado",
    tip: "El modelo del procesamiento emocional (Foa y Kozak, 1986) tomaba la habituación como señal de cambio y pedía no terminar la sesión hasta que bajara la ansiedad. Para el aprendizaje inhibitorio (Craske et al., 2008, 2014), la extinción no borra la asociación original, sino que crea un aprendizaje nuevo que la inhibe, por lo que el miedo puede reaparecer. El descenso intrasesión no predice el resultado: importa la violación de expectativas. La realidad virtual no es inferior en fobias específicas, y el protocolo unificado de Barlow es transdiagnóstico.",
    v: [
      "Aprendizaje inhibitorio=La extinción crea un aprendizaje nuevo que inhibe el miedo sin borrarlo",
      "Violación de expectativas=Discrepancia entre lo que se predice y lo que ocurre al exponerse",
      "Profundización=Combinar estímulos temidos ya trabajados por separado",
      "Variabilidad=Cambiar estímulos, contextos, duración y orden de la exposición",
      "Etiquetado afectivo=Poner nombre a lo que se siente durante la exposición",
      "Renovación=Retorno del miedo al cambiar de contexto",
      "Restablecimiento=Retorno del miedo tras un suceso estresante",
      "Protocolo unificado=Tratamiento transdiagnóstico de los trastornos emocionales (Barlow et al., 2011)"
    ],
    g: [
      "Que el miedo reaparezca con el simple paso del tiempo se llama recuperación ___.|espontánea|contextual|inhibida",
      "Subir al metro tras hacer ejercicio, con el corazón acelerado, es un ejemplo de ___.|profundización|variabilidad|renovación",
      "El protocolo unificado relaciona el núcleo común de los trastornos emocionales con el ___.|neuroticismo|optimismo|perfeccionismo",
      "Los límites de la realidad virtual son el coste y la ___ a la situación real.|generalización|habituación|exposición",
      "El protocolo unificado sirve para pacientes con varios diagnósticos y se presta al formato ___.|grupal|residencial|hospitalario"
    ],
    tf: [
      "Según el aprendizaje inhibitorio, la extinción borra la asociación original entre estímulo y peligro.|F|No la borra: crea un aprendizaje nuevo que compite con el antiguo, y por eso el miedo puede reaparecer.",
      "Un gran descenso del miedo dentro de la sesión predice de forma consistente un buen resultado.|F|No lo predice de forma consistente. Importa cuánto se aprende, sobre todo por violación de expectativas.",
      "El modelo del procesamiento emocional llevó a la regla de no terminar la sesión hasta que bajara la ansiedad.|V",
      "En las fobias específicas, la exposición con realidad virtual no es inferior a la exposición en vivo, aunque las estimaciones varían.|V"
    ],
    q: [
      "Un paciente predice que, si gira un minuto en la silla, se desmayará. Se diseña la exposición para que gire ese minuto y compruebe que no ocurre. ¿Qué estrategia se aplica?|Violación de expectativas|Etiquetado afectivo|Variabilidad|Se busca contradecir al máximo la predicción del paciente, el motor del aprendizaje en la exposición.",
      "Tras tratar con éxito su fobia a los perros en la consulta, un paciente vuelve a sentir miedo al encontrarse un perro en el parque. ¿Qué fenómeno es?|Renovación|Restablecimiento|Recuperación espontánea|El miedo reaparece en otro contexto porque el recuerdo original sigue disponible.",
      "¿Qué ofrece el protocolo unificado frente a los manuales por trastorno?|Módulos comunes para varios trastornos|Un manual distinto para cada diagnóstico|Exposición solo a las sensaciones físicas|Parte de un núcleo común de emociones negativas manejadas con evitación y sirve para pacientes con varios diagnósticos.",
      "¿Qué se considera consensuado sobre la exposición en la ansiedad?|Que la técnica importa|Que todas las terapias rinden igual|Que la relajación es el ingrediente activo|La exposición es el ingrediente activo y actúa por aprendizaje inhibitorio, así que aquí el veredicto del Dodo no se sostiene."
    ],
    inc: [
      "Sobre la realidad virtual|Sustituye a la exposición en vivo en todo|Es útil para situaciones caras, como volar|Permite graduar la exposición en consulta|Cuánto puede sustituir a la exposición en vivo fuera de las fobias específicas sigue en debate."
    ],
    seq: [],
    cls: [
      "Explicación de la exposición|Habituación: Foa y Kozak (1986); descenso de la ansiedad en la sesión; no terminar hasta que baje|Aprendizaje inhibitorio: Craske et al.; aprendizaje nuevo que compite; violación de expectativas"
    ] }
] }
);

// SAIMAP Psicología · Clínica · Unidades 13–16
window.COURSE.units.push(
{ n: 13, t: "Intervención psicológica en la psicosis", cap: 5, pir: "alta", mods: [
  { t: "Recordatorio clínico y evaluación de la psicosis",
    tip: "La psicosis es un término descriptivo y no un diagnóstico: una pérdida del contacto con la realidad compartida con delirios, alucinaciones o desorganización. El DSM-5 eliminó los subtipos y exige dos síntomas del criterio A, y la CIE-11 usa especificadores de síntomas y un mes de duración. La evaluación se organiza por dimensiones y combina entrevista, escalas como la PANSS, exploración médica y funcionamiento.",
    v: [
      "Psicosis=Pérdida del contacto con la realidad compartida, con delirios, alucinaciones o desorganización",
      "PANSS=Escala heteroaplicada de 30 ítems: 7 positivos, 7 negativos y 16 de psicopatología general",
      "BPRS=Escala heteroaplicada de gravedad, alternativa más breve a la PANSS",
      "Batería MATRICS (MCCB)=Instrumento para evaluar la dimensión cognitiva de la psicosis",
      "Dominio experiencial=Síntomas negativos de abulia, anhedonia y asocialidad",
      "Dominio expresivo=Síntomas negativos de aplanamiento afectivo y alogia",
      "Insight=Conciencia de enfermedad, que se explora en la evaluación",
      "Catatonia en el DSM-5=Especificador aplicable a varios trastornos, ya no un subtipo"
    ],
    g: [
      "El DSM-5 eliminó los subtipos de esquizofrenia por su escasa ___ y su poca utilidad para predecir el curso.|estabilidad|fiabilidad|prevalencia",
      "La CIE-11 exige ___ de síntomas, no los seis meses de signos continuos del DSM-5.|un mes|dos meses|tres meses",
      "La distinción entre síntomas positivos y negativos se remonta a ___ (1980).|Crow|Garety|Brown",
      "La CIE-11 usa especificadores de síntomas positivos, negativos, depresivos, maníacos, psicomotores y ___.|cognitivos|ansiosos|disociativos",
      "El aumento ventricular en la esquizofrenia es un hallazgo de ___, y muchas personas con el diagnóstico tienen una resonancia normal.|grupo|diagnóstico|pronóstico"
    ],
    tf: [
      "En el DSM-5, unas voces que comentan la conducta bastan por sí solas para cumplir el criterio A.|F|Ya no basta un único síntoma, por llamativo que sea: hacen falta dos.",
      "La CIE-11 tampoco tiene subtipos y usa especificadores de síntomas y de curso.|V",
      "Los síntomas negativos son los que mejor responden a los antipsicóticos.|F|Son los que más pesan en el funcionamiento diario y los que menos responden a los antipsicóticos.",
      "En la evaluación de la psicosis, la neuroimagen sirve para descartar otras causas, no para diagnosticar.|V"
    ],
    q: [
      "Un paciente con esquizofrenia apenas habla, responde con monosílabos y muestra un rostro inexpresivo. ¿A qué dominio de síntomas negativos corresponde?|Expresivo|Experiencial|Desorganizado|Aplanamiento afectivo y alogia forman el dominio expresivo. Abulia, anhedonia y asocialidad, el experiencial.",
      "¿Cómo se distribuyen los 30 ítems de la PANSS?|7 positivos, 7 negativos y 16 generales|10 positivos, 10 negativos y 10 generales|8 positivos, 8 negativos y 14 generales|La PANSS es heteroaplicada: 7 ítems positivos, 7 negativos y 16 de psicopatología general.",
      "¿Con qué instrumento se evalúa la dimensión cognitiva de la psicosis?|Batería MATRICS (MCCB)|Subescala negativa de la PANSS|Entrevista SCID-5|La MCCB evalúa atención, memoria de trabajo, velocidad de procesamiento y cognición social.",
      "¿Qué sugiere que dos gemelos monocigóticos difieran en el diagnóstico de esquizofrenia?|Que la genética no lo explica todo|Que el trastorno no es heredable|Que la resonancia no es fiable|Con el mismo genoma, la discordancia deja espacio al ambiente. La heredabilidad sigue siendo alta."
    ],
    inc: [
      "Sobre la evaluación de la psicosis|El DSM-5 mantiene el subtipo paranoide por su estabilidad|La catatonia es un especificador aplicable a varios trastornos|La evaluación incluye consumo, riesgo suicida e insight|El DSM-5 eliminó todos los subtipos clásicos, también el paranoide, por su escasa estabilidad y utilidad."
    ],
    seq: [],
    cls: [
      "Dominio de síntomas negativos|Experiencial: abulia; anhedonia; asocialidad|Expresivo: aplanamiento afectivo; alogia"
    ] },
  { t: "Detección e intervención tempranas",
    tip: "La mayoría de las psicosis empiezan entre el final de la adolescencia y el comienzo de la edad adulta, a menudo tras una fase prodrómica. Una DUP más larga se asocia con peor evolución, aunque la asociación no prueba que el retraso cause el mal pronóstico. El alto riesgo clínico se evalúa con la CAARMS o la SIPS, y la mayoría no transita: en torno al 25 % a los tres años (Salazar de Pablo et al., 2021).",
    v: [
      "DUP=Tiempo entre el inicio de los síntomas psicóticos y el primer tratamiento adecuado",
      "Fase prodrómica=Meses o años de retraimiento, caída del rendimiento y suspicacia antes del episodio",
      "Síntomas psicóticos atenuados=Ideas de referencia o percepciones anómalas sin intensidad psicótica",
      "BLIPS=Síntomas psicóticos francos, breves e intermitentes, que se resuelven solos en días",
      "Riesgo genético con deterioro=Familiar de primer grado con psicosis o rasgos esquizotípicos, más caída funcional",
      "CAARMS y SIPS=Entrevistas específicas para evaluar el alto riesgo clínico",
      "Intervención temprana=Equipos multidisciplinares que siguen varios años a jóvenes con un primer episodio",
      "Dilución=Derivar hoy muestras con menos riesgo, posible causa del descenso de transiciones"
    ],
    g: [
      "Según Fusar-Poli et al. (2012), el riesgo de transición a 3 años en el alto riesgo clínico era del ___.|36 %|25 %|38 %",
      "La transición a psicosis a 3 años es más alta en el subgrupo de síntomas ___, en torno al 38 %.|breves intermitentes|psicóticos atenuados|negativos persistentes",
      "La guía NICE desaconseja ofrecer ___ de forma rutinaria solo para prevenir la psicosis.|antipsicóticos|TCC adaptada|seguimiento",
      "Una DUP larga se asocia con peor evolución, pero un inicio ___ puede alargarla y anunciar a la vez un curso peor.|insidioso|brusco|tardío",
      "En España, la implantación de los servicios de intervención temprana es ___ entre comunidades.|desigual|universal|obligatoria"
    ],
    tf: [
      "La mayoría de las personas de alto riesgo clínico acaban desarrollando una psicosis.|F|Es la trampa típica: en torno a una de cada cuatro transita a los tres años (Salazar de Pablo et al., 2021).",
      "La asociación entre una DUP larga y un peor pronóstico demuestra que el retraso en tratar causa el mal curso.|F|Es una asociación: un inicio insidioso puede alargar la DUP y anunciar a la vez un curso peor.",
      "Muchas personas de alto riesgo que no transitan a psicosis mantienen ansiedad, depresión o problemas funcionales.|V",
      "En el alto riesgo clínico conviene comunicar el riesgo como una probabilidad y no como un destino.|V"
    ],
    q: [
      "Un joven de 19 años deja de ir a clase porque nota que en el autobús hablan de él, aunque admite que podría ser imaginación. ¿Qué grupo de alto riesgo encaja mejor?|Síntomas psicóticos atenuados|Síntomas breves intermitentes|Riesgo genético con deterioro|La idea de referencia no alcanza intensidad psicótica, porque conserva la duda. Los BLIPS son síntomas francos que remiten solos.",
      "¿Qué explicación del descenso de la transición en el alto riesgo sigue abierta?|Dilución, intervención o ambas|Un cambio en los criterios DSM-5|El mayor uso de antipsicóticos|La caída del 36 % al 25 % puede deberse a muestras con menos riesgo, a la propia intervención o a ambas.",
      "¿Qué pauta corresponde a la intervención en el alto riesgo clínico?|TCC adaptada y seguimiento regular|Antipsicóticos preventivos de rutina|Esperar a que se defina el episodio|Se trata lo que la persona trae y se la sigue con regularidad para detectar a tiempo una transición.",
      "¿Qué rasgo comparten casi siempre los tres grupos de alto riesgo clínico?|Petición de ayuda y deterioro funcional|Síntomas psicóticos francos de días|Antecedentes familiares de psicosis|Casi siempre hay petición de ayuda y algún deterioro. Los antecedentes familiares definen solo uno de los grupos."
    ],
    inc: [
      "Sobre los servicios de intervención temprana|Se centran en el paciente y dejan fuera a la familia|Siguen a la persona joven durante varios años|Apoyan los estudios o el empleo|Implican a la familia, apoyan los estudios o el empleo y usan los antipsicóticos con prudencia."
    ],
    seq: [],
    cls: [
      "Grupo de alto riesgo clínico|Atenuados: ideas de referencia; percepciones anómalas sin intensidad psicótica|BLIPS: síntomas francos; remisión espontánea en pocos días|Genético con deterioro: familiar de primer grado; rasgos esquizotípicos; caída funcional"
    ] },
  { t: "TCC para la psicosis y terapia AVATAR",
    tip: "La TCCp parte de que las voces y los delirios son experiencias que la persona interpreta, y esa interpretación determina buena parte del malestar. Su meta no es eliminar los síntomas, sino reducir el malestar y la interferencia. La guía NICE la recomienda, pero el tamaño de su efecto se debate (Jauhar et al. frente a Turner et al., 2014). La terapia AVATAR trabaja la asertividad frente a una voz hostil mediante un avatar digital.",
    v: [
      "TCCp=TCC adaptada a la psicosis que busca reducir el malestar y la interferencia",
      "Saltar a conclusiones=Sesgo de decidir con pocos datos, descrito en los modelos cognitivos",
      "Garety et al. (2001)=Modelo de cómo una experiencia anómala se vive como externa y amenazante",
      "Chadwick y Birchwood (1994)=Mostraron que angustia lo que se cree de las voces, no oírlas",
      "Normalización=Situar las experiencias psicóticas en un continuo con las de la población general",
      "Vinculación=Primer paso de la TCCp, que parte de las metas de la persona",
      "Terapia AVATAR=Diálogo con un avatar digital de la voz hostil, al que da voz el terapeuta",
      "Jauhar et al. (2014)=Metaanálisis de 34 estudios con un efecto de −0,15 en evaluación ciega"
    ],
    g: [
      "En el metaanálisis de Jauhar et al. (2014), el efecto global de la TCCp sobre los síntomas fue de ___.|−0,33|−0,15|−0,25",
      "Según Chadwick y Birchwood, angustia creer que las voces son omnipotentes, malévolas o que hay que ___.|obedecerlas|ignorarlas|grabarlas",
      "En la TCCp, las creencias se ponen a prueba con un estilo colaborativo y sin ___.|confrontar|formular|normalizar",
      "En el ensayo de Craig et al. (2018), AVATAR redujo la gravedad de las voces más que un tratamiento de ___.|apoyo|exposición|mantenimiento",
      "Turner et al. (2014) concluyeron que la TCCp tiene efectos ___ en los síntomas positivos.|pequeños a moderados|moderados a grandes|nulos o negativos"
    ],
    tf: [
      "El objetivo principal de la TCCp es eliminar las voces y las ideas delirantes.|F|Es la trampa típica: busca reducir el malestar y la interferencia y aumentar la sensación de control.",
      "Jauhar et al. y Turner et al. coinciden en que el efecto de la TCCp es modesto, pero discrepan en el peso del riesgo de sesgo.|V",
      "En la terapia AVATAR, el avatar repite las órdenes de la voz durante toda la terapia.|F|Al principio dice cosas parecidas a las de la voz, pero poco a poco cede, reconoce al paciente y pierde poder.",
      "La TCCp se desarrolló sobre todo en el Reino Unido desde los años noventa.|V"
    ],
    q: [
      "Una paciente oye una voz que la llama inútil y le ordena no salir de casa. Sale a comprar el pan pese a la orden y comprueba que no pasa nada. ¿Qué componente de la TCCp ha aplicado?|Un experimento conductual|La normalización de la voz|La formulación compartida|Pone a prueba la creencia de que hay que obedecer la voz. La voz puede seguir, pero baja el malestar.",
      "Con evaluación ciega, el efecto de la TCCp en Jauhar et al. (2014) fue…|pequeño, de −0,15|moderado, de −0,50|global, de −0,33|El efecto global de −0,33 bajaba a −0,15 cuando la evaluación era ciega.",
      "¿Qué se trabaja principalmente en la terapia AVATAR?|La asertividad y el poder de la voz|La habituación al sonido de la voz|La eliminación farmacológica de la voz|Se trabaja la asertividad frente a la voz y la creencia de que es omnipotente.",
      "¿Qué sigue abierto respecto a la terapia AVATAR?|La durabilidad de sus efectos|Su eficacia a corto plazo|Su ventaja sobre el apoyo|Craig et al. (2018) mostraron ventaja a corto plazo sobre un tratamiento de apoyo. AVATAR2 es más amplio, y la durabilidad sigue abierta."
    ],
    inc: [
      "Sobre la TCCp|Empieza discutiendo las creencias delirantes del paciente|Incluye una formulación compartida de las experiencias|Trabaja la prevención de recaídas y el estigma|Se empieza por la vinculación con las metas de la persona, no por discutir sus creencias."
    ],
    seq: [
      "Componentes de una TCCp típica|Vinculación>Formulación compartida>Normalización>Estrategias de afrontamiento>Examen de pruebas y experimentos conductuales>Prevención de recaídas"
    ],
    cls: [] },
  { t: "Familia, rehabilitación y recuperación",
    tip: "Los antipsicóticos son la base de los episodios agudos, y al psicólogo le compete sobre todo la adherencia. La intervención familiar reduce recaídas y reingresos. La rehabilitación psicosocial se dirige al funcionamiento, y el IPS, con su lógica de «colocar y entrenar», es la rehabilitación laboral con mejor evidencia. La recuperación personal, resumida en CHIME, consiste en construir una vida con sentido, con o sin síntomas.",
    v: [
      "IPS=Empleo con apoyo: buscar pronto un trabajo normal y apoyar en el puesto",
      "Entrenar y luego colocar=Lógica tradicional que mantenía años a muchas personas en talleres protegidos",
      "Tratamiento asertivo comunitario=Equipo que atiende en domicilio y comunidad a personas con muchos ingresos",
      "Recuperación clínica=Remisión de los síntomas y vuelta al funcionamiento",
      "Recuperación personal=Proceso de construir una vida con sentido, con o sin síntomas",
      "CHIME=Conexión, esperanza, identidad, significado y empoderamiento (Leamy et al., 2011)",
      "Diálogo Abierto=Modelo finlandés de reuniones inmediatas con la red y uso mínimo de fármacos",
      "Rehabilitación cognitiva=Ejercicios graduados de atención, memoria y funciones ejecutivas"
    ],
    g: [
      "El tratamiento asertivo comunitario se asocia a Stein y ___ (1980).|Test|Leff|Wing",
      "La rehabilitación cognitiva mejora más el funcionamiento cuando se aplica ___ la rehabilitación.|integrada en|antes de|en lugar de",
      "Los resultados de Diálogo Abierto proceden de cohortes ___.|no controladas|aleatorizadas|multicéntricas",
      "El ensayo ___, en marcha en el Reino Unido, debe aclarar si Diálogo Abierto supera a la atención habitual.|ODDESSI|AVATAR2|EU-GEI",
      "En el enfoque de la recuperación, el ___ entre iguales y la lucha contra el autoestigma tienen un papel propio.|apoyo|control|tratamiento"
    ],
    tf: [
      "El IPS propone entrenar primero a la persona en un taller protegido y después buscarle un empleo.|F|Es la lógica que el IPS invierte: «colocar y entrenar», con un empleo normal pronto y apoyo en el puesto.",
      "La intervención familiar reduce las recaídas y los reingresos.|V",
      "La recuperación personal exige la remisión completa de los síntomas.|F|Esa es la recuperación clínica. La personal consiste en construir una vida con sentido, con o sin síntomas.",
      "El funcionamiento puede seguir afectado aunque los síntomas positivos estén controlados.|V"
    ],
    q: [
      "Un hombre de 30 años lleva dos años estable, pero no sale de casa. Su equipo le ayuda a conseguir media jornada en un almacén y le apoya en las primeras semanas. ¿Qué intervención es?|Empleo con apoyo (IPS)|Taller ocupacional protegido|Tratamiento asertivo comunitario|Buscar pronto un empleo normal según las preferencias y apoyar en el propio puesto es el núcleo del IPS.",
      "¿Qué papel corresponde sobre todo al psicólogo clínico respecto a los antipsicóticos?|Trabajar la adherencia sin juzgar|Ajustar las dosis según los síntomas|Elegir el antipsicótico más eficaz|Explora sin juzgar por qué alguien deja la medicación y facilita las decisiones compartidas.",
      "En el acrónimo CHIME, la «I» corresponde a…|la identidad más allá del trastorno|la inclusión en un empleo normal|la independencia en la vida diaria|CHIME reúne conexión, esperanza, identidad, significado y empoderamiento (Leamy et al., 2011).",
      "¿Qué intervención se dirige a personas con muchos ingresos hospitalarios?|Tratamiento asertivo comunitario|Rehabilitación cognitiva|Entrenamiento en habilidades sociales|Un equipo atiende a la persona en su domicilio y en la comunidad (Stein y Test, 1980)."
    ],
    inc: [
      "Sobre la intervención familiar en la psicosis|Es una de las intervenciones psicosociales con menos apoyo|Incluye psicoeducación y manejo de crisis|Atiende a la carga del cuidador|Reduce recaídas y reingresos y es una de las intervenciones psicosociales con más apoyo."
    ],
    seq: [],
    cls: [
      "Rehabilitación psicosocial|Habilidades sociales: modelado; ensayo; práctica en contextos reales|Empleo con apoyo: colocar y entrenar; trabajo competitivo|Asertivo comunitario: atención en el domicilio; personas con muchos ingresos"
    ] }
] },
{ n: 14, t: "Por qué aparece una psicosis y qué la frena", cap: 5, pir: "media", mods: [
  { t: "Vulnerabilidad y estrés: el marco de Zubin y Spring",
    tip: "Zubin y Spring (1977) integraron la posición biológica y la familiar: cada persona tiene una vulnerabilidad relativamente estable, innata o adquirida, y un episodio aparece cuando el estrés supera un umbral que depende de ella. Los episodios son limitados en el tiempo, pero la vulnerabilidad permanece. Nuechterlein y Dawson (1984) añadieron los factores protectores, y el neurodesarrollo y la genética poligénica dieron contenido a la vulnerabilidad.",
    v: [
      "Vulnerabilidad=Predisposición relativamente estable a la psicosis, innata o adquirida",
      "Umbral=Nivel de estrés a partir del cual aparece un episodio, fijado por la vulnerabilidad",
      "Nuechterlein y Dawson (1984)=Ampliaron el modelo para explicar recaídas y añadieron factores protectores",
      "Factores protectores=Afrontamiento, apoyo social y medicación antipsicótica",
      "Hipótesis del neurodesarrollo=Alteraciones cerebrales tempranas y latentes que se expresan al madurar en la juventud",
      "Herencia poligénica=Muchas variantes comunes de efecto pequeño y algunas variantes raras",
      "Vulnerabilidad adquirida=Predisposición debida a traumas, enfermedades o experiencias vitales",
      "Circularidad=Límite del modelo: inferir la predisposición a partir del propio episodio"
    ],
    g: [
      "Zubin y Spring propusieron el modelo de vulnerabilidad-estrés en ___.|1977|1984|1987",
      "La hipótesis del neurodesarrollo se asocia a Weinberger y a Murray y ___ (1987).|Lewis|Dawson|Spring",
      "Según el modelo, los episodios son limitados en el tiempo, pero la ___ permanece.|vulnerabilidad|sintomatología|medicación",
      "El modelo indica dos vías de intervención: reducir el estrés o ___ el umbral.|subir|bajar|eliminar",
      "Nuechterlein y Dawson añadieron como vulnerabilidad personal una activación ___ elevada.|autonómica|dopaminérgica|cortical"
    ],
    tf: [
      "Según Zubin y Spring, cuando el estrés disminuye, la vulnerabilidad desaparece.|F|Lo que cede es el episodio y muchas personas recuperan un funcionamiento cercano al previo, pero la vulnerabilidad permanece.",
      "La concordancia incompleta entre gemelos idénticos deja un espacio amplio al ambiente y a su interacción con los genes.|V",
      "El trauma infantil o el cannabis en la adolescencia parecen aumentar la vulnerabilidad y actuar a la vez como estresores.|V",
      "La genética de la esquizofrenia apunta a un gen principal de efecto grande.|F|Es poligénica: muchas variantes comunes de efecto pequeño y algunas raras. No existe un «gen de la esquizofrenia»."
    ],
    q: [
      "Dos primos tienen antecedentes familiares de psicosis. Ella duerme bien y no consume. Él fuma cannabis a diario desde los 15 años y vive conflictos en casa. ¿Qué permite afirmar el modelo de Zubin y Spring?|Que el riesgo de él es mayor|Que él enfermará con seguridad|Que ella no tiene vulnerabilidad|El modelo no predice quién enfermará, pero explica por qué la mayor carga de estrés eleva el riesgo de él.",
      "¿Cuál de estos es un factor protector añadido por Nuechterlein y Dawson?|Las habilidades de afrontamiento|La activación autonómica elevada|Los déficits de procesamiento|Añadieron factores protectores, como el afrontamiento, el apoyo social y la medicación, y vulnerabilidades personales concretas.",
      "¿Qué ayuda a entender la hipótesis del neurodesarrollo?|Por qué la psicosis debuta en la juventud|Por qué la emoción expresada predice recaída|Por qué el cannabis potente eleva el riesgo|Las alteraciones tempranas permanecen latentes y se expresan cuando el cerebro madura en la adolescencia y la juventud.",
      "¿Qué límite se señala al modelo de vulnerabilidad-estrés?|Separa en exceso vulnerabilidad y estrés|Ignora por completo los factores genéticos|Niega que los episodios sean limitados|Ciertas exposiciones parecen elevar la vulnerabilidad y ser estresores a la vez. Además, la vulnerabilidad no se mide directamente."
    ],
    inc: [
      "Sobre el modelo de Zubin y Spring|La vulnerabilidad solo puede ser genética o prenatal|El mismo suceso no afecta igual a todas las personas|Un episodio aparece al superar un umbral de estrés|La vulnerabilidad puede ser innata o adquirida, por traumas, enfermedades o experiencias vitales."
    ],
    seq: [],
    cls: [
      "Tipo de vulnerabilidad|Innata: genética; factores prenatales|Adquirida: traumas; enfermedades; experiencias vitales"
    ] },
  { t: "Cannabis y otras exposiciones ambientales",
    tip: "El cannabis es la exposición ambiental modificable más estudiada, y el riesgo aumenta con la frecuencia, la potencia y el inicio temprano. En EU-GEI (Di Forti et al., 2019), la odds ratio fue de 3,2 con consumo diario y de 4,8 con alta potencia. La causalidad sigue en debate frente a la causalidad inversa, la confusión y la genética compartida, y la fracción atribuible solo vale si la relación es causal.",
    v: [
      "Fracción atribuible poblacional=Proporción de casos evitables eliminando una exposición, si la relación es causal",
      "Causalidad inversa=Personas con síntomas incipientes que consumen para aliviarlos",
      "Factores de confusión=Variables como el trauma, otras drogas o el entorno social que explican la asociación",
      "Urbanicidad=Haberse criado en un entorno urbano, asociado a mayor riesgo de psicosis",
      "Derrota social=Mecanismo propuesto, junto a la discriminación, para el riesgo en migrantes",
      "EU-GEI=Estudio de casos y controles con 901 primeros episodios y 1.237 controles",
      "Alta potencia=Cannabis con un contenido de THC igual o superior al 10 %",
      "Cohorte de Dunedin=Halló más riesgo con consumo iniciado en la adolescencia temprana"
    ],
    g: [
      "En Di Forti et al. (2019), la odds ratio con consumo diario de cannabis fue de ___.|3,2|4,8|1,5",
      "La fracción atribuible del cannabis de alta potencia fue de aproximadamente el 50 % en ___.|Ámsterdam|Londres|Madrid",
      "El estudio de los reclutas ___ (Andréasson et al., 1987) es una cohorte clásica sobre cannabis y psicosis.|suecos|daneses|ingleses",
      "Las infecciones prenatales como factor de riesgo de psicosis son una hipótesis ___.|no concluyente|bien establecida|ya descartada",
      "El ligero exceso de nacimientos a finales del ___ es un efecto pequeño y discutido.|invierno|verano|otoño"
    ],
    tf: [
      "Una fracción atribuible del 20,4 % prueba que el cannabis de alta potencia causa uno de cada cinco casos de psicosis.|F|Es la trampa típica: la fracción atribuible solo es válida suponiendo que la relación sea causal.",
      "La gran mayoría de quienes consumen cannabis no desarrollan una psicosis.|V",
      "La relación dosis-respuesta y que el consumo preceda a los síntomas apoyan una contribución causal del cannabis.|V",
      "Las complicaciones obstétricas muestran una asociación con la psicosis tan sólida como la de la migración.|F|Su asociación es modesta. La de la migración y la urbanicidad es sólida, aunque su mecanismo se discute."
    ],
    q: [
      "Un chico de 17 años con síntomas psicóticos incipientes empezó a fumar cannabis a diario porque dice que le calma. ¿Qué alternativa a la causalidad ilustra?|Causalidad inversa|Factor de confusión|Genética compartida|Si los síntomas incipientes llevan a consumir para aliviarlos, la dirección de la relación se invierte.",
      "¿Con qué tres variables aumenta el riesgo de psicosis asociado al cannabis?|Frecuencia, potencia e inicio precoz|Frecuencia, vía de consumo y sexo|Potencia, precio y disponibilidad|El riesgo crece con la frecuencia de consumo, la concentración de THC y un inicio temprano.",
      "¿Qué odds ratio obtuvieron Di Forti et al. (2019) con consumo diario de cannabis de alta potencia?|4,8|3,2|2,1|El 3,2 corresponde al consumo diario en general, y el 4,8, al de alta potencia (THC igual o superior al 10 %).",
      "¿Qué conviene hacer en consulta respecto al cannabis?|Preguntar siempre y abordarlo sin sermones|Preguntar solo si hay síntomas psicóticos|Advertir con firmeza de sus riesgos|Se pregunta siempre por la frecuencia y el tipo de consumo y se aborda con un estilo motivacional."
    ],
    inc: [
      "Sobre cannabis y psicosis|El cannabis es una causa suficiente de psicosis|El riesgo crece con la potencia del producto|El estudio de Di Forti fue cuestionado después|Lo más probable es que sea uno de varios factores que se suman, y no una causa suficiente."
    ],
    seq: [],
    cls: [
      "Exposición según su grado de certeza|Asociación sólida: urbanicidad; migración; trauma infantil|Modesta o discutida: complicaciones obstétricas; estación de nacimiento|No concluyente: infecciones prenatales"
    ] },
  { t: "Emoción expresada y entorno familiar",
    tip: "El grupo de George Brown observó que los pacientes que volvían con sus familias recaían más, y la Entrevista Familiar de Camberwell dio lugar al índice de emoción expresada: comentarios críticos, hostilidad y sobreimplicación emocional. La EE alta predice la recaída, no el origen, y la relación es bidireccional. A diferencia de la madre esquizofrenógena o el doble vínculo, no culpa a la familia.",
    v: [
      "Entrevista Familiar de Camberwell=Valora lo que dice el familiar del paciente y el tono con que lo dice",
      "Comentarios críticos=Quejas sobre conductas concretas del paciente",
      "Hostilidad=Crítica generalizada a la persona en su conjunto, con rechazo",
      "Sobreimplicación emocional=Sobreprotección, autosacrificio, dramatización y preocupación excesiva",
      "Calidez=Elemento puntuado en la EE que tiende a funcionar como protector",
      "Doble vínculo=Teoría de Bateson et al. (1956) sobre mensajes contradictorios imposibles de cumplir",
      "Madre esquizofrenógena=Teoría de Fromm-Reichmann (1948), sin apoyo empírico sólido",
      "Butzlaff y Hooley (1998)=Metaanálisis: la EE predice recaída en la esquizofrenia y en la depresión"
    ],
    g: [
      "Brown, Birley y Wing (___) mostraron que la EE alta predecía la recaída tras el alta.|1972|1976|1998",
      "Vaughn y Leff observaron que el riesgo era mayor cuanto más tiempo de ___ había con el familiar de EE alta.|contacto|conflicto|cuidado",
      "«Es un vago, siempre lo ha sido» es un ejemplo de ___.|hostilidad|comentario crítico|sobreimplicación",
      "Los familiares críticos tienden a atribuir los síntomas a causas que la persona podría ___.|controlar|heredar|prevenir",
      "La EE alta suele ser una reacción ___ a una situación muy estresante.|comprensible|patológica|hereditaria"
    ],
    tf: [
      "La emoción expresada alta es una de las causas del origen de la esquizofrenia.|F|Es la trampa típica: la EE predice el curso de un trastorno ya iniciado, no su origen.",
      "La relación entre EE y síntomas es bidireccional: los síntomas negativos generan frustración en la familia.|V",
      "La sobreimplicación emocional es una forma de calidez que protege frente a la recaída.|F|Es un componente de la EE. Son la calidez y los comentarios positivos los que tienden a proteger.",
      "La frecuencia de la EE alta varía entre culturas.|V"
    ],
    q: [
      "La madre de un paciente repite que «no hace nada en todo el día». En las sesiones entiende que la falta de iniciativa es un síntoma y aprende a pedir tareas concretas. ¿Qué componentes se han trabajado sobre todo?|Psicoeducación y comunicación|Plan de crisis y alarmas|Cuidado del cuidador y culpa|Entender la apatía como síntoma reduce la crítica, y pedir tareas concretas mejora la comunicación.",
      "Una madre dice: «No puedo dejarlo solo ni un minuto». ¿Qué componente de la EE refleja?|Sobreimplicación emocional|Hostilidad generalizada|Comentarios críticos|La preocupación excesiva y la sobreprotección son sobreimplicación, que no debe confundirse con calidez.",
      "¿Qué observaron Vaughn y Leff (1976) además de replicar a Brown?|Menos riesgo con medicación|Más riesgo con menos contacto|Menos riesgo con hostilidad|El riesgo crecía con el tiempo de contacto con el familiar de EE alta y era menor con medicación.",
      "¿Qué tienen en común la teoría del doble vínculo y la de la madre esquizofrenógena?|Carecen de apoyo empírico sólido|Explican la mayoría de recaídas|Basan la intervención actual|Ambas culpaban a la familia del origen del trastorno y cargaron a muchas familias con una culpa injusta."
    ],
    inc: [
      "Sobre la emoción expresada|Se mide con la escala de doble vínculo de Bateson|Incluye comentarios críticos y hostilidad|Predice recaída también en la depresión|Se mide con la Entrevista Familiar de Camberwell. El doble vínculo es una teoría etiológica sin apoyo sólido."
    ],
    seq: [],
    cls: [
      "Componente de la emoción expresada|Comentarios críticos: quejas sobre conductas concretas; «se pasa el día en la cama»|Hostilidad: crítica global a la persona; rechazo; «es un vago»|Sobreimplicación: sobreprotección; autosacrificio; «no puedo dejarlo solo»"
    ] },
  { t: "Protección: diagnóstico precoz, adherencia y apoyo",
    tip: "Los factores protectores son las variables sobre las que puede actuar la clínica, sobre todo frente a las recaídas. Acortar la DUP es la medida más estudiada. La adherencia mejora con decisiones compartidas, un estilo motivacional y pautas sencillas. Identificar la firma de recaída permite intervenir antes de que la crisis se complete, y reducir estresores y contar con un entorno cálido protegen.",
    v: [
      "Firma de recaída=Secuencia personal de señales tempranas que precede a una crisis psicótica",
      "Decisión compartida=Acordar fármaco, dosis y pauta, con espacio para hablar de efectos adversos",
      "Liberación prolongada=Formulación inyectable útil cuando la persona la prefiere",
      "Prevención indicada=En la psicosis, la dirigida a personas de alto riesgo clínico",
      "Prevención selectiva=En la psicosis, la dirigida a familiares de personas con psicosis",
      "N-acetilcisteína=Suplemento investigado como coadyuvante, sin recomendación establecida",
      "Funcionamiento premórbido=Su mejor nivel se asocia a mejor evolución, con evidencia menos firme",
      "Abandono de antipsicóticos=Aumenta claramente el riesgo de recaída tras un primer episodio"
    ],
    g: [
      "Acortar la ___ es la medida de protección más estudiada en el curso de la psicosis.|DUP|PANSS|EE",
      "Explorar la ambivalencia sobre la medicación sin imponerse corresponde a un estilo ___.|motivacional|directivo|psicoeducativo",
      "Dormir peor, irritarse y aislarse antes de recaer forman la ___ de recaída de una persona.|firma|fase|curva",
      "La información sobre el cannabis de alta potencia dirigida a adolescentes es prevención ___.|universal|selectiva|indicada",
      "Un entorno cálido, con emoción expresada ___, protege frente a la recaída.|baja|alta|neutra"
    ],
    tf: [
      "La sensación de estar curado, los efectos adversos y el estigma son causas conocidas del abandono de la medicación.|V",
      "Una mayor inteligencia premórbida es un factor protector demostrado y fácil de modificar.|F|Es una asociación con evidencia menos firme y difícil de modificar, y no está claro si protege o refleja menor vulnerabilidad.",
      "La N-acetilcisteína tiene una recomendación establecida como coadyuvante en la psicosis.|F|Se investiga como coadyuvante, pero sin una recomendación establecida.",
      "La mayoría de los factores protectores actúan frente a las recaídas y el deterioro más que frente al primer episodio.|V"
    ],
    q: [
      "Tras su primer episodio, una estudiante anota con su equipo que dormir menos de cinco horas y sentirse observada en la facultad son señales de alarma, y acuerda llamar a su psicóloga si aparecen. ¿Qué estrategia aplica?|Un plan ante su firma de recaída|Una reducción de estresores fijos|Una decisión compartida de dosis|Identifica su secuencia propia de señales tempranas y acuerda qué hacer, lo que permite intervenir antes de la crisis.",
      "Aplicado a la psicosis, el seguimiento de personas de alto riesgo clínico es prevención…|indicada|selectiva|universal|Se dirige a personas que ya muestran signos de riesgo. La selectiva se dirige a familiares o a grupos expuestos.",
      "¿Qué estrategia mejora la adherencia a los antipsicóticos?|Una decisión compartida sobre la pauta|Insistir en las consecuencias de dejarlos|Esperar a que aumente el insight|Mejoran la adherencia la decisión compartida, el estilo motivacional y las pautas sencillas.",
      "¿Por qué protege dejar o reducir el cannabis tras un episodio?|Baja la carga de estrés sobre el umbral|Elimina la vulnerabilidad de la persona|Sustituye a la medicación antipsicótica|En el modelo de vulnerabilidad-estrés, reducir estresores modificables, como el cannabis o la falta de sueño, protege."
    ],
    inc: [
      "Sobre los factores protectores en la psicosis|Las pautas complejas mejoran la adherencia al implicar más|El empleo y los estudios aportan estructura e identidad|La red de amistades favorece la recuperación|Mejoran la adherencia las pautas sencillas, la decisión compartida y el estilo motivacional."
    ],
    seq: [],
    cls: [
      "Nivel de prevención en la psicosis|Universal: información sobre cannabis de alta potencia a adolescentes|Selectiva: familiares de personas con psicosis; grupos expuestos|Indicada: alto riesgo clínico; TCC; tratamiento de la comorbilidad"
    ] }
] },
{ n: 15, t: "Sustancias: dependencia, tolerancia y abstinencia", cap: 6, pir: "alta", mods: [
  { t: "Del abuso y la dependencia al trastorno por consumo",
    tip: "El DSM-5 fusionó abuso y dependencia en un único trastorno por consumo de sustancias: 11 criterios en 12 meses, sin el criterio legal y con el craving. Bastan 2 criterios, y la gravedad es leve (2-3), moderada (4-5) o grave (6 o más). La tolerancia y la abstinencia de un tratamiento médico supervisado no cuentan. La CIE-11 conserva tres niveles: dependencia, patrón nocivo y episodio nocivo.",
    v: [
      "Huérfanos diagnósticos=Personas con uno o dos criterios de dependencia que quedaban sin diagnóstico",
      "Dependencia (CIE-11)=Dos de tres rasgos: alteración del control, prioridad del consumo y rasgos fisiológicos",
      "Patrón nocivo de consumo=Consumo que ya ha dañado la salud propia o a terceros, sin dependencia",
      "Episodio nocivo=Daño aislado, como una intoxicación que acaba en una caída grave",
      "Trastorno por juego=Primera adicción sin sustancia reconocida en el DSM-5",
      "AUDIT=Cribado de la OMS de 10 ítems, con 8 o más como consumo de riesgo",
      "CAST=Cribado del cannabis, con 4 o más como consumo problemático",
      "Gravedad moderada=Trastorno por consumo con 4 o 5 de los 11 criterios del DSM-5"
    ],
    g: [
      "En el DSM-IV, la dependencia exigía al menos ___ de siete criterios.|tres|dos|cuatro",
      "El DSM-5 añadió el ___ a los criterios del trastorno por consumo.|craving|criterio legal|síndrome de abstinencia",
      "El CAGE se considera positivo con ___ o más respuestas afirmativas.|2|3|4",
      "En la CIE-11, los rasgos de dependencia deben darse durante 12 meses o de forma continua durante al menos ___.|un mes|seis meses|una semana",
      "En el DSM-5, el capítulo pasa a llamarse «Trastornos relacionados con sustancias y trastornos ___».|adictivos|impulsivos|compulsivos"
    ],
    tf: [
      "El DSM-5 conserva el abuso como forma leve del trastorno por consumo.|F|Es la trampa típica: fusionó abuso y dependencia en un único trastorno graduado por gravedad.",
      "La tolerancia de un paciente con dolor que toma opioides prescritos bajo supervisión no cuenta como criterio.|V",
      "La investigación confirmó que el abuso era una fase previa y más leve de la dependencia.|F|No se confirmó: muchas personas llegaban a la dependencia sin pasar por el abuso.",
      "La CIE-11 incluye los trastornos por juego y por videojuegos.|V"
    ],
    q: [
      "Una mujer bebe media botella de vino casi cada noche. No logra dejarlo entre semana, discute con su pareja por ello, ha dejado de correr y necesita más vino que hace un año. ¿Qué diagnóstico DSM-5 corresponde?|Trastorno moderado|Trastorno leve|Trastorno grave|Cumple cuatro criterios, y 4 o 5 indican gravedad moderada. Qué la mantiene bebiendo lo dirá el análisis funcional.",
      "¿Qué categoría de la CIE-11 no tiene equivalente en el DSM-IV ni en el DSM-5?|Episodio nocivo de consumo|Dependencia de la sustancia|Trastorno por juego|El episodio nocivo recoge un daño puntual, como una intoxicación con una caída grave.",
      "¿Cuál de estos es uno de los tres rasgos de dependencia de la CIE-11?|Prioridad creciente del consumo|Problemas legales repetidos|Consumo en situaciones de riesgo|Los tres rasgos son la alteración del control, la prioridad creciente del consumo y los rasgos fisiológicos.",
      "¿Qué problema tenía el criterio legal que eliminó el DSM-5?|Dependía de las leyes de cada país|Era el más frecuente en la clínica|Coincidía con el criterio de craving|El criterio legal dependía de las leyes de cada país. Además, el DSM-5 añadió el craving."
    ],
    inc: [
      "Sobre el trastorno por consumo del DSM-5|Se requieren al menos 3 criterios para el diagnóstico|Se diagnostica por sustancia|Incluye especificadores de remisión inicial y continuada|Bastan 2 de los 11 criterios en 12 meses. El umbral de 3 de 7 era el de la dependencia del DSM-IV."
    ],
    seq: [],
    cls: [
      "Sistema diagnóstico|DSM-5: 11 criterios; craving como criterio; gravedad leve, moderada o grave|CIE-11: dependencia; patrón nocivo de consumo; episodio nocivo de consumo"
    ] },
  { t: "Tolerancia, sensibilización y craving",
    tip: "La tolerancia es la necesidad de más dosis para el mismo efecto, y puede ser metabólica, farmacodinámica, cruzada o condicionada. No es necesaria ni suficiente para el diagnóstico y se pierde tras la abstinencia, lo que eleva el riesgo de sobredosis. En la sensibilización del incentivo (Robinson y Berridge, 1993), el «querer» crece aunque el «gustar» no. El craving se dispara con claves, emociones y pequeñas dosis.",
    v: [
      "Tolerancia metabólica=El hígado elimina la sustancia con más rapidez",
      "Tolerancia farmacodinámica=Disminuye la sensibilidad o el número de receptores cerebrales",
      "Tolerancia cruzada=Menor respuesta a otra sustancia que actúa sobre los mismos receptores",
      "Tolerancia condicionada=Atenuación del efecto ligada a las claves habituales del consumo",
      "Sensibilización=Aumento de algunos efectos con la exposición repetida, o tolerancia inversa",
      "Querer=Deseo motivado de consumir, que crece con la sensibilización",
      "Gustar=Placer que produce el consumo, que puede mantenerse o disminuir",
      "Craving=Deseo intenso de consumir, añadido como criterio en el DSM-5"
    ],
    g: [
      "Robinson y Berridge propusieron la teoría de la sensibilización del incentivo en ___.|1993|1985|1983",
      "Quien es tolerante al alcohol responde menos a las ___ porque actúan sobre los mismos receptores.|benzodiacepinas|anfetaminas|opioides",
      "Con el tiempo, en el mantenimiento del consumo gana peso el refuerzo ___.|negativo|positivo|social",
      "Una cerveza que dispara el deseo de cocaína ilustra el craving desencadenado por ___ dosis.|pequeñas|grandes|repetidas",
      "La exposición a señales con prevención de respuesta ha dado resultados ___.|irregulares|excelentes|nulos"
    ],
    tf: [
      "La tolerancia es necesaria para diagnosticar un trastorno por consumo.|F|No es necesaria ni suficiente: un paciente con dolor crónico tratado con opioides la desarrolla sin tener un trastorno.",
      "La pérdida de tolerancia tras salir de prisión explica el riesgo de sobredosis al volver a la dosis previa.|V",
      "Según Robinson y Berridge, el «gustar» aumenta con el consumo repetido y arrastra al «querer».|F|Es al revés: el «querer» crece aunque el «gustar» se mantenga o incluso disminuya.",
      "En terapia, el craving se presenta como una ola que sube, alcanza un pico y baja si no se actúa sobre ella.|V"
    ],
    q: [
      "Un consumidor habitual de heroína sufre una sobredosis con su dosis de siempre al consumir en un lugar desconocido. ¿Qué tipo de tolerancia explica el caso?|Condicionada|Metabólica|Cruzada|Fuera del entorno habitual falta la preparación aprendida para contrarrestar la droga, y la dosis de siempre resulta excesiva.",
      "Un paciente dice: «Ya ni lo disfruto, pero no puedo dejar de buscarlo». ¿Qué concepto lo explica mejor?|Sensibilización del incentivo|Tolerancia farmacodinámica|Refuerzo positivo|Robinson y Berridge distinguen el «querer», que crece, del «gustar», que se mantiene o disminuye.",
      "Un hombre que dejó la cocaína hace dos meses nota el deseo cada viernes al pasar por la calle donde compraba. ¿Qué desencadena su craving?|Una clave condicionada|Un estado emocional|Una pequeña dosis|La calle y el día se asociaron al consumo. Registrar cuándo aparece el deseo es la base de la prevención de recaídas.",
      "¿Por qué se incluyó el craving en el DSM-5?|Es frecuente y predice la recaída|Sustituye al criterio de tolerancia|Solo aparece en la dependencia grave|Se incorporó porque es frecuente, predice la recaída y es un objetivo del tratamiento."
    ],
    inc: [
      "Sobre la tolerancia|Se mantiene intacta tras un periodo largo de abstinencia|Puede ser metabólica, farmacodinámica, cruzada o condicionada|Es una adaptación del organismo a la sustancia|La tolerancia se pierde tras la abstinencia, de ahí el riesgo de sobredosis al volver a la dosis previa."
    ],
    seq: [],
    cls: [
      "Desencadenante del craving|Claves condicionadas: un bar; un olor; una cucharilla; la hora del día|Estados emocionales: estrés; tristeza; enfado|Pequeñas dosis: una cerveza que dispara el deseo de cocaína"
    ] },
  { t: "Intoxicación y síndrome de abstinencia",
    tip: "La intoxicación es un síndrome reversible y específico de cada sustancia por su consumo reciente. La abstinencia aparece al interrumpir o reducir un consumo intenso y prolongado, y sus síntomas suelen ser opuestos a los de la intoxicación. La de alcohol y benzodiacepinas puede causar convulsiones y delirium y exige supervisión médica. El tratamiento distingue desintoxicación, deshabituación y reinserción.",
    v: [
      "Intoxicación=Síndrome reversible y específico por consumo reciente de una sustancia",
      "Síndrome de abstinencia=Síntomas al interrumpir o reducir un consumo intenso y prolongado",
      "Delirium tremens=Delirium por retirada brusca del alcohol tras un consumo intenso",
      "Desintoxicación=Retirada de la sustancia con control de la abstinencia, sobre todo médica",
      "Deshabituación=Tratamiento de los mantenedores del consumo y prevención de recaídas",
      "Reinserción=Recuperar el trabajo, la red social y las actividades",
      "Pupilas contraídas=Signo típico de la intoxicación por opiáceos",
      "Piloerección=Signo de la abstinencia de opiáceos, junto a diarrea y lagrimeo"
    ],
    g: [
      "Cuanto antes llega la sustancia al cerebro, más intenso y ___ es el efecto.|breve|duradero|tardío",
      "La abstinencia de estimulantes tiene un riesgo físico bajo, pero un riesgo emocional y de ___.|suicidio|convulsiones|delirium",
      "El DSM-5 reconoció la abstinencia de cannabis y de ___, aunque para esta no incluye un trastorno por consumo.|cafeína|tabaco|alcohol",
      "En el DSM-5 no hay intoxicación por ___.|tabaco|cafeína|cannabis",
      "La abstinencia de opiáceos en una persona sana es muy molesta, pero rara vez ___.|mortal|dolorosa|reversible"
    ],
    tf: [
      "Los síntomas de abstinencia suelen ser opuestos a los de la intoxicación.|V",
      "La abstinencia de opiáceos es la que más claramente exige supervisión médica por riesgo de convulsiones.|F|Es la de alcohol y benzodiacepinas. La de opiáceos es muy desagradable, pero rara vez amenaza la vida.",
      "Una desintoxicación bien hecha suele bastar para evitar la recaída.|F|Sin deshabituación posterior suele seguirse de recaída. Confundirla con el tratamiento completo es una trampa típica.",
      "El deseo de consumir y el malestar emocional pueden prolongarse mucho más que los síntomas físicos de abstinencia.|V"
    ],
    q: [
      "Un hombre con consumo intenso de alcohol lleva dos días sin beber y presenta confusión, temblor y alucinaciones. ¿Qué debe hacer el psicólogo clínico?|Derivar con urgencia al médico|Iniciar la prevención de recaídas|Aplicar la entrevista motivacional|Confusión, convulsiones o alucinaciones en la retirada del alcohol exigen derivación médica urgente por riesgo de delirium.",
      "¿En qué fase del tratamiento se sitúa casi toda la intervención psicológica?|Deshabituación|Desintoxicación|Reinserción|La deshabituación trata los factores que mantienen el consumo y previene recaídas. La desintoxicación es sobre todo médica.",
      "¿Qué signos sugieren una intoxicación por opiáceos?|Pupilas contraídas y sedación|Pupilas dilatadas y lagrimeo|Hipervigilancia y taquicardia|Las pupilas dilatadas y el lagrimeo son de la abstinencia de opiáceos, y la hipervigilancia, de los estimulantes.",
      "¿Por qué importa en la formulación que alguien consuma para evitar la abstinencia?|Es un mantenedor por refuerzo negativo|Es un mantenedor por refuerzo positivo|Es un castigo que reduce el consumo|Retirar el malestar de la abstinencia refuerza negativamente el consumo. Un castigo, en cambio, lo reduciría."
    ],
    inc: [
      "Sobre la abstinencia de estimulantes|Su principal riesgo médico son las convulsiones|Cursa con agotamiento e hipersomnia|Puede acompañarse de tristeza y más apetito|Su riesgo físico es bajo. Las convulsiones son propias de la abstinencia de depresores como el alcohol."
    ],
    seq: [
      "Fases del tratamiento en la red española|Desintoxicación>Deshabituación>Reinserción"
    ],
    cls: [
      "Grupo de sustancias|Depresoras: alcohol; hipnosedantes|Opiáceos: heroína; opioides de prescripción|Estimulantes: cocaína; anfetaminas"
    ] },
  { t: "Consumo en España y patología dual",
    tip: "Según EDADES 2024, las sustancias más consumidas en España son las legales: el alcohol (76,5 %) y el tabaco (36,8 %). El cannabis es la droga ilegal más extendida, y los hipnosedantes casi lo igualan. ESTUDES 2025 muestra un alcohol muy normalizado en adolescentes. La patología dual es la norma en los servicios, exige distinguir lo inducido de lo independiente y requiere un tratamiento integrado.",
    v: [
      "EDADES=Encuesta del Plan Nacional sobre Drogas en población de 15 a 64 años",
      "ESTUDES=Encuesta sobre consumo en estudiantes de 14 a 18 años",
      "Patología dual=Coexistencia de un trastorno por consumo y otro trastorno mental",
      "Trastorno inducido=Cuadro debido a la sustancia, no independiente de ella",
      "Tratamiento integrado=El mismo equipo o equipos coordinados abordan ambos problemas con un plan único",
      "Tratamiento secuencial=Abordar un trastorno detrás de otro, lo que fragmenta la atención",
      "Hipótesis de la automedicación=Consumir para aliviar otro trastorno, idea que no explica todos los casos",
      "Hipnosedantes=Consumo del 12,0 % en el último año, en gran parte de origen médico"
    ],
    g: [
      "Según EDADES 2024, el ___ de la población bebe a diario.|10,5 %|2,5 %|12,6 %",
      "En ESTUDES 2025, la edad media de inicio en el alcohol es de ___ años.|13,9|15,2|12,4",
      "Según EDADES 2024, el ___ de la población ha consumido cannabis en el último año.|12,6 %|43,7 %|2,5 %",
      "Que los síntomas persistan alrededor de un ___ tras la abstinencia orienta hacia un trastorno independiente.|mes|año|día",
      "En ESTUDES 2025, el ___ de los estudiantes refiere atracones en el último mes.|24,7 %|17,2 %|51,8 %"
    ],
    tf: [
      "Según EDADES 2024, el consumo de hipnosedantes en el último año está muy próximo al de cannabis.|V",
      "La mayoría de las personas que beben cumplen criterios de un trastorno por consumo.|F|Consumir no es tener un trastorno. Aun así, con un consumo tan extendido, un porcentaje pequeño supone un número grande.",
      "El tratamiento secuencial es el abordaje de consenso para la patología dual.|F|El consenso favorece el tratamiento integrado. El secuencial y el paralelo sin coordinación aumentan los abandonos.",
      "En la patología dual, ambos trastornos pueden compartir una vulnerabilidad común.|V"
    ],
    q: [
      "Un hombre presenta ánimo bajo en las semanas siguientes a dejar la cocaína. ¿Qué conviene considerar antes de diagnosticar una depresión mayor?|Que pueda ser abstinencia|Que sea un trastorno dual|Que sea un patrón nocivo|La tristeza es típica de la abstinencia de estimulantes. Orienta a un trastorno independiente que persista alrededor de un mes.",
      "¿Cuál es la droga ilegal más extendida en España según EDADES 2024?|El cannabis|La cocaína|La heroína|El 43,7 % lo ha probado alguna vez, el 12,6 % lo ha consumido en el último año y el 2,5 % a diario.",
      "¿Qué dato orienta hacia un trastorno mental independiente del consumo?|Síntomas previos al consumo|Síntomas solo en la intoxicación|Síntomas que remiten en días|Orienta a un trastorno independiente que los síntomas aparezcan antes del consumo o persistan tras la abstinencia.",
      "Según la escala CAST, ¿qué porcentaje de la población presenta un consumo problemático de cannabis?|Alrededor del 1,4 %|Alrededor del 12,6 %|Alrededor del 2,5 %|El 12,6 % lo ha consumido en el último año y el 2,5 % a diario, pero el consumo problemático ronda el 1,4 %."
    ],
    inc: [
      "Sobre la patología dual|Es una excepción poco frecuente en los servicios|Puede deberse a que el consumo agrave otro trastorno|Exige distinguir lo inducido de lo independiente|Es la norma más que la excepción: el consumo se asocia a depresión, ansiedad, bipolaridad, esquizofrenia, TDAH y grupo B."
    ],
    seq: [],
    cls: [
      "Atención a la patología dual|Integrada: mismo equipo o equipos muy coordinados; plan único|Fragmentada: tratamiento secuencial; tratamiento paralelo sin coordinación"
    ] }
] },
{ n: 16, t: "Tratar y prevenir las adicciones", cap: 6, pir: "alta", mods: [
  { t: "Entrevista motivacional y estadios de cambio",
    tip: "La entrevista motivacional (Miller y Rollnick, 2023) es un estilo colaborativo que refuerza la motivación propia para cambiar ante la ambivalencia. Su espíritu reúne colaboración, aceptación, compasión y empoderamiento, sus habilidades son OARS y sus procesos, vincular, enfocar, evocar y planificar. El modelo transteórico describe cinco estadios, pero asignar la intervención según el estadio no mejora los resultados (West, 2005).",
    v: [
      "Reflejo de corrección=Tendencia del clínico a convencer y corregir, que aumenta la defensa del consumo",
      "Discurso de cambio=Deseo, capacidad, razones, necesidad y compromiso expresados a favor de cambiar",
      "Discurso de mantenimiento=Lo que el paciente dice a favor de seguir como está",
      "OARS=Preguntas abiertas, afirmaciones, reflejos y resúmenes",
      "Aceptación=Respeto por la autonomía y el valor de la persona, sin aprobar el consumo",
      "Evocar=Proceso de la EM que hace aflorar las motivaciones propias",
      "Precontemplación=Estadio en el que no se plantea cambiar en un futuro próximo",
      "West (2005)=Criticó los límites arbitrarios entre estadios y señaló que muchos cambios son súbitos"
    ],
    g: [
      "La cuarta edición de la entrevista motivacional de Miller y Rollnick es de ___.|2023|2013|1983",
      "En el espíritu de la EM, buscar activamente el bienestar del otro es la ___.|compasión|aceptación|colaboración",
      "Dentro de OARS, la habilidad central es el ___.|reflejo|resumen|elogio",
      "Pedir cita en el centro de salud para dejar de beber corresponde al estadio de ___.|preparación|acción|contemplación",
      "En la 4.ª edición de la EM, los procesos pasan a llamarse ___.|tareas|fases|estadios"
    ],
    tf: [
      "La EM exige clasificar primero al paciente en un estadio de cambio.|F|La EM y el modelo transteórico se enseñan juntos, pero son independientes: la EM no requiere clasificar al paciente.",
      "Asignar la intervención según el estadio de cambio ha demostrado mejorar los resultados.|F|No lo ha demostrado. West (2005) criticó además que los límites entre estadios son arbitrarios.",
      "La EM tiene apoyo en conductas adictivas, sobre todo como intervención breve, con efectos en general modestos.|V",
      "Según el modelo transteórico, la recaída es una vuelta a estadios previos.|V"
    ],
    q: [
      "Paciente: «Sé que bebo demasiado, pero es lo único que me relaja». Terapeuta: «Por un lado te preocupa cuánto bebes y, por otro, es tu forma de desconectar». ¿Qué habilidad usa el terapeuta?|Un reflejo de los dos lados|Una pregunta abierta|Una afirmación de fortalezas|Devuelve lo que dice el paciente recogiendo los dos lados de su ambivalencia. El reflejo es la habilidad central.",
      "Un paciente dice: «Tengo que dejarlo, porque los domingos me siento fatal». ¿Qué es?|Discurso de cambio|Discurso de mantenimiento|Reflejo de corrección|Expresa necesidad y una razón para cambiar. El reflejo de corrección es una tendencia del clínico, no del paciente.",
      "Un paciente lleva dos meses sin beber. ¿En qué estadio de Prochaska y DiClemente está?|Acción|Mantenimiento|Preparación|Ha cambiado su conducta recientemente. El mantenimiento se sitúa con más de seis meses de abstinencia.",
      "¿Qué concluyó el Proyecto MATCH (1997) en pacientes con problemas de alcohol?|Mejorías similares con los tres tratamientos|Ventaja clara de la terapia cognitivo-conductual|Mejores resultados al emparejar por perfil|TCC, incremento motivacional y Doce Pasos lograron mejorías parecidas, casi sin interacciones paciente-tratamiento."
    ],
    inc: [
      "Sobre la entrevista motivacional|Su espíritu incluye la confrontación de la negación|Se organiza en vincular, enfocar, evocar y planificar|Busca aumentar el discurso de cambio|Su espíritu es colaboración, aceptación, compasión y empoderamiento. Convencer o corregir suele aumentar la defensa del consumo."
    ],
    seq: [
      "Estadios de Prochaska y DiClemente|Precontemplación>Contemplación>Preparación>Acción>Mantenimiento"
    ],
    cls: [
      "Elemento de la EM|Espíritu: colaboración; aceptación; compasión; empoderamiento|Habilidades OARS: preguntas abiertas; afirmaciones; reflejos; resúmenes|Procesos: vincular; enfocar; evocar; planificar"
    ] },
  { t: "Manejo de contingencias y reforzamiento comunitario",
    tip: "El manejo de contingencias refuerza de forma sistemática la abstinencia verificada. El programa de Higgins, en Vermont, entregaba vales por análisis de orina negativos, con refuerzo inmediato, magnitud creciente y reinicio tras un positivo. Tiene una de las bases empíricas más sólidas (Bolívar et al., 2021). El reforzamiento comunitario de Hunt y Azrin (1973) busca que la vida sin consumo sea más reforzante, y CRAFT trabaja con los familiares.",
    v: [
      "Manejo de contingencias=Reforzamiento sistemático de la abstinencia verificada con vales o premios",
      "Reinicio=Tras un análisis positivo, el vale vuelve a su valor inicial",
      "Magnitud creciente=Cada negativo consecutivo vale más que el anterior y premia las rachas",
      "Conducta objetivo verificable=Análisis de orina, aire espirado o asistencia registrada",
      "Reforzamiento comunitario=Enfoque para que la vida sin consumo sea más reforzante (Hunt y Azrin, 1973)",
      "Muestra de abstinencia=Probar un periodo limitado sin consumir, en lugar de exigirlo para siempre",
      "CRAFT=Entrenamiento de los familiares de alguien que rechaza el tratamiento",
      "Sorteo de premios=Variante más barata del MC por cada análisis negativo"
    ],
    g: [
      "El metaanálisis de Bolívar et al. (2021) sobre el MC reunió ___ estudios.|74|58|101",
      "El programa de vales de Higgins se desarrolló en la Universidad de ___ para la dependencia de cocaína.|Vermont|Harvard|Michigan",
      "En el CRA aplicado al alcohol, un allegado supervisa la toma de ___.|disulfiram|metadona|naloxona",
      "Al principio, los controles del MC deben hacerse varias veces por ___.|semana|mes|trimestre",
      "CRAFT enseña a dejar que el consumo tenga sus consecuencias ___.|naturales|legales|médicas"
    ],
    tf: [
      "En el MC conviene reforzar la abstinencia que el paciente cuenta, para fomentar la confianza.|F|La conducta objetivo debe ser verificable: análisis de orina, aire espirado o asistencia registrada.",
      "Una limitación del MC es la pérdida de efecto al retirar los incentivos.|V",
      "CRAFT recomienda esperar a que la persona «toque fondo» antes de proponerle el tratamiento.|F|En lugar de confrontar o esperar, enseña a reforzar los periodos sin consumo y a proponer el tratamiento en buenos momentos.",
      "El programa de Higgins combinaba CRA con vales y superó al asesoramiento convencional.|V"
    ],
    q: [
      "La madre de un joven que fuma cannabis a diario aprende a compartir buenos ratos con él cuando no ha fumado, a no darle dinero sin control y a proponerle una consulta cuando se queja de no rendir. ¿Qué intervención es?|CRAFT|Manejo de contingencias|Intervención familiar en psicosis|CRAFT entrena a familiares de quien rechaza el tratamiento a reforzar los periodos sin consumo y a proponer ayuda en buenos momentos.",
      "En un programa de vales, un paciente con seis análisis negativos seguidos da uno positivo. ¿Qué ocurre?|El vale vuelve al valor inicial|Se mantiene el valor acumulado|Se le expulsa del programa|El reinicio penaliza el consumo, y el valor se recupera con nuevas abstinencias.",
      "¿Cuál es la lógica del reforzamiento comunitario frente al MC?|Hacer más reforzante la vida sin consumo|Premiar cada análisis de orina negativo|Castigar el consumo con pérdidas|En lugar de premiar directamente la abstinencia, busca que la vida sin consumo resulte más reforzante que con él.",
      "¿Sobre qué consumo obtuvo el MC el mayor efecto en Bolívar et al. (2021)?|Tabaco|Estimulantes|Opioides ilícitos|Los efectos fueron d de 0,78 en tabaco, 0,70 en estimulantes y 0,58 en opioides ilícitos."
    ],
    inc: [
      "Sobre el manejo de contingencias|Los refuerzos se entregan al final del tratamiento|Se basa en el condicionamiento operante|Se integra en programas más amplios|El refuerzo debe ser inmediato, lo más cerca posible de la conducta."
    ],
    seq: [],
    cls: [
      "Enfoque|Manejo de contingencias: vales; reinicio; magnitud creciente; análisis de orina|Reforzamiento comunitario: muestra de abstinencia; búsqueda de empleo; terapia de pareja; disulfiram supervisado"
    ] },
  { t: "Prevención de recaídas y reducción de daños",
    tip: "Marlatt y Gordon (1985) explican la recaída desde una situación de alto riesgo: con afrontamiento sube la autoeficacia, y sin él baja y pesan las expectativas positivas hasta el desliz. El efecto de violación de la abstinencia convierte el desliz en recaída por la disonancia y una atribución interna y global. La reducción de daños disminuye las consecuencias sin exigir abstinencia previa y no se opone al tratamiento.",
    v: [
      "Desliz=Consumo puntual que no supone volver al patrón previo",
      "Recaída=Vuelta al patrón previo de consumo",
      "Violación de la abstinencia (EVA)=Disonancia y atribución interna y global tras un desliz",
      "Decisiones aparentemente irrelevantes=Elecciones que acercan al riesgo sin que lo parezca",
      "Situación de alto riesgo=Emociones negativas, conflictos, presión social o euforia que amenazan el cambio",
      "MBRP=Prevención de recaídas basada en mindfulness (Bowen et al., 2014)",
      "Reducción de daños=Disminuir las consecuencias del consumo sin exigir abstinencia previa",
      "Naloxona=Fármaco para revertir sobredosis de opioides"
    ],
    g: [
      "Si la persona usa una respuesta de afrontamiento, aumenta su ___.|autoeficacia|disonancia|expectativa",
      "Volver a casa por la calle del bar «porque es más corta» es una decisión aparentemente ___.|irrelevante|racional|impulsiva",
      "La MBRP añade la práctica de ___ el craving sin reaccionar automáticamente.|observar|suprimir|evitar",
      "El intercambio de jeringuillas busca prevenir el VIH y la ___.|hepatitis C|tuberculosis|sobredosis",
      "En España, los programas de metadona se extendieron ante la epidemia de heroína y ___.|VIH|hepatitis|cocaína"
    ],
    tf: [
      "El efecto de violación de la abstinencia se debe sobre todo a la falta de motivación del paciente.|F|Es la trampa típica: se debe a la disonancia y a una atribución interna y global del desliz.",
      "Un momento eufórico en el que «apetece celebrar» puede ser una situación de alto riesgo.|V",
      "La reducción de daños se opone al tratamiento porque renuncia a la abstinencia.|F|Mantiene a la persona viva y en contacto con la red asistencial, sin exigir la abstinencia como condición previa.",
      "Los programas de metadona reducen el consumo de opioides ilícitos, la mortalidad y las conductas de riesgo de infección.|V"
    ],
    q: [
      "Tras meses sin beber, un paciente toma una copa en una boda y piensa: «Ya lo he estropeado todo, no tengo fuerza de voluntad». ¿Qué fenómeno puede convertir ese desliz en recaída?|El efecto de violación de la abstinencia|Las decisiones aparentemente irrelevantes|La sensibilización del incentivo|La disonancia y la atribución interna y global del fallo llevan al típico «para qué parar ahora».",
      "Según Marlatt y Gordon, ¿qué diferencia hay entre desliz y recaída?|El desliz es un consumo puntual|La recaída es un consumo puntual|El desliz es una vuelta al patrón|La recaída es la vuelta al patrón previo de consumo. Confundirla con el desliz es una trampa típica.",
      "¿Qué incluye un plan ante el desliz?|Qué hacer, a quién llamar y cómo aprender|Volver a la desintoxicación médica|Exigir abstinencia completa al instante|Se prepara qué hacer, a quién llamar y cómo verlo como un error del que aprender.",
      "¿Qué es la naloxona en el marco de la reducción de daños?|Un fármaco que revierte sobredosis|Un sustitutivo para mantenimiento|Un aversivo que se toma con alcohol|Revierte sobredosis de opioides. El mantenimiento se hace con metadona o buprenorfina."
    ],
    inc: [
      "Sobre la prevención de recaídas|Exige evitar de por vida toda situación de riesgo|Entrena el rechazo de ofrecimientos|Busca un estilo de vida equilibrado|Identifica las situaciones de alto riesgo propias y entrena el afrontamiento para manejarlas."
    ],
    seq: [
      "Modelo de recaída de Marlatt y Gordon|Situación de alto riesgo>Falta de respuesta de afrontamiento>Menor autoeficacia y expectativas positivas>Desliz>Efecto de violación de la abstinencia>Recaída"
    ],
    cls: [] },
  { t: "Factores de riesgo, protección y prevención",
    tip: "Hawkins, Catalano y Miller (1992) ordenaron los factores de riesgo y protección por ámbitos, con un riesgo acumulativo. El modelo de desarrollo social atribuye la protección al vínculo con grupos prosociales. La prevención puede clasificarse en primaria, secundaria y terciaria, o en universal, selectiva e indicada (Gordon, 1983). Informar o asustar apenas cambia la conducta, y funcionan mejor las habilidades, la corrección de la sobreestimación y la implicación familiar.",
    v: [
      "Riesgo acumulativo=Cuantos más factores coinciden, mayor es la probabilidad del problema",
      "Modelo de desarrollo social=El vínculo con grupos prosociales protege porque transmite sus normas",
      "Hawkins, Catalano y Miller (1992)=Ordenaron por ámbitos los factores de riesgo y protección del consumo adolescente",
      "Vinculación escolar=Factor de protección del ámbito de los iguales y la escuela",
      "Prevención indicada=Para personas con consumos de riesgo o primeros problemas sin trastorno",
      "Prevención terciaria=Reducir las consecuencias cuando el problema ya existe",
      "Medidas ambientales=Edad mínima de venta, impuestos y límites a la publicidad",
      "Estrategia Nacional sobre Adicciones=Plan 2017-2024 que incluyó por primera vez las adicciones sin sustancia"
    ],
    g: [
      "La clasificación universal, selectiva e indicada procede de ___ (1983).|Gordon|Hawkins|Mrazek",
      "Detectar un problema e intervenir pronto es prevención ___ en la clasificación tradicional.|secundaria|primaria|terciaria",
      "Corregir la ___ de cuánto consumen los iguales tiene apoyo como estrategia preventiva.|sobreestimación|infravaloración|normalización",
      "Las normas claras y la supervisión son factores de protección del ámbito ___.|familiar|comunitario|escolar",
      "Las leyes que limitan el acceso son un factor de protección del ámbito ___.|comunitario|familiar|individual"
    ],
    tf: [
      "Los programas que se limitan a informar o asustar cambian los conocimientos, pero apenas la conducta.|V",
      "Un programa para todos los alumnos de 2.º de ESO es prevención selectiva.|F|Dirigirse a toda la población de un ámbito es prevención universal. La selectiva se dirige a grupos con riesgo superior a la media.",
      "Según el modelo de desarrollo social, la prevención funciona mejor cuando se centra en advertir de los riesgos.|F|Funciona mejor cuando refuerza vínculos y oportunidades de participación, no solo cuando advierte de riesgos.",
      "Una crianza muy laxa y una muy autoritaria son ambas factores de riesgo familiares.|V"
    ],
    q: [
      "Un centro de salud detecta con el AUDIT a universitarios con puntuaciones de riesgo y les ofrece una sesión breve de estilo motivacional. ¿Qué nivel de prevención es?|Indicada|Selectiva|Universal|Se dirige a personas que ya muestran consumos de riesgo sin cumplir criterios de trastorno.",
      "¿Qué tipo de prevención es un programa para hijos de personas con alcoholismo?|Selectiva|Indicada|Universal|Se dirige a un grupo con riesgo superior a la media que aún no presenta problemas.",
      "¿Qué estrategia preventiva tiene más apoyo?|Entrenar habilidades e implicar a las familias|Informar con detalle de los daños del consumo|Mostrar las consecuencias más graves del consumo|Informar o asustar cambia conocimientos, pero apenas la conducta. Funcionan mejor las habilidades y la implicación familiar.",
      "Según Hawkins, Catalano y Miller (1992), ¿cómo se combinan los factores de riesgo?|De forma acumulativa|Uno solo basta para explicarlo|Solo cuentan los individuales|Ningún factor aislado explica la adicción: cuantos más factores coinciden, mayor es la probabilidad del problema."
    ],
    inc: [
      "Sobre los factores de protección|La búsqueda de sensaciones protege frente al consumo|La vinculación escolar es un factor protector|Las habilidades de solución de problemas protegen|La búsqueda de sensaciones es un factor de riesgo individual, junto a la impulsividad y la baja percepción del riesgo."
    ],
    seq: [],
    cls: [
      "Nivel de prevención de Gordon|Universal: toda la población de un ámbito; todos los alumnos de 2.º de ESO|Selectiva: grupos con riesgo superior a la media; hijos de personas con alcoholismo|Indicada: adolescentes con atracones frecuentes; universitarios con AUDIT de riesgo"
    ] }
] }
);

SP.register(window.COURSE);
})({});
