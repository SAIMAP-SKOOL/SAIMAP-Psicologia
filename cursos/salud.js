(function(window){
// SAIMAP Psicología · Psicología de la Salud
// Contenido alineado con el temario SAIMAP «Psicología de la Salud» (v1.0, diciembre de 2026).
window.COURSE = {
  id: "salud",
  title: "Psicología de la Salud",
  short: "Salud",
  area: "Psicopatología, clínica y salud",
  rutas: { grado: { curso: 3 }, pir: { bloque: "Clínica, salud e intervención" } },
  temario: "Psicologia-de-la-Salud_SAIMAP.pdf",
  capitulos: [
    { n: 1, t: "Qué es la salud y cómo nació la psicología de la salud", from: 1, to: 2 },
    { n: 2, t: "Prevenir y cambiar conductas: de los modelos a las campañas", from: 3, to: 6 },
    { n: 3, t: "Cuando la presión enferma: estrés, cuerpo y afrontamiento", from: 7, to: 10 },
    { n: 4, t: "Estar enfermo: síntomas, adherencia y enfermedad crónica", from: 11, to: 13 },
    { n: 5, t: "Dolor, cáncer y final de la vida", from: 14, to: 16 }
  ],
  units: []
};

// SAIMAP Psicología · Salud · Unidades 01–04
window.COURSE.units.push(
{ n: 1, t: "Salud y enfermedad: de los dioses al modelo biopsicosocial", cap: 1, pir: "media", mods: [
  { t: "Lo que compartimos al enfermar: biología común y desigualdad",
    tip: "Compartimos una biología común, y por eso los principios de la investigación médica tienen validez universal. Pero la frecuencia y la gravedad de las enfermedades varían por factores genéticos, ambientales y de estilo de vida. Las diferencias sistemáticas de acceso y de resultados entre grupos sociales no se explican por la biología, sino por las condiciones de vida: de ahí la equidad en salud, la salud como derecho fundamental y su carácter, en parte, de construcción social.",
    v: [
      "Biología común=Mismos órganos y mecanismos fisiológicos en todas las personas, sea cual sea su origen",
      "Factores genéticos=Vulnerabilidad heredada a ciertas enfermedades",
      "Factores ambientales=Aire que se respira, vivienda, trabajo o acceso al agua potable",
      "Estilo de vida=Lo que se come, cuánto se mueve uno, si fuma o cuánto duerme",
      "Equidad en salud=Reducción de las diferencias evitables e injustas entre grupos sociales",
      "Derecho fundamental=Rango que la Constitución de la OMS da al mayor nivel posible de salud",
      "Construcción social=Carácter cultural e histórico de lo que se considera «normal» o enfermo",
      "Desigualdad en salud=Diferencias sistemáticas de acceso y resultados entre grupos y regiones"
    ],
    g: [
      "Un antibiótico probado en un país sirve en otro porque compartimos una biología ___.|común|individual|cultural",
      "La frecuencia y la ___ de las enfermedades varían según factores genéticos, ambientales y de estilo de vida.|gravedad|etiología|biología",
      "Las diferencias de salud entre grupos socioeconómicos no se explican por la biología, sino por las ___ en que se vive.|condiciones|creencias|emociones",
      "La Constitución de la OMS reconoce el mayor nivel posible de salud como un ___ fundamental.|derecho|deber|objetivo",
      "Que un cansancio sea parte del oficio en un trabajo físico y un síntoma en otro contexto muestra que la salud es en parte una ___ social.|construcción|determinación|obligación"
    ],
    tf: [
      "Las personas con menos recursos suelen enfermar antes, tener más enfermedades crónicas y recibir diagnósticos más tardíos.|V",
      "Las diferencias de salud entre grupos socioeconómicos se explican sobre todo por la vulnerabilidad genética.|F|No se explican por la biología, sino por las condiciones en que se vive.",
      "Equidad en salud significa ofrecer exactamente los mismos servicios a todas las personas.|F|No basta con ofrecer lo mismo a todos: hay que reducir las diferencias evitables e injustas.",
      "La enfermedad afecta también a la familia que cuida, a la capacidad de trabajar y a la economía del hogar.|V"
    ],
    q: [
      "El mismo virus de la gripe causa una semana de malestar a una estudiante sana de veinte años y una amenaza seria a un hombre de ochenta con una enfermedad pulmonar. ¿Qué idea ilustra?|Que compartir biología no implica enfermar igual|Que el virus muta según la edad del paciente|Que la equidad exige tratamientos idénticos|El virus es el mismo. La persona y sus circunstancias, como la edad o una enfermedad previa, cambian la gravedad.",
      "¿Por qué los principios de la investigación médica tienen validez universal?|Porque compartimos una biología común|Porque las desigualdades son mínimas|Porque la salud es un derecho fundamental|Órganos, células y mecanismos fisiológicos funcionan igual en Madrid, en Lima o en Nairobi.",
      "¿Qué consecuencia tiene que la OMS reconozca la salud como derecho fundamental?|Obliga a los Estados a corregir desigualdades|Limita la acción estatal a curar enfermedades|Traslada la responsabilidad a cada persona|Obliga a los Estados a proteger la salud y a corregir las desigualdades, no solo a curar.",
      "¿Qué convierte la salud en un objeto de estudio para la psicología?|Su dimensión personal y social|Su base genética compartida|Su carácter universal y biológico|La enfermedad afecta al bienestar emocional, a la familia, al trabajo y a la economía. Esa dimensión la hace objeto de la psicología."
    ],
    inc: [
      "Sobre biología común y desigualdad|Las diferencias entre clases sociales son sobre todo biológicas|La gravedad de una enfermedad varía según el estilo de vida|Cómo se interpreta un malestar influye en si se consulta|Las diferencias sistemáticas entre grupos se deben a las condiciones de vida, no a la biología."
    ],
    seq: [],
    cls: [
      "Factores que modulan la enfermedad|Genéticos: vulnerabilidad heredada|Ambientales: aire; vivienda; agua potable|Estilo de vida: dieta; ejercicio; tabaco; sueño"
    ] },
  { t: "De la magia a los humores: Mesopotamia, Egipto y Grecia",
    tip: "El modelo sobrenatural atribuía la enfermedad al castigo divino en Mesopotamia y a la posesión por espíritus en Egipto, donde ejercían sacerdotes-médicos. En Grecia coexistieron un modelo moral, ligado a Asclepio, y un modelo natural. Alcmeón habló de equilibrio entre cualidades opuestas, e Hipócrates consolidó el enfoque natural con la teoría de los cuatro humores, la observación clínica y la prevención.",
    v: [
      "Modelo sobrenatural=Atribuye la enfermedad a castigos divinos o a la posesión por espíritus",
      "Mesopotamia=Civilización que veía la enfermedad como castigo por transgredir una norma",
      "Sacerdotes-médicos=Sanadores egipcios que combinaban remedios prácticos con conjuros",
      "Papiro Ebers=Texto médico de hacia el 1550 a. C. con recetas y fórmulas mágicas",
      "Asclepio=Dios griego de la medicina, padre de Panacea e Higía",
      "Higía=Hija de Asclepio que representaba la prevención",
      "Isonomía=Equilibrio entre cualidades opuestas del cuerpo según Alcmeón de Crotona",
      "Teoría humoral=Salud como equilibrio de sangre, flema, bilis amarilla y bilis negra"
    ],
    g: [
      "En Egipto predominaba la idea de ___: espíritus malignos que entraban en el cuerpo.|posesión|castigo|desequilibrio",
      "Alcmeón de Crotona situó en el ___ el órgano de la actividad mental.|cerebro|corazón|hígado",
      "De los nombres de las hijas de Asclepio proceden las palabras «panacea» e «___».|higiene|hipnosis|histeria",
      "Para Hipócrates, el diagnóstico debía basarse en la ___ clínica del enfermo.|observación|intuición|revelación",
      "La teoría humoral era falsa en sus detalles, pero aportó la idea de salud como ___.|equilibrio|castigo|posesión"
    ],
    tf: [
      "En Mesopotamia la enfermedad se explicaba sobre todo por la posesión de espíritus malignos.|F|La posesión es propia de Egipto. En Mesopotamia, la enfermedad era un castigo por pecar o transgredir una norma.",
      "El Papiro Ebers combina recetas basadas en la observación con fórmulas mágicas.|V",
      "La teoría de los cuatro humores se debe a Alcmeón de Crotona.|F|Alcmeón habló de equilibrio entre cualidades opuestas. La teoría de los cuatro humores es de Hipócrates.",
      "En la Grecia antigua coexistieron un modelo moral y un modelo natural de la enfermedad.|V"
    ],
    q: [
      "Un sanador atribuye la fiebre de un paciente a un espíritu que ha entrado en su cuerpo y combina hierbas con conjuros. ¿Con qué cultura encaja mejor?|Egipto|Mesopotamia|Grecia hipocrática|En Egipto predominaba la idea de posesión, y los sacerdotes-médicos unían remedios prácticos y conjuros.",
      "¿Qué intuición hipocrática sigue vigente pese al fracaso de la teoría humoral?|La influencia del estilo de vida|Los cuatro temperamentos|El origen divino del mal|La teoría aportó la salud como equilibrio y el peso del estilo de vida. Los temperamentos son de Galeno.",
      "¿Qué representaba Higía en la mitología griega?|La prevención|El remedio universal|La medicina|Panacea era el remedio universal y Asclepio, el dios de la medicina. De Higía procede «higiene».",
      "¿Qué cuatro humores describía la teoría hipocrática?|Sangre, flema, bilis amarilla y bilis negra|Sangre, linfa, bilis amarilla y bilis negra|Sangre, flema, bilis amarilla y saliva|La salud era el equilibrio de esos cuatro humores, y la enfermedad, su desequilibrio."
    ],
    inc: [
      "Sobre los modelos de la Antigüedad|Alcmeón situó la actividad mental en el corazón|Hipócrates defendió la prevención con dieta y ejercicio|En la China antigua la salud era equilibrio con el medio|Alcmeón situó en el cerebro el órgano de la actividad mental, una idea muy adelantada a su tiempo."
    ],
    seq: [],
    cls: [
      "Modelo de enfermedad|Sobrenatural: castigo en Mesopotamia; posesión en Egipto; conjuros|Natural: isonomía de Alcmeón; teoría humoral; observación clínica"
    ] },
  { t: "De Galeno al laboratorio: Edad Media, Renacimiento y modelo biomédico",
    tip: "Galeno heredó la teoría humoral y la convirtió en una teoría de temperamentos que dominó más de un milenio. Vesalio corrigió su anatomía y Descartes formuló el dualismo mente-cuerpo, que dejó la mente fuera de la medicina. Con Pasteur y Koch nació el modelo biomédico: una causa biológica, reduccionismo, dualismo, salud como ausencia de enfermedad y paciente pasivo. La transición epidemiológica hacia las enfermedades crónicas reveló sus límites.",
    v: [
      "Temperamentos=Sanguíneo, flemático, colérico o melancólico según el humor predominante",
      "Canon de medicina=Obra de Avicena, referencia en las universidades europeas durante siglos",
      "Vesalio=Publicó en 1543 una anatomía basada en disecciones humanas",
      "Harvey=Describió la circulación de la sangre",
      "Dualismo mente-cuerpo=Mente y cuerpo como sustancias distintas, según Descartes",
      "Teoría microbiana=Muchas enfermedades las causan microorganismos concretos (Pasteur y Koch)",
      "Reduccionismo=Explicar la enfermedad solo por moléculas, células y órganos",
      "Transición epidemiológica=Paso de las infecciones a las crónicas como principales causas de muerte"
    ],
    g: [
      "Galeno estudió la anatomía a partir de disecciones de ___, lo que le llevó a errores.|animales|personas|enfermos",
      "En el siglo XVII, ___ formuló el dualismo mente-cuerpo.|Descartes|Vesalio|Harvey",
      "Roma aportó una visión práctica de la ___ pública: acueductos, baños y alcantarillado.|higiene|medicina|asistencia",
      "En el modelo biomédico, la salud se entiende como ___ de enfermedad.|ausencia|prevención|aceptación",
      "Ante una diabetes tipo 2, el diagnóstico es solo el ___: el curso depende de la conducta.|principio|final|tratamiento"
    ],
    tf: [
      "Galeno convirtió la teoría humoral en una teoría de la personalidad basada en temperamentos.|V",
      "El dualismo mente-cuerpo se formuló en la Grecia clásica.|F|Lo formuló Descartes en el siglo XVII. Situarlo en la Grecia clásica es una trampa típica.",
      "En el modelo biomédico, el paciente es un receptor pasivo del tratamiento.|V",
      "El modelo biomédico fracasó ante las enfermedades infecciosas.|F|Al contrario: vacunas, antibióticos y cirugía redujeron las muertes por infecciones. Sus límites aparecen con las crónicas."
    ],
    q: [
      "Un médico diagnostica tuberculosis a un paciente, y otro, diabetes tipo 2 a una paciente. ¿En qué caso se queda más corto el modelo biomédico?|En la diabetes, porque su curso depende de la conducta|En la tuberculosis, porque su causa es un bacilo|En ambos por igual, porque son enfermedades orgánicas|En la tuberculosis, hallar el bacilo y elegir el antibiótico resuelve mucho. En la diabetes, todo depende de dieta, controles y medicación.",
      "¿Qué rasgo define al modelo biomédico?|Una causa biológica para cada enfermedad|La interacción de niveles de sistemas|La responsabilidad compartida del paciente|Busca un microbio, una lesión o una alteración concreta, y es reduccionista y dualista.",
      "¿Qué consecuencia duradera tuvo el dualismo de Descartes para la medicina?|Dejó la mente fuera de su campo|Integró la mente en el diagnóstico|Recuperó la teoría de los humores|Si el cuerpo es una máquina distinta de la mente, la medicina se ocupa del cuerpo y deja fuera lo mental.",
      "¿Quién conservó y amplió el saber griego durante la Edad Media?|La medicina árabe|Los anatomistas del Renacimiento|Los sacerdotes-médicos egipcios|Avicena escribió el Canon de medicina, texto de referencia en las universidades europeas durante siglos."
    ],
    inc: [
      "Sobre Galeno y el modelo biomédico|La teoría de los humores la formuló originalmente Galeno|La autoridad de Galeno duró más de un milenio|El modelo biomédico sigue siendo la base de la medicina|La teoría humoral es de Hipócrates. Galeno la heredó y la convirtió en una teoría de temperamentos."
    ],
    seq: [
      "Modelos de salud en la historia|Sobrenatural>Moral y natural griegos>Galeno y Edad Media>Biomédico>Biopsicosocial"
    ],
    cls: [] },
  { t: "Definir la salud: la OMS, sus críticas y el giro de Engel",
    tip: "La OMS (1946, en vigor desde 1948) definió la salud como completo bienestar físico, mental y social, y no solo ausencia de enfermedad. Fue un avance, pero se la critica por utópica, estática, medicalizadora y poco operativa. Engel (1977) propuso en Science el modelo biopsicosocial, que integra lo biológico, lo psicológico y lo social en niveles jerárquicos de sistemas. No niega la biología, la integra, y se discute si es una teoría contrastable o un marco heurístico.",
    v: [
      "Definición de la OMS=Completo bienestar físico, mental y social, no solo ausencia de enfermedad",
      "Definición utópica=Crítica que señala que un bienestar «completo» es inalcanzable",
      "Definición estática=Crítica que señala que describe un estado fijo y no un proceso",
      "Terris (1975)=Eliminó «completo» y añadió la capacidad de funcionamiento",
      "Huber et al. (2011)=Salud como capacidad de adaptarse y autogestionarse",
      "Continuo salud-enfermedad=Gradación por la que nos movemos a lo largo de la vida, no dos categorías",
      "Modelo biopsicosocial=Interacción de factores biológicos, psicológicos y sociales (Engel, 1977)",
      "Niveles jerárquicos=Organización de la molécula a la sociedad tomada de la teoría de sistemas"
    ],
    g: [
      "Engel publicó su propuesta en 1977 en la revista ___.|Science|Health Psychology|Psychosomatic Medicine",
      "La Constitución de la OMS se aprobó en 1946 y entró en vigor en ___.|1948|1946|1950",
      "Salleras (___) habló del nivel más alto posible de bienestar y capacidad funcional.|1985|1975|2011",
      "Se critica a la definición de la OMS por ___: cualquier malestar pasaría a ser un problema sanitario.|medicalizadora|poco operativa|reduccionista",
      "El modelo biopsicosocial implica un paciente activo, una responsabilidad ___ y equipos multidisciplinares.|compartida|individual|delegada"
    ],
    tf: [
      "El modelo biopsicosocial niega el papel de la biología en la enfermedad.|F|No la niega: la integra con lo psicológico y lo social. Es una trampa típica del PIR.",
      "La definición de la OMS supuso un avance porque describía la salud en positivo e incluía lo mental y lo social.|V",
      "Hay consenso en que el modelo biopsicosocial es una teoría falsable que especifica el peso de cada factor.|F|Es un debate: se le critica su vaguedad y se enseña más como marco heurístico que como teoría falsable.",
      "Engel era psiquiatra y criticó el modelo biomédico por reduccionista.|V"
    ],
    q: [
      "Lucía, de 45 años, lleva meses con lumbalgia. Teme moverse, piensa que acabará en silla de ruedas, sufre tensión laboral y tiene poco apoyo en casa. ¿Qué modelo tiene en cuenta todos estos elementos?|El biopsicosocial de Engel|El biomédico de Pasteur y Koch|El humoral de Hipócrates|El biomédico buscaría solo una lesión en el disco. El biopsicosocial añade miedo, pensamientos, trabajo y apoyo social.",
      "¿Qué crítica a la definición de la OMS señala que no orienta la práctica clínica?|Que no es operativa|Que es estática|Que es medicalizadora|Es difícil de medir y no orienta la práctica. Estática alude a que describe un estado fijo y no un proceso.",
      "¿En qué teoría se apoyó Engel para organizar la realidad en niveles?|La teoría de sistemas|La teoría microbiana|La teoría humoral|La realidad se organiza en niveles jerárquicos, de la molécula a la sociedad, y un cambio en uno repercute en los demás.",
      "¿Qué propuesta posterior a la OMS entiende la salud como capacidad de adaptarse y autogestionarse?|Huber et al. (2011)|Terris (1975)|Salleras (1985)|Es una de las más citadas como sustituta de la de la OMS. Terris añadió la capacidad de funcionamiento."
    ],
    inc: [
      "Sobre la definición de salud de la OMS|La reduce a la ausencia de enfermedad|Describe la salud en términos positivos|Incluye el bienestar mental y el social|La OMS afirma que la salud no es solamente la ausencia de afecciones. Esa reducción es propia del modelo biomédico."
    ],
    seq: [],
    cls: [
      "Modelo|Biomédico: causa biológica única; dualismo; paciente pasivo|Biopsicosocial: interacción de factores; paciente activo; responsabilidad compartida"
    ] }
] },
{ n: 2, t: "Una disciplina joven: origen y profesión", cap: 1, pir: "media", mods: [
  { t: "Precursores: medicina psicosomática, medicina conductual y salud conductual",
    tip: "La medicina psicosomática, de orientación psicoanalítica al principio (Alexander, Dunbar), puso en el centro la relación mente-cuerpo, pero sus perfiles de personalidad por enfermedad no se confirmaron. La medicina conductual nació en la Conferencia de Yale (1977) como campo interdisciplinar basado en el aprendizaje y la modificación de conducta. La salud conductual de Matarazzo se centró en mantener la salud de las personas sanas.",
    v: [
      "Franz Alexander=Estudió la úlcera, el asma y la hipertensión esencial como psicosomáticas",
      "Psychosomatic Medicine=Revista aparecida en 1939 que dio forma al campo",
      "Medicina psicosomática=Estudio de factores psicológicos en enfermedades físicas, de origen psicoanalítico",
      "Conferencia de Yale=Reunión de 1977 que definió la medicina conductual",
      "Medicina conductual=Campo interdisciplinar que aplica la ciencia de la conducta a la salud",
      "Biofeedback=Control de una respuesta fisiológica viendo su registro en una pantalla",
      "Salud conductual=Ámbito de Matarazzo centrado en mantener la salud de las personas sanas",
      "Flanders Dunbar=Autora psicosomática de orientación psicoanalítica, junto a Alexander"
    ],
    g: [
      "La medicina conductual surgió de la psicología del ___ y de la modificación de conducta.|aprendizaje|psicoanálisis|desarrollo",
      "Schwartz y Weiss (___) recogieron la definición de medicina conductual surgida en Yale.|1978|1977|1980",
      "Hoy se sabe que la causa principal de la úlcera es una ___, y el estrés actúa como modulador.|bacteria|conflicto|hormona",
      "Fumar o beber en exceso son, para Matarazzo, ___ conductuales.|patógenos|inmunógenos|correlatos",
      "La medicina psicosomática actual estudia las interacciones ___ con métodos empíricos.|psicofisiológicas|psicoanalíticas|psicosociales"
    ],
    tf: [
      "Los perfiles de personalidad específicos de cada enfermedad que propuso la medicina psicosomática se confirmaron.|F|No se confirmaron, y la idea de que un conflicto causa por sí solo una enfermedad resultó demasiado simple.",
      "La medicina conductual se definió como un campo interdisciplinar.|V",
      "El biofeedback y las técnicas operantes eran herramientas típicas de la medicina psicosomática.|F|Eran propias de la medicina conductual. La psicosomática partió del psicoanálisis.",
      "El modelo biopsicosocial de Engel proporcionó el marco teórico común a la nueva disciplina.|V"
    ],
    q: [
      "A una persona con cefalea tensional se le enseña a relajar los músculos viendo su actividad eléctrica en una pantalla. ¿Con qué precursor se asocia esta técnica?|Medicina conductual|Medicina psicosomática|Salud conductual|El biofeedback, junto con las técnicas operantes y la relajación, fue una herramienta típica de la medicina conductual.",
      "¿Qué movimiento se centraba en mantener la salud de las personas sanas?|La salud conductual|La medicina conductual|La medicina psicosomática|Matarazzo propuso la salud conductual para prevenir la enfermedad mediante las conductas cotidianas de las personas sanas.",
      "¿Cuál fue la gran aportación de la medicina psicosomática?|Poner en el centro la relación mente-cuerpo|Demostrar perfiles de personalidad por enfermedad|Explicar la úlcera por conflictos inconscientes|Lo hizo cuando la medicina la ignoraba. Los perfiles no se confirmaron y la úlcera se debe sobre todo a una bacteria.",
      "¿Qué base teórica tuvo al principio la medicina psicosomática?|El psicoanálisis|El aprendizaje|La teoría de sistemas|Alexander y Dunbar partieron del psicoanálisis. Después el campo adoptó la psicofisiología y los métodos empíricos."
    ],
    inc: [
      "Sobre los precursores|La medicina psicosomática nació en la Conferencia de Yale|Dunbar propuso perfiles de personalidad para enfermedades|La salud conductual distingue patógenos e inmunógenos|Yale (1977) definió la medicina conductual. La psicosomática tomó forma con la revista Psychosomatic Medicine (1939)."
    ],
    seq: [],
    cls: [
      "Precursor|Medicina psicosomática: Alexander; Dunbar; psicoanálisis|Medicina conductual: Yale 1977; biofeedback; técnicas operantes|Salud conductual: Matarazzo; personas sanas; inmunógenos conductuales"
    ] },
  { t: "La División 38 y la definición de Matarazzo",
    tip: "La APA creó en 1978 la División 38, de Health Psychology, nacimiento institucional de la disciplina. Matarazzo (1980) la definió como las aportaciones educativas, científicas y profesionales de la psicología a la promoción y el mantenimiento de la salud, la prevención y el tratamiento de la enfermedad, los correlatos etiológicos y diagnósticos y la mejora del sistema y la política sanitaria. Es un área dentro de la psicología y se distingue de la clínica por su foco en la salud física.",
    v: [
      "División 38=División de Health Psychology de la APA, creada en 1978",
      "Matarazzo (1980)=Autor de la definición de referencia de la disciplina",
      "Health Psychology=Revista oficial de la División 38, aparecida en 1982",
      "Correlatos etiológicos=Factores asociados al origen de la salud, la enfermedad y sus disfunciones",
      "Mejora del sistema sanitario=Objetivo de Matarazzo unido a la formulación de la política sanitaria",
      "Psicología clínica=Área centrada en evaluar, diagnosticar y tratar trastornos mentales",
      "Psicología de la salud=Área centrada en la salud física y la enfermedad con enfoque biopsicosocial",
      "Tipos de aportación=Educativas, científicas y profesionales, según Matarazzo"
    ],
    g: [
      "La APA creó la División 38 en ___.|1978|1977|1980",
      "Investigar si la soledad predice peor evolución tras un infarto es estudio de ___.|correlatos|promoción|tratamiento",
      "A diferencia de la medicina conductual, la psicología de la salud se entiende como un área ___ de la psicología.|dentro|fuera|independiente",
      "Mejorar la adherencia a la insulina en un adolescente es un ejemplo típico de la psicología ___.|de la salud|clínica|educativa",
      "La revista Health Psychology apareció en ___ como órgano oficial de la División 38.|1982|1978|1980"
    ],
    tf: [
      "La definición de Matarazzo incluye la mejora del sistema sanitario y la formulación de la política sanitaria.|V",
      "La División 38 se creó en la Conferencia de Yale de 1977.|F|Yale (1977) definió la medicina conductual. La División 38 de la APA se creó en 1978.",
      "La frontera entre psicología clínica y psicología de la salud es nítida y aceptada por todos.|F|No es nítida: la ansiedad ante un cáncer interesa a ambas, y dónde está la frontera es objeto de debate.",
      "La psicología de la salud recoge aportaciones de la psicología básica, social, evolutiva y clínica.|V"
    ],
    q: [
      "Un equipo propone que las consultas de atención primaria incluyan psicólogos. ¿Qué objetivo de Matarazzo persigue?|La mejora del sistema sanitario|La prevención de la enfermedad|El estudio de correlatos|Proponer cambios en la organización de los servicios corresponde a la mejora del sistema y la política sanitaria.",
      "Un programa para que los adolescentes de un instituto no empiecen a fumar corresponde, en la definición de Matarazzo, a…|la promoción de la salud|el tratamiento de la enfermedad|la mejora del sistema sanitario|Mantener sanos a quienes aún no fuman es promoción y mantenimiento de la salud.",
      "¿Qué rasgo distingue a la psicología de la salud de la clínica?|Su énfasis en promoción y ajuste a la enfermedad|Sus técnicas de intervención, distintas de las clínicas|Su foco en los trastornos mentales graves|Las técnicas son en gran parte las mismas. La clínica se centra en trastornos mentales, y la de la salud, en salud física y enfermedad.",
      "¿Por qué la psicología de la salud se considera un área dentro de la psicología y no un campo interdisciplinar?|Porque Matarazzo habla de aportaciones de la psicología|Porque nunca trabaja con otros profesionales sanitarios|Porque nació en la Conferencia de Yale de 1977|La definición habla de contribuciones de la psicología. En la práctica, eso sí, trabaja siempre en equipo."
    ],
    inc: [
      "Sobre la definición de Matarazzo (1980)|Se limita a los trastornos mentales graves|Incluye la prevención y el tratamiento de la enfermedad|Incluye los correlatos etiológicos y diagnósticos|Matarazzo no habla de trastornos mentales graves, sino de salud y enfermedad en general."
    ],
    seq: [
      "Hitos del nacimiento de la disciplina|Revista Psychosomatic Medicine (1939)>Conferencia de Yale (1977)>División 38 de la APA (1978)>Definición de Matarazzo (1980)>Revista Health Psychology (1982)"
    ],
    cls: [] },
  { t: "Qué hace un psicólogo de la salud y dónde trabaja",
    tip: "Sus funciones son evaluación, intervención, promoción y prevención, investigación, docencia y gestión sanitaria, en ámbitos como atención primaria, hospital, salud pública, comunidad y empresa. En el hospital destaca la interconsulta, a petición puntual de otro servicio, frente al enlace, con integración estable en el equipo. Belar y Deardorff (1995) piden conocimientos biomédicos y habilidades personales, y conviene no psicologizar los síntomas.",
    v: [
      "Interconsulta=Valoración de un paciente concreto a petición puntual de otro servicio",
      "Enlace=Integración estable del psicólogo en el equipo de un servicio",
      "Psicologizar=Atribuir a la mente síntomas que pueden tener otra causa",
      "Belar y Deardorff (1995)=Describieron las competencias biomédicas y personales del perfil",
      "Conocimientos biomédicos=Anatomía, fisiología, enfermedades, tratamientos y lenguaje médico",
      "Habilidades personales=Tolerar la frustración, ser flexible y convivir con el sufrimiento",
      "Salud pública=Ámbito de diseño y evaluación de campañas y programas de prevención",
      "Docencia y formación=Enseñar a otros sanitarios, por ejemplo, habilidades de comunicación"
    ],
    g: [
      "En el ___, el psicólogo participa en las reuniones del servicio y atiende de forma continuada a pacientes y familias.|enlace|interconsulta|cribado",
      "La prevención del estrés laboral es una tarea típica del ámbito de la ___.|empresa|comunidad|salud pública",
      "Diseñar y evaluar campañas corresponde a la función de promoción y ___.|prevención|docencia|gestión",
      "En una sesión clínica, el psicólogo resume en dos ___ qué le pasa al paciente y qué puede hacer el equipo.|frases|páginas|informes",
      "Atribuir a la mente un síntoma que puede tener otra causa se llama ___.|psicologizar|somatizar|medicalizar"
    ],
    tf: [
      "En la interconsulta, el psicólogo forma parte estable del equipo de un servicio.|F|Eso es el enlace. La interconsulta es una petición puntual de otro servicio sobre un paciente concreto.",
      "Según Belar y Deardorff, el psicólogo de la salud necesita conocimientos biomédicos suficientes.|V",
      "Con el paciente, el psicólogo de la salud debe presentarse como otro médico más del equipo.|F|Debe evitar parecer «otro médico» y no presentar la psicología como la única respuesta.",
      "Formar a otros profesionales sanitarios en habilidades de comunicación es una función del psicólogo de la salud.|V"
    ],
    q: [
      "Andrés, de 58 años, empieza hemodiálisis, falta a algunas sesiones y no sigue la restricción de líquidos. ¿Cuál es el objetivo principal del psicólogo del servicio?|Ayudarle a vivir lo mejor posible con su enfermedad|Diagnosticar y tratar un trastorno mental de base|Convencerle de que sus síntomas son psicológicos|Evalúa lo que entiende y sus obstáculos, pacta objetivos pequeños y orienta al equipo. No se trata de tratar un trastorno.",
      "Cardiología pide al psicólogo que valore a un hombre que no sigue el tratamiento tras un infarto. Es un ejemplo de…|interconsulta|enlace|prevención primaria|Es una petición puntual de otro servicio. En el enlace, el psicólogo está integrado de forma estable en el equipo.",
      "Abordar el malestar emocional y apoyar cambios de hábitos son tareas típicas de…|la atención primaria|la psicología de enlace|los servicios sociales|En atención primaria también se detectan problemas a tiempo. El enlace es hospitalario.",
      "¿Qué habilidad personal destacan Belar y Deardorff?|Tolerar la frustración|Dominar el lenguaje médico|Conocer la fisiología|El lenguaje médico y la fisiología son conocimientos biomédicos. Las habilidades personales incluyen flexibilidad y tolerancia a la frustración."
    ],
    inc: [
      "Sobre las funciones del psicólogo de la salud|Se limita a evaluar y tratar trastornos mentales|Prepara a pacientes para una cirugía|Asesora sobre la organización de los servicios|Sus funciones incluyen también promoción, prevención, investigación, docencia y gestión sanitaria."
    ],
    seq: [],
    cls: [
      "Modalidad hospitalaria|Interconsulta: petición puntual; paciente concreto; la solicita otro servicio|Enlace: integración estable; reuniones del equipo; atención continuada"
    ] },
  { t: "La profesión en España: PGS, PIR y marco legal",
    tip: "La especialidad de Psicología Clínica se reguló por el Real Decreto 2490/1998, con acceso por residencia PIR de cuatro años. La LOPS (Ley 44/2003) no incluyó al psicólogo sin especialidad. La Ley 33/2011, General de Salud Pública, creó en su disposición adicional séptima el Psicólogo General Sanitario, al que se accede con un máster habilitante. Psicología de la salud es un campo de estudio, y PGS y especialista son figuras profesionales.",
    v: [
      "Real Decreto 2490/1998=Norma que reguló la especialidad de Psicología Clínica",
      "LOPS=Ley 44/2003, de Ordenación de las Profesiones Sanitarias",
      "Ley 33/2011=Ley General de Salud Pública, que creó el PGS",
      "Disposición adicional séptima=Parte de la Ley 33/2011 que crea la nueva profesión sanitaria",
      "Psicólogo General Sanitario=Profesión sanitaria a la que se accede con un máster habilitante",
      "Máster habilitante=Requisito posterior al grado para ejercer como PGS",
      "PIR=Residencia de cuatro años en unidades acreditadas tras un examen nacional",
      "PEPC=Siglas del Psicólogo Especialista en Psicología Clínica"
    ],
    g: [
      "La residencia PIR dura ___ años.|cuatro|tres|dos",
      "La Ley 44/2003 ___ al graduado en Psicología sin especialidad entre las profesiones sanitarias.|no incluyó|incluyó|reconoció",
      "El PGS interviene sobre conductas que influyen en la salud siempre que no requieran atención ___.|especializada|hospitalaria|urgente",
      "El Psicólogo General Sanitario se creó en la disposición adicional ___ de la Ley 33/2011.|séptima|quinta|primera",
      "En Psicología Clínica, el tipo de título es el de ___ sanitario.|especialista|habilitado|generalista"
    ],
    tf: [
      "La Ley 44/2003 (LOPS) creó la profesión de Psicólogo General Sanitario.|F|La creó la Ley 33/2011, General de Salud Pública. La LOPS no incluyó al psicólogo sin especialidad.",
      "Psicología de la salud nombra un campo de estudio, mientras que PGS y especialista son figuras profesionales definidas por ley.|V",
      "El Máster en Psicología General Sanitaria da acceso al título de especialista en Psicología Clínica.|F|El máster habilita como PGS. El título de especialista se obtiene por la residencia PIR de cuatro años.",
      "El reparto de competencias entre PGS y especialista en Psicología Clínica es objeto de debate en la profesión.|V"
    ],
    q: [
      "Marta termina el grado y quiere optar a plazas especializadas de Psicología Clínica en hospitales públicos. ¿Qué vía necesita?|Aprobar el PIR y completar la residencia|Cursar el Máster en Psicología General Sanitaria|Inscribirse en la División 38 de la APA|El PIR da el título de especialista. El máster habilita como PGS, por ejemplo para una consulta privada sanitaria.",
      "¿Qué norma reguló la especialidad de Psicología Clínica?|El Real Decreto 2490/1998|La Ley 33/2011, de Salud Pública|La Ley 44/2003, de Ordenación|Estableció el acceso por residencia. La Ley 33/2011 creó el PGS, y la LOPS es la Ley 44/2003.",
      "Antes de la Ley 33/2011, ¿quién tenía reconocida la condición de profesional sanitario?|Solo el especialista en Psicología Clínica|Todo graduado en Psicología colegiado|Solo quien tuviera el máster habilitante|La LOPS no incluyó al psicólogo sin especialidad, lo que dejaba en situación incierta a muchos profesionales.",
      "¿Cuál es el ámbito del Psicólogo General Sanitario?|Conductas de salud que no requieren atención especializada|Atención especializada a los trastornos mentales en el SNS|Docencia universitaria en psicología de la salud|Investiga, evalúa e interviene sobre conductas que influyen en la salud. La atención especializada corresponde al especialista."
    ],
    inc: [
      "Sobre el marco legal en España|El PGS se forma por residencia PIR de cuatro años|La Ley 33/2011 creó la figura del PGS en España|El acceso al PIR exige superar un examen nacional|El PGS requiere el máster habilitante. La residencia PIR conduce al título de especialista en Psicología Clínica."
    ],
    seq: [],
    cls: [
      "Figura profesional|Psicólogo General Sanitario: Ley 33/2011; máster habilitante; sin atención especializada|Especialista en Psicología Clínica: Real Decreto 2490/1998; residencia PIR; atención especializada en el SNS"
    ] }
] },
{ n: 3, t: "Prevenir antes que curar: niveles, riesgos y determinantes", cap: 2, pir: "media", mods: [
  { t: "Primaria, secundaria, terciaria y cuaternaria",
    tip: "Los niveles clásicos se sitúan sobre la historia natural de la enfermedad (Leavell y Clark). La primaria evita que aparezca, la secundaria la detecta en fase preclínica con cribados y la terciaria reduce las secuelas de una enfermedad establecida. La cuaternaria (Jamoulle) protege del exceso de medicina: no se ocupa de las consecuencias de la enfermedad, sino de las de la intervención. La prevención de recaídas mantiene un cambio ya logrado.",
    v: [
      "Historia natural=Fases que recorre una enfermedad si nadie interviene (Leavell y Clark)",
      "Periodo prepatogénico=Persona sana pero expuesta a factores de riesgo",
      "Fase preclínica=Enfermedad ya iniciada, pero todavía sin síntomas",
      "Cribado=Prueba para detectar la enfermedad antes de que dé síntomas",
      "Prevención terciaria=Reduce secuelas y complicaciones de una enfermedad ya establecida",
      "Prevención cuaternaria=Protege frente al sobrediagnóstico, el sobretratamiento y la iatrogenia",
      "Iatrogenia=Daño causado por la propia atención sanitaria",
      "Prevención de recaídas=Estrategias para mantener un cambio logrado (Marlatt y Gordon, 1985)"
    ],
    g: [
      "La prevención cuaternaria la propuso el médico de familia ___.|Jamoulle|Gordon|Lalonde",
      "La mamografía de cribado es prevención ___.|secundaria|primaria|terciaria",
      "La rehabilitación cardiaca tras un infarto es prevención ___.|terciaria|secundaria|cuaternaria",
      "La prevención secundaria actúa en la fase ___ de la enfermedad.|preclínica|prepatogénica|clínica",
      "El programa de referencia en prevención de recaídas es el de Marlatt y ___ (1985).|Gordon|Jamoulle|Breslow"
    ],
    tf: [
      "La prevención cuaternaria es la última fase de la historia natural de la enfermedad, tras la terciaria.|F|No es una fase más: es una mirada crítica sobre las demás que protege del exceso de intervención médica.",
      "La promoción de la salud encaja sobre todo en la prevención primaria, aunque la desborda.|V",
      "Tomar la tensión arterial para detectar una hipertensión silenciosa es prevención primaria.|F|Detectar pronto una enfermedad en fase preclínica es prevención secundaria.",
      "La terciaria se ocupa de las consecuencias de la enfermedad, y la cuaternaria, de las consecuencias de la intervención médica.|V"
    ],
    q: [
      "Un hombre sano de 40 años, sin síntomas, pide repetir pruebas cardiacas cada pocos meses, y su médica le explica que no están indicadas y pueden dar falsos positivos. ¿Qué nivel de prevención aplica?|Cuaternaria|Terciaria|Secundaria|Evitar pruebas innecesarias protege del sobrediagnóstico y la iatrogenia. La terciaria actúa sobre una enfermedad ya establecida.",
      "La educación para el autocuidado de una persona con diabetes es prevención…|terciaria|secundaria|primaria|Busca reducir complicaciones y mejorar la calidad de vida en una enfermedad ya establecida.",
      "¿Qué busca la prevención secundaria?|Detectar la enfermedad en fase preclínica|Evitar la exposición a factores de riesgo|Reducir las secuelas tras el diagnóstico|Actúa cuando el tratamiento es más eficaz, sobre todo mediante cribados.",
      "Un programa enseña a exfumadores a anticipar situaciones de alto riesgo y a cuestionar las ideas que facilitan volver a fumar. ¿De qué se trata?|De prevención de recaídas|De prevención cuaternaria|De prevención universal|Busca mantener un cambio ya logrado, como el programa de Marlatt y Gordon (1985)."
    ],
    inc: [
      "Sobre los niveles de prevención|La vacuna de la gripe es prevención secundaria|El cinturón de seguridad es prevención primaria|La fisioterapia tras un ictus es prevención terciaria|La vacuna evita que la enfermedad aparezca: es prevención primaria."
    ],
    seq: [
      "Historia natural de la enfermedad|Periodo prepatogénico>Inicio biológico>Fase preclínica>Fase clínica>Curación, secuelas o cronicidad"
    ],
    cls: [
      "Nivel de prevención|Primaria: vacunas; agua potable; fomento del ejercicio|Secundaria: mamografía; tensión arterial; sangre oculta en heces|Terciaria: rehabilitación cardiaca; fisioterapia tras un ictus; autocuidado en la diabetes"
    ] },
  { t: "Universal, selectiva e indicada: la clasificación de Gordon",
    tip: "Gordon (1983) clasifica la prevención por el nivel de riesgo del grupo diana, no por la fase de la enfermedad. La universal se dirige a toda la población, la selectiva a subgrupos con riesgo superior a la media sin signos individuales y la indicada a personas con signos o síntomas precoces sin trastorno. No equivale de forma mecánica a la clasificación clásica y obliga a ajustar la intensidad de la intervención al riesgo.",
    v: [
      "Prevención universal=Dirigida a toda la población diana, sin seleccionar a nadie por su riesgo",
      "Prevención selectiva=Dirigida a subgrupos con riesgo superior a la media, sin signos individuales",
      "Prevención indicada=Dirigida a personas con signos precoces, sin criterios de trastorno",
      "Criterio de Gordon=Nivel de riesgo del grupo al que se dirige la intervención",
      "Criterio clásico=Momento de la enfermedad en que se actúa",
      "Ajuste de intensidad=Intervención más ligera cuanto más amplia, y más intensa cuanto más riesgo",
      "Etiquetado=Calificar sin motivo a personas sanas como «de riesgo»",
      "Gordon (1983)=Autor de la clasificación usada en drogodependencias y salud mental"
    ],
    g: [
      "Un programa de habilidades sociales para todo 1.º de ESO es prevención ___.|universal|selectiva|indicada",
      "Un taller para hijos de personas con dependencia del alcohol es prevención ___.|selectiva|indicada|universal",
      "Las intervenciones universales deben ser baratas y poco ___.|intrusivas|eficaces|duraderas",
      "Si el enunciado habla del ___ de población al que se dirige un programa, la respuesta está en Gordon.|tipo|tamaño|estadio",
      "La clasificación de Gordon es muy usada en drogodependencias y en ___.|salud mental|cardiología|oncología"
    ],
    tf: [
      "La prevención universal equivale siempre a la prevención primaria.|F|La correspondencia falla con frecuencia: las dos clasificaciones responden a preguntas distintas.",
      "La prevención selectiva se dirige a personas que ya muestran síntomas precoces.|F|Eso es la indicada. La selectiva elige por pertenecer a un grupo de más riesgo, sin signos individuales.",
      "Un programa selectivo para hijos de personas con alcoholismo es prevención primaria si ninguno bebe todavía.|V",
      "La clasificación de Gordon ayuda a no etiquetar sin motivo a personas sanas como «de riesgo».|V"
    ],
    q: [
      "Un programa breve se dirige a adolescentes que ya han tenido varias borracheras, sin cumplir criterios de trastorno. ¿Qué tipo de prevención es según Gordon?|Indicada|Selectiva|Terciaria|Se dirige a personas concretas con señales tempranas. La selectiva elige por grupo de riesgo, sin signos individuales.",
      "¿Qué criterio usa Gordon para clasificar la prevención?|El riesgo del grupo al que se dirige|La fase de la enfermedad en que actúa|El tipo de profesional que interviene|La clásica pregunta en qué momento se actúa. Gordon pregunta a quién se dirige la intervención y con qué riesgo.",
      "Un taller se ofrece a jóvenes que han abandonado los estudios, aunque ninguno muestre problemas. ¿Qué tipo de prevención es?|Selectiva|Indicada|Universal|Se selecciona por pertenecer a un subgrupo con riesgo superior a la media, sin signos individuales.",
      "¿Por qué las intervenciones indicadas pueden ser más intensas que las universales?|Porque se aplican a pocas personas con mucho riesgo|Porque llegan a toda la población sin seleccionar a nadie|Porque actúan antes de cualquier exposición|Las universales llegan a mucha gente que nunca desarrollaría el problema, por eso deben ser baratas y poco intrusivas."
    ],
    inc: [
      "Sobre la clasificación de Gordon|La indicada exige un trastorno ya diagnosticado|La universal no selecciona a nadie por su riesgo|La selectiva se basa en la pertenencia a un grupo|La indicada se dirige a personas con signos precoces que todavía no cumplen criterios de trastorno."
    ],
    seq: [],
    cls: [
      "Tipo de prevención de Gordon|Universal: todo un curso escolar; sin criterio de selección|Selectiva: hijos de padres con alcoholismo; jóvenes que abandonan los estudios|Indicada: adolescentes con borracheras repetidas; síntomas depresivos sin diagnóstico"
    ] },
  { t: "Hábitos que protegen y hábitos que dañan",
    tip: "Con la transición epidemiológica, buena parte de la prevención pasó a consistir en cambiar conductas. Matarazzo distinguió inmunógenos y patógenos conductuales. Un factor de riesgo aumenta la probabilidad de enfermar, pero no es causa suficiente, y puede ser modificable o no. Belloc y Breslow (1972) identificaron en Alameda siete hábitos ligados a mejor salud y supervivencia. Cambiar cuesta porque el placer es inmediato y seguro, y el daño, lejano y probable.",
    v: [
      "Conducta de salud=Cualquier conducta que influye en la salud, se realice o no con esa intención",
      "Inmunógeno conductual=Conducta que protege la salud, como hacer ejercicio o no fumar",
      "Patógeno conductual=Conducta que aumenta el riesgo de enfermar, como el sedentarismo",
      "Factor de riesgo=Característica o conducta que aumenta la probabilidad de un problema de salud",
      "Factor de protección=Reduce la probabilidad de enfermar o amortigua el efecto de los riesgos",
      "Factor no modificable=Edad, sexo o genética, útiles para decidir a quién dirigirse",
      "Estudio de Alameda=Seguimiento de Belloc y Breslow (1972) que halló siete hábitos saludables",
      "Factores macrosociales=Disponibilidad de la sustancia, tolerancia cultural o publicidad"
    ],
    g: [
      "Belloc y Breslow (1972) identificaron ___ hábitos asociados a mejor salud y supervivencia.|siete|cinco|diez",
      "Uno de los hábitos de Alameda es dormir ___ horas.|siete u ocho|seis o siete|ocho o nueve",
      "La poca cohesión familiar o el consumo entre amigos son factores ___ del consumo de drogas.|microsociales|macrosociales|individuales",
      "Un factor de riesgo no es una causa ___: aumenta la probabilidad en un grupo.|suficiente|probable|ambiental",
      "Las consecuencias placenteras de las conductas de riesgo son inmediatas y ___.|seguras|lejanas|probables"
    ],
    tf: [
      "En el estudio de Alameda, cuantos más hábitos se cumplían, mejor era la salud, con independencia de la edad.|V",
      "Hacerse revisiones médicas anuales era uno de los siete hábitos de Alameda.|F|Los siete eran sueño, desayuno, no picar, peso, ejercicio, alcohol moderado y no fumar.",
      "Que un abuelo fumador viviera noventa años desmiente que fumar sea un factor de riesgo.|F|Un factor de riesgo aumenta la probabilidad en un grupo, pero no determina qué le pasará a cada persona.",
      "La prevención usa los factores no modificables para decidir a quién dirigirse.|V"
    ],
    q: [
      "Elena sabe que fumar es perjudicial, pero el alivio del cigarrillo es inmediato y el cáncer le parece lejano e incierto. ¿Qué explica mejor su dificultad para dejarlo?|El contraste entre consecuencias inmediatas y lejanas|La falta de información sobre el riesgo del tabaco|Un factor de riesgo no modificable de tipo genético|El placer es inmediato y seguro, y el daño, lejano y probable. Saber qué es sano es necesario, pero no suficiente.",
      "¿Cuál de estos es un factor de riesgo macrosocial del consumo de drogas?|La publicidad de la sustancia|El consumo dentro del grupo de amigos|La poca cohesión familiar|Los macrosociales son de la sociedad en su conjunto. La familia y los amigos son factores microsociales.",
      "¿Quién acuñó los términos inmunógeno y patógeno conductual?|Matarazzo|Belloc y Breslow|Lalonde|Los usó para ordenar las conductas de salud. Belloc y Breslow estudiaron los siete hábitos de Alameda.",
      "Los antecedentes familiares de una enfermedad son un factor de riesgo…|biológico y no modificable|conductual y modificable|ambiental y modificable|No pueden cambiarse. La prevención los usa para decidir a quién dirigir sus acciones."
    ],
    inc: [
      "Sobre los hábitos de Alameda|Incluyen beber dos litros de agua al día|Incluyen desayunar casi todos los días|Incluyen no picar entre horas|Los siete hábitos fueron sueño, desayuno, no picar, peso adecuado, ejercicio, alcohol moderado y no fumar."
    ],
    seq: [],
    cls: [
      "Conducta según Matarazzo|Inmunógenos: ejercicio; dormir lo suficiente; usar preservativo|Patógenos: fumar; sedentarismo; conducción temeraria"
    ] },
  { t: "Más allá del individuo: los determinantes sociales",
    tip: "Los determinantes de la salud son factores personales, sociales, económicos y ambientales. Lalonde (1974) los agrupó en biología humana, medio ambiente, estilo de vida y organización de la atención sanitaria, y señaló que casi todo el gasto iba a la atención médica. Dahlgren y Whitehead (1991) los ordenan en capas concéntricas, y cada capa condiciona a las interiores. Las intervenciones solo individuales pueden aumentar las desigualdades, y las estructurales llegan a todos.",
    v: [
      "Determinantes de la salud=Factores personales, sociales, económicos y ambientales que influyen en ella",
      "Informe Lalonde=Documento canadiense de 1974 con cuatro campos de determinantes",
      "Biología humana=Campo de Lalonde con herencia, edad, sexo y maduración",
      "Organización sanitaria=Campo de Lalonde sobre acceso, calidad y cobertura de los servicios",
      "Capas concéntricas=Estructura del modelo de Dahlgren y Whitehead (1991)",
      "Desigualdades sociales en salud=Diferencias sistemáticas según educación, renta, sexo, origen o residencia",
      "Inequidades=Desigualdades de salud evitables e injustas",
      "Medidas estructurales=Impuestos al tabaco, espacios sin humo o mejores comedores escolares"
    ],
    g: [
      "Lalonde era ministro de Sanidad de ___.|Canadá|Estados Unidos|Reino Unido",
      "En el modelo de Dahlgren y Whitehead, cada capa ___ a las interiores.|condiciona|sustituye|ignora",
      "En el centro del modelo de Dahlgren y Whitehead están la edad, el sexo y los factores ___.|hereditarios|conductuales|económicos",
      "La familia, las amistades y el vecindario forman la capa de redes sociales y ___.|comunitarias|laborales|familiares",
      "Las intervenciones solo individuales pueden ___ las desigualdades si las aprovechan quienes tienen más recursos.|aumentar|eliminar|ocultar"
    ],
    tf: [
      "El informe Lalonde señaló que la mayor parte del gasto se dedicaba a los estilos de vida y al ambiente.|F|Fue al revés: casi todo iba a la atención médica, y estilos de vida y ambiente recibían poca inversión.",
      "Trabajar por la equidad significa reducir las diferencias entre grupos, no solo mejorar la media.|V",
      "Según el modelo de Dahlgren y Whitehead, el tabaquismo y la obesidad se reparten al azar entre grupos sociales.|F|Suelen ser más frecuentes en los grupos con menos recursos, porque cada capa condiciona a las interiores.",
      "Los impuestos al tabaco actúan sobre las capas externas del modelo de Dahlgren y Whitehead.|V"
    ],
    q: [
      "Un ayuntamiento quiere reducir la obesidad infantil y duda entre una charla informativa para familias y mejorar los menús de los comedores escolares. ¿Qué opción llega a todos sin aumentar las desigualdades?|Mejorar los comedores escolares|La charla para las familias|Ambas tienen el mismo efecto|Las medidas estructurales actúan sobre capas externas y llegan a todos. Las informativas las aprovechan más quienes tienen recursos.",
      "En el modelo de Dahlgren y Whitehead, la vivienda, el empleo y la educación pertenecen a…|las condiciones de vida y de trabajo|las redes sociales y comunitarias|los estilos de vida individuales|Es la cuarta capa, entre las redes sociales y las condiciones socioeconómicas, culturales y ambientales generales.",
      "¿A qué campo de Lalonde pertenecen las condiciones de trabajo?|Medio ambiente|Estilo de vida|Organización sanitaria|El medio ambiente incluye la contaminación, la vivienda, las condiciones de trabajo y el entorno social.",
      "¿Cuándo se habla de inequidades en salud?|Cuando las diferencias son evitables e injustas|Cuando las diferencias son de origen genético|Cuando la media de salud de un país empeora|Las desigualdades son diferencias sistemáticas. Si son evitables e injustas, se habla de inequidades."
    ],
    inc: [
      "Sobre los determinantes de la salud|Lalonde los ordenó en capas concéntricas|Dahlgren y Whitehead los ordenan en capas|El estilo de vida es un campo de Lalonde|Las capas concéntricas son de Dahlgren y Whitehead (1991). Lalonde (1974) agrupó los determinantes en cuatro campos."
    ],
    seq: [
      "Capas de Dahlgren y Whitehead, de dentro afuera|Edad, sexo y herencia>Estilos de vida individuales>Redes sociales y comunitarias>Condiciones de vida y de trabajo>Condiciones socioeconómicas, culturales y ambientales"
    ],
    cls: [
      "Campo de Lalonde|Biología humana: herencia; edad; maduración|Estilo de vida: dieta; tabaco; conducta sexual|Medio ambiente: contaminación; vivienda; condiciones de trabajo"
    ] }
] },
{ n: 4, t: "Por qué cuidamos (o no) nuestra salud: modelos de cognición social", cap: 2, pir: "alta", mods: [
  { t: "El Modelo de Creencias de Salud",
    tip: "El MCS nació en los años cincuenta para entender por qué la gente no acudía a pruebas de detección de la tuberculosis, y su formulación clásica es de Rosenstock (1966). La amenaza percibida es la suma de susceptibilidad y gravedad, y se completa con beneficios menos barreras, claves para la acción y, desde 1988, autoeficacia. En el metaanálisis de Carpenter (2010), beneficios y barreras fueron los mejores predictores, y gravedad y susceptibilidad, los más débiles.",
    v: [
      "Susceptibilidad percibida=Creencia de que uno puede contraer la enfermedad",
      "Gravedad percibida=Creencia sobre cuán serias serían las consecuencias médicas y sociales",
      "Amenaza percibida=Suma de susceptibilidad y gravedad, componente motivacional del modelo",
      "Barreras percibidas=Costes, molestias, miedo, dinero o tiempo que supone la conducta",
      "Claves para la acción=Estímulos internos o externos que disparan la conducta",
      "Variables modificadoras=Edad, sexo o conocimientos, que influyen a través de las creencias",
      "Rosenstock (1966)=Autor de la formulación clásica del modelo",
      "Carpenter (2010)=Metaanálisis de 18 estudios que halló una predicción modesta"
    ],
    g: [
      "La autoeficacia se añadió al modelo en ___ (Rosenstock, Strecher y Becker).|1988|1966|1975",
      "Un síntoma o un dolor son claves para la acción ___.|internas|externas|modificadoras",
      "Becker y Maiman (1975) aplicaron el modelo al seguimiento de las ___ médicas.|recomendaciones|exploraciones|revisiones",
      "Según Carpenter (2010), los predictores más fuertes fueron los beneficios y las ___.|barreras|claves|amenazas",
      "El modelo nació para entender por qué la gente no acudía a pruebas de detección de la ___.|tuberculosis|diabetes|hipertensión"
    ],
    tf: [
      "La amenaza percibida resulta de combinar los beneficios y las barreras percibidas.|F|La amenaza es la suma de susceptibilidad y gravedad. Beneficios y barreras forman otro componente.",
      "Según Carpenter (2010), la amenaza, el componente más asociado al modelo, es la que menos predice la conducta.|V",
      "La autoeficacia formaba parte del modelo desde su formulación en los años cincuenta.|F|Se añadió en 1988, al ver que el modelo fallaba con conductas difíciles de mantener, como dejar de fumar.",
      "El modelo no especifica cómo se combinan sus componentes.|V"
    ],
    q: [
      "Rosario, de 52 años, recibe una carta para un cribado de cáncer colorrectal. Su padre tuvo cáncer de colon, pero la prueba le da vergüenza y duda de saber recoger la muestra. ¿Qué intervención es más prometedora según la evidencia?|Explicarle el procedimiento para reducir barreras|Insistir en lo grave que es el cáncer de colon|Enviarle una segunda carta de citación idéntica|Beneficios y barreras predicen mejor que la gravedad. Explicar el procedimiento reduce barreras y aumenta la autoeficacia.",
      "La carta de citación que recibe una persona para un cribado es, en el MCS…|una clave externa|una barrera percibida|una variable modificadora|Las claves externas son avisos, campañas o la enfermedad de un amigo. Las internas son síntomas.",
      "¿Por qué se añadió la autoeficacia al Modelo de Creencias de Salud?|Fallaba con conductas difíciles de mantener|Fallaba al predecir conductas puntuales|No incluía la gravedad percibida|Rosenstock, Strecher y Becker (1988) la añadieron porque el modelo funcionaba mal con conductas como dejar de fumar.",
      "¿Cómo influyen la edad o los conocimientos en el MCS?|Indirectamente, a través de las creencias|De forma directa, sin pasar por las creencias|Como parte de la amenaza percibida|Son variables modificadoras: actúan de forma indirecta, a través de las creencias de la persona."
    ],
    inc: [
      "Sobre el Modelo de Creencias de Salud|La amenaza incluye los beneficios y las barreras|La amenaza percibida suma susceptibilidad y gravedad|Su poder predictivo es modesto según Carpenter (2010)|La amenaza solo incluye susceptibilidad y gravedad. Incluir beneficios o barreras es una trampa típica del PIR."
    ],
    seq: [],
    cls: [
      "Componente del MCS|Amenaza percibida: susceptibilidad; gravedad|Valoración de la conducta: beneficios; barreras|Claves para la acción: síntoma; carta de citación; campaña"
    ] },
  { t: "Actitudes, normas y control: de la Acción Razonada a la Conducta Planificada",
    tip: "En la Acción Razonada de Fishbein y Ajzen (1975), la intención es el determinante inmediato de la conducta y depende de la actitud y la norma subjetiva. La Conducta Planificada de Ajzen (1991) añade el control conductual percibido, que actúa por una vía indirecta, a través de la intención, y otra directa sobre la conducta. Explica en torno al 39 % de la varianza de la intención y al 27 % de la conducta, y un 19 % en estudios prospectivos de salud: la intención no garantiza la conducta.",
    v: [
      "Teoría de la Acción Razonada=Modelo de Fishbein y Ajzen (1975) basado en actitud y norma subjetiva",
      "Intención=Determinante inmediato de la conducta según la Acción Razonada",
      "Actitud hacia la conducta=Valoración positiva o negativa de realizarla, según sus resultados esperados",
      "Norma subjetiva=Lo que otros importantes esperan de uno, ponderado por la motivación para complacerlos",
      "Control conductual percibido=Creencia sobre lo fácil o difícil que será realizar la conducta",
      "Vía directa=Efecto del control percibido sobre la conducta sin pasar por la intención",
      "Armitage y Conner (2001)=Metaanálisis de 185 estudios sobre la Conducta Planificada",
      "Creencias sobre resultados=Base de la actitud: qué consecuencias se esperan de la conducta"
    ],
    g: [
      "La Teoría de la Conducta Planificada es de Ajzen (___).|1991|1975|1988",
      "En el metaanálisis de Armitage y Conner, la TCP explicó en torno al ___ de la varianza de la intención.|39 %|27 %|19 %",
      "En estudios prospectivos de conductas de salud, McEachan et al. (2011) hallaron en torno a un ___ de varianza de la conducta.|19 %|27 %|39 %",
      "El control percibido incluye factores internos, como las habilidades, y externos, como los ___.|obstáculos|valores|deseos",
      "La Acción Razonada funciona bien con conductas bajo pleno control ___.|voluntario|social|automático"
    ],
    tf: [
      "El control conductual percibido forma parte de la Teoría de la Acción Razonada.|F|Lo añadió la Conducta Planificada (Ajzen, 1991). Atribuirlo a la Acción Razonada es una trampa típica.",
      "Cuando la percepción de control es realista, el control percibido puede predecir la conducta sin pasar por la intención.|V",
      "La Conducta Planificada predice mejor la conducta que la intención.|F|Es al revés: explica en torno al 39 % de la intención y al 27 % de la conducta, y aún menos en estudios prospectivos.",
      "A la Conducta Planificada se le critica que deja fuera los hábitos, las emociones y los procesos automáticos.|V"
    ],
    q: [
      "Sara valora mucho el ejercicio y su familia la anima a hacerlo, pero no lo practica porque no tiene tiempo ni un lugar cercano. ¿Qué componente explica su conducta mejor que la Acción Razonada?|El control conductual percibido|La norma subjetiva|La actitud hacia la conducta|La Acción Razonada falla con conductas que exigen recursos u oportunidades. La TCP añade el control percibido para cubrirlas.",
      "«Mi pareja quiere que deje de fumar.» ¿A qué componente corresponde esta creencia?|A la norma subjetiva|A la actitud|Al control percibido|Es la percepción de lo que esperan los otros importantes, ponderada por la motivación para complacerlos.",
      "¿Por qué vías actúa el control percibido en la Conducta Planificada?|Sobre la intención y sobre la conducta|Solo sobre la intención, como la actitud|Sobre la actitud y la norma subjetiva|Quien se siente capaz forma intenciones más firmes, y si el control percibido es realista predice por sí mismo la conducta.",
      "Para que unos universitarios usen el preservativo, trabajar que sepan negociar su uso y tengan acceso a él actúa sobre…|el control percibido|la norma subjetiva|la actitud|Habilidades y acceso son factores internos y externos del control. La norma sería lo que hacen sus compañeros."
    ],
    inc: [
      "Sobre la Acción Razonada y la Conducta Planificada|La TAR incluye una vía directa a la conducta|La TCP añade el control conductual percibido|En la TAR, la intención depende de actitud y norma|La Acción Razonada no tiene vía directa a la conducta. La vía directa sale del control percibido en la TCP."
    ],
    seq: [],
    cls: [
      "Teoría|Acción Razonada: Fishbein y Ajzen 1975; solo actitud y norma subjetiva; sin vía directa|Conducta Planificada: Ajzen 1991; control conductual percibido; vía directa a la conducta"
    ] },
  { t: "Miedo y eficacia: la Teoría de la Motivación para la Protección",
    tip: "Rogers (1975) propuso la TMP para explicar cuándo funcionan los mensajes de miedo, y en 1983 incorporó la autoeficacia. La persona evalúa la amenaza (gravedad y vulnerabilidad, menos las recompensas de la conducta de riesgo) y el afrontamiento (eficacia de la respuesta y autoeficacia, menos los costes). Juntas producen la motivación de protección. Una amenaza alta sin una respuesta eficaz y factible puede llevar a la negación y la evitación.",
    v: [
      "Vulnerabilidad percibida=Probabilidad estimada de que el daño le ocurra a uno",
      "Recompensas desadaptativas=Lo que se gana manteniendo la conducta de riesgo, como placer o aprobación",
      "Eficacia de la respuesta=Creencia de que la conducta recomendada reduce de verdad la amenaza",
      "Costes de la respuesta=Esfuerzo, dinero, molestias o efectos secundarios de protegerse",
      "Motivación de protección=Intención de actuar que resulta de las dos evaluaciones",
      "Evaluación del afrontamiento=Eficacia de la respuesta y autoeficacia, menos los costes",
      "Evaluación de la amenaza=Gravedad y vulnerabilidad, menos las recompensas del riesgo",
      "Afrontamiento desadaptativo=Negar el riesgo, evitar pensar en él o adoptar una actitud fatalista"
    ],
    g: [
      "Rogers incorporó la autoeficacia a la TMP en su revisión de ___.|1983|1975|1988",
      "En la TMP, las recompensas de la conducta desadaptativa ___ motivación de protección.|restan|suman|aportan",
      "Un mensaje que aumenta mucho la amenaza sin ofrecer una respuesta eficaz puede provocar ___.|negación|protección|adherencia",
      "Frente al MCS, la TMP tiene en cuenta lo que se ___ al abandonar la conducta de riesgo.|pierde|gana|arriesga",
      "La aprobación del grupo es una recompensa ___ de la conducta de riesgo.|extrínseca|intrínseca|biológica"
    ],
    tf: [
      "Según la TMP, aumentar al máximo el miedo es la forma más eficaz de que la gente se proteja.|F|Una amenaza alta sin una respuesta eficaz y factible puede provocar evitación y negación, no protección.",
      "En la TMP, la autoeficacia forma parte de la evaluación del afrontamiento.|V",
      "En la TMP, los costes de la respuesta forman parte de la evaluación de la amenaza.|F|Los costes restan en la evaluación del afrontamiento. En la de la amenaza restan las recompensas del riesgo.",
      "La motivación de protección se expresa como intención de actuar.|V"
    ],
    q: [
      "Luis, de 45 años, tiene la tensión alta. Ve el ictus como grave y probable, pero cree que reducir la sal no sirve de mucho y que no sabrá cocinar sin ella. Según la TMP, ¿qué es lo más probable?|Que minimice el riesgo|Que reduzca la sal|Que busque más información|La amenaza es alta, pero la baja eficacia de la respuesta y la baja autoeficacia llevan a un afrontamiento desadaptativo.",
      "La creencia de que usar crema solar previene de verdad el cáncer de piel es, en la TMP…|la eficacia de la respuesta|la autoeficacia|la vulnerabilidad percibida|Es la creencia de que la conducta reduce la amenaza. La autoeficacia sería sentirse capaz de aplicarla.",
      "¿Qué tipo de mensaje funciona mejor según la TMP?|Amenaza creíble, qué hacer y refuerzo de la capacidad|Amenaza máxima con imágenes lo más impactantes posible|Información neutra que evita mencionar cualquier riesgo|Combinar una amenaza creíble, información clara sobre qué hacer y la sensación de poder hacerlo evita la negación.",
      "¿En qué se diferencia la TMP del Modelo de Creencias de Salud?|Separa amenaza y afrontamiento|Ignora la gravedad percibida|Excluye la autoeficacia|Además, la TMP tiene en cuenta lo que se pierde al abandonar la conducta de riesgo. Ambos modelos incluyen gravedad y autoeficacia."
    ],
    inc: [
      "Sobre la Motivación para la Protección|La autoeficacia se integró en la versión de 1975|Las recompensas del riesgo restan motivación|El afrontamiento puede ser adaptativo o desadaptativo|Rogers la incorporó en la revisión de 1983. La versión de 1975 se centraba en los mensajes de miedo."
    ],
    seq: [],
    cls: [
      "Evaluación en la TMP|Amenaza: gravedad; vulnerabilidad; recompensas de la conducta de riesgo|Afrontamiento: eficacia de la respuesta; autoeficacia; costes de la respuesta"
    ] },
  { t: "Bandura y la autoeficacia",
    tip: "Bandura presentó la autoeficacia en 1977 y la integró en su Teoría Social Cognitiva (1986). Es la creencia en la propia capacidad para organizar y ejecutar las acciones necesarias para un resultado. Se distingue de la expectativa de resultado y de la autoestima, y es específica de cada conducta y situación. Sus fuentes son las experiencias de dominio (la más potente), la experiencia vicaria, la persuasión verbal y los estados fisiológicos y emocionales.",
    v: [
      "Autoeficacia=Creencia en la propia capacidad para organizar y ejecutar acciones concretas",
      "Expectativa de resultado=Creencia de que una conducta producirá cierta consecuencia",
      "Experiencias de dominio=Éxitos propios previos en la misma conducta o en una parecida",
      "Experiencia vicaria=Ver a personas parecidas a uno conseguirlo",
      "Persuasión verbal=Que alguien creíble nos diga que podemos hacerlo",
      "Estados fisiológicos=Interpretación de las propias sensaciones, como la fatiga",
      "Determinismo recíproco=Influencia mutua entre persona, conducta y ambiente (Bandura, 1986)",
      "Teoría Social Cognitiva=Marco de Bandura (1986) en el que integró la autoeficacia"
    ],
    g: [
      "Bandura presentó el concepto de autoeficacia en ___.|1977|1986|1991",
      "«Soy capaz de no fumar en la cena con mis amigos» es una expectativa de ___.|autoeficacia|resultado|control",
      "La autoeficacia es ___ de cada conducta y situación.|específica|independiente|anterior",
      "La experiencia vicaria funciona mejor cuanto más se ___ uno con el modelo.|identifica|compara|enfrenta",
      "El efecto de la persuasión verbal es ___ si la experiencia lo contradice.|frágil|mayor|estable"
    ],
    tf: [
      "La persuasión verbal es la fuente más potente de autoeficacia.|F|Lo son las experiencias de dominio. El efecto de la persuasión es frágil si la experiencia lo contradice.",
      "Se puede saber que el ejercicio es bueno y dudar de poder mantenerlo.|V",
      "La autoeficacia equivale a una autoestima elevada o a una confianza general en uno mismo.|F|Es específica de cada conducta y situación: no es autoestima ni confianza general.",
      "El control conductual percibido de la Conducta Planificada es un concepto muy cercano a la autoeficacia.|V"
    ],
    q: [
      "Un programa de caminatas para mayores empieza con paseos cortos para que cada participante compruebe que puede completarlos. ¿Qué fuente de autoeficacia trabaja sobre todo?|Las experiencias de dominio|La observación de modelos parecidos|La persuasión verbal del monitor|Las metas pequeñas y alcanzables generan logros propios, la fuente más potente de autoeficacia.",
      "«Si dejo de fumar, mi respiración mejorará.» ¿Qué expresa esta frase?|Una expectativa de resultado|Una expectativa de autoeficacia|Un estado emocional|Afirma que la conducta producirá una consecuencia. La autoeficacia sería creerse capaz de dejar de fumar.",
      "Una persona empieza a ir al gimnasio, conoce gente que entrena, y ese entorno refuerza su conducta. ¿Qué concepto ilustra?|El determinismo recíproco|La experiencia vicaria|La expectativa de resultado|Persona, conducta y ambiente se influyen mutuamente, como propone la Teoría Social Cognitiva.",
      "Un participante interpreta el cansancio al subir una cuesta como señal de incapacidad y pierde confianza. ¿Qué fuente de autoeficacia interviene?|Los estados fisiológicos|La persuasión verbal|Las experiencias de dominio|Influye la interpretación de las propias sensaciones: si el cansancio se ve como normal, no se pierde confianza."
    ],
    inc: [
      "Sobre las fuentes de la autoeficacia|La experiencia vicaria es la fuente más potente|La persuasión verbal ayuda, pero su efecto es frágil|Su efecto depende de cómo se interpreten las sensaciones|Las experiencias de dominio son la fuente más potente. La vicaria funciona mejor cuanto más se identifica uno con el modelo."
    ],
    seq: [],
    cls: [
      "Fuente de autoeficacia|Experiencias de dominio: metas pequeñas alcanzables; éxitos previos propios|Experiencia vicaria: modelos de edad parecida; ver a otros conseguirlo|Persuasión verbal: ánimo por los progresos; alguien creíble dice que puedes"
    ] }
] }
);

// SAIMAP Psicología · Salud · Unidades 05–08
window.COURSE.units.push(
{ n: 5, t: "Del querer al hacer: etapas, volición y COM-B", cap: 2, pir: "alta", mods: [
  { t: "El Modelo Transteórico: etapas y procesos",
    tip: "El Modelo Transteórico de Prochaska y DiClemente (1983) nació del estudio de fumadores y describe el cambio como un proceso en etapas definidas por plazos de 6 meses y de 1 mes. Los procesos experienciales predominan al principio y los conductuales a partir de la preparación. Al acercarse a la acción, los pros superan a los contras y la autoeficacia crece. La recaída forma parte del proceso, que avanza en espiral.",
    v: [
      "Precontemplación=No piensa cambiar en los próximos 6 meses",
      "Contemplación=Se plantea cambiar en los próximos 6 meses",
      "Preparación=Piensa cambiar en el próximo mes",
      "Acción=Ha cambiado la conducta hace menos de 6 meses",
      "Mantenimiento=Sostiene el cambio desde hace más de 6 meses",
      "Terminación=Etapa añadida en algunas versiones, sin tentación de volver atrás",
      "Balance decisional=Comparación de los pros y los contras del cambio",
      "Autoliberación=Proceso conductual que consiste en comprometerse con firmeza a cambiar"
    ],
    g: [
      "Informarse sobre el problema es el proceso de aumento de la ___.|concienciación|autoeficacia|reevaluación",
      "Retirar los desencadenantes de la conducta problema es el proceso de control de ___.|estímulos|contingencias|impulsos",
      "A lo largo de las etapas, la autoeficacia crece y la ___ disminuye.|tentación|motivación|intención",
      "La reevaluación ___ consiste en valorar cómo afecta la propia conducta a los demás.|ambiental|personal|dramática",
      "El avance por las etapas se parece más a una ___ que a una línea recta.|espiral|escalera|pirámide"
    ],
    tf: [
      "La autoliberación es un proceso experiencial típico de la contemplación.|F|Es un proceso conductual, propio de la preparación y la acción. Situarla en la contemplación es la trampa típica.",
      "En el Modelo Transteórico, una recaída no se interpreta como un fracaso, sino como parte del proceso.|V",
      "La preparación se define por la intención de cambiar en los próximos 6 meses.|F|Ese plazo define la contemplación. La preparación implica intención de cambiar en el próximo mes.",
      "El modelo se llama transteórico porque quería integrar procesos de cambio de distintas escuelas terapéuticas.|V"
    ],
    q: [
      "Pilar, fumadora de 52 años, ha pedido cita en la consulta de deshabituación para el mes que viene. ¿En qué etapa está?|Preparación|Contemplación|Acción|Tiene intención de cambiar en el próximo mes y ya ha dado un paso concreto, lo que define la preparación.",
      "Un hombre nada dos veces por semana desde hace cuatro meses. ¿En qué etapa del Modelo Transteórico está?|Acción|Mantenimiento|Preparación|Ha cambiado hace menos de 6 meses. Pasaría a mantenimiento al superar ese plazo.",
      "¿Qué proceso de cambio pertenece a la familia experiencial?|Alivio dramático|Contracondicionamiento|Manejo de contingencias|El alivio dramático, las emociones intensas ante el riesgo, es experiencial. Los otros dos son procesos conductuales.",
      "Con una persona en precontemplación, ¿qué tiene más sentido según el modelo?|Ayudarle a pensar en el problema sin presionar|Entregarle un plan de entrenamiento detallado|Trabajar el control de estímulos y las recaídas|Un plan de acción no sirve a quien no piensa cambiar. El control de estímulos y la prevención de recaídas son para la acción."
    ],
    inc: [
      "Sobre el Modelo Transteórico|Los procesos conductuales predominan en las etapas tempranas|La autoeficacia aumenta a lo largo de las etapas|La recaída se considera parte del proceso de cambio|Al principio predominan los procesos experienciales. Los conductuales lo hacen a partir de la preparación."
    ],
    seq: [
      "Etapas del Modelo Transteórico|Precontemplación>Contemplación>Preparación>Acción>Mantenimiento"
    ],
    cls: [
      "Proceso de cambio|Experiencial: aumento de la concienciación; alivio dramático; reevaluación ambiental; autorreevaluación; liberación social|Conductual: autoliberación; contracondicionamiento; control de estímulos; manejo de contingencias; relaciones de ayuda"
    ] },
  { t: "HAPA: motivación y volición",
    tip: "El HAPA de Schwarzer (1992, revisado en 2008) separa una fase motivacional, que termina en la intención, de una fase volitiva, que la convierte en conducta. En la motivacional intervienen la percepción de riesgo, las expectativas de resultado y la autoeficacia de acción. En la volitiva son clave la planificación de la acción y la del afrontamiento, y la autoeficacia cambia de contenido según el momento.",
    v: [
      "HAPA=Enfoque del proceso de acción en salud, propuesto por Schwarzer (1992)",
      "Fase motivacional=Parte del proceso que termina con la formación de una intención",
      "Fase volitiva=Iniciación, mantenimiento y recuperación una vez formada la intención",
      "Percepción de riesgo=Creer que uno es vulnerable a un problema de salud",
      "Expectativas de resultado=Creer que la conducta traerá consecuencias deseables",
      "Planificación de la acción=Concretar cuándo, dónde y cómo se realizará la conducta",
      "Planificación del afrontamiento=Anticipar obstáculos y preparar respuestas para ellos",
      "Autoeficacia de recuperación=Confianza en poder retomar la conducta tras un tropiezo"
    ],
    g: [
      "El modelo HAPA fue propuesto por ___ en 1992.|Schwarzer|Gollwitzer|Prochaska",
      "Por sí sola, la percepción de ___ mueve poco, pero pone en marcha la reflexión.|riesgo|eficacia|control",
      "La autoeficacia de ___ es la confianza en poder seguir pese a las barreras.|mantenimiento|acción|recuperación",
      "La fase motivacional del HAPA termina con la formación de una ___.|intención|conducta|planificación",
      "La gran aportación del HAPA es dar un lugar teórico a la ___.|volición|emoción|percepción"
    ],
    tf: [
      "En el HAPA, la planificación de la acción pertenece a la fase motivacional.|F|Pertenece a la volitiva: la fase motivacional termina en la intención y la planificación la traduce en acción.",
      "Según el HAPA, la autoeficacia cambia de contenido según el momento del proceso.|V",
      "En el HAPA, las barreras y los recursos del entorno influyen en toda la fase volitiva.|V",
      "La autoeficacia de acción es la confianza en poder retomar la conducta después de un tropiezo.|F|Eso es la autoeficacia de recuperación. La de acción es la confianza en la propia capacidad para empezar."
    ],
    q: [
      "Tomás ya ha decidido caminar a diario y ahora piensa qué hará si llueve o si sale tarde del trabajo. ¿Qué está haciendo?|Planificar el afrontamiento|Planificar la acción concreta|Evaluar su percepción de riesgo|Anticipar obstáculos y preparar respuestas es planificación del afrontamiento, dentro de la fase volitiva.",
      "Tras una semana sin caminar por un catarro, Tomás retoma el paseo al día siguiente de curarse. ¿Qué autoeficacia interviene?|La de recuperación|La de mantenimiento|La de acción|Retomar la conducta después de un fallo depende de la autoeficacia de recuperación.",
      "¿Qué rasgo distingue al HAPA del Modelo Transteórico?|Dos fases en lugar de etapas por plazos|Una autoeficacia que crece a lo largo del cambio|El ajuste de la intervención a la disposición|El HAPA divide el proceso en fase motivacional y volitiva. Los otros dos rasgos son propios del Transteórico.",
      "¿Qué elemento forma parte de la fase motivacional del HAPA?|Expectativas de resultado|Planificación del afrontamiento|Autoeficacia de mantenimiento|Percepción de riesgo, expectativas de resultado y autoeficacia de acción conducen a la intención. Lo demás es volitivo."
    ],
    inc: [
      "Sobre el modelo HAPA|La intención marca el final del proceso de cambio|La fase volitiva incluye la recuperación tras los fallos|La autoeficacia de acción actúa en la fase motivacional|La intención no es el final del camino, sino el punto en que cambia el tipo de trabajo psicológico."
    ],
    seq: [],
    cls: [
      "Fase del HAPA|Motivacional: percepción de riesgo; expectativas de resultado; autoeficacia de acción|Volitiva: planificación de la acción; planificación del afrontamiento; autoeficacia de recuperación"
    ] },
  { t: "La brecha intención-conducta y los planes «si-entonces»",
    tip: "Los modelos de cognición social explican mucho mejor la intención que la conducta, y cambiar la intención produce un cambio de conducta menor (Webb y Sheeran, 2006). La intención es necesaria, pero no garantiza la conducta. Las intenciones de implementación de Gollwitzer (1999), planes «si… entonces…» que ligan una señal con una acción, son la técnica volitiva con mejor apoyo empírico.",
    v: [
      "Brecha intención-conducta=Distancia entre lo que alguien se propone hacer y lo que llega a hacer",
      "Intención de meta=Propósito general, como «quiero hacer más ejercicio»",
      "Intención de implementación=Plan que liga una situación concreta con una respuesta concreta",
      "Gollwitzer (1999)=Distinguió entre el propósito general y el plan «si… entonces…»",
      "Armitage y Conner (2001)=La TCP explica cerca del 39 % de la intención y del 27 % de la conducta",
      "No arrancar=Olvidar la intención o no darse cuenta de que ha llegado el momento de actuar",
      "Webb y Sheeran (2006)=47 pruebas experimentales: el cambio de intención llega reducido a la conducta",
      "Gollwitzer y Sheeran (2006)=Metaanálisis de 94 pruebas con efecto medio de los planes «si-entonces»"
    ],
    g: [
      "El metaanálisis de Gollwitzer y Sheeran (2006) sobre los planes «si-entonces» reunió ___ pruebas.|94|47|185",
      "En Webb y Sheeran (2006), un cambio de intención de d de 0,66 produjo un cambio de conducta de d de ___.|0,36|0,66|0,85",
      "Las conductas repetidas en el mismo contexto se disparan solas y compiten con la intención: es chocar con el ___.|hábito|olvido|obstáculo",
      "En un buen plan «si-entonces», la parte «si» debe ser una ___ fácil de reconocer.|señal|meta|intención",
      "Con las intenciones de implementación, parte del control se delega en el ___.|entorno|hábito|grupo"
    ],
    tf: [
      "Según Webb y Sheeran (2006), cambiar la intención transmite casi todo su efecto a la conducta.|F|Un cambio de intención medio-grande produjo solo un cambio de conducta pequeño-medio: se transmite una parte.",
      "Con un plan «si-entonces», la respuesta se pone en marcha con menos deliberación cuando aparece la situación.|V",
      "«Si tengo tiempo, haré deporte» es un buen ejemplo de intención de implementación.|F|La parte «si» no es una señal concreta y fácil de detectar. Un buen plan liga una situación precisa con una acción concreta.",
      "Las intenciones de implementación sirven también para proteger una meta frente a las tentaciones.|V"
    ],
    q: [
      "Marta quiere beber menos y decide: «si me ofrecen una cerveza en la cena del viernes, pediré un agua con gas». ¿Qué ha formulado?|Una intención de implementación|Una intención de meta general|Un balance decisional previo|El plan liga una situación concreta con una respuesta concreta y protege la meta frente a una tentación.",
      "¿Qué datos aportan la prueba más directa de la brecha intención-conducta?|Experimentos que cambian la intención|Correlaciones entre intención y conducta|Encuestas prospectivas de salud|Webb y Sheeran (2006) reunieron 47 pruebas experimentales que cambiaban la intención y observaban la conducta.",
      "Según Gollwitzer y Sheeran (2006), ¿de qué tamaño es el efecto de las intenciones de implementación sobre el logro de metas?|Medio|Pequeño|Nulo|Hallaron un efecto de tamaño medio, d ≈ 0,65 (aproximado), en 94 pruebas.",
      "¿A qué elemento del HAPA equivalen los planes para obstáculos como «si llueve, haré la tabla en casa»?|Planificación del afrontamiento|Planificación de la acción|Autoeficacia de mantenimiento|Los planes para obstáculos equivalen a la planificación del afrontamiento. Los de cuándo, dónde y cómo, a la de acción."
    ],
    inc: [
      "Sobre la brecha intención-conducta|Formar una intención firme garantiza la conducta|Olvidar la intención es una causa de la brecha|Los hábitos compiten con la intención de cambio|La intención es necesaria pero no suficiente: cambiarla produce un cambio de conducta bastante menor."
    ],
    seq: [],
    cls: [] },
  { t: "COM-B, Rueda del Cambio y técnicas de cambio de conducta",
    tip: "Según Michie, van Stralen y West (2011), la conducta requiere capacidad (física y psicológica), oportunidad (física y social) y motivación (reflexiva y automática), y a su vez repercute sobre ellas. COM-B ocupa el centro de la Rueda del Cambio de Conducta, con nueve funciones de intervención y siete categorías de política. La taxonomía BCTTv1 describe 93 técnicas en 16 grupos. COM-B es un marco de diseño más que una teoría predictiva.",
    v: [
      "Capacidad psicológica=Conocimientos, habilidades, memoria y atención necesarios para actuar",
      "Oportunidad social=Normas, apoyo y cultura del grupo que rodean la conducta",
      "Motivación automática=Emociones, impulsos y hábitos",
      "Motivación reflexiva=Planes, creencias e intenciones",
      "Funciones de intervención=Las nueve opciones del anillo intermedio de la Rueda",
      "Reestructuración ambiental=Cambiar el contexto físico o social, como poner fruta a la vista",
      "Habilitación=Eliminar barreras o ampliar medios, como instalar aparcabicis",
      "BCTTv1=Taxonomía de 93 técnicas de cambio de conducta en 16 grupos (Michie et al., 2013)"
    ],
    g: [
      "La taxonomía BCTTv1 recoge ___ técnicas de cambio de conducta.|93|16|47",
      "El anillo externo de la Rueda del Cambio contiene siete categorías de ___.|política|técnica|función",
      "Multar a quien fuma en un lugar prohibido es una función de ___.|coerción|restricción|persuasión",
      "Prohibir la venta de alcohol a menores es una función de ___.|restricción|coerción|habilitación",
      "El testimonio de un exfumador es un ejemplo de la función de ___.|persuasión|modelado|educación"
    ],
    tf: [
      "En COM-B, la relación entre los componentes y la conducta va en ambos sentidos.|V",
      "COM-B es una teoría que hace predicciones precisas sobre conductas concretas.|F|Es sobre todo un marco de diseño. Para predecir conductas concretas se siguen usando los modelos de la Unidad 4.",
      "Ofrecer un descuento en el gimnasio por asistir es una función de habilitación.|F|Crea expectativa de recompensa, así que es incentivación. La habilitación elimina barreras o amplía medios.",
      "La taxonomía de técnicas permite saber si dos programas de «asesoramiento» incluían los mismos componentes.|V"
    ],
    q: [
      "Un trabajador quiere comer verdura, pero el comedor de su empresa no la ofrece. ¿Qué componente de COM-B falla?|Oportunidad física|Motivación reflexiva|Capacidad psicológica|El entorno no ofrece la opción sana. Quiere hacerlo, así que la motivación reflexiva no es el problema.",
      "Una joven no come ensaladas porque sus amigos se ríen de ellas. ¿Qué componente de COM-B falla sobre todo?|Oportunidad social|Motivación automática|Capacidad física|Las normas, el apoyo y la cultura del grupo forman la oportunidad social.",
      "Un vídeo en el que alguien usa bien el inhalador corresponde a la función de…|modelado|educación|entrenamiento|Ofrece un ejemplo que imitar. El entrenamiento enseña habilidades de forma directa, como un taller.",
      "Al aplicar la Rueda del Cambio de Conducta, ¿qué se hace primero?|Analizar qué componente falla|Elegir la categoría de política|Seleccionar las técnicas de cambio|Primero se analiza qué componente de COM-B falla y después se eligen las funciones y políticas que lo abordan."
    ],
    inc: [
      "Sobre COM-B y la Rueda del Cambio|La motivación reflexiva basta para que ocurra la conducta|La capacidad tiene una vertiente física y otra psicológica|La educación es una de las nueve funciones de intervención|La motivación reflexiva es solo una de las seis piezas. Si falla la capacidad o la oportunidad, la conducta no aparece."
    ],
    seq: [],
    cls: [
      "Componente de COM-B|Capacidad: fuerza; destreza; conocimientos; memoria|Oportunidad: tiempo; dinero; normas del grupo; apoyo social|Motivación: planes; creencias; emociones; hábitos"
    ] }
] },
{ n: 6, t: "Diseñar la promoción de la salud", cap: 2, pir: "media", mods: [
  { t: "Ottawa y la promoción como empoderamiento",
    tip: "La promoción de la salud busca mejorarla en positivo y actuar sobre sus determinantes, también en quien no está enfermo. La Carta de Ottawa (1986) la define como el proceso que permite aumentar el control sobre la propia salud, y su idea central es el empoderamiento. Propone cinco áreas de acción y tres estrategias, abogar, capacitar y mediar. Recordar que las decisiones se toman dentro de unas condiciones evita culpar a la víctima.",
    v: [
      "Carta de Ottawa=Texto de 1986 de la Primera Conferencia Internacional sobre Promoción de la Salud",
      "Empoderamiento=Dar a la población conocimientos, recursos y poder para decidir sobre su salud",
      "Prerrequisitos de la salud=Paz, vivienda, educación, alimentación, renta, justicia social y equidad",
      "Abogar=Defender la salud ante quienes toman decisiones",
      "Capacitar=Dar oportunidades y recursos para alcanzar el potencial de salud",
      "Mediar=Coordinar gobiernos, sectores, organizaciones y medios en favor de la salud",
      "Entornos favorables=Lugares de vida, estudio y trabajo que facilitan la salud",
      "Culpar a la víctima=Atribuir los hábitos solo al individuo, ignorando sus condiciones"
    ],
    g: [
      "La Carta de Ottawa se aprobó en ___.|1986|1978|1991",
      "Según la Carta de Ottawa, la salud es un ___ para la vida cotidiana, no el objetivo de la vida.|recurso|derecho|resultado",
      "Un impuesto sobre las bebidas azucaradas corresponde al área de políticas públicas ___.|saludables|sanitarias|preventivas",
      "Un barrio que organiza su propio huerto ilustra la acción ___.|comunitaria|individual|ambiental",
      "Una consulta de enfermería con consejo sobre hábitos ilustra la ___ de los servicios.|reorientación|ampliación|evaluación"
    ],
    tf: [
      "Las tres estrategias básicas de la Carta de Ottawa son informar, prevenir y tratar.|F|Son abogar, capacitar y mediar, que rodean las cinco áreas de acción.",
      "La promoción de la salud se dirige también a personas que no están enfermas ni tienen un riesgo especial.|V",
      "Según la Carta de Ottawa, un sector sanitario bien reorientado puede garantizar la salud por sí solo.|F|La estrategia de mediar parte de que el sector sanitario solo no puede garantizar la salud.",
      "Los talleres de cocina en un centro cívico corresponden al área de aptitudes personales.|V"
    ],
    q: [
      "Ante el sedentarismo infantil, un ayuntamiento abre los patios de los colegios por la tarde. ¿Qué área de Ottawa aplica?|Entornos favorables|Aptitudes personales|Acción comunitaria|Cambia los lugares donde se vive y se estudia para que faciliten la salud.",
      "Ofrecer actividades deportivas gratuitas en los barrios con menos renta corresponde sobre todo a la estrategia de…|capacitar|abogar|mediar|Capacitar busca que todas las personas tengan oportunidades y recursos para su salud, reduciendo las desigualdades.",
      "¿Qué distingue la promoción de la salud de la prevención?|Actúa en positivo sobre determinantes|Se centra en una enfermedad concreta|Se dirige solo a grupos de riesgo|La prevención se organiza en torno a enfermedades concretas. La promoción mejora la salud en positivo y actúa sobre sus determinantes.",
      "¿Qué riesgo de la promoción evita la Carta al insistir en las condiciones de vida?|Culpar a la víctima|Medicalizar la salud|Sobrediagnosticar|Si solo se insiste en la responsabilidad individual, quien vive sin parques ni fruterías asequibles parece el único culpable."
    ],
    inc: [
      "Sobre la Carta de Ottawa|Su idea central es que los expertos decidan por la población|La paz y la vivienda figuran entre los prerrequisitos de la salud|Propone cinco áreas de acción y tres estrategias básicas|La idea central es el empoderamiento: dar a la población conocimientos, recursos y poder para decidir."
    ],
    seq: [],
    cls: [
      "Carta de Ottawa|Área de acción: políticas públicas saludables; entornos favorables; acción comunitaria; aptitudes personales; reorientación de los servicios|Estrategia: abogar; capacitar; mediar"
    ] },
  { t: "Estrategias de salud pública en España",
    tip: "En España destacan la Estrategia de Promoción de la Salud y Prevención en el SNS (2013), centrada en los estilos de vida, con la atención primaria y los recursos comunitarios como ejes, y la Estrategia de Salud Pública (2022), que adopta el enfoque de salud en todas las políticas. Cada canal de promoción tiene sus condiciones de eficacia. Las campañas aisladas tienen efectos débiles, y los mensajes de miedo necesitan soluciones claras y factibles.",
    v: [
      "Estrategia de Promoción (2013)=Plan del SNS centrado en estilos de vida, con eje en la atención primaria",
      "Estrategia de Salud Pública=Aprobada el 22 de junio de 2022, desarrolla la Ley 33/2011",
      "Redes sociales=Canal que llega a jóvenes y permite segmentar, si hay continuidad",
      "Salud en todas las políticas=Educación, vivienda, urbanismo o empleo también deciden el estado de salud",
      "Consejo breve=Recomendación clara del médico o la enfermera, repetida en distintas visitas",
      "Mensajes de miedo=Captan la atención sobre riesgos graves y requieren soluciones factibles",
      "Grupos de autoayuda=Aportan apoyo, refuerzo y modelos cercanos, sin sustituir otros recursos",
      "Programas comunitarios=Actúan en el entorno natural y deben implicar a los vecinos desde el diseño"
    ],
    g: [
      "La Estrategia de Salud Pública se aprobó el 22 de junio de ___.|2022|2013|2011",
      "El Ministerio de Sanidad da por vigente la Estrategia de Promoción de 2013 hasta ___.|2026|2022|2030",
      "Las campañas en medios aisladas aumentan con facilidad el ___, pero cambian poco la conducta.|conocimiento|hábito|apoyo",
      "En la escuela, la condición de eficacia es entrenar ___, no solo informar.|habilidades|actitudes|creencias",
      "Los medios de comunicación tienen gran alcance a bajo ___ por persona.|coste|riesgo|esfuerzo"
    ],
    tf: [
      "La Estrategia de Salud Pública de 2022 desarrolla lo previsto en la Ley 33/2011, General de Salud Pública.|V",
      "El consejo breve en la consulta solo es útil para dejar de fumar.|F|Se aplica igual al alcohol, la actividad física o la alimentación.",
      "Para funcionar, el consejo en la consulta debe ser breve, claro y repetido en cada visita.|V",
      "Una campaña puntual en redes sociales basta para cambiar los hábitos de los jóvenes.|F|Las redes exigen contenido atractivo y continuidad. Las campañas aisladas suelen tener efectos débiles sobre la conducta."
    ],
    q: [
      "Un anuncio muestra pulmones destrozados sin decir cómo dejar de fumar. ¿Qué cambio aumentaría sus posibilidades de funcionar?|Añadir un teléfono de ayuda y un testimonio|Hacer las imágenes todavía más impactantes|Emitirlo solo durante una semana intensiva|La amenaza debe acompañarse de soluciones claras y factibles. Sin ellas puede generar rechazo o evitación del mensaje.",
      "¿Qué enfoque adopta la Estrategia de Salud Pública de 2022?|Salud en todas las políticas|Estilos de vida individuales|Atención hospitalaria especializada|Reconoce que la salud depende también de la educación, la vivienda, el urbanismo, el empleo o el medio ambiente.",
      "¿Qué punto fuerte tiene el lugar de trabajo como canal de promoción?|Una población estable y accesible|Un alcance masivo a bajo coste|La actuación en la infancia|Su condición para funcionar es el apoyo de la empresa y la participación de la plantilla.",
      "¿Qué ejes tiene la Estrategia de Promoción de la Salud y Prevención en el SNS (2013)?|Atención primaria y recursos comunitarios|Hospitales y unidades especializadas|Medios de comunicación y redes sociales|Se centra en los estilos de vida saludables, con la atención primaria y los recursos comunitarios como ejes."
    ],
    inc: [
      "Sobre los canales de promoción|Los grupos de autoayuda deben sustituir a otros recursos|La escuela actúa cuando los hábitos se están formando|Los programas comunitarios deben implicar a la comunidad|Los grupos de autoayuda deben complementar, no sustituir, otros recursos."
    ],
    seq: [],
    cls: [
      "Estrategia española|Promoción y Prevención en el SNS: 2013; estilos de vida; atención primaria|Salud Pública: 2022; Ley 33/2011; salud en todas las políticas"
    ] },
  { t: "Educar para la salud: métodos, ámbitos y evaluación",
    tip: "La educación para la salud es un proceso de enseñanza-aprendizaje para tomar decisiones informadas. Corresponde sobre todo al área de aptitudes personales de Ottawa y busca informar, cambiar actitudes, desarrollar habilidades y facilitar el acceso a recursos. Sus métodos son directos o indirectos, y se aplica en los ámbitos escolar, sanitario, comunitario y laboral. La información sola rara vez cambia la conducta, y todo programa se evalúa en proceso, impacto y resultado.",
    v: [
      "Educación para la salud=Enseñanza-aprendizaje para tomar decisiones informadas sobre la salud",
      "Métodos directos=Charla, taller o consejo individual, con contacto entre educador y destinatarios",
      "Métodos indirectos=Carteles, folletos, medios, webs o aplicaciones, sin contacto personal",
      "Evaluación de proceso=Comprueba si el programa se aplicó como estaba previsto",
      "Evaluación de impacto=Mide cambios en factores intermedios y conductas tras el programa",
      "Evaluación de resultado=Mide cambios en indicadores de salud y calidad de vida",
      "Ámbito comunitario=Asociaciones, centros cívicos y farmacias",
      "Métodos activos=Ensayo de conductas, juego de roles, resolución de problemas y tareas para casa"
    ],
    g: [
      "La educación para la salud corresponde sobre todo al área de aptitudes ___ de la Carta de Ottawa.|personales|sociales|comunitarias",
      "Los métodos indirectos son ___ y poco eficaces para cambiar habilidades.|unidireccionales|bidireccionales|individuales",
      "Los programas escolares sobre drogas que solo dan datos mejoran el ___, pero cambian poco el consumo.|conocimiento|rendimiento|autocontrol",
      "Comprobar que acudieron 18 de los 20 inscritos a un taller es una evaluación de ___.|proceso|impacto|resultado",
      "Medir si se redujo la glucemia tras un taller para personas con prediabetes es una evaluación de ___.|resultado|impacto|proceso"
    ],
    tf: [
      "Medir si los participantes caminan más tras un programa es una evaluación de resultado.|F|Es de impacto, porque mide conductas y factores intermedios. La de resultado mide indicadores de salud y calidad de vida.",
      "Los métodos directos permiten adaptar el mensaje y entrenar habilidades, pero llegan a pocas personas.|V",
      "Muchos programas solo evalúan el proceso y la satisfacción, lo que impide saber si mejoraron la salud.|V",
      "La educación para la salud abarca por sí sola todo el campo de la promoción de la salud.|F|Es una herramienta de la promoción, pero no la agota: corresponde sobre todo al área de aptitudes personales."
    ],
    q: [
      "Un centro de salud mide, tres meses después de un taller sobre prediabetes, si los participantes comen más verdura. ¿Qué evaluación es?|De impacto|De resultado|De proceso|Comer más verdura es un cambio de conducta, propio de la evaluación de impacto.",
      "¿Qué método de educación para la salud es directo?|Una entrevista de consejo individual|Un folleto en la sala de espera|Una campaña en la radio local|Hay contacto entre educador y destinatario. Folletos y medios de comunicación son métodos indirectos.",
      "¿Qué caracteriza a los programas escolares que mejor funcionan?|Entrenan habilidades sociales y de decisión|Aportan datos detallados sobre las drogas|Muestran imágenes impactantes de riesgos|Además de informar, entrenan la comunicación asertiva, la resistencia a la presión de grupo y la toma de decisiones.",
      "Enseñar a usar un inhalador corresponde al objetivo de la educación para la salud de…|desarrollar habilidades|modificar actitudes|facilitar el acceso a recursos|Usar un inhalador, decir que no o planificar comidas son habilidades para adoptar y mantener conductas."
    ],
    inc: [
      "Sobre la educación para la salud|La información rigurosa basta para cambiar las conductas|Busca que las personas tomen decisiones informadas|Se desarrolla en los ámbitos escolar, sanitario, comunitario y laboral|La información sola rara vez cambia la conducta: casi todos los fumadores saben que fumar es perjudicial."
    ],
    seq: [],
    cls: [
      "Método de educación para la salud|Directo: charla; grupo de discusión; taller; consejo individual|Indirecto: carteles; folletos; webs; aplicaciones"
    ] },
  { t: "Planificar con PRECEDE-PROCEED",
    tip: "El modelo PRECEDE-PROCEED de Green y Kreuter (1991) planifica empezando por el final: primero el problema de calidad de vida y después, hacia atrás, sus causas. PRECEDE recorre cinco diagnósticos, y el educativo y ecológico clasifica los factores en predisponentes, facilitadores y reforzantes. PROCEED implementa y evalúa proceso, impacto y resultado. Trampa típica: las habilidades son facilitadoras, no predisponentes.",
    v: [
      "PRECEDE-PROCEED=Modelo de planificación de programas de Green y Kreuter (1991)",
      "Diagnóstico social=Qué problemas de calidad de vida percibe la comunidad",
      "Diagnóstico epidemiológico=Qué problemas de salud contribuyen a la calidad de vida y cuáles priorizar",
      "Diagnóstico administrativo y político=Recursos, normas y apoyos institucionales disponibles para el programa",
      "Factores predisponentes=Conocimientos, actitudes, creencias y valores previos que aportan la motivación",
      "Factores facilitadores=Habilidades, recursos y accesibilidad que hacen posible la conducta",
      "Factores reforzantes=Recompensas, apoyo y retroalimentación que siguen a la conducta y la mantienen",
      "Empezar por el final=Partir del problema y recorrer hacia atrás la cadena de causas"
    ],
    g: [
      "Creer que a cierta edad el ejercicio es peligroso es un factor ___.|predisponente|facilitador|reforzante",
      "Un parque con aparatos cerca de casa es un factor ___.|facilitador|predisponente|reforzante",
      "Los elogios de los nietos tras hacer ejercicio son un factor ___.|reforzante|facilitador|predisponente",
      "El modelo PRECEDE-PROCEED fue propuesto por Green y ___ (1991).|Kreuter|Kanner|Karasek",
      "La evaluación de ___ corresponde a los diagnósticos epidemiológico y social.|resultado|impacto|proceso"
    ],
    tf: [
      "En PRECEDE-PROCEED, saber manejar un glucómetro es un factor predisponente.|F|Las habilidades son factores facilitadores, porque hacen posible la conducta, igual que los recursos y la accesibilidad.",
      "La evaluación de impacto corresponde a los diagnósticos conductual y educativo.|V",
      "El modelo empieza por decidir qué charla dar y después estudia el problema de la comunidad.|F|Empieza por el problema de calidad de vida y recorre hacia atrás sus causas. La intervención se decide al final.",
      "La parte PROCEED incluye la implementación y las evaluaciones de proceso, impacto y resultado.|V"
    ],
    q: [
      "En un pueblo, muchos mayores no hacen ejercicio porque no hay un lugar seguro para hacerlo. En PRECEDE, ¿qué factor es?|Facilitador|Predisponente|Reforzante|La falta de un recurso accesible es un factor facilitador. Las creencias serían predisponentes y el ánimo de otros, reforzante.",
      "Una paciente con diabetes sigue la dieta porque su familia la anima cada día. ¿Qué tipo de factor es ese apoyo?|Reforzante|Facilitador|Predisponente|El apoyo que sigue a la conducta y la mantiene es reforzante. Confundirlo con la accesibilidad de un recurso es la trampa típica.",
      "Los datos del centro de salud muestran muchas caídas y fracturas de cadera. ¿A qué fase corresponde?|Diagnóstico epidemiológico|Diagnóstico social|Diagnóstico conductual y ambiental|Identifica los problemas de salud que contribuyen a los de calidad de vida. El sedentarismo sería conductual.",
      "¿Qué diagnóstico identifica las conductas y condiciones del entorno que causan los problemas de salud?|Conductual y ambiental|Educativo y ecológico|Administrativo y político|Es la tercera fase. La cuarta, educativa y ecológica, explica esas conductas con tres tipos de factores."
    ],
    inc: [
      "Sobre PRECEDE-PROCEED|Las habilidades son factores predisponentes|Los recursos accesibles son facilitadores|El apoyo familiar es un factor reforzante|Las habilidades son facilitadoras, porque hacen posible la conducta. Los predisponentes son conocimientos, actitudes, creencias y valores."
    ],
    seq: [
      "Fases diagnósticas de PRECEDE|Diagnóstico social>Diagnóstico epidemiológico>Diagnóstico conductual y ambiental>Diagnóstico educativo y ecológico>Diagnóstico administrativo y político"
    ],
    cls: [
      "Factor de PRECEDE|Predisponente: conocimientos; actitudes; creencias; valores|Facilitador: habilidades; recursos; accesibilidad|Reforzante: recompensas; apoyo; retroalimentación"
    ] }
] },
{ n: 7, t: "Qué es el estrés: estímulo, respuesta y valoración", cap: 3, pir: "alta", mods: [
  { t: "Tres maneras de entender el estrés",
    tip: "El estrés se ha entendido como estímulo (los estresores del ambiente, Holmes y Rahe), como respuesta del organismo (Cannon y Selye) y como transacción entre persona y ambiente (Lazarus y Folkman, 1984), hoy el enfoque dominante. Solo la valoración explica por qué el mismo suceso desborda a unos y apenas afecta a otros. No todo estrés es perjudicial: Selye distinguió el eustrés del distrés.",
    v: [
      "Estresor=Acontecimiento o condición que exige a la persona un esfuerzo de adaptación",
      "Enfoque de estímulo=Sitúa el estrés en los acontecimientos del ambiente",
      "Enfoque de respuesta=Sitúa el estrés en la reacción del organismo ante una demanda",
      "Enfoque transaccional=Sitúa el estrés en la relación entre la persona y su entorno",
      "Eustrés=Activación moderada que estimula y mejora el rendimiento",
      "Distrés=Forma perjudicial de la activación ante las demandas",
      "Estrés crónico=Se mantiene semanas, meses o años, como cuidar a un familiar dependiente",
      "Estrés traumático=Surge de experiencias extremas y puede dar lugar a un TEPT"
    ],
    g: [
      "La palabra estrés procede de la física y la ___.|ingeniería|medicina|biología",
      "Selye definió el estrés como una respuesta ___ del cuerpo ante cualquier exigencia.|inespecífica|específica|consciente",
      "El enfoque transaccional de Lazarus y Folkman se formuló en ___.|1984|1967|1936",
      "El representante clásico del enfoque de estímulo es la escala de sucesos vitales de Holmes y ___.|Rahe|Lazarus|Kanner",
      "Frenar en seco para no chocar es un ejemplo de estrés ___.|agudo|crónico|traumático"
    ],
    tf: [
      "Según Selye, cualquier activación ante una demanda es distrés y empeora el rendimiento.|F|Selye distinguió el eustrés, que estimula y mejora el rendimiento, del distrés, la forma perjudicial.",
      "Los enfoques de estímulo y de respuesta no explican por qué el mismo suceso afecta de forma distinta a cada persona.|V",
      "Los tres enfoques del estrés son incompatibles, y la investigación actual elige uno de ellos.|F|No se excluyen: la investigación actual los combina, aunque el transaccional es el marco dominante.",
      "La activación breve ante una demanda puede ser incluso favorable.|V"
    ],
    q: [
      "Dos compañeros reciben el mismo encargo de presentar un proyecto: uno lo vive como una oportunidad y el otro pasa tres noches sin dormir. ¿Qué enfoque explica mejor la diferencia?|El transaccional|El de estímulo|El de respuesta|El estímulo es idéntico y la respuesta, muy distinta. Solo la valoración de cada uno explica la diferencia.",
      "¿Qué autores se asocian al enfoque del estrés como respuesta?|Cannon y Selye|Holmes y Rahe|Lazarus y Folkman|El enfoque de respuesta sitúa el estrés en el organismo. Holmes y Rahe representan el enfoque de estímulo.",
      "¿Dónde sitúa el estrés el enfoque transaccional?|En la relación persona-ambiente|En los sucesos del ambiente|En la activación del organismo|Aparece cuando alguien valora que la situación importa para su bienestar y que sus recursos no bastan.",
      "Un poco de tensión antes de un examen ayuda a concentrarse. ¿Cómo lo llamó Selye?|Eustrés|Distrés|Alostasis|El eustrés es una activación moderada que estimula y mejora el rendimiento."
    ],
    inc: [
      "Sobre los enfoques del estrés|El enfoque de respuesta lo sitúa en el ambiente|El enfoque transaccional es hoy el dominante|Holmes y Rahe representan el enfoque de estímulo|El enfoque de respuesta sitúa el estrés en el organismo. El que lo sitúa en el ambiente es el de estímulo."
    ],
    seq: [],
    cls: [
      "Enfoque del estrés|Estímulo: estresores; sucesos vitales; Holmes y Rahe|Respuesta: activación fisiológica; Cannon; Selye|Transacción: valoración; recursos; Lazarus y Folkman"
    ] },
  { t: "Grandes sucesos, contrariedades y estrés crónico",
    tip: "Holmes y Rahe (1967) fueron los primeros en cuantificar los sucesos vitales con la SRRS: 43 sucesos puntuados en unidades de cambio vital, con 100 para la muerte del cónyuge. Su relación con la enfermedad es modesta (r ≈ 0,30, aproximado), porque ignora la valoración, mezcla sucesos positivos y negativos y depende del recuerdo. Las contrariedades diarias predicen mejor los síntomas (Kanner et al., 1981). Karasek señala como más dañino el trabajo de altas demandas y poco control.",
    v: [
      "SRRS=Escala de Reajuste Social de Holmes y Rahe, con 43 sucesos",
      "Unidades de cambio vital=Puntuación de reajuste asignada a cada suceso de la escala",
      "Muerte del cónyuge=Suceso que encabeza la SRRS, con 100 unidades",
      "Contrariedades diarias=Pequeños fastidios cotidianos, como perder las llaves",
      "Uplifts Scale=Escala de satisfacciones cotidianas de Kanner et al. (1981)",
      "Modelo demanda-control=Propuesta de Karasek (1979) sobre el estrés laboral",
      "Estresor secuencial=Cadena de sucesos ligados a uno inicial, como un despido y luego impagos",
      "Estresor crónico intermitente=Aparece y desaparece, como las crisis de migraña"
    ],
    g: [
      "En la SRRS, el matrimonio servía de referencia con ___ unidades.|50|73|100",
      "El divorcio ocupaba el segundo puesto de la SRRS con ___ unidades.|73|50|65",
      "En los estudios de Holmes y Rahe, superar las ___ UCV en un año se asociaba a un mayor riesgo de enfermar.|300|150|500",
      "Según Karasek, el trabajo más perjudicial combina altas demandas con poco ___.|control|apoyo|salario",
      "Una inundación que afecta a todo un municipio es un cambio mayor ___.|colectivo|individual|secuencial"
    ],
    tf: [
      "La SRRS solo incluye sucesos negativos, porque los positivos no exigen reajuste.|F|Incluye también sucesos positivos: según Holmes y Rahe, todo cambio importante, bueno o malo, obliga a reajustarse.",
      "Según Kanner et al. (1981), las contrariedades diarias predicen los síntomas mejor que los grandes sucesos vitales.|V",
      "La SRRS asigna a cada suceso un valor según la valoración personal de quien lo vive.|F|Asigna un valor fijo a cada suceso. Ignorar la valoración personal es una de sus principales limitaciones.",
      "Los grandes sucesos vitales generan contrariedades, como los trámites y las discusiones que siguen a un divorcio.|V"
    ],
    q: [
      "Una cajera atiende colas constantes sin margen para organizarse, y un directivo tiene mucha carga pero puede decidir. Según Karasek, ¿quién está más expuesto?|La cajera, por alta demanda y poco control|El directivo, por tener mayor carga total|Ambos por igual, porque la carga es alta|El modelo demanda-control señala como más dañina la combinación de altas demandas con poco control.",
      "Un ítem de la SRRS es «cambios en los hábitos de sueño». ¿Qué limitación de la escala ilustra?|Confunde estrés y enfermedad|Ignora el apoyo social|Mezcla sucesos positivos|Esos cambios pueden ser síntomas de la enfermedad que se quiere predecir.",
      "¿Qué relación suele citarse entre la puntuación en la SRRS y la enfermedad?|Modesta, en torno a r ≈ 0,30|Fuerte, en torno a r ≈ 0,70|Nula, sin asociación alguna|Es un orden de magnitud aproximado: la relación es modesta y está contaminada por sesgos de recuerdo.",
      "Quien está enfermo tiende a buscar causas y a recordar más sucesos. ¿Qué limitación de la SRRS describe?|Depende del recuerdo|Ignora el contexto|Ignora la valoración|La escala depende del recuerdo, y quien enferma tiende a buscar causas y a recordar más sucesos vividos."
    ],
    inc: [
      "Sobre los estresores|Los cambios deseados dañan la salud tanto como los negativos|Las contrariedades predicen los síntomas mejor que los sucesos vitales|Las transiciones de la edad pueden actuar como estresores|La investigación posterior no ha confirmado que los cambios deseados dañen la salud."
    ],
    seq: [],
    cls: [
      "Estresor según su duración|Agudo: un pinchazo en la autopista; frenar en seco para no chocar|Secuencial: un despido seguido de impagos del alquiler|Crónico continuo: una enfermedad incapacitante; la precariedad económica"
    ] },
  { t: "Cannon y Selye: lucha-huida y Síndrome General de Adaptación",
    tip: "Cannon (1932) acuñó el término homeostasis y describió la reacción de lucha o huida, en la que el simpático y la médula suprarrenal liberan adrenalina y noradrenalina. Selye (1936) observó en ratas la misma tríada ante agentes muy distintos y la llamó Síndrome General de Adaptación: alarma (choque y contrachoque), resistencia y agotamiento. Selye no inventó la palabra estrés, que venía de la física y que Cannon ya usaba.",
    v: [
      "Homeostasis=Tendencia del organismo a mantener estable su medio interno",
      "Reacción de lucha o huida=Activación simpático-adrenomedular que prepara para pelear o escapar",
      "The Wisdom of the Body=Obra de Cannon (1932) en la que popularizó la homeostasis",
      "Tríada de Selye=Suprarrenales agrandadas, timo y ganglios reducidos y úlceras digestivas",
      "Choque=Subfase inicial de la alarma en la que la resistencia cae por debajo de lo normal",
      "Contrachoque=Subfase de la alarma en la que el organismo moviliza sus defensas",
      "Fase de resistencia=El organismo se adapta y sostiene sus defensas por encima de lo normal",
      "Enfermedades de adaptación=Trastornos que Selye situó en la fase de agotamiento"
    ],
    g: [
      "Selye publicó su descripción del Síndrome General de Adaptación en la revista ___ en 1936.|Nature|Science|Lancet",
      "En la fase de resistencia, la resistencia del organismo se mantiene ___ de lo normal.|por encima|por debajo|al nivel",
      "En la reacción de lucha o huida se frenan funciones que pueden esperar, como la ___.|digestión|respiración|sudoración",
      "Selye admitió que «___» habría sido más preciso para nombrar al agente que provoca la respuesta.|estresor|distrés|alarma",
      "Cannon era fisiólogo de la Universidad de ___.|Harvard|Montreal|Viena"
    ],
    tf: [
      "Selye acuñó el término homeostasis.|F|Lo acuñó Cannon, que lo popularizó en The Wisdom of the Body (1932). Selye describió el Síndrome General de Adaptación.",
      "La reacción de lucha o huida es adaptativa a corto plazo.|V",
      "En el Síndrome General de Adaptación, la fase de agotamiento precede a la de resistencia.|F|El orden es alarma, resistencia y agotamiento. Invertir resistencia y agotamiento es una trampa típica.",
      "Una crítica al modelo de Selye es que distintos estresores producen perfiles hormonales en parte distintos.|V"
    ],
    q: [
      "Una empresaria sostiene durante meses un negocio en apuros rindiendo bien, y se viene abajo cuando la situación se alarga más allá de sus fuerzas. ¿Qué fase del SGA ilustra el derrumbe?|Agotamiento|Resistencia|Alarma|Si la exposición se prolonga lo suficiente, los recursos se agotan y la resistencia cae.",
      "¿De dónde procede el término estrés?|De la física y la ingeniería|De la obra de Selye de 1936|De los estudios de Cannon|Venía de la física y la ingeniería. Cannon ya lo usaba en fisiología, y Selye lo popularizó en biología.",
      "¿Qué estructuras liberan adrenalina y noradrenalina en la reacción de lucha o huida?|El simpático y la médula suprarrenal|La hipófisis y la corteza suprarrenal|El hipotálamo y el timo|Cannon describió una activación simpático-adrenomedular. La corteza suprarrenal segrega cortisol.",
      "¿Qué crítica se ha hecho al modelo de Selye?|Se basó sobre todo en animales|Ignoró la respuesta fisiológica|Solo estudió estresores sociales|Usó animales y estresores físicos intensos, poco parecidos a los estresores sociales humanos."
    ],
    inc: [
      "Sobre Selye y el SGA|La alarma empieza con un contrachoque y sigue con un choque|La resistencia consume recursos y aumenta la vulnerabilidad|Definió el estrés como respuesta inespecífica ante cualquier demanda|La alarma empieza con un breve choque, en el que la resistencia cae, y sigue con el contrachoque."
    ],
    seq: [
      "Curso del Síndrome General de Adaptación|Choque>Contrachoque>Resistencia>Agotamiento"
    ],
    cls: [
      "Autor|Cannon: homeostasis; lucha o huida; adrenalina y noradrenalina|Selye: Síndrome General de Adaptación; tríada en ratas; enfermedades de adaptación"
    ] },
  { t: "Lazarus y Folkman: la valoración cognitiva",
    tip: "Para Lazarus y Folkman (1984), el estrés es una relación entre persona y ambiente que la persona valora como algo que pone en juego su bienestar y que excede sus recursos. La evaluación primaria juzga qué está en juego, la secundaria qué recursos y opciones hay, y la reevaluación revisa cualquiera de ellas con nueva información. Primaria y secundaria no indican orden temporal ni de importancia. De la valoración nace el afrontamiento.",
    v: [
      "Evaluación primaria=Juicio sobre qué está en juego: irrelevante, benigno-positivo o estresante",
      "Evaluación secundaria=Juicio sobre los recursos y opciones disponibles para afrontar",
      "Reevaluación=Revisión de cualquier valoración a la luz de lo que va ocurriendo",
      "Daño o pérdida=El perjuicio ya se ha producido",
      "Amenaza=Se anticipa un perjuicio futuro",
      "Desafío=Se ve la posibilidad de ganar o crecer pese a la dificultad",
      "Benigno-positiva=Valoración de una situación como buena para uno",
      "Zajonc (1984)=Defendió que algunas emociones surgen sin valoración cognitiva previa"
    ],
    g: [
      "Ver una oposición como un reto que se puede superar es una valoración de ___.|desafío|amenaza|pérdida",
      "Haber suspendido ya una oposición se valora como daño o ___.|pérdida|amenaza|desafío",
      "Lazarus respondió a Zajonc que la valoración no tiene por qué ser ___.|consciente|cognitiva|previa",
      "El afrontamiento centrado en el ___ intenta cambiar la situación.|problema|estímulo|recurso",
      "Sentirse sin recursos hace que la situación parezca más ___.|amenazante|irrelevante|benigna"
    ],
    tf: [
      "La evaluación primaria siempre ocurre antes que la secundaria y es más importante.|F|«Primaria» y «secundaria» no indican orden temporal ni de importancia: ambas se influyen y pueden darse casi a la vez.",
      "La reevaluación es la valoración de los recursos disponibles para afrontar la situación.|F|Eso es la evaluación secundaria. La reevaluación revisa cualquiera de las valoraciones a la luz de lo que ocurre.",
      "El modelo transaccional abre la puerta a la intervención, porque la valoración y los recursos pueden trabajarse.|V",
      "Al modelo se le reprocha que es difícil medir la valoración con independencia de la respuesta que pretende explicar.|V"
    ],
    q: [
      "Lucía, nerviosa por una resonancia, se tranquiliza un poco cuando una amiga le explica cómo es la prueba. ¿Qué proceso ilustra?|Reevaluación|Evaluación secundaria|Evaluación primaria|Con nueva información revisa su valoración inicial. Confundirla con la evaluación secundaria es una trampa típica.",
      "Ante la resonancia, Lucía piensa si podrá pedir el día libre y si alguien la acompañará. ¿Qué evaluación hace?|Secundaria|Primaria de amenaza|Reevaluación|Revisa sus recursos y opciones, lo que define la evaluación secundaria.",
      "¿Qué crítica formuló Zajonc (1984) al modelo de Lazarus?|Algunas emociones surgen sin valoración|La valoración es siempre consciente|El estrés reside solo en el estímulo|Zajonc defendió que algunas emociones no requieren valoración previa. Lazarus replicó que no tiene por qué ser consciente.",
      "Temer suspender la próxima convocatoria de una oposición es una valoración de…|amenaza|daño o pérdida|desafío|Se anticipa un daño futuro. Si ya se hubiera suspendido, sería daño o pérdida."
    ],
    inc: [
      "Sobre el modelo de Lazarus y Folkman|La evaluación secundaria juzga lo que está en juego|La reevaluación puede aliviar o empeorar el estrés|El estrés depende de cómo se valora la situación|Lo que está en juego lo juzga la evaluación primaria. La secundaria se refiere a los recursos y opciones."
    ],
    seq: [],
    cls: [
      "Valoración primaria estresante|Daño o pérdida: haber suspendido una oposición|Amenaza: temer suspender la próxima convocatoria|Desafío: ver la oposición como un reto superable"
    ] }
] },
{ n: 8, t: "Del estrés a la enfermedad: mecanismos biológicos", cap: 3, pir: "alta", mods: [
  { t: "Los ejes SAM y HHA",
    tip: "Ante una amenaza actúan dos ejes que parten del hipotálamo. El SAM, rápido (segundos), activa el simpático y la médula suprarrenal, que libera adrenalina y noradrenalina. El HHA, más lento (minutos), encadena CRH, ACTH y cortisol de la corteza suprarrenal. El cortisol moviliza glucosa, modula la inmunidad y frena el propio eje por retroalimentación negativa. El riesgo aparece si se activan con demasiada frecuencia, demasiado tiempo o sin apagarse bien.",
    v: [
      "Eje SAM=Vía rápida: simpático y médula suprarrenal liberan adrenalina y noradrenalina",
      "Eje HHA=Vía lenta que encadena CRH, ACTH y cortisol en minutos",
      "CRH=Hormona liberadora de corticotropina, segregada por el hipotálamo",
      "ACTH=Corticotropina liberada por la hipófisis anterior",
      "Cortisol=Hormona de la corteza suprarrenal que moviliza glucosa y modula la inmunidad",
      "Médula suprarrenal=Parte central de la glándula, que libera adrenalina y noradrenalina",
      "Retroalimentación negativa=Freno del cortisol sobre el hipotálamo y la hipófisis",
      "Ritmo circadiano del cortisol=Pico poco después de despertar y descenso a lo largo del día"
    ],
    g: [
      "El cortisol lo segrega la ___ suprarrenal.|corteza|médula|cápsula",
      "La CRH estimula la hipófisis ___.|anterior|posterior|media",
      "El eje SAM libera sus hormonas en cuestión de ___.|segundos|minutos|horas",
      "El cortisol ___ la inflamación, entre otros efectos sobre el sistema inmunitario.|frena|dispara|mantiene",
      "Los niveles de cortisol alcanzan un pico poco después de ___.|despertar|comer|acostarse"
    ],
    tf: [
      "El cortisol se libera en la médula suprarrenal.|F|Lo segrega la corteza suprarrenal. La médula libera adrenalina y noradrenalina en el eje SAM.",
      "El eje SAM se asocia a Cannon, y el eje HHA, a Selye.|V",
      "En el eje HHA, la ACTH se libera en el hipotálamo y estimula a la hipófisis.|F|El hipotálamo libera CRH, que estimula a la hipófisis anterior a liberar ACTH.",
      "Los ejes del estrés son, en sí mismos, mecanismos de adaptación.|V"
    ],
    q: [
      "Carlos descubre que olvidó entregar un informe y nota al instante el corazón acelerado. ¿Qué explica esa reacción inmediata?|El eje SAM|El eje HHA|La retroalimentación negativa|El SAM actúa en segundos. Mientras redacta una disculpa, el cortisol del eje HHA sigue subiendo varios minutos.",
      "¿Cuál es la secuencia correcta del eje HHA?|CRH, ACTH y cortisol|ACTH, CRH y cortisol|CRH, cortisol y ACTH|El hipotálamo libera CRH, la hipófisis anterior ACTH y la corteza suprarrenal cortisol.",
      "¿Qué mecanismo devuelve el eje HHA a su nivel de partida pasada la amenaza?|La retroalimentación negativa del cortisol|La liberación de noradrenalina medular|El aumento de la CRH hipotalámica|Al subir el cortisol, frena al hipotálamo y la hipófisis y reduce la CRH y la ACTH, como un termostato.",
      "¿Cuándo se convierten los ejes del estrés en un riesgo para la salud?|Al activarse a menudo o sin apagarse|Siempre que liberan cortisol en sangre|Cuando actúan en segundos y no minutos|El problema es la activación demasiado frecuente, prolongada o mal apagada, núcleo de la idea de carga alostática."
    ],
    inc: [
      "Sobre los ejes SAM y HHA|El eje HHA actúa sobre la médula suprarrenal|Ambos ejes parten del hipotálamo y llegan a la suprarrenal|El cortisol moviliza glucosa y modula la inmunidad|El HHA actúa sobre la corteza suprarrenal, que segrega cortisol. La médula corresponde al eje SAM."
    ],
    seq: [
      "Eje HHA|El hipotálamo libera CRH>La hipófisis anterior libera ACTH>La corteza suprarrenal segrega cortisol>El cortisol frena al hipotálamo y la hipófisis"
    ],
    cls: [
      "Eje del estrés|SAM: segundos; médula suprarrenal; adrenalina y noradrenalina; Cannon|HHA: minutos; corteza suprarrenal; cortisol; Selye"
    ] },
  { t: "Alostasis y carga alostática",
    tip: "Sterling y Eyer (1988) llamaron alostasis a la estabilidad a través del cambio: el organismo ajusta sus parámetros a las demandas y se anticipa a ellas. McEwen y Stellar (1993) llamaron carga alostática al desgaste por activación repetida o mal regulada. McEwen (1998) describió cuatro patrones disfuncionales: golpes repetidos, falta de habituación, recuperación prolongada y respuesta inadecuada. Es un marco integrador más que un diagnóstico, sin un índice único aceptado.",
    v: [
      "Alostasis=Estabilidad a través del cambio, ajustando los parámetros a cada demanda",
      "Carga alostática=Desgaste por activación repetida o mal regulada de la respuesta de estrés",
      "Sterling y Eyer (1988)=Propusieron el término para la regulación que se ajusta y se anticipa",
      "Golpes repetidos=El estresor reaparece y la activación sube muchas veces, aunque cada respuesta sea normal",
      "Falta de habituación=Respuesta igual de intensa ante un estresor repetido y no peligroso",
      "Recuperación prolongada=Respuesta normal que tarda mucho en apagarse",
      "Respuesta inadecuada=Un sistema responde poco y otros que debería regular se activan en exceso",
      "McEwen y Stellar (1993)=Llamaron así al desgaste que deja la alostasis repetida o mal regulada"
    ],
    g: [
      "La alostasis se define como la estabilidad a través del ___.|cambio|control|reposo",
      "McEwen describió los patrones de respuesta que generan carga alostática en ___.|1998|1993|1988",
      "La ___, que prolonga la activación, es una forma psicológica de generar carga alostática.|rumiación|habituación|relajación",
      "Seguir sintiendo la misma alarma en cada presentación en público tras decenas de ellas es falta de ___.|habituación|recuperación|regulación",
      "La carga alostática es más un marco ___ que un diagnóstico.|integrador|clínico|predictivo"
    ],
    tf: [
      "La carga alostática se mide con un único análisis de cortisol.|F|Se combinan indicadores cardiovasculares, metabólicos, inflamatorios y hormonales, y no existe un índice único aceptado.",
      "Según McEwen, lo dañino no es la activación en sí, sino su frecuencia, su duración y su ajuste a la situación.|V",
      "En la respuesta inadecuada, un sistema responde en exceso y no vuelve a la línea de base.|F|Responde demasiado poco, y otros sistemas que debería regular se activan en exceso, como la inflamación sin el freno del cortisol.",
      "Dormir poco, comer mal o beber para calmarse añaden carga alostática.|V"
    ],
    q: [
      "Tras una discusión ya terminada, Elena sigue tensa y dándole vueltas durante horas. ¿Qué patrón de McEwen describe?|Recuperación prolongada|Falta de habituación|Golpes repetidos|La respuesta se dispara de forma normal, pero tarda mucho en apagarse.",
      "Un repartidor recibe avisos de retraso constantes durante la jornada, y cada respuesta es normal. ¿Qué patrón de McEwen es?|Golpes repetidos|Respuesta inadecuada|Recuperación prolongada|El estresor aparece una y otra vez, y la activación sube muchas veces aunque cada respuesta sea normal.",
      "¿En qué se diferencia la alostasis de la homeostasis de Cannon?|Ajusta los parámetros a las demandas|Mantiene cada variable en un valor fijo|Solo actúa ante estresores intensos|La homeostasis supone valores fijos. La alostasis ajusta y anticipa, como la tensión al subir una escalera.",
      "¿Cómo ayuda la carga alostática a explicar las desigualdades en salud?|Los estresores crónicos acumulan desgaste|La pobreza impide la respuesta de estrés|Los genes determinan la carga acumulada|Pobreza, discriminación o trabajos de alta demanda y poco control acumulan más carga, y quienes los sufren enferman antes."
    ],
    inc: [
      "Sobre la carga alostática|Solo la generan estresores intensos y prolongados|Conductas como fumar forman parte del mismo proceso|La rumiación puede prolongar la activación|Frente a Selye, también la generan respuestas mal reguladas ante estresores corrientes."
    ],
    seq: [],
    cls: [] },
  { t: "Psiconeuroinmunología",
    tip: "La psiconeuroinmunología estudia las relaciones entre procesos psicológicos y sistemas nervioso, endocrino e inmunitario. Ader y Cohen (1975) demostraron la inmunosupresión condicionada. Segerstrom y Miller (2004) concluyeron que el efecto depende de la duración: los estresores agudos breves aumentan la inmunidad natural, los breves naturalistas desplazan Th1 hacia Th2 y los crónicos producen una supresión global. No todo estrés suprime la inmunidad.",
    v: [
      "Psiconeuroinmunología=Estudio de la relación entre psique y sistemas nervioso, endocrino e inmunitario",
      "Inmunosupresión condicionada=Supresión inmunitaria provocada por un estímulo neutro asociado a un fármaco",
      "Ciclofosfamida=Fármaco inmunosupresor que Ader y Cohen asociaron a la sacarina",
      "Ader y Cohen (1975)=Mostraron que el sistema inmunitario puede aprender",
      "Segerstrom y Miller (2004)=Metaanálisis de unos 300 estudios sobre estrés e inmunidad",
      "Inmunidad natural=Primera línea de defensa, potenciada por estresores agudos breves",
      "Estresor breve naturalista=Situación real de corta duración, como un periodo de exámenes",
      "Supresión global=Efecto inmunitario típico de los estresores crónicos"
    ],
    g: [
      "Ader y Cohen daban a las ratas agua con ___ junto con una inyección de ciclofosfamida.|sacarina|glucosa|alcohol",
      "El objetivo inicial de Ader y Cohen era estudiar la aversión condicionada al ___.|sabor|olor|dolor",
      "Un periodo de exámenes desplaza la inmunidad celular (Th1) hacia la ___ (Th2).|humoral|natural|mucosa",
      "Una secuencia de estresores, como la pérdida de un ser querido, produce cambios ___.|mixtos|globales|nulos",
      "Segerstrom y Miller revisaron unos 300 estudios con unos ___ participantes.|19.000|3.000|190.000"
    ],
    tf: [
      "Según Segerstrom y Miller (2004), todo estrés suprime la inmunidad.|F|Los estresores agudos breves aumentan la inmunidad natural. La supresión global corresponde a los crónicos.",
      "En el estudio de Ader y Cohen, el sabor de la sacarina llegó a producir inmunosupresión por condicionamiento clásico.|V",
      "Que el estrés modifique marcadores inmunitarios basta para concluir que causa enfermedad.|F|No basta: por eso valen tanto los estudios con resultados clínicos reales, como infectarse o tardar en cicatrizar.",
      "La comunicación entre el cerebro y el sistema inmunitario es bidireccional.|V"
    ],
    q: [
      "Ana se resfría a menudo mientras cuida a su padre durante meses, pero no la noche antes de una entrevista de trabajo. ¿Qué explica la diferencia?|La duración del estrés|La intensidad del estrés|La valoración del estrés|Según Segerstrom y Miller, los estresores crónicos suprimen la inmunidad y los agudos breves potencian la natural.",
      "Hablar en público durante unos minutos en el laboratorio tiende a…|aumentar la inmunidad natural|suprimir la inmunidad global|desplazar la inmunidad a Th1|Ante un estresor agudo breve el organismo refuerza la defensa inmediata, coherente con una reacción que anticipa heridas.",
      "¿Qué demostró el experimento de Ader y Cohen (1975)?|Que el sistema inmunitario puede aprender|Que la sacarina es inmunosupresora|Que el estrés crónico causa infecciones|Un estímulo neutro asociado a ciclofosfamida llegó a producir por sí solo inmunosupresión.",
      "¿Por qué una gripe se acompaña de malestar y cansancio?|Las moléculas inflamatorias informan al cerebro|El cortisol bloquea la respuesta inmunitaria|El simpático inhibe la actividad muscular|La comunicación es bidireccional: las moléculas inflamatorias informan al cerebro y producen malestar y cansancio."
    ],
    inc: [
      "Sobre la psiconeuroinmunología|El sistema inmunitario funciona al margen del cerebro|Las células inmunitarias tienen receptores para el cortisol|El sistema nervioso autónomo inerva órganos como el bazo|Ader y Cohen refutaron esa idea: el cerebro influye en el sistema inmunitario, que incluso puede aprender."
    ],
    seq: [],
    cls: [
      "Efecto inmunitario del estresor|Aumento de la inmunidad natural: hablar en público; cálculo mental en el laboratorio|Desplazamiento de Th1 a Th2: un periodo de exámenes|Supresión global: cuidar durante años a un familiar dependiente"
    ] },
  { t: "Resfriados, heridas y úlceras: estudios clave",
    tip: "El estrés llega a la enfermedad por vías directas (ejes, carga alostática, cambios inmunitarios) e indirectas (sueño, tabaco, alcohol, adherencia), que suelen actuar a la vez. Cohen, Tyrrell y Smith (1991) hallaron una relación dosis-respuesta entre estrés y resfriado tras inocular el virus a todos. En Kiecolt-Glaser et al. (1995), las heridas de las cuidadoras tardaron unos 9 días más en cerrar. La úlcera se debe sobre todo a H. pylori y a los AINE, y el estrés solo la modula.",
    v: [
      "Vías directas=Efectos fisiológicos del estrés: ejes, carga alostática y cambios inmunitarios",
      "Vías indirectas=Efecto del estrés a través de conductas: sueño, tabaco, alcohol, adherencia",
      "Relación dosis-respuesta=A más estrés previo, más probabilidad de infectarse y de enfermar",
      "Cohen, Tyrrell y Smith (1991)=Inocularon virus respiratorios a unos 394 voluntarios sanos",
      "Kiecolt-Glaser et al. (1995)=Midieron la cicatrización de una biopsia en cuidadoras de familiares con demencia",
      "Helicobacter pylori=Bacteria responsable de la mayoría de las úlceras pépticas",
      "AINE=Antiinflamatorios no esteroideos, como el ibuprofeno o la aspirina",
      "Marshall y Warren=Premio Nobel de Medicina en 2005 por su trabajo sobre la úlcera"
    ],
    g: [
      "En el estudio de Kiecolt-Glaser, la herida de las cuidadoras tardó unos ___ días más en cicatrizar.|9|3|24",
      "Marshall y Warren recibieron el Premio Nobel de Medicina en ___.|2005|1995|1991",
      "Hoy la úlcera péptica se trata con ___.|antibióticos|tranquilizantes|reposo",
      "El estudio de Kiecolt-Glaser señala a los ___ como población de riesgo.|cuidadores|estudiantes|fumadores",
      "Respecto a la úlcera, el estrés puede actuar como ___, pero no es una causa suficiente.|modulador|agente causal|factor único"
    ],
    tf: [
      "La mayoría de las úlceras pépticas se deben al estrés crónico.|F|Se deben sobre todo a Helicobacter pylori o a los AINE. El estrés puede modular el riesgo, pero no es causa suficiente.",
      "En el estudio de Cohen et al. (1991), la relación entre estrés y resfriado se mantenía al controlar la edad, el tabaco y el alcohol.|V",
      "El estudio de Kiecolt-Glaser et al. (1995) comparó a 13 cuidadoras con 13 mujeres sin esa carga.|V",
      "Las vías directas e indirectas entre estrés y enfermedad son alternativas que no actúan a la vez.|F|Suelen actuar a la vez: la activación fisiológica se suma a conductas como dormir poco o fumar más."
    ],
    q: [
      "En época de exámenes, un estudiante duerme cinco horas y vive de café. ¿Por qué vía puede el estrés afectar a su salud?|Indirecta o conductual|Directa o fisiológica|Inmunitaria condicionada|Dormir poco y abusar del café son conductas que añaden un riesgo propio: es la vía indirecta.",
      "¿Qué ventaja tiene el diseño de Cohen, Tyrrell y Smith (1991)?|Todos recibieron el virus|Se midió el estrés al final|Solo hubo estrés elevado|Como la exposición fue igual para todos, se descarta que los más estresados enfermaran por contagiarse más.",
      "¿Por qué mecanismo retrasa el estrés crónico la cicatrización?|Altera la respuesta inflamatoria|Eleva de forma sostenida la tensión|Reduce la llegada de plaquetas|La cicatrización depende de una respuesta inflamatoria bien coordinada, que el estrés crónico altera.",
      "¿Qué lección comparten los estudios de resfriado, heridas y úlcera?|El estrés aumenta la vulnerabilidad|El estrés basta para causar enfermedad|El estrés solo actúa por la conducta|Rara vez basta por sí solo: actúa con agentes biológicos, conductas y condiciones de vida, como plantea el modelo biopsicosocial."
    ],
    inc: [
      "Sobre los estudios clave|La úlcera se trata hoy con reposo y tranquilizantes|Muchas personas portan H. pylori sin desarrollar úlcera|El estrés se asocia de forma dosis-dependiente a la infección|La úlcera se trata hoy con antibióticos. Reposo y tranquilizantes respondían a la idea errónea de que la causaba el estrés."
    ],
    seq: [],
    cls: [
      "Vía entre estrés y enfermedad|Directa: eje HHA; carga alostática; cambios inmunitarios|Indirecta: dormir peor; fumar y beber más; peor adherencia"
    ] }
] }
);

// SAIMAP Psicología · Salud · Unidades 09–12
window.COURSE.units.push(
{ n: 9, t: "Personas y vínculos que modulan el estrés", cap: 3, pir: "media", mods: [
  { t: "Tipo A y hostilidad",
    tip: "Friedman y Rosenman (1959) describieron el patrón de conducta tipo A: competitividad, urgencia temporal y hostilidad. El WCGS lo asoció a la cardiopatía, pero el MRFIT y otras cohortes no replicaron el efecto del patrón global. Solo la hostilidad se asocia al riesgo coronario (Miller et al., 1996), con un efecto pequeño que se atenúa al controlar las conductas de salud.",
    v: [
      "Patrón de conducta tipo A=Competitividad, urgencia temporal y hostilidad (Friedman y Rosenman, 1959)",
      "Tipo B=Patrón opuesto, propio de personas más relajadas y menos competitivas",
      "Urgencia temporal=Sensación constante de prisa, impaciencia y hacer varias cosas a la vez",
      "Hostilidad=Componente «tóxico»: irritación, desconfianza e ira ante los demás",
      "Entrevista estructurada=Evaluación que atiende tanto a lo que se responde como a cómo se responde",
      "Jenkins Activity Survey=Autoinforme posterior para evaluar el patrón tipo A",
      "WCGS=Estudio con 3.154 varones sanos que dio fama al tipo A",
      "Alexitimia=Dificultad para identificar y expresar las propias emociones"
    ],
    g: [
      "El WCGS siguió a 3.154 varones ___.|sanos|coronarios|hipertensos",
      "Según Miller et al. (1996), el componente «tóxico» del tipo A es la ___.|hostilidad|competitividad|urgencia temporal",
      "Chida y Steptoe (2009) hallaron en personas sanas un HR de ___ para la aparición de cardiopatía.|1,19|1,24|1,50",
      "El efecto de la hostilidad se ___ al tener en cuenta las conductas de salud.|atenúa|duplica|invierte",
      "Friedman y Rosenman hablaban de un patrón de ___, no de un tipo de personalidad en sentido estricto.|conducta|valoración|afrontamiento"
    ],
    tf: [
      "El ensayo MRFIT replicó la asociación entre el patrón tipo A global y la cardiopatía.|F|No la replicó. El hallazgo del WCGS no se confirmó en el MRFIT ni en los seguimientos de otras cohortes.",
      "La hostilidad puede actuar por la reactividad cardiovascular y también por hábitos como fumar.|V",
      "En la entrevista estructurada del tipo A importa tanto lo que se responde como la forma de hacerlo.|V",
      "La competitividad, por sí sola, predice la aparición de cardiopatía con un efecto pequeño.|F|La competitividad y la prisa por sí solas no predicen la enfermedad. El componente asociado es la hostilidad."
    ],
    q: [
      "Marcos vive con prisa y compite con todos, pero rara vez se enfada. Elena va tranquila, pero desconfía de todos y discute a diario. ¿Qué perfil se asocia a algo más de riesgo coronario?|El de Elena, por su hostilidad|El de Marcos, por su urgencia|Los dos por igual|La evidencia actual asocia el riesgo coronario a la hostilidad, no a la prisa ni a la competitividad.",
      "¿Qué significa el HR de 1,19 de la hostilidad en personas sanas?|Un riesgo en torno a un 19 % mayor|Un riesgo casi el doble de alto|Un riesgo un 1,19 % mayor|Es un efecto real pero pequeño, que además se atenúa al controlar las conductas de salud.",
      "¿Qué estudio dio fama al patrón tipo A como factor de riesgo coronario?|El WCGS|El MRFIT|El de Chida y Steptoe|El Western Collaborative Group Study lo asoció a más cardiopatía. El MRFIT no replicó después esa asociación.",
      "¿Cuál es la explicación más aceptada de que el tipo A global no prediga la cardiopatía?|Mezcla rasgos inocuos con uno dañino|Se evaluó solo con autoinformes|Sus muestras eran solo de mujeres|Según Miller et al. (1996), la hostilidad es el componente dañino, y la prisa y la competitividad, no."
    ],
    inc: [
      "Sobre el patrón tipo A|El patrón global es un factor de riesgo establecido|La hostilidad se asocia con peor pronóstico en coronarios|El patrón aparece sobre todo ante desafíos o presión|Es la trampa típica: el patrón global no es factor de riesgo. Solo la hostilidad se asocia, con un efecto pequeño."
    ],
    seq: [],
    cls: [
      "Componente del tipo A|Asociado al riesgo coronario: hostilidad; ira; desconfianza|Sin valor predictivo propio: competitividad; urgencia temporal; orientación al logro"
    ] },
  { t: "Tipo D y el mito del tipo C",
    tip: "Denollet describió el tipo D como afectividad negativa más inhibición social, y lo evaluó con la DS14. El metaanálisis de datos individuales de Lodder et al. (2023) halló una asociación pequeña con los eventos cardíacos mayores y evidencia a favor de la ausencia de efecto en la mortalidad. El tipo C de Temoshok no tiene apoyo prospectivo, y su mito puede hacer que la paciente se sienta culpable.",
    v: [
      "Personalidad tipo D=Afectividad negativa más inhibición social (Denollet)",
      "Afectividad negativa=Tendencia a sentir a menudo preocupación, tristeza, irritabilidad o tensión",
      "Inhibición social=No expresar las emociones con los demás por miedo al rechazo",
      "DS14=Cuestionario de 14 ítems con una subescala para cada rasgo del perfil angustiado",
      "Lodder et al. (2023)=Metaanálisis de datos individuales con 19 cohortes y 11.151 pacientes",
      "Personalidad tipo C=Perfil de supresión emocional y conformidad propuesto para el cáncer",
      "Lydia Temoshok=Autora que propuso el perfil de personalidad propenso al cáncer",
      "Grossarth-Maticek y Eysenck=Autores de trabajos sobre personalidad y cáncer considerados «inseguros»"
    ],
    g: [
      "Lodder et al. (2023) hallaron para los eventos cardíacos mayores una OR de ___.|1,14|1,50|1,24",
      "Es tipo D quien puntúa alto en ___ rasgos de la DS14.|los dos|uno de los|ninguno de los",
      "La revisión de Grande et al. (2012) encontró efectos que ___ con los trabajos más recientes.|disminuían|aumentaban|se mantenían",
      "En 2019, el King's College London consideró «inseguros» ___ artículos de Grossarth-Maticek y Eysenck.|26|14|19",
      "El rasgo central del tipo C es la ___ emocional, sobre todo de la ira.|supresión|expresión|inestabilidad"
    ],
    tf: [
      "Según Lodder et al. (2023), el tipo D predice la mortalidad cardíaca y total de los pacientes coronarios.|F|Hallaron evidencia a favor de la ausencia de efecto en la mortalidad. Solo hubo una asociación pequeña con eventos cardíacos.",
      "Que los efectos disminuyan con los estudios más recientes es típico de hallazgos iniciales sobrestimados.|V",
      "Hay apoyo prospectivo sólido de que la personalidad tipo C acelera el cáncer.|F|No hay apoyo prospectivo sólido de que lo cause o lo acelere, y parte de los datos citados son dudosos.",
      "Aunque el tipo D no prediga la mortalidad, su malestar merece atención clínica por sí mismo.|V"
    ],
    q: [
      "Una paciente con cáncer de mama pregunta si enfermó por «guardarse siempre las cosas». ¿Qué conviene transmitirle?|Que nadie enferma de cáncer por ser como es|Que suprimir la ira aumenta algo el riesgo|Que debe cambiar de carácter para curarse|El tipo C carece de apoyo prospectivo, y creer en él puede generar culpa o presión por «cambiar de personalidad».",
      "¿Qué dos rasgos definen el tipo D?|Afectividad negativa e inhibición social|Hostilidad e impaciencia ante los demás|Supresión emocional y conformidad|Lo describió Denollet. La hostilidad pertenece al tipo A, y la supresión emocional y la conformidad, al tipo C.",
      "¿Qué tipo de metaanálisis realizaron Lodder et al. (2023)?|Con datos individuales de los pacientes|Con datos agregados de estudios publicados|Con ensayos aleatorizados de psicoterapia|Analizaron datos individuales de 19 cohortes y 11.151 pacientes, el análisis más sólido hasta la fecha.",
      "¿Por qué no deben usarse como prueba del tipo C los trabajos de Grossarth-Maticek y Eysenck?|Fueron considerados «inseguros» en 2019|Usaron solo muestras de pacientes cardíacos|Se publicaron antes de que existiera la DS14|Una investigación del King's College London consideró «inseguros» 26 artículos de esa línea."
    ],
    inc: [
      "Sobre los perfiles de personalidad|El tipo C se asocia al cáncer con apoyo prospectivo sólido|El tipo D combina afectividad negativa e inhibición social|El tipo A se propuso para la cardiopatía|El tipo C carece de apoyo prospectivo, y parte de su base empírica es dudosa."
    ],
    seq: [],
    cls: [
      "Perfil de personalidad|Tipo A: competitividad; urgencia temporal; hostilidad|Tipo D: afectividad negativa; inhibición social; DS14|Tipo C: supresión emocional; conformidad; Temoshok"
    ] },
  { t: "Resistencia, sentido de coherencia y optimismo",
    tip: "Kobasa (1979) describió la personalidad resistente, con compromiso, control y reto, que actúa sobre todo a través de la valoración. Antonovsky propuso el modelo salutogénico y el sentido de coherencia: comprensibilidad, manejabilidad y significatividad. El optimismo disposicional (Scheier y Carver, 1985) se asocia con mejor salud física, pero con un efecto pequeño.",
    v: [
      "Resistencia=Disposición de compromiso, control y reto que protege del estrés (Kobasa, 1979)",
      "Modelo salutogénico=Pregunta qué genera salud en lugar de qué causa la enfermedad",
      "Sentido de coherencia=Orientación vital de comprensibilidad, manejabilidad y significatividad",
      "Manejabilidad=Percibir que se tienen recursos para hacer frente a lo que ocurre",
      "Significatividad=Sentir que merece la pena implicarse en lo que ocurre",
      "Recursos generales de resistencia=Dinero, conocimiento, autoestima o apoyo que favorecen experiencias coherentes",
      "Optimismo disposicional=Expectativa general de que en la vida ocurrirán cosas buenas",
      "LOT-R=Life Orientation Test-Revised, de Scheier y Carver"
    ],
    g: [
      "Kobasa estudió a ___ sometidos a mucho estrés laboral.|directivos|enfermeros|estudiantes",
      "Para Antonovsky, cada persona ocupa un punto de un ___ entre salud y enfermedad.|continuo|ciclo|equilibrio",
      "El metaanálisis de Rasmussen et al. (2009) halló un efecto ___ del optimismo sobre la salud física.|pequeño|grande|nulo",
      "La resistencia actúa sobre todo a través de la ___ de los estresores.|valoración|evitación|negación",
      "Ante un despido, pensar «tengo ahorros, formación y contactos» ilustra la ___.|manejabilidad|comprensibilidad|significatividad"
    ],
    tf: [
      "Compromiso, control y reto son los componentes del sentido de coherencia de Antonovsky.|F|Son «las tres C» de la resistencia de Kobasa. Antonovsky habla de comprensibilidad, manejabilidad y significatividad.",
      "Los optimistas tienden a usar más el afrontamiento centrado en el problema y a persistir ante las dificultades.|V",
      "Exigir a un enfermo que piense en positivo mejora su pronóstico.|F|No mejora el pronóstico y puede hacerle sentir culpable cuando se viene abajo.",
      "Resistencia, sentido de coherencia y optimismo se solapan y se miden con autoinformes que correlacionan con la afectividad negativa.|V"
    ],
    q: [
      "Tras un despido, Luis piensa: «La empresa ha cerrado por la crisis del sector». ¿Qué componente del sentido de coherencia expresa?|Comprensibilidad|Manejabilidad|Significatividad|Responde a «¿entiendo lo que me pasa?». La manejabilidad trata de los recursos, y la significatividad, del sentido.",
      "¿Qué pregunta central plantea el modelo salutogénico?|Qué genera salud|Qué causa la enfermedad|Qué rasgos predicen el estrés|Antonovsky cambió la pregunta de la patogénesis por la de qué genera salud.",
      "¿Con qué instrumento se mide el optimismo disposicional?|LOT-R|DS14|IPQ-R|El LOT-R es el Life Orientation Test-Revised. La DS14 evalúa el tipo D.",
      "Una persona ve un cambio de puesto como una oportunidad para crecer. ¿Qué componente de Kobasa refleja?|Reto|Control|Compromiso|El reto es ver los cambios como oportunidades. El control es creer que se puede influir, y el compromiso, implicarse."
    ],
    inc: [
      "Sobre los recursos protectores|El optimismo garantiza una buena salud física|La resiliencia es una respuesta frecuente ante las pérdidas|La autoeficacia influye en la evaluación secundaria|El optimismo se asocia con mejor salud con un efecto pequeño (r ≈ 0,14). Es un factor protector, no una garantía."
    ],
    seq: [],
    cls: [
      "Constructo de origen|Resistencia (Kobasa): compromiso; control; reto|Sentido de coherencia (Antonovsky): comprensibilidad; manejabilidad; significatividad"
    ] },
  { t: "Apoyo social y soledad",
    tip: "El apoyo estructural describe la red, y el funcional, lo que aporta: apoyo emocional, instrumental e informativo. El apoyo percibido se relaciona mejor con la salud que el recibido, y la soledad (subjetiva) no es lo mismo que el aislamiento (objetivo). Cohen y Wills (1985) distinguieron el efecto directo, presente con cualquier nivel de estrés, del amortiguador, que aparece sobre todo con estrés alto.",
    v: [
      "Apoyo estructural=Red de relaciones: número, frecuencia de contacto, vivir solo o acompañado",
      "Apoyo emocional=Sentirse querido, escuchado y comprendido",
      "Apoyo instrumental=Ayuda práctica y material, como prestar dinero o llevar al hospital",
      "Apoyo informativo=Consejo, orientación o información útil para resolver un problema",
      "Apoyo percibido=Sensación de que habrá ayuda si se necesita",
      "Soledad=Experiencia subjetiva de que las relaciones son insuficientes",
      "Aislamiento social=Condición objetiva de tener pocos contactos",
      "Efecto amortiguador=Protección del apoyo sobre todo cuando el estrés es elevado"
    ],
    g: [
      "Según Holt-Lunstad et al. (2010), las relaciones fuertes se asocian a una supervivencia en torno a un ___ mayor.|50 %|26 %|15 %",
      "Según la hipótesis del efecto ___, el apoyo es beneficioso haya o no estrés.|directo|amortiguador|indirecto",
      "El efecto amortiguador tiene más apoyo con medidas ___ de apoyo percibido.|funcionales|estructurales|objetivas",
      "En Holt-Lunstad et al. (2015), vivir solo se asoció con una OR de mortalidad de ___.|1,32|1,26|1,50",
      "En 2025, la Comisión de la OMS sobre Conexión Social estimó que sufre soledad 1 de cada ___ personas.|6|4|10"
    ],
    tf: [
      "Se puede estar rodeado de gente y sentirse solo.|V",
      "En Holt-Lunstad et al. (2015), la soledad elevaba la mortalidad mucho menos que el aislamiento objetivo.|F|Los tres indicadores elevaban el riesgo en magnitud parecida: soledad 1,26, aislamiento 1,29 y vivir solo 1,32.",
      "El apoyo recibido suele relacionarse con la salud mejor que el percibido.|F|Es al revés: el apoyo percibido, la sensación de que habrá ayuda, suele relacionarse mejor con la salud.",
      "Un apoyo excesivo o acompañado de críticas puede aumentar la sensación de dependencia.|V"
    ],
    q: [
      "Carmen, viuda de 78 años, vive sola y dice sentirse «sobrando», aunque sus hijos la llaman. ¿Qué intervención encaja mejor con la evidencia?|Buscar relaciones significativas para ella|Aumentar el número de llamadas diarias|Explicarle que su red ya es suficiente|Una intervención útil no se limita a sumar contactos: busca que sean significativos, como un grupo con una actividad que le guste.",
      "Un estudio halla que el apoyo reduce el malestar solo en quienes sufren mucho estrés. ¿Qué hipótesis apoya?|Efecto amortiguador|Efecto directo|Carga alostática|El amortiguador aparece sobre todo con estrés alto. El directo se observaría en todos los niveles de estrés.",
      "Un amigo le presta dinero a Pablo para pagar el alquiler. ¿Qué tipo de apoyo recibe?|Instrumental|Informativo|Emocional|La ayuda práctica y material es apoyo instrumental. El informativo es consejo u orientación.",
      "¿Qué diferencia la soledad del aislamiento social?|La soledad es subjetiva|La soledad es objetiva|La soledad no eleva la mortalidad|El aislamiento es tener pocos contactos, y la soledad, sentir que las relaciones son insuficientes."
    ],
    inc: [
      "Sobre el apoyo social|Las relaciones conflictivas siempre protegen la salud|El efecto directo tiene más apoyo con medidas estructurales|El apoyo funcional incluye el emocional y el instrumental|Las relaciones conflictivas son en sí mismas un estresor, y el apoyo no siempre ayuda."
    ],
    seq: [],
    cls: [
      "Tipo de apoyo funcional|Emocional: sentirse escuchado; sentirse querido|Instrumental: llevar al hospital; prestar dinero|Informativo: consejo; orientación"
    ] }
] },
{ n: 10, t: "Afrontar y reducir el estrés", cap: 3, pir: "alta", mods: [
  { t: "Formas de afrontar: problema, emoción y evitación",
    tip: "Lazarus y Folkman (1984) definen el afrontamiento como esfuerzos cognitivos y conductuales, en cambio constante, para manejar demandas valoradas como excesivas. El centrado en el problema intenta cambiar la situación, y el centrado en la emoción, regular el malestar. Ninguna estrategia es adaptativa siempre: importa su ajuste a la controlabilidad de la situación, y la evitación mantenida se asocia a peor ajuste.",
    v: [
      "Afrontamiento=Esfuerzos cognitivos y conductuales cambiantes ante demandas valoradas como excesivas",
      "Centrado en el problema=Estrategias que intentan modificar la situación que causa el estrés",
      "Centrado en la emoción=Estrategias que intentan regular el malestar que provoca la situación",
      "Pensamiento desiderativo=Desear que ocurra un milagro y el problema desaparezca",
      "Estilos de afrontamiento=Tendencias disposicionales relativamente estables",
      "Estrategias de afrontamiento=Acciones concretas que se ponen en marcha en una situación",
      "Brief COPE=Versión abreviada de Carver (1997), con 28 ítems y 14 escalas",
      "Bondad de ajuste=Una estrategia es adaptativa si encaja con la controlabilidad de la situación"
    ],
    g: [
      "Esperar el resultado de una biopsia ya hecha es una situación ___.|incontrolable|controlable|evitable",
      "El COPE lo publicaron Carver, Scheier y Weintraub en ___.|1989|1984|1997",
      "El cuestionario de afrontamiento desarrollado por Lazarus y Folkman es el ___.|WCQ|COPE|LOT-R",
      "Contarle a una amiga cómo te sientes es buscar apoyo ___.|emocional|instrumental|informativo",
      "La evitación ___, en los primeros momentos de una crisis, puede ayudar a recuperar fuerzas.|breve|mantenida|crónica"
    ],
    tf: [
      "Un intento de afrontamiento que fracasa sigue siendo afrontamiento.|V",
      "En el COPE, buscar apoyo instrumental es una estrategia centrada en la emoción.|F|Se centra en el problema. El apoyo emocional, como contar a una amiga cómo te sientes, es el que se centra en la emoción.",
      "Las respuestas automáticas o rutinarias cuentan como afrontamiento.|F|Solo cuenta lo que responde a demandas valoradas como excesivas. Lo automático o rutinario no es afrontamiento.",
      "Se discute si la división entre problema y emoción es demasiado simple, porque muchas estrategias cumplen ambas funciones.|V"
    ],
    q: [
      "Nerea, con diabetes tipo 2 recién diagnosticada, deja de ir a las revisiones «para no pensar en ello». ¿Qué tipo de afrontamiento usa?|Evitación|Centrado en la emoción|Centrado en el problema|Alejarse del estresor es evitación, y mantenerla empeora a medio plazo el control de la enfermedad.",
      "Un estudiante pide a un compañero que le ayude a rellenar una solicitud que presentará él mismo. ¿Qué afrontamiento es?|Centrado en el problema|Centrado en la emoción|Escape-evitación|Buscar ayuda práctica es apoyo instrumental, centrado en el problema. No delega el problema, busca ayuda para resolverlo.",
      "Ante una situación incontrolable, ¿qué suele ajustarse mejor?|Aceptar o reinterpretar la situación|Planificar cómo cambiar la situación|Beber para no pensar en la situación|Si la situación no puede cambiarse, regular la emoción con aceptación o reinterpretación es lo que mejor encaja.",
      "¿Qué estrategia es de escape-evitación?|Esperar que ocurra un milagro|Reinterpretar de forma positiva|Organizar un plan de estudio|El pensamiento desiderativo, como la negación o beber para olvidar, es escape-evitación."
    ],
    inc: [
      "Sobre el afrontamiento|Es un rasgo fijo que no cambia en la situación|Cambia según se reevalúa la situación|Incluye esfuerzos cognitivos y conductuales|Es un proceso que cambia a lo largo de una misma situación según se reevalúa."
    ],
    seq: [],
    cls: [
      "Tipo de afrontamiento|Centrado en el problema: buscar información; planificar; negociar; pedir ayuda práctica|Centrado en la emoción: aceptar; reinterpretar de forma positiva; desahogarse; relajarse|Escape-evitación: negación; pensamiento desiderativo; beber para no pensar"
    ] },
  { t: "La inoculación de estrés de Meichenbaum",
    tip: "La inoculación de estrés de Meichenbaum (1985) expone a la persona a dosis graduadas de estrés después de enseñarle recursos, como hace una vacuna. Tiene tres fases: conceptualización, adquisición y ensayo de habilidades, y aplicación y seguimiento. Su elemento más característico son las autoinstrucciones, y su objetivo no es eliminar el estrés, sino aumentar la sensación de competencia.",
    v: [
      "Inoculación de estrés=Programa cognitivo-conductual de Meichenbaum (1985) en tres fases",
      "Fase de conceptualización=Explicación compartida del problema basada en el modelo transaccional",
      "Autoinstrucciones=Frases que la persona se dice a sí misma en cada momento de la situación",
      "Autorregistros=Anotaciones de estresores, pensamientos y reacciones físicas",
      "Reestructuración cognitiva=Detectar y discutir pensamientos catastrofistas",
      "Solución de problemas=Definir el problema, generar alternativas, elegir y valorar el resultado",
      "Exposición graduada=Afrontar estresores cada vez más exigentes, primero imaginados y luego reales",
      "Prevención de recaídas=Anticipar situaciones de riesgo y ver los tropiezos como información útil"
    ],
    g: [
      "El nombre del programa procede de una analogía con las ___.|vacunas|alergias|dietas",
      "El objetivo del programa no es eliminar el estrés, sino aumentar la sensación de ___.|competencia|seguridad|alivio",
      "Las habilidades se ensayan primero en la consulta, mediante imaginación o ___.|role-playing|exposición real|biofeedback",
      "En la fase educativa, la explicación del problema se basa en el modelo ___.|transaccional|biomédico|salutogénico",
      "«Noto el corazón acelerado. Es activación, no peligro» es una autoinstrucción para el momento de ___.|máximo malestar|preparación|valoración posterior"
    ],
    tf: [
      "La exposición graduada pertenece a la fase de conceptualización.|F|Pertenece a la fase de aplicación y seguimiento, en la que se afrontan estresores cada vez más exigentes.",
      "La prevención de recaídas entiende los tropiezos como información útil y no como fracaso.|V",
      "En psicología de la salud, la inoculación se usa a menudo para preparar la cirugía y las pruebas médicas invasivas.|V",
      "El objetivo de la inoculación de estrés es eliminar por completo el estrés.|F|Busca aumentar la sensación de competencia para hacerle frente, no eliminarlo."
    ],
    q: [
      "Andrés, antes de hablar en la reunión anual de su empresa, se dice: «Tengo la presentación ensayada. Preocuparme más no añade nada». ¿A qué momento corresponde?|Prepararse|Enfrentarse|Valorar después|Es una autoinstrucción de preparación, previa a la situación. «Respiro despacio y empiezo» correspondería a enfrentarse.",
      "¿En qué fase se entrenan la relajación, las autoinstrucciones y la solución de problemas?|Adquisición y ensayo de habilidades|Conceptualización o fase educativa|Aplicación y seguimiento posterior|En la segunda fase se entrenan y ensayan recursos adaptados a la persona antes de aplicarlos.",
      "¿Cuál es el elemento más característico de la inoculación de estrés?|Las autoinstrucciones|La exposición en vivo|El biofeedback EMG|Las autoinstrucciones, frases que la persona se dice en cada momento, son el rasgo más propio del programa.",
      "¿Qué se hace en la fase de conceptualización?|Dividir la situación en momentos|Afrontar estresores reales|Programar sesiones de seguimiento|Se identifican estresores, pensamientos y reacciones, y se divide la situación en prepararse, enfrentarse, manejar el pico y valorar."
    ],
    inc: [
      "Sobre la inoculación de estrés|Empieza por la exposición a estresores reales|Combina varias técnicas en una secuencia lógica|Incluye la prevención de recaídas|La exposición graduada llega en la última fase, tras la conceptualización y el entrenamiento de habilidades."
    ],
    seq: [
      "Fases de la inoculación de estrés|Conceptualización o fase educativa>Adquisición y ensayo de habilidades>Aplicación y seguimiento"
    ],
    cls: [
      "Fase de la inoculación|Conceptualización: autorregistros; explicación del problema; dividir la situación en momentos|Adquisición y ensayo: relajación; reestructuración cognitiva; autoinstrucciones; solución de problemas|Aplicación y seguimiento: exposición graduada; prevención de recaídas; sesiones de seguimiento"
    ] },
  { t: "Relajación, respiración y biofeedback",
    tip: "La relajación progresiva de Jacobson (1938) consiste en tensar y soltar grupos musculares, y Bernstein y Borkovec (1973) la abreviaron. El entrenamiento autógeno de Schultz (1932) usa la autosugestión de pesadez y calor, sin movimiento. El biofeedback devuelve en tiempo real una señal fisiológica: el EMG se usa en la cefalea tensional, y el de temperatura, en la migraña.",
    v: [
      "Relajación progresiva=Tensar y soltar grupos musculares de forma sistemática (Jacobson, 1938)",
      "Bernstein y Borkovec (1973)=Autores de la versión abreviada más usada del método de Jacobson",
      "Entrenamiento autógeno=Autosugestión de pesadez y calor, con concentración pasiva (Schultz, 1932)",
      "Respiración diafragmática=Respiración lenta y abdominal que alarga la espiración",
      "Biofeedback=Devolución en tiempo real de una señal fisiológica para aprender a regularla",
      "Biofeedback EMG=Registro de la tensión muscular, útil en la cefalea tensional",
      "Biofeedback de temperatura=Registro de la temperatura de los dedos, usado en la migraña",
      "Desactivación fisiológica=Reducción de la activación simpática que acompaña al estrés"
    ],
    g: [
      "En la migraña, aprender a calentar las manos implica ___ los vasos periféricos.|dilatar|contraer|bloquear",
      "El entrenamiento autógeno se basa en la ___.|autosugestión|tensión muscular|exposición",
      "El biofeedback fue una de las técnicas que impulsaron la medicina ___.|conductual|psicosomática|preventiva",
      "En la hipertensión, la relajación y el biofeedback tienen efectos ___.|modestos|nulos|grandes",
      "Jacobson presentó la relajación progresiva en ___.|1938|1932|1973"
    ],
    tf: [
      "En la migraña se usa sobre todo el biofeedback EMG.|F|En la migraña se usa el de temperatura periférica. El EMG se combina con relajación en la cefalea tensional.",
      "A diferencia de la relajación progresiva, el entrenamiento autógeno no implica movimiento.|V",
      "La relajación y el biofeedback pueden sustituir el tratamiento médico de la hipertensión.|F|Sus efectos son modestos: son útiles como complemento, no como sustituto del tratamiento médico.",
      "El objetivo final del biofeedback es que la persona regule la respuesta sin el aparato.|V"
    ],
    q: [
      "Sara, administrativa, sufre cefaleas casi cada tarde y no nota que tensa la frente al teclear. ¿Qué técnica encaja mejor?|Biofeedback EMG|Biofeedback de temperatura|Entrenamiento autógeno|En la cefalea tensional se usa el EMG, que hace visible la tensión muscular para aprender a soltarla.",
      "¿Qué técnica es breve, discreta y aplicable en cualquier lugar, como una sala de espera?|Respiración diafragmática|Relajación progresiva|Entrenamiento autógeno|Se puede usar antes de una entrevista o al notar los primeros signos de ansiedad.",
      "¿En qué se apoya la relajación progresiva de Jacobson?|En el contraste entre tensión y relajación|En frases de pesadez y calor en los brazos|En una señal fisiológica en una pantalla|Tensar y soltar enseña a detectar la tensión en cuanto aparece. Las frases de pesadez y calor son del método autógeno.",
      "¿Qué ventaja práctica distingue al biofeedback?|Hace visible lo que no se percibe|No requiere ningún aparato de registro|Se basa en la autosugestión de calor|Devuelve en tiempo real una respuesta fisiológica que la persona normalmente no percibe."
    ],
    inc: [
      "Sobre las técnicas de desactivación|El autógeno consiste en tensar y soltar músculos|El biofeedback de temperatura se usa en la migraña|Bernstein y Borkovec abreviaron el método de Jacobson|Tensar y soltar es la relajación progresiva de Jacobson. El autógeno de Schultz usa la autosugestión, sin movimiento."
    ],
    seq: [],
    cls: [
      "Técnica|Relajación progresiva: Jacobson (1938); tensar y soltar; Bernstein y Borkovec|Entrenamiento autógeno: Schultz (1932); autosugestión; pesadez y calor|Biofeedback: EMG en la cefalea tensional; temperatura en la migraña"
    ] },
  { t: "Mindfulness y MBSR",
    tip: "El mindfulness es prestar atención deliberada al presente, con aceptación y sin juzgar. El MBSR de Kabat-Zinn (1979) es un programa grupal de 8 semanas con escaneo corporal, meditación sentada, yoga suave y práctica informal. No cambia el contenido de los pensamientos, sino la relación con ellos. Según Goyal et al. (2014), sus efectos son moderados, pero no supera a los tratamientos activos.",
    v: [
      "Mindfulness=Atención deliberada al momento presente, con aceptación y sin juzgar",
      "MBSR=Programa de 8 semanas de reducción del estrés creado por Kabat-Zinn",
      "Escaneo corporal=Recorrer el cuerpo con la atención, observando sin intentar cambiar",
      "Práctica informal=Comer, caminar o ducharse prestando atención a lo que se hace",
      "Jon Kabat-Zinn=Creó en 1979 el programa pionero en la Universidad de Massachusetts",
      "Goyal et al. (2014)=Metaanálisis de 47 ECA sobre programas de meditación",
      "Khoury et al. (2015)=Halló en personas sanas efectos grandes en estrés",
      "ACT=Terapia de aceptación y compromiso, que comparte rasgos con el MBSR"
    ],
    g: [
      "El MBSR se diseñó para pacientes con ___ y otras enfermedades que no respondían a los tratamientos habituales.|dolor crónico|ansiedad social|insomnio",
      "El MBSR tiene un formato de grupo de ___ semanas.|8|12|6",
      "Frente a controles activos como el ejercicio, el MBSR resulta ___.|no superior|claramente superior|claramente inferior",
      "El mindfulness procede de tradiciones meditativas ___.|budistas|hinduistas|taoístas",
      "En Goyal et al. (2014), el efecto aproximado en ansiedad a las 8 semanas fue de ___.|0,38|0,30|0,33"
    ],
    tf: [
      "El mindfulness busca sustituir los pensamientos negativos por otros más realistas.|F|Eso es propio de la reestructuración cognitiva. El mindfulness cambia la relación con los pensamientos, no su contenido.",
      "El metaanálisis de Goyal et al. (2014) incluyó programas de meditación, no solo MBSR.|V",
      "El MBSR es más eficaz que cualquier otro tratamiento contra el estrés, la ansiedad o el dolor.|F|No fue superior a tratamientos activos como el ejercicio, los fármacos o la terapia conductual.",
      "La terapia cognitiva basada en mindfulness para prevenir recaídas en la depresión surgió a partir del MBSR.|V"
    ],
    q: [
      "Tras el MBSR, Javier, con dolor lumbar crónico, describe su dolor como una sensación que cambia de intensidad y le resulta menos amenazante. ¿Qué ha cambiado?|Su relación con el dolor|La intensidad de su lesión|El contenido de sus creencias|El mindfulness reduce la lucha contra la sensación: cambia la relación con ella, no su contenido.",
      "Desde el mindfulness, un pensamiento como «no voy a poder con esto» se trata como…|un suceso mental que aparece y se va|una creencia que hay que discutir|una orden que conviene obedecer|Se observa sin juzgarlo, en lugar de discutirlo como en la reestructuración o de obedecerlo.",
      "¿Qué hallaron Khoury et al. (2015) en personas sanas?|Efectos grandes en estrés|Efectos nulos en estrés|Efectos solo en el dolor|Hallaron efectos grandes en estrés y moderados en ansiedad y depresión.",
      "¿Qué práctica forma parte del MBSR?|El escaneo corporal|La reestructuración de pensamientos|El biofeedback de temperatura|Sus prácticas son el escaneo corporal, la meditación sentada, el yoga suave y la práctica informal."
    ],
    inc: [
      "Sobre el MBSR|Se diseñó para estudiantes sanos con estrés académico|Se creó en 1979 en la Universidad de Massachusetts|Incluye práctica diaria en casa|Se diseñó para pacientes con dolor crónico y otras enfermedades que no respondían a los tratamientos habituales."
    ],
    seq: [],
    cls: [
      "Intervención|Reestructuración cognitiva: cambia el contenido; discute pensamientos catastrofistas|Mindfulness: cambia la relación; observa sin juzgar"
    ] }
] },
{ n: 11, t: "Sentirse enfermo: síntomas, representaciones y búsqueda de ayuda", cap: 4, pir: "alta", mods: [
  { t: "Más que una lesión: conducta y rol de enfermo",
    tip: "Disease es la alteración orgánica, illness la vivencia de malestar y sickness el papel social reconocido, y no siempre coinciden. Mechanic (1962) llamó conducta de enfermedad a las formas de percibir, evaluar y actuar ante los síntomas. Parsons (1951) describió el rol de enfermo como una desviación tolerada, con derechos y obligaciones, un modelo que encaja mal con las enfermedades crónicas.",
    v: [
      "Disease=Alteración orgánica que detecta la medicina",
      "Illness=Vivencia subjetiva de malestar de la persona",
      "Sickness=Papel que la sociedad reconoce a quien enferma",
      "Conducta de enfermedad=Formas de percibir, evaluar y actuar ante los síntomas (Mechanic, 1962)",
      "Rol de enfermo=Derechos y obligaciones que la sociedad atribuye a quien está enfermo",
      "Parsons (1951)=Sociólogo que vio la enfermedad como desviación social tolerada y regulada",
      "Exención de responsabilidades=Derecho a dejar el trabajo, los estudios o las tareas domésticas",
      "Modelo paternalista=Relación en la que el profesional decide y el paciente obedece"
    ],
    g: [
      "Recibir la baja y dejar de ir a trabajar corresponde al plano ___.|social|subjetivo|biológico",
      "La opresión en el pecho al subir escaleras corresponde a la ___.|illness|disease|sickness",
      "Para Parsons, la enfermedad es una forma de ___ social tolerada y regulada.|desviación|integración|presión",
      "Los derechos del rol de enfermo pueden funcionar como ___ que mantienen la conducta de enfermedad.|reforzadores|estresores|castigos",
      "Mechanic formuló el concepto de conducta de enfermedad en ___.|1962|1951|1969"
    ],
    tf: [
      "Según Parsons, una obligación del enfermo es buscar ayuda técnicamente competente y cooperar con ella.|V",
      "El rol de enfermo de Parsons encaja especialmente bien con las enfermedades crónicas.|F|Encaja mal: quien tiene diabetes o artritis no se cura, sigue trabajando y gestiona su enfermedad a diario.",
      "Según Parsons, una obligación del enfermo es asumir la culpa de haber enfermado.|F|No ser culpado es un derecho del rol. Su límite es que no contempla el estigma de enfermedades atribuidas a la conducta.",
      "Gran parte de los síntomas nunca llega a la consulta.|V"
    ],
    q: [
      "Una persona con la tensión alta no se siente enferma. ¿Qué planos de la enfermedad no coinciden?|Disease sin illness|Illness sin disease|Sickness sin disease|Tiene la alteración orgánica (disease) sin vivencia de malestar (illness).",
      "Tras una lesión ya curada, Tomás sigue sin volver al trabajo y recibe en casa más atención y cuidados que nunca. ¿Qué concepto lo explica mejor?|Los derechos del rol como reforzadores|Las obligaciones del rol de enfermo|La demora de utilización del servicio|Atención, cuidados y descanso pueden reforzar la conducta de enfermedad más allá de la lesión.",
      "¿Cuál es un derecho del rol de enfermo según Parsons?|No ser culpado de su estado|Querer curarse cuanto antes|Cooperar con el profesional|Los derechos son la exención de responsabilidades y no ser culpado. Querer curarse y cooperar son obligaciones.",
      "¿Qué observación inspiró el concepto de conducta de enfermedad?|Ante síntomas parecidos se actúa distinto|Los síntomas siempre reflejan una lesión|Todos consultan ante los mismos síntomas|Unos no hacen nada, otros se automedican y otros piden cita: la respuesta depende también de la persona y su entorno."
    ],
    inc: [
      "Sobre los límites del rol de enfermo|Contempla bien el estigma de ciertas enfermedades|Encaja mal con enfermedades crónicas como la diabetes|Describe una relación paternalista hoy cuestionada|Supone que el enfermo no tiene culpa y no contempla el estigma de enfermedades como el cáncer de pulmón o el sida."
    ],
    seq: [],
    cls: [
      "Rol de enfermo (Parsons)|Derechos: exención de responsabilidades; no ser culpado|Obligaciones: querer curarse; buscar ayuda competente; cooperar con ella"
    ] },
  { t: "Cómo se perciben los síntomas",
    tip: "Un síntoma resulta de detectar una sensación e interpretarla como señal de que algo va mal. Influyen la atención (Pennebaker: más síntomas con poca estimulación externa), el estado de ánimo, las expectativas, los prototipos de enfermedad y la cultura. Los síntomas están construidos psicológicamente, pero construido no significa imaginario: la sensación y el malestar son reales.",
    v: [
      "Síntoma=Sensación detectada e interpretada como señal de que algo va mal",
      "Pennebaker=Mostró que se informa de más síntomas con poca estimulación externa",
      "Afectividad negativa=Amplifica los síntomas y vuelve pesimista su interpretación",
      "Efecto nocebo=Notar efectos adversos por esperar que aparezcan",
      "Prototipo de enfermedad=Esquema con el que se compara una sensación para interpretarla",
      "Infarto atípico=Náuseas y cansancio sin dolor torácico, confundidos con una indigestión",
      "Vigilancia del cuerpo=Tendencia que hace detectar más sensaciones e interpretarlas como síntomas",
      "Expectativas=Llevan a notar lo que se espera notar"
    ],
    g: [
      "El dolor de muelas parece empeorar al acostarse porque hay poca estimulación ___.|externa|interna|dolorosa",
      "Creer reconocer en uno mismo los síntomas que se estudian se llama enfermedad de los estudiantes de ___.|medicina|farmacia|enfermería",
      "Notar mareo tras leer en el prospecto que el fármaco puede producirlo es un efecto ___.|nocebo|placebo|rebote",
      "Un mismo dolor puede atribuirse a «la ___» en una persona mayor y no motivar consulta.|edad|cultura|herencia",
      "Las personas con alta afectividad negativa informan de más síntomas ___, sin más enfermedad objetiva.|físicos|fingidos|psicóticos"
    ],
    tf: [
      "La enfermedad de los estudiantes de medicina es una forma de fingimiento.|F|No hay fingimiento: el conocimiento nuevo dirige la atención a sensaciones normales y les da significado.",
      "Un partido emocionante puede hacer olvidar un dolor de rodilla porque las señales internas compiten con las externas.|V",
      "Que un síntoma esté construido psicológicamente significa que es imaginario.|F|Construido no significa imaginario: la sensación es real y el malestar también.",
      "Si una sensación no encaja con ningún prototipo conocido, puede pasarse por alto.|V"
    ],
    q: [
      "Una mujer de 60 años nota náuseas y cansancio y cree que tiene una indigestión, aunque está sufriendo un infarto. ¿Qué factor explica su interpretación?|Los prototipos de enfermedad|El efecto nocebo|La poca estimulación externa|Un infarto sin el dolor torácico típico no encaja con el prototipo y se confunde con una indigestión.",
      "Según los trabajos de Pennebaker, ¿cuándo se informa de más síntomas?|Con poca estimulación externa|En actividades muy absorbentes|Con un estado de ánimo positivo|Las señales internas compiten con las externas y ganan cuando estas escasean, por ejemplo de noche.",
      "Tras una mala semana, Raúl interpreta un dolor de cabeza como un tumor. ¿Qué factor predomina?|El estado de ánimo|Las expectativas|La cultura|El afecto negativo amplifica los síntomas y vuelve más pesimista su interpretación.",
      "«Los hombres no van al médico por esto» ilustra la influencia de…|la cultura y el rol|la atención limitada|los prototipos de enfermedad|La cultura enseña qué sensaciones merecen atención y cómo expresarlas, y en los varones puede llevar a minimizar."
    ],
    inc: [
      "Sobre la percepción de síntomas|Es una lectura directa del estado del cuerpo|Depende de detectar e interpretar una sensación|El buen humor se asocia a valorar mejor el propio estado|Un síntoma no es una lectura directa: resulta de detectar una sensación e interpretarla."
    ],
    seq: [],
    cls: [
      "Factor de percepción|Atención: pitido de oídos en silencio; dolor de muelas al acostarse|Expectativas: mareo tras leer el prospecto; estudiantes de medicina|Prototipos: infarto confundido con indigestión; fiebre y dolor de garganta como anginas"
    ] },
  { t: "El modelo de sentido común de Leventhal",
    tip: "El modelo de sentido común de Leventhal, Meyer y Nerenz (1980) ve al paciente como un solucionador activo de problemas que construye una representación de su enfermedad. Tiene tres etapas en bucle (interpretación, afrontamiento y evaluación) y dos vías paralelas, cognitiva y emocional. La representación tiene cinco dimensiones: identidad, causa, curso temporal, consecuencias y control o curabilidad.",
    v: [
      "Modelo de sentido común=Modelo de autorregulación de Leventhal, Meyer y Nerenz (1980)",
      "Identidad=Qué tengo y qué síntomas lo acompañan",
      "Curso temporal=Cuánto durará: agudo, crónico o cíclico",
      "Consecuencias=Cómo afectará a mi vida",
      "Control o curabilidad=Si se puede curar o controlar, y por quién",
      "Vía emocional=Procesa el miedo, la tristeza o la ira que provoca la enfermedad",
      "IPQ-R=Medida de las representaciones que añade coherencia y representación emocional",
      "Hagger y Orbell (2003)=Metaanálisis con relaciones coherentes entre dimensiones y afrontamiento"
    ],
    g: [
      "Para Leventhal, el paciente es un ___ activo de problemas.|solucionador|receptor|transmisor",
      "«Es por el estrés del trabajo» corresponde a la dimensión de ___.|causa|identidad|consecuencias",
      "Las tres etapas del modelo son interpretación, afrontamiento y ___.|evaluación|aceptación|consolidación",
      "Percibir más control se asocia a un afrontamiento más ___.|activo|evitativo|emocional",
      "La principal limitación del modelo es que describe bien la representación, pero ___ peor qué hará la persona.|predice|resume|ordena"
    ],
    tf: [
      "La susceptibilidad percibida es una de las dimensiones de la representación de Leventhal.|F|Pertenece al Modelo de Creencias de Salud. Leventhal usa identidad, causa, curso, consecuencias y control.",
      "En el modelo de Leventhal, la vía cognitiva y la emocional discurren en paralelo y se influyen entre sí.|V",
      "Las representaciones de la enfermedad son estables y no cambian con la experiencia.|F|El modelo es dinámico: las representaciones cambian con la experiencia, lo que permite intervenir sobre ellas.",
      "Un paciente puede entender bien su diagnóstico y, aun así, evitar las revisiones por miedo.|V"
    ],
    q: [
      "Un hombre hipertenso toma el fármaco solo los días que le duele la cabeza, porque cree que así nota su tensión. ¿Qué dimensión de su representación está implicada?|Identidad|Consecuencias|Control o curabilidad|Cree que su tensión se manifiesta en un síntoma, el dolor de cabeza. El error está en la representación de partida.",
      "Según este modelo, ¿qué conviene hacer antes de dar información a un paciente?|Explorar qué cree el paciente|Insistir en los riesgos del abandono|Pedirle que firme un contrato|Conductas que parecen irracionales tienen sentido desde la representación del paciente, así que hay que conocerla.",
      "¿Qué trampa típica aparece al enumerar las dimensiones de Leventhal?|Incluir la gravedad percibida|Incluir la idea de curso temporal|Incluir la causa|La gravedad y la susceptibilidad son del Modelo de Creencias de Salud, no de Leventhal.",
      "¿Qué ocurre en el modelo si el resultado del afrontamiento no es el esperado?|Cambian la representación o el afrontamiento|Se abandona por completo la vía emocional|Se pasa a la demora de utilización|Las tres etapas se repiten en bucle: la evaluación retroalimenta la representación y el afrontamiento."
    ],
    inc: [
      "Sobre el modelo de sentido común|Solo contempla la vía cognitiva del problema|Las representaciones guían el afrontamiento|El IPQ-R mide las representaciones de la enfermedad|Olvidar la vía emocional paralela es una trampa típica: el miedo o la tristeza siguen su propio camino."
    ],
    seq: [
      "Etapas del modelo de sentido común|Interpretación>Afrontamiento>Evaluación"
    ],
    cls: [
      "Modelo de origen|Leventhal: identidad; causa; curso temporal; consecuencias; control o curabilidad|Creencias de Salud: susceptibilidad percibida; gravedad percibida"
    ] },
  { t: "Pedir ayuda, demorarla o exagerarla: Pilowsky",
    tip: "Safer et al. (1979) dividieron la demora en buscar ayuda en tres fases: de valoración, de enfermedad y de utilización, cada una con sus determinantes. Pilowsky (1969) definió la conducta anormal de enfermedad como un modo inadecuado de vivir el propio estado de salud que persiste pese a una explicación razonable, con dos direcciones: afirmación y negación. Se vive como real, a diferencia de la simulación.",
    v: [
      "Demora de valoración=Desde notar el síntoma hasta decidir que indica una enfermedad",
      "Demora de enfermedad=Desde aceptar estar enfermo hasta decidir buscar ayuda profesional",
      "Demora de utilización=Desde decidir consultar hasta acudir de forma efectiva",
      "Conducta anormal de enfermedad=Modo inadecuado de vivir la propia salud que persiste pese a una explicación razonable",
      "Afirmación de la enfermedad=Amplificar síntomas o convencerse de padecer algo grave pese a pruebas normales",
      "Negación de la enfermedad=Minimizar síntomas importantes o rechazar un diagnóstico bien establecido",
      "IBQ=Cuestionario de Pilowsky sobre convicción de enfermedad, preocupación hipocondríaca y negación",
      "Simulación=Síntomas inventados o exagerados para obtener un beneficio externo"
    ],
    g: [
      "En la demora de ___ pesan sobre todo los costes, los horarios y las listas de espera.|utilización|valoración|enfermedad",
      "El dolor intenso o la sangre se valoran ___ que un bulto indoloro.|antes|después|peor",
      "En el trastorno facticio, los síntomas se fingen para asumir el papel de ___.|enfermo|cuidador|víctima",
      "Buena parte de la afirmación de la enfermedad se recoge hoy en el trastorno de síntomas somáticos y la ___ del DSM-5-TR.|ansiedad por enfermedad|ansiedad generalizada|depresión mayor",
      "Pilowsky propuso el concepto de conducta anormal de enfermedad en ___.|1969|1979|1962"
    ],
    tf: [
      "La conducta anormal de enfermedad implica un engaño consciente para obtener un beneficio.|F|Los síntomas se viven como reales y no hay engaño. El engaño con beneficio externo define la simulación.",
      "Minimizar síntomas importantes también puede ser conducta anormal de enfermedad.|V",
      "Repetir pruebas y decir «no tiene nada» es lo que más ayuda a quien amplifica sus síntomas.|F|Ayuda una explicación que dé sentido a los síntomas y un plan para manejarlos, no más pruebas ni esa frase.",
      "Conocer en qué fase se produce la demora permite dirigir la intervención.|V"
    ],
    q: [
      "Una mujer ya ha admitido que su bulto es un problema de salud, pero tarda semanas en decidir pedir cita por miedo. ¿Qué demora sufre?|De enfermedad|De valoración|De utilización|Ya acepta estar enferma. Lo que se retrasa es la decisión de buscar ayuda profesional.",
      "Un hombre ha decidido consultar, pero tarda un mes en acudir porque cuida de su madre y el centro está lejos. ¿Qué demora sufre?|De utilización|De valoración|De enfermedad|En la tercera fase pesan los costes y el acceso: horarios, cuidado de otras personas o distancia.",
      "Un trabajador inventa un dolor lumbar para conseguir una indemnización. ¿Qué situación es?|Simulación|Trastorno facticio|Conducta anormal de enfermedad|Hay engaño consciente con beneficio externo. En el facticio no hay beneficio externo evidente, y en la conducta anormal no hay engaño.",
      "¿Qué requisito incluye la definición de conducta anormal de enfermedad de Pilowsky?|Que persista pese a una explicación razonable|Que exista una lesión orgánica demostrable|Que el paciente busque un beneficio externo|La forma inadecuada de percibir, evaluar o actuar persiste aunque el profesional haya dado una explicación y un plan adecuados."
    ],
    inc: [
      "Sobre la conducta anormal de enfermedad|Siempre consiste en consultar más de lo esperable|Puede ir en dirección de afirmación o de negación|Se evalúa con el IBQ de Pilowsky|También incluye la negación: minimizar síntomas o rechazar un diagnóstico bien establecido."
    ],
    seq: [
      "Fases de la demora en buscar ayuda (Safer et al., 1979)|Demora de valoración>Demora de enfermedad>Demora de utilización"
    ],
    cls: [
      "Situación|Conducta anormal de enfermedad: síntomas vividos como reales; sin engaño|Simulación: engaño consciente; beneficio externo|Trastorno facticio: engaño consciente; asumir el papel de enfermo"
    ] }
] },
{ n: 12, t: "Seguir el tratamiento y pasar por el hospital", cap: 4, pir: "alta", mods: [
  { t: "Reacciones emocionales ante la enfermedad y la hospitalización",
    tip: "Un diagnóstico serio provoca sobre todo ansiedad, tristeza e ira, y a menudo negación, que al principio protege pero puede dificultar el tratamiento. Son reacciones normales: lo que requiere atención es su intensidad o su persistencia. La hospitalización añade pérdida de intimidad, de control y de autonomía, y el elemento común es el control percibido. Hoy se defiende un modelo de participación frente al paternalista.",
    v: [
      "Ansiedad ante la enfermedad=Reacción ligada a la incertidumbre, máxima a la espera de resultados",
      "Tristeza o depresión=Reacción ligada a pérdidas de salud, autonomía, rol laboral o proyectos",
      "Negación=Al principio protege de una noticia que desborda, pero puede impedir el tratamiento",
      "Control percibido=Elemento común del estrés hospitalario, cuya falta genera ansiedad e indefensión",
      "Despersonalización=Sentirse un número o «la cama 12»",
      "Relación asimétrica=Uno tiene el conocimiento técnico y el otro, el problema",
      "Modelo de participación=Relación clínica en la que las decisiones se comparten",
      "Comprobar la comprensión=Preguntar, por ejemplo, cómo se lo explicaría a su familia"
    ],
    g: [
      "La ansiedad suele ser máxima a la espera de ___ y antes de los procedimientos.|resultados|visitas|altas",
      "Llamar al paciente por su nombre y presentarse combate la ___.|despersonalización|dependencia|separación",
      "Ofrecer opciones y explicar los motivos ayuda frente a la pérdida de ___.|control|intimidad|apetito",
      "Por la carga emocional, el paciente puede recordar solo la palabra «___» tras recibir el diagnóstico.|tumor|cita|receta",
      "La información importante conviene darla también ___.|por escrito|en voz baja|por teléfono"
    ],
    tf: [
      "Sentir ansiedad, tristeza o ira tras un diagnóstico serio es en sí un signo de trastorno.|F|Son reacciones normales y la mayoría se adapta. Lo que requiere atención es su intensidad o su persistencia.",
      "La tristeza es más probable cuando la enfermedad es crónica, dolorosa o limitante.|V",
      "Medidas sencillas como presentarse o dejar elegir funcionan porque devuelven algo de control.|V",
      "Hoy se considera más adecuado el modelo paternalista, porque reduce la carga emocional del paciente.|F|Hoy se defiende un modelo de participación, en el que las decisiones se comparten."
    ],
    q: [
      "Rosa, ingresada, se queja de que nadie le dice qué pruebas le harán ni por qué. ¿Qué fuente de estrés hospitalario describe?|Desconocimiento|Despersonalización|Separación|Ayuda una información clara, anticipada y comprensible sobre lo que se va a hacer.",
      "¿Qué elemento común explica buena parte del estrés de la hospitalización?|El control percibido|La pérdida de apetito|El dolor posoperatorio|Cuanto menos control siente el paciente sobre lo que le ocurre, más ansiedad e indefensión.",
      "¿Cuándo resulta problemática la negación?|Cuando impide seguir el tratamiento|Cuando aparece justo tras la noticia|Cuando se acompaña de ansiedad leve|En los primeros momentos puede proteger. Se vuelve problemática si impide seguir el tratamiento.",
      "¿Cuál es una barrera habitual de la comunicación clínica?|La jerga técnica|La información escrita|El tiempo para preguntas|Otras barreras son la falta de tiempo, las diferencias culturales y la carga emocional del momento."
    ],
    inc: [
      "Sobre las reacciones ante la enfermedad|La ira nunca se dirige a los profesionales sanitarios|La ansiedad se liga a la incertidumbre|La negación puede proteger en los primeros momentos|La ira puede dirigirse a uno mismo, a la familia o a los profesionales («nadie me explica nada»)."
    ],
    seq: [],
    cls: [
      "Fuente de estrés hospitalario|Pérdida de intimidad: compartir habitación; batas; exploraciones|Pérdida de control: horarios ajenos; decisiones de otros|Despersonalización: sentirse un número; ser «la cama 12»"
    ] },
  { t: "Adherencia: definición y factores",
    tip: "La OMS (2003) define la adherencia como el grado en que la conducta coincide con las recomendaciones acordadas con un profesional, frente al término paternalista cumplimiento. En los tratamientos largos ronda el 50 %, y DiMatteo (2004) halló más no adherencia en los regímenes conductuales. La OMS agrupa sus factores en cinco dimensiones: la adherencia no es solo cosa del paciente.",
    v: [
      "Adherencia=Grado en que la conducta coincide con las recomendaciones acordadas (OMS, 2003)",
      "Cumplimiento=Término tradicional y paternalista de obediencia a la prescripción",
      "No adherencia no intencional=Olvidos, confusión con las pautas o problemas para usar el inhalador",
      "No adherencia intencional=Decisión de no seguir la indicación por dudas, miedo o desacuerdo",
      "DiMatteo (2004)=Revisión de 569 estudios con una no adherencia media del 25 %",
      "Factores del tratamiento=Pautas complejas, muchas tomas, efectos secundarios y larga duración",
      "Factores de la enfermedad=Ausencia de síntomas, cronicidad y depresión comórbida",
      "Factores socioeconómicos=Bajos ingresos, coste de los fármacos, escaso apoyo y distancia al centro"
    ],
    g: [
      "La palabra clave de la definición de la OMS es «___».|acordadas|prescritas|indicadas",
      "Según DiMatteo (2004), la no adherencia es mayor en los regímenes ___.|conductuales|farmacológicos|hospitalarios",
      "Las consultas breves son un factor de la dimensión ___.|del sistema sanitario|de la propia enfermedad|del paciente y su entorno",
      "Los olvidos se combaten con recordatorios, y las dudas, con una ___.|conversación|alarma|sanción",
      "En los tratamientos de larga duración, la adherencia ronda el ___ en los países desarrollados.|50 %|75 %|25 %"
    ],
    tf: [
      "El 50 % de adherencia de la OMS y el 25 % de no adherencia de DiMatteo se contradicen.|F|No se contradicen: DiMatteo mezcla tratamientos agudos y crónicos, y la adherencia empeora con la duración.",
      "La no adherencia es mayor en la dieta, el ejercicio o dejar de fumar que en la medicación.|V",
      "La no adherencia se explica sobre todo por factores del paciente.|F|La OMS describe cinco dimensiones: socioeconómica, del sistema sanitario, de la enfermedad, del tratamiento y del paciente.",
      "La hipertensión reúne dificultades de la enfermedad, del tratamiento y del sistema sanitario.|V"
    ],
    q: [
      "Ana deja la medicación porque teme sus efectos secundarios y no cree necesitarla. ¿Qué tipo de no adherencia muestra?|Intencional|No intencional|Socioeconómica|Decide no seguir la indicación por sus creencias. Requiere una conversación, no solo recordatorios.",
      "¿Por qué la OMS prefiere «adherencia» a «cumplimiento»?|Subraya que el paciente participa|Es más fácil de medir con test|Incluye solo la medicación|Cumplimiento sugiere obediencia a órdenes. Adherencia subraya que las recomendaciones se acuerdan.",
      "Un paciente con hipertensión no nota ningún síntoma y deja el tratamiento. ¿Qué dimensión de la OMS pesa más aquí?|La de la enfermedad|La del sistema sanitario|La socioeconómica|La ausencia de síntomas es un factor de la enfermedad, igual que la cronicidad o la depresión comórbida.",
      "¿Qué no adherencia media obtuvo la revisión de DiMatteo (2004)?|En torno al 25 %|En torno al 50 %|En torno al 10 %|Revisó 569 estudios, que mezclaban tratamientos agudos y crónicos, con grandes diferencias según el régimen."
    ],
    inc: [
      "Sobre la no adherencia|Recoger la receta garantiza la adherencia|Tomar las dosis a destiempo es no adherencia|Abandonar al sentirse mejor es no adherencia|No recoger la receta es una forma de no adherencia, pero recogerla no garantiza tomar el fármaco."
    ],
    seq: [],
    cls: [
      "Dimensión de la adherencia (OMS)|Socioeconómica: bajos ingresos; coste de los fármacos|Tratamiento: pautas complejas; efectos secundarios|Paciente: olvidos; baja autoeficacia"
    ] },
  { t: "Medir y mejorar la adherencia",
    tip: "Ningún método de medida es perfecto y conviene combinarlos: el autoinforme sobreestima la adherencia, el recuento no indica cuándo se tomó el fármaco y el MEMS registra aperturas, no tomas. El test de Morisky-Green tiene 4 ítems de sí o no, y la impresión del clínico es poco fiable. Mejoran la adherencia las intervenciones que combinan componentes adaptados a las barreras de cada paciente.",
    v: [
      "Test de Morisky-Green=Autoinforme de 4 ítems de sí o no sobre olvidos y abandonos",
      "MEMS=Tapón electrónico que registra fecha y hora de cada apertura del envase",
      "Recuento de comprimidos=Contar los que sobran en el envase",
      "Registros de dispensación=Comprobar si se recogen las recetas",
      "Niveles biológicos=Fármaco o marcadores en sangre u orina",
      "Efecto placebo=Mejoría debida a las expectativas y al contexto terapéutico",
      "Paradoja de Asher=La confianza del clínico mejora resultados aunque el tratamiento sea inútil",
      "Entrevista motivacional=Explorar la ambivalencia ante la no adherencia intencional"
    ],
    g: [
      "El autoinforme tiende a ___ la adherencia.|sobreestimar|infravalorar|duplicar",
      "El test de Morisky-Green lo validaron en castellano Val Jiménez et al. en ___.|1992|2003|2004",
      "La principal limitación del Morisky-Green es la ___ social.|deseabilidad|presión|comparación",
      "Un inconveniente del MEMS es que abrir el envase no es ___.|tragar|recoger|comprar",
      "Asociar la toma al desayuno o al cepillado de dientes sirve para ___ el régimen.|simplificar|reforzar|registrar"
    ],
    tf: [
      "La impresión del clínico sobre si su paciente es adherente es una buena medida.|F|Es poco fiable y no debe usarse como medida de la adherencia.",
      "El recuento de comprimidos indica cuándo se tomó cada dosis.|F|No indica cuándo se tomaron, y los comprimidos se pueden tirar. La fecha y la hora las da el MEMS.",
      "Las intervenciones más eficaces combinan varios componentes adaptados a cada paciente.|V",
      "La paradoja de Asher recuerda que las expectativas forman parte del tratamiento.|V"
    ],
    q: [
      "Un hombre de 68 años toma siete pastillas en cuatro momentos del día y olvida muchas tomas. ¿Por dónde conviene empezar?|Preguntar qué le cuesta más|Explicarle los riesgos de olvidar|Contar los comprimidos sobrantes|La intervención parte de sus barreras: se pasa a dos tomas, se usa un pastillero y se habla de sus miedos.",
      "¿Qué método indica la fecha y la hora de cada apertura del envase?|El MEMS|El recuento de comprimidos|El test de Morisky-Green|Es un tapón electrónico. Sus inconvenientes son el coste y que abrir el envase no es tragar el fármaco.",
      "¿Qué aspecto queda fuera del test de Morisky-Green?|Si recoge la receta en la farmacia|Si olvida alguna vez la medicación|Si la deja cuando le sienta mal|Explora los olvidos, la toma a la hora indicada y el abandono al encontrarse bien o cuando sienta mal.",
      "Una paciente decide no tomar su tratamiento porque duda de que lo necesite. ¿Qué estrategia es más adecuada?|La entrevista motivacional|Una alarma diaria en el móvil|Un pastillero con los días marcados|Ante la no adherencia intencional conviene explorar la ambivalencia, no solo recordar las tomas."
    ],
    inc: [
      "Sobre la medida de la adherencia|El autoinforme la infravalora por los olvidos|Ningún método de medida es perfecto|Los niveles biológicos son caros e invasivos|El autoinforme la sobreestima, sobre todo por la deseabilidad social. Es una trampa típica del PIR."
    ],
    seq: [],
    cls: [
      "Tipo de barrera|Olvidos: pastillero; alarmas en el móvil; asociar la toma a rutinas|Dudas o miedos: conversación sin juzgar; decisión compartida; entrevista motivacional"
    ] },
  { t: "Preparación psicológica para la cirugía",
    tip: "Janis (1958) propuso una U invertida: el miedo preoperatorio moderado impulsaba el «trabajo de preocupación» y se asociaba a la mejor recuperación, aunque muchos estudios posteriores hallan una relación lineal. La preparación combina información procedimental y sensorial, habilidades, intervención cognitiva, instrucciones conductuales y modelado. Powell et al. (2016) hallaron menos dolor y mejor recuperación, con evidencia de baja calidad.",
    v: [
      "Trabajo de preocupación=Preparación mental impulsada por un miedo moderado antes de operarse",
      "U invertida=Relación de Janis: mejor recuperación con miedo preoperatorio moderado",
      "Información procedimental=Qué se va a hacer y en qué orden",
      "Información sensorial=Qué va a sentir el paciente durante y después",
      "Instrucciones conductuales=Qué hacer para recuperarse, como toser sujetando la herida",
      "Modelado=Ver a alguien parecido pasar por el procedimiento",
      "Melamed y Siegel (1975)=Estudio con niños que veían una película de otro niño operado",
      "Powell et al. (2016)=Revisión Cochrane de 105 estudios sobre preparación para la cirugía"
    ],
    g: [
      "Según Janis, los pacientes con miedo ___ se sentían sorprendidos y molestos en el posoperatorio.|bajo|alto|moderado",
      "Powell et al. (2016) hallaron una estancia hospitalaria más corta en torno a ___.|medio día|tres días|una semana",
      "En procedimientos que se repiten, como las curas, puede usarse la ___ sistemática.|desensibilización|exposición|relajación",
      "Con niños pequeños, demasiada información ___ puede aumentar la ansiedad.|técnica|sensorial|lúdica",
      "La calidad de la evidencia de Powell et al. (2016) es ___.|baja|alta|moderada"
    ],
    tf: [
      "Janis predijo la mejor recuperación en los pacientes con miedo preoperatorio bajo.|F|La predijo con miedo moderado, que impulsaba el trabajo de preocupación. Los de miedo bajo negaban el problema.",
      "Muchos estudios posteriores encuentran una relación lineal entre ansiedad previa y recuperación.|V",
      "La ansiedad preoperatoria elevada se asocia a más dolor, más analgesia y una recuperación más lenta.|V",
      "Todos los adultos se benefician de recibir la máxima información sobre cada detalle de la operación.|F|Conviene adaptarla a la preferencia de cada persona: unos se tranquilizan con detalles y otros prefieren lo justo."
    ],
    q: [
      "Una enfermera dice a un paciente: «Al despertar notará la garganta seca por el tubo». ¿Qué tipo de información le da?|Sensorial|Procedimental|Conductual|Describe lo que sentirá, no los pasos del procedimiento ni lo que debe hacer para recuperarse.",
      "En el estudio de Melamed y Siegel (1975), ¿qué componente se usó con los niños?|El modelado con una película|La relajación muscular|La información sensorial escrita|Veían una película de otro niño que pasaba por el hospital y la operación, y mostraban menos ansiedad.",
      "¿Por qué es especialmente útil la información sensorial?|Las sensaciones se interpretan como normales|Reduce la duración real de la intervención|Sustituye a la información sobre los pasos|Saber qué se va a sentir evita interpretar las sensaciones como señales de alarma.",
      "¿Qué resultados halló la revisión Cochrane de Powell et al. (2016)?|Menos dolor y mejor recuperación conductual|Menos mortalidad y menos complicaciones|Ningún efecto sobre el afecto negativo|También menos afecto negativo y una estancia algo más corta, aunque con evidencia de baja calidad."
    ],
    inc: [
      "Sobre la preparación para la cirugía|Janis demostró de forma concluyente la U invertida|Comparte la lógica de la inoculación de estrés|Las intervenciones son baratas y seguras|El apoyo empírico a la U invertida es discutido: muchos estudios hallan una relación lineal."
    ],
    seq: [],
    cls: [
      "Tipo de información|Procedimental: qué se va a hacer; en qué orden; poner una vía antes de quirófano|Sensorial: qué se va a sentir; garganta seca al despertar"
    ] }
] }
);

// SAIMAP Psicología · Salud · Unidades 13–16
window.COURSE.units.push(
{ n: 13, t: "Convivir con una enfermedad crónica", cap: 4, pir: "media", mods: [
  { t: "Corazón e hipertensión",
    tip: "La hipertensión arterial es uno de los principales factores de riesgo cardiovascular modificables, y la mayoría de los casos son de hipertensión primaria o esencial. Como no da síntomas hasta fases avanzadas, muchas personas no saben que la padecen o abandonan el tratamiento. Entre los factores psicosociales destacan la hostilidad (asociación pequeña), la depresión tras un evento coronario, el estrés laboral y el aislamiento, y el estrés actúa por reactividad y por vías indirectas. Relajación y biofeedback tienen efectos modestos y son complemento, nunca sustituto, del tratamiento médico.",
    v: [
      "Hipertensión primaria=Forma esencial, sin causa única identificable, fruto de genes y ambiente",
      "Asesino silencioso=Apodo de la HTA porque no da síntomas hasta fases avanzadas",
      "Hipertensión de bata blanca=Tensión alta solo ante el profesional, por una reacción de alerta",
      "MAPA=Monitorización ambulatoria de la presión arterial durante 24 horas",
      "Reactividad cardiovascular=Subidas de tensión y frecuencia cardiaca ante el estrés, intensas o lentas en ceder",
      "Automedida en casa=Medición de la tensión por el propio paciente, útil ante la bata blanca",
      "Rehabilitación cardiaca=Programa tras un infarto con ejercicio supervisado, educación y atención psicológica",
      "Cambios de estilo de vida=Menos sal, ejercicio, control del peso, menos alcohol y no fumar"
    ],
    g: [
      "La hipertensión es uno de los principales factores de riesgo cardiovascular ___.|modificables|hereditarios|irreversibles",
      "Tras un infarto, la rehabilitación cardiaca combina ejercicio supervisado, educación y un componente ___.|psicológico|quirúrgico|farmacológico",
      "Para descartar el efecto de bata blanca se recomienda, entre otras medidas, la ___ durante 24 horas.|MAPA|HbA1c|espirometría",
      "La hipótesis de la reactividad cardiovascular conecta con el concepto de carga ___.|alostática|emocional|laboral",
      "El aislamiento y la soledad se asocian a mayor ___ (Holt-Lunstad et al., 2015).|mortalidad|reactividad|hipertensión"
    ],
    tf: [
      "La relajación y el biofeedback reducen algo la tensión y pueden sustituir a los fármacos en los casos leves.|F|Sus efectos son modestos y funcionan como complemento, nunca como sustituto, del tratamiento médico.",
      "La depresión es un factor de mal pronóstico tras un evento coronario.|V",
      "La mayoría de los casos de hipertensión tienen una causa única identificable.|F|La mayoría son de hipertensión primaria o esencial, sin causa única, fruto de la interacción entre genes y ambiente.",
      "Muchos hipertensos abandonan la medicación porque no notan ninguna mejoría al tomarla.|V"
    ],
    q: [
      "Un hombre sale del hospital tras un infarto convencido de que cualquier esfuerzo puede matarle, y deja de subir escaleras. ¿Qué intervención es la más indicada?|Rehabilitación cardiaca supervisada|Biofeedback de la tensión arterial en casa|Reposo hasta que desaparezca el miedo|La rehabilitación le ayuda a comprobar, de forma gradual y supervisada, que su corazón tolera el esfuerzo.",
      "Una paciente tiene la tensión alta cada vez que la mide su médica y normal en las automedidas en casa. ¿Qué lo explica mejor?|Hipertensión de bata blanca|Reactividad cardiovascular|Hipertensión primaria grave|Es una reacción de alerta ante el profesional. Por eso se recomiendan mediciones repetidas, automedida y MAPA.",
      "¿Qué factor psicosocial se considera de mal pronóstico tras un evento coronario?|La depresión|La supresión emocional|La urgencia temporal|La depresión empeora el autocuidado y el pronóstico coronario. La supresión emocional es el supuesto tipo C.",
      "¿Por qué la HTA es un caso típico de representación errónea de la enfermedad?|No da síntomas hasta fases avanzadas|Se cura con pocas semanas de tratamiento|Se debe a una causa única identificable|Sin síntomas, la persona no se siente enferma ni nota mejoría al tratarse, lo que favorece el abandono."
    ],
    inc: [
      "Sobre los factores psicosociales cardiovasculares|La hostilidad se asocia con fuerza a la cardiopatía|El estrés laboral se asocia a alta demanda y bajo control|El estrés influye también a través del tabaco y la dieta|La asociación de la hostilidad es pequeña: HR 1,19 en sanos y 1,24 en coronarios (Chida y Steptoe, 2009)."
    ],
    seq: [],
    cls: [
      "Vía de influencia del estrés|Reactividad cardiovascular: subidas intensas de tensión; recuperación lenta; desgaste acumulado|Vías indirectas: más tabaco; peor dieta; peor adherencia"
    ] },
  { t: "Cuando falta el aire: asma, rinitis alérgica y EPOC",
    tip: "Asma, rinitis alérgica y EPOC son las enfermedades respiratorias crónicas más frecuentes, y la EPOC se debe sobre todo al tabaco. Su núcleo psicológico es el círculo ansiedad-disnea, al que se suma una vuelta conductual de evitación del esfuerzo y pérdida de forma física. En el asma importan tanto la sobrepercepción como la infrapercepción de los síntomas. La adherencia choca con la mala técnica de inhalación y con el abandono de la medicación preventiva.",
    v: [
      "Asma=Inflamación crónica con estrechamiento variable y reversible de las vías respiratorias",
      "EPOC=Obstrucción del flujo aéreo persistente y progresiva, causada sobre todo por el tabaco",
      "Rinitis alérgica=Inflamación de la mucosa nasal por alérgenos como el polen o los ácaros",
      "Disnea=Sensación de falta de aire",
      "Sibilancias=Ruidos respiratorios conocidos popularmente como «pitos»",
      "Infrapercepción=Notar poco el estrechamiento de las vías respiratorias y retrasar el tratamiento",
      "Plan de acción=Instrucciones escritas sobre qué hacer según los síntomas o el flujo espiratorio",
      "Fármaco de rescate=Medicación que alivia al instante y tiende a usarse en exceso"
    ],
    g: [
      "La sensación de ahogo genera miedo, y el miedo produce una respiración rápida y ___ que aumenta la disnea.|superficial|profunda|lenta",
      "En el asma, la ___ lleva a usar medicación de rescate ante sensaciones que no corresponden a una crisis.|sobrepercepción|infrapercepción|habituación",
      "En la EPOC, la medida que más influye en la evolución es ___.|dejar de fumar|respirar despacio|evitar el esfuerzo",
      "Para contrastar la sensación de ahogo con un dato objetivo se usa la ___.|espirometría|MAPA|HbA1c",
      "Los fármacos de mantenimiento se abandonan porque no ___ en el momento.|alivian|irritan|cansan"
    ],
    tf: [
      "El fármaco de rescate del asma suele infrautilizarse porque no alivia en el momento.|F|Es al revés: el de rescate alivia al instante y se usa en exceso. El que se abandona es el de mantenimiento.",
      "En la EPOC, a veces es difícil distinguir una crisis respiratoria de un ataque de pánico.|V",
      "Evitar el esfuerzo protege a la persona con EPOC, porque reduce la disnea a medio plazo.|F|La inactividad hace perder forma física, de modo que cada vez tolera menos esfuerzo y nota disnea antes.",
      "Asma y rinitis alérgica aparecen juntas con más frecuencia de la que cabría esperar por azar.|V"
    ],
    q: [
      "Un paciente con EPOC deja de salir a caminar para no ahogarse y cada mes nota la falta de aire con menos esfuerzo. ¿Qué describe mejor su situación?|La vuelta conductual del círculo|Un efecto de la técnica inhalatoria|La infrapercepción de los síntomas|La evitación lleva a la inactividad y a la pérdida de forma física, el mismo esquema que el miedo-evitación del dolor.",
      "Un paciente asmático usa el inhalador sin espirar antes y pulsando antes de inspirar. ¿Qué problema ilustra?|Una mala técnica de inhalación|Un abandono del fármaco preventivo|Un uso excesivo del rescate|Un inhalador mal usado deja la mayor parte del fármaco en la boca. La técnica se enseña y se comprueba en cada visita.",
      "¿Qué aportación psicológica actúa de forma más directa sobre el círculo ansiedad-disnea?|Respiración lenta y controlada|Más medicación de rescate|Reposo y menos actividad física|Enseñar una respiración lenta y controlada contrarresta la respiración rápida y superficial que intensifica el ahogo.",
      "¿Qué incluye un plan de acción por escrito en el asma?|Qué hacer según los síntomas o el flujo|Qué alimentos evitar cada día|Cuándo suspender el tratamiento de base|Indica qué hacer según los síntomas o el flujo espiratorio, cuándo aumentar el tratamiento y cuándo ir a urgencias."
    ],
    inc: [
      "Sobre las enfermedades respiratorias crónicas|La EPOC es reversible y de curso variable|El asma puede desencadenarse por emociones intensas|La EPOC produce disnea creciente, tos y expectoración|La obstrucción de la EPOC es persistente y progresiva. El estrechamiento variable y reversible es propio del asma."
    ],
    seq: [
      "Círculo ansiedad-disnea|Disnea>Miedo>Respiración rápida y superficial>Más disnea"
    ],
    cls: [
      "Enfermedad respiratoria|Asma: estrechamiento variable y reversible; sibilancias; crisis por alérgenos o emociones|Rinitis alérgica: mucosa nasal; estornudos y picor; polen o ácaros|EPOC: obstrucción persistente y progresiva; causa principal el tabaco; disnea creciente"
    ] },
  { t: "Diabetes",
    tip: "La diabetes mellitus es una glucemia elevada de forma crónica por falta de insulina (tipo 1, autoinmune) o por resistencia a su acción (tipo 2, la gran mayoría). En España, el estudio di@bet.es halló diabetes en el 13,8 % de los adultos, y un 6,0 % no lo sabía. Es una enfermedad de autocontrol con esfuerzo inmediato y beneficio lejano. Hay que distinguir el distrés por diabetes, que se evalúa con el PAID, de la depresión comórbida.",
    v: [
      "Glucemia=Concentración de glucosa en sangre",
      "Diabetes tipo 1=Forma autoinmune que destruye las células productoras de insulina",
      "Diabetes tipo 2=Forma por resistencia a la insulina, la gran mayoría de los casos",
      "HbA1c=Hemoglobina glicosilada, que refleja la glucemia media de los últimos meses",
      "Distrés por diabetes=Carga emocional específica de vivir con la enfermedad y gestionarla",
      "PAID=Cuestionario del distrés específico de vivir con diabetes",
      "Miedo a las hipoglucemias=Temor a las bajadas que lleva a mantener la glucemia alta a propósito",
      "Di@bet.es=Estudio español de Soriguer et al. (2012) sobre la prevalencia de diabetes"
    ],
    g: [
      "El estudio di@bet.es estimó que un ___ de la población tenía diabetes sin saberlo.|6,0 %|13,8 %|25 %",
      "A diferencia de la tipo 2, la diabetes tipo 1 se trata con ___ desde el diagnóstico.|insulina|fármacos orales|dieta y ejercicio",
      "La depresión comórbida y el mal control glucémico mantienen una relación ___.|bidireccional|unidireccional|inexistente",
      "En niños con diabetes tipo 1, una fuente habitual de conflicto es el reparto de ___ entre padres e hijos.|responsabilidades|alimentos|horarios",
      "Que casi la mitad de los casos estuviera sin diagnosticar ilustra la utilidad de la prevención ___.|secundaria|primaria|terciaria"
    ],
    tf: [
      "El distrés por diabetes equivale a un trastorno depresivo leve.|F|Es una carga emocional específica de la enfermedad, frecuente, que no equivale a depresión. Confundirlos es una trampa típica.",
      "Las complicaciones tardías dificultan la motivación porque el esfuerzo es inmediato y el beneficio, lejano e invisible.|V",
      "La diabetes tipo 1 es la forma mayoritaria y se asocia sobre todo a obesidad y sedentarismo.|F|La tipo 1 es minoritaria y autoinmune. Obesidad y sedentarismo son factores de riesgo de la tipo 2.",
      "La depresión es más frecuente en personas con diabetes que en la población general.|V"
    ],
    q: [
      "Una joven con diabetes tipo 1 mantiene a propósito la glucemia algo alta antes de salir porque teme marearse en la calle. ¿Qué explica su conducta?|Miedo a la hipoglucemia|Distrés por diabetes|Depresión comórbida|Sobre todo en quienes usan insulina, el miedo a las bajadas puede llevar a mantener la glucemia deliberadamente alta.",
      "Un paciente se siente desbordado por las tareas, culpable por sus valores altos y «siempre a dieta», sin cumplir criterios de depresión. ¿Qué instrumento es el más específico?|El PAID|La HADS|El SF-36|El PAID evalúa el distrés por diabetes. La HADS mide ansiedad y depresión, y el SF-36, calidad de vida.",
      "¿Qué refleja la HbA1c?|La glucemia media de los últimos meses|La glucemia en el momento de la medida|La resistencia actual a la insulina|La hemoglobina glicosilada valora el control a largo plazo y complementa las mediciones diarias con glucómetro.",
      "Un paciente pregunta qué hacer con la insulina si va a una boda, y el psicólogo trabaja con él esa situación. ¿Qué técnica entrena?|Solución de problemas|Entrevista motivacional|Reestructuración cognitiva|El entrenamiento en solución de problemas prepara para situaciones concretas que alteran la pauta habitual."
    ],
    inc: [
      "Sobre la diabetes en España (di@bet.es)|La prevalencia fue del 6,0 % de los adultos|Un 6,0 % tenía diabetes sin saberlo|Casi la mitad de los casos no estaba diagnosticada|La prevalencia fue del 13,8 % de los adultos. El 6,0 % corresponde a la diabetes no diagnosticada."
    ],
    seq: [],
    cls: [
      "Tipo de diabetes|Tipo 1: autoinmune; insulina desde el diagnóstico; inicio típico en la infancia y juventud|Tipo 2: resistencia a la insulina; gran mayoría de los casos; obesidad y sedentarismo"
    ] },
  { t: "Evaluar e intervenir en la cronicidad",
    tip: "Hipertensión, asma, EPOC y diabetes comparten problemas, por lo que la evaluación y la intervención tienen un núcleo común dentro de un equipo multidisciplinar. Se evalúa con entrevista, autorregistros, cuestionarios como la HADS, que excluye los síntomas somáticos, y datos de monitorización médica. La intervención es multicomponente: la psicoeducación es necesaria pero insuficiente, porque la información rara vez cambia la conducta (Webb y Sheeran, 2006). Los programas de autogestión de Lorig se basan en aumentar la autoeficacia.",
    v: [
      "HADS=Escala de ansiedad y depresión para pacientes médicos, sin ítems somáticos",
      "PSS=Escala de estrés percibido",
      "SF-36=Cuestionario de calidad de vida relacionada con la salud",
      "IPQ-R=Cuestionario sobre la representación de la enfermedad",
      "Morisky-Green=Test de adherencia a la medicación",
      "Autorregistros=Anotación de tomas, comidas, síntomas y desencadenantes, que ya es intervención",
      "Programa de autogestión=Entrenamiento de Lorig en habilidades comunes para manejar la cronicidad",
      "Psicoeducación=Información sobre la enfermedad y su tratamiento, necesaria pero insuficiente"
    ],
    g: [
      "La versión española de la HADS (Herrero et al., 2003) mostró una fiabilidad alfa de ___.|0,90|0,79|0,82",
      "Los programas de Lorig se basan sobre todo en aumentar la ___ y a menudo los imparten pacientes formados.|autoeficacia|adherencia|información",
      "La entrevista motivacional de Miller y Rollnick se usa ante la ___ hacia los cambios.|ambivalencia|resistencia|indiferencia",
      "La HADS fue desarrollada por Zigmond y Snaith en ___.|1983|2003|1996",
      "Incluso cuando las intervenciones cambian la ___, el cambio en la conducta es bastante menor.|intención|oportunidad|capacidad"
    ],
    tf: [
      "La HADS es útil en pacientes médicos porque incluye síntomas físicos como el cansancio y la pérdida de apetito.|F|Los excluye, porque en un paciente médico pueden deberse a la propia enfermedad y no a la depresión.",
      "Los autorregistros sirven para evaluar y, a la vez, ya son una forma de intervención.|V",
      "Los programas de autogestión de Lorig enseñan habilidades específicas de una sola enfermedad.|F|Enseñan a pacientes con distintas enfermedades crónicas habilidades comunes: solución de problemas, planes de acción y manejo de síntomas.",
      "Se discute qué componentes de los programas de autogestión son los responsables de su efecto.|V"
    ],
    q: [
      "Una mujer con diabetes tipo 2 e hipertensión cree que la diabetes «no es grave porque no duele», cuida sola de su madre y puntúa alto en depresión en la HADS. ¿Qué enfoque es el adecuado?|Una intervención multicomponente ajustada|Psicoeducación intensiva sobre los riesgos|Derivación exclusiva a tratamiento médico|Se parte de sus creencias, se simplifica la medicación, se fijan metas pequeñas, se atiende el ánimo y se busca apoyo social.",
      "Según Michie et al. (2011), además de motivación, para cambiar la conducta hacen falta…|capacidad y oportunidad|información y miedo|intención y autoeficacia|Hacen falta habilidades, planes concretos, recordatorios y apoyo, no solo motivación o información.",
      "¿A qué fuente de evaluación pertenecen la espirometría, la MAPA y la HbA1c?|Monitorización médica|Autorregistros|Cuestionarios estandarizados|Son datos de la monitorización médica, la cuarta fuente junto a la entrevista, los autorregistros y los cuestionarios.",
      "¿Qué instrumento elegiría para evaluar la representación de la enfermedad?|IPQ-R|PSQI|Morisky-Green|El IPQ-R evalúa la representación de la enfermedad. El PSQI mide la calidad del sueño, y el Morisky-Green, la adherencia."
    ],
    inc: [
      "Sobre la intervención en la cronicidad|La psicoeducación basta si se hace bien|Los planes «si-entonces» forman parte del cambio de conducta|Las aplicaciones ayudan a registrar síntomas y recordar tomas|La psicoeducación es necesaria, pero insuficiente por sí sola. Debe combinarse con cambio de conducta, autogestión y apoyo."
    ],
    seq: [],
    cls: [
      "Bloque de la entrevista|Historia médica: diagnóstico; evolución; antecedentes familiares|Estilo de vida: alimentación; sueño; tabaco y alcohol|Factores psicológicos: estado de ánimo; representación de la enfermedad; apoyo social"
    ] }
] },
{ n: 14, t: "Dolor que persiste: fibromialgia y dolor crónico", cap: 5, pir: "alta", mods: [
  { t: "Qué es el dolor: definición IASP y dolor crónico primario",
    tip: "La IASP (2020) define el dolor como una experiencia sensorial y emocional desagradable asociada, o similar a la asociada, a un daño tisular real o potencial, de modo que puede haber dolor sin lesión identificable. Dolor y nocicepción pueden ir por separado. El dolor crónico dura más de tres meses, y la CIE-11 distingue el secundario del primario, que es un problema de salud en sí mismo. Fordyce (1976) explicó cómo las conductas de dolor se mantienen por refuerzo.",
    v: [
      "Nocicepción=Proceso neural que detecta y transmite estímulos potencialmente dañinos",
      "Dolor agudo=Molestia breve con causa identificable que cumple una función de alarma",
      "Dolor crónico=El que persiste o recurre durante más de tres meses",
      "Dolor crónico primario=Más de tres meses con malestar o discapacidad, no explicado por otra afección",
      "Dolor crónico secundario=Síntoma de otra enfermedad, como el oncológico o el neuropático",
      "Dimensión motivacional-afectiva=Lo desagradable del dolor y el impulso a escapar",
      "Conductas de dolor=Quejarse, cojear o guardar cama, que pueden mantenerse por refuerzo",
      "Melzack y Casey (1968)=Propusieron las tres dimensiones del dolor"
    ],
    g: [
      "La IASP revisó su definición clásica de dolor en ___.|2020|2010|1965",
      "La expresión «o similar a la asociada» reconoce el dolor sin ___ identificable.|daño tisular|nocicepción|componente emocional",
      "«Seguro que es algo grave» ilustra la dimensión ___ del dolor.|cognitivo-evaluativa|motivacional-afectiva|sensorial-discriminativa",
      "En el modelo de Fordyce, la medicación se pauta por ___, no por dolor.|horario|demanda|intensidad",
      "El dolor crónico primario no debe confundirse con el trastorno de síntomas ___ del DSM-5-TR.|somáticos|disociativos|conversivos"
    ],
    tf: [
      "Según la IASP, si las pruebas no muestran lesión, el dolor no puede considerarse real.|F|La definición reconoce el dolor sin daño tisular identificable, y el relato de quien lo sufre merece respeto.",
      "Un deportista puede terminar un partido con un esguince sin apenas notar dolor, porque nocicepción y dolor pueden ir por separado.|V",
      "Toda persona con dolor crónico primario cumple los criterios del trastorno de síntomas somáticos.|F|Son categorías distintas. Se puede tener dolor crónico primario sin pensamientos, emociones y conductas desproporcionados.",
      "El modelo operante de Fordyce no niega el dolor, sino que explica por qué la discapacidad puede crecer más allá de la lesión.|V"
    ],
    q: [
      "Cada vez que Luis se queja de la espalda, su pareja deja lo que hace y se encarga de la casa. Con los meses, Luis pasa cada vez más tiempo en el sofá. ¿Qué modelo lo explica mejor?|El operante de Fordyce|El de miedo-evitación|La teoría de la puerta|La atención y el alivio de tareas refuerzan las conductas de dolor. Confundirlo con el miedo-evitación es una trampa típica.",
      "Según la CIE-11, ¿qué caracteriza al dolor crónico primario?|No se explica mejor por otra afección|Es síntoma de una enfermedad de base|Es siempre de origen psicológico|Dura más de tres meses, con malestar o discapacidad importantes, y es un problema de salud en sí mismo, no algo imaginario.",
      "¿Qué intervención se deriva del modelo de Fordyce?|Retirar el refuerzo de las conductas de dolor|Exposición graduada a movimientos temidos|Estimulación eléctrica transcutánea|Se retira el refuerzo de las conductas de dolor, se refuerza la actividad y se pauta la medicación por horario.",
      "¿Qué deja de cumplir el dolor crónico, a diferencia del agudo?|Una función protectora clara|Un componente emocional|Una duración superior a un mes|El agudo avisa de una lesión. El crónico ya no protege y se convierte en un problema por sí mismo."
    ],
    inc: [
      "Sobre la definición de dolor de la IASP (2020)|La intensidad del dolor refleja el tamaño de la lesión|El dolor incluye siempre un componente emocional|El dolor puede darse sin daño tisular identificable|El dolor es una experiencia personal modulada por factores biopsicosociales, no un reflejo directo de la lesión."
    ],
    seq: [],
    cls: [
      "Dimensión del dolor (Melzack y Casey)|Sensorial-discriminativa: localización; intensidad; «Es un pinchazo en la rodilla»|Motivacional-afectiva: lo desagradable; impulso a escapar; «No lo soporto»|Cognitivo-evaluativa: significado; valoración de consecuencias; «Seguro que es algo grave»"
    ] },
  { t: "La teoría de la puerta y la neuromatriz",
    tip: "La teoría de la puerta (Melzack y Wall, 1965) sitúa en el asta dorsal de la médula un mecanismo que regula cuánta señal nociceptiva llega al cerebro. Las fibras gruesas Aβ activan la interneurona inhibitoria de la sustancia gelatinosa y cierran la puerta, las finas Aδ y C la abren, y el control descendente del encéfalo también la modula. Sus detalles se han revisado, pero no está superada. Melzack (1999) la amplió con la neuromatriz a partir del dolor del miembro fantasma.",
    v: [
      "Teoría de la especificidad=Dolor como respuesta directa de receptores, mayor cuanto mayor es la lesión",
      "Fibras Aβ=Fibras gruesas táctiles y de presión que tienden a cerrar la puerta",
      "Fibras Aδ y C=Fibras finas nociceptivas que tienden a abrir la puerta",
      "Sustancia gelatinosa=Zona del asta dorsal donde está la interneurona inhibitoria del modelo",
      "Célula T=Neurona de transmisión que envía la señal hacia el encéfalo",
      "Control descendente=Influencia del encéfalo (atención, emoción, expectativas) sobre la puerta",
      "Neurofirma=Patrón característico que genera la neuromatriz",
      "Sensibilización central=Mayor reactividad del sistema nervioso tras una estimulación dolorosa mantenida"
    ],
    g: [
      "La teoría de la puerta sitúa el mecanismo de control en el asta ___ de la médula espinal.|dorsal|ventral|lateral",
      "Las fibras finas Aδ y C ___ la interneurona inhibitoria y abren la puerta.|inhiben|activan|sustituyen",
      "La teoría de la puerta justificó la estimulación eléctrica ___, que activa fibras gruesas.|transcutánea|muscular|cerebral",
      "Melzack amplió la teoría de la puerta con la neuromatriz en ___.|1999|1965|1976",
      "La neuromatriz partió de un dolor sin señal periférica que lo explique, el dolor del ___.|miembro fantasma|esguince deportivo|parto natural"
    ],
    tf: [
      "Según la teoría de la puerta, las fibras finas Aδ y C cierran la puerta y reducen el dolor.|F|Las fibras finas la abren. Son las gruesas Aβ las que activan la interneurona inhibitoria y la cierran.",
      "La teoría de la puerta fue el primer modelo fisiológico que dio un lugar explícito a los factores psicológicos.|V",
      "La teoría de la puerta está superada desde que Melzack propuso la neuromatriz.|F|Sus detalles se han revisado, pero su principio sigue vigente, y el propio Melzack amplió el modelo con la neuromatriz.",
      "Desde la neuromatriz, el dolor puede activarse por la memoria, el estrés o las expectativas, además de por la entrada sensorial.|V"
    ],
    q: [
      "Tras golpearse el codo con la mesa, una estudiante se frota la zona y nota alivio. Según la teoría de la puerta, ¿por qué?|El roce activa fibras gruesas Aβ|El roce activa fibras finas Aδ y C|El roce bloquea el control descendente|Las fibras gruesas activan la interneurona inhibitoria de la sustancia gelatinosa y cierran en parte la puerta.",
      "¿Qué factor tiende a abrir la puerta y aumentar el dolor?|Centrarse en el dolor|Una actividad absorbente|La sensación de control|La atención al dolor, la ansiedad y pensar que es peligroso abren la puerta. La distracción y el control la cierran.",
      "¿Qué fenómeno no podía explicar la teoría de la especificidad?|Que persista dolor sin lesión|Que el dolor avise de un daño|Que un golpe fuerte duela más|Tampoco explicaba que la atención y la emoción cambien el dolor, porque lo veía como un timbre conectado a un cable.",
      "Para Melzack (1999), el dolor es sobre todo…|un producto del cerebro|un reflejo de la lesión|una conducta aprendida|La neuromatriz integra información sensorial, afectiva y cognitiva y genera la neurofirma, la experiencia de dolor."
    ],
    inc: [
      "Sobre la teoría de la puerta|El control descendente no interviene en el modelo|La célula T envía la señal hacia el encéfalo|Las fibras gruesas Aβ tienden a cerrar la puerta|El encéfalo abre o cierra la puerta mediante control descendente. Olvidarlo es una trampa típica."
    ],
    seq: [],
    cls: [
      "Efecto sobre la puerta|Abren la puerta: fibras finas Aδ y C; atención centrada en el dolor; ansiedad y miedo; inactividad y aislamiento|Cierran la puerta: fibras gruesas Aβ; distracción; calma y relajación; actividad dosificada"
    ] },
  { t: "Miedo, evitación y catastrofismo",
    tip: "El modelo de miedo-evitación (Vlaeyen y Linton, 2000) explica por qué, tras un mismo dolor, unas personas se recuperan y otras acaban discapacitadas. Si el dolor se interpreta sin amenaza, se confronta y se recupera la actividad. Si se interpreta de forma catastrófica, aparecen kinesiofobia, evitación e hipervigilancia, y luego desuso, depresión y discapacidad. El catastrofismo (PCS de Sullivan) tiene tres componentes, y la intervención clave es la exposición graduada en vivo.",
    v: [
      "Vía de confrontación=Interpretar el dolor sin amenaza y retomar la actividad poco a poco",
      "Kinesiofobia=Miedo al movimiento por creer que causará dolor o una nueva lesión",
      "Hipervigilancia=Atención constante a cualquier sensación corporal",
      "Desuso=Pérdida de forma física por la inactividad",
      "Rumiación=No poder dejar de pensar en el dolor",
      "Magnificación=Exagerar la amenaza o gravedad del dolor",
      "Desesperanza=Sentirse incapaz de hacer nada ante el dolor",
      "Actividad dosificada=Alternar actividad y descanso según un plan y no según el dolor"
    ],
    g: [
      "La Escala de Catastrofización ante el Dolor (PCS) fue desarrollada por ___.|Sullivan|Fordyce|Linton",
      "La versión española de la PCS (García Campayo et al., 2008) mostró una consistencia interna alfa de ___.|0,79|0,90|0,82",
      "«No me lo quito de la cabeza» corresponde al componente de ___ del catastrofismo.|rumiación|magnificación|desesperanza",
      "A corto plazo, no agacharse reduce la ansiedad, un alivio que ___ la evitación.|refuerza negativamente|castiga positivamente|extingue gradualmente",
      "El modelo de miedo-evitación se ha aplicado sobre todo al dolor ___.|lumbar|oncológico|neuropático"
    ],
    tf: [
      "En el modelo de Vlaeyen y Linton, lo que conduce a la vía de evitación es la gravedad de la lesión inicial.|F|Lo decisivo es la interpretación catastrófica del dolor, no la gravedad de la lesión.",
      "La evitación impide comprobar que el movimiento no causa daño, el mismo mecanismo que mantiene las fobias.|V",
      "El catastrofismo es un rasgo estable que no responde a la intervención.|F|Es modificable con reestructuración cognitiva, educación y exposición.",
      "Desuso, ánimo depresivo y discapacidad aumentan a su vez el dolor y cierran el círculo.|V"
    ],
    q: [
      "Javier, repartidor, lleva cinco meses de baja por una lumbalgia y cree que «la espalda se le va a romper». Evita agacharse y cargar peso. ¿Qué técnica es la más indicada?|Exposición graduada en vivo|Reposo hasta que ceda el dolor|Retirar la atención de su pareja|Se construye una jerarquía de movimientos temidos y se practican de forma progresiva, junto con educación sobre el dolor.",
      "«Esto es el principio de algo muy serio» ilustra el componente de…|magnificación|rumiación|desesperanza|La magnificación exagera la amenaza o gravedad. La rumiación es no dejar de pensar, y la desesperanza, sentirse incapaz.",
      "¿Qué mensaje central transmite la educación sobre el dolor en este modelo?|Que dolor no equivale a daño|Que el dolor desaparecerá pronto|Que conviene evitar el esfuerzo|Se combina con la exposición graduada y la actividad dosificada para romper el círculo del miedo y la evitación.",
      "¿En qué se diferencia la actividad dosificada de la conducta de quien evita?|Se guía por un plan, no por el dolor|Se guía por el dolor de cada momento|Evita toda actividad que cause molestias|Alterna actividad y descanso según un plan previo y no según el dolor de cada momento."
    ],
    inc: [
      "Sobre el catastrofismo ante el dolor|Se asocia con menos discapacidad y malestar|Se evalúa con la PCS de Sullivan|Es modificable con reestructuración y exposición|Se asocia de forma consistente con más dolor, más discapacidad y más malestar."
    ],
    seq: [
      "Vía de evitación del modelo de miedo-evitación|Dolor>Interpretación catastrófica>Miedo al dolor y al movimiento>Evitación e hipervigilancia>Desuso, depresión y discapacidad"
    ],
    cls: [
      "Componente del catastrofismo (PCS)|Rumiación: no dejar de pensar en el dolor; «No me lo quito de la cabeza»|Magnificación: exagerar la amenaza; «Esto es el principio de algo muy serio»|Desesperanza: sentirse incapaz; «No hay nada que yo pueda hacer»"
    ] },
  { t: "Fibromialgia y tratamientos con evidencia",
    tip: "La fibromialgia es un dolor musculoesquelético generalizado con fatiga, sueño no reparador y síntomas cognitivos, situado en el dolor crónico primario generalizado de la CIE-11. Los criterios del ACR pasaron de los puntos sensibles (1990) a un índice de dolor y una escala de gravedad de síntomas (2010 y 2016). En España su prevalencia es del 2,45 % (EPISER 2016). El ejercicio es la única recomendación fuerte de la EULAR, y la TCC tiene efectos reales pero pequeños.",
    v: [
      "Fibromialgia=Dolor generalizado persistente con fatiga, sueño no reparador y síntomas cognitivos",
      "Criterios ACR de 1990=Dolor generalizado y dolor a la presión en al menos 11 de 18 puntos",
      "Criterios ACR de 2010=Índice de dolor generalizado y escala de gravedad de síntomas",
      "EPISER 2016=Estudio que estimó en España una prevalencia de fibromialgia del 2,45 %",
      "FIQ=Cuestionario del impacto funcional de la fibromialgia",
      "Macfarlane et al. (2017)=Guías EULAR con el ejercicio como única recomendación fuerte",
      "Bernardy et al. (2018)=Revisión de 29 ECA de TCC en fibromialgia con un efecto modesto",
      "Williams et al. (2020)=Revisión Cochrane de 59 estudios de TCC en dolor crónico"
    ],
    g: [
      "En el EPISER 2000, la prevalencia de fibromialgia era del ___ en mujeres.|4,2 %|0,2 %|2,45 %",
      "En Bernardy et al. (2018), la diferencia de riesgo de la TCC fue de ___, unas 5 personas más de cada 100.|0,05|0,50|0,22",
      "En Williams et al. (2020), frente a otros tratamientos activos, las diferencias de la TCC fueron ___.|muy pequeñas|moderadas|grandes",
      "Frente a tratamiento habitual o lista de espera, el mayor efecto de la TCC se dio sobre el ___ emocional.|malestar|dolor|sueño",
      "En Williams et al. (2020), la terapia ___ sola no mostró evidencia de efecto.|conductual|cognitiva|de grupo"
    ],
    tf: [
      "La TCC es la única intervención con recomendación «fuerte a favor» en las guías EULAR de fibromialgia.|F|Es el ejercicio físico (Macfarlane et al., 2017), la única con esa recomendación en las guías EULAR.",
      "Los criterios del ACR de 2010 abandonaron los puntos sensibles y dieron peso a los síntomas no dolorosos.|V",
      "La TCC en el dolor crónico tiene efectos grandes sobre la intensidad del dolor.|F|Frente a tratamiento habitual redujo algo el dolor (−0,22) y algo más la discapacidad y el malestar. Los efectos son pequeños.",
      "Se debate si la fibromialgia es una entidad diferenciada o el extremo de un continuo de dolor generalizado.|V"
    ],
    q: [
      "Una mujer con fibromialgia pregunta qué tratamiento tiene la recomendación más firme según las guías EULAR. ¿Qué debe responderle el psicólogo?|Ejercicio aeróbico y de fuerza progresivo|Terapia de aceptación y compromiso|Terapia cognitivo-conductual individual|El ejercicio adaptado y progresivo es la única recomendación «fuerte a favor» (Macfarlane et al., 2017).",
      "¿Cuál es el objetivo realista de los tratamientos psicológicos en el dolor crónico?|Recuperar la vida que el dolor ha reducido|Eliminar por completo la intensidad del dolor|Demostrar que el dolor es de origen psíquico|Sus efectos son pequeños, sobre todo en discapacidad y malestar. No buscan «curar».",
      "¿Qué prevalencia de fibromialgia estimó el EPISER 2016 en España?|2,45 %|2,37 %|4,2 %|El 2,37 % es del EPISER 2000, y el 4,2 %, la prevalencia en mujeres de ese mismo estudio.",
      "¿Qué concepto se usa hoy para entender el procesamiento alterado del dolor en la fibromialgia?|Sensibilización central|Refuerzo de conductas de dolor|Puntos sensibles musculares|Tras una estimulación dolorosa mantenida, el sistema nervioso se vuelve más reactivo y estímulos leves duelen más."
    ],
    inc: [
      "Sobre la fibromialgia|Exige hoy 11 de 18 puntos sensibles|Se acompaña de fatiga y sueño no reparador|Su impacto funcional se mide con el FIQ|Los puntos sensibles eran del ACR de 1990. Desde 2010 se usan un índice de dolor y una escala de gravedad de síntomas."
    ],
    seq: [],
    cls: [
      "Criterios diagnósticos del ACR|Criterios de 1990: dolor generalizado; 11 de 18 puntos sensibles; dolor a la presión|Criterios de 2010 y 2016: índice de dolor generalizado; escala de gravedad de síntomas; fatiga, sueño y cognición"
    ] }
] },
{ n: 15, t: "Psicooncología: vivir con un cáncer de mama", cap: 5, pir: "media", mods: [
  { t: "Epidemiología y factores de riesgo",
    tip: "Según SEOM y REDECAN, en 2026 se diagnosticarán en España unos 301.884 cánceres, y el colorrectal es el más frecuente en el conjunto de la población. El de mama, con unos 38.318 casos, es el más frecuente en las mujeres y tiene una supervivencia neta cercana al 86 %, por lo que hay cada vez más supervivientes. Su riesgo combina factores no modificables (sexo, edad, BRCA1 y BRCA2, antecedentes) y modificables (alcohol, obesidad tras la menopausia, sedentarismo). La mamografía de cribado es prevención secundaria.",
    v: [
      "Psicooncología=Estudio y atención de los aspectos psicológicos y sociales del cáncer",
      "Cáncer=Células alteradas que se multiplican sin control y pueden invadir otros tejidos",
      "BRCA1 y BRCA2=Genes cuyas mutaciones elevan mucho el riesgo, pero explican pocos casos",
      "Supervivencia neta=Indicador que en el cáncer de mama ronda el 86 %",
      "Supervivientes=Mujeres que conviven años con secuelas, seguimiento y miedo a la recidiva",
      "Exposición hormonal=Exposición prolongada a los estrógenos a lo largo de la vida",
      "SEOM y REDECAN=Fuentes de las estimaciones de cáncer en España para 2026",
      "Clave para la acción=Estímulo, como la carta de invitación, que impulsa a acudir al cribado"
    ],
    g: [
      "En el conjunto de la población, el tumor más frecuente estimado en España para 2026 es el ___.|colorrectal|de mama|de pulmón",
      "En 2026 se estiman en España unos ___ casos de cáncer de mama.|38.318|44.132|34.908",
      "La obesidad aumenta el riesgo de cáncer de mama sobre todo tras la ___.|menopausia|pubertad|lactancia",
      "No acudir a la mamografía porque «en mi familia nadie lo ha tenido» refleja baja ___ percibida.|vulnerabilidad|gravedad|eficacia",
      "La mamografía no evita la aparición del cáncer, pero lo ___ en una fase más temprana.|detecta|previene|cura"
    ],
    tf: [
      "La mayoría de las mujeres con cáncer de mama son portadoras de mutaciones BRCA1 o BRCA2.|F|Estas mutaciones aumentan mucho el riesgo, pero explican solo una parte pequeña de los casos.",
      "El cáncer de mama puede aparecer también en varones, aunque es poco común.|V",
      "Que un factor de riesgo sea modificable implica que la paciente es responsable de su enfermedad.|F|El riesgo es probabilístico, y muchas mujeres sin ningún factor de riesgo conocido desarrollan el tumor.",
      "La alta supervivencia del cáncer de mama hace que cada vez más mujeres convivan años con secuelas y miedo a la recidiva.|V"
    ],
    q: [
      "Una mujer no acude a la mamografía por miedo al resultado y porque no puede ausentarse del trabajo. Según los modelos de cognición social, ¿qué pesa en su decisión?|Las barreras percibidas|La gravedad percibida|La clave para la acción|El miedo a la molestia o al resultado y la dificultad para ausentarse son barreras percibidas que frenan la conducta.",
      "¿Cuántos casos nuevos de cáncer se estiman en España para 2026 según SEOM y REDECAN?|Unos 301.884|Unos 38.318|Unos 44.132|Es el total. Unos 38.318 serían de mama y unos 44.132, colorrectales, el tumor más frecuente.",
      "¿Cuál de estos factores de riesgo del cáncer de mama es modificable?|El consumo de alcohol|Los antecedentes familiares|La mutación BRCA2|También lo son la obesidad tras la menopausia, el sedentarismo y algunas formas de exposición hormonal.",
      "¿Qué afirmación sobre el cáncer de mama en España es correcta?|Es el más frecuente en las mujeres|Es el más frecuente en la población|Su supervivencia neta ronda el 50 %|En el conjunto de la población lidera el colorrectal. La supervivencia neta del de mama ronda el 86 %."
    ],
    inc: [
      "Sobre el riesgo de cáncer de mama|Informar del riesgo basta para que se acuda|La edad es un factor de riesgo no modificable|El sedentarismo es un factor de riesgo modificable|Informar del riesgo, por sí solo, rara vez basta. Influyen la vulnerabilidad, las barreras y las claves para la acción."
    ],
    seq: [],
    cls: [
      "Factor de riesgo del cáncer de mama|No modificable: sexo femenino; edad; mutaciones BRCA1 y BRCA2; antecedentes familiares|Modificable: consumo de alcohol; obesidad tras la menopausia; sedentarismo"
    ] },
  { t: "Impacto psicológico y mitos sobre personalidad y cáncer",
    tip: "El impacto psicológico del cáncer cambia con cada etapa, desde la espera de las pruebas hasta la supervivencia, y el miedo a la recidiva es una de las preocupaciones más persistentes. Las náuseas anticipatorias se adquieren por condicionamiento clásico y se reducen con relajación y desensibilización (Burish y Carey). La personalidad tipo C no tiene apoyo prospectivo sólido, y ni el espíritu de lucha ni ningún estilo de afrontamiento predicen la supervivencia. Exigir optimismo, la «tiranía del pensamiento positivo», añade culpa.",
    v: [
      "Miedo a la recidiva=Temor persistente a que el cáncer vuelva, frecuente en supervivientes",
      "Chemobrain=Quejas de atención, memoria y concentración ligadas a la quimioterapia",
      "Náuseas anticipatorias=Náuseas ante el contexto del tratamiento, antes de recibirlo",
      "Imagen corporal=Visión de una misma que alteran la mastectomía, la caída del cabello o el peso",
      "Recidiva o enfermedad avanzada=Etapa con nuevo impacto y preocupación por la familia y el final",
      "Espíritu de lucha=Estilo de afrontamiento que no predijo la supervivencia (Watson et al., 1999)",
      "Tiranía del pensamiento positivo=Presión para mostrarse siempre optimista, que añade culpa al malestar",
      "Burish y Carey=Mostraron que relajación y desensibilización reducen las náuseas anticipatorias"
    ],
    g: [
      "En las náuseas anticipatorias, el olor de la sala actúa como estímulo ___.|condicionado|incondicionado|discriminativo",
      "El espíritu de lucha no predijo la supervivencia en una cohorte de ___ mujeres (Watson et al., 1999).|578|86|235",
      "Los tratamientos hormonales y quirúrgicos pueden afectar a la ___, un tema que a menudo no se pregunta.|sexualidad|memoria|movilidad",
      "Petticrew et al. (2002) no hallaron pruebas de que ningún estilo de ___ prediga la supervivencia.|afrontamiento|personalidad|apego",
      "La sensación de desprotección al espaciarse las visitas es típica del ___ del tratamiento.|final|inicio|transcurso"
    ],
    tf: [
      "Las náuseas anticipatorias se explican por condicionamiento operante: la paciente evita la sala y se refuerza.|F|Se explican por condicionamiento clásico: el contexto se asocia al fármaco que causa náuseas. Es una trampa típica.",
      "La fatiga relacionada con el cáncer no mejora del todo con el descanso.|V",
      "Mantener el optimismo puede mejorar el bienestar, pero no hay pruebas de que prolongue la vida.|V",
      "El miedo a la recidiva suele desaparecer al terminar el tratamiento.|F|Es una de las preocupaciones más persistentes en las supervivientes y se activa con las revisiones o con síntomas ambiguos."
    ],
    q: [
      "A Elena, en tratamiento por un cáncer de mama, le repiten que «lo positivo cura». Un día llora y siente que está «fallando». ¿Qué conviene hacer?|Validar sus emociones|Reforzar su optimismo|Evitar hablar del miedo|Se validan sus emociones y se separa el bienestar, que sí se puede cuidar, del pronóstico, que depende sobre todo de lo biológico.",
      "Una paciente siente náuseas al entrar en la sala de quimioterapia, antes de la sesión. ¿Qué papel cumple el fármaco en este aprendizaje?|Estímulo incondicionado|Estímulo condicionado|Refuerzo negativo|El fármaco provoca náuseas sin aprendizaje previo. El contexto, asociado repetidamente a él, se convierte en estímulo condicionado.",
      "Una superviviente nota fallos de atención y memoria desde la quimioterapia. ¿Cómo se conocen popularmente estas quejas?|Chemobrain|Fatiga oncológica|Miedo a la recidiva|Son quejas cognitivas de atención, memoria y concentración durante y después de la quimioterapia.",
      "¿Por qué se considera dañino el mito de que la actitud determina el curso del cáncer?|Culpa a quien ve avanzar su enfermedad|Reduce la adherencia a la quimioterapia|Aumenta el riesgo de recidiva tumoral|Si la actitud determinara el curso, la persona cuya enfermedad avanza sería, de algún modo, culpable."
    ],
    inc: [
      "Sobre el impacto del cáncer de mama|La sexualidad suele preguntarse siempre en consulta|La mastectomía puede afectar a la imagen corporal|El miedo a la recidiva se activa con las revisiones|La sexualidad se ve afectada por los tratamientos, pero a menudo no se pregunta en consulta."
    ],
    seq: [
      "Etapas del impacto psicológico del cáncer|Sospecha y pruebas>Diagnóstico>Tratamiento>Final del tratamiento>Supervivencia"
    ],
    cls: [] },
  { t: "Evaluar el malestar",
    tip: "La mayoría de las pacientes se adapta con sus propios recursos, por lo que se recomienda un modelo escalonado: cribar a todas y ofrecer a cada una el nivel de atención que necesita. El malestar (distress) va de reacciones normales a problemas que interfieren y es menos estigmatizante que «trastorno». El termómetro de distrés (0 a 10, corte de 5 o más en España) y la HADS son los cribados clave. Hay que evitar dos errores, patologizar y normalizarlo todo.",
    v: [
      "Modelo escalonado=Cribar a todas y dar a cada paciente el nivel de atención que necesita",
      "Malestar (distress)=Experiencia emocional desagradable, de reacciones normales a problemas que interfieren",
      "Termómetro de distrés=Cribado de 0 a 10 del malestar de la última semana con lista de problemas",
      "Martínez et al. (2013)=Validación española del termómetro con 962 pacientes oncológicos",
      "Mini-MAC=Escala de estilos de adaptación mental al cáncer (Watson et al., 1994)",
      "Patologizar=Considerar trastorno cualquier tristeza o miedo tras el diagnóstico",
      "Normalizar todo=Atribuirlo todo a la situación y dejar sin atención una depresión",
      "HADS en oncología=Evita síntomas como la fatiga o el insomnio, que pueden deberse al cáncer"
    ],
    g: [
      "En la validación española, el termómetro de distrés mostró un AUC de ___.|0,82|0,90|0,79",
      "El punto de corte del termómetro de distrés en España es de ___ o más.|5|3|8",
      "La HADS consta de ___ ítems.|14|22|36",
      "La Mini-MAC evalúa, entre otros, el espíritu de lucha, la desesperanza y la preocupación ___.|ansiosa|depresiva|somática",
      "Se prefiere el término malestar por ser menos ___ que «trastorno».|estigmatizante|preciso|técnico"
    ],
    tf: [
      "Todas las pacientes con cáncer de mama necesitan intervención psicológica especializada.|F|La mayoría se adapta con sus recursos. Por eso se criba a todas y se ofrece a cada una el nivel que necesita.",
      "En el termómetro de distrés, la paciente valora el malestar que ha tenido en la última semana.|V",
      "Normalizar toda tristeza tras el diagnóstico es la forma más segura de no patologizar.|F|Es el error contrario: deja sin atención una depresión que interfiere con el tratamiento y la calidad de vida.",
      "Conviene preguntar de forma explícita por la imagen corporal y la sexualidad en la entrevista.|V"
    ],
    q: [
      "En una unidad de mama, Marta marca un 8 en el termómetro, señala tristeza, insomnio y problemas económicos y puntúa alto en la HADS. ¿Qué procede?|Derivarla a psicología y trabajo social|Darle un folleto y revisar en un año|Tranquilizarla porque es lo esperable|Supera el corte de 5 y presenta problemas que interfieren. El mismo cribado da lugar a respuestas de distinta intensidad.",
      "Lucía marca un 3 en el termómetro y señala «preocupación por los hijos». ¿Qué respuesta es la adecuada según el modelo escalonado?|Información y orientación práctica|Derivación a psicología clínica|Evaluación completa con la Mini-MAC|Está por debajo del corte. Basta con información, por ejemplo sobre cómo hablar con sus hijos.",
      "¿Por qué se criba el malestar de todas las pacientes en el modelo escalonado?|Para dar a cada una la atención que necesita|Porque todas necesitan psicoterapia|Para diagnosticar trastornos mentales|La mayoría se adapta con sus recursos. El cribado detecta a quien tiene malestar elevado y ajusta la intensidad.",
      "¿Qué instrumento evalúa los estilos de adaptación mental al cáncer?|La Mini-MAC|La HADS|El termómetro de distrés|La Mini-MAC (Watson et al., 1994) incluye el espíritu de lucha, la desesperanza y la preocupación ansiosa, entre otros."
    ],
    inc: [
      "Sobre el cribado del malestar oncológico|El corte del termómetro es 8 o más|La HADS evita los síntomas somáticos|El termómetro incluye una lista de problemas|En la validación española (Martínez et al., 2013), el punto de corte fue de 5 o más."
    ],
    seq: [],
    cls: [
      "Instrumento de evaluación|Termómetro de distrés: malestar global; escala de 0 a 10; lista de problemas|HADS: ansiedad y depresión; 14 ítems; sin síntomas somáticos|Mini-MAC: adaptación mental al cáncer; espíritu de lucha; desesperanza"
    ] },
  { t: "Intervenir y el debate sobre la supervivencia",
    tip: "La intervención busca reducir el malestar, facilitar la adaptación y mejorar la calidad de vida, y se ajusta a cada fase. Tras Spiegel et al. (1989), las réplicas no hallaron efecto en la supervivencia, y el metaanálisis de Asakawa-Haas et al. (2026) es favorable en promedio, pero con limitaciones importantes. La intervención se justifica por sí misma, y su efecto en la supervivencia es una hipótesis abierta.",
    v: [
      "Spiegel et al. (1989)=Grupo de apoyo con 86 mujeres metastásicas y mayor supervivencia aparente",
      "Goodwin et al. (2001)=ECA con unas 235 mujeres, sin efecto en supervivencia y con menos malestar",
      "Coyne, Stefanek y Palmer=Revisión crítica de 2007 sin ningún ECA bien diseñado que muestre efecto",
      "Asakawa-Haas et al. (2026)=Metaanálisis preregistrado de 32 ECA con un HR de 0,80 y limitaciones",
      "Kissane et al. (2007)=Réplica con terapia de grupo sin efecto en la supervivencia",
      "Psicoeducación=Información que reduce la incertidumbre y aumenta la sensación de control",
      "Terapia de grupo=Compartir la experiencia con otras pacientes, lo que reduce el aislamiento",
      "Posición prudente=Justificar la intervención por la calidad de vida, no por la supervivencia"
    ],
    g: [
      "En Spiegel et al. (1989), la supervivencia fue de unos 36,6 meses frente a ___.|18,9|24,1|30,2",
      "En el metaanálisis de Asakawa-Haas et al. (2026), la potencia media de los estudios rondaba el ___.|17 %|80 %|50 %",
      "El metaanálisis de Asakawa-Haas et al. (2026) incluyó ___ ECA.|32|59|29",
      "Una limitación del metaanálisis de 2026 es que su intervalo de ___ incluye el efecto nulo.|predicción|confianza|tolerancia",
      "Para las náuseas anticipatorias, la preparación para los tratamientos usa la relajación o la ___.|desensibilización|exposición en vivo|biorretroalimentación"
    ],
    tf: [
      "Está demostrado que la terapia de grupo alarga la vida de las mujeres con cáncer de mama metastásico.|F|Las réplicas fueron negativas, y el metaanálisis reciente tiene limitaciones. Es una hipótesis abierta.",
      "Una réplica del propio Spiegel (2007) tampoco encontró efecto en la supervivencia.|V",
      "En Goodwin et al. (2001), la intervención no mejoró ni la supervivencia ni el malestar.|F|No hubo efecto en la supervivencia, pero sí mejoró el malestar emocional.",
      "Spiegel figura entre los autores del metaanálisis de Asakawa-Haas et al. (2026).|V"
    ],
    q: [
      "Una paciente con cáncer de mama avanzado pregunta si vivirá más si acude al grupo de apoyo. ¿Qué respuesta se ajusta mejor a la evidencia?|Le ayudará a sentirse mejor, lo demás está abierto|Sí, los grupos duplican la supervivencia media|No, la intervención psicológica no tiene efectos|Prometer más vida sería injusto y podría cargarla de culpa. La intervención se justifica por el malestar y la calidad de vida.",
      "¿Qué concluyó la revisión crítica de Coyne, Stefanek y Palmer (2007)?|Ningún ECA bien diseñado muestra efecto|La terapia de grupo duplica la supervivencia|El efecto depende de la duración del grupo|Ningún ECA bien diseñado con la supervivencia como objetivo primario mostró efecto.",
      "¿Qué HR obtuvo el metaanálisis de Asakawa-Haas et al. (2026)?|0,80|1,19|0,50|Un HR de 0,80 (IC 95 % 0,71-0,90), favorable en promedio, pero con un intervalo de predicción que incluye el nulo.",
      "¿Por qué se considera que la intervención psicológica en el cáncer se justifica por sí misma?|Reduce el malestar y mejora la calidad de vida|Prolonga la supervivencia de forma demostrada|Previene la aparición de recidivas|Su valor no depende de alargar la vida, que sigue siendo una hipótesis abierta."
    ],
    inc: [
      "Sobre la intervención psicológica en el cáncer de mama|Debe ser igual en todas las fases de la enfermedad|La terapia de grupo reduce el aislamiento|La psicoeducación aumenta la sensación de control|Se adapta a la fase: no es lo mismo preparar una cirugía que acompañar el miedo a la recidiva."
    ],
    seq: [
      "Estudios sobre psicoterapia y supervivencia en orden cronológico|Spiegel et al. (1989)>Goodwin et al. (2001)>Kissane et al. y Spiegel et al. (2007)>Asakawa-Haas et al. (2026)"
    ],
    cls: [] }
] },
{ n: 16, t: "Final de la vida, duelo y cuidadores", cap: 5, pir: "media", mods: [
  { t: "Cuidados paliativos y enfermedad terminal",
    tip: "La OMS (2002) define los cuidados paliativos como un enfoque que mejora la calidad de vida de pacientes y familias mediante la prevención y el alivio del sufrimiento. Atienden a la unidad paciente-familia de forma integral, no se limitan a los últimos días y no buscan acelerar ni retrasar la muerte. La enfermedad terminal es avanzada e incurable, sin respuesta razonable al tratamiento, con síntomas intensos, gran impacto emocional y un pronóstico de unos seis meses. Para Bayés et al. (1996), sufre quien percibe una amenaza a su integridad y carece de recursos para afrontarla.",
    v: [
      "Cuidados paliativos=Enfoque que mejora la calidad de vida aliviando el sufrimiento (OMS, 2002)",
      "Unidad paciente-familia=Objeto de atención de los cuidados paliativos",
      "Enfermedad terminal=Avanzada e incurable, sin respuesta al tratamiento y con pronóstico limitado",
      "Sufrimiento=Amenaza a la propia integridad unida a la percepción de carecer de recursos",
      "Bayés et al. (1996)=Definieron el sufrimiento a partir de Chapman y Gavrin (1993)",
      "Paciente no oncológico=Insuficiencia cardiaca, EPOC grave o demencia, con trayectoria menos previsible",
      "Sufrimiento existencial=Pérdida de sentido, preguntas sobre la propia vida y asuntos pendientes",
      "Atención integral=Abordaje físico, psicológico, social y espiritual"
    ],
    g: [
      "En la enfermedad terminal, el pronóstico de vida se estima habitualmente en torno a ___.|seis meses|un mes|dos años",
      "La definición de sufrimiento de Bayés et al. recuerda al modelo de ___ y Folkman.|Lazarus|Selye|Cannon",
      "Los cuidados paliativos no buscan ___ ni retrasar la muerte.|acelerar|evitar|aceptar",
      "En los pacientes no oncológicos, el retraso en orientar la atención al enfoque ___ es un problema reconocido.|paliativo|curativo|preventivo",
      "Preocuparse por la familia o por problemas económicos es una fuente de sufrimiento ___.|social|física|espiritual"
    ],
    tf: [
      "Los cuidados paliativos se reservan para los últimos días de vida.|F|Pueden empezar pronto, junto con los tratamientos dirigidos a la enfermedad.",
      "El sufrimiento puede reducirse aumentando los recursos de la persona o cambiando cómo valora lo que le ocurre.|V",
      "Una vez controlado el dolor físico, el sufrimiento del paciente terminal queda resuelto.|F|El sufrimiento no equivale al dolor: tiene raíces psicológicas, sociales y existenciales que también deben atenderse.",
      "No todos los pacientes terminales tienen cáncer.|V"
    ],
    q: [
      "Antonio, de 78 años, tiene una insuficiencia cardiaca avanzada con el dolor controlado, pero le preocupa que su mujer se quede sola y siente que ya no sirve. ¿Qué indica su caso?|Que el sufrimiento va más allá del dolor|Que debe aumentarse la analgesia|Que no cumple criterios de terminalidad|Su malestar tiene raíces psicológicas, sociales y existenciales que deben atenderse junto al control de síntomas.",
      "¿Cuál es el objeto de atención de los cuidados paliativos según la OMS?|La unidad paciente-familia|El paciente oncológico|El síntoma físico principal|La atención se dirige a pacientes y familias, de forma integral: física, psicológica, social y espiritual.",
      "Según Bayés et al. (1996), ¿qué dos elementos definen el sufrimiento?|Amenaza percibida y falta de recursos|Dolor intenso y pronóstico limitado|Ansiedad y síntomas cambiantes|Sufre quien vive su integridad como amenazada y percibe que carece de recursos para hacerle frente.",
      "¿Qué rasgo diferencia la trayectoria de muchos pacientes no oncológicos?|Es menos previsible y fluctuante|Es un declive rápido y previsible|Carece de síntomas intensos|Alterna empeoramientos y recuperaciones parciales, lo que dificulta decidir cuándo orientar la atención al enfoque paliativo."
    ],
    inc: [
      "Sobre la enfermedad terminal|Mantiene una respuesta razonable al tratamiento|Es avanzada, progresiva e incurable|Tiene un gran impacto emocional en el equipo|Uno de sus criterios es precisamente la falta de respuesta razonable al tratamiento específico."
    ],
    seq: [],
    cls: [
      "Fuente de sufrimiento|Física: dolor; disnea; náuseas; insomnio|Psicológica: miedo; tristeza; pérdida de control|Espiritual o existencial: pérdida de sentido; preguntas sobre la propia vida; asuntos pendientes"
    ] },
  { t: "Equipo, familia, cuidadores y profesionales",
    tip: "La atención paliativa la presta un equipo multidisciplinar que debe ser coherente en la información. La persona cuidadora principal, a menudo una mujer, puede sufrir sobrecarga, que se mide con la escala de Zarit (22 ítems). En la familia son frecuentes la conspiración del silencio y la claudicación familiar. Los profesionales se exponen al burnout de Maslach y a la fatiga por compasión, y cuidar al equipo forma parte de la calidad asistencial.",
    v: [
      "Sobrecarga del cuidador=Vivencia de que las demandas del cuidado superan los propios recursos",
      "Escala de Zarit=Instrumento de 22 ítems para medir la sobrecarga de quien cuida",
      "Conspiración del silencio=Pacto de no hablar con el paciente de su diagnóstico o pronóstico",
      "Claudicación familiar=Agotamiento que impide a la familia seguir cuidando al paciente",
      "Despersonalización=Trato distante o cínico hacia los pacientes",
      "Burnout=Síndrome de Maslach con agotamiento, despersonalización y baja realización",
      "Fatiga por compasión=Desgaste por la exposición continuada al sufrimiento de personas con quienes se empatiza",
      "Coherencia informativa=Acuerdo del equipo sobre quién informa, qué se ha dicho y cómo"
    ],
    g: [
      "En la validación española de la escala de Zarit, 56 puntos o más indican sobrecarga ___.|intensa|leve|moderada",
      "Según Martín et al. (1996), puntuar ___ o menos en la escala de Zarit indica ausencia de sobrecarga.|46|55|22",
      "La ___ se manifiesta, por ejemplo, en peticiones de ingreso hospitalario o en abandono de los cuidados.|claudicación familiar|conspiración del silencio|fatiga por compasión",
      "El burnout de Maslach incluye agotamiento emocional, despersonalización y baja ___ personal.|realización|autoestima|implicación",
      "La conspiración del silencio suele aumentar el ___ del enfermo.|aislamiento|bienestar|optimismo"
    ],
    tf: [
      "Ante la conspiración del silencio, lo indicado es informar al paciente aunque la familia se oponga.|F|Se trata de entender los miedos de la familia, explorar lo que el paciente sabe y quiere saber y facilitar la comunicación.",
      "La persona cuidadora principal es con frecuencia una mujer, pareja o hija del paciente.|V",
      "La claudicación familiar consiste en ocultar al paciente la gravedad de su enfermedad.|F|Eso es la conspiración del silencio. La claudicación es el agotamiento que impide a la familia seguir cuidando.",
      "El psicólogo del equipo paliativo cuida también al propio equipo.|V"
    ],
    q: [
      "La hija de un paciente pide al equipo que nadie le diga a su padre que la enfermedad ha avanzado, «para no hundirlo». El padre pregunta a la enfermera qué le pasa. ¿Qué se recomienda?|Explorar los miedos y deseos de ambos|Informarle de todo aunque la hija se oponga|Mantener el pacto para proteger al paciente|Ni imponer la información ni mantener el pacto: se entienden los miedos de la familia y se facilita la comunicación.",
      "Una enfermera de paliativos empieza a tratar a los pacientes de forma fría y distante. ¿Qué dimensión del burnout muestra?|Despersonalización|Agotamiento emocional|Baja realización personal|La despersonalización es el trato distante o cínico hacia los pacientes, una de las tres dimensiones de Maslach.",
      "Una cuidadora obtiene 51 puntos en la escala de Zarit. ¿Cómo se interpreta?|Sobrecarga leve|Sobrecarga intensa|Sin sobrecarga|Entre 47 y 55 puntos es sobrecarga leve. Con 56 o más sería intensa (Martín et al., 1996).",
      "¿Qué es la fatiga por compasión?|Desgaste por la exposición al sufrimiento ajeno|Agotamiento familiar que impide seguir cuidando|Trato cínico hacia los pacientes atendidos|Es el desgaste por la exposición continuada al sufrimiento de personas con las que se empatiza."
    ],
    inc: [
      "Sobre el equipo multidisciplinar|Cada profesional informa por su cuenta|Exige objetivos compartidos y roles claros|Incluye trabajo social y asistencia espiritual|El equipo debe acordar quién informa, qué se ha dicho y cómo, para no dar mensajes contradictorios."
    ],
    seq: [],
    cls: [
      "Fenómeno|Conspiración del silencio: pacto de no informar al paciente; aislamiento del enfermo|Claudicación familiar: agotamiento de la familia; peticiones de ingreso|Fatiga por compasión: desgaste del profesional; exposición continuada al sufrimiento"
    ] },
  { t: "Acompañar al paciente terminal y la eutanasia en España",
    tip: "El protocolo SPIKES (Baile, Buckman et al., 2000) guía la comunicación de malas noticias en seis pasos. Con el paciente terminal se usan el counselling, la terapia de la dignidad (Chochinov), la psicoterapia centrada en el sentido (Breitbart), la atención espiritual y la planificación anticipada de decisiones. La Ley Orgánica 3/2021 regula la eutanasia con requisitos y garantías, como dos solicitudes separadas al menos 15 días y la verificación de una Comisión de Garantía y Evaluación. Desde la psicología no se trata de posicionarse, sino de acompañar.",
    v: [
      "Mala noticia=Información que cambia de forma drástica y negativa la visión del futuro",
      "SPIKES=Protocolo de seis pasos para comunicar malas noticias (Baile et al., 2000)",
      "Counselling=Relación de ayuda basada en escucha activa, empatía y preguntas abiertas",
      "Terapia de la dignidad=Entrevista guiada sobre lo importante de la vida, con un texto para quien se elija",
      "Psicoterapia centrada en el sentido=Enfoque de Breitbart para mantener o recuperar el sentido ante la muerte",
      "Instrucciones previas=Documento con las preferencias de cuidados para cuando no puedan expresarse",
      "Ley Orgánica 3/2021=Norma que regula la eutanasia en España",
      "Objeción de conciencia=Derecho de los profesionales reconocido por la ley de eutanasia"
    ],
    g: [
      "En SPIKES, el paso ___ consiste en averiguar cuánta información quiere recibir el paciente.|Invitation|Perception|Knowledge",
      "La ley exige dos solicitudes por escrito separadas al menos ___ días naturales.|15|12|30",
      "En 2024 finalizaron en España ___ procesos de eutanasia.|929|905|426",
      "La terapia de la dignidad no redujo el malestar, pero los pacientes la consideraron más ___.|útil|breve|barata",
      "En 2024, el plazo medio de tramitación de la eutanasia fue de 82,65 días, con una mediana de ___.|62|45|90"
    ],
    tf: [
      "En SPIKES, la información se da al principio de la entrevista, antes de explorar lo que sabe el paciente.|F|Antes se prepara el entorno, se explora qué sabe (Perception) y cuánto quiere saber (Invitation).",
      "La terapia de la dignidad redujo el malestar más que las condiciones de comparación (Chochinov et al., 2011).|F|No lo redujo más, aunque los pacientes la consideraron más útil y percibieron mejor calidad de vida y dignidad.",
      "En 2024, cerca de un tercio de los procesos de eutanasia terminaron con el fallecimiento durante la tramitación.|V",
      "La psicoterapia centrada en el sentido, en formato grupal, ha mostrado mejorar el bienestar espiritual.|V"
    ],
    q: [
      "Carmen, con un cáncer avanzado, quiere morir en casa, y su hijo insiste en «intentarlo todo». ¿Qué herramienta permite recoger sus deseos?|La planificación anticipada|La terapia de la dignidad|El protocolo SPIKES|Recoge sus valores y preferencias sobre los cuidados, que pueden constar en el documento de instrucciones previas.",
      "¿Cuál fue el desenlace más frecuente de los procesos de eutanasia finalizados en 2024?|La prestación realizada|El fallecimiento en trámite|La denegación|Fueron 426 de 929 (45,9 %), frente a 308 fallecimientos (33,2 %), 141 denegaciones y 54 revocaciones.",
      "¿Qué requisito exige la Ley Orgánica 3/2021 para solicitar la eutanasia?|Ser mayor de edad y capaz al pedirla|Tener un pronóstico inferior a seis meses|Contar con el acuerdo de la familia|Pide además una enfermedad grave e incurable o un padecimiento grave, crónico e imposibilitante, no un pronóstico concreto.",
      "En SPIKES, ¿qué se hace en el paso «E»?|Atender y validar las emociones|Explorar lo que sabe el paciente|Explicar el diagnóstico sin tecnicismos|E es Emotions. Explorar lo que sabe es Perception, y dar la información sin tecnicismos es Knowledge."
    ],
    inc: [
      "Sobre la eutanasia en España|La verificación previa corresponde al médico consultor|Incluye la objeción de conciencia de los profesionales|Exige un consentimiento informado|La verificación previa la hace la Comisión de Garantía y Evaluación. El médico consultor emite su valoración."
    ],
    seq: [
      "Protocolo SPIKES|Preparar el entorno>Explorar qué sabe el paciente>Averiguar cuánto quiere saber>Dar la información>Atender las emociones>Resumir y acordar un plan"
    ],
    cls: [] },
  { t: "El duelo: modelos y duelo prolongado",
    tip: "El duelo es una respuesta normal, no una enfermedad, y la trayectoria más frecuente es la resiliencia (Bonanno). Kübler-Ross (1969) describió cinco fases en personas moribundas, no en dolientes, y no se han confirmado como secuencia fija: en el Yale Bereavement Study la aceptación fue la reacción más presente desde el primer mes. El modelo de proceso dual (Stroebe y Schut, 1999) considera sana la oscilación entre pérdida y restauración. El duelo prolongado exige 12 meses en el DSM-5-TR (6 en menores) y 6 en la CIE-11.",
    v: [
      "Duelo=Reacciones emocionales, cognitivas, físicas y conductuales tras perder a un ser querido",
      "Anhelo=Afecto negativo dominante en el Yale Bereavement Study",
      "Tareas del duelo=Propuesta de Worden que entiende la pérdida como un proceso activo",
      "Orientación a la pérdida=Llorar, recordar, mirar fotos y pensar en el fallecido",
      "Orientación a la restauración=Atender cambios prácticos, asumir nuevos roles y tomarse descansos",
      "Oscilación=Alternancia adaptativa entre las dos orientaciones del proceso dual",
      "Resiliencia=Malestar transitorio con funcionamiento relativamente estable",
      "Prigerson et al. (2021)=Validaron los criterios del trastorno de duelo prolongado"
    ],
    g: [
      "El Yale Bereavement Study (Maciejewski et al., 2007) incluyó a ___ personas en duelo.|233|578|441",
      "En el Yale Bereavement Study, el pico de anhelo aparecía hacia el ___ mes.|cuarto|primer|sexto",
      "La primera fase descrita por Kübler-Ross es la ___.|negación|ira|negociación",
      "Según el DSM-5-TR, en menores el duelo prolongado exige al menos ___ meses desde la pérdida.|6|12|3",
      "Según Bonanno, la trayectoria más frecuente tras una pérdida es la ___.|resiliencia|depresión|cronicidad"
    ],
    tf: [
      "La CIE-11 exige al menos 12 meses desde la pérdida para diagnosticar el duelo prolongado.|F|Exige 6 meses. Los 12 meses son del DSM-5-TR en adultos. Invertir los plazos es una trampa típica.",
      "Kübler-Ross elaboró su modelo a partir de entrevistas con personas que se estaban muriendo.|V",
      "Según el modelo de proceso dual, tomarse descansos del dolor para atender tareas nuevas es una forma de negación.|F|Es una oscilación hacia la restauración, que el modelo considera adaptativa. El problema surge si una orientación se bloquea.",
      "En el Yale Bereavement Study, las reacciones de duelo se solaparon mucho.|V"
    ],
    q: [
      "Un viudo llora una tarde con las fotos de su mujer y al día siguiente aprende a cocinar y queda con sus amigos. Según Stroebe y Schut, ¿qué muestra?|Una oscilación adaptativa|Una negación del duelo|Un duelo prolongado|Alternar entre la orientación a la pérdida y a la restauración es lo que el modelo de proceso dual considera sano.",
      "Una mujer presenta anhelo intenso y malestar persistente nueve meses después de perder a su marido. ¿Qué afirmación sobre el plazo es correcta?|Basta para la CIE-11, no para el DSM-5-TR|Basta para el DSM-5-TR, no para la CIE-11|No basta para ninguno de los dos|La CIE-11 exige 6 meses y el DSM-5-TR, 12 en adultos. Nueve meses solo alcanzan el plazo de la CIE-11.",
      "¿Qué reacción fue la más presente desde el primer mes en el Yale Bereavement Study?|La aceptación|La negación|La incredulidad|La aceptación predominó desde el principio, y el anhelo fue el afecto negativo dominante (Maciejewski et al., 2007).",
      "¿Cuál de estas es una de las tareas del duelo de Worden?|Adaptarse a un mundo sin el fallecido|Pasar por la negación antes que la ira|Evitar los recuerdos del fallecido|Aceptar la pérdida, elaborar el dolor, adaptarse a un mundo sin el fallecido y encontrarle un lugar emocional."
    ],
    inc: [
      "Sobre las fases de Kübler-Ross|Todo doliente pasa por ellas en el mismo orden|La primera fase descrita es la negación|Se aplicaron al duelo después de describirse|No se han confirmado como secuencia fija ni universal, y se describieron en moribundos, no en dolientes."
    ],
    seq: [],
    cls: [
      "Orientación en el proceso dual|Pérdida: llorar; mirar fotos; pensar en el fallecido|Restauración: asumir nuevos roles; aprender a cocinar; tomarse descansos del duelo"
    ] }
] }
);

SP.register(window.COURSE);
})({});
