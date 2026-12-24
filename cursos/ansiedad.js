(function(window){
// SAIMAP Psicología · Ansiedad, Estrés y Salud
// Contenido alineado con el temario SAIMAP «Ansiedad, Estrés y Salud» (v1.0, diciembre de 2026).
// Solo educativo: no es consejo médico, no sirve para diagnosticar ni capacita para hacer terapia.
window.COURSE = {
  id: "ansiedad",
  title: "Ansiedad, Estrés y Salud",
  short: "Ansiedad y estrés",
  area: "Psicopatología, clínica y salud",
  rutas: { grado: { curso: 4 }, pir: { bloque: "Clínica, salud e intervención" } },
  temario: "Ansiedad-Estres-y-Salud_SAIMAP.pdf",
  capitulos: [
    { n: 1, t: "Vivir en tensión", from: 1, to: 4 },
    { n: 2, t: "La alarma que protege y la que limita", from: 5, to: 9 },
    { n: 3, t: "Sentir: qué son las emociones y qué hacen en la salud", from: 10, to: 12 },
    { n: 4, t: "Cómo pensamos y cómo somos", from: 13, to: 14 },
    { n: 5, t: "Lo que ayuda", from: 15, to: 16 }
  ],
  units: []
};

// SAIMAP Psicología · Ansiedad y estrés · Unidades 1–4
window.COURSE.units.push(
{ n: 1, t: "Qué es estar estresado", cap: 1, pir: "alta", mods: [
  { t: "De la alarma al desgaste",
    tip: "Cannon describió la respuesta de lucha o huida y desarrolló la idea de homeostasis. Selye propuso el síndrome general de adaptación, con alarma, resistencia y agotamiento, y llamó estresor a la causa y estrés a la respuesta. Su idea de una respuesta inespecífica es la que peor ha envejecido: importan la novedad, la incertidumbre, el control y el juicio de los demás.",
    v: [
      "Lucha o huida=Preparación rápida del cuerpo para actuar ante una amenaza, descrita por Cannon",
      "Homeostasis=Mantenimiento de un medio interno estable",
      "Síndrome general de adaptación=Patrón en tres fases que Selye propuso a partir de ratas expuestas a agentes dañinos",
      "Estresor=Causa que provoca la reacción del organismo, como el frío o una herida",
      "Choque=Primer momento de la alarma, en el que las defensas caen",
      "Contrachoque=Segundo momento de la alarma, en el que el cuerpo se moviliza",
      "Fase de resistencia=El organismo sostiene el esfuerzo y parece haberse adaptado",
      "Fase de agotamiento=La capacidad de aguantar se pierde tras una demanda demasiado prolongada"
    ],
    g: [
      "Para Selye, el estrés es la ___ del organismo ante una demanda.|respuesta|causa|valoración",
      "En las ratas de Selye, las glándulas suprarrenales aparecían ___.|aumentadas|encogidas|ulceradas",
      "La idea de Selye que peor ha envejecido es que la respuesta de estrés sea ___.|inespecífica|fisiológica|prolongada",
      "John Mason mostró que la reacción dependía sobre todo de la ___ y la incertidumbre de la situación.|novedad|intensidad|duración",
      "La mayoría de las úlceras humanas se deben a una ___ o a los antiinflamatorios.|bacteria|hormona|preocupación"
    ],
    tf: [
      "En la fase de resistencia, la persona puede cumplir y parecer adaptada, aunque lo haga a un coste.|V",
      "En la fase de alarma, el contrachoque precede al choque.|F|Primero llega el choque, en el que las defensas caen, y después el contrachoque, en el que el cuerpo se moviliza.",
      "En la obra de Selye, el término «estrés» designa el agente externo que daña al organismo.|F|Ese agente es el estresor. Para Selye, el estrés es la respuesta del organismo.",
      "La industria del tabaco financió a Selye y usó sus ideas para negar en los tribunales los daños de fumar.|V"
    ],
    q: [
      "Maite lleva meses doblando turnos. Cumple con todo y desde fuera parece haberse acostumbrado, pero le cuesta cada vez más. ¿Qué fase del síndrome general de adaptación ilustra?|Resistencia|Contrachoque|Agotamiento|Mantiene el esfuerzo y parece adaptada, aunque a un coste. En el agotamiento ya habría perdido la capacidad de resistir.",
      "¿Qué cambio en el timo observó Selye en las ratas expuestas a agentes dañinos?|Se encogía|Aumentaba de tamaño|Presentaba úlceras|El timo se encogía, las glándulas suprarrenales aumentaban y aparecían úlceras en el aparato digestivo.",
      "¿Qué hallazgo contradice que la respuesta de estrés sea igual ante cualquier demanda?|El cortisol sube más si no hay control|El cuerpo se moviliza ante una amenaza|La resistencia se pierde con el tiempo|Dickerson y Kemeny (2004) hallaron que el cortisol sube sobre todo ante lo incontrolable y el juicio ajeno.",
      "¿Qué conclusión es razonable ante la financiación que Selye recibió del tabaco?|Conviene mirar quién paga un estudio|La fisiología del estrés queda refutada|Sus datos con ratas fueron inventados|El conflicto de interés no invalida la fisiología del estrés, pero recuerda que importa quién paga la investigación."
    ],
    inc: [
      "Sobre la respuesta de lucha o huida|Requiere una decisión consciente para ponerse en marcha|Acelera la respiración y aumenta la glucosa disponible|Lleva más sangre a los músculos y prepara para actuar|El cuerpo se prepara para moverse antes de que la persona pueda pensarlo. No hace falta decidirlo."
    ],
    seq: [
      "Síndrome general de adaptación|Choque>Contrachoque>Resistencia>Agotamiento"
    ],
    cls: [
      "Autor y aportación|Cannon: lucha o huida; homeostasis|Selye: síndrome general de adaptación; distinción entre estresor y estrés; respuesta inespecífica"
    ] },
  { t: "Tres maneras de entender el estrés",
    tip: "El estrés se ha entendido como estímulo (Holmes y Rahe), como respuesta (Selye) y como transacción entre la persona y la situación (Lazarus y Folkman). El enfoque transaccional es hoy el punto de partida más habitual, pero puede acabar culpando a quien vive en malas condiciones. Hobfoll lo compensa al subrayar la pérdida de recursos o el riesgo de perderlos.",
    v: [
      "Estrés como estímulo=Enfoque que lo sitúa fuera, en los sucesos que ocurren",
      "Estrés como respuesta=Enfoque que lo sitúa dentro, en la reacción del organismo",
      "Estrés como transacción=Enfoque que lo sitúa en la relación entre lo que se exige y los recursos",
      "Holmes y Rahe=Puntuaron 43 sucesos vitales según el cambio que exigían",
      "Lazarus y Folkman=Autores del modelo transaccional, publicado en 1984",
      "Hobfoll=Autor de la teoría de la conservación de recursos",
      "Conservación de recursos=Estresa perder lo que se valora o el riesgo de perderlo",
      "Recursos=Lo que se valora y se procura proteger, como dinero, vivienda, tiempo o relaciones"
    ],
    g: [
      "El enfoque que hoy suele servir de punto de partida en psicología es el ___.|transaccional|fisiológico|situacional",
      "Quien define el estrés por la lista de cosas que le han ocurrido a alguien lo trata como ___.|estímulo|respuesta|transacción",
      "Para Hobfoll, también estresa el riesgo de ___ los recursos que se valoran.|perder|compartir|comparar",
      "La teoría de Hobfoll desplaza la mirada de la interpretación a las ___ de vida.|condiciones|creencias|etapas",
      "En el modelo transaccional, tras obtener unos resultados la persona vuelve a ___ la situación.|valorar|evitar|provocar"
    ],
    tf: [
      "Según Lazarus y Folkman, hay estrés cuando se valora que las demandas ponen a prueba o superan los recursos.|V",
      "Que tres personas vivan de forma distinta la misma oposición apoya la idea del estrés como estímulo.|F|Si el estrés fuera solo el estímulo, las tres deberían vivirla igual. La diferencia apoya el enfoque transaccional.",
      "Para Hobfoll, solo la pérdida ya consumada de recursos produce estrés.|F|También lo produce el riesgo de perderlos.",
      "La transacción y la conservación de recursos se complementan en la práctica.|V"
    ],
    q: [
      "Jacinto va a perder su vivienda y un técnico le dice que «el problema es cómo se lo toma». ¿Qué límite de un enfoque ilustra esta frase?|Del transaccional, culpar al afectado|Del fisiológico, ignorar las hormonas|Del estímulo, sumar sucesos distintos|Si todo depende de la valoración, se puede acabar culpando a quien vive en malas condiciones. Su pérdida es real.",
      "Un estudio define el estrés como los cambios corporales que siguen a cualquier demanda. ¿En qué enfoque se sitúa?|Como respuesta|Como estímulo|Como transacción|Situar el estrés en la reacción del organismo es la posición de Selye.",
      "¿Qué pregunta se deriva mejor de la teoría de Hobfoll?|Qué te falta para poder con ello|Qué significa esto para ti|Cuántos cambios has vivido este año|La conservación de recursos mira lo que se tiene o se pierde. El significado es propio del enfoque transaccional.",
      "¿Con qué criterio puntuaron Holmes y Rahe los sucesos vitales?|El cambio que exigían|El malestar que causaban|El control que permitían|La puntuación reflejaba el cambio o reajuste que pedía cada suceso, fuera agradable o desagradable."
    ],
    inc: [
      "Sobre los enfoques del estrés|Hobfoll sostiene que basta con cambiar de perspectiva|El enfoque transaccional atiende a demandas y recursos|El enfoque de estímulo sitúa el estrés en el suceso|Hobfoll subraya las condiciones reales. Si falta dinero o sueño, ningún cambio de perspectiva lo sustituye."
    ],
    seq: [
      "Proceso transaccional|Surge una demanda>La persona la valora>Intenta hacerle frente>Obtiene unos resultados>Vuelve a valorar"
    ],
    cls: [
      "Dónde está el estrés|Estímulo: Holmes y Rahe; puntos por cada suceso vital|Respuesta: Selye; reacción del organismo|Transacción: Lazarus y Folkman; relación entre demandas y recursos"
    ] },
  { t: "Lo que cuenta es cómo se valora",
    tip: "La valoración primaria juzga si la situación afecta y en qué: daño o pérdida, amenaza o desafío. La secundaria juzga qué se puede hacer y con qué recursos. Los nombres no indican orden ni importancia, porque ambas se influyen. La reevaluación revisa el significado con información nueva. Pesan rasgos de la situación, como la novedad, y de la persona, como sus compromisos y creencias.",
    v: [
      "Valoración primaria=Juicio sobre si la situación me afecta y en qué",
      "Valoración secundaria=Juicio sobre qué puedo hacer y con qué cuento",
      "Reevaluación=Cambio de significado de la situación a partir de información nueva",
      "Daño o pérdida=Variante estresante en la que el perjuicio ya ha ocurrido",
      "Amenaza=Variante estresante en la que el perjuicio todavía puede ocurrir",
      "Desafío=Variante estresante en la que hay algo que ganar, aunque cueste",
      "Compromisos=Lo que le importa a la persona e influye en qué le afecta",
      "Inminencia=Rasgo de la situación que alude a lo cerca que está en el tiempo"
    ],
    g: [
      "Repasar el tiempo y los apoyos disponibles es propio de la valoración ___.|secundaria|primaria|favorable",
      "Pensar «ya he perdido la beca» expresa una valoración de ___.|daño|amenaza|desafío",
      "Un mensaje que solo dice «llámame» estresa sobre todo por su ___.|ambigüedad|inminencia|duración",
      "Entre las ___ de la persona pesan sobre todo las que se refieren al control que cree tener.|creencias|metas|costumbres",
      "En la valoración primaria, una situación puede resultar irrelevante, ___ o estresante.|favorable|controlable|predecible"
    ],
    tf: [
      "Saber que se dispone de ayuda puede hacer que un problema ni siquiera se perciba como amenaza.|V",
      "La valoración secundaria se llama así porque siempre ocurre después y tiene menos peso.|F|El nombre no indica orden ni importancia: es la que evalúa los recursos y las opciones.",
      "La valoración es siempre un proceso deliberado y consciente.|F|Puede ser rápida y poco consciente, como al apartarse de un coche.",
      "Una valoración puede ser inexacta, por exagerar las demandas u olvidar las propias habilidades.|V"
    ],
    q: [
      "Candela piensa: «Tengo una semana y mi primo sabe de contabilidad». ¿Qué está haciendo?|Una valoración secundaria|Una valoración primaria de desafío|Una valoración primaria de amenaza|Repasa el tiempo y los apoyos con que cuenta, no lo que está en juego.",
      "Leandro oye que habrá despidos y piensa: «Puede que me toque». ¿Qué valoración primaria hace?|De amenaza|De daño o pérdida|De desafío|El perjuicio aún no ha ocurrido. Si ya lo hubieran despedido, sería daño o pérdida.",
      "Nuria temía una entrevista. Al saber que la hará una antigua compañera, la ve como una oportunidad. ¿Qué ha ocurrido?|Una reevaluación|Una habituación|Una pérdida de recursos|Un dato nuevo ha cambiado el significado de la misma situación.",
      "Una crítica a su forma de bailar apenas afecta a quien no se siente bailarín. ¿Qué factor lo explica?|Los compromisos de la persona|Las creencias sobre el control|La incertidumbre de la situación|Los compromisos son lo que a cada uno le importa. Lo que no importa apenas se vive como amenaza."
    ],
    inc: [
      "Sobre la valoración según Lazarus y Folkman|La amenaza se refiere a un perjuicio ya ocurrido|El desafío implica que hay algo que ganar|Primaria y secundaria se influyen mutuamente|El perjuicio ya ocurrido es daño o pérdida. La amenaza se refiere a lo que puede ocurrir."
    ],
    seq: [],
    cls: [
      "Tipo de valoración|Primaria: daño o pérdida; amenaza; desafío|Secundaria: opciones disponibles; apoyos con que se cuenta; habilidades propias"
    ] },
  { t: "¿Existe un estrés bueno?",
    tip: "Eustrés y distrés no son dos sustancias con una frontera fija. Hoy se habla más de desafío y amenaza, y cuentan la duración, los recursos y la recuperación. La curva de Yerkes y Dodson procede de ratones y es una buena metáfora, pero una mala ley. Que creer dañino el estrés se asocie a más mortalidad no demuestra que esa creencia sea la causa.",
    v: [
      "Eustrés=Término popularizado por Selye para el que acompaña a un reto que se asume bien",
      "Distrés=Término popularizado por Selye para el que desborda a la persona",
      "Yerkes y Dodson (1908)=Estudio con ratones, descargas y aprendizaje de una discriminación",
      "U invertida=Dibujo que representa un supuesto punto justo de tensión para rendir",
      "Mentalidad ante el estrés=Lo que alguien piensa de él, si puede ayudar o si perjudica",
      "HR=Riesgo relativo a lo largo del tiempo, en el que 1 indica que no hay diferencia",
      "Estudio observacional=Diseño que muestra asociaciones, pero no demuestra por sí solo la causa",
      "Keller et al. (2012)=Hallaron más riesgo de morir en quienes tenían mucho estrés y lo creían dañino"
    ],
    g: [
      "La curva de Yerkes y Dodson es una buena metáfora y una mala ___.|ley|imagen|analogía",
      "Hoy, en lugar de eustrés y distrés, se usan más los términos desafío y ___.|amenaza|pérdida|agotamiento",
      "En el estudio de Crum y colaboradores, ver el estrés como útil se asoció a un cortisol más ___.|moderado|elevado|irregular",
      "El estudio de Keller y colaboradores es ___, por lo que no demuestra una causa.|observacional|experimental|aleatorizado",
      "Los animales que estudiaron Yerkes y Dodson fueron ___.|ratones|perros|palomas"
    ],
    tf: [
      "Una misma tarea puede estimular en un momento y agotar en otro.|V",
      "Yerkes y Dodson demostraron que las personas rinden mejor con un nivel medio de estrés.|F|Trabajaron con ratones, descargas y una discriminación. No midieron estrés ni rendimiento humano.",
      "Está demostrado que creer que el estrés es malo aumenta la mortalidad.|F|El estudio de Keller y colaboradores es observacional: muestra una asociación, no una causa.",
      "La mentalidad ante el estrés no justifica pedir a una plantilla sobrecargada que vea su situación con mejores ojos.|V"
    ],
    q: [
      "Un directivo cita la ley de Yerkes-Dodson para defender que presionar a la plantilla mejora el rendimiento. ¿Qué objeción es correcta?|El estudio se hizo con ratones|El estudio halló una línea recta|El estudio solo incluyó a directivos|El experimento de 1908 no midió estrés ni rendimiento humano. La ley general se construyó después.",
      "Una HR de 1,43 en mortalidad significa que…|el riesgo es un 43 % mayor que en el otro grupo|el 43 % de las personas del grupo murió|la creencia causa el 43 % de las muertes|La HR compara el riesgo de dos grupos. No es el porcentaje de personas que fallece ni prueba una causa.",
      "Elvira tiene una enfermedad crónica y cree que el estrés la perjudica. ¿Por qué complica casos así la lectura de Keller y colaboradores?|La mala salud puede explicar ambas cosas|La creencia cambia mucho con la edad|La enfermedad impide medir el estrés|La mala salud previa podría explicar a la vez la creencia y el riesgo de morir.",
      "¿Qué dato orienta mejor sobre el coste de una situación estresante?|Si queda tiempo para descansar|Si se le llama eustrés o distrés|Si coincide con el punto óptimo|Orientan el final previsible, el margen de decisión, los recursos y el descanso, no la etiqueta."
    ],
    inc: [
      "Sobre el eustrés y el distrés|Los separa una frontera fija, igual para todos|Son dos términos que popularizó Selye|Recogen una experiencia común, pero simplifican|No hay una frontera fija entre ambos: dependen de los recursos percibidos, la duración y la recuperación."
    ],
    seq: [],
    cls: [
      "Yerkes y Dodson, a examen|Lo que hizo el estudio: ratones; descargas eléctricas; aprendizaje de una discriminación|Lo que se cuenta: ley general; estrés humano; punto óptimo para rendir"
    ] }
] },
{ n: 2, t: "Lo que nos pasa y lo que hacemos", cap: 1, pir: "alta", mods: [
  { t: "Grandes golpes y pequeñas molestias",
    tip: "Las fuentes de estrés se ordenan según su alcance en cataclismos, sucesos vitales y contrariedades diarias. La escala de Holmes y Rahe suma cambios vitales, pero mezcla lo bueno y lo malo y reúne vivencias muy distintas bajo una misma etiqueta. En las gemelas de Kendler, los sucesos conservan un efecto propio sobre la depresión, aunque alrededor de un tercio de la asociación no era causal.",
    v: [
      "Cataclismos=Hechos que golpean a muchas personas a la vez, como una guerra o una inundación",
      "Sucesos vitales=Cambios importantes que exigen adaptarse, como un divorcio o un despido",
      "Contrariedades diarias=Molestias pequeñas y frecuentes, como un atasco o una gestión sin resolver",
      "Unidades de cambio vital=Puntos que recibe cada suceso en la escala de Holmes y Rahe",
      "Variabilidad intracategoría=Vivencias muy distintas bajo la misma etiqueta de suceso",
      "OR=Razón de ventajas que compara las posibilidades de que algo ocurra en dos grupos",
      "Kanner et al. (1981)=Propusieron tomar en serio las molestias cotidianas por su frecuencia",
      "Kendler et al. (1999)=Estudiaron sucesos estresantes e inicio de la depresión en gemelas"
    ],
    g: [
      "En la escala de Holmes y Rahe, el suceso que sirvió de referencia fue el ___.|matrimonio|divorcio|despido",
      "Pesan más los sucesos negativos, incontrolables y ___.|ambiguos|frecuentes|recientes",
      "Que «dormir peor» figure en un listado es un problema porque puede ser un ___ del malestar.|síntoma|origen|remedio",
      "Frente a los listados, una ___ distingue mejor lo que cada suceso supuso para la persona.|entrevista|puntuación|estadística",
      "En las gemelas de Kendler, la asociación entre sucesos y depresión era ___ al comparar monocigóticas.|menor|mayor|nula"
    ],
    tf: [
      "La escala de Holmes y Rahe suma tanto cambios agradables como desagradables.|V",
      "Superar los 300 puntos en la escala de Holmes y Rahe permite predecir que una persona enfermará.|F|Su relación con la enfermedad es modesta. Describe una tendencia entre grupos, no el futuro de una persona.",
      "En el estudio de Kendler, toda la asociación entre sucesos y depresión se debía a factores compartidos.|F|Alrededor de un tercio no era causal, pero la asociación no desaparecía, lo que apoya un efecto propio.",
      "Quienes reaccionaban con más malestar a los problemas cotidianos presentaban más trastornos afectivos diez años después.|V"
    ],
    q: [
      "Saúl y Lidia se han divorciado. Él, de mutuo acuerdo. Ella, tras años de pleitos. Ambos suman los mismos puntos. ¿Qué límite de la escala ilustran?|La variabilidad intracategoría|El sesgo de memoria al responder|La mezcla de síntomas y sucesos|Dohrenwend (2006) señaló que una misma categoría puede reunir vivencias muy distintas.",
      "Una inundación que afecta a toda una comarca es, en la clasificación de Lazarus y Cohen,…|un cataclismo|un suceso vital|una contrariedad|Los cataclismos golpean a muchas personas a la vez. Los sucesos vitales afectan a una persona o a su entorno.",
      "¿Por qué comparar gemelas monocigóticas ayuda a saber si un suceso causa depresión?|Controla genes y, en general, crianza|Asegura que vivan los mismos sucesos|Elimina los errores de la memoria|Si la asociación baja al compararlas, una parte se debía a esos factores compartidos.",
      "¿Qué razón dieron Kanner y colaboradores para estudiar las contrariedades diarias?|Son mucho más frecuentes|Son más graves que un duelo|Son más fáciles de recordar|Parecen poca cosa al lado de un duelo, pero se repiten mucho más."
    ],
    inc: [
      "Sobre la escala de Holmes y Rahe|Distingue bien cómo vivió cada persona el suceso|Permitió estudiar el estrés de forma sistemática|Depende de la memoria de quien responde|Una misma categoría reúne vivencias muy distintas. Para distinguirlas es mejor una entrevista."
    ],
    seq: [
      "Fuentes de estrés, de mayor a menor alcance|Cataclismos>Sucesos vitales>Contrariedades diarias"
    ],
    cls: [
      "Fuente de estrés|Cataclismo: guerra; inundación|Suceso vital: divorcio; despido|Contrariedad diaria: atasco; discusión por los platos"
    ] },
  { t: "Paro, crisis y pandemia",
    tip: "Perder el empleo daña la salud mental, y no solo ocurre que lo pierdan quienes ya estaban peor. El efecto es mayor con menos protección social. El estudio de Gili sobre la crisis en España comparó dos muestras distintas de pacientes de atención primaria, así que no es longitudinal ni representa a toda la población. Las cifras de la pandemia son una estimación modelada.",
    v: [
      "Paul y Moser (2009)=Revisión que comparó la salud mental de personas con y sin empleo",
      "Gili et al. (2013)=Compararon a pacientes de atención primaria antes y durante la crisis en España",
      "Santomauro et al. (2021)=Estimaron el aumento mundial de los trastornos de ansiedad en 2020",
      "Estimación modelada=Combina las encuestas disponibles con un modelo estadístico",
      "Estudio longitudinal=Sigue a las mismas personas a lo largo del tiempo",
      "Tamaño del efecto d=Expresa la distancia entre dos grupos, y en torno a 0,5 se considera media",
      "024=Línea que atiende la conducta suicida en España, todos los días y a cualquier hora",
      "112=Teléfono al que se llama en España ante un peligro inmediato"
    ],
    g: [
      "La diferencia en salud mental entre personas con y sin empleo fue de tamaño ___.|medio|grande|nulo",
      "El efecto del paro era mayor en los países con menos ___ social.|protección|movilidad|conflictividad",
      "En las consultas españolas, el trastorno que más aumentó durante la crisis fue la ___.|depresión|ansiedad|somatización",
      "Las posibilidades de tener depresión eran casi el triple entre quienes sufrían un ___.|desahucio|traslado|divorcio",
      "En 2020, el aumento de los trastornos de ansiedad fue mayor en mujeres y en ___.|jóvenes|mayores|jubilados"
    ],
    tf: [
      "Los estudios de seguimiento apoyan que perder el trabajo daña la salud mental.|V",
      "Gili y colaboradores siguieron a los mismos pacientes desde antes de la crisis hasta los años siguientes.|F|Compararon dos muestras distintas en dos momentos. No es un estudio longitudinal.",
      "Los programas dirigidos a personas desempleadas lograban eliminar casi por completo el malestar.|F|La reducción del malestar era modesta.",
      "La cifra mundial de ansiedad en la pandemia es una estimación, porque muchos países carecían de datos.|V"
    ],
    q: [
      "Nicolás no duerme desde que le anunciaron el embargo de su casa. ¿Qué plan responde mejor a su situación?|Aliviar el insomnio y sumar ayuda social|Tratar solo el insomnio con relajación|Esperar a que se resuelva el embargo|Tratar solo el insomnio convertiría un problema social en un defecto personal. Hacen falta también recursos sociales y jurídicos.",
      "Un titular dice que los datos de Gili muestran «cuántos españoles tienen depresión». ¿Qué error comete?|Generaliza desde pacientes de consulta|Confunde una OR con una correlación|Toma un modelo por una encuesta real|Eran pacientes de atención primaria, y sus porcentajes no pueden trasladarse a toda la población.",
      "¿Qué hipótesis alternativa ayudan a descartar los estudios de seguimiento sobre el paro?|Que solo lo pierdan quienes ya estaban peor|Que las políticas amortigüen el efecto|Que el malestar mejore con programas|Seguir a las personas en el tiempo apoya que la pérdida del empleo daña la salud mental, y no solo lo contrario.",
      "¿Qué sugiere que el efecto del paro varíe según el país?|Que las políticas pueden amortiguarlo|Que depende del carácter nacional|Que solo existe en países pobres|El paro duele en todas partes, pero menos donde hay más protección social y menos desigualdad."
    ],
    inc: [
      "Sobre la crisis económica y la salud mental en España|Los datos proceden de una encuesta a toda la población|La dificultad con la hipoteca se asociaba a depresión|También aumentó la dependencia del alcohol|Los datos proceden de pacientes de atención primaria, no de una muestra de toda la población."
    ],
    seq: [],
    cls: [
      "Estudio y contenido|Paul y Moser: desempleo; países con menos protección social|Gili et al.: atención primaria en España; dos muestras distintas|Santomauro et al.: pandemia; estimación modelada mundial"
    ] },
  { t: "Maneras de hacer frente",
    tip: "El afrontamiento son los esfuerzos cognitivos y conductuales cambiantes para manejar demandas valoradas como excesivas. Es un proceso y se define por el esfuerzo, no por el éxito. Puede centrarse en el problema, en la emoción o en el significado, y Steptoe añadió el modo, conductual o cognitivo. Para clasificar una conducta hay que preguntar para qué se hace. La rumiación es la estrategia más asociada a síntomas.",
    v: [
      "Afrontamiento=Esfuerzos cambiantes para manejar demandas valoradas como excesivas",
      "Centrado en el problema=Intenta cambiar la situación que genera la demanda",
      "Centrado en la emoción=Intenta regular el malestar que se siente",
      "Centrado en el significado=Función añadida por Folkman, útil cuando la situación no puede cambiarse",
      "Modo=Segundo criterio de Steptoe, que distingue lo que se hace de lo que se piensa",
      "Rumiación=Dar vueltas una y otra vez al malestar y a sus causas",
      "Estrategia de evitación=Aleja del problema o del malestar en lugar de acercarse a ellos",
      "Aldao et al. (2010)=Revisaron 114 estudios sobre estrategias y síntomas psicológicos"
    ],
    g: [
      "Lazarus y Folkman definieron el afrontamiento como un ___.|proceso|rasgo|resultado",
      "El afrontamiento se define por el ___, no por el éxito.|esfuerzo|alivio|carácter",
      "En la revisión de Aldao, la estrategia más asociada a síntomas fue la ___.|rumiación|evitación|supresión",
      "Según Penley y colaboradores, el resultado depende, entre otras cosas, de si el estresor puede ___.|controlarse|medirse|recordarse",
      "Hacer un calendario de estudio es una estrategia centrada en el problema y de modo ___.|conductual|cognitivo|evitativo"
    ],
    tf: [
      "Beber para olvidar cuenta como afrontamiento, aunque no sea recomendable.|V",
      "La personalidad determina en gran medida las estrategias de afrontamiento que usa cada persona.|F|Connor-Smith y Flachsbart (2007) encontraron relaciones en general pequeñas.",
      "Una misma conducta puede centrarse en el problema o en la emoción según para qué se haga.|V",
      "La aceptación y la reevaluación se asociaban a menos síntomas con más fuerza que la rumiación a más síntomas.|F|Su asociación era más débil que la de la rumiación, que tuvo un efecto grande."
    ],
    q: [
      "Paloma llama a un compañero para desahogarse tras una bronca de su jefe. ¿Qué afrontamiento usa?|Centrado en la emoción|Centrado en el problema|Centrado en el significado|Busca aliviar el malestar. Si lo llamara para preparar una reclamación, se centraría en el problema.",
      "Bruno tiene pendiente una inspección y pasa la tarde encadenando vídeos para no pensar en ella. Según la clasificación de Steptoe, su estrategia es…|emocional, conductual y de evitación|emocional, cognitiva y de aproximación|de problema, cognitiva y de evitación|Maneja el malestar con algo que hace y se aleja de él. No intenta cambiar la situación.",
      "Unai ya ha entregado un examen y repasa cada respuesta hasta la madrugada. ¿Qué describe mejor lo que hace?|Rumiación|Planificación|Resolución de problemas|Ya no puede cambiar nada. Parece ocuparse del asunto, pero da vueltas al malestar.",
      "La asociación entre rumiación y tristeza debe leerse como…|una relación posible en ambos sentidos|una prueba de que rumiar entristece|una prueba de que la tristeza hace rumiar|Son asociaciones: la rumiación puede alimentar la tristeza y la tristeza invita a rumiar."
    ],
    inc: [
      "Sobre la definición de afrontamiento de Lazarus y Folkman|Exige que la estrategia tenga éxito|Incluye esfuerzos cognitivos y conductuales|Se refiere a demandas valoradas como excesivas|Se define por el esfuerzo y no por el resultado. También cuentan estrategias poco recomendables."
    ],
    seq: [],
    cls: [
      "Foco del afrontamiento|Problema: hacer un calendario de estudio; pedir apuntes; ver el conflicto como un reparto mal hecho|Emoción: desahogarse con una amiga; poner nombre al enfado; repetirse que no pasa nada"
    ] },
  { t: "Flexibilidad: el recurso que más se olvida",
    tip: "Ninguna estrategia sirve siempre: importa ajustar lo que se hace a la situación, comprobar si funciona y cambiar si no. Esa flexibilidad se asocia de forma modesta a un mejor ajuste. La resiliencia es una trayectoria de funcionamiento estable, la más frecuente tras un suceso adverso, y no equivale a la personalidad resistente ni al crecimiento postraumático.",
    v: [
      "Flexibilidad del afrontamiento=Ajustar la estrategia a la situación y cambiarla si no funciona",
      "Resiliencia=Trayectoria de funcionamiento bastante estable tras un suceso adverso",
      "Personalidad resistente=Conjunto de disposiciones de compromiso, control y reto",
      "Crecimiento postraumático=Cambios que la persona percibe como positivos después de un trauma",
      "Trayectoria de recuperación=Hay un malestar claro que va cediendo con el tiempo",
      "Trayectoria demorada=El malestar aparece o crece con el paso del tiempo",
      "Apoyo percibido=Confianza en que la ayuda llegaría si hiciera falta",
      "Hipótesis amortiguadora=El apoyo social protege sobre todo cuando hay mucho estrés"
    ],
    g: [
      "La asociación entre flexibilidad y buen ajuste es ___.|modesta|inversa|muy fuerte",
      "La trayectoria más frecuente tras un suceso adverso es la ___.|resiliente|crónica|demorada",
      "Según la hipótesis del efecto ___, el apoyo social beneficia siempre.|directo|amortiguador|demorado",
      "La ayuda que llega de hecho se denomina apoyo ___.|recibido|percibido|esperado",
      "Compromiso, control y ___ forman la personalidad resistente.|reto|optimismo|apoyo"
    ],
    tf: [
      "Puede haber resiliencia sin crecimiento postraumático.|V",
      "Quien sigue funcionando bien tras una pérdida está negando lo que siente.|F|La trayectoria resiliente es la más frecuente, y seguir adelante no implica necesariamente negación.",
      "El apoyo social percibido y el recibido coinciden siempre.|F|No siempre coinciden: uno es la confianza en la ayuda y otro la ayuda que llega de hecho.",
      "La resiliencia depende también de los ingresos, la vivienda y la gente cercana.|V"
    ],
    q: [
      "Milagros resuelve todo planificando. Ante una enfermedad incurable de su padre insiste en hacer planes y cada vez está peor. ¿Qué le falta sobre todo?|Cambiar de estrategia|Esforzarse más tiempo|Planificar con más detalle|No le falta esfuerzo. La flexibilidad consiste en probar otra cosa cuando lo que se hace no sirve.",
      "Álvaro sufrió un accidente. Estuvo muy mal varios meses y después fue mejorando hasta su vida habitual. ¿Qué trayectoria siguió?|Recuperación|Resiliencia|Malestar demorado|Hubo un malestar claro que fue cediendo. En la resiliencia, el funcionamiento se mantiene bastante estable.",
      "«Si lo necesitara, mis vecinos me echarían una mano». ¿Qué tipo de apoyo social expresa esta frase?|Percibido|Recibido|Amortiguador|Es la confianza en que la ayuda llegaría, no una ayuda que ya se ha dado.",
      "¿Qué concepto designa una disposición de la persona y no una trayectoria?|La personalidad resistente|La resiliencia tras un suceso|El malestar crónico|La personalidad resistente es un conjunto de disposiciones. La resiliencia y el malestar crónico son trayectorias."
    ],
    inc: [
      "Sobre la resiliencia|Exige haber crecido como persona tras el suceso|No equivale a no sufrir tras el suceso adverso|No es un mérito solo individual de quien la muestra|Puede haber resiliencia sin crecimiento: alguien sigue con su vida sin sentir que la desgracia le enseñó algo."
    ],
    seq: [
      "Afrontar con flexibilidad|Leer la situación>Ajustar la estrategia>Comprobar si funciona>Probar otra cosa si no sirve"
    ],
    cls: [
      "Trayectoria o disposición|Trayectoria: resiliencia; recuperación; malestar crónico|Disposición: compromiso; control; reto"
    ] }
] },
{ n: 3, t: "Cuando el trabajo enferma", cap: 1, pir: "media", mods: [
  { t: "Exigir mucho y decidir poco",
    tip: "En el modelo de Karasek, la alta tensión combina mucha demanda y poco control. Con mucha demanda y mucho control, el trabajo es activo. Johnson y Hall añadieron el apoyo social. Siegrist subraya el desequilibrio entre esfuerzo y recompensa, y el modelo de demandas-recursos, el papel protector de los recursos. La tensión laboral se asocia a algo más de enfermedad coronaria, pero un riesgo relativo no es el porcentaje de personas que enferma.",
    v: [
      "Alta tensión=Combinación de mucha demanda y poco control",
      "Trabajo activo=Combinación de mucha demanda y mucho control",
      "Control=Margen para decidir cómo y cuándo se hace la tarea",
      "Modelo esfuerzo-recompensa=El daño surge cuando se da mucho y se recibe poco a cambio",
      "Sobrecompromiso=Dificultad para desconectar de las obligaciones laborales",
      "Modelo demandas-recursos=Las primeras agotan, y la autonomía o el apoyo motivan y amortiguan",
      "McGrath (1970)=Situó el estrés en un desequilibrio percibido entre lo exigido y lo que se puede dar",
      "Johnson y Hall (1988)=Añadieron el apoyo social al modelo demanda-control"
    ],
    g: [
      "Un puesto con mucha demanda y mucho margen de decisión es un trabajo ___.|activo|pasivo|tenso",
      "En la versión de Johnson y Hall, la peor combinación es la alta tensión en ___.|aislamiento|equipo|jornada partida",
      "En el modelo de Siegrist, la recompensa incluye salario, reconocimiento y ___.|seguridad|autonomía|formación",
      "En el modelo de demandas y recursos, los recursos motivan y ___ el efecto de las demandas.|amortiguan|aumentan|anulan",
      "En una razón de riesgos, el valor que indica ausencia de diferencia es ___.|1|0|100"
    ],
    tf: [
      "Dos personas que trabajan las mismas horas pueden tener distinta tensión laboral según su control.|V",
      "Todo trabajo muy exigente es de alta tensión en el modelo de Karasek.|F|Hace falta además poco control. Con mucho control, el trabajo exigente es activo.",
      "Una HR de 1,23 significa que el 23 % de quienes tienen tensión laboral sufrirá un infarto.|F|Es un riesgo relativo: algo mayor que el del grupo de comparación, a partir de un riesgo a menudo bajo.",
      "La asociación entre tensión laboral y enfermedad coronaria es menor que la del tabaco.|V"
    ],
    q: [
      "Carmela cose en una cadena a un ritmo muy rápido, marcado por la máquina, y con pausas fijas. Según Karasek, su puesto corresponde a…|la alta tensión|el trabajo activo|el trabajo pasivo|Tiene mucha exigencia y ningún margen para decidir cómo ni cuándo hacer la tarea.",
      "Eusebio alarga su jornada, cobra poco, teme el despido y nadie reconoce su labor. ¿Qué desajuste describe mejor su situación?|Esfuerzo sin recompensa|Demanda sin control|Tareas sin criterio claro|Da mucho y recibe poco en salario, reconocimiento y seguridad, como plantea Siegrist.",
      "¿Por qué hay dudas sobre la relación entre tensión laboral y depresión?|Pueden influir los síntomas previos|Los estudios solo miran a directivos|La depresión aparece antes de trabajar|La asociación casi desaparece al ajustar por los síntomas iniciales: quien ya está decaído puede ver su puesto como más exigente.",
      "¿Qué ocurre cuando coinciden la tensión laboral y el desequilibrio entre esfuerzo y recompensa?|La asociación coronaria crece|Un factor compensa al otro|El riesgo vuelve a la línea base|La asociación con la enfermedad coronaria es mayor que con cada factor por separado (Dragano et al., 2017)."
    ],
    inc: [
      "Sobre los modelos de estrés laboral|Karasek mide lo que se da y lo que se recibe|Siegrist incluye el sobrecompromiso|Johnson y Hall incorporan el apoyo social|Comparar lo que se da y lo que se recibe es propio de Siegrist. Karasek cruza demandas y control."
    ],
    seq: [],
    cls: [
      "Modelo de estrés laboral|Demanda-control: Karasek; trabajo activo; alta tensión|Esfuerzo-recompensa: Siegrist; sobrecompromiso; reconocimiento escaso"
    ] },
  { t: "Papeles confusos, acoso y pantallas",
    tip: "El conflicto de rol son exigencias incompatibles, y la ambigüedad de rol, falta de claridad sobre qué se espera. El acoso psicológico exige conductas hostiles repetidas y prolongadas y un desequilibrio de poder, por lo que una discusión aislada no lo es. Acoso y problemas de salud mental se asocian en los dos sentidos. El tecnoestrés no es un diagnóstico.",
    v: [
      "Conflicto de rol=Exigencias incompatibles entre sí en un mismo puesto",
      "Ambigüedad de rol=Falta de claridad sobre qué se espera de la persona o cómo se la evaluará",
      "Sobrecarga cualitativa=Tareas demasiado difíciles para quien las realiza",
      "Infracarga=Pasar el día sin nada útil que hacer",
      "Trabajo emocional=Mostrar una emoción determinada porque el puesto lo pide",
      "Acoso psicológico=Conductas hostiles repetidas y prolongadas, con desequilibrio de poder",
      "Tecnoestrés=Malestar ligado al uso de tecnologías en el puesto",
      "Desconexión digital=Derecho reconocido en el artículo 88 de la Ley Orgánica 3/2018"
    ],
    g: [
      "Tener demasiadas tareas a la vez es una sobrecarga ___.|cuantitativa|cualitativa|emocional",
      "El concepto de trabajo emocional lo propuso ___.|Hochschild|Leymann|Siegrist",
      "En el trabajo emocional, suele desgastar más fingir en la ___.|superficie|profundidad|intimidad",
      "En el acoso psicológico hay un desequilibrio de ___ que dificulta defenderse.|poder|horario|salario",
      "Que cueste dejar de trabajar aunque nadie lo exija es propio de la ___ al trabajo.|adicción|aversión|indolencia"
    ],
    tf: [
      "Una discusión fuerte y aislada con un superior ya es acoso psicológico.|F|El acoso requiere conductas repetidas y prolongadas, con desequilibrio de poder.",
      "El conflicto de rol consiste en una pelea entre compañeros con papeles distintos.|F|Es un choque entre exigencias incompatibles que recibe una misma persona.",
      "Tener problemas de salud mental se asocia a sufrir más acoso después.|V",
      "El tecnoestrés puede afectar a personas de cualquier edad.|V"
    ],
    q: [
      "A Baltasar le piden cerrar más ventas que nadie y, a la vez, no insistir a ningún cliente. ¿Qué problema de rol tiene?|Conflicto de rol|Ambigüedad de rol|Infracarga de rol|Sabe lo que le piden, pero las dos exigencias son incompatibles.",
      "Mireia empieza en un puesto y nadie le explica sus funciones ni cómo la evaluarán. ¿Qué experimenta?|Ambigüedad de rol|Conflicto de rol|Sobrecarga cualitativa|Le falta claridad sobre qué se espera de ella y con qué criterio se valorará su trabajo.",
      "Un gerente escribe cada noche al equipo y espera respuesta. ¿Dónde está el problema principal?|En una norma de la organización|En la falta de voluntad del equipo|En la edad media de la plantilla|No se trata de que la plantilla «no sepa desconectar», sino de una forma de funcionar que hay que cambiar.",
      "¿Cómo debe leerse que quien tiene problemas de salud mental sufra después más acoso?|Está más expuesto y necesita protección|Provoca el acoso con su conducta|Interpreta como acoso cualquier roce|El dato no culpa a la víctima. Indica que queda más expuesta y necesita más protección."
    ],
    inc: [
      "Sobre el tecnoestrés|Es un diagnóstico clínico reconocido|Puede aparecer como ansiedad o fatiga|Puede surgir con un programa nuevo sin formación|Es un malestar ligado al uso de tecnologías en el trabajo, no un diagnóstico."
    ],
    seq: [],
    cls: [
      "Problema de rol|Conflicto de rol: exigencias incompatibles; atender sin prisas y en pocos minutos|Ambigüedad de rol: funciones sin explicar; criterio de evaluación desconocido"
    ] },
  { t: "Quemarse en el trabajo",
    tip: "Maslach describió agotamiento emocional, despersonalización y baja realización personal. En el modelo de Gil-Monte, la pérdida de ilusión y el desgaste psíquico llevan a la indolencia, y en algunas personas aparece después la culpa, que define el perfil 2. En el CESQT, la ilusión puntúa a la inversa. En la CIE-11, el síndrome es un fenómeno ocupacional, no una enfermedad.",
    v: [
      "Agotamiento emocional=Dimensión de Maslach en la que no queda energía que dar",
      "Despersonalización=En el síndrome de quemarse, trato frío y distante hacia las personas atendidas",
      "Baja realización personal=Sensación de no conseguir nada valioso en el trabajo",
      "CESQT=Cuestionario de 20 ítems que evalúa el modelo de Gil-Monte",
      "Indolencia=Actitud de indiferencia hacia las personas atendidas, según Gil-Monte",
      "Perfil 1=Desgaste e indolencia sin culpa intensa, que permite seguir trabajando",
      "Perfil 2=Desgaste e indolencia con culpa intensa y mayor deterioro",
      "Fatiga por compasión=Desgaste vinculado a la exposición al sufrimiento o al trauma ajeno"
    ],
    g: [
      "En la versión general del cuestionario de Maslach se habla de agotamiento, ___ y eficacia profesional.|cinismo|culpa|indolencia",
      "En el CESQT puntúa a la inversa la ___.|ilusión|indolencia|culpa",
      "La CIE-11 recoge el síndrome de quemarse como un ___ ocupacional.|fenómeno|trastorno|accidente",
      "La palabra «burnout» la usó en 1974 ___ para personas que trabajaban ayudando a otras.|Freudenberger|Maslach|Gil-Monte",
      "Frente a la ___, que invade toda la vida, el síndrome se define en relación con el trabajo.|depresión|indolencia|ilusión"
    ],
    tf: [
      "En el modelo de Gil-Monte, la indolencia aparece después del deterioro cognitivo y emocional.|V",
      "En el perfil 2 de Gil-Monte no aparece indolencia, solo culpa intensa.|F|El perfil 2 comparte el desgaste y la indolencia del perfil 1 y añade la culpa intensa.",
      "En el síndrome de quemarse, despersonalización significa sentirse ajeno a uno mismo.|F|Ese es su sentido en psicopatología. Aquí es el trato frío y distante hacia las personas atendidas.",
      "Las estimaciones de médicos quemados varían enormemente según la definición y el punto de corte empleados.|V"
    ],
    q: [
      "Eulalia, educadora, trata con desgana a las familias y por la noche se reprocha haberse convertido en alguien que no quería ser. ¿A qué perfil de Gil-Monte se parece?|Al perfil 2|Al perfil 1|A ninguno, por la culpa|La culpa intensa ante su propia indolencia caracteriza el perfil 2, asociado a mayor deterioro.",
      "En el CESQT, Ernesto obtiene una puntuación muy baja en ilusión por el trabajo. ¿Cómo se interpreta?|Como un signo desfavorable|Como un signo de protección|Como un error de medida|La ilusión puntúa a la inversa: cuanto más baja es, peor.",
      "¿Qué rasgo distingue el estrés laboral puntual del síndrome de quemarse?|Puede acabar al cesar la demanda|Incluye indolencia hacia los usuarios|Aparece sin relación con el trabajo|El estrés laboral puede terminar cuando desaparece la demanda. El síndrome responde a un estrés que se ha hecho crónico.",
      "Un titular dice que «la mitad de los médicos está quemada». ¿Qué falta por saber antes de aceptarlo?|Cómo se ha medido|Qué diagnóstico CIE se usó|Cuánta culpa sienten|Las estimaciones van del 0 al 80,5 % según la definición y el punto de corte empleados."
    ],
    inc: [
      "Sobre el síndrome de quemarse y la CIE-11|Se clasifica como una enfermedad mental|Se atribuye a un estrés laboral crónico mal manejado|Se limita al ámbito del trabajo|La CIE-11 lo recoge como fenómeno ocupacional, no como condición médica. El sufrimiento es real igualmente."
    ],
    seq: [
      "Modelo de Gil-Monte, hacia el perfil 2|Baja la ilusión y sube el desgaste psíquico>Aparece la indolencia>Surge la culpa>Mayor deterioro"
    ],
    cls: [
      "Modelo del síndrome de quemarse|Maslach: agotamiento emocional; despersonalización; baja realización personal|Gil-Monte: ilusión por el trabajo; indolencia; culpa"
    ] },
  { t: "Cambiar el puesto o cambiar a la persona",
    tip: "La prevención primaria actúa sobre el origen del riesgo, la secundaria sobre los recursos de la persona y la terciaria sobre el daño ya producido. El error es empezar y acabar por la segunda. En médicos, los programas dirigidos a la organización lograron una mejora mayor que los dirigidos a la persona. La Ley 31/1995 obliga a evaluar también los riesgos psicosociales.",
    v: [
      "Prevención primaria=Actúa sobre el origen del riesgo, como ajustar la plantilla o las funciones",
      "Prevención secundaria=Actúa sobre los recursos de la persona, como entrenar la relajación",
      "Prevención terciaria=Actúa sobre el daño ya producido, como tratar y preparar la vuelta",
      "Autoeficacia=Confianza en ser capaz de hacer lo que hay que hacer",
      "Ley 31/1995=Obliga a la empresa en España a evaluar los riesgos, incluidos los psicosociales",
      "FPSICO=Método del INSST para evaluar los riesgos psicosociales",
      "Diferencia de medias estandarizada=Expresa cuánto se separan dos grupos, y en torno a 0,2 es pequeña",
      "Panagioti et al. (2017)=Compararon programas para médicos dirigidos a la organización o a la persona"
    ],
    g: [
      "Dar margen de decisión a la plantilla es prevención ___.|primaria|secundaria|terciaria",
      "En médicos, la mejora fue mayor con los programas dirigidos a la ___.|organización|persona|familia",
      "Entre las intervenciones individuales, obtuvieron los mejores resultados los programas ___.|cognitivo-conductuales|de relajación muscular|de ejercicio físico",
      "A más autoeficacia, ___ desgaste profesional.|menos|más|igual",
      "La evaluación psicosocial pregunta qué ___ del trabajo pueden dañar.|condiciones|personas|diagnósticos"
    ],
    tf: [
      "Ofrecer relajación a una plantilla sin personal suficiente puede no tocar el origen del problema.|V",
      "Un taller de solución de problemas para los empleados es prevención primaria.|F|Es prevención secundaria: refuerza los recursos de la persona sin cambiar el origen del riesgo.",
      "Las intervenciones individuales son inútiles si la organización no cambia.|F|Tienen efectos moderados y sirven sobre todo cuando acompañan a cambios en el trabajo.",
      "Volver al mismo puesto sin cambios tras una baja invita a recaer.|V"
    ],
    q: [
      "En una residencia faltan auxiliares. ¿Qué medida es prevención primaria?|Cubrir las plazas vacantes|Ofrecer un curso de relajación|Dar terapia a quien esté de baja|Actúa sobre el origen del riesgo. El curso es prevención secundaria y la terapia, terciaria.",
      "Ainhoa, teleoperadora, dice en consulta: «No sé gestionar el estrés». ¿Qué respuesta es más adecuada?|Separar lo suyo de lo del puesto|Aclarar que todo depende de ella|Pedirle que cambie de empresa ya|Conviene separar qué depende de ella y qué de cómo está organizado su trabajo, y acudir al servicio de prevención para lo segundo.",
      "¿Qué concluyó la revisión Cochrane sobre las intervenciones individuales en personal sanitario?|Pueden ayudar, con certeza baja|Son ineficaces, con certeza alta|Superan a los cambios en la empresa|Pueden reducir el estrés hasta un año después, pero con una certeza baja (Tamminga et al., 2023).",
      "¿Cómo se interpreta la relación entre autoeficacia y desgaste profesional?|Puede ir en los dos sentidos|La confianza evita siempre el desgaste|El desgaste nunca afecta a la confianza|La confianza puede proteger, y un puesto imposible puede acabar con la confianza de cualquiera."
    ],
    inc: [
      "Sobre la prevención en el trabajo|La evaluación psicosocial busca a los empleados frágiles|La prevención terciaria incluye preparar la vuelta al puesto|La prevención secundaria entrena recursos personales|La evaluación pregunta qué condiciones del trabajo pueden dañar, no quién es frágil."
    ],
    seq: [
      "Orden razonable para intervenir|Evaluar las condiciones del puesto>Cambiar lo que se pueda en el origen>Entrenar recursos personales>Atender a quien ya está mal>Comprobar si ha servido"
    ],
    cls: [
      "Nivel de prevención|Primaria: ajustar la plantilla; aclarar funciones|Secundaria: entrenar la relajación; entrenar solución de problemas|Terciaria: tratar a quien está de baja; planificar la vuelta al puesto"
    ] }
] },
{ n: 4, t: "El cuerpo en guardia", cap: 1, pir: "alta", mods: [
  { t: "Dos rutas: segundos y minutos",
    tip: "La vía simpático-adrenomedular actúa en segundos: el simpático estimula la médula suprarrenal, que libera adrenalina y noradrenalina. El eje HHA actúa en minutos: CRH del hipotálamo, ACTH de la hipófisis y cortisol de la corteza suprarrenal. El cortisol frena su propia producción por retroalimentación negativa. Una respuesta sana se enciende cuando hace falta y se apaga después.",
    v: [
      "Vía SAM=Ruta rápida que activa el simpático y la médula suprarrenal",
      "Eje HHA=Ruta lenta, en cadena, que termina en la corteza suprarrenal",
      "CRH=Hormona que libera el hipotálamo al inicio de la cadena",
      "ACTH=Hormona de la hipófisis anterior que viaja por la sangre",
      "Cortisol=Hormona de la corteza suprarrenal que aumenta la glucosa y modula la inflamación",
      "Adrenalina=Principal hormona que libera la médula suprarrenal",
      "Retroalimentación negativa=El aumento de una hormona reduce la señal que la produce",
      "Aldosterona=Hormona de la corteza que depende sobre todo del sistema renina-angiotensina"
    ],
    g: [
      "El cortisol procede de la ___ suprarrenal.|corteza|médula|cápsula",
      "La médula suprarrenal recibe la orden por vía ___.|nerviosa|hormonal|digestiva",
      "En saliva, el pico de cortisol llega unos 20 o 30 ___ después de empezar la situación.|minutos|segundos|días",
      "En un día tranquilo, el cortisol es alto por la ___.|mañana|tarde|noche",
      "Detectan la subida de cortisol y reducen la señal el hipotálamo, la hipófisis y el ___.|hipocampo|cerebelo|tálamo"
    ],
    tf: [
      "La adrenalina se libera en la corteza suprarrenal y el cortisol, en la médula.|F|Es al revés: el cortisol procede de la corteza y la adrenalina, de la médula.",
      "Sin cortisol no se puede vivir.|V",
      "La adrenalina responde solo al estrés mental y la noradrenalina, solo al físico.|F|Hay tendencias de laboratorio, pero no es una regla. En la vida real suelen aumentar las dos.",
      "Una respuesta de estrés sana es la que se enciende cuando hace falta y se apaga después.|V"
    ],
    q: [
      "A Fermín le toman saliva en el mismo instante en que un petardo lo asusta. ¿Qué reflejará el cortisol de esa muestra?|Los minutos previos al susto|La intensidad exacta del susto|La adrenalina ya liberada|El pico en saliva llega unos 20 o 30 minutos después, así que la muestra aún no recoge el susto.",
      "¿Qué libera la hipófisis anterior en el eje HHA?|ACTH|CRH|Cortisol|El hipotálamo libera CRH, la hipófisis ACTH y la corteza suprarrenal cortisol.",
      "¿Por qué la vía SAM es más rápida que el eje HHA?|La médula recibe una orden nerviosa|La corteza guarda cortisol preparado|El hipotálamo no participa en ella|La médula recibe la orden por vía nerviosa y la corteza, por vía hormonal, a través de la sangre.",
      "¿Qué función cumple el cortisol al llegar al hipotálamo y a la hipófisis?|Reducir la señal del eje|Aumentar la señal del eje|Activar la médula suprarrenal|Es una retroalimentación negativa, como la de un termostato que apaga la caldera."
    ],
    inc: [
      "Sobre las hormonas del estrés|La aldosterona depende sobre todo de la ACTH|El cortisol sigue un ritmo diario también en calma|La médula libera más adrenalina que noradrenalina|La aldosterona depende sobre todo del sistema renina-angiotensina, que regula la sal y la tensión arterial."
    ],
    seq: [
      "Cascada del eje HHA|El hipotálamo libera CRH>La hipófisis anterior libera ACTH>La corteza suprarrenal produce cortisol>El cortisol frena la señal"
    ],
    cls: [
      "Vía de la respuesta de estrés|Vía SAM: segundos; médula suprarrenal; adrenalina|Eje HHA: minutos; corteza suprarrenal; ACTH"
    ] },
  { t: "Qué dispara el cortisol y qué no",
    tip: "El cortisol sube sobre todo cuando coinciden la falta de control y el juicio negativo de otros, como en la prueba de Trier. Con un estrés prolongado tiende a bajar, así que un cortisol bajo no equivale a estar tranquilo. El acumulado en el pelo no se relaciona de forma consistente con el estrés percibido. No diagnostica la ansiedad, y la «fatiga suprarrenal» no existe como diagnóstico.",
    v: [
      "Incontrolabilidad=Hacer lo posible no cambia el resultado",
      "Amenaza social evaluativa=Otras personas pueden juzgar negativamente a quien realiza la tarea",
      "Prueba de Trier=Hablar y calcular en voz alta ante un tribunal serio para provocar estrés",
      "Cortisol en el pelo=Registro aproximado que permite estudiar periodos largos",
      "Fatiga suprarrenal=Falso diagnóstico que se anuncia para explicar el cansancio",
      "Estrés percibido=El que la persona dice sentir, a menudo desacompasado de las hormonas",
      "Dickerson y Kemeny (2004)=Revisaron 208 estudios de laboratorio sobre qué tareas elevan el cortisol",
      "Miller, Chen y Zhou (2007)=Hallaron que el cortisol tiende a bajar cuando el estrés se prolonga"
    ],
    g: [
      "La mayor subida de cortisol aparece cuando se suman la falta de control y el ___ social.|juicio|apoyo|contacto",
      "Con el paso del tiempo, ante un estresor prolongado, el cortisol tiende a ___.|bajar|duplicarse|estabilizarse arriba",
      "En el trastorno por estrés postraumático hay tendencia a niveles ___ de cortisol.|bajos|altos|cambiantes",
      "El pelo crece alrededor de un centímetro al ___.|mes|año|día",
      "Entre los fármacos que alteran el cortisol están los ___.|anticonceptivos|antihistamínicos|laxantes"
    ],
    tf: [
      "Un cortisol bajo indica que la persona está tranquila.|F|Puede bajar con un estrés prolongado, y en el estrés postraumático hay tendencia a niveles bajos.",
      "Resolver a solas un rompecabezas difícil puede fastidiar y apenas mover el cortisol.|V",
      "Una muestra de cortisol en saliva basta para diagnosticar un trastorno de ansiedad.|F|Cambia con la hora, el sueño y algunos fármacos, y no diagnostica ansiedad.",
      "Quien dice estar muy estresado no tiene necesariamente más cortisol en el pelo.|V"
    ],
    q: [
      "¿Qué tarea elevará más el cortisol?|Un cálculo irresoluble ante un tribunal|Un puzle difícil resuelto en soledad|Una película triste vista con amigos|Reúne la falta de control y el juicio de otros, los dos ingredientes que más lo elevan.",
      "Marta, cansada desde hace semanas, quiere comprar un kit de saliva para saber si tiene «fatiga suprarrenal». ¿Qué conviene decirle?|Que consulte su cansancio a un médico|Que repita el kit en varias ocasiones|Que use mejor un análisis de pelo|Ese diagnóstico no existe. El cansancio puede deberse a anemia, mal sueño o depresión, entre otras causas.",
      "¿Qué se halló en la revisión de Stalder y colaboradores (2017) sobre el cortisol en el pelo?|Es mayor en grupos con estrés crónico|Coincide con el estrés que se siente|Sirve para detectar la ansiedad|Los grupos con estrés crónico tenían más, pero no hubo relación consistente con el estrés percibido.",
      "¿Cómo se usa bien el cortisol en investigación?|Con varias muestras y horario fijo|Con una muestra en pleno susto|Con una sola muestra al despertar|Cambia con la hora, el sueño y algunos fármacos, por lo que hacen falta varias muestras y otras medidas."
    ],
    inc: [
      "Sobre la prueba de estrés social de Trier|El tribunal anima con gestos de aprobación|Incluye hablar en público y hacer cálculos|Se usa para provocar estrés en el laboratorio|El tribunal es serio y no da señales de aprobación. La persona se siente juzgada por otros."
    ],
    seq: [],
    cls: [
      "Uso del cortisol|Lo que permite: investigar con varias muestras; estudiar periodos largos en el pelo|Lo que no permite: diagnosticar ansiedad; confirmar una fatiga suprarrenal"
    ] },
  { t: "Defensas: ni siempre bajan ni siempre suben",
    tip: "El efecto del estrés en la inmunidad depende sobre todo de su duración. El agudo eleva parte de la inmunidad natural, el breve, como unos exámenes, baja la celular y conserva la humoral, y el crónico disminuye ambas. El problema no son solo las defensas bajas, sino una inflamación mal regulada por la resistencia a los glucocorticoides. El estrés no fabrica un catarro: hace falta el virus.",
    v: [
      "Inmunidad natural=Primera línea de defensa, rápida y poco específica",
      "Inmunidad celular=Linfocitos T que combaten, entre otras, células infectadas por virus",
      "Inmunidad humoral=Anticuerpos que producen los linfocitos B",
      "Inmunidad específica=Conjunto que reúne la celular y la humoral",
      "Resistencia a los glucocorticoides=Las células responden menos al cortisol y la inflamación se frena peor",
      "Segerstrom y Miller (2004)=Revisaron más de 300 artículos sobre estrés e inmunidad",
      "Cohen et al. (1991)=Expusieron a voluntarios a virus respiratorios en condiciones controladas",
      "Estrés crónico=Estresor prolongado, como cuidar durante años a un familiar"
    ],
    g: [
      "Durante unos exámenes baja la inmunidad ___ y se conserva la humoral.|celular|natural|general",
      "Ante un estresor de minutos aumentan algunos parámetros de la inmunidad ___.|natural|humoral|celular",
      "En el estudio de Cohen, la relación entre estrés previo e infección fue ___.|gradual|nula|inversa",
      "Los linfocitos ___ producen anticuerpos.|B|T|NK",
      "En la resistencia a los glucocorticoides, las células responden menos a la señal del ___.|cortisol|virus|simpático"
    ],
    tf: [
      "El estrés siempre baja las defensas.|F|Depende de la duración. El agudo eleva parte de la inmunidad natural.",
      "En el estrés crónico disminuyen tanto la inmunidad celular como la humoral.|V",
      "Un producto que promete «subir las defensas» es siempre beneficioso.|F|Más respuesta inmunitaria no siempre es mejor, como muestran las alergias y las enfermedades autoinmunes.",
      "En el estudio de 1991, dormir peor o fumar no explicaban la relación entre estrés e infección.|V"
    ],
    q: [
      "Óliver lleva cuatro años cuidando de su madre con demencia. Según la revisión de Segerstrom y Miller, ¿qué patrón es más esperable?|Descenso de la celular y la humoral|Aumento de la natural y la celular|Descenso celular con humoral conservada|El estrés crónico disminuye ambas. El descenso celular con la humoral conservada es propio de estresores breves.",
      "Zaida está convencida de que su catarro lo ha causado el estrés de los exámenes. ¿Qué matiz es correcto?|También hizo falta el virus|El estrés crea el virus en el cuerpo|Los exámenes no afectan a la inmunidad|El estrés puede hacer más vulnerable, pero la infección requiere el virus.",
      "¿Por qué alguien con un estrés prolongado puede enfermar con más facilidad al exponerse a un virus del resfriado?|Una inflamación peor frenada|Una falta total de cortisol|Un exceso de anticuerpos|Las células responden menos al cortisol y la inflamación, que causa buena parte de los síntomas, se frena peor.",
      "¿Qué hallazgo de Segerstrom y Miller pide cautela con los cuestionarios de estrés?|El estrés sentido no predijo la inmunidad|El estrés agudo no cambió la inmunidad|El estrés breve redujo los anticuerpos|En general, lo que las personas decían sentir no se relacionó con cambios inmunitarios."
    ],
    inc: [
      "Sobre estrés e inmunidad|Un cambio en un análisis equivale a una enfermedad|El efecto depende sobre todo de la duración|La inflamación puede quedar mal regulada|Un cambio en un parámetro inmunitario no es todavía una enfermedad. Hace falta comprobar ese paso."
    ],
    seq: [],
    cls: [
      "Tipo de inmunidad|Natural: primera línea; rápida; poco específica|Celular: linfocitos T; células infectadas por virus|Humoral: linfocitos B; anticuerpos"
    ] },
  { t: "El precio de no descansar",
    tip: "La alostasis es el equilibrio que se mantiene cambiando, y la carga alostática, el desgaste acumulado por activaciones repetidas o mal reguladas. McEwen describió cuatro patrones. El estrés influye en la enfermedad por vías directas, indirectas y como desencadenante, este último sobre todo en quien ya tiene una enfermedad cardiovascular. Un dolor nuevo en el pecho es una urgencia médica y no se atribuye a los nervios sin descartar otras causas.",
    v: [
      "Alostasis=Mantener el equilibrio del cuerpo cambiando según la demanda",
      "Carga alostática=Desgaste acumulado por activaciones repetidas o mal reguladas",
      "Activación repetida=Patrón en el que hay demasiados episodios de alerta",
      "Falta de habituación=Patrón en el que el cuerpo no se acostumbra a lo que se repite",
      "Falta de recuperación=Patrón en el que la respuesta no se apaga al acabar la demanda",
      "Respuesta insuficiente=Un sistema responde poco y otros compensan",
      "Vía indirecta=El estrés daña la salud a través del sueño, el tabaco o el abandono del tratamiento",
      "Vía desencadenante=Un episodio intenso precipita un problema en quien ya estaba en riesgo"
    ],
    g: [
      "La carga alostática es el ___ de los ajustes repetidos del cuerpo.|coste|origen|remedio",
      "El concepto de carga alostática se debe a ___.|McEwen|Cannon|Selye",
      "Si la reunión semanal número treinta altera como la primera, falla la ___.|habituación|recuperación|motivación",
      "Un dolor nuevo en el pecho debe tratarse como una ___ médica.|urgencia|revisión|molestia",
      "El estrés desencadena un problema cardíaco sobre todo en quien ya tiene una enfermedad ___.|cardiovascular|digestiva|respiratoria"
    ],
    tf: [
      "Que el corazón se acelere en una subida y se calme después es un ejemplo de alostasis.|V",
      "Alostasis y carga alostática son dos nombres del mismo desgaste.|F|La alostasis es el ajuste y la carga alostática, su coste acumulado.",
      "Hay acuerdo sobre qué indicadores deben medir la carga alostática.|F|No hay acuerdo, y los resultados variaban muchísimo de un estudio a otro.",
      "La vía indirecta suele ser la más accesible para intervenir.|V"
    ],
    q: [
      "Olga sigue con el pulso alto y la mandíbula tensa a medianoche, aunque dejó de trabajar a las seis. ¿Qué patrón de carga alostática muestra?|Falta de recuperación|Falta de habituación|Respuesta insuficiente|La respuesta no se apaga cuando la demanda ha terminado.",
      "Matías, estresado, ha dejado de tomar la medicación de la tensión y duerme poco. ¿Por qué vía influye el estrés en su salud?|Por la vía indirecta|Por la vía directa|Por la desencadenante|El estrés actúa a través de cambios de conducta, como dormir peor o abandonar un tratamiento.",
      "Un hombre con un disgusto nota un dolor en el pecho que nunca había tenido. ¿Qué es lo correcto?|Llamar al 112|Respirar hondo y esperar|Pedir cita la semana próxima|Un dolor en el pecho nuevo es una urgencia. No se atribuye a los nervios hasta descartar otras causas.",
      "¿Qué se concluye de que una carga alostática alta se asocie a una HR de 1,22 de mortalidad?|Un riesgo relativo algo mayor|Un 22 % de muertes esperadas|Un efecto debido solo al estrés|Un 1,22 equivale a un riesgo un 22 % mayor en el periodo. La tensión o la glucosa altas son riesgos con o sin estrés."
    ],
    inc: [
      "Sobre el estrés y la enfermedad|Quien enferma no ha sabido llevar bien el estrés|El estrés influye en la salud por varios caminos|Un episodio intenso puede precipitar un problema|Que el estrés influya en la salud está respaldado. Culpar a la persona por no saber llevarlo, no."
    ],
    seq: [],
    cls: [
      "Vía hacia la enfermedad|Directa: cambios hormonales; cambios inflamatorios|Indirecta: dormir peor; fumar; abandonar un tratamiento|Desencadenante: disgusto en quien ya tiene enfermedad coronaria"
    ] }
] }
);

// SAIMAP Psicología · Ansiedad y estrés · Unidades 5–8
window.COURSE.units.push(
{ n: 5, t: "Miedo y ansiedad, primos cercanos", cap: 2, pir: "alta", mods: [
  { t: "Cuatro palabras que se confunden",
    tip: "El miedo responde a una amenaza presente, y la ansiedad, a una futura o difusa. La diferencia más útil es de tiempo y distancia, no de tener o no un objeto ni de ser o no proporcionado. El continuo defensivo ordena las defensas según la cercanía del peligro: ansiedad, miedo y pánico. El estrés no es una emoción, sino una relación entre demandas y recursos.",
    v: [
      "Miedo=Respuesta ante una amenaza presente e identificable",
      "Ansiedad=Respuesta ante una amenaza futura o difusa, con vigilancia y evitación",
      "Angustia=Término con un matiz corporal y opresivo, como un nudo en el pecho",
      "Estrés=Relación entre lo que se exige y aquello con lo que se cuenta",
      "Preocupación=Parte verbal de la ansiedad, la cadena de «¿y si…?»",
      "Fobia=Miedo desproporcionado que lleva a evitar o a soportar con mucho malestar",
      "Continuo defensivo=Cambio gradual de las defensas según la cercanía de la amenaza",
      "Fanselow y Mobbs=Autores cuyos trabajos sustentan la idea de defensas según la proximidad"
    ],
    g: [
      "En la tradición clínica, «crisis de angustia» nombra lo mismo que «crisis de ___».|pánico|estrés|fobia",
      "La noche anterior a una entrevista la amenaza es futura, así que predomina la ___.|ansiedad|rumiación|fobia",
      "Según el continuo defensivo, con el peligro ya encima predomina el ___.|pánico|miedo|estrés",
      "El estrés no se define como una emoción, sino como una ___ entre demandas y recursos.|relación|distancia|alternancia",
      "Dar vueltas a «¿y si pierdo el tren?» es la parte verbal de la ansiedad y se llama ___.|preocupación|rumiación|obsesión"
    ],
    tf: [
      "El miedo a una polilla puede ser desmedido, y la ansiedad ante una operación, muy razonable.|V",
      "Lo que mejor separa el miedo de la ansiedad es que solo el primero tiene un objeto.|F|La ansiedad ante un examen tiene un objeto claro. Orienta mejor la cercanía de la amenaza.",
      "El miedo suele acabar cuando pasa el peligro, mientras que la ansiedad se alimenta de lo que podría ocurrir.|V",
      "El continuo defensivo separa ansiedad, miedo y pánico en tres categorías sin transición entre ellas.|F|Es un continuo, no tres cajones: las defensas cambian según se acerca el peligro."
    ],
    q: [
      "Candela cruza sola un garaje. Oye un golpe cercano y se queda inmóvil, escuchando. ¿En qué punto del continuo defensivo está?|Peligro detectado|Peligro solo posible|Contacto con el peligro|Al detectar el peligro, toda la atención se dirige a él. Si solo es posible, se explora con cautela, y si hay contacto, no queda tiempo para deliberar.",
      "¿Qué criterio distingue mejor el miedo de la ansiedad?|La cercanía de la amenaza|La intensidad de la respuesta|La proporción con el peligro|Ambos pueden ser intensos o desproporcionados. Lo que cambia es lo cerca que está la amenaza en tiempo y distancia.",
      "¿Qué matiz aporta en español la palabra «angustia»?|Más corporal y opresivo|Más verbal y anticipatorio|Más leve y pasajero|Tiene un matiz físico, como el nudo en el pecho. Lo verbal y anticipatorio corresponde a la preocupación.",
      "¿Qué añade la fobia al miedo corriente?|Desproporción y evitación|Un objeto claro y presente|Una amenaza difusa y futura|La fobia es un miedo desproporcionado que lleva a evitar lo temido o a soportarlo con mucho malestar."
    ],
    inc: [
      "Sobre los términos emparentados con la ansiedad|El estrés es una emoción emparentada con el miedo|La angustia tiene en español un matiz más físico|La ansiedad puede tener un objeto muy definido|El estrés no es una emoción, sino una relación entre demandas y recursos. Puede acabar en ansiedad, ira o tristeza."
    ],
    seq: [
      "Las defensas según se acerca el peligro|El peligro es solo posible y se explora con cautela>El peligro se detecta y acapara la atención>Hay contacto y no queda tiempo para deliberar"
    ],
    cls: [
      "¿Qué describe mejor cada situación?|Miedo: un coche se salta el semáforo mientras se cruza; un perro suelto corre hacia uno|Ansiedad: la noche anterior a una entrevista; cambiar de ruta por si el perro sigue allí|Estrés: dos entregas y un hijo enfermo la misma semana; demandas que ponen a prueba los recursos"
    ] },
  { t: "Pensar, sentir en el cuerpo y actuar",
    tip: "Lang (1968) describió la ansiedad como respuestas en tres sistemas: cognitivo-subjetivo, fisiológico y motor, que pueden no ir a la par. La discordancia es la falta de coincidencia en un momento dado, y la desincronía, el cambio a distinto ritmo (Rachman y Hodgson, 1974). Elegir la técnica según el sistema dominante ayuda a ordenar el caso, pero su apoyo empírico es limitado.",
    v: [
      "Triple sistema de respuesta=Propuesta de Lang (1968) que divide la ansiedad en tres clases de respuestas",
      "Sistema cognitivo-subjetivo=Preocupación, imágenes y sensación de peligro o de pérdida de control",
      "Sistema fisiológico=Pulso rápido, sudor, tensión muscular o molestias digestivas",
      "Sistema motor=Evitar, escapar, quedarse bloqueado o hablar deprisa",
      "Discordancia=Los sistemas no coinciden en un momento dado",
      "Desincronía=Los sistemas cambian a distinto ritmo",
      "Rachman y Hodgson (1974)=Autores que pusieron nombre al desacuerdo entre los sistemas",
      "Evitación con éxito=Puede hacer que alguien apenas note ansiedad y el problema pase inadvertido"
    ],
    g: [
      "Lang propuso en ___ que el miedo y la ansiedad se expresan en tres sistemas de respuesta.|1968|1979|1986",
      "Moverse sin parar y hablar deprisa pertenecen al sistema ___.|motor|fisiológico|cognitivo",
      "La tensión muscular y la respiración agitada pertenecen al sistema ___.|fisiológico|motor|cognitivo",
      "Un cuestionario de ansiedad recoge sobre todo lo que la persona ___.|cuenta|hace|evita",
      "Elegir la técnica según el sistema de respuesta dominante tiene un apoyo empírico ___.|limitado|sólido|nulo"
    ],
    tf: [
      "Quien vuelve a coger el metro pero sigue pasándolo mal durante semanas ha fracasado en el tratamiento.|F|La conducta ha cambiado primero. Es desincronía, algo frecuente que no equivale a fracasar.",
      "Una persona puede decir que apenas siente ansiedad porque evita con éxito lo que teme.|V",
      "La discordancia consiste en que los sistemas cambian a distinto ritmo durante el tratamiento.|F|Eso es la desincronía. La discordancia es la falta de coincidencia en un momento dado.",
      "Los sistemas se influyen entre sí, de modo que un cambio de conducta puede modificar lo que se piensa.|V"
    ],
    q: [
      "Fermín expone su proyecto con voz firme y sin titubeos, pero en ese instante su pulso marca 125. ¿Qué muestra?|Discordancia|Desincronía|Preparación|Los sistemas no coinciden en un momento dado. Sería desincronía si cambiaran a distinto ritmo a lo largo del tiempo.",
      "En dos meses, Nerea deja primero de evitar los puentes, luego se normaliza su pulso y al final cede la idea de que se caerán. ¿Qué ilustra?|Desincronía|Discordancia|Evitación cognitiva|Conducta, cuerpo y pensamiento cambian a distinto ritmo, y eso es la desincronía.",
      "Según el triple sistema de respuesta, ¿qué conviene preguntar ante una queja de ansiedad?|Qué piensa, qué nota y qué hace|Qué teme, desde cuándo y cuánto|Qué evita, qué toma y quién ayuda|Las tres preguntas recorren lo que pasa por la cabeza, lo que ocurre en el cuerpo y lo que se hace o se deja de hacer.",
      "Si en un caso predomina la evitación, ¿qué técnica se ha propuesto priorizar?|La práctica gradual|La relajación muscular|El trabajo con pensamientos|La relajación se asoció al sistema fisiológico, y el trabajo con pensamientos, al cognitivo. La idea tiene apoyo limitado."
    ],
    inc: [
      "Sobre los tres sistemas de respuesta|Si la conducta es normal, se descarta la ansiedad|Se puede subir al avión con el pulso disparado|Observar aporta datos que no da un cuestionario|Quien solo mira la conducta ve una parte. La persona puede actuar con normalidad y tener el pulso y el pensamiento alterados."
    ],
    seq: [],
    cls: [
      "Sistema de respuesta|Cognitivo-subjetivo: imágenes de peligro; preocupación; sensación de perder el control|Fisiológico: pulso rápido; sudor; molestias digestivas|Motor: evitar; quedarse bloqueado; moverse sin parar"
    ] },
  { t: "Estar nervioso o ser nervioso",
    tip: "La ansiedad-estado es una emoción transitoria, y la ansiedad-rasgo, una tendencia bastante estable a ver amenazas y a responder con estados de ansiedad. Cattell y Scheier (1961) ya distinguieron los dos factores, y Spielberger los convirtió en teoría. El rasgo es probabilidad, no ansiedad continua ni diagnóstico. Endler propuso un rasgo con varias facetas y la interacción persona por situación.",
    v: [
      "Ansiedad-estado=Emoción transitoria de tensión, aprensión y activación del cuerpo",
      "Ansiedad-rasgo=Tendencia bastante estable a ver amenazas y a reaccionar ante ellas",
      "Cattell y Scheier (1961)=Diferenciaron los dos factores antes que Spielberger",
      "Spielberger=Autor que convirtió en teoría la distinción entre estar y ser nervioso",
      "Endler=Criticó el rasgo único y propuso otro con varias facetas",
      "Interacción persona por situación=Encaje entre la faceta más sensible y el lugar en que se está",
      "STAI=Cuestionario con una escala de estado y otra de rasgo",
      "Amenaza a la autoestima=Situación en la que más se notan las diferencias de rasgo"
    ],
    g: [
      "El rasgo de ansiedad no se observa de forma directa, sino que se ___ de la frecuencia y la intensidad de los estados.|deduce|diferencia|excluye",
      "Ante un peligro ___ se nota menos quién tiene un rasgo alto, porque casi todos se asustan.|físico|social|ambiguo",
      "La escala de rasgo del STAI recoge ___ y no ansiedad pura.|malestar general|activación corporal|evitación conductual",
      "El estado es al rasgo lo que el tiempo es al ___.|clima|espacio|calendario",
      "Endler incluyó como facetas la evaluación social, el peligro físico, las situaciones ambiguas y las ___.|rutinas diarias|crisis vitales|relaciones íntimas"
    ],
    tf: [
      "Una persona con un rasgo de ansiedad alto puede pasar una tarde muy tranquila.|V",
      "Las diferencias de rasgo se notan sobre todo ante peligros físicos, y menos cuando está en juego la autoestima.|F|Es al revés: ante un peligro físico casi todos se asustan. Se notan más al ser evaluado o rechazado.",
      "Un rasgo alto aumenta la vulnerabilidad, pero muchas personas que lo tienen nunca desarrollan un trastorno.|V",
      "Spielberger fue el primero en diferenciar el estado y el rasgo de ansiedad.|F|Cattell y Scheier (1961) ya habían diferenciado los dos factores. Spielberger los convirtió en una teoría."
    ],
    q: [
      "Amaia escala paredes verticales con serenidad, pero no duerme la víspera de una reunión en la que van a evaluarla. ¿Qué idea lo explica mejor?|El rasgo con facetas de Endler|El rasgo general de Spielberger|El triple sistema de Lang|Lo que se siente depende del encaje entre la faceta más sensible, aquí la evaluación social, y la situación.",
      "Óscar, de 50 años, nunca fue ansioso y lleva dos semanas muy inquieto. ¿Qué conviene explorar primero?|Cambios recientes, salud y sustancias|Hábitos de pensamiento de toda la vida|Evitaciones acumuladas durante años|Un cambio brusco obliga a preguntar qué ha pasado y por la salud física, la medicación y las sustancias.",
      "Un compañero lleva desde joven viendo amenazas en casi cualquier situación ambigua. ¿Qué concepto lo describe?|Ansiedad-rasgo|Ansiedad-estado|Desincronía|Es una tendencia estable a percibir amenaza. El estado sube y baja en minutos u horas.",
      "¿Qué mostraron Knowles y Olatunji (2020) sobre el STAI?|Que su escala de rasgo también sube en la depresión|Que su escala de estado se mantiene fija durante años|Que sus dos escalas sirven para diagnosticar|En 388 estudios, la escala de rasgo se relacionó con la depresión tanto como con la ansiedad."
    ],
    inc: [
      "Sobre el estado y el rasgo de ansiedad|Un rasgo alto supone sentir ansiedad continua|El estado sube y baja en minutos u horas|El rasgo es una tendencia bastante estable|El rasgo es probabilidad: indica con qué facilidad y fuerza aparecen los estados, no que la ansiedad sea permanente."
    ],
    seq: [],
    cls: [
      "¿Estado o rasgo?|Estado: temblar antes de una operación; subir y bajar en minutos u horas; pico ligado a una mudanza|Rasgo: inquietarse por casi todo desde hace años; tendencia estable a ver amenazas"
    ] },
  { t: "De la alarma útil al problema",
    tip: "La ansiedad moderada protege, y el tratamiento no busca la ansiedad cero, sino recuperar la vida recortada. No hay una frontera exacta con lo patológico: se valoran juntos la proporción, la duración, el malestar, la interferencia, la evitación y la cultura. Desde el DSM-5, la desproporción la juzga el profesional, no la persona. El plazo de unos seis meses no vale para todos los trastornos.",
    v: [
      "Proporción=Ajuste entre la intensidad de la ansiedad, el peligro real y el contexto",
      "Interferencia=Lo que ha cambiado en el trabajo, los estudios o las relaciones",
      "Evitación=Lo que se ha dejado de hacer para no sentir ansiedad",
      "Frecuencia y duración=Si es un episodio o aparece casi todos los días durante meses",
      "Criterio cultural=Cómo se entiende ese miedo en el entorno de la persona",
      "Objetivo del tratamiento=Recuperar la vida recortada, no llegar a la ansiedad cero",
      "Juicio de desproporción=Valoración que corresponde al profesional desde el DSM-5",
      "Ansiedad intensa y normal=La que tiene un motivo serio y reciente, como esperar una biopsia"
    ],
    g: [
      "Desde el DSM-5, quien juzga si el miedo es desproporcionado es el ___.|profesional|paciente|familiar",
      "Aunque el malestar diario sea bajo, conviene evaluar el caso si la ___ es alta.|interferencia|introspección|autoestima",
      "En muchos trastornos de ansiedad, el DSM-5-TR orienta hacia una duración de unos ___ meses.|seis|tres|doce",
      "La ansiedad ___ protege, porque lleva a repasar el examen o a revisar los frenos.|moderada|constante|desmedida",
      "Rechazar un ascenso porque la oficina está en una planta alta es un ejemplo de ___.|interferencia|proporción|desincronía"
    ],
    tf: [
      "La espera de un diagnóstico grave puede causar una ansiedad muy intensa sin que haya un trastorno.|V",
      "Para diagnosticar una fobia, el adulto tiene que reconocer que su miedo es excesivo.|F|Esa exigencia desapareció con el DSM-5 (2013). La desproporción la valora el profesional según el contexto.",
      "Una persona con poca ansiedad diaria puede tener la vida muy limitada por lo que evita.|V",
      "El plazo de seis meses se aplica por igual a todos los trastornos de ansiedad.|F|El pánico pide un mes de preocupación o cambios de conducta, y la separación infantil, cuatro semanas."
    ],
    q: [
      "Leire lleva cuatro días durmiendo mal, llorosa y sin apetito porque su padre está ingresado muy grave. ¿Qué resulta más adecuado?|Ofrecer información clara y compañía|Diagnosticar un trastorno de ansiedad|Buscar la ausencia total de ansiedad|Es una ansiedad intensa y normal, con un motivo serio y reciente. La intensidad por sí sola no indica un trastorno.",
      "Ismael dice que está bien. Lleva dos años sin volar y por eso ha dejado un puesto que le gustaba. ¿Qué dato apoya más una evaluación?|La interferencia en su vida|La intensidad de su malestar|El peligro real de los aviones|Evita con éxito y sufre poco, pero la evitación ha cambiado su trabajo. La interferencia es alta.",
      "¿Por qué dejó de exigirse que el adulto viera su miedo como excesivo?|Porque quien lleva años evitando puede verlo razonable|Porque la desproporción ha dejado de tenerse en cuenta|Porque los adultos tienden a exagerar sus síntomas|Tras mucho tiempo de evitación, el miedo puede parecer del todo razonable. Por eso lo juzga el profesional.",
      "¿Qué pregunta aclara mejor si la ansiedad ha recortado la vida de alguien?|¿Qué haría si despertara sin ella?|¿Cuánta siente del cero al diez?|¿A qué edad la notó por primera vez?|Si la respuesta es «nada distinto», la alarma quizá cumple su función. Si la lista es larga, indica por dónde empezar."
    ],
    inc: [
      "Sobre cuándo la ansiedad es un problema|La intensidad basta para saber si hay un trastorno|La evitación puede ocultar un problema importante|No existe una frontera exacta con lo patológico|Hay que valorar también la proporción, la duración, el malestar, la interferencia y la evitación."
    ],
    seq: [],
    cls: [
      "Valorar una ansiedad|Comprensible y ligada a un hecho: dormir mal los días previos a una biopsia; pulso acelerado antes de una entrevista|Conviene evaluarla: un año rechazando empleos por no usar ascensores; empezar a beber para soportarla"
    ] }
] },
{ n: 6, t: "De dónde sale la ansiedad", cap: 2, pir: "alta", mods: [
  { t: "Aprender a temer",
    tip: "Según Mowrer, el miedo se adquiere por condicionamiento clásico y se mantiene por condicionamiento operante: evitar alivia, y ese alivio es un refuerzo negativo. El modelo explica mejor el mantenimiento que el origen. Rachman añadió tres vías de aprendizaje, y Seligman, la preparación. Extinguir no es borrar: el miedo puede volver, porque la memoria antigua sigue ahí (Bouton).",
    v: [
      "Primer factor de Mowrer=El miedo se adquiere al unirse algo neutro a una experiencia aterradora",
      "Segundo factor de Mowrer=El miedo se mantiene porque evitar produce alivio",
      "Refuerzo negativo=Una conducta aumenta porque retira algo desagradable",
      "Pequeño Albert=Bebé al que Watson y Rayner (1920) hicieron temer una rata blanca",
      "Preparación=Facilidad para aprender ciertos miedos por su valor para la supervivencia",
      "Tres vías de Rachman=Experiencia directa, ver a otros asustados y lo que se cuenta",
      "Señal de seguridad=La que anuncia que no pasará nada",
      "Freud (1926)=Entendió la ansiedad como una señal de peligro para el yo"
    ],
    g: [
      "El alivio que sigue a la evitación es un ejemplo de ___.|refuerzo negativo|refuerzo positivo|castigo negativo",
      "La teoría de la ___ intenta explicar por qué abundan las fobias a las serpientes y escasean las fobias a los enchufes.|preparación|extinción|incertidumbre",
      "Temer a los perros tras ver asustarse a una hermana corresponde a la vía de la ___.|observación|información|experiencia directa",
      "Los trabajos de ___ muestran que un miedo extinguido puede volver con el tiempo o en otro lugar.|Bouton|Seligman|Mineka",
      "En 1926, Freud distinguió tres formas de ansiedad: realista, neurótica y ___.|moral|social|fóbica"
    ],
    tf: [
      "El modelo de los dos factores explica mejor cómo se mantiene el miedo que cómo se origina.|V",
      "La extinción borra la memoria original del miedo.|F|La memoria antigua sigue ahí, junto a otra nueva de seguridad. Por eso el miedo puede volver.",
      "Watson y Rayner eliminaron el miedo del pequeño Albert antes de acabar el estudio.|F|Nadie eliminó después el miedo creado. Hoy el estudio sería inaceptable desde el punto de vista ético.",
      "Los monos de Mineka aprendían a temer a las serpientes, pero no a las flores, al ver a otros asustados.|V"
    ],
    q: [
      "A Carmela le picó una avispa en una terraza. Desde entonces come siempre dentro y se siente aliviada. ¿Qué mantiene su miedo según Mowrer?|El refuerzo negativo|El condicionamiento clásico|El refuerzo positivo|Evitar retira el malestar, y ese alivio fortalece la conducta. El condicionamiento clásico explica cómo se adquirió.",
      "Bruno perdió el miedo a los ascensores en su edificio, pero reaparece en un hotel. ¿Cómo se explica?|La memoria antigua del miedo sigue ahí|La preparación creó un miedo distinto|El alivio borró lo que había aprendido|Extinguir no es borrar. El miedo puede volver con el tiempo, en otro lugar o tras un nuevo susto.",
      "¿Qué hallaron Duits et al. (2015) en las personas con trastornos de ansiedad?|Más respuesta a la señal de seguridad|Menos respuesta a la señal de peligro|Una extinción más rápida del miedo|Respondían más a la señal que anuncia que no pasará nada, y tardaban más en dejar de responder a la de peligro.",
      "¿Qué dato resulta difícil de explicar solo con los dos factores de Mowrer?|Que haya fobias sin ningún susto previo|Que evitar alivie y se repita cada vez más|Que un ruido fuerte asuste a un bebé|El modelo explica peor el origen. Hay fobias sin susto previo y traumas que no dejan miedo."
    ],
    inc: [
      "Sobre el pequeño Albert|Se confirmó que su identidad era Douglas Merritte|El miedo se creó asociando una rata con un ruido|Se estudió a un solo bebé con medidas informales|Su identidad sigue sin ser segura. Powell et al. (2014) defienden que el mejor candidato es Albert Barger."
    ],
    seq: [
      "Los dos factores de Mowrer en acción|Algo neutro se une a una experiencia dolorosa>Lo neutro pasa a dar miedo>La persona lo evita>Siente alivio>La evitación se refuerza y el miedo se conserva"
    ],
    cls: [
      "Vía de aprendizaje del miedo (Rachman)|Experiencia directa: recibir la mordedura de un perro; quedarse atrapado en un ascensor|Observación: ver a un padre gritar ante una araña; ver a una hermana huir de un perro|Información: oír relatos de accidentes de avión; recibir avisos constantes sobre un peligro"
    ] },
  { t: "Redes, amenazas e interpretaciones",
    tip: "Lang (1979) describió el miedo como una red de estímulo, respuesta y significado: es la teoría bioinformacional, que no es solo cognitiva. Para Beck, la persona sobrestima el peligro e infravalora sus recursos. Clark (1986) explicó el pánico por la interpretación catastrófica de sensaciones reales. Un dolor en el pecho nuevo se atiende siempre como una urgencia médica.",
    v: [
      "Teoría bioinformacional=El miedo como red de estímulo, respuesta y significado (Lang, 1979)",
      "Información sobre el estímulo=Nodo de la red como «el avión se mueve»",
      "Información sobre la respuesta=Nodo de la red como «el corazón se acelera y me agarro»",
      "Información sobre el significado=Nodo de la red como «esto es peligroso»",
      "Foa y Kozak (1986)=Para cambiar un miedo hay que activarlo y añadir información incompatible",
      "Esquemas de amenaza=Según Beck, estructuras centradas en el peligro que filtran el mundo",
      "Interpretación catastrófica=Leer una sensación corporal normal como señal de desastre",
      "Círculo del pánico=La lectura alarmante sube la ansiedad y esta produce más sensaciones"
    ],
    g: [
      "Según Beck, la persona con ansiedad sobrestima el peligro e infravalora sus ___.|recursos|síntomas|riesgos",
      "La teoría bioinformacional de Lang se publicó en ___, once años después del triple sistema de respuesta.|1979|1968|1986",
      "Según Foa y Kozak, para cambiar un miedo hay que activarlo y añadir información ___.|incompatible|congruente|redundante",
      "En el modelo de Clark, lo que se discute de las sensaciones no es su realidad, sino su ___.|significado|intensidad|frecuencia",
      "Un olor puede despertar un miedo antiguo cuando encaja con suficientes ___ de la red.|nodos|rasgos|factores"
    ],
    tf: [
      "La teoría bioinformacional es puramente cognitiva, porque deja fuera la respuesta del cuerpo.|F|La respuesta corporal forma parte de la propia red. Clasificarla solo como cognitiva es un error.",
      "En el modelo de Clark, la conducta de seguridad contribuye a mantener el círculo del pánico.|V",
      "Trabajar solo la idea de peligro puede dejar intacta la de no tener recursos para afrontarlo.|V",
      "Según Clark, las sensaciones de una crisis de pánico son imaginadas por la persona.|F|Las sensaciones son reales. Lo que se revisa es la interpretación catastrófica que se hace de ellas."
    ],
    q: [
      "Aitana, con el corazón sano según su médico, sube una cuesta, nota el pulso rápido y cree que le da un infarto. El susto acelera más el pulso. ¿Qué modelo lo describe mejor?|El de Clark sobre el pánico|El de Mowrer sobre la evitación|El de Dugas sobre la incertidumbre|Una sensación real se interpreta como catástrofe, sube la ansiedad y aparecen más sensaciones.",
      "Hugo, de 56 años, nota por primera vez un dolor fuerte en el pecho y cree que son nervios. ¿Qué procede?|Una atención médica urgente|Una revisión de sus creencias|Una exposición a la sensación|Un dolor en el pecho nuevo es una urgencia médica. Solo tras la valoración sanitaria cabe hablar de interpretaciones.",
      "Según Foa y Kozak, ¿por qué puede servir de poco hablar del miedo sin llegar a sentirlo?|Porque la red no se activa|Porque la red queda borrada|Porque el alivio la refuerza|Para cambiar un miedo hay que activarlo y añadir información incompatible. Sin activación falta el primer paso.",
      "¿Qué proponen en común los modelos de Lang, Beck y Clark?|Comprobar qué ocurre al acercarse|Cambiar el miedo por ideas positivas|Distraerse al notar las sensaciones|Ninguno afirma que baste con pensar en positivo. La experiencia debe corregir la predicción."
    ],
    inc: [
      "Sobre los modelos de Lang, Beck y Clark|Beck describió el miedo como una red de datos|Clark parte de sensaciones corporales reales|Lang incluye la respuesta corporal en su red|La red de estímulo, respuesta y significado es de Lang. Beck habla de esquemas que exageran el peligro."
    ],
    seq: [
      "El círculo del pánico de Clark|Aparece una sensación corporal normal>Se interpreta como una catástrofe>Sube la ansiedad>Aumentan las sensaciones>La idea de catástrofe parece confirmarse"
    ],
    cls: [
      "¿De quién es la idea?|Lang: el miedo guardado como red; estímulo, respuesta y significado|Beck: más peligro del real; menos recursos de los reales|Clark: lectura catastrófica de una sensación; círculo del pánico"
    ] },
  { t: "No soportar la duda ni las sensaciones",
    tip: "La intolerancia a la incertidumbre es no soportar que algo negativo sea posible. La sensibilidad a la ansiedad es el miedo a sus síntomas, y no debe confundirse con el rasgo. La preocupación persiste por la evitación cognitiva (Borkovec), las metacreencias (Wells) o la evitación del contraste (Newman). Las conductas de seguridad alivian hoy y mantienen el miedo mañana.",
    v: [
      "Intolerancia a la incertidumbre=Dificultad para soportar que algo negativo sea posible, aunque improbable",
      "Sensibilidad a la ansiedad=Miedo a los propios síntomas por lo que podrían significar",
      "Transdiagnóstico=Presente en varios trastornos",
      "Evitación cognitiva=Preocuparse con palabras para alejar las imágenes más perturbadoras",
      "Metacreencias=Ideas sobre la propia preocupación, como «me protege» o «no puedo pararla»",
      "Evitación del contraste=Preferir un malestar constante a que una mala noticia pille en calma",
      "Conducta de seguridad=Precaución que alivia y evita comprobar que el peligro no llega",
      "Dugas et al. (1998)=Situaron el no soportar la duda en el centro de la ansiedad generalizada"
    ],
    g: [
      "La sensibilidad a la ansiedad la describieron Reiss y ___.|McNally|Rayner|Kozak",
      "La propuesta de que preocuparse sirve para evitar imágenes perturbadoras es de ___.|Borkovec|Wells|Salkovskis",
      "Las conductas de seguridad alivian a corto plazo y ___ el miedo a largo plazo.|mantienen|eliminan|reducen",
      "La intolerancia a la incertidumbre se considera ___, porque aparece en varios trastornos.|transdiagnóstica|asintomática|hereditaria",
      "Pensar «preocuparme me protege» es una ___ que anima a seguir preocupándose.|metacreencia|compulsión|rumiación"
    ],
    tf: [
      "La sensibilidad a la ansiedad es la tendencia estable a sentir ansiedad en muchas situaciones.|F|Eso es el rasgo. La sensibilidad es el temor a lo que puedan significar los síntomas de ansiedad.",
      "Ponerse el cinturón no es una conducta de seguridad en sentido clínico, porque el peligro existe y la medida lo reduce.|V",
      "Creer que preocuparse sirve es uno de los procesos que incluye el modelo de Dugas.|V",
      "La correlación entre la intolerancia a la incertidumbre y los síntomas demuestra que la primera los causa.|F|Una correlación no demuestra cuál causa la otra. Puede que en parte sea un componente de la ansiedad."
    ],
    q: [
      "Vera deja el café porque cree que, si le tiemblan las manos, acabará perdiendo la razón. ¿Qué vulnerabilidad muestra?|Sensibilidad a la ansiedad|Intolerancia a la incertidumbre|Evitación del contraste|Teme lo que pueda significar un síntoma de ansiedad. La intolerancia a la incertidumbre es no soportar la duda.",
      "Elías mira el correo cada cinco minutos. Una mala noticia es improbable, pero no aguanta no saber. ¿Qué concepto encaja mejor?|Intolerancia a la incertidumbre|Sensibilidad a la ansiedad|Evitación del contraste|Lo que no tolera es que lo negativo siga siendo posible. Comprobar alivia, pero solo hasta la siguiente duda.",
      "Jimena prefiere vivir en tensión: así, dice, ningún disgusto la pillará relajada. ¿Qué proceso describe?|Evitación del contraste|Evitación cognitiva|Conducta de seguridad|Newman et al. (2013) describen esa preferencia por un malestar constante frente al golpe por sorpresa.",
      "¿Por qué llevar siempre agua mantiene el miedo a desmayarse?|Porque se le atribuye que no pase nada|Porque aumenta el riesgo de desmayo|Porque recuerda el susto que lo originó|La persona cree que no se desmayó gracias al agua, y la predicción temida queda sin comprobar."
    ],
    inc: [
      "Sobre las conductas de seguridad|Son precauciones que reducen un peligro real|Alivian en el momento y mantienen el miedo|Impiden comprobar si ocurriría lo temido|Una precaución sensata reduce un peligro que existe. La conducta de seguridad responde a una catástrofe temida."
    ],
    seq: [],
    cls: [
      "¿Qué proceso muestra?|Intolerancia a la incertidumbre: no aguantar diez minutos sin saber de un hijo; no soportar que algo malo sea posible|Sensibilidad a la ansiedad: creer que el mareo acabará en desmayo; ver en la falta de concentración un anuncio de locura|Conducta de seguridad: llevar siempre una pastilla en el bolsillo; sentarse junto a la salida"
    ] },
  { t: "Genes, cerebro e historia personal",
    tip: "La herencia de la ansiedad es moderada, repartida entre muchas regiones del genoma y compartida en buena parte con la depresión. La heredabilidad describe diferencias en una población, no la parte genética de una persona. La amígdala no es el centro del miedo: la experiencia consciente requiere redes corticales (LeDoux y Pine, 2016). Barlow integró todo en la triple vulnerabilidad.",
    v: [
      "Heredabilidad=Parte de las diferencias entre personas de una población asociada a los genes",
      "Odds ratio=Compara probabilidades relativas de dos grupos, y 1 indica que no hay diferencia",
      "Ruta rápida=Vía tosca que va del tálamo a la amígdala",
      "Ruta lenta=Vía más precisa hacia la amígdala, que pasa por la corteza",
      "GABA=Neurotransmisor cuyo efecto potencian las benzodiacepinas",
      "Vulnerabilidad biológica general=Temperamento que reacciona con más intensidad, en parte heredado",
      "Vulnerabilidad psicológica general=Sensación temprana de que lo importante escapa al propio control",
      "Vulnerabilidad psicológica específica=Haber aprendido a qué temer, como el juicio de los demás"
    ],
    g: [
      "La triple vulnerabilidad es un modelo integrador de ___.|Barlow|Rachman|Borkovec",
      "Según LeDoux y Pine, la experiencia consciente de tener miedo requiere además redes ___.|corticales|talámicas|medulares",
      "Las benzodiacepinas son ___ que potencian el efecto del GABA.|fármacos|neurotransmisores|hormonas",
      "Los estudios del genoma hallan un gran solapamiento de la ansiedad con la depresión y el ___.|neuroticismo|autismo|insomnio",
      "La heredabilidad estimada es ___ en el pánico que en la ansiedad generalizada.|mayor|menor|igual"
    ],
    tf: [
      "Una heredabilidad de 0,43 significa que el 43 % del pánico de una persona es genético.|F|Se refiere a las diferencias entre personas de una población, no al problema de una persona concreta.",
      "La amígdala fabrica por sí sola la experiencia de tener miedo.|F|Detecta amenazas y organiza respuestas defensivas, pero la experiencia consciente necesita redes corticales.",
      "Lo que se hereda parece ser una sensibilidad amplia, no un diagnóstico concreto.|V",
      "En el metaanálisis de Etkin y Wager, la ínsula aparecía más activa junto a la amígdala en varios trastornos.|V"
    ],
    q: [
      "Mateo salta al ver una cuerda en el camino y un instante después comprueba que no es una serpiente. ¿Qué explica el salto?|La ruta del tálamo a la amígdala|La ruta que pasa por la corteza|La vulnerabilidad específica|La ruta rápida y tosca prepara la respuesta antes de que la vía cortical, más precisa, identifique el objeto.",
      "Daniela creció viendo a su madre alarmarse por cualquier mareo y hoy teme los suyos. ¿Qué vulnerabilidad de Barlow ilustra?|La psicológica específica|La psicológica general|La biológica general|Ha aprendido a qué temer, en este caso a las sensaciones del cuerpo.",
      "Los familiares de primer grado presentan una odds ratio de entre 4 y 6. ¿Qué indica ese dato?|Una agregación familiar clara|Que la mayoría enfermará|Que los genes son la causa única|Un valor de 1 sería ausencia de diferencia. No significa que la mayoría de los hijos vaya a tener el trastorno.",
      "Si LeDoux y Pine tienen razón, ¿por qué un fármaco eficaz en ratas podría no quitar el miedo en personas?|Porque defensa y miedo sentido son distintos|Porque la amígdala humana no detecta amenazas|Porque las personas carecen de ruta rápida|El fármaco puede reducir las respuestas defensivas sin cambiar la experiencia consciente. Es una cuestión en debate."
    ],
    inc: [
      "Sobre la triple vulnerabilidad|Culpa a los padres de causar la ansiedad|El riesgo es mayor donde coinciden las tres|La parte biológica es en parte heredada|El modelo no culpa ni condena: tener una vulnerabilidad no equivale a tener un trastorno, y lo aprendido se puede revisar."
    ],
    seq: [],
    cls: [
      "Las tres vulnerabilidades de Barlow|Biológica general: sobresaltarse con facilidad desde la infancia; temperamento muy reactivo|Psicológica general: crecer con cambios sin aviso; sentir que nada depende de uno|Psicológica específica: aprender a temer las palpitaciones; aprender a temer el juicio ajeno"
    ] }
] },
{ n: 7, t: "Pánico, agorafobia y fobias", cap: 2, pir: "alta", mods: [
  { t: "Un mapa con cifras",
    tip: "Los trastornos de ansiedad comparten miedo desproporcionado, evitación y una vida que se estrecha. El DSM-5-TR los ordena por la edad habitual de inicio, y el TOC y el TEPT ya no están en el grupo. Son los trastornos mentales más frecuentes y se tratan poco. Antes de comparar dos prevalencias hay que mirar a quién se preguntó y con qué instrumento.",
    v: [
      "Núcleo común=Miedo desproporcionado, alguna forma de evitación y una vida que se estrecha",
      "Orden del DSM-5-TR=Según la edad a la que suelen empezar los trastornos",
      "6B00 a 6B06=Códigos de la CIE-11 para los siete trastornos de ansiedad principales",
      "Mediana de inicio=Edad que deja la mitad de los casos antes y la otra mitad después",
      "Solmi et al. (2022)=Reunieron 192 estudios sobre cuándo empiezan los trastornos mentales",
      "Ansiedad crónica declarada=Dato de una encuesta de salud, no un diagnóstico de entrevista",
      "Inicio del pánico=Mediana hacia los 25–27 años",
      "Inicio de la ansiedad generalizada=Mediana hacia los 30–35 años"
    ],
    g: [
      "Entre las fobias, el pánico y la ansiedad generalizada, el inicio mediano más tardío es el de ___.|la ansiedad generalizada|el trastorno de pánico|las fobias",
      "El DSM-5-TR ordena los trastornos de ansiedad según la ___ habitual de inicio.|edad|causa|gravedad",
      "Las mujeres presentan trastornos de ansiedad alrededor del ___ que los hombres.|doble|triple|cuádruple",
      "Según la OMS, recibe algún tratamiento algo más de ___ de quienes lo necesitan.|una cuarta parte|la mitad|tres cuartas partes",
      "Una encuesta sobre ansiedad crónica recoge lo que la gente ___, no un diagnóstico.|declara|oculta|evita"
    ],
    tf: [
      "Que un estudio dé un 7,3 % y otro posterior un 4,4 % demuestra que la ansiedad ha disminuido.|F|Las cifras proceden de métodos distintos, así que no pueden leerse como una bajada.",
      "El mutismo selectivo figura entre los trastornos de ansiedad del DSM-5-TR.|V",
      "La mayor frecuencia en mujeres se debe a una causa biológica bien establecida.|F|No hay una causa única: se barajan factores biológicos, violencias, carga de cuidados y educación.",
      "Si la mediana de inicio de un trastorno es de 26 años, la mitad de los casos empezó antes de esa edad.|V"
    ],
    q: [
      "Olga compara un 6,6 % de ansiedad crónica declarada en España con un 4,4 % mundial de trastornos y concluye que aquí hay más enfermos. ¿Qué falla?|Las cifras no miden lo mismo|La cifra mundial incluye el TOC|La encuesta excluye a las mujeres|Una recoge lo que la gente declara en una encuesta, y la otra estima personas con un trastorno.",
      "¿Qué trastornos tienen una mediana de inicio más temprana?|Fobias, separación y ansiedad social|Pánico, fobias y ansiedad generalizada|Ansiedad generalizada y pánico|Empiezan hacia los 8–13 años. El pánico lo hace a los 25–27, y la ansiedad generalizada, a los 30–35.",
      "¿Qué par de cuadros queda fuera de los trastornos de ansiedad en el DSM-5-TR?|El TOC y el TEPT|El pánico y la agorafobia|El mutismo y la separación|Desde 2013, el trastorno obsesivo-compulsivo y el de estrés postraumático tienen capítulos propios.",
      "¿Qué concluyeron Bandelow y Michaelis (2015) sobre la evolución de la prevalencia?|No hallaron pruebas de un cambio real|Detectaron un aumento real y continuo|Observaron un descenso en las mujeres|Su revisión es anterior a la pandemia, que sí se asoció después a un aumento estimado."
    ],
    inc: [
      "Sobre las cifras de los trastornos de ansiedad|La mayoría de los casos recibe tratamiento|Son los trastornos mentales más frecuentes|La pandemia se asoció a un aumento estimado|Según la OMS (2025), solo el 27,6 % de quienes necesitan ayuda recibe algún tratamiento."
    ],
    seq: [],
    cls: [
      "Edad mediana de inicio|Hacia los 8–13 años: fobias; ansiedad por separación; ansiedad social|Hacia los 25–27 años: trastorno de pánico|Hacia los 30–35 años: ansiedad generalizada"
    ] },
  { t: "Cuando la alarma salta sola",
    tip: "Una crisis de pánico alcanza su máximo en minutos y reúne al menos cuatro síntomas de trece, pero no es un trastorno. El trastorno de pánico exige crisis inesperadas repetidas y, después, al menos un mes de preocupación o de cambios de conducta. El mes no es la duración de la crisis. Destacan la exposición interoceptiva y el formato presencial (Pompoli et al., 2018).",
    v: [
      "Crisis de pánico=Oleada brusca de miedo o malestar que llega a su máximo en minutos",
      "Síntomas de la crisis=Al menos cuatro de una lista de trece, la mayoría corporales",
      "Crisis esperada=La que tiene un desencadenante claro",
      "Crisis inesperada=La que parece venir de la nada",
      "Crisis nocturna=La que despierta a la persona",
      "Trastorno de pánico=Crisis inesperadas repetidas y, después, un mes de preocupación o cambios de conducta",
      "Exposición interoceptiva=Provocar a propósito las sensaciones temidas para ver que no son peligrosas",
      "Causas médicas que lo imitan=Arritmias, asma, hipertiroidismo o hipoglucemia"
    ],
    g: [
      "El mes que exige el trastorno de pánico se refiere a lo que ocurre ___ las crisis.|tras|durante|ante",
      "La crisis de pánico alcanza su máximo en cuestión de ___.|minutos|horas|días",
      "El trastorno de pánico exige que las crisis ___ se repitan.|inesperadas|esperadas|nocturnas",
      "En una crisis de pánico el desmayo es raro, porque la tensión arterial tiende a ___.|subir|bajar|oscilar",
      "Girar en una silla para marearse a propósito es un ejemplo de exposición ___.|interoceptiva|imaginada|virtual"
    ],
    tf: [
      "Haber tenido una crisis de pánico equivale a tener un trastorno de pánico.|F|La crisis puede darse en una depresión, en una fobia o sin diagnóstico. El trastorno exige repetición y un mes posterior.",
      "Una persona con fobia a los perros puede tener una crisis de pánico esperada al ver uno.|V",
      "Una sola crisis de pánico predijo otros trastornos posteriores en el estudio internacional de 2016.|F|Se asociaron a otros trastornos las crisis repetidas. Una sola crisis no los predijo.",
      "El exceso de cafeína o la abstinencia de una sustancia pueden parecerse mucho al pánico.|V"
    ],
    q: [
      "Gonzalo tuvo una única crisis inesperada hace un año. No le preocupa repetirla y no ha cambiado nada en su vida. ¿Qué cabe concluir?|Tuvo una crisis, no un trastorno|Tiene un trastorno de pánico leve|Tiene agorafobia sin pánico previo|Faltan la repetición de crisis inesperadas y el mes de preocupación o de cambios de conducta.",
      "Inés ha sufrido cuatro crisis inesperadas y desde hace seis semanas evita las cuestas y el café por miedo a otra. Se han descartado causas médicas. ¿Qué encaja mejor?|Trastorno de pánico|Ansiedad generalizada|Fobia específica|Hay crisis inesperadas repetidas y más de un mes de cambios de conducta para evitar otra.",
      "Según de Jonge et al. (2016), ¿cuántas personas con alguna crisis de pánico cumplen el trastorno?|Algo más de una de cada diez|Aproximadamente una de cada dos|Al menos nueve de cada diez|Fue el 12,8 %. La crisis aislada es mucho más frecuente que el trastorno.",
      "¿Qué componentes dieron mejor resultado en el pánico según Pompoli et al. (2018)?|Exposición interoceptiva y formato presencial|Relajación muscular y formato presencial|Exposición interoceptiva y realidad virtual|La relajación muscular y los componentes virtuales rindieron menos en el trastorno de pánico."
    ],
    inc: [
      "Sobre la crisis de pánico|Su diagnóstico exige que dure al menos un mes|Puede aparecer también en una depresión|Puede despertar a la persona mientras duerme|El mes pertenece al trastorno y mide lo que ocurre después. La crisis alcanza su máximo en minutos."
    ],
    seq: [],
    cls: [
      "¿Crisis o trastorno?|Crisis de pánico: máximo en minutos; al menos cuatro de trece síntomas; puede darse sin diagnóstico|Trastorno de pánico: crisis inesperadas repetidas; al menos un mes de preocupación por otra"
    ] },
  { t: "Lugares de los que cuesta salir",
    tip: "La agorafobia no es miedo a los espacios abiertos, sino a no poder escapar o no recibir ayuda si aparece un malestar. El DSM-5-TR pide al menos dos de cinco tipos de situación y, como orientación, seis meses. Desde 2013 es un diagnóstico independiente del pánico. Se trata con exposición en vivo pactada, reduciendo poco a poco las señales de seguridad.",
    v: [
      "Agorafobia=Miedo a situaciones de las que sería difícil escapar o recibir ayuda",
      "Situaciones agorafóbicas=Transporte, espacios abiertos, sitios cerrados, multitudes y estar fuera solo",
      "Número mínimo de situaciones=Dos de los cinco tipos que recoge el DSM-5-TR",
      "Ágora=Plaza griega que da nombre al cuadro y despista sobre su significado",
      "Diagnóstico independiente=Condición de este cuadro desde 2013, haya o no crisis de pánico",
      "Señal de seguridad=Objeto o persona que alivia e impide comprobar que no hacía falta",
      "Exposición en vivo=Volver a lo evitado de manera pactada y repetida",
      "Fobia situacional=Lo más probable cuando solo se temen los ascensores"
    ],
    g: [
      "La agorafobia exige miedo o ansiedad en al menos ___ de los cinco tipos de situación.|dos|tres|cuatro",
      "El núcleo de la agorafobia es el temor a no poder escapar o a no recibir ___.|ayuda|aprobación|afecto",
      "En la exposición en vivo, la compañía y los objetos «por si acaso» se van ___.|reduciendo|aumentando|alternando",
      "Como orientación, la agorafobia se mantiene durante ___ o más.|seis meses|un mes|tres meses",
      "Dejar de ir al supermercado por falta de fuerzas y de ganas, sin temer nada, obliga a valorar una ___.|depresión|agorafobia|fobia"
    ],
    tf: [
      "Un vagón de metro y un ascensor lleno son situaciones agorafóbicas típicas.|V",
      "La agorafobia es un subtipo del trastorno de pánico.|F|Desde el DSM-5 es un diagnóstico independiente. Puede aparecer con pánico o sin él.",
      "Si una persona cumple los criterios de agorafobia y de trastorno de pánico, se diagnostican los dos.|V",
      "Lo más útil para ayudar a quien tiene agorafobia es dejar de acompañarla de un día para otro.|F|Acompañar siempre confirma que no puede sola, pero cortar de golpe tampoco ayuda. Se pactan los pasos."
    ],
    q: [
      "Hace un año que Paula dejó el tren, el cine y las colas por si se marea y nadie puede ayudarla. Nunca ha tenido crisis de pánico. ¿Qué encaja mejor?|Agorafobia|Trastorno de pánico|Fobia situacional|Teme varias situaciones por la dificultad de escapar o recibir ayuda. No se exige historia de pánico.",
      "Tomás no pisa el comedor de la empresa porque teme que los demás noten que le tiemblan las manos. ¿Hacia dónde apunta?|Ansiedad social|Agorafobia|Fobia específica|Lo que teme es el juicio ajeno, no quedarse sin salida ni sin ayuda.",
      "Varias personas evitan el mismo supermercado. ¿Qué orienta mejor el diagnóstico de cada una?|Lo que teme que ocurra allí|El tipo de lugar que evita|El tiempo que lleva evitándolo|Una misma evitación puede deberse a agorafobia, ansiedad social, fobia o depresión. La clave es el motivo.",
      "¿Qué duda deja intacta llevar siempre una pastilla en el bolso?|Si sin ella habría pasado algo|Si la pastilla hace su efecto|Si el lugar tenía otra salida|La persona atribuye la calma a la pastilla y no llega a comprobar que no hacía falta."
    ],
    inc: [
      "Sobre la agorafobia|Exige haber sufrido antes crisis de pánico|Incluye lugares cerrados como cines y tiendas|El alivio de evitar refuerza la evitación|Puede darse sin historia de pánico. Desde 2013 los dos diagnósticos son independientes."
    ],
    seq: [
      "Un plan de exposición al autobús|Dos paradas en compañía>Las mismas dos paradas con el acompañante esperando en destino>Trayecto completo a solas"
    ],
    cls: [
      "¿Qué motivo hay detrás de la evitación?|Agorafobia: marearse en la cola y no poder salir; no llegar al baño en un autobús|Ansiedad social: que noten el temblor de las manos; quedar mal al hablar con la cajera|Fobia específica: cruzarse con un perro atado; encontrarse una paloma"
    ] },
  { t: "Un miedo con nombre propio",
    tip: "La fobia específica es un miedo intenso y desproporcionado a algo concreto, que dura como orientación seis meses o más y causa malestar o interferencia. En la fobia a la sangre la respuesta es bifásica: suben el pulso y la tensión y después caen. Por eso se usa la tensión aplicada y no la relajación. En las demás, el componente mejor apoyado es la exposición, siempre pactada.",
    v: [
      "Fobia específica=Miedo desproporcionado y persistente a un objeto o una situación concretos",
      "Respuesta bifásica=Subida y caída posterior de la tensión y el pulso",
      "Tensión aplicada=Contraer grandes músculos ante los primeros avisos para evitar el desmayo",
      "Tipo entorno natural=Alturas, tormentas o agua",
      "Tipo situacional=Aviones, ascensores o túneles",
      "Tipo sangre-inyección-herida=Análisis, vacunas o curas",
      "Tipo «otra»=Atragantarse, vomitar o personajes disfrazados",
      "Sesión única prolongada=Formato de Öst que trabaja durante unas horas seguidas"
    ],
    g: [
      "La fobia a las alturas pertenece al tipo ___.|entorno natural|situacional|animal",
      "En la fobia a la sangre, el pulso y la tensión primero suben y después ___.|caen|se estabilizan|se aceleran",
      "La tensión aplicada la describieron ___ y Sterner.|Öst|Clark|Barlow",
      "En la tensión aplicada, entre contracciones se sueltan los músculos sin llegar a ___ del todo.|relajarse|cansarse|estirarse",
      "En conjunto, la realidad virtual rinde de forma ___ a la exposición en vivo en las fobias.|parecida|superior|inferior"
    ],
    tf: [
      "En la fobia a la sangre, la relajación es la técnica principal porque frena la activación inicial.|F|Puede facilitar la caída de tensión que lleva al desmayo. La técnica indicada es la tensión aplicada.",
      "Detestar las arañas no basta para diagnosticar una fobia específica.|V",
      "La ventaja de exponerse a la situación real frente a otras formas de exposición se perdía en el seguimiento.|V",
      "El desmayo es una respuesta típica de todas las fobias específicas.|F|Es propio de la fobia a la sangre, las inyecciones y las heridas. Casi todos los demás miedos aceleran el cuerpo."
    ],
    q: [
      "Raúl se desmaya al ver una herida y quiere poder vacunarse. ¿Qué técnica está indicada?|Tensión aplicada|Relajación muscular|Exposición interoceptiva|Contraer los grandes músculos ayuda a que la tensión no caiga. Se combina con una jerarquía de exposición.",
      "¿Cuándo debe empezar a contraer los músculos quien usa la tensión aplicada?|Con los primeros avisos de mareo|Al terminar del todo la extracción|Una vez recuperado del desmayo|Los primeros avisos marcan el inicio de la caída de tensión, que es lo que se quiere frenar.",
      "A Nicolás le asustan las palomas desde niño, pero el miedo apenas le hace sufrir ni ha cambiado su vida. ¿Qué falta para diagnosticar una fobia?|Malestar importante o interferencia|Que vea su miedo como excesivo|Un susto previo con una paloma|No se exige que la persona reconozca el exceso ni que recuerde un susto. Sí hace falta malestar o interferencia.",
      "¿Cuál de estos miedos corresponde al tipo situacional?|A los túneles|A las tormentas|A las alturas|Aviones, ascensores y túneles son situacionales. Las tormentas y las alturas son del entorno natural."
    ],
    inc: [
      "Sobre la exposición en las fobias|Consiste en obligar a acercarse a lo temido|Puede hacerse en una sesión única prolongada|Es el componente con mejor respaldo|Exponer no es obligar: se explica, se pacta y se planifica con la persona."
    ],
    seq: [
      "Una jerarquía para el miedo a los análisis|Ver fotos de una extracción>Visitar la sala sin pincharse>Sentarse con el brazal puesto>Hacerse el análisis en posición tumbada"
    ],
    cls: [
      "Tipos de fobia específica|Animal: perros; arañas; palomas|Entorno natural: alturas; tormentas; agua|Situacional: aviones; ascensores; túneles"
    ] }
] },
{ n: 8, t: "Preocuparse, exponerse, separarse", cap: 2, pir: "alta", mods: [
  { t: "Preocuparse por todo",
    tip: "El trastorno de ansiedad generalizada (TAG) es una preocupación excesiva y difícil de controlar sobre varios asuntos, la mayoría de los días durante al menos seis meses, con tres de seis síntomas en adultos y uno en la infancia. La rumiación mira al pasado, y la obsesión irrumpe y se intenta neutralizar. La terapia cognitivo-conductual es la opción psicológica con mejor respaldo a medio plazo.",
    v: [
      "Ansiedad generalizada=Preocupación excesiva y difícil de controlar durante seis meses o más",
      "Preocupación normal=Trata un problema concreto, se puede aparcar y suele acabar en una acción",
      "Rumiación=Pensamiento repetitivo sobre el pasado, la pérdida o los propios fallos",
      "Obsesión=Contenido intruso, a menudo extraño, que se intenta neutralizar",
      "Trastorno mixto ansioso-depresivo=Cuadro que recoge la CIE-11 (6A73) y no el DSM-5",
      "Síntomas asociados en adultos=Al menos tres de seis, como inquietud, cansancio o irritabilidad",
      "Síntomas asociados en la infancia=Basta con uno de los seis",
      "Diferencia estandarizada=Distancia entre los promedios de dos grupos, donde 0,5 es un efecto medio"
    ],
    g: [
      "En adultos, el TAG exige al menos ___ de los seis síntomas asociados.|tres|dos|cinco",
      "La rumiación depresiva mira sobre todo al ___, y la preocupación del TAG, al futuro.|pasado|presente|entorno",
      "La CIE-11 sitúa el trastorno mixto ansioso-depresivo entre los trastornos ___.|del estado de ánimo|de ansiedad|de adaptación",
      "Dentro de cada país, el TAG es más frecuente en la gente con ___ recursos.|menos|más|iguales",
      "La preocupación del TAG debe estar presente la mayoría de los días durante al menos ___.|seis meses|un mes|dos años"
    ],
    tf: [
      "En la infancia basta con uno de los síntomas asociados para el diagnóstico de TAG.|V",
      "El trastorno mixto ansioso-depresivo es un diagnóstico del DSM-5.|F|No figura en el DSM-5. Lo recoge la CIE-11 (6A73), entre los trastornos del estado de ánimo.",
      "El TAG es una preocupación algo mayor de lo normal que rara vez deteriora la vida.|F|La mitad de los casos del último año presentaba un deterioro grave en algún ámbito.",
      "La mayoría de las personas con TAG ha tenido además otro trastorno mental.|V"
    ],
    q: [
      "Sonia lleva ocho meses preocupada casi a diario por la salud, el dinero y el trabajo. No logra parar, duerme mal, está irritable y se cansa. ¿Qué sugiere?|Trastorno de ansiedad generalizada|Trastorno obsesivo-compulsivo|Preocupación normal algo elevada|Hay varios asuntos, falta de control, más de seis meses y tres síntomas asociados.",
      "Martín se repite durante horas, con culpa, que arruinó una relación hace años. ¿Qué tipo de pensamiento es?|Rumiación|Preocupación|Obsesión|Mira al pasado y a los propios fallos, con culpa. La preocupación apunta al futuro, y la obsesión es intrusa.",
      "Según Papola et al. (2024), ¿qué psicoterapia mantenía una ventaja clara en el TAG a los 3–12 meses?|Solo la cognitivo-conductual|Todas por igual y sin diferencias|Ninguna de las que se compararon|Fue la única que conservó una ventaja clara frente al tratamiento habitual, con un efecto medio.",
      "¿Qué separa mejor la preocupación normal de la del TAG?|La cantidad, el control y el precio|El contenido extraño de las ideas|La culpa por fallos del pasado|Preocuparse a veces sirve. Lo extraño es propio de la obsesión, y la culpa por el pasado, de la rumiación."
    ],
    inc: [
      "Sobre los criterios del TAG|Basta un mes de preocupación casi diaria|La preocupación abarca varios asuntos|Cuesta controlar la preocupación|El plazo es de al menos seis meses. El mes corresponde a la preocupación posterior a las crisis de pánico."
    ],
    seq: [],
    cls: [
      "¿Qué forma de darle vueltas es?|Preocupación del TAG: muchos asuntos cotidianos; en futuro, con «¿y si…?»|Rumiación: la pérdida y los propios fallos; tristeza o culpa por el pasado|Obsesión: contenidos intrusos y extraños; intento de neutralizar"
    ] },
  { t: "Miedo a la mirada ajena",
    tip: "En la ansiedad social se temen situaciones en las que otros pueden observar y juzgar. El modelo de Clark y Wells (1995) señala cuatro piezas que la mantienen: atención hacia dentro, imagen de uno mismo como observador, conductas de seguridad y repaso posterior. Se distingue de la timidez, la personalidad evitativa, el autismo y la agorafobia. La primera opción es la terapia cognitivo-conductual individual.",
    v: [
      "Ansiedad social=Miedo a situaciones en las que otros pueden observar y juzgar",
      "Solo actuación=Especificador para quien teme únicamente hablar o actuar ante un público",
      "Atención hacia dentro=Vigilar la propia voz y el rubor en plena conversación",
      "Imagen como observador=Verse desde fuera, torpe y rojo, y tomarlo por la realidad",
      "Repaso posterior=Revisar la escena en casa buscando fallos",
      "Taijin kyofusho=Temor descrito en Japón a molestar con la mirada, el olor o el aspecto",
      "Timidez=Rasgo que puede incomodar sin limitar la vida de forma importante",
      "Personalidad evitativa=Patrón más amplio y estable, con una visión de uno mismo como inferior"
    ],
    g: [
      "El modelo de las cuatro piezas que mantienen la ansiedad social es de Clark y ___.|Wells|Beck|Salkovskis",
      "En el autismo, la dificultad principal está en la ___ y no en el miedo al juicio.|comunicación|autoestima|separación",
      "Como orientación, la ansiedad social dura al menos ___.|seis meses|un mes|cuatro semanas",
      "Evitar la mirada o agarrar fuerte el vaso son conductas de ___.|seguridad|exposición|adaptación",
      "En el taijin kyofusho, la persona teme sobre todo ___ a los demás.|molestar|perder|decepcionar"
    ],
    tf: [
      "Las conductas de seguridad pueden hacer que quien tiene ansiedad social parezca distante.|V",
      "Para superar la ansiedad social basta con aumentar el contacto con otras personas.|F|La atención hacia dentro, las conductas de seguridad y el repaso impiden aprender del contacto. No basta con «salir más».",
      "La ansiedad social y el trastorno de la personalidad evitativa se solapan mucho.|V",
      "Los efectos de la terapia y de los fármacos en la ansiedad social se restan, porque se midieron contra el mismo rival.|F|La terapia se comparó con un placebo psicológico, y los fármacos, con una pastilla placebo."
    ],
    q: [
      "Sergio habla con un cliente pendiente de si le tiembla la voz y se pierde parte de lo que oye. ¿Qué pieza de Clark y Wells muestra?|Atención hacia dentro|Repaso posterior|Conducta de seguridad|Vigila sus propias señales en plena conversación y pierde información sobre lo que hace y dice el otro.",
      "Blanca conversa sin problemas con cualquiera, pero desde hace años sufre muchísimo al tocar el violín en público. ¿Qué encaja mejor?|Ansiedad social «solo actuación»|Trastorno de la personalidad evitativa|Fobia específica de tipo situacional|El miedo se limita a actuar ante un público, justo lo que señala ese especificador del DSM-5-TR.",
      "En terapia se propone conversar con conductas de seguridad y después sin ellas. ¿Qué se compara al final?|Lo que se temía con lo que pasó|El pulso inicial con el pulso final|Lo que se dijo con lo que se quería|Comprobar que el desastre temido no ocurre sin esas conductas es lo que ellas impedían aprender.",
      "Según Mayo-Wilson et al. (2014), ¿cuál es la mejor opción inicial en la ansiedad social?|Terapia cognitivo-conductual individual|Terapia cognitivo-conductual en grupo|Antidepresivos ISRS o IRSN de entrada|La terapia individual fue la mejor opción inicial. Los ISRS e IRSN también superaron a su placebo."
    ],
    inc: [
      "Sobre la ansiedad social|Su temor central es no poder escapar|Suele empezar en edades tempranas|Incluye el temor a que se note la ansiedad|No poder escapar o no recibir ayuda es el núcleo de la agorafobia. En la ansiedad social se teme el juicio ajeno."
    ],
    seq: [],
    cls: [
      "Piezas del modelo de Clark y Wells|Atención hacia dentro: vigilar la propia voz; estar pendiente del rubor|Conductas de seguridad: ensayar las frases; agarrar fuerte el vaso; evitar la mirada|Repaso posterior: revisar la escena en casa; buscar fallos ya cometidos"
    ] },
  { t: "Separarse, callar y otras causas",
    tip: "La ansiedad por separación exige al menos cuatro semanas en menores y, como orientación, seis meses en adultos, y puede empezar en la edad adulta. El mutismo selectivo dura al menos un mes, sin contar solo el primero de colegio, y obliga a comprobar que el niño conoce la lengua. Antes de poner nombre a un trastorno de ansiedad se descarta lo médico y lo tóxico.",
    v: [
      "Ansiedad por separación=Miedo excesivo para la edad a alejarse de las figuras de apego",
      "Mutismo selectivo=No hablar en ciertas situaciones pese a poder hacerlo en otras",
      "Separación en menores=Cuadro con un plazo mínimo de cuatro semanas",
      "Separación en adultos=Cuadro con un plazo orientativo de seis meses",
      "Ansiedad por consumo=Efecto de cafeína, estimulantes, cannabis o corticoides",
      "Ansiedad por abstinencia=Puede aparecer al dejar el alcohol o las benzodiacepinas",
      "Ansiedad por afección médica=Consecuencia fisiológica, por ejemplo, de un hipertiroidismo",
      "Regla de trabajo=Primero se descarta lo médico y lo tóxico, después se pone nombre al trastorno"
    ],
    g: [
      "Desde el DSM-5 se reconoce que la ansiedad por separación también puede empezar en la edad ___.|adulta|escolar|preescolar",
      "El mutismo selectivo se clasifica como un trastorno ___.|de ansiedad|del lenguaje|de conducta",
      "Antes de pensar en un mutismo hay que comprobar que el niño conoce la ___ del colegio.|lengua|rutina|normativa",
      "La pista principal de una ansiedad causada por sustancias es el ___ de los síntomas.|calendario|contenido|número",
      "En la infancia, está probado que la terapia cognitivo-conductual supera a ___.|la lista de espera|otras terapias activas|cualquier otra opción"
    ],
    tf: [
      "Tras un consumo mantenido, las benzodiacepinas no deben dejarse de golpe ni sin control médico.|V",
      "La ansiedad por separación es un diagnóstico exclusivo de la infancia.|F|También existe en adultos y, desde el DSM-5, puede empezar en esa etapa.",
      "Que coincidan el asma y la ansiedad demuestra que la segunda se debe a la primera.|F|No basta con que coincidan. Una persona con asma puede tener además una fobia.",
      "El mutismo selectivo mejora con pasos pequeños y empeora si se condiciona todo a que el niño hable.|V"
    ],
    q: [
      "Dani, de siete años, lleva cinco semanas sin querer ir al colegio por miedo a que a su abuela, que lo cría, le pase algo. ¿Cumple el plazo de la ansiedad por separación?|Sí, en menores bastan cuatro semanas|No, hacen falta al menos tres meses|No, hacen falta al menos seis meses|En menores el plazo es de cuatro semanas. Los seis meses son la orientación para adultos.",
      "Emilio está muy inquieto desde que empezó un tratamiento con corticoides hace dos semanas. ¿Qué hipótesis se explora primero?|Un efecto de la medicación|Un trastorno de ansiedad generalizada|Una ansiedad por separación tardía|El calendario apunta al fármaco. Primero se descarta lo médico y lo tóxico.",
      "Yasmin, de seis años, habla con soltura en casa, pero no en su colegio nuevo, donde se usa otra lengua. ¿Qué se valora primero?|Cuánto conoce la lengua del colegio|Si muestra oposición a la maestra|Si cumple ya un mes sin hablar|El silencio puede deberse a que aún no domina la lengua. Hay que descartarlo antes de hablar de mutismo.",
      "¿Qué plazo pide el mutismo selectivo?|Un mes, sin contar solo el primero de colegio|Seis meses, contando desde que empezó el curso|Cuatro semanas, aunque sean las primeras de colegio|Muchos niños callan mientras se adaptan, por lo que el primer mes de colegio no basta."
    ],
    inc: [
      "Sobre la ansiedad por separación en adultos|Justifica exigir la ubicación de la pareja|Se teme que a la otra persona le ocurra algo|Puede llevar a rechazar los viajes de trabajo|El miedo explica la angustia, pero no da derecho a controlar. Ante control o miedo en la pareja asesora el 016."
    ],
    seq: [
      "Pasos pequeños en un mutismo selectivo|Hablar con su madre en el aula vacía>Hablar con su madre con la maestra cerca>Hablar con la maestra"
    ],
    cls: [
      "Plazo de cada cuadro|Cuatro semanas o un mes: ansiedad por separación en menores; mutismo selectivo|Seis meses como orientación: ansiedad por separación en adultos; ansiedad social; agorafobia"
    ] },
  { t: "Parecidos, pero en otro capítulo",
    tip: "Desde 2013, el TOC, el TEPT y el estrés agudo tienen capítulos propios fuera de los trastornos de ansiedad. El estrés agudo dura de tres días a un mes y no detecta a la mayoría de quienes tendrán TEPT (Bryant, 2011). Para orientar el diagnóstico importa qué teme la persona, no qué evita: la sensación, el juicio, la separación, un objeto, un recuerdo o una duda.",
    v: [
      "TOC=Obsesiones y compulsiones, con capítulo propio desde 2013",
      "Compulsión=Conducta o acto mental repetido para aliviar el malestar",
      "TEPT=Cuadro organizado en torno a un recuerdo traumático que invade",
      "Trastorno de estrés agudo=Cuadro posterior a un trauma, de tres días a un mes de duración",
      "Trastorno de adaptación=Malestar ante un estresor identificable que no cumple otro diagnóstico",
      "Exposición con prevención de respuesta=Tratamiento psicológico de referencia del TOC",
      "Forma compleja del TEPT=Cuadro que distingue la CIE-11 con el código 6B41",
      "Tratamiento transdiagnóstico=Se dirige a procesos comunes a varios trastornos, como la evitación"
    ],
    g: [
      "El trastorno de estrés agudo dura entre tres días y ___.|un mes|tres meses|seis meses",
      "En la CIE-11, la reacción aguda al estrés ___ un trastorno.|no se considera|se clasifica como|se diagnostica como",
      "«¿Y si he atropellado a alguien sin darme cuenta?» apunta a ___ como motor del miedo.|una duda|un recuerdo|una sensación",
      "Un malestar intenso tras un despido, sin criterios de otro cuadro, orienta a un trastorno de ___.|adaptación|pánico|estrés agudo",
      "En el trastorno de estrés agudo ya no se exigen síntomas ___.|disociativos|intrusivos|evitativos"
    ],
    tf: [
      "La mayoría de las personas que acaban con TEPT había cumplido antes el diagnóstico de estrés agudo.|F|La mayoría no lo había cumplido (Bryant, 2011). No tenerlo no descarta un problema posterior.",
      "El trastorno de adaptación requiere un estresor identificable, que puede ser un divorcio.|V",
      "El DSM-5-TR incluye el TOC entre los trastornos de ansiedad.|F|Desde 2013 tiene un capítulo propio, igual que el TEPT. La ansiedad está presente, pero no lo define.",
      "En el TOC la introspección varía, y no todas las personas ven sus ideas como exageradas.|V"
    ],
    q: [
      "Lorena no usa la autopista porque allí tuvo un accidente y lo revive cada vez que pasa. ¿Qué motor orienta el diagnóstico?|El recuerdo, propio del TEPT|La sensación, propia del pánico|El objeto, propio de la fobia|Lo que mueve la evitación es un recuerdo traumático que invade, no la autopista en sí.",
      "Álvaro conduce, duda si ha golpeado a un ciclista y vuelve varias veces a comprobarlo. ¿Qué cuadro sugiere?|Trastorno obsesivo-compulsivo|Trastorno de ansiedad generalizada|Trastorno de estrés postraumático|El motor es la duda, y volver a comprobar funciona como compulsión. En el TAG preocupan muchos asuntos cotidianos.",
      "¿Qué requisito del TEPT desapareció en 2013?|Sentir temor, desesperanza u horror|Haber vivido un hecho traumático|Tener recuerdos del suceso que invaden|El acontecimiento traumático sigue siendo necesario, pero ya no se exige esa reacción emocional durante el suceso.",
      "Diez días después de un atraco, Rosa cumple el trastorno de estrés agudo. ¿Qué es correcto decirle?|Su riesgo de TEPT es apreciable, no seguro|Desarrollará un TEPT casi con toda seguridad|Su diagnóstico descarta que tenga un TEPT|Cumplirlo supone un riesgo apreciable, pero estar muy afectado al principio no condena a nadie."
    ],
    inc: [
      "Sobre el diagnóstico diferencial de la ansiedad|Lo decisivo es saber qué evita la persona|Es habitual que coincidan varios trastornos|La respuesta puede cambiar con el tiempo|Lo decisivo es qué teme. Una misma evitación, como no usar la autopista, puede tener motores muy distintos."
    ],
    seq: [],
    cls: [
      "¿Dónde lo sitúa el DSM-5-TR?|Entre los trastornos de ansiedad: mutismo selectivo; agorafobia; ansiedad por separación; fobia específica|En otro capítulo: TOC; TEPT; trastorno de estrés agudo"
    ] }
] }
);

// SAIMAP Psicología · Ansiedad y estrés · Unidades 9–12
window.COURSE.units.push(
{ n: 9, t: "Medir lo que no se ve", cap: 2, pir: "alta", mods: [
  { t: "Preguntar bien antes de medir",
    tip: "La entrevista va primero, porque decide qué merece la pena medir. Con ella se construye el análisis funcional: antecedentes, respuesta en los tres sistemas y consecuencias. Las entrevistas estructuradas ganan en acuerdo entre profesionales a cambio de tiempo y entrenamiento. La escala de Hamilton la puntúa el clínico, estima la gravedad y no diagnostica.",
    v: [
      "Análisis funcional=Ordena un episodio en antecedentes, respuesta y consecuencias para ver qué lo mantiene",
      "ADIS-5=Entrevista con preguntas y reglas fijadas, centrada en los trastornos de ansiedad",
      "SCID-5=Entrevista que recorre los diagnósticos del DSM-5",
      "MINI=Entrevista diagnóstica más breve que la ADIS-5 y la SCID-5",
      "Escala de Hamilton=Catorce ítems que puntúa el clínico para estimar la gravedad de la ansiedad",
      "Entrevista libre=Se adapta a la persona, pero dos profesionales pueden concluir cosas distintas",
      "Antecedentes=Lo que precede al episodio, como recibir la convocatoria de una reunión",
      "Alivio inmediato=Consecuencia a corto plazo que mantiene la evitación"
    ],
    g: [
      "Saber qué ha ___ la persona suele revelar la gravedad mejor que preguntarle cuánta ansiedad tiene.|dejado de hacer|sentido en el cuerpo|pensado a solas",
      "Las entrevistas estructuradas aumentan el ___ entre profesionales, a cambio de tiempo y entrenamiento.|acuerdo|contraste|desajuste",
      "En la escala de Hamilton para la ansiedad, los síntomas ___ pesan mucho en la puntuación.|corporales|cognitivos|interpersonales",
      "Antes de concluir que es ansiedad, se descarta una causa médica o por ___.|sustancias|aprendizaje|herencia",
      "Una buena entrevista empieza con preguntas ___ y después se va concretando.|abiertas|cerradas|puntuadas"
    ],
    tf: [
      "Preguntar con calma por las ideas de suicidio puede dar la idea a quien no la tenía.|F|Preguntarlo con calma no da la idea y permite ayudar. Si hay riesgo, el 024 atiende la conducta suicida.",
      "El efecto de un fármaco o una enfermedad física pueden subir la puntuación en la escala de Hamilton.|V",
      "La escala de Hamilton para la ansiedad es un autoinforme que el paciente rellena antes de la entrevista.|F|No la rellena el paciente: la puntúa el clínico después de la entrevista.",
      "Dormir mal y estar en alerta puede ser la reacción esperable a un desahucio o a una situación de violencia.|V"
    ],
    q: [
      "Ante cada cena de empresa, Gonzalo piensa «diré una tontería», suda y avisa de que está enfermo. Se queda tranquilo, pero la siguiente cena le asusta más. ¿Qué mantiene la evitación?|El alivio que siente al no ir|El sudor que nota antes de ir|El aviso de la próxima cena|La consecuencia inmediata, el alivio, refuerza el no ir. A la larga aumenta el miedo a la siguiente cena.",
      "¿Qué instrumento, puntuado por el clínico, sirve para seguir la gravedad de la ansiedad durante un tratamiento?|La HAM-A|El STAI-Rasgo|La SCID-5|La escala de Hamilton o HAM-A mide la gravedad y sirve para seguir los cambios. El STAI es un autoinforme y la SCID-5 recorre diagnósticos.",
      "Descartadas las causas médicas y las sustancias, ¿qué pregunta ayuda más a diferenciar un trastorno de ansiedad de otro?|Qué teme que ocurra|Cuánta ansiedad siente|Cuántas horas duerme|El contenido del miedo orienta el diagnóstico diferencial. La intensidad o el sueño informan de la gravedad, no del tipo.",
      "¿Qué se gana y qué se paga al pasar de una entrevista libre a una estructurada?|Más acuerdo, con más tiempo|Más flexibilidad, con menos acuerdo|Más rapidez, con menos entrenamiento|Fijar preguntas y reglas de decisión aumenta el acuerdo, pero exige tiempo y entrenamiento."
    ],
    inc: [
      "Sobre la evaluación inicial de la ansiedad|La escala de Hamilton establece el diagnóstico|La entrevista decide qué merece la pena medir|Conviene explorar si la acompaña una depresión|La escala de Hamilton estima la gravedad y ayuda a seguir los cambios. El diagnóstico se apoya en la entrevista."
    ],
    seq: [
      "Orden de las decisiones al evaluar la ansiedad|Descartar una causa médica o por sustancias>Preguntar qué teme para diferenciar entre trastornos>Buscar lo que la acompaña, sobre todo la depresión"
    ],
    cls: [
      "Análisis funcional de una reunión temida|Antecedentes: domingo por la tarde; correo con el orden del día|Respuesta: «me quedaré en blanco»; nudo en el estómago; escribir que está enfermo|Consecuencias: alivio al no ir; más miedo a la siguiente; retraso en el trabajo"
    ] },
  { t: "Cuestionarios: qué mide cada uno",
    tip: "Dos cuestionarios de «ansiedad» pueden medir cosas distintas: el ISRA separa tres sistemas de respuesta, el STAI estado y rasgo, y el BAI reúne muchos síntomas corporales. La sensibilidad indica cuántas personas con el trastorno se detectan, y la especificidad, cuántas sin él se descartan bien. Ninguna de las dos dice qué probabilidad de tenerlo hay tras un positivo, que depende también de la prevalencia. Un cribado positivo es una razón para entrevistar, no un diagnóstico.",
    v: [
      "GAD-7=Cuestionario breve para cribar síntomas de ansiedad generalizada",
      "STAI=Separa la ansiedad estado de la ansiedad rasgo",
      "BAI=Gravedad de los síntomas, muchos de ellos corporales, más cerca del pánico",
      "ISRA=Inventario español con tres sistemas de respuesta y cuatro tipos de situación",
      "PSWQ=Evalúa la tendencia a preocuparse y se centra en lo cognitivo",
      "ASI-3=Mide el miedo a las propias sensaciones de ansiedad",
      "Sensibilidad=Proporción de personas con el trastorno que la prueba detecta",
      "Especificidad=Proporción de personas sin el trastorno que la prueba descarta bien"
    ],
    g: [
      "Por el peso de los síntomas corporales, el ___ se acerca más al pánico que a la preocupación.|BAI|PSWQ|GAD-7",
      "En pacientes con una enfermedad física, la ___ evalúa ansiedad y depresión evitando los síntomas somáticos.|HADS|LSAS|PDSS",
      "Con la misma sensibilidad y especificidad, el acierto de los positivos mejora cuando la prevalencia ___.|aumenta|disminuye|se desconoce",
      "Si solo el 7 % de un grupo tiene el trastorno, la mayoría de los positivos del GAD-7 son ___.|falsas alarmas|casos graves|casos ocultos",
      "Además de los tres sistemas de respuesta, el ISRA puntúa situaciones de evaluación, interpersonales, ___ y cotidianas.|fóbicas|laborales|sanitarias"
    ],
    tf: [
      "La escala de rasgo del STAI se relaciona casi igual con la depresión que con la ansiedad.|V",
      "Una sensibilidad del 89 % significa que el 89 % de quienes dan positivo tiene el trastorno.|F|Significa que detecta al 89 % de quienes tienen el trastorno. El acierto de los positivos depende también de la prevalencia.",
      "Si el trastorno es poco frecuente en el grupo, un GAD-7 negativo informa con más seguridad que uno positivo.|V",
      "La escala de estado del STAI recoge la tendencia estable a reaccionar con ansiedad.|F|Esa tendencia estable es el rasgo. El estado es cómo se encuentra la persona en un momento dado."
    ],
    q: [
      "En un cribado del centro de salud, Vera obtiene un 13 en el GAD-7. ¿Cuál es el paso siguiente?|Hacerle una entrevista|Diagnosticar ansiedad generalizada|Descartarlo como falsa alarma|Supera el corte de 10, así que es un cribado positivo. Obliga a entrevistar, pero no diagnostica ni se descarta sin más.",
      "Se aplica el GAD-7 en población general y después en una consulta especializada, donde el trastorno es mucho más frecuente. ¿Qué cambia?|El acierto de los positivos|La sensibilidad de la prueba|El contenido que se evalúa|Con más prevalencia, una parte mayor de los positivos tiene de verdad el trastorno, aunque la prueba sea la misma.",
      "Para planificar un tratamiento, una psicóloga quiere saber si en su paciente predomina lo cognitivo, lo fisiológico o lo motor. ¿Qué cuestionario elige?|El ISRA|El STAI|El BAI|El ISRA lleva al papel la triple respuesta. El STAI separa estado y rasgo, y el BAI mide la gravedad de los síntomas.",
      "Un cuestionario da negativo en casi todas las personas que no tienen el trastorno. ¿Qué propiedad describe esto?|Una alta especificidad|Una alta sensibilidad|Una alta prevalencia|Descartar bien a quienes no lo tienen es especificidad. Detectar a quienes sí lo tienen es sensibilidad."
    ],
    inc: [
      "Sobre el cribado de la ansiedad|El corte de 10 del GAD-7 es el único que da buenos resultados|Cribar solo tiene sentido si después alguien entrevista y trata|Una depresión puede elevar la puntuación en un test de ansiedad|El corte no es sagrado: también se hallaron buenos resultados con 8, parecidos a los de cualquier corte entre 7 y 10."
    ],
    seq: [],
    cls: [
      "Foco del cuestionario|Ansiedad social: LSAS; SPIN|Pánico y miedo a las sensaciones: PDSS; ASI-3|Infancia y adolescencia: SCAS; RCADS"
    ] },
  { t: "Observar, registrar y mirar el cuerpo",
    tip: "El autorregistro recoge cada episodio poco después de que ocurra, aunque observarse cambia la conducta (reactividad). La observación es la mejor vía para la parte motora, y su versión más usada en ansiedad es la prueba de evitación conductual. Las medidas corporales indican activación, no qué emoción la causa. Si las medidas no coinciden, ninguna manda: la discrepancia se investiga.",
    v: [
      "Autorregistro=La persona anota cada episodio poco después de que ocurra",
      "SUD=Escala de Wolpe de 0 a 100 para puntuar la ansiedad que siente uno mismo",
      "Reactividad=Cambio de la conducta por el hecho de observarla o anotarla",
      "Observación directa=El profesional está presente mientras ocurre la conducta",
      "Observación indirecta=Trabaja con grabaciones o con lo que ha visto otra persona",
      "Prueba de evitación conductual=Medir hasta dónde se acerca alguien a lo que teme",
      "Conductancia de la piel=Señal que aumenta con el sudor e indica activación",
      "Discordancia=Falta de acuerdo entre lo que se siente, lo que se hace y lo que marca el cuerpo"
    ],
    g: [
      "La escala de 0 a 100 de Wolpe permite comparar a una persona con ___.|ella misma|otro paciente|la población",
      "La tensión muscular se registra mediante ___.|electromiografía|conductancia|electrocardiograma",
      "La observación es la mejor forma de evaluar la respuesta ___.|motora|cognitiva|fisiológica",
      "Las medidas psicofisiológicas no son ___, porque el pulso también sube con alegría o con un café.|específicas|objetivas|cuantificables",
      "Quien teme sus palpitaciones y mira el pulso sin parar lo usa como conducta de ___.|seguridad|exposición|afrontamiento"
    ],
    tf: [
      "El autorregistro llega a momentos privados que ningún observador puede presenciar.|V",
      "Ya existe una prueba biológica que permite diagnosticar los trastornos de ansiedad.|F|Hoy no existe ninguna. Las señales del cuerpo indican activación, no un diagnóstico.",
      "Si alguien dice estar aterrado y su pulso es normal, lo más probable es que no diga la verdad.|F|Es discordancia entre sistemas de respuesta, no una mentira.",
      "Cuando participan varios observadores, hay que comprobar que sus registros coinciden.|V"
    ],
    q: [
      "Paloma empieza a apuntar cada cigarrillo que fuma cuando está nerviosa. A la semana fuma menos, sin haberlo decidido. ¿Qué lo explica?|La reactividad|La discordancia|La especificidad|Observar y anotar la propia conducta la modifica. La discordancia es la falta de acuerdo entre sistemas de respuesta.",
      "A Lucas, que teme a las palomas, se le pide que se acerque a una jaula hasta donde quiera. ¿Qué se anota, además del miedo que siente?|La distancia y el tiempo|El pulso y la sudoración|Los recuerdos y los sueños|Es la prueba de evitación conductual, que registra la distancia, el tiempo y el miedo.",
      "Una pulsera avisa a su dueño de que tiene «estrés». ¿Qué ha detectado en realidad?|Activación corporal|Un trastorno de ansiedad|Una emoción desagradable|El cuerpo se activa por miedo, por alegría, por un café o por subir escaleras. La señal no indica la causa.",
      "El cuestionario de una paciente indica mucho miedo, pero en la prueba de acercamiento apenas evita. ¿Qué debe hacer el evaluador?|Investigar la discrepancia|Quedarse con la conducta|Quedarse con el cuestionario|Ninguna medida manda sobre las demás. La falta de acuerdo es información que conviene explorar."
    ],
    inc: [
      "Sobre las vías de evaluación|La curva de la piel identifica qué emoción se siente|La memoria resume mal lo ocurrido en las últimas semanas|El laboratorio no reproduce del todo la vida diaria|La conductancia indica activación, pero no qué emoción la causa."
    ],
    seq: [],
    cls: [
      "Vía de evaluación|Autorregistro: anotar situación y pensamiento; apuntar uno mismo el episodio poco después|Observación: prueba de evitación conductual; definir qué se mira y cómo se cuenta|Psicofisiología: conductancia de la piel; variabilidad de la frecuencia cardiaca"
    ] },
  { t: "Poner número al estrés y al desgaste",
    tip: "Cada enfoque del estrés tiene sus instrumentos: sucesos (SRRS), percepción (PSS), afrontamiento (COPE, CAE), condiciones del puesto (JCQ, ERI, FPSICO) y desgaste de la persona (MBI, CESQT). Medir solo a la persona dice quién está quemado, pero no por qué. La PSS no tiene punto de corte diagnóstico, y el cortisol no es un medidor individual de estrés.",
    v: [
      "SRRS=Escala de Holmes y Rahe que suma los sucesos vitales ocurridos",
      "PSS=Pregunta hasta qué punto la vida ha parecido imprevisible o incontrolable",
      "COPE=Instrumento que recoge las estrategias de afrontamiento",
      "JCQ=Evalúa las demandas y el control del puesto de trabajo",
      "ERI=Evalúa el equilibrio entre el esfuerzo y la recompensa",
      "FPSICO=Se emplea en España para evaluar los riesgos psicosociales del puesto",
      "MBI=Recoge los síntomas de desgaste de quien trabaja, no las condiciones del puesto",
      "CESQT=Mide el desgaste profesional e incluye la culpa"
    ],
    g: [
      "La PSS no tiene un punto de ___ diagnóstico, porque el estrés no es un trastorno.|corte|apoyo|partida",
      "Frente al MBI, el CESQT añade la ___ a la evaluación del desgaste.|culpa|ira|ansiedad",
      "En el pelo, un centímetro refleja aproximadamente el cortisol de un ___.|mes|día|año",
      "El cortisol en saliva se recoge varias veces y a horas fijas porque ___ a lo largo del día.|cambia|se acumula|se estabiliza",
      "Un MBI alto obliga a preguntar también por la ___, con la que se solapa el desgaste.|depresión|agorafobia|hostilidad"
    ],
    tf: [
      "El JCQ evalúa el esfuerzo y la recompensa, y el ERI, las demandas y el control.|F|Es al revés: el JCQ mide demandas y control, y el ERI, esfuerzo y recompensa.",
      "La PSS sirve para comparar grupos o para ver si una persona mejora.|V",
      "Una puntuación alta en el MBI equivale a un diagnóstico médico.|F|Indica desgaste, pero no es un diagnóstico médico. Obliga a seguir preguntando.",
      "Las escalas de contrariedades recogen molestias acumuladas, no la sensación de que la vida desborda.|V"
    ],
    q: [
      "Un hospital con muchas bajas pasa solo el CESQT a la plantilla. ¿Qué seguirá sin saber?|Por qué se han desgastado|Quiénes están desgastados|Si aparece culpa en el trabajo|El CESQT mira a la persona. Para conocer las causas hay que evaluar también los riesgos psicosociales del puesto.",
      "Un equipo quiere comprobar si, tras un programa, los estudiantes sienten que su vida es más controlable. ¿Qué instrumento encaja mejor?|La PSS|La SRRS|El CAE|La PSS mide la percepción. La SRRS cuenta sucesos, y el CAE, estrategias de afrontamiento.",
      "Greta ha tenido un año difícil, y su psicólogo quiere saber qué hace ante los problemas. ¿Qué instrumento elige?|El WCQ|La PSS|El ERI|El WCQ, como el COPE y el CAE, recoge estrategias de afrontamiento. La PSS mide percepción, y el ERI, el puesto.",
      "¿Por qué no aporta mucho una muestra aislada de cortisol para saber lo estresada que está una persona?|Porque no es un medidor individual|Porque solo puede medirse en el pelo|Porque apenas varía durante el día|El cortisol cambia a lo largo del día y no funciona como «medidor de estrés» de cada persona."
    ],
    inc: [
      "Sobre la medida del estrés laboral|El MBI evalúa los riesgos psicosociales del puesto|Conviene proteger el anonimato de la plantilla|El CoPsoQ-istas21 evalúa las condiciones del trabajo|El MBI evalúa a la persona. Los riesgos del puesto se miden con instrumentos como el FPSICO, el JCQ o el ERI."
    ],
    seq: [
      "Evaluación de una persona con palpitaciones|Descartar un problema cardiaco>Entrevistar>Pasar solo las medidas que aporten>Formular una hipótesis>Separar los objetivos de trabajo"
    ],
    cls: [
      "Qué evalúa el instrumento|El puesto: JCQ; ERI; CoPsoQ-istas21|El desgaste de la persona: MBI; CESQT|El afrontamiento: COPE; WCQ; CAE"
    ] }
] },
{ n: 10, t: "Anatomía de una emoción", cap: 3, pir: "alta", mods: [
  { t: "Qué es y qué no es una emoción",
    tip: "Una emoción es una respuesta breve y coordinada ante algo que importa a la persona, con cinco componentes: valoración, experiencia subjetiva, cambios corporales, expresión y tendencia a actuar. No siempre van a la par. Se distingue del humor, más largo y sin objeto claro, y del sentimiento, que es la experiencia consciente. Es más preciso hablar de emociones agradables y desagradables que de positivas y negativas.",
    v: [
      "Valoración=Interpretar lo que ocurre como amenaza, pérdida u otra cosa que importa",
      "Experiencia subjetiva=Componente de la emoción que consiste en lo que uno se nota",
      "Tendencia a actuar=Impulso que acompaña a la emoción, como querer llamar enseguida",
      "Humor=Estado afectivo más largo y menos intenso, sin un objeto claro",
      "Sentimiento=Experiencia consciente, lo que la persona nota y nombra",
      "Afecto=Término paraguas que reúne emoción, humor y sentimiento",
      "Temperamento=Tendencia estable a reaccionar de cierta manera",
      "Modelo circular=Propuesta de Russell con dos ejes, valencia y activación"
    ],
    g: [
      "En el modelo de Russell, la ___ indica si algo resulta agradable o desagradable.|valencia|activación|intensidad",
      "El aburrimiento combina desagrado y ___ activación.|poca|mucha|máxima",
      "Antes que Russell, Wundt describió lo que se siente con ___ dimensiones.|tres|cinco|ocho",
      "En el modelo circular, el miedo cae cerca de la ___, aunque no empujen a hacer lo mismo.|ira|serenidad|tristeza",
      "La emoción es una respuesta breve y ___ ante algo que importa a la persona.|coordinada|difusa|permanente"
    ],
    tf: [
      "Los componentes de una emoción cambian siempre a la par.|F|No siempre coinciden: hay quien tiembla y dice estar tranquilo, y quien está aterrado sin que se note.",
      "Quien cree que sentir miedo es un fallo suele añadir un segundo malestar, el de reprochárselo.|V",
      "La emoción es irracional por definición, porque prescinde de interpretaciones y recuerdos.|F|Se apoya en interpretaciones, recuerdos y en lo que importa. Puede acertar o equivocarse, como un razonamiento.",
      "La palabra «sentimiento» se usa también para vínculos duraderos.|V"
    ],
    q: [
      "Julián lleva cuatro días apagado y no sabe decir por qué. ¿Qué término lo describe mejor?|Estado de ánimo|Emoción intensa|Temperamento|Es duradero, poco intenso y sin objeto claro. El temperamento sería una tendencia estable a lo largo de los años.",
      "Lidia oye un golpe de noche, piensa «ha entrado alguien», se le acelera el pulso y quiere encender la luz. ¿Qué componente es ese pensamiento?|La valoración|La expresión|La tendencia a actuar|Interpretar el ruido como una amenaza es la valoración. Querer encender la luz es la tendencia a actuar.",
      "¿Qué límite tiene el modelo circular del afecto?|Junta emociones que empujan a actos distintos|Olvida si lo que se siente resulta agradable|Deja fuera la energía que moviliza la emoción|Miedo e ira caen en una zona parecida, pero no impulsan lo mismo. Valencia y activación son justo sus dos ejes.",
      "Un informe quiere un término general que abarque emociones, humor y sentimientos. ¿Cuál debe usar?|Afecto|Orexis|Temperamento|«Afecto» es el término paraguas. El temperamento es una tendencia estable, y la orexis, el impulso de actuar."
    ],
    inc: [
      "Sobre las emociones desagradables|Resultan dañinas por definición|Señalan qué es relevante para la persona|La tristeza ayuda a encajar una pérdida|Son desagradables, no dañinas por definición: también cumplen funciones."
    ],
    seq: [],
    cls: [
      "Término afectivo|Emoción: breve e intensa; dirigida a algo concreto|Estado de ánimo: más largo y menos intenso; sin un objeto claro|Sentimiento: experiencia consciente; lo que se nota y se nombra"
    ] },
  { t: "Del estímulo a la expresión",
    tip: "El proceso emocional se enseña como una secuencia: estímulo, percepción, valoración, experiencia subjetiva, respuesta corporal, impulso de actuar (orexis) y expresión. No es una cadena rígida, porque tiene idas y vueltas. El estímulo no determina la emoción: influyen el significado personal, el contexto, el estado físico y la cultura. Entre el impulso y el acto hay un margen, clave para regularse.",
    v: [
      "Orexis=Impulso o deseo de hacer algo que acompaña a la emoción",
      "Percepción=Paso en que se capta el estímulo, a veces sin plena conciencia",
      "Estímulo interno=Un recuerdo, una imagen mental o una sensación que inicia el proceso",
      "Conducta intencional=Lo que se decide hacer después del impulso, y que puede no darse",
      "Expresión=Lo que los demás pueden ver u oír, de la cara al tono de voz",
      "Normas de expresión=Enseñan cuándo, ante quién y con qué intensidad mostrar una emoción",
      "Significado personal=Lo vivido antes hace que un mismo hecho afecte más o menos",
      "Respuesta corporal=Paso en que se acelera el pulso y se tensan los músculos"
    ],
    g: [
      "El proceso emocional tiene idas y vueltas, así que no debe verse como una cadena ___.|rígida|breve|coordinada",
      "Entre el impulso y la ___ hay un margen que permite regular la emoción.|conducta|percepción|valoración",
      "Pensar «seguro que me despiden» al ver una llamada del jefe corresponde a la ___.|valoración|percepción|expresión",
      "La falta de sueño o el dolor hacen que todo parezca más grave: influye el estado ___.|físico|cultural|intencional",
      "En España es conocida la secuencia emocional que describen ___ y sus colaboradores.|Palmero|Reeve|Gross"
    ],
    tf: [
      "Una sensación del propio cuerpo puede ser el estímulo que inicia una emoción.|V",
      "Un mismo estímulo provoca la misma emoción en personas que comparten entorno.|F|El estímulo no determina la emoción: cuentan el significado personal, el contexto y la tendencia de cada uno.",
      "Notar el corazón acelerado puede reforzar la interpretación de que hay peligro.|V",
      "La orexis es la conducta que la persona acaba realizando.|F|Es el impulso o deseo de actuar. La conducta intencional viene después, o no llega."
    ],
    q: [
      "Mateo trabaja en una recepción y sonríe a un huésped que acaba de gritarle. ¿Qué explica mejor su sonrisa?|Una norma de expresión|Una valoración favorable|Una emoción agradable|Cumple lo que su puesto espera que muestre. Sentir y expresar son componentes distintos.",
      "En plena discusión, Olga nota ganas de dar un portazo, pero cierra despacio. ¿Qué eran esas ganas?|Orexis|Expresión|Valoración|El impulso de actuar es la orexis. Cerrar despacio es la conducta que elige después.",
      "Estela interpreta bien las situaciones, pero grita antes de pensar. ¿Dónde conviene trabajar?|Entre el impulso y el acto|En la lectura del estímulo|En el significado que le da|Si interpreta bien, el problema está en el margen entre el impulso y la conducta, no en la valoración.",
      "¿Por qué una cara seria no basta para concluir que alguien está enfadado?|Porque sentir y expresar son distintos|Porque el enfado no se nota en la cara|Porque la cara solo muestra alegría|Una cara seria puede deberse, por ejemplo, a la concentración. Entre sentir y mostrar caben el control y la costumbre."
    ],
    inc: [
      "Sobre el proceso emocional|El estímulo decide por sí solo qué se siente|La respuesta de otra persona puede cambiar la valoración|Sin percibir de algún modo el estímulo, no empieza nada|La emoción depende también del significado, el contexto, el estado físico, la cultura y la persona."
    ],
    seq: [
      "Secuencia didáctica del proceso emocional|Estímulo>Percepción>Valoración>Experiencia subjetiva>Respuesta corporal>Impulso de actuar (orexis)>Expresión"
    ],
    cls: [] },
  { t: "Un siglo de explicaciones",
    tip: "James y Lange: el cuerpo cambia y al percibirlo sentimos la emoción. Cannon y Bard, que los criticaron: experiencia y activación ocurren a la vez. Schachter y Singer: activación más etiqueta cognitiva. Las teorías de la valoración ponen el significado en el centro. Sigue en debate si hay programas básicos heredados o si el cerebro construye cada emoción, como sostiene Barrett.",
    v: [
      "Teoría de James-Lange=Sentimos la emoción al percibir los cambios del propio cuerpo",
      "Teoría de Cannon-Bard=Experiencia y activación corporal ocurren a la vez",
      "Schachter y Singer=Dos factores, la activación y la etiqueta que la explica",
      "Teorías de la valoración=Cada emoción responde a un tema, como la pérdida o la ofensa",
      "Zajonc=Defendió que puede haber preferencias sin un razonamiento previo",
      "Lisa Feldman Barrett=El cerebro construye la emoción con sensaciones, predicciones y conceptos",
      "Marcadores somáticos=Señales corporales que, según Damasio, orientan las decisiones",
      "Atribución errónea=Asignar la activación que se nota a una causa equivocada"
    ],
    g: [
      "Según Cannon, el ___ envía la señal a la corteza y al cuerpo al mismo tiempo.|tálamo|cerebelo|hipocampo",
      "Para Schachter y Singer, la activación da la ___ de la emoción, y la etiqueta, su cualidad.|intensidad|valencia|expresión",
      "Dentro de las teorías conductuales, ___ trató el miedo como un impulso aprendido.|Mowrer|Skinner|Bandura",
      "Poner una expresión facial influye en lo que se siente, aunque el efecto es ___.|pequeño|enorme|inverso",
      "Los mapas corporales de Nummenmaa recogen experiencia ___, no fisiología medida.|declarada|reprimida|inconsciente"
    ],
    tf: [
      "Cannon defendió que los cambios del cuerpo son la causa de la emoción.|F|Esa es la idea de James y Lange. Cannon la criticó y propuso que ambas cosas ocurren a la vez.",
      "No se ha encontrado un patrón vegetativo propio que distinga cada emoción.|V",
      "Los resultados de Schachter y Singer fueron sólidos y se confirmaron con claridad en estudios posteriores.|F|Fueron débiles y los intentos posteriores no los respaldaron con claridad.",
      "Parte del desacuerdo sobre emoción y razonamiento dependía de qué se entendiera por «cognición».|V"
    ],
    q: [
      "Darío baja de una atracción de feria con el pulso disparado y piensa que la chica del asiento de al lado le gusta muchísimo. ¿Qué idea lo ilustra?|La atribución errónea|El marcador somático|La valoración previa|Atribuye a la atracción por ella una activación que viene del viaje. Es lo que mejor resiste de Schachter y Singer.",
      "«El corazón se me acelera y, al mismo tiempo, siento miedo». ¿Qué teoría refleja?|Cannon-Bard|James-Lange|Schachter-Singer|La simultaneidad es de Cannon y Bard. Para James y Lange, el miedo vendría después de notar el cuerpo.",
      "¿Qué objeción planteó Cannon a la teoría de James?|Las vísceras son lentas y poco específicas|Las vísceras reaccionan sin ningún estímulo|Las vísceras cambian según cada emoción|El corazón se acelera con el miedo, con la ira y al subir una escalera, así que no puede distinguir emociones.",
      "¿Por qué hay que leer con cautela el estudio del puente de Dutton y Aron?|Faltó la asignación al azar|Faltó una medida de atracción|Faltó un puente inestable|Sin asignación al azar, los hombres que cruzaron cada puente podían diferir ya de antemano."
    ],
    inc: [
      "Sobre las pruebas de las teorías de la emoción|Cada emoción tiene una región cerebral propia demostrada|El cuerpo participa en la emoción, pero no la dicta|Las teorías conductuales explican cómo se aprende a temer|Lindquist et al. (2012) no hallaron una región propia para cada emoción, aunque eso no cierra el debate."
    ],
    seq: [
      "La emoción según James y Lange|Estímulo>Cambios corporales>Percepción de esos cambios>Emoción"
    ],
    cls: [
      "Enfoque de cada autor|Valoración: Arnold; Lazarus|Conductual: Watson; Mowrer; Skinner|Programas básicos: Tomkins; Izard; Ekman"
    ] },
  { t: "Para qué sirven y cómo se regulan",
    tip: "Reeve resume tres funciones de las emociones: adaptativa, social y motivacional. Regular no es eliminar. Gross (1998) distingue cinco momentos: seleccionar la situación, modificarla, dirigir la atención, cambiar la interpretación y modular la respuesta. La reevaluación actúa pronto y sobre el significado. La supresión actúa tarde y baja la expresión, pero no la vivencia. Importa más la flexibilidad que cualquier estrategia concreta.",
    v: [
      "Función adaptativa=Prepara para responder, como el asco ante un alimento en mal estado",
      "Función social=Comunica y coordina, como la cara triste que atrae ayuda",
      "Función motivacional=Da dirección y energía a la conducta",
      "Regulación emocional=Influir en qué emoción se tiene, cuándo, con qué fuerza y cómo se expresa",
      "Reevaluación=Cambiar el significado de una situación para cambiar lo que se siente",
      "Supresión expresiva=Ocultar lo que se siente, sin que por ello baje la vivencia",
      "Rumiación=Dar vueltas una y otra vez al malestar",
      "Etiquetar la emoción=Poner nombre a lo que se siente como primer paso para manejarlo"
    ],
    g: [
      "En el modelo de Gross, modular la ___ es el último de los cinco momentos.|respuesta|atención|situación",
      "Llevar un guion y pedir a un amigo que se siente delante es un modo de ___ la situación.|modificar|seleccionar|reinterpretar",
      "Reeve resume tres funciones de las emociones: adaptativa, motivacional y ___.|social|cognitiva|expresiva",
      "Elegir siempre situaciones en las que no haya que hablar en público acaba siendo ___.|evitación|reevaluación|aceptación",
      "Que la ilusión sostenga el esfuerzo es un ejemplo de función ___.|motivacional|social|expresiva"
    ],
    tf: [
      "La supresión expresiva reduce por igual lo que se muestra y lo que se siente.|F|Baja la expresión, pero no la vivencia: la persona parece tranquila y sigue sintiéndose mal.",
      "Poder cambiar de estrategia según el caso importa más que cualquiera de las estrategias.|V",
      "La reevaluación actúa cuando la emoción ya se ha desplegado del todo.|F|Actúa pronto, sobre el significado. La que llega tarde es la modulación de la respuesta, como la supresión.",
      "Poner nombre a la emoción de unas caras redujo la respuesta de la amígdala.|V"
    ],
    q: [
      "Antes de un examen oral, Lorena se dice: «Estos nervios no significan que vaya a salir mal». ¿Qué estrategia usa?|Reevaluación|Supresión expresiva|Selección de la situación|Cambia el significado de los nervios. No oculta lo que siente ni elige otra situación.",
      "Asier pierde una final y disimula su decepción toda la tarde. ¿Qué cabe esperar?|Que siga decepcionado por dentro|Que la decepción baje al ocultarla|Que la interprete de otra manera|La supresión reduce lo que se muestra, no la vivencia. Interpretar de otra manera sería reevaluar.",
      "Un gesto de enfado hace que un compañero deje de interrumpir. ¿Qué función de la emoción destaca?|La social|La motivacional|La reguladora|Las emociones comunican y coordinan: el gesto marca un límite ante los demás.",
      "¿Qué permite concluir la asociación entre rumiación y problemas psicológicos?|Que pueden influirse mutuamente|Que rumiar es su única causa|Que distraerse los cura siempre|Son asociaciones: rumiar puede empeorar el ánimo, y el mal ánimo también lleva a rumiar."
    ],
    inc: [
      "Sobre la regulación emocional|Regular una emoción equivale a eliminarla|Ocultar el enfado puede ser sensato en una reunión|La aceptación se asocia a menos problemas psicológicos|Regular es influir en cuál se tiene, cuándo, con qué intensidad y cómo se expresa, no suprimirla."
    ],
    seq: [
      "Momentos de la regulación según Gross|Seleccionar la situación>Modificar la situación>Dirigir la atención>Cambiar la interpretación>Modular la respuesta"
    ],
    cls: [
      "Cuándo actúa la estrategia|Antes de que la emoción se despliegue: elegir la situación; dirigir la atención; reevaluar|Con la emoción ya en marcha: disimular el temblor; respirar más despacio"
    ] }
] },
{ n: 11, t: "De la ira a la vergüenza", cap: 3, pir: "media", mods: [
  { t: "¿Hay emociones universales?",
    tip: "Ekman propuso seis emociones básicas, innatas y reconocibles en todas las culturas: alegría, tristeza, ira, miedo, asco y sorpresa. Más tarde añadió el desprecio. Las críticas señalan que las fronteras son graduales, que un gesto no permite deducir con seguridad la emoción y que la expresión prevista aparece pocas veces. La lista de seis es un mapa útil para estudiar, no un catálogo definitivo.",
    v: [
      "Duchenne de Boulogne=Médico que estimuló con electricidad los músculos de la cara",
      "Emociones básicas=Grupo reducido que se propone como innato y universal, hoy discutido",
      "Paul Ekman=Defendió seis emociones con expresión reconocible en todas las culturas",
      "Desprecio=Emoción que se añadió más tarde a la lista inicial de seis",
      "Los fore=Pueblo de Papúa Nueva Guinea con poco contacto con Occidente",
      "Plutchik=Propuso ocho emociones en una rueda, con parejas opuestas y mezclas",
      "Cowen y Keltner=Hallaron 27 categorías de experiencia que se funden unas con otras",
      "Barrett et al. (2019)=Concluyeron que un gesto no permite deducir con seguridad la emoción"
    ],
    g: [
      "La lista inicial de Ekman incluye alegría, tristeza, ira, miedo, asco y ___.|sorpresa|desprecio|vergüenza",
      "Al estudiar lo que se siente ante miles de vídeos, las fronteras entre emociones resultaron ___.|graduales|nítidas|universales",
      "Las imágenes de Duchenne muestran que un gesto puede producirse sin la ___ correspondiente.|emoción|musculatura|contracción",
      "La posición intermedia admite capacidades heredadas, pero da un papel importante a la ___ en cómo se nombran y se muestran.|cultura|genética|fisiología",
      "Para saber si unos ojos muy abiertos indican miedo o sorpresa hay que conocer el ___.|contexto|parpadeo|carácter"
    ],
    tf: [
      "Los defensores de las emociones básicas coinciden en cuántas son.|F|Ekman propuso seis, Plutchik ocho e Izard una lista propia. Ese desacuerdo ya indica una dificultad.",
      "La expresión completa que predice la teoría aparece solo en una parte pequeña de los casos.|V",
      "Un programa que analiza la cara mide con fiabilidad el enfado de una persona.|F|Un mismo gesto puede deberse a causas distintas, así que no permite deducir la emoción con seguridad.",
      "Las expresiones faciales ayudan a entenderse, sobre todo si se conocen la persona y el contexto.|V"
    ],
    q: [
      "En un examen, Candela ve a un alumno con el ceño fruncido y deduce que está enfadado con ella. ¿Qué objeción es más sólida?|El ceño puede deberse a la concentración|El ceño fruncido indica siempre tristeza|El enfado no produce ningún gesto visible|Se frunce el ceño por enfado, por concentración o porque da el sol. Hace falta el contexto.",
      "¿Qué dato de los fore usó Ekman como argumento?|Unían ciertas caras a las mismas historias|Tenían una sola palabra para las emociones|Mostraban gestos que nadie más reconocía|Que un pueblo con poco contacto con Occidente hiciera las mismas asociaciones apoyaba la universalidad.",
      "Una empresa quiere elegir candidatos con una cámara que «lee» el interés en la cara. ¿Qué riesgo es más claro?|Perjudicar a quien se expresa distinto|Descubrir demasiadas mentiras reales|Medir solo la activación del pulso|La cara no permite inferir la emoción con seguridad, y las diferencias de expresión se penalizarían sin motivo.",
      "¿Cómo conviene tratar hoy la lista de seis emociones?|Como un mapa para estudiar|Como un catálogo definitivo|Como un error sin utilidad|Sirve para ordenar el estudio, aunque se discuta cuántas emociones hay y si algunas son básicas."
    ],
    inc: [
      "Sobre la expresión facial|La cara permite detectar con seguridad las mentiras|Un gesto puede aparecer sin la emoción que se le supone|La cultura influye en cómo se muestran las emociones|No se detectan mentiras por la cara: un gesto no basta para saber qué siente o piensa alguien."
    ],
    seq: [],
    cls: [
      "Postura ante las emociones básicas|A favor: serían innatas; se reconocerían en todas las culturas; estudio con los fore|En contra: fronteras graduales; un gesto con varias causas; poca coincidencia con la expresión prevista"
    ] },
  { t: "Seis emociones y su mensaje",
    tip: "Cada emoción tiene algo que la activa y algo a lo que empuja: la ira responde a un obstáculo o una injusticia, la tristeza a una pérdida. El síndrome AHA separa ira (emoción), hostilidad (actitud) y agresión (conducta). La tristeza no es una enfermedad, y la depresión es un conjunto de síntomas de al menos dos semanas que interfiere en la vida. Desahogarse golpeando algo no reduce la ira, y calmar el cuerpo sí ayuda.",
    v: [
      "Ira=Emoción que surge ante un obstáculo o una injusticia y empuja a reclamar",
      "Hostilidad=Actitud duradera de pensar mal de los demás y de sus intenciones",
      "Agresión=Conducta, como insultar a otro conductor por la ventanilla",
      "Rasgo de ira=Tendencia a enfadarse a menudo",
      "STAXI-2=Cuestionario del estado y el rasgo de ira, su expresión y su control",
      "Sorpresa=Respuesta muy breve ante una novedad, sin valencia fija",
      "Depresión=Conjunto de síntomas, casi todo el día y casi a diario, dos semanas como mínimo",
      "Ampliar y construir=Lo agradable abre opciones y deja recursos, según Fredrickson"
    ],
    g: [
      "Ante algo contaminado o repulsivo, el asco impulsa a ___.|rechazar|reclamar|compartir",
      "La sorpresa no tiene una ___ fija y enseguida deja paso a otra emoción.|valencia|función|causa",
      "La antigua separación entre depresión endógena y ___ está en desuso.|reactiva|bipolar|crónica",
      "Las actividades que ___ el cuerpo son las que reducen la ira.|calman|activan|agotan",
      "La alegría se complica cuando lleva a no ver los ___.|riesgos|logros|vínculos"
    ],
    tf: [
      "Golpear un cojín reduce la ira porque libera la tensión acumulada.|F|Mantiene la activación y puede ensayar la respuesta agresiva. Las actividades que activan el cuerpo no redujeron la ira.",
      "Se puede agredir con frialdad, sin sentir ira.|V",
      "Está demostrado que hacen falta tres emociones positivas por cada negativa para estar bien.|F|Esa proporción quedó desacreditada porque su base matemática era errónea.",
      "En una depresión pueden dominar la apatía o la irritabilidad en lugar de la tristeza.|V"
    ],
    q: [
      "Fermín está convencido desde hace años de que sus vecinos hacen ruido para fastidiarle. Según el síndrome AHA, ¿qué muestra?|Hostilidad|Ira|Agresión|Es una actitud duradera. La ira sería la emoción del momento, y la agresión, una conducta contra los vecinos.",
      "¿Qué evalúa el STAXI-2 además del estado y el rasgo de ira?|Su expresión y su control|Su origen y su duración|Su efecto en el corazón|Recoge también cómo se expresa la ira y cómo se controla.",
      "Tras la muerte de su perro, Iria llora a ratos durante unos días, pero sigue trabajando y disfruta con sus amigos. ¿Qué describe mejor su estado?|Tristeza|Depresión|Apatía|Es la reacción a una pérdida. La depresión exige síntomas casi continuos, dos semanas como mínimo, que interfieran.",
      "Según Fredrickson, ¿qué dejan con el tiempo las emociones agradables?|Recursos, como amistades|Protección frente al cáncer|Una vida sin tristeza|Amplían la atención y las opciones, y construyen recursos. La idea tiene apoyo parcial."
    ],
    inc: [
      "Sobre la ira y sus parientes|La hostilidad es una conducta dirigida a dañar|El estado de ira es pasajero, y el rasgo, una tendencia|La ira avisa de que algo se vive como injusto|La hostilidad es una actitud. La conducta dirigida a dañar es la agresión."
    ],
    seq: [],
    cls: [
      "Síndrome AHA|Ira: emoción; encenderse cuando alguien se cuela|Hostilidad: actitud duradera; creer que todos actúan con mala intención|Agresión: conducta; insultar a quien se ha colado"
    ] },
  { t: "Cuando el juez es uno mismo",
    tip: "Culpa, vergüenza, orgullo y bochorno son emociones autoconscientes: exigen verse a uno mismo, conocer una norma y comparar. La culpa juzga la conducta y empuja a reparar. La vergüenza juzga a la persona entera, empuja a esconderse y se asocia más a los síntomas depresivos. La culpa generalizada o por lo incontrolable se parece mucho a la vergüenza en esa relación.",
    v: [
      "Emociones autoconscientes=Requieren verse a uno mismo y compararse con una norma",
      "Culpa=Juicio sobre lo que se hizo, que suele empujar a reparar",
      "Vergüenza=Juicio sobre lo que se es, que suele empujar a esconderse",
      "Bochorno=Reacción leve y casi siempre pública, como al tropezar ante todos",
      "Orgullo auténtico=Se apoya en un logro concreto y en el trabajo realizado",
      "Orgullo arrogante=Se refiere a uno mismo en general, por encima de los demás",
      "Culpa por lo incontrolable=«Debí evitar el accidente», cuando no dependía de uno",
      "Culpa generalizada=«Siempre es por mi causa», extendido a todo lo que ocurre"
    ],
    g: [
      "Según ___, las emociones autoconscientes aparecen hacia los dos o tres años.|Lewis|Tangney|Gil-Monte",
      "La vergüenza se asocia a los síntomas depresivos ___ la culpa.|más que|menos que|tanto como",
      "Conviene contar lo que avergüenza a alguien de confianza, porque el ___ alimenta la vergüenza.|secreto|orgullo|perdón",
      "Las emociones autoconscientes avisan de que un ___ o la propia reputación corren peligro.|vínculo|proyecto|recuerdo",
      "Ante la vergüenza ayuda separar lo que se hizo de lo que se ___.|es|teme|desea"
    ],
    tf: [
      "Para sentir vergüenza hace falta conocer una norma y compararse con ella.|V",
      "La culpa es inofensiva sea cual sea su contenido.|F|Si se refiere a lo incontrolable o se extiende a todo, se parece mucho a la vergüenza en su relación con la depresión.",
      "La correlación entre vergüenza y síntomas depresivos demuestra que la vergüenza los causa.|F|Una correlación no indica qué va primero ni prueba causa.",
      "Lo que avergüenza cambia con la cultura, pero se apoya en capacidades evolucionadas para vivir en grupo.|V"
    ],
    q: [
      "Maite olvida recoger a su sobrino y piensa: «He metido la pata, voy a pedirle perdón y a compensarle». ¿Qué siente?|Culpa|Vergüenza|Bochorno|Juzga lo que hizo y quiere repararlo. La vergüenza juzgaría a la persona entera.",
      "Tras un suspenso, Íñigo dice «no valgo para nada» y deja de contestar a sus amigos. ¿Qué emoción encaja mejor?|Vergüenza|Culpa|Bochorno|Se juzga entero y se esconde. Parece culpa, pero la culpa se centra en la conducta y empuja a reparar.",
      "«He ensayado durante meses y el concierto ha salido bien». ¿Qué expresa la frase?|Orgullo auténtico|Orgullo arrogante|Alivio pasajero|Se apoya en un logro concreto. El arrogante diría que uno es mejor que los demás.",
      "Una mujer se culpa de un accidente que no podía evitar. ¿Qué pregunta ayuda más?|«¿Qué parte dependía de ti?»|«¿Por qué no lo impediste?»|«¿Qué dice eso de cómo eres?»|Si nada dependía de ella ni puede repararse, la culpa no señala una falta, sino un dolor."
    ],
    inc: [
      "Sobre las emociones autoconscientes|La vergüenza suele empujar a reparar el daño|La culpa deja a salvo el valor de la persona|El secreto tiende a alimentar la vergüenza|La vergüenza suele empujar a esconderse. Lo que lleva a reparar es la culpa."
    ],
    seq: [],
    cls: [
      "Culpa o vergüenza|Culpa: juzga la conducta; empuja a reparar; «he hecho algo que le ha dolido»|Vergüenza: juzga a la persona entera; empuja a esconderse; «soy un amigo pésimo»"
    ] },
  { t: "Lo que sentimos por los demás",
    tip: "En la envidia hay dos personas y se desea lo que otro tiene. En los celos hay tres y se teme perder un vínculo ante un rival. Los celos no prueban amor, y controlar a la pareja es una señal de violencia. La empatía tiene una parte cognitiva, otra afectiva y la preocupación por el otro. El malestar empático lleva a alejarse, y la compasión, a acercarse.",
    v: [
      "Envidia benigna=Desear lo que otro tiene y que eso mueva a mejorar",
      "Envidia maliciosa=Querer que el otro pierda lo que tiene",
      "Celos=Temor a perder un vínculo ante un rival, real o imaginado",
      "Schadenfreude=Alegría por el mal ajeno",
      "Empatía cognitiva=Entender el punto de vista de la otra persona",
      "Empatía afectiva=Resonar con lo que siente el otro, como un nudo en la garganta",
      "Malestar empático=Sufrir por el dolor ajeno de un modo que lleva a alejarse",
      "Compasión=Sensibilidad al dolor ajeno que se orienta al otro y empuja a acercarse"
    ],
    g: [
      "La envidia mira lo que falta, y los celos, lo que se puede ___.|perder|lograr|compartir",
      "Quien siente malestar empático tiende a ___ para aliviarse.|alejarse|implicarse|disculparse",
      "«Comprendo por qué le ha dolido» es un ejemplo de empatía ___.|cognitiva|afectiva|motora",
      "La empatía no es una emoción concreta, sino una capacidad y un ___.|proceso|instinto|temperamento",
      "Las neuronas espejo se activan al realizar una ___ y al ver que otro la realiza.|acción|promesa|valoración"
    ],
    tf: [
      "Las neuronas espejo explican por sí solas la empatía.|F|Comprender y cuidar a otra persona requiere memoria, lenguaje, contexto y motivación.",
      "Se puede entender muy bien a alguien y no preocuparse por él.|V",
      "Exigir la ubicación a la pareja es una muestra de cuánto se la quiere.|F|Es control, una señal de violencia. Los celos indican miedo a perder, no cuánto se quiere.",
      "Una misma persona puede sentir celos y envidia hacia el mismo rival.|V"
    ],
    q: [
      "Aroa desea un puesto como el de su compañera y se apunta a un curso para conseguirlo. ¿Qué siente?|Envidia benigna|Envidia maliciosa|Celos|Desea lo que otra tiene, y eso la mueve a mejorar. No hay un vínculo que tema perder.",
      "Abril teme que su mejor amiga la sustituya por una compañera nueva. ¿Qué siente?|Celos|Envidia|Bochorno|Hay tres personas, un vínculo que teme perder y una rival. En la envidia solo habría dos.",
      "Martín sufre tanto al ver a su padre enfermo que ha dejado de visitarlo. ¿Qué lo describe mejor?|Malestar empático|Compasión|Falta de empatía|Sufre por lo que ve y se aleja para aliviarse. La compasión le llevaría a acercarse.",
      "Una enfermera se siente desbordada por el dolor de sus pacientes. ¿Qué le ayudará más?|Atender a lo que puede hacer por ellos|Sentir cada vez menos por los pacientes|Evitar a los pacientes que más sufren|No necesita sentir menos, sino orientar su atención a lo que puede hacer, con descansos y una carga razonable."
    ],
    inc: [
      "Sobre lo que se siente por los demás|Los celos son una prueba de cuánto se quiere|La envidia implica a dos personas, y los celos, a tres|La alegría pasajera por el mal ajeno es corriente|Los celos indican miedo a perder un vínculo, no la cantidad de amor."
    ],
    seq: [],
    cls: [
      "Envidia o celos|Envidia: dos personas; desear lo que otro tiene; benigna o maliciosa|Celos: tres personas; vínculo que se teme perder; rival real o imaginado"
    ] }
] },
{ n: 12, t: "¿Enferman las emociones?", cap: 3, pir: "alta", mods: [
  { t: "Terreno vulnerable",
    tip: "Según Zubin y Spring (1977), cuanto mayor es la vulnerabilidad, menos estrés hace falta para que aparezca un trastorno, pero la vulnerabilidad es una probabilidad, no un destino. Sternbach sumó tres condiciones: estereotipia de respuesta, fallo homeostático y exposición. Las emociones influyen en la salud por vía directa, conductual y del uso de los servicios, y la enfermedad también altera las emociones. El trastorno de síntomas somáticos no se define por la falta de causa médica.",
    v: [
      "Vulnerabilidad-estrés=Modelo de Zubin y Spring, formulado al principio para la esquizofrenia",
      "Estereotipia de respuesta=Tendencia de cada persona a reaccionar con el mismo sistema corporal",
      "Fallo homeostático=Dificultad del sistema para volver a su nivel de reposo",
      "Exposición=Repetición frecuente de las situaciones que activan el sistema",
      "Especificidad de Alexander=Asignaba a cada enfermedad un conflicto emocional propio, sin apoyo",
      "Vía directa=Activación hormonal y cardiovascular e inflamación",
      "Vía conductual=Fumar, dormir mal u olvidar la medicación",
      "Trastorno de síntomas somáticos=Se define por la reacción desproporcionada ante síntomas físicos"
    ],
    g: [
      "Cuanto mayor es la vulnerabilidad, ___ estrés hace falta para que aparezca un trastorno.|menos|más|igual",
      "___ matizó que persona y situación se influyen mutuamente.|Endler|Sternbach|Alexander",
      "La vulnerabilidad debe entenderse como una ___, no como un destino.|probabilidad|enfermedad|elección",
      "La idea popular de los «órganos diana» corresponde a la ___ de respuesta.|estereotipia|especificidad|discordancia",
      "Por la vía ___, una emoción puede llevar a fumar más o a olvidar la medicación.|conductual|directa|hormonal"
    ],
    tf: [
      "El trastorno de síntomas somáticos se diagnostica cuando no se encuentra una causa médica.|F|Se define por pensamientos, emociones y conductas desproporcionados. Puede coexistir con una enfermedad.",
      "Una vulnerabilidad alta puede no expresarse nunca si el entorno es favorable.|V",
      "Los datos actuales apoyan que cada órgano enferma por una emoción concreta.|F|Es la idea de la especificidad de Alexander, que no ha recibido apoyo.",
      "Hallar emociones intensas en personas enfermas no demuestra que estuvieran antes de la enfermedad.|V"
    ],
    q: [
      "Después de cada disgusto, la tensión arterial de Fausto tarda muchas horas en volver a su nivel. ¿Qué condición de Sternbach lo describe?|El fallo homeostático|La estereotipia de respuesta|La exposición repetida|A su sistema le cuesta recuperar el reposo. La estereotipia sería reaccionar siempre con el mismo sistema.",
      "Ariadna tiene artritis diagnosticada y una preocupación desproporcionada por sus síntomas que le ocupa el día. ¿Puede tener un trastorno de síntomas somáticos?|Sí, ambos pueden coexistir|No, porque hay causa médica|Solo si se descarta la artritis|El trastorno se define por la reacción desproporcionada al síntoma, no por la ausencia de enfermedad.",
      "Por miedo a lo que le digan, Saúl retrasa meses la consulta por un bulto. ¿Por qué vía afecta aquí la emoción a la salud?|El uso de los servicios|La activación directa|La inflamación crónica|El miedo cambia cómo se interpretan los síntomas y puede retrasar una consulta necesaria.",
      "Un paciente con dolor tiene una resonancia normal. ¿Qué respuesta es más adecuada?|«Su dolor es real, veamos qué lo mantiene»|«Su dolor es psicológico, no se preocupe»|«Su dolor no existe, la prueba es normal»|El dolor duele igual aunque la prueba sea normal. «Psicológico» no significa «no es real»."
    ],
    inc: [
      "Sobre las condiciones de Sternbach|Con la estereotipia basta para que aparezca el trastorno|Si falta una de las tres, el problema es menos probable|El desgaste o la enfermedad previa dificultan volver al reposo|Son tres condiciones que se suman: estereotipia de respuesta, fallo homeostático y exposición."
    ],
    seq: [],
    cls: [
      "Vía entre emoción y salud|Directa: activación hormonal; inflamación|Conductual: fumar más; moverse menos; olvidar la medicación|Uso de los servicios: retrasar una consulta necesaria; multiplicar las innecesarias"
    ] },
  { t: "El corazón ante la ira y el miedo",
    tip: "El síndrome de takotsubo se parece a un infarto, no siempre lo causa un disgusto ni es siempre benigno. La ira, la hostilidad y la ansiedad se asocian a más enfermedad coronaria, con un efecto modesto. Un riesgo relativo de 1,26 indica un 26 % más de riesgo que el grupo de comparación, no que enferme el 26 %. Un dolor nuevo en el pecho es una urgencia y no se atribuye a los nervios.",
    v: [
      "Síndrome de takotsubo=Fallo transitorio del ventrículo izquierdo que se parece a un infarto",
      "Riesgo relativo=Compara lo probable que es enfermar en un grupo y en otro",
      "Valor de 1=Resultado que indica que no hay diferencia entre los dos grupos",
      "Corazón roto=Nombre popular que engaña, porque también hay desencadenantes físicos",
      "INTERHEART=Estudio en 52 países que preguntó por el estrés a personas tras un infarto",
      "Recuerdo teñido=Buscar una explicación al infarto altera lo que se cuenta del pasado",
      "Roest et al. (2010)=Revisión que asoció la ansiedad a un riesgo coronario algo mayor",
      "Myrtek (2001)=Vio una relación de la hostilidad tan pequeña que no servía para predecir"
    ],
    g: [
      "El takotsubo debe su nombre a una ___ japonesa cuya forma recuerda a la del ventrículo.|vasija|máscara|campana",
      "En el registro internacional de takotsubo abundaban los desencadenantes ___.|físicos|infecciosos|hereditarios",
      "Atender la ansiedad de una persona con cardiopatía se hace ___ de controlar la tensión y el tabaco.|además|en lugar|antes",
      "Mostofsky et al. hallaron más episodios cardiovasculares en las dos ___ siguientes a un ataque de ira.|horas|semanas|décadas",
      "La asociación entre ansiedad y enfermedad coronaria es real, pero ___.|modesta|inversa|enorme"
    ],
    tf: [
      "El síndrome de takotsubo es siempre benigno porque el ventrículo se recupera.|F|No siempre lo es: en el registro internacional hubo una mortalidad apreciable.",
      "Un riesgo relativo de 1,26 en personas con ansiedad significa que enfermará el 26 % de ellas.|F|Compara dos grupos: su riesgo es un 26 % mayor que el del grupo de comparación.",
      "No está demostrado que tratar la ansiedad reduzca el riesgo coronario.|V",
      "Para una persona dada, el riesgo de un solo enfado es muy pequeño.|V"
    ],
    q: [
      "Fabián llega al hospital con dolor en el pecho. Sus coronarias no tienen una obstrucción que lo explique, y parte del ventrículo izquierdo apenas se contrae. ¿Qué encaja mejor?|Síndrome de takotsubo|Infarto por obstrucción|Crisis de pánico|Es un fallo transitorio del ventrículo izquierdo. Al principio parece un infarto: ante un dolor nuevo en el pecho se llama siempre al 112.",
      "¿Qué limita la conclusión de INTERHEART sobre el estrés?|Se preguntó tras el infarto|Se estudió un solo país|Faltó un grupo de control|Quien busca una explicación a su infarto puede recordar más estrés. El estudio abarcó 52 países y tuvo controles.",
      "Con cifras inventadas: en un grupo sin ansiedad enferman 100 de cada 1.000 personas. Con un riesgo relativo de 1,26, ¿cuántas enfermarían en el grupo con ansiedad?|Unas 126|Unas 260|Unas 360|Un riesgo relativo de 1,26 multiplica el riesgo de partida: 100 por 1,26 da 126 de cada 1.000.",
      "¿Qué posible mecanismo mostró el experimento de Shimbo et al. al recordar algo que enfada?|Los vasos se dilataban peor un rato|Las coronarias se obstruían del todo|El ventrículo dejaba de contraerse|La capacidad de los vasos para dilatarse empeoró durante un rato. Es un mecanismo posible, no una prueba de daño."
    ],
    inc: [
      "Sobre el síndrome de takotsubo|Lo causa siempre un disgusto intenso|Al principio puede parecer un infarto|Es un problema poco frecuente|Abundan los desencadenantes físicos, y parte de los casos no tiene ninguno."
    ],
    seq: [],
    cls: [
      "Lectura de un riesgo relativo de 1,26|Correcta: compara dos grupos; un 26 % más que el grupo de comparación; indica una asociación|Incorrecta: enferma el 26 % del grupo; demuestra que hay causa; uno de cada cuatro infartos se debe a la ansiedad"
    ] },
  { t: "Cáncer: quitar culpas",
    tip: "Ni callar las emociones ni una personalidad concreta causan cáncer. Los estudios de cohortes, que miden antes y siguen a las personas durante años, no encuentran relación entre depresión o ansiedad y cáncer en conjunto. En el de pulmón la relación es pequeña y pasa en buena parte por el tabaco. La idea contraria nació de medir la ira después del diagnóstico. El malestar se atiende porque duele, no para frenar el tumor.",
    v: [
      "Estudio de cohortes=Mide primero y sigue a las personas para ver quién enferma",
      "Van Tuijl et al. (2023)=Analizaron varias cohortes sobre depresión, ansiedad y cáncer",
      "Personalidad tipo C=Supuesto carácter complaciente y contenido, propenso al cáncer",
      "Grossarth-Maticek=Autor de datos llamativos que hoy se consideran no fiables",
      "Heikkilä et al. (2013)=No hallaron relación entre la tensión laboral y el cáncer",
      "Papel del tabaco=Explica en buena parte la pequeña relación con el cáncer de pulmón",
      "Problema del orden=Al medir tras el diagnóstico no se sabe qué fue primero",
      "Obligación de ser positivo=Carga que lleva a culparse si la enfermedad avanza"
    ],
    g: [
      "Medir la ira ___ del diagnóstico impide saber qué fue primero.|después|antes|al margen",
      "En los estudios de cohortes, la tensión laboral ___ al cáncer.|no se asoció|se asoció mucho|se asoció algo",
      "La ansiedad tras un diagnóstico se atiende porque duele, no para frenar el ___.|tumor|insomnio|cansancio",
      "La pequeña relación con el cáncer de pulmón pasa en buena parte por la ___.|conducta|herencia|personalidad",
      "La personalidad tipo C se describió como complaciente y ___.|contenida|impaciente|hostil"
    ],
    tf: [
      "Reprimir la ira durante años aumenta el riesgo de tener cáncer.|F|La idea se apoya en estudios que midieron la ira tras el diagnóstico. Las cohortes no la respaldan.",
      "Quien está deprimido puede fumar más o tener más difícil dejarlo.|V",
      "Llorar o desanimarse durante la enfermedad empeora el pronóstico del cáncer.|F|Nadie empeora un cáncer por llorar. Esa creencia añade culpa a quien está enfermo.",
      "Una causa emocional resulta atractiva porque ofrece orden ante algo grave y difícil de explicar.|V"
    ],
    q: [
      "Elvira, con cáncer de mama, pregunta: «¿Ha sido por los disgustos?». ¿Qué respuesta es más fiel a los datos?|«No, usted no se lo ha buscado»|«Quizá, si se los ha callado»|«Un poco, el ánimo influye»|Los estudios que siguen a miles de personas no encuentran que la ansiedad o la depresión causen cáncer en general.",
      "Un equipo quiere saber si la ansiedad precede al cáncer. ¿Qué diseño es más adecuado?|Seguir durante años a personas sanas|Comparar hoy a enfermas con sanas|Preguntar a enfermas por su pasado|Hay que medir la ansiedad antes de que aparezca la enfermedad. Los otros diseños no aclaran qué fue primero.",
      "En un estudio, mujeres ya diagnosticadas dicen controlar más su ira que las sanas. ¿Qué explicación alternativa es más sólida?|El diagnóstico cambió su expresión|La ira contenida causó el tumor|Las sanas ocultan más su ira|Un diagnóstico así cambia el ánimo, lo que se cuenta y lo que se calla. Alguien puede callar para no asustar a los suyos.",
      "¿En qué tipo de cáncer se halló una relación pequeña con la depresión y la ansiedad, que se atenúa al ajustar?|En el de pulmón|En el de mama|En el colorrectal|En el de pulmón y los asociados al tabaco. Se atenúa al tener en cuenta el tabaco y otros factores."
    ],
    inc: [
      "Sobre emociones y cáncer|La tensión laboral aumenta claramente el riesgo de cáncer|Callar por no asustar a los hijos puede ser efecto del diagnóstico|Culpar al carácter añade una carga a quien enferma|La tensión laboral no se asoció al cáncer: el riesgo relativo fue prácticamente 1."
    ],
    seq: [
      "Lógica de un estudio de cohortes|Medir la ansiedad en personas sin la enfermedad>Seguirlas durante años>Registrar quién enferma>Comparar los grupos"
    ],
    cls: [
      "Relación con la depresión y la ansiedad en las cohortes|No se encontró: cáncer en conjunto; mama; próstata; colorrectal|Pequeña y atenuada al ajustar: pulmón; asociados al tabaco"
    ] },
  { t: "Estar bien, escribir y calmarse",
    tip: "El bienestar se asocia a más supervivencia, pero la relación puede desaparecer al tener en cuenta la salud previa. En el modelo tripartito, el afecto negativo es común, la hiperactivación es más propia de la ansiedad, y el poco afecto positivo, de la depresión. La escritura expresiva ayuda muy poco de media. Con la ira funciona parar, bajar la activación y volver al tema con una petición concreta.",
    v: [
      "Modelo tripartito=Propuesta de Clark y Watson sobre lo común y lo propio de ansiedad y depresión",
      "Afecto negativo=Malestar general que comparten ansiedad y depresión",
      "Hiperactivación fisiológica=Rasgo más propio de la ansiedad que de la depresión",
      "Poco afecto positivo=Pérdida de disfrute, más propia de la depresión",
      "Escritura expresiva=Dedicar unos minutos, varios días, a narrar una experiencia difícil",
      "Pennebaker=Autor que propuso escribir sobre experiencias difíciles",
      "Psicología positiva=Ejercicios como anotar motivos de gratitud, con mejoras pequeñas",
      "Optimismo=Se asocia a menos eventos cardiovasculares en estudios observacionales"
    ],
    g: [
      "Al tener en cuenta la ___ previa, la infelicidad dejó de predecir la muerte.|salud|riqueza|soledad",
      "Los ejercicios de psicología positiva son un ___, no un tratamiento.|complemento|diagnóstico|obstáculo",
      "En el modelo tripartito, el afecto ___ es común a la ansiedad y la depresión.|negativo|positivo|neutro",
      "La escritura expresiva funciona mejor con sesiones ___.|seguidas|espaciadas|nocturnas",
      "Para distinguir la depresión conviene preguntar a la persona si algo le sigue ___.|gustando|preocupando|alterando"
    ],
    tf: [
      "Está demostrado que obligarse a pensar en positivo protege el corazón.|F|Los datos son observacionales, y el optimista suele diferir también en hábitos, salud y recursos.",
      "Algunas personas se sienten peor justo después de escribir sobre una experiencia difícil.|V",
      "El afecto negativo es lo que distingue a la depresión de la ansiedad.|F|El afecto negativo es común a ambas. Lo más propio de la depresión es el poco afecto positivo.",
      "Tras calmarse conviene volver al tema, porque si el problema sigue, la ira volverá.|V"
    ],
    q: [
      "Nicolás duerme mal y se siente a disgusto, pero lo que más destaca es que ya nada le hace disfrutar. Según el modelo tripartito, ¿hacia dónde apunta ese rasgo?|Hacia la depresión|Hacia la ansiedad|Hacia ambas por igual|El poco afecto positivo es más propio de la depresión. Lo común a ambas es el afecto negativo.",
      "Renata discute con su hermano y nota que va a gritar. Ha avisado de que hablarán luego y ha respirado despacio en otra habitación. ¿Qué le falta?|Volver con una petición concreta|Repasar a solas la discusión|Descargar la ira golpeando algo|Calmarse no es callarse para siempre. El tercer paso, volver al tema, es el que se olvida.",
      "¿Qué cabe esperar de la escritura expresiva?|Un beneficio medio muy pequeño|Un efecto grande e inmediato|Un daño en la mayoría de casos|El beneficio es real pero muy pequeño y tarda en notarse. Si lleva a dar vueltas a lo mismo, conviene parar.",
      "Las personas más felices viven más en un estudio, pero la diferencia desaparece al ajustar por la salud inicial. ¿Qué sugiere?|Que la mala salud resta felicidad|Que la felicidad alarga la vida|Que la infelicidad acorta la vida|Parte de la relación iría en sentido contrario: estar enfermo hace menos feliz. Es la idea del estudio de Liu et al."
    ],
    inc: [
      "Sobre bienestar y emociones|Expresarlo todo es la mejor protección para la salud|Se puede elegir con quién y cuándo contar lo que se siente|Los ejercicios de gratitud mejoran un poco el bienestar|Hay un término medio entre expresarlo todo y tragárselo todo: reconocerlo, elegir cuándo contarlo y actuar."
    ],
    seq: [
      "Plan ante un enfado intenso|Parar y decirlo>Bajar la activación>Volver al tema con una petición concreta"
    ],
    cls: [
      "Modelo tripartito|Común a ambas: afecto negativo; malestar general|Más propio de la ansiedad: hiperactivación fisiológica; cuerpo en alerta|Más propio de la depresión: poco afecto positivo; pérdida de disfrute"
    ] }
] }
);

// SAIMAP Psicología · Ansiedad y estrés · Unidades 13–16
window.COURSE.units.push(
{ n: 13, t: "La mente que busca peligros", cap: 4, pir: "alta", mods: [
  { t: "Esquemas y redes de recuerdos",
    tip: "Para Beck (1976), un esquema disfuncional latente se activa ante una situación, provoca errores de procesamiento y genera pensamientos automáticos. En la ansiedad giran en torno al peligro futuro, y en la depresión, en torno a la pérdida y el fracaso. Bower (1981) describió la memoria como una red en la que cada emoción es un nodo. No confundas congruencia con el ánimo (importa el contenido) y dependencia del estado (importa que coincidan el ánimo al aprender y al recordar).",
    v: [
      "Esquema=Estructura de conocimiento que organiza la experiencia y guía lo que se espera",
      "Pensamiento automático=Idea rápida y breve que aparece sin buscarla y se vive como un hecho",
      "Creencias intermedias=Reglas y suposiciones, como «si pido ayuda, pensarán que no valgo»",
      "Creencias centrales=Nivel más profundo del modelo de Beck, como «soy incapaz»",
      "Especificidad de contenido=Peligro futuro en la ansiedad, pérdida y fracaso en la depresión",
      "Congruencia con el ánimo=Se recuerda mejor lo que encaja en contenido con la emoción actual",
      "Dependencia del estado=Se recuerda mejor si coincide el ánimo al aprender y al recordar",
      "Red de Bower=Nodos conectados, uno por emoción, que activan los recuerdos enlazados"
    ],
    g: [
      "Según Beck, los esquemas disfuncionales permanecen ___ hasta que una situación los activa.|latentes|conscientes|cambiantes",
      "La terapia suele empezar por los pensamientos automáticos porque son más fáciles de ___.|detectar|eliminar|inhibir",
      "«Si cometo un error, dejarán de respetarme» es un ejemplo de creencia ___.|intermedia|automática|central",
      "Williams y sus colaboradores propusieron que la ansiedad afecta sobre todo a la fase en que se decide a qué ___.|atender|recordar|responder",
      "Para Mogg y Bradley, lo decisivo es cómo se ___ la amenaza.|valora|recuerda|expresa"
    ],
    tf: [
      "La congruencia con el ánimo se ha observado con más regularidad que la dependencia del estado.|V",
      "En la dependencia del estado, lo que debe coincidir es el ánimo actual y el contenido de lo recordado.|F|Eso es la congruencia con el ánimo. En la dependencia coinciden el ánimo al aprender y al recordar.",
      "Los datos confirmaron que el sesgo hacia el peligro aparece por igual en todos los procesos cognitivos.|F|Era lo que esperaban Beck y Bower, pero el patrón resultó desigual: varía según el proceso.",
      "Lo que contradice un esquema tiende a pasarse por alto o a explicarse como una excepción.|V"
    ],
    q: [
      "Alba está triste y, al hojear un álbum, le vienen antes las despedidas que las fiestas. ¿Qué fenómeno muestra?|Congruencia con el ánimo|Dependencia del estado|Especificidad de contenido|Coinciden el ánimo actual y el contenido del recuerdo. No se sabe nada del ánimo que tenía al vivir aquello.",
      "Gonzalo piensa «lo mejor de mi vida ya se ha perdido y no he logrado nada». Según la especificidad de contenido, ¿a qué apunta esta idea?|A la depresión|A la ansiedad|A la fobia|La pérdida y el fracaso son temas propios de la depresión. La ansiedad gira en torno a un peligro futuro.",
      "¿Qué orden, de la superficie al fondo, siguen los niveles de Beck?|Automáticos, intermedias, centrales|Intermedias, automáticos, centrales|Automáticos, centrales, intermedias|En la superficie están los pensamientos automáticos, debajo las creencias intermedias y en el fondo las centrales.",
      "Según Bower, ¿por qué quien está asustado tiene más a mano otros momentos de susto?|La activación se extiende por la red|El esquema latente distorsiona los datos|La respuesta fisiológica borra lo neutro|Al activarse el nodo de una emoción, la activación se extiende a los recuerdos e ideas enlazados con ella."
    ],
    inc: [
      "Sobre los modelos de Beck y de Bower|La dependencia del estado es una ley bien replicada|Bower asigna un nodo de la red a cada emoción|Beck sitúa los errores tras la activación del esquema|La dependencia del estado se replica peor que la congruencia, así que no conviene presentarla como una ley."
    ],
    seq: [
      "Cadena del malestar emocional según Beck|Esquema disfuncional latente>Situación que activa el esquema>Errores en el procesamiento>Pensamientos automáticos"
    ],
    cls: [
      "Ánimo y memoria|Congruencia con el ánimo: importa el contenido; triste, recuerdo antes un entierro; se observa con más regularidad|Dependencia del estado: importa el ánimo al aprender; lo estudiado con calma vuelve mejor en calma; se replica peor"
    ] },
  { t: "Atender, interpretar, recordar",
    tip: "Un sesgo cognitivo es una tendencia sistemática a dar prioridad a cierta información. En la ansiedad, las pruebas más claras son las del sesgo de interpretación: lo ambiguo se lee como amenaza. El de atención está en debate, quizá porque el sondeo de puntos es poco fiable, y el de memoria aparece en el recuerdo, pero no en el reconocimiento. Entrenar sesgos por ordenador no sustituye hoy a una terapia.",
    v: [
      "Sesgo cognitivo=Tendencia sistemática a dar prioridad a cierto tipo de información",
      "Stroop emocional=Nombrar el color en que está escrita una palabra, a veces amenazante",
      "Sondeo de puntos=Responder a una señal que sustituye a un estímulo amenazante o a uno neutro",
      "Sesgo de interpretación=Tendencia a leer como amenaza la información ambigua",
      "Mitte (2008)=Halló sesgo de memoria en el recuerdo, pero no en el reconocimiento",
      "Kruijt et al. (2019)=No encontraron sesgo de atención en los datos iniciales de 13 ensayos",
      "Bar-Haim et al. (2007)=Hallaron un sesgo de atención hacia la amenaza con 172 estudios",
      "Entrenamiento de sesgos=Programas de ordenador que intentan corregir cómo se atiende o interpreta"
    ],
    g: [
      "En el Stroop emocional, el sesgo se infiere porque se tarda ___ en nombrar el color de las palabras amenazantes.|más|menos|igual",
      "Las pruebas más claras de sesgo en la ansiedad corresponden a la ___.|interpretación|atención|memoria",
      "El sesgo de memoria aparece cuando la persona recupera la información ___ pistas.|sin|con|mediante",
      "Una explicación de los datos contradictorios es que el sondeo de puntos es una tarea poco ___.|fiable|ética|exigente",
      "Entrenar la ___ da resultados algo mejores que otros entrenamientos, aunque muy variables.|interpretación|atención|memoria"
    ],
    tf: [
      "En la revisión de Vos et al. (2025), el sesgo de atención fue el que mejor predijo la ansiedad posterior.|F|Predecían algo los de interpretación y memoria, y el de atención no. El efecto conjunto era muy pequeño.",
      "Seleccionar unas informaciones y no otras es algo que hacen todas las personas, no solo las ansiosas.|V",
      "En el sondeo de puntos, responder antes cuando el punto sustituye al estímulo neutro indica atención a la amenaza.|F|Es al revés: lo indicaría responder antes cuando el punto sustituye al estímulo amenazante.",
      "El beneficio de entrenar sesgos hallado por Cristea et al. (2015) desaparecía al corregir el sesgo de publicación.|V"
    ],
    q: [
      "Inés envía un mensaje y ve que lo han leído sin contestar. Concluye que la otra persona está enfadada con ella. ¿Qué sesgo refleja?|De interpretación|De atención|De memoria|Un dato ambiguo se lee como amenaza. Es el sesgo mejor respaldado en la ansiedad social.",
      "A un grupo con ansiedad se le presenta una lista de palabras. ¿En qué prueba cabe esperar un sesgo hacia las amenazantes, según Mitte?|Recuerdo sin pistas|Reconocimiento de palabras|Memoria implícita|Mitte no halló sesgo en la memoria implícita ni en el reconocimiento, pero sí en el recuerdo.",
      "¿Qué cautela es razonable ante el choque entre Bar-Haim y Kruijt?|Quizá falle la prueba y no la idea|Los metaanálisis antiguos no sirven|El sesgo de atención ya está refutado|La tarea es poco fiable y los resultados llamativos se publican más, así que el debate sigue abierto.",
      "¿Qué tipo de estudio ayuda más a saber si los sesgos preceden a la ansiedad?|El que sigue a las personas en el tiempo|El que compara dos grupos en un solo día|El que reúne casos clínicos muy detallados|El seguimiento permite ver qué va antes. Así se observó que la predicción existe, pero es muy pequeña."
    ],
    inc: [
      "Sobre los sesgos en la ansiedad|Entrenarlos por ordenador sustituye hoy a la terapia|El de atención se discute por los datos del sondeo de puntos|El de memoria depende de cómo se pregunte|El entusiasmo por el entrenamiento de sesgos se ha enfriado, y hoy no sustituye a una terapia."
    ],
    seq: [],
    cls: [
      "Sesgo cognitivo|Atención: Stroop emocional; sondeo de puntos|Interpretación: lo ambiguo leído como amenaza; un saludo sin respuesta visto como enfado|Memoria: presente en el recuerdo; ausente en el reconocimiento"
    ] },
  { t: "Trampas del pensamiento",
    tip: "Las distorsiones cognitivas son atajos que todos usamos. No son mentiras ni falta de inteligencia, y a veces el pensamiento negativo es correcto. La abstracción selectiva se queda con un detalle, y la inferencia arbitraria concluye sin pruebas. La preocupación útil termina en un paso, y la inútil abre otro «¿y si…?». Corregir no es pensar en positivo, sino con precisión.",
    v: [
      "Inferencia arbitraria=Sacar una conclusión sin pruebas que la apoyen",
      "Abstracción selectiva=Quedarse con un detalle negativo e ignorar el conjunto",
      "Generalización excesiva=Pasar de un hecho aislado a «siempre» o «todo»",
      "Personalización=Atribuirse la causa de algo que no depende solo de uno",
      "Pensamiento dicotómico=Ver las cosas en dos extremos: perfecto o desastre",
      "Razonamiento emocional=Tomar lo que se siente como prueba de lo que ocurre",
      "Preocupación útil=Trata de un problema real y termina en un paso",
      "Fusión pensamiento-acción=Creer que pensar algo lo hace más probable o equivale a hacerlo"
    ],
    g: [
      "Las distorsiones cognitivas se entienden como ___ que todos usamos, sobre todo con prisa o miedo.|atajos|mentiras|síntomas",
      "Si una empresa ha anunciado despidos, el temor de un empleado por su puesto es un pensamiento ___.|realista|dicotómico|mágico",
      "La preocupación es una cadena de pensamientos que aparece casi siempre en forma de ___.|palabras|imágenes|sensaciones",
      "«Me siento culpable, luego algo habré hecho» es un ejemplo de razonamiento ___.|emocional|dicotómico|arbitrario",
      "La fusión pensamiento-acción se ha estudiado sobre todo en el trastorno ___.|obsesivo-compulsivo|de ansiedad generalizada|de estrés postraumático"
    ],
    tf: [
      "Corregir los pensamientos distorsionados consiste en sustituirlos por otros positivos.|F|El objetivo es pensar con precisión: el pensamiento es una hipótesis que se contrasta con los datos.",
      "Una misma frase puede contener varias distorsiones, porque los límites entre ellas son borrosos.|V",
      "Que a una persona le horrorice una imagen intrusa es señal de que en el fondo desea cumplirla.|F|Es al revés: que horrorice indica que la imagen va contra lo que la persona quiere.",
      "Lo que cambia en la ansiedad es la frecuencia de las distorsiones, su credibilidad y su coste.|V"
    ],
    q: [
      "Saúl recibe una evaluación con nueve apartados excelentes y uno mejorable, y solo habla del mejorable. ¿Qué distorsión encaja mejor?|Abstracción selectiva|Inferencia arbitraria|Generalización excesiva|El dato es real, pero se queda con un detalle negativo e ignora el conjunto. No concluye algo sin pruebas.",
      "El jefe de Lidia le pide que pase por su despacho, sin decirle para qué, y ella concluye que va a despedirla. ¿Qué distorsión encaja mejor?|Inferencia arbitraria|Abstracción selectiva|Pensamiento dicotómico|Llega a una conclusión sin pruebas. En la abstracción selectiva se fijaría en un solo detalle de algo más amplio.",
      "Darío teme no llegar a fin de mes, hace cuentas y llama al banco para aplazar un pago. ¿Qué muestra?|Preocupación útil|Catastrofismo|Fusión pensamiento-acción|Trata de un problema real y termina en un paso. La inútil abre otro «¿y si…?» sin nada que hacer.",
      "¿Qué alternativa a «me va a salir fatal» sería una buena reestructuración?|«Llevo bien tres temas y puedo aprobar»|«Seguro que me sale mejor que a nadie»|«No debo tener pensamientos negativos»|Se apoya en datos y es comprobable. Las otras dos son una predicción sin pruebas y una exigencia."
    ],
    inc: [
      "Sobre las distorsiones cognitivas|Revelan una falta de inteligencia o de sinceridad|Son más frecuentes con prisa, cansancio o miedo|Importa más ver el salto lógico que poner la etiqueta|Son atajos que todos usamos, no mentiras ni falta de inteligencia."
    ],
    seq: [],
    cls: [
      "Tipo de preocupación|Útil: problema real; acaba en un paso; hacer cuentas y llamar al casero|Inútil: algo improbable; no depende de uno; cada respuesta abre otro «¿y si…?»"
    ] },
  { t: "Nervios y rendimiento",
    tip: "En los exámenes, la preocupación perjudica más que la emocionalidad, porque compite con la tarea. La teoría del control atencional (Eysenck et al., 2007) predice que la ansiedad reduce la eficiencia antes que la eficacia: se compensa con más esfuerzo. No hay un nivel ideal de nervios válido para todos, y a rendir con ellos se aprende ensayando en condiciones de examen.",
    v: [
      "Preocupación=Lo que uno se dice ante un examen, como «voy a suspender»",
      "Emocionalidad=Lo que se nota en el cuerpo, como manos frías o nudo en el estómago",
      "Eficacia=Calidad del resultado obtenido",
      "Eficiencia=Resultado en relación con el esfuerzo que ha costado",
      "Teoría del control atencional=La ansiedad desvía recursos hacia la amenaza y se compensa con esfuerzo",
      "Memoria de trabajo=Espacio mental en el que mantenemos y manejamos la información",
      "Zona óptima individual=Propuesta de Hanin: cada deportista rinde mejor en un rango propio",
      "Liebert y Morris (1967)=Separaron dos componentes de la ansiedad ante los exámenes"
    ],
    g: [
      "El componente de la ansiedad ante los exámenes que más perjudica es la ___.|preocupación|emocionalidad|activación",
      "Según el control atencional, la ansiedad reduce antes la ___.|eficiencia|eficacia|motivación",
      "La persona ansiosa mantiene a menudo su resultado porque lo compensa con más ___.|esfuerzo|calma|confianza",
      "Para no atascarse en un examen, conviene decidir de antemano que, ante un bloqueo, se pasará a otra ___.|pregunta|asignatura|convocatoria",
      "Al preparar un examen conviene recuperar de memoria, porque releer da una falsa sensación de ___.|dominio|calma|esfuerzo"
    ],
    tf: [
      "Un corazón acelerado es compatible con hacer un buen examen.|V",
      "La relación entre ansiedad ante los exámenes y rendimiento demuestra que los nervios causan las malas notas.|F|No se sabe siempre qué va primero: las malas notas también pueden dar ansiedad.",
      "La relación entre ansiedad y peor memoria de trabajo es modesta y no prueba una causa.|V",
      "Hanin estableció un nivel medio de activación con el que rinde mejor cualquier deportista.|F|Propuso una zona óptima individual: el rango puede ser bajo para uno y alto para otro."
    ],
    q: [
      "Candela y su hermana sacan un ocho, pero Candela, muy ansiosa, ha necesitado el doble de repasos. Según Eysenck, ¿qué ha bajado en ella?|La eficiencia, no la eficacia|La eficacia, no la eficiencia|Tanto la eficacia como la eficiencia|El resultado es igual, así que la eficacia se mantiene. Empeora la relación entre resultado y esfuerzo.",
      "Unai domina el temario en casa, pero se bloquea en los simulacros. ¿Qué añadiría más a su preparación?|Ensayar con reloj y sin apuntes|Releer el temario más veces en casa|Esperar a no tener nervios para presentarse|A rendir con nervios se aprende ensayando con ellos, en condiciones parecidas a las del examen.",
      "¿Por qué la preocupación perjudica más que la emocionalidad?|Porque compite con la tarea|Porque eleva más la frecuencia cardiaca|Porque aparece solo después del examen|No se puede resolver un problema y calcular a la vez las consecuencias de fallarlo.",
      "Durante un examen, ¿qué conviene hacer al notar «los demás van más rápido»?|Reconocerlo y volver al enunciado|Discutir la idea hasta refutarla|Comprobar cuánto llevan los otros|Se reconoce la preocupación y se devuelve la atención a la tarea, sin discutir con ella."
    ],
    inc: [
      "Sobre la ansiedad y el rendimiento|Quienes tienen más ansiedad rinden peor sin apenas excepciones|La relación con las notas va de pequeña a moderada|La relajación puede sumar, pero no enseña a rendir con nervios|La relación es negativa, de pequeña a moderada, y hay muchas excepciones."
    ],
    seq: [],
    cls: [
      "Componente de la ansiedad ante los exámenes|Preocupación: «voy a suspender»; compite con la tarea; el que más perjudica|Emocionalidad: manos frías; nudo en el estómago; pulso acelerado"
    ] }
] },
{ n: 14, t: "Formas de ser ante el estrés", cap: 4, pir: "alta", mods: [
  { t: "Tipos A, C y D: auge y caída",
    tip: "El tipo A (prisa, competitividad y hostilidad) pareció duplicar el riesgo coronario, pero en las muestras grandes la relación es casi nula. El tipo C no tiene apoyo como causa de cáncer. El tipo D exige dos componentes, afecto negativo e inhibición social, y no predice la mortalidad, aunque se discute su relación con eventos adversos en enfermos coronarios. La lección es común: los efectos llamativos encogen con muestras mayores.",
    v: [
      "Tipo A=Patrón de prisa constante, competitividad y hostilidad",
      "Tipo B=Etiqueta para quien no mostraba el patrón de Friedman y Rosenman",
      "Tipo C=Amabilidad y contención de las emociones, según Temoshok",
      "Tipo D=Afecto negativo unido a inhibición social, según Denollet",
      "Inhibición social=No expresar las emociones por miedo al rechazo",
      "Myrtek (2001)=Halló una relación casi nula entre el patrón A y la enfermedad coronaria",
      "Petticrew et al. (2012)=Documentaron que la industria del tabaco financió esta investigación",
      "Hostilidad=Componente del patrón A que conserva algún interés, con efecto pequeño"
    ],
    g: [
      "Friedman y Rosenman, que describieron el tipo A, eran ___.|cardiólogos|psicoanalistas|epidemiólogos",
      "El tipo ___ se propuso como personalidad «propensa al cáncer».|C|D|A",
      "La correlación de 0,003 hallada por Myrtek indica una relación prácticamente ___.|nula|perfecta|moderada",
      "Lodder et al. (2023) no hallaron efecto del tipo D en la ___.|mortalidad|personalidad|hostilidad",
      "Del patrón tipo A, el componente que conserva algún interés es la ___.|hostilidad|prisa|competitividad"
    ],
    tf: [
      "En el Western Collaborative Group Study, los hombres tipo A mostraron al principio alrededor del doble de riesgo coronario.|V",
      "La financiación de la industria del tabaco demuestra que los datos sobre el tipo A eran falsos.|F|La financiación no demuestra que un dato sea falso, pero obliga a mirarlo con más cuidado.",
      "Para hablar de tipo D basta con sentir a menudo emociones desagradables.|F|Hacen falta los dos componentes: afecto negativo e inhibición social.",
      "En personas con enfermedad coronaria se mantuvo una asociación entre el tipo D y los eventos adversos en conjunto.|V"
    ],
    q: [
      "Fermín, hipertenso y fumador, atribuye su riesgo de infarto a ser competitivo. ¿Qué es lo que más protege su corazón?|Dejar de fumar y controlar la tensión|Cambiar su carácter competitivo por otro tranquilo|Expresar más sus emociones en el trabajo|El tabaco y la hipertensión son factores de riesgo bien establecidos. El tipo A no predice la enfermedad coronaria.",
      "Olalla se siente triste e irritable casi a diario, pero lo cuenta con naturalidad a sus amigos. ¿Por qué no encaja en el tipo D?|Le falta la inhibición social|Le falta el afecto negativo|Le falta la hostilidad|El tipo D une afecto negativo e inhibición social. Ella expresa lo que siente, así que solo cumple el primero.",
      "¿Qué lección comparten las historias de los tipos A, C y D?|El efecto encoge con muestras mayores|La personalidad no influye en nada|Los estudios pequeños dan datos más estables|Un hallazgo llamativo se rebaja con más datos. Conviene preguntar cuántas personas había y si se ha repetido.",
      "¿Por qué se dice que la idea del tipo C ha hecho daño?|Culpa al enfermo de su cáncer|Retrasó el estudio de la hipertensión|Favoreció la publicidad del tabaco|Sugiere a quien enferma que se lo ha buscado, sin que haya respaldo para el tipo C como causa de cáncer."
    ],
    inc: [
      "Sobre los tipos de personalidad y la enfermedad|El tipo A predice bien quién sufrirá un infarto|El tipo C carece de apoyo como causa de cáncer|El tipo D no predice la mortalidad|La relación inicial del tipo A con la enfermedad coronaria no se sostuvo en las muestras grandes."
    ],
    seq: [],
    cls: [
      "Tipo de personalidad|Tipo A: Friedman y Rosenman; prisa y competitividad; hostilidad|Tipo C: Temoshok; contención de las emociones; cáncer|Tipo D: Denollet; afecto negativo; inhibición social"
    ] },
  { t: "Rasgos que pesan en la salud",
    tip: "Los rasgos son dimensiones graduales, no tipos. De los cinco grandes, el neuroticismo es el más ligado a la ansiedad y la depresión, aunque parte de la asociación se debe a que los cuestionarios se solapan. La baja responsabilidad fue el único rasgo asociado a mayor mortalidad en Jokela et al. (2013). Los rasgos son estables, pero no un destino: cambian algo con la intervención.",
    v: [
      "Rasgos=Dimensiones en las que todos ocupamos algún punto",
      "Neuroticismo=Tendencia a sentir emociones desagradables con facilidad e intensidad",
      "Estabilidad emocional=Polo opuesto del neuroticismo",
      "Responsabilidad=Orden, constancia y autocontrol, también llamada tesón o conciencia",
      "Extraversión=Sociabilidad, energía y búsqueda de estímulos",
      "Amabilidad=Cooperación, confianza y consideración hacia los demás",
      "Apertura a la experiencia=Curiosidad, imaginación e interés por lo nuevo",
      "HR=Compara el ritmo al que ocurre algo en dos grupos, donde 1 es igualdad"
    ],
    g: [
      "La fobia ___ tiene lazos más débiles con la personalidad que otros trastornos de ansiedad.|específica|social|generalizada",
      "Parte de la relación entre neuroticismo y ansiedad se debe a que sus cuestionarios se ___.|solapan|contradicen|excluyen",
      "Una HR de 1,37 indica un 37 % más de mortalidad en términos ___.|relativos|absolutos|causales",
      "En los trastornos por consumo de sustancias pesa más la ___ que el neuroticismo.|desinhibición|amabilidad|apertura",
      "En la revisión de Roberts et al. (2017), el cambio de los rasgos fue mayor en ___.|estabilidad emocional|apertura a la experiencia|amabilidad"
    ],
    tf: [
      "La asociación entre baja responsabilidad y mortalidad se mantuvo al tener en cuenta las conductas de salud medidas.|V",
      "En el estudio de Jokela et al. (2013), la extraversión se asoció a vivir más años.|F|La baja responsabilidad fue el único de los cinco rasgos ligado a la mortalidad.",
      "Los rasgos de personalidad quedan fijados en la edad adulta y no cambian con la intervención.|F|Son estables, pero no fijos: con intervenciones cambian, con un efecto entre pequeño y medio.",
      "La apertura y la amabilidad apenas mostraron relación con los trastornos en el metaanálisis de Kotov et al. (2010).|V"
    ],
    q: [
      "Tras una terapia, Nuria sigue preocupándose más que sus amigas, pero ya viaja y decide sin aplazar. ¿Cómo se entiende este cambio?|Se ha movido dentro del mismo rasgo|Ha pasado de un tipo de persona a otro|No ha cambiado, porque sigue preocupándose|Los rasgos son dimensiones. No se ha convertido en otra persona, pero el cambio de posición es real y útil.",
      "Un titular dice que ser ordenado alarga la vida, citando a Jokela. ¿Qué objeción es la más adecuada?|Los datos son de observación|La muestra era demasiado pequeña|El rasgo decisivo era la extraversión|Se siguió a muchas personas, pero sin intervenir. No prueba que volverse más ordenado alargue la vida.",
      "¿Qué rasgo de los cinco grandes destaca en la salud física y cuál en el malestar psicológico?|Responsabilidad y neuroticismo|Neuroticismo y extraversión|Amabilidad y responsabilidad|La baja responsabilidad se asocia a mortalidad, y el neuroticismo alto, a ansiedad y depresión.",
      "¿Qué caracteriza a quien puntúa alto en neuroticismo?|Tarda más en volver a la calma|Busca más estímulos y compañía|Tiene peor autocontrol y menos orden|Percibe más amenazas, reacciona con más intensidad y tarda más en calmarse."
    ],
    inc: [
      "Sobre los rasgos y la salud|Una HR de 1,37 significa que muere el 37 % del grupo|El neuroticismo es el rasgo más ligado a la depresión|Los hábitos podrían explicar una parte del efecto de la responsabilidad|La HR es una comparación relativa entre dos grupos, no el porcentaje de personas que mueren."
    ],
    seq: [],
    cls: [
      "Rasgo de los cinco grandes|Neuroticismo: emociones desagradables intensas; más ligado a ansiedad y depresión; opuesto a la estabilidad emocional|Responsabilidad: orden y constancia; si es baja, más mortalidad; tesón"
    ] },
  { t: "Quererse, creerse capaz, sentir control",
    tip: "La autoestima responde a «¿cuánto valgo?», la autoeficacia a «¿puedo hacer esto?» y el lugar de control a «¿de qué depende lo que ocurre?». Bandura distingue la expectativa de eficacia (ser capaz de hacerlo) de la de resultado (si lo hago, funcionará). El control interno ayuda cuando algo se puede cambiar, pero ante lo incontrolable puede volverse culpa. Hoy, los autores de la indefensión aprendida creen que lo que se aprende es a detectar el control.",
    v: [
      "Autoestima=Valoración global de uno mismo",
      "Autoeficacia=Creencia en la propia capacidad para realizar una conducta concreta",
      "Expectativa de resultado=Creer que cierta conducta, si se hace, funcionará",
      "Lugar de control interno=Creer que lo que me ocurre depende de lo que hago",
      "Lugar de control externo=Creer que lo que ocurre depende de la suerte, el destino u otros",
      "Rotter (1966)=Autor que diferenció entre control interno y externo",
      "Logros propios=La más potente de las cuatro fuentes de la autoeficacia",
      "Indefensión aprendida=Dejar de intentar escapar tras sufrir daños inevitables"
    ],
    g: [
      "La fuente más potente de autoeficacia son los ___.|logros propios|elogios creíbles|modelos parecidos",
      "La autoestima es global, mientras que la autoeficacia es ___.|específica|estable|innata",
      "Ante lo incontrolable, un control interno puede convertirse en ___.|culpa|calma|optimismo",
      "Según Maier y Seligman (2016), ante un daño prolongado la ___ sería la respuesta por defecto.|pasividad|huida|agresión",
      "La autoestima baja predice la ___ posterior más que al revés.|depresión|ansiedad|hostilidad"
    ],
    tf: [
      "Leer las palpitaciones como señal de incapacidad reduce la autoeficacia.|V",
      "Un lugar de control interno es preferible en cualquier circunstancia.|F|Ayuda cuando algo se puede cambiar. Ante lo incontrolable puede convertirse en culpa.",
      "Subir la autoestima protege con fuerza frente a la ansiedad y la depresión.|F|Los efectos entre autoestima y síntomas son pequeños: no es una vacuna.",
      "En la ansiedad, la influencia entre autoestima y síntomas es parecida en los dos sentidos.|V"
    ],
    q: [
      "Bruno está seguro de que hablar con su casero resolvería la avería, pero no se ve capaz de llamarlo. ¿Qué tiene baja?|La expectativa de eficacia|La expectativa de resultado|El lugar de control externo|Confía en que la conducta funcionaría (resultado), pero duda de poder realizarla (eficacia).",
      "Mireia cree que aprobar depende de la suerte y de lo que quiera el profesor. ¿Qué concepto lo describe?|Lugar de control externo|Baja autoeficacia|Baja autoestima|Es una expectativa general sobre de qué depende lo que ocurre. No valora su capacidad ni su valía.",
      "Según la revisión de Maier y Seligman, ¿qué se aprende en realidad?|A detectar el control|A quedarse pasivo|A temer las descargas|La pasividad sería la respuesta por defecto. Lo aprendido es detectar que lo que uno hace sirve de algo.",
      "Para mejorar la autoeficacia de alguien que teme hablar en público, ¿qué opción aprovecha la fuente más potente?|Que practique por pasos y lo logre|Que un experto creíble le anime a hacerlo|Que vea a un compañero parecido lograrlo|Los logros propios son la fuente más potente. La persuasión y la observación también ayudan, pero menos."
    ],
    inc: [
      "Sobre las creencias acerca de uno mismo|La autoeficacia es una valoración global de la persona|El control externo se asocia a más ansiedad|El lugar de control es una expectativa general|La valoración global es la autoestima. La autoeficacia se refiere a una conducta concreta."
    ],
    seq: [],
    cls: [
      "Creencia sobre uno mismo|Autoestima: ¿cuánto valgo?; valoración global|Autoeficacia: ¿puedo hacer esto?; conducta concreta; Bandura|Lugar de control: ¿de qué depende lo que ocurre?; expectativa general; Rotter"
    ] },
  { t: "Dureza, optimismo e inteligencia emocional",
    tip: "La dureza de Kobasa (1979) combina compromiso, control y reto. No la confundas con el sentido de coherencia de Antonovsky (comprensible, manejable y con sentido) ni con la resiliencia, que es un proceso o un resultado. La inteligencia emocional puede entenderse como habilidad (Salovey y Mayer), que se mide con tareas, o como rasgo (Petrides), que se mide con cuestionarios. Ninguna característica personal sustituye a cambiar lo que provoca el estrés.",
    v: [
      "Dureza=Compromiso, control y reto ante las situaciones de estrés",
      "Compromiso=Implicarse en lo que se hace y encontrarle interés",
      "Reto=Ver el cambio como algo normal y como ocasión de aprender",
      "Resiliencia=Proceso o resultado de mantenerse o recuperarse tras la adversidad",
      "Sentido de coherencia=Vivir lo que ocurre como comprensible, manejable y con sentido",
      "Optimismo disposicional=Expectativa general de que las cosas irán bien",
      "Inteligencia emocional como habilidad=Percibir, facilitar, comprender y regular, evaluado con tareas",
      "Inteligencia emocional como rasgo=Cómo cree la persona que maneja sus emociones"
    ],
    g: [
      "Los tres componentes de la dureza son compromiso, control y ___.|reto|confianza|coherencia",
      "El sentido de coherencia es un concepto de ___.|Antonovsky|Kobasa|Petrides",
      "La inteligencia emocional como rasgo se mide con ___.|cuestionarios|tareas|entrevistas",
      "Puntuar alto en dureza se parece bastante a puntuar bajo en ___.|neuroticismo|extraversión|responsabilidad",
      "Kobasa estudió por qué algunos ___ muy estresados no enfermaban.|directivos|médicos|soldados"
    ],
    tf: [
      "El optimismo disposicional consiste en negar los problemas para no sufrir.|F|Es la expectativa general de que las cosas irán bien, que ayuda a seguir intentándolo.",
      "En la resiliencia intervienen también la familia, el dinero o los servicios disponibles.|V",
      "La relación con la salud es mayor si la inteligencia emocional se mide como rasgo que si se mide como habilidad.|V",
      "El concepto científico de inteligencia emocional nació con el libro de Goleman de 1995.|F|Es anterior: Salovey y Mayer lo plantearon en 1990. El libro de Goleman era de divulgación."
    ],
    q: [
      "Julián perdió su empleo y se recuperó con ayuda de su familia y de un servicio público. ¿Qué concepto describe mejor esa recuperación?|Resiliencia|Dureza|Optimismo|Es un proceso en el que intervienen también los apoyos. La dureza es una característica de la persona.",
      "Un test muestra caras y pide decir qué emoción expresan, con respuestas mejores y peores. ¿Qué mide?|Inteligencia emocional como habilidad|Inteligencia emocional como rasgo|Sentido de coherencia y optimismo|La habilidad se evalúa con tareas que tienen respuestas mejores y peores. El rasgo, con cuestionarios.",
      "¿Por qué no sorprende que la inteligencia emocional como rasgo se relacione más con la salud?|Sus frases se parecen a las de bienestar|Sus tareas son más difíciles y objetivas|Se mide sin preguntar a la propia persona|Preguntar lo bien que uno lleva sus emociones se parece mucho a preguntar por el bienestar.",
      "Una empresa con turnos dobles ofrece solo un taller de resiliencia. ¿Qué objeción es la más sólida?|No cambia lo que provoca el estrés|No sirve porque la resiliencia es innata|No incluye una prueba de personalidad|Las características personales influyen en cómo se vive el estrés, pero no sustituyen a cambiar su causa."
    ],
    inc: [
      "Sobre la dureza|Está demostrado que causa una mejor salud|Se relaciona con más apoyo social|Es una característica de la persona|Casi todos los datos son correlacionales, y se discute si aporta algo más allá del bajo neuroticismo."
    ],
    seq: [],
    cls: [
      "Concepto y componentes|Dureza (Kobasa): compromiso; control; reto|Sentido de coherencia (Antonovsky): comprensible; manejable; con sentido|Inteligencia emocional (Salovey y Mayer): percibir; facilitar; regular"
    ] }
] },
{ n: 15, t: "Tratar la ansiedad con pruebas", cap: 5, pir: "alta", mods: [
  { t: "Cambiar lo que se piensa y se hace",
    tip: "La terapia cognitivo-conductual (TCC) actúa sobre dos piezas que mantienen la ansiedad: sobrestimar el peligro y evitar comprobarlo. Supera al placebo con un efecto medio (g de 0,56). El tamaño del efecto depende del grupo de comparación, y frente a lista de espera casi todo luce más. Por internet y con apoyo de un terapeuta, rinde de forma similar a la presencial.",
    v: [
      "Formulación=Esquema compartido con la persona de qué mantiene el problema",
      "Psicoeducación=Explicar qué es la ansiedad y por qué el alivio de evitar sale caro",
      "Reestructuración cognitiva=Examinar un pensamiento como hipótesis y buscar una idea más ajustada",
      "Experimento conductual=Acción planificada para poner a prueba una predicción",
      "Prevención de recaídas=Prever los altibajos y dejar un plan escrito",
      "Placebo en psicoterapia=Intervención de comparación sin el ingrediente activo",
      "Terapia transdiagnóstica=Usa las mismas piezas para varios trastornos emocionales",
      "Protocolo unificado=Programa de Barlow aplicable a varios trastornos emocionales"
    ],
    g: [
      "Frente al placebo, el efecto de la TCC en la ansiedad es de tamaño ___.|medio|pequeño|grande",
      "La mayoría de los ensayos de TCC usó como comparación la lista de ___.|espera|control activo|fármacos",
      "Sin el ___ de un terapeuta, la TCC por internet no superó al tratamiento habitual en el pánico.|apoyo|diagnóstico|permiso",
      "A los 12 meses o más, las ventajas de la TCC no fueron significativas en ___.|el pánico|la ansiedad social|la ansiedad generalizada",
      "La TCC trata el pensamiento ansioso como una ___ que se contrasta con pruebas.|hipótesis|mentira|enfermedad"
    ],
    tf: [
      "El ensayo PsicAP añadió TCC en grupo al tratamiento habitual y redujo más la ansiedad que este por sí solo.|V",
      "Una g mayor frente a lista de espera que otra frente a placebo prueba que la primera terapia es mejor.|F|No son comparables: frente a no recibir nada, casi cualquier ayuda luce más.",
      "Con apoyo de un terapeuta, la TCC por internet rinde de forma similar a la presencial.|V",
      "Reestructurar consiste en cambiar «será un desastre» por «todo saldrá genial».|F|Las dos ideas son igual de poco comprobables. Se busca una idea más ajustada a los datos."
    ],
    q: [
      "Paloma cree que, si pregunta en clase, se reirán. Acuerda hacer una pregunta y anotar cómo reaccionan los demás. ¿Qué técnica usa?|Experimento conductual|Reestructuración cognitiva|Desensibilización sistemática|Hace algo planificado para poner a prueba su predicción, en lugar de examinarla solo con argumentos.",
      "¿Qué dos piezas mantienen la ansiedad según la TCC?|Sobrestimar el peligro y evitar|Reprimir la ira y somatizar|Pensar en negativo y dormir mal|La persona sobrestima el peligro y evita comprobar si tenía razón. La terapia trabaja sobre las dos.",
      "¿Qué caracteriza al protocolo unificado de Barlow?|Sirve para varios trastornos emocionales|Añade fármacos a la terapia de cada trastorno|Se aplica siempre por internet y sin terapeuta|Es un ejemplo de enfoque transdiagnóstico: usa las mismas piezas para varios trastornos emocionales.",
      "¿Qué se busca en la formulación del caso?|Explicar qué mantiene el problema|Poner una etiqueta diagnóstica precisa|Descubrir el origen infantil del miedo|Es un esquema compartido del círculo que mantiene el problema: predecir, evitar, sentir alivio y no comprobar."
    ],
    inc: [
      "Sobre las pruebas de la TCC en la ansiedad|La mayoría de los ensayos tenía una calidad alta|Más de la mitad de los ensayos usó lista de espera|El grupo de comparación cambia el tamaño del efecto|Solo una minoría de los ensayos, el 17,4 %, tenía alta calidad según Cuijpers et al. (2016)."
    ],
    seq: [
      "Pasos de un tratamiento cognitivo-conductual|Evaluación>Formulación>Psicoeducación>Reestructuración cognitiva>Experimentos conductuales>Exposición>Prevención de recaídas"
    ],
    cls: [] },
  { t: "Acercarse a lo temido",
    tip: "La exposición es el contacto planificado y repetido con lo temido, sin escapar y sin señales de seguridad. Es el ingrediente mejor apoyado en las fobias. Según el aprendizaje inhibitorio, el miedo antiguo no se borra: un recuerdo nuevo compite con él. Por eso no hace falta que la ansiedad baje en la sesión, sino que se incumpla lo esperado. La relajación no es imprescindible, y exponer nunca es obligar.",
    v: [
      "Exposición en vivo=Contacto real con la situación temida, como subir en ascensor",
      "Exposición imaginada=Se evoca con detalle la escena temida",
      "Exposición interoceptiva=Provocar a propósito las sensaciones corporales temidas",
      "Desensibilización sistemática=Jerarquía de escenas temidas unida a relajación",
      "Inhibición recíproca=Idea de Wolpe: no se puede estar relajado y asustado a la vez",
      "Habituación=Reducción de la respuesta de ansiedad al repetir el contacto",
      "Aprendizaje inhibitorio=Recuerdo nuevo que compite con el miedo sin borrarlo",
      "Señal de seguridad=Objeto, persona o maniobra que tranquiliza e impide aprender"
    ],
    g: [
      "Antes de la exposición se anota una ___ concreta de lo que se teme que ocurra.|predicción|solución|causa",
      "Wolpe explicó la desensibilización sistemática por ___.|inhibición recíproca|aprendizaje inhibitorio|habituación",
      "Repetir la exposición en otros lugares y a otras horas ayuda a ___ lo aprendido.|consolidar|borrar|evitar",
      "En la ansiedad social, la terapia ___ superó a la exposición en el metaanálisis de Ougrin.|cognitiva|virtual|farmacológica",
      "En la fobia a la sangre con desmayos, a la exposición se añade la ___.|tensión aplicada|relajación aplicada|respiración lenta"
    ],
    tf: [
      "Si la ansiedad no baja durante la sesión, la exposición ha fracasado.|F|Según el aprendizaje inhibitorio, importa que ocurra algo distinto de lo esperado, no que baje la ansiedad.",
      "Hoy se considera que la relajación no es el ingrediente necesario de la desensibilización sistemática.|V",
      "Según el aprendizaje inhibitorio, una exposición bien hecha borra el recuerdo del miedo.|F|El miedo antiguo no se borra: se forma un recuerdo nuevo que compite con él.",
      "En la práctica, la exposición y la terapia cognitiva suelen aplicarse juntas.|V"
    ],
    q: [
      "Ramiro temía desmayarse en el supermercado. Pasó mucho miedo hasta el final, pero no se desmayó. Según el aprendizaje inhibitorio, ¿qué cabe concluir?|Que ha podido aprender|Que debió relajarse antes de entrar|Que conviene volver a un paso más fácil|Se ha incumplido su expectativa. Lo decisivo es la diferencia entre lo previsto y lo ocurrido.",
      "Lorena ya viaja en metro, pero siempre agarrada a su botella de agua, y dice que sin ella no podría. ¿Qué convendría hacer?|Repetir el viaje sin la botella|Añadir relajación a cada viaje|Mantener la botella para que siga viajando|La botella es una señal de seguridad: puede concluir que se salvó gracias a ella y no aprender que el metro es seguro.",
      "¿Qué distingue la exposición terapéutica de obligar a alguien a afrontar su miedo?|Se explica, se pacta y se planifica|Se hace solo con la imaginación|Se detiene en cuanto aparece ansiedad|La persona sabe en cada momento qué va a hacer y para qué. Empujarla «por su bien» no es terapia.",
      "¿En qué caso no procede la exposición?|Miedo a una pareja violenta|Miedo a marearse en público|Miedo a volar en avión|La exposición no se aplica a peligros reales. En ese caso hay que proteger a la persona."
    ],
    inc: [
      "Sobre la exposición|Requiere relajarse antes de cada contacto con lo temido|Puede ser gradual o intensa|Dio resultados parecidos a la terapia cognitiva en conjunto|Lo que cuenta es el contacto con lo temido. La relajación no es un ingrediente imprescindible."
    ],
    seq: [
      "Un ensayo de exposición, paso a paso|Anotar una predicción concreta>Actuar sin señales de seguridad>Comparar lo previsto con lo ocurrido>Repetir en otros lugares y momentos"
    ],
    cls: [
      "Modalidad de exposición|En vivo: subir en ascensor; entrar en el metro|Imaginada: recrear una conversación temida; evocar la escena con detalle|Interoceptiva: girar en una silla para marearse; provocar sensaciones corporales"
    ] },
  { t: "Resolver, relacionarse, prepararse",
    tip: "La solución de problemas (D'Zurilla y Goldfried) sirve cuando hay un problema concreto con margen de acción, y el paso que más se salta es definirlo. Antes de entrenar habilidades sociales hay que preguntarse si falta la habilidad o sobra miedo: si sobra miedo, toca exposición. La inoculación de estrés de Meichenbaum tiene tres fases: conceptualización, adquisición y ensayo, y aplicación.",
    v: [
      "Orientación al problema=Verlo como algo abordable y frenar la reacción impulsiva",
      "Definición del problema=Pasar de una queja general a un enunciado concreto",
      "Modelado=Aprender una conducta viendo a alguien hacerla",
      "Retroalimentación=Información inmediata y concreta sobre lo hecho",
      "Estilo asertivo=Defender lo propio respetando al otro",
      "Estilo pasivo=Ceder ante la petición y quedarse molesto",
      "Inoculación de estrés=Dosis manejables de dificultad que preparan para otras mayores",
      "Conceptualización=Primera fase de Meichenbaum: entender cómo reacciona uno y qué lo empeora"
    ],
    g: [
      "En la solución de problemas, el paso que más se salta es la ___.|definición|decisión|orientación",
      "Al generar alternativas conviene proponer muchas y dejar para después su ___.|valoración|definición|enumeración",
      "La metáfora de la inoculación de estrés procede de las ___.|vacunas|alergias|cirugías",
      "El respaldo de la solución de problemas procede sobre todo de ensayos sobre ___.|depresión|pánico|fobias",
      "Relajación y autoinstrucciones se aprenden en la fase de ___ de la inoculación de estrés.|adquisición y ensayo|conceptualización|aplicación"
    ],
    tf: [
      "Si alguien sabe negarse con sus amigos y se bloquea ante su jefe, lo indicado es exposición a esa situación.|V",
      "Preocuparse por un problema es una forma de aplicar la solución de problemas.|F|Solucionar exige un problema concreto y con margen de acción. La preocupación puede dar vueltas sin fin.",
      "La inoculación de estrés empieza por la práctica en situaciones reales cada vez más exigentes.|F|Eso es la aplicación, la última fase. Se empieza por la conceptualización.",
      "Si solo se cuentan los ensayos con bajo riesgo de sesgo, el efecto de la solución de problemas se reduce.|V"
    ],
    q: [
      "Matías escribe: «Mi problema es que todo me supera». Según D'Zurilla y Goldfried, ¿qué debería hacer ahora?|Concretar en qué falla y cuándo|Hacer una lista larga de soluciones|Elegir la solución que menos cueste|Falta la definición. Sin un problema concreto, generar o elegir alternativas no lleva a ninguna parte.",
      "Un vecino pide a Elsa que le cuide el perro otra semana. Ella responde: «Esta semana no puedo, pero la próxima sí». ¿Qué estilo muestra?|Asertivo|Pasivo|Agresivo|Defiende lo suyo sin atacar y respeta al otro. El estilo pasivo cedería, y el agresivo atacaría.",
      "Leandro empezará en urgencias dentro de dos meses y quiere prepararse para la presión. ¿Qué entrenamiento encaja mejor?|Inoculación de estrés|Desensibilización sistemática|Entrenamiento en asertividad|Encaja cuando se sabe que llegará una situación difícil: se aprenden recursos y se practican de forma graduada.",
      "¿Qué orden siguen las fases de Meichenbaum?|Conceptualización, adquisición, aplicación|Adquisición, conceptualización, aplicación|Conceptualización, aplicación, adquisición|Primero se entiende la reacción, después se adquieren y ensayan recursos y al final se aplican."
    ],
    inc: [
      "Sobre estos entrenamientos|La conducta hábil es la misma en cualquier cultura|Trabajan sobre la persona y no sobre la situación externa|El ensayo de habilidades va seguido de retroalimentación|La conducta socialmente hábil depende del contexto y de la cultura."
    ],
    seq: [
      "Solución de problemas (D'Zurilla y Goldfried)|Orientación>Definición>Alternativas>Decisión>Aplicación y comprobación"
    ],
    cls: [
      "Estilo de respuesta|Pasivo: «Bueno… vale, no pasa nada»; ceder y quedarse molesto|Agresivo: «Eres un caradura»; defenderse atacando|Asertivo: «Este sábado no puedo, miramos el siguiente»; respetar al otro"
    ] },
  { t: "Pastillas: cuándo, cuáles y cuánto",
    tip: "Los ISRS e IRSN son la primera línea farmacológica en la ansiedad, aunque no haya depresión, y tardan unas semanas en actuar. Las benzodiacepinas alivian deprisa potenciando el GABA, pero producen tolerancia y dependencia: se usan a la dosis más baja y el menor tiempo posible, y no son un tratamiento de fondo. Ninguno de estos fármacos se deja de golpe ni sin el médico.",
    v: [
      "ISRS=Inhibidores selectivos de la recaptación de serotonina",
      "IRSN=Inhibidores de la recaptación de serotonina y noradrenalina",
      "GABA=Principal neurotransmisor inhibidor del cerebro",
      "Benzodiacepinas=Fármacos ansiolíticos de alivio rápido que potencian un neurotransmisor inhibidor",
      "Modelo escalonado=Empezar por la ayuda menos intensa que pueda bastar y subir si no funciona",
      "Riesgo en mayores=Caídas asociadas al consumo de benzodiacepinas",
      "Riesgo al mezclar con alcohol=Depresión respiratoria si se toman benzodiacepinas",
      "OR=Medida de asociación en la que 1 indica que no hay diferencia"
    ],
    g: [
      "Los ISRS tardan ___ en hacer efecto.|unas semanas|unas horas|unos minutos",
      "Las benzodiacepinas ___ la acción del GABA.|potencian|bloquean|sustituyen",
      "En el pánico, el mejor equilibrio entre eficacia y tolerancia lo ofrecen ___.|los ISRS|las benzodiacepinas|los hipnóticos",
      "Entrar en el metro solo con la pastilla en el bolsillo convierte el fármaco en una señal de ___.|seguridad|peligro|recaída",
      "El modelo escalonado de NICE propone empezar por la ayuda menos ___ que pueda funcionar.|intensa|conocida|costosa"
    ],
    tf: [
      "Los ISRS e IRSN tratan la ansiedad aunque la persona no tenga depresión.|V",
      "Las benzodiacepinas son la primera línea porque actúan antes que los antidepresivos.|F|La primera línea farmacológica son los ISRS e IRSN. Las benzodiacepinas se reservan para periodos cortos.",
      "Está demostrado que las benzodiacepinas causan demencia.|F|Hay una asociación, pero no prueba la causa: ansiedad e insomnio pueden ser señales tempranas de la demencia.",
      "Al empezar con un antidepresivo conviene un seguimiento más cercano, sobre todo en menores de 25 años.|V"
    ],
    q: [
      "Raúl empezó hace cinco días un ISRS, está más inquieto y quiere dejarlo porque «no funciona». ¿Qué información le faltó?|Que tarda semanas y al principio puede inquietar|Que solo actúa si también hay una depresión|Que debe tomarlo solo en momentos de crisis|El efecto tarda unas semanas y al principio puede haber inquietud. Avisarlo evita abandonos. Debe hablar con su médico.",
      "Gloria, que toma lorazepam desde hace meses, quiere suspenderlo hoy mismo por su cuenta. ¿Qué es lo correcto?|Retirarlo poco a poco con su médico|Suspenderlo hoy, porque crea dependencia|Mantenerlo siempre, porque le funciona|La retirada brusca puede ser peligrosa. La reducción es gradual y la planifica el médico.",
      "¿Qué diferencia hay entre el GABA y las benzodiacepinas?|Uno es neurotransmisor y las otras, fármacos|Uno excita el cerebro y las otras lo inhiben|Uno actúa en la ansiedad y las otras, en el sueño|El GABA es una sustancia propia del organismo. Las benzodiacepinas son fármacos que potencian su acción.",
      "¿Qué opciones sitúan las guías como principales en la ansiedad?|TCC e ISRS o IRSN|TCC y benzodiacepinas|Relajación e hipnóticos|La TCC y los ISRS o IRSN son las opciones principales, y cuenta la preferencia de la persona."
    ],
    inc: [
      "Sobre las benzodiacepinas|Son un tratamiento de fondo de la ansiedad|Pueden reducir la capacidad para conducir|Se usan durante el menor tiempo posible|Alivian el síntoma con rapidez, pero producen tolerancia y dependencia, y no son un tratamiento de fondo."
    ],
    seq: [],
    cls: [
      "Fármacos para la ansiedad|ISRS e IRSN: primera línea; tardan semanas en actuar; al principio pueden inquietar|Benzodiacepinas: uso breve; alivio rápido; tolerancia y dependencia"
    ] }
] },
{ n: 16, t: "Calmar el cuerpo y decidir bien", cap: 5, pir: "alta", mods: [
  { t: "Soltar los músculos, frenar la respiración",
    tip: "Jacobson ideó la relajación progresiva (tensar y soltar músculos), y Schultz, el entrenamiento autógeno (sensaciones de peso y calor). La relajación reduce la ansiedad con un efecto medio, pero a algunas personas les produce más. Al hiperventilar baja el dióxido de carbono, no el oxígeno. Respirar despacio cambia el cuerpo, lo que no demuestra una mejoría clínica. La técnica se entrena en momentos tranquilos.",
    v: [
      "Relajación progresiva=Tensar y soltar grupos musculares para notar la diferencia",
      "Entrenamiento autógeno=Concentración en sensaciones como peso, calor y calma corporal",
      "Respuesta de relajación=Propuesta de Benson: repetir una palabra o un foco sencillo",
      "Relajación aplicada=Técnica de Öst para calmarse deprisa ante los primeros signos de ansiedad",
      "Ansiedad inducida por relajación=Aumento de la inquietud al soltar el control durante el ejercicio",
      "Biorretroalimentación=Aprender a modificar una señal corporal al verla en una pantalla",
      "Variabilidad de frecuencia cardiaca=Pequeños cambios de ritmo entre un latido y el siguiente",
      "Bernstein y Borkovec=Difundieron una versión abreviada de la técnica de Jacobson"
    ],
    g: [
      "Al hiperventilar baja en la sangre el ___.|dióxido de carbono|oxígeno|cortisol",
      "En la relajación progresiva, el tiempo de soltar es ___ que el de tensar.|mayor|menor|más variable",
      "El entrenamiento autógeno se debe a ___.|Schultz|Jacobson|Benson",
      "La respiración lenta aumenta la variabilidad cardiaca ligada al nervio ___.|vago|óptico|ciático",
      "Las técnicas de relajación se entrenan mejor en momentos ___.|tranquilos|de crisis|de cansancio"
    ],
    tf: [
      "El entrenamiento autógeno pide contraer los músculos antes de notar el calor.|F|No usa la contracción: la persona se concentra en sensaciones. Tensar y soltar es la técnica de Jacobson.",
      "Un aumento de la variabilidad cardiaca al respirar despacio no demuestra una mejoría clínica.|V",
      "Respirar en una bolsa es una ayuda segura ante cualquier sensación de ahogo.|F|No se recomienda: si lo que ocurre es otra enfermedad, puede ser peligroso.",
      "Si la relajación aumenta la ansiedad, se puede acortar el ejercicio o hacerlo con los ojos abiertos.|V"
    ],
    q: [
      "Un terapeuta pide a Fernando que apriete el puño unos segundos, lo suelte y se fije en el cambio. ¿Qué técnica aplica?|Relajación progresiva|Entrenamiento autógeno|Respuesta de relajación|La relajación progresiva de Jacobson enseña a notar la diferencia entre tensión y calma.",
      "Jorge estrena la relajación en plena crisis, no le funciona y concluye que no sirve. ¿Qué error cometió?|No entrenarla antes, en calma|Practicarla sin haber hiperventilado|Elegir una técnica sin contracción muscular|La técnica se entrena en momentos tranquilos. Quien la estrena en plena crisis suele concluir que no sirve.",
      "Teresa se marea al respirar muy deprisa y cree que le falta oxígeno. ¿Qué explicación es correcta?|Ha bajado su dióxido de carbono|Ha bajado mucho su oxígeno en sangre|Ha subido su dióxido de carbono|Al hiperventilar se respira más de lo necesario y baja el dióxido de carbono. De ahí el mareo y el hormigueo.",
      "¿Qué se debate sobre la respiración lenta?|Si supera a un placebo creíble|Si puede modificar el ritmo cardiaco|Si se puede practicar sin aparatos|Un ensayo con placebo creíble no halló ventaja. Parte del beneficio puede deberse a la expectativa y a la pausa."
    ],
    inc: [
      "Sobre la relajación|Es la primera opción en el trastorno de pánico|Reduce la ansiedad con un efecto medio|Hay personas a las que les aumenta la ansiedad|En el pánico, la relajación no es la primera opción, aunque en conjunto reduzca la ansiedad."
    ],
    seq: [
      "Relajación progresiva con un grupo muscular|Tensar el músculo unos segundos>Soltarlo durante más tiempo>Pasar al grupo muscular siguiente"
    ],
    cls: [
      "Técnica y autor|Relajación progresiva: Jacobson; tensar y soltar músculos|Entrenamiento autógeno: Schultz; peso y calor; frescor en la frente|Respuesta de relajación: Benson; repetir una palabra"
    ] },
  { t: "Atención plena",
    tip: "La atención plena consiste en atender al presente, a propósito y sin juzgar. No es relajarse ni dejar la mente en blanco: darse cuenta de la distracción es parte del ejercicio. Su efecto depende de la comparación: es medio frente a no hacer nada y nulo, es decir, un empate, frente a tratamientos con respaldo. También puede tener efectos adversos, así que se adapta o se para si empeora a la persona.",
    v: [
      "Atención plena=Atender a lo que ocurre ahora, a propósito y sin juzgarlo",
      "MBSR=Programa de reducción del estrés creado por Kabat-Zinn en 1979",
      "MBCT=Programa de Segal, Williams y Teasdale para prevenir recaídas en la depresión",
      "Darse cuenta de la distracción=Parte del ejercicio de atención plena, no un fallo",
      "Observar=Meta de la atención plena, también cuando lo que hay es inquietud",
      "Calma=Meta de la relajación, que en la atención plena es solo bienvenida",
      "Goldberg et al. (2018)=Mostraron que el efecto del mindfulness cambia según la comparación",
      "Farias et al. (2020)=Revisaron los eventos adversos ligados a la meditación"
    ],
    g: [
      "La MBCT se pensó para prevenir recaídas en ___.|la depresión|el pánico|el estrés laboral",
      "El programa MBSR lo creó ___.|Kabat-Zinn|Teasdale|Jacobson",
      "La atención plena se adaptó al ámbito sanitario sin contenido ___.|religioso|corporal|cognitivo",
      "En el ensayo de Hoge et al. (2023), el MBSR se comparó con ___.|un ISRS|un placebo|una benzodiacepina",
      "Los eventos adversos de la meditación fueron más frecuentes en los estudios ___.|observacionales|experimentales|con placebo"
    ],
    tf: [
      "El objetivo de la atención plena es dejar la mente en blanco.|F|Se trata de observar lo que haya. Notar que la mente se ha ido y volver es parte del ejercicio.",
      "Las intervenciones de atención plena superan a no hacer nada con un efecto medio.|V",
      "La meditación es natural y no puede sentar mal a nadie.|F|Hay eventos adversos en algunas personas. Si aumenta la angustia o trae recuerdos traumáticos, hay que parar.",
      "La atención plena procede de tradiciones contemplativas orientales.|V"
    ],
    q: [
      "Un metaanálisis obtiene un efecto de 0,00 para la atención plena frente a tratamientos con respaldo. ¿Cómo se interpreta?|Rinde de forma parecida a ellos|Carece de utilidad clínica|Es preferible por tener menos riesgos|El cero indica un empate con algo que funciona. No significa que no sirva ni que sea superior.",
      "Ximena abandona la meditación porque «se distrae todo el rato y lo hace mal». ¿Qué le aclararía mejor el ejercicio?|Notar la distracción es parte de él|Debe concentrarse hasta no distraerse|Debe relajarse antes de meditar|El ejercicio consiste en atender, notar que la mente se ha ido y volver. La distracción no es un fallo.",
      "Al meditar, Martín revive un accidente y se siente irreal. ¿Qué debe hacer?|Parar y consultarlo|Alargar las sesiones|Seguir hasta relajarse|Si meditar aumenta la angustia, trae recuerdos traumáticos o causa irrealidad, hay que parar y comentarlo con un profesional.",
      "¿Qué frase refleja mejor la actitud de la atención plena?|«Noto un nudo y puedo seguir»|«Tengo que quitarme este nudo»|«Si respiro bien, el nudo se irá»|Se observa lo que hay sin luchar contra ello. Las otras dos buscan eliminar la sensación."
    ],
    inc: [
      "Sobre el ensayo de Hoge et al. (2023) con MBSR y escitalopram|Autoriza a cambiar la medicación por meditación|No incluyó un grupo placebo|Hubo menos efectos adversos con el programa|El ensayo tenía límites claros y no autoriza a nadie a cambiar su medicación por la meditación."
    ],
    seq: [
      "Un ejercicio típico de atención plena|Atender a la respiración>Notar que la mente se ha ido>Volver a la respiración"
    ],
    cls: [
      "Meta de la práctica|Relajación: buscar la calma; reducir la tensión muscular|Atención plena: observar también la inquietud; notar la distracción y volver"
    ] },
  { t: "Hipnosis, coaching y ejercicio",
    tip: "En la hipnosis la persona está despierta y puede negarse. Su efecto depende de la sugestionabilidad, no recupera recuerdos fiables y se usa como complemento. El coaching ayuda a alcanzar objetivos, pero no trata trastornos, y en España no es una profesión regulada. El ejercicio reduce los síntomas de ansiedad con un efecto entre pequeño y medio, y complementa el tratamiento sin sustituirlo.",
    v: [
      "Hipnosis=Procedimiento de atención concentrada en el que se responde a sugestiones",
      "Sugestión motora=Propuesta de movimiento, como «tu brazo se eleva solo»",
      "Sugestión de reto=Propuesta de incapacidad, como «no puedes doblarlo»",
      "Sugestión cognitiva=Propuesta sobre lo percibido, como «la mano se queda insensible»",
      "Sugestionabilidad=Facilidad de una persona para responder a lo que se le propone en hipnosis",
      "Coaching=Acompañamiento para alcanzar objetivos personales o profesionales",
      "Coaching cognitivo-conductual=Versión que toma recursos de la TCC y la solución de problemas",
      "Sesgo de publicación=Los estudios favorables se publican más y pueden inflar el efecto"
    ],
    g: [
      "La hipnosis suele inducirse con relajación, aunque también hay formas ___.|activas|dormidas|involuntarias",
      "En el dolor de laboratorio, el alivio con hipnosis fue mínimo en las personas ___ sugestionables.|poco|medianamente|muy",
      "En España, el coaching ___ una profesión regulada.|no es|ya es|siempre ha sido",
      "En la ansiedad, la hipnosis se entiende como un ___.|complemento|tratamiento único|método diagnóstico",
      "En quien teme sus sensaciones, el ejercicio provoca ___ en un contexto normal.|palpitaciones|recuerdos|sugestiones"
    ],
    tf: [
      "La hipnosis permite recuperar recuerdos olvidados con gran fiabilidad.|F|No recupera recuerdos fiables: puede crear recuerdos falsos vividos con mucha seguridad.",
      "Una persona hipnotizada puede negarse a una sugestión o parar.|V",
      "La cifra favorable del coaching cognitivo-conductual puede estar inflada por el sesgo de publicación.|V",
      "En un trastorno grave de ansiedad, el ejercicio puede sustituir al tratamiento.|F|Es un complemento útil, pero no sustituye al tratamiento cuando hay un trastorno grave."
    ],
    q: [
      "Emilio contrata un coach para hablar mejor en público y le cuenta que lleva semanas sin salir de casa por miedo. ¿Qué debe hacer el coach?|Derivarlo a un profesional sanitario|Aplicarle recursos de la TCC|Fijar con él objetivos más pequeños|Una ansiedad que impide salir es señal de derivación: el coaching no trata trastornos.",
      "Un hipnotizador dice: «Tu brazo está rígido, intenta doblarlo y verás que no puedes». ¿Qué tipo de sugestión usa?|De reto|Motora|Cognitiva|Propone no poder hacer algo. La motora propone un movimiento, y la cognitiva, un cambio en lo que se percibe.",
      "¿De qué depende en buena parte el efecto de la hipnosis?|De la sugestionabilidad|De la profundidad del sueño|De la pérdida de voluntad|La respuesta varía entre personas. No se duerme ni se pierde la voluntad.",
      "A Sergio le asusta notar el pulso acelerado. Además del efecto general sobre la ansiedad, ¿qué puede aportarle correr?|Aprender que ese pulso no es un infarto|Aprender a impedir que el pulso se acelere|Aprender a distraerse de sus sensaciones|Correr provoca palpitaciones en un contexto normal. Si hay enfermedad conocida o síntomas nuevos, se consulta antes."
    ],
    inc: [
      "Sobre la hipnosis|La persona queda dormida y sin voluntad|Puede inducirse sin relajación previa|Los ensayos sobre ansiedad eran pequeños|En la hipnosis la persona está despierta y atenta, y puede negarse o parar."
    ],
    seq: [],
    cls: [
      "Tipo de sugestión hipnótica|Motora: «tu brazo se eleva solo»; propone un movimiento|De reto: «no puedes doblarlo»; propone una incapacidad|Cognitiva: «la mano se va quedando insensible»; propone percibir algo distinto"
    ] },
  { t: "Elegir, combinar y mantener",
    tip: "La pregunta no es qué técnica es la mejor, sino qué necesita esta persona ahora. Primero se valora el riesgo, y después si el problema está en la situación o en la alarma, si hay un trastorno y qué prefiere la persona. Una misma técnica puede ayudar o convertirse en conducta de seguridad, según se use para hacer lo que importa o para no sentir nunca ansiedad. Mantener lo ganado también se planifica.",
    v: [
      "Atención escalonada=Ajustar la intensidad de la ayuda a la gravedad y a la respuesta",
      "Conducta de seguridad=Usar una técnica para no sentir nunca ansiedad",
      "Tropiezo=Un mal día, que no equivale a una vuelta al principio",
      "Plan escrito=Primeras señales, qué funcionó y a quién llamar",
      "Teléfono 024=Línea de atención a la conducta suicida",
      "Teléfono 016=Línea de atención a la violencia de género",
      "Teléfono 112=Línea de emergencias",
      "Combinar con sentido=Unir intervenciones cuando cada una cumple una función"
    ],
    g: [
      "Al decidir qué ayuda ofrecer, lo primero que se valora es ___.|el riesgo|la preferencia|el diagnóstico",
      "Si el problema es una carga excesiva, se actúa primero sobre ___.|la situación|la alarma|la respiración",
      "Entre opciones con respaldo parecido, decide la ___ de la persona.|preferencia|edad|personalidad",
      "Practicar en contextos nuevos evita que lo aprendido dependa de un solo ___.|lugar|fármaco|síntoma",
      "Los programas de prevención escolares y de adultos consiguen en promedio efectos ___.|pequeños|grandes|nulos"
    ],
    tf: [
      "La atención escalonada obliga a pasar por todos los peldaños, también en los casos graves.|F|No obliga a recorrerlos todos: un caso grave empieza más arriba.",
      "Si la situación es segura y la alarma salta igual, encajan la TCC y la exposición.|V",
      "Cuantas más técnicas se sumen a la vez, mejor será el resultado.|F|Sumar muchas sin saber para qué sirve cada una suele acabar en cansancio y abandono.",
      "Una misma técnica de respiración puede ayudar a una persona y estorbar a otra.|V"
    ],
    q: [
      "Silvia solo entra en el ascensor si antes respira despacio y se asegura de no notar nada. Si nota algo, sube andando. ¿Qué función cumple la técnica?|Conducta de seguridad|Exposición interoceptiva|Relajación aplicada|La usa para no sentir nunca ansiedad y escapa si la siente, así que no aprende que puede tolerarla.",
      "Una paciente en tratamiento por pánico dice que lleva días pensando en el suicidio. ¿Qué va primero?|Atender el riesgo sin esperar|Reforzar el plan de exposición|Preguntar qué terapia prefiere|El riesgo va siempre primero. Está el 024, o el 112 si hay peligro inmediato.",
      "Tras meses bien, Alfonso tiene una semana mala y teme haber vuelto al principio. ¿Qué respuesta encaja con la prevención de recaídas?|Es un tropiezo: retome su plan|Es una recaída: empiece la terapia de cero|Es casualidad: no cambie nada ni lo vigile|Los altibajos se esperan. El plan escrito recoge las primeras señales, qué funcionó y a quién llamar.",
      "¿Qué pregunta ayuda a saber si una técnica se ha vuelto conducta de seguridad?|Si no pudieras usarla, ¿irías igualmente?|¿Cuántos minutos al día la practicas en casa?|¿Notas menos palpitaciones cuando la usas?|Si la persona no iría sin la técnica, la usa para evitar la ansiedad y no para hacer lo que le importa."
    ],
    inc: [
      "Sobre elegir y mantener una intervención|El objetivo final es eliminar la ansiedad|Un caso grave puede empezar por un peldaño alto|Un buen plan recoge a quién llamar|La ansiedad es un sistema de protección. Se busca que se encienda cuando hace falta y no decida por la persona."
    ],
    seq: [
      "Atención escalonada, de menor a mayor intensidad|Información>Autoayuda guiada>Terapia>Tratamiento combinado o especializado"
    ],
    cls: [
      "Dónde está el problema|En la situación: carga de trabajo excesiva; deudas; conflicto con un compañero|En la alarma: pánico en un ascensor seguro; miedo a palomas inofensivas"
    ] }
] }
);

SP.register(window.COURSE);
})({});
