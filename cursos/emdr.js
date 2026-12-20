(function(window){
// SAIMAP Psicología · EMDR: fundamentos y protocolo básico
// Contenido alineado con el temario SAIMAP «EMDR: fundamentos y protocolo básico» (v1.0, diciembre de 2026).
// Curso de la ruta de especialización en trauma (no es una asignatura del grado). No capacita para aplicar EMDR.
window.COURSE = {
  id: "emdr",
  title: "EMDR: fundamentos y protocolo básico",
  short: "EMDR",
  area: "Trauma e intervención especializada",
  rutas: { grado: null, pir: null },
  temario: "EMDR-Fundamentos-y-Protocolo-Basico_SAIMAP.pdf",
  capitulos: [
    { n: 1, t: "Antes del EMDR: qué entendemos por trauma", from: 1, to: 2 },
    { n: 2, t: "Del hallazgo al modelo: historia, teoría y pruebas", from: 3, to: 6 },
    { n: 3, t: "El protocolo estándar paso a paso", from: 7, to: 13 },
    { n: 4, t: "Regulación, cuerpo y disociación", from: 14, to: 15 },
    { n: 5, t: "El EMDR en la práctica actual", from: 16, to: 16 }
  ],
  units: []
};

// SAIMAP Psicología · EMDR · Unidades 01–04
window.COURSE.units.push(
{ n: 1, t: "Qué llamamos trauma", cap: 1, pir: "media", mods: [
  { t: "Del acontecimiento a la respuesta",
    tip: "En clínica conviene separar tres planos que el lenguaje cotidiano mezcla: el acontecimiento potencialmente traumático, la respuesta de la persona y el trastorno. Haber vivido un trauma es condición necesaria para el TEPT, pero no suficiente. Por eso las guías sitúan el EMDR como tratamiento del TEPT y de los síntomas postraumáticos importantes, no de cualquier persona expuesta.",
    v: [
      "Acontecimiento potencialmente traumático=Suceso con exposición real o amenazada a muerte, lesión grave o violencia sexual",
      "Respuesta=Reacción de la persona ante el suceso, transitoria o persistente",
      "Trastorno=Cuadro clínico que cumple criterios diagnósticos de duración y deterioro",
      "Malestar transitorio=Reacción que remite en días o semanas sin ayuda especializada",
      "TEPT=Intrusiones, evitación, alteraciones cognitivas y del ánimo e hiperactivación persistentes",
      "Condición necesaria=Papel de la exposición al suceso en el diagnóstico, sin bastar por sí sola",
      "Desenlace más frecuente=Ausencia de cualquier problema clínico tras un suceso grave",
      "Otros cuadros=Depresión, ansiedad o consumo problemático de sustancias, con TEPT o sin él"
    ],
    g: [
      "El adjetivo «potencialmente» indica que el mismo suceso puede dejar huellas ___ en personas distintas.|muy distintas|siempre graves|casi idénticas",
      "Haber vivido un suceso de criterio A es condición ___ para diagnosticar un TEPT.|necesaria|suficiente|irrelevante",
      "Las guías incluyen el EMDR como tratamiento del ___ y de los síntomas postraumáticos clínicamente importantes.|TEPT|duelo|estrés agudo",
      "En la evaluación interesa qué síntomas tiene hoy la persona, cuánto interfieren y qué ___ conserva.|recursos|recuerdos|diagnósticos",
      "En el choque con el camión, Luis y Ana vivieron el mismo acontecimiento, pero no la misma ___.|respuesta|exposición|amenaza"
    ],
    tf: [
      "El desenlace más frecuente tras un suceso grave es no desarrollar ningún problema clínico.|V",
      "Haber estado expuesto a un acontecimiento potencialmente traumático basta para diagnosticar un TEPT.|F|La exposición es necesaria pero no suficiente: hacen falta síntomas con una duración y un deterioro determinados.",
      "Tras un suceso grave pueden aparecer depresión, ansiedad o consumo problemático sin que haya TEPT.|V",
      "El apoyo empírico del EMDR en la ansiedad y la depresión es tan sólido como en el TEPT.|F|Su uso en otros problemas, como la ansiedad o la depresión, tiene un apoyo empírico mucho más desigual."
    ],
    q: [
      "Tres meses después de un choque, Ana no puede subir a un coche y revive la escena casi a diario. Luis, que iba con ella, durmió mal dos semanas y se recuperó. ¿Qué ilustra el caso?|Un mismo suceso con respuestas distintas|Dos sucesos de gravedad diferente|Una exposición directa frente a indirecta|El acontecimiento fue el mismo para ambos. Lo que cambia es la respuesta: transitoria en Luis, persistente en Ana.",
      "«Arrastra un trauma desde niña». ¿Qué plano designa la palabra «trauma» en esta frase?|La herida que dejó|El suceso vivido|El diagnóstico clínico|En el lenguaje cotidiano, «trauma» puede designar el suceso, la herida que deja o un trastorno. Aquí se refiere a la herida.",
      "¿Por qué la evaluación previa a un tratamiento del trauma no se limita a preguntar qué pasó?|Porque importan los síntomas actuales|Porque el suceso no influye en el plan|Porque el criterio A ya no se exige|Interesa sobre todo qué síntomas tiene hoy la persona, cuánto interfieren y qué recursos conserva para afrontarlos.",
      "¿Qué error señala el temario como frecuente al hablar de trauma?|Confundir haber vivido un trauma con tener TEPT|Distinguir el suceso de la respuesta personal|Separar la respuesta transitoria del trastorno|Haber estado expuesto es necesario para el diagnóstico, pero la distancia entre exposición y trastorno es grande."
    ],
    inc: [
      "Sobre los tres planos del trauma|Todo suceso de criterio A acaba produciendo un trastorno|El mismo suceso puede dejar huellas distintas en cada persona|El trastorno exige síntomas con duración y deterioro determinados|En la mayoría de las personas el suceso no deja un trastorno. Por eso se llama «potencialmente» traumático."
    ],
    seq: [],
    cls: [
      "Plano del trauma|Acontecimiento: choque con un camión; agresión con un arma|Respuesta: insomnio durante dos semanas; pensar a menudo en el choque|Trastorno: TEPT a los tres meses; revivir la escena casi a diario"
    ] },
  { t: "El criterio A y sus límites",
    tip: "El DSM-5 y el DSM-5-TR exigen exposición a muerte, lesión grave o violencia sexual, reales o amenazadas, por cuatro vías: directa, como testigo, por conocimiento y por exposición repetida a detalles aversivos. La exposición mediática solo cuenta si es laboral, y la muerte de un allegado debe ser violenta o accidental. El DSM-5 eliminó el requisito de reaccionar con miedo, indefensión u horror.",
    v: [
      "Criterio A=Requisito de exposición a muerte, lesión grave o violencia sexual para diagnosticar TEPT",
      "Exposición directa=Vivir el suceso en primera persona",
      "Testigo presencial=Ver en persona lo que le ocurre a otro",
      "Exposición por conocimiento=Saber que un allegado lo sufrió y, si es una muerte, que fue violenta o accidental",
      "Exposición a detalles aversivos=Contacto repetido o extremo, como el de los equipos de emergencias",
      "Exposición mediática=Solo cuenta para el diagnóstico si forma parte del trabajo",
      "Requisito eliminado del DSM-5=Haber reaccionado con miedo intenso, indefensión u horror",
      "Definición de la CIE-11=Suceso o serie de sucesos de naturaleza extremadamente amenazante u horrible"
    ],
    g: [
      "Saber que un amigo ha muerto de una enfermedad ___ el criterio A.|no cumple|sí cumple|cumple a medias",
      "Ver durante días las noticias de un atentado no cuenta como exposición, salvo que forme parte del ___.|trabajo|duelo|tratamiento",
      "Los agentes que investigan casos de abuso pueden cumplir el criterio A por exposición repetida a ___ aversivos.|detalles|recuerdos|estímulos",
      "Un divorcio muy conflictivo no cumple el criterio A porque no implica muerte, lesión grave ni ___.|violencia sexual|pérdida afectiva|humillación pública",
      "Un cuadro postraumático sin criterio A, por ejemplo tras un acoso escolar prolongado, puede describirse como trastorno de ___.|adaptación|estrés agudo|estrés postraumático"
    ],
    tf: [
      "Saber que un hermano ha muerto en un accidente laboral cumple el criterio A.|V",
      "El DSM-5 exige que la persona haya reaccionado con miedo intenso, indefensión u horror.|F|El DSM-5 eliminó ese requisito: muchas personas que desarrollan TEPT no describen esa reacción inmediata.",
      "La exposición a un suceso a través de imágenes cuenta para el criterio A si forma parte del trabajo.|V",
      "Un despido humillante seguido de síntomas postraumáticos intensos puede diagnosticarse como TEPT.|F|No implica muerte, lesión grave ni violencia sexual. Puede ser grave, pero no es un TEPT según los manuales."
    ],
    q: [
      "Elena vio en su casa, durante días, las noticias de un atentado y desde entonces tiene pesadillas. No trabaja en medios ni en emergencias. ¿Cumple el criterio A?|No, porque la exposición mediática no fue laboral|Sí, porque la exposición fue repetida y extrema|Sí, porque las imágenes mostraban muertes violentas|La exposición a través de medios solo cuenta si forma parte del trabajo. Vista en casa, no cumple el criterio A.",
      "¿Cuál de estas situaciones cumple el criterio A?|Presenciar un atropello mortal en la calle|Saber que un amigo murió de un infarto|Sufrir un despido especialmente humillante|Ser testigo presencial de una muerte cuenta. La muerte natural de un allegado y el despido no implican el tipo de suceso exigido.",
      "¿Qué tensión plantea el criterio A para el EMDR?|Su evidencia procede del TEPT, pero su modelo abarca más|Su modelo exige criterio A y su evidencia no lo exige|Sus guías lo recomiendan sin evaluar el tipo de suceso|La evidencia sólida procede de ensayos con TEPT, pero el PAI sostiene que experiencias sin criterio A también pueden alimentar síntomas.",
      "¿Qué función útil cumple el criterio A, según el temario?|Delimitar el diagnóstico de TEPT|Medir la gravedad de los síntomas|Decidir entre EMDR y TCC|Funciona como puerta de entrada: evita que cualquier malestar intenso tras una experiencia difícil se etiquete como TEPT."
    ],
    inc: [
      "Sobre el criterio A del DSM-5|La muerte de un allegado cuenta aunque sea por enfermedad|Ser testigo presencial de la muerte de otro cumple el criterio|La exposición repetida de los equipos de emergencias puede contar|Si el suceso es la muerte de un familiar o amigo, tiene que haber sido violenta o accidental."
    ],
    seq: [],
    cls: [
      "¿Cumple el criterio A?|Sí: agresión con un arma; atropello mortal presenciado; muerte de un hermano en accidente laboral|No: muerte de un amigo por enfermedad; noticias de un atentado vistas en casa; divorcio conflictivo"
    ] },
  { t: "«Trauma con T» y «trauma con t»: utilidad y riesgos",
    tip: "La «T» designa los acontecimientos de criterio A, y la «t», experiencias adversas sin criterio A que dejan huella, como humillaciones o rechazo. La diferencia está en el tipo de suceso, no en cuánto sufre la persona. Ayuda a formular casos y a buscar recuerdos objetivo, pero no es una categoría diagnóstica, favorece el concept creep (Haslam, 2016) y puede sugerir causas no demostradas.",
    v: [
      "«Trauma con T»=Acontecimiento que cumple el criterio A",
      "«Trauma con t»=Experiencia adversa sin criterio A que deja una huella duradera",
      "Concept creep=Extensión de un concepto psicológico a fenómenos nuevos o menos graves",
      "Haslam (2016)=Autor que describió la ampliación progresiva de los conceptos psicológicos",
      "Shapiro (2001, 2018)=Obras en las que aparece la distinción entre las dos formas de trauma",
      "Término descriptivo=Uso recomendado de la «t» dentro de la formulación clínica",
      "Experiencias adversas=Expresión preferible en informes, porque describe sin presuponer",
      "Relación causal no demostrada=Riesgo de suponer que lo ocurrido antes de un síntoma lo causa"
    ],
    g: [
      "La diferencia entre «T» y «t» no está en cuánto sufre la persona, sino en el tipo de ___.|suceso|síntoma|vínculo",
      "La expresión «trauma con t» carece de una definición ___.|operativa|clínica|histórica",
      "Haslam llamó ___ a la tendencia de algunos conceptos psicológicos a extenderse.|concept creep|mission creep|scope drift",
      "En la formación EMDR, la distinción orienta la búsqueda de recuerdos objetivo en la fase ___ del protocolo.|1|3|4",
      "En los informes clínicos es preferible hablar de «experiencias adversas» o de «recuerdos ___».|perturbadores|reprimidos|traumáticos"
    ],
    tf: [
      "Un rechazo repetido de los padres puede doler subjetivamente más que un accidente leve con criterio A.|V",
      "El «trauma con t» es un diagnóstico del DSM-5 menos grave que el TEPT.|F|Es un término clínico sin definición operativa, no una categoría diagnóstica.",
      "Que una experiencia adversa ocurriera antes que un síntoma no prueba que lo cause.|V",
      "Haslam (2016) defendió la «t» como una forma rigurosa de ampliar el concepto de trauma.|F|Haslam describió el concept creep como un riesgo: si todo malestar es «trauma», la palabra pierde capacidad para distinguir."
    ],
    q: [
      "Marta, de 34 años, siente calor en la cara al hablar en reuniones y recuerda que a los 12 años la clase se rió de su error en la pizarra. No ha vivido sucesos de criterio A. En la formación EMDR, ese recuerdo sería…|un «trauma con t minúscula»|un «trauma con T mayúscula»|un TEPT de inicio demorado|Es una experiencia adversa sin criterio A que se asocia a su creencia actual «voy a hacer el ridículo».",
      "¿Qué uso de la expresión «trauma con t» es el recomendable?|Como término descriptivo en la formulación|Como diagnóstico en el informe clínico|Como sinónimo de TEPT leve en la historia|Se recomienda usarla de forma descriptiva, explicitar la experiencia y no confundirla nunca con el TEPT.",
      "¿Cuál de estos es un riesgo de la distinción, según sus críticos?|Que amplía en exceso el concepto de trauma|Que excluye experiencias tempranas del caso|Que obliga a exigir criterio A en la fase 1|Para sus críticos carece de definición operativa, sugiere causas no demostradas y contribuye al concept creep.",
      "¿Con qué encaja la distinción entre «T» y «t», según el temario?|Con el modelo PAI de Shapiro|Con el criterio A del DSM-5-TR|Con la definición de la CIE-11|Según el PAI, cualquier experiencia perturbadora no procesada puede alimentar síntomas presentes, con criterio A o sin él."
    ],
    inc: [
      "Sobre «trauma con T» y «trauma con t»|La «t» designa sucesos de criterio A de menor gravedad|La «t» no tiene una definición operativa consensuada|La «T» corresponde a sucesos que cumplen el criterio A|La «t» designa experiencias adversas que no cumplen el criterio A, no sucesos de criterio A más leves."
    ],
    seq: [],
    cls: [
      "Tipo de experiencia|Con criterio A («T»): agresión; accidente grave; muerte violenta de un ser querido; desastre natural|Sin criterio A («t»): humillación; abandono; acoso sin violencia; fracaso"
    ] },
  { t: "La resiliencia como respuesta más frecuente",
    tip: "La prevalencia vital del TEPT fue del 3,9 % en la población general y del 5,6 % entre los expuestos (Koenen et al., 2017). Galatzer-Levy, Huang y Bonanno (2018) describieron cuatro trayectorias: resiliencia (≈66 %), recuperación (≈21 %), cronicidad (≈11 %) y aparición demorada (≈9 %). La resiliencia no es ausencia total de malestar ni una cualidad fija, y no toda reacción inicial requiere tratamiento especializado.",
    v: [
      "Resiliencia=Síntomas escasos o transitorios con funcionamiento estable desde el principio",
      "Recuperación=Síntomas importantes al inicio que disminuyen de forma gradual en meses",
      "Cronicidad=Síntomas elevados que se mantienen en el tiempo",
      "Aparición demorada=Pocos síntomas al principio que aumentan más adelante",
      "Trayectoria=Patrón de evolución de los síntomas a lo largo del tiempo tras un suceso",
      "Koenen et al. (2017)=Encuestas de la OMS con 71.083 participantes de 24 países",
      "Galatzer-Levy et al. (2018)=Metaanálisis de 54 estudios que identificó cuatro patrones típicos",
      "Prevalencia vital en expuestos=En torno al 5,6 % según las encuestas de la OMS"
    ],
    g: [
      "En las encuestas de la OMS, la prevalencia vital del TEPT en la población general fue del ___.|3,9 %|5,6 %|11 %",
      "La trayectoria de ___ supone síntomas importantes al inicio que disminuyen en los meses siguientes.|recuperación|resiliencia|cronicidad",
      "La guía de la OMS de 2013 no recomienda el EMDR para el ___.|estrés agudo|TEPT en adultos|TEPT crónico",
      "Los porcentajes de las cuatro trayectorias no suman exactamente 100 porque se estimaron ___.|por separado|con un único estudio|con la misma muestra",
      "La trayectoria demorada obliga a no cerrar la ___: quien estaba bien al mes puede necesitar ayuda al año.|puerta|herida|ventana"
    ],
    tf: [
      "La resiliencia implica la ausencia total de malestar tras el suceso.|F|Quien sigue una trayectoria resiliente puede tener pesadillas o irritabilidad unos días y mantener su vida en marcha.",
      "La misma persona puede ser resiliente ante un suceso y no ante otro.|V",
      "La cronicidad es la segunda trayectoria más frecuente, después de la resiliencia.|F|La segunda es la recuperación (≈21 %). La cronicidad ronda el 11 % y la aparición demorada, el 9 %.",
      "La evaluación debe incluir los apoyos sociales, las estrategias de afrontamiento y las experiencias de superación previas.|V"
    ],
    q: [
      "Tras un incendio en un bloque de viviendas, se plantea aplicar un tratamiento del trauma a todos los vecinos. ¿Qué es lo indicado según el temario?|Apoyar, seguir y derivar a quien siga mal|Aplicar EMDR a todos en las primeras semanas|Esperar un año antes de ofrecer cualquier ayuda|Muchos se recuperarán solos. Se informa, se apoya y se deriva a quien mantenga síntomas intensos o empeore pasadas unas semanas.",
      "¿Qué porcentaje aproximado sigue una trayectoria resiliente, según Galatzer-Levy, Huang y Bonanno (2018)?|En torno al 66 %|En torno al 21 %|En torno al 89 %|Alrededor de dos de cada tres personas siguen una trayectoria resiliente tras un suceso potencialmente traumático.",
      "Un bombero estaba bien al mes de un rescate con víctimas, pero al año duerme mal y revive escenas a diario. ¿Qué trayectoria encaja?|Aparición demorada|Recuperación tardía|Cronicidad inicial|Pocos síntomas al principio que aumentan más adelante: es la trayectoria demorada, en torno al 9 %.",
      "¿Qué prevalencia vital del TEPT se halló entre las personas expuestas a algún suceso traumático?|5,6 %|3,9 %|21 %|Koenen et al. (2017) hallaron un 3,9 % en la población general y un 5,6 % entre los expuestos."
    ],
    inc: [
      "Sobre la resiliencia tras un suceso traumático|Es una cualidad fija que se muestra ante todo suceso|Es compatible con pesadillas o irritabilidad unos días|Es la trayectoria más frecuente, no la excepción|No es una cualidad fija: la misma persona puede ser resiliente ante un suceso y no ante otro."
    ],
    seq: [],
    cls: [] }
] },
{ n: 2, t: "Memoria, activación y cuerpo tras el trauma", cap: 1, pir: "media", mods: [
  { t: "Cómo se guarda un recuerdo traumático",
    tip: "Lo característico del TEPT no es olvidar, sino no poder dejar de recordar: recuerdos intrusivos, sensoriales y vividos como presentes. El modelo de doble representación (Brewin, Dalgleish y Joseph, 1996) y el cognitivo de Ehlers y Clark (2000) explican estas características, en paralelo con los recuerdos «almacenados de forma disfuncional» del PAI. La represión completa de sucesos graves no tiene apoyo empírico.",
    v: [
      "Recuerdo intrusivo=Fragmento sensorial del trauma que irrumpe sin buscarlo ante claves parecidas",
      "Reexperimentación=Sentir que el suceso ocurre ahora, no que se recuerda",
      "Representación sensorial=Huella ligada a lo visto y oído que se activa de forma automática",
      "Representación contextual=Huella abstracta que sitúa la experiencia en tiempo, espacio y biografía",
      "Doble representación=Modelo de Brewin, Dalgleish y Joseph (1996) con dos tipos de huella",
      "Sensación de amenaza actual=Núcleo del TEPT para Ehlers y Clark: memoria mal integrada y valoraciones negativas",
      "Valoraciones negativas=Interpretaciones del suceso como «soy débil» o «fue culpa mía»",
      "Clave=Estímulo parecido a algún elemento del suceso que dispara el recuerdo"
    ],
    g: [
      "Según el modelo de doble representación, en el trauma se refuerzan las representaciones sensoriales y se debilitan las ___.|contextuales|perceptivas|emocionales",
      "Para Ehlers y Clark, evitar recordar o vigilar en exceso impide que el recuerdo se ___.|elabore|reprima|active",
      "Lo típico tras un trauma es el recuerdo intrusivo, no la ___.|amnesia|emoción|imagen",
      "El recuerdo ordinario se busca de forma voluntaria, mientras que el intrusivo irrumpe ante ___.|claves|órdenes|esfuerzos",
      "El modelo del TEPT que habla de una sensación de amenaza actual es el de ___.|Ehlers y Clark|Brewin y Joseph|Kozlowska et al."
    ],
    tf: [
      "Los recuerdos intrusivos suelen ser relatos ordenados, con principio y final.|F|Suelen ser fragmentos sensoriales sueltos. El relato ordenado es propio del recuerdo autobiográfico ordinario.",
      "Según el modelo de doble representación, las representaciones contextuales pueden recuperarse de forma voluntaria.|V",
      "La idea de que la mente reprime por completo los sucesos más graves y los conserva intactos carece de apoyo empírico.|V",
      "El modelo de doble representación explica la persistencia del TEPT por las valoraciones negativas y la evitación.|F|Esa explicación es del modelo cognitivo de Ehlers y Clark (2000). Brewin habla de representaciones sensoriales y contextuales."
    ],
    q: [
      "Ana nota el corazón desbocado al oír un frenazo en la calle antes de darse cuenta de que está pensando en su accidente. ¿Qué describe mejor lo ocurrido?|Una intrusión disparada por una clave|Una evocación voluntaria del suceso|Un recuerdo reprimido que retorna|Los recuerdos intrusivos se disparan con claves parecidas al suceso, a menudo sin que la persona sepa por qué se ha sentido mal.",
      "¿Qué rasgo distingue el recuerdo intrusivo del ordinario en cuanto a la sensación temporal?|Se vive como algo que vuelve a pasar|Se vive como algo lejano y atenuado|Se vive sin ninguna emoción asociada|El recuerdo ordinario es algo que pasó. El intrusivo se vive como algo que ocurre «ahora».",
      "¿En qué coinciden la doble representación, el modelo de Ehlers y Clark y el PAI?|En que importa cómo quedó guardado el recuerdo|En que el trauma se olvida y luego se recupera|En que el mecanismo es el movimiento ocular|Los tres sostienen que el problema no es solo lo que pasó, sino cómo quedó guardado y cómo se interpreta hoy.",
      "Según Ehlers y Clark (2000), ¿qué dos procesos generan la sensación de amenaza actual?|Memoria mal integrada y valoraciones negativas|Amnesia del suceso y activación muy baja|Huella contextual fuerte y evitación escasa|Un recuerdo poco elaborado y valoraciones como «fue culpa mía» mantienen la amenaza. La evitación impide que cambien."
    ],
    inc: [
      "Sobre el recuerdo traumático en el TEPT|Lo típico es la amnesia del suceso más grave|Suele aparecer como fragmentos sensoriales|Llega con la emoción intensa del momento|Lo típico es el recuerdo intrusivo. La represión masiva de sucesos completos no tiene apoyo empírico."
    ],
    seq: [],
    cls: [
      "Tipo de recuerdo|Autobiográfico ordinario: se busca de forma voluntaria; relato ordenado; emoción atenuada|Traumático intrusivo: irrumpe ante claves; fragmentos sensoriales; vivido como presente"
    ] },
  { t: "Respuestas de defensa ante la amenaza",
    tip: "Kozlowska et al. (2015) describieron una cascada defensiva que avanza según crece la amenaza y disminuye la posibilidad de escapar: alerta y orientación, lucha o huida, congelación (inmovilidad tensa) y colapso (inmovilidad flácida). Son respuestas automáticas, y entenderlo alivia la culpa de quien se quedó paralizado. La teoría polivagal de Porges ha recibido críticas de fondo (Grossman, 2023) y no debe presentarse como un hecho.",
    v: [
      "Cascada defensiva=Secuencia de respuestas que cambia según crece la amenaza (Kozlowska et al., 2015)",
      "Alerta y orientación=Detenerse y dirigir los sentidos hacia una posible señal de peligro",
      "Lucha o huida=Activación simpática dirigida a escapar o a defenderse",
      "Congelación=Inmovilidad con músculos rígidos, activación alta y conciencia conservada",
      "Colapso=Caída del tono muscular y de la activación, con desconexión o mareo",
      "Respuesta automática=Reacción defensiva que no depende de una decisión consciente",
      "Teoría polivagal=Propuesta de Porges que atribuye las defensas a circuitos del nervio vago",
      "Grossman (2023)=Autor de críticas de fondo a los supuestos de la propuesta de Porges"
    ],
    g: [
      "La congelación también se denomina inmovilidad ___.|tensa|flácida|refleja",
      "La cascada defensiva avanza a medida que crece la amenaza y disminuyen las posibilidades de ___.|escapar|recordar|pensar",
      "En el EMDR, las creencias del tipo «debería haber hecho algo» son cogniciones negativas de ___.|responsabilidad|seguridad física|falta de control",
      "Ante un peligro confirmado aumenta la activación ___, que prepara la lucha o la huida.|simpática|parasimpática|vagal",
      "Las críticas de Grossman (2023) se dirigen a la teoría ___.|polivagal|del apego|de la doble representación"
    ],
    tf: [
      "En la congelación la persona está despierta y percibe lo que ocurre, pero no consigue moverse.|V",
      "El colapso se caracteriza por músculos rígidos y activación simpática elevada.|F|Eso describe la congelación. El colapso implica caída del tono muscular y de la activación, con desconexión.",
      "La teoría polivagal es un hecho establecido que explica las respuestas de defensa.|F|Ha recibido críticas de fondo (Grossman, 2023). Lo prudente es describir las defensas con el modelo de la cascada.",
      "Saber que la inmovilidad es una respuesta defensiva puede aliviar la culpa de quien no reaccionó ante una agresión.|V"
    ],
    q: [
      "Sergio fue atracado a punta de navaja: no pudo gritar ni moverse, tenía los músculos rígidos y era plenamente consciente. Desde entonces se llama cobarde. ¿Qué respuesta mostró?|Congelación|Colapso|Orientación|La congelación combina inmovilidad, tono muscular alto y conciencia. El colapso implica caída del tono.",
      "¿Qué escalón de la cascada corresponde a detenerse y aguzar el oído ante un ruido extraño de noche?|Alerta y orientación|Lucha o huida|Congelación tensa|Ante una posible señal de peligro, el organismo se detiene, aumenta la atención y orienta los sentidos hacia la fuente.",
      "¿Qué posición recomienda el temario respecto a la teoría polivagal?|No presentarla como un hecho establecido|Usarla como base de la cascada defensiva|Descartarla porque Porges no ha replicado|Ha recibido críticas de fondo, a las que Porges ha replicado. Es preferible describir las defensas con el modelo de la cascada.",
      "¿Qué puede ocurrir, según la cascada, cuando la amenaza es extrema e ineludible?|Puede producirse un colapso|Vuelve la alerta inicial|Se refuerza la lucha activa|Puede caer el tono muscular y la activación, con desconexión, embotamiento o mareo: es la inmovilidad flácida."
    ],
    inc: [
      "Sobre las respuestas de defensa|Requieren una decisión consciente|Se comparten con otros mamíferos|Se ordenan según crece la amenaza|Son automáticas: no dependen de una decisión consciente, y por eso la inmovilidad no es un fallo de carácter."
    ],
    seq: [
      "Cascada defensiva según crece la amenaza|Alerta y orientación>Lucha o huida>Congelación o inmovilidad tensa>Colapso o inmovilidad flácida"
    ],
    cls: [] },
  { t: "La ventana de tolerancia",
    tip: "Es un modelo de Siegel (1999), difundido en el campo del trauma por Ogden, Minton y Pain (2006): la franja de activación en la que se puede sentir y pensar a la vez. Por encima está la hiperactivación y por debajo, la hipoactivación. En el EMDR sirve para entender la dosificación y la atención dual, pero es una herramienta didáctica, no una teoría contrastada.",
    v: [
      "Ventana de tolerancia=Franja de activación en la que se puede sentir y pensar a la vez",
      "Hiperactivación=Activación que desborda la capacidad de regularla",
      "Hipoactivación=Caída de la activación con embotamiento y desconexión",
      "Atención dual=Mantener un pie en el recuerdo y otro en el presente",
      "Dosificación=Activar el recuerdo lo bastante para trabajarlo sin desbordar a la persona",
      "Siegel (1999)=Autor que propuso el modelo de la franja de activación tolerable",
      "Ogden, Minton y Pain=Autores que difundieron el modelo en el campo del trauma (2006)",
      "Señal de stop=Recurso que permite interrumpir el procesamiento"
    ],
    g: [
      "La ventana de tolerancia fue difundida en el campo del trauma por Ogden, Minton y Pain en ___.|2006|1999|2013",
      "La ansiedad intensa, el pánico, la ira y las revivencias son señales de ___.|hiperactivación|hipoactivación|regulación",
      "Según la descripción clínica habitual, tras experiencias traumáticas la ventana puede ___.|estrecharse|desaparecer|invertirse",
      "La ventana es una herramienta didáctica y de ___, no una teoría contrastada.|dosificación|diagnóstico|evaluación",
      "Los recursos de la fase ___ ayudan a volver a la ventana.|2|1|4"
    ],
    tf: [
      "Que la ventana se ensanche con el tratamiento es un resultado empírico bien establecido.|F|Es una descripción clínica, no un resultado empírico. La ventana es una herramienta didáctica, no una teoría contrastada.",
      "Llorar con fuerza mientras se sigue respondiendo y se sabe dónde se está puede ser activación dentro de la ventana.|V",
      "El embotamiento, el vacío y la lentitud son señales de hiperactivación.|F|Son señales de hipoactivación, por debajo de la ventana. La hiperactivación se manifiesta con ansiedad, pánico, ira o revivencias.",
      "Usar la ventana como metáfora para explicar al paciente lo que le ocurre se considera razonable.|V"
    ],
    q: [
      "Durante una sesión, Laura deja de responder, mira fijamente al suelo y dice que «no siente nada». ¿Qué indica?|Hipoactivación|Hiperactivación|Activación óptima|Por debajo de la ventana la activación cae y aparecen embotamiento, desconexión o disociación, lo que pide un cambio en la intervención.",
      "¿Qué estatuto atribuye el temario a la ventana de tolerancia?|Herramienta didáctica y de dosificación|Teoría contrastada sobre la regulación|Mecanismo neurobiológico demostrado|Es útil como metáfora y para dosificar. Presentarla como un mecanismo demostrado no es correcto.",
      "¿Qué idea expresa la atención dual?|Evocar el suceso sin perder el presente|Recordar el suceso con los ojos cerrados|Alternar sesiones de recuerdo y descanso|La persona evoca el suceso mientras sigue sabiendo que está en la consulta, acompañada y a salvo.",
      "¿Quién propuso originalmente el modelo de la ventana de tolerancia?|Siegel|Shapiro|Porges|Siegel (1999) lo propuso, y Ogden, Minton y Pain (2006) lo difundieron en el campo del trauma."
    ],
    inc: [
      "Sobre la ventana de tolerancia|Su estrechamiento tras el trauma está demostrado|Dentro de ella se puede sentir y pensar a la vez|Por debajo aparecen embotamiento y desconexión|Que se estreche tras el trauma o se ensanche con el tratamiento es una descripción clínica, no un dato establecido."
    ],
    seq: [],
    cls: [
      "Zona de activación|Hiperactivación: pánico; ira; revivencias; agitación|Ventana de tolerancia: emoción presente; pensamiento claro; contacto con el entorno|Hipoactivación: embotamiento; vacío; lentitud; desconexión"
    ] },
  { t: "Disociación: lo básico que hay que saber",
    tip: "El DSM-5 define la disociación como una alteración o discontinuidad en la integración normal de la conciencia, la memoria, la identidad, la emoción, la percepción, el cuerpo y la conducta. El subtipo disociativo del TEPT exige despersonalización o desrealización persistentes o recurrentes. La disociación debe cribarse, pero no contraindica por sí misma el tratamiento centrado en el trauma (Hoeboer et al., 2020).",
    v: [
      "Disociación=Discontinuidad en la integración normal de conciencia, memoria, identidad y percepción",
      "Despersonalización=Sensación de estar separado de uno mismo o de observarse desde fuera",
      "Desrealización=Sensación de que el entorno es irreal, lejano o como en un sueño",
      "Subtipo disociativo=TEPT con despersonalización o desrealización persistentes o recurrentes",
      "Escala de Experiencias Disociativas=Instrumento para cribar la disociación en la evaluación inicial",
      "Stein et al. (2013)=Encuestas en 16 países: subtipo en el 14,4 % de los TEPT a 12 meses",
      "Hoeboer et al. (2020)=Metaanálisis: la disociación de partida no moderó claramente el resultado",
      "Disociación estructural=Marco de van der Hart, Nijenhuis y Steele con apoyo empírico limitado"
    ],
    g: [
      "Sentir que el propio cuerpo no es real es una forma de ___.|despersonalización|desrealización|amnesia disociativa",
      "En el metaanálisis de White et al. (2022), el subtipo disociativo rondaba el ___ con definiciones amplias.|38 %|14 %|66 %",
      "Conducir por un trayecto conocido sin recordar los últimos kilómetros es una experiencia disociativa ___.|leve y corriente|grave y patológica|típica del subtipo",
      "Adaptar el tratamiento por la disociación no es lo mismo que ___.|excluir|evaluar|cribar",
      "En la mayoría de los estudios del metaanálisis de Hoeboer et al., el nivel medio de disociación era ___.|bajo|alto|extremo"
    ],
    tf: [
      "La disociación es, en sí misma, una contraindicación para el tratamiento centrado en el trauma.|F|Debe cribarse y puede obligar a adaptar el tratamiento, pero adaptar no es excluir (Hoeboer et al., 2020).",
      "La frecuencia del subtipo disociativo depende mucho del tipo de muestra estudiada.|V",
      "El subtipo disociativo del TEPT se define por una amnesia completa del acontecimiento traumático.|F|Se define por despersonalización o desrealización persistentes o recurrentes, además de los síntomas del TEPT.",
      "La teoría de la disociación estructural es influyente en la formación EMDR, pero tiene un apoyo empírico limitado.|V"
    ],
    q: [
      "Un paciente con TEPT cuenta que, desde la agresión, a menudo siente que la calle es borrosa y lejana, como en un sueño. ¿Qué describe?|Desrealización|Despersonalización|Reexperimentación|La desrealización es la extrañeza respecto al entorno. La despersonalización es la extrañeza respecto a uno mismo.",
      "Según Stein et al. (2013), ¿qué frecuencia tenía el subtipo disociativo en encuestas de población?|14,4 % de los TEPT|38 % de los TEPT|5,6 % de los TEPT|Fue el 14,4 % de los casos de TEPT a 12 meses en 16 países. El 38 % procede de un metaanálisis con muestras clínicas.",
      "Paula cuenta que a veces, en una clase aburrida, «desconecta» unos minutos sin que le cause problemas. ¿Cómo se valora?|Disociación leve y corriente|Síntoma del subtipo disociativo|Indicio de disociación grave|Algunas experiencias disociativas leves son corrientes. Es un problema clínico cuando es intensa, frecuente o interfiere en la vida.",
      "¿En qué momentos es relevante la disociación en el EMDR, según el temario?|Al cribar, al procesar y al planificar|Solo en la fase de reevaluación final|Solo en casos de trauma complejo|Conviene cribarla antes, reconocerla si aparece en sesión como hipoactivación y tenerla en cuenta al planificar."
    ],
    inc: [
      "Sobre la disociación y el EMDR|Una disociación grave excluye el EMDR de forma automática|La disociación puede aparecer en sesión como hipoactivación|Conviene cribarla en la evaluación inicial|Una disociación grave obliga a evaluar con más detalle y, a menudo, a adaptar, pero no excluye automáticamente."
    ],
    seq: [],
    cls: [
      "Forma de disociación|Despersonalización: el cuerpo no parece propio; observarse desde fuera; emociones que no parecen reales|Desrealización: entorno irreal; mundo lejano; todo borroso como en un sueño"
    ] }
] },
{ n: 3, t: "Cómo nació el EMDR", cap: 2, pir: "baja", mods: [
  { t: "Francine Shapiro y el relato de 1987",
    tip: "El EMDR es obra de Francine Shapiro (1948–2019). Según su relato, en 1987 notó durante un paseo que unos pensamientos perturbadores perdían fuerza mientras movía los ojos. Es el relato de la autora, cuestionado por Rosen (2023), y un origen anecdótico no dice nada sobre la eficacia. De Wolpe procede solo la escala SUD: atribuirle el EMDR es una trampa típica.",
    v: [
      "Francine Shapiro=Psicóloga estadounidense (1948–2019) creadora del procedimiento",
      "EMDR=Desensibilización y reprocesamiento por movimientos oculares",
      "Relato del paseo=Origen del método según su autora, situado en 1987",
      "Rosen (2023)=Autor que cuestionó el relato fundacional con argumentos sobre las sacadas",
      "Sacadas=Movimientos rápidos de los ojos de un punto a otro",
      "SUD=Escala de perturbación subjetiva procedente de Wolpe",
      "Wolpe=Autor de la desensibilización sistemática, no del EMDR",
      "Intuición clínica=Punto de partida del método, anterior a cualquier teoría"
    ],
    g: [
      "Según su relato, Shapiro tuvo la observación inicial en ___.|1987|1989|1995",
      "De Wolpe procede la escala ___, que el EMDR adoptó para medir el malestar.|SUD|VOC|DES",
      "Rosen (2023) cuestionó el relato del paseo con argumentos fisiológicos sobre las ___.|sacadas|pupilas|fijaciones",
      "El modelo de procesamiento adaptativo se formuló ___ de la observación inicial.|después|antes|a la vez",
      "La eficacia de un tratamiento se juzga con ___, no con su relato de origen.|ensayos|anécdotas|testimonios"
    ],
    tf: [
      "El relato del paseo de 1987 es un hecho comprobado con registros fisiológicos.|F|Es el relato de su autora. Rosen (2023) lo ha cuestionado con argumentos sobre las sacadas.",
      "Un origen anecdótico no dice nada a favor ni en contra de la eficacia de un tratamiento.|V",
      "El EMDR lo desarrolló Wolpe como evolución de la desensibilización sistemática.|F|Es obra de Francine Shapiro. De Wolpe solo procede la escala SUD.",
      "Durante años la discusión sobre el EMDR giró en torno a los movimientos oculares, aunque hoy se sabe que el componente central es otro.|V"
    ],
    q: [
      "Un estudiante afirma en un examen que el EMDR es una técnica de Wolpe porque usa la SUD. ¿Qué error comete?|Confunde el origen de la SUD con el del método|Confunde la SUD con la escala VOC de Shapiro|Confunde a Wolpe con Ellis como autor del EMDR|La SUD procede de Wolpe, pero el procedimiento es de Shapiro. Es una trampa típica de examen.",
      "¿Qué rasgo del momento de origen ayuda a entender la evolución posterior del EMDR?|Partía de una intuición, no de una teoría|Partía de una teoría previa de la memoria|Partía de un ensayo aleatorizado previo|El PAI se formuló después. Además, el foco estaba en los ojos y el procedimiento cambió mucho en poco tiempo.",
      "¿Qué significan las siglas EMDR?|Desensibilización y reprocesamiento por movimientos oculares|Desensibilización y relajación mediante movimientos oculares|Exposición y reestructuración con movimientos oculares|Eye Movement Desensitization and Reprocessing. La R corresponde al reprocesamiento.",
      "El ejemplo de la infusión nocturna que mejora el sueño ilustra que un relato de origen…|no permite aislar la causa del efecto|demuestra la eficacia si se repite|carece siempre de valor clínico|El relato no permite saber si el efecto se debe a la infusión, al ritual o a otros cambios. Importa lo demostrado después."
    ],
    inc: [
      "Sobre el origen del EMDR|Se basó desde el inicio en el modelo PAI|Es obra de la psicóloga Francine Shapiro|El procedimiento cambió mucho en poco tiempo|Partía de una intuición clínica. El modelo de procesamiento adaptativo se formuló después."
    ],
    seq: [],
    cls: [] },
  { t: "El estudio de 1989 y sus límites",
    tip: "El primer estudio, presentado como controlado, se publicó en 1989 en el Journal of Traumatic Stress, cuando el método aún se llamaba EMD. Incluyó a 22 personas con traumas variados que recibieron una sola sesión, con mejoras mantenidas a los tres meses. Sus límites (autora terapeuta y evaluadora, medidas subjetivas como la SUD, muestra pequeña y heterogénea) lo convierten en un estudio preliminar, no en prueba de curación en una sesión.",
    v: [
      "Shapiro (1989)=Primer estudio publicado, en el Journal of Traumatic Stress",
      "EMD=Nombre inicial del método, sin la R final",
      "Evaluación ciega=Quien mide los síntomas no sabe qué tratamiento recibió cada persona",
      "Muestra de 1989=22 personas con recuerdos traumáticos de distinto origen",
      "Seguimiento de 1989=Mejoras en el malestar mantenidas a los tres meses",
      "Medida subjetiva=Cifra que el paciente informa ante el terapeuta, con riesgo de complacencia",
      "Estudio preliminar=Trabajo inicial que sirve para generar hipótesis que otros pongan a prueba",
      "Doble rol de la autora=Ser a la vez terapeuta y evaluadora del resultado"
    ],
    g: [
      "En el estudio de 1989, cada participante recibió ___ de EMD.|una sola sesión|ocho sesiones|doce sesiones",
      "La muestra de Shapiro (1989) la formaban ___ personas.|22|12|54",
      "El estudio de 1989 se publicó en el ___.|Journal of Traumatic Stress|Clinical Psychology Review|Journal of Clinical Psychology",
      "La SUD es útil para guiar una sesión, pero es una medida ___ como único resultado de un estudio.|débil|ciega|objetiva",
      "Los metaanálisis recientes se apoyan en ensayos ___, no en el estudio de 1989.|posteriores|anteriores|de caso único"
    ],
    tf: [
      "En 1989 el procedimiento ya se llamaba EMDR.|F|Se llamaba todavía EMD. La R de reprocesamiento se añadió a principios de los noventa.",
      "La muestra de 1989 incluía excombatientes de Vietnam, personas con abuso sexual infantil y víctimas de agresiones.|V",
      "El estudio de 1989 es la base de los metaanálisis que sitúan hoy el EMDR en las guías.|F|Los metaanálisis se apoyan en ensayos posteriores, aunque muchos siguen teniendo una calidad moderada o baja.",
      "Las limitaciones del estudio de 1989 no lo convierten en inútil como generador de hipótesis.|V"
    ],
    q: [
      "Un profesor prueba un método con su propio grupo, corrige él mismo los exámenes y pregunta a sus alumnos si han aprendido más. ¿Qué limitación de Shapiro (1989) reproduce?|Evaluación no ciega por el propio autor|Muestra de traumas demasiado homogénea|Exceso de sesiones de tratamiento|Como en 1989, quien aplica el método es quien mide el resultado, y la expectativa puede colarse en la medida.",
      "¿Cuál NO figura entre las limitaciones del estudio de 1989?|Un seguimiento de solo una semana|Una muestra pequeña y heterogénea|Medidas subjetivas como la SUD|Las mejoras se mantenían a los tres meses. Los límites fueron el doble rol de la autora, las medidas, la muestra y la sesión única.",
      "¿Por qué la SUD resulta una medida débil como único resultado de un estudio?|La da el paciente al terapeuta que le trató|Mide la creencia positiva, no el malestar|Solo puede aplicarse en una única sesión|Es una cifra que el paciente da en voz alta al terapeuta que le acaba de tratar, con riesgo de complacencia.",
      "¿Qué idea se difundió en parte a partir del estudio de 1989?|Que el EMDR cura en una sesión|Que el EMDR necesita doce sesiones|Que el EMDR es una forma de hipnosis|Un estudio preliminar se presentó como prueba definitiva. NICE (2018) propone en torno a 8–12 sesiones."
    ],
    inc: [
      "Sobre el estudio de Shapiro (1989)|Incluyó evaluadores independientes y ciegos|Aplicó una sola sesión a cada participante|Usó medidas subjetivas como la SUD|La autora fue a la vez terapeuta y evaluadora. La evaluación independiente llegó con ensayos posteriores."
    ],
    seq: [],
    cls: [] },
  { t: "De EMD a EMDR",
    tip: "A principios de los noventa se añadió la R de reprocesamiento: la meta dejó de ser solo desensibilizar y pasó a ser integrar el recuerdo. Se incorporaron la creencia negativa y la positiva, medida con la VOC (1–7), las sensaciones corporales, la estimulación bilateral visual, táctil o auditiva y la estructura de ocho fases y tres vertientes, fijada en el manual de 1995. El nombre conservó el elemento que menos ha resistido el examen empírico.",
    v: [
      "Reprocesamiento=Cambio en el significado y la integración del recuerdo, más allá del malestar",
      "Desensibilizar=Meta inicial del EMD: reducir el malestar que provoca un recuerdo",
      "VOC=Escala de 1 a 7 sobre cuánto se siente verdadera la creencia positiva",
      "Creencia negativa=Idea sobre uno mismo ligada al recuerdo, como «soy culpable»",
      "Estimulación bilateral=Estímulo alterno visual, táctil o auditivo durante la evocación",
      "Manual de 1995=Primera edición que fijó la estructura y la difundió en las formaciones",
      "Shapiro (2018)=Edición más reciente del manual, base de lo que se enseña hoy",
      "Tres vertientes=Recuerdos del pasado, disparadores del presente y situaciones del futuro"
    ],
    g: [
      "La R de EMDR, añadida a principios de los noventa, significa ___.|reprocesamiento|reestructuración|reexperimentación",
      "La escala VOC va de ___.|1 a 7|0 a 10|0 a 100",
      "La estimulación táctil consiste en golpecitos ___.|alternos|simultáneos|continuos",
      "La primera edición del manual de referencia apareció en ___.|1995|1989|2001",
      "En el EMD de 1989, la medida principal era la ___.|SUD|VOC|DES"
    ],
    tf: [
      "El paso de EMD a EMDR fue un cambio cosmético del nombre, sin cambios en el procedimiento.|F|Reflejó otra forma de entender la sesión: componentes cognitivos y corporales, estimulación bilateral y ocho fases.",
      "Con el EMDR, los movimientos oculares dejaron de ser la única forma de estimulación.|V",
      "La VOC mide de 0 a 10 la perturbación que provoca el recuerdo.|F|Eso es la SUD. La VOC mide de 1 a 7 cuánto se siente verdadera la creencia positiva.",
      "Lo que se aplica en el protocolo actual no es «mover los ojos», sino un procedimiento estructurado con atención dual, preparación y cierre.|V"
    ],
    q: [
      "¿Qué componente se incorporó al pasar de EMD a EMDR?|Las sensaciones corporales|La SUD como medida|Los movimientos oculares|Se añadió la localización de las sensaciones corporales. La SUD y los movimientos oculares ya estaban en el EMD de 1989.",
      "¿Qué paradoja señala el temario sobre el nombre EMDR?|Conserva el elemento menos sólido empíricamente|Omite el componente de exposición que lo define|Atribuye a Wolpe un método creado por Shapiro|Los movimientos oculares pueden sustituirse por otras tareas y su aportación específica es, como mucho, moderada.",
      "En un material docente se lee que la creencia «puedo salir adelante» se siente verdadera en un 2 sobre 7. ¿Qué escala se describe?|VOC|SUD|DES|La VOC va de 1 a 7 y mide la validez de la creencia positiva. La SUD va de 0 a 10 y mide la perturbación.",
      "¿Qué estructura organizó el procedimiento tras el paso a EMDR?|Ocho fases y tres vertientes|Tres fases y ocho vertientes|Ocho fases y dos vertientes|Ocho fases, desde la historia clínica hasta la reevaluación, y tres vertientes: pasado, presente y futuro."
    ],
    inc: [
      "Sobre el paso de EMD a EMDR|Se mantuvo la desensibilización como única meta|Se añadió una creencia positiva medida con la VOC|Se incorporó estimulación táctil y auditiva|La meta pasó a ser reprocesar e integrar el recuerdo, no solo reducir el malestar."
    ],
    seq: [],
    cls: [
      "Versión del método|EMD de 1989: solo movimientos oculares; meta de desensibilizar; SUD como única medida|EMDR: estimulación visual, táctil o auditiva; meta de reprocesar e integrar; SUD y VOC"
    ] },
  { t: "Expansión, instituciones y primeras críticas",
    tip: "En los noventa el EMDR se extendió mediante formaciones del EMDR Institute, y después asumieron la acreditación EMDRIA, EMDR Europe y la Asociación EMDR España. Herbert et al. (2000) criticaron la marca, la formación restringida y las explicaciones cambiantes: lo que funciona no es nuevo, y lo nuevo no está claro que añada mucho. Hoy la crítica ha pasado del «¿funciona?» al «¿por qué funciona?», y un curso de fundamentos no capacita para aplicarlo.",
    v: [
      "EMDR Institute=Organización estadounidense desde la que se impartieron las primeras formaciones",
      "EMDRIA=Asociación que asumió la acreditación en Estados Unidos",
      "EMDR Europe=Asociación de acreditación en el ámbito europeo",
      "Asociación EMDR España=Entidad que acredita la formación y a los clínicos en nuestro país",
      "Herbert et al. (2000)=Crítica en Clinical Psychology Review desde la distinción entre ciencia y pseudociencia",
      "Explicaciones cambiantes=Atribuir un resultado negativo a una mala aplicación en vez de revisar la hipótesis",
      "Lewis et al. (2020)=Metaanálisis de 114 ensayos y 8171 participantes con efecto clínicamente importante",
      "Formación estándar europea=Siete días y 10 horas de supervisión clínica con un formador acreditado"
    ],
    g: [
      "Herbert et al. publicaron su crítica en el año ___.|2000|1995|2013",
      "Según Herbert et al., lo que funciona del EMDR parece ser una forma de exposición ___ breve.|imaginal|en vivo|interoceptiva",
      "Herbert et al. publicaron su crítica en la revista ___.|Clinical Psychology Review|Journal of Traumatic Stress|Behaviour Research and Therapy",
      "El metaanálisis de Lewis et al. (2020) incluyó ___ ensayos aleatorizados.|114|54|22",
      "Hoy la crítica se ha desplazado del «¿funciona?» al «¿___ funciona?».|por qué|cuánto|cuándo"
    ],
    tf: [
      "Herbert et al. (2000) negaron que los pacientes tratados con EMDR mejoraran.|F|No lo negaban. Discutían qué producía la mejora: el trabajo con el recuerdo, no lo novedoso.",
      "La expansión clínica del EMDR fue más rápida que la acumulación de pruebas.|V",
      "Completar un curso de fundamentos sobre EMDR capacita para aplicarlo en consulta.|F|La acreditación europea exige ser sanitario habilitado, la formación estándar con supervisión y supervisión posterior.",
      "Lewis et al. (2020) hallaron evidencia sólida de un efecto clínicamente importante tanto para la TCC centrada en el trauma como para el EMDR.|V"
    ],
    q: [
      "Un estudio sobre EMDR da resultados negativos y sus defensores responden que el tratamiento no se aplicó bien, sin revisar la hipótesis. ¿Qué crítica de Herbert et al. ilustra?|Las explicaciones cambiantes|La formación muy restringida|La marca y el marketing|Atribuir los resultados negativos a una mala aplicación, en lugar de revisar la hipótesis, fue una de sus objeciones principales.",
      "¿Qué conclusión de Herbert et al. (2000) sigue considerándose útil?|Lo que no es nuevo funciona y lo nuevo aporta poco|Lo nuevo funciona y lo antiguo ya no aporta nada|Ni lo nuevo ni lo antiguo superan al placebo|Lo eficaz parece el trabajo con el recuerdo. Lo novedoso, los movimientos oculares, aporta poco o algo.",
      "¿Quién acredita la formación y a los clínicos de EMDR en España?|La Asociación EMDR España|El EMDR Institute de EE. UU.|La asociación estadounidense EMDRIA|EMDRIA acredita en Estados Unidos y EMDR Europe en el ámbito europeo. En España lo hace la Asociación EMDR España.",
      "¿Qué exige la acreditación europea, además de ser profesional sanitario habilitado?|Formación estándar y supervisión clínica|Un curso de fin de semana con examen final en línea|Haber recibido EMDR como paciente durante un año|Exige la formación estándar de EMDR Europe (siete días y 10 horas de supervisión) y supervisión posterior."
    ],
    inc: [
      "Sobre las críticas de Herbert et al. (2000)|Negaron que los pacientes con EMDR mejoraran|Criticaron la promoción del método como marca|Objetaron que la formación estaba restringida|No negaban la mejora. Discutían qué la producía y señalaban la marca, la formación restringida y las explicaciones cambiantes."
    ],
    seq: [
      "Hitos del EMDR|Relato del paseo (1987)>Estudio con 22 personas (1989)>Paso de EMD a EMDR>Primera edición del manual (1995)>Crítica de Herbert et al. (2000)>Metaanálisis de Lewis et al. (2020)"
    ],
    cls: [] }
] },
{ n: 4, t: "El modelo de procesamiento adaptativo", cap: 2, pir: "baja", mods: [
  { t: "Redes de memoria y procesamiento adaptativo",
    tip: "El PAI, formulado por Shapiro, supone un sistema innato que tiende a integrar las experiencias en redes de memoria: conjuntos conectados de recuerdos, ideas, emociones y sensaciones. El procesamiento es adaptativo cuando hay integración, resolución de la carga emocional y aprendizaje útil, apoyado en la información adaptativa que la persona ya tiene. Que exista ese sistema específico y que el EMDR lo active es una hipótesis.",
    v: [
      "PAI=Modelo de procesamiento adaptativo de la información, marco teórico del EMDR",
      "Red de memoria=Conjunto conectado de recuerdos, ideas, emociones y sensaciones",
      "Sistema innato de procesamiento=Mecanismo que, según el modelo, tiende a integrar las experiencias",
      "Procesamiento adaptativo=Integración de una experiencia que pierde carga y deja un aprendizaje",
      "Información adaptativa=Saber ya disponible, como que el peligro terminó o que no hubo culpa",
      "Integración=Conexión de la experiencia nueva con lo que ya se sabe",
      "Resolución=Pérdida de la carga emocional desproporcionada del recuerdo",
      "Aprendizaje=Conclusión útil para el futuro que deja la experiencia procesada"
    ],
    g: [
      "Según el PAI, el procesamiento normal consta de integración, resolución y ___.|aprendizaje|evitación|repetición",
      "Que exista un sistema específico de procesamiento innato es una ___ del modelo.|hipótesis|demostración|observación",
      "El PAI aplica la idea de red de memoria a las experiencias ___.|emocionales|semánticas|motoras",
      "El papel de la información adaptativa explica el lugar que ocupan en el protocolo la preparación y la búsqueda de ___.|recursos|culpables|síntomas",
      "Un modelo que lo explica todo corre el riesgo de no ___ nada concreto.|predecir|describir|organizar"
    ],
    tf: [
      "El término «red de memoria» es exclusivo del EMDR.|F|La psicología de la memoria lleva décadas describiendo el conocimiento como redes de conceptos relacionados.",
      "Que las experiencias cotidianas pierdan intensidad con el tiempo es una observación común.|V",
      "Que el EMDR active un sistema innato de procesamiento está demostrado empíricamente.|F|Es una hipótesis del modelo, sin prueba directa. Hay explicaciones alternativas, como la memoria de trabajo.",
      "El PAI se aplica también a experiencias adversas sin criterio A.|V"
    ],
    q: [
      "Tras una mala reunión, Pablo se siente avergonzado, le da vueltas y lo comenta con un amigo. Días después la recuerda sin apenas malestar y piensa «la próxima vez preparo mejor las cifras». En términos del PAI…|la experiencia se ha integrado|el recuerdo quedó disfuncional|la red de memoria se ha borrado|Está conectada con otras, ha perdido carga emocional y aporta un aprendizaje: integración, resolución y aprendizaje.",
      "¿En qué se diferencia el uso de «red de memoria» en el PAI respecto a la psicología de la memoria?|Se aplica a experiencias emocionales|Se aplica solo a conceptos abstractos|Se aplica a la memoria de trabajo|El PAI no habla de cómo se organiza un concepto, sino de cómo se integra una discusión, una pérdida o un susto.",
      "Según el PAI, ¿qué ocurre durante el procesamiento con la información adaptativa?|El recuerdo entra en contacto con ella|Se sustituye por el recuerdo traumático|Se bloquea para evitar la sobrecarga|Según el modelo, el recuerdo perturbador conecta con lo que la persona ya sabe y se transforma.",
      "¿Qué afirmación es una observación común y no una hipótesis del modelo?|Lo cotidiano pierde intensidad con el tiempo|Existe un sistema innato de integración|El EMDR activa el sistema de procesamiento|Que lo cotidiano pierda intensidad se observa a menudo. Que exista un sistema específico y que el EMDR lo active es hipótesis."
    ],
    inc: [
      "Sobre el procesamiento adaptativo según el PAI|Exige olvidar los detalles de la experiencia|Supone integrar la experiencia con lo que ya se sabe|Implica perder la carga emocional desproporcionada|Integrar no es olvidar: la persona sabe lo que pasó y que le incomodó, pero el recuerdo ya no la perturba."
    ],
    seq: [],
    cls: [] },
  { t: "Recuerdos almacenados de forma disfuncional",
    tip: "Según el PAI, una experiencia muy perturbadora puede superar la capacidad de integración y quedar almacenada de forma disfuncional: aislada y con las imágenes, emociones, creencias y sensaciones del momento. Al no conectar con lo que la persona sabe hoy, un disparador la reactiva con su carga original. La creencia negativa se ve como parte del recuerdo no procesado, y por eso la reestructuración verbal pesa menos que en la terapia cognitiva.",
    v: [
      "Recuerdo disfuncional=Recuerdo aislado que conserva imagen, emoción, creencia y sensación del momento",
      "Disparador=Estímulo actual que reactiva un recuerdo no procesado",
      "Aislamiento del recuerdo=Desconexión respecto a las redes de memoria adaptativas",
      "Creencia del momento=Idea sobre uno mismo surgida durante el suceso, como «es culpa mía»",
      "Sensación corporal=Nudo en el estómago o garganta cerrada ligados al recuerdo",
      "Lectura clínica del PAI=La creencia negativa cambia al integrarse el recuerdo, no con argumentos",
      "Brewin (2010)=Recuerdos sensoriales involuntarios frente a recuerdos contextualizados voluntarios",
      "Ehlers y Clark (2000)=Memoria poco elaborada y valoraciones negativas generan amenaza actual"
    ],
    g: [
      "Según el PAI, el problema no es que el recuerdo exista, sino que está ___.|desconectado|reprimido|deformado",
      "En el EMDR, la reestructuración verbal tiene un papel ___ que en la terapia cognitiva.|menor|mayor|idéntico",
      "En el ejemplo del atraco en el portal, los pasos rápidos por la noche actúan como ___.|disparador|recurso|recuerdo objetivo",
      "Para el PAI, «es culpa mía» no se corrige con argumentos, sino que se espera que cambie cuando el recuerdo se ___.|integre|discuta|olvide",
      "Según el PAI, una experiencia muy perturbadora puede superar la capacidad de ___ del sistema.|integración|evitación|atención"
    ],
    tf: [
      "Según el PAI, el recuerdo disfuncional ha tenido contacto con lo que la persona sabe hoy, pero lo rechaza.|F|Al no haberse integrado, no ha tenido contacto con esa información: que el peligro pasó o que la culpa era de otro.",
      "La idea de un recuerdo traumático mal integrado que se reactiva ante claves la comparten el PAI, Brewin y Ehlers y Clark.|V",
      "En el EMDR el terapeuta interviene mucho durante el procesamiento para discutir la creencia negativa.|F|El PAI espera que la creencia cambie al integrarse el recuerdo, por eso el terapeuta interviene poco durante el procesamiento.",
      "Según el PAI, cuando un disparador activa el recuerdo, este aparece como si el tiempo no hubiera pasado.|V"
    ],
    q: [
      "Una mujer atracada hace dos años sabe, pensándolo con calma, que el responsable fue el agresor. Aun así, al oír pasos rápidos de noche siente terror y piensa «tenía que haberlo visto venir». Según el PAI…|el recuerdo sigue almacenado de forma disfuncional|la creencia es un error lógico que hay que discutir|el recuerdo se integró, pero se olvidó lo aprendido|El recuerdo conserva la emoción, la sensación y la creencia del momento, y los pasos actúan como disparador.",
      "¿Qué elemento NO forma parte de lo que conserva un recuerdo disfuncional según el PAI?|La información adaptativa actual|Las emociones del momento original|Las sensaciones corporales vividas|Precisamente no ha tenido contacto con lo que la persona sabe hoy. Conserva imágenes, emociones, creencias y sensaciones.",
      "¿Qué añade el PAI a los modelos de Brewin y de Ehlers y Clark?|Su lectura clínica de la creencia|Una demostración por neuroimagen|Un modelo de la memoria semántica|La creencia negativa se trata como parte del recuerdo no procesado, no como un error de pensamiento que discutir.",
      "¿Por qué el recuerdo disfuncional reaparece con su carga original?|Porque no conectó con lo que se sabe hoy|Porque se repite cada día en la memoria|Porque la persona no lo recuerda a voluntad|Al no integrarse, no ha tenido contacto con la información actual, y aparece como si el tiempo no hubiera pasado."
    ],
    inc: [
      "Sobre el recuerdo almacenado de forma disfuncional|Solo conserva la emoción, no las imágenes|Conserva las creencias surgidas en el momento|Puede reactivarse ante un disparador actual|Conserva las imágenes, las emociones, las creencias y las sensaciones corporales del momento original."
    ],
    seq: [],
    cls: [
      "Elemento del recuerdo disfuncional|Imagen y percepción: la escena del portal; un ruido; un olor|Emoción: miedo; vergüenza; rabia|Creencia: es culpa mía; no puedo hacer nada"
    ] },
  { t: "Pasado, presente y futuro en el modelo",
    tip: "El PAI organiza el tratamiento en tres vertientes: los recuerdos del pasado que sostienen el problema, los disparadores del presente y las situaciones futuras que se anticipan con miedo, abordadas con la plantilla de futuro. El orden habitual empieza por el pasado. La búsqueda de recuerdos tiene límites: no todo síntoma se explica por un recuerdo identificable y el EMDR no debe usarse para «recuperar» recuerdos.",
    v: [
      "Vertiente del pasado=Recuerdos que, según el modelo, son la fuente de la perturbación",
      "Vertiente del presente=Disparadores actuales que reactivan el recuerdo",
      "Vertiente del futuro=Situaciones que la persona anticipa con miedo o evita",
      "Plantilla de futuro=Ensayo imaginado de una situación con la creencia positiva, procesando el malestar",
      "Mapa de la fase 1=Primer recuerdo relacionado con el problema, el peor y el más reciente",
      "Inercia de la evitación=Motivo por el que reducir el malestar no garantiza recuperar la vida",
      "Recuerdos poco fiables=Riesgo de buscar con insistencia un origen en personas sugestionables",
      "Ensayo imaginado=Vía con la que el EMDR atiende la evitación hacia el futuro"
    ],
    g: [
      "En el orden habitual, la plantilla de futuro se trabaja ___.|al final|al principio|en medio",
      "La búsqueda insistente de un origen puede favorecer, en personas ___, la aparición de recuerdos poco fiables.|sugestionables|resilientes|disociadas",
      "Aunque el recuerdo de origen se haya procesado, algunos ___ pueden seguir provocando malestar por sí mismos.|disparadores|recursos|aprendizajes",
      "La plantilla de futuro consiste en imaginar el afrontamiento de una situación concreta con la creencia ___.|positiva|negativa|original",
      "Según el modelo, el pasado se trabaja primero porque es la ___ de la perturbación.|fuente|consecuencia|expresión"
    ],
    tf: [
      "El orden habitual de las vertientes empieza por el presente, que es lo que más molesta al paciente.|F|El orden habitual es pasado, presente y futuro: primero los recuerdos que, según el modelo, sostienen el problema.",
      "Reducir el malestar de un recuerdo no garantiza que la persona recupere su vida, porque la evitación tiene su propia inercia.|V",
      "El EMDR puede usarse para recuperar recuerdos que la persona no tiene.|F|No debe usarse para «recuperar» recuerdos: la búsqueda insistente puede favorecer recuerdos poco fiables.",
      "No todo síntoma actual se explica por un recuerdo identificable.|V"
    ],
    q: [
      "Tras un accidente, Jorge se sobresalta con los frenazos y las sirenas y ha dejado de conducir. En la lógica de las tres vertientes, ¿qué es «volver a coger el coche»?|Una situación de futuro|Un disparador presente|Un recuerdo del pasado|Es una situación que anticipa con miedo y evita, y que el modelo aborda con la plantilla de futuro.",
      "Tras un accidente, un frenazo o una sirena provocan taquicardia al paciente. En el modelo, esos estímulos son…|disparadores presentes|recuerdos del pasado|situaciones futuras|Son estímulos actuales que reactivan el recuerdo no procesado del accidente.",
      "¿Qué recuerdos incluye el mapa de la fase 1, según el temario?|El primero, el peor y el más reciente|El más antiguo, el más leve y el último|Solo el peor y el más reciente|Se elabora con el primer recuerdo relacionado con el problema, el peor y el más reciente.",
      "¿Qué riesgo tiene la búsqueda insistente del origen de un síntoma?|Favorecer recuerdos poco fiables|Reducir la eficacia de la plantilla|Alargar la fase de preparación|En personas sugestionables puede favorecer recuerdos poco fiables. Por eso el EMDR no debe usarse para recuperarlos."
    ],
    inc: [
      "Sobre los límites de la búsqueda de recuerdos en el PAI|Todo síntoma procede de un recuerdo identificable|La búsqueda insistente puede generar recuerdos poco fiables|El EMDR no debe usarse para «recuperar» recuerdos|No todo síntoma actual se explica por un recuerdo identificable, y forzar la búsqueda tiene riesgos en personas sugestionables."
    ],
    seq: [
      "Orden habitual de las vertientes|Recuerdos del pasado>Disparadores del presente>Plantilla de futuro"
    ],
    cls: [
      "Vertiente|Pasado: recuerdo del accidente; humillación en la pizarra|Presente: frenazo en la calle; sirena|Futuro: volver a conducir; hablar en una reunión"
    ] },
  { t: "Qué es hipótesis y qué es dato",
    tip: "El PAI es un modelo clínico útil, no un mecanismo neurobiológico demostrado. Que el EMDR reduzca los síntomas del TEPT es un dato (Lewis et al., 2020), pero eso no demuestra la teoría. Las alternativas, memoria de trabajo y exposición, hacen predicciones comprobables, mientras que el PAI es difícil de falsar. Como un plano del metro, sirve para orientarse, no para medir lo que ocurre en el cerebro.",
    v: [
      "Modelo clínico=Marco que ordena el trabajo terapéutico sin ser un mecanismo demostrado",
      "Falsabilidad=Posibilidad de que una teoría sea refutada por los datos",
      "Hipótesis de memoria de trabajo=Recordar mientras se hace otra tarea vuelve el recuerdo menos vívido",
      "Exposición breve y repetida=Explicación alternativa del efecto basada en el contacto con el recuerdo",
      "Bloqueo=Etiqueta con la que el modelo describe que un paciente no mejora",
      "Plano del metro=Analogía del PAI: orienta, aunque sus distancias no sean reales",
      "Dato sobre el EMDR=Reduce los síntomas del TEPT en adultos (Lewis et al., 2020)",
      "Metáfora convertida en biología=Afirmar sin apoyo que el EMDR «reconecta las redes neuronales»"
    ],
    g: [
      "Que un tratamiento funcione ___ la teoría con la que se explica.|no demuestra|demuestra|refuta del todo",
      "El PAI es difícil de ___ porque casi cualquier resultado encaja en él.|falsar|aplicar|enseñar",
      "El modelo de Ehlers y Clark especifica qué procesos mantienen el trastorno y se ha sometido a pruebas ___.|experimentales|clínicas informales|de neuroimagen",
      "Afirmar que la estimulación bilateral sincroniza los ___ convierte una metáfora en una afirmación biológica sin apoyo.|hemisferios|recuerdos|síntomas",
      "El PAI usa un lenguaje más global y ___, más cómodo en la consulta pero menos preciso.|metafórico|técnico|operativo"
    ],
    tf: [
      "Afirmar que el PAI está demostrado por neuroimagen es un error.|V",
      "La eficacia del EMDR en el TEPT confirma la existencia de un sistema innato de procesamiento adaptativo.|F|Un tratamiento puede funcionar por razones distintas de su teoría, como la memoria de trabajo o la exposición.",
      "La idea de que el recuerdo traumático está mal integrado y se reactiva ante claves es exclusiva del PAI.|F|La comparten otros modelos, como el de Brewin (2010) y el de Ehlers y Clark (2000).",
      "Un modelo clínico puede ser valioso aunque no sea una teoría científica en sentido estricto.|V"
    ],
    q: [
      "En una charla, un ponente afirma que «el EMDR reconecta las redes neuronales del paciente». ¿Cómo valorarlo según el temario?|Es una metáfora presentada como hecho biológico|Es un dato respaldado por metaanálisis recientes|Es una hipótesis compartida con Ehlers y Clark|Convierte la metáfora del PAI en una afirmación biológica sin apoyo. El modelo no describe lo que ocurre en el cerebro.",
      "¿Qué estatuto tiene la afirmación «el EMDR funciona porque activa un sistema innato»?|Hipótesis con explicaciones alternativas|Dato respaldado por Lewis et al. (2020)|Idea compartida con Brewin y con Ehlers|Es una hipótesis del PAI. La memoria de trabajo y la exposición son explicaciones alternativas comprobables.",
      "¿Por qué se considera el PAI difícil de falsar?|Si hay mejora es procesamiento y si no, bloqueo|Porque sus predicciones se refutaron en laboratorio|Porque solo se ha estudiado con neuroimagen|Casi cualquier resultado puede describirse como procesamiento adaptativo si el paciente mejora, y como bloqueo si no.",
      "¿En qué se diferencia el modelo de Ehlers y Clark del PAI, según el temario?|Especifica procesos y se ha puesto a prueba|Predice que no hay que trabajar el recuerdo|Usa un lenguaje más global y metafórico|Ambos predicen cosas parecidas, pero el cognitivo concreta valoraciones, memoria y evitación y se ha contrastado experimentalmente."
    ],
    inc: [
      "Sobre el estatuto científico del PAI|Es un mecanismo cerebral demostrado|Organiza útilmente el trabajo clínico|Es difícil de falsar tal como se formula|Es un modelo clínico, no un mecanismo neurobiológico demostrado."
    ],
    seq: [],
    cls: [] }
] }
);

// SAIMAP Psicología · EMDR · Unidades 05–08
window.COURSE.units.push(
{ n: 5, t: "Por qué podría funcionar: mecanismos", cap: 2, pir: "baja", mods: [
  { t: "La hipótesis de la memoria de trabajo",
    tip: "Que el EMDR reduce los síntomas del TEPT es un dato bastante firme, pero por qué lo hace sigue abierto. La hipótesis de la memoria de trabajo es la que tiene más apoyo experimental: evocar el recuerdo y hacer otra tarea exigente compiten por recursos limitados, el recuerdo se vuelve menos vívido y emotivo y se guarda de nuevo así. Su límite es que muchos datos proceden de voluntarios sanos y de medidas de laboratorio.",
    v: [
      "Memoria de trabajo=Sistema de capacidad limitada que mantiene y manipula información durante segundos",
      "Doble tarea=Evocar el recuerdo mientras otra actividad consume recursos atencionales",
      "Agenda visoespacial=Componente del modelo de Baddeley que sostiene las imágenes",
      "Andrade et al. (1997)=Con voluntarios sanos, imágenes menos vívidas y emotivas al mover los ojos",
      "Van den Hout y Engelhard=Ampliaron la hipótesis a cualquier tarea que grave esos recursos (2012)",
      "Carga intermedia=Nivel de exigencia secundaria con el que se predice el efecto máximo",
      "Curva en U invertida=Relación predicha entre la exigencia de la tarea secundaria y el efecto",
      "Houben et al. (2020)=Metaanálisis de laboratorio: movimientos oculares y otras tareas rinden parecido"
    ],
    g: [
      "Según van den Hout y Engelhard, el recuerdo activado se vuelve a guardar tal como se ha ___ en la sesión.|experimentado|imaginado|relatado",
      "Andrade, Kavanagh y Baddeley (1997) trabajaron con ___, no con pacientes.|voluntarios sanos|veteranos de guerra|niños traumatizados",
      "Si la tarea secundaria es demasiado ___, apenas quita recursos y el recuerdo no cambia.|sencilla|difícil|visual",
      "Contar hacia atrás o dibujar una figura compleja también reducen la ___ y la carga emocional del recuerdo.|viveza|veracidad|duración",
      "Con cada ___ de estimulación, según la hipótesis, el efecto sobre el recuerdo se acumula.|tanda|fase|sesión"
    ],
    tf: [
      "Un tratamiento puede ser eficaz aunque la explicación que se propuso originalmente sea errónea.|V",
      "Según van den Hout y Engelhard (2012), solo las tareas visuales reducen la viveza del recuerdo.|F|En su versión amplia, cualquier doble tarea que grave la memoria de trabajo produce el mismo efecto, sea visual o no.",
      "La hipótesis predice que una tarea secundaria muy difícil produce el efecto máximo.|F|Predice una U invertida: con carga excesiva no se mantiene el recuerdo. El máximo aparece con carga intermedia.",
      "Que el efecto de laboratorio sobre la viveza sea el motor del tratamiento clínico es plausible, pero no está demostrado.|V"
    ],
    q: [
      "En un experimento, una voluntaria evoca un recuerdo personal mientras resta de siete en siete desde cien. Según la hipótesis de la memoria de trabajo, ¿qué se espera?|Que la imagen resulte menos vívida|Que el recuerdo se borre por completo|Que la imagen gane nitidez y detalle|Recordar y calcular compiten por recursos limitados. La imagen se sostiene peor, pero el recuerdo no desaparece.",
      "¿Qué hipótesis sobre el mecanismo del EMDR cuenta con más apoyo experimental?|La de la memoria de trabajo|La de la orientación y el REM|La de la sincronía hemisférica|La apoyan numerosos estudios de laboratorio. La del REM tiene datos compatibles y poca contrastación, y la sincronía hemisférica no tiene apoyo.",
      "¿Cuál es el límite principal de la evidencia a favor de la hipótesis de la memoria de trabajo?|Procede sobre todo de voluntarios sanos|No hace predicciones comprobables|Solo se ha probado con tareas visuales|Medir la viveza de una imagen tras una tarea no equivale a medir la mejoría clínica semanas después.",
      "Según van den Hout y Engelhard (2012), ¿qué paso explica que el cambio perdure?|El recuerdo se guarda de nuevo atenuado|La imagen se sustituye por otra positiva|La amígdala deja de activarse al evocar|El recuerdo activado bajo doble tarea se almacena de nuevo tal como se experimentó, más borroso y menos perturbador."
    ],
    inc: [
      "Sobre la hipótesis de la memoria de trabajo|Predice el efecto máximo con la carga más alta|Se apoya en la capacidad limitada del sistema|Hace predicciones comprobables sobre la carga|El efecto máximo se predice con una carga intermedia. Con carga excesiva no se puede mantener el recuerdo."
    ],
    seq: [
      "Pasos de la hipótesis de la memoria de trabajo|Competencia por recursos limitados>Menor viveza y emotividad al evocar>Nuevo almacenamiento del recuerdo atenuado"
    ],
    cls: [] },
  { t: "Respuesta de orientación y sueño REM",
    tip: "Stickgold (2002) propuso que la estimulación bilateral provoca una y otra vez la respuesta de orientación, lo que induciría un estado parecido al del sueño REM en el que el recuerdo se integra en redes más amplias. Elofsson et al. (2008) describieron cambios compatibles, con activación colinérgica e inhibición simpática, pero compatibilidad no es prueba. La idea de que la estimulación «sincroniza los hemisferios» carece de apoyo.",
    v: [
      "Sueño REM=Fase del sueño con movimientos oculares rápidos que integra experiencias recientes",
      "Respuesta de orientación=Reacción automática que dirige la atención hacia un estímulo nuevo",
      "Stickgold (2002)=Autor de la formulación más elaborada de la hipótesis tipo REM",
      "Hipótesis REM=La reorientación repetida induciría un estado que integra el recuerdo",
      "Elofsson et al. (2008)=Registraron medidas fisiológicas durante sesiones de EMDR",
      "Activación colinérgica=Cambio ligado al sueño REM descrito durante las tandas",
      "Inhibición simpática=Desactivación de la respuesta de alarma, asociada a la relajación",
      "Sincronía hemisférica=Explicación muy difundida y sin evidencia como mecanismo terapéutico"
    ],
    g: [
      "Stickgold propuso que la reorientación repetida induciría un estado cerebral parecido al del sueño ___.|REM|profundo|ligero",
      "Elofsson et al. (2008) describieron cambios coherentes con una activación ___ y una inhibición simpática.|colinérgica|dopaminérgica|noradrenérgica",
      "En laboratorio, los movimientos oculares ___ también producen efecto, lo que cuestiona la sincronía hemisférica.|verticales|horizontales|alternos",
      "Que la estimulación no visual también funcione no descarta la hipótesis REM, pero le resta ___.|especificidad|validez ecológica|potencia estadística",
      "Según Stickgold, el recuerdo dejaría de ser un episodio aislado y se integraría en redes de tipo ___.|semántico|procedimental|sensorial"
    ],
    tf: [
      "Se ha demostrado que durante el EMDR se produce un estado cerebral equivalente al sueño REM.|F|Faltan pruebas directas: no se ha demostrado ese estado ni que sea el que produce la mejoría.",
      "La hipótesis de Stickgold da un papel específico a la estimulación bilateral y encaja con la aparición de asociaciones nuevas durante las tandas.|V",
      "Los datos de Elofsson et al. (2008) prueban que el mecanismo del EMDR es el mismo que el del sueño REM.|F|Son compatibles, no una prueba. La relajación puede deberse a exponerse al recuerdo sin que ocurra nada malo.",
      "Las hipótesis de la memoria de trabajo y de la orientación no se excluyen, aunque la primera tiene mucha más base experimental.|V"
    ],
    q: [
      "Un divulgador afirma que el EMDR «reproduce el sueño REM». ¿Cómo valorarlo según el temario?|Como una hipótesis con poca contrastación|Como un hecho demostrado por neuroimagen|Como una idea refutada por los datos|Stickgold (2002) lo propuso y hay datos fisiológicos compatibles, pero no pruebas directas. No está demostrado ni refutado.",
      "¿Qué dato resta especificidad a la hipótesis de la orientación y el REM?|Que los tonos y golpecitos también funcionan|Que la memoria de trabajo tiene capacidad limitada|Que el sueño REM integra experiencias recientes|Si estímulos no visuales funcionan, los ojos no son específicos. No la descarta, porque cualquier estímulo nuevo provoca orientación.",
      "Según la hipótesis REM, ¿qué efecto se espera de la estimulación bilateral sobre el recuerdo?|Integrarlo en redes de memoria más amplias|Volverlo menos vívido por falta de recursos|Sincronizar su registro en ambos hemisferios|La menor viveza es la predicción de la memoria de trabajo. La hipótesis REM predice la integración en redes más amplias.",
      "¿Qué dato de laboratorio va contra la idea de que la estimulación «sincroniza los hemisferios»?|Los movimientos verticales también surten efecto|Las luces alternas reducen el miedo en ratones|Durante las tandas aparece un patrón de relajación|Una explicación basada en alternar derecha e izquierda encaja mal con que los movimientos verticales también reduzcan la viveza."
    ],
    inc: [
      "Sobre la hipótesis de la orientación y el REM|Supera en apoyo experimental a la de memoria de trabajo|Fue formulada de forma elaborada por Stickgold en 2002|Cuenta con algunos datos fisiológicos compatibles|Es al revés: la memoria de trabajo tiene mucha más base experimental. La hipótesis REM tiene datos compatibles y poca contrastación."
    ],
    seq: [],
    cls: [
      "Hipótesis sobre el mecanismo|Memoria de trabajo: recursos limitados; recuerdo menos vívido; numerosos estudios de laboratorio|Orientación y REM: estado tipo REM; integración en redes amplias; datos fisiológicos compatibles"
    ] },
  { t: "Lo que aportan los estudios cerebrales y animales",
    tip: "Ante cada estudio neurobiológico hay que preguntarse qué se ha medido y en quién. Baek et al. (2019) mostraron en ratones que una estimulación alterna con luces, añadida a la extinción, reducía más el miedo por una vía que va del colículo superior al tálamo mediodorsal y que inhibe la amígdala basolateral. Es un modelo animal de extinción: muestra que la idea no es biológicamente absurda, pero no demuestra el mecanismo del EMDR humano.",
    v: [
      "Baek et al. (2019)=Estudio en ratones publicado en Nature sobre estimulación alterna y miedo",
      "Extinción=Presentar el estímulo temido sin la descarga para que el miedo disminuya",
      "Colículo superior=Estructura del mesencéfalo que orienta la mirada y la atención",
      "Tálamo mediodorsal=Relevo que recibe la señal del colículo e inhibe la amígdala",
      "Amígdala basolateral=Región central en el aprendizaje del miedo, inhibida en el circuito",
      "Modelo animal=Miedo condicionado en ratón, no equivalente a un recuerdo autobiográfico",
      "Bloqueo de la vía=Manipulación con la que la estimulación dejaba de reducir el miedo",
      "Correlato fisiológico=Cambio que acompaña a la mejoría sin probar que la cause"
    ],
    g: [
      "En Baek et al. (2019), la estimulación activaba el colículo superior, que activaba el tálamo ___.|mediodorsal|anterior|pulvinar",
      "El tálamo mediodorsal inhibía la amígdala ___, central en el aprendizaje del miedo.|basolateral|centromedial|cortical",
      "Los estímulos de Baek et al. eran ___ que se encendían a uno y otro lado.|luces|tonos|vibraciones",
      "Baek et al. publicaron su trabajo con ratones en la revista ___.|Nature|Science|Neuron",
      "El procedimiento de Baek et al. se parece más a una ___ con estimulación añadida que al protocolo de ocho fases.|exposición|relajación|hipnosis"
    ],
    tf: [
      "Cuando se bloqueaba la vía hacia el tálamo mediodorsal, la estimulación bilateral dejaba de reducir el miedo.|V",
      "Baek et al. (2019) demostraron el mecanismo por el que funciona el EMDR en personas con TEPT.|F|Es un modelo animal de extinción con luces simples. Muestra que la idea no es absurda, no el mecanismo humano.",
      "El modelo PAI de Shapiro está probado por estudios de neuroimagen.|F|El PAI es un modelo clínico, no un mecanismo demostrado. Los datos fisiológicos acompañan a la mejoría, no prueban su causa.",
      "El colículo superior interviene en la orientación de la mirada y de la atención.|V"
    ],
    q: [
      "Un titular dice: «Un estudio en Nature prueba que el EMDR funciona», y se refiere a Baek et al. (2019). ¿Qué objeción es más pertinente?|Se hizo en ratones con miedo condicionado|No incluyó ninguna estimulación alterna|No encontró ninguna reducción del miedo|Un miedo condicionado en ratón no equivale a un recuerdo traumático autobiográfico, con sus imágenes, creencias y sensaciones.",
      "¿En qué orden pasa la señal en el circuito descrito por Baek et al. (2019)?|Colículo, tálamo y amígdala|Amígdala, tálamo y colículo|Tálamo, colículo y amígdala|La estimulación activa el colículo superior, este activa el tálamo mediodorsal y el tálamo inhibe la amígdala basolateral.",
      "¿Qué permiten concluir los registros fisiológicos de Elofsson et al. (2008)?|Que hay cambios durante las sesiones|Que esos cambios causan la mejoría|Que el EMDR reproduce el sueño REM|Muestran cambios durante las sesiones, pero no permiten saber si causan la mejoría o solo la acompañan.",
      "¿Cuál de estos límites de Baek et al. (2019) se refiere al tipo de estimulación?|Era visual, simple y sin terapeuta|Era un miedo condicionado en ratón|Se aplicó durante sesiones de extinción|Las luces no reproducen el seguimiento de los dedos ni la atención dual. Los otros dos son límites del modelo animal y de extinción."
    ],
    inc: [
      "Sobre Baek et al. (2019)|Reprodujo en ratones el protocolo de EMDR|Usó luces alternas durante la extinción|Identificó una vía que inhibe la amígdala|Era un procedimiento de extinción con estimulación añadida, más parecido a una exposición que a las ocho fases del EMDR."
    ],
    seq: [
      "Circuito descrito por Baek et al. (2019)|Estimulación bilateral con luces>Colículo superior>Tálamo mediodorsal>Inhibición de la amígdala basolateral>Disminución del miedo"
    ],
    cls: [] },
  { t: "¿Hacen falta los movimientos oculares?",
    tip: "Los estudios de desmantelamiento comparan el EMDR completo con una versión sin movimientos oculares. Davidson y Parker (2001, 34 estudios) los consideraron innecesarios, y Lee y Cuijpers (2013, 15 ensayos) hallaron un efecto adicional moderado, d ≈ 0,41 en clínica y mayor en laboratorio. El grueso del efecto parece venir de la exposición imaginal breve y repetida al recuerdo, quizá con reconsolidación, que es una hipótesis en estudio.",
    v: [
      "Estudio de desmantelamiento=Compara el tratamiento completo con una versión sin uno de sus componentes",
      "Davidson y Parker (2001)=Metaanálisis de 34 estudios: movimientos oculares aparentemente innecesarios",
      "Lee y Cuijpers (2013)=Hallaron un efecto adicional moderado, mayor en laboratorio que en clínica",
      "Exposición imaginal breve=Contacto corto, repetido e intermitente con el recuerdo en cada tanda",
      "Reconsolidación=Nuevo almacenamiento de un recuerdo reactivado, que podría incorporar información nueva",
      "Herbert et al. (2000)=Criticaron la promoción comercial y la formación restringida del EMDR",
      "d ≈ 0,41=Efecto añadido de los movimientos oculares en los estudios clínicos",
      "Lateralidad=Alternancia derecha e izquierda, sin apoyo como mecanismo específico"
    ],
    g: [
      "Davidson y Parker (2001) reunieron ___ estudios en su metaanálisis.|34|15|22",
      "Lee y Cuijpers (2013) criticaron que el metaanálisis anterior no ___ los estudios según su tamaño.|ponderaba|replicaba|incluía",
      "Lee y Cuijpers hallaron un efecto adicional en torno a d ≈ 0,41 en los estudios ___.|clínicos|de laboratorio|animales",
      "A diferencia de la exposición prolongada, en el EMDR el contacto con el recuerdo es breve y ___.|intermitente|continuado|detallado",
      "Según Herbert et al. (2000), lo que funciona no es nuevo, y lo nuevo, los ___, aporta poco o algo.|movimientos|recursos|protocolos"
    ],
    tf: [
      "Davidson y Parker (2001) y Lee y Cuijpers (2013) coinciden en que el grueso del efecto existe sin los movimientos oculares.|V",
      "Lee y Cuijpers (2013) concluyeron que los movimientos oculares explican casi todo el efecto del EMDR.|F|Hallaron un efecto adicional moderado, d ≈ 0,41 en clínica. El grueso del efecto existe sin ellos.",
      "La reconsolidación es un mecanismo establecido que explica la mejoría clínica con EMDR.|F|Es una hipótesis en estudio: el recuerdo reactivado podría actualizarse, pero no es un hecho establecido.",
      "Herbert et al. (2000) no niegan la eficacia del EMDR, sino que la sitúan en componentes compartidos con otras terapias centradas en el trauma.|V"
    ],
    q: [
      "Un equipo compara el EMDR completo con una versión idéntica en la que el paciente mantiene la mirada fija en un punto. ¿Qué tipo de estudio es?|De desmantelamiento|De lista de espera|De no inferioridad|Se retira un componente, los movimientos oculares, para ver qué aporta. Si ambas versiones rinden igual, no son necesarios.",
      "¿Qué componente se considera hoy el núcleo más probable del efecto del EMDR?|Evocar el recuerdo con atención dual|La alternancia derecha e izquierda|Inducir un estado de relajación profunda|Evocar el recuerdo de forma breve y repetida es lo que el EMDR comparte con otras terapias centradas en el trauma.",
      "¿Qué crítica hicieron Lee y Cuijpers (2013) al metaanálisis de Davidson y Parker (2001)?|No ponderaba los estudios por su tamaño|Incluía ensayos sin grupo de control|Solo analizaba estudios de laboratorio|Criticaron que no ponderaba los estudios según su tamaño. Su propio análisis halló un efecto añadido moderado.",
      "Según el temario, ¿qué peso tiene la estimulación bilateral en el EMDR?|Menor de lo que sugiere el nombre|Es el ingrediente activo esencial|Es un adorno sin ningún efecto|No es un adorno ni la clave del método: añade un efecto pequeño o moderado, y otras dobles tareas sirven."
    ],
    inc: [
      "Sobre el debate de los movimientos oculares|Solo los movimientos horizontales son eficaces|Otras dobles tareas producen efectos parecidos|Su efecto añadido es como mucho moderado|En laboratorio los movimientos verticales también reducen la viveza del recuerdo, una trampa típica de examen."
    ],
    seq: [],
    cls: [
      "Componente y lo que aporta|Núcleo probable: evocar el recuerdo brevemente; exposición imaginal repetida|Efecto añadido: movimientos oculares; otras dobles tareas|Sin apoyo como mecanismo: lateralidad de la estimulación; sincronía hemisférica"
    ] }
] },
{ n: 6, t: "Qué dice la evidencia", cap: 2, pir: "media", mods: [
  { t: "Eficacia en adultos: los grandes metaanálisis",
    tip: "En adultos con TEPT, el EMDR es eficaz frente a lista de espera o tratamiento habitual: DME −1,23 en Lewis et al. (2020), con calidad GRADE baja. El metaanálisis en red de NICE lo sitúa con la TCC-T entre las intervenciones más eficaces, pero los efectos enormes suelen proceder de estudios pequeños. Importa mucho frente a qué se compara, y la curación en una sesión no tiene apoyo.",
    v: [
      "DME=Diferencia entre grupos expresada en desviaciones típicas",
      "IC 95 %=Margen de incertidumbre de un efecto. Si incluye el cero, no es significativo",
      "Lewis et al. (2020)=Revisión de 114 ensayos aleatorizados con 8171 participantes",
      "GRADE=Sistema que califica la calidad de la evidencia, de alta a muy baja",
      "Metaanálisis en red=Compara muchas intervenciones a la vez, de forma directa e indirecta",
      "Mavranezouli et al. (2020)=Red de NICE con 90 ensayos, 6560 participantes y 22 intervenciones",
      "Umbral clínico ISTSS=DME de 0,80 frente a lista de espera para considerar relevante un efecto",
      "Cuijpers et al. (2020)=76 ensayos: efecto grande frente a controles pasivos y pequeño frente a activos"
    ],
    g: [
      "En Lewis et al. (2020), el EMDR frente a lista de espera o tratamiento habitual obtuvo una DME de ___.|−1,23|−0,17|−2,07",
      "La calidad de esa evidencia, según el sistema GRADE, se calificó como ___.|baja|alta|moderada",
      "En la red de NICE, la DME del EMDR frente a lista de espera bajaba de −2,07 a ___ al exigir al menos 100 participantes.|−1,12|−1,23|−0,49",
      "La revisión Cochrane de ___ (2013) ya situó al EMDR entre las terapias eficaces para el TEPT crónico.|Bisson et al.|Lewis et al.|Cuijpers et al.",
      "En la revisión de Cuijpers et al. (2020), un ___ de los ensayos de EMDR se centraba en el TEPT.|62 %|38 %|90 %"
    ],
    tf: [
      "En Lewis et al. (2020), el intervalo del EMDR es más ancho que el de la TCC-T porque se apoya en menos estudios y participantes.|V",
      "La DME del EMDR frente a lista de espera en Lewis et al. (2020) se apoya en evidencia de calidad alta según GRADE.|F|La calidad se calificó como baja, aunque el efecto fuera grande y superara el umbral clínico.",
      "El propio EMDR Institute señala que la idea de resolver el TEPT en una sesión se atribuye por error a Shapiro.|V",
      "Cuijpers et al. (2020) hallaron un efecto grande del EMDR tanto frente a controles pasivos como activos.|F|Fue grande frente a controles pasivos y pequeño frente a activos, con mucha heterogeneidad y calidad baja."
    ],
    q: [
      "Un ensayo pequeño publica una DME de −2,5 del EMDR frente a lista de espera. ¿Qué lectura es más prudente?|Los estudios pequeños suelen inflar el efecto|Demuestra que el EMDR supera claramente a la TCC-T|Indica que la lista de espera actuó como placebo activo|En la red de NICE, la DME de −2,07 bajaba a −1,12 al limitarse a intervenciones evaluadas con al menos 100 participantes.",
      "En Lewis et al. (2020), ¿qué terapias mostraron evidencia robusta de un efecto clínicamente importante?|Tanto la TCC-T como el EMDR|Solo la TCC centrada en el trauma|Solo el EMDR, por su DME|Los autores concluyeron que hay evidencia robusta de un efecto clínicamente importante para ambas.",
      "¿Qué indica que el IC 95 % de una diferencia incluya el cero?|Que la diferencia no es significativa|Que el efecto es grande pero impreciso|Que el estudio tiene calidad GRADE baja|Si el intervalo incluye el cero, la diferencia puede ser nula. La calidad GRADE es una valoración distinta.",
      "En el metaanálisis en red de NICE (Mavranezouli et al., 2020), ¿qué intervenciones resultaron más eficaces en adultos?|EMDR y TCC-T|EMDR y relajación|TCC-T y fármacos|Ambas destacaron entre 22 intervenciones, con efectos que se mantenían entre uno y cuatro meses después."
    ],
    inc: [
      "Sobre los metaanálisis en adultos|El EMDR destaca sobre las otras terapias|Todas superan con holgura el umbral clínico|Sus intervalos de confianza se solapan mucho|Frente a lista de espera, el EMDR no destaca por encima ni por debajo del resto de terapias centradas en el trauma."
    ],
    seq: [],
    cls: [] },
  { t: "EMDR frente a otras terapias centradas en el trauma",
    tip: "La pregunta clínica relevante es si el EMDR es mejor o peor que una TCC centrada en el trauma. En Lewis et al. (2020), la DME fue −0,17 (IC 95 % de −0,55 a 0,21): el intervalo incluye el cero y no hay diferencia clara. Rothbaum et al. (2005) no hallaron diferencias entre EMDR y exposición prolongada. Las comparaciones con controles activos dan efectos mucho menores que las comparaciones con lista de espera.",
    v: [
      "Control activo=Comparación con otro tratamiento, que da diferencias menores y más informativas",
      "Lista de espera=Control sin tratamiento durante el estudio, que tiende a inflar el efecto",
      "DME −0,17=Diferencia no significativa entre EMDR y TCC-T en Lewis et al. (2020)",
      "Umbral frente a activo=DME de 0,2 que la ISTSS considera relevante frente a otro tratamiento",
      "Rothbaum et al. (2005)=Ensayo con 74 mujeres víctimas de violación: EP, EMDR o lista de espera",
      "EMDR frente a relajación=DME −0,23 no significativa en cuatro estudios, con poca potencia",
      "Falta de potencia=Pocos estudios que pueden no detectar una diferencia real",
      "Riesgo de sesgo=Rasgo de los metaanálisis pequeños que favorecen al EMDR"
    ],
    g: [
      "En Rothbaum et al. (2005), cada terapia constó de ___ sesiones de 90 minutos.|nueve|ocho|doce",
      "La comparación entre EMDR y TCC-T de Lewis et al. (2020) se basó en ___ estudios con 387 personas.|10|11|4",
      "Frente a un tratamiento activo, la ISTSS considera relevante una DME superior a ___.|0,2|0,8|0,5",
      "En Rothbaum et al., EP y EMDR no difirieron al terminar ni a los ___ meses.|seis|doce|tres",
      "Las diferencias entre EMDR y TCC-T pueden pesar en la ___ para un paciente concreto, no en la eficacia.|elección|evaluación|duración"
    ],
    tf: [
      "Algunos metaanálisis pequeños favorecen al EMDR frente a la TCC-T, pero las revisiones más amplias no confirman esa ventaja.|V",
      "La DME de −0,17 entre EMDR y TCC-T indica que el EMDR es ligeramente más eficaz.|F|El IC 95 % va de −0,55 a 0,21 e incluye el cero: no hay diferencia clara en ningún sentido.",
      "La falta de diferencia entre EMDR y relajación en cuatro estudios demuestra que ambos son equivalentes.|F|Con tan pocos estudios puede deberse a falta de potencia. Sí recuerda que los controles activos dan efectos menores.",
      "Si el núcleo del EMDR es una exposición breve con reevaluación del significado, es esperable que rinda como otras terapias centradas en el trauma.|V"
    ],
    q: [
      "Una mujer con TEPT tras un accidente de tráfico pregunta si el EMDR le irá mejor que la terapia cognitiva centrada en el trauma. ¿Qué respuesta se ajusta a la evidencia?|Ambas tienen una eficacia parecida|El EMDR es claramente superior|La terapia cognitiva es superior|La elección dependerá de la disponibilidad de terapeutas formados y de sus preferencias, no de que uno sea claramente superior.",
      "¿Por qué la comparación con lista de espera infla el efecto aparente del EMDR?|Porque el control no recibe tratamiento|Porque el control recibe EMDR reducido|Porque la DME no admite comparaciones|Superar a no tratar es más fácil que superar a otra terapia activa. Por eso importa tanto frente a qué se compara.",
      "¿Qué diferencia entre EMDR y TCC-T señala el temario?|El EMDR usa un contacto breve con el recuerdo|El EMDR acumula más ensayos y participantes|La TCC-T no trabaja el significado del trauma|En el EMDR el contacto es breve e intermitente, y la TCC-T reúne muchos más ensayos. Eso no implica distinta eficacia.",
      "En Rothbaum et al. (2005), ¿qué ocurrió con la EP y el EMDR?|Ambas superaron a la lista de espera|Solo la EP superó a la lista de espera|El EMDR fue superior a los seis meses|Las dos superaron a la lista de espera y no difirieron al terminar el tratamiento ni a los seis meses."
    ],
    inc: [
      "Sobre EMDR frente a TCC-T|Las revisiones amplias dan ventaja al EMDR|La diferencia no alcanza el umbral de la ISTSS|El IC 95 % de la comparación incluye el cero|Las revisiones más amplias y cuidadosas no confirman ventaja. Solo algunos metaanálisis pequeños, con más riesgo de sesgo, la hallan."
    ],
    seq: [],
    cls: [
      "Tipo de comparación|Frente a lista de espera o habitual: DME −1,23; efecto grande; calidad baja|Frente a control activo: TCC-T con DME −0,17; relajación con DME −0,23; EP sin diferencias"
    ] },
  { t: "Niños, adolescentes y poblaciones especiales",
    tip: "En menores, el EMDR parece eficaz frente a no tratar y parecido a la TCC, con evidencia de calidad moderada o baja: pocos ensayos, muestras pequeñas y poco cegamiento. En psicosis, van den Berg et al. (2015) aplicaron EMDR y EP sin estabilización previa, con eficacia y sin más efectos adversos. De Jongh et al. (2016) no hallaron evidencia rigurosa de que una estabilización larga sea necesaria, aunque la selección y la preparación siguen formando parte del protocolo.",
    v: [
      "Rodenburg et al. (2009)=Primer metaanálisis en menores, con siete ensayos favorables al EMDR",
      "Moreno-Alcázar et al. (2017)=Ocho ensayos en menores, efecto moderado de d −0,49 frente a controles",
      "Sutton et al. (2025)=Ocho ensayos y 794 menores, DME de 1,57 con un intervalo muy amplio",
      "Van den Berg (2015)=155 pacientes con psicosis y TEPT tratados con EP, EMDR o lista de espera",
      "De Jongh et al. (2016)=Revisión sin evidencia rigurosa de que una estabilización larga sea necesaria",
      "Cegamiento=Evaluar sin saber el tratamiento asignado, casi ausente en ensayos con menores",
      "Abandono con EMDR=20,0 % en el ensayo con psicosis, frente al 24,5 % con EP",
      "ICr 95 %=Intervalo de Sutton et al., de 0,07 a 3,21, que hace muy imprecisa la cifra"
    ],
    g: [
      "En van den Berg et al. (2015), las terapias de ocho sesiones se aplicaron sin una fase de ___ previa.|estabilización|psicoeducación|medicación",
      "En Moreno-Alcázar et al. (2017), la diferencia entre EMDR y TCC en menores fue de d ___, mínima y no significativa.|−0,09|−0,49|−0,17",
      "En el ensayo con psicosis, la remisión completa al final fue más frecuente con ___.|EP|EMDR|lista de espera",
      "A los ___ meses no había diferencias entre EP y EMDR en el ensayo con psicosis.|12|6|3",
      "La evidencia sobre el EMDR en niños y adolescentes se califica de calidad ___.|moderada o baja|alta o moderada|muy baja"
    ],
    tf: [
      "En Sutton et al. (2025), el efecto frente a lista de espera podía ir de casi nulo a enorme, según su intervalo.|V",
      "El metaanálisis de Rodenburg et al. (2009) reunió siete ensayos con menores y obtuvo resultados contrarios al EMDR.|F|Sus siete ensayos, con 109 menores tratados con EMDR y 100 controles, dieron resultados favorables al EMDR.",
      "De los datos en psicosis y TEPT complejo se deduce que cualquier paciente puede recibir EMDR sin evaluación previa.|F|La selección, la evaluación y la preparación cuidadosas siguen formando parte del protocolo.",
      "Durante años se excluyó a los pacientes con psicosis de las terapias centradas en el trauma por temor a descompensarlos.|V"
    ],
    q: [
      "Un servicio excluye del tratamiento del trauma a un paciente con esquizofrenia y TEPT «para no descompensarlo». ¿Qué dato del temario lo cuestiona?|El ensayo de van den Berg et al. (2015)|El metaanálisis de Rodenburg et al.|La revisión de Moreno-Alcázar et al.|En 155 pacientes con psicosis y TEPT, EP y EMDR sin estabilización fueron eficaces y no aumentaron los efectos adversos.",
      "¿Por qué las guías difieren en cuánto recomiendan el EMDR en menores?|Por la escasez y baja calidad de los ensayos|Porque es inferior a la TCC en esa edad|Porque aumenta los efectos adversos en niños|Hay pocos ensayos, con muestras pequeñas y casi siempre sin cegamiento. En menores, el EMDR rinde de forma parecida a la TCC.",
      "En Moreno-Alcázar et al. (2017), ¿qué efecto mostró el EMDR en menores frente a lista de espera u otros controles?|Moderado, con d de −0,49|Grande, con d de −1,23|Nulo, con d de −0,09|Fue un efecto moderado. La d de −0,09 corresponde a la comparación con la TCC, mínima y no significativa.",
      "En Sutton et al. (2025), ¿qué ocurrió en la comparación con la TCC-T?|No hubo diferencia, con solo dos ensayos|El EMDR fue superior, con una DME de 1,57|La TCC-T resultó claramente superior|La DME de 1,57 corresponde a la comparación con lista de espera o tratamiento habitual. Frente a la TCC-T no hubo diferencia."
    ],
    inc: [
      "Sobre la evidencia en menores|Abundan los ensayos con cegamiento riguroso|El EMDR rinde de forma parecida a la TCC|La calidad de la evidencia es moderada o baja|Hay pocos ensayos, con muestras pequeñas y casi siempre sin cegamiento."
    ],
    seq: [],
    cls: [
      "Población estudiada|Menores: Rodenburg et al. (2009); Moreno-Alcázar et al. (2017); Sutton et al. (2025)|Psicosis y TEPT: van den Berg et al. (2015); abandono del 20,0 % con EMDR|TEPT complejo y disociación: de Jongh et al. (2016)"
    ] },
  { t: "Qué recomiendan las guías clínicas",
    tip: "El EMDR aparece en todas las guías principales, con grados distintos. La OMS (2013) propone considerarlo, pero no para el estrés agudo ni el duelo. NICE (2018) recomienda ofrecerlo a adultos con TEPT de más de tres meses tras un trauma no bélico, y en menores solo si no responden a la TCC-T. ISTSS (2019) y VA/DoD (2023) dan recomendación fuerte, y la APA (2025), condicional, que no equivale a no recomendar.",
    v: [
      "OMS (2013)=Propone considerar TCC-T, EMDR o manejo del estrés, no en estrés agudo ni duelo",
      "NICE (2018)=Ofrecer en adultos con TEPT de más de tres meses tras un trauma no bélico",
      "ISTSS (2019)=Recomendación fuerte en adultos y también en niños y adolescentes",
      "VA/DoD (2023)=Recomendación fuerte en adultos, junto a la EP y el procesamiento cognitivo",
      "APA (2025)=Recomendación condicional en adultos, igual que en su guía de 2017",
      "Recomendación condicional=Opción razonable cuyo balance depende más del caso concreto",
      "8 a 12 sesiones=Orientación de NICE sobre la duración, más si hay varios traumas",
      "Acreditación europea=Profesional sanitario habilitado, formación de EMDR Europe y supervisión"
    ],
    g: [
      "NICE (2018) recomienda el EMDR en menores de 7 a 17 años solo si no responden a la ___.|TCC-T|medicación|psicoeducación",
      "La OMS (2013) no recomienda el EMDR para el estrés agudo ni para el ___.|duelo|insomnio|TEPT complejo",
      "La APA (2025) da al EMDR en adultos una recomendación ___.|condicional|fuerte|en contra",
      "Como orientación, NICE habla de en torno a ___ sesiones, más si hay varios traumas.|8 a 12|1 a 3|20 a 30",
      "NICE recomienda ofrecer EMDR a adultos con TEPT de más de ___ tras un trauma no relacionado con el combate.|tres meses|un mes|seis meses"
    ],
    tf: [
      "La OMS (2013) avala el EMDR como tratamiento de primera línea, incluido el estrés agudo.|F|La OMS dice «considerar», junto a otras opciones, y excluye expresamente el estrés agudo y el duelo.",
      "Una recomendación condicional de la APA equivale a recomendar que no se use el EMDR.|F|Indica una opción razonable cuyo balance de beneficios, calidad de la evidencia y preferencias depende más del caso.",
      "La ISTSS (2019) da recomendación fuerte al EMDR tanto en adultos como en niños y adolescentes.|V",
      "Que el EMDR figure en las guías no significa que cualquier profesional pueda aplicarlo tras leer sobre él.|V"
    ],
    q: [
      "Un compañero sostiene que, como la APA (2025) da al EMDR una recomendación condicional, no debería usarse en adultos. ¿Qué responder?|Que condicional no es una recomendación en contra|Que la APA lo recomienda con fuerza desde 2017|Que la APA solo lo valora en niños y adolescentes|Condicional indica una opción razonable cuyo balance depende más del caso. La APA mantiene ese grado desde 2017.",
      "¿Qué guía da al EMDR una recomendación fuerte en adultos junto a la EP y la terapia de procesamiento cognitivo?|VA/DoD (2023)|APA (2025)|OMS (2013)|La VA/DoD (2023) la da fuerte. La APA (2025) es condicional y la OMS (2013) propone considerarlo.",
      "Según NICE (2018), ¿cuándo se recomienda el EMDR en menores de 7 a 17 años?|Si no responden a la TCC-T|Como primera opción siempre|Solo tras un trauma bélico|En adultos se ofrece tras un trauma no bélico de más de tres meses. En menores, solo si no responden a la TCC-T.",
      "¿Por qué difieren las guías en el grado de recomendación del EMDR?|Ponderan distinto sus ensayos menos numerosos|Unas lo consideran ineficaz frente a lista de espera|Algunas lo restringen al estrés agudo|El EMDR es eficaz, pero tiene menos ensayos y más pequeños que la TCC-T, y cada guía pondera esa limitación de forma distinta."
    ],
    inc: [
      "Sobre las guías clínicas|La OMS (2013) lo recomienda para el duelo|NICE (2018) habla de unas 8 a 12 sesiones|La ISTSS (2019) da recomendación fuerte|La OMS propone considerar el EMDR en el TEPT, pero lo excluye expresamente para el estrés agudo y para el duelo."
    ],
    seq: [],
    cls: [
      "Grado de recomendación del EMDR en adultos|Fuerte: ISTSS (2019); VA/DoD (2023)|Condicional: APA (2025); APA (2017)|Considerar u ofrecer: OMS (2013); NICE (2018)"
    ] }
] },
{ n: 7, t: "El mapa del protocolo: fases, vertientes y estimulación", cap: 3, pir: "baja", mods: [
  { t: "Ocho fases con una lógica común",
    tip: "El protocolo estándar (Shapiro, 2018) consta de ocho fases: historia y plan, preparación, evaluación del objetivo, desensibilización, instalación, examen corporal, cierre y reevaluación. Las fases no equivalen a sesiones y funcionan como un ciclo. Toda sesión termina con un cierre, haya concluido o no el procesamiento. La lógica común procede del modelo de procesamiento adaptativo.",
    v: [
      "Historia y plan=Fase 1: conocer a la persona, valorar si es candidata y elegir recuerdos",
      "Preparación=Fase 2: explicar el método, obtener consentimiento y asegurar recursos",
      "Evaluación del objetivo=Fase 3: activar el recuerdo elegido y medir su perturbación",
      "Desensibilización=Fase 4: procesar el recuerdo con tandas hasta que deje de perturbar",
      "Instalación=Fase 5: reforzar la creencia positiva sobre el recuerdo ya procesado",
      "Examen corporal=Fase 6: comprobar que no quedan sensaciones de malestar",
      "Cierre=Fase 7: devolver a la persona al equilibrio al final de cada sesión",
      "Reevaluación=Fase 8: revisar al inicio de la sesión siguiente qué ha cambiado"
    ],
    g: [
      "El bloque central del protocolo, núcleo del método, va de la fase 3 a la ___.|6|5|7",
      "Las sesiones de EMDR suelen durar entre ___ minutos.|60 y 90|30 y 45|120 y 150",
      "Como las fases no equivalen a sesiones, es más exacto hablar de un ___.|ciclo|bloque|programa",
      "El manual de referencia del protocolo estándar es el de Shapiro (___).|2018|1989|2001",
      "Según la lógica del modelo PAI, las fases 7 y 8 sirven para ___ que el cambio se mantiene.|comprobar|provocar|explicar"
    ],
    tf: [
      "El cierre solo se hace cuando el procesamiento del recuerdo ha terminado.|F|Toda sesión termina con un cierre, haya concluido o no el procesamiento. Es una trampa típica.",
      "Las fases 3 a 7 pueden repetirse dentro de una misma sesión con un recuerdo.|V",
      "Cada fase corresponde a una sesión, de modo que el tratamiento dura ocho sesiones.|F|Las fases no equivalen a sesiones: las fases 1 y 2 pueden ocupar varias, y el número total varía mucho.",
      "Ninguna fase de procesamiento empieza sin que la anterior haya cumplido su función.|V"
    ],
    q: [
      "Lucía terminó la sesión anterior con el malestar todavía alto. Al empezar la siguiente, el terapeuta revisa qué ha cambiado antes de continuar. ¿En qué fase está?|Fase 8, de reevaluación|Fase 3, de evaluación del objetivo|Fase 6, de examen corporal|La reevaluación se hace al inicio de la sesión siguiente. Confundirla con la fase 3 es una trampa típica.",
      "¿Qué fase consiste en comprobar que no quedan sensaciones de malestar al evocar el recuerdo?|La fase 6|La fase 5|La fase 7|Es el examen corporal. La fase 5 refuerza la creencia positiva y la 7 devuelve el equilibrio al final de la sesión.",
      "Según la lógica del modelo PAI, ¿qué se hace en la fase 3?|Acceder al recuerdo de forma controlada|Crear condiciones seguras para activarlo|Identificar los recuerdos que se trabajarán|Identificar es la fase 1 y crear condiciones seguras, la fase 2. La fase 3 accede de forma controlada al recuerdo.",
      "¿Qué fases se sitúan antes de procesar el recuerdo?|Las fases 1 y 2|Las fases 7 y 8|Las fases 3 y 4|Historia y preparación van antes. Las fases 3 a 6 procesan, y la 7 y la 8 sirven para cerrar y comprobar."
    ],
    inc: [
      "Sobre las ocho fases|La fase 8 activa y mide el recuerdo elegido|La fase 5 refuerza la creencia positiva|La fase 2 incluye obtener el consentimiento|Activar y medir el recuerdo es la fase 3. La 8 revisa al inicio de la sesión siguiente qué ha cambiado."
    ],
    seq: [
      "Las ocho fases del protocolo estándar|Historia y plan de tratamiento>Preparación>Evaluación del objetivo>Desensibilización>Instalación>Examen corporal>Cierre>Reevaluación"
    ],
    cls: [
      "Bloque del protocolo|Antes de procesar: historia y plan; preparación|Procesamiento: evaluación del objetivo; desensibilización; instalación; examen corporal|Cerrar y comprobar: cierre; reevaluación"
    ] },
  { t: "Las tres vertientes: pasado, presente y futuro",
    tip: "El tratamiento se organiza en tres vertientes: recuerdos pasados (índice, peor y más reciente), disparadores actuales y plantilla de futuro. Se empieza por el pasado porque, según el modelo PAI, los recuerdos no procesados alimentan las reacciones actuales, aunque el orden se aplica con flexibilidad. No basta con que el recuerdo principal deje de doler: la meta es funcionar mejor ahora y en lo que se anticipa.",
    v: [
      "Tres vertientes=Organización en recuerdos pasados, disparadores presentes y plantilla de futuro",
      "Recuerdo índice=Primer recuerdo que se relaciona con el problema",
      "Peor recuerdo=El que hoy resulta más perturbador",
      "Recuerdo más reciente=Último episodio en el que apareció el problema",
      "Disparadores actuales=Situaciones, sonidos o sensaciones que hoy siguen provocando malestar",
      "Plantilla de futuro=Imaginarse afrontando con éxito una situación evitada, con la creencia positiva",
      "Ehlers y Clark (2000)=Modelo cognitivo que también trabaja memoria, desencadenantes y evitación",
      "Three-pronged protocol=Denominación inglesa de la organización en tres tiempos"
    ],
    g: [
      "La vertiente de futuro sirve también para ___ habilidades nuevas.|ensayar|evaluar|olvidar",
      "Trabajar primero los disparadores sería tratar los efectos antes que la ___.|causa|emoción|tanda",
      "A veces el malestar ante un disparador persiste porque se ha consolidado como respuesta ___.|aprendida|innata|disociada",
      "El modelo de Ehlers y Clark (2000) también trabaja la ___ que mantiene el problema.|evitación|relajación|disociación",
      "El momento de pasar a cada vertiente se revisa en cada ___.|reevaluación|instalación|tanda"
    ],
    tf: [
      "El orden habitual de las vertientes es empezar por los disparadores presentes.|F|El orden habitual es pasado, presente y futuro: empezar por los disparadores sería tratar los efectos antes que la causa.",
      "El malestar ante un disparador puede bajar de forma espontánea al procesar los recuerdos pasados.|V",
      "El tratamiento puede darse por terminado cuando el recuerdo principal deja de perturbar.|F|La meta es que la persona funcione mejor en su vida actual y en la que anticipa, no solo que un recuerdo deje de doler.",
      "La semejanza con el modelo de Ehlers y Clark ayuda a entender que EMDR y TCC-T obtengan resultados parecidos.|V"
    ],
    q: [
      "Tras procesar el accidente, Lucía ya no se altera al recordarlo, pero sigue sin coger el coche. ¿Qué vertiente falta por trabajar?|La plantilla de futuro|Los recuerdos pasados|La fase de instalación|Sin la vertiente de futuro podría seguir evitando conducir por costumbre. Se imagina conduciendo y se trabaja lo que aparezca.",
      "En el caso de Lucía, el chirrido de unos frenos en la calle es un ejemplo de…|disparador actual|recuerdo índice|plantilla de futuro|Es una situación presente que sigue provocando malestar, propia de la vertiente del presente.",
      "¿Por qué el protocolo empieza habitualmente por el pasado?|Los recuerdos no procesados alimentan lo actual|Los disparadores actuales no pueden procesarse|La plantilla de futuro exige estar sin síntomas|Según el modelo PAI, trabajar primero los disparadores sería tratar los efectos antes que la causa.",
      "¿Cómo se aplica en la práctica el orden pasado, presente y futuro?|Con flexibilidad según la planificación|De forma rígida y sin excepciones|Según la preferencia de cada sesión|El orden de los recuerdos y el paso a cada vertiente se deciden en la planificación y se revisan en cada reevaluación."
    ],
    inc: [
      "Sobre las tres vertientes|La plantilla de futuro se trabaja antes del pasado|El pasado incluye el recuerdo índice, el peor y el reciente|Los disparadores pueden necesitar trabajo propio|El orden habitual empieza por el pasado, sigue con el presente y termina con la plantilla de futuro."
    ],
    seq: [
      "Orden habitual de las vertientes|Recuerdos pasados>Disparadores actuales>Plantilla de futuro"
    ],
    cls: [
      "Vertiente en el caso de Lucía|Pasado: recuerdo del accidente en la autovía|Presente: chirrido de frenos; ir de copiloto; ver una ambulancia|Futuro: conducir de nuevo por esa autovía"
    ] },
  { t: "La estimulación bilateral y sus modalidades",
    tip: "La estimulación bilateral alterna de un lado a otro mientras la persona mantiene el recuerdo, en tandas separadas por pausas. Puede ser visual (la original de Shapiro, 1989), táctil (golpecitos o abrazo de la mariposa) o auditiva, y sus parámetros se ajustan a cada persona. Aporta un efecto añadido pequeño o moderado sobre el núcleo de recordar con atención dual, y la «sincronía hemisférica» no tiene apoyo.",
    v: [
      "Estimulación bilateral=Estimulación sensorial alterna aplicada mientras se evoca el recuerdo",
      "Tanda=Serie de estimulación de duración variable seguida de una pausa breve",
      "Modalidad visual=Seguir con la mirada los dedos del terapeuta o una barra de luz",
      "Modalidad táctil=Golpecitos alternos en manos o rodillas",
      "Modalidad auditiva=Tonos que alternan entre los dos oídos con auriculares",
      "Abrazo de la mariposa=Autoestimulación alterna con los brazos cruzados sobre el pecho",
      "Artigas y Jarero=Terapeutas que crearon una autoestimulación en México tras un desastre natural",
      "Músculos extraoculares=Seis músculos responsables de los movimientos de seguimiento"
    ],
    g: [
      "Como orientación, una tanda suele rondar los ___ movimientos, sin ser una regla fija.|20 a 30|5 a 10|50 a 60",
      "Para instalar recursos se usan tandas más cortas y ___.|lentas|rápidas|intensas",
      "El abrazo de la mariposa se creó en ___ a finales de los noventa.|México|Argentina|España",
      "La modalidad ___ es la del procedimiento original de Shapiro (1989).|visual|táctil|auditiva",
      "El abrazo de la mariposa no necesita a otra persona, lo que facilita su uso en ___.|grupos|juicios|laboratorio"
    ],
    tf: [
      "Los criterios para ajustar la duración y la velocidad de las tandas se aprenden en la formación práctica supervisada.|V",
      "La auditiva es la modalidad original y la más estudiada.|F|La modalidad original y más estudiada es la visual. La auditiva se usa cuando las otras no son posibles o resultan incómodas.",
      "Según la hipótesis de la memoria de trabajo, lo decisivo es que la tarea sea bilateral.|F|Según esta hipótesis, la clave no es la bilateralidad, sino que la tarea cargue la memoria de trabajo.",
      "Los problemas oculares son una razón para elegir una modalidad táctil o auditiva.|V"
    ],
    q: [
      "Una paciente refiere molestias al seguir con la mirada los dedos del terapeuta. ¿Qué alternativa encaja con el temario?|Golpecitos alternos en las manos|Suspender el tratamiento con EMDR|Tandas visuales más largas y rápidas|La modalidad táctil puede preferirse ante problemas oculares, molestias al seguir la mirada o preferencia personal.",
      "¿Qué conclusión sobre la estimulación bilateral es la más prudente?|Añade un efecto pequeño o moderado al núcleo|Es el ingrediente activo único del método|Sincroniza la actividad de ambos hemisferios|El núcleo es recordar el trauma con atención dual. La estimulación aporta un efecto adicional, y la sincronía no tiene apoyo.",
      "¿Qué ventaja tiene el abrazo de la mariposa?|No necesita a otra persona|Es la modalidad más estudiada|Evita toda activación emocional|La persona se da los golpecitos a sí misma, lo que facilita su uso en grupos y como recurso de autorregulación.",
      "¿Qué ocurre en las pausas breves entre tandas?|El terapeuta pregunta qué nota la persona|El terapeuta interpreta lo que ha surgido|La persona relata el trauma con detalle|En las pausas se pregunta de forma abierta qué nota la persona, sin analizar la respuesta."
    ],
    inc: [
      "Sobre la estimulación bilateral|Solo es eficaz en su modalidad visual|Puede aplicarse con tonos alternos|Sus parámetros se ajustan a cada persona|La visual es la original, pero la táctil y la auditiva son alternativas habituales."
    ],
    seq: [],
    cls: [
      "Modalidad de estimulación|Visual: dedos del terapeuta; barra de luz|Táctil: golpecitos en manos o rodillas; abrazo de la mariposa|Auditiva: tonos alternos con auriculares"
    ] },
  { t: "El papel del terapeuta y la atención dual",
    tip: "Durante el procesamiento, el terapeuta sigue el proceso e interviene poco, con consignas breves como «Fíjate en eso», aunque observa de forma continua. El concepto central es la atención dual: un pie en el pasado y otro en el presente, dentro de la ventana de tolerancia. El EMDR incluye exposición imaginal breve, no prolongada, la persona está despierta y en control, y este curso no capacita para aplicarlo.",
    v: [
      "Atención dual=Contacto simultáneo con el recuerdo y con el presente",
      "Señal de stop=Gesto acordado para interrumpir la tanda en cualquier momento",
      "Ventana de tolerancia=Zona de activación en la que se puede sentir y pensar a la vez",
      "Siegel (1999)=Autor del modelo didáctico para dosificar la activación",
      "«Fíjate en eso»=Consigna breve con la que el terapeuta propone continuar",
      "Exposición breve=Evocación corta, repetida e intermitente, sin relato detallado",
      "Formación de EMDR Europe=7 días y 10 horas de supervisión clínica, con formador acreditado",
      "Habilitación sanitaria=Requisito en España: Psicólogo General Sanitario o PIR"
    ],
    g: [
      "La atención dual se resume con la imagen de tener un pie en el pasado y otro en el ___.|presente|futuro|cuerpo",
      "Tras cada tanda, el terapeuta pregunta de forma ___ qué nota la persona.|abierta|directiva|sugestiva",
      "Si la activación cae demasiado aparecen embotamiento y ___.|desconexión|pánico|revivencia",
      "Durante las tandas, el terapeuta observa de forma continua la respiración, la postura, la expresión y el ___.|tono de voz|relato|diagnóstico",
      "Comentar cada respuesta podría ___ el procesamiento o dirigirlo.|interrumpir|acelerar|consolidar"
    ],
    tf: [
      "Intervenir poco significa que el terapeuta permanece pasivo durante las tandas.|F|Observa de forma continua respiración, postura, expresión y tono, regula las tandas y decide cuándo intervenir más.",
      "El EMDR incluye exposición imaginal al recuerdo, aunque no prolongada.|V",
      "El EMDR es una forma de hipnosis en la que se induce un trance ligero.|F|No hay inducción de trance: la persona está despierta, orientada y en control, y puede detener la tanda con la señal de stop.",
      "Consignas como «Fíjate en eso» proponen continuar sin analizar lo que ha surgido.|V"
    ],
    q: [
      "Durante una tanda, un paciente empieza a hablar como si el suceso estuviera ocurriendo ahora y pierde el contacto con la consulta. ¿Qué se ha perdido?|La atención dual|La señal de stop|La plantilla de futuro|Ha quedado atrapado en el recuerdo como si lo reviviera, fuera de la ventana de tolerancia, sin un pie en el presente.",
      "¿En qué se diferencia el EMDR de la exposición prolongada?|La persona no relata el trauma en detalle|El EMDR no incluye exposición al recuerdo|La persona evoca el recuerdo sin pausas|En el EMDR el recuerdo se evoca brevemente en cada tanda, de forma repetida e intermitente, pero sí hay exposición imaginal.",
      "¿Qué requisito exige en España la acreditación en EMDR?|Habilitación sanitaria como PGS o PIR|Un curso intensivo de fin de semana|Cualquier titulación en psicología|Además de la habilitación, hay que completar la formación acreditada por EMDR Europe y la práctica supervisada.",
      "¿Por qué el terapeuta interviene poco durante el procesamiento?|Comentar podría interrumpir o dirigir el proceso|La persona está en trance y no puede responder|El protocolo prohíbe preguntar entre tandas|Según el modelo PAI, el sistema tiende a integrar la experiencia si se dan las condiciones, y comentar podría estorbarlo."
    ],
    inc: [
      "Sobre la postura del terapeuta y la atención dual|La persona pierde el control durante las tandas|El terapeuta observa de forma continua|La señal de stop se acuerda antes de procesar|La persona permanece despierta, orientada y en control, y puede interrumpir la tanda con la señal de stop."
    ],
    seq: [],
    cls: [
      "Estado de activación|Hiperactivación: pánico; revivencia|Ventana de tolerancia: sentir y pensar a la vez; atención dual|Hipoactivación: embotamiento; desconexión"
    ] }
] },
{ n: 8, t: "Fase 1: conocer al paciente y planificar", cap: 3, pir: "baja", mods: [
  { t: "La entrevista inicial y el cribado",
    tip: "En la fase 1 se recoge la historia clínica, se valora si el EMDR es adecuado y se elabora un plan provisional. La historia de trauma se explora sin pedir un relato detallado: interesa qué pasó y cuándo, no revivirlo. El cribado usa la CAPS-5 y la PCL-5 para el TEPT y la DES-II para la disociación, cuyo punto de corte de 30 es de cribado, no de diagnóstico.",
    v: [
      "Historia clínica=Evaluación de síntomas, trauma, recursos, salud, consumo, riesgo y disociación",
      "CAPS-5=Entrevista clínica para evaluar el TEPT y medir el cambio",
      "PCL-5=Cuestionario autoaplicado de síntomas de TEPT",
      "DES-II=Escala de cribado de la disociación con punto de corte orientativo de 30",
      "Carlson y Putnam (1993)=Sensibilidad del 74 % y especificidad del 80 % con un corte de 30",
      "Formulación del caso=Hipótesis que une síntomas actuales y experiencias pasadas no procesadas",
      "Plan provisional=Planificación que se revisa en cada reevaluación al surgir datos nuevos",
      "Instrumento de cribado=Detecta casos que deben evaluarse más a fondo, sin diagnosticar"
    ],
    g: [
      "En la fase 1 interesa saber qué pasó y ___, más que cómo se vivió segundo a segundo.|cuándo|dónde|por qué",
      "Una puntuación de ___ o más en la DES-II se usa como punto de corte de cribado.|30|20|50",
      "En el estudio de Carlson y Putnam (1993), la DES-II tuvo una especificidad del ___.|80 %|74 %|90 %",
      "La exploración de la salud física incluye problemas oculares o neurológicos y el ___.|embarazo|apego|duelo",
      "La CAPS-5 es una ___ clínica que evalúa el TEPT y permite medir el cambio.|entrevista|autoinforme|observación"
    ],
    tf: [
      "En la primera entrevista conviene que la persona relate su trauma con todo detalle.|F|Contarlo todo con detalle puede activar mucho malestar cuando aún no hay recursos. Basta con identificar los acontecimientos.",
      "Una puntuación baja en la DES-II no descarta del todo la disociación.|V",
      "Una puntuación alta en la DES-II basta para descartar el EMDR.|F|Es un dato de cribado: obliga a evaluar más a fondo la disociación, pero no excluye por sí sola el tratamiento.",
      "La CAPS-5 y la PCL-5 sirven también para medir el cambio a lo largo del tratamiento.|V"
    ],
    q: [
      "Marcos tiene ataques de ira cuando su jefe le corrige en público. Su padre le humillaba ante sus hermanos y, ya adulto, sufrió acoso laboral. Relacionar estos datos con su síntoma es…|la formulación del caso|el mapa de objetivos|la plantilla de futuro|La formulación propone que esas experiencias, no procesadas, se reactivan cada vez que se siente juzgado.",
      "¿Qué instrumento es un cuestionario autoaplicado para el TEPT?|La PCL-5|La CAPS-5|La DES-II|La CAPS-5 es una entrevista clínica y la DES-II criba la disociación.",
      "¿Qué ámbito explora la entrevista cuando pregunta por el alcohol o las drogas usados para calmar el malestar?|Consumo|Recursos|Riesgo|El consumo se explora porque puede usarse para calmar el malestar entre sesiones.",
      "¿Por qué el plan de tratamiento de la fase 1 se considera provisional?|Pueden aparecer recuerdos o cambios nuevos|La fase 1 no permite formular ningún caso|El plan solo se aplica a la primera sesión|La evaluación no termina en la fase 1. El plan se revisa en cada reevaluación."
    ],
    inc: [
      "Sobre la fase 1|No incluye evaluar la ideación suicida|Explora recursos y apoyos sociales|Recoge la historia de trauma sin revivirla|La entrevista explora el riesgo: ideación o conducta suicida, autolesiones y situaciones de violencia actuales."
    ],
    seq: [],
    cls: [
      "Instrumento de evaluación|TEPT: CAPS-5; PCL-5|Disociación: DES-II; punto de corte de 30"
    ] },
  { t: "¿Está la persona preparada? Criterios y momento",
    tip: "Antes de procesar se valora si la persona tolera cierta activación, tiene recursos de regulación, un entorno mínimamente estable, comprende el tratamiento y mantiene una alianza suficiente. La idea de estabilizar durante meses no tiene apoyo como norma general, según de Jongh et al. (2016) y van den Berg et al. (2015). La preparación se ajusta a cada persona y la decisión de empezar se comparte con ella.",
    v: [
      "Consentimiento informado=Aceptación tras entender el método, incluido el posible malestar entre sesiones",
      "Alianza terapéutica=Relación suficiente para afrontar material difícil",
      "Entorno mínimamente estable=Apoyos sociales y condiciones de vida sin peligro actual",
      "Hoeboer et al. (2020)=Metaanálisis: la disociación de base no modera claramente el resultado",
      "Estabilización prolongada=Meses de preparación previa, sin apoyo como norma general",
      "Crisis vital aguda=Separación reciente o proceso médico grave que puede atenderse antes",
      "Peligro actual=Agresión que continúa, en la que la prioridad es la protección",
      "Recursos de regulación=Estrategias para calmarse entre sesiones, adquiribles en la fase 2"
    ],
    g: [
      "Antes de procesar se valora si la persona tolera cierta ___ sin desbordarse.|activación|evitación|desconexión",
      "Hoeboer et al. (2020) hallaron una correlación de 0,06 entre disociación de base y resultado, ___.|no significativa|muy elevada|de signo inverso",
      "Retrasar indefinidamente el procesamiento puede reforzar la ___.|evitación|alianza|regulación",
      "Si la persona sigue expuesta a una agresión, la prioridad es la ___.|protección|exposición|instalación",
      "La decisión de cuándo empezar a procesar se ___ con la persona.|comparte|impone|aplaza"
    ],
    tf: [
      "Hoeboer et al. (2020) demuestran que el EMDR es igual de eficaz en la disociación grave.|F|En la mayoría de estudios la disociación media era baja, así que el dato no se extiende sin más a los casos graves.",
      "La conclusión práctica de los estudios es que la preparación sobra y puede suprimirse.|F|No sobra: debe ajustarse a cada persona y no prolongarse sin necesidad.",
      "El consentimiento informado incluye la posibilidad de que aparezcan malestar, sueños o recuerdos entre sesiones.|V",
      "Compartir el razonamiento sobre cuándo empezar ajusta las expectativas de quien teme «abrir la caja» y de quien tiene prisa.|V"
    ],
    q: [
      "Una mujer con TEPT acaba de separarse y atraviesa una crisis aguda. ¿Qué orientación da el temario sobre el momento de procesar?|Puede ser más útil atender antes la crisis|Hay que procesar de inmediato el trauma|La crisis contraindica el EMDR para siempre|Si la persona atraviesa una crisis aguda, puede ser más útil atender primero esa situación y valorar después el momento.",
      "¿Qué debe incluir el consentimiento informado antes de procesar?|El posible malestar entre sesiones|La garantía de mejoría en una sesión|La renuncia a detener las tandas|La persona debe entender el método y saber que pueden aparecer malestar, sueños o recuerdos entre sesiones.",
      "¿Qué riesgo tiene retrasar indefinidamente el procesamiento?|Reforzar la evitación|Aumentar la alianza|Agotar los recursos|Además, transmite el mensaje implícito de que la persona no es capaz de afrontar sus recuerdos.",
      "¿Qué aspecto NO figura entre los que se valoran antes de procesar?|Haber olvidado los detalles del suceso|Tolerar cierta activación emocional|Mantener una alianza suficiente|Se valoran la tolerancia a la activación, los recursos, un entorno estable, la comprensión del tratamiento y la alianza."
    ],
    inc: [
      "Sobre la preparación para procesar|Debe durar meses si hay traumas múltiples|Se ajusta a las necesidades de cada persona|La decisión de empezar se comparte con el paciente|La evidencia no apoya esa norma general: no hay pruebas rigurosas de que una estabilización larga sea necesaria."
    ],
    seq: [],
    cls: [
      "Qué se valora antes de procesar|Criterios clínicos: tolerar cierta activación; recursos de regulación; alianza suficiente|Momento vital: crisis aguda reciente; exposición a un peligro actual"
    ] },
  { t: "El mapa de recuerdos objetivo",
    tip: "El mapa de objetivos es una lista ordenada de recuerdos, disparadores y situaciones futuras para cada problema. Por cada problema se buscan el recuerdo índice, el peor y el más reciente. Flotar hacia atrás y el puente afectivo localizan recuerdos que la persona ya tiene, no descubren sucesos olvidados, y el terapeuta evita preguntas sugestivas.",
    v: [
      "Mapa de objetivos=Lista ordenada de recuerdos, disparadores y situaciones futuras por procesar",
      "Recuerdo índice=El que parece haber «sembrado» la reacción actual",
      "Peor recuerdo=El que hoy resulta más perturbador",
      "Recuerdo más reciente=Último episodio en que apareció el problema",
      "Flotar hacia atrás=Desde un malestar actual, dejar que la mente vaya a recuerdos anteriores",
      "Puente afectivo=Variante que parte sobre todo de la emoción y la sensación corporal",
      "Floatback=Término inglés de la técnica que parte de una situación actual perturbadora",
      "Pregunta sugestiva=Tipo de pregunta que se evita para no inducir recuerdos"
    ],
    g: [
      "Flotar hacia atrás parte de una situación actual con su imagen, su creencia negativa y su ___.|sensación|recuerdo índice|instalación",
      "Si hay varios problemas independientes, se elabora un ___ para cada uno.|mapa|recuerdo|protocolo",
      "Flotar hacia atrás y el puente afectivo sirven para localizar recuerdos que la persona ___.|ya tiene|ha olvidado|desconoce",
      "Una imagen vaga o un «quizá me pasó algo» no debe tratarse como un hecho ___.|comprobado|traumático|reciente",
      "El orden de los recuerdos se decide según la formulación, la perturbación, los recursos y las ___ de la persona.|prioridades|creencias|defensas"
    ],
    tf: [
      "Flotar hacia atrás permite recuperar sucesos traumáticos completamente olvidados.|F|Sirve para localizar recuerdos que la persona ya tiene, no para descubrir sucesos olvidados.",
      "El mapa de objetivos es un documento cerrado que no cambia tras la fase 1.|F|Al procesar pueden aparecer recuerdos nuevos, y la reevaluación de cada sesión permite actualizarlo.",
      "Al mapa se añaden los disparadores actuales y las situaciones futuras, de acuerdo con las tres vertientes.|V",
      "La precaución con estas técnicas enlaza con la investigación sobre recuerdos falsos.|V"
    ],
    q: [
      "En el mapa de Marcos, ¿qué tipo de recuerdo es la última reunión de equipo en la que estalló?|El más reciente|El primero o índice|El peor del mapa|Es el último episodio en que apareció el problema. El índice sería la burla del padre a los 9 años.",
      "Una paciente no sabe a qué atribuir su malestar y su terapeuta le sugiere que quizá sufrió abusos de pequeña. ¿Qué error comete?|Plantear hipótesis sobre traumas no recordados|Partir del malestar actual para buscar recuerdos|Incluir situaciones futuras dentro del mapa|El terapeuta evita las preguntas sugestivas y no presenta hipótesis sobre traumas no recordados.",
      "¿En qué se diferencia el puente afectivo de flotar hacia atrás?|Parte sobre todo de la emoción y el cuerpo|Sirve para descubrir sucesos olvidados|Se usa solo con la plantilla de futuro|Sigue el mismo principio, pero parte sobre todo de la emoción y la sensación corporal.",
      "¿Con qué uso del EMDR enlaza la precaución sobre recuerdos no recordados?|Con el uso forense|Con la instalación|Con el cierre|Enlaza con la investigación sobre recuerdos falsos y con el uso forense del EMDR."
    ],
    inc: [
      "Sobre el mapa de objetivos|Solo incluye recuerdos de la infancia|Incluye disparadores y situaciones futuras|Se actualiza en cada reevaluación|Incluye recuerdos pasados de cualquier edad, disparadores actuales y situaciones futuras, según las tres vertientes."
    ],
    seq: [],
    cls: [
      "Elemento del mapa de Marcos|Pasado: burla del padre a los 9 años; última reunión en la que estalló|Presente: jefe que le corrige delante de otros|Futuro: presentar un informe ante la dirección"
    ] },
  { t: "Precauciones y situaciones especiales",
    tip: "El EMDR tiene pocas contraindicaciones absolutas, pero varias situaciones exigen precaución: riesgo suicida, crisis vital, consumo grave, embarazo, problemas oculares, epilepsia, procesos judiciales y disociación grave no evaluada. Ninguna impide por sí sola el tratamiento, pero todas exigen valoración individual. Ante un juicio se documenta el testimonio antes de procesar, y NICE orienta en torno a 8 a 12 sesiones.",
    v: [
      "Precaución relativa=Situación que exige más evaluación o adaptar el plan sin impedir el tratamiento",
      "Houben et al. (2018)=Más recuerdos falsos espontáneos con movimientos laterales tras información engañosa",
      "Otgaar et al. (2021)=Recomiendan documentar el testimonio antes de procesar",
      "Riesgo suicida activo=Situación en la que se prioriza la seguridad antes de procesar",
      "Epilepsia=Requiere valoración médica y adaptar el procedimiento",
      "Consumo grave=Puede usarse para calmar el malestar entre sesiones",
      "Embarazo=Se valora caso a caso por prudencia ante una activación intensa",
      "Disociación grave no evaluada=Riesgo de desbordamiento o desconexión en sesión"
    ],
    g: [
      "Ante un proceso judicial en curso, se recomienda documentar el ___ antes de procesar.|testimonio|diagnóstico|consentimiento",
      "El EMDR no borra el recuerdo, pero puede reducir su ___ y alterar algunos detalles.|viveza|duración|valencia",
      "Ante un riesgo suicida activo, se prioriza la ___ antes de procesar.|seguridad|instalación|exposición",
      "En historias de trauma repetido, con varios mapas de objetivos, el tratamiento será más ___.|largo|breve|sencillo",
      "La disociación obliga a evaluar con más cuidado y a ___ el procedimiento.|adaptar|suspender|acelerar"
    ],
    tf: [
      "La disociación es una contraindicación absoluta del EMDR.|F|Obliga a evaluar y adaptar: dosificar, vigilar la desconexión y, en casos graves, derivar o trabajar con supervisión.",
      "Houben et al. (2018) observaron en laboratorio más recuerdos falsos espontáneos con movimientos oculares laterales tras información engañosa.|V",
      "El EMDR borra el recuerdo traumático, y por eso compromete el testimonio judicial.|F|No lo borra, pero puede reducir su viveza y alterar detalles. Por eso se documenta el testimonio antes.",
      "Ninguna de las situaciones de precaución impide por sí sola el tratamiento.|V"
    ],
    q: [
      "Una víctima de agresión con TEPT declarará en un juicio dentro de unos meses. ¿Qué recomienda el temario?|Documentar su testimonio antes de procesar|Procesar cuanto antes para que declare tranquila|Descartar el EMDR de forma definitiva|El procesamiento puede alterar detalles del recuerdo. Se documenta el testimonio antes y se informa del riesgo en el consentimiento.",
      "Un paciente con TEPT presenta riesgo suicida activo. ¿Qué respuesta habitual recoge el temario?|Priorizar la seguridad antes de procesar|Procesar el recuerdo para aliviar el riesgo|Cambiar a estimulación táctil o auditiva|El procesamiento puede aumentar el malestar a corto plazo, así que primero se estabiliza el riesgo.",
      "En la entrevista aparecen indicios de disociación grave aún no evaluada. ¿Qué indica el temario?|Evaluar a fondo y adaptar el plan|Descartar el EMDR de forma definitiva|Procesar antes de que empeore|Obliga a evaluar con más cuidado y a adaptar: dosificar, vigilar la desconexión o trabajar con supervisión.",
      "¿Qué respuesta corresponde a la epilepsia según la tabla de precauciones?|Valoración médica y adaptación|Descartar siempre el tratamiento|Usar solo estimulación visual|Exige precaución con la estimulación y la activación intensa, pero no impide por sí sola el tratamiento."
    ],
    inc: [
      "Sobre las precauciones|El embarazo lo contraindica siempre|El consumo grave debe integrarse en el plan|La crisis vital aconseja valorar el momento|El embarazo se valora caso a caso, con criterio clínico. Ninguna de estas situaciones impide por sí sola el tratamiento."
    ],
    seq: [],
    cls: [] }
] }
);

// SAIMAP Psicología · EMDR · Unidades 09–12
window.COURSE.units.push(
{ n: 9, t: "Fase 2: preparar el terreno", cap: 3, pir: "baja", mods: [
  { t: "Explicar el método y pedir consentimiento",
    tip: "La fase 2 empieza cuando la fase 1 ya ha dado una historia clínica, un plan de tratamiento y un mapa de recuerdos objetivo. Su primer componente es la psicoeducación, en la que el modelo de procesamiento adaptativo se presenta como un modelo clínico útil, no como un hecho neurológico demostrado. El consentimiento informado no es un trámite: incluye el método, su eficacia y alternativas, los efectos entre sesiones, la posible alteración de detalles del recuerdo y la opción de parar.",
    v: [
      "Fase de preparación=Fase 2: informar, obtener el consentimiento y dotar de recursos antes de procesar",
      "Psicoeducación=Explicar con palabras sencillas cómo entiende el modelo los síntomas",
      "Consentimiento informado=Acuerdo basado en información sobre método, alternativas, efectos y opción de parar",
      "Efectos entre sesiones=Sueños, recuerdos que afloran o malestar transitorio tras procesar",
      "Houben et al. (2018)=Los movimientos oculares aumentaron los recuerdos falsos espontáneos en laboratorio",
      "Otgaar et al. (2021)=Recomiendan documentar el testimonio antes de procesar si hay proceso judicial",
      "Lewis et al. (2020)=EMDR y TCC centrada en el trauma rinden de forma parecida",
      "Recomendación de NICE=En torno a 8–12 sesiones, y más si hay varios traumas"
    ],
    g: [
      "La fase 2 empieza cuando la fase 1 ya ha dado una historia clínica, un plan de tratamiento y un ___ de recuerdos objetivo.|mapa|registro|listado",
      "El modelo de procesamiento adaptativo se presenta al paciente como un modelo clínico útil, no como un hecho ___ demostrado.|neurológico|estadístico|filosófico",
      "Explicar la ventana de tolerancia ayuda a trabajar en una zona en la que se puede sentir y ___ a la vez.|pensar|descansar|olvidar",
      "Anticipar los sueños y el malestar entre sesiones evita que se vivan como un ___.|empeoramiento|síntoma nuevo|fracaso propio",
      "En un trauma único con buenos recursos, la preparación puede ocupar solo parte de una ___.|sesión|semana|jornada"
    ],
    tf: [
      "Entre la información del consentimiento figura que el procesamiento puede alterar detalles del recuerdo.|V",
      "El EMDR sirve para recuperar recuerdos traumáticos olvidados, siempre que se informe antes al paciente.|F|El EMDR no sirve para recuperar recuerdos olvidados, y así hay que decírselo a quien llega con esa expectativa.",
      "Informar de alternativas como la TCC centrada en el trauma permite elegir con información, ya que ambas rinden de forma parecida.|V",
      "Como el primer estudio informó de cambios tras una sesión, las guías estiman que bastan una o dos sesiones por trauma.|F|Las guías hablan de varias sesiones, en torno a 8–12 según NICE, y más si hay varios traumas."
    ],
    q: [
      "Tras su primera sesión de procesamiento, Tomás sueña con el atraco y se asusta. ¿Qué habría evitado esa alarma?|Anticiparlo en el consentimiento|Alargar la fase de preparación|Usar estimulación auditiva|Anticipar sueños, recuerdos o malestar entre sesiones evita que se vivan como un empeoramiento.",
      "¿En qué consiste la psicoeducación de la fase 2?|Explicar cómo entiende el modelo los síntomas|Medir la perturbación del recuerdo objetivo|Identificar el recuerdo índice y el peor|Se explica con palabras sencillas cómo entiende el modelo los síntomas. Medir el recuerdo es la fase 3 y elegirlo, la fase 1.",
      "¿Qué hallazgo justifica avisar de que el procesamiento puede alterar detalles del recuerdo?|Más recuerdos falsos con movimientos oculares|Pérdida total del recuerdo tras varias sesiones|Mejor exactitud del testimonio tras el EMDR|En un paradigma de desinformación, los movimientos oculares laterales aumentaron los recuerdos falsos espontáneos (Houben et al., 2018).",
      "¿Cómo conviene presentar al paciente el modelo de procesamiento adaptativo?|Como un modelo clínico útil|Como un hecho neurológico probado|Como una teoría ya descartada|Se explica con palabras sencillas, pero como modelo clínico útil, no como un mecanismo cerebral demostrado."
    ],
    inc: [
      "Sobre el consentimiento informado en la fase 2|Es un trámite que basta con firmar al inicio|Incluye alternativas como la exposición prolongada|Recoge que la persona puede parar cuando quiera|No es un trámite: la persona tiene que saber a qué se compromete, con el método, las alternativas, los efectos y la opción de parar."
    ],
    seq: [],
    cls: [] },
  { t: "El lugar seguro o lugar de calma",
    tip: "El lugar seguro, que muchos clínicos prefieren llamar lugar de calma, es un sitio real o imaginado donde la persona se siente tranquila. Tiene una doble función: ofrecer un estado al que volver y ensayar la estimulación con material agradable. Se refuerza con tandas cortas y lentas para no activar la cadena asociativa. Si se contamina, no se insiste: se para y se elige otro recurso.",
    v: [
      "Lugar de calma=Nombre alternativo del lugar seguro, preferido si «seguro» evoca lo contrario",
      "Palabra clave=Término asociado al lugar que permite evocarlo sin ayuda del terapeuta",
      "Tandas cortas y lentas=Forma de estimular en la instalación para no iniciar la cadena asociativa",
      "Enriquecimiento sensorial=Añadir a la imagen qué se ve, qué se oye y qué temperatura hace",
      "Prueba con molestia leve=Comprobar si se vuelve a la calma tras pensar en algo poco perturbador",
      "Contaminación del recurso=Aparición de material negativo durante la instalación del lugar",
      "Ensayo del método=Probar la estimulación con material agradable antes que con el trauma",
      "Recurso alternativo=Otro lugar, una persona querida, un animal, una actividad o la respiración"
    ],
    g: [
      "Para algunas personas con historias de violencia, la palabra «___» evoca justo lo contrario de lo que se busca.|seguro|calma|lugar",
      "Tras elegir la imagen se identifican las emociones y las ___ corporales agradables que despierta.|sensaciones|posturas|tensiones",
      "Las tandas largas o rápidas podrían llevar la atención hacia otros ___, también los dolorosos.|recuerdos|lugares|recursos",
      "Si el lugar de calma se contamina, la consigna es clara: no se ___.|insiste|valida|explora",
      "Que el lugar seguro no funcione es información útil sobre la forma de ___ de la persona.|reaccionar|recordar|relajarse"
    ],
    tf: [
      "El lugar de calma puede ser real o imaginado, como un paisaje inventado.|V",
      "La instalación del lugar seguro usa tandas largas y rápidas, iguales a las del procesamiento.|F|Son cortas y lentas, para reforzar el estado positivo sin activar la cadena de asociaciones del procesamiento.",
      "Si el lugar de calma no funciona, es un signo de que la persona no puede recibir EMDR.|F|No es un fracaso del paciente, sino información útil sobre su forma de reaccionar. Se para y se busca otro recurso.",
      "La instalación termina comprobando que el lugar se evoca solo con la palabra clave y que sirve tras una molestia leve.|V"
    ],
    q: [
      "Elena elige un mirador al que iba con su padre y, al describirlo, aparece el recuerdo de su enfermedad. ¿Qué procede según el temario?|Parar y proponer otro lugar sin esa carga|Seguir con tandas hasta que se disipe|Usar ese recuerdo como objetivo en la fase 3|El lugar de calma no se fuerza: se detiene la estimulación, se valida lo surgido y se busca otro recurso.",
      "¿Cuál es la doble función del lugar de calma?|Recurso al que volver y ensayo del método|Primer recuerdo objetivo y línea base del SUD|Relajación profunda y evaluación del VOC|Da un estado de calma al que volver y permite ver cómo responde la persona a la estimulación con material agradable.",
      "¿Por qué las tandas de instalación del lugar de calma son cortas y lentas?|Para no iniciar la cadena asociativa|Para que el SUD llegue antes a cero|Para inducir un estado de relajación|Tandas largas o rápidas podrían llevar la atención hacia otros recuerdos, también los dolorosos.",
      "¿Qué paso sigue a identificar las emociones y sensaciones que despierta el lugar?|Asociarle una palabra clave|Probarlo con una molestia leve|Evocarlo sin ayuda del terapeuta|Tras emociones y sensaciones se busca la palabra clave. Después vienen las tandas, la evocación sin ayuda y la prueba."
    ],
    inc: [
      "Sobre el lugar seguro o de calma|Debe ser siempre un lugar real de la infancia|Se refuerza con tandas cortas y lentas|Se asocia a una palabra clave para evocarlo|Puede ser real o imaginado: una playa de la infancia, la cocina de una abuela o un paisaje inventado."
    ],
    seq: [
      "Instalación del lugar de calma|Elegir la imagen>Identificar emociones y sensaciones>Asociar una palabra clave>Reforzar con tandas cortas y lentas>Evocarlo solo con la palabra>Probarlo con una molestia leve"
    ],
    cls: [] },
  { t: "Recursos de regulación y contención",
    tip: "Los recursos de la fase 2 buscan que la persona pueda volver a la ventana de tolerancia y dejar a un lado el material perturbador entre sesiones. Los principales son la respiración, el anclaje, el contenedor, el abrazo de la mariposa y el RDI (Korn y Leeds, 2002). Están para que el procesamiento sea posible, no para sustituirlo: una preparación sin fin refuerza la evitación.",
    v: [
      "Respiración lenta=Recurso pausado, con atención al aire, para bajar la hiperactivación",
      "Anclaje o grounding=Orientarse con los sentidos para volver al presente si hay desconexión",
      "Contenedor=Recipiente imaginado donde se guarda el material perturbador hasta la siguiente sesión",
      "Abrazo de la mariposa=Golpecitos alternos con los brazos cruzados sobre el pecho, autoaplicados",
      "Artigas y Jarero=Crearon en México, a finales de los noventa, un recurso táctil autoaplicado",
      "RDI=Desarrollo e instalación de recursos de competencia, apoyo o calma",
      "Korn y Leeds (2002)=Autores que describieron el desarrollo e instalación de recursos",
      "Sobreestabilización=Preparación que se alarga sin fin y acaba reforzando la evitación"
    ],
    g: [
      "El abrazo de la mariposa surgió en el trabajo con ___ tras un desastre natural.|niños|adultos|soldados",
      "El ___ reaparece en el cierre de las sesiones incompletas.|contenedor|lugar seguro|abrazo de la mariposa",
      "Nombrar tres cosas azules de la consulta es un ejemplo de ___.|anclaje|contenedor|RDI",
      "El RDI se usa sobre todo cuando la capacidad de ___ es escasa.|regulación|memoria|atención",
      "Cuando la preparación se alarga sin fin, se refuerza la ___.|evitación|disociación|regulación"
    ],
    tf: [
      "El abrazo de la mariposa se diseñó en Europa para adultos con TEPT complejo.|F|Se creó en México, a finales de los noventa, con niños tras un desastre natural (Artigas y Jarero).",
      "La imagen del contenedor la elige el propio paciente.|V",
      "El RDI refuerza con tandas largas y rápidas los recuerdos traumáticos más intensos.|F|Refuerza con tandas cortas experiencias de competencia, apoyo o calma, no recuerdos traumáticos.",
      "El anclaje usa los sentidos para volver al presente cuando hay desconexión o revivencias.|V"
    ],
    q: [
      "Iván «se va» cuando habla de la agresión: mira fijo y deja de responder. ¿Qué recurso se dirige sobre todo a esto?|Anclaje o grounding|Respiración pausada|Contenedor imaginado|El anclaje sirve sobre todo para volver al presente si hay desconexión o revivencias.",
      "¿Para qué sirve sobre todo el contenedor?|Para contener el material entre sesiones|Para bajar la hiperactivación en sesión|Para reforzar recuerdos de competencia|Su lógica es aparcar lo que ha quedado abierto, sobre todo al cerrar las sesiones incompletas.",
      "¿Qué diferencia al RDI del lugar de calma?|Refuerza estados de competencia o apoyo|Usa tandas largas como el procesamiento|Sustituye al procesamiento del recuerdo|El RDI amplía la lógica del lugar de calma a momentos de competencia, apoyo o calma, con tandas cortas.",
      "¿Qué riesgo señala el temario si la preparación se alarga sin fin?|Que se refuerce la evitación|Que aumente la disociación|Que se pierda el lugar seguro|La persona puede llegar a creer que su recuerdo es demasiado peligroso para tocarlo."
    ],
    inc: [
      "Sobre los recursos de la fase 2|Sustituyen al procesamiento si funcionan bien|El contenedor ayuda a cerrar sesiones incompletas|El anclaje ayuda a volver al presente|Los recursos están para que el procesamiento sea posible, no para sustituirlo."
    ],
    seq: [],
    cls: [] },
  { t: "Señal de stop, metáforas y prueba de la estimulación",
    tip: "Antes de procesar se acuerda una señal de stop, normalmente levantar la mano, que el terapeuta respeta siempre y sin pedir explicaciones. Las metáforas del tren y de la pantalla transmiten la atención dual. La prueba de la estimulación ajusta modalidad, distancia, amplitud y velocidad. Para pasar a la fase 3 no hace falta una calma perfecta, sino lo suficiente para empezar con seguridad.",
    v: [
      "Señal de stop=Gesto acordado con el que la persona detiene la estimulación cuando quiera",
      "Metáfora del tren=Mirar por la ventanilla cómo pasa el paisaje sin moverse del asiento",
      "Metáfora de la pantalla=Ver lo que surge como una película, desde la butaca",
      "Atención dual=Un pie en el recuerdo y otro en el presente, en la consulta",
      "Modalidad visual=Seguir los dedos del terapeuta o una barra de luz",
      "Modalidad táctil=Golpecitos alternos, alternativa si hay problemas oculares",
      "Modalidad auditiva=Tonos alternos escuchados con auriculares",
      "Prueba de la estimulación=Ajuste de modalidad, distancia, amplitud y velocidad antes de procesar"
    ],
    g: [
      "El valor simbólico de la señal de stop es que, frente a la falta de control del trauma, aquí la persona ___.|decide|recuerda|descansa",
      "El terapeuta debe respetar la señal de stop siempre, sin pedir ___ en ese momento.|explicaciones|puntuaciones|detalles",
      "En la modalidad visual se ajustan la distancia y la ___ del movimiento.|amplitud|duración|intensidad",
      "Se busca que la incomodidad física no se confunda después con el ___ del recuerdo.|malestar|contenido|detalle",
      "Si hay problemas oculares se usa la estimulación táctil o la ___.|auditiva|visual|cinestésica"
    ],
    tf: [
      "Durante el procesamiento se explica que no hay respuestas correctas y que también es válido no notar nada especial.|V",
      "Para pasar a la fase 3, la persona debe haber alcanzado un estado de calma estable y perfecto.|F|No se busca una calma perfecta, sino tener lo suficiente para empezar con seguridad.",
      "La señal de stop solo se respeta si la persona explica antes por qué quiere parar.|F|Se respeta siempre, sin pedir explicaciones en ese momento.",
      "Las metáforas del tren y de la pantalla expresan la atención dual.|V"
    ],
    q: [
      "¿Qué condición NO figura entre las que se revisan al final de la fase 2?|Haber reducido ya el SUD del recuerdo|Disponer de un recurso de regulación|Conocer la señal de stop|Se revisa la comprensión y el consentimiento, un recurso que funcione, la señal de stop y la situación vital. El SUD aún no se ha medido.",
      "En la metáfora de la pantalla, ¿desde dónde se mira lo que surge?|Desde la butaca, como una película|Desde dentro de la escena original|Desde el asiento de un tren|La pantalla transmite la atención dual: ver lo que surge como una película, sin meterse en ella.",
      "¿Qué metáfora describe ver pasar los recuerdos sin moverse del asiento?|La del tren|La de la pantalla|La del contenedor|En la metáfora del tren, el paisaje (recuerdos, imágenes, sensaciones) pasa y la persona sigue en su asiento.",
      "¿Por qué se ajusta la estimulación antes de usarla con un recuerdo?|Para no confundirla con el malestar|Para inducir un estado de trance ligero|Para medir la línea base del VOC|Se busca un acompañamiento cómodo, para que la incomodidad física no se confunda después con el malestar del recuerdo."
    ],
    inc: [
      "Sobre la señal de stop|Se acuerda ya iniciada la fase 4|Suele consistir en levantar la mano|Tiene un valor práctico y otro simbólico|Se acuerda antes de procesar, durante la fase 2 de preparación."
    ],
    seq: [],
    cls: [
      "Modalidad de estimulación|Visual: seguir los dedos; barra de luz|Táctil: golpecitos alternos; abrazo de la mariposa|Auditiva: tonos alternos; auriculares"
    ] }
] },
{ n: 10, t: "Fase 3: activar y medir el recuerdo objetivo", cap: 3, pir: "media", mods: [
  { t: "La imagen y la peor parte",
    tip: "La fase 3 activa el recuerdo objetivo y mide su estado para tener una línea base. Es breve y muy estructurada, con un orden fijo: imagen, CN, CP, VOC, emoción, SUD y localización corporal. La imagen representa la peor parte, la elige quien recuerda y no exige un relato completo. Puede ser un sonido, un olor o una sensación física.",
    v: [
      "Fase de evaluación=Fase 3: activar el recuerdo objetivo y medir su estado antes de procesarlo",
      "Peor parte=Momento más perturbador del recuerdo, elegido por quien recuerda",
      "Punto de entrada=Función de la imagen: lo que se trae a la mente al iniciar la fase 4",
      "Línea base=Medida del estado del recuerdo antes de intervenir, para comparar los cambios",
      "Imagen no visual=Sonido, olor o sensación física que representa lo más intenso",
      "Ausencia de imagen=Basta entonces con pensar en el incidente tal como se recuerda",
      "Recuerdo objetivo=Recuerdo elegido en el plan de tratamiento para procesarlo",
      "Reevaluación=Revisión al inicio de la sesión siguiente si el recuerdo quedó incompleto"
    ],
    g: [
      "La fase 3 tiene dos funciones: activar el recuerdo objetivo y ___ su estado.|medir|narrar|cerrar",
      "En el EMDR, al contrario que en otras terapias centradas en el trauma, el relato ___ no es un requisito.|completo|inicial|escrito",
      "La imagen elegida funciona como punto de ___ al recuerdo.|entrada|salida|anclaje",
      "La evaluación se hace al comenzar el trabajo con cada recuerdo objetivo, no en cada ___.|sesión|tanda|fase",
      "La peor parte la decide quien recuerda, no el ___.|terapeuta|supervisor|protocolo"
    ],
    tf: [
      "La imagen de la fase 3 debe ser estrictamente visual o no puede iniciarse la evaluación.|F|Puede ser un sonido, un olor o una sensación, y si no hay imagen clara basta con pensar en el incidente.",
      "Si un recuerdo queda incompleto, en la sesión siguiente se rehace siempre la ficha completa de la fase 3.|F|Se reevalúa y se retoma desde donde está, sin rehacer la ficha salvo que el material haya cambiado mucho.",
      "En la fase 3 el orden de las preguntas no es arbitrario y se respeta.|V",
      "Según el modelo de procesamiento adaptativo, una experiencia no procesada queda guardada con sus imágenes, emociones, creencias y sensaciones.|V"
    ],
    q: [
      "Sonia, tras un accidente de autobús, elige como peor parte ver a un pasajero tendido en el asfalto, no el choque. ¿Cómo se valora?|Es válido: la peor parte la elige ella|Debe cambiarse por el momento del choque|Exige relatar antes todo el accidente|La peor parte la decide quien recuerda, y no hace falta contar el suceso con detalle.",
      "Un paciente dice que lo más intenso del recuerdo es el olor del hospital. ¿Qué indica el temario?|Usar ese olor como punto de entrada|Buscar una imagen visual del suceso|Descartar ese recuerdo como objetivo|La imagen no tiene por qué ser visual: si lo más intenso es un olor o un sonido, se usa ese elemento sensorial.",
      "¿Para qué sirve medir el recuerdo en la fase 3?|Para tener una línea base de cambios|Para comprobar la eficacia del tratamiento|Para elegir el recuerdo objetivo|Da una línea base. La eficacia se valora con instrumentos estandarizados, y el recuerdo objetivo se eligió en el plan de tratamiento.",
      "¿Cuál es el primer elemento que se obtiene en la fase 3?|La imagen de la peor parte|La cognición negativa actual|El SUD inicial del recuerdo|La secuencia empieza por la imagen, que sirve de punto de entrada al recuerdo."
    ],
    inc: [
      "Sobre la imagen en la fase 3|Requiere narrar antes el suceso con detalle|Representa la peor parte del recuerdo|Se vuelve a ella para medir los cambios|En el EMDR no hace falta un relato completo: basta con identificar el momento más perturbador."
    ],
    seq: [
      "Orden de la fase 3|Imagen>Cognición negativa>Cognición positiva>VOC>Emoción>SUD>Localización corporal"
    ],
    cls: [] },
  { t: "Cognición negativa y cognición positiva",
    tip: "La cognición negativa (CN) es una creencia negativa sobre uno mismo, en presente, generalizable e irracional aunque se sienta verdadera. No es una descripción del suceso ni una emoción. La cognición positiva (CP) comparte autorreferencia, presente y generalización, pero debe ser realista y formulada en positivo, y marca la dirección del tratamiento. Las cogniciones se agrupan en tres temas: responsabilidad, seguridad y control.",
    v: [
      "Cognición negativa=Creencia negativa sobre uno mismo, en presente y generalizable, ligada al recuerdo",
      "Cognición positiva=Creencia realista y en positivo que se querría tener de uno mismo al recordar",
      "Autorreferida=Que habla de uno mismo y no de otros ni del suceso",
      "Generalizable=Que va más allá del suceso y se aplica a otras situaciones de la vida",
      "Irracional=Que no se ajusta a la realidad aunque se sienta como verdadera",
      "Tema de responsabilidad=Defecto propio o culpa por lo que se hizo o no se hizo",
      "Tema de seguridad=Sensación de amenaza que continúa en el presente",
      "Tema de control=Impotencia y falta de opciones"
    ],
    g: [
      "«Me atropelló un coche» no es una cognición negativa, sino una ___.|descripción|emoción|valoración",
      "«Tengo miedo» no es una cognición negativa, sino una ___.|emoción|descripción|creencia",
      "«El mundo es peligroso» no sirve como cognición negativa porque no es ___.|autorreferida|generalizable|irracional",
      "La cognición positiva marca la dirección del tratamiento: es la creencia que se intentará reforzar en la fase ___.|5|4|6",
      "Las valoraciones negativas del modelo de ___ recuerdan a las cogniciones negativas del EMDR.|Ehlers y Clark|Korn y Leeds|Herbert et al."
    ],
    tf: [
      "La cognición negativa describe lo que la persona pensó durante el suceso.|F|Está en presente: es lo que se cree hoy al recordar, no lo que se pensó entonces.",
      "«Nunca más me pasará nada malo» es una cognición positiva poco adecuada porque no es realista.|V",
      "La cognición positiva debe formularse como negación de la negativa, por ejemplo «no soy un inútil».|F|Conviene formularla en positivo, como algo que se afirma: «valgo» mejor que «no soy un inútil».",
      "«Debería haber hecho algo» es un ejemplo de cognición negativa del tema de la responsabilidad.|V"
    ],
    q: [
      "¿Cuál de estas frases es una cognición negativa adecuada?|«Estoy en peligro»|«Siento mucho miedo»|«La carretera es peligrosa»|Es autorreferida, en presente y generalizable. Las otras son una emoción y una frase que no habla de uno mismo.",
      "Sonia propone como CP «soy fuerte» y, tras hablarlo, la ajusta a «hice lo que pude en ese momento». ¿Qué mejora con el cambio?|Que resulte más creíble y realista|Que se centre en el suceso concreto|Que niegue la cognición negativa|La CP debe ser realista y alcanzable. Una CP poco creíble no llega a sentirse verdadera y bloquea el trabajo posterior.",
      "Un paciente dice «soy débil por no haber ayudado». ¿A qué tema pertenece esta cognición?|Responsabilidad|Seguridad|Control y elección|Expresa un defecto propio o una culpa por lo que se hizo o no se hizo, rasgo del tema de la responsabilidad.",
      "¿Qué dos rasgos distinguen la CP de la CN?|Ser realista y estar en positivo|Estar en presente y ser autorreferida|Ser generalizable y estar en pasado|CP y CN comparten autorreferencia, presente y generalización. La CP añade ser realista y formularse en positivo."
    ],
    inc: [
      "Sobre la cognición negativa|Puede ser una emoción, como «tengo miedo»|Es autorreferida y se formula en presente|Es generalizable a otras situaciones vitales|«Tengo miedo» es una emoción, no una cognición negativa. Un ejemplo válido sería «no tengo control»."
    ],
    seq: [],
    cls: [
      "Tema de la cognición|Responsabilidad: «Soy culpable»; «Hice lo que pude»|Seguridad: «Estoy en peligro»; «Ahora estoy a salvo»|Control y elección: «No tengo control»; «Ahora puedo elegir»"
    ] },
  { t: "Las escalas VOC y SUD",
    tip: "La VOC mide cuánto de verdadera se siente ahora la CP, de 1 a 7, con una respuesta visceral, y se aplica siempre a la CP. El SUD mide la perturbación actual del recuerdo, de 0 a 10, y procede de Wolpe. Ambas dan una línea base y guían la sesión, pero son subjetivas y no sustituyen a medidas de resultado como la CAPS-5 o la PCL-5.",
    v: [
      "VOC=Validez de la cognición: cuánto de verdadera se siente la CP, de 1 a 7",
      "SUD=Unidades subjetivas de perturbación: malestar actual del recuerdo, de 0 a 10",
      "Wolpe=Autor que propuso la escala de perturbación en la terapia de conducta",
      "Respuesta visceral=Puntuación sentida, no razonada, que se pide en la VOC",
      "SUD ecológico=Un 1 aceptado cuando hay razones realistas para algo de malestar",
      "Medida subjetiva=Dato que pide y anota el propio terapeuta, útil para guiar la sesión",
      "CAPS-5 y PCL-5=Instrumentos estandarizados de TEPT para valorar la eficacia",
      "Meta de la instalación=Llegar a una VOC de 7"
    ],
    g: [
      "La escala VOC va de 1, completamente falsa, a ___, completamente verdadera.|7|10|5",
      "La escala SUD va de ___, ninguna perturbación, a 10, la máxima imaginable.|0|1|3",
      "Al puntuar la VOC se pide una respuesta ___, no racional.|visceral|reflexiva|consensuada",
      "En la fase 3, la VOC se pide justo después de formular la ___.|cognición positiva|cognición negativa|emoción actual",
      "En la fase 3, el SUD se mide justo después de nombrar la ___.|emoción|imagen|cognición positiva"
    ],
    tf: [
      "La VOC puede aplicarse a la cognición negativa para ver cuánto ha perdido credibilidad.|F|La VOC se aplica siempre a la cognición positiva, nunca a la negativa.",
      "Shapiro incorporó el SUD desde el primer estudio de 1989.|V",
      "La VOC y el SUD son medidas adecuadas de resultado para evaluar la eficacia de un tratamiento.|F|Son subjetivas y guían la sesión. La eficacia se valora con instrumentos estandarizados, como la CAPS-5 o la PCL-5.",
      "Alguien puede saber que no tuvo la culpa y, aun así, puntuar bajo en la VOC una CP sobre ello.|V"
    ],
    q: [
      "Al terminar el procesamiento, Sonia puntúa SUD 0 y VOC 2. ¿Cómo se interpreta?|Ya no perturba, pero falta integrar la CP|El trabajo con ese recuerdo está terminado|Hay que repetir la fase 3 con otra imagen|Con SUD 0 el recuerdo ya no perturba, pero un VOC de 2 indica que la creencia positiva aún no se siente verdadera.",
      "¿Qué combinación de rango y objeto es correcta?|VOC de 1 a 7, sobre la CP|VOC de 0 a 10, sobre la CN|SUD de 1 a 7, sobre el recuerdo|La VOC va de 1 a 7 y mide la CP. El SUD va de 0 a 10 y mide la perturbación del recuerdo.",
      "¿Cuándo se acepta un SUD de 1 como final?|Cuando hay razones ecológicas|Cuando el VOC ya es 7|Cuando la sesión va a terminar|Se acepta un 1 si, por ejemplo, el suceso sigue siendo objetivamente triste o la situación de riesgo no ha terminado del todo.",
      "Una de las críticas al estudio de 1989 se relaciona con estas escalas. ¿Cuál?|Se apoyaba en medidas subjetivas|Usaba una escala VOC de 0 a 10|No registró el SUD antes de tratar|Se apoyaba en medidas subjetivas como la SUD, y la autora era a la vez terapeuta y evaluadora."
    ],
    inc: [
      "Sobre las escalas VOC y SUD|La VOC procede de la terapia de conducta|El SUD mide la perturbación actual|La meta en desensibilización es SUD 0|La VOC es propia del EMDR (Shapiro). La que procede de la terapia de conducta de Wolpe es el SUD."
    ],
    seq: [],
    cls: [
      "Escala|VOC: de 1 a 7; cognición positiva; Shapiro|SUD: de 0 a 10; perturbación del recuerdo; Wolpe"
    ] },
  { t: "Emoción y localización corporal",
    tip: "La emoción se pide al juntar la imagen y la CN, y es la que se siente ahora al recordar, no la que se sintió durante el suceso. Justo después se mide el SUD. La localización corporal busca una ubicación, no una interpretación: completa la activación, ofrece otra vía de seguimiento y prepara el examen corporal. Con cualquiera de los mecanismos propuestos, la fase 3 inicia una exposición breve.",
    v: [
      "Emoción actual=La que surge hoy al juntar imagen y CN, quizá distinta de la del suceso",
      "Localización corporal=Lugar del cuerpo donde se nota la perturbación al evocar el recuerdo",
      "Exposición breve=Lo que inicia la fase 3 con cualquiera de los mecanismos propuestos",
      "Embotamiento=Señal de desconexión que puede explicar no notar nada en el cuerpo",
      "Imagen y CN juntas=Combinación que activa el recuerdo con más fuerza antes de nombrar la emoción",
      "Examen corporal=Fase 6, que la localización corporal prepara",
      "Herbert et al. (2000)=Críticos para quienes lo eficaz es la exposición y lo añadido aporta poco",
      "Memoria de trabajo=Hipótesis según la cual la doble tarea vuelve menos intenso un recuerdo vívido"
    ],
    g: [
      "Al nombrar la emoción no se pregunta qué sintió durante el suceso, sino qué siente ___.|ahora|entonces|después",
      "Quien sintió terror durante un asalto puede sentir hoy, al recordarlo, sobre todo vergüenza o ___.|rabia|alivio|calma",
      "Con la localización corporal no se busca una interpretación, sino una ___.|ubicación|explicación|emoción",
      "La localización corporal prepara el examen corporal de la fase ___.|6|5|7",
      "Desde la hipótesis de la memoria de trabajo, la doble tarea de la fase ___ hará menos intenso el recuerdo.|4|3|5"
    ],
    tf: [
      "La emoción que se procesa es la que se sintió en el momento del suceso.|F|Es la emoción actual, la que surge al recordarlo hoy, que puede diferir mucho de la del suceso.",
      "La emoción se nombra después de juntar la imagen y la cognición negativa.|V",
      "Durante el procesamiento, los cambios en la sensación corporal pueden indicar avance aunque no surjan imágenes nuevas.|V",
      "Decir que no se nota nada en el cuerpo indica siempre falta de costumbre de atender a las sensaciones.|F|Puede reflejar poca costumbre, pero también desconexión o embotamiento, señales que se habrán valorado en la fase 1."
    ],
    q: [
      "Al juntar la imagen y «soy débil por no haber ayudado», Sonia nombra culpa y tristeza. ¿Qué se pide justo después?|El SUD|La VOC|La CP|Tras nombrar la emoción se mide el SUD, que cuantifica su intensidad, y por último la localización corporal.",
      "¿Qué NO es una función de la localización corporal en la fase 3?|Interpretar el significado del síntoma|Completar la activación del recuerdo|Preparar el examen corporal|Se busca una ubicación, no una interpretación. Completa la activación, da otra vía de seguimiento y prepara la fase 6.",
      "Según los críticos citados en el temario, ¿qué aportan los componentes cognitivos y corporales?|Poco frente al procesamiento|La mayor parte del efecto del EMDR|Lo mismo que los movimientos oculares|Para Herbert et al. (2000), lo eficaz es una exposición imaginal breve con reevaluación, y lo añadido aporta poco.",
      "Un paciente sintió terror durante un asalto y hoy, al recordarlo, nota sobre todo rabia. ¿Qué emoción se registra?|La rabia que siente ahora|El terror que sintió entonces|La mezcla de ambas emociones|Se registra la emoción actual, que es la que está guardada con el recuerdo y la que se procesará."
    ],
    inc: [
      "Sobre la fase 3 y la exposición|La fase 3 evita contactar con el recuerdo|Activa imagen, creencia, emoción y cuerpo|Es el inicio de una exposición breve|La fase 3 activa deliberadamente el recuerdo. El EMDR incluye una exposición imaginal breve e intermitente."
    ],
    seq: [],
    cls: [] }
] },
{ n: 11, t: "Fase 4: desensibilización", cap: 3, pir: "baja", mods: [
  { t: "Tandas y consignas básicas",
    tip: "La fase 4 alterna tandas breves de estimulación bilateral, con el recuerdo en mente, y pausas en las que la persona cuenta lo que nota. La duración de las tandas es variable, con una orientación de unos 20–30 movimientos. El terapeuta interviene lo mínimo y sostiene la atención dual. La exposición es breve, repetida e intermitente, no prolongada ni narrada como en la exposición prolongada.",
    v: [
      "Desensibilización=Fase 4: procesar el recuerdo objetivo con tandas hasta que el SUD baja a 0",
      "Tanda=Periodo breve de estimulación bilateral con el recuerdo en la mente",
      "Set=Término inglés para la tanda",
      "Intervención mínima=Postura del terapeuta que mantiene el proceso sin interpretarlo",
      "Atención dual=Atender a la vez al recuerdo y al presente, lo que separa el proceso de la revivencia",
      "Consigna inicial=Traer a la vez imagen, CN y sensación corporal y seguir la estimulación",
      "20–30 movimientos=Orientación formativa sobre la duración de una tanda, no una regla fija",
      "Exposición prolongada=Narrar el trauma en voz alta, en presente y con detalle, durante largo tiempo"
    ],
    g: [
      "La consigna inicial pide traer a la vez la imagen, la cognición negativa y la ___.|sensación corporal|cognición positiva|puntuación del SUD",
      "Tras cada tanda, el terapeuta invita a ___ y a soltar.|respirar|relatar|puntuar",
      "Al responder, el terapeuta propone seguir desde ahí sin ___ lo que se ha dicho.|interpretar|escuchar|repetir",
      "En la fase 4 la exposición al recuerdo es ___, repetida e intermitente.|breve|prolongada|narrada",
      "Como el SUD suele subir y oscilar antes de bajar, no se mide tras cada ___.|tanda|sesión|fase"
    ],
    tf: [
      "En la fase 4 se pide a la persona que se esfuerce en recordar y que relate lo ocurrido.|F|Solo se le pide que deje que surja lo que surja, sin esforzarse en recordar ni relatar.",
      "La duración de las tandas es una regla fija de 24 movimientos.|F|Es variable: se da como orientación una cifra en torno a 20–30, que se acorta o alarga según la respuesta.",
      "El malestar durante la desensibilización puede subir al principio y oscilar antes de bajar.|V",
      "La atención dual distingue el procesamiento de una simple revivencia.|V"
    ],
    q: [
      "Tras la primera tanda, Andrés dice: «Oigo el frenazo». ¿Qué respuesta del terapeuta encaja con el protocolo descrito?|«Sigue con eso»|«¿Qué crees que significa?»|«Puntúa ahora tu SUD»|El terapeuta escucha y propone seguir desde ahí, sin interpretar. El SUD se mide solo al volver al objetivo.",
      "¿Qué se pide a la persona durante las tandas de la fase 4?|Dejar que surja lo que surja|Esforzarse en recordar el suceso|Relatar el suceso en voz alta|No se le pide esforzarse ni relatar: solo notar lo que aparece mientras sigue la estimulación.",
      "¿Cuál es la tarea principal del terapeuta en la fase 4?|Mantener el proceso y vigilar la ventana|Interpretar cada asociación que surge|Guiar el relato completo del suceso|Su postura es de intervención mínima: mantiene el proceso, vigila la ventana de tolerancia y sostiene la atención dual.",
      "¿Qué hace el terapeuta tras cada tanda, según el temario?|Invita a respirar y pregunta qué nota|Mide el SUD y anota la puntuación|Interpreta la imagen que ha surgido|Invita a respirar, pregunta de forma abierta qué nota y propone seguir desde ahí, sin interpretar."
    ],
    inc: [
      "Sobre la fase 4|Exige contar el trauma con todo detalle|Alterna tandas de estimulación y pausas breves|La duración de las tandas es variable|Pensar que en fase 4 hay que «contar el trauma» es un error frecuente: la exposición es breve e intermitente."
    ],
    seq: [
      "Después de cada tanda|Invitar a respirar y soltar>Preguntar qué nota ahora>Escuchar sin interpretar y proponer seguir"
    ],
    cls: [] },
  { t: "Seguir las asociaciones y volver al objetivo",
    tip: "Cada línea de asociaciones que surge entre tandas es un canal asociativo. La regla es seguir al paciente, sin elegir ni interpretar el canal. Cuando un canal se agota, se vuelve al recuerdo objetivo, y solo entonces se mide el SUD. La meta es un SUD de 0, o un 1 ecológico que la persona explica de forma creíble.",
    v: [
      "Canal asociativo=Línea de imágenes, emociones, recuerdos o sensaciones que surge al procesar",
      "Seguir al paciente=Continuar desde lo último dicho sin elegir ni interpretar",
      "Canal agotado=Lo que aparece ya no cambia o es neutro o positivo tras varias tandas",
      "Volver al objetivo=Evocar de nuevo el recuerdo inicial para comprobar su estado",
      "SUD ecológico=Un 1 que la persona justifica de forma creíble por su situación real",
      "SUD estancado=Un 3 o un 4 sin explicación, que indica material por procesar",
      "Hipótesis clínica=Estatus del modelo que explica los canales como conexiones entre redes",
      "Redes de memoria=Conexiones que, según el modelo, se abren con el recuerdo aislado"
    ],
    g: [
      "Un canal se considera agotado cuando lo que aparece ya no cambia o es neutro o ___.|positivo|intenso|confuso",
      "El SUD solo se mide al volver al ___.|objetivo|presente|lugar seguro",
      "Medir el SUD tras cada tanda convertiría la sesión en un registro de ___.|números|recuerdos|emociones",
      "Un SUD de 0 confirmado en varias tandas permite pasar a la fase ___.|5|6|7",
      "Andrés podría quedarse en un 1 porque «sigue siendo triste que pasara», un SUD que se considera ___.|ecológico|estancado|bloqueado"
    ],
    tf: [
      "Si Andrés pasa del frenazo a un recuerdo de su padre conduciendo, el terapeuta le pregunta por qué ha surgido.|F|No pregunta ni lo relaciona con el accidente: sigue al paciente y propone continuar con ese recuerdo.",
      "Al volver al objetivo puede aparecer material nuevo con malestar, y entonces se sigue con tandas desde él.|V",
      "Un SUD que se queda en 3 o 4 sin explicación puede aceptarse como ecológico.|F|Solo se acepta como ecológico un 1 justificado de forma creíble. Un 3 o 4 sin explicación indica material pendiente.",
      "Los canales asociativos se interpretan desde un modelo que es una hipótesis clínica, no un mecanismo demostrado.|V"
    ],
    q: [
      "Al volver al objetivo, el recuerdo parece más tranquilo y la persona puntúa un SUD de 2. ¿Qué indica el temario?|Más tandas desde lo que nota|Pasar a la instalación de la CP|Cerrar la sesión como completa|Con el recuerdo más tranquilo y el SUD por encima de 0, se hacen más tandas desde lo que la persona nota.",
      "¿Cuándo pide el terapeuta volver al recuerdo objetivo?|Cuando el canal se agota|Tras cada tanda de estimulación|Al empezar cada canal nuevo|Se vuelve al objetivo cuando lo que aparece ya no cambia o es neutro o positivo tras varias tandas.",
      "Durante la fase 4 surge un recuerdo de la infancia aparentemente ajeno al accidente. ¿Qué hace el terapeuta?|Sigue con él sin interpretarlo|Lo relaciona con el accidente|Vuelve al objetivo de inmediato|La regla general es seguir al paciente: no se elige el canal ni se interpreta, se continúa desde lo último dicho.",
      "¿Qué dos funciones tiene volver al objetivo?|Orientar y medir|Relajar e instalar|Interpretar y cerrar|Orienta, porque los canales pueden alejarse mucho, y mide, porque el SUD decide el paso siguiente o el cierre."
    ],
    inc: [
      "Sobre el SUD en la fase 4|Se mide al acabar cada tanda|Se mide al volver al recuerdo objetivo|Su meta es 0, o un 1 ecológico|Medirlo tras cada tanda interrumpiría el procesamiento. Solo se mide al volver al objetivo."
    ],
    seq: [],
    cls: [
      "Situación al volver al objetivo|Seguir con tandas: material perturbador nuevo; recuerdo más tranquilo con SUD de 2|Pasar a la fase 5: SUD 0 confirmado; SUD 1 ecológico"
    ] },
  { t: "Abreacciones: acompañar sin interrumpir",
    tip: "Una abreacción es una reacción emocional o corporal intensa durante el procesamiento, frecuente en las primeras tandas. La pauta es mantener la estimulación y acompañar, salvo que la persona use la señal de stop. Hay que distinguirla de una salida de la ventana de tolerancia, en la que se pierde la atención dual y se para. La abreacción no es el objetivo, pero tampoco hay que evitarla a toda costa.",
    v: [
      "Abreacción=Reacción emocional o corporal intensa durante el procesamiento",
      "Apoyo verbal breve=Frases cortas que recuerdan que es un recuerdo y que se está en la consulta",
      "Hiperactivación=Salida de la ventana hacia el pánico o la revivencia completa",
      "Hipoactivación=Salida de la ventana hacia el embotamiento, la mirada fija o la desconexión",
      "Ventana de tolerancia=Modelo didáctico de Siegel (1999) útil para dosificar",
      "Reducir la carga=Tandas más cortas, una parte menor del recuerdo o más distancia",
      "Señal de stop=Recurso de la fase 2 que se respeta también durante una abreacción",
      "Pico de activación=Punto tras el cual la activación suele bajar si se sostiene la tanda"
    ],
    g: [
      "Si se detiene la tanda en el punto de máxima activación, la persona puede aprender que esa emoción es ___.|intolerable|pasajera|adaptativa",
      "Las abreacciones son frecuentes sobre todo en las ___ tandas del procesamiento.|primeras|últimas|intermedias",
      "Si la persona pierde la atención dual y no responde, ha salido de su ventana de ___.|tolerancia|activación|atención",
      "La abreacción no es el objetivo: no cura «descargar» la emoción, sino ___ el recuerdo.|procesar|olvidar|revivir",
      "En una abreacción manejable, la persona conserva la atención ___.|dual|plena|selectiva"
    ],
    tf: [
      "Toda abreacción debe interrumpirse para evitar que la emoción aumente.|F|Si la persona sigue en su ventana, se mantiene la estimulación y se acompaña hasta que la activación baja.",
      "Hay sesiones de EMDR eficaces sin abreacciones intensas.|V",
      "Si la activación escala sin bajar y la persona no responde, se para, se orienta al presente y se reduce la carga.|V",
      "Durante una abreacción la persona entra en un estado de trance parecido a la hipnosis.|F|No hay inducción de trance: la persona está despierta, orientada y puede parar con la señal de stop."
    ],
    q: [
      "En la tercera tanda Andrés tiembla y nota el golpe en la espalda, pero responde a las frases del terapeuta. ¿Qué describe el temario?|Mantener la estimulación y acompañar|Parar la tanda y reorientarlo al presente|Cerrar la sesión como incompleta ya|Sigue dentro de su ventana: mantiene la atención dual y responde, así que se sostiene la tanda hasta que la activación baja.",
      "Una paciente se queda con la mirada fija y deja de responder durante una tanda. ¿Qué indica?|Salida hacia la hipoactivación|Abreacción dentro de la ventana|Salida hacia la hiperactivación|Mirada fija, embotamiento y desconexión indican hipoactivación. Se para, se orienta al presente y se reduce la carga.",
      "¿Qué rasgo distingue mejor una abreacción manejable de una salida de la ventana?|Si se mantiene la atención dual|La intensidad del llanto o del temblor|Que aparezcan sensaciones corporales|En la abreacción la persona sabe dónde está y responde. Fuera de la ventana, el pasado ocupa toda la atención.",
      "¿Por qué no se interrumpe por norma una abreacción dentro de la ventana?|Para no dejar el recuerdo activado sin procesar|Porque descargar la emoción es lo que cura|Porque el terapeuta no debe intervenir nunca|Si se para en el pico, la persona queda con el recuerdo activado y puede aprender que esa emoción es intolerable."
    ],
    inc: [
      "Sobre las abreacciones|Son el objetivo terapéutico del procesamiento|Son frecuentes en las primeras tandas|Suelen ir seguidas de una bajada del malestar|La abreacción no es el objetivo: lo que importa es procesar el recuerdo, y hay sesiones eficaces sin abreacciones intensas."
    ],
    seq: [],
    cls: [
      "Ventana de tolerancia|Hipoactivación: embotamiento; mirada fija; desconexión|Dentro de la ventana: atención dual; responde al terapeuta|Hiperactivación: pánico; revivencia completa"
    ] },
  { t: "Bucles y bloqueos: los entretejidos cognitivos",
    tip: "Un bucle es repetir el mismo contenido con la misma intensidad durante varias tandas, y un bloqueo, que el material deje de cambiar o el SUD se estanque alto. El primer paso es mecánico: cambiar dirección, velocidad, duración o modalidad de la estimulación. Si no basta, el entretejido cognitivo aporta brevemente información adaptativa, seguida de una tanda. No es una reestructuración cognitiva larga.",
    v: [
      "Bucle=Mismo contenido con la misma intensidad durante varias tandas seguidas",
      "Bloqueo=Material que deja de cambiar o SUD estancado alto al volver al objetivo",
      "Ajuste mecánico=Cambiar dirección, velocidad, duración o modalidad de la estimulación",
      "Entretejido cognitivo=Intervención breve que aporta información adaptativa para desbloquear",
      "Cognitive interweave=Término inglés del entretejido cognitivo",
      "Entretejido de responsabilidad=Pregunta como «¿Quién conducía el camión?»",
      "Entretejido de seguridad=Pregunta como «¿Dónde estás ahora mismo?»",
      "Entretejido de control=Pregunta como «¿Qué puedes hacer hoy que entonces no podías?»"
    ],
    g: [
      "Ante un bucle, el primer paso es ___: cambiar la estimulación.|mecánico|cognitivo|relacional",
      "Tras un entretejido se hace una nueva ___ para que la persona integre la información.|tanda|evaluación|sesión",
      "Si el terapeuta empieza a argumentar, la sesión deja de ser ___ y pasa a ser otra cosa.|EMDR|exposición|psicoeducación",
      "Intervenir demasiado ___ con un entretejido interrumpe un procesamiento que podría haber seguido solo.|pronto|tarde|poco",
      "Los entretejidos suelen apuntar a los mismos tres temas que organizan las ___.|cogniciones|emociones|tandas"
    ],
    tf: [
      "Un entretejido cognitivo es una reestructuración cognitiva larga en la que se debate la creencia.|F|Es una intervención breve, una pregunta o un dato, seguida de una tanda. Debatir la creencia saca la sesión del EMDR.",
      "Ante un bloqueo puede pedirse a la persona que se centre solo en la sensación corporal o en una parte de la imagen.|V",
      "El entretejido es lo primero que se prueba ante un bucle, antes de cualquier ajuste de la estimulación.|F|El primer paso es mecánico: cambiar dirección, velocidad, duración o modalidad. El entretejido llega si eso no basta.",
      "Decidir cuándo usar un entretejido es una de las habilidades que más se trabajan en la supervisión.|V"
    ],
    q: [
      "Andrés repite «Tenía que haber visto antes el camión» con SUD 5, y el terapeuta pregunta cuánto tiempo pasó hasta el golpe. ¿Qué tema aborda?|Responsabilidad|Seguridad|Control y elección|La pregunta aporta un dato que cuestiona la culpa que se atribuye, propia del tema de la responsabilidad.",
      "«¿Dónde estás ahora mismo?» es un entretejido dirigido sobre todo a…|la seguridad|la responsabilidad|el control|Apunta a un peligro que se vive como actual, propio del tema de la seguridad.",
      "Una persona repite «sigo viendo el camión, igual» durante varias tandas. ¿Qué se describe como primer paso?|Cambiar la dirección o la modalidad|Formular un entretejido cognitivo|Cerrar la sesión como incompleta|Ante un bucle, primero se prueban ajustes mecánicos de la estimulación. A menudo bastan para que el procesamiento se reanude.",
      "¿Qué ocurre justo después de un entretejido cognitivo?|Se hace una nueva tanda|Se debate la creencia|Se mide la VOC de la CP|La tanda permite que sea la propia persona quien integre la información, con la misma lógica que el resto del material."
    ],
    inc: [
      "Sobre los entretejidos cognitivos|Sustituyen el procesamiento del paciente|Suelen ser una pregunta o un dato breve|Se siguen de una tanda de estimulación|El terapeuta entreteje una pieza de información, pero no sustituye el procesamiento del paciente."
    ],
    seq: [
      "Ante un bucle o un bloqueo|Ajuste mecánico de la estimulación>Entretejido cognitivo>Nueva tanda"
    ],
    cls: [
      "Tema del entretejido|Responsabilidad: culpa total; «¿Quién conducía el camión?»|Seguridad: peligro vivido como actual; «¿Dónde estás ahora mismo?»|Control y elección: sentirse atrapado; «¿Qué puedes hacer hoy que entonces no podías?»"
    ] }
] },
{ n: 12, t: "Fases 5 a 7: instalar, revisar el cuerpo y cerrar", cap: 3, pir: "baja", mods: [
  { t: "Instalación de la cognición positiva",
    tip: "La fase 5 empieza cuando el SUD ha llegado a 0 o a un 1 ecológico. Primero se comprueba si la CP sigue siendo adecuada o hay otra mejor. Después se sostienen juntos el recuerdo y la CP durante las tandas, midiendo la VOC tras cada una hasta llegar a 7 o al máximo ecológico. Un VOC que no sube no se fuerza: puede haber una creencia que lo impida o material sin procesar.",
    v: [
      "Instalación=Fase 5: unir la CP al recuerdo procesado con tandas hasta VOC 7",
      "Comprobar la CP=Ver si la cognición elegida sigue encajando o hay otra mejor",
      "VOC=Cómo de verdadera se siente la CP, de 1 (falsa) a 7 (verdadera)",
      "Creencia que impide la CP=Idea como «si me siento seguro, bajaré la guardia y volverá a pasar»",
      "VOC por complacer=Un 7 dado con poca convicción, que no se toma como definitivo",
      "Máximo ecológico=Techo de VOC realista para esa persona",
      "Enlaces adaptativos=Descripción del modelo: fortalecer la unión con información ya existente",
      "PCL-5 y CAPS-5=Escalas estandarizadas con las que se valora también la evolución"
    ],
    g: [
      "La fase 5 comienza cuando el SUD ha llegado a 0 o a un 1 ___.|ecológico|estable|residual",
      "El primer paso de la instalación es ___ si la CP original sigue siendo la adecuada.|comprobar|discutir|demostrar",
      "Tras cada tanda de instalación se vuelve a medir la ___.|VOC|SUD|CN",
      "Un VOC que se queda en 4 o 5 tras varias tandas no se ___.|fuerza|mide|anota",
      "Si el VOC no sube porque queda material sin procesar, se vuelve a la fase ___.|4|3|6"
    ],
    tf: [
      "En la instalación puede sustituirse la CP elegida en la fase 3 por otra que encaje mejor.|V",
      "La instalación suele ser más larga que la desensibilización.|F|Suele ser más breve que la desensibilización.",
      "Un VOC de 7 dado con poca convicción, solo por complacer, se toma como definitivo.|F|Tampoco se toma como definitivo: la VOC pide una respuesta sentida, no complaciente.",
      "Si una creencia impide aceptar la CP, puede convertirse en un nuevo objetivo de procesamiento.|V"
    ],
    q: [
      "Tras procesar, a Andrés le encaja mejor «Hice lo que pude y ya pasó» que la CP que eligió en la fase 3. ¿Qué se hace?|Trabajar con la que él prefiera|Mantener siempre la CP original|Repetir la fase 3 desde el inicio|Se comprueba si la CP original sigue siendo adecuada o hay otra mejor, y se trabaja con la que la persona prefiera.",
      "Un paciente se queda en VOC 4 y comenta: «Si me siento seguro, bajaré la guardia y volverá a pasar». ¿Qué sugiere?|Una creencia que impide aceptar la CP|Que la instalación ya ha terminado|Que el SUD inicial estaba mal medido|Esa creencia bloquea la CP. Se explora y puede convertirse en un nuevo objetivo de procesamiento.",
      "En la instalación, ¿qué se mantiene en mente durante las tandas?|El recuerdo y la CP juntos|Solo la cognición positiva|El recuerdo y la CN juntos|Se pide sostener juntos el recuerdo y la CP, y tras cada tanda se vuelve a medir la VOC.",
      "¿Cuál es la meta de la fase 5?|VOC 7 o el máximo ecológico|SUD 0 o un 1 ecológico|VOC 10 sobre la CP elegida|La instalación busca una VOC de 7, o el máximo ecológico. El SUD 0 es la meta de la fase 4."
    ],
    inc: [
      "Sobre la instalación|La VOC se aplica aquí a la CN|Se mide la VOC tras cada tanda|Suele ser más breve que la desensibilización|La VOC siempre mide la cognición positiva, nunca la negativa."
    ],
    seq: [
      "Instalación de la CP|Comprobar la CP>Mantener juntos recuerdo y CP>Puntuar la VOC>Tandas con nueva medida de la VOC"
    ],
    cls: [
      "Escala y su uso|VOC: cognición positiva; guía la instalación; meta de 7|SUD: perturbación del recuerdo; guía la desensibilización; meta de 0"
    ] },
  { t: "El examen corporal",
    tip: "La fase 6 se hace con SUD 0 y la CP instalada: la persona sostiene el recuerdo y la CP y recorre mentalmente el cuerpo de la cabeza a los pies. Si nota una molestia, se trabaja con tandas, y si es agradable, puede reforzarse. Sirve para detectar material residual. No toda sensación es «trauma guardado en el cuerpo», y el procedimiento no necesita marcos como la teoría polivagal.",
    v: [
      "Examen corporal=Fase 6: recorrer el cuerpo con el recuerdo y la CP para detectar perturbación residual",
      "Material residual=Perturbación que queda, a menudo en el cuerpo, aunque el SUD haya bajado",
      "Examen limpio=Recorrido sin sensaciones molestas, que da el recuerdo por procesado",
      "Sensación molesta=Tensión, presión o nudo que se trabaja con tandas hasta que se neutraliza",
      "Sensación agradable=Alivio, ligereza o calor que puede reforzarse con una tanda breve",
      "Teoría polivagal=Marco corporal muy usado en formaciones y criticado por Grossman (2023)",
      "Grossman (2023)=Autor de críticas de fondo a un marco corporal difundido en las formaciones",
      "Salud física=Aspecto evaluado en la fase 1 por si una molestia tiene otra causa"
    ],
    g: [
      "En el examen corporal la persona recorre mentalmente el cuerpo de la cabeza a los ___.|pies|hombros|ojos",
      "Si surge material nuevo con malestar en el examen corporal, se procesa con la lógica de la fase ___.|4|3|5",
      "En la fase 6 se comprueba que no queda perturbación ___ con el recuerdo y la CP.|residual|inicial|cognitiva",
      "Una molestia en la espalda puede deberse a la postura, al cansancio o a una ___.|lesión|creencia|abreacción",
      "El valor añadido de la instalación y del examen corporal, por separado, está poco ___.|estudiado|discutido|aceptado"
    ],
    tf: [
      "El examen corporal se realiza cuando el SUD es 0 y la CP se ha instalado.|V",
      "Si el SUD ya es 0, el examen corporal es redundante porque no puede quedar perturbación.|F|Puede quedar tensión residual en el cuerpo aunque el recuerdo ya no altere. El examen sirve para detectarla.",
      "Toda sensación que aparezca en el examen corporal debe interpretarse como trauma guardado en el cuerpo.|F|Una molestia puede deberse a la postura, al cansancio o a una lesión. Por eso la fase 1 evalúa la salud física.",
      "El examen corporal no necesita apoyarse en la teoría polivagal: es un procedimiento de comprobación del protocolo.|V"
    ],
    q: [
      "Al recorrer el cuerpo, Andrés nota presión en la parte alta de la espalda, donde sintió el golpe. ¿Qué describe el protocolo?|Tandas centradas en esa sensación|Cerrar la sesión como incompleta|Volver a la fase 3 con otro recuerdo|La sensación residual se procesa con tandas hasta que desaparece o se vuelve neutra.",
      "Durante el examen corporal una persona nota alivio y ligereza en los hombros. ¿Qué contempla el temario?|Reforzarlo con alguna tanda breve|Procesarlo como material residual|Volver a medir el SUD inicial|Una sensación agradable puede reforzarse con alguna tanda breve.",
      "¿Qué estatus tiene la evidencia sobre el examen corporal como componente aislado?|Está poco estudiado|Está bien demostrado|Se ha descartado su utilidad|La investigación de componentes se ha centrado en los movimientos oculares. El examen corporal se apoya sobre todo en el modelo clínico.",
      "¿En qué fase forman parte de los canales asociativos las sensaciones corporales?|En la fase 4|En la fase 3|En la fase 6|En la fase 3 se localiza la perturbación, en la 4 las sensaciones forman parte de los canales y en la 6 se busca lo residual."
    ],
    inc: [
      "Sobre el examen corporal|Se basa en la teoría polivagal validada|Busca detectar perturbación residual|Se hace con el recuerdo y la CP en mente|La teoría polivagal ha recibido críticas de fondo (Grossman, 2023). El examen corporal no necesita apoyarse en ella."
    ],
    seq: [],
    cls: [
      "Resultado del examen corporal|Sensación molesta: tensión; presión; nudo|Sensación agradable: alivio; ligereza; calor"
    ] },
  { t: "Cerrar una sesión completa",
    tip: "La fase 7 se aplica en todas las sesiones, completas o no, para que la persona salga en equilibrio y orientada al presente. Una sesión es completa con SUD 0, VOC 7 y examen corporal limpio. El cierre incluye comprobar el estado, reconocer el trabajo, informar de lo esperable entre sesiones, pedir un registro y recordar los recursos. Necesita tiempo, y no se promete que todo esté resuelto.",
    v: [
      "Cierre=Fase 7: devolver a la persona al equilibrio al final de toda sesión",
      "Sesión completa=Termina con SUD 0, VOC 7 y examen corporal limpio",
      "Registro entre sesiones=Anotar sin analizar situación, imagen, emoción, pensamiento y sensación",
      "Reconocer el trabajo=Breve comentario sobre el esfuerzo, sin elogios excesivos",
      "Informar de lo esperable=Avisar de sueños o malestar transitorio para no vivirlos como retroceso",
      "Recordar los recursos=Tener presentes el lugar seguro o el contenedor hasta la próxima sesión",
      "60–90 minutos=Duración habitual de una sesión de EMDR",
      "Seguridad práctica=Comprobar que la persona puede conducir, trabajar o cuidar al salir"
    ],
    g: [
      "Al cerrar, el terapeuta hace un breve comentario sobre el esfuerzo, sin ___ excesivos.|elogios|silencios|registros",
      "El registro entre sesiones se revisa al empezar la sesión siguiente, en la fase ___.|8|1|3",
      "Informar de lo que puede pasar entre sesiones continúa el ___ de la fase 2.|consentimiento informado|registro de recursos|entrenamiento en calma",
      "Abrir un recuerdo nuevo muy cargado cuando queda poco tiempo obliga a cerrar deprisa una sesión que quedará ___.|incompleta|completa|bloqueada",
      "Al cerrar, el terapeuta no promete que el problema esté ___.|resuelto|activo|contenido"
    ],
    tf: [
      "La fase 7 solo se aplica cuando el recuerdo se ha procesado por completo.|F|Se aplica en todas las sesiones, tanto si el recuerdo se ha procesado por completo como si no.",
      "El registro entre sesiones debe analizar a fondo cada recuerdo que aparezca.|F|Se anota de forma breve lo que aparece, sin analizarlo a fondo, y se revisa en la sesión siguiente.",
      "Conviene reservar los últimos minutos de la sesión para el cierre.|V",
      "Si la persona va a conducir al salir, el terapeuta comprueba que está en condiciones.|V"
    ],
    q: [
      "Al final de una sesión completa, ¿qué frase del terapeuta se ajusta al cierre descrito?|«Si surgen sueños, anótalos»|«Ya está resuelto, no volverá»|«Analiza a fondo lo que surja»|Se informa de que el procesamiento puede continuar y se pide un registro breve. No se promete que todo esté resuelto.",
      "¿Qué condiciones definen una sesión completa?|SUD 0, VOC 7 y examen corporal limpio|SUD 0 y VOC 7, sin examen corporal|VOC 7 y SUD por debajo de 3|Una sesión es completa con SUD 0 (o 1 ecológico), VOC 7 (o el máximo ecológico) y examen corporal limpio.",
      "¿Para qué sirve el registro entre sesiones?|Para la reevaluación de la fase 8|Para medir la eficacia final|Para elegir un nuevo lugar seguro|Recoge material que se revisa al empezar la sesión siguiente, en la reevaluación de la fase 8.",
      "Andrés vino en transporte público y aún no conduce. ¿Qué hace el terapeuta en el cierre?|Pregunta cómo está para volver|Le pide que conduzca para probar|Inicia otro recuerdo objetivo|Comprueba cómo se encuentra para volver a casa y le recuerda que puede usar el lugar seguro si aparece malestar."
    ],
    inc: [
      "Sobre el cierre de una sesión completa|Incluye anticipar que todo irá bien|Incluye reconocer el trabajo hecho|Incluye recordar los recursos de la fase 2|El terapeuta no promete que el problema esté resuelto ni anticipa que todo irá bien."
    ],
    seq: [
      "Recorrido de una sesión completa|Desensibilización hasta SUD 0>Instalación de la CP>Examen corporal>Cierre"
    ],
    cls: [] },
  { t: "Cerrar una sesión incompleta",
    tip: "Una sesión es incompleta si, al acercarse el final, el SUD sigue por encima de 0 (o del 1 ecológico) o el VOC no llega a 6. Es habitual y no es un fracaso. No se instala la CP ni se hace el examen corporal completo. Se contiene el material con el contenedor, el lugar seguro o el anclaje, se informa de que el proceso puede seguir y se pide un registro.",
    v: [
      "Sesión incompleta=Termina con material pendiente, sin instalar la CP y con recursos",
      "Contenedor=Recurso imaginado donde se guarda lo pendiente hasta la siguiente sesión",
      "Lugar de calma=Imagen y sensaciones a las que se vuelve para recuperar el equilibrio",
      "Anclaje=Orientación al presente con los sentidos, la respiración o el contacto con el suelo",
      "VOC por debajo de 6=Uno de los criterios para considerar incompleta una sesión",
      "Reevaluación=Revisión de la fase 8 con la que empieza la sesión siguiente",
      "Últimos minutos=Tiempo que se reserva desde el principio para cerrar con calma",
      "Aspecto positivo=Se destaca en una sesión incompleta sin instalarlo formalmente"
    ],
    g: [
      "En una sesión incompleta no se instala la ___.|CP|CN|VOC",
      "Instalar la CP supone unirla a un recuerdo ya ___.|procesado|evaluado|activado",
      "Una sesión es incompleta si el VOC se queda por debajo de ___.|6|4|3",
      "Es preferible cerrar con calma una sesión incompleta que dejar a la persona ___.|activada|contenida|orientada",
      "En una sesión incompleta, los recursos de contención se usan ___.|siempre|nunca|a veces"
    ],
    tf: [
      "En una sesión incompleta se instala igualmente la CP para que la persona salga con una idea positiva.|F|No se instala: la CP no encaja con un recuerdo que conserva carga. Se contiene el material hasta la sesión siguiente.",
      "Que una sesión termine incompleta es habitual y no supone un fracaso del tratamiento.|V",
      "Cuando queda poco tiempo, conviene alargar las tandas para llegar a SUD 0 a toda costa.|F|Es un error común. Es preferible cerrar con calma una sesión incompleta que dejar a la persona activada.",
      "En una sesión incompleta también se informa de que el procesamiento puede continuar y se pide un registro.|V"
    ],
    q: [
      "Al acercarse el final de la sesión, el SUD del segundo recuerdo de Andrés está en 4. ¿Qué describe el temario?|Contener lo pendiente sin instalar la CP|Instalar la CP para cerrar en positivo|Alargar las tandas hasta llegar a SUD 0|Se cierra como incompleta: contenedor y lugar seguro, comprobar la orientación y pedir un registro de la semana.",
      "¿Por qué no se hace el examen corporal completo en una sesión incompleta?|Porque aún queda material por procesar|Porque el VOC ya ha llegado a 7|Porque se hará en la fase 2 siguiente|El examen corporal busca perturbación residual en un recuerdo ya procesado. Si el recuerdo conserva carga, no procede.",
      "¿Qué rasgo comparten la sesión completa y la incompleta?|Información y registro|Instalación de la CP|Examen corporal|Ambas incluyen informar de que el proceso puede seguir y pedir un registro. La CP y el examen corporal, solo en la completa.",
      "¿Cómo empieza la sesión siguiente a una incompleta?|Con la reevaluación de la fase 8|Con una nueva fase 3 completa|Con la instalación pendiente|Se retoma el recuerdo en el punto en que quedó, tras la reevaluación de la fase 8."
    ],
    inc: [
      "Sobre la sesión incompleta|Indica que el tratamiento está fracasando|Se usan recursos de contención|Puede destacarse algún aspecto positivo|Es una situación habitual, sobre todo con recuerdos complejos, y no es un fracaso del tratamiento."
    ],
    seq: [],
    cls: [
      "Tipo de sesión|Completa: instalación de la CP; examen corporal; SUD 0 o 1 ecológico|Incompleta: sin instalar la CP; contención siempre; SUD por encima de 0"
    ] }
] }
);

// SAIMAP Psicología · EMDR · Unidades 13–16
window.COURSE.units.push(
{ n: 13, t: "Fase 8: revisar, consolidar y mirar al futuro", cap: 3, pir: "baja", mods: [
  { t: "La reevaluación al empezar cada sesión",
    tip: "La fase 8, o reevaluación, abre cada sesión a partir de la segunda y responde a una pregunta: ¿se ha mantenido el cambio? Se revisan el recuerdo anterior (SUD y, si la sesión fue completa, la CP), el registro entre sesiones, los síntomas y la vida diaria. Funciona en dos niveles, la sesión y el plan de tratamiento, y la reaparición del malestar no significa que el procesamiento haya fallado.",
    v: [
      "Reevaluación=Fase 8: comprobar al inicio de cada sesión si el cambio se ha mantenido",
      "Registro entre sesiones=Anotación breve de sueños, recuerdos, pensamientos o malestar surgidos tras la sesión",
      "Nivel de la sesión=Revisión del recuerdo concreto que se trabajó la vez anterior",
      "Nivel del plan=Revisión de si el mapa de objetivos sigue siendo válido o conviene reordenarlo",
      "SUD 0 y CP estable=Resultado que permite pasar al siguiente objetivo del plan",
      "Sesión anterior incompleta=Situación en la que se continúa el procesamiento donde quedó",
      "Reaparición del malestar=Vuelta de la perturbación en un recuerdo que se daba por procesado",
      "Crisis actual importante=Situación que lleva a atender primero el presente y los recursos"
    ],
    g: [
      "La reevaluación abre cada sesión a partir de la ___.|segunda|primera|tercera",
      "Al evocar el recuerdo anterior, la perturbación se mide con el ___.|SUD|VOC|PCL-5",
      "Si el recuerdo anterior sigue perturbando, se suele retomar desde la fase 3 o la ___.|4|6|8",
      "Si la sesión anterior fue ___, se comprueba también si la CP sigue sintiéndose verdadera.|completa|incompleta|interrumpida",
      "En el nivel del plan se revisa si sigue siendo válido el mapa de objetivos de la fase ___.|1|2|4"
    ],
    tf: [
      "La reevaluación se realiza una sola vez, al terminar todo el tratamiento.|F|Abre cada sesión a partir de la segunda. Creer lo contrario es una trampa típica.",
      "Que el malestar reaparezca en un recuerdo ya procesado no implica que el procesamiento haya fallado.|V",
      "Tras una semana de crisis importante, la reevaluación puede llevar a dedicar la sesión al presente y a los recursos.|V",
      "Cuando surge material nuevo relevante, se procesa siempre de inmediato en esa misma sesión.|F|Se valora si se incorpora al mapa de objetivos, no se procesa de forma automática."
    ],
    q: [
      "Al empezar la tercera sesión, Andrés puntúa 0 el recuerdo del camión, pero el de la llamada del hospital, que quedó incompleto, está en 3. ¿Qué decisión recoge el temario?|Retomar el del hospital donde quedó|Pasar al siguiente objetivo del plan|Dar por cerrado el del hospital|Una sesión anterior incompleta se continúa donde quedó antes de abrir objetivos nuevos.",
      "Además del recuerdo trabajado, ¿qué se revisa en la reevaluación?|Registro, síntomas y vida diaria|Solo el VOC de la última CP|La DES-II y la historia clínica|Se revisan el registro entre sesiones, los cambios en intrusiones, evitación, sueño o activación y la vida diaria.",
      "Un recuerdo que tenía SUD 0 vuelve a perturbar en la reevaluación. ¿Qué lectura es coherente con el temario?|Indica dónde seguir trabajando|Demuestra que el EMDR ha fracasado|Obliga a cambiar de tratamiento|Puede deberse a canales sin explorar, a recuerdos anteriores conectados o a una situación actual que lo reactiva.",
      "Según el temario, ¿qué informa sobre el ritmo del tratamiento?|Lo estable que llega el recuerdo anterior|La duración fija de 90 minutos por sesión|El número de tandas hechas en la fase 4|Si el recuerdo anterior llega estable se avanza más rápido. Si se reactiva a menudo, cada objetivo necesita más tiempo."
    ],
    inc: [
      "Sobre la reevaluación (fase 8)|Solo se aplica si la sesión anterior fue incompleta|Revisa los sueños y recuerdos anotados entre sesiones|Funciona en el nivel de la sesión y en el del plan|Se hace al comienzo de cada sesión desde la segunda, sea cual sea el resultado de la anterior."
    ],
    seq: [],
    cls: [] },
  { t: "Procesar los disparadores actuales",
    tip: "Tras los recuerdos del pasado se trabaja la segunda vertiente, los disparadores actuales: situaciones, estímulos o sensaciones del presente que activan el malestar del trauma. Cada disparador se toma como objetivo y recorre las fases 3 a 7. El orden habitual es pasado, presente y futuro, y lo que se procesa es la respuesta desproporcionada o persistente, no una reacción proporcionada.",
    v: [
      "Disparador actual=Estímulo o situación presente que activa el malestar asociado al trauma",
      "Disparador interno=Sensación corporal o estado interno que reactiva el malestar del trauma",
      "Tres vertientes=Trabajo sobre pasado (recuerdos), presente (disparadores) y futuro (plantilla)",
      "Vertiente de presente=Segunda línea de trabajo, que sigue al procesamiento de los recuerdos",
      "Respuesta proporcionada=Reacción normal ante un estímulo, que no se toma como objetivo",
      "Respuesta desproporcionada=Angustia intensa o persistente ante un estímulo, que sí se procesa",
      "Explicación desde el aprendizaje=Respuesta mantenida y reforzada por sí misma, por ejemplo con la evitación",
      "Lectura desde el procesamiento adaptativo=Efecto del recuerdo no procesado extendido a situaciones presentes"
    ],
    g: [
      "Cada disparador se toma como objetivo y se recorren las fases 3 a ___.|7|5|8",
      "En un disparador se procesa la respuesta desproporcionada o ___, no la proporcionada.|persistente|esperable|adaptativa",
      "Para procesar un disparador se elige una situación concreta y ___ en la que apareció.|reciente|antigua|imaginada",
      "La fase ___ incluye identificar recuerdos y disparadores para tener el mapa completo.|1|2|3",
      "Andrés sentía ansiedad al notar el pecho oprimido por cualquier motivo, un disparador ___.|interno|externo|futuro"
    ],
    tf: [
      "Si se trabaja un disparador antes que el recuerdo que lo alimenta, el malestar tiende a reaparecer.|V",
      "Una vez procesado el recuerdo original, todos los disparadores dejan de estar activos.|F|Algunos pierden fuerza, pero otros siguen activos y requieren procesamiento específico, como el frenazo de Andrés.",
      "Los disparadores actuales se procesan con un procedimiento distinto al de los recuerdos, sin estimulación bilateral.|F|El procedimiento es el mismo: se identifican los elementos de la fase 3 y se procesa con tandas hasta SUD 0.",
      "Los disparadores internos suelen identificarse a partir del registro entre sesiones.|V"
    ],
    q: [
      "Andrés ya no se perturba al evocar el accidente, pero un frenazo lejano le provoca una oleada de angustia. ¿Cómo lo describe el temario?|Disparador actual que sigue activo|Respuesta proporcionada al peligro|Recuerdo del pasado sin procesar|El frenazo es un estímulo presente que activa la alarma aunque el recuerdo original ya no perturbe.",
      "Que Andrés se ponga alerta ante un frenazo brusco muy cerca de él es…|una reacción normal|un disparador interno|un objetivo de fase 3|Se procesa la respuesta desproporcionada o persistente, no la alerta ante un peligro cercano.",
      "¿Por qué el orden habitual sitúa el pasado antes que el presente?|Porque el malestar tendería a reaparecer|Porque los disparadores no se procesan|Porque el presente exige exposición en vivo|Si se trabaja un disparador antes del recuerdo que lo alimenta, el malestar tenderá a reaparecer.",
      "Tras procesar el recuerdo del hospital, la sirena deja de inquietar a Andrés. ¿Qué implica?|Que no requiere procesamiento propio|Que debe procesarse igualmente desde la fase 3|Que era una respuesta proporcionada|Algunos disparadores pierden fuerza al procesar el pasado, y la reevaluación lo muestra con un SUD ya bajo."
    ],
    inc: [
      "Sobre los disparadores actuales|Se trabajan antes que los recuerdos que los alimentan|Pueden ser externos, como una sirena, o internos|Algunos pierden fuerza al procesar los recuerdos del pasado|El orden habitual es pasado, presente y futuro. Trabajarlos antes hace que el malestar tienda a reaparecer."
    ],
    seq: [
      "Procesar un disparador actual|Elegir una situación concreta y reciente>Identificar imagen, CN, CP, VOC, emoción, SUD y localización>Procesar con tandas hasta SUD 0>Instalar la CP y hacer el examen corporal"
    ],
    cls: [
      "Tres vertientes en el caso de Andrés|Pasado: el camión en el retrovisor; la llamada desde el hospital|Presente: un frenazo en la calle; una sirena de ambulancia|Futuro: volver a conducir por la autovía"
    ] },
  { t: "La plantilla de futuro",
    tip: "La plantilla de futuro es la tercera vertiente: prepara para afrontar situaciones concretas que la persona aún evita o teme, una vez procesados pasado y presente. Se imagina la situación con la CP, se recorre como una película, se hacen tandas sobre el malestar que surja y se repite hasta verla con calma. Es un ensayo imaginal que no sustituye a la práctica en la vida real.",
    v: [
      "Plantilla de futuro=Ensayo imaginal de una situación venidera con la CP, procesando el malestar que surja",
      "Ensayo imaginal=Imaginar una conducta o situación para prepararse a afrontarla en la vida real",
      "Situación concreta=Escena específica, como conducir el lunes por la autovía del accidente",
      "Recorrido como película=Imaginar la situación de principio a fin, momentos difíciles incluidos",
      "Exposición en vivo=Afrontamiento real de la situación temida, tolerando el malestar hasta que baja",
      "Tercera vertiente=Línea de trabajo que se aborda tras procesar pasado y presente",
      "Prueba en la vida real=Afrontar la situación de verdad y comentarlo en la siguiente reevaluación",
      "Ensayo de habilidades=Imaginarse poniendo límites o pidiendo ayuda y reforzarlo con tandas"
    ],
    g: [
      "En la plantilla, la persona imagina la situación sosteniendo una cognición ___ adecuada.|positiva|negativa|disociada",
      "Si surge malestar en algún momento de la película, se hacen ___ sobre ese punto.|tandas|pausas|preguntas",
      "La plantilla de futuro tiene formato ___, en la consulta.|imaginal|real|grupal",
      "En la exposición en vivo, el malestar se ___ hasta que baja.|tolera|procesa|instala",
      "La situación elegida para la plantilla debe ser ___, no «conducir en general».|concreta|reciente|agradable"
    ],
    tf: [
      "La plantilla de futuro puede trabajarse al principio del tratamiento, antes de procesar el pasado.|F|Se trabaja cuando pasado y presente ya no generan una carga importante. Hacerlo antes es una trampa típica.",
      "La plantilla de futuro sustituye a la práctica en la vida real.|F|Es un paso previo. El cambio se consolida al afrontar la situación de verdad, y se comenta en la reevaluación.",
      "Las técnicas de ensayo imaginal tienen una larga tradición en la terapia de conducta.|V",
      "Si al probar la situación real aparece malestar, ese material puede convertirse en un nuevo objetivo.|V"
    ],
    q: [
      "¿Qué situación es adecuada para una plantilla de futuro según el temario?|Conducir el lunes por la autovía del accidente|Conducir en general, en cualquier circunstancia|Recordar el primer episodio de la historia vital|Debe ser concreta, no «conducir en general». Buscar el primer episodio corresponde al mapa de objetivos.",
      "¿En qué se diferencia la plantilla de futuro de la exposición en vivo?|El malestar se procesa con tandas|Se tolera el malestar hasta que baja|Se hace en la situación temida real|En la plantilla el malestar se procesa con tandas en la consulta. En la exposición en vivo se tolera.",
      "¿Por qué importa el orden de las vertientes para la plantilla de futuro?|El malestar sería alto y difícil de resolver|La CP no podría formularse en futuro|La plantilla solo se usa con disparadores internos|Si pasado y presente no se han procesado bien, el malestar al imaginar el futuro puede ser muy alto.",
      "Tras procesar su trauma, una paciente necesita poner límites a su jefe, algo que siempre evitó. ¿Qué uso de la plantilla describe el temario?|Ensayo imaginal de la nueva habilidad|Registro de sueños entre sesiones|Recuerdo de la primera vez que ocurrió|Además de procesar el malestar, la plantilla sirve para ensayar nuevas habilidades y reforzarlas con tandas."
    ],
    inc: [
      "Sobre la plantilla de futuro|Su valor específico está bien demostrado por separado|Prepara para situaciones que la persona aún evita|Se repite el ensayo hasta recorrer la situación con calma|El valor específico de la plantilla, separado del resto del protocolo, está poco estudiado."
    ],
    seq: [
      "Pasos de la plantilla de futuro|Elegir una situación concreta>Imaginarla con la CP>Recorrerla como una película>Hacer tandas sobre el malestar que surja>Repetir hasta verla con calma"
    ],
    cls: [
      "Plantilla de futuro o exposición en vivo|Plantilla de futuro: formato imaginal; en la consulta; malestar procesado con tandas; tras procesar pasado y presente|Exposición en vivo: formato real; en la situación temida; malestar tolerado hasta que baja; momento variable"
    ] },
  { t: "Cuándo y cómo terminar el tratamiento",
    tip: "El tratamiento termina cuando se alcanzan los objetivos: recuerdos con SUD 0 (o 1 ecológico), VOC 7 y examen corporal limpio, disparadores sin respuesta desproporcionada, plantilla de futuro trabajada y síntomas reducidos según escalas como PCL-5 o CAPS-5. No hay una cifra única de sesiones: NICE habla de en torno a 8–12, más si hay varios traumas. El final se prepara, incluye seguimiento y a veces consiste en derivar.",
    v: [
      "Seguimiento=Sesiones espaciadas tras el tratamiento para comprobar que los cambios se mantienen",
      "Examen corporal limpio=Ausencia de tensión residual al evocar el recuerdo con la CP",
      "NICE=Guía que sitúa el tratamiento en torno a 8–12 sesiones, más si hay varios traumas",
      "Duración de cada sesión=Entre 60 y 90 minutos",
      "PCL-5 y CAPS-5=Escalas estandarizadas con las que se comprueba la reducción de síntomas",
      "Derivar=Reorientar a otro profesional si surgen problemas que el EMDR no aborda bien",
      "Preparación del final=Repaso de cambios, dificultades pendientes y cómo afrontar posibles recaídas",
      "Van den Berg (2015)=Ensayo en psicosis y TEPT que aplicó 8 sesiones"
    ],
    g: [
      "Uno de los criterios para terminar es que los disparadores ya no provoquen una respuesta ___.|desproporcionada|emocional|corporal",
      "La reducción de síntomas se comprueba con escalas estandarizadas como la PCL-5 o la ___.|CAPS-5|DES-II|VOC",
      "Aniversarios o acontecimientos parecidos pueden ___ el malestar tras el alta.|reactivar|eliminar|instalar",
      "Para dar un recuerdo por procesado se busca SUD 0, VOC ___ y examen corporal limpio.|7|10|5",
      "Si surgen problemas que el EMDR no aborda bien, el final del tratamiento puede consistir en ___.|derivar|procesar|instalar"
    ],
    tf: [
      "Una PCL-5 baja basta por sí sola para terminar el tratamiento, aunque persista la evitación.|F|El final exige alcanzar todos los objetivos: también disparadores sin respuesta desproporcionada y plantilla de futuro trabajada.",
      "Shapiro (1989) informó de mejoras tras una sola sesión en 22 personas.|V",
      "El seguimiento se considera parte del tratamiento.|V",
      "Si durante el tratamiento aparece un consumo grave, el temario indica mantener el plan de EMDR sin cambios.|F|Ante problemas que el EMDR no aborda bien, lo adecuado es reorientar el plan o derivar a otro profesional."
    ],
    q: [
      "¿Qué papel tienen la PCL-5 o la CAPS-5 al final del tratamiento?|Comprobar la reducción de síntomas|Medir la creencia positiva instalada|Cribar la disociación antes del alta|Son escalas estandarizadas de TEPT. La VOC mide la creencia positiva y la DES-II criba la disociación.",
      "¿Qué número de sesiones es orientativo en un trauma único y bien delimitado?|Pocas sesiones|Más de cuarenta|Un mínimo de veinte|El número varía mucho: pocas en un trauma único, muchas más con varios traumas o un cuadro complejo.",
      "Tras doce sesiones, un paciente conduce de nuevo y su PCL-5 está por debajo del punto de corte. ¿Qué paso recoge el temario?|Acordar una sesión de seguimiento|Iniciar otra fase de estabilización|Repetir la historia clínica completa|El seguimiento permite comprobar que los cambios se mantienen y detectar a tiempo una recaída.",
      "¿Qué conviene identificar al preparar el final del tratamiento?|Situaciones que puedan reactivar el malestar|Recuerdos olvidados que haya que recuperar|Nuevos traumas para procesar en el futuro|Aniversarios o acontecimientos parecidos pueden reactivar el malestar, y se recuerdan los recursos aprendidos."
    ],
    inc: [
      "Sobre el final del tratamiento|Existe una cifra única de sesiones para todos|Las sesiones suelen durar entre 60 y 90 minutos|El número aumenta cuando hay varios traumas|No hay una cifra única: pocas sesiones en un trauma único, muchas más con varios traumas o un cuadro complejo."
    ],
    seq: [],
    cls: [] }
] },
{ n: 14, t: "Regulación y estabilización: cuánta y cuándo", cap: 4, pir: "baja", mods: [
  { t: "El modelo por fases y su origen",
    tip: "El modelo de tratamiento por fases procede sobre todo de Herman (1992), que describió tres etapas: seguridad y estabilización, recuerdo y duelo, y reconexión. Pasó a las directrices de la ISTSS para el TEPT complejo (Cloitre et al., 2012). Nació de la experiencia clínica, no de ensayos comparativos. Conviene distinguir preparar (fase 2, breve) de estabilizar (etapa larga, a veces de meses).",
    v: [
      "Modelo por fases=Tratamiento en etapas: seguridad y estabilización, recuerdo y duelo, reconexión",
      "Herman (1992)=Autora de la formulación más influyente de las tres etapas de recuperación",
      "Cloitre et al. (2012)=Directrices de consenso de la ISTSS para el TEPT complejo",
      "Reconexión=Etapa final: reconstruir la vida cotidiana, los vínculos y los proyectos",
      "Recuerdo y duelo=Etapa de trabajo con los recuerdos traumáticos y con lo que se perdió",
      "Preparación=Fase 2: entender el método y disponer de recursos, breve e integrada en el plan",
      "Estabilización larga=Etapa previa, a veces de meses, hasta lograr una regulación estable",
      "Ventana de tolerancia=Zona en la que se puede sentir y pensar a la vez, modelo didáctico (Siegel, 1999)"
    ],
    g: [
      "Herman describió la recuperación tras el trauma en ___ etapas sucesivas.|tres|dos|cuatro",
      "La etapa final del modelo de Herman es la ___.|reconexión|estabilización|exposición",
      "Las directrices de la ___ para el TEPT complejo recomendaban empezar estabilizando.|ISTSS|NICE|OMS",
      "El riesgo principal de la estabilización larga es ___ indefinidamente el procesamiento.|aplazar|acelerar|fragmentar",
      "El TEPT complejo está recogido hoy en la ___.|CIE-11|DSM-5|CIE-10"
    ],
    tf: [
      "El modelo por fases nació de ensayos que lo compararon con el tratamiento directo.|F|Nació de la experiencia clínica, no de ensayos que lo compararan con la alternativa.",
      "La ventana de tolerancia es un modelo didáctico útil, no una teoría contrastada con datos.|V",
      "En la preparación de la fase 2, el criterio para avanzar es la estabilidad clínica juzgada por el terapeuta.|F|Ese es el criterio de la estabilización larga. En la preparación son comprensión, consentimiento y recursos.",
      "Nadie discute la utilidad de la fase 2. Lo que se discute es añadir antes una etapa larga de estabilización.|V"
    ],
    q: [
      "¿Cuál es la segunda etapa de recuperación según Herman (1992)?|Recuerdo y duelo|Seguridad y estabilización|Reconexión|Primero seguridad y estabilización, después recuerdo y duelo y, por último, reconexión.",
      "Con el lenguaje de la ventana de tolerancia, ¿qué pretende el modelo por fases antes de procesar?|Que la persona tolere más activación|Que deje de sentir cualquier activación|Que se mantenga en hipoactivación|Busca ampliar la ventana: tolerar más activación sin pasar a la hiperactivación ni a la hipoactivación.",
      "Marina sufrió una agresión hace dos años y tiene pesadillas. ¿Qué haría un enfoque directo según el temario?|Preparación breve y luego procesar|Estabilizar sin límite fijado de antemano|Solo recursos, sin procesar nunca|Tras la historia clínica y una preparación breve se empezaría a procesar. Sin límite fijado es el enfoque por fases estricto.",
      "¿Qué razonamiento justificaba estabilizar antes de procesar?|El riesgo de desbordarse al activar recuerdos|Ensayos que mostraban peor evolución sin ella|La prohibición de procesar en el TEPT complejo|Se temía que una persona mal regulada se desbordara, empeorara o abandonara. Era una lógica clínica, no un dato de ensayos."
    ],
    inc: [
      "Sobre el modelo por fases|Se apoya en ensayos que lo compararon con preparar sin más|Su formulación más influyente es la de Herman (1992)|Se ha usado mucho en EMDR para trauma complejo o disociación|Nació de la experiencia clínica. No hay ensayos que lo compararan con la alternativa."
    ],
    seq: [
      "Etapas de recuperación según Herman (1992)|Seguridad y estabilización>Recuerdo y duelo>Reconexión"
    ],
    cls: [
      "Preparación o estabilización larga|Preparación: fase 2 del protocolo; breve e integrada en el plan; comprensión, consentimiento y recursos|Estabilización larga: modelo por fases; a veces de meses; estabilidad juzgada por el terapeuta; riesgo de aplazar sin fin"
    ] },
  { t: "Lo que dicen los ensayos sobre estabilizar antes",
    tip: "De Jongh et al. (2016) concluyeron que no hay evidencia rigurosa de que una fase larga de estabilización sea necesaria, ni de que el tratamiento centrado en el trauma sea peligroso en el TEPT complejo. Van den Berg et al. (2015) aplicaron EP y EMDR sin estabilización a personas con psicosis y TEPT, con seguridad y eficacia. La postura ajustada es cribar, preparar lo suficiente y no retrasar sin una razón concreta.",
    v: [
      "De Jongh et al. (2016)=Revisión crítica de las guías para el TEPT complejo en adultos",
      "Van den Berg (2015)=Ensayo con 155 personas con psicosis y TEPT: EP, EMDR y lista de espera",
      "Carga de la prueba=Recae en quien propone retrasar un tratamiento eficaz",
      "Tratamiento directo=Preparación breve seguida de procesamiento centrado en el trauma",
      "Lista de espera=Grupo control del ensayo en psicosis, superado por la EP y el EMDR",
      "Remisión completa=Resultado en el que la EP superó al EMDR al final del ensayo en psicosis",
      "Objetivo acotado=Necesidad concreta previa al procesamiento, con un final previsto",
      "Disociación media baja=Rasgo de muchos estudios que limita lo que se sabe de los casos graves"
    ],
    g: [
      "En el ensayo de van den Berg et al. (2015) participaron ___ personas con psicosis y TEPT.|155|347|60",
      "En ese ensayo abandonó el 20,0 % con EMDR y el ___ con EP.|24,5 %|2,3 %|38 %",
      "A los 12 meses no hubo ___ entre la EP y el EMDR.|diferencias|similitudes|comparaciones",
      "La trampa típica es confundir «no se ha demostrado necesaria» con «es ___».|perjudicial|eficaz|frecuente",
      "La pregunta del clínico pasa a ser qué necesita la persona, en concreto, para procesar con ___.|seguridad|rapidez|exposición"
    ],
    tf: [
      "De Jongh et al. (2016) concluyeron que la estabilización larga es perjudicial.|F|Concluyeron que no se ha demostrado necesaria, que no es lo mismo que perjudicial.",
      "El ensayo de van den Berg et al. (2015) comparó directamente el tratamiento con y sin estabilización.|F|No hizo esa comparación. Mostró que prescindir de la estabilización no fue dañino en esa muestra.",
      "En el ensayo en psicosis no aumentaron los efectos adversos.|V",
      "Al final del ensayo en psicosis, la EP logró más remisiones completas que el EMDR.|V"
    ],
    q: [
      "¿Qué concluyeron de Jongh et al. (2016) sobre la estabilización larga en el TEPT complejo?|Falta evidencia de que sea necesaria|Hay evidencia de que es perjudicial|Procesar sin ella resulta peligroso|No hay evidencia rigurosa de que sea necesaria ni de que el tratamiento centrado en el trauma sea peligroso.",
      "Un equipo atiende a pacientes con psicosis y TEPT y duda de si pueden recibir EMDR. ¿Qué dato del temario es pertinente?|EMDR y EP sin estabilización fueron seguros|La psicosis excluye tratar el trauma|Hacen falta meses de estabilización previa|Van den Berg et al. (2015) hallaron EP y EMDR seguros y eficaces frente a lista de espera, sin estabilización previa.",
      "¿Cuál es una objeción razonable a estos datos?|La disociación media de la muestra era baja|Los ensayos usaban estabilización larga|El abandono con EMDR superó el 50 %|Por eso se sabe menos de los pacientes más graves, y la postura no es «nunca hay que estabilizar».",
      "¿Qué postura resume mejor la evidencia según el temario?|Cribar, preparar y no retrasar sin motivo|No estabilizar nunca a ningún paciente|Estabilizar siempre antes de procesar|Los datos no cierran el debate. La postura ajustada es preparar lo suficiente y evitar retrasos sin razón concreta."
    ],
    inc: [
      "Sobre van den Berg et al. (2015)|La EP y el EMDR aumentaron los efectos adversos|La EP y el EMDR superaron a la lista de espera|Se aplicaron 8 sesiones sin estabilización previa|No hubo aumento de efectos adversos, y el abandono fue del 20,0 % con EMDR y del 24,5 % con EP."
    ],
    seq: [],
    cls: [] },
  { t: "Recursos sin sobreestabilizar",
    tip: "Los recursos de regulación (psicoeducación, lugar seguro, contenedor, respiración y anclaje, abrazo de la mariposa, RDI) permiten volver a la ventana de tolerancia. El riesgo es la sobreestabilización: alargar la preparación sin objetivo claro, lo que refuerza la evitación y transmite que el recuerdo es intocable. Los recursos deben servir para poder procesar, no sustituir al procesamiento.",
    v: [
      "Sobreestabilización=Alargar la preparación sin objetivo claro, con riesgo de reforzar la evitación",
      "Lugar seguro=Imagen asociada a emociones y sensaciones agradables, con una palabra clave",
      "Contenedor=Imagen de un recipiente donde «guardar» el material pendiente al cerrar",
      "Abrazo de la mariposa=Autoestimulación táctil alterna descrita por Artigas y Jarero",
      "RDI=Refuerzo de recuerdos o cualidades positivas con estimulación bilateral (Korn y Leeds, 2002)",
      "Anclaje=Vuelta al presente a través de los sentidos",
      "Atención dual=Un pie en el pasado y otro en el presente durante el procesamiento",
      "Evitación=Síntoma central del TEPT que el aplazamiento sin fin refuerza"
    ],
    g: [
      "El RDI lo describieron Korn y ___ (2002).|Leeds|Jarero|Lovett",
      "Retrasar sin fin el procesamiento refuerza la ___, síntoma central del TEPT.|evitación|disociación|hiperactivación",
      "El abrazo de la mariposa es una autoestimulación ___ alterna.|táctil|auditiva|visual",
      "Según el modelo de procesamiento adaptativo, procesar los recuerdos debería reducir los ___.|disparadores|recursos|recuerdos",
      "Los recursos deben servir para poder procesar, no para ___ al procesamiento.|sustituir|preparar|acompañar"
    ],
    tf: [
      "Que la estabilización larga no se haya demostrado necesaria resta valor a los recursos de regulación.|F|Los recursos conservan su valor: permiten volver a la ventana de tolerancia dentro y fuera de la sesión.",
      "La sobreestabilización puede transmitir que el recuerdo es tan peligroso que no se puede tocar.|V",
      "Durante el procesamiento los recursos se abandonan para no interferir con las tandas.|F|No se abandonan: se mantiene la atención dual y se retoman cuando hacen falta.",
      "Que procesar reduzca las salidas de la ventana es una predicción del modelo, no una medida directa.|V"
    ],
    q: [
      "Rocío usa bien su lugar de calma y el contenedor, pero cada vez que se plantea procesar surge un motivo para esperar. ¿Qué sugiere el temario?|Revisar en supervisión si hay razón concreta|Añadir nuevos recursos antes de seguir|Dar por terminado el tratamiento|Sus recursos funcionan, lo que no avanza es el tratamiento. Puede que terapeuta y paciente estén evitando juntos.",
      "¿Cuál es una señal de sobreestabilización?|El terapeuta aplaza por su propia inquietud|Los recursos se retoman durante el procesamiento|Se acuerda con la persona el paso siguiente|Aplazar por la inquietud del terapeuta ante el recuerdo es una señal. Las otras dos opciones son usos útiles.",
      "¿Qué recurso refuerza recuerdos o cualidades positivas con estimulación bilateral?|RDI|Contenedor|Lugar seguro|El desarrollo e instalación de recursos (Korn y Leeds, 2002) refuerza recursos positivos con estimulación bilateral.",
      "¿Qué aprende la persona con una preparación que se alarga sin fin?|A manejar el malestar sin dejar de temer|A procesar el recuerdo sin estimulación|A tolerar el recuerdo sin ningún recurso|Aprende a manejar el malestar, pero no a dejar de temer el recuerdo, y la evitación se refuerza."
    ],
    inc: [
      "Sobre los recursos de regulación|Su uso útil es sustituir al procesamiento|Se comprueba que la persona los usa por sí misma|Se retoman cuando hacen falta al procesar|Convertirlos en el tratamiento entero es señal de sobreestabilización. Su objetivo es poder procesar y cerrar la sesión."
    ],
    seq: [],
    cls: [
      "Uso útil de los recursos o sobreestabilización|Uso útil: objetivo concreto de procesar; uso autónomo comprobado; se retoman al procesar; paso siguiente acordado|Sobreestabilización: sin criterio para pasar a procesar; aplazar aunque ya funcionan; se vuelven el tratamiento entero; aplazar por inquietud del terapeuta"
    ] },
  { t: "Formatos intensivos",
    tip: "Los formatos intensivos concentran muchas sesiones en pocos días. Van Woudenberg et al. (2018) trataron a 347 personas con TEPT grave en 8 días (EP y EMDR en 16 sesiones, actividad física y psicoeducación): más de la mitad dejó de cumplir criterios y abandonó en torno al 2,3 %. Sin grupo control, con componentes combinados y sin comparación con el formato semanal, son prometedores, no concluyentes.",
    v: [
      "Formato intensivo=Concentración de muchas sesiones en pocos días",
      "Van Woudenberg (2018)=Estudio con 347 personas con TEPT grave tratadas en 8 días",
      "Grupo control=Comparación que separa el efecto del programa del paso del tiempo",
      "Regresión a la media=Tendencia de las puntuaciones extremas a acercarse al promedio al repetir la medida",
      "Componentes combinados=EP, EMDR, ejercicio y psicoeducación aplicados juntos",
      "Formato semanal=Sesiones repartidas en el tiempo, respaldadas por ensayos controlados",
      "Argumento de accesibilidad=Concentrar la terapia facilita el acceso a quien vive lejos del centro",
      "Abandono del 2,3 %=Tasa muy baja de no completar el programa intensivo"
    ],
    g: [
      "El programa de van Woudenberg et al. (2018) duró ___ días.|8|12|16",
      "El programa intensivo incluyó ___ sesiones de EP y EMDR en total.|16|8|24",
      "Más de la ___ de los participantes dejó de cumplir criterios de TEPT.|mitad|cuarta parte|totalidad",
      "La conclusión prudente es que los formatos intensivos son prometedores, no ___.|concluyentes|tolerables|aplicables",
      "Para un bombero que vive lejos, el formato intensivo ofrece un argumento de ___.|accesibilidad|eficacia|seguridad"
    ],
    tf: [
      "El estudio de van Woudenberg et al. (2018) mostró que el formato intensivo es superior al semanal.|F|No se comparó con el formato semanal. Los resultados fueron buenos, pero no se sabe si mejores.",
      "Al combinar varios componentes, el efecto no puede atribuirse al EMDR aislado.|V",
      "El abandono del estudio intensivo puede compararse directamente con el del ensayo de van den Berg.|F|Son poblaciones y diseños distintos que no se pueden comparar directamente.",
      "Los formatos intensivos encajan con el enfoque directo porque empiezan a procesar pronto.|V"
    ],
    q: [
      "¿Cuál es la principal limitación del estudio de van Woudenberg et al. (2018)?|No tenía grupo control|Incluyó muy pocos pacientes|Aplicó solo EMDR aislado|Sin control no se separa el efecto del programa del paso del tiempo, la regresión a la media o las expectativas.",
      "Un bombero con TEPT vive lejos del centro y no puede desplazarse cada semana. ¿Cómo valora el temario un formato intensivo?|Razonable por accesibilidad, no por eficacia|Preferible porque supera al formato semanal|Desaconsejado por su alta tasa de abandono|Es un argumento de accesibilidad razonable, no una prueba de eficacia superior, y exige evaluación y equipos formados.",
      "¿Qué refuerza el estudio intensivo en el debate sobre la estabilización?|Que no siempre hace falta estabilizar mucho|Que estabilizar meses mejora el resultado|Que el formato semanal resulta inseguro|Muchas personas con TEPT grave toleran un procesamiento rápido y concentrado sin estabilización larga.",
      "¿Qué limitación impide atribuir el efecto del programa intensivo al EMDR?|Que combinaba componentes|Que duró solo ocho días|Que incluyó a 347 personas|Al aplicar juntos EP, EMDR, ejercicio y psicoeducación no se puede atribuir el efecto a un componente aislado."
    ],
    inc: [
      "Sobre los formatos intensivos|Se ha demostrado que superan al formato semanal|Muestran que muchas personas toleran un procesamiento rápido|Exigen evaluación cuidadosa y equipos con formación específica|No se compararon con el formato semanal, que sí cuenta con ensayos controlados y metaanálisis."
    ],
    seq: [],
    cls: [] }
] },
{ n: 15, t: "Señales del cuerpo y disociación durante el procesamiento", cap: 4, pir: "baja", mods: [
  { t: "El cuerpo dentro del protocolo",
    tip: "Según el modelo de procesamiento adaptativo, el recuerdo almacenado de forma disfuncional conserva juntas imágenes, emociones, creencias y sensaciones, por eso el cuerpo aparece en casi todas las fases. La localización corporal de la fase 3 completa la activación y sirve de referencia, y el examen corporal de la fase 6 es la prueba final. La teoría polivagal, muy usada, ha recibido críticas de fondo (Grossman, 2023).",
    v: [
      "Localización corporal=Paso de la fase 3 que identifica dónde se siente la perturbación del recuerdo",
      "Examen corporal=Fase 6: recorrer el cuerpo con el recuerdo y la CP en busca de tensión residual",
      "Teoría polivagal=Jerarquía de estados autonómicos para explicar seguridad, movilización y colapso",
      "Porges=Autor de la teoría polivagal, que ha replicado a sus críticos",
      "Grossman (2023)=Crítico de las bases fisiológicas y evolutivas de la teoría polivagal",
      "Señales de hiperactivación=Respiración agitada, tensión creciente o sensación de pánico",
      "Señales de hipoactivación=Embotamiento, sensación de no sentir nada o desconexión",
      "Enfoques somáticos=Marcos sobre el cuerpo que muchas formaciones en EMDR incorporan"
    ],
    g: [
      "La teoría polivagal propone una jerarquía de estados ___.|autonómicos|cognitivos|afectivos",
      "En la fase 3 se pide ___ dónde se siente la perturbación al activar el recuerdo.|localizar|recorrer|instalar",
      "Porges ha ___ a las críticas de fondo de Grossman.|replicado|renunciado|cedido",
      "La crítica de fondo a la teoría polivagal la formuló ___ (2023).|Grossman|Siegel|Ogden",
      "El lenguaje corporal y la ventana de tolerancia se usan como herramientas para observar y ___.|dosificar|diagnosticar|explicar"
    ],
    tf: [
      "Si en el examen corporal aparece tensión al evocar el recuerdo con la CP, se entiende que queda algo por procesar.|V",
      "La teoría polivagal es una teoría validada que explica por qué funciona el EMDR.|F|Ha recibido críticas de fondo (Grossman, 2023). Se usa para observar y dosificar, no como explicación validada.",
      "El cuerpo interviene solo en la fase 6 del protocolo.|F|Aparece en casi todas: preparación, evaluación, desensibilización, examen corporal y cierre.",
      "La localización corporal de la fase 3 sirve también como punto de referencia para comparar después.|V"
    ],
    q: [
      "¿Por qué aparece el cuerpo en casi todas las fases del protocolo?|El recuerdo guarda juntas sus sensaciones|La teoría polivagal lo exige así|El examen corporal se repite siempre|Según el PAI, el recuerdo disfuncional conserva juntas imágenes, emociones, creencias y sensaciones.",
      "Javier llega a SUD 0 e instala la CP, pero el examen corporal detecta rigidez en los hombros. ¿Qué interpretación recoge el temario?|Queda algo por procesar|La sesión ya está completa|Es una señal de disociación|El examen corporal funciona como prueba final. La tensión residual se procesa con nuevas tandas hasta que desaparece.",
      "Durante el procesamiento, una persona refiere embotamiento y que no siente nada. ¿Qué indica según la ventana de tolerancia?|Hipoactivación|Hiperactivación|Estar dentro de la ventana|Embotamiento y desconexión indican hipoactivación. Respiración agitada o pánico indican hiperactivación.",
      "¿Qué postura propone el temario ante la teoría polivagal?|Usarla para observar y dosificar|Descartar todo lenguaje corporal|Tomarla como base probada del EMDR|Su uso clínico está muy extendido, pero sus bases fisiológicas y evolutivas han recibido críticas de fondo."
    ],
    inc: [
      "Sobre el cuerpo en el protocolo|En la fase 7 se recorre el cuerpo con la CP|En la fase 2 el lugar de calma incluye sensaciones agradables|En la fase 4 las sensaciones son canales asociativos|Recorrer el cuerpo con el recuerdo y la CP es la fase 6. En la fase 7 se comprueba que la persona sale regulada."
    ],
    seq: [],
    cls: [
      "Señales corporales y ventana de tolerancia|Hiperactivación: respiración agitada; tensión creciente; sensación de pánico|Hipoactivación: embotamiento; no sentir nada; desconexión"
    ] },
  { t: "Cribar la disociación antes de empezar",
    tip: "La disociación es, según el DSM-5, una alteración en la integración de conciencia, memoria, identidad, emoción, percepción, cuerpo y conducta. Importa en EMDR porque el procesamiento requiere atención dual. La DES-II, con corte de 30 (Carlson y Putnam, 1993), tiene una sensibilidad del 74 % y una especificidad del 80 %: es un cribado, no un diagnóstico. La disociación no contraindica el EMDR, pero obliga a evaluarla.",
    v: [
      "Disociación=Alteración en la integración de conciencia, memoria, identidad, percepción y conducta",
      "DES-II=Autoinforme de cribado de 28 ítems sobre experiencias disociativas cotidianas",
      "Carlson y Putnam (1993)=Propusieron el corte de 30 para cribar el trastorno de identidad disociativo",
      "Sensibilidad del 74 %=Una de cada cuatro personas con el trastorno puntúa bajo el corte",
      "Especificidad del 80 %=Una de cada cinco personas sin el trastorno puntúa sobre el corte",
      "Subtipo disociativo=TEPT con despersonalización o desrealización persistentes o recurrentes",
      "Stein et al. (2013)=Encuestas de la OMS: 14,4 % de subtipo disociativo entre personas con TEPT",
      "White et al. (2022)=Metaanálisis: en torno al 38 % en muestras clínicas con definición amplia"
    ],
    g: [
      "La DES-II es un autoinforme de ___ ítems.|28|30|74",
      "Con un corte de 30, la DES-II tiene una sensibilidad del ___.|74 %|80 %|38 %",
      "En las encuestas de la OMS, el subtipo disociativo afectaba al ___ de las personas con TEPT.|14,4 %|38 %|74 %",
      "Entre las precauciones de la fase 1 figura la disociación grave no ___.|evaluada|recordada|consciente",
      "Una puntuación elevada en la DES-II indica que hace falta una ___ más a fondo.|evaluación|estabilización|exposición"
    ],
    tf: [
      "Una puntuación baja en la DES-II descarta un trastorno disociativo.|F|Con sensibilidad del 74 %, una de cada cuatro personas con el trastorno puntúa por debajo del corte.",
      "Una puntuación de 30 o más en la DES-II confirma un trastorno de identidad disociativo.|F|Con especificidad del 80 %, una de cada cinco personas sin el trastorno puntúa por encima. Es un cribado.",
      "La disociación importa en EMDR porque el procesamiento requiere atención dual.|V",
      "En muestras clínicas, el subtipo disociativo es más frecuente que en las encuestas de la OMS.|V"
    ],
    q: [
      "Una puntuación de 35 en la DES-II indica…|que conviene una evaluación más a fondo|que hay un trastorno de identidad disociativo|que el EMDR está contraindicado|La DES-II es un cribado con falsos positivos y falsos negativos, no un diagnóstico.",
      "Carmen consulta por intrusiones de un incendio y a veces «se ve desde fuera», sin lagunas ni otros indicios graves. ¿Qué plan describe el temario?|Vigilar señales y preparar anclaje sin aplazar|Derivar a un especialista antes de procesar|Descartar el EMDR por la despersonalización|Sin indicios graves, se vigilan las señales y se preparan recursos de anclaje, sin motivo para aplazar el procesamiento.",
      "¿Qué significa una especificidad del 80 % en la DES-II?|Un 20 % sin el trastorno supera el corte|Un 26 % con el trastorno queda bajo el corte|Un 80 % de positivos tiene el trastorno|La especificidad se refiere a quienes no tienen el trastorno: uno de cada cinco puntúa por encima del corte.",
      "¿Qué recoge la definición de disociación del DSM-5?|Una discontinuidad en la integración de funciones|Una pérdida completa de la memoria autobiográfica|Una alteración del contenido del pensamiento|Es una alteración o discontinuidad en la integración de conciencia, memoria, identidad, emoción, percepción, cuerpo y conducta."
    ],
    inc: [
      "Sobre el cribado de la disociación|La DES-II basta para diagnosticar el TID|La DES-II es un autoinforme de 28 ítems|Una puntuación alta pide entrevista especializada|La DES-II es un cribado, no un diagnóstico: tiene falsos positivos y falsos negativos."
    ],
    seq: [],
    cls: [
      "Qué implica la evaluación de la disociación|Protocolo estándar con vigilancia o ajustes: disociación baja o ausente; despersonalización o desrealización|Evaluación especializada o derivación: puntuación alta en la DES-II; indicios de trastorno disociativo grave"
    ] },
  { t: "Reconocer y manejar la disociación en sesión",
    tip: "La disociación puede aparecer durante el procesamiento y rompe la atención dual. Cada señal (mirada fija, distancia emocional súbita, voz o postura de otra edad, somnolencia brusca, lagunas) tiene una respuesta proporcionada, cuya lógica común es recuperar la presencia antes de seguir. Abreacción no es disociación: en la abreacción la persona siente con intensidad, pero sigue presente.",
    v: [
      "Abreacción=Vivencia emocional intensa en la que la persona sigue presente y responde",
      "Anclaje sensorial=Uso de los sentidos para devolver al presente a quien se desconecta",
      "Distancia emocional súbita=«No siento nada» o «lo veo lejos» justo cuando el material era intenso",
      "Somnolencia brusca=Posible forma de hipoactivación durante el procesamiento",
      "Lagunas=No recordar lo ocurrido en los últimos minutos de la sesión",
      "Reducir la dosis=Tandas más cortas, más pausas o una parte menor del recuerdo",
      "Voz de otra edad=Cambio brusco que sugiere revivir más que recordar",
      "Recuperar la presencia=Lógica común de las respuestas a la disociación antes de continuar"
    ],
    g: [
      "Un «no siento nada» justo cuando el material era intenso puede indicar ___ más que resolución.|desconexión|abreacción|instalación",
      "Una voz o una postura de otra edad sugiere ___ más que recordar.|revivir|imaginar|olvidar",
      "En la abreacción la persona llora o se agita, pero sigue ___.|presente|ausente|dormida",
      "Tras el episodio de disociación, la sesión de Nuria se cierra como ___.|incompleta|completa|definitiva",
      "La herramienta general ante la disociación en sesión es reducir la ___.|dosis|alianza|atención"
    ],
    tf: [
      "Ante una abreacción, lo indicado según el temario es acompañar y continuar.|V",
      "Seguir con las tandas mientras la persona está disociada ayuda a procesar el recuerdo más deprisa.|F|Sin presencia no hay atención dual. Seguir no procesa el recuerdo y puede aumentar la confusión.",
      "Un «lo veo muy lejos» súbito indica siempre que el malestar se ha resuelto.|F|Puede indicar desconexión más que resolución. Conviene comprobar la presencia antes de interpretarlo.",
      "La somnolencia brusca durante el procesamiento puede ser una forma de hipoactivación.|V"
    ],
    q: [
      "En mitad de una tanda, Nuria deja de seguir los dedos, mira un punto fijo y no contesta. ¿Qué prioriza la respuesta descrita en el temario?|Recuperar su presencia antes de seguir|Mantener las tandas como en una abreacción|Aumentar la velocidad de los estímulos|Se detiene la estimulación, se la llama por su nombre y se ancla con los sentidos. Sin presencia no hay atención dual.",
      "¿Qué distingue la abreacción de la disociación?|Si la persona sigue presente|La intensidad de la emoción|Si aparecen lágrimas|En ambas puede haber intensidad. En la abreacción la persona responde y sabe dónde está, en la disociación se ausenta.",
      "¿Qué respuesta asocia la figura 15.1 a la somnolencia brusca?|Tandas más cortas, abrir los ojos y moverse|Llamar por el nombre y orientar|Reducir la carga y valorar adaptar el plan|Llamar por el nombre corresponde a la mirada fija, y reducir la carga, a las lagunas.",
      "Tras el episodio de Nuria, ¿qué se decide en supervisión?|Reforzar el anclaje antes de seguir|Abandonar el EMDR por contraindicado|Pasar a un recuerdo más perturbador|Se revisa el plan y se refuerza el anclaje antes de seguir con ese recuerdo."
    ],
    inc: [
      "Sobre la disociación en sesión|En la disociación la persona responde y sabe dónde está|La mirada fija puede impedir contestar entre tandas|Las lagunas llevan a reducir la carga de lo procesado|Responder y saber dónde está es propio de la abreacción. En la disociación la persona se ausenta."
    ],
    seq: [],
    cls: [
      "Abreacción o disociación|Abreacción: siente con intensidad; llora o se agita; responde y sigue los estímulos|Disociación: mirada fija; no responde; voz o postura de otra edad; lagunas"
    ] },
  { t: "Subtipo disociativo, resultados y límites de este curso",
    tip: "El DSM-5 incluye en el TEPT el especificador con síntomas disociativos: despersonalización o desrealización. Hoeboer et al. (2020) hallaron que la disociación de base no moderaba de forma significativa el resultado (r de 0,06 en terapias centradas en el trauma), aunque la disociación media de los estudios era baja. Se recomienda el tratamiento estándar con ajustes. La disociación estructural tiene apoyo empírico limitado.",
    v: [
      "Despersonalización=Sentirse separado del propio cuerpo o mente, como un observador externo",
      "Desrealización=Vivir el entorno como irreal, lejano o distorsionado",
      "Hoeboer et al. (2020)=Metaanálisis sobre si la disociación de base modera el resultado en el TEPT",
      "Disociación estructural=Marco que divide la personalidad en partes tras un trauma repetido",
      "Van der Hart (2006)=Autor, con Nijenhuis y Steele, del marco de las partes de la personalidad",
      "Estándar con ajustes=Pauta para el subtipo disociativo: cribar, preparar, vigilar y dosificar",
      "Moderador=Variable que cambia la eficacia de un tratamiento según su nivel",
      "Partes de la personalidad=Unas se ocupan de la vida diaria y otras quedan fijadas en la defensa"
    ],
    g: [
      "En las terapias no centradas en el trauma, la asociación fue de r de ___.|0,02|0,06|0,38",
      "En las terapias centradas en el trauma, Hoeboer et al. hallaron una asociación de r de ___.|0,06|0,02|0,60",
      "La disociación estructural la propusieron van der Hart, Nijenhuis y ___ (2006).|Steele|Putnam|Porges",
      "El subtipo disociativo se trata con el protocolo estándar con ___.|ajustes|restricciones|retrasos",
      "Ante indicios de trastorno de identidad disociativo, desde este nivel corresponde ___.|derivar|procesar|estabilizar"
    ],
    tf: [
      "En el metaanálisis de Hoeboer et al. (2020), la disociación de base predijo de forma clara peores resultados.|F|La asociación fue muy pequeña y no significativa (r de 0,06 y de 0,02).",
      "El resultado de Hoeboer et al. dice poco de la disociación grave, que a menudo se excluía de los ensayos.|V",
      "La disociación estructural de la personalidad es un hecho empíricamente establecido.|F|Es un marco clínico rico, pero con apoyo empírico limitado. Sirve para pensar los casos.",
      "El especificador disociativo del TEPT requiere despersonalización o desrealización.|V"
    ],
    q: [
      "¿Qué define el especificador «con síntomas disociativos» del TEPT en el DSM-5?|Despersonalización o desrealización|Amnesia completa del suceso|Alucinaciones auditivas persistentes|La persona cumple los criterios de TEPT y presenta además despersonalización o desrealización.",
      "¿Qué matiz limita la conclusión de Hoeboer et al. (2020)?|La disociación media de los estudios era baja|Solo incluyeron estudios con EMDR|La asociación fue grande pero no significativa|El resultado tranquiliza sobre la disociación leve o moderada, pero dice poco de la grave.",
      "Un paciente presenta disociación repetida en sesión pese a los ajustes. ¿Qué corresponde según el temario?|Revisar el plan en supervisión|Aumentar la duración de las tandas|Ignorarla y seguir el protocolo|Ante disociación repetida pese a los ajustes, se revisa el plan en supervisión y se valora la derivación.",
      "¿Qué criterio general resume la unidad sobre la disociación?|Evaluar con cuidado y dosificar|Descartar el EMDR en cuanto aparece|Estabilizar meses antes de procesar|La disociación no es una contraindicación, sino una razón para evaluar, dosificar y saber cuándo derivar."
    ],
    inc: [
      "Sobre el subtipo disociativo y los resultados|La disociación leve contraindica el tratamiento estándar|La asociación con el resultado fue muy pequeña|La disociación grave está poco representada en los ensayos|Para el subtipo disociativo se recomienda el tratamiento estándar con ajustes. La disociación no es una contraindicación."
    ],
    seq: [],
    cls: [] }
] },
{ n: 16, t: "EMDR hoy: aplicaciones, límites y ética", cap: 5, pir: "baja", mods: [
  { t: "Más allá del TEPT: qué se sabe",
    tip: "La indicación respaldada por las guías es el TEPT. Que una aplicación sea coherente con el modelo de procesamiento adaptativo no demuestra que funcione. Cuijpers et al. (2020), con 76 ensayos (62 % sobre TEPT), hallaron un efecto grande frente a controles pasivos y pequeño frente a activos, con heterogeneidad alta y calidad baja. La OMS (2013) no recomienda el EMDR para el estrés agudo ni para el duelo.",
    v: [
      "Control pasivo=Lista de espera o tratamiento habitual, que tiende a inflar el efecto aparente",
      "Control activo=Otra terapia, que muestra si el tratamiento aporta algo propio",
      "Cuijpers et al. (2020)=Metaanálisis de 76 ensayos sobre el conjunto de aplicaciones del EMDR",
      "Heterogeneidad=Variabilidad de resultados entre estudios, alta en este campo",
      "OMS (2013)=Recomienda considerar el EMDR en el TEPT, no en el estrés agudo ni en el duelo",
      "Semáforo verde=TEPT en adultos y, con menos ensayos, en menores",
      "Semáforo rojo=Depresión, dolor y adicciones, con evidencia preliminar y heterogénea",
      "Decisión compartida=Informar del nivel de evidencia y decidir con la persona, sin promesas"
    ],
    g: [
      "Cuijpers et al. (2020) reunieron ___ ensayos sobre distintas aplicaciones del EMDR.|76|114|54",
      "Frente a controles activos, el efecto del EMDR fue ___.|pequeño|grande|nulo",
      "La indicación del EMDR respaldada por las guías es el ___.|TEPT|duelo|estrés agudo",
      "En el semáforo de evidencia, la ansiedad, las fobias y el pánico aparecen en ___.|ámbar|verde|rojo",
      "En depresión, un metaanálisis halló un efecto mayor en los casos más ___.|graves|leves|recientes"
    ],
    tf: [
      "Que una aplicación sea coherente con el modelo de procesamiento adaptativo demuestra que funciona.|F|Es una hipótesis que hay que poner a prueba con ensayos.",
      "Comparar con no hacer nada tiende a inflar el efecto aparente de una psicoterapia.|V",
      "El semáforo en rojo indica que el EMDR no funciona en la depresión, el dolor o las adicciones.|F|Indica que no se sabe con suficiente seguridad, porque la evidencia es preliminar y heterogénea.",
      "Varios metaanálisis sobre ansiedad y depresión se publicaron en revistas del propio ámbito del EMDR.|V"
    ],
    q: [
      "Raúl consulta por depresión tras perder su empleo y cree que el EMDR «llegará a la raíz». ¿Qué enfoque describe el temario?|Informar y decidir con él|Aplicar EMDR como primera elección|Descartar el EMDR en su caso|Se valoran los tratamientos con más apoyo, se explica que la evidencia es preliminar y se decide con él, sin prometer.",
      "¿Qué comparación indica si el EMDR aporta algo propio en un problema concreto?|Con otra terapia eficaz|Con la lista de espera|Con el tratamiento habitual|Lista de espera y tratamiento habitual son controles pasivos, que inflan el efecto aparente.",
      "¿Qué caracterizaba a muchos ensayos del metaanálisis de Cuijpers et al. (2020)?|Calidad baja y heterogeneidad alta|Calidad alta y heterogeneidad baja|Muestras amplias sin grupo control|La heterogeneidad entre estudios era alta y la calidad de muchos ensayos, baja.",
      "Según el semáforo de la figura 16.1, ¿dónde se sitúa el TEPT en menores?|En verde, con menos ensayos|En ámbar, con calidad baja|En gris, sin grupo control|El TEPT en adultos y en menores está en verde, aunque en menores hay menos ensayos."
    ],
    inc: [
      "Sobre el EMDR fuera del TEPT|Es el tratamiento de elección en la depresión grave|Su indicación respaldada por las guías es el TEPT|Frente a controles pasivos su efecto fue grande|Los resultados en depresión justifican seguir investigando, no recomendarlo como tratamiento de elección."
    ],
    seq: [],
    cls: [
      "Grado de evidencia según la indicación|Sólida (verde): TEPT en adultos; TEPT en menores|Calidad baja (ámbar): ansiedad; fobias; pánico|Preliminar (rojo): depresión; dolor; adicciones"
    ] },
  { t: "Protocolos derivados y formatos nuevos",
    tip: "Del protocolo estándar han surgido variantes que cambian la población, el momento o el formato: acontecimiento reciente, protocolos grupales (IGTP, G-TEP), intervención temprana (R-TEP), técnica Flash y EMDR en línea. Su evidencia es variable y, en su mayoría, preliminar. Cada variante necesita su propia evidencia, porque la eficacia del protocolo estándar no se transfiere automáticamente.",
    v: [
      "Protocolo derivado=Variante del estándar para otra población, momento o formato",
      "Protocolo grupal=Procesamiento simultáneo de varias personas, pensado para emergencias colectivas",
      "R-TEP=Intervención temprana poco después de un suceso traumático",
      "Técnica Flash=Procesamiento con mínima activación del recuerdo (Manfield et al., 2017)",
      "Brouwers et al. (2021)=ECA pequeño con 60 participantes no clínicos sobre la técnica Flash",
      "EMDR en línea=Aplicación del protocolo por videoconferencia, con evidencia limitada",
      "Abrazo de la mariposa=Recurso nacido en México tras un desastre natural (Artigas y Jarero)",
      "Protocolo de acontecimiento reciente=Adaptación del procesamiento a sucesos ocurridos hace poco"
    ],
    g: [
      "La técnica Flash la propusieron Manfield, Lovett, Engel y Manfield en ___.|2017|2021|2013",
      "El ECA de Brouwers et al. (2021) sobre la técnica Flash incluyó a ___ personas no clínicas.|60|155|347",
      "El R-TEP es una intervención ___, poco después del suceso traumático.|temprana|grupal|en línea",
      "IGTP y G-TEP son protocolos ___.|grupales|tempranos|en línea",
      "El informe conjunto sobre la técnica Flash, con varios cientos de personas, no tenía grupo ___.|control|activo|clínico"
    ],
    tf: [
      "La eficacia del protocolo estándar en el TEPT se transfiere automáticamente a sus variantes.|F|Cada variante necesita su propia evidencia, porque cambia pasos, dosis o formato.",
      "El tamaño del informe de varios cientos de personas compensa la falta de grupo control de la técnica Flash.|F|Sin control no se sabe qué habría pasado sin la técnica, por grande que sea la muestra.",
      "La mayoría de las personas expuestas a un suceso traumático se recupera por sí misma.|V",
      "El EMDR en línea plantea retos como responder si la persona se desborda o disocia.|V"
    ],
    q: [
      "¿Qué propone la técnica Flash?|Procesar con mínima activación|Intervenir poco después del suceso|Tratar a varias personas a la vez|Busca reducir la perturbación sin que la persona mantenga el recuerdo presente de forma intensa.",
      "¿En qué se basó la difusión inicial de la técnica Flash?|En informes de casos|En ensayos amplios controlados|En recomendaciones de las guías|Después llegaron un ECA pequeño, un ensayo en Turquía y un informe amplio sin grupo control.",
      "Tras una inundación, un equipo con pocos terapeutas debe atender a muchas personas. ¿Qué variante está pensada para ello y qué apoyo tiene?|Grupal, con estudios pequeños o sin control|Grupal, con ensayos amplios y controlados|En línea, con evidencia sólida en desastres|Los protocolos grupales nacieron para emergencias colectivas, pero su evidencia es preliminar.",
      "¿Qué evidencia tiene el EMDR en línea según el temario?|Limitada todavía|Sólida y replicada|Equivalente a la presencial|Se ha extendido desde la pandemia, pero su eficacia y seguridad están todavía poco estudiadas."
    ],
    inc: [
      "Sobre los protocolos derivados|Su evidencia es en su mayoría sólida y replicada|Comparten activación del recuerdo y estimulación bilateral|Cambian la población, el momento o el formato|Su evidencia es variable y, en su mayoría, preliminar."
    ],
    seq: [],
    cls: [] },
  { t: "Memoria, testimonio y ámbito forense",
    tip: "El EMDR no borra los recuerdos: según la hipótesis de la memoria de trabajo, se vuelven menos vívidos y emotivos, pero permanecen. Houben et al. (2018) hallaron que los movimientos oculares laterales aumentaron los recuerdos falsos espontáneos, no los inducidos por sugestión, un dato preliminar de laboratorio. Si hay un proceso judicial, conviene documentar el testimonio antes de procesar, y el EMDR no debe usarse para «recuperar» recuerdos.",
    v: [
      "Paradigma de desinformación=Estudio de cómo la información engañosa posterior altera el recuerdo",
      "Recuerdo falso espontáneo=Error de memoria producido por la persona, sin sugestión externa",
      "Recuerdo falso inducido=Error de memoria que procede de información engañosa recibida",
      "Houben et al. (2018)=Estudio de laboratorio sobre movimientos oculares y recuerdos falsos",
      "Otgaar et al. (2021)=Recomiendan documentar el testimonio antes de procesar si hay juicio",
      "Memoria reconstructiva=Cada recuperación de un recuerdo puede modificarlo",
      "Memoria de trabajo=Hipótesis: una tarea competidora vuelve el recuerdo menos vívido y emotivo",
      "Sugestión del terapeuta=Preguntas o interpretaciones que pueden orientar el contenido que aparece"
    ],
    g: [
      "Según la hipótesis de la memoria de trabajo, el recuerdo se vuelve menos vívido, pero ___.|permanece|desaparece|se fragmenta",
      "Houben et al. (2018) hallaron que los movimientos oculares aumentaron los recuerdos falsos ___.|espontáneos|inducidos|sugeridos",
      "Si hay un proceso judicial, conviene ___ el testimonio antes de procesar el recuerdo.|documentar|reforzar|completar",
      "Las asociaciones que surgen durante las tandas son material ___, no pruebas.|clínico|forense|histórico",
      "Los procesos judiciales figuran entre las precauciones de la fase ___.|1|2|8"
    ],
    tf: [
      "El EMDR borra los recuerdos traumáticos, de modo que la persona deja de saber qué le ocurrió.|F|El recuerdo permanece: se vuelve menos vívido y emotivo y se evoca con menos malestar.",
      "El hallazgo de Houben et al. (2018) procede de voluntarios en el laboratorio, no de pacientes.|V",
      "La recomendación de documentar el testimonio impide tratar a una víctima con juicio pendiente.|F|No lo impide: pide planificar, informar a la persona y decidir con ella el momento.",
      "La postura del terapeuta, que interviene poco y sigue lo que trae el paciente, ayuda a limitar la sugestión.|V"
    ],
    q: [
      "María denunció una agresión y el juicio será dentro de unos meses. ¿Qué precaución destaca el temario antes de procesar?|Asegurar que su declaración está registrada|Recuperar con EMDR detalles que no recuerda|Aplazar el tratamiento hasta después del juicio|Se informa de que el tratamiento podría modificar detalles, se registra la declaración y se decide con ella el momento.",
      "Durante las tandas aparece una imagen nueva de un supuesto abuso. ¿Qué postura defiende el temario?|No validarla como recuerdo histórico|Animar a completarla con más tandas|Tomarla como prueba de lo ocurrido|Validarla o animar a completarla podría contribuir a crear un recuerdo falso.",
      "¿Qué recuerdos falsos no parecieron aumentar con los movimientos oculares en Houben et al. (2018)?|Los inducidos por sugestión|Los producidos espontáneamente|Los surgidos sin información externa|Aumentaron los espontáneos, que la persona produce por sí misma, pero no los procedentes de información engañosa.",
      "¿Qué pregunta ilustra el riesgo de sugestión por parte del terapeuta?|«¿No recuerdas nada más de aquella noche?»|«¿Qué notas ahora, al volver a pensarlo?»|«Del 0 al 10, ¿cuánto te perturba ahora?»|Preguntas así, o interpretaciones sobre síntomas «típicos» de abusos, pueden orientar el contenido de lo que aparece."
    ],
    inc: [
      "Sobre memoria y EMDR|El EMDR sirve para recuperar recuerdos de los que no hay constancia|La memoria es reconstructiva y cada recuperación puede cambiarla|El recuerdo procesado permanece, aunque menos vívido|El protocolo trabaja con recuerdos que la persona ya tiene. Buscar recuerdos «ocultos» puede crear recuerdos falsos."
    ],
    seq: [],
    cls: [
      "Recuerdos falsos en Houben et al. (2018)|Aumentaron: espontáneos; producidos por la propia persona|No parecieron aumentar: inducidos por sugestión; procedentes de información engañosa"
    ] },
  { t: "Formación, acreditación y buena práctica",
    tip: "Este curso no capacita para aplicar el EMDR. La acreditación europea exige ser profesional sanitario habilitado, una formación acreditada por EMDR Europe (7 días y 10 horas de supervisión clínica con un trainer acreditado) y práctica supervisada. La acreditación como clínico pide al menos 2 años de experiencia y se renueva cada 5 años. La APA (2025) mantiene una recomendación condicional, que no equivale a «no recomendado».",
    v: [
      "Recomendación condicional=Beneficio probable pero menos seguro, que no equivale a rechazo",
      "Herbert et al. (2000)=Críticas al uso de la marca, al marketing y a la explicación de datos negativos",
      "Habilitación sanitaria=Título de Psicólogo General Sanitario o especialidad clínica por la vía PIR",
      "Asociación EMDR España=Entidad que acredita la formación y a los clínicos con criterios europeos",
      "Formación estándar=7 días y 10 horas de supervisión clínica con un trainer acreditado",
      "Acreditación como clínico=Requiere al menos 2 años de experiencia y se renueva cada 5",
      "APA (2025)=Guía que mantiene para el EMDR la recomendación condicional de 2017",
      "Consentimiento informado=Explicar qué es, qué puede ocurrir entre sesiones y qué alternativas hay"
    ],
    g: [
      "La formación estándar de EMDR Europe incluye 7 días y ___ horas de supervisión clínica.|10|20|40",
      "La acreditación como clínico EMDR se renueva cada ___ años.|5|2|10",
      "La acreditación como clínico EMDR exige al menos ___ años de experiencia.|2|5|10",
      "En España, aplicar el EMDR requiere la habilitación ___.|sanitaria|docente|forense",
      "La supervisión clínica de la formación estándar la imparte un trainer ___.|acreditado|independiente|universitario"
    ],
    tf: [
      "La Asociación EMDR España acredita a los clínicos con criterios propios, distintos de los europeos.|F|Acredita la formación y a los clínicos con criterios europeos.",
      "Cualquier psicólogo puede aplicar el EMDR tras un curso de fin de semana.|F|Hacen falta habilitación sanitaria, la formación estándar acreditada y práctica supervisada.",
      "En la guía de la APA (2025), la EP, la terapia de procesamiento cognitivo, la TCC y la terapia cognitiva reciben recomendación fuerte.|V",
      "El consentimiento informado incluye explicar qué alternativas al EMDR existen.|V"
    ],
    q: [
      "¿Qué grado de recomendación da la APA (2025) al EMDR y a la EP?|Condicional y fuerte|Fuerte y condicional|Fuerte en ambos casos|El EMDR mantiene la recomendación condicional de 2017, y la EP recibe una recomendación fuerte.",
      "¿Cuál es un requisito de la acreditación europea como clínico EMDR?|Al menos 2 años de experiencia|Un curso de fin de semana en línea|Un máster teórico sin supervisión|Se suma a la habilitación, la formación estándar y la supervisión, y se renueva cada 5 años.",
      "Una psicóloga general sanitaria ha terminado este curso y quiere aplicar EMDR a sus pacientes. ¿Qué le falta según el temario?|Formación acreditada y supervisión|Nada, este curso ya la capacita|Solo dos años de experiencia|Este curso no capacita. Hace falta la formación estándar de EMDR Europe y seguir con práctica supervisada.",
      "Según el balance del temario, ¿qué parece eficaz del EMDR?|La exposición breve y repetida al recuerdo|Los movimientos oculares como clave única|La marca registrada y su protocolo cerrado|Funciona el procesamiento con exposición imaginal breve y repetida y reevaluación del significado. Los movimientos aportan poco o algo."
    ],
    inc: [
      "Sobre la buena práctica en EMDR|Se puede prometer una cura rápida si el caso es sencillo|Hay que explicar el nivel de evidencia donde no tiene apoyo|Ante un juicio se documenta antes el testimonio|El lenguaje preciso excluye prometer curas rápidas o presentar hipótesis como hechos."
    ],
    seq: [],
    cls: [
      "Qué sabemos y qué no sabemos del EMDR|Sabemos: eficaz en el TEPT de adultos; parecido a la TCC centrada en el trauma; movimientos oculares no imprescindibles; estabilización larga no demostrada necesaria|No sabemos: por qué funciona exactamente; si aporta algo propio en otros trastornos; peso de cada componente; respuesta en disociación grave"
    ] }
] }
);

SP.register(window.COURSE);
})({});
