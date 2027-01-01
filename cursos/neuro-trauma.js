(function(window){
// SAIMAP Psicología · Neurociencia del trauma
// Contenido alineado con el temario SAIMAP «Neurociencia del trauma: cerebro, cuerpo y vínculos» (v1.0, enero de 2027).
// Curso de la ruta de especialización en trauma (no es una asignatura del grado). Solo educativo: no sirve para diagnosticar ni capacita para hacer terapia.
window.COURSE = {
  id: "neuro-trauma",
  title: "Neurociencia del trauma: cerebro, cuerpo y vínculos",
  short: "Neurociencia del trauma",
  area: "Trauma e intervención especializada",
  rutas: { grado: null, pir: null },
  temario: "Neurociencia-del-Trauma_SAIMAP.pdf",
  capitulos: [
    { n: 1, t: "El cerebro ante la amenaza", from: 1, to: 3 },
    { n: 2, t: "En busca de señales medibles", from: 4, to: 6 },
    { n: 3, t: "Vínculos que hieren y vínculos que reparan", from: 7, to: 9 },
    { n: 4, t: "Un cuerpo que se defiende", from: 10, to: 12 },
    { n: 5, t: "Tratar y contar", from: 13, to: 16 }
  ],
  units: []
};

// SAIMAP Psicología · Neurociencia del trauma · Unidades 01–04
window.COURSE.units.push(
{ n: 1, t: "De qué hablamos cuando hablamos de trauma y cerebro", cap: 1, pir: "media", mods: [
  { t: "Del suceso a la huella",
    tip: "«Trauma» nombra tres cosas distintas: el suceso, la experiencia de la persona y la huella que queda. Vivir un suceso potencialmente traumático es frecuente, y el TEPT lo es mucho menos: la trayectoria más habitual es la resiliencia. La disociación peritraumática es el predictor más fuerte del metaanálisis de Ozer et al. (2003), pero su relación es modesta y no adivina el futuro de nadie.",
    v: [
      "Suceso potencialmente traumático=Hecho muy amenazante que puede, o no, dejar un trastorno",
      "Experiencia=Lo que la persona sintió, entendió y pudo hacer, y quién estuvo a su lado",
      "Huella=Lo que permanece después, desde un recuerdo triste hasta un trastorno",
      "Resiliencia=Trayectoria con pocos síntomas durante todo el seguimiento",
      "Recuperación=Trayectoria con síntomas que suben y después bajan",
      "Inicio demorado=Trayectoria en la que los síntomas aparecen pasados varios meses",
      "Disociación peritraumática=Sentirse irreal o desconectado durante el suceso o justo después",
      "Trauma relacional=Expresión que ayuda a pensar un caso, pero no es un diagnóstico"
    ],
    g: [
      "Se dice suceso «___ traumático» porque no afecta igual a todas las personas.|potencialmente|objetivamente|retrospectivamente",
      "La CIE-11 exige que haya habido un suceso extremadamente amenazante u ___.|horrible|inesperado|prolongado",
      "En las encuestas mundiales de la OMS, alrededor del ___ de las personas había vivido algún suceso potencialmente traumático.|70 %|35 %|15 %",
      "En España, el suceso más declarado fue ___, aunque no era el que más riesgo de TEPT tenía.|el accidente de tráfico|la agresión sexual|la catástrofe natural",
      "Galatzer-Levy et al. (2018) describieron ___ trayectorias tras un suceso potencialmente traumático.|cuatro|dos|seis"
    ],
    tf: [
      "«Trauma del desarrollo» y «trauma intergeneracional» son expresiones útiles para pensar un caso, pero no diagnósticos.|V",
      "Como la mayoría de la población ha vivido algún suceso potencialmente traumático, el TEPT es igual de frecuente.|F|Iguala exposición y trastorno. La exposición es frecuente, y el TEPT lo es mucho menos.",
      "En el metaanálisis de Ozer et al. (2003), los traumas previos predecían el TEPT mejor que la disociación peritraumática.|F|Fue al revés: la disociación peritraumática tuvo la correlación más fuerte.",
      "El tipo de suceso cambia el riesgo de TEPT: el más declarado no tiene por qué ser el de mayor riesgo.|V"
    ],
    q: [
      "Dos pasajeros salen ilesos del mismo autobús accidentado. Meses después, ella conduce con normalidad y él evita la carretera. Él pregunta por qué. ¿Qué respuesta es más fiel a lo que se sabe?|El suceso fue el mismo, la experiencia no|Ella lo afrontó con más fortaleza que él|Él debía de arrastrar un trauma anterior|El mismo hecho se vive de forma distinta. La resiliencia no es un mérito, ni lo contrario una debilidad, y nada indica un trauma previo.",
      "¿Cuál es la trayectoria más frecuente tras un suceso potencialmente traumático?|Pocos síntomas durante todo el seguimiento|Síntomas intensos que bajan con el tiempo|Síntomas que aparecen pasados unos meses|Es la resiliencia. Las otras opciones describen la recuperación y el inicio demorado.",
      "Una mujer se sintió irreal durante un incendio y teme que eso la condene al TEPT. ¿Qué es correcto decirle?|Que orienta sobre grupos, no sobre su futuro|Que el TEPT aparecerá, aunque quizá tarde|Que esa sensación no guarda relación alguna|La disociación peritraumática se asocia al TEPT, pero la relación es modesta y no predice lo que le ocurrirá a una persona.",
      "¿Qué tienen en común el DSM-5-TR y la CIE-11 al definir el TEPT?|Exigen un suceso de cierta gravedad|Exigen haber vivido varios sucesos|Exigen haber disociado en el suceso|Los dos manuales piden un suceso grave, aunque lo formulen de modo distinto. Ni la repetición ni la disociación son requisito."
    ],
    inc: [
      "Sobre las trayectorias tras un suceso potencialmente traumático|La resiliencia indica mayor fortaleza de carácter|El inicio demorado es una trayectoria posible|La resiliencia es más habitual que el curso crónico|La resiliencia describe un curso con pocos síntomas. No es un mérito, ni lo contrario es una debilidad."
    ],
    seq: [],
    cls: [
      "¿De qué habla cada frase?|Suceso: hubo un accidente grave; estalló una guerra|Experiencia: creyó que nadie vendría; una vecina le dio la mano|Huella: semanas de mal dormir; un recuerdo triste"
    ] },
  { t: "Un mapa del cerebro sin mitos",
    tip: "Cada región participa en varias tareas y ninguna trabaja sola. La amígdala ayuda a detectar lo importante y a aprender señales de peligro, el hipocampo sitúa los recuerdos en su lugar y momento, y la corteza prefrontal regula, atiende y planifica. El «cerebro reptiliano» de MacLean es falso como historia de la evolución, y tampoco hay una región propia para cada emoción.",
    v: [
      "Amígdala=Núcleos del lóbulo temporal que ayudan a detectar lo que importa",
      "Hipocampo=Ayuda a situar los recuerdos en un lugar y un momento",
      "Prefrontal ventromedial=Zona frontal baja y central que ayuda a recordar que algo ya es seguro",
      "Prefrontal dorsolateral=Zona frontal alta y lateral que sostiene la atención y los planes",
      "Ínsula=Recoge lo que pasa dentro del cuerpo, como el pulso",
      "Locus coeruleus=Núcleo del tronco cerebral que reparte noradrenalina",
      "Sustancia gris periacueductal=Zona del tronco cerebral que organiza reacciones de defensa",
      "Cerebro triuno=Modelo de tres capas de MacLean, falso como relato de la evolución"
    ],
    g: [
      "La ___ dorsal interviene en la alerta y en los conflictos entre respuestas.|cingulada anterior|corteza orbitofrontal|corteza parietal",
      "El ___ da órdenes a las hormonas y a los órganos.|hipotálamo|hipocampo|cerebelo",
      "El locus coeruleus reparte ___, una sustancia que aumenta la alerta.|noradrenalina|corticotropina|melatonina",
      "Los ganglios basales, atribuidos al «reptil», ya existen en ___ muy antiguos.|vertebrados|primates|mamíferos",
      "Lindquist et al. (2012) hallaron ___ a la idea de que cada emoción tenga su propia región.|poco apoyo|un apoyo sólido|un apoyo creciente"
    ],
    tf: [
      "Todos los mamíferos tienen corteza, lo que contradice la idea de una capa racional añadida al final.|V",
      "La amígdala es una estructura única, situada en el centro del cerebro.|F|Es un conjunto de núcleos en la profundidad de cada lóbulo temporal: hay una a cada lado.",
      "El hipocampo es el almacén en el que se guardan todos los recuerdos.|F|Es una simplificación: participa en situar los recuerdos en su lugar y su momento.",
      "En el miedo humano intervienen también la memoria, el lenguaje y lo aprendido.|V"
    ],
    q: [
      "Un joven agredido en la calle se avergüenza de haberse quedado quieto y dice que «mandó su cerebro reptiliano». ¿Qué explicación es más rigurosa?|Su sistema de defensa reaccionó antes de pensar|Su parte primitiva venció a su parte racional|Su corteza se apagó y quedó solo el instinto|La reacción fue rápida y automática, sin dos cerebros en lucha. No dice nada malo de él y le puede ocurrir a cualquiera.",
      "¿Por qué es falso el cerebro triuno como historia de la evolución?|Porque la evolución modificó el conjunto|Porque las capas son más de tres en humanos|Porque la capa límbica precedió a la de reptil|La evolución no añadió pisos nuevos a una casa vieja: fue cambiando el conjunto. El error no está en el número ni en el orden de las capas.",
      "Una lesión en la zona que sostiene la atención y los planes afectaría sobre todo a la corteza…|prefrontal dorsolateral|prefrontal ventromedial|cingulada anterior dorsal|La ventromedial colabora en regular la respuesta, y la cingulada anterior dorsal, en la alerta y los conflictos.",
      "¿Qué quiere ilustrar la comparación del cerebro con una orquesta?|Que una función depende de una red|Que cada región toca una sola emoción|Que hay una región que dirige al resto|Si falta un instrumento, la pieza cambia, pero la música no «está» en él. Con las regiones y las emociones pasa algo parecido."
    ],
    inc: [
      "Sobre las regiones cerebrales y las emociones|Cada emoción básica tiene una región propia|Una misma región participa en varias tareas|Las regiones coordinan su actividad en redes|Lindquist et al. (2012) encontraron poco apoyo a esa idea. Hoy se habla de redes que coordinan su actividad."
    ],
    seq: [],
    cls: [
      "¿En qué zona se sitúa?|Tronco cerebral: locus coeruleus; sustancia gris periacueductal|Corteza prefrontal: zona ventromedial; zona dorsolateral|Lóbulo temporal: amígdala; hipocampo"
    ] },
  { t: "Cómo se estudia un cerebro vivo",
    tip: "Cada técnica responde a una pregunta: la resonancia estructural mide la forma, la difusión estima conexiones, la funcional sitúa bien la actividad pero es lenta, el EEG es rápido pero sitúa mal y la PET rastrea moléculas. Todas muestran correlaciones. Para acercarse a la causa están las lesiones, la estimulación y los estudios con animales, y una idea gana solidez cuando los datos coinciden.",
    v: [
      "Resonancia estructural=Mide el volumen de una región o el grosor de la corteza",
      "Imagen por difusión=Sigue el movimiento del agua para estimar conexiones",
      "Sustancia blanca=Haces de fibras que conectan unas regiones con otras",
      "Señal BOLD=Cambio de oxígeno en la sangre que refleja la actividad de forma indirecta",
      "Electroencefalograma=Recoge la actividad eléctrica que llega al cuero cabelludo",
      "PET=Rastrea sustancias marcadas para estudiar receptores o metabolismo",
      "Estimulación=Aumenta o reduce la actividad de una zona y observa el efecto",
      "Correlación=Dos cosas ocurren a la vez, sin que eso indique cuál produce la otra"
    ],
    g: [
      "La resonancia funcional es una medida ___ de la actividad de las neuronas.|indirecta|instantánea|eléctrica",
      "El EEG sigue los cambios en milisegundos, pero sitúa mal su ___.|origen|ritmo|intensidad",
      "La ___ usa radiación, lo que limita repetirla.|PET|resonancia|difusión",
      "Mucho de lo que se sabe sobre el miedo procede de ___, y no todo se ha confirmado en personas.|roedores|primates|aves",
      "Si se mide una sola vez, después del trauma, no se sabe si la diferencia ya estaba ___.|antes|replicada|corregida"
    ],
    tf: [
      "La resonancia funcional registra directamente los impulsos eléctricos de las neuronas.|F|Registra cambios de oxígeno en la sangre. La actividad eléctrica la recoge el EEG.",
      "La imagen por difusión estima conexiones, pero no distingue fibras sueltas.|V",
      "Las lesiones humanas son un método preciso porque respetan los límites de cada región.|F|Son raras y no suelen respetar esos límites, lo que complica su interpretación.",
      "La resonancia estructural no informa de cómo funciona una región, aunque la muestre con detalle.|V"
    ],
    q: [
      "Un equipo quiere saber en qué milisegundo cambia la actividad cerebral al oír un ruido fuerte. ¿Qué técnica le conviene?|Electroencefalograma|Resonancia funcional|Resonancia estructural|El EEG sigue los cambios en milisegundos. La resonancia funcional tarda segundos y la estructural solo muestra la forma.",
      "Una noticia dice que «el trauma reduce una región», tras medir una sola vez a supervivientes de un terremoto. ¿Qué objeción es la principal?|Que la diferencia podía ser previa|Que se estudió a personas y no a ratas|Que la forma no se puede medir en vivo|Con una sola medida posterior no se sabe qué había antes. Haría falta seguir a la gente en el tiempo.",
      "¿Qué estudio se acerca más a demostrar una causa?|El que modifica la actividad de una zona|El que correlaciona volumen y síntomas|El que compara dos grupos una sola vez|Para acercarse a la causa hay que ver qué cambia cuando se modifica algo. Los otros dos muestran asociaciones.",
      "¿Cuál es la principal ventaja de los estudios con animales?|Permiten intervenir en circuitos concretos|Permiten conocer la sensación de miedo|Permiten aplicar lo hallado a las personas|Se puede intervenir en un circuito, pero una rata no puede contar lo que siente y no todo se confirma en personas."
    ],
    inc: [
      "Sobre las técnicas de estudio del cerebro|La resonancia funcional es rápida, pero sitúa mal|El EEG es rápido, pero localiza mal la actividad|La PET permite estudiar receptores o metabolismo|Están cambiadas las propiedades: la resonancia funcional sitúa bien y es lenta, y el EEG es rápido y sitúa mal."
    ],
    seq: [],
    cls: [
      "¿Qué tipo de dato ofrece?|Forma y conexiones: resonancia estructural; imagen por difusión|Actividad: resonancia funcional; electroencefalograma|Moléculas: tomografía por emisión de positrones"
    ] },
  { t: "Qué dice una imagen y qué no",
    tip: "Los colores de una imagen cerebral son estadística: marcan dónde la diferencia superó un umbral. Deducir una emoción a partir de la zona activa es una inferencia inversa. Las muestras pequeñas y la baja fiabilidad de la fMRI de tarea limitan lo que puede decirse de una persona. Una diferencia media de grupo no es un diagnóstico, y el del TEPT es clínico.",
    v: [
      "Inferencia inversa=Error de deducir una emoción a partir de la región que se activa",
      "Fiabilidad test-retest=Grado en que una medida se mantiene al repetirla con la misma persona",
      "Umbral estadístico=Valor a partir del cual una diferencia se considera destacable y se pinta",
      "Zona sin color=Región donde la diferencia no superó el valor elegido, no una región apagada",
      "Diferencia media de grupo=Resultado que compara promedios y no describe a cada persona",
      "Button et al. (2013)=Advirtieron de que muchos estudios de neurociencia son demasiado pequeños",
      "Elliott et al. (2020)=Hallaron un acuerdo bajo al repetir la fMRI de tarea en la misma gente",
      "Weisberg et al. (2008)=Mostraron que añadir neurociencia hace más convincente una mala explicación"
    ],
    g: [
      "El color de un mapa de fMRI indica un valor ___.|estadístico|anatómico|eléctrico",
      "La amígdala también responde a cosas nuevas, ___ o importantes.|agradables|conocidas|irrelevantes",
      "Marek et al. (2022) mostraron que relacionar diferencias cerebrales y de conducta entre personas exige ___ de participantes.|miles|decenas|cientos",
      "La fMRI de tarea puede servir para comparar grupos y ser poco ___ para describir a un individuo.|fiable|segura|detallada",
      "El diagnóstico del TEPT se hace con una ___.|entrevista clínica|resonancia funcional|prueba de laboratorio"
    ],
    tf: [
      "Las zonas que aparecen sin color en un mapa de fMRI están inactivas durante la tarea.|F|Todo el cerebro trabaja siempre. Solo indica que allí la diferencia no superó el umbral.",
      "Con pocas personas, el azar puede producir hallazgos llamativos que luego no se repiten.|V",
      "Si una técnica distingue medias de grupos, sirve también para describir a cada persona.|F|Puede servir para comparar grupos y resultar poco fiable para un individuo.",
      "La información neurocientífica irrelevante hacía más convincentes las malas explicaciones para quienes no eran expertos.|V"
    ],
    q: [
      "Una mujer refugiada pregunta si debe pagar un «mapa cerebral del trauma» para que la crean. ¿Qué respuesta es la adecuada?|Que ninguna imagen confirma ni desmiente lo vivido|Que conviene hacerlo si el centro usa resonancia|Que solo sirve si coincide con la entrevista clínica|El diagnóstico se hace con una entrevista. La imagen no puede probar ni negar lo que alguien vivió.",
      "«Se le activó la amígdala, así que tenía miedo». ¿Qué error contiene la frase?|Inferencia inversa|Baja fiabilidad|Muestra pequeña|Deduce un estado mental a partir de una región que responde también a lo nuevo, lo agradable o lo importante.",
      "Un grupo con TEPT tiene, de media, una región algo menor. ¿Qué se puede concluir?|Que hay una diferencia de causa por aclarar|Que el trauma redujo la región en cada caso|Que medir la región permite diagnosticarlo|Una media no describe a cada persona, no basta para diagnosticar y no dice qué fue antes.",
      "¿Qué muestra el ejemplo de la estatura de hombres y mujeres?|Que una media no clasifica a un individuo|Que las medias de grupo suelen ser falsas|Que la causa se deduce de la diferencia|La diferencia media es real, pero conocer la estatura de alguien no permite saber su sexo."
    ],
    inc: [
      "Sobre la lectura de una imagen cerebral|Los colores muestran dónde se siente la emoción|La imagen resulta de comparar dos situaciones|El umbral elegido influye en lo que se colorea|Los colores indican un valor estadístico que superó un umbral, no el lugar en el que está una emoción."
    ],
    seq: [
      "Cómo se obtiene un mapa de fMRI en color|Comparar la señal en dos situaciones>Decidir a partir de qué valor es destacable>Pintar lo que supera ese valor"
    ],
    cls: [] }
] },
{ n: 2, t: "La alarma y el freno", cap: 1, pir: "alta", mods: [
  { t: "Dos respuestas, una rápida y otra lenta",
    tip: "La vía rápida, simpático-adrenomedular, actúa en segundos con adrenalina y noradrenalina. La lenta es el eje HHS: el hipotálamo libera CRH, la hipófisis ACTH y la corteza suprarrenal cortisol, que después frena su propia vía. Bajo un estrés agudo que no se puede controlar, la corteza prefrontal rinde peor, pero no «se desconecta».",
    v: [
      "Sistema simpático-adrenomedular=Vía rápida del estrés, que actúa en segundos",
      "Eje HHS=Vía lenta que va del hipotálamo a la hipófisis y a las suprarrenales",
      "CRH=Hormona liberada por el hipotálamo que inicia la vía lenta",
      "ACTH=Corticotropina, la hormona con la que responde la hipófisis",
      "Cortisol=Hormona de la corteza suprarrenal que moviliza energía y frena su propia vía",
      "Adrenalina=Sustancia que libera la parte interna de las glándulas suprarrenales",
      "Retroalimentación negativa=Freno por el que un producto final reduce su propia producción",
      "Sistema parasimpático=Rama del sistema autónomo que favorece la calma y la recuperación"
    ],
    g: [
      "La adrenalina se libera en la ___ suprarrenal.|médula|corteza|cápsula",
      "El cortisol se fabrica en la ___ suprarrenal.|corteza|médula|cápsula",
      "El cortisol alcanza su máximo unos ___ después del comienzo.|20 o 30 minutos|20 o 30 segundos|2 o 3 días",
      "El cortisol actúa sobre el hipocampo, el hipotálamo y la ___, que reducen la producción.|hipófisis|ínsula|médula",
      "Joëls y Baram (2009) prefieren hablar de una «___» del estrés, con muchas sustancias que se influyen entre sí.|neurosinfonía|carga alostática|neurocepción"
    ],
    tf: [
      "El cortisol es una hormona perjudicial que el cuerpo solo fabrica en situaciones extremas.|F|Sin él no podríamos afrontar un día normal. Moviliza energía y ajusta otros sistemas.",
      "La separación entre una vía rápida y otra lenta es una simplificación útil.|V",
      "La hipófisis libera CRH y el hipotálamo responde con ACTH.|F|Es al revés: el hipotálamo libera CRH y la hipófisis responde con ACTH.",
      "Los cambios de estructura prefrontal asociados al estrés crónico se conocen sobre todo por estudios con animales.|V"
    ],
    q: [
      "Un electricista no supo decir la calle en la que trabajaba cuando llegó la ambulancia para su compañero, y se lo reprocha. ¿Qué explica mejor lo ocurrido?|Bajó el rendimiento de su corteza prefrontal|Se desconectó del todo su corteza prefrontal|No llegó a guardar el nombre de aquella calle|El estrés agudo sin control reduce pronto el rendimiento prefrontal. «Se desconecta» es inexacto, y él conocía la calle.",
      "Al esquivar un coche, el corazón se acelera en segundos. ¿Qué sistema lo explica?|El simpático-adrenomedular|El hipotálamo-hipofisario|El sistema parasimpático|La vía simpática actúa en segundos. El eje HHS tarda minutos y el parasimpático favorece la calma.",
      "¿Qué ocurriría si fallara la retroalimentación negativa del eje HHS?|El cortisol tardaría más en bajar|La adrenalina dejaría de liberarse|La CRH dejaría de producirse pronto|El cortisol frena su propia vía, como un termostato. Sin ese freno, la producción seguiría en marcha.",
      "¿En qué se diferencian la médula y la corteza de las suprarrenales?|La médula da adrenalina, y la corteza, cortisol|La médula da cortisol, y la corteza, adrenalina|La médula da ACTH, y la corteza, noradrenalina|La médula pertenece a la vía rápida y la corteza a la lenta. La ACTH procede de la hipófisis."
    ],
    inc: [
      "Sobre la respuesta al estrés|La ACTH se fabrica en la corteza suprarrenal|El simpático llega al corazón y a las pupilas|El cortisol influye en el sistema inmunitario|La ACTH procede de la hipófisis. En la corteza suprarrenal se fabrica el cortisol."
    ],
    seq: [
      "El eje hipotálamo-hipófiso-suprarrenal|El hipotálamo libera CRH>La hipófisis responde con ACTH>La corteza suprarrenal fabrica cortisol>El cortisol frena su propia vía"
    ],
    cls: [
      "Vía rápida o vía lenta|Vía rápida: sistema simpático; médula suprarrenal; adrenalina; segundos|Vía lenta: CRH; ACTH; corteza suprarrenal; cortisol"
    ] },
  { t: "Quién da la alarma",
    tip: "La amígdala es importante, pero no es «el centro del miedo». LeDoux y Pine (2016) separan las respuestas defensivas de la sensación consciente de miedo, que suelen ir juntas y pueden separarse. Personas con las dos amígdalas lesionadas sintieron pánico al inhalar dióxido de carbono. La alarma depende de una red, y el atajo hacia la amígdala descrito en roedores no está bien demostrado en personas.",
    v: [
      "Respuesta defensiva=Reacción del cuerpo y la conducta ante una amenaza, como sudar o huir",
      "Miedo sentido=Sensación consciente que se cuenta con palabras",
      "LeDoux y Pine (2016)=Separaron las reacciones de defensa de la sensación consciente",
      "Paciente SM=Mujer con lesión en ambas amígdalas que apenas temía amenazas externas",
      "Feinstein et al. (2013)=Hallaron pánico en tres pacientes con las dos amígdalas lesionadas",
      "Dióxido de carbono=Su inhalación en el laboratorio provoca sensación de ahogo",
      "Pessoa y Adolphs (2010)=Proponen «muchas vías» simultáneas en lugar de un único atajo",
      "Red de alarma=Amígdala, ínsula, cingulada, hipotálamo, tronco y prefrontal coordinados"
    ],
    g: [
      "La amígdala parece más necesaria cuando el peligro viene de ___.|fuera|dentro|antes",
      "El atajo que llevaría la información a la amígdala sin pasar por la ___ está bien descrito en roedores.|corteza|ínsula|hipófisis",
      "En la red de alarma, la ___ informa del estado del cuerpo.|ínsula|cingulada|prefrontal",
      "En la red de alarma, la corteza prefrontal ___ la respuesta según la situación.|ajusta|inicia|ejecuta",
      "Un solo caso claro basta para ___ un «siempre».|desmentir|demostrar|sustituir"
    ],
    tf: [
      "Una persona puede sudar y temblar sin sentir miedo.|V",
      "El caso de SM demostró que sin amígdala no es posible ninguna forma de miedo.|F|Así lo parecía, pero otros pacientes con la misma lesión sintieron pánico al inhalar dióxido de carbono.",
      "El atajo subcortical hacia la amígdala está demostrado en las personas igual que en los roedores.|F|En personas no está bien demostrado, según Pessoa y Adolphs (2010), que hablan de muchas vías.",
      "Un tratamiento puede calmar el cuerpo antes que la sensación de miedo, o al revés.|V"
    ],
    q: [
      "Tras un accidente de moto, a una mujer se le acelera el pulso en los semáforos y concluye: «Estoy en peligro». ¿Qué le ayuda a distinguir el psicólogo?|La reacción del cuerpo y la conclusión|La alarma verdadera y la alarma fingida|La memoria del accidente y su olvido|El pulso es una reacción real. Que haya peligro es una conclusión, y se puede comprobar.",
      "¿Qué se concluye de los tres pacientes de Feinstein et al. (2013)?|Que la amígdala no es imprescindible para el miedo|Que la amígdala no interviene en la respuesta de miedo|Que la amígdala causa el miedo que nace del cuerpo|Sintieron pánico con las dos amígdalas lesionadas. Eso desmiente que sea imprescindible, no que participe.",
      "Un escáner muestra la amígdala muy activa. Según LeDoux y Pine, ¿qué se puede afirmar sobre el miedo de esa persona?|Que no queda demostrado|Que es intenso y consciente|Que es inconsciente y oculto|Las respuestas defensivas y la sensación consciente pueden separarse. La actividad de la amígdala no prueba lo que se siente.",
      "¿Con qué no debe confundirse el posible «atajo» hacia la amígdala?|Con la vía simpática que lleva órdenes al cuerpo|Con la vía que salta la corteza en los roedores|Con la entrada rápida de información sensorial|El atajo llevaría información a la amígdala. La vía rápida del estrés lleva órdenes desde el cerebro al cuerpo."
    ],
    inc: [
      "Sobre la amígdala y el miedo|Su activación equivale al miedo que se siente|Participa en aprender qué señales avisan de peligro|Forma parte de una red con la ínsula y la cingulada|Es la trampa típica: amígdala activa y miedo sentido no son lo mismo."
    ],
    seq: [],
    cls: [
      "Dos cosas que llamamos miedo|Respuesta defensiva: sobresalto; sudor; huida; quedarse quieto|Sensación consciente: decir «estoy aterrada»; notarse asustado por dentro"
    ] },
  { t: "Aprender a temer y a calmarse",
    tip: "En el condicionamiento del miedo, una señal queda unida a un daño. La extinción no borra esa unión: añade un aprendizaje de seguridad que compite con ella y depende del contexto. Por eso el miedo puede volver por el paso del tiempo (recuperación espontánea), por un cambio de lugar (renovación) o por un nuevo daño (reinstauración), sin que el tratamiento haya fracasado.",
    v: [
      "Estímulo incondicionado=Lo que daña por sí mismo, como el mordisco de un perro",
      "Estímulo condicionado=Señal que anuncia el daño, como el ladrido",
      "Respuesta condicionada=Miedo que ahora provoca la señal",
      "Extinción=Aprendizaje nuevo de seguridad que compite con el miedo sin borrarlo",
      "Recuperación espontánea=Retorno del miedo por el simple paso del tiempo",
      "Renovación=Retorno del miedo al cambiar de contexto",
      "Reinstauración=Retorno del miedo tras vivir otra vez el daño",
      "Milad et al. (2009)=Hallaron un peor recuerdo de la extinción en personas con TEPT"
    ],
    g: [
      "El aprendizaje de seguridad depende mucho del ___.|contexto|temperamento|daño",
      "En el metaanálisis de Fullana et al. (2016) con personas, la ___ no apareció de forma consistente.|amígdala|ínsula|cingulada",
      "En los trastornos de ansiedad y estrés se describe más reacción ante señales ___.|seguras|visuales|internas",
      "Liberzon y Abelson (2016) proponen que el núcleo del TEPT sería procesar mal el ___.|contexto|daño|lenguaje",
      "Según Craske et al. (2014), la exposición construye un aprendizaje nuevo que ___ el miedo.|inhibe|borra|gasta"
    ],
    tf: [
      "Si el miedo regresa después de una exposición, el tratamiento ha fracasado.|F|El miedo puede volver por el tiempo, el contexto o un nuevo daño, sin que eso signifique un fracaso.",
      "En el estudio de Milad et al. (2009), las personas con y sin TEPT aprendieron igual el primer día.|V",
      "La ausencia de la amígdala en el metaanálisis de Fullana et al. (2016) prueba que no participa en el miedo.|F|No lo prueba, porque la resonancia funcional puede no captarla bien.",
      "El papel de la prefrontal ventromedial en la extinción es menos claro en humanos sanos que en roedores.|V"
    ],
    q: [
      "Un hombre supera en consulta su miedo a los ascensores y lo nota de nuevo en el ascensor de otro edificio. ¿Qué ha ocurrido?|Renovación|Reinstauración|Recuperación espontánea|Cambia el contexto. La recuperación espontánea se debe al tiempo, y la reinstauración, a un nuevo daño.",
      "Una ciclista ya no temía circular. Tras otra caída leve, el miedo regresa en la misma calle. ¿Qué forma de retorno es?|Reinstauración|Renovación|Recuperación espontánea|Ha vivido otra vez el daño. No ha cambiado el lugar ni se trata solo del paso del tiempo.",
      "Un niño mordido por un perro se asusta con cualquier ladrido. ¿Qué es el ladrido?|El estímulo condicionado|El estímulo incondicionado|La respuesta condicionada|El ladrido es la señal que anuncia el daño. El mordisco es el estímulo incondicionado, y el miedo, la respuesta.",
      "¿Por qué interesa practicar la exposición, con un profesional, en lugares y momentos variados?|Porque lo aprendido se liga al contexto|Porque así se borra la primera asociación|Porque así se agota la respuesta de miedo|El aprendizaje de seguridad depende del contexto. La exposición no borra ni «gasta» el miedo."
    ],
    inc: [
      "Sobre la extinción del miedo|Elimina la asociación que se aprendió primero|Añade un aprendizaje de que la señal es segura|En el TEPT puede recordarse peor al día siguiente|Extinguir no es olvidar: el primer aprendizaje sigue ahí y el nuevo compite con él."
    ],
    seq: [
      "Del miedo aprendido al recuerdo de la extinción|Adquisición (señal unida al daño)>Extinción (señal sin daño)>Recuerdo de la extinción otro día"
    ],
    cls: [
      "¿Por qué vuelve el miedo?|Recuperación espontánea: han pasado los meses sin más|Renovación: la señal aparece en otra ciudad; cambia el edificio|Reinstauración: se repite el daño"
    ] },
  { t: "Del estrés útil al desgaste",
    tip: "Una activación breve y manejable ayuda a rendir. La alostasis es mantener la estabilidad cambiando, y la carga alostática, el desgaste cuando la respuesta se repite, no se apaga o se queda corta. El estrés prolongado no equivale a «cortisol alto». La carga alostática es un modelo general, no una prueba individual, y el desgaste no es irreversible.",
    v: [
      "Alostasis=Mantener la estabilidad del cuerpo mediante cambios",
      "Carga alostática=Desgaste acumulado cuando se exige demasiado al ajuste del cuerpo",
      "Bruce McEwen=Autor que difundió los dos conceptos del ajuste al estrés y su precio",
      "Golpes repetidos=Una alarma encadenada con otra, sin tiempo de recuperarse",
      "Respuesta que no se apaga=El peligro terminó, pero el cuerpo sigue en guardia",
      "Respuesta que se queda corta=Un sistema responde poco y otros trabajan de más",
      "Respuesta sana=Sube ante la exigencia y luego se apaga",
      "Falta de control=Factor que Arnsten subraya en el efecto del estrés sobre la prefrontal"
    ],
    g: [
      "Que la tensión suba al levantarnos y baje al dormir es un ejemplo de ___.|alostasis|extinción|carga alostática",
      "Cuando un sistema se queda corto, otros, como el ___, trabajan de más.|inmunitario|digestivo|visual",
      "Menos apoyo se asocia a más síntomas después, y más síntomas, a ___ apoyo.|menos|más|igual",
      "El efecto de la relación entre apoyo y TEPT en Y. Wang et al. (2021) es ___.|pequeño|grande|nulo",
      "Además de la intensidad y la duración importan el control, la ___ y el apoyo.|previsibilidad|personalidad|inteligencia"
    ],
    tf: [
      "El estrés prolongado se reconoce porque el cortisol está siempre alto.|F|Puede haber respuestas altas, bajas o normales. Estrés prolongado no equivale a cortisol alto.",
      "El estrés breve y manejable no daña por sí mismo.|V",
      "La carga alostática puede medirse con una prueba que indica cuánto trauma lleva una persona.|F|Es un modelo general, medido con indicadores distintos. No hay una prueba así para una persona.",
      "La relación entre apoyo social y síntomas de TEPT va en los dos sentidos.|V"
    ],
    q: [
      "Una cuidadora atracada hace un año dice estar «siempre encendida» y sigue volviendo de noche por el mismo camino. ¿Qué conviene explorar primero?|Si ese camino a casa es seguro ahora|Si practica a diario la relajación|Si tiene elevado el cortisol matinal|Parte de la alarma puede avisar de un peligro real, y esa alarma no es un síntoma que haya que silenciar.",
      "Un repartidor duerme poco, conduce una moto en mal estado y teme el despido. ¿Qué forma de desgaste ilustra mejor?|Golpes repetidos|Respuesta que no se apaga|Respuesta que se queda corta|Encadena una alarma con otra sin tiempo de recuperarse. En la segunda forma, el peligro ya habría terminado.",
      "¿En qué se distinguen alostasis y carga alostática?|La primera es el ajuste, y la segunda, su precio|La primera es aguda, y la segunda, hereditaria|La primera es mental, y la segunda, corporal|La alostasis mantiene la estabilidad cambiando. La carga alostática es el desgaste si se exige demasiado.",
      "El bombardeo cesó hace meses, pero el cuerpo de una mujer sigue en guardia. Según McEwen, ¿qué le sucede a la respuesta de estrés?|Que no se apaga|Que se queda corta|Que sube y baja pronto|El peligro terminó y la activación continúa. Es una de las formas de desgaste, y puede volver a ajustarse."
    ],
    inc: [
      "Sobre la carga alostática|Es un desgaste que no puede revertirse|Puede deberse a una respuesta insuficiente|Se ha medido con indicadores distintos|No es irreversible: un sistema puede volver a ajustarse cuando el entorno cambia."
    ],
    seq: [],
    cls: [
      "¿Ajuste sano o desgaste?|Alostasis: la tensión sube al levantarse; activación breve antes de un examen|Carga alostática: alarmas encadenadas; guardia que sigue sin peligro; un sistema responde poco y otros compensan"
    ] }
] },
{ n: 3, t: "Recordar lo que asusta", cap: 1, pir: "media", mods: [
  { t: "Cómo se guarda un recuerdo intenso",
    tip: "El estrés influye de forma distinta según el momento: al guardar suele reforzar la consolidación de lo central, y al buscar suele dificultar la recuperación. Lo periférico se recuerda peor porque no captó la atención. Las lagunas y el desorden son normales y no indican mentira, pero tampoco prueban que el hecho ocurriera.",
    v: [
      "Codificación=Captar la información, primer paso de la memoria",
      "Consolidación=Estabilización de un recuerdo en las horas y días siguientes",
      "Recuperación=Volver a la información ya guardada",
      "Detalle central=Lo que captó la atención durante el suceso, que suele recordarse mejor",
      "Detalle periférico=Lo que quedó alrededor del foco de atención y se fija peor",
      "Roozendaal et al. (2009)=Revisaron cómo la amígdala refuerza la fijación de recuerdos en otras regiones",
      "De Quervain et al. (1998)=Mostraron en ratas que el estrés previo a la prueba empeora el recuerdo",
      "Laguna de memoria=Hueco normal en el recuerdo, que no indica mentira ni prueba el hecho"
    ],
    g: [
      "La noradrenalina y el cortisol actúan sobre la ___, que refuerza la consolidación en otras regiones.|amígdala|médula|hipófisis",
      "El estrés en el momento de recordar suele ___ la recuperación.|dificultar|facilitar|sustituir",
      "La emoción fija mejor los detalles ___ de la escena.|centrales|periféricos|neutros",
      "El estudio de De Quervain et al. (1998) se hizo con ___.|ratas|veteranos|estudiantes",
      "Preguntar de forma ___ reduce la mezcla entre lo recordado, lo deducido y lo contado por otros.|abierta|insistente|cerrada"
    ],
    tf: [
      "El estrés mejora la memoria en todas sus fases.|F|Suele reforzar lo que se guarda y dificultar la recuperación. El efecto depende del momento.",
      "Un recuerdo muy vivo puede contener errores.|V",
      "Las lagunas en el relato de un suceso demuestran que hubo un trauma.|F|Las lagunas aparecen también en recuerdos sin trauma. Ni prueban el hecho ni indican mentira.",
      "Los mecanismos por los que las hormonas del estrés refuerzan la consolidación se conocen en buena parte por estudios con animales.|V"
    ],
    q: [
      "Un joven atropellado recuerda con nitidez un faro del coche, pero no su color, y le acusan de inventar. ¿Qué lo explica mejor?|Su atención se centró en una parte|Su recuerdo es demasiado vivo para ser real|Su memoria rechazó lo más doloroso|Lo central se fija mejor que lo periférico. No oculta nada: simplemente no atendió a lo demás.",
      "Un estudiante se queda en blanco en el examen y recuerda la respuesta en el pasillo. ¿Qué proceso falló?|La recuperación|La codificación|La consolidación|La información estaba guardada, porque aparece después. El estrés dificultó acceder a ella.",
      "¿Qué se puede deducir de un relato desordenado sobre un atraco?|Nada sobre si es verdadero o falso|Que hay motivos para dudar de su verdad|Que el suceso fue más grave de lo dicho|La forma de un recuerdo no sirve como detector de verdad ni de mentira.",
      "¿Qué modo de contar lo ocurrido ayuda a separar las fuentes del recuerdo?|«Esto lo recuerdo, esto no lo sé»|«Fue así, aunque no lo recuerde»|«Si insisten, acabaré por saberlo»|Distinguir lo recordado, lo no sabido y lo conocido después evita mezclar fuentes, también para el profesional."
    ],
    inc: [
      "Sobre la emoción y la memoria|La emoción mejora por igual todos los detalles|La emoción no hace exacto el recuerdo|El estrés influye en los tres pasos del recuerdo|La emoción refuerza sobre todo lo que captó la atención y deja peor fijado lo que quedó alrededor."
    ],
    seq: [
      "Los tres pasos de recordar|Codificación>Consolidación>Recuperación"
    ],
    cls: [] },
  { t: "Un recuerdo sin fecha ni lugar",
    tip: "La teoría de la representación dual (Brewin et al.) distingue representaciones S, sensoriales, rígidas y ligadas al «aquí y ahora», y representaciones C, contextuales y expresables con palabras. Las intrusiones surgirían cuando las S son muy fuertes y están mal unidas a las C. Es una teoría influyente, no un hecho observado en un escáner. Si la memoria traumática es de otra clase sigue en debate.",
    v: [
      "Representación S=Recuerdo sensorial y rígido, ligado al «aquí y ahora»",
      "Representación C=Recuerdo contextual que se expresa con palabras, con tiempo y lugar",
      "Representación dual=Teoría de Brewin según la cual una experiencia deja dos tipos de huella",
      "Mala unión S-C=Situación de la que surgirían las intrusiones, según Brewin et al.",
      "Etiqueta temporal=Marca de lugar y momento que el hipocampo ayuda a poner",
      "Perl et al. (2023)=Hallaron patrones distintos en el hipocampo con recuerdos traumáticos",
      "Crespo y Fernández-Lansac (2016)=Revisaron cómo se cuentan los traumas",
      "Fragmentación del relato=Rasgo con resultados mixtos en los estudios sobre trauma"
    ],
    g: [
      "Las representaciones ___ sitúan lo ocurrido en un tiempo y un lugar.|contextuales|sensoriales|corporales",
      "En un recuerdo corriente, las representaciones S y C van ___.|unidas|separadas|enfrentadas",
      "El ___ une los elementos de un episodio con su lugar y su momento.|hipocampo|hipotálamo|cerebelo",
      "Los relatos de trauma son más ___ y emocionales que otros.|sensoriales|ordenados|breves",
      "La muestra del estudio de Perl et al. (2023) era ___ y hace falta repetirlo.|pequeña|sesgada|antigua"
    ],
    tf: [
      "Una persona puede saber que está en su cocina y notar a la vez que lo pasado «está pasando».|V",
      "Está demostrado que todo recuerdo traumático se guarda fragmentado.|F|Los resultados sobre la fragmentación son mixtos. No puede afirmarse de todos los recuerdos.",
      "La neuroimagen ha permitido ver directamente las representaciones S en el cerebro.|F|Nadie ha visto en un escáner una representación S. Sigue siendo una teoría.",
      "En Perl et al. (2023), los contenidos tristes parecidos producían patrones parecidos en el hipocampo de distintas personas.|V"
    ],
    q: [
      "Tras una estancia en cuidados intensivos, a una mujer el pitido del microondas le provoca frío en los brazos. ¿Qué busca la terapia al hablar del sonido y de la fecha del alta?|Unir la sensación a su contexto|Quitar el recuerdo de aquel ingreso|Comprobar si el recuerdo es exacto|Se trata de devolver al recuerdo su sitio en el tiempo, no de eliminarlo ni de verificarlo.",
      "Según la representación dual, las intrusiones surgen cuando las representaciones…|S son fuertes y están mal unidas a las C|C son fuertes y están mal unidas a las S|S y C son débiles y están muy unidas|Lo sensorial pesa mucho y le falta la unión con el contexto, que sitúa el recuerdo en el pasado.",
      "Un hombre cuenta: «Fue en marzo, en aquella carretera, y ya pasó». ¿Qué predomina en ese recuerdo?|La representación C|La representación S|La reviviscencia|Hay palabras, lugar y momento. El recuerdo sensorial llegaría sin etiqueta, como si ocurriera ahora.",
      "¿Cómo está la discusión sobre si la memoria traumática es de otra clase?|Sigue abierta, con datos en ambos sentidos|Está cerrada a favor de una memoria especial|Está cerrada en contra de cualquier diferencia|Perl et al. hallan una representación distinta, y otra revisión no encuentra un patrón claro de fragmentación."
    ],
    inc: [
      "Sobre la teoría de la representación dual|Las representaciones C son rígidas y sin palabras|Las representaciones S guardan lo visto y lo oído|Es una teoría influyente que no está demostrada|Rígidas y sensoriales son las S. Las C se pueden expresar con palabras y sitúan lo ocurrido."
    ],
    seq: [],
    cls: [
      "Dos maneras de recordar|Recuerdo sensorial (S): vuelve sin querer; se vive como «está pasando»; olores y sonidos|Recuerdo contextual (C): vuelve cuando se busca; se vive como «pasó»; relato con lugar y fecha"
    ] },
  { t: "Imágenes que irrumpen",
    tip: "Las intrusiones son habituales en los días posteriores a un suceso grave y suelen ir a menos. Según Ehlers y Clark (2000), el TEPT persiste cuando hay una sensación de amenaza actual, sostenida por valoraciones negativas, una memoria poco elaborada y estrategias que alivian hoy y mantienen el problema. Las tareas visuales como el Tetris son una línea prometedora, no un tratamiento establecido.",
    v: [
      "Intrusión=Recuerdo que aparece sin buscarlo, a menudo como imagen sensorial",
      "Reviviscencia=Sentir que el suceso ocurre otra vez, en todo o en parte",
      "Amenaza actual=Sensación de que el peligro sigue presente, clave en Ehlers y Clark",
      "Valoración negativa=Interpretación como «el mundo entero es peligroso»",
      "Memoria poco elaborada=Recuerdo con mucha sensación y poco contexto",
      "Evitación=Estrategia que alivia hoy, pero impide comprobar que el peligro terminó",
      "Mary et al. (2020)=Estudiaron el freno de recuerdos tras los atentados de París",
      "Tarea visual competidora=Actividad probada para reducir intrusiones, como el Tetris"
    ],
    g: [
      "Las intrusiones en los días posteriores a un suceso grave son ___ y suelen ir a menos.|habituales|excepcionales|patológicas",
      "«Me estoy volviendo loca» es, en el modelo de Ehlers y Clark, una ___.|valoración negativa|estrategia de evitación|memoria sensorial",
      "En Mary et al. (2020), las personas sin TEPT podían ___ la actividad cerebral ligada al recuerdo intruso.|reducir|aumentar|ignorar",
      "En Iyadurai et al. (2018) hubo menos intrusiones en la primera semana, pero no al ___.|mes|año|día",
      "Los estudios con tareas visuales son prometedores, con muestras ___.|pequeñas|masivas|animales"
    ],
    tf: [
      "Tener imágenes intrusas los primeros días es ya una señal de TEPT.|F|En los días posteriores son habituales y suelen ir a menos. Por sí solas no indican un trastorno.",
      "Evitar, darle vueltas sin fin y vigilarlo todo son intentos comprensibles de protegerse que mantienen el problema.|V",
      "Mary et al. (2020) demostraron que la dificultad para frenar recuerdos causa el TEPT.|F|Mostraron una asociación. No permite saber si es causa o consecuencia del trastorno.",
      "Frenar unos segundos una imagen que ya ha surgido es distinto de pasar el día evitando lo que la recuerda.|V"
    ],
    q: [
      "Un hombre que sobrevivió a un naufragio ve agua oscura al ducharse y cree que «pierde la cabeza». La psicóloga le dice que son recuerdos, no avisos. ¿Sobre qué actúa?|Sobre la valoración negativa|Sobre la memoria poco elaborada|Sobre la estrategia de evitación|Cambia la interpretación de la imagen, la primera pieza del modelo de Ehlers y Clark.",
      "Según Ehlers y Clark (2000), ¿qué mantiene el TEPT?|Procesar lo ocurrido con amenaza actual|Olvidar las partes centrales del suceso|Hablar demasiado pronto de lo ocurrido|La persona siente que el peligro sigue presente. El modelo no lo atribuye al olvido ni a hablar pronto.",
      "Una paciente ha leído sobre el Tetris y quiere usarlo en casa en lugar de ir a terapia. ¿Qué es correcto decirle?|Que no sustituye a la ayuda profesional|Que funciona si juega todos los días|Que sirve si pasaron menos de seis horas|Es una línea prometedora con muestras pequeñas, no un tratamiento establecido.",
      "¿Qué distingue la reviviscencia de otras intrusiones?|La sensación de que vuelve a ocurrir|La presencia de una imagen sensorial|La aparición sin haberla buscado|Ser sensorial y aparecer sin buscarla es propio de toda intrusión. La reviviscencia añade vivirlo como presente."
    ],
    inc: [
      "Sobre las estrategias que mantienen las intrusiones|Evitar es un fallo de carácter que hay que corregir|Evitar alivia a corto plazo y mantiene el problema|Evitar impide comprobar que el peligro ha terminado|No son un fallo de carácter, sino intentos comprensibles de protegerse que a la larga mantienen el problema."
    ],
    seq: [],
    cls: [
      "Las tres piezas del modelo de Ehlers y Clark|Valoraciones negativas: «fue culpa mía»; «el mundo entero es peligroso»|Memoria poco elaborada: mucha sensación; poco contexto|Estrategias que mantienen: evitar; darle vueltas sin fin; vigilarlo todo"
    ] },
  { t: "Recuerdos que cambian y recuerdos dudosos",
    tip: "Un recuerdo reactivado puede quedar abierto un tiempo y necesitar una nueva estabilización, la reconsolidación. Está bien probada en animales, y en personas los resultados son desiguales. Con los recuerdos recuperados, la regla es ni descartar ni sugerir: alguien puede recordar de adulto un abuso real y también llegar a recordar de buena fe algo que no sucedió.",
    v: [
      "Reconsolidación=Nueva estabilización de un recuerdo después de reactivarlo",
      "Nader et al. (2000)=Debilitaron en ratas un miedo ya aprendido tras reactivarlo",
      "Propranolol=Fármaco que frena la acción de la noradrenalina",
      "CAPS=Entrevista clínica de referencia para medir el TEPT",
      "Sugestión=Influencia de preguntas o ideas ajenas que puede alterar un recuerdo",
      "Represión=Idea controvertida de un bloqueo inconsciente del recuerdo",
      "Geraerts et al. (2007)=Buscaron pruebas independientes de recuerdos de abuso",
      "Ni descartar ni sugerir=Regla profesional ante un posible recuerdo recuperado"
    ],
    g: [
      "Nader et al. (2000) bloquearon la fabricación de ___ en la amígdala de las ratas.|proteínas|cortisol|noradrenalina",
      "En Brunet et al. (2018), el fármaco o el placebo se tomaba ___ de reactivar el recuerdo.|antes|después|en lugar",
      "En Geraerts et al. (2007), los recuerdos de abuso recuperados durante una ___ se corroboraban menos.|terapia|conversación|lectura",
      "La reconsolidación está bien probada en animales, y en personas los resultados son ___.|desiguales|concluyentes|negativos",
      "Dalenberg et al. (2012) encuentran apoyo a que el trauma causa ___, que puede afectar a la memoria.|disociación|represión|sugestión"
    ],
    tf: [
      "En las ratas de Nader et al. (2000), bloquear las proteínas debilitaba el miedo aunque no se reactivara el recuerdo.|F|Sin reactivación no cambiaba nada. Esa es la prueba de que el recuerdo reactivado queda abierto.",
      "Los recuerdos de abuso que volvieron fuera de la terapia se corroboraban tanto como los nunca olvidados.|V",
      "En Brunet et al. (2018), el propranolol borró el recuerdo traumático de los participantes.|F|Nadie borró un recuerdo: bajó la gravedad de los síntomas, y otros estudios no siempre lo replican.",
      "La existencia de la represión sigue siendo objeto de discusión.|V"
    ],
    q: [
      "Una mujer con insomnio pide ayuda para «encontrar» un abuso que no recuerda. ¿Qué es lo más adecuado?|Trabajar su malestar sin sugerir ni descartar|Usar imaginación guiada hasta ver una escena|Asegurarle que un abuso real no se olvida|La sugestión puede alterar los recuerdos, y hay recuerdos reales que vuelven pasados los años.",
      "¿Qué distingue la reconsolidación de la extinción?|Reestabiliza el recuerdo ya guardado|Añade un aprendizaje de seguridad|Ocurre sin que se reactive el recuerdo|La extinción añade un aprendizaje nuevo. La reconsolidación exige reactivar antes el recuerdo y volver a estabilizarlo.",
      "¿Qué apunta la comparación de Geraerts et al. (2007)?|Que importa el contexto en que vuelven|Que los recuerdos tardíos son falsos|Que la terapia siempre crea recuerdos|Se corroboraban menos los recuperados durante una terapia. Los autores lo atribuyen, con cautela, a la sugestión.",
      "Un hombre lee que el propranolol «cura el trauma» y quiere tomar el de un familiar. ¿Qué responde mejor a los datos?|Que faltan réplicas y no debe probarlo solo|Que basta con tomarlo al evocar el recuerdo|Que solo funciona si se toma cada mañana|Los resultados en personas son desiguales. No es algo que se deba probar por cuenta propia."
    ],
    inc: [
      "Sobre los recuerdos recuperados de abuso|La hipnosis es útil para buscarlos con seguridad|Algunos recuerdos reales vuelven pasados los años|Se puede creer de buena fe algo que no sucedió|No se buscan recuerdos con hipnosis ni imaginación guiada, porque la sugestión puede alterarlos."
    ],
    seq: [
      "La hipótesis de la reconsolidación|Recuerdo guardado y estable>Reactivación>Queda abierto a cambios un tiempo limitado>Se guarda otra vez"
    ],
    cls: [] }
] },
{ n: 4, t: "Lo que muestran los escáneres", cap: 2, pir: "media", mods: [
  { t: "Qué es un marcador",
    tip: "Un marcador es una característica medible que informa de un proceso, y cada tipo responde a una pregunta distinta. Un correlato solo aparece asociado al trastorno al comparar grupos. Para llegar a ser un marcador útil necesita validez, fiabilidad, réplica y utilidad clínica. Hoy no hay ningún marcador diagnóstico validado del TEPT.",
    v: [
      "Marcador=Característica medible que informa de un proceso",
      "Correlato=Dato asociado a un trastorno al comparar grupos, sin bastar para diagnosticar",
      "Validez=Que la medida capte lo que dice medir y no otra cosa",
      "Fiabilidad=Que el resultado sea parecido al repetir la medida en la misma persona",
      "Réplica=Que otros equipos lo encuentren en otras muestras",
      "Utilidad clínica=Que mejore una decisión respecto a lo que ya se sabe preguntando",
      "Marcador de riesgo=Responde a quién es más vulnerable",
      "Marcador predictivo=Responde a si a alguien le irá bien con un tratamiento"
    ],
    g: [
      "Un dato que difiere de media entre personas con y sin TEPT es, de momento, un ___.|correlato|diagnóstico|marcador",
      "La pregunta «¿cómo evolucionará?» corresponde al marcador ___.|pronóstico|diagnóstico|predictivo",
      "Si una medida refleja en realidad la depresión o el tabaco, falla su ___.|validez|fiabilidad|réplica",
      "La condición que se olvida a menudo es la ___.|utilidad clínica|validez teórica|réplica externa",
      "La pregunta «¿lo tiene ahora?» corresponde al marcador ___.|diagnóstico|pronóstico|predictivo"
    ],
    tf: [
      "Un marcador que indica quién es más vulnerable antes de un suceso no dice quién tiene TEPT ahora.|V",
      "Una diferencia real y repetida entre grupos basta para usar la medida como prueba diagnóstica.|F|La altura de los jugadores de baloncesto también es real y se repite, y no identifica a quien juega.",
      "Un dato que acompaña a la mejoría sirve, por eso mismo, para elegir el tratamiento.|F|Responde a otra pregunta. Seguir el cambio no es predecir a quién ayudará un tratamiento.",
      "La neuroimagen ayuda a comprender el TEPT, aunque no ofrezca una prueba para diagnosticarlo.|V"
    ],
    q: [
      "Un camionero con pesadillas quiere pagar una resonancia para tener «una prueba de que no se lo inventa». ¿Qué es correcto explicarle?|Que el diagnóstico se hace con una entrevista|Que la resonancia lo confirmaría si sale alterada|Que solo serviría repetida al cabo de un año|Ninguna imagen puede darle ni quitarle la razón. El diagnóstico se hace con una entrevista rigurosa.",
      "Un análisis acierta menos que una buena entrevista y es caro. ¿Qué condición no cumple?|Utilidad clínica|Fiabilidad|Réplica|No mejora una decisión respecto a lo que ya se sabe preguntando.",
      "Un laboratorio quiere saber antes de empezar a quién ayudará una terapia concreta. ¿Qué tipo de marcador busca?|Predictivo|Pronóstico|De riesgo|El predictivo se refiere al resultado con un tratamiento. El pronóstico, a la evolución, y el de riesgo, a la vulnerabilidad.",
      "Una medida da resultados muy distintos en la misma persona de una semana a otra. ¿Qué le falta?|Fiabilidad|Validez|Réplica|La fiabilidad pide un resultado parecido al repetir la medida. La réplica se refiere a otros equipos y otras muestras."
    ],
    inc: [
      "Sobre marcadores y correlatos|Todo correlato del TEPT es un marcador diagnóstico|Un correlato es el primer paso hacia un marcador|Muchos hallazgos no pasan de ser correlatos|Un correlato solo indica una asociación en grupos. Le faltan validez, fiabilidad, réplica y utilidad."
    ],
    seq: [],
    cls: [
      "¿Qué tipo de marcador responde a la pregunta?|De riesgo: ¿quién es más vulnerable?; ¿quién convendría vigilar antes de un suceso?|Diagnóstico: ¿lo tiene ahora?; ¿cumple hoy el cuadro?|Pronóstico: ¿cómo evolucionará?; ¿seguirá igual dentro de un año?"
    ] },
  { t: "Volúmenes y conexiones",
    tip: "Con miles de participantes, el consorcio ENIGMA-PGC halla diferencias reales, repartidas por varias zonas y siempre pequeñas. El hipocampo es algo menor de media en el TEPT, pero los dos grupos se solapan casi por completo. El estudio de gemelos de Gilbertson et al. (2002) indica que la diferencia es, en parte, previa. Lo más probable es que influyan la vulnerabilidad y el estrés.",
    v: [
      "ENIGMA-PGC=Consorcio que reúne datos de neuroimagen de muchos centros",
      "Tamaño del efecto (d)=Diferencia entre dos medias en unidades de dispersión",
      "Logue et al. (2018)=Hallaron un hipocampo algo menor, de media, en el grupo con TEPT",
      "Gilbertson et al. (2002)=Estudiaron parejas de gemelos en las que solo uno fue al combate",
      "Anisotropía=Indica hasta qué punto el agua se mueve en una sola dirección",
      "Tapetum=Parte del cuerpo calloso que une ambos hipocampos",
      "Resonancia por difusión=Técnica para estudiar los haces de fibras con el movimiento del agua",
      "Solapamiento=Coincidencia entre dos grupos, casi completa con un efecto pequeño"
    ],
    g: [
      "En Logue et al. (2018), la diferencia en la ___ no superó la corrección estadística.|amígdala|ínsula|corteza",
      "Una d de −0,17 indica un efecto ___.|pequeño|mediano|grande",
      "Al tener en cuenta la depresión, en X. Wang et al. (2021) solo se mantuvo la diferencia en la corteza ___.|orbitofrontal|insular|parietal",
      "Dennis et al. (2021) encontraron una diferencia en el tapetum, una parte del cuerpo ___.|calloso|estriado|amigdalino",
      "En los estudios del cerebelo, el volumen total y ___ fue algo menor en el TEPT.|posterior|anterior|central"
    ],
    tf: [
      "Está demostrado que el trauma encoge el hipocampo, porque es menor en quienes tienen TEPT.|F|El estudio de gemelos indica que la diferencia es, en parte, previa al trauma.",
      "Muchas personas con TEPT tienen un hipocampo mayor que la media de quienes no lo tienen.|V",
      "Una d de −0,17 significa que el hipocampo ha perdido un 17 % de su volumen.|F|La d expresa la diferencia entre medias en unidades de dispersión, no un porcentaje de pérdida.",
      "En animales, el estrés crónico también modifica el hipocampo.|V"
    ],
    q: [
      "A una mujer con TEPT le dicen que su hipocampo tiene un tamaño normal y teme que no la crean. ¿Qué es correcto?|El volumen no indica si alguien tiene TEPT|El volumen normal obliga a revisar el diagnóstico|El volumen cambiará cuando avance el TEPT|Los dos grupos se solapan casi por completo. Una resonancia normal no desmiente lo vivido.",
      "En Gilbertson et al. (2002), ¿qué dato apoya una vulnerabilidad previa?|El gemelo no expuesto lo tenía también menor|El gemelo no expuesto lo tenía claramente mayor|El gemelo expuesto lo perdió tras el combate|Si el hermano que no fue al combate también tenía el hipocampo menor, el combate no lo explica todo.",
      "¿Qué se vio al reunir miles de participantes en ENIGMA-PGC?|Diferencias reales, pero pequeñas|Diferencias grandes en una sola zona|Ausencia de diferencias en cualquier zona|El patrón se repite: diferencias repartidas por varias zonas y siempre pequeñas.",
      "¿Qué muestra una imagen de haces de fibras obtenida por difusión?|Trayectos calculados con el movimiento del agua|Fotografías de las fibras de la sustancia blanca|Zonas que varían su actividad al mismo tiempo|Un programa calcula los trayectos. No es una fotografía de las fibras ni mide la actividad conjunta."
    ],
    inc: [
      "Sobre el hipocampo en el TEPT|Su volumen distingue bien a quién tiene TEPT|Es algo menor de media en los grupos con TEPT|La diferencia puede ser en parte previa|Las curvas de los dos grupos coinciden casi por completo, así que el volumen no identifica a una persona."
    ],
    seq: [],
    cls: [
      "¿Qué apoya cada dato sobre el hipocampo menor?|Vulnerabilidad previa: gemelos de Gilbertson et al. (2002); hermano no expuesto con el hipocampo menor|Efecto del estrés: estudios con animales; estrés crónico que modifica el hipocampo"
    ] },
  { t: "Tres redes que se coordinan mal",
    tip: "El modelo clásico, alarma fuerte y freno débil, recibe un apoyo parcial y los estudios son heterogéneos. Menon (2011) propuso fijarse en tres redes: saliencia, por defecto y ejecutiva central. En el TEPT hay, de media, más conectividad en la de saliencia y menos en la red por defecto. Son medias de grupo y asociaciones, no causas ni descripciones de una persona.",
    v: [
      "Red de saliencia=Regiones que señalan qué merece atención ahora",
      "Red por defecto=Regiones activas al pensar en uno mismo y en los recuerdos propios",
      "Red ejecutiva central=Mantiene una meta y controla la conducta",
      "Conectividad=Grado en que la actividad de dos zonas varía a la vez",
      "Heterogeneidad=Diferencias grandes entre los resultados de unos estudios y otros",
      "Metaanálisis=Estudio que combina los resultados de muchos otros",
      "Modelo clásico del TEPT=Una alarma que suena fuerte y un freno débil",
      "Menon (2011)=Propuso fijarse en tres grandes redes cerebrales"
    ],
    g: [
      "En el modelo clásico, el freno sería la corteza prefrontal ___.|ventromedial|dorsolateral|premotora",
      "La ínsula anterior y la cingulada dorsal forman parte de la red ___.|de saliencia|por defecto|ejecutiva central",
      "En el TEPT se describe, de media, ___ conectividad en la red por defecto.|menos|más|igual",
      "Patel et al. (2012) encontraron más activo el ___, algo que el esquema clásico no prevé.|hipocampo|cerebelo|hipotálamo",
      "Seguir una receta sin distraerse es un ejemplo de la red ___.|ejecutiva central|por defecto|de saliencia"
    ],
    tf: [
      "Más conectividad significa que los haces de fibras entre dos zonas son más gruesos.|F|Indica cuánto varían a la vez dos zonas. No es un cable que se vea más grueso.",
      "En una tarde tranquila, las tres redes se turnan.|V",
      "Ver más actividad en la amígdala permite afirmar que la persona siente miedo.|F|La actividad de una región no demuestra lo que alguien siente.",
      "Que en el TEPT «casi todo parezca urgente» es una interpretación de los datos, no algo que la imagen muestre.|V"
    ],
    q: [
      "Una estudiante que huyó de una guerra pierde el hilo de la clase con cada portazo y cree que «no vale». ¿Qué explicación es útil y prudente?|Su atención aprendió a vigilar y queda menos sitio|Su red de saliencia alterada le impide estudiar|Su capacidad de aprender ha quedado reducida|Encaja con lo que cuenta. Nadie ha medido sus redes, y el insomnio o la preocupación también quitan atención.",
      "Estás absorto en tus planes y suena el horno. ¿Qué red señala el sonido como importante?|La red de saliencia|La red por defecto|La red ejecutiva central|La de saliencia lo señala, y la ejecutiva te lleva a la cocina. La red por defecto sostenía tus planes.",
      "¿Cuál es el principal límite del modelo de «alarma fuerte y freno débil»?|Que los estudios difieren mucho entre sí|Que ningún metaanálisis lo apoya en nada|Que se basa solo en datos de roedores|Varios metaanálisis lo apoyan en parte, pero la heterogeneidad es grande y hay hallazgos que no prevé.",
      "¿Qué patrón medio de conectividad describen los metaanálisis en el TEPT?|Más en saliencia y menos en la red por defecto|Menos en saliencia y más en la red por defecto|Menos en las tres redes y en el mismo grado|Es el patrón de Koch et al. (2016) y Akiki et al. (2017), con estudios discordantes."
    ],
    inc: [
      "Sobre las redes cerebrales en el TEPT|La conectividad alterada es la causa del trastorno|Las diferencias descritas son medias de grupos|Hay estudios con resultados discordantes|Los estudios muestran una asociación. No permiten concluir que la conectividad sea la causa."
    ],
    seq: [],
    cls: [
      "¿Qué red interviene más?|Red de saliencia: oír tu nombre en una sala ruidosa; decidir qué importa ahora|Red por defecto: evocar recuerdos propios; pensar quién soy|Red ejecutiva central: mantener una meta; seguir una receta sin distraerse"
    ] },
  { t: "Cuando la mente se aleja",
    tip: "El subtipo disociativo del TEPT, del DSM-5, añade despersonalización o desrealización y no debe confundirse con el TEPT complejo, de la CIE-11. Lanius et al. (2010) proponen que el freno prefrontal puede quedarse corto (inframodulación) o pasarse (sobremodulación). Es un modelo influyente, con muestras pequeñas. Disociar no es motivo para negar un tratamiento eficaz, aunque sí para adaptar el ritmo.",
    v: [
      "Despersonalización=Sentirse fuera de uno mismo, como si lo viviera otro",
      "Desrealización=Sentir que el entorno no es real",
      "Disociación=Desconexión entre aspectos de la experiencia que suelen ir unidos",
      "Subtipo disociativo=Forma del TEPT con sensación persistente de irrealidad, según el DSM-5",
      "TEPT complejo=Diagnóstico propio de la CIE-11, distinto del subtipo del DSM-5",
      "Inframodulación=Freno prefrontal escaso con una emoción que desborda",
      "Sobremodulación=Freno prefrontal excesivo con una emoción que se apaga",
      "Hoeboer et al. (2020)=Hallaron que disociar antes del tratamiento no predice peor respuesta"
    ],
    g: [
      "«Me veo desde fuera, como si fuera otra persona» describe una ___.|despersonalización|desrealización|reviviscencia",
      "El subtipo disociativo del TEPT lo recoge ___.|el DSM-5|la CIE-11|la CAPS",
      "En el modelo de Lanius et al. (2010), la reviviscencia intensa se asocia a un freno prefrontal ___.|escaso|excesivo|intacto",
      "Lotfinia et al. (2020) concluyen que la disociación ___ en un punto concreto.|no se localiza|se localiza bien|solo se localiza",
      "La presencia de disociación aconseja adaptar el ___ del tratamiento.|ritmo|diagnóstico|objetivo"
    ],
    tf: [
      "El subtipo disociativo y el TEPT complejo son dos nombres del mismo diagnóstico.|F|El subtipo disociativo es del DSM-5, y el TEPT complejo, un diagnóstico de la CIE-11.",
      "Una misma persona puede pasar de la reviviscencia intensa a la desconexión.|V",
      "Quien disocia no se beneficia de los tratamientos eficaces para el TEPT.|F|En Hoeboer et al. (2020), la disociación previa no predijo una peor respuesta.",
      "La frecuencia de síntomas disociativos en el TEPT varía según a quién se pregunte y con qué método.|V"
    ],
    q: [
      "Al empezar a contar una agresión, la voz de un hombre se aplana y mira a un punto fijo: «Es como una película». ¿Qué hace primero la terapeuta?|Ayudarle a volver al presente|Animarle a terminar el relato|Anotar que el suceso no le afecta|Ante la desconexión se baja el ritmo y se vuelve al presente y al cuerpo. La calma aparente no significa que no sufra.",
      "Según Lanius et al. (2010), la despersonalización se relaciona con un freno prefrontal…|excesivo|escaso|ausente|Es la sobremodulación: la emoción se apaga. El freno escaso corresponde a la reviviscencia intensa.",
      "¿Qué se discute todavía del modelo de infra y sobremodulación?|Si describe grupos o estados que alternan|Si la disociación existe en el TEPT|Si el freno es prefrontal o del cerebelo|El debate es si se trata de dos grupos de personas o de dos estados por los que puede pasar la misma persona.",
      "Una mujer con TEPT siente a menudo que la calle «parece un decorado». ¿Qué síntoma describe?|Desrealización|Despersonalización|Inframodulación|El entorno le parece irreal. En la despersonalización, la extrañeza recae sobre uno mismo."
    ],
    inc: [
      "Sobre la disociación en el TEPT|Un rostro sereno indica que no hay sufrimiento|La desrealización es una forma de disociación|El modelo de Lanius se apoya en muestras pequeñas|La calma aparente puede engañar: una persona puede estar desconectada y sufrir."
    ],
    seq: [],
    cls: [
      "Dos formas de reaccionar al recuerdo|Inframodulación: freno escaso; emoción desbordada; corazón acelerado|Sobremodulación: freno excesivo; emoción amortiguada; «parece un sueño»"
    ] }
] }
);

// SAIMAP Psicología · Neurociencia del trauma · Unidades 05–08
window.COURSE.units.push(
{ n: 5, t: "Huellas en la sangre, los genes y el pulso", cap: 2, pir: "media", mods: [
  { t: "El cortisol, más allá del tópico",
    tip: "No hay un patrón único de cortisol en el TEPT. Meewisse et al. (2007) no hallaron una diferencia global, y Pan et al. (2018) sí encontraron un nivel algo más bajo en saliva. Si hay diferencia, es pequeña y depende de cómo se mida. Además, parte de las alteraciones del eje HHS aparece en personas expuestas que no tienen TEPT, así que una muestra suelta no diagnostica nada.",
    v: [
      "Cortisol=Hormona suprarrenal que ayuda a disponer de energía y frena su propia producción",
      "Eje HHS=Cadena de órdenes que va del cerebro a las glándulas suprarrenales",
      "Dexametasona=Fármaco que imita al cortisol y pone a prueba el freno del eje",
      "DME=Diferencia de medias estandarizada, que se lee como la d",
      "Intervalo de confianza=Valores entre los que es razonable situar el resultado de un estudio",
      "Meewisse et al. (2007)=Metaanálisis que no halló una diferencia global de cortisol en el TEPT",
      "Pan et al. (2018)=Metaanálisis en saliva con un nivel algo más bajo, sobre todo por la mañana",
      "Morris et al. (2012)=Vieron mayor supresión del eje también en personas expuestas sin TEPT"
    ],
    g: [
      "Si el intervalo de confianza de una diferencia incluye el ___, no se puede afirmar que esa diferencia exista.|cero|uno|cien",
      "En el eje HHS, la hipófisis libera ___, que actúa sobre las glándulas suprarrenales.|ACTH|CRH|cortisol",
      "Pan et al. (2018) encontraron un cortisol algo más bajo en el TEPT al analizar solo muestras de ___.|saliva|sangre|cabello",
      "La mayor supresión con dexametasona podría ser una señal de ___, porque aparece también en personas sin TEPT.|exposición|trastorno|resiliencia",
      "En Meewisse et al. (2007), el cortisol era menor solo en ciertas condiciones, como en las muestras de ___.|tarde|mañana|madrugada"
    ],
    tf: [
      "Los metaanálisis sobre el cortisol en el TEPT no coinciden del todo porque cambian la muestra, la hora y los estudios incluidos.|V",
      "Un cortisol bajo es uno de los criterios que permiten diagnosticar el TEPT.|F|Ningún marcador hormonal está validado para diagnosticar el TEPT, y los metaanálisis no coinciden.",
      "El nivel de cortisol cambia a lo largo del día y también con el sueño, el tabaco y los fármacos.|V",
      "Quien ha vivido un trauma mantiene el cortisol alto de forma permanente.|F|No hay una dirección fija: si aparece una diferencia media, es pequeña y va hacia menos cortisol."
    ],
    q: [
      "Un hombre de 52 años que vivió un terremoto trae un análisis de saliva comprado por internet: «Está bajo, el trauma me ha agotado». ¿Qué respuesta del psicólogo es más adecuada?|Ese número no diagnostica un trauma, conviene que lo vea su médica|Ese número confirma el TEPT, conviene empezar ya el tratamiento|Ese número descarta el TEPT, conviene buscar otra explicación|Una muestra suelta no confirma ni descarta nada. Valorar una hormona es tarea médica, y su cansancio se toma en serio igualmente.",
      "¿Cuál es el orden correcto de las señales del eje HHS?|CRH, ACTH y cortisol|ACTH, CRH y cortisol|CRH, cortisol y ACTH|El hipotálamo libera CRH, la hipófisis ACTH y las suprarrenales cortisol, que frena el propio eje.",
      "La mayor supresión con dexametasona se ha visto en personas expuestas sin TEPT. ¿Qué se deduce?|Que puede reflejar la exposición vivida|Que anuncia un TEPT de inicio tardío|Que confirma un TEPT no detectado|Si aparece sin trastorno, no es exclusiva de él. Tampoco hay base para anunciar un TEPT futuro.",
      "Leídos juntos, ¿qué sugieren Meewisse et al. (2007) y Pan et al. (2018) sobre el cortisol en el TEPT?|Una diferencia pequeña, si la hay, hacia menos cortisol|Una diferencia grande y estable hacia menos cortisol|Una diferencia pequeña, si la hay, hacia más cortisol|No se contradicen del todo: la diferencia, si existe, es pequeña, va hacia menos cortisol y depende de la medida."
    ],
    inc: [
      "Sobre el cortisol y el TEPT|Una muestra por la mañana basta para detectar el trastorno|El cortisol frena su propia producción cuando sube|Exposición al trauma y trastorno son cosas distintas|Ninguna medida aislada de cortisol detecta el TEPT: varía con la hora, el sueño, el tabaco y los fármacos."
    ],
    seq: [],
    cls: [
      "¿De qué metaanálisis es cada dato?|Meewisse et al. (2007): sin diferencia global; cortisol menor en muestras de tarde|Pan et al. (2018): solo muestras de saliva; cortisol menor sobre todo por la mañana"
    ] },
  { t: "Inflamación y paneles combinados",
    tip: "En promedio, los marcadores inflamatorios son más altos en el TEPT, pero son inespecíficos: suben también en la depresión, la obesidad o una infección. Combinar indicadores en un panel puede informar más que uno solo. El de Dean et al. (2020) superó al azar, aunque se validó en muy pocos hombres excombatientes. Ante cualquier prueba conviene preguntar en quién se ha probado, cuánto se equivoca y qué decisión cambiaría.",
    v: [
      "Inflamación=Respuesta de defensa del cuerpo en la que trabaja el sistema inmunitario",
      "Citocinas=Moléculas mensajeras entre células del sistema inmunitario",
      "Marcador inespecífico=El que sube en problemas distintos y no dice cuál de ellos lo causa",
      "Panel=Prueba que combina muchos indicadores en un solo resultado",
      "Sensibilidad=Proporción de personas con el trastorno que dan positivo",
      "Especificidad=Proporción de personas sin el trastorno que dan negativo",
      "Passos et al. (2015)=Metaanálisis que halló marcadores inflamatorios más altos en el TEPT",
      "Dean et al. (2020)=Crearon un panel de 28 indicadores moleculares en excombatientes"
    ],
    g: [
      "La interleucina 6 y el interferón gamma son marcadores ___ que aparecen más altos, en promedio, en el TEPT.|inflamatorios|hormonales|epigenéticos",
      "De cada 100 personas sin el trastorno, cuántas dan negativo es la ___ de la prueba.|especificidad|sensibilidad|prevalencia",
      "Un AUC de 0,50 equivale a acertar por ___.|azar|consenso|exclusión",
      "Dean et al. (2020) probaron su panel en un grupo ___ del que usaron para crearlo.|distinto|derivado|mayor",
      "Que la inflamación y el TEPT se asocien no aclara el ___ en que aparecen.|orden|lugar|grado"
    ],
    tf: [
      "Un valor alto de citocinas indica que algo está activo, pero no qué lo ha activado.|V",
      "La asociación entre TEPT e inflamación demuestra que el trauma inflama el cuerpo.|F|La asociación no aclara el orden, y ambas cosas podrían depender del sueño, el tabaco o el sedentarismo.",
      "La sensibilidad indica cuántas personas sin el trastorno dan negativo.|F|Eso es la especificidad. La sensibilidad se calcula entre quienes sí tienen el trastorno.",
      "Los estudios que reunió Passos sobre inflamación y TEPT diferían mucho entre sí.|V"
    ],
    q: [
      "Una clínica ofrece a una refugiada de 30 años un «perfil inflamatorio del trauma». Ella consulta a su psicólogo. ¿Qué conviene preguntar primero a la clínica?|En quién se ha probado y qué decisión cambiaría|Cuántas moléculas mide y en qué laboratorio|Cuánto tarda el resultado y quién lo entrega|Importa en quién se probó, cuánto se equivoca y qué decisión cambiaría. Los marcadores inflamatorios son inespecíficos.",
      "¿Cuál es el límite principal del panel de Dean et al. (2020)?|Se validó en pocos hombres, todos excombatientes|Se validó en las mismas personas que sirvieron para crearlo|Se validó con un acierto igual al que daría el azar|Sí usó un grupo distinto y superó al azar. El problema es que eran 26 y 26 hombres, todos excombatientes.",
      "¿Qué significa que un panel tenga un AUC de 0,80?|Que suele puntuar más a un caso que a un no caso|Que detecta a ochenta de cada cien personas con TEPT|Que ochenta de cada cien positivos son correctos|El AUC es la probabilidad de puntuar más alto a alguien con el trastorno. No es la sensibilidad ni el valor predictivo.",
      "Una persona con TEPT tiene la interleucina 6 elevada. ¿Por qué no puede atribuirse sin más al trauma?|Porque sube también en la depresión o la obesidad|Porque en el TEPT lo habitual es que esté más baja|Porque solo se altera cuando hay una infección|Es un marcador inespecífico: sube en la depresión, la obesidad o una infección, entre otras situaciones."
    ],
    inc: [
      "Sobre los paneles de indicadores|Un buen AUC de laboratorio garantiza que servirán en la población|Probarlos en un grupo distinto del original es una buena práctica|Con muestras pequeñas, pocos casos cambian mucho el porcentaje|Falta saber cómo se comportan fuera del laboratorio, donde la mayoría de las personas no tiene TEPT."
    ],
    seq: [],
    cls: [
      "¿Qué mide cada dato?|Sensibilidad: se calcula entre personas con el trastorno; cuenta los positivos correctos|Especificidad: se calcula entre personas sin el trastorno; cuenta los negativos correctos|AUC: compara la puntuación de un caso y de un no caso; su valor de azar es 0,50"
    ] },
  { t: "Genes y epigenética",
    tip: "La influencia genética en el TEPT es real, moderada y repartida entre muchas regiones de efecto mínimo: no existe «el gen del TEPT». La heredabilidad habla de las diferencias de un grupo, no del riesgo de una persona. La epigenética regula qué genes se usan sin cambiar su secuencia. Sus hallazgos son correlaciones medidas en sangre y no demuestran que una marca pase a los hijos.",
    v: [
      "Heredabilidad=Parte de las diferencias de un grupo que se asocia a diferencias genéticas",
      "Epigenética=Regulación de qué genes se usan más o menos sin cambiar su secuencia",
      "Metilación=Unión de un pequeño grupo químico al ADN",
      "FKBP5=Gen que interviene en la sensibilidad al cortisol",
      "Gemelos idénticos=Parejas que comparten prácticamente todo su material genético",
      "Stein et al. (2002)=Estudio de gemelos de población no militar sobre síntomas de TEPT",
      "Nievergelt et al. (2024)=Análisis del genoma con 95 regiones asociadas al TEPT",
      "Klengel et al. (2013)=Hallaron menos metilación al coincidir una variante y un trauma infantil"
    ],
    g: [
      "Cada una de las regiones del genoma asociadas al TEPT tiene un efecto ___.|mínimo|moderado|decisivo",
      "Si los gemelos idénticos se parecen más que los no idénticos, se deduce que influyen los ___.|genes|hábitos|recuerdos",
      "Las marcas epigenéticas del TEPT suelen medirse en la ___, que no informa sin más de lo que pasa en el cerebro.|sangre|saliva|piel",
      "Según Klengel et al. (2013), la menor metilación exigía una variante genética y un trauma en la ___.|infancia|adolescencia|vejez",
      "En los análisis epigenéticos de todo el genoma, el gen ___ aparece asociado al TEPT en más de un estudio.|AHRR|FKBP5|CRH"
    ],
    tf: [
      "Los resultados genéticos obtenidos en personas de ascendencia europea podrían no valer igual para otras ascendencias.|V",
      "La heredabilidad de un trastorno es la probabilidad de que una persona lo herede.|F|Es la parte de las diferencias de un grupo asociada a diferencias genéticas, no un riesgo individual.",
      "En el estudio de Klengel sobre FKBP5, el trauma infantil bastaba por sí solo para reducir la metilación.|F|Hacían falta las dos condiciones: la variante genética y el trauma en la infancia.",
      "Las marcas epigenéticas pueden cambiar con la edad y con el ambiente.|V"
    ],
    q: [
      "Una mujer embarazada que creció con violencia en casa teme que su trauma «se grabara en el ADN» y dañe a su bebé. ¿Qué respuesta se ajusta a los datos?|«No cambió el texto de tus genes, y el apoyo de ahora os ayuda»|«Cambió el texto de tus genes, pero la terapia puede corregirlo»|«Dejó una marca que pasará al bebé, aunque será poco visible»|La epigenética no altera la secuencia, y que una marca se transmita a los hijos es una cuestión distinta y muy discutida.",
      "¿Qué muestran los estudios del genoma sobre el TEPT?|Muchas regiones, cada una con poco efecto|Un gen principal, con un efecto muy alto|Unas pocas regiones, con efecto decisivo|Nievergelt et al. (2024) hallaron 95 regiones de efecto mínimo. Desconfía de las opciones que hablan de un único gen.",
      "Un test comercial promete decir quién tendrá TEPT a partir de su ADN. ¿Qué se puede afirmar hoy?|Que no hay un test genético útil para eso|Que solo es útil en personas con trauma infantil|Que solo es útil si se analiza el gen FKBP5|No existe un test genético útil para saber quién desarrollará un TEPT.",
      "En la metáfora del libro de recetas, ¿a qué corresponde la epigenética?|A las notas que indican qué página se usa más|A las erratas que modifican el texto original|A las recetas que faltan en algunas copias|Los genes son el texto. Las marcas epigenéticas son notas adhesivas que regulan su uso sin cambiar una letra."
    ],
    inc: [
      "Sobre la epigenética y el TEPT|Una marca en la madre demuestra que pasará a sus hijos|Los hallazgos disponibles son, sobre todo, correlaciones|La metilación no modifica la secuencia del ADN|Una marca en una persona no demuestra que se transmita a sus hijos. Esa es otra pregunta, mucho más discutida."
    ],
    seq: [],
    cls: [
      "Genética o epigenética|Genética: comparación de gemelos; heredabilidad; 95 regiones del genoma|Epigenética: metilación del ADN; notas adhesivas del libro de recetas; menor metilación en FKBP5"
    ] },
  { t: "Corazón, sobresalto y sueño",
    tip: "En promedio, el TEPT se asocia a un pulso en reposo algo más alto, un sobresalto algo mayor, una conductancia de la piel que tarda más en habituarse, menos variabilidad cardiaca y un sueño más ligero. Son asociaciones pequeñas o medianas, influidas por la edad, la forma física, la respiración o los fármacos. No diagnostican a una persona, y vigilar la cifra de un reloj puede aumentar la inquietud.",
    v: [
      "Sobresalto=Respuesta a un ruido brusco que se mide por la fuerza del parpadeo",
      "Conductancia de la piel=Medida que refleja cambios mínimos de sudor",
      "Habituación=Responder cada vez menos a algo que se repite sin consecuencias",
      "Variabilidad cardiaca=Cambio natural del tiempo que pasa entre un latido y el siguiente",
      "Fase 1=Etapa de sueño más ligero, algo más frecuente en el TEPT",
      "Sueño lento=Etapa de descanso más profundo, algo reducida en el TEPT",
      "Sueño REM=Fase en la que se sueña con más viveza",
      "Prazosín=Fármaco que no superó al placebo en un ensayo con veteranos"
    ],
    g: [
      "En el TEPT, la conductancia de la piel ante sonidos repetidos tarda más en ___.|habituarse|activarse|registrarse",
      "En promedio, la variabilidad de la frecuencia cardiaca es ___ en las personas con TEPT.|menor|mayor|nula",
      "Kobayashi et al. (2007) encontraron en el TEPT menos sueño ___, el más profundo.|lento|ligero|REM",
      "Las correlaciones corporales que reunió Pole (2007) son ___ y no sirven para diagnosticar.|pequeñas o medianas|grandes o muy grandes|negativas o nulas",
      "Las pausas al respirar durante la noche pueden indicar una ___, que también explica el cansancio.|apnea|arritmia|alergia"
    ],
    tf: [
      "En el TEPT se han descrito más movimientos oculares durante el sueño REM.|V",
      "Una variabilidad cardiaca baja en el reloj indica que el trauma sigue activo.|F|Ese dato depende de la edad, la forma física, la respiración y los fármacos, y no mide el trauma.",
      "Una menor variabilidad cardiaca en el TEPT prueba la teoría polivagal.|F|No conviene leerla así: la teoría polivagal está muy discutida y este dato no la demuestra.",
      "El pulso en reposo es, en promedio, algo más alto en las personas con TEPT.|V"
    ],
    q: [
      "Un policía retirado de 60 años mira veinte veces al día el «nivel de estrés» de su reloj y cada aviso lo altera más. ¿Qué propuesta tiene más sentido?|Guardar el reloj un tiempo y anotar cómo duerme|Repetir la medida a diario hasta que la cifra baje|Usar la cifra del reloj para decidir el tratamiento|La cifra depende de muchos factores y vigilarla aumenta la inquietud. Un registro del descanso aporta información útil.",
      "¿Qué significa que el cuerpo tarde más en habituarse a un ruido repetido?|Que sigue respondiendo aunque no pase nada|Que deja de responder antes de lo habitual|Que responde solo la primera vez que suena|Habituarse es responder cada vez menos. En el TEPT el cuerpo tarda más en concluir que aquel ruido no importa.",
      "Una mujer con TEPT dice: «Duermo, pero no descanso». ¿Qué hallazgo medio de los registros de sueño encaja con su queja?|Más sueño ligero y menos profundo|Más sueño profundo y menos ligero|Menos sueño ligero y menos REM|Kobayashi et al. (2007) hallaron más fase 1 y menos sueño lento. Es una media de grupo, no un diagnóstico.",
      "¿Qué lección deja el ensayo de Raskind et al. (2018) con prazosín en veteranos?|Que una expectativa inicial debe pasar por la réplica|Que los fármacos no influyen en el sueño de los veteranos|Que las pesadillas desaparecen sin ningún tratamiento|El fármaco había despertado esperanzas y no superó al placebo. La elección de un medicamento corresponde al médico."
    ],
    inc: [
      "Sobre las señales corporales en el TEPT|El sobresalto aumentado permite diagnosticar a una persona|La respiración y los fármacos modifican la variabilidad cardiaca|Una apnea del sueño puede explicar parte del cansancio|La asociación con el sobresalto es pequeña y de grupo. Ninguna señal corporal aislada diagnostica el TEPT."
    ],
    seq: [],
    cls: [
      "Dirección media del hallazgo en el TEPT|Algo más alto: pulso en reposo; sobresalto; fase 1 del sueño|Algo más bajo: variabilidad cardiaca; sueño lento"
    ] }
] },
{ n: 6, t: "De la media del grupo a la persona", cap: 2, pir: "baja", mods: [
  { t: "Un buen hallazgo no es una prueba",
    tip: "Que dos grupos se diferencien no permite saber a cuál pertenece una persona. Los algoritmos de Zhu et al. (2023) acertaban apenas más que el azar al comparar TEPT y controles. Incluso una prueba aceptable da muchos falsos positivos cuando el trastorno es poco frecuente, porque el valor predictivo positivo depende también de la prevalencia.",
    v: [
      "Aprendizaje automático=Programas que buscan patrones en datos para clasificar casos nuevos",
      "AUC=Probabilidad de puntuar más alto a un caso que a un no caso",
      "Valor predictivo positivo=Proporción de positivos que corresponde a personas con el trastorno",
      "Falso positivo=Resultado que señala a una persona que no tiene el trastorno",
      "Falso negativo=Resultado que pasa por alto a una persona que sí tiene el trastorno",
      "Prevalencia=Frecuencia de un trastorno en la población a la que se hace la prueba",
      "Zhu et al. (2023)=Clasificaron imágenes cerebrales de ENIGMA-PGC con algoritmos",
      "Cribado=Aplicar una prueba a muchas personas para detectar posibles casos"
    ],
    g: [
      "Con la misma prueba, el valor predictivo positivo baja cuando el trastorno es ___ frecuente.|menos|más|igual de",
      "En Zhu et al. (2023), el acierto subió al comparar el TEPT con personas sin ___ previo.|trauma|tratamiento|diagnóstico",
      "El AUC del azar, expresado en porcentaje, es del ___.|50 %|0 %|100 %",
      "Una alarma de coche que suena también con el viento ilustra los ___.|falsos positivos|falsos negativos|factores de confusión",
      "Saber si dos grupos se diferencian y saber a cuál pertenece una persona son preguntas ___.|distintas|opuestas|equivalentes"
    ],
    tf: [
      "Parte de lo que detecta un algoritmo de imagen podría deberse a la exposición al trauma y no al trastorno.|V",
      "Una sensibilidad alta garantiza que un resultado positivo sea correcto.|F|El valor predictivo depende también de la especificidad y de la prevalencia del trastorno.",
      "Un AUC del 60 % significa que la prueba detecta a 60 de cada 100 pacientes.|F|El AUC compara puntuaciones de casos y no casos. La proporción de pacientes detectados es la sensibilidad.",
      "Un cribado con una prueba aceptable puede dejar sin detectar a algunas personas con TEPT.|V"
    ],
    q: [
      "Tras un incendio en una fábrica, la dirección quiere hacer un «test biológico de estrés» a toda la plantilla. ¿Qué alternativa propone con mejor criterio la psicóloga?|Informar a todos y ofrecer consulta voluntaria|Hacer el test solo a quienes estaban más cerca|Hacer el test dos veces y apartar a los positivos|El test señalaría a muchas personas sanas y dejaría casos sin detectar. Informar, ofrecer consulta y volver a preguntar ayuda más.",
      "En una población general, una prueba da más falsos positivos que aciertos. ¿Cuál es la razón principal?|Que hay muchas más personas sin el trastorno|Que la sensibilidad es siempre demasiado baja|Que la prueba se ha aplicado una única vez|Aunque el error por persona sea moderado, se aplica a un grupo sin trastorno mucho más numeroso.",
      "Los algoritmos de Zhu et al. (2023) con imágenes de estructura lograron un AUC del 60 %. ¿Qué lectura es correcta?|Aciertan apenas algo más que el azar|Sirven para diagnosticar con cautela|Son útiles como prueba de cribado|El azar es el 50 %. Un resultado así no permite decidir sobre una persona.",
      "Una misma prueba se usa en una unidad de trauma y en la población general. ¿Qué cambiará con seguridad si la prevalencia es distinta?|El valor predictivo positivo|La definición de sensibilidad|El número de indicadores|El valor predictivo positivo depende de la prevalencia: es menor donde el trastorno es poco frecuente."
    ],
    inc: [
      "Sobre los hallazgos de grupo|Una diferencia media clara permite clasificar a cada persona|El grupo de comparación puede cambiar el acierto de un algoritmo|Un estudio bien hecho puede no servir como prueba diagnóstica|Una diferencia media entre grupos no dice a cuál pertenece una persona concreta."
    ],
    seq: [],
    cls: [
      "Resultado de una prueba de TEPT|Falso positivo: persona sin TEPT señalada por la prueba; la alarma suena con el viento|Falso negativo: persona con TEPT que se va a casa creyendo que está bien; caso que se le escapa a la prueba"
    ] },
  { t: "Trastornos que se parecen",
    tip: "Muchos síntomas y hallazgos cerebrales del TEPT aparecen también en la depresión, el TLP, el traumatismo craneal leve, el consumo, el dolor crónico o la apnea. Por eso no conviene atribuir al trauma todo lo que le ocurre a quien ha vivido uno. Teicher y Samson advirtieron de que el maltrato infantil puede actuar como factor de confusión en los estudios de otros diagnósticos.",
    v: [
      "Factor de confusión=Variable no tenida en cuenta que explica parte de un resultado",
      "Ecofenotipo=Variante de un diagnóstico asociada al maltrato, con un perfil biológico distinto",
      "Persona resiliente=Quien se encuentra bien pese a la adversidad que vivió",
      "Teicher y Samson=Señalaron el maltrato infantil como variable olvidada en muchos estudios",
      "Traumatismo craneal leve=Golpe que puede dar dolor de cabeza, olvidos e irritabilidad",
      "Bryant (2011)=Trató la coincidencia de un golpe en la cabeza y TEPT por el mismo accidente",
      "Clausen et al. (2022)=Hallaron edades cerebrales que cambiaban según el sexo y la edad",
      "Apnea del sueño=Trastorno médico que altera el descanso y la atención"
    ],
    g: [
      "Al tener en cuenta la ___, casi todas las diferencias de la corteza en el TEPT dejaban de verse.|depresión|inteligencia|lateralidad",
      "Dos personas con el mismo diagnóstico, una con maltrato y otra sin él, podrían tener perfiles biológicos ___.|distintos|idénticos|opuestos",
      "Los cambios cerebrales asociados al maltrato se ven también en personas ___.|resilientes|no expuestas|sin historia previa",
      "El maltrato en la infancia era ___ frecuente en los grupos con depresión que en los controles sanos.|más|menos|igual de",
      "Decir «es por el trauma» demasiado pronto puede cerrar una exploración ___ necesaria.|médica|genética|pericial"
    ],
    tf: [
      "Una persona puede tener a la vez un traumatismo craneal leve y un TEPT por el mismo accidente.|V",
      "Hallar una diferencia cerebral asociada al maltrato equivale a hallar una enfermedad.|F|Esas diferencias se ven también en personas resilientes, que se encuentran bien.",
      "Está demostrado que el TEPT envejece el cerebro de todas las personas que lo padecen.|F|Clausen et al. (2022) hallaron resultados que cambiaban según el sexo y la edad.",
      "Parte de lo que se atribuía a la depresión en los estudios de imagen podría corresponder al maltrato infantil.|V"
    ],
    q: [
      "Un repartidor de 34 años sufrió un choque. Dos meses después tiene olvidos, dolor de cabeza, irritabilidad y miedo a conducir. ¿Qué hace mejor el psicólogo?|Valorar el TEPT y pedir que se estudie el golpe|Atribuir los síntomas al susto y esperar unos meses|Descartar el TEPT porque hubo un golpe en la cabeza|Pueden coexistir. Explorar varias causas es una forma de tomarse en serio a la persona.",
      "Un estudio compara depresión y controles sanos sin preguntar por el maltrato. ¿Qué problema señalarían Teicher y Samson?|Un posible factor de confusión|Una sensibilidad demasiado baja|Un exceso de falsos positivos|El maltrato es más frecuente en el grupo con depresión, así que su efecto puede atribuirse al diagnóstico.",
      "¿Qué propone la idea de ecofenotipo?|Que el maltrato puede marcar variantes de un diagnóstico|Que cada diagnóstico tiene una imagen cerebral propia|Que las personas resilientes carecen de cambios cerebrales|Dos personas con el mismo diagnóstico podrían tener perfiles biológicos distintos según su historia de maltrato.",
      "¿Por qué muchos hallazgos cerebrales del TEPT no ayudan al diagnóstico diferencial?|Porque aparecen también en otros trastornos|Porque solo se ven en animales de laboratorio|Porque desaparecen durante el primer mes|Muchos no son exclusivos de ningún diagnóstico. El diagnóstico del TEPT es clínico."
    ],
    inc: [
      "Sobre los problemas que se parecen al TEPT|Si hubo un trauma, los síntomas posteriores se deben a él|El dolor crónico puede alterar el descanso y la atención|La depresión comparte hallazgos cerebrales con el TEPT|No conviene atribuir al trauma todo lo que le ocurre a quien ha vivido uno. Puede haber más de una causa."
    ],
    seq: [], cls: [] },
  { t: "Subtipos y predicciones",
    tip: "Separar subtipos biológicos del TEPT es una idea atractiva y todavía un proyecto: los cuatro grupos de Stevens et al. (2021) no se replicaron del todo. Hay intentos de predecir quién empeorará o a quién ayudará la terapia, pero ninguna prueba decide hoy por una persona. Revisar los síntomas cada pocas sesiones ya es una forma de ajustar el tratamiento.",
    v: [
      "Biotipo=Subgrupo definido por medidas biológicas y no por los síntomas",
      "Stevens et al. (2021)=Describieron cuatro grupos según la respuesta cerebral tras un trauma",
      "Ben-Zion et al. (2023)=Réplica con grupos no idénticos y sin relación con los síntomas",
      "Schultebraucks et al. (2020)=Algoritmo de riesgo tras urgencias que no usa neuroimagen",
      "Fonzo et al. (2017)=Relacionaron la activación prefrontal con más beneficio de la exposición",
      "Bryant et al. (2008)=Vincularon más activación de la amígdala con peor respuesta a la terapia",
      "Neurofeedback=Aprender a modificar una señal del propio cerebro que se ve en pantalla",
      "Remisión=Dejar de cumplir los criterios del trastorno"
    ],
    g: [
      "El algoritmo de Schultebraucks trabaja con datos rutinarios del hospital y ___ de los primeros momentos.|síntomas|escáneres|genomas",
      "Stevens et al. (2021) agruparon según la respuesta a la amenaza, la recompensa y la ___.|inhibición|memoria|habituación",
      "Los datos de Nicholson et al. (2020) sobre neurofeedback son ___ y proceden de un ensayo pequeño.|preliminares|concluyentes|retrospectivos",
      "El estudio de Bryant et al. (2008) sobre la amígdala y la respuesta a la terapia tiene como límite su ___.|muestra pequeña|falta de imagen|enfoque animal",
      "Maron-Katz et al. (2020) hallaron dos subtipos con medidas tomadas en ___.|reposo|movimiento|sueño"
    ],
    tf: [
      "Según una revisión reciente, pocos de los subtipos cerebrales propuestos para el TEPT están validados.|V",
      "Que Ben-Zion no replicara del todo los biotipos demuestra que el primer estudio fue un fraude.|F|Una réplica fallida no implica fraude: así se averigua qué hallazgos resisten.",
      "El neurofeedback tiene hoy el mismo respaldo que las terapias de primera elección.|F|Sus datos son preliminares y no lo sitúan al nivel de las terapias de primera elección.",
      "Preguntar y registrar bien los síntomas puede ser más práctico que escanear para estimar el riesgo.|V"
    ],
    q: [
      "Una estudiante de 20 años que sobrevivió a un alud quiere «el análisis que dice qué tipo de trauma tengo» antes de empezar terapia. ¿Qué responde mejor el terapeuta?|«Se investiga, pero hoy ninguna prueba elige por nosotros»|«Conviene hacerlo antes, porque decide qué terapia usar»|«No vale la pena, porque todos los traumas son iguales»|Los biotipos siguen siendo un proyecto. Se explican las opciones con respaldo y se revisan los síntomas cada pocas sesiones.",
      "¿En qué se diferencia un biotipo de un subtipo clínico habitual?|En que se define por medidas biológicas|En que se define por síntomas más graves|En que se define por el suceso vivido|El biotipo agrupa por medidas biológicas, como la respuesta cerebral, y no por síntomas.",
      "¿Qué obtuvieron Ben-Zion et al. (2023) al intentar repetir los grupos de Stevens et al. (2021)?|Grupos no idénticos y sin valor predictivo|Los mismos grupos, con igual valor predictivo|Los mismos grupos, pero en menor proporción|Los grupos no eran idénticos ni se relacionaban con los síntomas posteriores.",
      "Un paciente lee que la imagen cerebral predice la respuesta a la terapia y teme no mejorar. ¿Qué es correcto decirle?|Que ningún resultado permite anunciar eso en una persona|Que un escáner previo aclararía si la exposición le conviene|Que con una amígdala muy activa la terapia no funciona|Los estudios son pequeños o no sirven para decidir en una persona. Afirmarlo podría apartarlo de un tratamiento eficaz."
    ],
    inc: [
      "Sobre predicciones y subtipos|La imagen cerebral ya decide qué terapia conviene a cada persona|Los biotipos del TEPT siguen siendo un asunto en debate|Revisar los síntomas con regularidad ajusta el tratamiento|Ninguna prueba de imagen sirve todavía para elegir el tratamiento de una persona."
    ],
    seq: [],
    cls: [
      "¿Qué buscaba cada estudio?|Definir subtipos: Stevens et al. (2021); Ben-Zion et al. (2023); Maron-Katz et al. (2020)|Predecir la respuesta a la terapia: Bryant et al. (2008); Fonzo et al. (2017)|Estimar el riesgo tras urgencias: Schultebraucks et al. (2020)"
    ] },
  { t: "Explicar el cerebro sin hacer daño",
    tip: "Una buena explicación neurocientífica normaliza, alivia la culpa y da sentido al tratamiento. Si es solo biológica, puede aumentar el pesimismo, y además convence incluso cuando no aporta nada. Conviene partir de lo que la persona cuenta, hablar de aprendizaje y comprobar qué ha entendido. Ante un juzgado, una imagen cerebral no prueba que hubo un trauma ni demuestra lo contrario.",
    v: [
      "Normalizar=Mostrar que una reacción es comprensible después de lo vivido",
      "Pesimismo biológico=Creer que algo no cambiará porque está en el cerebro",
      "Weisberg et al. (2008)=Mostraron que la neurociencia irrelevante hace más creíble lo mal explicado",
      "Electroencefalograma=Registro de la actividad eléctrica del cerebro",
      "Comprobar la comprensión=Preguntar cómo se lo explicaría la persona a alguien de su familia",
      "Lenguaje de aprendizaje=Decir que la alarma aprendió a proteger y puede aprender otra cosa",
      "Perito=Quien evalúa para el juzgado y expone los límites de sus conclusiones",
      "Correlato cerebral=Actividad del cerebro que acompaña a cualquier experiencia, también a la alegría"
    ],
    g: [
      "Las explicaciones solo biológicas pueden reducir la culpa y, a la vez, aumentar el ___.|pesimismo|interés|apego",
      "Weisberg et al. (2008) vieron que los datos de neurociencia irrelevantes convencían más a los ___.|no expertos|neurocientíficos|pacientes graves",
      "El diagnóstico del TEPT es ___, aunque exista un informe con imágenes.|clínico|radiológico|genético",
      "Conviene partir de lo que la persona ___, no de una región cerebral que nadie le ha medido.|cuenta|oculta|imagina",
      "Que una resonancia salga ___ no demuestra que la persona mienta.|normal|alterada|borrosa"
    ],
    tf: [
      "Que un problema tenga un correlato cerebral no lo hace más real ni más difícil de cambiar.|V",
      "Una imagen cerebral puede probar ante un juzgado quién causó un trauma.|F|Las diferencias son de grupo, pequeñas y pueden deberse a otras causas o ser previas.",
      "Puede estar justificado que un médico pida una resonancia por un motivo neurológico.|V",
      "Añadir datos sobre el cerebro mejora siempre la calidad de una explicación.|F|Datos irrelevantes hacen más convincente una mala explicación, pero no la mejoran."
    ],
    q: [
      "Una mujer de 45 años llega abatida con un informe de colores: «Cerebro traumatizado». Cree que será así para siempre. ¿Qué intervención es más adecuada?|Explicar que el informe no puede saber eso y volver a lo que vive|Explicar que el informe acierta, pero que la terapia lo corregirá|Explicar que fue un error pagarlo y pedir una segunda prueba|No hay pruebas que respalden esos informes. Se valida su malestar sin burlas y se trabaja con lo que cuenta.",
      "¿Cuál de estas frases es más fiel a los datos y abre la puerta al cambio?|«Tu cerebro aprendió a protegerte»|«La amígdala te secuestra»|«Tienes el hipocampo encogido»|Hablar de aprendizaje permite pensar en cambiar. Las otras inventan un culpable o aplican una media de grupo a una persona.",
      "Un abogado quiere aportar una resonancia normal para demostrar que la denunciante miente. ¿Qué debería aclarar el perito?|Que una imagen normal no prueba que no hubo trauma|Que una imagen normal hace poco probable el trauma|Que haría falta repetirla para descartar el trauma|La imagen no prueba que hubo un trauma ni lo contrario. El perito se apoya en entrevista, pruebas validadas y documentación.",
      "Un centro vende un electroencefalograma para «ver el trauma». ¿Qué conviene preguntar antes de pagar?|Qué decisión dependerá del resultado|Cuántos electrodos usa el aparato|Cuántas personas se lo hacen al año|También conviene pedir los estudios que lo apoyan. Hoy no hay pruebas que respalden ese uso."
    ],
    inc: [
      "Sobre cómo explicar el cerebro en consulta|Dar una causa cerebral hace más verdadero el sufrimiento|Una buena explicación puede rebajar la culpa|Conviene comprobar qué ha entendido la persona|El sufrimiento es real porque la persona lo vive, no porque una máquina lo confirme."
    ],
    seq: [],
    cls: [
      "Palabras que abren y palabras que cierran|Mejor decir: «Tu cerebro aprendió a protegerte»; «La alarma salta antes de que puedas pensar»; «Lo que me cuentas es lo que importa»|Mejor evitar: «Tienes el hipocampo encogido»; «La amígdala te secuestra»; «Un escáner lo demostraría»"
    ] }
] },
{ n: 7, t: "Crecer cuando el peligro está en casa", cap: 3, pir: "media", mods: [
  { t: "Qué hace relacional a un trauma",
    tip: "El trauma relacional es un daño repetido o prolongado dentro de una relación de la que se depende. Incluye lo que pasa y también lo que falta. Se distingue de un suceso aislado porque se repite, hay dependencia y ocurre mientras se crece. Es un concepto que describe una historia, no un diagnóstico: ni «trauma relacional» ni «trauma del desarrollo» figuran en el DSM-5 o la CIE-11.",
    v: [
      "Trauma relacional=Daño repetido o prolongado dentro de una relación de la que se depende",
      "Trauma por traición=Daño causado por alguien de quien se depende, según Freyd",
      "Jennifer Freyd=Autora que explicó por qué un niño puede callar para conservar el vínculo",
      "Negligencia=Falta de los cuidados, el consuelo o la atención que un niño necesita",
      "Trauma del desarrollo=Diagnóstico propuesto por el grupo de van der Kolk y no aceptado",
      "TEPT complejo=Diagnóstico de la CIE-11 para un cuadro reconocible tras un trauma prolongado",
      "Dependencia=Rasgo por el que un niño no puede marcharse ni elegir otra familia",
      "Repetición=Rasgo por el que no hay recuperación antes del siguiente susto"
    ],
    g: [
      "El diagnóstico de «trauma del desarrollo» se propuso para el ___, que no lo aceptó.|DSM-5|CIE-11|DSM-IV",
      "El trauma relacional abarca lo que pasa y también lo que ___.|falta|sobra|termina",
      "El término «trauma por traición» lo propuso Jennifer ___.|Freyd|Tronick|McLaughlin",
      "Una nevera vacía por falta de dinero pide ___, no un reproche.|recursos|vigilancia|terapia",
      "«Trauma relacional» describe una ___, no dice si la persona tiene hoy un trastorno.|historia|enfermedad|personalidad"
    ],
    tf: [
      "En una misma casa puede haber un adulto que daña y otro que protege o que también tiene miedo.|V",
      "El trauma relacional es un trastorno de la infancia incluido en el DSM-5.|F|Es un concepto que describe una historia. No figura como trastorno en los manuales.",
      "La exposición de un niño a la violencia entre adultos forma parte del trauma relacional.|V",
      "Si un niño defiende a quien le hace daño, el daño no debió de ser importante.|F|Romper el vínculo también es peligroso para él. Callar o restar importancia puede ser su forma de conservarlo."
    ],
    q: [
      "Una niña de nueve años se sobresalta en clase y pregunta a su profesor si su padrastro vendrá enfadado a recogerla. ¿Qué actuación es más adecuada?|Anotar sus palabras y avisar a orientación|Interrogarla a solas hasta aclarar lo ocurrido|Esperar a que lo repita para dar el aviso|No se interroga. Se responde con calma, se anotan sus palabras tal como las dijo y se activa el protocolo del centro.",
      "¿Qué rasgo distingue el trauma relacional de un accidente aislado?|Que ocurre en un vínculo del que se depende|Que provoca siempre un trastorno posterior|Que deja lesiones físicas que se pueden ver|Se repite, hay dependencia y ocurre mientras se crece. No implica por sí mismo un trastorno.",
      "Un chico resta importancia al maltrato de su padre y pide volver a casa. ¿Cómo lo explicaría el concepto de Freyd?|Protege un vínculo que aún necesita|Demuestra que el maltrato no existió|Muestra que ya ha superado el maltrato|En el trauma por traición, romper con quien cuida también es peligroso. Callar puede servir para conservar el vínculo.",
      "Un trauma prolongado ha dejado un cuadro reconocible en una adulta. ¿Qué diagnóstico puede valorarse con un manual?|TEPT complejo, en la CIE-11|Trauma relacional, en la CIE-11|Trauma del desarrollo, en el DSM-5|El TEPT complejo figura en la CIE-11. Las otras dos expresiones describen una historia y no son diagnósticos."
    ],
    inc: [
      "Sobre el trauma relacional|Una familia con problemas graves cuida mal por definición|La negligencia se confunde a veces con la pobreza|Coincide con los años en que se aprende a calmarse|Muchas familias con problemas graves cuidan bien. La palabra «relacional» no señala a la familia en bloque."
    ],
    seq: [],
    cls: [
      "¿Concepto o diagnóstico?|Concepto que describe una historia: trauma relacional; trauma por traición; trauma del desarrollo|Diagnóstico de un manual: TEPT; TEPT complejo"
    ] },
  { t: "El bebé se calma con otro",
    tip: "La capacidad de calmarse nace de la corregulación, es decir, de regularse con ayuda de otra persona. El rostro inmóvil muestra que el bebé nota la desconexión y se recupera en parte con el reencuentro. Los desajustes son normales: lo que importa es la reparación, no una sintonía perfecta. El apego desorganizado no equivale a maltrato ni a un trastorno.",
    v: [
      "Corregulación=Regular las emociones y el cuerpo con ayuda de otra persona",
      "Rostro inmóvil=Situación en la que el adulto deja de responder unos minutos y luego vuelve",
      "Reparación=Volver a encontrarse después de un desajuste",
      "Amortiguación social=Menor respuesta de estrés cuando está presente alguien de confianza",
      "Sincronía=Ajuste mutuo de gestos, miradas y ritmos corporales",
      "Oxitocina=Hormona que participa en los vínculos, una pieza entre muchas",
      "Apego desorganizado=Conductas contradictorias cuando quien calma también asusta",
      "Edward Tronick=Autor que presentó el paradigma del rostro inmóvil en 1978"
    ],
    g: [
      "En el rostro inmóvil, el bebé suele protestar, buscar a la madre con gestos y ___.|retraerse|calmarse|dormirse",
      "En Hostinar et al. (2015), el apoyo de un progenitor anuló la respuesta de cortisol en los ___.|niños|adolescentes|progenitores",
      "Feldman ha estudiado la ___ entre el adulto y el bebé y su relación con la oxitocina.|sincronía|privación|traición",
      "El apego desorganizado no puede deducirse de una conducta ___ en la sala de espera.|suelta|repetida|verbal",
      "La presencia de un cuidador de confianza ___ la respuesta de cortisol del niño.|reduce|prolonga|invierte"
    ],
    tf: [
      "Los desajustes entre el adulto y el bebé son constantes en cualquier crianza sana.|V",
      "El apego desorganizado es sinónimo de maltrato.|F|No equivale a maltrato ni a un trastorno, y debe leerse con cuidado.",
      "En el rostro inmóvil, todos los bebés muestran el mismo patrón de llanto y de mirada.|F|Mesman et al. (2013) vieron que solo una minoría sigue el patrón esperado completo.",
      "El estudio de Hostinar sugiere que la forma de recibir apoyo cambia con la edad.|V"
    ],
    q: [
      "Un padre de 31 años confiesa que a veces deja a su bebé en la cuna y sale unos minutos para calmarse, y teme hacerle daño. ¿Qué respuesta es más ajustada?|Decirle que es buena decisión y preguntar cómo está|Decirle que debe cogerlo siempre en cuanto llore|Decirle que esas pausas causan apego desorganizado|Dejarlo en un lugar seguro, calmarse y volver es una buena decisión. Ayudar al adulto también ayuda al bebé.",
      "¿Qué enseña el rostro inmóvil para la crianza cotidiana?|Que importa reencontrarse tras el desajuste|Que mirar el móvil un rato daña al bebé|Que hace falta una sintonía casi perfecta|El experimento no dice que un desajuste breve dañe. La reparación cuenta más que la sintonía perfecta.",
      "¿Cuál es el problema sin salida que describe el apego desorganizado?|Que la figura que protege es la que da miedo|Que la figura que protege se ausenta cada día|Que la figura que protege atiende a otro hijo|El miedo empuja al niño a buscar a su figura de protección, que es a la vez la fuente del miedo.",
      "En Hostinar et al. (2015), el apoyo del progenitor no anuló la respuesta de cortisol en los adolescentes. ¿Qué no puede concluirse?|Que ya no necesitan a sus padres|Que los grupos eran pequeños|Que el apoyo varía con la edad|El estudio sugiere que la forma de recibir apoyo cambia, no que los adolescentes dejen de necesitar a sus padres."
    ],
    inc: [
      "Sobre la calma y el vínculo|La oxitocina explica por sí sola el vínculo entre padres e hijos|La capacidad de calmarse nace de la corregulación repetida|En el rostro inmóvil, el reencuentro trae una recuperación parcial|La oxitocina es una pieza entre muchas. Llamarla «hormona del amor» simplifica demasiado."
    ],
    seq: [
      "Paradigma del rostro inmóvil|La madre juega con el bebé>La madre deja la cara inexpresiva>El bebé protesta y la busca con gestos>La madre vuelve a jugar>El bebé se recupera en parte"
    ],
    cls: [] },
  { t: "Amenaza y privación",
    tip: "La amenaza es la presencia de daño y la privación, la ausencia de lo que el desarrollo espera. La primera se asocia más a diferencias en la amígdala, el hipocampo y la corteza prefrontal medial. La segunda, a las regiones frontoparietales. A menudo coinciden en la misma vida. La vulnerabilidad latente describe cambios útiles en un entorno peligroso que pueden costar en uno seguro.",
    v: [
      "Amenaza=Presencia de daño o de peligro, como la violencia en casa",
      "Privación=Ausencia de conversación, juego, estímulos o atención de un adulto",
      "Vulnerabilidad latente=Cambios útiles en un entorno peligroso que pueden costar en uno seguro",
      "Hipótesis de la aceleración=Idea de que conviene madurar antes si nadie regula por ti",
      "Regiones frontoparietales=Zonas que participan en la atención, el lenguaje y la planificación",
      "Ínsula=Región que ayuda a sentir el propio cuerpo",
      "McLaughlin y Sheridan=Autoras que, con Lambert, separaron dos dimensiones de la adversidad",
      "Tottenham et al. (2010)=Hallaron una amígdala mayor en niños que vivieron en instituciones"
    ],
    g: [
      "En la revisión de McLaughlin et al. (2019), la privación se relacionaba más con las regiones ___.|frontoparietales|mediales|subcorticales",
      "En la mayoría de los estudios, la amenaza se asociaba a un volumen ___ de la amígdala y del hipocampo.|menor|mayor|variable",
      "Hein y Monk (2017) hallaron más activación de la ___ ante caras emocionales tras el maltrato.|amígdala|ínsula|hipófisis",
      "El concepto de vulnerabilidad latente lo usan McCrory y ___.|Viding|Callaghan|Feldman",
      "La hipótesis de la aceleración recibe de las revisiones un apoyo solo ___.|parcial|inicial|teórico"
    ],
    tf: [
      "Los niños con violencia familiar que estudió McCrory en 2011 mostraban una amígdala más reactiva sin tener ningún trastorno.|V",
      "Más activación de la amígdala en el escáner significa que el niño siente más miedo.|F|Es una respuesta medida en un escáner. No equivale al miedo sentido.",
      "Los estudios coinciden en que la adversidad temprana reduce la amígdala.|F|No coinciden: Tottenham et al. (2010) la hallaron mayor, y otros estudios la hallan menor.",
      "El modelo de amenaza y privación tiene el límite de que ambas coinciden a menudo en la misma vida.|V"
    ],
    q: [
      "Un niño de seis años pasó sus primeros años con muy poca conversación y juego. Está tranquilo, pero le cuesta seguir instrucciones. ¿Qué apoyo encaja mejor de entrada?|Trabajar el lenguaje y la atención|Trabajar el miedo a los ruidos fuertes|Trabajar los recuerdos de lo ocurrido|Su historia apunta a la privación, que suele costar en lenguaje, atención y planificación. Necesita además un adulto estable.",
      "Una chica de trece años que creció entre gritos ve burla donde hay un gesto de cansancio. ¿Qué idea lo explica mejor?|La vulnerabilidad latente|La amortiguación social|La corregulación temprana|Detectar deprisa un ceño fruncido era útil en casa y cuesta en un entorno seguro. No demuestra un daño ni un trastorno.",
      "¿Qué observaron Gee et al. (2013) en niños privados pronto de cuidados maternos?|Una conexión amígdala-prefrontal de aspecto más maduro|Una conexión amígdala-prefrontal de aspecto más inmaduro|Una ausencia de conexión entre amígdala y prefrontal|De ahí surgió la hipótesis de la aceleración, que las revisiones posteriores apoyan solo en parte.",
      "¿Cuál de estas situaciones es un ejemplo de privación?|Crecer casi sin que nadie le hable|Crecer entre peleas violentas|Crecer con castigos físicos|La privación es la ausencia de lo esperable, como conversación o juego. Las otras dos situaciones son amenaza."
    ],
    inc: [
      "Sobre amenaza y privación|Cada una deja un perfil cerebral propio y bien separado|La amenaza se asocia a más respuesta de la amígdala|La edad y el momento de la medida pueden influir en los datos|Está en debate hasta qué punto dejan perfiles separados, porque suelen ir juntas."
    ],
    seq: [],
    cls: [
      "Dos dimensiones de la adversidad|Amenaza: violencia en casa; aprende a detectar el peligro; más diferencias en la amígdala; suele costar el miedo|Privación: falta de palabras y juego; aprende a arreglarse con poco; más diferencias frontoparietales; suele costar el lenguaje"
    ] },
  { t: "Lo que enseñó Bucarest",
    tip: "El Proyecto de Bucarest asignó al azar a niños institucionalizados a una familia de acogida o a la atención habitual, y eso permite hablar de causas. La acogida mejoró el desarrollo cognitivo, más si era temprana y estable. El estudio de los adoptados en el Reino Unido no tuvo sorteo. Un periodo sensible no es una ventana que se cierra: la plasticidad sigue toda la vida.",
    v: [
      "Proyecto de Bucarest=Ensayo que sorteó acogida familiar o atención habitual en Rumanía",
      "Asignación al azar=Sorteo que hace comparables los grupos y permite hablar de causas",
      "Periodo sensible=Etapa en la que ciertas experiencias influyen más, sin cerrarse después",
      "Plasticidad=Capacidad del cerebro para cambiar con la experiencia durante toda la vida",
      "Sustancia blanca=Fibras que conectan unas zonas del cerebro con otras",
      "Nelson et al. (2007)=Hallaron mejor desarrollo cognitivo en acogida, sobre todo si era temprana",
      "Humphreys et al. (2022)=Vieron que la ventaja seguía en la juventud, mayor con acogida estable",
      "Mackes et al. (2020)=Compararon adoptados rumanos y británicos en el Reino Unido, sin sorteo"
    ],
    g: [
      "En Bucarest no se sorteó un daño, sino una ___.|mejora|privación|terapia",
      "Según Sheridan et al. (2012), la sustancia ___ de los niños acogidos no se diferenciaba de la de quienes nunca estuvieron en una institución.|blanca|gris|reticular",
      "La ventaja cognitiva hasta la juventud fue mayor cuando la acogida había sido ___.|estable|breve|tardía",
      "En los adoptados en el Reino Unido, la diferencia de volumen cerebral crecía con el tiempo de ___.|privación|adopción|seguimiento",
      "Los datos de Mackes et al. (2020) no se pueden trasladar a un niño que fue pronto a la ___.|guardería|institución|acogida"
    ],
    tf: [
      "En el Proyecto de Bucarest, los niños podían dejar la institución en cualquier momento si aparecía una familia.|V",
      "El estudio de los rumanos adoptados en el Reino Unido repartió a los niños al azar.|F|No hubo sorteo. El que asignó al azar fue el Proyecto de Bucarest.",
      "Los tres primeros años deciden por completo el desarrollo posterior.|F|Importan, pero la estabilidad posterior siguió contando y la plasticidad continúa toda la vida.",
      "Un buen cuidado posterior mejora parte de las diferencias asociadas a la privación grave.|V"
    ],
    q: [
      "Una pareja va a acoger a un niño de siete años que vivió cinco en un centro y pregunta si «ya es tarde». ¿Qué respuesta se ajusta a los datos?|Que el cuidado estable ayuda, sin prometer una igualación total|Que el cuidado estable igualará pronto al niño con sus compañeros|Que el cuidado estable apenas influye después de los tres años|La acogida estable es lo que mejor respaldan los estudios. Mejora parte de las diferencias, ni todo ni nada.",
      "¿Por qué Bucarest permite hablar de causas mejor que otros estudios?|Porque sorteó quién iba a acogida|Porque midió a los niños en la juventud|Porque incluyó a niños muy pequeños|El sorteo hace comparables los grupos y permite atribuir las diferencias al cuidado recibido.",
      "¿Qué sugiere que los niños acogidos más pequeños progresaran más?|Un posible periodo sensible|Un límite cerrado a los tres años|Un efecto de la genética familiar|En un periodo sensible ciertas experiencias influyen más, pero no es una ventana que se clausure.",
      "¿Qué límite tiene el estudio de Mackes et al. (2020)?|Un grupo pequeño, sin sorteo y con privación extrema|Un grupo pequeño, con sorteo y con privación leve|Un grupo muy grande, sin sorteo y con privación leve|No puede trasladarse a situaciones cotidianas, como haber ido pronto a la guardería o tener a la madre enferma."
    ],
    inc: [
      "Sobre el Proyecto de Bucarest|La acogida borró las diferencias con los demás niños|Comparó la acogida con la atención habitual|La acogida apenas existía entonces en el país|El buen cuidado mejoró parte de las diferencias, no todas."
    ],
    seq: [
      "Diseño del Proyecto de Bucarest|Se incluye a niños pequeños de instituciones>Un sorteo los reparte>Unos pasan a acogida y otros siguen con la atención habitual>Se los sigue durante años>Se compara su desarrollo"
    ],
    cls: [
      "Dos estudios con niños rumanos|Proyecto de Bucarest: asignación al azar; familias de acogida; permite hablar de causas|Adoptados en el Reino Unido: sin sorteo; comparación con adoptados británicos; volumen cerebral total"
    ] }
] },
{ n: 8, t: "Ecos en la vida adulta", cap: 3, pir: "baja", mods: [
  { t: "Emociones difíciles de regular",
    tip: "A más adversidad infantil, más rumiación y supresión y menos reevaluación en la vida adulta. Estas estrategias explican en parte la relación con los problemas psicológicos, y se pueden trabajar en terapia. El maltrato aumenta el riesgo del conjunto con un papel causal probable, pero no es el destino de cada persona. Tampoco hay una «huella» cerebral única.",
    v: [
      "Regulación emocional=Influir en la fuerza, la duración y la expresión de lo que se siente",
      "Rumiación=Dar vueltas a lo mismo sin llegar a una solución",
      "Supresión=Esconder una emoción que por dentro sigue presente",
      "Reevaluación=Mirar una situación desde otro ángulo para cambiar lo que se siente",
      "Miu et al. (2022)=Reunieron estudios sobre adversidad infantil y estrategias emocionales",
      "Norman et al. (2012)=Concluyeron que la relación entre maltrato y trastornos es probablemente causal",
      "Paquola et al. (2016)=Hallaron hipocampo y amígdala algo menores en adultos con maltrato infantil",
      "Tomoda et al. (2011)=Estudio pequeño sobre agresión verbal de los padres y giro temporal superior"
    ],
    g: [
      "La supresión actúa sobre la ___ de la emoción, y la reevaluación, sobre su significado.|expresión|memoria|causa",
      "A más adversidad infantil, ___ uso de la reevaluación en la edad adulta.|menos|más|igual",
      "Las estrategias emocionales explicaban ___ la relación entre adversidad y problemas psicológicos.|en parte|por completo|en sentido inverso",
      "Según Pollok et al. (2022), los hallazgos cerebrales cambian según la edad y el ___ de maltrato.|tipo|recuerdo|registro",
      "Norman et al. (2012) describen la relación entre maltrato y trastornos como ___ causal.|probablemente|necesariamente|falsamente"
    ],
    tf: [
      "El maltrato suele ir unido a otras dificultades, como la pobreza, y eso complica aislar su efecto.|V",
      "Al suprimir una emoción, el malestar interno desaparece.|F|La cara se calma, pero el malestar continúa por dentro.",
      "Los estudios con adultos muestran una huella cerebral única del maltrato infantil.|F|Son diferencias medias que cambian según la edad y el tipo de maltrato.",
      "Las estrategias de regulación emocional se pueden trabajar en terapia.|V"
    ],
    q: [
      "Un cocinero de 38 años dice que «o no siente nada o explota». De niño se burlaban de él si lloraba. ¿Por dónde empieza mejor la terapeuta?|Por reconstruir con detalle la última vez|Por preguntarle por qué no se controla|Por pedirle que oculte mejor su enfado|Reconstruir la secuencia permite notar antes las señales, ponerles nombre y encontrar puntos donde intervenir.",
      "Tras un comentario de su jefa, Nuria piensa: «Quizá tenía un mal día, no iba por mí», y se calma. ¿Qué estrategia ha usado?|Reevaluación|Supresión|Rumiación|Ha cambiado la interpretación de la situación. La supresión solo habría escondido lo que sentía.",
      "¿Cómo debe leerse que el maltrato tenga un papel causal probable en los trastornos mentales?|Como un aumento del riesgo en el conjunto|Como un anuncio de lo que le pasará a cada uno|Como una coincidencia sin ningún interés|Norman et al. (2012) hablan de un riesgo mayor en el conjunto. No es el destino de cada persona.",
      "¿Qué se puede concluir del estudio de Tomoda et al. (2011) sobre la agresión verbal?|Que plantea preguntas, con una muestra pequeña|Que permite detectar en un escáner la agresión|Que demuestra un daño auditivo permanente|Eran grupos de unas veinte personas. No permite sacar conclusiones sobre nadie."
    ],
    inc: [
      "Sobre la adversidad infantil y la regulación emocional|La adversidad se asocia a usar más la reevaluación|Regular es influir en cuánto dura una emoción|Una estrategia puede aliviar hoy y costar después|La adversidad se asocia a menos reevaluación y a más rumiación y supresión."
    ],
    seq: [],
    cls: [
      "Estrategias emocionales|Rumiación: repasar la misma discusión toda la noche; dar vueltas sin llegar a una solución|Supresión: poner cara tranquila con el enfado dentro; esconder las ganas de llorar|Reevaluación: pensar que mañana se verá distinto; buscar otra explicación a un gesto"
    ] },
  { t: "Esperar daño y leer al otro",
    tip: "Esperar daño es una predicción aprendida que nadie ha actualizado, no una decisión. Vigilar, complacer, no pedir nada o apartarse primero protegieron un día y hoy pueden tener un coste. Mentalizar cuesta más en plena alarma. La confianza epistémica explica por qué alguien escucha y no se lleva nada. Estas ideas no permiten deducir el pasado de nadie.",
    v: [
      "Mentalizar=Entender la conducta propia y ajena por deseos, miedos, creencias e intenciones",
      "Confianza epistémica=Disposición a considerar fiable y útil lo que otra persona enseña",
      "Complacer=Estrategia que evitaba el castigo y hoy impide saber qué se quiere",
      "Vigilar cada gesto=Estrategia que anticipaba el enfado y hoy agota",
      "No pedir nada=Estrategia que evitaba quedar expuesta y hoy trae soledad",
      "Apartarse primero=Estrategia contra el abandono que hoy cuesta relaciones buenas",
      "Apagar lo que siente=Estrategia para soportar que hoy impide notar la alegría",
      "Luyten et al. (2020)=Describen que entender al otro falla cuando estamos muy activados"
    ],
    g: [
      "Esperar que los demás hagan daño es una ___ aprendida que nadie ha actualizado.|predicción|decisión|percepción",
      "Cuando la activación es muy alta, la capacidad de mentalizar ___.|disminuye|aumenta|se mantiene",
      "Un paciente que escucha, asiente y no se lleva nada quizá tenga poca confianza ___.|epistémica|corporal|intelectual",
      "Un niño aprende a entender su mente cuando alguien se ___ por ella.|interesa|angustia|disculpa",
      "Las estrategias aprendidas comparten el propósito de ___ que vuelva el daño.|evitar|recordar|explicar"
    ],
    tf: [
      "En un entorno que sigue siendo peligroso, mantener la cautela puede ser razonable.|V",
      "Ser complaciente o desconfiado demuestra que hubo maltrato en la infancia.|F|Estas ideas describen a muchas personas, pero no permiten deducir el pasado de nadie.",
      "Mentalizar es una habilidad corriente que solo falla en personas con un trastorno.|F|Falla en todos nosotros cuando estamos muy activados.",
      "Decir que sí a todo y marcharse pronto de una relación pueden cumplir una función parecida.|V"
    ],
    q: [
      "Samuel, de 27 años, escribe un mensaje de ruptura porque su novio tarda en contestar. Ya tranquilo, piensa que quizá trabajaba. ¿Qué ilustra?|Que mentalizar cuesta más en plena alarma|Que la desconfianza prueba un maltrato previo|Que suprimir la emoción mejora la relación|La capacidad de imaginar otras explicaciones se reduce con la activación alta y vuelve con la calma.",
      "Una paciente asiente a todo en terapia y nunca aplica nada. ¿Qué hipótesis evita culparla?|Que aún no sabe si puede fiarse|Que no tiene suficiente motivación|Que en realidad no quiere mejorar|Si quienes debían enseñar mintieron o hicieron daño, desconfiar de un consejo tiene sentido.",
      "Al hablar de una estrategia aprendida, ¿por qué conviene empezar por aquello de lo que protegía?|Porque la persona entiende por qué la usa|Porque así se demuestra qué le ocurrió|Porque hoy ya no tiene ningún coste|Si solo se mira el coste, la persona oye que hace las cosas mal. Luego puede ver si aún la necesita, con quién y cuándo.",
      "Una mujer de 50 años nunca pide ayuda y carga con todo. ¿De qué pudo protegerla esa estrategia?|De quedar expuesta ante otros|De agotarse vigilando gestos|De perder relaciones valiosas|No pedir nada evitaba quedar expuesta. Su coste actual puede ser la soledad."
    ],
    inc: [
      "Sobre las estrategias que un día protegieron|Forman una lista de síntomas para detectar maltrato|Pueden parecer opuestas y buscar lo mismo|Tienen un origen comprensible y un coste actual|Son ejemplos orientativos, no una lista de síntomas, y no prueban lo ocurrido."
    ],
    seq: [],
    cls: [
      "De qué protegía y qué cuesta hoy|De qué protegía: anticipar el enfado; evitar el castigo; no quedar expuesta|Qué cuesta hoy: ver rechazo donde no lo hay; no saber qué quiere; soledad"
    ] },
  { t: "Patrones de personalidad sin etiquetas",
    tip: "La asociación entre adversidad infantil y TLP es fuerte, sobre todo con el abuso emocional y la negligencia. El maltrato no es causa necesaria ni suficiente: hay TLP sin maltrato y maltrato sin TLP. Conviene no diagnosticar la personalidad en plena crisis, describir lo que ocurre y preguntar qué función cumple la conducta.",
    v: [
      "TLP=Dificultades intensas con emociones y relaciones desde la juventud y en muchos ámbitos",
      "Porter et al. (2020)=Metaanálisis sobre la adversidad infantil que refieren personas con TLP",
      "Abuso emocional=Daño poco visible que, con la negligencia, más se asocia al TLP",
      "Causa necesaria=La que tiene que darse siempre para que aparezca el problema",
      "Causa suficiente=La que basta por sí sola para que aparezca el problema",
      "Schulze et al. (2016)=Metaanálisis de neuroimagen que halló una amígdala izquierda más activa",
      "Función de una conducta=Lo que busca, como calma, compañía o protección",
      "Etiqueta usada como adjetivo=Expresiones como «es muy límite», que cierran la conversación"
    ],
    g: [
      "El maltrato infantil no es una causa necesaria ni ___ del TLP.|suficiente|frecuente|probable",
      "Porter et al. (2020) parten de personas que ya tienen el diagnóstico y miran hacia ___.|atrás|delante|su entorno",
      "No conviene diagnosticar la personalidad en plena ___.|crisis|juventud|terapia",
      "En los estudios de neuroimagen del TLP, la ___ modificaba los resultados.|medicación|inteligencia|alianza",
      "El TLP comparte algunos aspectos con el TEPT complejo, y ambos pueden ___.|coexistir|excluirse|igualarse"
    ],
    tf: [
      "En el desarrollo de un TLP influyen también el temperamento, los genes y el ajuste con el entorno.|V",
      "Si una persona con TLP no recuerda maltrato, es que lo ha olvidado.|F|Hay personas con TLP que no sufrieron maltrato. No procede suponer una respuesta escondida.",
      "El estudio de Porter indica qué proporción de niños maltratados tendrá un TLP.|F|Parte de quienes ya tienen el diagnóstico. Darle la vuelta al dato es un error de lógica.",
      "Un diagnóstico de TLP bien hecho puede aliviar y abrir la puerta a un tratamiento eficaz.|V"
    ],
    q: [
      "Un hombre de 44 años ingresa aterrado y sin dormir tras un atentado. Pide compañía y luego echa a todos. Un compañero dice: «Es un límite». ¿Qué conviene hacer?|Describir lo que ocurre y evaluar más adelante|Anotar el diagnóstico y avisar a todo el equipo|Preguntar a la familia qué le hicieron de niño|En plena crisis una persona puede parecer muy distinta de como es. Hace falta tiempo e información de otras épocas.",
      "¿Qué tipos de adversidad se asociaron más al TLP en Porter et al. (2020)?|Abuso emocional y negligencia|Abuso físico y pérdidas familiares|Accidentes graves y enfermedades|Son formas de daño que dejan menos señales visibles y que se preguntan menos.",
      "¿Cuál de estas anotaciones clínicas es preferible?|«Cuando teme que la dejen, llama muchas veces»|«Es dependiente y busca llamar la atención»|«Es muy límite y se comporta como tal»|Describir lo que ocurre dice más que un adjetivo y permite preguntar qué función cumple la conducta.",
      "Una persona con TLP muestra en un estudio más activación de la amígdala. ¿Qué valor tiene ese dato?|Es una tendencia de grupo que no diagnostica|Es un marcador que confirma el diagnóstico|Es una prueba de que sufrió maltrato|La tendencia se parece a la hallada en otros trastornos y en personas con maltrato sin diagnóstico."
    ],
    inc: [
      "Sobre el maltrato infantil y el TLP|Quien fue maltratado acabará con un trastorno de la personalidad|Muchas personas maltratadas no tienen ningún trastorno|Sospechar de la familia sin más datos es un error que hace daño|El maltrato aumenta el riesgo, pero no determina. Afirmarlo es un error de lógica que además estigmatiza."
    ],
    seq: [],
    cls: [
      "Notas del equipo|Describe lo que ocurre: «Acepta compañía si se le avisa»; «Está muy asustada por la noche»|Etiqueta a la persona: «Es un límite de libro»; «Es dependiente»"
    ] },
  { t: "Una relación distinta",
    tip: "Una relación terapéutica segura puede ayudar sin ser magia: ofrece previsibilidad, límites claros, reparación y elección. La alianza se correlaciona de forma moderada y constante con el resultado. Danese y Widom (2020) vieron que el riesgo se asocia sobre todo a la experiencia subjetiva de maltrato. El terapeuta no sustituye a una madre ni a un padre, y también hay relaciones que reparan fuera de la consulta.",
    v: [
      "Alianza terapéutica=Acuerdo en objetivos y tareas, junto con un vínculo de confianza",
      "Línea base social=Teoría de que el cerebro cuenta con otros y gasta menos ante el riesgo",
      "Danese y Widom (2020)=Compararon lo que constaba en registros con lo que contaban las personas",
      "Medida retrospectiva=Preguntar a los adultos por su pasado",
      "Medida prospectiva=Registrar el maltrato cuando ocurre",
      "Flückiger et al. (2018)=Metaanálisis sobre la alianza y el resultado de la terapia",
      "Reparar en terapia=Reconocer el propio error para que un desacuerdo no rompa la relación",
      "Previsibilidad=Mantener horarios y avisar de los cambios para no exigir una guardia constante"
    ],
    g: [
      "En Danese y Widom (2020), el riesgo se asociaba sobre todo a la experiencia ___ de maltrato.|subjetiva|registrada|judicial",
      "La alianza terapéutica incluye objetivos, tareas y ___.|vínculo|amistad|diagnóstico",
      "La correlación entre la alianza y el resultado es ___ y muy constante.|moderada|perfecta|negativa",
      "Las medidas retrospectivas y prospectivas identifican a personas ___.|distintas|idénticas|resilientes",
      "La teoría de la línea base social la proponen Coan y ___.|Sbarra|Widom|Baldwin"
    ],
    tf: [
      "Que los registros y los recuerdos no coincidan no significa que alguien mienta.|V",
      "La tarea del terapeuta es dar a la persona la infancia que le faltó.|F|No puede darla ni estar disponible a todas horas. Prometerlo lleva a una decepción que repite la herida.",
      "La correlación entre alianza y resultado demuestra que la alianza causa toda la mejoría.|F|Es una correlación: parte puede deberse a que quien mejora se siente mejor con su terapeuta.",
      "También fuera de la terapia hay relaciones que reparan, como una tía o un entrenador.|V"
    ],
    q: [
      "El terapeuta de Irene, de 36 años, olvidó avisarla de un cambio de hora. Ella llega fría y dice: «Da igual». ¿Qué respuesta repara mejor?|«Creo que no da igual. Me equivoqué y lo siento»|«Si da igual, seguimos donde lo dejamos ayer»|«Tu enfado viene de tu infancia, no de la hora»|Reconocer el error muestra que un desacuerdo no acaba con la relación. Atribuirlo a su historia la culparía.",
      "Un adulto refiere maltrato infantil, pero no consta en ningún registro. Según Danese y Widom (2020), ¿qué es correcto?|Que su experiencia se asocia al riesgo igualmente|Que sin registro el riesgo añadido es mínimo|Que sin registro el maltrato debió de ser leve|El riesgo se asociaba a la experiencia subjetiva, constara o no. Era mínimo cuando solo había registro.",
      "¿Qué límite tiene el estudio de Coan et al. (2006) sobre dar la mano a la pareja?|Una muestra muy pequeña|Una medida solo de recuerdos|Una falta de medida cerebral|Participaron 16 mujeres casadas. El estudio no prueba que dar la mano trate un trauma.",
      "¿Qué puede aprender una persona cuando el terapeuta explica con claridad qué puede y qué no puede hacer?|Que un límite no es un rechazo|Que un error no tiene arreglo|Que la confianza exige silencio|Los límites claros forman parte de una relación fiable y acotada."
    ],
    inc: [
      "Sobre lo que ofrece la relación terapéutica|Disponibilidad a cualquier hora para evitar el abandono|Elección, al pedir permiso y acordar el ritmo|Previsibilidad, con el mismo horario y avisos|El terapeuta no puede prometer una disponibilidad sin límites. Ofrece una relación fiable y acotada."
    ],
    seq: [],
    cls: [
      "Qué ofrece el profesional|Previsibilidad: mismo horario; avisos de cambios|Reparación: reconocer un error; hablar de un desacuerdo|Elección: pedir permiso; acordar el ritmo"
    ] }
] }
);

// SAIMAP Psicología · Neurociencia del trauma · Unidades 09–12
window.COURSE.units.push(
{ n: 9, t: "Lo que pasa de una generación a otra", cap: 3, pir: "baja", mods: [
  { t: "Las vías de transmisión",
    tip: "El trauma intergeneracional es un concepto, no un diagnóstico. Lo que vivieron los mayores puede llegar a los hijos por cuatro vías que suelen actuar a la vez: crianza, relato y silencio, condiciones de vida y biología. En los grupos no clínicos de hijos y nietos de supervivientes del Holocausto, los metaanálisis no hallaron traumatización secundaria.",
    v: [
      "Trauma intergeneracional=Efectos que puede tener en hijos o nietos lo que vivieron sus mayores",
      "Vía de la crianza=El malestar del adulto le deja menos margen para jugar y consolar",
      "Vía del relato=Pesa tanto contar con excesiva crudeza como callar del todo",
      "Condiciones de vida=Pobreza, exilio o discriminación que pasan de padres a hijos",
      "Vía biológica=Genes compartidos, ambiente del embarazo y marcas aún en estudio",
      "Genograma=Mapa de una familia en varias generaciones, con vínculos y sucesos",
      "Muestra no clínica=Personas estudiadas que no habían acudido a pedir ayuda",
      "Van IJzendoorn et al. (2003)=Metaanálisis con hijos de supervivientes del Holocausto"
    ],
    g: [
      "El trauma intergeneracional es un ___ que ayuda a pensar cada caso.|concepto|diagnóstico|síndrome",
      "Ante un hueco en la historia familiar, los niños tienden a ___ explicaciones.|inventar|rechazar|olvidar",
      "Sagi-Schwartz et al. (2008) estudiaron a los ___ de supervivientes del Holocausto.|nietos|hijos|bisnietos",
      "Llamar «trauma heredado» a la falta de recursos puede ocultar un problema ___.|social|genético|clínico",
      "Leen-Feldner et al. (2013) hallaron una ___ entre el TEPT de los padres y los problemas psicológicos de los hijos.|asociación|causalidad|equivalencia"
    ],
    tf: [
      "Las cuatro vías por las que puede llegar el pasado suelen actuar a la vez.|V",
      "Los metaanálisis hallaron traumatización secundaria en la mayoría de los hijos de supervivientes del Holocausto.|F|En los grupos no clínicos no se hallaron signos de traumatización secundaria.",
      "Entre callarlo todo y contarlo con crudeza cabe un relato sencillo y adaptado a la edad.|V",
      "Si los descendientes que acuden a consulta sufren, puede concluirse que los demás descendientes también.|F|Su malestar merece atención, pero no puede trasladarse a todos los descendientes."
    ],
    q: [
      "Un hombre de 62 años consulta por ansiedad y, al hacer el genograma, recuerda que en casa se bajaba la voz al hablar del abuelo preso. ¿Qué hace bien la psicóloga?|Explorar también las fuerzas familiares|Concluir que ese silencio es la causa|Diagnosticar un trauma intergeneracional|El genograma abre preguntas. No prueba la causa de la ansiedad, y también recoge lo que dio fuerza a la familia.",
      "Una familia exiliada perdió su casa, su idioma y su red, y sus nietos crecen con menos recursos. ¿Qué vía describe mejor este hecho?|Las condiciones de vida|El relato y el silencio|La biología compartida|La pobreza, el exilio y la discriminación también pasan de padres a hijos, y tienen soluciones sociales.",
      "¿Cómo debe entenderse que un padre con TEPT juegue y consuele menos?|Como un menor margen para cuidar|Como una falta de afecto al hijo|Como una prueba de mala crianza|Dormir mal, sobresaltarse o irritarse reduce el margen para cuidar. No es falta de amor.",
      "¿Por qué importa que los metaanálisis con descendientes de supervivientes del Holocausto incluyeran muestras no clínicas?|Porque evita generalizar desde la consulta|Porque demuestra que nadie sufre secuelas|Porque permite diagnosticar a los nietos|Quien acude a consulta puede sufrir, pero no representa a todos los descendientes."
    ],
    inc: [
      "Sobre la transmisión entre generaciones|La crianza es la única vía que se ha propuesto|La discriminación puede pasar de padres a hijos|El embarazo es un ambiente común para madre y bebé|Se proponen cuatro vías: crianza, relato y silencio, condiciones de vida y biología."
    ],
    seq: [],
    cls: [
      "Vías por las que puede llegar el pasado|Crianza: menos margen para consolar; irritabilidad del adulto que duerme mal|Relato y silencio: tema del que nadie habla; hechos contados con crudeza|Condiciones de vida: pobreza; exilio; discriminación"
    ] },
  { t: "Cuánto se repite",
    tip: "Haber sufrido maltrato se asocia de forma modesta a que haya maltrato en la generación siguiente. El riesgo aumenta, pero la mayoría de quienes lo sufrieron no maltrata a sus hijos. Muchos estudios parten de familias donde ya hay maltrato y no ven a quienes crían bien. El mito de la repetición segura tiene un coste: quien teme ser juzgado no pide ayuda.",
    v: [
      "Madigan et al. (2019)=Metaanálisis que halló una asociación modesta entre generaciones",
      "Assink et al. (2018)=Metaanálisis que usó razones de posibilidades y halló señales de sesgo",
      "d de Cohen=Diferencia entre dos grupos en unidades de variación",
      "Razón de posibilidades (OR)=Compara las posibilidades de algo en dos grupos, y 1 indica igualdad",
      "Riesgo multiplicado=Puede seguir siendo minoritario si el hecho es poco frecuente",
      "Muestra de familias detectadas=Deja fuera a quienes sufrieron maltrato y crían bien",
      "Señales de sesgo=Hacen pensar que la cifra real puede ser menor que la publicada",
      "Factores modificables=Apoyo, economía, sueño, consumo, depresión o TEPT sin tratar"
    ],
    g: [
      "Madigan et al. (2019) describen la asociación entre generaciones como ___.|modesta|nula|intensa",
      "La ___ de quienes sufrieron maltrato no maltrata a sus hijos.|mayoría|minoría|mitad",
      "En el maltrato físico, la asociación era ___ en los estudios con mejores métodos.|menor|mayor|idéntica",
      "Una razón de posibilidades de ___ indica que no hay diferencia entre los grupos.|uno|cero|diez",
      "Quienes sufrieron maltrato y crían bien suelen pasar ___ para los servicios de protección.|desapercibidos|vigilados|identificados"
    ],
    tf: [
      "Que el riesgo aumente y que la mayoría no repita el maltrato son dos afirmaciones compatibles.|V",
      "Unas posibilidades casi tres veces mayores significan que la mayoría de las familias repetirá el maltrato.|F|Si algo es poco frecuente, multiplicarlo por tres puede seguir dejándolo en minoría.",
      "Empezar por familias con maltrato y preguntar por la infancia de los padres ofrece la imagen completa de la repetición.|F|Así no se ve a quienes tuvieron esos antecedentes y crían bien.",
      "Los estudios de grupo no explican por qué una familia repite el maltrato y otra no.|V"
    ],
    q: [
      "Una embarazada de 31 años, maltratada de niña, teme «llevarlo dentro». ¿Qué respuesta es más adecuada?|Informar y revisar con ella sus apoyos|Asegurar que su pasado no influye nada|Proponer vigilarla por sus antecedentes|La mayoría no lo repite. Se informa sin negar el riesgo y se concreta a quién puede pedir ayuda.",
      "Un titular dice que «el maltrato triplica las posibilidades de maltratar». ¿Qué dato falta para interpretarlo?|La frecuencia de partida del maltrato|El gen que explica esa transmisión|La edad media de los hijos estudiados|Sin conocer la frecuencia de partida no se sabe si el riesgo multiplicado es alto o sigue siendo minoritario.",
      "¿Qué problema tiene estudiar solo a familias atendidas por maltrato?|Oculta a quienes no lo repiten|Impide hallar antecedentes|Reduce a cero la asociación|Aparecen muchos antecedentes, pero no se ve a quienes los tuvieron y crían bien.",
      "¿Qué conviene preguntar en la clínica a un padre con antecedentes de maltrato?|Qué apoyos tiene y cuáles faltan|Cuándo cree que empezará a repetir|Qué análisis genético se ha hecho|Conviene centrarse en lo que se puede cambiar: apoyo, economía, sueño, consumo o síntomas sin tratar."
    ],
    inc: [
      "Sobre la repetición del maltrato|Preocuparse de antemano es una señal de peligro|El temor a ser juzgado puede frenar la petición de ayuda|Los factores que conviene explorar no son una culpa|Preocuparse de antemano no es una señal de peligro. Puede ser una ocasión para ofrecer apoyo."
    ],
    seq: [],
    cls: [
      "Frases sobre el pasado familiar|Mejor decir: la mayoría no lo repite; puedes pedir ayuda a tiempo; preguntemos qué apoyos tiene|Mejor evitar: se repite siempre; vas a ser como tu padre; con ese pasado hay que vigilarla"
    ] },
  { t: "Embarazo y epigenética",
    tip: "La epigenética regula cuánto se usa un gen sin cambiar la secuencia del ADN. En ratas, los cambios ligados al lamido aparecen con la crianza y son reversibles. En personas, la herencia epigenética del trauma no está demostrada: los estudios son escasos y pequeños. Intergeneracional es el efecto en descendientes que pudieron estar expuestos, y transgeneracional, el que llega a quienes nunca lo estuvieron.",
    v: [
      "Epigenética=Cambios que regulan el uso de los genes sin modificar su secuencia",
      "Metilación=Marca química sobre el ADN que a menudo reduce la actividad de un gen",
      "FKBP5=Gen que regula la sensibilidad al cortisol, muy estudiado en trauma",
      "IGF2=Gen con menos metilación en personas expuestas a la hambruna holandesa al ser concebidas",
      "Efecto transgeneracional=Llega a una generación que nunca estuvo expuesta al suceso",
      "Efecto intergeneracional=Alcanza a descendientes que pudieron estar expuestos directamente",
      "Línea germinal=Vía de transmisión a través de las células reproductoras",
      "Horsthemke (2018)=Autor que advierte de lo difícil que es probar esa herencia en humanos"
    ],
    g: [
      "La epigenética regula el uso de los genes sin cambiar su ___.|secuencia|actividad|metilación",
      "Si una guerra ocurre durante un embarazo, los primeros descendientes no expuestos son los ___.|bisnietos|nietos|hijos",
      "En ratas, al cambiar a la cría de madre, el cambio epigenético sigue a la que ___.|cuida|gesta|engendra",
      "La hambruna holandesa fue una exposición ___ de los bebés en el útero.|directa|heredada|indirecta",
      "En Yehuda et al. (2016), los cambios de FKBP5 en supervivientes e hijos fueron en sentido ___.|opuesto|idéntico|paralelo"
    ],
    tf: [
      "En los estudios con ratas, los cambios epigenéticos ligados al lamido pueden revertirse.|V",
      "El estudio de la hambruna holandesa demuestra que el trauma se hereda por vía epigenética.|F|Fue una exposición prenatal directa, no una herencia.",
      "Por vía paterna, un efecto puede considerarse transgeneracional a partir de los nietos.|V",
      "Un trauma intenso modifica la secuencia del ADN, y ese cambio pasa a los hijos.|F|La epigenética no altera la secuencia, y su herencia tras un trauma no está demostrada en humanos."
    ],
    q: [
      "Un laboratorio halla una marca epigenética en la sangre del hijo de una superviviente. ¿Qué puede afirmarse?|Que es un correlato de causa incierta|Que la marca procede de su madre|Que la marca explica su malestar|La marca es un correlato. No demuestra que la heredara ni que le cause un problema.",
      "¿Por qué Yehuda et al. (2016) no demuestra que la marca se copie de padres a hijos?|La metilación subía en unos y bajaba en otros|La muestra incluía solo a los supervivientes|El trabajo se hizo con ratones de laboratorio|Si se copiara sin más, cabría esperar el mismo sentido. Además, la muestra era pequeña.",
      "Yehuda et al. (2005) hallaron un cortisol más bajo en madres con TEPT tras un atentado y en sus bebés. ¿Cuál es su límite?|No separa embarazo, genes y crianza|No midió el cortisol de los bebés|No incluyó a mujeres embarazadas|La muestra es pequeña, y el estudio no separa del todo esos efectos ni el primer año de vida.",
      "¿Qué valor tienen los datos de Mulligan et al. (2025) con familias sirias?|Son preliminares y piden réplica|Son concluyentes para humanos|Son válidos solo en roedores|Señalaron posiciones del genoma asociadas a una exposición por línea germinal, pero es un dato preliminar."
    ],
    inc: [
      "Sobre el embarazo y el estrés|Un estrés intenso determina cómo será el bebé|Los efectos descritos son medias pequeñas|El apoyo a la embarazada tiene un papel protector|Son asociaciones medias y pequeñas. La consecuencia útil es cuidar a las embarazadas, no asustarlas."
    ],
    seq: [],
    cls: [
      "Suceso ocurrido durante un embarazo|Efecto intergeneracional: bebé en el útero; nietos cuyas células ya se formaban|Efecto transgeneracional: bisnietos; primera generación no expuesta"
    ] },
  { t: "Cortar la cadena",
    tip: "Las intervenciones con familias tienen mejores pruebas que la epigenética, porque hay ensayos. Ayudan la psicoterapia padres-hijo, los programas que entrenan la sensibilidad del cuidador, tratar al adulto y asegurar lo básico. Los programas con un número moderado de sesiones y centrados en la conducta del cuidador eran los más eficaces, con efectos modestos. Nadie tiene que estar curado del todo para criar bien.",
    v: [
      "Psicoterapia padres-hijo=Tratamiento conjunto del niño pequeño y su cuidador, centrado en la relación",
      "Programa ABC=Entrena en casa a seguir la iniciativa del niño, consolarlo y no asustarlo",
      "Lieberman et al. (2005)=Estudio con madres e hijos preescolares que habían vivido violencia",
      "Cicchetti et al. (2006)=Estudio con bebés en el que aumentó el apego seguro",
      "Menos es más=Fórmula que resume la ventaja de un número moderado de sesiones",
      "Conducta del cuidador=Foco de los programas más eficaces en Bakermans-Kranenburg et al. (2003)",
      "Ritmo típico de cortisol=Alto por la mañana y descendente a lo largo del día",
      "Relato a los hijos=Verdadero, breve, adecuado a la edad y sin cargarles con el cuidado"
    ],
    g: [
      "La psicoterapia padres-hijo atiende ___ al niño pequeño y a su cuidador.|juntos|por turnos|por separado",
      "Los programas más eficaces para mejorar el apego tenían un número ___ de sesiones.|moderado|muy alto|ilimitado",
      "En el grupo del programa ABC se observó un ritmo diario de cortisol más ___.|típico|elevado|plano",
      "En Cicchetti et al. (2006), el apego seguro no aumentó con la atención ___.|habitual|relacional|temprana",
      "Si la violencia continúa, lo primero es la ___.|seguridad|terapia|crianza"
    ],
    tf: [
      "Las pruebas a favor de las intervenciones con familias son mejores que las de la herencia epigenética.|V",
      "Un padre con TEPT debe estar curado del todo antes de poder criar bien.|F|Nadie tiene que estar curado del todo para ser un buen padre o una buena madre.",
      "El cortisol más típico en los niños del programa ABC es una media de grupo, no un análisis que convenga pedir.|V",
      "Según la fórmula «menos es más», cuanto más amplio es un programa de crianza, mejores resultados logra.|F|Los más eficaces tenían un número moderado de sesiones y se centraban en la conducta del cuidador."
    ],
    q: [
      "Una madre refugiada se asusta con los petardos y su hija de cinco años llora. ¿Qué frase conviene preparar para la niña?|«Me recuerda a algo de antes. No es por ti»|«No ha pasado nada. Olvida lo que has visto»|«Cuando me asuste, tú tendrás que cuidarme»|Es un mensaje verdadero, breve y adaptado. Aclara que no tiene la culpa y no la carga con el cuidado.",
      "¿Qué hace el terapeuta en la psicoterapia padres-hijo?|Separar el presente del pasado|Evaluar las marcas epigenéticas|Atender al niño sin el cuidador|Ayuda a poner palabras a la conducta del niño y a distinguir lo que pasa ahora de lo que pasó.",
      "Una familia con trauma no puede pagar el alquiler. ¿Qué es lo más ajustado?|Atender también la vivienda|Aplazar todo hasta la terapia|Centrarse solo en el apego|Una terapia no sustituye un alquiler que se pueda pagar. Las condiciones de vida también cuentan.",
      "¿Cómo fueron los efectos en el apego que resumieron Bakermans-Kranenburg et al. (2003)?|Favorables, pero modestos|Muy grandes y duraderos|Nulos en todos los programas|Mejoraron la sensibilidad y el apego, con efectos modestos."
    ],
    inc: [
      "Sobre hablar con los hijos del pasado|Conviene que el niño se ocupe de calmar al adulto|Ayuda que el relato incluya a quienes prestaron apoyo|No existe un guion único que sirva a todas las familias|El relato no debe cargar al niño con el cuidado del adulto. De eso se ocupan los mayores."
    ],
    seq: [],
    cls: [] }
] },
{ n: 10, t: "Luchar, huir o quedarse inmóvil", cap: 4, pir: "media", mods: [
  { t: "Una cascada según la distancia del peligro",
    tip: "La defensa cambia según la inminencia, es decir, la cercanía del daño en el espacio y en el tiempo. La cascada defensiva va de la alerta al colapso, pero el orden varía y se pueden saltar pasos. Hay tres quietudes distintas: en la congelación el cuerpo está preparado, en la inmovilidad tónica la persona quiere moverse y no puede, y en el colapso falta el tono muscular.",
    v: [
      "Inminencia=Cercanía del daño en el espacio y en el tiempo, que orienta la defensa",
      "Cascada defensiva=Serie de estados del cuerpo ante la amenaza, de la alerta al colapso",
      "Congelación=Quietud atenta, con el corazón más lento y el cuerpo listo para actuar",
      "Inmovilidad tónica=Rigidez involuntaria, sin poder moverse ni hablar, con la conciencia presente",
      "Colapso=Pérdida del tono muscular, a veces con desmayo",
      "Sustancia gris periacueductal=Núcleo del mesencéfalo que participa en las defensas rápidas",
      "Inmovilidad en reposo=Último estado de Kozlowska et al., ligado a la recuperación",
      "Fanselow (1994)=Formuló la idea de inminencia a partir de la investigación con animales"
    ],
    g: [
      "En la congelación, el corazón va más ___.|despacio|deprisa|irregular",
      "Roelofs (2017) describe la congelación como un freno ___ sobre un organismo activado.|parasimpático|simpático|hormonal",
      "Con el depredador virtual lejos, destacaba la corteza prefrontal ___.|ventromedial|dorsolateral|orbital",
      "A mayor cercanía del peligro, ___ deliberación.|menos|más|igual",
      "En el colapso, el tono muscular ___.|se pierde|aumenta|se mantiene"
    ],
    tf: [
      "El orden de la cascada defensiva varía de una persona a otra y pueden saltarse pasos.|V",
      "Congelación y colapso son dos nombres del mismo estado de flojedad muscular.|F|En la congelación el cuerpo está tenso y preparado. En el colapso pierde el tono.",
      "En la inmovilidad tónica la persona suele darse cuenta de lo que ocurre.|V",
      "El experimento de Mobbs et al. (2007) midió la actividad cerebral durante accidentes reales.|F|Usó un depredador virtual en una pantalla. Un juego en un escáner no es un accidente."
    ],
    q: [
      "Un ciclista oye un motor cercano, se queda quieto un instante, tenso y atento, y luego salta a la cuneta. ¿Qué fue esa quietud?|Una congelación atenta|Una inmovilidad tónica|Un colapso muscular|Estaba quieto y preparado para actuar. En la inmovilidad tónica querría moverse y no podría.",
      "En Mobbs et al. (2007), al acercarse el depredador virtual, la actividad se desplazó hacia…|la sustancia gris periacueductal|la corteza prefrontal ventromedial|la corteza prefrontal dorsolateral|Con la amenaza cerca ganaba peso este núcleo del mesencéfalo, que participa en las defensas rápidas.",
      "¿Qué supone la pregunta «¿por qué no hiciste otra cosa?»?|Que hubo un momento de elección|Que el peligro era poco inminente|Que la persona perdió la conciencia|Supone que se pudo deliberar y elegir, y muchas veces no fue así.",
      "¿Cómo conviene entender los modelos de la cascada defensiva?|Como esquemas que difieren entre sí|Como una escalera de orden obligado|Como etapas que se eligen una a una|Los autores no coinciden del todo, por ejemplo en dónde situar la congelación. Son esquemas."
    ],
    inc: [
      "Sobre las quietudes defensivas|En la inmovilidad tónica la persona elige no moverse|En el colapso puede aparecer un desmayo|En la congelación el cuerpo está listo para la acción|La inmovilidad tónica es involuntaria: la persona quiere moverse y no puede."
    ],
    seq: [
      "La cascada defensiva (esquema orientativo)|Alerta>Congelación atenta>Huida o lucha>Inmovilidad tónica>Colapso"
    ],
    cls: [
      "Tres quietudes distintas|Congelación: cuerpo tenso y preparado; corazón más lento; percibir mejor|Inmovilidad tónica: rigidez; querer moverse y no poder|Colapso: flojedad muscular; posible desmayo"
    ] },
  { t: "Quedarse inmóvil no es consentir",
    tip: "La inmovilidad tónica es una reacción involuntaria y frecuente. No es calma, indiferencia ni aceptación. Möller et al. (2017) la asociaron a más TEPT y más depresión grave a los seis meses, pero una asociación no prueba la causa. Explicarla alivia la culpa. Tampoco sirve como prueba: ni demuestra ni desmiente por sí sola lo ocurrido.",
    v: [
      "Consentimiento=Acuerdo libre y expresado, que no equivale a silencio ni a quietud",
      "Möller et al. (2017)=Estudio con mujeres atendidas en urgencias en Estocolmo tras una violación",
      "De Kleine et al. (2018)=Estudiaron la inmovilidad en pacientes con TEPT que reexperimentaban",
      "Reacción involuntaria=Respuesta del cuerpo que ocurre sin que la persona la elija",
      "Asociación estadística=Dos hechos aparecen juntos sin que eso pruebe que uno cause el otro",
      "Miedo intenso=Podría producir a la vez más inmovilidad y más síntomas",
      "Pregunta sin reproche=«¿Qué notaste en el cuerpo?»",
      "Inmovilidad en sesión=Rigidez y mudez que no significan negarse a colaborar"
    ],
    g: [
      "La inmovilidad tónica es una reacción ___.|involuntaria|deliberada|aprendida",
      "En Möller et al. (2017), haber vivido inmovilidad se asoció a ___ depresión grave a los seis meses.|más|menos|idéntica",
      "Quedarse inmóvil no es una forma de ___.|aceptar|reaccionar|defenderse",
      "Nombrar la inmovilidad como reacción frecuente ayuda a aliviar la ___.|culpa|memoria|rigidez",
      "La inmovilidad no debe presentarse como una ___ de lo ocurrido.|prueba|consecuencia|reacción"
    ],
    tf: [
      "Una persona con TEPT puede quedarse rígida y muda en sesión sin que eso signifique falta de colaboración.|V",
      "Möller et al. (2017) demostraron que la inmovilidad causa el TEPT.|F|Hallaron una asociación. Un miedo más intenso podría explicar ambas cosas.",
      "Si alguien no se quedó inmóvil, su relato de una agresión queda desmentido.|F|Haberse quedado inmóvil o no, por sí solo, ni demuestra ni desmiente lo ocurrido.",
      "Los porcentajes de Möller et al. (2017) no pueden trasladarse a todas las agresiones.|V"
    ],
    q: [
      "Un hombre de 27 años que sufrió una agresión sexual dice: «Con mi fuerza, podría haberlo parado». ¿Qué respuesta es más adecuada?|«Tu fuerza no estaba disponible entonces»|«Con más entrenamiento habrías reaccionado»|«Otras personas sí consiguen defenderse»|Explica la inmovilidad tónica sin reproche ni comparaciones. No poder moverse no dice nada de lo que quería.",
      "Una paciente se queda rígida y sin habla al recordar un suceso. ¿Qué debe considerar primero la terapeuta?|Que puede ser inmovilidad tónica|Que se resiste a la intervención|Que ha dejado de tener miedo|La inmovilidad puede volver durante la reexperimentación y no significa que se niegue a colaborar.",
      "¿Qué pregunta evita mejor un segundo daño?|«¿Qué notaste en el cuerpo?»|«¿Por qué no te defendiste?»|«¿Por qué no te marchaste antes?»|Explora la reacción sin reproche. Las otras dos cargan la responsabilidad en quien sufrió la agresión.",
      "¿Por qué no pueden generalizarse los porcentajes de Möller et al. (2017)?|Proceden de un servicio concreto|Proceden de estudios con animales|Proceden de un escáner con voluntarios|Son mujeres que acudieron a unas urgencias concretas y contaron su reacción después."
    ],
    inc: [
      "Sobre la inmovilidad durante una agresión|Indica que el suceso fue poco grave|Es una reacción frecuente en esas situaciones|No existe una única reacción correcta|Puede ser la respuesta del cuerpo a un miedo extremo. La falta de resistencia no mide la gravedad."
    ],
    seq: [],
    cls: [
      "Qué decir a quien se quedó inmóvil|Mejor decir: qué notaste en el cuerpo; es una reacción frecuente; tu cuerpo no podía moverse|Mejor evitar: por qué no te defendiste; otras personas reaccionaron; no sería para tanto"
    ] },
  { t: "Las defensas de la mente",
    tip: "Conviene separar tres cosas: la reacción del cuerpo es un reflejo, la defensa psicológica es un proceso automático que aleja un afecto o conflicto, y el afrontamiento es un esfuerzo más deliberado. Humor, anticipación, sublimación y afiliación son defensas maduras. La disociación peritraumática fue el predictor más fuerte del TEPT en Ozer et al. (2003), pero su correlación es moderada.",
    v: [
      "Defensa psicológica=Proceso automático que aleja un afecto o un conflicto difícil",
      "Afrontamiento=Esfuerzo más deliberado para manejar una situación",
      "DMRS=Escalas que evalúan la jerarquía de las defensas propuesta por Perry",
      "Escisión=Ver a los demás o a uno mismo como del todo buenos o del todo malos",
      "Afiliación=Buscar apoyo en otros sin dejarles a ellos la solución",
      "Despersonalización=Sentirse fuera de uno mismo",
      "Desrealización=Notar el mundo como irreal",
      "Disociación peritraumática=Pérdida de la unión entre conciencia, memoria, cuerpo y entorno durante el suceso"
    ],
    g: [
      "El concepto de mecanismo de defensa procede del ___.|psicoanálisis|conductismo|humanismo",
      "El humor y la sublimación son defensas ___.|maduras|inmaduras|deliberadas",
      "Notar que el mundo parece irreal se llama ___.|desrealización|despersonalización|escisión",
      "En Ozer et al. (2003), la correlación entre disociación peritraumática y TEPT fue ___.|moderada|perfecta|nula",
      "La meta con las defensas es que la persona tenga más ___.|opciones|resistencia|cautela"
    ],
    tf: [
      "Muchas personas que se disociaron durante el suceso no desarrollan un TEPT.|V",
      "Defensa psicológica y afrontamiento son sinónimos, porque ambos se eligen de forma deliberada.|F|La defensa es automática. El afrontamiento es más deliberado.",
      "La negación puede ayudar a alguien a funcionar durante unas horas.|V",
      "La anticipación es una de las defensas menos maduras de la jerarquía de Perry.|F|Es una defensa madura, como el humor, la sublimación y la afiliación."
    ],
    q: [
      "Una mujer refugiada deja de responder y mira a un punto fijo en la sesión. ¿Qué conviene hacer primero?|Ayudarla a volver al presente|Pedirle que continúe el relato|Interpretar el sentido del gesto|Con voz tranquila se le dice dónde está y qué día es, sin forzar el relato ni tocarla sin permiso.",
      "Tras un accidente, un hombre decide llamar a un amigo para organizar los trámites. ¿Qué muestra?|Un afrontamiento deliberado|Una reacción refleja del cuerpo|Una defensa menos madura|Es una acción elegida para manejar la situación, no un reflejo ni un proceso automático.",
      "¿Cómo debe entenderse el término «defensa inmadura»?|Como un término técnico de nivel|Como un reproche a la persona|Como un signo de mala voluntad|Describe un nivel en una jerarquía y no es un insulto. Pesa cuando es la única salida durante años.",
      "En un estudio piloto con ocho pacientes con depresión, las defensas cambiaron más en las terapias que iban bien. ¿Qué se concluye?|Que es una pista y no una prueba|Que cambiar defensas cura el trastorno|Que la mejoría elimina las defensas|Kramer et al. (2013) estudiaron a muy pocas personas, y no era un estudio sobre trauma."
    ],
    inc: [
      "Sobre la disociación|Está demostrado que forma un continuo con los despistes|Puede aparecer como lagunas de memoria|Durante el suceso se denomina peritraumática|Se discute si hay un continuo entre los despistes cotidianos y las formas graves."
    ],
    seq: [],
    cls: [
      "Tres formas de protegerse|Reacción del cuerpo: quedarse rígido; reflejo ante la amenaza|Defensa psicológica: negación; escisión; proceso automático|Afrontamiento: decidir llamar a una amiga; esfuerzo más deliberado"
    ] },
  { t: "La teoría polivagal a examen",
    tip: "La teoría polivagal de Porges propone tres estados jerárquicos: vagal ventral, simpático y vagal dorsal. Grossman (2023) y un panel internacional (2026) consideran que sus principales postulados no se sostienen, y Porges lo rebate. Que sentirse a salvo ayude, que el tono de voz importe o que respirar despacio calme no depende de la teoría.",
    v: [
      "Nervio vago=Une el tronco del encéfalo con el corazón, los pulmones y otros órganos",
      "Neurocepción=Término de Porges para detectar seguridad o peligro sin conciencia",
      "Estado vagal ventral=Conexión social y calma, según la teoría polivagal",
      "Estado simpático=Movilización para luchar o huir",
      "Estado vagal dorsal=Desconexión y colapso, según la teoría polivagal",
      "Arritmia sinusal respiratoria=Variación normal del pulso con la respiración",
      "Ventana de tolerancia=Metáfora de Siegel: sentir sin desbordarse ni apagarse",
      "Grossman (2023)=Revisó las bases de la teoría polivagal y las consideró insostenibles"
    ],
    g: [
      "El corazón se acelera un poco al ___ el aire.|inspirar|espirar|retener",
      "La arritmia sinusal respiratoria refleja el tono vagal solo en ___.|parte|reposo|mamíferos",
      "La ventana de tolerancia es una ___, no una medida.|metáfora|prueba|escala",
      "Según la teoría polivagal, el estado de conexión social es el vagal ___.|ventral|dorsal|simpático",
      "Que respirar despacio pueda calmar ___ de la teoría polivagal.|no depende|se deduce|es una prueba"
    ],
    tf: [
      "Que muchas personas se sientan comprendidas con la teoría polivagal no demuestra que sea correcta.|V",
      "Como la teoría polivagal está muy discutida, trabajar con el cuerpo carece de sentido.|F|El trabajo con el cuerpo no es por sí mismo polivagal ni depende de esa teoría.",
      "Los críticos señalan que la arritmia sinusal respiratoria no es exclusiva de los mamíferos.|V",
      "La ventana de tolerancia puede medirse con un registro del pulso.|F|Es una metáfora útil para hablar y ajustar el ritmo. Nadie puede leerla en un aparato."
    ],
    q: [
      "Un superviviente de un accidente laboral dice: «Tengo el vago dorsal bloqueado». ¿Qué respuesta es más ajustada?|«Lo que notas es real, esa teoría se discute»|«Ese nervio está averiado y hay que activarlo»|«Lo que dices es falso, no te ocurre nada»|Valida la experiencia sin dar por buena una explicación muy discutida, y permite seguir trabajando.",
      "¿Qué postura sobre la teoría polivagal es más ajustada en enero de 2027?|Sus bases biológicas están muy discutidas|Sus bases biológicas están demostradas|Sus críticos han retirado las objeciones|El debate sigue abierto, aunque las objeciones afectan a los cimientos biológicos de la teoría.",
      "¿Qué objetan los críticos al uso de la arritmia sinusal respiratoria como medida del tono vagal?|Que cambia con la forma de respirar|Que aparece solo tras un trauma|Que es exclusiva de los mamíferos|Solo refleja en parte el tono vagal, y tampoco es exclusiva de los mamíferos.",
      "¿Qué respondió Porges en 2026 a sus críticos?|Que atacan una reconstrucción ajena|Que su teoría es solo una metáfora|Que renuncia a la idea de jerarquía|Sostiene que critican algo que no es su teoría. Su respuesta se cita aquí por fuentes secundarias."
    ],
    inc: [
      "Sobre lo que queda en pie|Sentirse a salvo ayuda solo si la teoría es cierta|El tono de voz importa al hablar con la persona|La ventana de tolerancia sirve para ajustar el ritmo|Que sentirse a salvo ayude a pensar, aprender y hablar no depende de la teoría polivagal."
    ],
    seq: [],
    cls: [
      "Estados según la teoría polivagal (discutida)|Vagal ventral: conexión social; calma|Simpático: movilización; lucha o huida|Vagal dorsal: desconexión; colapso"
    ] }
] },
{ n: 11, t: "Crecer con miedo", cap: 4, pir: "baja", mods: [
  { t: "Adversidad infantil y salud",
    tip: "Felitti et al. (1998) hallaron una relación gradual: a más experiencias adversas en la infancia, más factores de riesgo y más enfermedades. La puntuación ACE suma tipos de adversidad, pero no recoge edad, duración, intensidad, apoyo ni significado. La adversidad puede influir por vías biológicas y también por el sueño, el tabaco, los ingresos o el acceso al médico.",
    v: [
      "ACE=Experiencias adversas en la infancia, como maltrato, negligencia o violencia en casa",
      "Puntuación ACE=Suma de los tipos de adversidad vividos en la infancia",
      "Felitti et al. (1998)=Trabajo que popularizó las siglas ACE",
      "Hughes et al. (2017)=Metaanálisis que comparó cuatro o más adversidades con ninguna",
      "Incrustación biológica=Influencia de lo vivido pronto en los sistemas del cuerpo en desarrollo",
      "Carga alostática=Desgaste por una respuesta de estrés que se repite o no se apaga",
      "Relación gradual=A más adversidades declaradas, más factores de riesgo y enfermedades",
      "Caminos menos directos=Dormir peor, fumar más, ganar menos o acudir menos al médico"
    ],
    g: [
      "La puntuación ACE suma ___ de adversidad.|tipos|años|síntomas",
      "En Hughes et al. (2017), la asociación era más ___ con la inactividad física y el sobrepeso.|débil|fuerte|dudosa",
      "El desgaste por un estrés que no se apaga se llama carga ___.|alostática|adaptativa|genética",
      "Danese y McEwen (2012) hablan de incrustación ___.|biológica|psicológica|cultural",
      "Antes de pasar un cuestionario sobre la infancia hay que saber qué ___ se puede ofrecer.|ayuda|diagnóstico|pronóstico"
    ],
    tf: [
      "Dos personas con la misma puntuación ACE pueden haber vivido historias muy diferentes.|V",
      "Una puntuación ACE de 3 indica que la adversidad duró tres años.|F|Suma tipos de adversidad. No informa de la duración.",
      "Que recuerdos y registros identifiquen en parte a personas distintas demuestra que los adultos mienten.|F|No significa que mientan. Son fuentes que captan en parte a personas diferentes.",
      "La asociación con el consumo problemático de sustancias y con la violencia fue de las más fuertes.|V"
    ],
    q: [
      "A un joven de 24 años le entregan en la sala de espera una hoja sobre su infancia, sin explicación, y la deja en blanco. ¿Qué faltó?|Explicar para qué se pregunta|Sumar de nuevo su puntuación|Insistir en que la rellenara|Antes hay que aclarar para qué se hace, quién verá la respuesta y qué ayuda se puede ofrecer.",
      "Carmen, de 50 años, y Dani, de 24, tienen un 3 en ACE. ¿Qué se sabe de ellos solo con ese número?|Que vivieron tres tipos de adversidad|Que la sufrieron a la misma edad|Que contaron con un apoyo parecido|La puntuación trata igual historias muy diferentes y no informa de la edad, la duración ni el apoyo.",
      "¿Qué idea expresa la incrustación biológica?|Que lo temprano influye en sistemas en desarrollo|Que la adversidad cambia la secuencia del ADN|Que la salud adulta queda fijada en la infancia|Danese y McEwen se refieren a los sistemas nervioso, hormonal e inmunitario mientras se desarrollan.",
      "¿Por qué es difícil aislar el efecto biológico directo de la adversidad?|Porque se mezcla con hábitos e ingresos|Porque solo se ha estudiado en animales|Porque los grupos grandes no muestran patrón|Quien creció con miedo puede dormir peor, fumar más o tener menos ingresos, y todo eso influye en la salud."
    ],
    inc: [
      "Sobre las experiencias adversas en la infancia|Solo incluyen el maltrato físico y sexual|Se consideran un asunto de salud pública|Pueden incluir la violencia entre los adultos del hogar|Incluyen también la negligencia y otros problemas graves en el hogar."
    ],
    seq: [],
    cls: [
      "Qué recoge la puntuación ACE|La recoge: número de tipos de adversidad vividos|No la recoge: duración; edad; apoyo recibido; intensidad; significado"
    ] },
  { t: "Crecimiento, pubertad y envejecimiento",
    tip: "Un entorno muy adverso puede asociarse a una talla baja con déficit reversible de hormona del crecimiento. El cuerpo responde cuando el cuidado mejora, aunque el perímetro de la cabeza se recupera menos. La pubertad más temprana se asoció a la amenaza y no a la privación. Ni la talla baja ni la pubertad temprana demuestran maltrato, y los telómeros no dicen cuánto ha envejecido alguien.",
    v: [
      "Talla baja por estrés=Retraso del crecimiento ligado al entorno, con déficit hormonal reversible",
      "Skuse et al. (1996)=Describieron un déficit de hormona del crecimiento en entornos con estrés",
      "Enanismo psicosocial=Nombre antiguo que conviene evitar ante las familias",
      "Perímetro craneal=Medida con la recuperación menos completa tras la adopción",
      "Telómero=Extremo protector del cromosoma, que se acorta con la edad",
      "Colich et al. (2020)=Metaanálisis que separó amenaza y privación al estudiar la pubertad",
      "Noll et al. (2017)=Siguieron a chicas que habían sufrido abuso y a un grupo de comparación",
      "Calendario acelerado=Hipótesis de que el organismo madura antes en un entorno peligroso"
    ],
    g: [
      "El déficit descrito por Skuse et al. (1996) era de hormona ___.|del crecimiento|tiroidea|sexual",
      "Al salir del entorno con estrés, ese déficit ___.|revertía|persistía|aumentaba",
      "En Colich et al. (2020), la pubertad temprana se asoció a la ___.|amenaza|privación|adopción",
      "El resultado sobre los telómeros depende del ___ de medida.|método|sexo|país",
      "En el estudio de Bucarest, los niños en acogida alcanzaron una talla casi ___ en un año.|normal|inalterada|máxima"
    ],
    tf: [
      "Tras la adopción, la recuperación fue casi completa en talla y peso, pero incompleta en el perímetro craneal.|V",
      "Una talla baja en la infancia permite concluir que hubo maltrato.|F|Tiene muchas causas posibles y exige siempre una valoración pediátrica.",
      "La estabilidad del cuidado influyó en el crecimiento y en la pubertad en el estudio de Bucarest.|V",
      "Los telómeros permiten calcular cuántos años ha envejecido una persona por su infancia.|F|Son diferencias medias que dependen del método. No dan una cifra individual."
    ],
    q: [
      "Un niño de 6 años, el más bajo de su clase, llega a una familia de acogida. ¿Qué es lo más adecuado?|Valorar las causas y medir su evolución|Dar por hecho que no recuperará altura|Concluir que su talla prueba un maltrato|Muchos niños recuperan terreno con tiempo y cuidado, pero hay que estudiar las causas posibles.",
      "Una niña empieza la pubertad antes que sus compañeras. ¿Qué puede deducirse sobre su historia?|Nada seguro, influyen varios factores|Que ha vivido una situación de abuso|Que creció en un entorno de privación|La pubertad temprana depende también de la genética y la nutrición. No indica por sí misma un abuso.",
      "¿Qué tipo de adversidad se asoció a más envejecimiento celular en Colich et al. (2020)?|La amenaza, como la violencia|La privación, como la negligencia|La amenaza y la privación por igual|La privación no mostró esa asociación. Confundirlas es una trampa típica.",
      "¿Qué estatus tiene la idea de que el organismo acelera su calendario ante el peligro?|Es una hipótesis en discusión|Es un hecho probado en personas|Es una idea ya descartada|Es una interpretación posible. Se discute si la pubertad más temprana es una adaptación."
    ],
    inc: [
      "Sobre la talla baja por estrés|Se explica solo por la falta de comida|Es un cuadro concreto entre otras causas|Su déficit hormonal puede revertir|Los niños descritos comían en exceso. El retraso no se explicaba solo por la alimentación."
    ],
    seq: [],
    cls: [
      "Recuperación media tras la adopción|Casi completa: talla; peso|Incompleta: perímetro de la cabeza"
    ] },
  { t: "Inflamación, dolor y corazón",
    tip: "En promedio, la adversidad y el TEPT se asocian a algo más de inflamación, dolor crónico, síndromes somáticos funcionales y enfermedad coronaria. Son asociaciones, no causas probadas ni marcadores: la proteína C reactiva sube también con un catarro. El dolor es real siempre, un síntoma no prueba un trauma y un trauma conocido no excluye otras causas.",
    v: [
      "Proteína C reactiva (PCR)=Señal de inflamación en la sangre, poco específica",
      "Inflamación=Respuesta de defensa ante una infección o una herida",
      "Interleucina 6=Señal inflamatoria más alta en promedio tras la adversidad infantil",
      "Síndrome somático funcional=Síntomas físicos persistentes sin una lesión visible que los explique",
      "Riesgo relativo=Cuántas veces es mayor un riesgo que el del grupo de comparación",
      "Razón de riesgos (HR)=Compara el ritmo al que aparece un problema en dos grupos",
      "Edmondson et al. (2013)=Asociaron el TEPT a más enfermedad coronaria",
      "Afari et al. (2014)=Asociaron el trauma a los síndromes somáticos funcionales"
    ],
    g: [
      "La proteína C reactiva es una señal ___, que sube también con un catarro.|inespecífica|diagnóstica|hormonal",
      "Los efectos sobre la inflamación en Baumeister et al. (2016) eran ___.|pequeños|nulos|grandes",
      "La fibromialgia es un ejemplo de síndrome somático ___.|funcional|inflamatorio|infeccioso",
      "La relación entre TEPT y enfermedad coronaria ___ al tener en cuenta la depresión.|bajó|desapareció|aumentó",
      "El dolor es ___ siempre, se conozca o no su causa.|real|grave|traumático"
    ],
    tf: [
      "Una proteína C reactiva alta no permite identificar que hubo un trauma.|V",
      "Está demostrado que el trauma queda almacenado en el cuerpo y causa el dolor.|F|No debe usarse como un hecho. Los datos muestran sistemas que responden más en promedio.",
      "Decir «eso es por el trauma» sin explorar puede privar a la persona de un estudio médico.|V",
      "Al ajustar por depresión, la relación entre TEPT y enfermedad coronaria desapareció.|F|Bajó, pero se mantuvo. Solo una parte se compartía con la depresión."
    ],
    q: [
      "Una mujer de 66 años con «ansiedad por trauma» en su historia refiere una opresión nueva en el pecho. ¿Qué corresponde hacer?|Explorarla y pedir las pruebas indicadas|Atribuirla a la ansiedad ya conocida|Derivarla solo a tratamiento psicológico|Un trauma conocido no excluye otras causas. Después se puede trabajar el miedo al dolor y el sueño.",
      "Un hombre con dolor crónico pregunta si eso prueba un trauma que no recuerda. ¿Qué respuesta es correcta?|Un síntoma físico no prueba un trauma|El dolor crónico revela un trauma oculto|El dolor sin lesión visible es imaginario|El dolor es real, pero no prueba un trauma pasado. Hay muchas causas posibles.",
      "¿Qué indica que la razón de riesgos entre TEPT y enfermedad coronaria bajara al ajustar por depresión?|Que parte de la relación es compartida|Que la relación inicial era un error|Que el TEPT protege el corazón|El valor seguía por encima de 1, así que la depresión explica una parte y no toda.",
      "¿Por qué no deben compararse entre sí las cifras de dolor, obesidad y síndromes funcionales?|Parten de exposiciones distintas|Proceden de estudios en animales|Miden el mismo resultado de salud|Cada metaanálisis parte de una exposición diferente: trauma, maltrato directo o maltrato infantil."
    ],
    inc: [
      "Sobre el trauma y los síntomas físicos|La PCR sirve para detectar un trauma infantil|El dolor crónico se asocia en promedio al maltrato|La obesidad también puede elevar la PCR|La PCR es inespecífica: sube con infecciones u obesidad y no identifica un trauma."
    ],
    seq: [],
    cls: [
      "Ante un síntoma físico|Mejor decir: tu dolor es real; vamos a estudiar las causas|Mejor evitar: eso es de los nervios; eso es por el trauma y no hay que mirar más"
    ] },
  { t: "El riesgo no es un destino",
    tip: "La puntuación ACE describe grupos, pero predice mal lo que le ocurrirá a una persona: en Baldwin et al. (2021), su acierto individual quedó cerca del azar. Sirve para abrir una conversación, no para anunciar enfermedades ni decidir tratamientos. La resiliencia es un proceso en varios niveles, y muchos apoyos dependen de decisiones colectivas, no de la voluntad.",
    v: [
      "AUC=Índice de acierto en el que 0,5 equivale al azar y 1 sería perfecto",
      "Baldwin et al. (2021)=Comprobaron que la puntuación ACE acierta mal persona a persona",
      "Anda et al. (2020)=Desaconsejaron usar la puntuación ACE para decidir sobre individuos",
      "Resiliencia=Proceso de adaptación en varios niveles, no un rasgo heroico",
      "Denckla et al. (2020)=Entienden la resiliencia como un proceso que va de la biología a la comunidad",
      "E-Risk y Dunedin=Estudios de seguimiento usados para poner a prueba la puntuación ACE",
      "Riesgo medio=Dato que describe a un grupo y no anuncia el futuro de una persona",
      "Decisiones colectivas=Vivienda estable, ingresos suficientes o una escuela segura"
    ],
    g: [
      "En Baldwin et al. (2021), la capacidad de acertar persona a persona fue ___.|pobre|excelente|nula",
      "Un AUC de 0,5 equivale al ___.|azar|acierto perfecto|error total",
      "La resiliencia se entiende como un ___ en varios niveles.|proceso|rasgo|don",
      "Con una puntuación ACE de cero ___ descartarse que alguien necesite ayuda.|no puede|debe|suele",
      "Si la violencia continúa, lo primero es que el daño ___.|pare|se mida|se explique"
    ],
    tf: [
      "Que la puntuación ACE describa bien a los grupos es compatible con que prediga mal a las personas.|V",
      "Una puntuación ACE alta permite estimar la esperanza de vida de un paciente.|F|No permite predecir la esperanza de vida, anunciar una enfermedad ni decidir un tratamiento.",
      "La resiliencia es un rasgo que unas personas tienen y a otras les falta.|F|Es un proceso en varios niveles, desde la biología hasta la comunidad.",
      "Tratar el TEPT o dormir mejor son medidas útiles también en la vida adulta.|V"
    ],
    q: [
      "Un hombre de 31 años llega asustado: «He sacado un 6 en un cuestionario ACE, voy a morirme joven». ¿Qué conviene explicarle?|Que el número no predice su futuro|Que el número confirma su pronóstico|Que su infancia no influye en la salud|Es un dato de grupo. No se niega la importancia de su infancia, pero tampoco se convierte en un destino.",
      "Un centro quiere decidir qué pacientes reciben tratamiento según su puntuación ACE. ¿Qué problema tiene?|Usa un dato de grupo con individuos|Usa un dato que no describe a grupos|Usa un dato que cambia cada semana|Anda et al. (2020) advirtieron que no debe usarse como herramienta para decidir sobre individuos.",
      "A una mujer sin vivienda estable le piden que «gestione mejor el estrés». ¿Qué error se comete?|Cargarle una tarea que no le toca|Explorar demasiado sus apoyos|Atribuir su malestar a la biología|La vivienda o los ingresos son decisiones colectivas y no dependen de su voluntad.",
      "¿Qué ilustra la comparación con el pronóstico del tiempo?|Que lo general no fija el caso concreto|Que el riesgo medio carece de utilidad|Que la adversidad se reparte al azar|Saber que abril es lluvioso ayuda a planificar una ciudad, pero no dice si lloverá un martes concreto."
    ],
    inc: [
      "Sobre la puntuación ACE|Un cero garantiza que no hace falta ayuda|Puede servir para abrir una conversación|Se asocia a peor salud en grupos grandes|Con una puntuación de cero tampoco se puede descartar que alguien necesite ayuda."
    ],
    seq: [],
    cls: [
      "Uso de una puntuación ACE alta|Se puede: abrir una conversación; describir el riesgo medio de un grupo|No se puede: anunciar una enfermedad; decidir un tratamiento; predecir la esperanza de vida"
    ] }
] },
{ n: 12, t: "La intimidad después de la violencia sexual", cap: 4, pir: "media", mods: [
  { t: "Confianza, contacto y vergüenza",
    tip: "La violencia sexual puede afectar a cualquiera y dejar huella en la confianza y el contacto. El TEPT es muy frecuente al principio, y la mejoría natural se concentra en los tres primeros meses: si los síntomas siguen después, conviene ofrecer tratamiento. Las reacciones que culpan o dudan se asocian a más TEPT, y las de apoyo, a más sensación de control.",
    v: [
      "Vergüenza=Vivencia que dice «hay algo malo en mí»",
      "Autoinculpación=Atribuirse la responsabilidad de una agresión que cometió otra persona",
      "Dworkin et al. (2023)=Describieron la evolución del TEPT en el año posterior a una agresión sexual",
      "Hailes et al. (2019)=Revisión de metaanálisis sobre los efectos del abuso sexual infantil",
      "Ullman y Peter-Hagene (2014)=Estudiaron cómo influye la reacción de los demás al contarlo",
      "Steil et al. (2011)=Estudio muy pequeño y sin control sobre la sensación de suciedad",
      "Reacción negativa=Culpar o dudar de quien cuenta una agresión",
      "Mejoría natural=Descenso de síntomas sin tratamiento, concentrado en los tres primeros meses"
    ],
    g: [
      "La mayor parte de la mejoría natural ocurre en los ___ primeros meses.|tres|nueve|doce",
      "«Fue por algo que hice» expresa ___.|autoinculpación|vergüenza|evitación",
      "Las reacciones positivas al contarlo se asociaban a una mayor sensación de ___.|control|alerta|culpa",
      "El abuso sexual infantil supone un riesgo ___, no un efecto seguro.|mayor|nulo|idéntico",
      "Un estudio de nueve personas sin grupo de control es ___, pero no demuestra eficacia.|prometedor|concluyente|definitivo"
    ],
    tf: [
      "Muchas personas mejoran tras una agresión sexual, y muchas siguen mal un año después.|V",
      "Si los síntomas siguen pasados unos meses, lo indicado es esperar, porque la mejoría natural llega tarde.|F|Casi toda la mejoría natural ocurre pronto. Conviene ofrecer tratamiento.",
      "A los hombres, a las personas LGTBIQ+ y a las mayores a veces nadie les pregunta.|V",
      "El abuso sexual infantil produce los mismos problemas en todas las personas que lo sufren.|F|Se asocia a muchos resultados, pero es un riesgo mayor y no un efecto seguro."
    ],
    q: [
      "Una mujer de 72 años que vive en una residencia cuenta una agresión y teme que no la crean. ¿Qué respuesta es adecuada?|«Yo la creo. ¿Qué necesita?»|«¿Está segura de lo que dice?»|«Cuénteme todos los detalles»|Creerla y preguntar qué necesita la apoya. Después se avisa al equipo para protegerla. No hace falta pedir detalles.",
      "Una persona con TEPT por una agresión sexual sigue igual a los siete meses. ¿Qué es lo más adecuado?|Ofrecerle ya un tratamiento|Esperar a que pase el año|Dar por cerrada la mejoría|La mejoría natural se concentra en los tres primeros meses, así que no conviene limitarse a esperar.",
      "¿En qué se diferencian la vergüenza y la autoinculpación?|Una juzga a la persona y otra sus actos|Una aparece en mujeres y otra en hombres|Una es consciente y otra es inconsciente|La vergüenza dice «hay algo malo en mí», y la autoinculpación, «fue por algo que hice».",
      "¿Qué mostró el estudio de Ullman y Peter-Hagene (2014)?|Culpar o dudar se asocia a más TEPT|Contarlo siempre reduce los síntomas|El apoyo elimina el riesgo de TEPT|No basta con contarlo: importa la reacción. Es una asociación, no una garantía ni una condena."
    ],
    inc: [
      "Sobre las reacciones tras la violencia sexual|La desconfianza aparece solo ante desconocidos|El contacto inesperado puede provocar alerta|La sensación de suciedad puede persistir|La dificultad para confiar puede aparecer incluso con quien nunca ha hecho daño."
    ],
    seq: [],
    cls: [
      "Cuando alguien lo cuenta|Mejor decir: te creo; no fue culpa tuya; qué necesitas|Mejor evitar: no sé si creerte; podrías haberlo evitado; cuéntame los detalles"
    ] },
  { t: "Deseo y respuesta sexual",
    tip: "El abuso sexual infantil se asocia tanto a la evitación como a la compulsividad sexual: no hay un efecto único. La respuesta genital puede ser refleja y no indica deseo ni consentimiento, porque la concordancia sexual suele ser incompleta. El miedo y el deseo comparten señales corporales. Una dificultad sexual merece una evaluación completa, también médica, porque no todo viene del trauma.",
    v: [
      "Evitación sexual=Apartarse del contacto íntimo para no sentir malestar",
      "Compulsividad sexual=Conducta íntima que la persona vive como fuera de su control",
      "Concordancia sexual=Grado en que coinciden la respuesta genital y la excitación sentida",
      "Respuesta genital refleja=Reacción física que puede darse sin deseo y con miedo",
      "Vaillancourt-Morel et al. (2015)=Hallaron evitación y también compulsividad tras el abuso infantil",
      "Pulverman et al. (2018)=Revisión que halló sobre todo problemas de deseo y de excitación",
      "Yehuda et al. (2015)=Propusieron que el TEPT pesa más que la exposición en la disfunción sexual",
      "Heim et al. (2013)=Estudio pequeño sobre la corteza somatosensorial de mujeres con abuso previo"
    ],
    g: [
      "El abuso infantil se asoció a la evitación y a la ___ sexual.|compulsividad|concordancia|indiferencia",
      "La concordancia entre respuesta genital y excitación sentida es a menudo ___.|incompleta|perfecta|inversa",
      "Una respuesta física ___ indica consentimiento.|nunca|siempre|a veces",
      "El deseo y el miedo comparten señales ___, como el corazón rápido.|corporales|verbales|genéticas",
      "Si hay dolor en las relaciones, no se debe ___.|aguantar|consultar|explorar"
    ],
    tf: [
      "Algunas personas no notan cambios en su vida sexual después de una agresión.|V",
      "Una respuesta física durante una agresión indica que una parte de la persona lo deseaba.|F|Puede ser un reflejo, también con miedo. No indica deseo ni consentimiento.",
      "Según Yehuda et al. (2015), en la disfunción sexual pesa más la exposición al trauma que el TEPT.|F|Propusieron lo contrario: pesaría más el TEPT que la exposición en sí.",
      "El cansancio, la depresión o algunos fármacos también pueden cambiar el deseo.|V"
    ],
    q: [
      "Un hombre de 35 años se culpa porque su cuerpo reaccionó durante los abusos que sufrió. ¿Qué conviene explicarle?|Que fue un reflejo y no un deseo|Que esa reacción es imposible|Que conviene no volver a hablarlo|La respuesta genital puede ser refleja. Nombrarlo con sencillez puede aliviar la vergüenza.",
      "Una mujer nota alarma en un momento íntimo buscado y seguro. ¿Qué explicación es razonable, aunque no probada en cada caso?|Lee como peligro señales compartidas|Ha dejado de querer a su pareja|Ha perdido la sensibilidad corporal|El corazón rápido o la respiración agitada aparecen con el miedo y con el deseo.",
      "¿Qué permite afirmar el estudio de Heim et al. (2013)?|Una diferencia media en un grupo pequeño|Una pérdida de sensibilidad en cada mujer|Una causa probada de los problemas sexuales|No permite decir que la sensibilidad se haya perdido ni explica las dificultades de una persona concreta.",
      "Una paciente con antecedentes de abuso consulta por dolor en las relaciones. ¿Qué es lo indicado?|Una evaluación completa, también médica|Una terapia del trauma como única medida|Una pauta de exposición pese al dolor|No todo viene del trauma. Hay causas médicas posibles, y el dolor no se debe aguantar."
    ],
    inc: [
      "Sobre los cambios en la vida sexual|La falta de cambios desmiente lo ocurrido|Pueden tomar direcciones opuestas|No describen por igual a cada superviviente|Ninguna forma de reaccionar demuestra ni desmiente lo ocurrido."
    ],
    seq: [],
    cls: [] },
  { t: "La pareja también lo nota",
    tip: "Los síntomas de TEPT se asocian a más conflictos y a más malestar en la pareja, con correlaciones pequeñas o moderadas y dirección poco clara. La pareja no tiene la culpa ni la obligación de curar. El TEPT puede explicar irritabilidad, pero no justifica insultos, control ni presión sexual. Si hay violencia, la prioridad es la seguridad y la terapia conjunta no es adecuada.",
    v: [
      "Correlación=Índice de −1 a 1 que mide la relación entre dos variables",
      "Taft et al. (2011)=Relacionaron los síntomas de TEPT con los conflictos de pareja",
      "Lambert et al. (2012)=Estudiaron el malestar de la pareja de quien tiene TEPT",
      "Monson et al. (2012)=Ensayo de terapia cognitivo-conductual de pareja para el TEPT",
      "Dirección poco clara=El TEPT puede desgastar la relación, o esta dificultar la mejoría",
      "Presión sexual=Insistir hasta que la otra persona cede",
      "Dos extremos que aíslan=Querer saberlo todo o dejar de preguntar para siempre",
      "Prioridad con violencia=Seguridad antes que cualquier trabajo conjunto"
    ],
    g: [
      "Las correlaciones entre TEPT y problemas de pareja son pequeñas o ___.|moderadas|nulas|perfectas",
      "El TEPT puede explicar la irritabilidad, pero no ___ el control.|justifica|acompaña|precede",
      "Cada miembro intenta protegerse y, sin ___, alimenta el problema.|querer|mentir|ceder",
      "Escuchar a la pareja no exige conocer los ___.|detalles|síntomas|límites",
      "La terapia conjunta no es adecuada si hay ___.|violencia|tristeza|desacuerdo"
    ],
    tf: [
      "Muchas parejas se llevan bien a pesar de los síntomas de TEPT.|V",
      "Los datos demuestran que el TEPT es la causa de los conflictos de pareja.|F|La dirección no está clara: una relación tensa también puede dificultar la mejoría.",
      "La pareja de una persona con TEPT puede necesitar apoyo propio.|V",
      "Una historia de trauma en quien agrede obliga a la pareja a quedarse y comprender.|F|No obliga a nadie a quedarse. Si hay violencia, la prioridad es la seguridad."
    ],
    q: [
      "Leire sufrió una agresión. Cuando se tensa, su pareja, Sofía, se va a otra habitación para no molestar, y Leire lo vive como un abandono. ¿Qué propone la terapeuta?|Acordar una frase y una distancia|Evitar hablar de esos momentos|Pedir a Leire que lo cuente todo|Cada una explica qué intenta hacer, y acuerdan una señal que evita malinterpretarse.",
      "Uno de los miembros tiene TEPT y el otro refiere golpes y control. ¿Qué es prioritario?|Valorar el riesgo y proteger|Comenzar terapia de pareja|Tratar antes solo el TEPT|El TEPT no justifica la violencia, y lo que se dice en una sesión conjunta puede tener consecuencias en casa.",
      "Ante una caricia, una persona con TEPT se aparta. ¿Qué frase ayuda a la pareja a entenderlo?|«Me he asustado. No es por ti»|«Ya deberías saber lo que pasa»|«No vuelvas a acercarte nunca»|Nombra el susto y evita que el gesto se lea como un rechazo.",
      "¿Cómo debe valorarse el ensayo de Monson et al. (2012)?|Como favorable, pero de tamaño reducido|Como concluyente para todas las parejas|Como prueba de que dañó la relación|Mejoraron los síntomas y la satisfacción de la persona con TEPT, pero es un solo ensayo con 40 parejas."
    ],
    inc: [
      "Sobre la pareja de quien tiene TEPT|Tiene la obligación de curar los síntomas|Puede sentirse triste, enfadada o sola|Puede mostrar más malestar propio|La pareja no tiene la culpa de los síntomas ni la obligación de curarlos."
    ],
    seq: [],
    cls: [
      "TEPT y convivencia|El TEPT puede explicarlo: sobresalto; irritabilidad; apartarse ante una caricia|El TEPT no lo justifica: control; insultos; presión sexual"
    ] },
  { t: "Recuperar la intimidad",
    tip: "Recuperar la intimidad no es una obligación ni la prueba de estar bien, y la meta la pone la persona. Tratar el TEPT no mejoró por sí solo los problemas sexuales, así que conviene preguntar por ellos. El recorrido de cinco pasos, de la seguridad al deseo, es orientativo. El consentimiento se renueva siempre, y retroceder no es fracasar.",
    v: [
      "Consentimiento renovable=Acuerdo que vale para cada momento y que se puede retirar siempre",
      "Pausa pactada=Palabra o gesto acordado que detiene el contacto sin reproches",
      "Contacto sin meta=Caricias acordadas que no tienen que llevar a nada más",
      "Estudio piloto=Primer ensayo, pequeño, que prueba si una idea es viable",
      "O'Driscoll y Flanagan (2016)=Hallaron un efecto casi nulo de tratar el TEPT en los problemas sexuales",
      "Meston et al. (2013)=Estudiaron la escritura guiada sobre el efecto en la sexualidad",
      "Brotto et al. (2012)=Piloto de atención plena o terapia cognitivo-conductual con 20 mujeres",
      "Diferencia media estandarizada=Medida del efecto que se lee de forma parecida a la d"
    ],
    g: [
      "Tratar el TEPT tuvo un efecto casi ___ en los problemas sexuales.|nulo|completo|perjudicial",
      "Un sí vale para ese momento y se puede ___ sin explicaciones.|retirar|exigir|anticipar",
      "En Meston et al. (2013) ayudó más escribir sobre el efecto en la ___.|sexualidad|memoria|infancia",
      "El primer paso del recorrido, sin el que no se pasa a lo demás, es la ___.|seguridad|palabra|caricia",
      "Los ensayos sobre estas ayudas se han hecho sobre todo con ___.|mujeres|hombres|mayores"
    ],
    tf: [
      "Hay quien prefiere no tener pareja, y eso no indica que la recuperación haya fallado.|V",
      "Al tratar con éxito el TEPT, los problemas sexuales se resuelven solos.|F|O'Driscoll y Flanagan (2016) hallaron un efecto casi nulo. Conviene preguntar y tratarlos aparte.",
      "Haber dicho que sí ayer compromete a aceptar hoy el mismo gesto.|F|El consentimiento es renovable: vale para cada momento y se puede retirar.",
      "Un aniversario o un olor pueden devolver la alarma unos días sin que eso sea un fracaso.|V"
    ],
    q: [
      "Una mujer de 48 años termina con éxito una terapia para el TEPT, pero evita el contacto con su marido. ¿Qué conviene hacer?|Preguntarle si quiere trabajarlo|Esperar a que se arregle solo|Indicarle que debe retomarlo|Tratar el TEPT puede no bastar. Se pregunta con respeto, y ella decide si quiere abordarlo.",
      "Una pareja ha pactado una palabra de pausa, y él detiene el contacto cada vez que la oye. ¿Por qué ayuda?|Acercarse da menos miedo si es fácil parar|Evita tener que hablar de los límites|Permite terminar antes todos los pasos|La pausa pactada detiene todo sin reproches y devuelve control a la persona.",
      "¿Cómo debe interpretarse la investigación sobre ayudas específicas para la intimidad?|Prometedora, con estudios pequeños|Concluyente, con ensayos grandes|Desfavorable, con malos resultados|Los trabajos de Meston et al. y Brotto et al. invitan a investigar más, no a prometer resultados.",
      "¿Qué caracteriza al recorrido de cinco pasos hacia la intimidad?|Es orientativo y de ritmo propio|Es un protocolo de orden fijo|Es una prueba de recuperación|Cada persona decide el ritmo, el orden y si quiere hacerlo."
    ],
    inc: [
      "Sobre la intimidad tras la violencia sexual|La meta es volver a ser quien se era antes|Las dificultades no son universales ni definitivas|Retroceder algunos días no equivale a fracasar|No consiste en volver a ser quien se era. La meta la pone la persona."
    ],
    seq: [
      "Recorrido orientativo hacia la intimidad (cada persona decide ritmo y orden)|Seguridad>Cuerpo propio>Palabras>Contacto sin meta>Deseo"
    ],
    cls: [] }
] }
);

// SAIMAP Psicología · Neurociencia del trauma · Unidades 13–16
window.COURSE.units.push(
{ n: 13, t: "Tratamientos y cambios en el cerebro", cap: 5, pir: "alta", mods: [
  { t: "Qué funciona",
    tip: "El tratamiento de elección del TEPT es la psicoterapia centrada en el trauma: exposición prolongada, procesamiento cognitivo o EMDR, antes que los fármacos. Un tamaño del efecto solo se entiende si se sabe con qué se comparó. La lista de espera agranda los efectos, así que superar más a ese grupo no demuestra superioridad sobre otra terapia. Eficaz tampoco significa infalible.",
    v: [
      "Psicoterapia centrada en el trauma=Trabaja de forma directa con el recuerdo, con su significado o con ambos",
      "Exposición prolongada=TCC que ayuda a acercarse poco a poco a lo que se evita",
      "Terapia de procesamiento cognitivo=TCC que revisa ideas que dejó el trauma, como «fue culpa mía»",
      "EMDR=La persona atiende al recuerdo mientras sigue un estímulo, como la mano del terapeuta",
      "Diferencia de medias estandarizada=Cuánto se separan dos grupos, expresado en una unidad común",
      "Lista de espera=Grupo que aún no recibe tratamiento y que agranda los efectos al compararse con él",
      "Signo negativo en la DME=En los ensayos de esta unidad, indica menos síntomas",
      "Comparación directa=Lo que hace falta para saber si una terapia supera a otra"
    ],
    g: [
      "La guía estadounidense de 2023 recomienda la psicoterapia centrada en el trauma ___ los fármacos.|antes que|después de|solo junto a",
      "La terapia que revisa ideas como «fue culpa mía» es la de ___.|procesamiento cognitivo|exposición prolongada|exposición narrativa",
      "Comparar una terapia con una lista de espera tiende a ___ su efecto.|agrandar|reducir|anular",
      "En niños y jóvenes, los mejores resultados los obtuvo la ___ centrada en el trauma.|TCC individual|terapia EMDR|autoayuda guiada",
      "La exposición prolongada y el procesamiento cognitivo pertenecen a la familia de la ___.|TCC|EMDR|NET"
    ],
    tf: [
      "Lewis et al. (2020) sitúan en primera línea tanto la TCC centrada en el trauma como EMDR.|V",
      "Como EMDR obtuvo la mayor diferencia frente a la lista de espera, quedó demostrado que supera a la TCC.|F|Para saberlo habría que enfrentarlas entre sí. Las dos cifras se calculan frente a personas que esperaban.",
      "En militares, muchas personas siguen con síntomas después de un tratamiento eficaz.|V",
      "Los ISRS son el tratamiento de primera elección del TEPT, y la psicoterapia se reserva para cuando fallan.|F|Es la trampa típica: la psicoterapia centrada en el trauma va antes que los fármacos."
    ],
    q: [
      "Andrés, conductor de autobús, no conduce desde un accidente y pide ayuda. ¿Qué actuación de su psicóloga encaja mejor con la evidencia?|Ofrecerle dos terapias con buena evidencia y que elija|Proponerle un ISRS y dejar la terapia para más adelante|Aplicarle EMDR sin más opciones por tener la cifra mayor|Hay varias psicoterapias de primera línea y elegir forma parte del tratamiento. La cifra mayor no prueba superioridad.",
      "Una DME negativa de un tratamiento frente a la lista de espera, en Mavranezouli et al. (2020), significa que…|los tratados tienen menos síntomas|los tratados empeoran en promedio|los dos grupos acaban igualados|El signo negativo indica menos síntomas en el grupo tratado, no un empeoramiento.",
      "¿Qué le falta a una persona en lista de espera y ayuda a explicar que los efectos parezcan mayores?|La expectativa de mejora|El diagnóstico de TEPT|La medida de los síntomas|Quien espera no recibe atención, ni explicación, ni expectativa de mejora.",
      "¿Qué tienen en común las psicoterapias centradas en el trauma, aunque sus nombres compitan?|Trabajan el recuerdo o su significado|Requieren movimientos oculares|Evitan hablar de lo que ocurrió|Comparten explicar qué ocurre, regular la activación, acercarse al recuerdo y revisar significados."
    ],
    inc: [
      "Sobre la eficacia de los tratamientos del TEPT|Si la terapia no basta, es que la persona no se esforzó|La autoayuda con apoyo profesional superó a la lista de espera|EMDR ayudó a niños y jóvenes, aunque en menor grado que la TCC|Que una terapia no baste no habla mal de quien la hizo. Obliga a revisar el plan y las otras opciones."
    ],
    seq: [],
    cls: [
      "¿Primera línea o no?|Psicoterapias de elección: exposición prolongada; procesamiento cognitivo; EMDR|Desaconsejado por la guía de 2023: benzodiacepinas; cannabis"
    ] },
  { t: "Qué cambia en el cerebro",
    tip: "Todo aprendizaje modifica conexiones, y la terapia es un aprendizaje. Los estudios describen cambios medios, como menos actividad en la amígdala y la ínsula, pero son pocos, pequeños y casi sin grupos de comparación. Ninguna imagen dice si una persona ha mejorado ni qué terapia elegir. La extinción no borra: añade un aprendizaje de seguridad, y por eso el miedo puede reaparecer sin que la terapia haya fracasado.",
    v: [
      "Extinción=Añade la asociación de que la señal ahora es segura, sin borrar la anterior",
      "Aprendizaje inhibitorio=Mecanismo propuesto para explicar por qué funciona la exposición",
      "Malejko et al. (2017)=Revisión de neuroimagen antes y después de la psicoterapia",
      "Hinojosa et al. (2024)=Echan en falta estudios de antes y después con un grupo sin terapia",
      "Craske et al. (2014)=Explican la exposición por un aprendizaje nuevo y no por «gastar» el miedo",
      "Ínsula=Participa en percibir el estado del cuerpo",
      "Hipocampo=Participa en situar los recuerdos en su contexto",
      "Cingulada anterior dorsal=Participa en la alerta y en el manejo de conflictos"
    ],
    g: [
      "Tras la psicoterapia, el patrón medio más repetido en la amígdala es ___ actividad.|menos|más|igual",
      "En la revisión de Malejko, el hipocampo aparece de media con ___ actividad tras la terapia.|más|menos|nula",
      "Practicar la exposición en varios ___ ayuda a que lo aprendido se sostenga.|contextos|fármacos|escáneres",
      "Según Craske, la exposición funcionaría por aprendizaje ___.|inhibitorio|sensorial|vicario",
      "Los cambios cerebrales publicados tras la terapia son ___ de grupo.|medias|causas|diagnósticos"
    ],
    tf: [
      "Sin un grupo de comparación no se sabe si el cambio cerebral viene de la terapia o del paso del tiempo.|V",
      "La exposición eficaz borra el recuerdo del miedo, y por eso este no puede reaparecer.|F|La extinción añade un aprendizaje de seguridad. El miedo puede volver en otro lugar o en una mala época.",
      "La resonancia funcional con tareas cambia bastante al repetirla en la misma persona.|V",
      "Si la cingulada dorsal participa en la alerta, su actividad media baja siempre tras la mejoría.|F|En la revisión de Malejko aparece más activa. El esquema «menos alarma» se queda corto."
    ],
    q: [
      "Leila terminó su terapia y vuelve a coger el metro, pero un frenazo la asusta. Pregunta si una resonancia dirá que está curada. ¿Qué conviene responderle?|Que mire su sueño y su vida diaria|Que la resonancia lo confirmará|Que el susto indica un fracaso|Ninguna imagen comprueba la mejoría de una persona. Se mide en síntomas, funcionamiento y valoración propia.",
      "¿Por qué es prematuro concluir que tras la terapia «la alarma baja y el contexto vuelve»?|Porque hay estudios escasos y pequeños|Porque la terapia no cambia el cerebro|Porque se ha demostrado lo contrario|Es una hipótesis razonable, pero faltan muestras grandes y grupos de comparación.",
      "Una persona mejora con exposición y meses después siente miedo en un lugar nuevo. ¿Cómo se explica mejor?|La asociación antigua sigue ahí|El tratamiento fue inadecuado|El recuerdo se había borrado|La extinción compite con el miedo sin borrarlo, así que puede reaparecer en otro contexto.",
      "¿Qué frase dirigida a un paciente es más fiel a los datos?|«Tu alarma puede aprender otra cosa»|«La terapia va a reconectar tu cerebro»|«El escáner mostrará que te has curado»|Hablar de aprendizaje respeta lo que se sabe. Prometer una «reconexión» visible va más allá de los datos."
    ],
    inc: [
      "Sobre los cambios cerebrales tras la terapia|Un escáner permite elegir la terapia de cada paciente|La ínsula aparece de media menos activa tras la terapia|Las señales que anticipen la respuesta siguen en estudio|Ninguna prueba de imagen sirve hoy para elegir terapia ni para comprobar la mejoría de una persona."
    ],
    seq: [],
    cls: [
      "Cambio medio tras la psicoterapia (Malejko et al., 2017)|Menos actividad: amígdala; ínsula|Más actividad: cingulada anterior dorsal; hipocampo"
    ] },
  { t: "Fármacos, aparatos y novedades",
    tip: "Los ISRS tienen un efecto medio pequeño en el TEPT, calculado habitualmente frente a placebo, y pueden ser útiles en algunos casos. Los pauta y los retira un médico. La terapia asistida con MDMA no estaba autorizada en Estados Unidos en enero de 2027, y su gran problema es el enmascaramiento. La estimulación magnética y el bloqueo del ganglio estrellado siguen en estudio. Ante una novedad conviene preguntar con qué se comparó, en quién, si se ha repetido y cuánto duró.",
    v: [
      "ISRS=Grupo de antidepresivos al que pertenecen la paroxetina y la sertralina",
      "Venlafaxina=Antidepresivo de un grupo cercano al de la sertralina, también usado en el TEPT",
      "MDMA=Sustancia psicoactiva probada en ensayos dentro de un programa de psicoterapia",
      "Enmascaramiento=Que los participantes no sepan qué tratamiento reciben en un ensayo",
      "FDA=Agencia estadounidense del medicamento",
      "Estimulación magnética transcraneal=Pulsos magnéticos sobre una zona de la cabeza, sin cirugía",
      "Bloqueo del ganglio estrellado=Inyección de anestésico en un grupo de nervios del cuello",
      "Placebo=Comparación habitual en ensayos con fármacos, que ya produce cierta mejoría"
    ],
    g: [
      "Hoskins et al. (2021) hallaron que los ISRS tienen en el TEPT un efecto medio ___.|pequeño|grande|nulo",
      "La guía estadounidense de 2023 se pronuncia en contra de las ___ para el TEPT.|benzodiacepinas|psicoterapias|exposiciones",
      "El problema principal de los ensayos con MDMA es el ___.|enmascaramiento|abandono masivo|coste económico",
      "La estimulación magnética mostró un efecto positivo sobre la corteza prefrontal dorsolateral ___.|derecha|izquierda|bilateral",
      "En agosto de 2024, la FDA ___ la terapia asistida con MDMA.|rechazó|autorizó|aplazó"
    ],
    tf: [
      "En el ensayo de Mitchell et al. (2023), los síntomas bajaron también en el grupo de placebo con terapia, aunque menos que con MDMA.|V",
      "El efecto de los ISRS y el de las psicoterapias frente a lista de espera se pueden comparar sin más.|F|Los fármacos suelen compararse con un placebo, que ya produce cierta mejoría. La comparación no es equivalente.",
      "Un fármaco con un efecto medio pequeño puede ser útil para quien además sufre una depresión.|V",
      "El bloqueo del ganglio estrellado tiene ya el mismo respaldo que la exposición prolongada.|F|Hay un resultado favorable frente a una intervención simulada, pero todavía faltan datos."
    ],
    q: [
      "Tomás, bombero jubilado, pide la inyección en el cuello que ha leído en la prensa. Nunca completó una terapia centrada en el trauma. ¿Qué haría bien su psiquiatra?|Informarle y ofrecer antes esa terapia|Darle la inyección por ser más reciente|Quitar importancia a lo que ha leído|Se puede atender su interés sin venderlo ni despreciarlo, y ofrecer primero lo que más pruebas tiene.",
      "¿Por qué el fallo del enmascaramiento complica los ensayos con MDMA?|Porque influye en lo que se espera y se cuenta|Porque impide que haya un grupo con placebo|Porque hace que nadie mejore durante el ensayo|Casi todos adivinan qué han tomado, y eso influye en sus expectativas y en lo que informan.",
      "Un titular anuncia una técnica que «elimina el TEPT». ¿Qué pregunta ayuda más a situarlo?|Con qué se ha comparado|En qué año se inventó|Cuánto cuesta el aparato|También importa cuántas personas participaron, si otro equipo lo repitió y cuánto duró la mejoría.",
      "Una paciente que toma sertralina se encuentra mejor y quiere dejarla. ¿Qué es lo adecuado?|Consultarlo con su médico|Dejarla en cuanto esté bien|Cambiarla por su cuenta|Un fármaco lo pauta, lo cambia y lo retira un médico. No conviene empezarlo ni dejarlo por cuenta propia."
    ],
    inc: [
      "Sobre fármacos y novedades|Tomar MDMA fuera de un ensayo es un tratamiento|La guía de 2023 se pronuncia contra el cannabis|Los estudios de estimulación magnética son pequeños|La MDMA se ha probado en ensayos, con personal entrenado. Fuera de ellos no es un tratamiento."
    ],
    seq: [],
    cls: [
      "Tipo de opción|Fármaco estudiado en el TEPT: paroxetina; sertralina; venlafaxina|Técnica en investigación: estimulación magnética transcraneal; bloqueo del ganglio estrellado"
    ] },
  { t: "Trabajar con el cuerpo y elegir bien",
    tip: "Tiene sentido incluir el cuerpo en la terapia, sin aceptar por ello que el trauma esté «almacenado» en los músculos ni que la teoría polivagal sea cierta. Somatic Experiencing, biofeedback y yoga no tienen hoy el respaldo de las terapias de primera línea. Para elegir cuentan la evidencia, las preferencias, la disponibilidad y la seguridad. Desconfía de las promesas, los escáneres y la búsqueda de recuerdos ocultos.",
    v: [
      "Somatic Experiencing=Método que dirige la atención a las sensaciones corporales",
      "Biofeedback de variabilidad cardiaca=Ver en pantalla cómo cambia el tiempo entre latidos y respirar despacio",
      "Yoga=Posible complemento en el TEPT, con datos limitados",
      "Consentimiento informado=Saber qué se propone, qué alternativas hay y que se puede parar",
      "Preferencias=Criterio de elección que recoge lo que la persona quiere y se ve capaz de hacer",
      "Disponibilidad=Criterio de elección que atiende a lo que la persona tiene de verdad a su alcance",
      "Promesa de curación=Señal de alarma: garantizar un resultado en pocas sesiones",
      "Medir los síntomas=Buena práctica que permite cambiar a tiempo si no hay mejoría"
    ],
    g: [
      "El ensayo de Brom et al. (2017) comparó Somatic Experiencing con ___.|una lista de espera|la terapia EMDR|un placebo farmacológico",
      "Respirar despacio puede ayudar ___ la teoría polivagal no se sostenga.|aunque|porque|siempre que",
      "Hoy, el yoga se considera en el TEPT un posible ___.|complemento|sustituto|diagnóstico",
      "Insistir en «recuperar» lo que la persona no recuerda puede ___ hechos que no ocurrieron.|sugerir|borrar|descartar",
      "Los criterios para elegir son evidencia, preferencias, disponibilidad y ___.|seguridad|novedad|rapidez"
    ],
    tf: [
      "Una terapia excelente a la que la persona no puede acudir no le sirve.|V",
      "Que una técnica corporal alivie demuestra que el trauma estaba almacenado en los músculos.|F|Es una imagen que no debe tomarse al pie de la letra. El alivio no prueba esa explicación.",
      "Que un profesional reconozca los límites de su método es una buena señal.|V",
      "Pedir un escáner cerebral antes de empezar es un signo de rigor en el tratamiento del trauma.|F|Ninguna imagen diagnostica un trauma en una persona. Exigirla y cobrarla es un mal comienzo."
    ],
    q: [
      "Iván visita dos centros tras una agresión. ¿Qué detalle de uno de ellos indica mejor una práctica fiable?|Mide los síntomas y revisa el plan|Ofrece un bono con resultado seguro|Empieza con un mapa cerebral|Medir permite cambiar a tiempo. Garantizar resultados o vender un mapa cerebral son señales de alarma.",
      "¿Qué limita las conclusiones del ensayo de Somatic Experiencing de Brom et al. (2017)?|La comparación poco exigente|La ausencia total de mejoría|El uso de un fármaco añadido|Mejoró los síntomas frente a una lista de espera, y hay pocos ensayos.",
      "Una paciente dice que tiene una laguna y pregunta si su terapeuta debe «sacarle» el recuerdo. ¿Qué haría un profesional prudente?|Ni descartar ni sugerir nada|Insistir hasta que aparezca|Afirmar que nada ocurrió|Insistir puede sugerir hechos que no ocurrieron. Negarlos tampoco tiene fundamento.",
      "Tras varios meses, un tratamiento no ayuda. ¿Cuál es la pregunta correcta?|Qué hay que ajustar en el plan|Qué ha hecho mal el paciente|Qué recuerdo está ocultando|Cuando no funciona se revisa el plan. Culpar al paciente es una señal de alarma."
    ],
    inc: [
      "Sobre el trabajo con el cuerpo|Trabajar con el cuerpo exige aceptar la teoría polivagal|El biofeedback cardiaco cuenta todavía con pocos estudios|El trauma puede notarse como tensión y mal dormir|Respirar despacio puede ayudar aunque la teoría polivagal no se sostenga. Son cosas distintas."
    ],
    seq: [],
    cls: [
      "Señales para elegir un tratamiento|Buena señal: explica alternativas; dice sus límites; pregunta por tu ritmo; mide si mejoras|Señal de alarma: garantiza la curación; vende un escáner; insiste en recuerdos ocultos; culpa si no funciona"
    ] }
] },
{ n: 14, t: "Ordenar lo vivido", cap: 5, pir: "baja", mods: [
  { t: "Por qué contar ayuda",
    tip: "Un relato aporta un antes, un durante y un después. Podría ayudar a unir la huella sensorial con su contexto (Brewin) o a revisar significados que mantienen la amenaza (Ehlers y Clark). Son hipótesis razonables, no mecanismos demostrados. En Adler (2012) creció la agencia y no la coherencia, y ese aumento llegó antes que la mejoría, lo que no basta para llamarlo causa.",
    v: [
      "Representación dual=Teoría según la cual un suceso deja una huella sensorial y otra contextual",
      "Huella sensorial=Imágenes, sonidos y sensaciones que se viven como si ocurrieran ahora",
      "Huella contextual=Dice dónde, cuándo y en qué orden ocurrió algo",
      "Ehlers y Clark (2000)=Proponen que el TEPT se mantiene por una sensación de amenaza actual",
      "Agencia=Sentirse alguien que decide y actúa en su propia vida",
      "Coherencia narrativa=Grado de orden y conexión entre las partes de una historia",
      "Adler (2012)=Estudio pequeño de relatos escritos por personas en terapia",
      "Stephens et al. (2010)=Hallaron acoplamiento entre cerebros de quien cuenta y quien comprende"
    ],
    g: [
      "Según Brewin, las imágenes irrumpen cuando la huella sensorial está mal unida a la ___.|contextual|motora|semántica",
      "En el estudio de Adler, lo que creció en los relatos fue la ___.|agencia|coherencia|extensión",
      "Para Ehlers y Clark, el TEPT se mantiene si la persona siente una amenaza ___.|actual|pasada|ajena",
      "El acoplamiento entre quien habla y quien escucha es mayor cuanto mejor es la ___.|comprensión|memoria|pronunciación",
      "Que el relato una las dos huellas es hoy una ___ razonable.|hipótesis|certeza|prueba"
    ],
    tf: [
      "Los estudios sobre cerebros que se acoplan al contar historias trataban de relatos en general, no de trauma.|V",
      "En Adler (2012), la mejoría llegó cuando la historia quedó más ordenada.|F|Lo que aumentó antes de la mejoría fue la agencia, no la coherencia o el orden de la historia.",
      "Que un cambio preceda a la mejoría no basta para afirmar que la causa.|V",
      "Recuperar la agencia significa aceptar que se pudo haber evitado lo ocurrido.|F|Se refiere a lo que hizo para sobrevivir y a lo que decide hoy. No atribuye culpa a la persona."
    ],
    q: [
      "Marcela cuenta su ingreso en cuidados intensivos como una lista de cosas que le hicieron. Su psicóloga pregunta: «¿Y tú qué hiciste entonces?». ¿Qué favorece?|La agencia en el relato|La coherencia temporal|El detalle sensorial|La pregunta la hace aparecer como alguien que actúa, sin corregir el orden ni pedir más detalles.",
      "Una persona vive una imagen del accidente como si ocurriera ahora, sin fecha ni lugar. Según la representación dual, ¿qué falta?|La unión con el contexto|La emoción del momento|La atención a la imagen|La huella sensorial aparece sin enlazar con la que indica dónde, cuándo y en qué orden.",
      "«Debí haberlo evitado» sigue presente años después de un atraco. ¿Qué modelo pone el acento en revisar esa conclusión?|El de Ehlers y Clark|El de Brewin y colegas|El de Stephens y colegas|Ehlers y Clark destacan los significados que mantienen la sensación de amenaza actual.",
      "¿Qué aporta hoy la neurociencia de las historias al trabajo con el trauma?|Explica por qué un relato implica tanto|Prueba que narrar repara el cerebro|Señala qué relato cura a cada persona|Son estudios sobre historias en general. No prueban que contar un trauma «repare» nada."
    ],
    inc: [
      "Sobre el relato y su posible efecto|Está demostrado que ordenar la historia causa la mejoría|Comprender historias comparte redes con entender a otros|Leer una acción activa regiones parecidas a vivirla|El mecanismo no está demostrado, y en Adler (2012) lo que creció fue la agencia, no el orden."
    ],
    seq: [],
    cls: [
      "Las dos huellas de la representación dual|Huella sensorial: imágenes; sonidos; sensaciones vividas como presentes|Huella contextual: lugar; momento; orden de los hechos"
    ] },
  { t: "Una línea de la vida",
    tip: "La terapia de exposición narrativa (NET), de Schauer, Neuner y Elbert, se pensó para quien ha vivido muchos sucesos. Recorre la biografía completa con una cuerda, flores y piedras, narra la vida en orden y termina con un documento. Es un tratamiento de exposición guiado por un profesional, no un ejercicio para casa. No debe confundirse con la terapia narrativa de White y Epston.",
    v: [
      "Terapia de exposición narrativa=Recorre la biografía en orden y se detiene en los sucesos traumáticos",
      "Línea de la vida=Cuerda que representa el recorrido desde el nacimiento hasta hoy",
      "Flores=Representan los momentos buenos",
      "Piedras=Representan los momentos dolorosos",
      "Velas=Se añaden a veces para los duelos",
      "KIDNET=Versión para niños, probada con menores refugiados",
      "Schauer, Neuner y Elbert=Autores de la NET",
      "White y Epston=Autores de la terapia narrativa, que no es una exposición"
    ],
    g: [
      "En la NET, las piedras representan los momentos ___.|dolorosos|buenos|olvidados",
      "La NET parte de la ___ completa y no de un único suceso.|biografía|entrevista|evaluación",
      "Al terminar la NET, la persona se queda con ___.|el relato escrito|la cuerda usada|un informe pericial",
      "Frente a otros tratamientos activos, la NET ___ fue superior.|no siempre|casi siempre|nunca",
      "Ruf et al. (2010) probaron KIDNET con niños ___.|refugiados|hospitalizados|adoptados"
    ],
    tf: [
      "Las cifras de mejoría que comparan a un grupo consigo mismo, antes y después, parecen mayores de lo que son.|V",
      "La NET y la terapia narrativa son dos nombres del mismo tratamiento.|F|La NET es una exposición ordenada al recuerdo. La narrativa separa a la persona del problema y no es exposición.",
      "En la NET, el terapeuta ayuda a mantener un pie en el presente durante la narración.|V",
      "La cuerda y las piedras son un ejercicio sencillo, adecuado para hacerlo en casa o en clase.|F|Pueden volver imágenes muy vivas o aparecer desconexión. Hace falta un profesional formado."
    ],
    q: [
      "Un hombre que vivió una guerra y una huida no sabe qué suceso elegir para hablar en terapia. ¿Por qué puede encajar la NET?|Porque recorre la vida entera|Porque evita los momentos duros|Porque se centra en un suceso|La NET parte de la biografía completa y no obliga a escoger un único trauma.",
      "Clara acude por una agresión y, al colocar las flores, recuerda su equipo de natación. ¿Para qué sirve ese recuerdo en la NET?|Para ver que hubo vida antes|Para restar peso a lo ocurrido|Para dejar fuera las piedras|Las flores muestran vida antes, apoyos después y un hoy distinto, sin quitar importancia al daño.",
      "Al llegar a una piedra, ¿qué se hace en la NET?|Se pone en palabras lo que sintió y dónde estaba|Se pasa deprisa al siguiente momento agradable|Se busca un nombre para separarse del problema|Se detienen en emoción, cuerpo, lugar y lo que vino después. Poner nombre al problema es propio de la terapia narrativa.",
      "Lely et al. (2019) informan de una mejoría amplia con NET. ¿Qué cautela hace falta?|Falta restar la mejoría de los controles|Se midió solo en niños refugiados|Los síntomas aumentaron al final|Las cifras comparan a cada grupo consigo mismo y no restan lo que mejora un grupo de control."
    ],
    inc: [
      "Sobre la terapia de exposición narrativa|Externaliza el problema y busca excepciones|Se pensó para quien ha vivido muchos sucesos|Sitúa los sucesos en el orden de la biografía|Externalizar y buscar excepciones es propio de la terapia narrativa de White y Epston."
    ],
    seq: [
      "Partes de la terapia de exposición narrativa|Extender la cuerda y colocar flores y piedras>Narrar la vida en orden y detenerse en las piedras>Escribir el relato y leerlo juntos>Entregar el documento a la persona"
    ],
    cls: [
      "¿NET o terapia narrativa?|NET: Schauer, Neuner y Elbert; es una exposición; línea de la vida|Terapia narrativa: White y Epston; no es una exposición; externalizar el problema"
    ] },
  { t: "Escribir con guía",
    tip: "La exposición escrita (WET) es una terapia breve para el TEPT: se escribe en sesión con las instrucciones de un terapeuta. No fue inferior a dos terapias más largas y tuvo menos abandonos. La escritura expresiva de Pennebaker se hace sin terapeuta, busca el bienestar general y tiene un efecto medio muy pequeño. «No inferior» no significa «mejor» ni «idéntico».",
    v: [
      "Exposición escrita (WET)=Terapia breve: se escribe sobre el trauma en sesión, con guía de un terapeuta",
      "Escritura expresiva=Escribir sin terapeuta, durante varios días, sobre una experiencia emocional",
      "No inferioridad=Resultado que no queda por detrás de otro más allá de un margen fijado",
      "Pennebaker=Autor que propuso la escritura expresiva",
      "Sloan et al. (2018)=Compararon la escritura guiada con la terapia de procesamiento cognitivo",
      "Sloan et al. (2023)=Compararon la escritura guiada con la exposición prolongada en veteranos",
      "Frattaroli (2006)=Revisión que halló un efecto positivo muy pequeño de la escritura expresiva",
      "Freyd et al. (2005)=Vieron que escribir no ayudó más a quienes vivieron muchas traiciones"
    ],
    g: [
      "La escritura expresiva tiene de media un efecto positivo ___.|muy pequeño|moderado|muy grande",
      "En la WET, la persona escribe ___.|durante la sesión|en un diario|entre sesiones",
      "La mayor diferencia entre la WET y las terapias más largas estuvo en el ___.|abandono|diagnóstico|recuerdo",
      "El margen de un estudio de no inferioridad se fija ___ de ver los resultados.|antes|después|en lugar",
      "La finalidad de la escritura expresiva es ___.|el bienestar general|tratar el TEPT|reunir pruebas"
    ],
    tf: [
      "En los dos ensayos de Sloan, la escritura guiada tuvo menos abandonos que la terapia más larga.|V",
      "Como la WET resultó «no inferior», quedó demostrado que es más eficaz que el procesamiento cognitivo.|F|Solo indica que no quedó por detrás más allá de un margen fijado. No prueba superioridad.",
      "No está claro si el menor abandono de la WET se debe a su duración, a su formato o a otra cosa.|V",
      "La exposición escrita consiste en llevar un diario en casa y comentarlo al final del tratamiento.|F|Se escribe durante la sesión, con instrucciones concretas de un terapeuta. No son deberes ni un diario."
    ],
    q: [
      "Rubén, superviviente de un incendio, escribe media página en su primera sesión de WET y se queda en blanco. ¿Qué hace bien su psicóloga?|Le recuerda que está en la consulta|Le pide que siga a toda costa|Le completa lo que le falta|Le pregunta qué ha notado, le ayuda a situarse en el presente y acuerdan cómo retomarlo.",
      "Una estudiante escribe unos minutos al día sobre una experiencia dolorosa, sin terapeuta. ¿Qué está haciendo?|Escritura expresiva|Exposición escrita|Exposición narrativa|Sin terapeuta ni tratamiento del TEPT es la propuesta de Pennebaker, no la WET.",
      "Alguien nota que, al escribir sobre su trauma por su cuenta, duerme peor y se desconecta. ¿Qué es lo prudente?|Parar y consultarlo|Escribir con más detalle|Seguir hasta acabarlo|Quien se siente mejor puede seguir con su diario. Si empeora, conviene parar y pedir ayuda.",
      "¿Qué matiz añade el estudio de Freyd et al. (2005)?|Escribir no sienta igual a todos|Escribir previene siempre el TEPT|Escribir ayuda más sin reglas|A quienes vivieron muchos daños causados por personas cercanas no les fue mejor escribiendo."
    ],
    inc: [
      "Sobre la escritura y el trauma|La escritura expresiva equivale a una terapia para el TEPT|La exposición escrita exige un terapeuta formado|Un resultado no inferior no significa que sirva a todos|La escritura expresiva busca el bienestar general y su efecto medio es muy pequeño."
    ],
    seq: [],
    cls: [
      "¿Exposición escrita o escritura expresiva?|Exposición escrita (WET): trata el TEPT; la guía un terapeuta; se hace en sesión|Escritura expresiva: bienestar general; sin terapeuta; propuesta de Pennebaker"
    ] },
  { t: "Cuándo no contar",
    tip: "Contar no es una obligación. No conviene empezar a trabajar el recuerdo si no hay seguridad, si hay una crisis o si la persona no quiere. Aplazar no es abandonar, aunque la espera tampoco debe volverse norma. La sesión única obligatoria tras un suceso (debriefing) no previene el TEPT y puede perjudicar. Y el relato terapéutico no es un interrogatorio: las lagunas se aceptan y no se rellenan.",
    v: [
      "Debriefing=Sesión única, poco después del suceso, para que cada uno cuente lo vivido",
      "Relato terapéutico=Busca aliviar y dar sentido, al ritmo de la persona",
      "Relato judicial=Busca establecer hechos según las normas de un proceso",
      "Laguna=Hueco en lo recordado que el terapeuta acepta y no rellena",
      "Preguntas abiertas=Las que usa el terapeuta para no sugerir respuestas",
      "Falta de seguridad=Situación en la que lo primero es proteger, porque el peligro continúa",
      "Aplazar=Trabajar mientras tanto el sueño y los apoyos, y acordar cuándo volver a hablarlo",
      "Apoyo en los primeros días=Seguridad, información, descanso y contacto con los suyos"
    ],
    g: [
      "La sesión única obligatoria tras una catástrofe ___ el TEPT.|no previene|previene|cura",
      "En un procedimiento judicial, el ritmo lo marcan ___.|las normas del proceso|la persona y el terapeuta|los familiares presentes",
      "Mientras se aplaza el relato, se trabaja en el sueño, los ___ y la vida diaria.|apoyos|recuerdos|detalles",
      "La alerta de quien sigue en peligro es ___.|una respuesta a un riesgo real|un síntoma que hay que apagar|una señal de exageración",
      "En terapia, las lagunas del relato se ___.|aceptan|rellenan|corrigen"
    ],
    tf: [
      "Hay formas de ayudar que no pasan por narrar el suceso con detalle.|V",
      "Callar un tiempo después de un trauma demuestra que la persona se niega a recuperarse.|F|Puede no querer contarlo hoy, con ese profesional o nunca. Mucha gente se recupera sin terapia.",
      "Un terapeuta que busca pruebas puede sugerir sin querer.|V",
      "Toda persona necesita una larga preparación antes de trabajar el recuerdo traumático.|F|No está demostrado. Aplazar tiene sentido en ciertas situaciones, pero la espera no debe volverse norma."
    ],
    q: [
      "Tras un atentado, una empresa quiere que toda la plantilla cuente lo que vio. ¿Qué cambio propone bien la psicóloga?|Informar sin obligar a hablar|Empezar por quien esté peor|Pedir el relato por escrito|Obligar a relatar en una sesión única no previene el TEPT y puede perjudicar. Mejor informar y quedar disponible.",
      "Una mujer cuya pareja sigue agrediéndola pide trabajar sus recuerdos. ¿Cuál es la prioridad?|Su protección actual|La exposición al recuerdo|La escritura expresiva|Si la violencia continúa, lo primero es proteger. Su alerta responde a un peligro real.",
      "En terapia, un hombre no recuerda una parte de su accidente. ¿Qué hace el terapeuta?|Acepta el hueco sin completarlo|Propone lo que pudo ocurrir|Duda de que sea sincero|Las lagunas son normales y no indican mentira. Completarlas puede sugerir hechos que no ocurrieron.",
      "Una amiga te cuenta que vivió algo muy duro. ¿Qué respuesta encaja mejor?|«¿Qué te vendría bien ahora?»|«Cuéntamelo con todo detalle»|«Guardártelo será mucho peor»|Quien escucha no necesita los detalles. Agradecer la confianza y preguntar qué le ayudaría es suficiente."
    ],
    inc: [
      "Sobre cuándo y cómo contar|Hay que contarlo todo cuanto antes y con detalle|Una crisis pide otra atención antes que el recuerdo|El terapeuta no certifica lo que no ha visto|Ni todo, ni enseguida, ni a cualquiera. Como tratamiento exige método, profesional y acuerdo."
    ],
    seq: [],
    cls: [
      "¿En la terapia o en el juzgado?|En la terapia: aliviar y dar sentido; ritmo de la persona; lagunas aceptadas|En un procedimiento judicial: establecer hechos; normas del proceso; lagunas que constan y se valoran"
    ] }
] },
{ n: 15, t: "Cuentos que acompañan", cap: 5, pir: "baja", mods: [
  { t: "Qué hace un cuento",
    tip: "Un cuento ofrece distancia segura, palabras, orden y ensayo. Son razones clínicas sensatas que conviene separar de lo medido: el transporte narrativo se asocia a cambios en las creencias, leer ficción mejora poco la cognición social y, en niños ingresados, los cuentos dieron un alivio inmediato. Para el trauma, la evidencia de los cuentos como tratamiento único es escasa. Un cuento acompaña, pero no sustituye a una terapia.",
    v: [
      "Distancia segura=Hablar de lo propio a través de un personaje, sin que resulte abrumador",
      "Transporte narrativo=Estado de absorción en una historia, asociado a cambios en las creencias",
      "Cognición social=Capacidad de captar lo que otras personas piensan y sienten",
      "Biblioterapia=Uso de lecturas elegidas con un fin terapéutico",
      "Oxitocina=Hormona que participa en los vínculos",
      "Ensayo en el cuento=El personaje prueba una salida que se puede imaginar sin arriesgar nada",
      "Green y Brock (2000)=Describieron la absorción de quien se pierde en una historia",
      "Brockington et al. (2021)=Estudio de cuentos frente a adivinanzas en niños ingresados"
    ],
    g: [
      "En niños ingresados, los cuentos se compararon con ___.|adivinanzas|canciones|dibujos",
      "Leer ficción mejora la cognición social en grado ___.|pequeño|grande|nulo",
      "Según Yuan et al. (2018), la biblioterapia ayudaba en la ___ adolescente.|depresión|disociación|impulsividad",
      "Para el trauma, la evidencia de los cuentos como tratamiento único es ___.|escasa|sólida|contraria",
      "El estudio de Brockington midió un efecto ___.|inmediato|duradero|preventivo"
    ],
    tf: [
      "El transporte narrativo puede abrir una idea útil y también colar una dañina.|V",
      "El estudio con niños en cuidados intensivos demostró que la oxitocina de los cuentos trata el TEPT.|F|No estudió a niños con TEPT ni probó que la oxitocina causara el alivio. Midió un efecto del momento.",
      "En la ansiedad infantil, el beneficio de la biblioterapia fue menos claro que en la depresión adolescente.|V",
      "Leer novelas produce una gran mejora de la empatía, según los experimentos reunidos.|F|Dodell-Feder y Tamir hallaron una mejora pequeña de la cognición social."
    ],
    q: [
      "Nico, de 6 años, dice «hoy tengo miedo de puente» gracias a un cuento, pero sigue sin poder subir a un coche tras un accidente. ¿Qué conviene?|Usar esa palabra en un tratamiento|Repetir el cuento hasta que suba|Dejar el cuento porque no lo curó|El cuento le dio una palabra valiosa. No sustituye a una terapia completa, que puede aprovecharla.",
      "Un niño que no habla de su miedo charla un buen rato del miedo de un zorro. ¿Qué recurso actúa?|La distancia segura|La exposición escrita|La coherencia narrativa|El personaje está lo bastante cerca para importar y lo bastante lejos para no abrumar.",
      "¿Qué cambió más con los cuentos que con las adivinanzas en el estudio de Brockington?|Bajó el dolor que decían sentir|Bajó la oxitocina circulante|Subió el cortisol medido|Con los cuentos subió más la oxitocina y bajaron más el cortisol y el dolor referido.",
      "¿Por qué importa tanto qué dice un cuento?|Porque puede influir en las creencias|Porque cura si está bien escrito|Porque siempre mejora la empatía|El transporte narrativo se asocia a cambios en las creencias en la dirección de la historia, buena o mala."
    ],
    inc: [
      "Sobre lo que aporta un cuento|Está demostrado que previene el TEPT tras un ingreso|Pone nombre a emociones difíciles de expresar|Da un antes, un durante y un después a lo vivido|El estudio con niños ingresados midió un efecto inmediato. No estudió la prevención del TEPT."
    ],
    seq: [],
    cls: [
      "¿Razón clínica o resultado medido?|Razón clínica sensata: distancia segura; palabras para la emoción; ensayo de una salida|Resultado de un estudio: menos dolor tras escuchar cuentos; pequeña mejora en cognición social"
    ] },
  { t: "Cuentos con niños",
    tip: "El relato infantil se ha estudiado sobre todo dentro de la TCC centrada en el trauma, una terapia por pasos con el niño y su cuidador. Superó a una terapia de apoyo en síntomas de TEPT, depresión y vergüenza. Otros estudios muestran mejoría con relato y sin él: es una herramienta valiosa, no una obligación. Si un niño revela un maltrato, se le escucha sin interrogar y se activa la protección.",
    v: [
      "TCC centrada en el trauma=Terapia infantil por pasos en la que participa el cuidador",
      "Relato del trauma=Narración gradual de lo vivido, en libro, dibujos o canción, dentro de una terapia",
      "Cohen et al. (2004)=Compararon la TCC-CT con una terapia de apoyo centrada en el niño",
      "Deblinger et al. (2011)=Estudiaron formatos de la terapia con relato y sin él",
      "Salloum y Overstreet (2012)=Compararon relato y habilidades con solo habilidades tras un desastre",
      "Scheeringa et al. (2011)=Hallaron viable una versión de la terapia para los más pequeños",
      "Papel del cuidador=Escuchar sin corregir y sin pedir más detalles",
      "Activar la protección=Lo que toca, según el protocolo, si un niño revela un maltrato"
    ],
    g: [
      "En la TCC centrada en el trauma participan el niño y su ___.|cuidador|maestro|pediatra",
      "En Deblinger et al. (2011), el formato ___ destacó en la conducta y la crianza.|largo sin relato|corto con relato|largo con relato",
      "Con los niños más pequeños, la TCC centrada en el trauma resultó ___.|viable|ineficaz|perjudicial",
      "Cuando el cuidador también vivió lo ocurrido, suele necesitar ___.|su propio espacio|menos información|dirigir el relato",
      "En el relato de un niño, conviene ofrecer formatos y ___.|dejar elegir|imponer uno|evitar el juego"
    ],
    tf: [
      "En Salloum y Overstreet (2012), los niños mejoraron con relato y también solo con habilidades.|V",
      "El relato del trauma es imprescindible para que un niño mejore con terapia.|F|Hubo mejoría con relato y sin él. Es una herramienta valiosa, no una obligación.",
      "Una chica de 14 años puede sentirse tratada como una cría si le ofrecen marionetas.|V",
      "Si un niño revela un maltrato mientras juega, hay que pedirle todos los detalles para confirmarlo.|F|Se le escucha y se le cree como postura de trabajo, sin interrogarlo, y se activa la protección."
    ],
    q: [
      "Amina, de 9 años, dibuja un cuadrado gris en su libro y escribe «Aquí hubo ruido». ¿Qué respuesta de la terapeuta es mejor?|«Puedes dejarla así o añadir algo otro día»|«Cuéntame ahora qué hay dentro del cuadrado»|«Seguro que ahí oíste la guerra, ¿verdad?»|Respeta su ritmo. Preguntar por los detalles presiona, y completar lo que falta sugiere.",
      "¿En qué destacó el formato corto con relato de Deblinger et al. (2011)?|En el miedo del niño|En la conducta del niño|En la crianza familiar|Redujo más el miedo del niño y el malestar de los padres. La conducta y la crianza destacaron en el formato de 16 sesiones sin relato.",
      "En Cohen et al. (2004), la TCC centrada en el trauma superó a la terapia de apoyo en…|TEPT, depresión y vergüenza|memoria, atención y lenguaje|cortisol, oxitocina y dolor|Redujo más los síntomas de TEPT, la depresión y la vergüenza.",
      "Un padre escucha el relato de su hijo sobre una inundación. ¿Qué ayuda más?|Escuchar sin corregir|Pedirle más detalles|Arreglar el orden|El cuidador aprende a escuchar sin corregir y sin pedir más. Si lo necesita, tiene su propio espacio."
    ],
    inc: [
      "Sobre el relato en la terapia infantil|El niño debe hacer este trabajo solo, sin su cuidador|El relato puede ser un libro, un dibujo o una canción|Quizá el relato ayude más a los niños más afectados|El cuidador participa en la terapia. La ventaja en los más afectados está por confirmar."
    ],
    seq: [],
    cls: [
      "Dónde destacó cada formato (Deblinger et al., 2011)|Formato corto con relato: miedo del niño; malestar de los padres|Formato largo sin relato: conducta del niño; prácticas de crianza"
    ] },
  { t: "Metáforas y relatos con adultos",
    tip: "Una metáfora explica algo difícil por medio de algo conocido, pero no prueba cómo funciona el cerebro, y la imagen propia suele encajar mejor. La terapia narrativa de White y Epston separa a la persona del problema: externaliza, busca excepciones y construye otra historia. No es una exposición y no debe confundirse con la NET. Externalizar tampoco quita responsabilidades.",
    v: [
      "Metáfora=Explica algo difícil por medio de algo conocido",
      "Alarma de humos=Imagen para hablar de la hiperalerta: no está estropeada, está demasiado sensible",
      "Armario desordenado=Imagen para hablar de las intrusiones: la puerta se abre sola",
      "Maleta=Imagen de un peso que no se eligió y que se puede repartir con ayuda",
      "Externalizar=Nombrar el problema y hablar de él como algo separado de la persona",
      "Excepción=Momento en que el problema tuvo menos fuerza",
      "Historia alternativa=Relato en el que caben también los recursos y valores de la persona",
      "Documentos y testigos=Carta, certificado o persona de confianza que reconoce el cambio"
    ],
    g: [
      "«La persona no es el problema» es una frase propia de la terapia ___.|narrativa|de exposición|cognitiva",
      "La metáfora del armario desordenado ayuda a hablar de las ___.|intrusiones|excepciones|recaídas",
      "Preguntar «¿Qué te obliga a hacer el Susto?» es un ejemplo de ___.|externalización|exposición|interpretación",
      "Comparada con la NET, la terapia narrativa tiene ___ ensayos en trauma.|menos|más|los mismos",
      "La imagen que ___ suele encajar mejor que una metáfora prestada.|propone la persona|elige el terapeuta|aparece en un libro"
    ],
    tf: [
      "Si la persona toma una metáfora al pie de la letra, hay que aclararla.|V",
      "Externalizar el problema libera a la persona de hacerse cargo de sus actos.|F|Quien grita a sus hijos puede hablar de «la Furia» y, a la vez, hacerse cargo de reparar.",
      "La terapia narrativa no es un tratamiento de exposición.|V",
      "La metáfora de la alarma de humos indica que el sistema de alerta está estropeado.|F|Indica que está demasiado sensible: salta con un incendio y también con una tostada."
    ],
    q: [
      "Ramiro, tras un infarto, llama «el Copiloto» a lo que le hace vigilar su pulso. ¿Qué recurso narrativo es?|La externalización|La exposición al recuerdo|La línea de la vida|Nombra el problema como algo separado de él. Así deja de verse como «un cobarde».",
      "Un hombre llama «el Copiloto» a su miedo. El psicólogo le pregunta por una tarde en la que casi no lo oyó. ¿Qué busca?|Una excepción|Una exposición|Una laguna|Las excepciones son momentos en que el problema no mandó, y abren otra historia.",
      "Una mujer que huyó de su país con lo puesto se entristece ante la metáfora de la maleta. ¿Qué hace bien la terapeuta?|Preguntarle qué imagen usaría ella|Explicarle mejor la misma imagen|Evitar desde ahora toda metáfora|No todas las metáforas sirven a todos. La imagen propia casi siempre encaja mejor.",
      "¿Qué rasgo distingue a la NET de la terapia narrativa?|Narra los sucesos en orden|Separa persona y problema|Busca momentos de excepción|La NET es una exposición que recorre la vida en orden. Los otros dos rasgos son de White y Epston."
    ],
    inc: [
      "Sobre las metáforas en la consulta|Prueban cómo funciona el cerebro|Ahorran muchas palabras técnicas|No todas sirven a todas las personas|Una metáfora no prueba cómo funciona el cerebro. El recuerdo no está doblado en una balda."
    ],
    seq: [],
    cls: [
      "¿De qué ayuda a hablar cada metáfora?|Alarma de humos: hiperalerta; sistema demasiado sensible|Armario desordenado: intrusiones; por qué ordenar cuesta al principio|Maleta: peso que no se eligió; repartir la carga"
    ] },
  { t: "Construir un cuento paso a paso",
    tip: "Un cuento terapéutico empieza por escuchar y elegir una sola meta. Después vienen un personaje parecido pero no idéntico, un problema con nombre, aliados, un paso pequeño y un final abierto con esperanza. Lo más importante es mirar cómo lo recibe. Conviene evitar la moraleja que culpa, el héroe solitario, el final milagroso y añadir hechos. El orden procede de la práctica clínica, no de un ensayo.",
    v: [
      "Meta del cuento=Una sola cosa, como dormir en su cama o pedir ayuda",
      "Personaje del cuento=Debe parecerse a la persona sin ser idéntico a ella",
      "Problema con nombre=Algo que se pueda ver venir, como «la Niebla»",
      "Aliados y recursos=Alguien que ayuda y algo que el personaje ya sabe hacer",
      "Final abierto=Queda camino por recorrer, con esperanza y sin soledad",
      "Moraleja que culpa=Error que transmite «si hubieras hablado antes»",
      "Héroe solitario=Error que transmite «tienes que poder tú sola»",
      "Final milagroso=Error que transmite «si sigues mal, algo falla en ti»"
    ],
    g: [
      "Antes de escribir el cuento, lo primero es ___.|escuchar|inventar|corregir",
      "El paso que da el personaje debe ser ___.|pequeño y posible|heroico y rápido|mágico y definitivo",
      "Frente a la moraleja que culpa, la responsabilidad se sitúa en ___.|quien hizo daño|quien no habló|quien escucha",
      "Si el niño se tensa o cambia de tema, lo adecuado es ___.|parar|insistir|preguntar más",
      "El orden de los seis pasos procede de ___.|la práctica clínica|un ensayo clínico|la neuroimagen"
    ],
    tf: [
      "Un cuento sobre el miedo puede reconocer que la alarma fue útil y admitir recaídas.|V",
      "Cuanto más idéntico al niño sea el protagonista, más le ayudará el cuento.|F|Conviene un personaje parecido, no idéntico, para conservar la distancia.",
      "En niños, la familia conoce el cuento antes y participa.|V",
      "Un cuento es una buena forma de averiguar con preguntas si un niño sufrió un daño.|F|Ese uso sugiere respuestas, puede contaminar el recuerdo y dañar la protección posterior."
    ],
    q: [
      "Marisa, maestra, escribe para Dani, cuya casa se inundó, un cuento en el que un castor salva solo a su familia. ¿Qué cambio lo mejora?|Que el castor avise y otros ayuden|Que el castor detenga la lluvia|Que el castor se reproche dudar|El héroe solitario puede hacer pensar a Dani que debió poder solo. Recibir ayuda evita ese mensaje.",
      "¿Qué final conviene a un cuento para una niña que pasó por una operación difícil?|Da un paso y aún tiene días malos|Pierde el miedo para siempre|Aprende que debió avisar antes|La mejora gradual es realista. El final milagroso promete magia, y el reproche culpa.",
      "«Seguro que también pasó esto», añade un adulto al cuento de un niño. ¿Qué error comete?|Añadir hechos|Final milagroso|Héroe solitario|La alternativa es quedarse en lo que el niño ha contado, sin sugerir nada más.",
      "En un cuento, un faro no descansa por si vuelve la tormenta, y la farera le dice: «Hoy me quedo yo de guardia un rato». ¿Qué transmite?|Que la tarea se reparte|Que el faro se equivocó|Que no habrá tormentas|El cuento reconoce que la alarma fue útil, reparte la tarea y no promete que no habrá tormentas."
    ],
    inc: [
      "Sobre la construcción de un cuento|Conviene perseguir varias metas en el mismo cuento|No hace falta talento literario para escribirlo|Hay que observar cómo lo recibe la persona|Se elige una sola meta, después de escuchar qué vive y qué quiere la persona."
    ],
    seq: [
      "Seis pasos para construir un cuento|Escuchar y elegir una meta>Crear un personaje parecido, no idéntico>Dar nombre al problema>Añadir aliados y recursos>Proponer un paso pequeño>Cerrar con un final abierto y con esperanza"
    ],
    cls: [
      "¿Mejor o peor en un cuento?|Mejor: pedir y recibir ayuda; mejorar poco a poco; quedarse en lo contado|Mejor evitar: héroe solitario; final milagroso; moraleja que culpa; añadir hechos"
    ] }
] },
{ n: 16, t: "Cuando el trauma fue largo", cap: 5, pir: "alta", mods: [
  { t: "El TEPT complejo",
    tip: "El TEPT complejo es un diagnóstico de la CIE-11: los tres núcleos del TEPT más tres alteraciones de la autoorganización (emociones, imagen de sí y relaciones), con repercusión en la vida diaria. Lo definen los síntomas, no que el suceso fuera largo o repetido. El DSM-5-TR no lo recoge. Lo que incluye es un subtipo disociativo, que es otra cosa.",
    v: [
      "TEPT complejo=Diagnóstico de la CIE-11: núcleos del TEPT, autoorganización alterada y deterioro",
      "Alteraciones de la autoorganización=Dificultades con las emociones, la imagen de sí y las relaciones",
      "Núcleos del TEPT=Revivir en el presente, evitar y sentir una amenaza actual",
      "Autoconcepto negativo=Creerse sin valor, con culpa o vergüenza persistentes",
      "Trauma complejo=Concepto clínico para daños prolongados o repetidos, no un diagnóstico",
      "Subtipo disociativo=Especificación del TEPT que recoge el DSM-5-TR",
      "Judith Herman (1992)=Defendió que el daño prolongado podía dejar un cuadro más amplio",
      "Razón de posibilidades (OR)=Compara grupos y no dice qué le ocurrirá a una persona"
    ],
    g: [
      "El TEPT complejo figura como diagnóstico en ___.|la CIE-11|el DSM-5-TR|ambos manuales",
      "El TEPT complejo lo definen los ___.|síntomas|sucesos|escáneres",
      "«Estallar por poco o quedarse sin sentir nada» es una dificultad para regular las ___.|emociones|relaciones|creencias",
      "La frecuencia del TEPT complejo es ___ en los servicios de salud mental que en la población.|mayor|menor|igual",
      "«Trauma del desarrollo» es un ___, no un diagnóstico.|concepto clínico|código de la CIE|subtipo del DSM"
    ],
    tf: [
      "El TEPT complejo puede aparecer después de un solo suceso.|V",
      "Haber vivido un trauma repetido en la infancia basta para diagnosticar un TEPT complejo.|F|Aumenta la probabilidad, pero no asigna el diagnóstico. Lo definen los síntomas.",
      "Para el diagnóstico, los problemas deben afectar a la vida diaria.|V",
      "El subtipo disociativo del DSM-5 es el nombre estadounidense del TEPT complejo.|F|Son cosas distintas. El DSM-5-TR no recoge el TEPT complejo como diagnóstico aparte."
    ],
    q: [
      "Óscar revive escenas de su infancia, evita su barrio, se sobresalta, se ve «defectuoso» y corta las relaciones que van bien. Su vida se ve afectada. ¿Qué cuadro encaja mejor?|TEPT complejo de la CIE-11|TEPT sin más de la CIE-11|Subtipo disociativo del DSM-5|Reúne los núcleos del TEPT y las alteraciones de la autoorganización. No se describe despersonalización.",
      "Una mujer con baja autoestima y relaciones difíciles no revive, no evita ni siente amenaza actual. ¿Qué se puede afirmar?|No cumple un TEPT complejo|Cumple un TEPT complejo leve|Cumple un TEPT sin deterioro|Hacen falta los dos bloques. Sin los núcleos del TEPT no hay TEPT complejo.",
      "¿Qué añade el TEPT complejo a los núcleos del TEPT?|Emociones, autoconcepto y relaciones|Amnesia, fugas e identidades múltiples|Impulsividad, autolesión y abandono|Son las tres alteraciones de la autoorganización. La impulsividad y el miedo al abandono orientan más al TLP.",
      "Hyland et al. (2017) asociaron el abuso sexual en la infancia con más posibilidades de TEPT complejo. ¿Cómo se interpreta?|Como una comparación entre grupos|Como un pronóstico individual|Como un requisito diagnóstico|La OR compara grupos. Hay quien vivió ese daño y presenta un TEPT o ningún trastorno."
    ],
    inc: [
      "Sobre el TEPT complejo|Exige que el trauma haya sido largo y repetido|Incluye dificultades para mantener la cercanía|Suma dos bloques de síntomas y un deterioro|Un trauma prolongado aumenta la probabilidad, pero no es un requisito. Lo definen los síntomas."
    ],
    seq: [],
    cls: [
      "Los dos bloques del TEPT complejo|Núcleos del TEPT: revivir en el presente; evitar; sentir una amenaza actual|Alteraciones de la autoorganización: regular las emociones; imagen negativa de sí; dificultad en las relaciones"
    ] },
  { t: "Qué se sabe de su cerebro",
    tip: "Se sabe poco. Hay muy pocos estudios, con muestras pequeñas, y ninguno permite reconocer el TEPT complejo en una persona. Bryant et al. (2021) hallaron más actividad media en la ínsula y la amígdala derecha ante la amenaza. Falta separar el trastorno del maltrato, saber qué fue antes y repetir los hallazgos. La neurociencia da un marco para entender, no una prueba.",
    v: [
      "Bryant et al. (2021)=Compararon TEPT, TEPT complejo y personas expuestas sin TEPT ante la amenaza",
      "Thomaes et al. (2010)=Hallaron menos volumen en hipocampo, cingulada anterior y orbitofrontal",
      "Correlato=Algo que acompaña al trastorno en un grupo",
      "Marcador=Señal validada y útil en personas, que no existe para el TEPT complejo",
      "Ínsula=Participa en sentir el cuerpo y apareció más activa ante la amenaza",
      "Réplica=Repetir el hallazgo en otras muestras para saber si se sostiene",
      "Grupo con maltrato sin trastorno=Comparación necesaria para separar el cuadro del daño vivido",
      "Marco para entender=Lo que aporta hoy la neurociencia a este cuadro, en lugar de una prueba"
    ],
    g: [
      "En Bryant et al. (2021), el grupo con TEPT complejo mostró más actividad en la ínsula y en la ___ derecha.|amígdala|orbitofrontal|cingulada",
      "El estudio de Thomaes es ___ a la CIE-11, así que su definición no coincide del todo.|anterior|posterior|ajustado",
      "Una amígdala más activa ___ a sentir más miedo.|no equivale|siempre equivale|suele equivaler",
      "Los estudios de neuroimagen sobre el TEPT complejo son ___.|escasos y pequeños|numerosos y amplios|amplios pero antiguos",
      "Una imagen tomada en la edad adulta no dice ___ apareció una diferencia.|cuándo|dónde|si"
    ],
    tf: [
      "El maltrato infantil se asocia a diferencias cerebrales también en personas resilientes.|V",
      "El menor volumen del hipocampo permite reconocer el TEPT complejo en un paciente.|F|Es una diferencia media entre grupos. Ningún hallazgo permite reconocerlo en una persona.",
      "Para saber si un hallazgo se debe al trastorno hacen falta grupos con maltrato y sin trastorno.|V",
      "Un correlato hallado en un grupo es ya un marcador que se puede usar en la consulta.|F|Entre uno y otro faltan pasos, como repetir el hallazgo y mostrar que sirve en personas concretas."
    ],
    q: [
      "Lucía trae un mapa de colores con la frase «patrón compatible con trauma complejo». ¿Qué respuesta profesional es mejor?|Atender a lo que ella cuenta|Pedir otra imagen más precisa|Dar por bueno el diagnóstico|Ese mapa no puede decir lo que tiene. Lo que orienta es cómo duerme, qué evita y cómo se ve a sí misma.",
      "¿Cómo se interpretan los resultados de Bryant et al. (2021)?|Diferencia media sin uso diagnóstico|Causa probada de los síntomas|Prueba de que sienten más miedo|Son grupos pequeños. Una amígdala más activa no equivale a sentir más miedo ni demuestra una causa.",
      "Un estudio compara a adultos con TEPT complejo por maltrato infantil con adultos sin maltrato ni trastorno. ¿Qué no puede separar?|El trastorno del maltrato|La ínsula de la amígdala|La memoria del lenguaje|Haría falta también un grupo con maltrato y sin trastorno.",
      "¿Qué puede aportar hoy la neurociencia a una persona con TEPT complejo?|Un marco para entender sus reacciones|Una prueba que confirme su diagnóstico|Una imagen que elija su tratamiento|Ayuda a explicar, por ejemplo, por qué reacciona antes de pensar. No ofrece una prueba individual."
    ],
    inc: [
      "Sobre la base cerebral del TEPT complejo|Un escáner puede mostrar el trauma complejo de alguien|Faltan réplicas de los hallazgos en muestras grandes|No se sabe si las diferencias son previas al cuadro|No hay un marcador cerebral que lo identifique. Ofrecer verlo en un escáner promete algo que no existe."
    ],
    seq: [],
    cls: [
      "¿Actividad o volumen?|Más actividad ante la amenaza (Bryant et al., 2021): ínsula; amígdala derecha|Menos volumen (Thomaes et al., 2010): hipocampo; cingulada anterior; orbitofrontal"
    ] },
  { t: "Evaluar y tratar",
    tip: "El ITQ sirve de cribado y apoyo, pero no sustituye a la entrevista. Frente al TLP orienta la imagen de sí negativa y estable, con tendencia a evitar la cercanía. Las terapias que funcionan en el TEPT también ayudan aquí. Se discute si conviene una fase previa: no está demostrado que haya que estabilizar antes. La lectura prudente es seguridad y colaboración siempre, fases flexibles y ningún retraso por sistema.",
    v: [
      "ITQ=Cuestionario breve basado en la CIE-11, para cribar y apoyar",
      "Tratamiento por fases=Empieza por seguridad y habilidades y aborda después el recuerdo",
      "Intervención multicomponente=Tratamiento que combina varias piezas, como habilidades y exposición",
      "STAIR=Entrenamiento en habilidades de regulación emocional y de relación",
      "DBT-PTSD=Terapia dialéctica conductual adaptada al TEPT",
      "De Jongh et al. (2016)=Concluyeron que no está demostrado que haya que estabilizar antes",
      "Oprel et al. (2021)=Compararon exposición habitual, intensiva y precedida de habilidades",
      "Autoconcepto en el TLP=Inestable y cambiante, a diferencia del propio del TEPT complejo"
    ],
    g: [
      "En el TEPT complejo, la imagen de sí tiende a ser negativa y ___.|estable|cambiante|idealizada",
      "El miedo intenso al abandono orienta más hacia el ___.|TLP|TEPT complejo|TEPT",
      "Según Coventry et al. (2020), las intervenciones más eficaces eran las ___.|multicomponente|farmacológicas|de una sola sesión",
      "En Cloitre et al. (2010), la mejor remisión mantenida se logró con ___.|habilidades y exposición|habilidades y apoyo|apoyo y exposición",
      "En Karatzias et al. (2019), el beneficio fue ___ cuando el trauma ocurrió en la infancia.|menor|mayor|nulo"
    ],
    tf: [
      "En Oprel et al. (2021), añadir antes un entrenamiento en habilidades no dio ventaja en los síntomas de TEPT.|V",
      "El trauma complejo no se puede tratar hasta completar años de estabilización.|F|No está demostrado que haga falta una larga preparación. Una espera sin fecha priva de tratamiento.",
      "El TEPT complejo y el TLP pueden coexistir.|V",
      "Un resultado alto en el ITQ basta para diagnosticar un TEPT complejo.|F|Criba y apoya, pero no sustituye a la entrevista clínica."
    ],
    q: [
      "Fátima sobrevivió a una guerra y lleva dos años en un grupo de relajación «hasta que esté preparada». Está segura y quiere tratar sus recuerdos. ¿Qué es lo más acorde con la evidencia?|Acordar ya una terapia del trauma|Prolongar un año la estabilización|Evitar siempre hablar del trauma|No está demostrado que haya que estabilizar antes por sistema. El plan incluye ritmo acordado y señal para parar.",
      "¿Qué dato orienta más a TEPT complejo que a TLP?|Sentirse siempre sin valor|Cambiar de identidad a menudo|Temer mucho el abandono|La imagen negativa y estable orienta al TEPT complejo. Son tendencias, no casillas.",
      "En Cloitre et al. (2010), ¿qué ocurrió con el grupo de habilidades y apoyo, sin exposición?|Quedó entre los otros dos|Igualó al grupo combinado|Tuvo la menor remisión|Hubo un 13 % de remisión mantenida. Con la combinación fue el 27 %, y con apoyo y exposición, el 0 %.",
      "¿Qué encontraron Bohus et al. (2020) en mujeres con abuso infantil y rasgos límite?|Más remisión con la DBT-PTSD|Ningún cambio con las terapias|Más remisión con la cognitiva|Hubo más remisión con la DBT-PTSD que con el procesamiento cognitivo, y ambas ayudaron."
    ],
    inc: [
      "Sobre el tratamiento de los casos complejos|Las terapias centradas en el trauma están contraindicadas|La seguridad y la colaboración son necesarias siempre|Un peligro actual se atiende antes que el recuerdo|Las terapias que funcionan en el TEPT también ayudan en los casos complejos."
    ],
    seq: [],
    cls: [
      "¿Hacia qué cuadro orienta?|TEPT complejo: imagen de sí negativa y estable; evitar la cercanía; síntomas de TEPT necesarios|TLP: identidad cambiante; miedo intenso al abandono; impulsividad más frecuente"
    ] },
  { t: "Una mirada que lo une todo",
    tip: "Formular es construir con la persona una explicación provisional de lo que le pasa y de qué podría ayudar. Cinco preguntas guían el trabajo: qué pasó, qué aprendió su cuerpo, qué protege y qué mantiene, con qué cuenta y qué quiere. El diagnóstico da un nombre, y la formulación dice cómo funciona en esa vida. La recuperación es posible y no suele ir en línea recta.",
    v: [
      "Formulación=Explicación provisional y compartida de lo que ocurre y de qué puede ayudar",
      "Diagnóstico=Dice qué nombre tiene el cuadro",
      "¿Qué pasó?=Pregunta que pide solo lo necesario, al ritmo de la persona",
      "¿Qué aprendió su cuerpo?=Pregunta por la alarma, el apagado, el sueño y el dolor",
      "¿Qué protege y qué mantiene?=Pregunta por lo que alivia hoy y alarga el problema",
      "¿Con qué cuenta?=Pregunta por personas, valores, logros, creencias y humor",
      "¿Qué quiere?=Pregunta por la vida que se busca, no solo por tener menos síntomas",
      "Supervisión=Parte del cuidado de quien atiende, junto con límites y una carga razonable"
    ],
    g: [
      "Evitar o vigilar ___ hoy y alarga el problema.|alivia|agrava|cura",
      "La formulación es una explicación ___.|provisional|definitiva|pericial",
      "Que un tratamiento no funcione es ___ para cambiar el plan.|información|un fracaso|un motivo de alta",
      "El cuidado de los profesionales depende también de las ___.|instituciones|familias|aseguradoras",
      "La recuperación ___ en línea recta.|no suele ir|suele ir|debe ir"
    ],
    tf: [
      "Un síntoma físico se estudia también por otras causas, aunque haya una historia de trauma.|V",
      "Los recursos de la persona son un añadido amable que se comenta al final de la formulación.|F|No son un adorno final: forman parte de la explicación.",
      "Al preguntar qué pasó, un titular puede bastar al principio.|V",
      "La formulación sigue un orden fijo que no permite volver atrás.|F|El orden de las cinco preguntas es orientativo y se puede volver atrás."
    ],
    q: [
      "Teresa, de 67 años, dice: «Me quedo en casa porque allí controlo, y cada vez me cuesta más salir». ¿A qué pregunta de la formulación responde?|Qué protege y qué mantiene|Con qué personas cuenta|Qué quiere de su vida|Quedarse en casa alivia hoy y mantiene el problema, porque impide aprender que ahora hay calma.",
      "Al formular su caso, una mujer dice: «Tengo a mi hermana, el huerto y una cabezonería que me ha salvado». ¿Qué está señalando?|Con qué cuenta|Qué le pasó|Qué lo mantiene|Son sus recursos, que forman parte de la explicación y del plan.",
      "¿Qué diferencia a una formulación de un diagnóstico?|Explica cómo funciona en esa vida|Da nombre oficial al cuadro clínico|Requiere una prueba de neuroimagen|El diagnóstico nombra el cuadro. La formulación explica cómo funciona en una persona concreta.",
      "Un paciente que iba mejor tiene una mala semana en el aniversario de la muerte de su hermano. ¿Cómo se entiende?|Un retroceso que no borra lo andado|Una prueba de que nada funcionó|Una señal de falta de voluntad|Hay aniversarios difíciles y retrocesos. La recuperación no suele ir en línea recta."
    ],
    inc: [
      "Sobre el trauma y su tratamiento|Para empezar a tratarse hay que contarlo todo|Una media de grupo no es un diagnóstico|Los vínculos pueden dañar y también reparar|Hay tratamientos que ayudan, y nadie tiene que contarlo todo para empezar."
    ],
    seq: [
      "Cinco preguntas para formular (orden orientativo)|¿Qué pasó?>¿Qué aprendió su cuerpo?>¿Qué protege y qué mantiene?>¿Con qué cuenta?>¿Qué quiere?"
    ],
    cls: [
      "Lo que cuenta una mujer maltratada durante años y las preguntas de la formulación|Qué aprendió su cuerpo: oír la llave antes que nadie; despertarse a las cinco|Con qué cuenta: su hermana; el huerto|Qué quiere: dormir; ir a la coral"
    ] }
] }
);

SP.register(window.COURSE);
})({});
