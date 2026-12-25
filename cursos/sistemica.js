(function(window){
// SAIMAP Psicología · Psicoterapias Sistémica y de Pareja
// Contenido alineado con el temario SAIMAP «Psicoterapias Sistémica y de Pareja» (v1.0, diciembre de 2026).
// Solo educativo: no es consejo médico, no sirve para diagnosticar ni capacita para hacer terapia.
window.COURSE = {
  id: "sistemica",
  title: "Psicoterapias Sistémica y de Pareja",
  short: "Sistémica",
  area: "Psicopatología, clínica y salud",
  rutas: { grado: { curso: 4 }, pir: { bloque: "Clínica, salud e intervención" } },
  temario: "Psicoterapias-Sistemica-y-de-Pareja_SAIMAP.pdf",
  capitulos: [
    { n: 1, t: "Pensar en relaciones: el origen de una mirada", from: 1, to: 2 },
    { n: 2, t: "Mensajes, círculos y enredos", from: 3, to: 5 },
    { n: 3, t: "Conocer a una familia: momentos, ambiente y mapas", from: 6, to: 7 },
    { n: 4, t: "En la sala: preguntar, dar otro sentido y actuar", from: 8, to: 10 },
    { n: 5, t: "Las escuelas, sus herederas y lo que muestran los ensayos", from: 11, to: 13 },
    { n: 6, t: "La pareja: entenderla, tratarla y protegerla", from: 14, to: 16 }
  ],
  units: []
};

// SAIMAP Psicología · Sistémica · Unidades 01–04
window.COURSE.units.push(
{ n: 1, t: "De las máquinas a las familias: historia del modelo", cap: 1, pir: "media", mods: [
  { t: "Sistemas que se regulan",
    tip: "Un sistema es un conjunto de elementos en interacción: para entenderlo hay que describir qué se hacen unos a otros. Bertalanffy aportó la teoría general de sistemas, Cannon la homeostasis y Wiener la cibernética, con la retroalimentación como concepto central. La negativa corrige la desviación y la positiva la amplifica, sin que ninguna sea buena o mala. Aplicado a la familia, todo esto es un préstamo de vocabulario.",
    v: [
      "Sistema=Conjunto de elementos en interacción, no una simple suma",
      "Cibernética=Estudio del control y la comunicación en los animales y en las máquinas",
      "Homeostasis=Procesos que mantienen estables variables como la temperatura corporal",
      "Retroalimentación=El resultado de una acción vuelve al sistema y modifica la acción siguiente",
      "Retroalimentación negativa=Circuito que reduce la desviación, como el de un termostato",
      "Retroalimentación positiva=Circuito que aumenta la desviación, como una bola de nieve que rueda",
      "Ludwig von Bertalanffy=Biólogo austriaco que formuló la teoría general de sistemas",
      "Conferencias Macy=Encuentros de Nueva York (1946–1953) donde coincidieron Wiener, Bateson y Mead"
    ],
    g: [
      "El término homeostasis lo popularizó en 1932 el fisiólogo Walter ___.|Cannon|Wiener|Shannon",
      "Quien llevó la palabra homeostasis a la familia en los años cincuenta fue Don ___.|Jackson|Weakland|Whitaker",
      "El regulador centrífugo de una máquina de vapor es un ejemplo de retroalimentación ___.|negativa|positiva|amplificadora",
      "Norbert Wiener presentó la ___ en 1948.|cibernética|teoría de juegos|teoría de sistemas",
      "Que una familia se describa bien con la palabra «circuito» es un préstamo de ___.|vocabulario|leyes físicas|datos clínicos"
    ],
    tf: [
      "Una broma que rebaja la tensión en la mesa funciona como retroalimentación negativa.|V",
      "Si una discusión va a más con cada grito, el circuito es de retroalimentación negativa, porque perjudica a la pareja.|F|Es positiva: cada vuelta amplifica la desviación. El adjetivo no juzga si el resultado es bueno o malo.",
      "Las ideas de Bertalanffy venían de los años treinta, aunque su libro de referencia es de 1968.|V",
      "La cibernética demostró que las familias obedecen las mismas leyes que un termostato.|F|Es un préstamo de vocabulario: describir bien una familia como circuito no demuestra que siga esas leyes."
    ],
    q: [
      "Noa llega nerviosa, su hermano se contagia, ella se altera más y él también, hasta que acaban los dos llorando. ¿Qué proceso se describe?|Retroalimentación positiva|Retroalimentación negativa|Homeostasis familiar|Cada vuelta aumenta la desviación inicial. Que el resultado sea desagradable no la convierte en negativa.",
      "¿Qué observó Jackson en algunas familias cuando uno de sus miembros cambiaba?|Que algo parecía empujar a la vuelta atrás|Que los demás cambiaban en la misma dirección|Que la comunicación con el entorno se interrumpía|Por eso habló de homeostasis familiar: parecía haber un empuje hacia el punto de partida.",
      "Según la teoría general de sistemas, ¿qué hace falta para entender un sistema?|Describir la interacción entre las partes|Describir a fondo cada una de las partes|Localizar la parte que causa el desajuste|Lo decisivo es la interacción: no basta con describir las piezas, hay que ver qué se hacen unas a otras.",
      "¿Qué indica el adjetivo «negativa» en la retroalimentación negativa?|Que el circuito corrige la desviación|Que el circuito daña a quien participa|Que el circuito impide la comunicación|Los adjetivos solo dicen si el circuito reduce o aumenta el cambio. No son juicios de valor."
    ],
    inc: [
      "Sobre los orígenes del modelo|Wiener acuñó la homeostasis para describir familias|Bertalanffy buscó principios comunes a sistemas muy distintos|Bateson y Mead coincidieron con Wiener en las conferencias Macy|La homeostasis viene de la fisiología (Cannon, 1932) y fue Jackson quien la llevó a la familia."
    ],
    seq: [
      "Circuito de un termostato en invierno|Baja la temperatura>El termostato enciende la calefacción>Sube la temperatura>El termostato apaga la calefacción"
    ],
    cls: [
      "Tipo de retroalimentación|Negativa: termostato; regulador centrífugo; broma que calma la discusión|Positiva: bola de nieve; escalada de insultos; gritos que provocan más gritos"
    ] },
  { t: "Mensajes, paradojas y dilemas",
    tip: "Tres teorías formales completan el equipaje del modelo, y ninguna nació pensando en familias. Shannon estudió cuánta información pasa por un canal con ruido, no qué significa. Los tipos lógicos de Whitehead y Russell sirvieron a Bateson para separar el mensaje del mensaje sobre el mensaje. La teoría de juegos distingue suma cero y suma no nula, y el dilema del prisionero muestra que la estructura de la situación puede llevar a un mal resultado común.",
    v: [
      "Teoría de la información=Modelo matemático de la transmisión de señales de Claude Shannon (1948)",
      "Ruido=Perturbación que sufre el canal al transmitir una señal",
      "Roman Jakobson=Lingüista del esquema de emisor, mensaje, código, canal y contexto (1960)",
      "Tipos lógicos=Regla por la que una clase no puede ser miembro de sí misma",
      "Suma cero=Lo que gana una parte lo pierde la otra, como en el ajedrez",
      "Suma no nula=Los participantes pueden ganar o perder a la vez",
      "Dilema del prisionero=Juego de 1950 en el que delatar conviene a cada uno y perjudica a los dos",
      "Robert Axelrod=Organizó torneos de ordenador con juegos que se repiten"
    ],
    g: [
      "La teoría de Shannon mide cuánta información pasa, no su ___.|significado|pérdida|cantidad",
      "Whitehead y Russell expusieron los tipos lógicos en los ___ Mathematica.|Principia|Elementa|Fundamenta",
      "La teoría de juegos la desarrollaron en 1944 Von Neumann y ___.|Morgenstern|Weaver|Axelrod",
      "La mayoría de las relaciones de convivencia son situaciones de suma ___.|no nula|cero|constante",
      "Para Bateson, un mensaje y el mensaje sobre ese mensaje pertenecen a ___ distintos.|niveles|canales|códigos"
    ],
    tf: [
      "El esquema de emisor, mensaje, código, canal y contexto se debe a Shannon.|F|Es del lingüista Jakobson (1960), aunque a menudo se atribuya a Shannon.",
      "En los torneos de Axelrod destacó una estrategia que empezaba cooperando y luego devolvía lo recibido.|V",
      "En el dilema del prisionero, a cada detenido le conviene callar haga lo que haga el otro.|F|Por separado, a cada uno le conviene delatar. Callar los dos es mejor que delatar los dos.",
      "Bateson usó los tipos lógicos como una traslación libre a la comunicación.|V"
    ],
    q: [
      "Tras una discusión, Gael y Marina esperan que el otro dé el primer paso y pasan una semana sin hablarse. ¿Qué explica mejor el atasco?|La estructura de la situación|La mala intención de uno de los dos|La pérdida de señal en el canal|Como en el dilema del prisionero, ceder solo parece una derrota y no ceder ninguno perjudica a ambos.",
      "¿Qué cambia cuando un juego se repite muchas veces?|Caben la confianza y las represalias en cadena|Se convierte en un juego de suma cero|Deja de importar lo que decida el otro|La convivencia es un juego repetido: abre la puerta a la confianza, pero también a las represalias.",
      "¿Qué tomó Bateson de la teoría de los tipos lógicos?|La distinción entre niveles de mensaje|La medida de la información perdida|La interdependencia de las decisiones|Un mensaje y un mensaje sobre ese mensaje pertenecen a niveles distintos. Si se confunden, surge el malentendido.",
      "¿Cuál de estas situaciones es de suma cero?|Una partida de ajedrez entre amigos|El reparto de tareas en una pareja|El dilema de los dos prisioneros|En el ajedrez, lo que uno gana lo pierde el otro. En las otras dos, ambos pueden ganar o perder a la vez."
    ],
    inc: [
      "Sobre las teorías formales que inspiraron el modelo|Los tipos lógicos predicen quién enfermará|La obra de Shannon se editó con Weaver en 1949|La teoría de juegos trata decisiones interdependientes|La lógica matemática no predice quién enfermará: Bateson la usó solo como metáfora de la comunicación."
    ],
    seq: [
      "Antecedentes formales por fecha|Principia Mathematica (1910–1913)>Teoría de juegos (1944)>Teoría matemática de Shannon (1948)>Dilema del prisionero (1950)>Esquema de Jakobson (1960)"
    ],
    cls: [
      "Autor y aportación|Teoría de la información: Shannon; canal y ruido; señal|Tipos lógicos: Whitehead y Russell; niveles de mensaje|Teoría de juegos: Von Neumann y Morgenstern; suma cero; decisiones interdependientes"
    ] },
  { t: "Los pioneros y sus lugares",
    tip: "En los años cincuenta, varios equipos de Estados Unidos empezaron a reunir a familias enteras, al principio sin conocerse. En Palo Alto conviene separar dos cosas: el proyecto Bateson (1952–1962), de investigación, y el Mental Research Institute, fundado por Jackson y dedicado también a la terapia. Ackerman y Jackson crearon en 1962 «Family Process», la primera revista del campo.",
    v: [
      "Nathan Ackerman=Tendió en Nueva York el puente entre el psicoanálisis y la familia",
      "Murray Bowen=Ingresó a familias completas en una unidad de investigación (1954–1959)",
      "Virginia Satir=Autora de «Conjoint Family Therapy» (1964), centrada en la emoción y el encuentro",
      "Ivan Boszormenyi-Nagy=Introdujo la dimensión ética: lealtades y deudas entre generaciones",
      "Proyecto Bateson=Investigación sobre la comunicación en Palo Alto entre 1952 y 1962",
      "MRI=Instituto de Palo Alto fundado por Don Jackson",
      "Family Process=Primera revista del campo, creada en 1962 por Ackerman y Jackson",
      "Mara Selvini Palazzoli=Figura principal del foco de Milán en los años setenta"
    ],
    g: [
      "Theodore ___ describió en Yale patrones de familias con un hijo con esquizofrenia.|Lidz|Wynne|Bowen",
      "Gregory Bateson era de formación ___.|antropólogo|psiquiatra|matemático",
      "Poco después de su fundación se incorporó al MRI Paul ___.|Watzlawick|Ackerman|Minuchin",
      "En los años setenta, Salvador Minuchin trabajaba en ___.|Filadelfia|Palo Alto|Milán",
      "En España el modelo se difundió desde finales de los años ___.|setenta|cincuenta|noventa"
    ],
    tf: [
      "El Mental Research Institute lo fundó Gregory Bateson como continuación de su proyecto.|F|Lo fundó Don Jackson. El proyecto Bateson era otra cosa: un equipo de investigación.",
      "Según Ackerman, el conflicto interpersonal suele preceder al intrapsíquico.|V",
      "Las conclusiones causales de Lidz y Wynne sobre la esquizofrenia se han confirmado con el tiempo.|F|No se han sostenido. Describieron patrones familiares, pero su lectura causal se abandonó.",
      "El MRI se dedicó también a la terapia y sobrevivió al proyecto Bateson.|V"
    ],
    q: [
      "Un terapeuta de los años cincuenta sostiene que lo que ocurre entre los miembros de la familia acaba dentro de cada uno. ¿De quién es esta idea?|Nathan Ackerman|Carl Whitaker|Lyman Wynne|Ackerman defendió que el conflicto interpersonal suele preceder al intrapsíquico.",
      "¿Qué ocurría en los años cincuenta con muchas personas ingresadas por esquizofrenia?|Mejoraban, volvían a casa y recaían|Empeoraban en cuanto las visitaban|Se curaban al alejarse de los suyos|Fue uno de los motivos por los que varios equipos de Estados Unidos empezaron a reunir a familias enteras.",
      "¿Cómo se veía hablar con los parientes del paciente en la psicoterapia de los años cincuenta?|Como una interferencia|Como un apoyo necesario|Como una fuente de datos|Predominaba una psicoterapia psicoanalítica e individual, y el contacto con la familia se evitaba.",
      "¿Qué diferencia al proyecto Bateson del MRI?|El primero era solo de investigación|El primero lo dirigía Don Jackson|El primero se dedicaba a la terapia|El proyecto Bateson investigaba la comunicación. El MRI, de Jackson, se dedicó también a la terapia."
    ],
    inc: [
      "Sobre los pioneros|Bowen fundó «Family Process» junto con Satir|Lyman Wynne trabajó en el Instituto Nacional de Salud Mental|Whitaker puso el acento en la emoción y el encuentro|La revista la fundaron Ackerman y Jackson en 1962."
    ],
    seq: [
      "Hitos de la terapia familiar|Comienza el proyecto Bateson (1952)>Artículo del doble vínculo (1956)>Libro de Ackerman sobre la vida familiar (1958)>Fundación de «Family Process» (1962)>«Conjoint Family Therapy» de Satir (1964)"
    ],
    cls: [
      "Foco en la historia del modelo|Palo Alto: Gregory Bateson; John Weakland; Mental Research Institute|Nueva York, años cincuenta: Nathan Ackerman|Filadelfia, años setenta: Salvador Minuchin"
    ] },
  { t: "El observador entra en la escena",
    tip: "En la cibernética de primer orden el terapeuta mira el sistema desde fuera y lo corrige. En la de segundo orden, asociada a von Foerster, quien observa forma parte de lo observado. No debe confundirse con la «segunda cibernética» de Maruyama (1963), que trata de los procesos que amplifican la desviación. La crítica feminista mostró que describir la familia como un circuito de piezas equivalentes ocultaba el poder y el género.",
    v: [
      "Cibernética de primer orden=El observador se sitúa fuera del sistema que describe",
      "Cibernética de segundo orden=El observador forma parte de lo observado",
      "Heinz von Foerster=Físico, figura clave de la cibernética de los sistemas que observan",
      "Segunda cibernética=Expresión de 1963 para los procesos que amplifican la desviación",
      "Magoroh Maruyama=Autor que habló en 1963 de procesos amplificadores de la desviación",
      "Constructivismo=Cada persona organiza activamente su experiencia",
      "Construccionismo social=Los significados se crean entre personas, en el lenguaje y la cultura",
      "Crítica feminista=Denunció que el modelo de circuito ocultaba el poder y el género"
    ],
    g: [
      "En el primer orden, la verdad del problema se ___.|descubre|construye|negocia",
      "El riesgo propio del segundo orden es ___ y no decidir.|diluirse|imponer|corregir",
      "La «segunda cibernética» de Maruyama se refiere a la retroalimentación ___.|positiva|negativa|nula",
      "En enero de 2024, Alemania aprobó ampliar la terapia sistémica del seguro público a los ___.|menores|jubilados|cuidadores",
      "La idea de que los significados se crean entre personas es propia del ___ social.|construccionismo|constructivismo|conductismo"
    ],
    tf: [
      "La «segunda cibernética» de Maruyama y la cibernética de segundo orden son dos nombres de la misma propuesta.|F|Maruyama trata de procesos que amplifican la desviación, y el segundo orden, del observador.",
      "Según el segundo orden, la pregunta del terapeuta ya cambia la conversación.|V",
      "El segundo orden dejó atrás los tratamientos manualizados, que hoy ya no se emplean.|F|Hoy conviven dos almas: la conversacional y la de los tratamientos manualizados puestos a prueba en ensayos.",
      "Para la crítica feminista, agresor y agredida no son dos elementos simétricos de un bucle.|V"
    ],
    q: [
      "En supervisión, Irene comenta que lo que vio en la familia dependía también de sus ideas, su cultura y su lugar en la sala. ¿Desde qué posición habla?|Cibernética de segundo orden|Cibernética de primer orden|Segunda cibernética de Maruyama|Se incluye a sí misma en lo que observa. Maruyama hablaba de amplificar la desviación, no del observador.",
      "¿Qué papel asume el terapeuta en la cibernética de primer orden?|Experto que corrige|Interlocutor que abre posibilidades|Testigo neutral que no interviene|El interlocutor que abre posibilidades corresponde al segundo orden.",
      "¿Qué riesgo se asocia a la cibernética de primer orden?|El de imponer|El de diluirse|El de no decidir|Quien se coloca como experto externo corre el riesgo de imponer. Diluirse y no decidir es riesgo del segundo orden.",
      "Si todo relato es una construcción, ¿qué respuesta práctica se da ante una situación peligrosa?|Humildad al interpretar y firmeza ante el riesgo|Neutralidad ante todos los relatos de la familia|Dejar la decisión a lo que acuerde la familia|Es la respuesta más extendida al debate sobre los límites del segundo orden."
    ],
    inc: [
      "Sobre las dos almas actuales del modelo|La psicoeducación familiar pertenece al alma conversacional|El diálogo abierto pertenece al alma conversacional|La terapia conductual de pareja se ha puesto a prueba en ensayos|La psicoeducación familiar es un tratamiento manualizado estudiado en ensayos clínicos."
    ],
    seq: [],
    cls: [
      "Posición del terapeuta|Primer orden: fuera del sistema; el problema se descubre; experto que corrige; riesgo de imponer|Segundo orden: dentro de lo que observa; el problema se construye; interlocutor; riesgo de diluirse"
    ] }
] },
{ n: 2, t: "La familia vista como un conjunto vivo", cap: 1, pir: "media", mods: [
  { t: "Quién está dentro: partes, límites y niveles",
    tip: "Un sistema familiar se describe por sus componentes, relaciones, límites e intercambios con el entorno. Ninguna familia es del todo cerrada: varía la permeabilidad de sus límites. Los subsistemas más citados son el conyugal, el parental y el fraterno, y la pareja puede terminar mientras el equipo de crianza continúa. Por encima está el suprasistema, que Bronfenbrenner ordenó en niveles.",
    v: [
      "Límite=Lo que separa el interior del exterior y regula qué entra y qué sale",
      "Sistema abierto=El que intercambia con su medio",
      "Subsistema conyugal=La pareja como pareja",
      "Subsistema parental=Quienes cuidan y ponen normas",
      "Subsistema fraterno=El que forman los hermanos",
      "Suprasistema=Barrio, escuela, sistema de salud y cultura que rodean a la familia",
      "Mesosistema=Relaciones entre los entornos en los que la persona participa",
      "Exosistema=Entornos que influyen en la persona sin que ella participe en ellos"
    ],
    g: [
      "Lo que varía de una familia a otra es la ___ de sus límites.|permeabilidad|existencia|antigüedad",
      "El modelo ecológico de los entornos del desarrollo es de Urie ___ (1979).|Bronfenbrenner|Bertalanffy|Boszormenyi-Nagy",
      "La cultura, las leyes y los valores forman el ___.|macrosistema|exosistema|mesosistema",
      "Bronfenbrenner añadió más tarde el ___, que recoge el paso del tiempo.|cronosistema|suprasistema|microsistema",
      "Con un divorcio, el subsistema que termina es el ___.|conyugal|parental|fraterno"
    ],
    tf: [
      "Una misma persona puede pertenecer a varios subsistemas a la vez.|V",
      "Una familia que comenta poco sus problemas fuera de casa es un sistema cerrado y, por ello, enfermizo.|F|Ninguna familia es del todo cerrada, y ninguna forma es enfermiza en sí misma: importa si le sirve ahora.",
      "El turno de noche de la madre es un ejemplo de microsistema para el hijo.|F|Es exosistema: influye en el hijo sin que él participe. El microsistema es, por ejemplo, su aula.",
      "A veces el cambio que necesita una familia no está dentro de ella.|V"
    ],
    q: [
      "Separados desde marzo, Joel y Amaia discuten por la fecha de una excursión de su hija y acaban reprochándose la ruptura. ¿Qué planos mezclan?|El conyugal y el parental|El parental y el fraterno|El conyugal y el fraterno|La excursión atañe a la crianza (parental), y la ruptura, a la pareja (conyugal).",
      "La tutora de Biel llama a sus padres para acordar cómo ayudarle. ¿Qué nivel de Bronfenbrenner ilustra?|El mesosistema|El exosistema|El macrosistema|Se relacionan dos entornos en los que Biel participa: la escuela y la casa.",
      "¿Qué función tienen los límites de un sistema?|Separar y regular el intercambio|Impedir la entrada de información|Asignar a cada persona un único lugar|Separan el interior del exterior y regulan qué entra y qué sale. No son un muro.",
      "¿Cuándo resulta adecuada una frontera familiar más o menos permeable?|Cuando sirve a lo que la familia necesita|Cuando los vecinos conocen los problemas|Cuando nadie de fuera entra en la casa|Ninguna forma es enfermiza en sí misma. Importa si resulta útil para esa familia en ese momento."
    ],
    inc: [
      "Sobre los subsistemas|Al terminar la pareja termina también el parental|El fraterno está formado por los hermanos|En cada subsistema se espera algo distinto de la persona|El subsistema conyugal puede terminar y el parental continuar: siguen siendo un equipo de crianza."
    ],
    seq: [
      "Niveles de Bronfenbrenner, del más próximo al más amplio|Microsistema>Mesosistema>Exosistema>Macrosistema"
    ],
    cls: [
      "Nivel ecológico de un niño|Microsistema: su casa; su aula|Exosistema: turno de noche de la madre|Macrosistema: cultura; leyes; permiso por nacimiento"
    ] },
  { t: "Lo que el conjunto tiene y las piezas no",
    tip: "Las propiedades clásicas describen lo que aparece entre las personas. Totalidad: un cambio en una parte repercute en las demás. Equifinalidad: inicios distintos, un mismo final. Multifinalidad: un mismo inicio, finales distintos. El truco es mirar qué se repite. Jackson (1965) añadió que las familias se organizan con unas pocas reglas, muchas de ellas implícitas.",
    v: [
      "Totalidad=Un cambio en una parte repercute en las demás",
      "No sumatividad=El conjunto no se deduce sumando a los individuos",
      "Equifinalidad=Desde inicios distintos se llega a un mismo final",
      "Multifinalidad=Desde un mismo inicio se llega a finales distintos",
      "Entropía=Tendencia de un sistema aislado al desorden",
      "Neguentropía=Orden que exige que entre algo de fuera",
      "Regla implícita=Norma familiar que se cumple sin que nadie la haya dicho nunca",
      "Metarregla=Norma sobre quién puede cambiar las normas o si se pueden comentar"
    ],
    g: [
      "Otro nombre de la multifinalidad es ___.|equicausalidad|equifinalidad|neguentropía",
      "Dos personas tranquilas con una relación explosiva ilustran la ___.|no sumatividad|equifinalidad|neguentropía",
      "Que las familias se organizan con un número pequeño de reglas lo propuso ___ en 1965.|Jackson|Bateson|Minuchin",
      "La entropía aplicada a las familias es solo una ___.|imagen|ley|medida",
      "Decidir quién puede cambiar las normas de casa es una ___.|metarregla|regla explícita|regla fraterna"
    ],
    tf: [
      "Si varias personas parten de la misma experiencia y acaban de formas distintas, se habla de equifinalidad.|F|Es multifinalidad: se repite el inicio. En la equifinalidad se repite el final.",
      "Según la idea de equifinalidad, del síntoma no se puede deducir la causa.|V",
      "La totalidad implica que, si una persona mejora, las demás mejoran de inmediato.|F|Implica que el cambio repercute en los demás, no siempre a mejor de inmediato: hay que aprender a convivir de otro modo.",
      "Una regla implícita puede hacerse visible cuando alguien la incumple.|V"
    ],
    q: [
      "Tres compañeros de trabajo sufren insomnio: uno por deudas, otro por dolor crónico y otra tras una mudanza. ¿Qué propiedad ilustra?|Equifinalidad|Multifinalidad|Totalidad|Se repite el final, el insomnio, con comienzos distintos.",
      "Dos gemelas pierden a su abuelo. Una se vuelca en los amigos y la otra se aísla. ¿Qué propiedad ilustra?|Multifinalidad|Equifinalidad|Entropía|Se repite el inicio y cambian los finales. De una experiencia adversa no se deduce el futuro.",
      "En casa de Vera, nadie ha dicho nunca que no se pregunte por el primer matrimonio del padre, pero todos lo evitan. ¿Qué es?|Una regla implícita|Una regla explícita|Un subsistema|Se cumple sin haberse formulado. Una regla explícita sería, por ejemplo, «se cena a las nueve».",
      "¿Qué pregunta ayuda a descubrir las reglas de una familia?|¿Qué pasaría si alguien las rompiera?|¿Quién tiene la culpa de lo que pasa?|¿Cuál fue la causa original de todo?|Al imaginar o ver el incumplimiento, la regla se hace visible."
    ],
    inc: [
      "Sobre las propiedades de los sistemas|La entropía explica las crisis con leyes físicas|La equifinalidad se acepta fuera del modelo sistémico|La neguentropía requiere aportes del exterior|Aplicada a familias, la entropía es solo una imagen. No es termodinámica."
    ],
    seq: [],
    cls: [
      "¿Qué se repite?|Equifinalidad: mismo final; ansiedad de orígenes distintos; tres razones para faltar a clase|Multifinalidad: mismo inicio; hermanos que viven distinto un divorcio; equicausalidad"
    ] },
  { t: "Seguir igual o cambiar",
    tip: "La morfostasis mantiene la forma del sistema, y ahí encaja la homeostasis. La morfogénesis la cambia, y un sistema sano combina ambas. Watzlawick, Weakland y Fisch (1974) distinguieron el cambio 1, dentro de las reglas, del cambio 2, que cambia las propias reglas y no siempre es mejor. Explicar cualquier fracaso terapéutico con la homeostasis no se puede refutar, y por eso no explica nada.",
    v: [
      "Morfostasis=Procesos que mantienen la forma del sistema",
      "Morfogénesis=Procesos que modifican la forma del sistema",
      "Cambio 1=Se modifica algo dentro de las reglas, que siguen intactas",
      "Cambio 2=Cambian las propias reglas del juego",
      "Rigidez=Resultado de una familia con morfostasis y sin morfogénesis",
      "Caos=Resultado de cambiar las normas cada semana sin nada estable",
      "Watzlawick, Weakland y Fisch=Autores que en 1974 distinguieron dos maneras de cambiar",
      "Explicación irrefutable=La que sirve para cualquier resultado y por eso no explica nada"
    ],
    g: [
      "La homeostasis se refiere a la ___ del sistema.|estabilidad|transformación|apertura",
      "Pisar el acelerador sin cambiar de marcha es una imagen del ___.|cambio 1|cambio 2|desorden",
      "La distinción entre cambio 1 y cambio 2 es de ___.|1974|1956|1965",
      "Tratar a una chica de quince años como si tuviera ocho es un exceso de ___.|morfostasis|morfogénesis|entropía",
      "A menudo, el cambio 2 consiste en ___ algo.|dejar de hacer|repetir más veces|hacer con más fuerza"
    ],
    tf: [
      "La homeostasis se define como la tendencia del sistema al cambio.|F|Se refiere a la estabilidad. Los procesos que cambian la forma son la morfogénesis.",
      "Si hace frío, basta con subir la calefacción: a veces el cambio 1 es la solución adecuada.|V",
      "Para que haya cambio 2 tiene que producirse un giro espectacular en la familia.|F|No tiene por qué ser espectacular. A menudo consiste en dejar de hacer algo.",
      "Atribuir a la resistencia toda falta de mejoría es una explicación que no se puede refutar.|V"
    ],
    q: [
      "Los padres de Aitor le ponen media hora más de estudio cada vez que suspende: primero una, luego dos, luego tres. ¿Qué hacen?|Cambio 1|Cambio 2|Morfogénesis|Es la misma receta con más dosis: cambian la cantidad y las reglas siguen intactas.",
      "En lugar de vigilar los deberes, unos padres pactan con su hija que ella organice las tardes y revisan juntos el acuerdo cada mes. ¿Qué ha ocurrido?|Cambio 2, porque cambian las reglas|Cambio 1, porque siguen hablando de deberes|Homeostasis, porque vuelve la calma en casa|Ya no juegan a vigilar y esquivar: ha cambiado el juego, no la dosis.",
      "Una familia no ha hecho la tarea acordada. Antes de hablar de resistencia, ¿qué conviene comprobar?|Si la tarea se entendió y era posible|Qué equilibrio protege la familia|Qué miembro necesita el síntoma|Conviene mirar antes lo más simple: si se entendió, si era posible y si se consultó a quien debía hacerla.",
      "¿Qué caracteriza a un sistema familiar sano?|Que combina estabilidad y cambio|Que mantiene siempre las mismas normas|Que renueva sus normas cada semana|Solo morfostasis es rigidez, y solo morfogénesis, caos."
    ],
    inc: [
      "Sobre el cambio 1 y el cambio 2|El cambio 2 es siempre preferible al cambio 1|El cambio 1 deja intactas las reglas|Muchas dificultades se resuelven con cambio 1|El cambio 2 no siempre es mejor: identificarlo con la mejora es una trampa típica."
    ],
    seq: [
      "Del cambio 1 al cambio 2 en la hora de llegada|Quitar el móvil>Quitar el móvil y la paga>Quitar el móvil, la paga y la moto>Preguntar qué hora ve razonable>Pactarla por escrito y revisarla al mes"
    ],
    cls: [
      "Tipo de cambio|Cambio 1: más de lo mismo; pisar el acelerador; aumentar el castigo|Cambio 2: nuevas reglas; cambiar de marcha; pactar en vez de vigilar"
    ] },
  { t: "Hasta dónde llega la comparación",
    tip: "Decir que la familia es un sistema es útil, y decir que no es más que un sistema es un error. La metáfora oculta la biología, la desigualdad, la responsabilidad y el contexto material. Autores del propio campo, como Paul Dell, criticaron que la homeostasis se tratara como una fuerza con voluntad. Lo útil es convertir la imagen en una hipótesis comprobable, que podría resultar falsa.",
    v: [
      "Paul Dell=Criticó desde el propio campo que se hablara de la homeostasis como una fuerza",
      "Hipótesis comprobable=Afirmación sobre conductas observables que podría resultar falsa",
      "Frase vaga=Afirmación que no se puede desmentir con ninguna observación",
      "Contexto material=Vivienda, empleo, migración y enfermedad que la metáfora deja en la sombra",
      "Función del síntoma=Hipótesis a veces útil, pero no una ley",
      "Familia psicosomática=Etiqueta abandonada que suponía un tipo de hogar para cada trastorno",
      "Registro=Anotar durante dos semanas si dos conductas ocurren juntas",
      "Responsabilidad=Lo que tienen las personas y no los componentes electrónicos, porque deciden"
    ],
    g: [
      "Un sistema no necesita ni ___ nada: solo se observan conductas que se repiten juntas.|quiere|cambia|recibe",
      "En un circuito las piezas pesan parecido, y en una casa hay diferencias de ___.|poder|señal|temperatura",
      "Hoy se describe qué ___ una familia concreta, no qué es.|hace|causa|necesita",
      "El valor de una hipótesis está en que puede resultar ___.|falsa|circular|completa",
      "La metáfora ilumina que un problema puede ___ por lo que ocurre alrededor.|mantenerse|heredarse|medirse"
    ],
    tf: [
      "En una familia, todo síntoma cumple una función.|F|Es una hipótesis a veces útil, no una ley. Los síntomas de una demencia, por ejemplo, no benefician a nadie.",
      "Se puede hacer terapia sistémica con una sola persona, sin reunir a toda la familia.|V",
      "Las tensiones familiares pueden ser consecuencia del trastorno y no su origen.|V",
      "Las etiquetas del tipo «familia esquizofrénica» se mantienen porque la investigación las ha confirmado.|F|No resistieron la comprobación. Hoy se describe qué hace cada familia en una situación concreta."
    ],
    q: [
      "Un terapeuta anota: «La tos de Sara equilibra a la familia». ¿Cómo haría comprobable esa frase?|Describiendo qué hace cada uno cuando tose|Buscando otro síntoma que también equilibre|Preguntando a los padres si están de acuerdo|Una hipótesis comprobable describe conductas que se pueden registrar y que podrían no ocurrir juntas.",
      "Un registro muestra que Elsa se marea también los días sin discusiones, casi siempre antes de gimnasia. ¿Qué conviene hacer?|Buscar en el colegio y consultar al pediatra|Mantener que el mareo une a sus padres|Concluir que la familia oculta conflictos|El dato no encaja con la hipótesis familiar, que debe abandonarse o cambiarse.",
      "¿Qué criticaron autores como Paul Dell en los años ochenta?|Que se tratara la homeostasis como una fuerza|Que se describieran secuencias de conducta|Que se trabajara con una sola persona|Frases como «el sistema necesita el síntoma» atribuyen voluntad a algo que no la tiene.",
      "¿Qué oculta la metáfora del sistema cuando se toma al pie de la letra?|La biología, el poder y la responsabilidad|La influencia mutua entre las personas|La utilidad de los cambios pequeños|Un circuito no tiene trastorno bipolar, desigualdad ni decisiones. Las familias, sí."
    ],
    inc: [
      "Sobre los límites del modelo|Un trastorno bipolar es un mensaje de la familia|Buscar un único culpable suele ser poco útil|El peso de la pobreza y la discriminación se debate|La biología es una de las cosas que la metáfora oculta: ese trastorno no es un mensaje familiar."
    ],
    seq: [],
    cls: [
      "La metáfora del sistema|Ilumina: lo que mantiene un problema; efecto de un cambio pequeño; poca utilidad de buscar un culpable|Oculta: biología; desigualdad; intención y responsabilidad; vivienda y empleo"
    ] }
] },
{ n: 3, t: "Lo que decimos y lo que hacemos al decirlo", cap: 2, pir: "alta", mods: [
  { t: "Cinco reglas de toda conversación",
    tip: "Watzlawick, Beavin y Jackson (1967) formularon cinco axiomas: no es posible no comunicar, hay contenido y relación, cada uno puntúa la secuencia, la comunicación es digital y analógica y los intercambios son simétricos o complementarios. Lo analógico es continuo y ambiguo, y lo digital, discreto y con sintaxis. Ni la simetría ni la complementariedad son patológicas: el problema es la rigidez.",
    v: [
      "Pragmática=Estudio de los efectos de la comunicación en la conducta",
      "Aspecto de contenido=El dato que transmite un mensaje",
      "Aspecto de relación=Indica cómo hay que tomar el dato y qué lugar ocupa cada uno",
      "Puntuación de la secuencia=Punto en el que cada uno sitúa el comienzo de la interacción",
      "Comunicación digital=Signos arbitrarios y discretos, sobre todo palabras",
      "Comunicación analógica=Gesto, tono, postura y distancia, de carácter continuo y ambiguo",
      "Escalada simétrica=Competencia creciente por no quedar por debajo del otro",
      "Complementariedad rígida=Uno siempre decide y el otro siempre cede"
    ],
    g: [
      "Los cinco axiomas los publicaron Watzlawick, ___ y Jackson.|Beavin|Bateson|Haley",
      "El aspecto de ___ clasifica al de contenido.|relación|sintaxis|canal",
      "Un volumen de voz que sube poco a poco es un ejemplo de lo ___.|analógico|digital|simétrico",
      "La comunicación ___ carece de un «no» o un «si… entonces».|analógica|digital|verbal",
      "La relación entre quien enseña y quien aprende es ___.|complementaria|simétrica|analógica"
    ],
    tf: [
      "La comunicación analógica es discreta, y la digital, continua.|F|Es al revés: lo analógico es continuo, como un volumen que sube, y lo digital, discreto, como una palabra.",
      "Una relación complementaria no es patológica en sí misma.|V",
      "Los cinco axiomas de la comunicación son obra de Gregory Bateson.|F|Son de Watzlawick, Beavin y Jackson (1967). Atribuirlos a Bateson es una trampa habitual.",
      "Algunos autores objetan que no toda conducta sin intención es comunicación.|V"
    ],
    q: [
      "«No te cuento mis planes porque los criticas», dice Iker. «Los critico porque me entero tarde», responde Paula. ¿Qué axioma ilustra?|La puntuación de la secuencia|La comunicación analógica|El contenido y la relación|Describen el mismo intercambio, y cada uno coloca el comienzo en la conducta del otro.",
      "Dos vecinos compiten por tener la terraza más bonita y cada mejora de uno provoca otra mayor del otro. ¿Qué se observa?|Una escalada simétrica|Una complementariedad rígida|Una puntuación compartida|Ambos compiten por quedar por encima. En la complementariedad rígida uno decide siempre y el otro cede.",
      "Una pareja discute cada noche sobre quién friega, pero lo que duele es no sentirse tenido en cuenta. ¿En qué nivel está el problema?|En el de relación|En el de contenido|En el de canal|Los platos son el contenido. Si se me tiene en cuenta o no pertenece a la relación.",
      "¿Por qué unas lágrimas pueden malinterpretarse?|Porque lo analógico es ambiguo|Porque lo digital carece de sintaxis|Porque los gestos son signos arbitrarios|Lo analógico expresa bien la relación, pero es ambiguo: las lágrimas pueden ser de pena o de alivio."
    ],
    inc: [
      "Sobre los axiomas de la comunicación|Los intercambios simétricos son mejores que los complementarios|El silencio ante otra persona también se interpreta|Lo digital es excelente para los contenidos|Ninguno es mejor. Los problemas aparecen con la rigidez de cualquiera de los dos."
    ],
    seq: [
      "Orden de los cinco axiomas|No es posible no comunicar>Contenido y relación>Puntuación de la secuencia>Digital y analógica>Simétrica y complementaria"
    ],
    cls: [
      "Tipo de comunicación|Digital: palabras; signos arbitrarios; sintaxis precisa; discreta|Analógica: tono de voz; postura; continua; ambigua"
    ] },
  { t: "Hablar de cómo hablamos",
    tip: "Metacomunicar es comunicar sobre la comunicación, y Bateson lo observó en animales que juegan. Ante lo que alguien muestra de sí caben tres respuestas: confirmación, rechazo y desconfirmación. El rechazo discrepa, pero reconoce al otro. La desconfirmación lo trata como si no existiera, y los autores de Palo Alto la consideraban la más dañina. Metacomunicar ayuda con calma y seguridad, no como acusación.",
    v: [
      "Metacomunicación=Hablar del propio modo de hablar, con palabras o con gestos",
      "Confirmación=Responder reconociendo lo que el otro siente, como «entiendo que estés triste»",
      "Rechazo=No estar de acuerdo, pero reconocer que el otro ha hablado",
      "Desconfirmación=Tratar al otro como si no existiera",
      "Señal de juego=Marco que evita que un mordisco entre animales sea una agresión",
      "Pausa pactada=Parar con una señal acordada en frío y con hora para retomar",
      "Metacomunicar para acusar=Usar vocabulario técnico contra el otro en vez de describir el patrón",
      "Describir el patrón=Hablar de lo que hacen ambos, sin señalar a uno solo"
    ],
    g: [
      "«No creo que sea para tanto» es un ejemplo de ___.|rechazo|desconfirmación|confirmación",
      "Seguir mirando el móvil cuando alguien dice que está triste es una ___.|desconfirmación|metacomunicación|confirmación",
      "La señal para hacer una pausa conviene acordarla en ___.|frío|caliente|público",
      "Bateson observó la metacomunicación en animales que ___.|juegan|duermen|cazan",
      "Sin una hora para ___, la pausa se vive como un portazo.|retomar|disculparse|ceder"
    ],
    tf: [
      "El rechazo es más dañino que la desconfirmación, porque contradice abiertamente al otro.|F|Los autores de Palo Alto consideraban más dañina la desconfirmación: el rechazo al menos reconoce al otro.",
      "Una sonrisa que rebaja una frase dura es una forma de metacomunicar.|V",
      "Decirle a la pareja «estás haciendo una escalada simétrica» es un buen modo de metacomunicar.|F|Acusa con vocabulario técnico. Metacomunicar sería describir lo que hacen ambos.",
      "Metacomunicar puede estorbar cuando alguien teme la reacción del otro.|V"
    ],
    q: [
      "Adrián cuenta que le han denegado la beca. Su hermana pregunta qué hay para cenar. ¿Qué respuesta ha recibido?|Desconfirmación|Rechazo|Confirmación|No discrepa: actúa como si no hubiera hablado. En el rechazo le habría dicho, por ejemplo, que exagera.",
      "¿Cuál de estas frases metacomunica de forma útil?|«Creo que los dos subimos la voz»|«Siempre tienes que gritarme»|«Eres tú quien rompe la calma»|Describe el patrón de ambos. Las otras dos acusan al otro.",
      "Lola pide parar una discusión y se va a la cama sin decir más. Su pareja le escribe hasta la una. ¿Qué faltó en la pausa?|Acordar cuándo retomar|Explicar quién empezó|Pedir una disculpa antes|Funciona acordar una señal y una hora para retomar. Sin ella, la pausa parece un portazo.",
      "¿Qué distingue al rechazo de la desconfirmación?|Que reconoce que el otro ha hablado|Que muestra acuerdo con el otro|Que evita hablar de sentimientos|El rechazo no está de acuerdo, pero toma en serio al otro. La desconfirmación lo ignora."
    ],
    inc: [
      "Sobre la metacomunicación|Es más útil cuanto más alterados estén los dos|Puede hacerse con palabras o con el cuerpo|Conviene que lleve a un acuerdo pequeño|Ayuda si ambos están razonablemente tranquilos. Si alguno está desbordado, estorba."
    ],
    seq: [
      "Una pausa que funciona|Acordar en frío una señal>Notar que sube la tensión>Hacer la señal y decir cuándo se sigue>Parar>Retomar a la hora acordada"
    ],
    cls: [
      "Respuesta a «esto me importa»|Confirmación: «entiendo que te importe»|Rechazo: «no es para tanto»; «no lo veo así»|Desconfirmación: cambiar de tema; seguir con el móvil"
    ] },
  { t: "Dónde se pierde un mensaje",
    tip: "Un mensaje puede perderse en quien habla, en quien escucha, en el propio mensaje, en el canal o en el contexto, y localizar la fuga orienta la solución. Ante un mensaje incongruente tendemos a creer al gesto, pero el gesto es ambiguo: es mejor preguntar que adivinar. El 93 % no verbal es una mala lectura de los experimentos de Mehrabian (1967). Escuchar de forma activa no equivale a dar la razón.",
    v: [
      "Fuga en quien habla=Dar rodeos o usar un tono que contradice las palabras",
      "Fuga en quien escucha=Preparar la respuesta mientras el otro todavía habla",
      "Fuga en el mensaje=Ser vago, mezclar cinco temas o decir «siempre» y «nunca»",
      "Fuga en el canal=Tratar un asunto delicado por texto, que pierde el tono",
      "Fuga en el contexto=Hablar con niños delante, con prisa o con ruido",
      "Mensaje incongruente=Las palabras dicen una cosa y la cara, otra",
      "Albert Mehrabian=Autor de los experimentos de 1967 mal citados con el 93 %",
      "Escucha activa=Entender y resumir lo que dice el otro, sin que eso sea darle la razón"
    ],
    g: [
      "«A ver si colaboras más» falla porque el mensaje es ___.|vago|largo|incongruente",
      "Los experimentos de Mehrabian usaron palabras ___ y tonos contradictorios.|sueltas|técnicas|extranjeras",
      "Ante un gesto que contradice las palabras, la regla es ___.|preguntar|adivinar|callar",
      "Es mejor describir una ___ que atribuir un rasgo.|conducta|intención|causa",
      "Conviene ___ lo que ha dicho el otro antes de contestar.|resumir|rebatir|valorar"
    ],
    tf: [
      "Según Mehrabian, el 93 % de lo que se comunica en una conversación es no verbal.|F|Sus experimentos trataban palabras sueltas y tonos contradictorios sobre el agrado. No valen para una conversación.",
      "Existe un diccionario de gestos fiable que permite saber qué siente la otra persona.|F|El lenguaje no verbal es ambiguo y no existe ese diccionario. Es más fiable preguntar.",
      "Se puede entender muy bien a alguien y seguir en desacuerdo con él.|V",
      "Si la fuga está en el canal, mejorar la redacción sirve de poco.|V"
    ],
    q: [
      "Emma rompe a llorar al leer en el chat «vale, haz lo que quieras», escrito sin mala intención. ¿Dónde está la fuga más clara?|En el canal|En el contexto|En quien habla|El mensaje de texto pierde el tono, que es lo que habría aclarado la intención.",
      "¿Cuál es la mejor petición a un compañero de piso?|«¿Puedes sacar la basura los jueves?»|«A ver si te implicas más en la casa»|«Nunca haces nada que te pida»|Es concreta y posible. Las otras son vagas o contienen un «nunca» imposible de discutir.",
      "«Estoy bien», dice Saúl con los brazos cruzados y la mirada baja. ¿Qué respuesta es más adecuada?|«Te noto serio, ¿es por algo?»|«Ya sé que estás enfadado»|«Pues entonces no hay problema»|El gesto es ambiguo: puede ser enfado, sueño o cansancio. Preguntar es más fiable que adivinar.",
      "¿Por qué muchas personas se resisten a resumir lo que ha dicho el otro?|Temen que parezca una cesión|Creen que alarga la discusión|Piensan que ya lo han entendido|Confunden entender con ceder. Escuchar de forma activa no obliga a dar la razón."
    ],
    inc: [
      "Sobre los mensajes incongruentes|El gesto revela siempre lo que siente la persona|Solemos creer más al gesto que a las palabras|Una mandíbula apretada puede deberse a un dolor de muelas|El gesto es ambiguo: la regla práctica es preguntar, no adivinar."
    ],
    seq: [],
    cls: [
      "Dónde está la fuga|En quien escucha: filtrar por experiencias pasadas; preparar la respuesta|En el mensaje: «nunca» y «siempre»; cinco temas a la vez|En el contexto: niños delante; prisa; ruido"
    ] },
  { t: "¿Hablar mejor hace más felices? Lo que dicen los datos",
    tip: "El patrón de demanda-retirada se asocia con peores resultados, exija quien exija (Schrodt et al., 2014, 74 estudios), pero son correlaciones. Lavner, Karney y Bradbury (2016) vieron que comunicación y satisfacción van juntas en un mismo momento, aunque cada una apenas anticipa la otra. Enseñar a comunicarse sigue siendo razonable. No es la causa única ni la solución universal.",
    v: [
      "Demanda-retirada=Una persona insiste, pide o critica y la otra evita, calla o se marcha",
      "Schrodt et al. (2014)=Síntesis de 74 estudios sobre insistir y evitar en la pareja",
      "Lavner, Karney y Bradbury=Siguieron a parejas recién casadas y publicaron sus datos en 2016",
      "Karney y Bradbury (2020)=Revisión: la comunicación negativa es difícil de cambiar",
      "Correlación=Asociación que no indica qué causa qué",
      "Responder a buenas noticias=Preguntar e interesarse cuando el otro trae una alegría",
      "Estrés económico=Factor externo que influye en la satisfacción de la pareja",
      "Predicción débil=Resultado de usar la comunicación de hoy para anticipar la satisfacción futura"
    ],
    g: [
      "La síntesis de Schrodt et al. encontró una asociación ___ con peores resultados.|moderada|nula|perfecta",
      "Lavner y sus colegas grabaron a las parejas cada nueve ___.|meses|semanas|años",
      "En la demanda-retirada, cuanto más insiste una persona, más se ___ la otra.|retira|acerca|implica",
      "La asociación de la demanda-retirada es ___ cuando demanda la mujer y cuando demanda el hombre.|parecida|opuesta|exclusiva",
      "Interesarse por una alegría del otro se asocia con ___ relaciones.|mejores|peores|más breves"
    ],
    tf: [
      "La demanda-retirada solo se asocia con malos resultados cuando quien demanda es la mujer.|F|La asociación es muy parecida cuando demanda la mujer y cuando demanda el hombre.",
      "En un mismo momento, las parejas más satisfechas se comunicaban mejor.|V",
      "Está demostrado que mejorar la comunicación de una pareja aumenta su satisfacción.|F|Está en debate. Los seguimientos hallan influencias débiles, y a veces mejora una cosa y no la otra.",
      "La asociación hallada por Schrodt et al. admite que una relación deteriorada produzca el patrón.|V"
    ],
    q: [
      "Cada vez que Rocío pide hablar de la hipoteca, Bruno se va a pasear al perro, y ella insiste más. ¿Qué patrón es?|Demanda-retirada|Escalada simétrica|Desviación del conflicto|Una insiste y el otro evita. En la escalada simétrica ambos compiten por quedar por encima.",
      "Un titular dice: «Comunicarse bien garantiza la felicidad de la pareja». ¿Qué dato de Lavner et al. lo desmiente?|La comunicación apenas anticipaba la satisfacción|La comunicación no guardaba relación con la satisfacción|La satisfacción empeoraba al mejorar la comunicación|Iban juntas en cada momento, pero ninguna predecía con fuerza la otra a lo largo del tiempo.",
      "Una pareja con dos trabajos precarios y un bebé que no duerme pide ayuda. ¿Qué puede aportar más que un taller de escucha?|Una red de apoyo|Hablar más del conflicto|Un diccionario de gestos|El estrés económico, los horarios y el apoyo también influyen en la relación.",
      "¿Por qué sigue siendo razonable enseñar habilidades de comunicación?|Reducen el daño de las discusiones|Garantizan mayor satisfacción futura|Eliminan los conflictos de la pareja|Reducen daño y hacen posible negociar, aunque no son la solución universal."
    ],
    inc: [
      "Sobre comunicación y satisfacción|La demanda-retirada causa la ruptura, según Schrodt et al.|Ambas van juntas en un mismo momento|Influyen también la salud, los horarios y el apoyo|Schrodt et al. hallaron una correlación con peores resultados. No permite afirmar la causa."
    ],
    seq: [
      "Un ciclo de demanda-retirada|Una persona pide hablar>La otra evita el tema>La primera insiste y critica>La segunda calla o se marcha"
    ],
    cls: [
      "Estudio|Schrodt et al. (2014): 74 estudios; demanda-retirada; más de 14.000 participantes|Lavner et al. (2016): recién casados; cuatro grabaciones; predicción del futuro"
    ] }
] },
{ n: 4, t: "Círculos en lugar de culpables", cap: 2, pir: "alta", mods: [
  { t: "Del «por qué es así» al «qué pasa entre vosotros»",
    tip: "La mirada relacional pregunta cómo ocurre algo, quién hace qué y qué lo mantiene ahora. No sustituye a la individual, la completa: el modelo más aceptado hoy es el biopsicosocial. En la esquizofrenia o el trastorno bipolar, la intervención familiar se suma a la medicación, no la reemplaza. Bien hecha, esta mirada reparte posibilidades, no culpas.",
    v: [
      "Mirada intrapsíquica=Sitúa el problema dentro de la persona, como un rasgo",
      "Mirada interpersonal=Pregunta quién hace qué, cuándo y después de qué",
      "Modelo biopsicosocial=Explicación que combina factores biológicos, psicológicos y sociales",
      "Pregunta individual típica=¿Por qué es así?",
      "Pregunta relacional típica=¿Qué lo mantiene ahora?",
      "Descubrir recursos=Buscar con quién y cuándo la dificultad no aparece",
      "Multiplicar puntos de entrada=Poder actuar sobre cualquier eslabón de la situación",
      "Cambiar de culpable=Riesgo de que la madre concluya que ella ha contagiado el problema"
    ],
    g: [
      "El modelo más aceptado hoy es el ___.|biopsicosocial|intrapsíquico|homeostático",
      "La intervención familiar se ___ a la medicación en el trastorno bipolar.|suma|opone|antepone",
      "«¿Qué lo mantiene ahora?» es una pregunta propia de la mirada ___.|relacional|individual|biológica",
      "La mirada relacional bien hecha reparte ___, no culpas.|posibilidades|diagnósticos|etiquetas",
      "En la esquizofrenia, la medicación reduce las ___.|recaídas|secuencias|discusiones"
    ],
    tf: [
      "La mirada relacional sustituye a la individual, que queda superada.|F|La completa: una persona tiene un cerebro, una historia, unas creencias y también unas relaciones.",
      "Al principio, algunos autores sistémicos concluyeron que el diagnóstico sobraba.|V",
      "El modelo sistémico actual niega los factores biológicos de los trastornos graves.|F|Es una trampa habitual. Hoy se integra en una explicación biopsicosocial.",
      "Que un niño esté seguro con una persona concreta es una pista sobre lo que funciona.|V"
    ],
    q: [
      "«Mi hija es muy tímida», dice Rebeca. ¿Qué pregunta plantearía una mirada relacional?|¿Con quién habla con más soltura?|¿Desde cuándo tiene ese carácter?|¿Qué rasgo explica su timidez?|Busca diferencias entre situaciones y personas, en vez de tratar la timidez como un rasgo fijo.",
      "Fabio tiene un trastorno bipolar y quiere dejar la medicación porque «el problema es mi familia». ¿Qué es lo correcto?|Mantenerla y añadir trabajo familiar|Retirarla mientras dure la terapia|Sustituirla por sesiones de familia|La medicación reduce recaídas y la intervención familiar se suma a ella. Dejarla por esa explicación es peligroso.",
      "¿Qué frase quita peso y abre una solución?|«Cuando te corrigen deprisa, te bloqueas»|«Eres inseguro desde muy pequeño»|«Le has contagiado tu inseguridad»|Describe una situación que se puede cambiar. Las otras fijan un rasgo o cambian de culpable.",
      "Tras la sesión, una madre dice: «Entonces la culpa es mía». ¿Qué ha fallado?|Se ha cambiado de culpable|Se ha multiplicado el foco|Se ha negado el problema|La mirada relacional no busca un nuevo culpable: reparte posibilidades de hacer algo distinto."
    ],
    inc: [
      "Sobre el giro interpersonal|Demuestra que los fármacos son solo un apoyo transitorio|Permite actuar sobre cualquier eslabón de la situación|Ayuda a descubrir recursos que ya funcionan|Esa conclusión de algunos autores iniciales fue un error peligroso: la medicación reduce recaídas."
    ],
    seq: [],
    cls: [
      "Tipo de pregunta|Mirada individual: ¿por qué es así?; ¿qué tiene?; ¿cuál es la causa original?|Mirada relacional: ¿cómo ocurre?; ¿quién hace qué?; ¿qué lo mantiene ahora?"
    ] },
  { t: "De la flecha al bucle",
    tip: "En la causalidad lineal, A produce B. En la circular, A y B se influyen a lo largo del tiempo. La unidad de análisis es la secuencia, que se describe con verbos de acción, incluye a todos y dice cómo termina. Circular no significa simultáneo, ni que todos influyan por igual, ni que no hubiera un origen: el origen puede no ser lo que hoy mantiene el problema.",
    v: [
      "Causalidad lineal=Explicación en la que A produce B, sin camino de vuelta",
      "Causalidad circular=Explicación en la que A y B se influyen a lo largo del tiempo",
      "Secuencia=Cadena de conductas entre personas, unidad de análisis sistémica",
      "Bucle=Circuito que las personas mantienen sin quererlo, incluso cuando va bien",
      "Origen=Lo que inició un problema, que puede no ser lo que hoy lo mantiene",
      "Mantenimiento=Lo que hace que un problema siga presente, como la siesta en el insomnio",
      "Patrón=Lo que se confirma en varios episodios y no en una sola anécdota",
      "Final de la secuencia=Cómo termina un episodio, que suele explicar por qué se repite"
    ],
    g: [
      "Que la lluvia moje la calle es un ejemplo de causalidad ___.|lineal|circular|recíproca",
      "Una buena descripción de una secuencia usa ___ de acción.|verbos|adjetivos|rasgos",
      "Circular no significa ___: las conductas se suceden en el tiempo.|simultáneo|sucesivo|recíproco",
      "Una vez es una anécdota, y tres, un ___.|patrón|origen|síntoma",
      "Entre un padre y un niño de cuatro años, la influencia es ___.|desigual|idéntica|inexistente"
    ],
    tf: [
      "La causalidad circular implica que todos influyen por igual.|F|No significa simetría: un padre influye más en un niño de cuatro años que al revés.",
      "Un problema puede haber tenido un origen que hoy ya no lo mantiene.|V",
      "Las secuencias circulares también describen lo que va bien en una relación.|V",
      "Al describir una secuencia conviene centrarse solo en quien presenta el problema.|F|Debe incluir lo que hace todo el mundo, también quien se levanta y se va."
    ],
    q: [
      "¿Cuál de estas descripciones corresponde a una secuencia circular?|«Ella corrige, él se calla y ella corrige más»|«Él es muy pasivo desde que era niño»|«Su pasividad viene de su padre»|Encadena conductas que se influyen. Las otras hablan de un rasgo o de un origen.",
      "Nora empezó a dormir mal en época de oposiciones. Un año después, sigue igual pese a haber aprobado. ¿Qué conviene buscar?|Lo que mantiene ahora el insomnio|El primer día en que durmió mal|La persona que lo provocó|El origen pudo ser la oposición, pero ahora pueden mantenerlo la siesta o el miedo a no dormir.",
      "¿Qué permite el bucle que no ofrecen las dos versiones lineales de una pareja?|Ver qué pieza puede cambiar cada uno|Saber quién de los dos empezó|Decidir cuál de los dos lleva razón|Las versiones lineales son ciertas a medias. El bucle las incluye y abre opciones para ambos.",
      "¿Cuál es el primer paso para describir una secuencia?|Situarla en un momento concreto|Definir los rasgos de cada uno|Buscar su causa más antigua|Una descripción útil empieza en un momento concreto, como «el domingo, después de comer»."
    ],
    inc: [
      "Sobre la causalidad circular|Niega que el problema tuviera un origen|Admite que B influya también en A|Las conductas se suceden en el tiempo|El problema tuvo un origen, aunque hoy puede no ser lo que lo mantiene."
    ],
    seq: [
      "Un bucle cotidiano|Inés pregunta por el día>Marcos contesta «bien»>Inés se preocupa y pregunta más>Marcos se siente interrogado y contesta menos"
    ],
    cls: [
      "Tipo de explicación|Lineal: la lluvia moja la calle; «él no cuenta nada»; A produce B|Circular: ella insiste y él se calla más; A y B se influyen"
    ] },
  { t: "Quien lleva el síntoma",
    tip: "El paciente identificado es la persona por la que se consulta, y el término sugiere que el malestar puede ser más amplio. Vogel y Bell (1960) describieron el chivo expiatorio, y la triangulación incorpora a un tercero a un conflicto de dos. El conflicto entre progenitores se asocia con más problemas en los hijos (van Eldik et al., 2020). No está demostrado que el síntoma aparezca para proteger a los padres.",
    v: [
      "Paciente identificado=Persona que la familia señala como «el problema» y por la que se consulta",
      "Chivo expiatorio=Miembro sobre el que se desvía la tensión de otros (Vogel y Bell, 1960)",
      "Triangulación=Inclusión de una tercera persona en un conflicto de dos",
      "Operación de rescate=Expresión de Jackson para el hijo cuyo síntoma interrumpe la pelea",
      "Desviación del conflicto=Desarrollo de Minuchin de la idea del síntoma que interrumpe la pelea",
      "Émile Durkheim=Señaló que los grupos refuerzan sus normas al señalar a quien se desvía",
      "Estudios sobre el etiquetado=Mostraron cómo un nombre puede organizar la vida de quien lo recibe",
      "Influencia de hijos a padres=Criar a un niño con dificultades graves tensa a cualquier pareja"
    ],
    g: [
      "Al chivo expiatorio lo describieron en 1960 Ezra Vogel y Norman ___.|Bell|Beavin|Weakland",
      "La desviación del conflicto la desarrolló ___.|Minuchin|Durkheim|Bateson",
      "Un hijo que lleva mensajes entre sus padres enfrentados está ___.|triangulado|desconfirmado|diagnosticado",
      "La influencia entre padres e hijos es ___.|recíproca|unilateral|inexistente",
      "El nombre «chivo expiatorio» procede de un rito ___.|bíblico|griego|medieval"
    ],
    tf: [
      "Está demostrado que el síntoma del hijo aparece para proteger a sus padres.|F|De esa versión fuerte no hay demostración. Sí hay una asociación entre conflicto parental y problemas en los hijos.",
      "En la triangulación, la tercera persona puede actuar como aliada, mensajera o motivo de unión.|V",
      "Llamar a alguien «paciente identificado» significa que su sufrimiento no es real.|F|El sufrimiento es real tenga el origen que tenga, y merece evaluación y, si hace falta, tratamiento propio.",
      "Criar a un hijo con dificultades graves puede tensar a cualquier pareja.|V"
    ],
    q: [
      "Cuando sus padres empiezan a discutir, a Óliver le duele la tripa y los dos corren a atenderlo. ¿Cómo llamó Jackson a algo así?|Operación de rescate|Desconfirmación|Cambio 2|Un hijo, sin proponérselo, interrumpe con su síntoma la pelea de sus padres. No prueba que ese sea su propósito.",
      "La madre de Candela le pide a esta que averigüe si su padre sigue enfadado. ¿Qué proceso se observa?|Triangulación|Puntuación|Morfostasis|Un conflicto de dos incorpora a una tercera persona, aquí como mensajera.",
      "Un niño de diez años tiene vómitos antes de ir al colegio. ¿Qué debe hacer primero la terapeuta?|Descartar una causa médica|Buscar la función del vómito|Explorar el conflicto de pareja|Primero se descarta con el pediatra una causa médica. Después se amplía el foco sin acusar.",
      "¿Qué pregunta amplía el foco sin acusar a la familia?|«¿Cómo ha cambiado la vida de cada uno?»|«¿Qué gana cada uno con el síntoma?»|«¿Quién ha provocado que se ponga así?»|Permite a cada cual hablar de sí. Preguntar por la ganancia o por el culpable suena a acusación."
    ],
    inc: [
      "Sobre el paciente identificado|El término prueba que la familia causó el síntoma|Sugiere que el malestar puede ser más amplio|Conviene usarlo con cuidado ante la familia|El término amplía el foco, pero no prueba ninguna causa. Dicho a la familia puede sonar a culpa."
    ],
    seq: [],
    cls: [
      "Autor y concepto|Vogel y Bell: chivo expiatorio|Jackson: operación de rescate|Minuchin: desviación del conflicto"
    ] },
  { t: "Cuando el círculo se usa mal",
    tip: "Mal usada, la circularidad ha culpado a familias, como con la «madre esquizofrenógena» o la «madre nevera», ideas descartadas. La responsabilidad de la violencia no es circular: quien agrede es responsable de agredir. Antes de proponer una hipótesis relacional se aplican tres filtros: si hay peligro, si falta estudiar una causa médica o neurológica y qué dato haría abandonarla.",
    v: [
      "Madre esquizofrenógena=Idea descartada de 1948 que culpaba a las madres de un trastorno grave",
      "Madre nevera=Imagen descartada que culpaba a las madres del autismo",
      "Frieda Fromm-Reichmann=Habló en 1948 de la «madre esquizofrenógena»",
      "Responsabilidad de la agresión=Recae en quien agrede, sea cual sea la secuencia previa",
      "Primer filtro=Comprobar si hay peligro y anteponer la seguridad",
      "Segundo filtro=Estudiar si hay una explicación médica o neurológica",
      "Tercer filtro=Preguntarse qué dato haría abandonar la hipótesis",
      "Creencia=Lo que queda cuando ningún dato haría abandonar la idea"
    ],
    g: [
      "La imagen de la «madre nevera» se extendió para explicar el ___.|autismo|insomnio|alcoholismo",
      "Ante violencia o riesgo suicida, lo primero es la ___.|seguridad|circularidad|neutralidad",
      "Un cambio brusco de conducta en una persona mayor pide una ___.|revisión médica|metacomunicación|tarea familiar",
      "Los familiares que participan en los rituales del TOC suelen hacerlo para ___ a quien sufre.|aliviar|controlar|castigar",
      "Quien agrede es ___ de la agresión.|responsable|corresponsable|víctima"
    ],
    tf: [
      "Como la causalidad es circular, en una agresión la responsabilidad se reparte entre los dos.|F|Quien agrede es el único responsable de la agresión. Describir una secuencia no reparte la culpa.",
      "La reorganización de la vida familiar en un TOC grave puede ser consecuencia del trastorno.|V",
      "La idea de la «madre esquizofrenógena» sigue vigente como hipótesis de trabajo.|F|Está descartada, igual que la de la «madre nevera» en el autismo.",
      "Una hipótesis que ningún dato podría desmentir es, en realidad, una creencia.|V"
    ],
    q: [
      "Tomás empujó a su mujer contra la pared. Él dice que «ella lo provoca». ¿Cuál es la lectura correcta?|Él es responsable de la agresión|Ambos mantienen el círculo|Ella debe revisar su parte|La responsabilidad de la violencia no es circular. Atribuirla a ambos convierte una descripción en una coartada.",
      "Desde que su hija se casó, Aurora, de 78 años, está confusa por las tardes. ¿Qué conviene hacer primero?|Derivarla a una revisión médica|Hacer un genograma con la hija|Buscar la función de su confusión|Un cambio brusco en una persona mayor pide descartar causas médicas, aunque la explicación familiar parezca redonda.",
      "Una terapeuta cree que la anorexia de una paciente «protege» a su madre. ¿Qué filtro pasa antes que ninguno?|Comprobar si hay peligro|Buscar la causa neurológica|Pensar qué dato la refutaría|La desnutrición es un peligro, y el primer filtro es la seguridad. Los otros vienen después.",
      "¿Qué paradoja dejó la idea de la «madre esquizofrenógena»?|Un modelo sin culpables sirvió para señalarlos|Un modelo médico negó la biología del trastorno|Un modelo individual acabó culpando al paciente|El modelo presume de no buscar culpables, y se usó para señalar a muchas madres."
    ],
    inc: [
      "Sobre los límites de la circularidad|Ante la violencia conviene mantener la neutralidad|El abuso sexual queda fuera del reparto de culpas|Hay síntomas que no benefician a nadie|Quien agrede es responsable, y ante el peligro lo primero es la seguridad."
    ],
    seq: [
      "Filtros antes de formular una hipótesis relacional|¿Hay peligro?>¿Falta estudiar una causa médica o neurológica?>¿Qué dato me haría abandonar la hipótesis?"
    ],
    cls: [
      "Situación y filtro prioritario|Peligro: riesgo suicida; desnutrición; maltrato infantil|Causa médica sin estudiar: cambio brusco en una persona mayor; confusión repentina tras un fármaco nuevo"
    ] }
] }
);

// SAIMAP Psicología · Sistémica · Unidades 05–08
window.COURSE.units.push(
{ n: 5, t: "El doble vínculo: una idea famosa puesta a prueba", cap: 2, pir: "alta", mods: [
  { t: "Una trampa con seis piezas",
    tip: "Bateson, Jackson, Haley y Weakland (1956) describieron el doble vínculo como mucho más que dos mensajes contradictorios. Exige una relación importante, repetición, un mandato primario, otro secundario que lo contradice en un nivel más abstracto, un tercero que impide escapar o comentar y un aprendizaje. La pieza que más se olvida es la imposibilidad de salir: sin ella hay contradicción o dilema, no doble vínculo.",
    v: [
      "Doble vínculo=Mandatos incompatibles en niveles distintos, repetidos y sin escape posible",
      "Mandato primario=Orden negativa bajo amenaza de castigo, como «no hagas esto o te castigaré»",
      "Mandato secundario=Contradice la primera orden en un nivel más abstracto, a menudo con gesto o tono",
      "Mandato terciario=Prohibición de abandonar la situación o de comentarla",
      "Contradicción=Dos mensajes opuestos en el mismo nivel, de la que se sale preguntando o eligiendo",
      "Dilema=Dos opciones con costes entre las que se puede decidir, aunque duela",
      "Aprendizaje del patrón=Hace que baste una parte de las piezas para vivir la situación como trampa",
      "«Behavioral Science»=Revista que publicó en 1956 «Toward a theory of schizophrenia»"
    ],
    g: [
      "El artículo original sobre el doble vínculo se publicó en ___.|1956|1963|1978",
      "El mandato secundario contradice al primario en un nivel más ___.|abstracto|concreto|literal",
      "En el doble vínculo, la persona ___ de quien emite el mensaje.|depende|desconfía|se aleja",
      "La condición que convierte una contradicción en una trampa es el mandato ___.|terciario|primario|secundario",
      "El doble vínculo exige una experiencia ___.|repetida|traumática|infantil"
    ],
    tf: [
      "El castigo que acompaña al mandato primario puede consistir en retirar el afecto.|V",
      "Recibir dos órdenes verbales opuestas de la misma persona basta para hablar de doble vínculo.|F|Eso es una contradicción. Faltan los niveles distintos, la repetición y la imposibilidad de escapar o comentar.",
      "Una vez aprendido el patrón, no hace falta que aparezcan todas las condiciones.|V",
      "Un único episodio traumático cumple la condición de experiencia del doble vínculo.|F|El artículo pedía una experiencia repetida, no un trauma aislado."
    ],
    q: [
      "Un encargado pide a Rocío «más autonomía» y le corrige cada decisión. Ella lo comenta con él y, si no cambia, buscará otro empleo. ¿Qué describe mejor la situación?|Una contradicción|Un doble vínculo|Un mandato terciario|Rocío puede comentarlo y marcharse. Sin la prohibición de escapar o comentar, no es un doble vínculo en sentido estricto.",
      "¿Quiénes firmaron el artículo de 1956 sobre el doble vínculo?|Bateson, Jackson, Haley y Weakland|Bateson, Watzlawick, Beavin y Jackson|Selvini Palazzoli, Boscolo, Cecchin y Prata|Los cuatro autores de 1956 son Bateson, Jackson, Haley y Weakland. El grupo de Selvini Palazzoli es el de Milán.",
      "Un padre dice a su hijo de ocho años «confía en mí», pero se aparta con rigidez cuando el niño se acerca. Si este pregunta, él responde «no pasa nada». ¿Qué pieza aporta esa última respuesta?|Impide comentar lo que ocurre|Repite el mandato primario negativo|Añade un castigo físico al mensaje|Negar lo que pasa cierra la posibilidad de comentarlo. Es la función del mandato terciario.",
      "Elena duda entre aceptar un traslado o quedarse cerca de los suyos. Las dos opciones le duelen, pero puede decidir. ¿Cómo se llama?|Dilema|Contradicción|Doble vínculo|El dilema ofrece dos opciones con costes y se sale decidiendo. La contradicción son mensajes opuestos en el mismo nivel."
    ],
    inc: [
      "Sobre las condiciones del doble vínculo|Exige la presencia de tres o más personas|Requiere una relación entre dos personas como mínimo|Incluye mensajes que se oponen en niveles distintos|El texto de 1956 pedía al menos dos personas. La ampliación a tres llegó después, con Weakland (1960)."
    ],
    seq: [
      "Condiciones del doble vínculo en el orden del artículo de 1956|Relación entre al menos dos personas>Experiencia repetida>Mandato primario negativo>Mandato secundario que lo contradice>Mandato terciario que impide escapar>Aprendizaje del patrón"
    ],
    cls: [
      "Tipo de situación|Contradicción: mismo nivel; se sale preguntando; «ven» y «no vengas»|Dilema: dos opciones con costes; se sale decidiendo; quedarse o cambiar de ciudad|Doble vínculo: niveles distintos; prohibido comentar; relación de la que se depende"
    ] },
  { t: "Los autores también cambiaron de idea",
    tip: "Weakland (1960) amplió la teoría a situaciones de tres personas. Bateson y sus colaboradores (1963) abandonaron el lenguaje de víctima y verdugo y rebajaron la pretensión causal a condición necesaria pero no suficiente, una versión que tampoco se ha confirmado. Palo Alto le dio la vuelta con el doble vínculo terapéutico, en el que cualquier respuesta ayuda. Las escenas clínicas sirven para generar hipótesis, no para demostrarlas.",
    v: [
      "Weakland (1960)=Amplió la teoría a tres personas, con ambos progenitores incluidos",
      "Bateson y colaboradores (1963)=Nota que describe a personas atrapadas juntas en un patrón",
      "«Family Process»=Revista donde apareció la nota de 1963 que corregía la teoría",
      "Necesaria pero no suficiente=Papel causal rebajado que se dio al doble vínculo en 1963",
      "Doble vínculo terapéutico=Intervención en la que cualquier respuesta de la persona favorece el cambio",
      "Prescripción del síntoma=Pedir el problema: obedecer muestra control y desobedecer lo elimina",
      "Humor=Convivencia de dos marcos incompatibles en un contexto seguro",
      "Escena clínica=Material vívido que ayuda a generar hipótesis, no a demostrarlas"
    ],
    g: [
      "La ampliación del doble vínculo a tres personas se debe a ___.|Weakland|Haley|Jackson",
      "En 1963, los autores describieron a personas ___ en un patrón.|atrapadas juntas|enfrentadas entre sí|diagnosticadas",
      "En el doble vínculo terapéutico, cualquier respuesta de la persona ___.|ayuda|perjudica|confunde",
      "Los casos clínicos vívidos sirven sobre todo para ___ una hipótesis.|generar|demostrar|refutar",
      "El doble vínculo terapéutico lo desarrolló la escuela de ___.|Palo Alto|Milán|Filadelfia"
    ],
    tf: [
      "En 1963, Bateson y sus colaboradores presentaron el doble vínculo como causa suficiente de la esquizofrenia.|F|Lo rebajaron a condición necesaria, pero no suficiente. La investigación tampoco ha apoyado esa versión.",
      "Para Bateson, moverse entre niveles contradictorios también está en el humor, el juego y el arte.|V",
      "La primera versión de la teoría describía casi siempre a una madre y a un hijo.|V",
      "La nota de 1963 afianzó la distinción entre la víctima y el verdugo.|F|La abandonó: pasó a hablar de personas atrapadas juntas en un mismo patrón."
    ],
    q: [
      "Una terapeuta pide a Lorenzo que se preocupe a propósito veinte minutos cada tarde. Si lo hace, comprueba que en parte lo controla, y si no lo hace, no se preocupa. ¿Qué estructura usa?|Un doble vínculo terapéutico|Una contradicción en un mismo nivel|Un mandato terciario que impide salir|Cualquiera de las dos respuestas favorece el cambio. Es el doble vínculo puesto al servicio de la terapia.",
      "¿Qué comprobación esencial faltaba en las escenas clínicas que apoyaban la teoría?|Buscar esas escenas en otras familias|Pedir a la familia su propia versión|Repetir las entrevistas en el hospital|Había que mirar si ocurrían también en familias sin ningún miembro con esquizofrenia.",
      "Según Bateson, ¿qué distingue el doble vínculo que hace sufrir del que hay en un chiste?|Sentirse seguro y poder salir|Que intervengan solo dos personas|Que los mensajes sean verbales|Los dos hacen convivir marcos incompatibles. La diferencia está en la seguridad y en la posibilidad de salir.",
      "¿Qué aportó Weakland en 1960?|Mensajes opuestos de dos figuras en desacuerdo oculto|Una entrevista para medir la comunicación familiar|La renuncia definitiva a la hipótesis del doble vínculo|Extendió la teoría a tres personas: los mensajes podían venir de dos figuras que ocultaban su desacuerdo."
    ],
    inc: [
      "Sobre la evolución de la teoría|La versión de 1963 quedó confirmada por la investigación|La versión de 1960 incluyó a ambos progenitores|La versión de 1956 usaba el término «víctima»|Ni siquiera la versión suavizada de 1963, condición necesaria pero no suficiente, ha recibido apoyo."
    ],
    seq: [
      "Evolución del doble vínculo|Artículo de Bateson, Jackson, Haley y Weakland (1956)>Ampliación de Weakland a tres personas (1960)>Nota de Bateson y colaboradores en «Family Process» (1963)>Revisión de Angermeyer (1978)"
    ],
    cls: [] },
  { t: "¿Causa la esquizofrenia? No",
    tip: "No hay pruebas de que el doble vínculo cause la esquizofrenia. Los jueces no coincidían al identificarlo, no era específico (Angermeyer, 1978) y no se comprobó la dirección de la relación. Hoy el trastorno se explica por la combinación de genética, neurodesarrollo y factores ambientales. La idea se estudia por su valor histórico y descriptivo: una descripción útil no equivale a una causa.",
    v: [
      "Angermeyer (1978)=Revisión que vio el fenómeno muy extendido y no propio de la esquizofrenia",
      "Falta de acuerdo=Obstáculo de medida: los expertos no coincidían al señalar los casos",
      "Falta de especificidad=Obstáculo: el fenómeno aparece en familias de todo tipo",
      "Dirección de la relación=Duda sobre si la comunicación confusa es causa o respuesta al trastorno",
      "Contribución genética=Componente alto del trastorno, que no lo explica por sí solo",
      "Neurodesarrollo=Proceso cuyas alteraciones forman parte de la explicación actual",
      "Factores ambientales=Complicaciones obstétricas, cannabis, trauma o migración",
      "Familia esquizofrénica típica=Supuesta estructura familiar propia que no se ha demostrado"
    ],
    g: [
      "Según Angermeyer (1978), nadie había logrado un modelo ___ que recogiera la teoría completa.|experimental|genético|estadístico",
      "La idea de que la madre provoca el trastorno con su comunicación está hoy ___.|descartada|en debate|confirmada",
      "La comunicación confusa de una familia podría ser una ___ a convivir con un pensamiento desorganizado.|respuesta|causa|predisposición",
      "Trabajar con la familia de la persona con esquizofrenia ayuda a reducir ___.|las recaídas|el riesgo genético|los casos nuevos",
      "Entre los factores ambientales asociados a la esquizofrenia está el consumo de ___.|cannabis|cafeína|azúcar"
    ],
    tf: [
      "Uno de los problemas de la teoría fue que los expertos no coincidían al identificar dobles vínculos.|V",
      "Al descartarse que la familia cause la esquizofrenia, el trabajo con ella dejó de tener sentido.|F|Sigue siendo útil: reduce recaídas. Lo descartado es la explicación causal, no el trabajo con la familia.",
      "La revisión de Angermeyer (1978) halló el doble vínculo solo en familias con un miembro con esquizofrenia.|F|Concluyó lo contrario: es un fenómeno muy extendido y no propio de la esquizofrenia.",
      "Ningún factor, ni genético ni ambiental, explica por sí solo la esquizofrenia.|V"
    ],
    q: [
      "Los padres de Nerea, con un primer episodio psicótico, creen haberla enfermado con sus mensajes ambiguos. ¿Qué conviene transmitirles primero?|Que eso no causó la enfermedad|Que revisen juntos esos mensajes|Que eviten opinar durante un tiempo|Lo primero es aclarar que no la causaron y que ahora pueden ser de mucha ayuda.",
      "Un estudio halla comunicación más confusa en familias con un hijo con esquizofrenia. ¿Qué objeción es la más pertinente?|Podría ser efecto de la convivencia con el trastorno|Demuestra que la comunicación causó el trastorno|Prueba que existe una estructura familiar típica|El dato no aclara la dirección: la confusión puede ser una respuesta a un pensamiento desorganizado.",
      "¿Por qué se sigue estudiando el doble vínculo?|Por su valor histórico y descriptivo|Por su capacidad para predecir el inicio|Por su utilidad como criterio diagnóstico|De él nacieron Palo Alto y parte del vocabulario sistémico, y describe bien una experiencia, sin ser una causa.",
      "¿Qué afirmación sobre la familia y la esquizofrenia se sostiene hoy?|El clima familiar se asocia con las recaídas|La comunicación materna provoca el trastorno|La estructura familiar típica está demostrada|El clima familiar influye en las recaídas, como asociación consistente. Las otras dos no tienen apoyo."
    ],
    inc: [
      "Sobre las pruebas del doble vínculo|Se comprobó que precede al trastorno|Resultó difícil de medir con fiabilidad|Apareció en familias de todo tipo|No se comprobó la dirección: la comunicación confusa podría ser una respuesta al trastorno."
    ],
    seq: [],
    cls: [
      "Lo que se sostiene hoy|Con apoyo: clima familiar y recaídas; trabajo con la familia; contribución genética alta|Sin apoyo: madre que provoca el trastorno; estructura familiar típica; doble vínculo como causa"
    ] },
  { t: "Emoción expresada: lo que sí predice",
    tip: "La emoción expresada recoge comentarios críticos, hostilidad y sobreimplicación emocional en la entrevista familiar de Camberwell. Cuando es alta se asocia con más recaídas, sobre todo el primer año, y la calidez, con menos. Predice el curso, no el inicio, y no es específica de la esquizofrenia: el efecto medio fue mayor en los trastornos del ánimo y alimentarios (Butzlaff y Hooley, 1998). Es una reacción humana que puede cambiarse.",
    v: [
      "Emoción expresada=Actitudes del familiar hacia el paciente, medidas en una entrevista",
      "Comentario crítico=Desaprobación de una conducta por el contenido o el tono",
      "Hostilidad=Rechazo dirigido a la persona en su conjunto",
      "Sobreimplicación emocional=Sobreprotección, sacrificio excesivo o angustia desbordada",
      "Entrevista de Camberwell=Conversación clásica con un familiar que valora la emoción expresada",
      "Calidez=Aspecto registrado que se asocia con menos recaídas",
      "George Brown=Observó en los cincuenta más recaídas en quienes volvían con su familia",
      "Butzlaff y Hooley (1998)=Metaanálisis con mayor efecto en trastornos del ánimo y alimentarios"
    ],
    g: [
      "La emoción expresada alta predice sobre todo la ___.|recaída|aparición|heredabilidad",
      "Según Ma et al. (2021), el efecto de la emoción expresada alta es mayor en los primeros ___ meses.|doce|seis|veinticuatro",
      "La línea de investigación de la emoción expresada nació en ___.|Londres|Palo Alto|Milán",
      "En el metaanálisis de Ma et al. (2021), la calidez se asocia con ___ recaídas.|menos|más|idénticas",
      "Decir «ha vuelto a dejar los platos sin fregar» con tono de reproche es un ejemplo de ___.|comentario crítico|sobreimplicación|hostilidad"
    ],
    tf: [
      "Una familia muy expresiva y cariñosa tiene, por definición, una emoción expresada alta.|F|El nombre despista: se valoran sobre todo crítica, hostilidad y sobreimplicación, no lo expresiva que es la familia.",
      "La emoción expresada no es específica de la esquizofrenia.|V",
      "Una familia puede volverse más crítica porque la enfermedad está siendo más grave.|V",
      "La emoción expresada alta de los padres predice el inicio de la esquizofrenia en los hijos.|F|Predice el curso: se asocia con más recaídas en quien ya tiene el trastorno, no con su inicio."
    ],
    q: [
      "«No valgo para otra cosa que cuidarlo. He dejado el trabajo y no le permito salir solo», dice la madre de Hugo. ¿Qué componente aparece?|Sobreimplicación emocional|Hostilidad hacia la persona|Comentarios críticos|El sacrificio excesivo y la sobreprotección definen la sobreimplicación. No hay rechazo ni desaprobación.",
      "«Es mala persona y no quiero ni verla», dice un padre de su hija. ¿Qué diferencia esta frase de un comentario crítico?|Rechaza a la persona entera|Desaprueba una conducta concreta|Expresa una angustia desbordada|La hostilidad se dirige a la persona en su conjunto. El comentario crítico, a algo que hace.",
      "¿Qué halló el metaanálisis de Butzlaff y Hooley (1998)?|Mayor efecto medio en ánimo y alimentación|Efecto exclusivo en la esquizofrenia|Efecto nulo en los trastornos alimentarios|Con 27 estudios, el efecto medio fue mayor en los trastornos del ánimo y de la conducta alimentaria.",
      "¿Qué pregunta orientó el trabajo de George Brown?|Qué hace más probable una recaída|Quién ha provocado el trastorno|Qué función familiar cumple el síntoma|No buscó culpables del origen, sino qué hacía más probable una recaída tras el alta."
    ],
    inc: [
      "Sobre la interpretación de la emoción expresada|Es un rasgo estable y fijo de la familia|Es una reacción al miedo y al cansancio|Es una asociación, no una causa probada|Se puede cambiar, y los programas de intervención familiar trabajan precisamente sobre ella."
    ],
    seq: [],
    cls: [
      "Componente de la emoción expresada|Comentarios críticos: desaprobación por el tono; reproche por una conducta|Hostilidad: rechazo a la persona entera; «es un inútil»|Sobreimplicación: sacrificio excesivo; sobreprotección; angustia desbordada"
    ] }
] },
{ n: 6, t: "Etapas, rutas distintas y ambiente en casa", cap: 3, pir: "media", mods: [
  { t: "Un calendario orientativo",
    tip: "El ciclo vital familiar describe etapas y transiciones frecuentes: Duvall lo ordenó en 1957, Haley lo llevó a la terapia en 1973 y Carter y McGoldrick lo popularizaron en 1980. Los síntomas aparecen más en las transiciones, cuando las reglas antiguas ya no sirven. Las fuerzas centrípetas acercan y las centrífugas alejan. El problema surge cuando la familia tira en la dirección contraria a la que pide el momento.",
    v: [
      "Ciclo vital familiar=Etapas y transiciones frecuentes de una familia, como orientación y no como norma",
      "Evelyn Duvall=Ordenó las etapas de la familia en 1957",
      "Jay Haley=Llevó las etapas de la familia a la terapia en 1973",
      "Carter y McGoldrick=Popularizaron el modelo de etapas en 1980",
      "Transición=Momento en que las reglas antiguas no sirven y las nuevas no están listas",
      "Fuerzas centrípetas=Empujan a la familia hacia dentro, como en la crianza o la enfermedad",
      "Fuerzas centrífugas=Empujan hacia fuera, como en la emancipación",
      "Twenge et al. (2003)=Hallaron una satisfacción algo menor en las parejas con hijos"
    ],
    g: [
      "Los síntomas aparecen con más frecuencia en las ___ del ciclo vital.|transiciones|etapas estables|etapas finales",
      "Ante la enfermedad grave de un miembro predominan las fuerzas ___.|centrípetas|centrífugas|equilibradas",
      "La tarea de aflojar el control sin desaparecer corresponde a la etapa de la ___.|adolescencia|edad escolar|vejez",
      "El efecto de tener hijos sobre la satisfacción de la pareja es, en promedio, negativo y ___.|pequeño|grande|creciente",
      "Pactar límites con las familias de origen es tarea de la etapa de ___.|formar una pareja|criar a los hijos|salida de los hijos"
    ],
    tf: [
      "La mayoría de los adolescentes atraviesa esta etapa sin una crisis grave.|V",
      "Las fuerzas centrífugas son dañinas y las centrípetas, protectoras.|F|Ninguna es buena ni mala: el problema es tirar en la dirección contraria a la que pide el momento.",
      "Para muchas parejas, la salida de los hijos es una etapa de alivio y reencuentro.|V",
      "Carter y McGoldrick fueron las primeras en ordenar las etapas del ciclo vital familiar.|F|Lo popularizaron en 1980. Duvall ya lo había ordenado en 1957."
    ],
    q: [
      "La familia de Olaya consulta por sus rabietas. En dos meses ha nacido un hermano, se han mudado y ha empezado el colegio. ¿Qué lectura propone el ciclo vital?|Una reorganización tras varias transiciones|Un síntoma que protege a la pareja de los padres|Un estancamiento en la etapa de formar pareja|Coinciden varias transiciones y todos se están reorganizando a la vez, quizá con reglas que ya no sirven.",
      "Los padres de Bruno, de 24 años, le desaniman cada vez que habla de irse a vivir con unos amigos. ¿Qué desajuste se observa?|Tiran hacia dentro en un momento centrífugo|Tiran hacia fuera en un momento centrípeto|Siguen la dirección propia de su etapa|La emancipación pide fuerzas centrífugas. Retener a Bruno va en la dirección contraria.",
      "¿Qué pregunta suele orientar más al terapeuta que preguntar por la causa?|Qué cambiaba en casa cuando empezó|Quién tuvo la culpa de que empezara|Por qué nadie pidió ayuda entonces|Sitúa el problema en una transición, que es cuando los síntomas aparecen con más frecuencia.",
      "¿Cómo debe leerse el dato de Twenge et al. (2003) sobre los hijos y la satisfacción de la pareja?|Como un promedio que muchas parejas no notan|Como un descenso que sufren casi todas las parejas|Como una mejora que aparece con los años|El efecto medio es pequeño (d de −0,19) y muchas parejas no lo notan."
    ],
    inc: [
      "Sobre las etapas del ciclo vital|El nido vacío deprime a la mayoría de las parejas|La edad escolar pide abrirse a otras familias|La vejez plantea quién cuida a quién|Es un tópico: para muchas parejas la salida de los hijos es una etapa de alivio y reencuentro."
    ],
    seq: [
      "Etapas más descritas del ciclo vital familiar|Formar una pareja>Llegada y crianza de los hijos>Edad escolar>Adolescencia>Salida de los hijos>Madurez y vejez"
    ],
    cls: [
      "Dirección de las fuerzas|Centrípetas: crianza de un bebé; enfermedad de un miembro; acercan hacia dentro|Centrífugas: emancipación de los hijos; empujan hacia fuera"
    ] },
  { t: "Muchas maneras de ser familia",
    tip: "El calendario clásico describe un recorrido frecuente en algunas sociedades del siglo XX, no una ley del desarrollo. Cada ruta tiene sus tareas: la red de apoyo en las monoparentales, dar tiempo al vínculo en las reconstituidas, la historia anterior en las adoptivas. El desarrollo de los hijos con dos madres o dos padres es comparable al de los demás. En consulta conviene preguntar en lugar de suponer.",
    v: [
      "Familia monoparental=Su tarea central es no hacerlo todo a solas y contar con una red de apoyo",
      "Familia reconstituida=Al principio, mejor que las normas las ponga el progenitor",
      "Familia adoptiva=Hay una historia anterior que merece un lugar en el relato",
      "Familia transnacional=Mantiene la crianza por videollamada entre dos países",
      "Dos madres o dos padres=Sus dificultades añadidas suelen venir de fuera, como el rechazo",
      "Pareja sin hijos=Si no fue una elección, puede haber un duelo que nadie nombra",
      "Figuras de cuidado=Expresión que evita dar por hecho el papel de la madre y del padre",
      "Edad media al casarse=Alta en España en parte porque incluye segundos matrimonios"
    ],
    g: [
      "En una familia monoparental conviene que ningún hijo ocupe el lugar de un ___.|adulto|hermano|amigo",
      "Las familias reconstituidas tardan ___ en asentarse de lo que casi todos esperan.|más|menos|mucho menos",
      "Según el INE, los divorcios de 2025 fueron ___ que los del año anterior.|menos|más|el triple",
      "En una familia reconstituida, la nueva pareja se dedica al principio a construir ___.|relación|autoridad|normas",
      "Las cifras oficiales de divorcio no recogen las rupturas de parejas ___.|no casadas|con hijos|del mismo sexo"
    ],
    tf: [
      "Que la madre se funda con el bebé y el padre mire desde fuera es una etapa biológica del desarrollo.|F|Era un reparto cultural de tareas que algunas descripciones clásicas dieron por natural.",
      "El desarrollo de los hijos de dos madres o dos padres es comparable al de los demás.|V",
      "Una pareja que no sigue el recorrido de boda, hijos y salida de los hijos va retrasada en su desarrollo.|F|El recorrido es frecuente en algunas sociedades del siglo XX, no una ley del desarrollo.",
      "Un formulario con casillas de «madre» y «padre» ya comunica algo antes de la primera sesión.|V"
    ],
    q: [
      "Marcos se ha ido a vivir con Irene y su hija de diez años, que no acepta sus órdenes. ¿Qué suele funcionar mejor al principio?|Que Irene ponga las normas y él cree relación|Que Marcos ponga las normas desde el primer día|Que la niña acuerde las normas con Marcos|El cariño no se decreta. El progenitor mantiene las normas y la nueva pareja construye relación.",
      "¿Qué pregunta inicial encaja mejor con la diversidad familiar?|«¿Quiénes sois en casa?»|«¿Y el padre, no viene?»|«¿Desde cuándo estáis casados?»|Pregunta en lugar de suponer. Las otras dan por hecho un padre o una boda.",
      "Una pareja que no ha podido tener hijos consulta por su tristeza, sin saber a qué atribuirla. ¿Qué conviene tener presente?|Un duelo que nadie ha nombrado|Un retraso en su ciclo vital|Un exceso de fuerzas centrífugas|Cuando no tener hijos no se ha elegido, puede haber un duelo no nombrado. No hay retraso, porque no es una norma.",
      "¿De dónde suelen venir las dificultades añadidas de las familias con dos padres o dos madres?|De la falta de reconocimiento externo|Del desarrollo diferente de los hijos|De la ausencia de una figura materna|Suelen venir de fuera: rechazo o falta de reconocimiento. El desarrollo de los hijos es comparable."
    ],
    inc: [
      "Sobre la diversidad familiar|El cariño surge en cuanto se forma la nueva familia|Las familias acogedoras incorporan una historia previa|Las familias monoparentales necesitan red y descanso|En las reconstituidas el cariño no se decreta y tardan en asentarse más de lo esperado."
    ],
    seq: [],
    cls: [
      "Tarea propia de cada familia|Monoparental: red de apoyo; no hacerlo todo a solas|Reconstituida: normas en manos del progenitor; construir relación poco a poco|Adoptiva: historia anterior en el relato"
    ] },
  { t: "El ambiente que se respira: Moos y Olson",
    tip: "Moos mide el clima familiar con la FES: tres dimensiones (relaciones, desarrollo y estabilidad) y diez subescalas, con el conflicto en relaciones. Olson propone dos ejes, cohesión y flexibilidad, y la comunicación como dimensión facilitadora, no como tercer eje. Su relación con el buen funcionamiento es curvilínea. No confundas a Olson, que habla de cohesión, con Minuchin, que habla de límites.",
    v: [
      "Clima familiar=Ambiente social percibido en casa, según Moos",
      "FES=Escala de Moos con tres dimensiones y diez subescalas",
      "Dimensión de relaciones=Reúne cohesión, expresividad y conflicto en la escala de Moos",
      "Dimensión de estabilidad=Reúne organización y control en la escala de Moos",
      "Cohesión=Eje de cercanía emocional que va de desligada a aglutinada",
      "Flexibilidad=Eje de cambio de normas y papeles que va de rígida a caótica",
      "Comunicación=Dimensión facilitadora que permite moverse en los dos ejes de Olson",
      "FACES IV=Cuestionario con dos escalas equilibradas y cuatro desequilibradas"
    ],
    g: [
      "En la FES, el conflicto comparte dimensión con la expresividad y la ___.|cohesión|autonomía|organización",
      "En el modelo circumplejo, la flexibilidad se llamaba antes ___.|adaptabilidad|expresividad|organización",
      "En Olson, la relación entre cohesión y buen funcionamiento es ___.|curvilínea|directa|inversa",
      "El extremo alto del eje de flexibilidad es la familia ___.|caótica|aglutinada|rígida",
      "El FACES IV tiene en total ___ escalas.|seis|diez|tres"
    ],
    tf: [
      "Una familia puede puntuar alto a la vez en cohesión y en conflicto en la escala de Moos.|V",
      "La comunicación es el tercer eje del modelo circumplejo de Olson.|F|Es la dimensión facilitadora. Los ejes son dos: cohesión y flexibilidad.",
      "En el modelo de Olson, cuanta más cohesión tiene una familia, mejor funciona.|F|La relación es curvilínea: lo problemático suele estar en los extremos que se mantienen.",
      "Volverse muy cohesionada durante la enfermedad grave de un hijo puede ser lo que una familia necesita.|V"
    ],
    q: [
      "En casa de los Quiroga viven tres generaciones y todos opinan de todo. Una estudiante concluye que son una familia aglutinada. ¿Qué debería averiguar antes?|Si alguien necesita espacio y no puede pedirlo|Si la convivencia supera las dos generaciones|Si la comunicación puntúa como tercer eje|Convivir y opinar no basta: importa si alguien necesita más espacio y no puede pedirlo.",
      "¿Qué significa «desligada» en el modelo de Olson?|Un extremo del eje de cohesión|Un tipo de límite entre los miembros|Un extremo del eje de flexibilidad|En Olson es muy poca cohesión. Como tipo de límites, el término es de Minuchin.",
      "En casa de Leire las normas cambian cada semana y nadie sabe quién decide. ¿Dónde la situaría Olson?|Cerca del extremo caótico|Cerca del extremo rígido|Cerca del extremo aglutinado|Los cambios continuos de normas y papeles indican una flexibilidad extrema, es decir, caótica.",
      "¿Qué subescalas forman la dimensión de estabilidad de la FES?|Organización y control|Cohesión y expresividad|Autonomía y actuación|Cohesión y expresividad son de relaciones, y autonomía y actuación, de desarrollo."
    ],
    inc: [
      "Sobre los instrumentos de Moos y Olson|La FES sitúa a la familia en dos ejes|La FES tiene diez subescalas en tres dimensiones|El FACES IV incluye cuatro escalas desequilibradas|Los dos ejes son del modelo circumplejo de Olson. La FES describe el clima con tres dimensiones."
    ],
    seq: [],
    cls: [
      "Dimensión de la FES de Moos|Relaciones: cohesión; expresividad; conflicto|Desarrollo: autonomía; actuación; orientación moral-religiosa|Estabilidad: organización; control"
    ] },
  { t: "Cuando discuten los mayores",
    tip: "Según la teoría de la seguridad emocional (Davies y Cummings, 1994), lo que más altera al niño es sentir en peligro la estabilidad de su familia. El conflicto daña más si es hostil, frecuente, sin resolver o sobre los hijos, y menos si hay respeto y los hijos ven la reparación. Van Eldik et al. (2020) lo asocian con más problemas en los hijos, pero son asociaciones. Importa menos si los padres viven juntos que cómo se tratan.",
    v: [
      "Seguridad emocional=Confianza del niño en la estabilidad de su familia",
      "Davies y Cummings (1994)=Autores de la teoría de la seguridad emocional",
      "Reparación=Reconciliación visible para los hijos que reduce el daño de la discusión",
      "Conflicto hostil=Discusión con insultos, desprecio o amenazas",
      "Conflicto sin resolver=Discusión que se prolonga en días de silencio",
      "Desconexión=Frío sin gritos entre los padres que también afecta a los hijos",
      "Van Eldik et al. (2020)=Metaanálisis de 169 estudios sobre conflicto y ajuste de los hijos",
      "Factores compartidos=Herencia o falta de recursos que explican parte de la asociación"
    ],
    g: [
      "En el metaanálisis de van Eldik et al., la hostilidad se relaciona sobre todo con problemas de ___.|conducta|lenguaje|memoria",
      "El conflicto daña más cuando los hijos actúan como ___ entre sus padres.|mensajeros|testigos ocasionales|compañeros",
      "Muchas parejas se reconcilian en ___ y olvidan que los hijos lo vean.|privado|público|falso",
      "La mayor parte de las asociaciones entre conflicto y problemas en los hijos ___ en el tiempo.|se mantienen|desaparecen|se invierten",
      "Lo que mejor explica las dificultades de los hijos es el ___ entre los adultos.|conflicto|divorcio|desacuerdo puntual"
    ],
    tf: [
      "Para el bienestar de los hijos importa menos si los padres viven juntos que cómo se tratan.|V",
      "Según Davies y Cummings, lo que más altera al niño es que sus padres tengan opiniones distintas.|F|No es la discrepancia, sino sentir en peligro la estabilidad de su familia.",
      "Los datos demuestran que el conflicto entre los padres es la única causa de los problemas de los hijos.|F|Son asociaciones: influyen factores compartidos, como la herencia, y los hijos también influyen en sus padres.",
      "El distanciamiento frío entre los padres, sin gritos, también se relaciona con el ajuste de los hijos.|V"
    ],
    q: [
      "Tras discutir por los gastos, los padres de Unai hacen las paces cuando él ya duerme. A la mañana siguiente sigue asustado. ¿Qué habría ayudado más?|Contarle que ya lo han hablado|Pedirle su opinión sobre el dinero|Evitar mencionar la discusión|Los hijos necesitan ver también la reparación. Si no, se quedan solo con la primera mitad.",
      "En cada pelea, los padres de Vega le piden que diga quién tiene razón. ¿Qué hace más dañino este conflicto?|Que ponen a la hija como juez|Que discuten dentro de casa|Que tienen opiniones distintas|Usar a los hijos como jueces o mensajeros agrava el conflicto. La discrepancia en sí no es lo que más daña.",
      "Una pareja con peleas diarias y desprecios pregunta si debe seguir junta por sus hijos. ¿Qué indican los datos?|Una convivencia hostil no protege|Una separación siempre perjudica más|Una vida en común protege a los hijos|Lo que cuenta es el conflicto. Una separación con poco conflicto puede ser mejor que convivir con hostilidad.",
      "¿Cómo preguntar por el ambiente de casa sin acusar a los padres?|«¿Cómo discutís y dónde está Leo entonces?»|«¿Quién de los dos empieza las discusiones?»|«¿Por qué seguís discutiendo delante de Leo?»|Da por normal que se discuta y pregunta por hechos. Las otras buscan un culpable."
    ],
    inc: [
      "Sobre el conflicto entre progenitores|Cualquier discusión perjudica por igual a los hijos|La hostilidad y la falta de solución lo agravan|La reparación visible lo hace menos dañino|No todas las discusiones afectan igual: importan la hostilidad, la frecuencia, el tema y la reparación."
    ],
    seq: [],
    cls: [
      "Efecto sobre los hijos|Más dañino: insultos y desprecio; días de silencio; hijos como jueces|Menos dañino: respeto al discutir; reparación visible"
    ] }
] },
{ n: 7, t: "Mapas, cuestionarios y miradas: evaluar a una familia", cap: 3, pir: "media", mods: [
  { t: "Dibujar tres generaciones",
    tip: "El genograma es un mapa de al menos tres generaciones con datos de salud, acontecimientos y relaciones. Nace del trabajo de Bowen, y McGoldrick y Gerson difundieron en 1985 una forma común de dibujarlo. Se hace en tres fases: estructura, información básica y relaciones, la más subjetiva. Símbolos clave: doble trazo para el paciente identificado, una barra para la separación, dos para el divorcio, e hijos del mayor al menor de izquierda a derecha.",
    v: [
      "Genograma=Mapa familiar de al menos tres generaciones con datos y relaciones",
      "Doble trazo=Marca a la persona identificada como paciente",
      "Una barra=Corta la línea de la pareja para indicar separación",
      "Dos barras=Cortan la línea de la pareja para indicar divorcio",
      "Línea discontinua=Rodea a quienes comparten casa",
      "Zigzag=Trazo que une a dos personas con una relación conflictiva",
      "Efecto Rashomon=Cada miembro cuenta una versión distinta del mismo hecho",
      "McGoldrick y Gerson=Difundieron en 1985 una forma común de dibujar el mapa familiar"
    ],
    g: [
      "El genograma tiene su origen en el trabajo de Murray ___.|Bowen|Minuchin|Hartman",
      "En un genograma, los hijos se colocan del mayor al menor de ___.|izquierda a derecha|derecha a izquierda|arriba abajo",
      "Una relación muy fusionada se dibuja con una línea ___.|triple|doble|de puntos",
      "La fase más subjetiva del genograma es la de ___.|relaciones|estructura|información básica",
      "La edad de cada persona se escribe ___ del símbolo.|dentro|debajo|al lado"
    ],
    tf: [
      "Una línea de puntos entre dos personas indica una relación distante.|V",
      "Si los miembros dan versiones distintas de un hecho, el terapeuta debe averiguar cuál es la verdadera.|F|En el efecto Rashomon no hay que elegir la verdadera: la diferencia ya es información.",
      "Conviene añadir una leyenda al genograma, porque hay variantes en los símbolos.|V",
      "La primera entrevista debe dedicarse a completar el genograma de tres generaciones.|F|Se completa en varias sesiones. Al principio hay que preguntar por qué han venido."
    ],
    q: [
      "En un genograma, la línea que une a Pilar y a Andrés aparece cortada por una sola barra. ¿Qué indica?|Que están separados|Que están divorciados|Que tienen una relación rota|Una barra marca la separación y dos, el divorcio. La ruptura de la relación se dibuja con una línea cortada.",
      "Al preguntar por la abuela, Inés dice que «cuida de todos» y su hermano, que «se mete en todo». ¿Cómo se entiende?|Como efecto Rashomon|Como alianza dividida|Como deseabilidad social|Cada miembro narra lo mismo de forma distinta, y esa diferencia ya es información.",
      "¿Con qué conviene empezar a preguntar al dibujar un genograma?|Con nombres y edades|Con conflictos y rupturas|Con pérdidas y enfermedades|Se empieza por lo fácil y neutro y se avanza hacia lo delicado.",
      "¿En qué se diferencia el genograma de un árbol genealógico?|Añade datos de salud y relaciones|Incluye solo a quienes conviven|Se limita a una sola generación|Se parecen, pero el genograma recoge además salud, acontecimientos y relaciones."
    ],
    inc: [
      "Sobre los símbolos del genograma|El paciente identificado se marca con una cruz|La convivencia se marca con línea discontinua|El divorcio se marca con dos barras|La cruz señala el fallecimiento. El paciente identificado lleva doble trazo."
    ],
    seq: [
      "Fases para dibujar un genograma|Estructura de la familia>Información básica>Relaciones entre los miembros"
    ],
    cls: [
      "Fase del genograma|Estructura: uniones; hijos; fallecimientos|Información básica: profesiones; mudanzas; enfermedades|Relaciones: cercanía; conflicto; distancia"
    ] },
  { t: "Leer el mapa sin inventar",
    tip: "Un hecho se comprueba y una conjetura se pregunta, dispuestos a oír que no. Que un problema se repita no explica por qué: genes, ambiente compartido, pobreza o azar dan la misma imagen. Hay cierto apoyo para usar datos básicos del genograma (Rogers, 1994), no para las lecturas simbólicas. El ecomapa (Hartman, 1978) mira hacia el exterior y la línea de vida ordena lo ocurrido en el tiempo.",
    v: [
      "Hecho=Dato del mapa familiar que se puede comprobar",
      "Conjetura=Interpretación que se pregunta a la familia, dispuestos a oír que no",
      "Ecomapa=Dibujo de las conexiones de la familia con el exterior",
      "Ann Hartman=Autora que propuso en 1978 el dibujo de las conexiones externas",
      "Línea de vida familiar=Ordena en el tiempo los acontecimientos de una familia",
      "Rogers (1994)=Estudio en atención primaria que apoya el uso de datos básicos del genograma",
      "Trampa de los aniversarios=Dar sentido a fechas que coinciden por azar",
      "Recursos=Apoyos de la familia, lo que más se olvida al leer el mapa"
    ],
    g: [
      "Para detectar el aislamiento de una familia resulta muy útil el ___.|ecomapa|genograma|FACES IV",
      "«Ha heredado la tristeza de las mujeres de la familia» es una ___.|conjetura|observación|medida",
      "El estudio de Rogers (1994) se hizo en ___.|atención primaria|un hospital psiquiátrico|una escuela infantil",
      "Para separar genes y ambiente hacen falta estudios de gemelos o de ___.|adopción|casos clínicos|genogramas",
      "En el ecomapa, la familia se dibuja en ___.|el centro|el margen|la parte superior"
    ],
    tf: [
      "Un genograma permite distinguir si una repetición se debe a los genes o al ambiente.|F|Genes, ambiente compartido, pobreza y azar pueden producir la misma imagen.",
      "El estudio de Rogers (1994) valida las interpretaciones simbólicas del genograma.|F|Apoya su uso para recoger datos básicos, no las lecturas simbólicas.",
      "Con muchas fechas en un genograma, algunas coincidirán por azar.|V",
      "Dibujar juntos el genograma puede ayudar a que la persona deje de ser «el problema».|V"
    ],
    q: [
      "En el genograma de Gael, dos tíos y una abuela han tenido depresión. ¿Qué puede concluirse?|Que hay una repetición de causa incierta|Que se transmite un duelo no elaborado|Que Gael tendrá una depresión de adulto|El genograma muestra que algo se repite, pero no explica por qué ni marca un destino.",
      "Una familia recién llegada a la ciudad cuenta que no conoce a nadie. ¿Qué herramienta muestra mejor ese problema?|El ecomapa|El genograma|La línea de vida|El ecomapa representa las conexiones con el exterior y es muy bueno para detectar aislamiento.",
      "¿Cuál de estas anotaciones es un hecho?|«Dejó de salir el mes del despido»|«Expresa la rabia que nadie admite»|«Repite el destino de su abuela»|Se puede comprobar. Las otras dos son interpretaciones que habría que preguntar.",
      "Un terapeuta atribuye un síntoma al aniversario de una muerte que la paciente desconocía. ¿Qué objeción es la correcta?|No hay buenas pruebas de ese efecto|Solo vale con tres generaciones|Hace falta un ecomapa para afirmarlo|No hay buenas pruebas de que aparezcan síntomas por aniversarios de sucesos que la persona ni conoce."
    ],
    inc: [
      "Sobre la lectura del genograma|La repetición prueba una transmisión psicológica|La composición muestra quién cuida y quién está solo|Los recursos son lo que con más frecuencia se olvida|Una repetición puede deberse a la genética, al ambiente compartido, a la pobreza o al azar."
    ],
    seq: [],
    cls: [
      "Herramienta|Genograma: quiénes sois; tres generaciones; vínculos dentro de la familia|Ecomapa: con quién contáis fuera; escuela y trabajo; servicios|Línea de vida: qué os ha pasado; orden de los acontecimientos"
    ] },
  { t: "Qué cuestionario para qué pregunta",
    tip: "Un cuestionario no sustituye a la entrevista: aporta una medida comparable, la voz de cada miembro y detalles difíciles de decir. FES mide clima, FACES IV cohesión y flexibilidad, APGAR familiar satisfacción con el apoyo, FAD el funcionamiento según McMaster y SCORE-15 el progreso. El APGAR de Smilkstein no es el test neonatal de Virginia Apgar. Una puntuación baja en la CTS2 no descarta el peligro.",
    v: [
      "APGAR familiar=Cribado de cinco preguntas sobre la satisfacción con el apoyo en casa",
      "Test de Apgar=Prueba del recién nacido, sin relación con el cribado familiar de Smilkstein",
      "FAD=Cuestionario de funcionamiento basado en el modelo McMaster",
      "SCORE-15=Cuestionario breve para seguir el cambio en terapia familiar",
      "CTS2=Escala que cuenta conductas de conflicto y capta mal el miedo y el control",
      "Deseabilidad social=Tendencia a responder como se cree que se debería ser",
      "Escala de Ajuste Diádico=Instrumento de Spanier para evaluar a la pareja",
      "Smilkstein (1978)=Autor del cribado familiar breve usado en atención primaria"
    ],
    g: [
      "Para seguir el progreso de un tratamiento familiar resulta útil el ___.|SCORE-15|FACES IV|test de Apgar",
      "La FAD se basa en el modelo ___.|McMaster|circumplejo|SOFTA",
      "El APGAR familiar consta de ___ preguntas.|cinco|diez|quince",
      "La CTS2 cuenta conductas, pero capta mal el miedo y el ___.|control|insulto|desacuerdo",
      "La entrevista de Camberwell se usa en investigación y exige ___.|formación|dos evaluadores|consentimiento judicial"
    ],
    tf: [
      "Que madre e hija puntúen muy distinto la cohesión invalida el cuestionario.|F|La diferencia es el hallazgo: por eso conviene que contesten varios miembros.",
      "Una puntuación baja en la CTS2 permite descartar el peligro en la pareja.|F|Cuenta conductas, pero capta mal el miedo y el control. La violencia se explora a solas.",
      "Los puntos de corte de un cuestionario proceden de muestras concretas y no deciden quién es normal.|V",
      "Sin una segunda medida, la primera puntuación dice poco sobre el tratamiento.|V"
    ],
    q: [
      "Una médica de familia quiere saber en dos minutos si una paciente se siente apoyada en casa. ¿Qué instrumento encaja mejor?|APGAR familiar|FES de Moos|Test de Apgar|El APGAR familiar es un cribado de cinco preguntas. El test de Apgar evalúa al recién nacido.",
      "Al devolver un cuestionario impecable, un padre comenta: «Es como me gustaría que fuéramos». ¿Qué ha influido?|La deseabilidad social|El efecto Rashomon|La alianza dividida|Ha contestado según cree que deberían ser, no según lo que ocurre.",
      "¿Qué instrumento describe el ambiente de casa con diez subescalas?|FES|FAD|FACES IV|La FES de Moos tiene tres dimensiones y diez subescalas. FACES IV tiene seis escalas.",
      "¿Cómo conviene devolver los resultados a una familia?|«Decís que os cuesta cambiar de planes»|«Sois una familia claramente rígida»|«Vuestra puntuación está fuera de lo normal»|Se devuelven con palabras corrientes, sin etiquetas y sin diagnosticar a la familia."
    ],
    inc: [
      "Sobre el uso de cuestionarios familiares|Conviene aplicar varios largos el primer día|Conviene comprobar la adaptación al idioma|Conviene que contesten varios miembros|Menos es más: suele bastar uno breve que se pueda repetir."
    ],
    seq: [],
    cls: [
      "Qué mide|Cohesión y flexibilidad: FACES IV; Olson|Clima familiar: FES; Moos|Satisfacción con el apoyo: APGAR familiar; Smilkstein"
    ] },
  { t: "Observar y escribir una hipótesis",
    tip: "Lo que se observa en sesión son pistas, no pruebas, y se convierte en preguntas. La formulación en cinco líneas recoge problema concreto, secuencia, qué han intentado, recursos y qué haría cambiar de idea. Esta última la hace refutable. La violencia se explora a solas, nunca delante de quien podría ejercerla, y la regla sobre los secretos se pacta antes. Ante un riesgo médico, la evaluación va primero.",
    v: [
      "Formulación=Resumen de problema, secuencia, intentos, recursos y dato que la refutaría",
      "Quinta línea=Dato que haría cambiar de idea al terapeuta",
      "Secuencia=Orden de lo que hace cada uno alrededor del problema",
      "Observación en sesión=Turnos, miradas y distancias, tomados como pistas y no como pruebas",
      "Entrevista a solas=Espacio para preguntar por violencia, consumo o ideas de suicidio",
      "Regla sobre los secretos=Acuerdo previo sobre lo que se cuente al terapeuta por separado",
      "Límite de la confidencialidad=Riesgo grave que no puede mantenerse en reserva",
      "Problema concreto=Primera línea, con conductas, frecuencia y fecha"
    ],
    g: [
      "La línea que separa una formulación de una ocurrencia es la ___.|quinta|primera|tercera",
      "Lo que se observa en la sesión debe convertirse en ___.|pregunta|diagnóstico|consejo",
      "La posible violencia de pareja se explora en entrevistas ___.|individuales|conjuntas|telefónicas",
      "La regla sobre los secretos conviene fijarla ___ de que alguien cuente algo a solas.|antes|después|en lugar",
      "Ante una pérdida de peso en una adolescente, primero va la evaluación ___.|médica|familiar|escolar"
    ],
    tf: [
      "Que una hija se siente lejos de su padre demuestra que hay conflicto entre ellos.|F|Es una pista, no una prueba: puede haber otras razones. Se convierte en pregunta.",
      "Antes de una entrevista a solas se explica qué será confidencial y qué no puede serlo.|V",
      "Contrastar versiones sobre la violencia en la sesión conjunta es la forma más segura de evaluarla.|F|Nunca se pregunta por ella delante de quien podría ejercerla. Se explora a solas.",
      "Evaluar bien es reunir la información suficiente para dar el siguiente paso.|V"
    ],
    q: [
      "Una formulación dice: «Si falta a clase también los días sin discusión, revisaré la hipótesis». ¿Qué función cumple esa frase?|Hace refutable la hipótesis|Describe la secuencia del problema|Resume los recursos de la familia|Es la quinta línea: indica qué dato obligaría a cambiar de idea.",
      "Antes de ver a cada miembro por separado, ¿qué acuerdo evita que el terapeuta quede atrapado por un secreto?|Ayudar a decir lo que deba tratarse juntos|Guardar siempre todo lo que se cuente a solas|Contar en la sesión conjunta todo lo que oiga|Se pacta antes que ayudará a decir lo necesario y que no lo contará por sorpresa.",
      "Durante la sesión, Biel hace una broma cada vez que sus padres suben el tono. ¿Cómo debe usarse esa observación?|Como pista para una pregunta|Como prueba de su función|Como motivo para verlo aparte|Qué pasa cuando sube la tensión es una observación útil, pero es una pista y no una prueba.",
      "¿Cuál es la mejor primera línea de una formulación?|«No duerme en su cama desde enero»|«Tiene una personalidad dependiente»|«La familia no sabe poner límites»|El problema se describe de forma concreta y comprobable, no con rasgos ni juicios."
    ],
    inc: [
      "Sobre la entrevista a solas|Se ofrece solo cuando hay sospecha de violencia|Se ofrece también a los adolescentes|Permite preguntar por el consumo|Conviene ofrecerla a cada adulto y a los adolescentes, aunque se trabaje con todos."
    ],
    seq: [
      "Formulación en cinco líneas|Problema concreto>Secuencia>Qué han intentado>Recursos>Qué me haría cambiar de idea"
    ],
    cls: [] }
] },
{ n: 8, t: "La conversación que ya es tratamiento", cap: 4, pir: "alta", mods: [
  { t: "Aliarse con todos a la vez",
    tip: "En terapia de pareja y familia, la alianza también predice el resultado (r de 0,297), y cuanto más dividida, peor (r de 0,316), según Friedlander et al. (2018). El SOFTA observa enganche, conexión emocional, seguridad y sentido de compartir el propósito, este último exclusivo del trabajo conjunto. El error del principiante es quedarse como aliado de quien pidió la cita.",
    v: [
      "Alianza terapéutica=Acuerdo sobre objetivos y tareas dentro de un vínculo de confianza",
      "Alianza dividida=Una persona conecta con el terapeuta y otra no",
      "SOFTA=Modelo que observa cuatro dimensiones de la relación en terapia familiar",
      "Enganche=La persona participa y ve sentido a lo que se hace",
      "Conexión emocional=Vínculo con el terapeuta que también existe en la terapia individual",
      "Seguridad=Poder hablar en la sesión sin temer consecuencias",
      "Compartir el propósito=La familia siente que viene a trabajar en algo común",
      "Friedlander et al. (2018)=Metaanálisis de 48 estudios sobre alianza en pareja y familia"
    ],
    g: [
      "En terapia familiar, una alianza dividida se asocia con ___ resultados.|peores|mejores|iguales",
      "La correlación entre alianza y resultado en terapia de pareja y familia es ___.|moderada|nula|casi perfecta",
      "En el desarrollo del SOFTA participó el español Valentín ___.|Escudero|Martínez-Pampliega|Ruiz-Vargas",
      "La dimensión del SOFTA exclusiva del trabajo conjunto es el sentido de compartir el ___.|propósito|vínculo|problema",
      "El principiante suele quedarse como aliado de quien ___.|pidió la cita|vino obligado|habla menos"
    ],
    tf: [
      "La seguridad cobra un matiz propio en terapia familiar, porque quien escucha vuelve contigo a casa.|V",
      "El enganche en el proceso es la dimensión exclusiva de la terapia con varias personas.|F|Existe en cualquier terapia. La exclusiva es el sentido de compartir el propósito.",
      "Para lograr una buena alianza hay que dar a cada miembro el mismo tiempo exacto de palabra.|F|Se reparte la atención a lo largo de la sesión, sin medirla con cronómetro.",
      "Traducir la queja de cada uno en un objetivo compartido ayuda a construir la alianza.|V"
    ],
    q: [
      "Al terminar, la madre dice sentirse muy comprendida y Dani, de 15 años, que «esto va contra mí». ¿Qué ocurre?|Una alianza dividida|Una falta de circularidad|Una conexión emocional alta|Una persona conecta con la terapeuta y otra no. Cuanto más dividida, peor resultado.",
      "Adrián viene obligado y no habla. ¿Qué intervención favorece más la alianza?|Reconocer que ha venido sin ganas|Explicarle por qué su madre tiene razón|Esperar en silencio a que participe|Se reconoce su posición y se pregunta qué haría que no fuera una pérdida de tiempo.",
      "Un padre quiere que su hija estudie y ella, que la dejen en paz. ¿Qué objetivo compartido puede proponerse?|Pasar las tardes sin gritos|Estudiar dos horas cada tarde|Dejar de hablar de los estudios|Traduce ambas quejas en algo que los dos quieren. Los otros solo recogen la petición de uno.",
      "¿Qué halló el metaanálisis de Friedlander et al. (2018)?|Alianza y resultado se relacionan|La alianza solo cuenta en terapia individual|La alianza dividida mejora el resultado|Con 48 estudios, la correlación fue de 0,297, y la alianza dividida se asoció con peores resultados."
    ],
    inc: [
      "Sobre el modelo SOFTA|Mide el clima familiar en tres dimensiones|Incluye la conexión emocional con el terapeuta|Observa la alianza en cuatro aspectos|El clima familiar en tres dimensiones es de la FES de Moos. El SOFTA observa la alianza."
    ],
    seq: [],
    cls: [
      "Dimensión del SOFTA|En cualquier terapia: enganche en el proceso; conexión emocional con el terapeuta|Exclusiva del trabajo conjunto: sentido de compartir el propósito"
    ] },
  { t: "Tres principios que vinieron de Milán",
    tip: "Selvini Palazzoli, Boscolo, Cecchin y Prata (1980) propusieron hipótesis, circularidad y neutralidad. La hipótesis relaciona a todos y no tiene que ser verdadera, sino útil. La circularidad se guía por las respuestas de la familia. La neutralidad es no aliarse de forma estable con nadie, y Cecchin la reformuló en 1987 como curiosidad. No se aplica ante la violencia, el maltrato a un menor o el riesgo grave.",
    v: [
      "Hipótesis sistémica=Conjetura provisional y útil que relaciona a todos los miembros",
      "Circularidad=Guiarse por las respuestas de la familia para hacer la pregunta siguiente",
      "Neutralidad=No aliarse de forma estable con ningún miembro contra otro",
      "Curiosidad=Actitud de querer entender cómo tiene sentido lo que hace cada uno",
      "Cecchin (1987)=Reformuló la neutralidad para que no se leyera como indiferencia",
      "Equipo de Milán (1980)=Selvini Palazzoli, Boscolo, Cecchin y Prata",
      "Ley Orgánica 8/2021=Obliga a comunicar los indicios de violencia contra la infancia",
      "Límites de la neutralidad=Violencia, maltrato a un menor y riesgo suicida o grave"
    ],
    g: [
      "Una hipótesis sistémica no tiene que ser verdadera, tiene que ser ___.|útil|definitiva|original",
      "Los tres principios de Milán se publicaron en ___.|1980|1987|1988",
      "La neutralidad fue reformulada como ___.|curiosidad|circularidad|reflexividad",
      "Preguntar por relaciones y diferencias, y no por rasgos, es propio de la ___.|circularidad|neutralidad|estrategia",
      "Cuando el terapeuta se aburre o se enfada, probablemente ha perdido la ___.|curiosidad|hipótesis|autoridad"
    ],
    tf: [
      "Ante la violencia de pareja, mantenerse neutral equivale a tomar partido por el más fuerte.|V",
      "Selvini Palazzoli reformuló la neutralidad como curiosidad en 1987.|F|Lo hizo Cecchin. Atribuirlo a Selvini Palazzoli es una trampa típica.",
      "La neutralidad de Milán consiste en no opinar y mostrarse frío con la familia.|F|Consiste en no aliarse de forma estable con un miembro contra otro. No es frialdad ni silencio.",
      "Una hipótesis sistémica se cambia en cuanto los datos no encajan.|V"
    ],
    q: [
      "¿Cuál de estas frases es una hipótesis sistémica?|«Desde el despido, madre e hijo deciden sin contar con el padre»|«El hijo tiene un carácter difícil y le cuesta mucho aceptar normas»|«La madre es una persona ansiosa desde la adolescencia»|Relaciona a todos los miembros. Las otras hablan de los rasgos de una sola persona.",
      "En una sesión, una niña cuenta que su padrastro le pega. ¿Qué debe hacer la terapeuta?|Actuar y comunicar los indicios|Mantener la neutralidad con ambos|Esperar a contrastarlo en familia|La neutralidad no se aplica ante el maltrato. La Ley Orgánica 8/2021 obliga a comunicar los indicios.",
      "Un terapeuta se irrita con un padre muy exigente y le pregunta cómo era la exigencia en su casa de niño. ¿Qué actitud muestra?|Curiosidad|Indiferencia|Alianza dividida|En vez de corregir, busca entender cómo tiene sentido lo que hace. Es la reformulación de Cecchin.",
      "Al salir de la sesión, nadie sabría decir de parte de quién estaba la terapeuta. ¿Qué principio refleja?|Neutralidad|Circularidad|Elaboración de hipótesis|La neutralidad se define por el efecto global de la conducta del terapeuta."
    ],
    inc: [
      "Sobre las tres directrices de Milán|La hipótesis debe ser cierta antes de preguntar|Las respuestas corrigen la hipótesis inicial|La neutralidad permite que todos sigan hablando|La hipótesis es provisional: basta con que sea útil para preguntar, y se cambia si los datos no encajan."
    ],
    seq: [],
    cls: [
      "Directriz de Milán|Hipótesis: conjetura que relaciona a todos; se cambia si no encaja|Circularidad: seguir las respuestas; preguntar por diferencias|Neutralidad: sin alianzas estables; reformulada como curiosidad"
    ] },
  { t: "Cuatro tipos de pregunta: el esquema de Tomm",
    tip: "Tomm (1988) cruza la intención de quien pregunta (orientarse o influir) con el supuesto (lineal o circular). Salen cuatro tipos: lineales, circulares, estratégicas y reflexivas. La circular explora lo que hay y la reflexiva abre lo que podría haber, sin dictar la respuesta. La clasificación depende del propósito, no de la gramática, porque toda pregunta interviene.",
    v: [
      "Pregunta lineal=Investiga el problema para orientarse, con supuesto de causa y efecto",
      "Pregunta circular=Explora conexiones y diferencias entre personas",
      "Pregunta estratégica=Empuja en una dirección concreta, con supuesto lineal",
      "Pregunta reflexiva=Invita a considerar otras posibilidades, sin dictar la respuesta",
      "Intención=Eje de Tomm que distingue entre orientarse e influir",
      "Supuesto=Eje de Tomm que distingue entre lineal y circular",
      "Karl Tomm=Ordenó en 1988 las preguntas en cuatro tipos con dos ejes",
      "Interrogatorio=Riesgo de abusar de las preguntas que investigan el problema"
    ],
    g: [
      "La pregunta que influye con un supuesto circular es la ___.|reflexiva|circular|estratégica",
      "En exceso, las preguntas ___ son una orden disfrazada.|estratégicas|reflexivas|lineales",
      "En exceso, las preguntas ___ suenan a interrogatorio.|lineales|circulares|reflexivas",
      "Según Tomm, el tipo de pregunta depende de su ___.|propósito|gramática|longitud",
      "Las preguntas circulares y reflexivas comparten el ___.|supuesto|riesgo|propósito"
    ],
    tf: [
      "Las preguntas lineales son un error que conviene evitar en terapia sistémica.|F|Son imprescindibles para saber de qué se habla. El problema es usarlas en exceso.",
      "Para Tomm, preguntar ya es intervenir.|V",
      "La pregunta circular y la reflexiva se diferencian en el supuesto que manejan.|F|Comparten el supuesto circular. Las distingue la intención: explorar o abrir un cambio.",
      "Una misma frase puede ser circular o estratégica según para qué se diga.|V"
    ],
    q: [
      "«Si tu madre dejara de recordarte los deberes, ¿qué crees que pasaría entre vosotros?», pregunta la terapeuta a Izan. ¿De qué tipo es?|Reflexiva|Circular|Estratégica|Abre una posibilidad nueva sin dictar la respuesta. La circular exploraría lo que ya ocurre.",
      "«Cuando Alma se encierra, ¿quién va a buscarla y quién se queda en el salón?». ¿De qué tipo es?|Circular|Lineal|Reflexiva|Explora conexiones entre las personas en lo que ya ocurre, para orientarse.",
      "«¿No sería mejor que hoy cenarais sin hablar de las notas?». ¿De qué tipo es?|Estratégica|Reflexiva|Lineal|Empuja en una dirección concreta. La reflexiva dejaría abierta la respuesta.",
      "¿Qué comparten las preguntas lineales y las estratégicas?|El supuesto lineal|La intención de influir|La intención de orientarse|Las dos parten de un supuesto lineal. La primera busca orientarse y la segunda, influir."
    ],
    inc: [
      "Sobre el esquema de Tomm|Las preguntas reflexivas buscan recoger datos|Las preguntas circulares sirven para orientarse|Las preguntas estratégicas parten de un supuesto lineal|Las reflexivas buscan influir: abren otras posibilidades sin dictar la respuesta."
    ],
    seq: [],
    cls: [
      "Intención de la pregunta según Tomm|Orientarse: lineal; circular; «¿desde cuándo no duerme en su cama?»|Influir: estratégica; reflexiva; «si tu padre lo supiera, ¿qué haría distinto?»"
    ] },
  { t: "Otras preguntas que mueven",
    tip: "Hay preguntas con nombre propio: triádica, de diferencia, de secuencia, hipotética, de excepción y de escala. La triádica, la más característica de Milán, pide a alguien que describa la relación entre otras dos personas. Un niño no debe hacer de juez entre sus padres y siempre puede no contestar. Una buena pregunta es corta, observable, contestable y sin la respuesta dentro, y necesita silencio después.",
    v: [
      "Pregunta triádica=Pide a una persona que describa la relación entre otras dos",
      "Pregunta de diferencia=Compara grados, personas o momentos",
      "Pregunta de secuencia=Ordena lo que ocurre, como «¿y tú qué haces justo entonces?»",
      "Pregunta hipotética=Explora un escenario que no se ha dado",
      "Pregunta de excepción=Busca cuándo el problema no aparece",
      "Pregunta de escala=Pone un número a algo difuso",
      "Conflicto de lealtades=Lo que vive un niño cuando se le pide elegir entre sus padres",
      "Silencio=Pausa que conviene dejar tras preguntar para que la persona piense"
    ],
    g: [
      "Las preguntas de excepción y de escala vienen de la terapia ___.|centrada en soluciones|estructural|estratégica",
      "La pregunta más característica de Milán es la ___.|triádica|de escala|de excepción",
      "«¿Quién lo pasa peor en casa, y quién mejor?» es una pregunta de ___.|diferencia|secuencia|excepción",
      "«¿No crees que deberías llamarla?» no es una buena pregunta porque lleva dentro la ___.|respuesta|hipótesis|diferencia",
      "La investigación que aísla el efecto de las preguntas circulares es ___.|escasa|concluyente|abundante"
    ],
    tf: [
      "En una pregunta triádica, las personas descritas se oyen desde la mirada de otra.|V",
      "Preguntar a un niño cuál de sus padres tiene más culpa es una pregunta triádica adecuada.|F|Lo coloca como juez y en un conflicto de lealtades. Se puede preguntar por conductas.",
      "Preguntar cuándo «decidió» la hija dejar de tener hambre ayuda a entender la anorexia sin culpar.|F|La anorexia nerviosa no es una decisión, y la pregunta le carga una culpa que no le corresponde.",
      "Un niño siempre debe poder no contestar a una pregunta triádica.|V"
    ],
    q: [
      "La terapeuta pregunta a Mario: «¿Qué hace tu hermana cuando ve triste a la abuela?». ¿Qué tipo de pregunta es?|Triádica|Hipotética|De excepción|Pide a una persona que describa la relación entre otras dos.",
      "«¿Qué hubo de distinto el fin de semana que no discutisteis?». ¿Qué busca esta pregunta?|Una excepción al problema|Un escenario que no se ha dado|Un número para algo difuso|Busca cuándo el problema no aparece. Procede de la terapia centrada en soluciones.",
      "¿Cuál es la forma más adecuada de preguntar a una familia por la anorexia de una hija?|«¿Cuándo notasteis que la enfermedad ocupaba tanto?»|«¿Cuándo decidió dejar de comer con vosotros?»|«¿Para qué le sirve a la familia que no coma?»|Habla de la enfermedad sin culpar. La anorexia no es una decisión ni hay que suponerle una función.",
      "¿Qué se sabe del efecto propio de las preguntas circulares?|Que apenas se ha estudiado por separado|Que explica la mayor parte del resultado|Que supera al efecto de la alianza|La alianza se relaciona con el resultado, pero no se sabe cuánto aporta un tipo concreto de pregunta."
    ],
    inc: [
      "Sobre una buena pregunta|Debe apuntar a cómo es la persona en el fondo|Debe poder contestarla quien la recibe|Debe ser corta y referirse a algo observable|Una buena pregunta trata de algo observable, no de la esencia de nadie."
    ],
    seq: [],
    cls: [
      "Origen de la pregunta|Escuela de Milán: triádica|Centrada en soluciones: de excepción; de escala"
    ] }
] }
);

// SAIMAP Psicología · Sistémica · Unidades 09–12
window.COURSE.units.push(
{ n: 9, t: "Cambiar el sentido de lo que ocurre", cap: 4, pir: "alta", mods: [
  { t: "El mismo cuadro con otro marco",
    tip: "Reencuadrar es dar a unos mismos hechos otra interpretación que los explique igual de bien o mejor y permita responder de otra manera (Watzlawick, Weakland y Fisch, 1974). Reformular devuelve lo dicho con otras palabras y redefinir convierte el problema en otro que se puede resolver. El nuevo marco se ofrece, no se impone, y solo ha funcionado si alguien puede hacer algo nuevo. Nunca sirve para dulcificar un daño.",
    v: [
      "Reencuadrar=Cambiar el significado de una conducta sin cambiar los hechos",
      "Reformular=Devolver lo que alguien ha dicho con otras palabras",
      "Redefinir=Convertir el problema en otro que se puede resolver",
      "Marco=Interpretación de un hecho que determina lo que se siente y se hará",
      "Palo Alto (MRI)=Tradición de la que procede el reencuadre",
      "Señal de buen reencuadre=Alguien puede hacer algo nuevo, y no solo asiente",
      "Ofrecer sin imponer=«Se me ocurre otra forma de verlo, a ver si os encaja»",
      "Dulcificar un daño=Presentar celos o control como una muestra de cariño"
    ],
    g: [
      "Un reencuadre debe explicar los hechos igual de bien o ___ que el marco anterior.|mejor|más rápido|más alegremente",
      "«Entonces, te sentiste sola en esa mudanza» es un ejemplo de ___.|reformulación|redefinición|reencuadre",
      "Antes de proponer otro marco, la persona tiene que haberse sentido ___.|escuchada|elogiada|desafiada",
      "En el reencuadre cambia el ___ de lo que ocurre, y no el hecho.|significado|protagonista|resultado",
      "Un marco que no encaja con los hechos suena a excusa o a ___.|burla|elogio|orden"
    ],
    tf: [
      "Para reencuadrar conviene usar el lenguaje de la persona, por ejemplo, términos deportivos con un entrenador.|V",
      "Reencuadrar consiste en ayudar a ver el lado bueno de cualquier situación.|F|Es ofrecer otro marco que encaje con los hechos. Buscar siempre lo bueno puede ser una forma de no escuchar.",
      "«Si discutís es porque os importa la relación» solo es aceptable si se ha comprobado que nadie tiene miedo.|V",
      "Si la familia asiente ante el nuevo marco, puede darse por hecho que el reencuadre ha funcionado.|F|Asentir no basta. La señal es que alguien puede hacer algo que antes no hacía."
    ],
    q: [
      "Unos padres dicen que Nerea, de quince años, «esconde los suspensos por sistema». El terapeuta observa que cada suspenso le costaba un mes sin salir y dice: «Quizá ha aprendido que contarlo sale caro». ¿Qué ha hecho?|Un reencuadre|Una reformulación|Una connotación positiva|Cambia el significado de una conducta sin negar el hecho. No atribuye una intención protectora a todos los miembros.",
      "«No es que no os queráis, es que no coincidís ni una tarde a la semana» es un ejemplo de…|redefinir|reformular|connotar|Convierte un problema muy difícil en otro que se puede resolver: encontrar tiempo juntos.",
      "¿Qué se hace primero para que un reencuadre pueda funcionar?|Comprender a la persona|Proponerle el nuevo marco|Comprobar si hace algo nuevo|Sin sentirse escuchada, la persona creerá que se le quita importancia a lo que cuenta.",
      "Darío revisa el móvil de su novia y ella ha dejado de ver a sus amigas por miedo. ¿Qué sería decirles que esos celos muestran cuánto le importa?|Una justificación peligrosa del control|Un reencuadre adecuado de los celos|Una redefinición útil del problema|Ofrece una justificación a quien hace daño y confunde a quien lo recibe."
    ],
    inc: [
      "Sobre el reencuadre|Modifica los hechos para que la familia los interprete de otra manera|Lo describieron Watzlawick, Weakland y Fisch en 1974 desde Palo Alto|Permite responder de una manera distinta ante una misma situación|Los hechos no cambian: lo que cambia es el marco que les da sentido."
    ],
    seq: [
      "Cómo se hace un buen reencuadre|Comprender y que la persona se sienta escuchada>Buscar una versión en su propio lenguaje>Ofrecerla sin imponerla>Comprobar si alguien puede hacer algo nuevo"
    ],
    cls: [
      "Trabajar con las palabras|Reformular: devolver lo dicho con otras palabras; «te sentiste solo en la decisión»|Redefinir: buscar un problema resoluble; «no tenéis ni una hora juntos»|Reencuadrar: cambiar el significado de la conducta; «quizá está probando a decidir solo»"
    ] },
  { t: "Connotar en positivo a todo el sistema",
    tip: "La connotación positiva nació en Milán, en «Paradoja y contraparadoja» (1975). Atribuye una intención protectora del grupo al síntoma y también a la conducta de los demás miembros, de modo que nadie queda como culpable. Se diferencia del reencuadre en que abarca a todo el sistema y se centra en la intención. Hoy se conserva la búsqueda de la intención comprensible, pero no la idea, no demostrada, de que el síntoma existe para proteger a la familia.",
    v: [
      "Connotación positiva=Atribuir una intención protectora del grupo a la conducta de todos los miembros",
      "Paradoja y contraparadoja=Libro de 1975 en el que se describió la connotación positiva",
      "Selvini Palazzoli=Encabezó en Milán el equipo que describió la connotación positiva",
      "Prescripción de no cambiar=Indicación paradójica de esperar «por ahora» que se da a quien acude a cambiar",
      "Mismo plano=Lugar en que quedan todos los miembros, sin que nadie deba defenderse",
      "Elogio=Felicitación, algo que el terapeuta de Milán no hacía con el síntoma",
      "Intención comprensible=Parte valiosa que hoy se busca tras conductas que no funcionan",
      "«Enfermaste por nosotros»=Mensaje dañino que puede entender un hijo si se dice que su síntoma protege"
    ],
    g: [
      "La connotación positiva se centra en la ___ de mantener unido al grupo.|intención|obligación|capacidad",
      "Si solo se connota bien el síntoma, los demás miembros quedan como los ___.|malos|enfermos|expertos",
      "La connotación positiva solía ir seguida de la prescripción de ___ por ahora.|no cambiar|no hablar|no discutir",
      "Criticar a los padres delante de la familia hace perder su ___.|colaboración|autoridad|intimidad",
      "Ante una anorexia con riesgo físico, la indicación de «no cambiar» es ___.|inaceptable|prioritaria|opcional"
    ],
    tf: [
      "La connotación positiva abarca la conducta de todos los miembros, y no solo la de quien presenta el síntoma.|V",
      "Connotar en positivo equivale a felicitar a la persona por su síntoma.|F|No es un elogio: no se felicita por el síntoma ni se dice que sea bueno. Se señala una intención protectora.",
      "La connotación positiva la describió el grupo de Palo Alto en 1974.|F|Nació en Milán: Selvini Palazzoli y su equipo la describieron en 1975. De Palo Alto es el reencuadre.",
      "Según sus autores, prescribir que nada cambiara dejaba de alimentar la lucha con el terapeuta.|V"
    ],
    q: [
      "«Iván, al no salir, acompaña a su abuela. Ella, al insistirle, le muestra que le importa. Y su padre, al callar, evita más tensión. Todos cuidáis de esta casa.» ¿Qué técnica es?|Connotación positiva|Reencuadre de una conducta|Elogio centrado en soluciones|Atribuye una intención protectora a cada miembro. El reencuadre se limitaría a una conducta o situación.",
      "¿Por qué el equipo de Milán no connotaba bien solo el síntoma?|Porque los demás quedarían como culpables|Porque el paciente dejaría de acudir a terapia|Porque el síntoma empeoraría al nombrarlo|Al situar a todos en el mismo plano, nadie tiene que defenderse y se conserva la colaboración.",
      "¿Qué parte de la connotación positiva se conserva hoy?|Buscar la intención comprensible|Prescribir que nadie cambie nada|Afirmar que el síntoma protege|Reconocer, por ejemplo, el miedo de un padre que controla facilita hablar del control.",
      "En una entrevista, Sonia cuenta que su marido la empujó. ¿Qué lugar tiene aquí la connotación positiva?|Ninguno, porque no se aplica a la violencia|Amplio, porque abarca a todos los miembros|Parcial, si él reconoce su buena intención|Buscar la «buena intención» de una agresión delante de quien la sufrió vuelve a dañar."
    ],
    inc: [
      "Sobre la connotación positiva|Se dirige únicamente a la conducta del paciente identificado|La describió el grupo de Selvini Palazzoli en Milán en 1975|Iba a menudo acompañada de la indicación de no cambiar|Abarca a todos los miembros. Esa es la diferencia clásica con el reencuadre."
    ],
    seq: [],
    cls: [
      "Reencuadre o connotación positiva|Reencuadre: una conducta o situación; Palo Alto; cambia el significado|Connotación positiva: todos los miembros; Milán; cambia la intención atribuida a cada uno"
    ] },
  { t: "Paradojas: pedir lo que se quiere quitar",
    tip: "Watzlawick, Beavin y Jackson (1967) distinguieron paradojas lógico-matemáticas, semánticas y pragmáticas. En clínica interesan las pragmáticas, como «¡sé espontáneo!», porque afectan a la conducta. Hay antecedentes no sistémicos: la práctica negativa de Dunlap y la intención paradójica de Frankl. Las técnicas sistémicas incluyen la prescripción del síntoma, la contención del cambio, la prescripción de las reglas, la ordalía de Haley y la simulación de Madanes.",
    v: [
      "Paradoja pragmática=Orden que se incumple al obedecerla, como «sé espontáneo»",
      "Paradoja semántica=Contradicción que surge del lenguaje, como «esta frase es falsa»",
      "Práctica negativa=Repetir a propósito un hábito, como un tic, para reducirlo (Dunlap)",
      "Intención paradójica=Animar a desear, con humor, justo lo que se teme (Frankl)",
      "Contención del cambio=Recomendar a la persona que vaya más despacio",
      "Prescripción de las reglas=Pedir que se cumpla de forma explícita una norma familiar oculta",
      "Ordalía=Hacer algo más pesado que el síntoma cada vez que aparece (Haley, 1984)",
      "Simulación=Fingir el síntoma mientras los demás ayudan fingiendo (Madanes)"
    ],
    g: [
      "El barbero que afeita a todos los que no se afeitan a sí mismos, y solo a ellos, ilustra una paradoja ___.|lógico-matemática|semántica|pragmática",
      "La práctica negativa la propuso Knight ___ desde 1928.|Dunlap|Frankl|Madanes",
      "Las paradojas ___ interesan en clínica porque afectan a la conducta.|pragmáticas|semánticas|lógicas",
      "Si la persona se opone a la indicación y deja de hacer el síntoma, la paradoja actúa por ___.|desafío|obediencia|costumbre",
      "La explicación con más apoyo en el insomnio es que, al dejar de ___, baja la ansiedad que impedía dormir.|esforzarse|acostarse|medicarse"
    ],
    tf: [
      "La orden «quiero que te apetezca venir conmigo» es una paradoja pragmática.|V",
      "La intención paradójica es una técnica creada por Haley en el marco de la terapia estratégica.|F|Es de Viktor Frankl. A Haley se le asocia la ordalía.",
      "El cerebro no procesa la palabra «no», y por eso fallan las indicaciones en negativo.|F|Entiende las negaciones. Decir qué hacer resulta más útil porque informa más.",
      "Esforzarse en no pensar en algo puede traerlo a la mente, como mostraron Wegner et al. (1987).|V"
    ],
    q: [
      "A Rubén, que se despierta y come galletas de madrugada, se le propone que cada vez que lo haga friegue a fondo la cocina antes de volver a la cama. ¿Qué técnica es?|Ordalía|Simulación|Práctica negativa|Una tarea más costosa que el síntoma, ligada a su aparición. La describió Haley (1984).",
      "A una madre se le pide que finja que le duele la cabeza, y a sus hijos, que finjan cuidarla. ¿Con quién se asocia esta técnica?|Con Madanes|Con Minuchin|Con Frankl|Es la simulación del síntoma, una de las técnicas lúdicas que Madanes añadió a la terapia estratégica.",
      "¿Qué distingue la intención paradójica de la prescripción sistémica del síntoma?|Que invita a desear con humor lo temido|Que añade una tarea más pesada que el síntoma|Que atribuye una intención protectora a todos|Es de Frankl y anterior a las técnicas sistémicas. La tarea pesada es la ordalía, y la intención protectora, la connotación positiva.",
      "Una pareja que discute a todas horas, y en la que se ha descartado el miedo, recibe el encargo de discutir solo lunes y jueves durante veinte minutos. ¿Qué técnica es?|Prescripción del síntoma con otro horario|Contención del cambio hasta nueva cita|Prescripción invariable del grupo de Milán|El síntoma se realiza a propósito y con condiciones nuevas de tiempo y forma."
    ],
    inc: [
      "Sobre las paradojas|«Sé espontáneo» es un ejemplo de paradoja semántica|«Esta frase es falsa» es un ejemplo de paradoja semántica|Son contradicciones a las que se llega razonando bien|«Sé espontáneo» es pragmática: al obedecer la orden, se incumple."
    ],
    seq: [],
    cls: [
      "Técnica y autor|Frankl: intención paradójica; desear con humor lo temido|Haley: ordalía; tarea más pesada que el síntoma|Madanes: simulación; fingir el síntoma"
    ] },
  { t: "¿Sirven? ¿Son honestas?",
    tip: "El metaanálisis de Peluso y Freund (2023) da efectos altos a las paradojas, pero la mayoría de los estudios son antiguos. El problema mejor estudiado es el insomnio, con mejoras grandes frente a comparadores pasivos y moderadas frente a tratamientos activos. No se usan si cumplirlas pone en peligro a alguien o si la alianza es débil. La tendencia actual es explicar la técnica: casi nunca hace falta ocultar nada.",
    v: [
      "Peluso y Freund (2023)=Metaanálisis de las intervenciones paradójicas, con efectos altos y estudios antiguos",
      "Jansson-Fröjmark et al. (2022)=Revisión de 10 ensayos sobre la intención paradójica en el insomnio",
      "Insomnio=Problema en el que mejor se ha estudiado la intención paradójica",
      "Contraindicación de la paradoja=Que cumplir la tarea ponga en peligro a alguien",
      "Consentimiento informado=Derecho a entender el tratamiento, que choca con las paradojas ocultas",
      "Alianza débil=Situación en la que la paradoja se viviría como una burla",
      "Transparencia=Tendencia actual a explicar por qué se pide una tarea paradójica",
      "Opción directa=Alternativa con mejores pruebas, como la exposición en una fobia"
    ],
    g: [
      "Frente a los grupos de control, el efecto medio de las paradojas fue de d ___.|1,1|0,49|0,34",
      "Frente a otros métodos, el efecto de las paradojas fue de d ___.|0,49|1,1|1,59",
      "La investigación metodológicamente débil tiende a dar efectos ___.|mayores|menores|nulos",
      "En el insomnio, la intención paradójica también redujo la ansiedad por el ___ al dormir.|rendimiento|silencio|cansancio",
      "Frente a tratamientos activos para el insomnio, la mejora con intención paradójica fue ___.|moderada|grande|nula"
    ],
    tf: [
      "Para que una intervención paradójica funcione, la persona no debe saber qué se pretende.|F|Casi nunca hace falta ocultar nada. En el insomnio, la técnica se explica abiertamente.",
      "Las cifras altas de eficacia de las paradojas se apoyan en su mayoría en estudios antiguos.|V",
      "Prescribir el síntoma está contraindicado cuando hay psicosis aguda o confusión.|V",
      "Ante una fobia, la primera opción es prescribir el miedo, porque la exposición tiene menos respaldo.|F|Es al revés: la exposición es la opción directa con mejores pruebas."
    ],
    q: [
      "Gael lleva semanas sin dormir y se angustia al acostarse. ¿Qué indicación es coherente con la intención paradójica y con la ética actual?|Intentar seguir despierto, sabiendo para qué|Intentar seguir despierto, sin decirle el motivo|Esforzarse más en dormir, sabiendo para qué|Se busca soltar el esfuerzo por dormir, y la técnica se explica abiertamente.",
      "Daniela consume cocaína y su terapeuta piensa en prescribirle el consumo con horario fijo. ¿Qué objeción es decisiva?|Que cumplir la tarea la pone en peligro|Que la técnica solo sirve en el insomnio|Que el horario debe fijarlo la familia|El consumo de sustancias es una contraindicación: si cumplir la tarea pone en peligro a la persona, no se propone.",
      "Una terapeuta piensa en una tarea paradójica, pero no podría contarle a la familia por qué la pide. ¿Qué conviene hacer?|Elegir otra técnica|Pedirla y explicarla al final|Pedirla sin dar detalles|Si la respuesta a «¿podría contarle por qué se lo pido?» es no, mejor otra técnica.",
      "¿Cómo se resume mejor la evidencia sobre las paradojas?|Efectos altos con pocos estudios recientes|Efectos altos con muchos ensayos recientes|Efectos nulos frente a otros métodos|Superan a los controles y a otros métodos, pero la antigüedad de los estudios pide cautela."
    ],
    inc: [
      "Sobre los límites de las paradojas|Son de elección ante autolesiones, si la persona es muy desafiante|Se evitan si la alianza es débil, porque se vivirían como burla|Hay que valorar si es seguro que la persona cumpla lo pedido|Las autolesiones son una contraindicación clara: cumplir la tarea pondría en peligro a la persona."
    ],
    seq: [
      "Las tres preguntas antes de una paradoja|Si hace justo lo que le pido, ¿es seguro?>¿Podría contarle por qué se lo pido?>¿Hay una opción directa con mejores pruebas?"
    ],
    cls: [
      "¿Se puede plantear una paradoja?|Contraindicada: ideas de suicidio; consumo de sustancias; violencia o amenazas|Puede plantearse: miedo a no dormir; rubor en reuniones; discusiones sin miedo ni violencia"
    ] }
] },
{ n: 10, t: "Tareas, historias y escenas", cap: 4, pir: "media", mods: [
  { t: "Llevarse algo para casa",
    tip: "Las tareas permiten vivir algo distinto, obtener información y mantener presente la terapia entre citas. Pueden ser directas o paradójicas. Una buena tarea es concreta, está en positivo, es posible, se acuerda y tiene un responsable. Si no se cumple, se pregunta con curiosidad en lugar de llamarlo resistencia. No se proponen tareas conjuntas si alguien teme la reacción de la otra persona.",
    v: [
      "Prescripción directa=Tarea que se propone para que se cumpla",
      "Tarea de observación=Fijarse y anotar sin cambiar nada todavía",
      "Funciones de la tarea=Vivir algo distinto, obtener información y mantener presente la terapia",
      "Aumentar los buenos gestos=Tareas para recuperar el aprecio, como un buzón de agradecimientos",
      "Moneda de cambio=Riesgo de los gestos de aprecio cuando se hacen para exigir otro",
      "Tarea incumplida=Fuente de información que se explora con curiosidad",
      "Prochaska y DiClemente=Autores de los estadios de cambio",
      "Precontemplación=Primer estadio de cambio, cuando la persona aún no ve el problema"
    ],
    g: [
      "Las tareas pueden ser directas o ___.|paradójicas|circulares|proyectivas",
      "Antes de la tarea va la ___, porque sin ella se vive como deberes.|alianza|hipótesis|escultura",
      "A quien todavía no ve el problema le encaja mejor una tarea de ___.|observación|acción|exposición",
      "Las tareas de buenos gestos proceden de la terapia centrada en soluciones y de la terapia ___ de pareja.|conductual|narrativa|estructural",
      "En los estadios de cambio, entre la contemplación y la acción está la ___.|preparación|precontemplación|observación"
    ],
    tf: [
      "Si una familia no hace la tarea, lo correcto es interpretarlo como resistencia al cambio.|F|Se pregunta con curiosidad si se entendió, si era demasiado o si alguien no estaba de acuerdo.",
      "En una misma familia, cada miembro puede estar en un estadio de cambio distinto.|V",
      "Los gestos de aprecio son útiles para tapar un conflicto serio mientras se resuelve.|F|No se usan para tapar conflictos serios ni deben convertirse en moneda de cambio.",
      "Si el terapeuta no revisa la tarea en la cita siguiente, enseña que no importaba.|V"
    ],
    q: [
      "¿Qué formulación cumple mejor las condiciones de una buena tarea?|«El sábado, después de comer, paseáis media hora. Avisa Hugo»|«Esta semana procurad pasar bastante más tiempo juntos que antes»|«Todos los días, sin fallar, cenáis juntos y habláis una hora»|Es concreta, posible y tiene un responsable. Las otras son vagas o difíciles de cumplir.",
      "Olalla dice a su pareja: «Yo te dejé la nota de cariño, así que hoy friegas tú». ¿Qué riesgo de los buenos gestos aparece?|Usarlos como moneda de cambio|Convertirlos en tarea paradójica|Reducirlos a una observación|Los gestos de aprecio buscan recuperar el cariño. Pierden su sentido si se dan para exigir algo a cambio.",
      "Un terapeuta duda si proponer una cena especial a una pareja en la que Berta reconoce que teme los enfados de él. ¿Qué debe hacer?|No proponer tareas conjuntas|Proponerla en un lugar público|Proponerla con un horario corto|Si una persona teme la reacción de la otra, las tareas conjuntas están contraindicadas.",
      "Pedir a unos padres que anoten durante una semana cuándo surgen las peleas, sin intervenir de otro modo, es una tarea…|directa de observación|paradójica de contención|directa de hacer algo distinto|Se espera que se cumpla y no pide cambiar nada todavía, solo fijarse y anotar."
    ],
    inc: [
      "Sobre las tareas para casa|Conviene formularlas en negativo, diciendo lo que se debe evitar|Funcionan mejor si se acuerdan con la familia en vez de mandarlas|Permiten saber qué ocurre cuando la familia intenta algo distinto|Se formulan en positivo: decir qué hacer orienta más que decir solo qué no hacer."
    ],
    seq: [
      "Estadios de cambio|Precontemplación>Contemplación>Preparación>Acción>Mantenimiento"
    ],
    cls: [
      "Tipo de tarea|Directa: anotar cuándo surge la pelea; dejar de hacer algo que mantiene el problema; hacer algo distinto y pequeño|Paradójica: prescribir el síntoma; recomendar ir más despacio; ordalía"
    ] },
  { t: "Decirlo con una historia",
    tip: "Las metáforas pueden explorarse a partir de la imagen que trae la familia, que es la vía más segura, u ofrecerse desde el terapeuta, uso en el que influyó sobre todo Milton Erickson. Deben venir del mundo de la familia, parecerse al problema en su estructura, dejar una salida y ser cortas. La evidencia sobre su eficacia aislada es escasa, y no sirven para esquivar lo que hay que decir claro.",
    v: [
      "Metáfora terapéutica=Imagen o relato que permite ver el problema de otra manera",
      "Metáfora de la familia=Imagen que ya es suya y cuya exploración es la vía más segura",
      "Milton Erickson=Psiquiatra e hipnoterapeuta, el más influyente en el uso indirecto de relatos",
      "Encaje de la estructura=Parecido entre la forma del relato y la del problema",
      "Dejar una salida=Condición que incumple el relato de un barco que solo puede hundirse",
      "Explicar en exceso=Error que apaga la metáfora, como ocurre con un chiste",
      "Palabras directas=Forma de comunicar un diagnóstico, un riesgo o un límite legal",
      "Distancia=Ventaja de la metáfora que facilita hablar de algo difícil"
    ],
    g: [
      "Explorar la imagen que trae la ___ es la vía más segura para trabajar con metáforas.|familia|literatura|escuela",
      "El uso indirecto de historias en terapia debe mucho a Milton ___.|Erickson|Moreno|Minuchin",
      "Una buena metáfora se parece al problema en su ___.|estructura|duración|vocabulario",
      "Un riesgo o un diagnóstico se comunican con palabras ___.|directas|simbólicas|ambiguas",
      "La evidencia directa sobre la metáfora como técnica aislada es ___.|escasa|sólida|contraria"
    ],
    tf: [
      "Conviene explicar punto por punto el significado de la metáfora para que todos saquen la misma conclusión.|F|Traducida palabra por palabra se apaga. Una de sus ventajas es que cada uno saca su conclusión.",
      "Las metáforas no van bien con personas que tienen dificultades para el lenguaje figurado.|V",
      "Si una familia dice que vive «como en un hotel», se puede preguntar quién es la recepcionista.|V",
      "La mejor metáfora es siempre la que aporta el terapeuta, porque está elegida con criterio clínico.|F|La vía más segura es explorar la de la familia, porque la imagen ya es suya."
    ],
    q: [
      "Unos agricultores hablan de su hijo como de «un árbol que no agarra». ¿Qué intervención sigue la vía más segura?|«¿Qué necesita ese árbol para agarrar?»|«Os contaré el cuento de un barco perdido»|«Eso significa que teméis que fracase»|Explora la imagen que ya es de la familia, sin sustituirla ni traducirla.",
      "Un psicólogo debe informar a unos padres de un riesgo grave para su hija. ¿Cómo conviene decirlo?|Con palabras claras y directas|Con un relato de final abierto|Con una imagen tomada de su oficio|Las metáforas no sirven para esquivar lo que hay que decir claro, como un riesgo o un diagnóstico.",
      "¿Qué defecto tiene contar a una pareja la historia de un puente que solo puede caerse?|No deja ninguna salida|No viene de su mundo|No se recuerda con facilidad|Una metáfora útil debe abrir una posibilidad de cambio.",
      "¿Qué ventaja se atribuye al uso de metáforas?|Hablar de algo difícil a cierta distancia|Sustituir a la comunicación de un diagnóstico|Garantizar que todos entiendan lo mismo|También se recuerdan bien y dejan que cada uno saque su propia conclusión."
    ],
    inc: [
      "Sobre cómo elegir una metáfora|Cuanto más larga y detallada sea, más ayudará|Conviene que proceda del mundo de la familia|No basta con que sea bonita, tiene que encajar|Se recomienda que sea corta y que no se explique demasiado después."
    ],
    seq: [],
    cls: [
      "¿Conviene una metáfora?|Conviene: hablar de algo difícil con distancia; explorar una imagen de la familia|No conviene: comunicar un riesgo; momento de confusión; dificultad con el lenguaje figurado"
    ] },
  { t: "Ponerle cuerpo: esculturas, papeles y dibujos",
    tip: "La escultura familiar la desarrollaron Kantor y los Duhl, y la popularizaron Satir y Papp: es una imagen detenida de las relaciones en el espacio. El psicodrama, creado por Moreno al margen de la terapia familiar, es una acción con diálogo. El dibujo sirve para conversar, no para deducir conflictos. Cualquier contacto físico exige el consentimiento explícito de cada persona, y siempre hay que dejar tiempo para hablar después.",
    v: [
      "Escultura familiar=Colocar a los miembros en el espacio para representar sus relaciones",
      "Kantor y los Duhl=Desarrollaron la técnica de la escultura con familias",
      "Satir y Papp=Hicieron popular la escultura, aunque no la crearon",
      "Psicodrama=Representación de una escena con acción y diálogo, creada por Moreno",
      "Inversión de papeles=Hablar y actuar desde el lugar de la otra persona",
      "Escultura deseada=Variante que muestra cómo les gustaría estar",
      "Escultura con ausentes=Variante que incluye a un fallecido o a quien vive lejos",
      "Dibujo de la familia=Recurso para conversar con un niño, con pobre validez como prueba proyectiva"
    ],
    g: [
      "La escultura es una ___, mientras que el psicodrama es una acción.|imagen|narración|prueba",
      "El psicodrama lo creó Jacob Levy ___.|Moreno|Kantor|Minuchin",
      "En la escultura se trabaja en ___, y después cada uno cuenta cómo se sentía.|silencio|diálogo|pareja",
      "El paso más útil suele ser el de la escultura real a la ___.|deseada|temida|proyectiva",
      "Las pruebas proyectivas basadas en el dibujo tienen una validez ___.|pobre|alta|moderada"
    ],
    tf: [
      "La escultura familiar es una técnica creada por Minuchin para trazar límites.|F|La desarrollaron Kantor y los Duhl. A Minuchin se le asocian la escenificación y el desequilibrio.",
      "Satir ayudó a popularizar la escultura familiar, pero no la creó.|V",
      "Que un niño dibuje a su padre sin manos indica un conflicto con él.|F|Ese rasgo no permite deducir conflictos ni diagnósticos. Informa lo que el niño cuenta mientras dibuja.",
      "Se puede permitir que alguien participe en estas técnicas solo mirando.|V"
    ],
    q: [
      "Noa coloca a su hermano junto a la puerta, a su madre señalándolo y a sí misma de espaldas. Nadie habla. ¿Qué técnica es?|Escultura familiar|Escenificación|Psicodrama|Es una imagen detenida en el espacio. En el psicodrama y en la escenificación habría acción y diálogo.",
      "Se pide a un padre que hable como si fuera su hija, y a ella, como si fuera él. ¿De qué tradición procede la técnica?|Del psicodrama de Moreno|De la escultura de Kantor|Del equipo reflexivo de Andersen|Es la inversión de papeles, la técnica del psicodrama más aprovechada en terapia familiar.",
      "En el dibujo de Izan, de seis años, falta su hermana. ¿Qué debe hacer la psicóloga?|Pedirle que cuente quién es quién|Anotar que hay celos entre hermanos|Repetir el dibujo hasta que la incluya|El valor está en la conversación. Pudo faltar, por ejemplo, porque se acabó la hoja.",
      "¿Qué exige hoy proponer un gesto de contacto físico en sesión?|Consentimiento explícito de cada persona|Acuerdo previo de los dos progenitores|Indicación firme y segura del terapeuta|Además, tiene que haber posibilidad real de decir que no y una alternativa preparada."
    ],
    inc: [
      "Sobre las técnicas de acción|Con antecedentes de abuso, el abrazo dirigido ayuda a reparar|Conviene explicar antes qué se va a hacer y para qué|Se debe reservar tiempo para hablar de lo vivido|Con antecedentes de abuso o violencia, el contacto físico no se propone."
    ],
    seq: [],
    cls: [
      "Escultura o psicodrama|Escultura: imagen detenida; trabajo en silencio; Kantor y los Duhl|Psicodrama: acción con diálogo; inversión de papeles; Moreno"
    ] },
  { t: "Que ocurra aquí: la escenificación",
    tip: "En la escenificación, Minuchin hacía que la interacción problemática ocurriera en la sesión para verla y cambiarla. Tiene tres pasos: observar lo espontáneo, provocar la secuencia y proponer una alternativa. El terapeuta sale del centro y devuelve la conversación a los miembros. Quedarse en el segundo paso solo repite lo que ya pasa en casa. Se evita si hay violencia, miedo, desbordamiento o falta de tiempo para cerrar.",
    v: [
      "Escenificación=Hacer que la interacción problemática ocurra en la sesión (Minuchin)",
      "Enactment=Término inglés con el que se conoce la escenificación",
      "Marcar límites=Cambiar a alguien de silla o pedir que se deje contestar a otro",
      "Intensidad=Alargar el momento más de lo que la familia acostumbra",
      "Desequilibrio=Apoyar de forma temporal a quien tiene menos voz para mover la estructura",
      "Salir del centro=Devolver la conversación a los miembros con un «díselo a ella»",
      "Quedarse en el paso dos=Error de provocar la discusión sin ofrecer una alternativa",
      "Comida en sesión=Descendiente de la técnica en el tratamiento familiar de la anorexia adolescente"
    ],
    g: [
      "El primer paso de la escenificación es ___ lo que surge de forma espontánea.|observar|provocar|interpretar",
      "Si la familia le habla al terapeuta, este ___ la conversación a sus miembros.|devuelve|prohíbe|resume",
      "Después de un ___, el terapeuta debe volver al centro para no romper la alianza.|desequilibrio|genograma|elogio",
      "La mayoría de los ensayos evalúa ___, y no técnicas aisladas.|programas completos|sesiones sueltas|metáforas breves",
      "En la terapia de pareja centrada en las ___, los miembros se hablan entre sí con ayuda.|emociones|soluciones|excepciones"
    ],
    tf: [
      "En la escenificación, el terapeuta ocupa el centro y los miembros se dirigen a él por turnos.|F|Sale del centro: si le hablan a él, devuelve la conversación con un «díselo a ella».",
      "Si no hay una alternativa preparada, es mejor no empezar una escenificación.|V",
      "El desequilibrio consiste en apoyar de forma permanente al miembro con menos voz.|F|Es temporal. Si se alarga, rompe la alianza con los demás.",
      "Que la escenificación haya pasado a tratamientos con ensayos no demuestra que sea eficaz por sí sola.|V"
    ],
    q: [
      "Teo contesta siempre por su mujer. La terapeuta les pide que decidan allí mismo quién recogerá a la niña y, cuando él se adelanta, le dice: «Prueba a preguntarle y espera». ¿Qué paso es este último?|Proponer una alternativa|Provocar la secuencia|Observar lo espontáneo|Es el tercer paso. Pedirles que decidan allí mismo fue el segundo, provocar.",
      "Faltan ocho minutos para el final y surge un tema muy conflictivo. ¿Qué se recomienda sobre la escenificación?|Evitarla, porque no hay tiempo para cerrar|Empezarla y terminarla en la cita siguiente|Hacer solo el paso de provocar la escena|La falta de tiempo para cerrar es una de las situaciones en que se evita.",
      "El terapeuta prolonga una conversación tensa más allá del punto en que la familia suele cambiar de tema. ¿Qué herramienta usa?|Intensidad|Desequilibrio|Contención del cambio|Se alarga el momento para que no se cierre en falso, como siempre.",
      "¿Qué distingue la escenificación de contar lo que pasa en casa?|Que la secuencia se ve y se cambia en el momento|Que el terapeuta explica el origen de la secuencia|Que la familia representa una imagen en silencio|El terapeuta la ve con sus propios ojos y ayuda a cambiarla. La imagen en silencio es la escultura."
    ],
    inc: [
      "Sobre la escenificación|Se recomienda sobre todo cuando un miembro teme a otro|Es una técnica que se asocia con Salvador Minuchin|Va más allá de observar y provocar la secuencia|La violencia y el miedo son motivos para evitarla."
    ],
    seq: [
      "Los tres pasos de la escenificación|Observar lo que surge de forma espontánea>Provocar la secuencia a propósito>Proponer una alternativa"
    ],
    cls: [
      "Herramientas de la escenificación|Marcar límites: cambiar a alguien de silla; «deja que conteste él»|Intensidad: alargar el momento; evitar que se cierre en falso|Desequilibrio: apoyar un rato a quien tiene menos voz; volver después al centro"
    ] }
] },
{ n: 11, t: "De Palo Alto a Milán: los modelos fundadores", cap: 5, pir: "alta", mods: [
  { t: "Soluciones que atascan y luchas de poder: MRI y Haley",
    tip: "Para el Centro de Terapia Breve del MRI (Fisch, Weakland y Watzlawick), el problema es la solución intentada: hacer más de lo mismo mantiene lo que se quería resolver. Haley, en cambio, pone el foco en el poder y la jerarquía, y el terapeuta estratégico da directivas. De Haley es el triángulo perverso, una coalición entre generaciones que además se niega. Una alianza une por un interés común, y una coalición, contra alguien.",
    v: [
      "Solución intentada=Esfuerzo repetido por resolver un problema que acaba manteniéndolo",
      "Más de lo mismo=Repetir con más energía un intento que ya no funcionaba",
      "Meta mínima=Primera señal, por pequeña que sea, de que la situación va mejor",
      "Terapia estratégica=Modelo de Haley: el terapeuta diseña un plan para cada caso y da directivas",
      "Triángulo perverso=Coalición negada entre dos personas de distinta generación contra una tercera",
      "Alianza=Unión de dos personas por un interés común",
      "Coalición=Unión de dos personas contra una tercera",
      "Cloé Madanes=Añadió técnicas lúdicas a la terapia estratégica, como la simulación"
    ],
    g: [
      "El tratamiento del MRI duraba como máximo unas ___ sesiones.|diez|treinta|tres",
      "Para Haley, el síntoma es una maniobra dentro de una lucha por definir la ___.|jerarquía|autoestima|diferenciación",
      "En el triángulo perverso, la coalición se ___ cuando alguien la señala.|niega|refuerza|celebra",
      "En la terapia estratégica, el terapeuta da ___.|directivas|interpretaciones|diplomas",
      "En el MRI, el problema se define en términos ___.|concretos|históricos|simbólicos"
    ],
    tf: [
      "Para el MRI, comprender el origen del problema es el requisito para poder resolverlo.|F|No buscaba el origen ni la comprensión profunda, sino interrumpir la solución intentada.",
      "El triángulo perverso exige que los dos aliados pertenezcan a generaciones distintas.|V",
      "La dificultad inicial puede haber desaparecido y seguir vivo el esfuerzo por resolverla.|V",
      "Alianza y coalición son sinónimos, porque ambas unen a dos personas contra otra.|F|La alianza une por un interés común. Solo la coalición une a dos contra un tercero."
    ],
    q: [
      "Cada vez que Leire se encierra, su madre le pregunta qué le pasa. Leire se cierra más y la madre pregunta el doble. ¿Qué intentaría el MRI?|Interrumpir las preguntas repetidas|Aclarar quién manda en la casa|Reforzar el subsistema parental|El problema se mantiene por la solución intentada. La jerarquía es el foco de Haley, y los subsistemas, de Minuchin.",
      "La abuela y el nieto ridiculizan las normas del padre y, cuando él protesta, dicen que exagera. ¿Cómo lo llamaría Haley?|Triángulo perverso|Alianza entre generaciones|Desviación del conflicto|Es una coalición entre generaciones contra un tercero que, además, se niega.",
      "Marcos y su suegra comparten la afición por la jardinería, sin que eso afecte a nadie más. ¿Qué relación describe?|Una alianza|Una coalición|Una triangulación|Los une un interés común, y no el ir contra alguien.",
      "¿Qué diferencia mejor a Haley del MRI?|Su interés por el poder y la jerarquía|Su interés por el inconsciente familiar|Su rechazo de las intervenciones directivas|Compartieron raíces, pero el MRI busca la solución intentada, y Haley, la lucha por quién manda."
    ],
    inc: [
      "Sobre la terapia breve del MRI|Exploraba a fondo la infancia de cada miembro|Preguntaba qué se había intentado hasta entonces|La formaron Fisch, Weakland y Watzlawick|No buscaba el origen del problema, sino interrumpir el patrón que lo mantiene."
    ],
    seq: [
      "Los cuatro pasos del tratamiento del MRI|Definir el problema en términos concretos>Averiguar qué se ha intentado>Fijar una meta mínima>Interrumpir la solución intentada"
    ],
    cls: [
      "MRI o Haley|MRI: solución intentada; más de lo mismo; Fisch y Weakland|Haley: poder y jerarquía; triángulo perverso; directivas"
    ] },
  { t: "Poner orden en la estructura: Minuchin",
    tip: "Para Minuchin, la familia se organiza en una estructura de reglas, a menudo invisibles, con límites claros, difusos o rígidos entre subsistemas. Los difusos, en el extremo, dan la familia aglutinada, y los rígidos, la desligada. El conflicto de dos puede pasar a tres por triangulación, coalición estable o desviación. Su modelo de familia psicosomática tuvo una validez limitada, y hoy no se considera que la familia cause la anorexia.",
    v: [
      "Estructura familiar=Reglas, a menudo invisibles, que regulan quién se relaciona con quién y cómo",
      "Límites claros=Los funcionales: cada uno sabe qué le corresponde y hay contacto",
      "Familia aglutinada=Extremo de los límites difusos: mucho apoyo y poca autonomía",
      "Familia desligada=Extremo de los límites rígidos: autonomía y poco apoyo",
      "Triangulación=Cada progenitor pide al hijo que se ponga de su parte",
      "Desviación del conflicto=Los padres evitan su desacuerdo atacando o sobreprotegiendo al hijo",
      "Hijo parental=El que asume funciones de adulto en la familia",
      "Joining=Unirse a la familia antes de intentar cambiar su estructura"
    ],
    g: [
      "La familia desligada se caracteriza por límites ___.|rígidos|difusos|claros",
      "En una familia ___, hace falta una crisis para que los demás reaccionen.|desligada|aglutinada|triangulada",
      "Adoptar el ritmo de la familia y respetar sus reglas al principio es ___ a su estilo.|acomodarse|oponerse|adelantarse",
      "Los tipos de límites se entienden como un ___, y no como enfermedades.|continuo|diagnóstico|síndrome",
      "El modelo de la familia ___ lo propusieron Minuchin, Rosman y Baker en 1978.|psicosomática|desligada|multigeneracional"
    ],
    tf: [
      "La familia aglutinada tiene límites internos rígidos, porque no deja salir a nadie.|F|Tiene límites internos difusos. La confusión viene de pensar en la frontera con el exterior.",
      "Que un hijo asuma tareas de adulto puede ser una ayuda razonable en una familia numerosa.|V",
      "Los rasgos de la familia psicosomática quedaron confirmados cuando otros equipos los pusieron a prueba.|F|Hallaron una validez limitada y diferencias entre lo observado y lo que cuentan las familias (Kog et al., 1987).",
      "Apoyar a los padres para que su hija coma anticipó un tratamiento con buenas pruebas.|V"
    ],
    q: [
      "En casa de los Arana, si uno suspende, todos se angustian, se leen los mensajes unos a otros y nadie decide solo. ¿Cómo se describe esta familia?|Aglutinada, con límites difusos|Aglutinada, con límites rígidos|Desligada, con límites difusos|Difuso va con aglutinada, y rígido, con desligada. Hay mucho apoyo y poca autonomía.",
      "El padre pide a Vera que le dé la razón frente a la madre, y la madre le pide lo mismo frente al padre. Haga lo que haga, traiciona a uno. ¿Qué es?|Triangulación|Coalición estable|Desviación del conflicto|En la coalición estable, el hijo ya estaría unido a uno de los padres contra el otro.",
      "Unos padres no hablan nunca de sus desacuerdos, pero coinciden en que Samuel es «tan delicado que no puede quedarse solo». ¿Qué forma describe?|Desviación del conflicto|Triangulación del hijo|Coalición estable|Evitan su desacuerdo ocupándose del hijo, en este caso para sobreprotegerlo.",
      "Según el modelo estructural, ¿qué se hace antes de intentar cambiar la estructura?|Unirse a la familia y acomodarse|Desequilibrar a la familia desde el inicio|Prescribir a los padres una tarea secreta|El joining y la acomodación van primero. La tarea secreta es la prescripción invariable de Milán."
    ],
    inc: [
      "Sobre el modelo de Minuchin|Está demostrado que la familia aglutinada causa la anorexia|Los límites claros combinan reparto de papeles y contacto|La escenificación y el desequilibrio son técnicas suyas|Hoy no se considera que la familia cause la anorexia, y los rasgos propuestos tuvieron validez limitada."
    ],
    seq: [],
    cls: [
      "Tipos de límites|Difusos: familia aglutinada; poca autonomía; lo que le pasa a uno les pasa a todos|Claros: cada uno sabe qué le corresponde; contacto entre todos; funcionales|Rígidos: familia desligada; poco apoyo; cada uno por su lado"
    ] },
  { t: "El grupo de Milán, en tres actos",
    tip: "Selvini Palazzoli, Boscolo, Cecchin y Prata pasaron de la paradoja (1975) a la entrevista con hipótesis, circularidad y neutralidad (1980), y después se separaron. Selvini Palazzoli y Prata desarrollaron la prescripción invariable. Boscolo y Cecchin, las preguntas circulares y la curiosidad, desde una postura de segundo orden. La sesión tenía cinco partes y el equipo formaba parte del método. Su explicación de la psicosis como juego familiar es hoy historia.",
    v: [
      "Selvini Palazzoli y Prata=Tras la separación, buscaron descubrir el juego en los trastornos graves",
      "Boscolo y Cecchin=Tras la separación, formaron terapeutas y cultivaron la curiosidad",
      "Prescripción invariable=Misma tarea secreta para todos los padres: salir juntos y anotar reacciones",
      "Juego familiar=Interacción cuyas reglas nadie admite, según el primer Milán",
      "Días pares e impares=Ritual en el que los progenitores se turnan para decidir",
      "Intersesión=Parte de la sesión en la que el equipo delibera aparte",
      "Espejo unidireccional=Recurso ya usado en Estados Unidos que separaba al equipo de la sala",
      "Directrices de 1980=Hipótesis, circularidad y neutralidad"
    ],
    g: [
      "Las sesiones de Milán se separaban alrededor de un ___.|mes|día|año",
      "Tras la separación, la aportación de Boscolo y Cecchin fueron las preguntas circulares y la ___.|curiosidad|ordalía|escultura",
      "En la ___, el equipo comenta la reacción de la familia.|postsesión|intersesión|presesión",
      "La prescripción invariable buscaba reforzar la ___ de los padres.|alianza|distancia|neutralidad",
      "En 1980, la fuerza pasa de la intervención final a la ___.|conversación|paradoja|jerarquía"
    ],
    tf: [
      "La prescripción invariable la desarrollaron Boscolo y Cecchin.|F|Fue de Selvini Palazzoli y Prata. Boscolo y Cecchin siguieron el camino de la entrevista y la curiosidad.",
      "El equipo de Milán no inventó el espejo unidireccional, pero hizo del equipo una parte del método.|V",
      "La eficacia de la prescripción invariable está avalada por varios ensayos.|F|Atrajo mucha atención, pero no cuenta con ensayos que la avalen.",
      "En el ritual de los días pares e impares, el domingo se actuaba de forma espontánea.|V"
    ],
    q: [
      "Un terapeuta indica a unos padres que salgan juntos varias noches sin decir a nadie adónde van y que anoten cómo reaccionan los demás. ¿Con quién se asocia?|Con Selvini Palazzoli y Prata|Con Boscolo y Cecchin|Con Haley y Madanes|Es la prescripción invariable, la misma tarea secreta para todas las familias.",
      "Los terapeutas salen de la sala para deliberar con sus colegas antes de dar un mensaje a la familia. ¿En qué parte de la sesión de Milán están?|Intersesión|Presesión|Postsesión|Va entre la entrevista con la familia y la intervención final.",
      "¿Qué postura se asocia con Boscolo y Cecchin tras la separación?|De segundo orden, con curiosidad|Experta, centrada en el juego|Directiva, centrada en la jerarquía|La postura experta corresponde a Selvini Palazzoli y Prata, y la directiva, a Haley.",
      "¿Qué queda hoy sobre todo del grupo de Milán?|Su forma de preguntar|Su explicación de la psicosis|Su tarea secreta para padres|La explicación de la psicosis como juego familiar es historia, y la prescripción invariable no tiene ensayos que la avalen."
    ],
    inc: [
      "Sobre el grupo de Milán|Hoy se acepta que la psicosis resulta de un juego familiar|El primer Milán usaba la connotación positiva y rituales|Dos terapeutas estaban en la sala y dos tras el espejo|Esa explicación ha seguido el mismo camino que el doble vínculo: es historia."
    ],
    seq: [
      "Las cinco partes de la sesión de Milán|Presesión: el equipo prepara hipótesis>Sesión: entrevista con la familia>Intersesión: el equipo delibera aparte>Intervención: mensaje o tarea>Postsesión: el equipo comenta la reacción"
    ],
    cls: [
      "Milán tras la separación|Selvini Palazzoli y Prata: prescripción invariable; postura experta; juego familiar en trastornos graves|Boscolo y Cecchin: curiosidad; segundo orden; formar terapeutas"
    ] },
  { t: "Generaciones y emociones: Bowen y Satir",
    tip: "El concepto central de Bowen es la diferenciación del yo: distinguir entre pensar y sentir, y ser uno mismo sin perder el contacto. Alejarse para no discutir no es diferenciarse, sino un corte emocional. Satir, de la rama experiencial, describió cinco posturas ante la tensión, y la meta es la congruente. Boszormenyi-Nagy aportó las lealtades invisibles y la parentificación. La mayoría de los terapeutas familiares trabaja hoy de forma integradora.",
    v: [
      "Diferenciación del yo=Ser uno mismo sin perder el contacto con los demás (Bowen)",
      "Corte emocional=Distancia que evita el conflicto sin resolverlo (Bowen)",
      "Triángulo de Bowen=Unidad básica: si sube la tensión entre dos, se busca a un tercero",
      "Congruente=Postura de Satir que expresa lo que se siente y piensa y cuenta con el otro",
      "Superrazonable=Postura que se refugia en datos, sin emoción",
      "Aplacadora=Postura que cede para evitar el enfado",
      "Lealtades invisibles=Concepto de Boszormenyi-Nagy ligado al libro de cuentas de lo dado y recibido",
      "Parentificación=Un hijo cuida de sus padres sin que nadie lo reconozca"
    ],
    g: [
      "La teoría de Bowen se compone de ___ conceptos.|ocho|cinco|tres",
      "Virginia Satir representa la rama ___ de la terapia familiar.|experiencial|estratégica|estructural",
      "Cambiar de tema o bromear ante la tensión es propio de la postura ___.|irrelevante|aplacadora|acusadora",
      "El autor de la corriente experiencial que trabajaba en coterapia es Carl ___.|Whitaker|Bowen|Boscolo",
      "En general, una mayor diferenciación se asocia con ___ salud psicológica.|mejor|peor|igual"
    ],
    tf: [
      "Quien se marcha lejos y deja de hablar con su familia para no discutir ha logrado diferenciarse.|F|Es un corte emocional: sigue organizando su vida en función de la familia, solo que al revés.",
      "La diferenciación del yo es el concepto de Bowen con más investigación.|V",
      "En el modelo de Bowen, el terapeuta toma partido por uno para deshacer el triángulo.|F|Entra en contacto con ambos sin tomar partido y los ayuda a hablar entre sí.",
      "Está descartada la teoría de Bowen de que la esquizofrenia se gesta en tres generaciones.|V"
    ],
    q: [
      "Elsa opina distinto que su padre sobre su trabajo, se lo dice con calma y sigue comiendo con él los domingos. ¿Qué muestra, según Bowen?|Diferenciación del yo|Corte emocional|Lealtad invisible|Sigue siendo ella misma sin perder el contacto. El corte habría supuesto distanciarse.",
      "Ante una discusión, Joel dice: «Los estudios indican que las parejas discuten por dinero, es normal». ¿Qué postura de Satir es?|Superrazonable|Irrelevante|Congruente|Se refugia en datos y deja fuera la emoción.",
      "Con nueve años, Abril cuida a diario de su padre enfermo y nadie reconoce ese esfuerzo. ¿Qué concepto lo describe y de quién es?|Parentificación, de Boszormenyi-Nagy|Triángulo perverso, de Haley|Corte emocional, de Bowen|La clave es que cuida de su progenitor sin reconocimiento.",
      "Se dice a veces que la escuela estructural y la estratégica son una sola. ¿Qué las distingue?|La estructura frente al poder y la jerarquía|La autoestima frente a la solución intentada|El juego familiar frente a la diferenciación|Haley y Minuchin trabajaron juntos en Filadelfia y se influyeron, pero el foco de cada uno es distinto."
    ],
    inc: [
      "Sobre las posturas de Satir|La postura acusadora es la meta, porque expresa el enfado|Cuatro de las cinco posturas se entienden como defensas|La postura congruente tiene en cuenta también al otro|La meta es la congruente. La acusadora culpa para no sentirse débil."
    ],
    seq: [],
    cls: [
      "Escuela y concepto|Transgeneracional: diferenciación del yo; lealtades invisibles; corte emocional|Experiencial: congruencia; autoestima; Satir y Whitaker|Estructural: límites y subsistemas; escenificación; Minuchin"
    ] }
] },
{ n: 12, t: "Breves, colaborativas y en red", cap: 5, pir: "alta", mods: [
  { t: "Nardone: el problema se conoce por su solución",
    tip: "La terapia breve estratégica de Nardone, formado con Watzlawick, hereda del MRI la solución intentada y la desarrolla en protocolos para problemas concretos. Sus conceptos principales son el sistema perceptivo-reactivo y el diálogo estratégico. Estudia en detalle cómo se mantiene el problema, así que no es una terapia centrada en soluciones. Los datos son escasos, y ensayos como STRATOB necesitan réplicas independientes.",
    v: [
      "Sistema perceptivo-reactivo=Modo repetido de percibir una situación y reaccionar ante ella",
      "Diálogo estratégico=Preguntas con alternativas y paráfrasis que ayudan a descubrir lo que perjudica",
      "Giorgio Nardone=Autor formado con Watzlawick que trabaja con protocolos para problemas concretos",
      "Arezzo=Ciudad italiana del centro fundado por Nardone y Watzlawick",
      "Lema de Nardone=Un problema se conoce por su solución",
      "STRATOB=Ensayo que comparó la terapia estratégica con la cognitivo-conductual en atracones",
      "Réplica independiente=Lo que hace falta para confirmar un ensayo hecho por personas ligadas al modelo",
      "Protocolos=Tratamientos desarrollados para problemas como el pánico, las obsesiones o los atracones"
    ],
    g: [
      "La terapia de Nardone hereda del ___ la idea de la solución intentada.|MRI|psicodrama|diálogo abierto",
      "En el ensayo STRATOB, al alta ___ entre los dos tratamientos.|no hubo diferencias|hubo una gran diferencia|no hubo medidas",
      "Para la terapia breve ___, la pregunta inicial es cómo se mantiene el problema.|estratégica|narrativa|reflexiva",
      "En el miedo, evitar, pedir ayuda y ___ forman un sistema perceptivo-reactivo típico.|controlar|elogiar|externalizar",
      "Nardone es directivo con el ___ y humilde en la forma.|proceso|paciente|contenido"
    ],
    tf: [
      "En STRATOB, a los seis meses seguían con dos o más atracones semanales menos personas del grupo de terapia estratégica.|V",
      "El ensayo STRATOB demuestra que la terapia estratégica es superior a la cognitivo-conductual.|F|Es un solo ensayo, de personas vinculadas al modelo. Hacen falta réplicas independientes.",
      "La terapia de Nardone se centra en las excepciones y dedica poco tiempo al problema.|F|Eso describe la centrada en soluciones. Nardone estudia en detalle cómo se mantiene el problema.",
      "Conviene desconfiar de los porcentajes de curación publicados sin grupo de comparación.|V"
    ],
    q: [
      "A Jimena, que evita los ascensores, le preguntan: «¿Subir por la escalera te hace sentir más capaz o cada vez menos?». ¿Qué técnica es?|Diálogo estratégico|Pregunta milagro|Pregunta de escala|Es una pregunta con alternativas que ayuda a descubrir que lo que hace para protegerse la perjudica.",
      "¿Qué tienen en común el MRI y Nardone, frente a la terapia centrada en soluciones?|Necesitan estudiar el problema|Amplían las excepciones|Parten del futuro deseado|Uno pregunta qué se ha intentado, y otro, cómo se mantiene. La centrada en soluciones estudia poco el problema.",
      "¿Qué porcentaje del grupo de terapia estratégica seguía con dos o más atracones semanales a los seis meses en STRATOB?|20 %|63,3 %|44 %|En el grupo de terapia cognitivo-conductual fue el 63,3 % (Castelnuovo et al., 2011).",
      "¿Qué significa que un problema «se conoce por su solución»?|Que lo que lo resuelve muestra cómo se mantenía|Que toda solución intentada acaba por funcionar|Que basta con imaginar el futuro sin el problema|Si una intervención resuelve el problema, informa de su mantenimiento."
    ],
    inc: [
      "Sobre la terapia de Nardone|La pregunta milagro es su técnica más característica|Distingue la forma de percibir y reaccionar de cada uno|Buena parte de sus datos procede de su propio equipo|La pregunta milagro es de De Shazer y Berg. Atribuirla a Nardone es la trampa más habitual."
    ],
    seq: [],
    cls: [
      "Tres terapias breves|MRI: ¿qué habéis intentado?; Palo Alto|Estratégica de Nardone: ¿cómo se mantiene?; Arezzo|Centrada en soluciones: ¿qué queréis que ocurra?; Milwaukee"
    ] },
  { t: "De Shazer y Berg: buscar lo que ya funciona",
    tip: "La terapia centrada en soluciones, desarrollada en Milwaukee por De Shazer y Berg, dedica poco tiempo al problema y amplía las excepciones y el futuro deseado. Usa la pregunta milagro, las escalas, los elogios y la tarea de la primera sesión. Visitante, demandante y comprador describen la relación con el terapeuta, no a la persona. El efecto global es grande (g de 1,17), pero baja a 0,58 frente al tratamiento habitual.",
    v: [
      "Pregunta milagro=Describir el día siguiente a la desaparición del problema",
      "Excepción=Momento en que el problema no ocurre o es menor",
      "Escalas=Situarse de 0 a 10 y concretar cómo sería un punto más",
      "Tarea de la primera sesión=Fijarse en lo que ocurre y se quiere que siga ocurriendo",
      "Visitante=Relación de quien acude porque lo mandan",
      "Demandante=Relación de quien ve el problema en otros",
      "Comprador=Relación de quien quiere hacer algo para cambiar",
      "De Shazer y Berg=Autores de la terapia breve centrada en soluciones, en Milwaukee"
    ],
    g: [
      "La terapia centrada en soluciones se desarrolló en ___.|Milwaukee|Palo Alto|Arezzo",
      "La pregunta milagro no busca fantasías, sino ___ de conducta.|detalles|símbolos|causas",
      "En muestras clínicas, el efecto de la terapia centrada en soluciones fue de g ___.|0,78|1,50|1,59",
      "Una de sus reglas dice que, si algo funciona, hay que hacer ___.|más|menos|otra cosa",
      "En contextos médicos, su efecto en lo psicosocial es ___.|pequeño|grande|nulo"
    ],
    tf: [
      "Visitante, demandante y comprador son tres tipos de personalidad de quienes consultan.|F|Son tipos de relación con el terapeuta, y pueden cambiar durante la terapia.",
      "El efecto de la terapia centrada en soluciones es mayor frente a no hacer nada que frente al tratamiento habitual.|V",
      "El valor de 3,02 hallado en parejas es la cifra más representativa de su eficacia.|F|Es tan alto que resulta poco creíble. La cifra más honesta para una consulta es 0,58.",
      "Para esta terapia no hace falta entender a fondo un problema para empezar a construir una solución.|V"
    ],
    q: [
      "Unai va a consulta porque su instituto lo obliga y dice que a él no le pasa nada. ¿Qué tipo de relación describiría De Shazer?|Visitante|Demandante|Comprador|Viene porque lo mandan. El demandante ve el problema en otros, y el comprador quiere hacer algo.",
      "«Has dicho que estás en un 3. ¿Qué hace que no sea un 1? ¿En qué se notaría un 4?» ¿Qué técnica es?|Pregunta de escala|Pregunta milagro|Diálogo estratégico|Las escalas de 0 a 10 ayudan a concretar lo que ya funciona y el siguiente paso pequeño.",
      "A los diez minutos de contar la muerte de su madre, a Celia le preguntan por los días en que no está triste. ¿Qué límite del modelo ilustra?|Vivirlo como prisa por ser positivo|Dedicar demasiado tiempo al problema|Buscar el origen en la infancia|Si alguien necesita contar una pérdida, preguntar tan pronto por las excepciones es no escuchar.",
      "¿Qué cifra es la más honesta para valorar esta terapia en una consulta?|0,58, frente al tratamiento habitual|1,17, como efecto global|1,50, en personas sin problema clínico|Compara con lo que la persona recibiría de otro modo (Vermeulen-Oskam et al., 2024)."
    ],
    inc: [
      "Sobre la terapia centrada en soluciones|Fue creada por Nardone a partir de protocolos|Los elogios deben ser sinceros y concretos|Si algo no está roto, no hay que arreglarlo|La desarrollaron De Shazer y Berg. Es distinta de la terapia breve estratégica de Nardone."
    ],
    seq: [],
    cls: [
      "Tipo de relación con el terapeuta|Visitante: viene porque lo mandan; «me ha obligado el juez»|Demandante: ve el problema en otros; «el que tiene que cambiar es él»|Comprador: quiere hacer algo; «¿por dónde empiezo?»"
    ] },
  { t: "La terapia narrativa: separar a la persona del problema",
    tip: "White y Epston (1990) parten de que una historia dominante deja fuera lo que no encaja en ella. La externalización habla del problema como algo separado de la persona, y los acontecimientos extraordinarios permiten construir un relato alternativo, la reautoría. Externalizar no quita responsabilidad ni sirve para disculpar la violencia. Las pruebas son más débiles que en otros modelos: pocos ensayos, pequeños y con comparaciones limitadas.",
    v: [
      "Externalización=Hablar del problema como algo separado de la persona",
      "Historia dominante=Relato que se impone, como «soy un desastre», y deja fuera lo que no encaja",
      "Acontecimiento extraordinario=Hecho que contradice la historia dominante",
      "Reautoría=Construcción de un relato alternativo a partir de lo que contradice el dominante",
      "Testigos externos=Personas que escuchan el nuevo relato y cuentan qué les ha resonado",
      "Documentos terapéuticos=Cartas, certificados y diplomas que dan permanencia al nuevo relato",
      "White y Epston=Autores de «Narrative Means to Therapeutic Ends» (1990)",
      "Michel Foucault=Influencia que explica el interés narrativo por el poder"
    ],
    g: [
      "«La persona no es el problema, el ___ es el problema».|problema|síntoma|sistema",
      "Michael White trabajó en ___, y David Epston, en Nueva Zelanda.|Australia|Noruega|Finlandia",
      "Los acontecimientos extraordinarios contradicen la historia ___.|dominante|alternativa|externa",
      "Las cartas y los diplomas aprovechan que la palabra ___ permanece.|escrita|hablada|figurada",
      "La pregunta «¿qué te convence de hacer la Vergüenza?» es un ejemplo de ___.|externalización|reautoría|escala"
    ],
    tf: [
      "Externalizar significa que la persona deja de ser responsable de lo que hace.|F|No quita responsabilidad: se pregunta qué relación quiere tener con el problema y qué va a hacer.",
      "Los acontecimientos extraordinarios se parecen a las excepciones, pero interesa qué significan sobre la persona.|V",
      "Los ensayos disponibles demuestran que la terapia narrativa no funciona.|F|No puede decirse ni que no funcione ni que esté demostrada: hay pocos ensayos, pequeños y limitados.",
      "La externalización no se usa para disculpar la violencia.|V"
    ],
    q: [
      "Una terapeuta pregunta a Izaskun, de nueve años: «¿Cuándo se cuela la Rabieta en el patio y cuándo le has ganado tú?». ¿Qué técnica usa?|Externalización|Escultura familiar|Simulación del síntoma|El problema se nombra como algo separado de la niña.",
      "Fermín, que ha gritado a su hijo, dice: «Fue la Ira, no yo». ¿Qué respuesta encaja con la terapia narrativa?|«¿Qué vas a hacer tú ante la Ira?»|«Entonces no tienes nada que cambiar»|«La Ira protege a tu familia»|Externalizar no quita responsabilidad: la persona decide su relación con el problema.",
      "Después de contar «siempre me rindo», Amaya recuerda que terminó un curso muy duro. ¿Cómo lo llamaría Michael White?|Acontecimiento extraordinario|Historia dominante|Testigo externo|Contradice la historia dominante y sirve de base para construir un relato alternativo.",
      "¿Qué función tienen los testigos externos?|Contar qué les ha resonado del relato|Evaluar si el relato es verdadero|Prescribir tareas desde detrás del espejo|Escuchan el nuevo relato y cuentan qué eco ha tenido en ellos."
    ],
    inc: [
      "Sobre la terapia narrativa|Sus pruebas son más sólidas que las de otros modelos|Se interesa por el origen de las ideas con que nos juzgamos|Ayuda a escribir un relato distinto del dominante|Tiene pocos ensayos, pequeños y con comparaciones limitadas. Necesita mejor investigación."
    ],
    seq: [],
    cls: [
      "Narrativa o centrada en soluciones|Narrativa: externalización; acontecimientos extraordinarios; White y Epston|Centrada en soluciones: pregunta milagro; excepciones; De Shazer y Berg"
    ] },
  { t: "Conversar en red: del equipo reflexivo al diálogo abierto",
    tip: "En el equipo reflexivo de Andersen (1987), los profesionales conversan delante de la familia. Anderson y Goolishian propusieron la posición de «no saber». El diálogo abierto de Seikkula atiende las crisis en 24 horas, con la red social y el mismo equipo. En el ensayo ODDESSI, el resultado principal, el tiempo hasta la recaída, no fue distinto, aunque hubo menos ingresos como resultado secundario.",
    v: [
      "Equipo reflexivo=Profesionales que conversan delante de la familia (Andersen, 1987)",
      "Posición de «no saber»=No dar por sabida la vida del otro, aunque se conozcan los procesos",
      "Anderson y Goolishian=Propusieron en 1988 la posición de «no saber»",
      "Diálogo abierto=Atención rápida a la crisis, en red y con la persona delante (Seikkula)",
      "Tolerar la incertidumbre=Principio de Seikkula que evita decidir con prisa",
      "ODDESSI=Ensayo inglés que asignó por sorteo equipos completos y siguió a 494 personas",
      "Resultado principal=El que un ensayo elige de antemano para responder a su pregunta",
      "Estudio observacional=Diseño finlandés que comparó una región con el resto del país, sin sorteo"
    ],
    g: [
      "El diálogo abierto nació en Laponia occidental, en ___.|Finlandia|Noruega|Suecia",
      "Uno de sus principios es responder a la crisis en ___ horas.|24|48|72",
      "En ODDESSI, solo un ___ tenía un trastorno psicótico como diagnóstico principal.|16 %|44 %|21 %",
      "El resultado principal de ODDESSI era el tiempo hasta la ___.|recaída|remisión|respuesta",
      "En el equipo reflexivo, los profesionales hablan en tono de ___.|duda|autoridad|broma"
    ],
    tf: [
      "En ODDESSI, el diálogo abierto alargó de forma significativa el tiempo hasta la recaída.|F|No hubo diferencias significativas (HR de 0,95, con intervalo de 0,67 a 1,32).",
      "La posición de «no saber» supone que el terapeuta carece de conocimientos sobre los procesos.|F|No es ignorancia: sabe de procesos, pero no da por sabida la vida del otro.",
      "Los resultados finlandeses procedían de un estudio observacional firmado por el equipo creador.|V",
      "Cuantos más resultados secundarios se miran, más fácil es que alguno salga favorable por azar.|V"
    ],
    q: [
      "Tras media hora de entrevista, la familia Roldán escucha cómo dos profesionales comentan entre sí: «Me pregunto si el silencio de Lucio es cansancio». Luego la familia opina. ¿Qué formato es?|Equipo reflexivo|Intersesión de Milán|Diálogo estratégico|En Milán, el equipo deliberaba aparte. Andersen puso esa conversación a la vista de la familia.",
      "Un titular afirma: «El diálogo abierto evita recaídas, según ODDESSI». ¿Qué habría que corregir?|Que ese resultado principal fue nulo|Que las recaídas no se midieron|Que los ingresos aumentaron|El tiempo hasta la recaída no fue distinto. Los ingresos bajaron, pero eran un resultado secundario.",
      "¿Por qué ODDESSI informa poco sobre el uso del diálogo abierto en las psicosis?|Pocos participantes tenían ese diagnóstico|No se asignó a los equipos por sorteo|Solo se siguió a los participantes un mes|Solo el 16 % tenía un trastorno psicótico como diagnóstico principal.",
      "¿Qué limita las conclusiones del seguimiento finlandés de unos 19 años?|No había grupos asignados al azar|No había ningún grupo de comparación|No se midió el uso del hospital|Era observacional: comparaba una región con el resto del país."
    ],
    inc: [
      "Sobre el diálogo abierto|Cambia de equipo en cada fase de la crisis|Reúne a la red social desde el primer día|Habla de todo con la persona delante|Uno de sus principios es mantener al mismo equipo durante todo el proceso."
    ],
    seq: [],
    cls: [
      "Resultados del ensayo ODDESSI|Principal: tiempo hasta la recaída; sin diferencia significativa|Secundarios: menos ingresos; mejor recuperación percibida; más satisfacción"
    ] }
] }
);

// SAIMAP Psicología · Sistémica · Unidades 13–16
window.COURSE.units.push(
{ n: 13, t: "¿Funciona? Lo que muestran los ensayos", cap: 5, pir: "alta", mods: [
  { t: "Con personas adultas",
    tip: "Un tamaño del efecto solo se entiende si se sabe con qué se compara y cuándo se mide. En adultos, la terapia sistémica supera a no tratar y rinde de forma similar a otras terapias acreditadas (Pinquart et al., 2016). En la depresión es una opción válida, no la mejor de todas. La pregunta útil es qué programa, para qué problema y comparado con qué.",
    v: [
      "Tamaño del efecto=Magnitud de la diferencia entre dos grupos, como g o d",
      "Lista de espera=Comparador poco exigente, al que resulta fácil ganar",
      "Tratamiento habitual=Atención que se recibiría sin el estudio, un comparador exigente",
      "Pinquart et al. (2016)=Metaanálisis de ensayos de terapia sistémica en adultos con trastornos mentales",
      "Vossler et al. (2025)=Metaanálisis de 30 ensayos de terapia sistémica en la depresión",
      "Alan Carr=Autor de revisiones narrativas, muy documentado y partidario del modelo sistémico",
      "Factores comunes=Alianza, expectativas y un plan razonable, compartidos por muchas terapias",
      "Revisiones Cochrane=Fuente más crítica que conviene leer junto a las revisiones de partidarios"
    ],
    g: [
      "De forma orientativa, un efecto de 0,5 se considera ___.|medio|pequeño|grande",
      "En Pinquart et al. (2016), añadir terapia sistémica a la medicación dio una g de ___ al terminar.|0,71|0,51|1,09",
      "En el seguimiento, la eficacia en adultos solo se mantenía en los trastornos alimentarios, del ánimo y ___.|la esquizofrenia|la ansiedad|las adicciones",
      "En los ensayos con adultos, la terapia sistémica tuvo ___ abandono.|menos|más|idéntico",
      "Alemania incluyó la terapia sistémica para adultos entre sus prestaciones sanitarias en ___.|2020|2016|2010"
    ],
    tf: [
      "Frente a otras terapias acreditadas, la terapia sistémica en adultos obtiene resultados similares.|V",
      "La g de 1,09 en la depresión indica que la terapia sistémica supera con claridad a otros tratamientos.|F|Ese efecto es frente a no tratar. Frente a otros tratamientos no hubo diferencias significativas.",
      "La explicación por factores comunes y la falta de estudios lo bastante grandes son compatibles.|V",
      "Las guías clínicas tienden a recomendar la terapia sistémica como modelo general, más que programas concretos.|F|Es al revés: se tiende a recomendar un programa para un problema concreto, no el modelo en general."
    ],
    q: [
      "Un centro anuncia que su terapia logra una g de 0,8 frente a lista de espera. ¿Qué conviene preguntar antes de preferirla a otra terapia?|Cómo rinde frente a otro tratamiento|Cuántos años de historia tiene el modelo|Si el efecto de 0,8 se considera grande|Ganar a una lista de espera es fácil. Para elegir entre terapias hace falta compararlas con otro tratamiento.",
      "¿Qué obtuvo el metaanálisis de Pinquart et al. (2016) frente a no tratar?|Un efecto medio que se mantenía|Un efecto grande que desaparecía|Un efecto pequeño que aumentaba|La g fue de 0,51 al terminar y de 0,55 en el seguimiento, un efecto medio.",
      "Lucía tiene depresión y pregunta si la terapia sistémica es «la mejor». ¿Qué respuesta se ajusta a los datos?|Es válida y similar a otras terapias|Es superior a las terapias individuales|Es útil solo si se añade a la medicación|Supera con claridad a no tratar, pero no difiere de forma significativa de otros tratamientos.",
      "¿Por qué conviene leer a Carr junto a revisiones como las de Cochrane?|Porque es partidario del modelo|Porque no aporta documentación|Porque solo revisa a menores|Carr está muy documentado, pero es partidario del modelo, así que conviene contrastarlo con revisiones más críticas."
    ],
    inc: [
      "Sobre la lectura de los tamaños del efecto|Superar a otra buena terapia es más fácil que a una lista de espera|Un efecto observado al terminar puede desvanecerse en un año|Un valor de 0,2 se considera orientativamente pequeño|Es al revés: ganar a una lista de espera es fácil y ganar a otra buena terapia es lo más difícil."
    ],
    seq: [
      "Comparadores, del más fácil al más difícil de superar|Lista de espera>Tratamiento habitual>Otra buena terapia"
    ],
    cls: [] },
  { t: "Con niños y adolescentes",
    tip: "En menores, el efecto es medio frente a no tratar y pequeño frente a otro tratamiento (Riedinger et al., 2017). Para problemas de conducta, delincuencia y consumo hay cuatro programas muy estudiados: funcional, multisistémica, multidimensional y breve estratégica. En conjunto superan al tratamiento habitual por un margen pequeño, que puede merecer la pena, pero no es una solución asegurada.",
    v: [
      "Riedinger et al. (2017)=Metaanálisis de 56 ensayos de terapia sistémica con niños y adolescentes",
      "Terapia familiar funcional=Programa de Alexander que busca motivar, cambiar conductas y generalizar",
      "Terapia multisistémica=Programa de Henggeler con un equipo intensivo en casa, escuela y barrio",
      "Terapia familiar multidimensional=Programa de Liddle con el adolescente, los padres y el entorno",
      "Terapia familiar breve estratégica=Programa de Szapocznik para enganchar a la familia y cambiar interacciones",
      "Recuento de ensayos favorables=Método que orienta sobre la eficacia, pero no dice cuánto se mejora",
      "von Sydow et al. (2013)=Revisión con 42 de 47 ensayos favorables en problemas de conducta y consumo",
      "Baldwin et al. (2012)=Metaanálisis conjunto de los cuatro programas para problemas de conducta"
    ],
    g: [
      "En menores, el efecto frente a otro tratamiento fue ___, con una g de 0,32.|pequeño|medio|grande",
      "La terapia familiar funcional es obra de ___.|Alexander|Henggeler|Liddle",
      "La terapia familiar breve estratégica de ___ no debe confundirse con la de Nardone.|Szapocznik|Henggeler|Retzlaff",
      "En el metaanálisis de Riedinger et al. (2017) había más datos de ___.|adolescentes|niños pequeños|adultos jóvenes",
      "La ventaja de la terapia funcional sobre el tratamiento habitual (d de 0,20) ___ significativa.|no fue|sí fue|fue muy"
    ],
    tf: [
      "En menores, el efecto frente a otro tratamiento se mantenía en el seguimiento.|V",
      "Que 42 de 47 ensayos favorezcan a la terapia sistémica demuestra que la mejora es grande.|F|Contar resultados positivos orienta, pero no informa del tamaño de la mejora.",
      "La terapia breve estratégica de Szapocznik redujo el consumo global más que la alternativa.|F|Enganchó y retuvo mejor a las familias, pero sin diferencia global en el consumo (Robbins et al., 2011).",
      "Una mejora modesta puede merecer la pena en problemas graves y costosos.|V"
    ],
    q: [
      "Un equipo atiende a Adrián, de 15 años, con intervenciones intensivas en su casa, su instituto y su barrio. ¿A qué programa se parece?|A la terapia multisistémica|A la terapia familiar funcional|A la terapia breve estratégica|El trabajo intensivo en casa, escuela y barrio es el rasgo distintivo del programa de Henggeler.",
      "¿Qué se halló a tres años con la terapia multidimensional en jóvenes con consumo de cannabis?|Redujo las detenciones igual que la TCC|Redujo las detenciones más que la TCC|No redujo las detenciones, a diferencia de la TCC|Ambas las redujeron lo mismo a los tres años (van der Pol et al., 2018).",
      "¿Cómo se resume el efecto conjunto de los cuatro programas frente al tratamiento habitual?|Ventaja pequeña|Ventaja mediana|Ausencia de ventaja|La d fue de 0,21, un margen pequeño, y de 0,26 frente a otras alternativas (Baldwin et al., 2012).",
      "¿Qué limita la g de 0,59 de Riedinger et al. (2017) frente a no tratar?|Que procede de solo 7 estudios|Que procede de estudios con adultos|Que desaparece en todos los seguimientos|El metaanálisis reunió 56 ensayos, pero solo 7 comparaban con no tratar."
    ],
    inc: [
      "Sobre los programas para problemas de conducta|La terapia breve estratégica de Szapocznik es la de Nardone|La terapia multidimensional incluye a los padres y el entorno|La terapia funcional supera a no tratar con una d de 0,48|Solo se parecen en el nombre: la de Szapocznik es un programa familiar distinto del modelo de Nardone."
    ],
    seq: [],
    cls: [
      "Programa y rasgo|Funcional: Alexander; motivar, cambiar conductas y generalizar|Multisistémica: Henggeler; equipo intensivo en casa, escuela y barrio|Breve estratégica: Szapocznik; enganchar a la familia"
    ] },
  { t: "Dos historias de éxito: esquizofrenia y anorexia",
    tip: "En la esquizofrenia, la intervención familiar reduce las recaídas y se ofrece junto a la medicación. Una o dos sesiones de psicoeducación no bastan. En la anorexia adolescente, el tratamiento basado en la familia es la opción de referencia: los padres se hacen cargo de la alimentación, después se devuelve el control y se retoma la vida propia de la edad. Que ayude trabajar con la familia no significa que esta causara el trastorno.",
    v: [
      "NNT=Pacientes que hay que tratar para que uno más se beneficie",
      "Psicoeducación familiar=Información estructurada y apoyo para convivir con el trastorno",
      "Tratamiento basado en la familia=Los padres dirigen la recuperación nutricional al principio",
      "Lock y le Grange=Desarrollaron en manual el tratamiento nacido en el hospital Maudsley",
      "Postura agnóstica=No buscar culpables ni pronunciarse sobre la causa del trastorno",
      "Terapia multifamiliar=Tratamiento de varias familias a la vez",
      "Pharoah et al. (2010)=Revisión Cochrane de la intervención familiar en la esquizofrenia",
      "Rodolico et al. (2022)=Análisis de 90 ensayos que comparó once formatos de intervención familiar"
    ],
    g: [
      "Según Pharoah et al. (2010), la intervención familiar reduce el riesgo de recaída casi a la ___.|mitad|tercera parte|décima parte",
      "NICE recomienda al menos ___ sesiones de intervención familiar en la esquizofrenia.|diez|dos|veinte",
      "En la ___ fase del tratamiento basado en la familia se devuelve el control a la adolescente.|segunda|primera|tercera",
      "En el ensayo de Lock et al. (2010), la ventaja en remisión apareció ___.|en el seguimiento|al terminar|antes de empezar",
      "En la revisión Cochrane sobre esquizofrenia, el NNT fue de ___.|7|10|32"
    ],
    tf: [
      "Los autores de la revisión Cochrane sobre esquizofrenia avisan de que el efecto podría estar inflado.|V",
      "La intervención familiar en la esquizofrenia se ofrece como alternativa a la medicación.|F|Se ofrece junto a la medicación, no en su lugar.",
      "La psicoeducación de una o dos sesiones redujo las recaídas a doce meses tanto como los demás formatos.|F|Fue una de las excepciones, junto a los formatos centrados en la crisis. Hace falta tiempo.",
      "Cochrane considera que los estudios sobre anorexia no bastan para asegurar que la terapia familiar supere a otras.|V"
    ],
    q: [
      "Marta, de 15 años, tiene anorexia y llega a la primera cita con signos de riesgo físico. ¿Qué va primero?|La atención sanitaria urgente|La comida familiar en la sesión|La devolución del control a Marta|Con riesgo físico, lo primero es la atención urgente. El tratamiento familiar se hace siempre con seguimiento médico.",
      "Un familiar razona: «Si la terapia familiar evita recaídas, es que nosotros causamos la esquizofrenia». ¿Qué error comete?|Deducir la causa a partir del tratamiento|Confundir la recaída con la remisión|Atribuir a la terapia lo que hace el fármaco|Que un tratamiento funcione no revela la causa, igual que la fisioterapia no explica la fractura.",
      "¿Qué hallaron Eisler et al. (2016) sobre la terapia multifamiliar en la anorexia?|Ventaja al final, pero no a los 18 meses|Ventaja a los 18 meses, pero no al final|Ventaja tanto al final como a los 18 meses|Mejoró los resultados al final del tratamiento, pero la ventaja ya no era significativa a los 18 meses.",
      "¿Cómo conviene interpretar el buen resultado de la psicoeducación familiar sola en Rodolico et al. (2022)?|Con cautela, no como una clasificación|Como prueba de que supera a los demás|Como prueba de que basta con una sesión|Otra síntesis la situó por detrás de otras intervenciones familiares (Bighelli et al., 2021)."
    ],
    inc: [
      "Sobre el tratamiento basado en la familia en la anorexia|Es adecuado tal cual aunque haya maltrato en casa|Se hace siempre con seguimiento médico|Nació en el hospital Maudsley de Londres|No es adecuado, tal cual, si hay maltrato en casa. Y si hay riesgo físico, primero va la atención urgente."
    ],
    seq: [
      "Fases del tratamiento de la anorexia basado en la familia|Los padres se hacen cargo de la alimentación>Se devuelve el control poco a poco>Se retoma la vida propia de la edad"
    ],
    cls: [
      "Trastorno y datos|Esquizofrenia: NNT de 7; junto a la medicación; reducir recaídas|Anorexia adolescente: hospital Maudsley; manual de Lock y le Grange; los padres dirigen la alimentación"
    ] },
  { t: "Cuando no gana",
    tip: "La terapia multisistémica redujo los ingresos fuera del hogar en Estados Unidos, pero no en otros países, probablemente porque la atención habitual con la que se compara ya era buena. En adolescentes con autolesiones, la terapia familiar del ensayo SHIFT no superó a la atención habitual. Un resultado nulo indica que, en ese problema, contexto y medida, no se aportó más que lo que ya se hacía.",
    v: [
      "Resultado nulo=Ausencia de diferencia demostrada entre los tratamientos comparados",
      "Littell et al. (2021)=Revisión Campbell de 23 ensayos de la terapia multisistémica",
      "Ensayo START=Estudio inglés de la terapia multisistémica con 684 familias",
      "Ensayo SHIFT=Terapia familiar frente a atención habitual en 832 jóvenes tras una autolesión",
      "Terapia basada en el apego=Programa familiar de Diamond que redujo la ideación suicida",
      "Fidelidad al método=Grado de ajuste al programa original, que influye en los resultados",
      "024=Teléfono en España ante el riesgo de suicidio, además del 112",
      "Efecto del equipo creador=Los autores de un programa suelen obtener resultados mayores"
    ],
    g: [
      "Fuera de Estados Unidos, la terapia multisistémica ___ los ingresos fuera del hogar.|no redujo|redujo a la mitad|redujo algo",
      "En la revisión de Littell et al. (2021), una OR inferior a 1 indica un riesgo de ingreso ___ que en el grupo de comparación.|menor|mayor|más variable",
      "En el ensayo ___, la terapia familiar no redujo las nuevas visitas al hospital por autolesión.|SHIFT|START|Campbell",
      "En START, a los cinco años las condenas fueron del 55 % con el programa y del ___ sin él.|53 %|35 %|73 %",
      "La explicación más probable de que un programa pierda ventaja al cambiar de país es la ___.|comparación|genética|medicación"
    ],
    tf: [
      "Si la atención habitual de un país ya es buena, a un programa nuevo le cuesta más superarla.|V",
      "El ensayo SHIFT demostró que la familia no importa en las autolesiones.|F|Comparaba dos formas de atención que incluían cuidados. Solo indica que una no superó a la otra.",
      "En la terapia basada en el apego de Diamond, los dos grupos recibieron un número parecido de sesiones.|F|El grupo experimental recibió casi diez de media, frente a unas tres del otro grupo.",
      "La terapia familiar de SHIFT tampoco resultó rentable a cinco años.|V"
    ],
    q: [
      "Un servicio aplica un programa familiar y obtiene lo mismo que con su atención habitual. ¿Qué conclusión es correcta?|No aportó más en ese contexto|El programa no sirve para nada|El ensayo debe de estar mal hecho|Un resultado nulo se limita a ese problema, ese contexto y esa medida. No descalifica el modelo entero.",
      "¿Por qué no se sabe si fue la técnica lo que ayudó en el ensayo de Diamond et al. (2010)?|Porque hubo muchas más sesiones|Porque no hubo grupo de comparación|Porque no se midió la ideación suicida|El grupo experimental tuvo casi diez sesiones de media, frente a unas tres. Pudo influir la dedicación.",
      "¿Qué puede decirse hoy de la terapia familiar en los problemas de conducta?|Efecto pequeño y dependiente del contexto|Efecto grande y estable entre países|Efecto nulo en todas las comparaciones|El efecto es pequeño y depende del país y de la comparación.",
      "¿Qué resultado tuvo la terapia multisistémica en Estados Unidos según Littell et al. (2021)?|Redujo los ingresos fuera del hogar|Aumentó los ingresos fuera del hogar|No cambió los ingresos fuera del hogar|La OR fue de 0,52 en Estados Unidos y de 1,14 en otros países, donde no hubo reducción."
    ],
    inc: [
      "Sobre los resultados decepcionantes|SHIFT halló que la terapia familiar redujo las nuevas visitas al hospital|El equipo que hace el estudio puede influir en el tamaño del efecto|La terapia multisistémica nació en Estados Unidos|SHIFT no encontró reducción ni a los 18 meses ni en el seguimiento largo (Cottrell et al., 2020)."
    ],
    seq: [],
    cls: [
      "Conclusión ante un resultado nulo|Correcta: no aportó más que lo habitual; se limita a ese problema y contexto|Incorrecta: la familia no importa; el modelo no sirve para nada; el ensayo estará mal"
    ] }
] },
{ n: 14, t: "Qué sostiene y qué desgasta una relación", cap: 6, pir: "media", mods: [
  { t: "La satisfacción, año tras año",
    tip: "La satisfacción media no cae sin parar: desciende de los 20 a los 40 años, sube hasta los 65 y después se estabiliza (Bühler et al., 2021). Cómo se vive la relación informa más que cómo es cada persona, pero el cambio a lo largo del tiempo es casi imposible de predecir (Joel et al., 2020). El modelo de vulnerabilidad, estrés y adaptación recuerda que hay que preguntar qué pasa alrededor de la pareja.",
    v: [
      "Satisfacción de pareja=Valoración subjetiva global de la propia relación",
      "Modelo VEA=Vulnerabilidad, estrés y adaptación (Karney y Bradbury, 1995)",
      "Vulnerabilidades=Historia, rasgos y salud que cada uno aporta a la relación",
      "Estrés=Acontecimientos y presiones que afectan a la pareja",
      "Procesos de adaptación=Cómo se tratan los miembros de la pareja y resuelven sus problemas",
      "Bühler et al. (2021)=Metaanálisis que describe la satisfacción media según la edad y la duración",
      "Joel et al. (2020)=43 estudios y aprendizaje automático para hallar indicadores de la relación",
      "Robles et al. (2014)=126 trabajos que asocian calidad de pareja y salud física"
    ],
    g: [
      "Según la edad, el mínimo de la satisfacción media se sitúa hacia los ___ años.|40|30|65",
      "Según la duración, la satisfacción baja los primeros diez años, repunta hasta los ___ y vuelve a descender.|veinte|quince|cuarenta",
      "En el modelo VEA, quedarse sin trabajo corresponde al elemento ___.|estrés|vulnerabilidad|adaptación",
      "La asociación entre calidad de pareja y salud física es ___ y consistente.|pequeña|mediana|grande",
      "El indicador más fuerte en Joel et al. (2020) fue percibir que el otro está ___.|comprometido|enamorado|relajado"
    ],
    tf: [
      "La separación de las parejas muy infelices puede embellecer el final de la curva de satisfacción.|V",
      "Según Bühler et al. (2021), la satisfacción media desciende sin interrupción desde los 20 años.|F|Desciende hasta los 40, sube hasta los 65 y después se estabiliza.",
      "Los rasgos de cada persona pesan más que la forma de vivir la relación.|F|Es al revés: pesó más cómo se vive la relación que cómo es cada uno (Joel et al., 2020).",
      "Para muchas parejas, la satisfacción se mantiene estable durante largos periodos.|V"
    ],
    q: [
      "Carla y Bruno discuten más desde que él cuida de su padre enfermo. Según el modelo VEA, ¿qué conviene explorar primero?|Las presiones que rodean a la pareja|Los defectos de carácter de cada uno|La compatibilidad medida con un test|Antes de concluir que no se comunican, el modelo invita a preguntar qué está pasando alrededor.",
      "¿Qué hallaron Joel et al. (2020) sobre el cambio de la satisfacción a lo largo del tiempo?|Que casi no podía predecirse|Que dependía sobre todo de los rasgos|Que lo predecía bien la compatibilidad|Las variables explicaban parte de las diferencias entre personas, pero el cambio resultó casi imposible de predecir.",
      "Una noticia afirma que «vivir en pareja es más sano que vivir sin ella», citando a Robles et al. (2014). ¿Qué se le puede objetar?|Que lo estudiado es la calidad de la relación|Que el estudio no encontró ninguna asociación|Que la asociación hallada era muy grande|El trabajo asocia calidad de pareja y salud. Una mala relación pesa, y vivir en pareja no es más sano por sí mismo.",
      "Haber crecido entre discusiones y evitarlas es, en el modelo VEA, un ejemplo de…|vulnerabilidad|estrés externo|adaptación|La historia personal, los rasgos y la salud forman parte de las vulnerabilidades."
    ],
    inc: [
      "Sobre los estudios de satisfacción de pareja|Las variables explicaban casi todas las diferencias al final|El aprecio figura entre los indicadores más fuertes|La curva por edad describe un promedio de parejas|Explicaban como mucho el 45 % de las diferencias al inicio y el 18 % al final (Joel et al., 2020)."
    ],
    seq: [
      "Satisfacción media según la edad|Desciende desde los 20 años>Alcanza el mínimo hacia los 40>Sube hasta los 65>Se estabiliza"
    ],
    cls: [
      "Elementos del modelo VEA|Vulnerabilidades: historia personal; rasgos; salud|Estrés: despido; mudanza; presiones|Procesos de adaptación: cómo se tratan; cómo resuelven los problemas"
    ] },
  { t: "Discutir sin destrozarse",
    tip: "Lo que se asocia con el malestar no es discutir, sino cómo se discute: escalada, reciprocidad negativa, demanda-retirada y falta de reparación. Los cuatro jinetes de Gottman son crítica, desprecio, actitud defensiva y evasión, y el desprecio es el peor. El «cinco a uno» describe lo que hacían parejas estables durante una discusión y no es una receta. Reparar es lo que más se puede entrenar.",
    v: [
      "Escalada=Patrón en el que cada turno sube un punto",
      "Reciprocidad negativa=Devolver el golpe",
      "Cinco a uno=Interacciones positivas por cada negativa que mostraban las parejas estables al discutir",
      "Reparación=Gesto que frena o corrige una escalada durante el conflicto",
      "Crítica=Atacar a la persona en lugar de señalar el hecho",
      "Desprecio=Burla o sarcasmo que coloca al otro por debajo",
      "Actitud defensiva=Responder con una excusa o con otro ataque",
      "Evasión=Dejar de responder o levantar un muro, a veces por desbordamiento"
    ],
    g: [
      "De los cuatro jinetes, el peor es ___, porque coloca al otro por debajo.|el desprecio|la crítica|la evasión",
      "El «cinco a uno» se observó durante ___ de parejas estables.|una discusión|una cena|una semana",
      "En la demanda-retirada, el papel de cada uno depende mucho del ___.|tema|sexo|temperamento",
      "«Eres un egoísta» es un ejemplo de ___.|crítica|evasión|reparación",
      "Si quien calla está desbordado, conviene una pausa con ___.|hora de vuelta|final abierto|silencio de días"
    ],
    tf: [
      "La ausencia total de conflicto indica siempre armonía en la pareja.|F|También puede indicar que alguien ha dejado de decir lo que piensa.",
      "En la demanda-retirada, los papeles pueden intercambiarse cuando se habla de otro asunto.|V",
      "Compensar cada insulto con cinco cumplidos aplica bien el hallazgo de Gottman.|F|El «cinco a uno» describe lo que hacían parejas que ya estaban bien. No es una receta para compensar daños.",
      "Decir «en eso tienes razón» en plena discusión puede funcionar como reparación.|V"
    ],
    q: [
      "Durante una discusión, Sergio pone los ojos en blanco e imita la voz de Alba. ¿Qué conducta muestra?|Desprecio|Crítica|Evasión|La burla y poner los ojos en blanco son desprecio, el más corrosivo de los cuatro jinetes.",
      "A la queja «no has llamado al fontanero», Rosa responde «y tú tampoco haces nada». ¿Qué jinete aparece?|Actitud defensiva|Demanda-retirada|Evasión o muro|Responder con una excusa o con otro ataque es actitud defensiva.",
      "¿Quién suele insistir en un patrón de demanda-retirada?|Quien quiere que algo cambie|Quien prefiere que todo siga igual|La mujer, sea cual sea el tema|Quien quiere un cambio suele insistir. A quien le conviene que siga igual le basta con no hablar.",
      "Omar y Lidia paran con un «tregua», toman café y siguen después, aunque no se ponen de acuerdo. ¿Qué ha mejorado?|Su capacidad de reparar|Su solución del desacuerdo|Su reciprocidad negativa|No resolvieron el desacuerdo, pero aprendieron a frenar la escalada, y eso es reparar."
    ],
    inc: [
      "Sobre el conflicto en la pareja|El «cinco a uno» es una norma para la vida diaria|El silencio de días puede usarse para someter|La reparación puede rechazarse|El «cinco a uno» se observó durante discusiones de parejas estables. Presentarlo como norma diaria es una trampa."
    ],
    seq: [],
    cls: [
      "¿Qué jinete aparece?|Crítica: «eres un egoísta»; atacar a la persona|Desprecio: sarcasmo; poner los ojos en blanco|Evasión: dejar de responder; levantar un muro"
    ] },
  { t: "¿Se puede adivinar un divorcio?",
    tip: "La cifra de más del 90 % de acierto procede de un modelo creado sabiendo ya qué parejas se habían divorciado y evaluado con las mismas parejas. Eso es explicar, no predecir: falta la validación cruzada. Además, con 21 divorcios entre 79 parejas, decir siempre «no se divorciarán» ya acierta el 73,4 %. Los patrones observados orientan, pero ningún profesional puede anunciar que una pareja se separará.",
    v: [
      "Validación cruzada=Comprobar un modelo con casos distintos de los usados para crearlo",
      "Tasa de base=Frecuencia real de un suceso en el grupo estudiado",
      "Ajuste a posteriori=Crear y evaluar un modelo con los mismos casos cuyo desenlace ya se conoce",
      "Explicar=Hallar un modelo que encaja con datos ya conocidos",
      "Predecir=Acertar con casos que no se han usado para construir el modelo",
      "Gottman y Levenson (2000)=Estudio que siguió a 79 parejas durante catorce años",
      "Heyman y Smith Slep (2001)=Mostraron que un modelo excelente perdía precisión con parejas nuevas",
      "Falta de afecto positivo=Rasgo de la discusión asociado con divorcios tardíos"
    ],
    g: [
      "En Gottman y Levenson (2000), el afecto negativo se asoció con divorcios ___.|tempranos|tardíos|contenciosos",
      "De las 79 parejas del estudio se divorciaron ___.|21|58|14",
      "Decir siempre «no se divorciarán» habría acertado en el ___ de los casos.|73,4 %|93 %|26,6 %",
      "Un modelo que encaja con datos ya conocidos sirve para ___.|explicar|predecir|aconsejar",
      "La prueba de verdad de un modelo es la validación ___.|cruzada|aparente|narrativa"
    ],
    tf: [
      "El principal riesgo de explicar sin validar es ajustarse al ruido de la muestra.|V",
      "El problema de la cifra del 93 % es que los datos del estudio eran falsos.|F|El problema no son los datos, sino llamar predicción a un modelo evaluado con las mismas parejas.",
      "Al aplicarlo a otra muestra, un modelo que parecía excelente mantuvo su precisión.|F|Perdía mucha precisión con parejas nuevas (Heyman y Smith Slep, 2001).",
      "Un profesional puede señalar patrones que conviene cambiar sin anunciar una separación.|V"
    ],
    q: [
      "En un grupo de 100 parejas se divorcian 10. ¿Cuánto acierta quien diga siempre «no se divorciarán»?|El 90 %|El 50 %|El 10 %|La tasa de base da ese 90 % sin saber nada de las parejas. Por eso hay que compararla con el acierto del modelo.",
      "Tras una sesión, un terapeuta asegura a Noelia y Hugo que acabarán separándose. ¿Qué indica la evidencia?|Que esa afirmación no tiene respaldo|Que acertará en nueve de cada diez casos|Que acertará si hubo mucho afecto negativo|Ningún profesional puede predecirlo tras una sesión. Sí puede señalar patrones que conviene cambiar.",
      "Un equipo ajusta un modelo a 50 parejas y publica su acierto con esas mismas 50. ¿Qué le falta?|Probarlo con otras parejas|Observar discusiones más largas|Añadir más variables al modelo|Sin validación cruzada solo se sabe que el modelo encaja con datos ya conocidos.",
      "¿Qué se asoció con los divorcios tardíos en Gottman y Levenson (2000)?|La falta de afecto positivo|El exceso de afecto negativo|La frecuencia de las discusiones|Hay parejas que se rompen a gritos, y pronto, y otras que se apagan con el tiempo."
    ],
    inc: [
      "Sobre la predicción del divorcio|Un 93 % de acierto a posteriori equivale a predecir|Un 93 % es mejor que un 73 %, aunque impresiona menos|Para aconsejar a alguien hace falta poder predecir|El modelo se creó sabiendo quién se había divorciado y se probó con las mismas parejas: clasifica, no predice."
    ],
    seq: [],
    cls: [
      "¿Explicar o predecir?|Explicar: encaja con datos ya conocidos; útil para generar hipótesis; riesgo de ajustarse al ruido|Predecir: acierta con casos nuevos; se comprueba con validación cruzada; necesario para aconsejar"
    ] },
  { t: "Evaluar a dos personas y una relación",
    tip: "El formato más extendido combina una entrevista conjunta, una individual con cada uno y una devolución conjunta. A solas se pregunta siempre por el miedo, el control y las agresiones, entre otros temas. Si uno quiere salvar la relación y el otro duda, puede servir un consejo de discernimiento. La DAS de Spanier mide consenso, satisfacción, cohesión y expresión de afecto, y ningún punto de corte decide si la pareja debe seguir.",
    v: [
      "Devolución conjunta=Explicación compartida y propuesta con objetivos al final de la evaluación",
      "Entrevista individual=Espacio para preguntar por miedo, control, agresiones u otra relación",
      "Consejo de discernimiento=Sesiones breves para decidir si se intenta la terapia o se separan",
      "Escala de Ajuste Diádico=Cuestionario de Spanier (1976) con 32 ítems y cuatro subescalas",
      "Locke y Wallace (1959)=Autores de la prueba de ajuste marital, clásica y hoy superada",
      "CSI=Índice de Funk y Rogge (2007), más preciso para medir satisfacción",
      "ASPA=Cuestionario de Carrasco sobre estilos de afrontar problemas en la pareja",
      "Formulación=Resumen del patrón de la pareja, no de los defectos de cada uno"
    ],
    g: [
      "Las subescalas de la DAS son consenso, satisfacción, cohesión y expresión de ___.|afecto|pasión|intimidad",
      "La Escala de Ajuste Diádico es obra de ___ (1976).|Spanier|Carrasco|Doherty",
      "El consejo de discernimiento se dirige a parejas en las que cada uno quiere algo ___.|distinto|parecido|imposible",
      "El instrumento de origen español sobre estilos de afrontar problemas es ___.|el ASPA|el CSI|la DAS",
      "En la serie de 100 casos de Doherty et al. (2016), cerca de ___ optó por probar una terapia.|la mitad|un tercio|un quinto"
    ],
    tf: [
      "Una puntuación baja en la DAS indica que la pareja debería separarse.|F|Indica malestar, no una sentencia. Ningún punto de corte dice si deben seguir juntos.",
      "Cómo cuenta la pareja la forma en que se conoció informa sobre el aprecio que queda.|V",
      "El consejo de discernimiento ha demostrado su eficacia frente a un grupo de comparación.|F|La serie de 100 casos de Doherty et al. (2016) no tenía grupo de comparación.",
      "El consejo de discernimiento contempla intentarlo, separarse o dejar la relación como está.|V"
    ],
    q: [
      "En su entrevista a solas, Pablo dice: «Tengo otra relación, pero no se lo cuente a Irene». ¿Qué debió quedar claro antes?|La regla sobre los secretos|La puntuación de cada uno en la DAS|La decisión de seguir o separarse|La regla se explica antes de las entrevistas individuales, para que el terapeuta no quede atrapado por un secreto.",
      "¿Cuál es el orden habitual de la evaluación de pareja?|Conjunta, individual y devolución|Individual, devolución y conjunta|Devolución, conjunta e individual|Se empieza con una entrevista conjunta, sigue una individual con cada uno y termina con una devolución conjunta.",
      "¿Qué formulación es más adecuada para devolver a Elsa y Joan?|«Os protegéis callando y os sentís solos»|«Joan es frío y Elsa es demasiado sensible»|«Vuestra puntuación aconseja separaros»|La formulación resume el patrón de ambos, no los defectos, y ningún cuestionario decide si deben seguir.",
      "¿Qué cuestionario es más preciso para medir la satisfacción de pareja?|El CSI de Funk y Rogge|El ASPA de Carrasco|La prueba de Locke y Wallace|El CSI (2007) se señala como más preciso para la satisfacción. La prueba de Locke y Wallace está superada."
    ],
    inc: [
      "Sobre la evaluación de la pareja|Las subescalas de la DAS son intimidad, pasión y compromiso|La DAS consta de 32 ítems y tiene edición española|A solas se pregunta si de verdad se quiere seguir|Intimidad, pasión y compromiso son de Sternberg. La DAS mide consenso, satisfacción, cohesión y expresión de afecto."
    ],
    seq: [
      "Pasos de la evaluación de pareja|Entrevista conjunta>Entrevista individual con cada uno>Devolución conjunta"
    ],
    cls: [
      "¿Conjunta o a solas?|Entrevista conjunta: cómo se conocieron; qué han probado; qué funciona|Siempre a solas: miedo o control; ideas de suicidio; si hay otra relación"
    ] }
] },
{ n: 15, t: "Tratamientos de pareja con respaldo", cap: 6, pir: "alta", mods: [
  { t: "De cambiar al otro a aceptarlo: conductual e integradora",
    tip: "La terapia conductual de pareja trabaja el intercambio de conductas, la comunicación y la solución de problemas. La integradora de Jacobson y Christensen mantiene lo anterior y suma la aceptación emocional, con la unión empática, la distancia unificada y la tolerancia. Fue algo mejor los dos primeros años, pero a los cinco las dos terapias se igualaron (Christensen et al., 2010).",
    v: [
      "Terapia conductual de pareja=Intercambio de conductas, comunicación y solución de problemas",
      "Terapia integradora=Conductual más aceptación emocional (Jacobson y Christensen, 1996)",
      "Unión empática=Expresar el problema desde el dolor y no desde la acusación",
      "Distancia unificada=Observar juntos el patrón como si fuera algo externo",
      "Tolerancia=Reducir el daño que causa lo que no va a cambiar",
      "Esquema DEEP=Diferencias, sensibilidades emocionales, estrés externo y patrón de interacción",
      "Baucom y Epstein=Añadieron la parte cognitiva: atención, atribuciones y expectativas",
      "Richard Stuart=Partió de que las parejas infelices intercambian menos conductas agradables"
    ],
    g: [
      "Mirar juntos el problema como si fuera un tercero corresponde a la ___.|distancia unificada|unión empática|tolerancia",
      "En el esquema DEEP, la P recoge ___.|el patrón|el pasado|la pasión",
      "Jacobson y ___ sistematizaron la terapia conductual de pareja en 1979.|Margolin|Christensen|Baucom",
      "A los cinco años, cerca de ___ de las parejas del ensayo había mejorado de forma clara.|la mitad|una cuarta parte|tres cuartas partes",
      "La ventaja de la integradora se observó durante los ___ primeros años.|dos|cinco|diez"
    ],
    tf: [
      "La terapia integradora mantiene las técnicas conductuales y añade la aceptación emocional.|V",
      "A los cinco años, la terapia integradora superaba claramente a la conductual clásica.|F|Iba algo mejor los dos primeros años, pero después se igualaron (Christensen et al., 2010).",
      "En la terapia integradora, aceptar equivale a resignarse a lo que el otro hace.|F|Aceptar no es resignarse, ni mucho menos soportar el maltrato.",
      "Christensen es uno de los creadores de la terapia que evaluó en su ensayo.|V"
    ],
    q: [
      "Inés y Raúl aprenden a decir «ya está aquí la agenda» cuando empieza su bucle de siempre. ¿Qué técnica usan?|Distancia unificada|Unión empática|Intercambio de conductas|Miran juntos el patrón como si fuera un tercero. La unión empática cuenta el problema desde lo que duele.",
      "«Llega tarde porque no le importo.» ¿Qué componente se ocupa de esta idea?|El cognitivo, de Baucom y Epstein|El de aceptación, de Christensen|El de intercambio, de Stuart|Es una atribución: a qué se achaca lo que hace el otro. Es la parte cognitiva añadida por Baucom y Epstein.",
      "¿Qué motivó el paso de la terapia conductual a la integradora?|Que algunas diferencias no se negocian|Que la comunicación no podía entrenarse|Que las parejas infelices no intercambian castigos|Ante diferencias estables, insistir en el cambio puede empeorar las cosas. De ahí la aceptación.",
      "¿Qué parejas participaron en el ensayo de Christensen et al. (2010)?|Con malestar grave y crónico|Con malestar leve y reciente|Con buena relación, para prevenir|Eran 134 parejas con malestar grave y crónico, asignadas al azar y seguidas durante cinco años."
    ],
    inc: [
      "Sobre las terapias conductual e integradora|A los cinco años no se había separado casi ninguna pareja|El intercambio de conductas no espera a que empiece el otro|Las técnicas de aceptación de la integradora son tres|Alrededor de una cuarta parte se había separado a los cinco años y cerca de la mitad había mejorado."
    ],
    seq: [
      "Pasos de la solución de problemas|Definir el problema>Proponer soluciones>Elegir una>Probarla>Revisar el resultado"
    ],
    cls: [
      "¿Cambio o aceptación?|Bloques de la conductual clásica: intercambio de conductas; entrenamiento en comunicación; solución de problemas|Técnicas de aceptación: unión empática; distancia unificada; tolerancia"
    ] },
  { t: "Lo que hay debajo del enfado: terapia centrada en las emociones",
    tip: "Johnson y Greenberg presentaron en 1985 un tratamiento que une emociones, mirada sistémica y teoría del apego. El enfado visible es la emoción secundaria, y el miedo o la soledad que esconde, la primaria. Sus tres etapas son desescalar el ciclo, reestructurar el vínculo y consolidar. El enemigo es el ciclo, no la pareja. No debe confundirse con los «golpecitos», que comparten siglas.",
    v: [
      "Emoción primaria=La de fondo, como el miedo o la soledad, bajo el enfado visible",
      "Emoción secundaria=La que se ve, como el enfado o la frialdad",
      "Desescalar=Primera etapa: reconocer y nombrar el ciclo negativo",
      "Reestructurar el vínculo=Fase central, en la que uno se reimplica y el otro se suaviza",
      "Consolidar=Última etapa: afianzar lo conseguido y aplicarlo a problemas prácticos",
      "Suavizamiento=Quien criticaba pide desde la vulnerabilidad",
      "Johnson y Greenberg=Presentaron en 1985 la terapia centrada en las emociones",
      "Emotional Freedom Techniques=«Golpecitos» sobre el cuerpo que comparten las siglas EFT"
    ],
    g: [
      "La terapia centrada en las emociones se apoya en la teoría del ___.|apego|refuerzo|aprendizaje",
      "En la segunda etapa, primero se ___ quien se retiraba.|reimplica|suaviza|disculpa",
      "Las tres etapas de la terapia agrupan ___ pasos.|nueve|siete|doce",
      "En los ensayos con grupo de control, Rathgeber et al. (2019) hallaron una g de ___.|0,73|0,93|0,44",
      "El miedo a perder al otro que se oculta tras el enfado es una emoción ___.|primaria|secundaria|situacional"
    ],
    tf: [
      "Para este enfoque, el enemigo es el ciclo negativo y no la pareja.|V",
      "La d de 0,93 de Spengler et al. (2024) compara a las parejas tratadas con un grupo de control.|F|Mide el cambio entre antes y después. Con grupo de control, Rathgeber et al. (2019) hallaron 0,73.",
      "En el seguimiento de Wiebe et al. (2017), las mejoras se mantenían a los dos años, sin grupo de comparación.|V",
      "En la segunda etapa, primero se suaviza quien criticaba y después se reimplica quien se retiraba.|F|El orden es el contrario: primero se reimplica quien se retiraba y luego se suaviza quien criticaba."
    ],
    q: [
      "Tras meses de reproches, Teresa dice a su marido: «Cuando llegas tarde, temo no importarte». ¿Qué paso refleja?|El suavizamiento de quien criticaba|La reimplicación de quien se retiraba|La consolidación de los acuerdos prácticos|Quien criticaba pide desde la vulnerabilidad. Es el suavizamiento, un paso clave de la segunda etapa.",
      "Un paciente ha leído que la «EFT» consiste en darse golpecitos en puntos del cuerpo. ¿Qué conviene aclararle?|Que son dos cosas con las mismas siglas|Que los golpecitos son la primera etapa|Que los golpecitos son la versión individual|Emotional Freedom Techniques carece de base científica en su explicación y no tiene nada que ver con esta terapia.",
      "Andrés se muestra frío cuando su pareja le critica. En este enfoque, esa frialdad es…|una emoción secundaria|una emoción primaria|una sensibilidad del DEEP|Es lo que se ve. Debajo puede haber una emoción primaria, como el miedo o la vergüenza.",
      "¿Qué matiz conviene añadir al hablar de la evidencia de esta terapia?|Que gran parte es de personas formadas en ella|Que solo se ha probado en estudios sin control|Que los efectos desaparecen siempre al terminar|Buena parte de la investigación procede de personas formadas en el modelo. No la invalida, pero conviene saberlo."
    ],
    inc: [
      "Sobre la terapia centrada en las emociones|El enfado visible se considera la emoción primaria|La fase central consiste en reestructurar el vínculo|Combina el trabajo emocional con la mirada sistémica|El enfado visible es la emoción secundaria. La primaria queda oculta, como el miedo o la soledad."
    ],
    seq: [
      "Proceso de la terapia centrada en las emociones|Desescalar el ciclo negativo>Se reimplica quien se retiraba>Se suaviza quien criticaba>Consolidar lo conseguido"
    ],
    cls: [
      "¿Emoción primaria o secundaria?|Primaria: miedo a perder al otro; vergüenza; soledad|Secundaria: enfado; frialdad"
    ] },
  { t: "Gottman, programas en línea y prevención",
    tip: "El método Gottman distingue los problemas resolubles de los perpetuos, que no se resuelven, se dialogan. La observación en la que se apoya es muy amplia, pero los ensayos de la terapia son pocos y pequeños. OurRelationship, un programa en línea basado en la terapia integradora, obtuvo efectos moderados frente a esperar. La prevención produce mejoras pequeñas y funciona mejor con duración media.",
    v: [
      "Casa de la relación sana=Tratamiento que John y Julie Gottman crearon a partir de sus observaciones",
      "Mapas de amor=Piso que consiste en conocer el mundo del otro",
      "Problema resoluble=Desacuerdo con solución práctica, como quién lleva a la niña al colegio",
      "Problema perpetuo=Diferencia estable que se dialoga más que se resuelve (Gottman)",
      "OurRelationship=Programa guiado por internet basado en la terapia integradora",
      "Educación para la relación=Cursos preventivos dirigidos a parejas que están bien",
      "Afrontamiento diádico=Tratar el estrés como un problema de los dos (Bodenmann)",
      "Darwiche et al. (2023)=Estudio de una terapia sistémica de seis sesiones para parejas con hijos"
    ],
    g: [
      "Según Gottman, los problemas ___ proceden de diferencias estables.|perpetuos|resolubles|situacionales",
      "OurRelationship se basa en la terapia ___.|integradora|narrativa|centrada en las emociones",
      "En el ensayo de Le et al. (2023), el programa en línea se comparó con ___.|esperar|medicación|terapia presencial",
      "Los cursos preventivos que mejor funcionan son los de duración ___.|media|muy breve|ilimitada",
      "El afrontamiento diádico es una propuesta de ___.|Bodenmann|Hawkins|Doss"
    ],
    tf: [
      "La casa de la relación sana propone manejar el conflicto, además de cultivar la admiración.|V",
      "El método Gottman es hoy el tratamiento de pareja mejor demostrado, por la amplitud de sus observaciones.|F|La observación es amplia, pero los ensayos que prueban la terapia son pocos y pequeños.",
      "En OurRelationship, las llamadas completas duplicaron el efecto de los mensajes automáticos.|F|Los efectos fueron muy parecidos: d de 0,46 con llamadas completas y de 0,40 con mensajes automáticos.",
      "Los programas en línea para parejas no están indicados si hay violencia o miedo.|V"
    ],
    q: [
      "Lola es muy ordenada y Fede no lo ha sido nunca. Llevan quince años discutiéndolo. ¿Qué propondría Gottman?|Dialogar sobre una diferencia estable|Resolverlo con un acuerdo definitivo|Separarse, al ser un problema perpetuo|Es un problema perpetuo: procede de una diferencia estable y se dialoga, más que se resuelve.",
      "En Le et al. (2023), ¿qué modalidad tuvo más parejas que terminaron el programa?|La de llamadas de apoyo completas|La de apoyo solo cuando hacía falta|La de mensajes automáticos|Terminó el 65 % con llamadas completas, el 59 % con mensajes automáticos y el 54 % con apoyo a demanda.",
      "¿Qué efecto tienen los cursos de educación para la relación?|Pequeño, algo mayor en comunicación|Grande, sobre todo en comunicación|Nulo, salvo en parejas con malestar grave|La d va de 0,30 a 0,36 en la calidad y de 0,43 a 0,45 en la comunicación (Hawkins et al., 2008).",
      "¿Qué sugiere el estudio de Darwiche et al. (2023)?|Que un tratamiento breve puede bastar|Que hacen falta tratamientos muy largos|Que una versión fue superior a la otra|Seis sesiones mantuvieron las mejoras a los seis meses, sin diferencias entre las dos versiones comparadas."
    ],
    inc: [
      "Sobre el método Gottman y los programas de prevención|Los ensayos de la terapia Gottman son muchos y grandes|Los mapas de amor consisten en conocer el mundo del otro|El programa en línea lo evaluó el equipo que lo creó|Los ensayos son pocos y pequeños (Davoodvandi et al., 2018). Lo amplio es la observación de parejas."
    ],
    seq: [],
    cls: [
      "¿Resoluble o perpetuo?|Resoluble: quién lleva a la niña al colegio; tiene solución práctica|Perpetuo: el orden como forma de ser; la familia política; se dialoga"
    ] },
  { t: "Por qué los metaanálisis no se ponen de acuerdo",
    tip: "Las cifras difieren porque se comparan cosas distintas. El cambio entre antes y después da valores más altos que la comparación con un grupo de control, pocos estudios pueden dar cifras extremas y existe sesgo de publicación. En ensayos controlados el efecto ronda 0,6, un efecto medio. Hay desacuerdo sobre cuánto dura y ninguna terapia ha demostrado superar con claridad a las demás.",
    v: [
      "Cambio antes-después=Mejora sin grupo de control, que tiende a dar cifras mayores",
      "Sesgo de publicación=Los estudios sin resultados se quedan en el cajón",
      "Grupo de control=Permite saber cuánto habría cambiado la pareja sin tratamiento",
      "Beasley y Ager (2019)=Hallaron un efecto de 2,09 con solo nueve ensayos",
      "Roddy et al. (2020)=Metaanálisis con 2.092 parejas, todas de distinto sexo",
      "Sesiones de refuerzo=Lectura práctica ante la duda sobre la duración de las mejoras",
      "Principios comunes=Coincidencias entre escuelas, como ver el problema como compartido",
      "Lebow y Snyder (2022)=Autores que señalan que las escuelas de pareja coinciden cada vez más"
    ],
    g: [
      "En los ensayos controlados, el efecto de la terapia de pareja ronda ___.|0,6|1,12|2,09",
      "En Rathgeber et al. (2019), el efecto al año bajó a ___, un dato solo de la terapia conductual.|0,06|0,44|0,60",
      "Las parejas que esperaban tratamiento en Roddy et al. (2020) cambiaron ___.|muy poco|bastante|mucho",
      "La mayoría de los estudios incluye parejas ___ y occidentales.|casadas|del mismo sexo|sin convivencia",
      "Frente a esperar, la terapia de pareja tiene un efecto ___, comparable al de otras psicoterapias.|medio|nulo|enorme"
    ],
    tf: [
      "Las parejas suelen pedir ayuda en su peor momento, y algunas mejoran solas.|V",
      "La g de 1,12 de Roddy et al. (2020) indica la ventaja de la terapia frente a un grupo de control.|F|Es el cambio medio entre antes y después. Quienes esperaban apenas cambiaron (0,12).",
      "La terapia de pareja solo puede considerarse un éxito si la pareja sigue junta.|F|El objetivo es reducir el sufrimiento y ayudar a decidir. Separarse con menos daño puede ser un buen resultado.",
      "Con parejas del mismo sexo se aplican los mismos principios, aunque faltan ensayos.|V"
    ],
    q: [
      "Una web anuncia que su terapia de pareja «tiene un efecto de 1,1» midiendo a las parejas antes y después. ¿Qué objeción es más importante?|Que no hay grupo de control|Que el efecto es demasiado pequeño|Que las parejas eran de distinto sexo|Sin grupo de control no se descuenta la mejoría que habría ocurrido sin tratamiento.",
      "¿Qué explica mejor que Beasley y Ager (2019) obtengan un efecto de 2,09?|Que se basa en muy pocos ensayos|Que incluye parejas sin malestar|Que estudia una terapia muy superior|Procede de nueve ensayos, y pocos estudios pueden dar cifras extremas.",
      "¿En qué discrepan Roddy et al. (2020) y Rathgeber et al. (2019)?|En cuánto duran las mejoras|En si la terapia supera a esperar|En qué escuela es la mejor de todas|Roddy ve mejoras mantenidas en general. Rathgeber, un efecto que baja a 0,44 a los seis meses y a 0,06 al año.",
      "Gema y Luis preguntan: «¿Esto funciona?». ¿Qué respuesta se ajusta a los datos?|«A la mayoría le ayuda, no a todas»|«Si seguís las pautas, no os separaréis»|«Ayuda a casi todas, con la mejor escuela»|La mayoría mejora, algunas parejas deciden separarse y conviene revisar cada pocas sesiones si ayuda."
    ],
    inc: [
      "Sobre la comparación entre terapias de pareja|Se ha demostrado que la centrada en emociones supera a la conductual|Las dos con mayor respaldo son la conductual y la centrada en emociones|Un principio común es apoyarse en lo que ya funciona|Las dos cuentan con el mayor respaldo y no se ha demostrado que una supere a la otra."
    ],
    seq: [],
    cls: [
      "¿Qué mide cada cifra?|Cambio antes-después: 0,93 de Spengler et al. (2024); 1,12 de Roddy et al. (2020)|Frente a grupo de control: 0,73 de la centrada en las emociones; 0,6 de Rathgeber et al. (2019)"
    ] }
] },
{ n: 16, t: "Cuando hay miedo, engaño, ruptura o enfermedad", cap: 6, pir: "media", mods: [
  { t: "La seguridad va primero",
    tip: "Antes de cualquier técnica hay que preguntar, a solas, si alguien tiene miedo. Con miedo o control no hay terapia conjunta: la víctima no puede hablar libremente y el formato reparte una responsabilidad que es solo de quien agrede. Johnson (2006) distinguió el control coercitivo de la violencia situacional. La única excepción estudiada son casos seleccionados de esta última, con evidencia modesta y formación específica.",
    v: [
      "Control coercitivo=Dominio mediante amenazas, aislamiento, vigilancia y violencia",
      "Resistencia violenta=La víctima responde con agresiones a quien la controla",
      "Violencia situacional=Agresión ligada a una discusión, sin patrón general de control",
      "Control violento mutuo=Los dos intentan dominar al otro, un tipo poco frecuente",
      "Plan de seguridad=Pasos preparados para protegerse si aumenta el peligro",
      "016=Servicio gratuito y confidencial de atención a la violencia contra las mujeres",
      "Michael Johnson=Clasificó la violencia de pareja según el papel del control",
      "Karakurt et al. (2016)=Metaanálisis de seis estudios sobre terapia conjunta en casos seleccionados"
    ],
    g: [
      "En la población general, las encuestas recogen más la violencia ___.|situacional|coercitiva|de resistencia",
      "La evidencia sobre la terapia conjunta en casos seleccionados de violencia situacional es ___.|modesta|sólida|inexistente",
      "Johnson (2006) distinguió los tipos de violencia según el papel del ___.|control|alcohol|conflicto",
      "En los asuntos de violencia sobre la mujer, la ley española ___ la mediación.|prohíbe|recomienda|impone",
      "Si se valora un peligro inmediato, el teléfono indicado es el ___.|112|016|024"
    ],
    tf: [
      "Quien ejerce el control puede aprender en terapia un lenguaje nuevo para seguir haciéndolo.|V",
      "Si aparece violencia en la entrevista individual, conviene citar a la pareja para aclararlo.|F|No se cita a la pareja para aclararlo: aumentaría el riesgo. Se valora la seguridad a solas.",
      "El control coercitivo predomina entre quienes llegan a los servicios de atención.|V",
      "Si la víctima responde con violencia a quien la controla, Johnson habla de control violento mutuo.|F|Lo llama resistencia violenta. En el control violento mutuo, los dos intentan controlar al otro."
    ],
    q: [
      "Sonia pide terapia de pareja y, a solas, dice que mide cada palabra por miedo a su marido. ¿Qué supone para la terapia conjunta?|Que no es el siguiente paso|Que puede empezar con normas de respeto|Que basta con que él también la acepte|Con miedo, la terapia conjunta está contraindicada. Primero va su seguridad, con recursos como el 016.",
      "Una discusión por dinero acabó en un empujón mutuo. No hay miedo ni patrón de control. ¿Qué tipo describe Johnson?|Violencia situacional|Resistencia violenta|Control violento mutuo|Una discusión concreta escala hasta la agresión sin un patrón general de control.",
      "¿Qué halló el ensayo de Stith et al. (2004) sobre la reincidencia masculina a los seis meses?|Fue menor en el grupo de varias parejas|Fue menor solo en el formato de una pareja|Fue igual en todos los formatos y grupos|Fue del 25 % en el grupo de varias parejas y del 66 % en el de comparación. El 43 % de una sola pareja no difirió de forma significativa.",
      "¿Por qué las cifras sobre violencia de pareja generan polémica?|Porque cada estudio mira un grupo distinto|Porque la violencia situacional no existe|Porque nadie ha estudiado el control|En los servicios de atención predomina el control coercitivo, y en la población general, la violencia situacional."
    ],
    inc: [
      "Sobre la terapia conjunta cuando hay violencia|Es una opción si hay control coercitivo y ambos la piden|Se descarta si hay amenazas de suicidio o armas|En violencia situacional exige evaluación individual previa|Con control coercitivo está contraindicada, aunque ambos la pidan: la víctima no puede hablar libremente."
    ],
    seq: [
      "Qué hacer si aparece violencia|Hablar a solas, creer y no juzgar>Valorar el peligro inmediato>Informar del 016 y los recursos de la zona>Ayudar a preparar un plan de seguridad"
    ],
    cls: [
      "¿Se puede plantear una terapia conjunta?|Descartada: miedo a represalias; vigilancia y aislamiento; negación de los hechos|A valorar con evaluación individual: violencia situacional leve, sin miedo ni control y con los hechos reconocidos"
    ] },
  { t: "Después de una infidelidad",
    tip: "Primero se pregunta qué entiende la pareja por infidelidad, que puede ser romper un acuerdo. El trabajo sigue tres fases: absorber el impacto, entender cómo ocurrió y decidir y seguir. Explicar no es justificar: la decisión fue de quien la tomó. Las parejas en terapia tras una infidelidad empiezan peor, pero a los seis meses de terminar no se distinguían de las demás, con bastantes datos perdidos.",
    v: [
      "Infidelidad=Ruptura del acuerdo de la pareja, cuyo contenido se pregunta y no se supone",
      "Absorber el impacto=Primera fase: contener la crisis y no decidir aún el futuro",
      "Entender cómo ocurrió=Segunda fase: explorar la persona, la relación y lo que había alrededor",
      "Decidir y seguir=Tercera fase: juntos o separados, con una explicación que ambos sostengan",
      "Snyder, Baucom y Gordon=Autores que en 2007 propusieron las tres fases del trabajo",
      "Whisman y Snyder (2007)=Compararon la entrevista cara a cara con la respuesta en un ordenador",
      "Atkins et al. (2010)=Siguieron a parejas en terapia con y sin infidelidad previa",
      "Explicar no es justificar=Idea que evita culpar a la persona engañada al analizar lo ocurrido"
    ],
    g: [
      "Las mujeres casadas declararon más infidelidad al responder ___.|en un ordenador|cara a cara|por teléfono",
      "La primera fase del trabajo consiste en ___ el impacto.|absorber|interpretar|perdonar",
      "Las parejas que venían de una infidelidad empezaban la terapia ___ que las demás.|peor|mejor|igual",
      "En una pareja con acuerdos abiertos, la traición es romper el ___.|acuerdo|matrimonio|silencio",
      "Cortar o aclarar la otra relación corresponde a la ___ fase.|primera|segunda|tercera"
    ],
    tf: [
      "La forma de preguntar cambió casi seis veces la infidelidad declarada en la misma muestra.|V",
      "Durante la primera fase conviene que la pareja decida si seguirá junta.|F|En la fase de impacto no es momento de decidir el futuro. La decisión llega en la tercera.",
      "Explorar el distanciamiento previo implica repartir la culpa del engaño.|F|Explicar no es justificar. La decisión fue de quien la tomó.",
      "Quien descubre una infidelidad puede tener imágenes repetidas, insomnio y necesidad de comprobar.|V"
    ],
    q: [
      "En la segunda sesión tras descubrir el engaño, Olga no duerme y Mario exige decidir ya si siguen. ¿Qué es lo indicado?|Contener la crisis y aplazar la decisión|Pedir a Olga que perdone para poder dormir|Analizar qué hizo Olga para que ocurriera|Están en la primera fase: contener, dormir y acordar qué se cuenta. La decisión corresponde a la tercera.",
      "¿Qué debe hacer el terapeuta con los detalles de la infidelidad?|Ni exigirlos todos ni prohibirlos todos|Pedir que se cuenten todos en sesión|Impedir que se hable de ninguno|Pedir todos los detalles y prohibirlos todos son dos errores, como exigir el perdón o guardar ciertos secretos.",
      "¿Cómo leer los resultados de Atkins et al. (2010)?|Alentadores, con datos perdidos|Negativos, por el peor inicio|Definitivos, gracias al seguimiento|A los seis meses no se distinguían de las demás, pero había bastantes datos perdidos. No es una promesa.",
      "Un estudio cara a cara halla muy poca infidelidad. ¿Qué cautela sugieren Whisman y Snyder (2007)?|Que la entrevista puede subestimarla|Que la entrevista puede exagerarla|Que el método apenas influye|En la misma muestra se pasó del 1,08 % cara a cara al 6,13 % al responder en un ordenador."
    ],
    inc: [
      "Sobre el trabajo tras una infidelidad|Exigir el perdón acelera la recuperación|La tercera fase puede terminar en separación|El significado de infidelidad varía entre parejas|Exigir el perdón es uno de los errores del terapeuta. Tampoco conviene forzar la decisión sobre el futuro."
    ],
    seq: [
      "Fases del trabajo tras una infidelidad|Absorber el impacto>Entender cómo ocurrió>Decidir y seguir"
    ],
    cls: [
      "¿A qué fase corresponde?|Absorber el impacto: dormir; acordar qué se cuenta y a quién; cortar o aclarar la otra relación|Entender cómo ocurrió: qué pasaba en la persona; qué pasaba en la relación|Decidir y seguir: seguir juntos o separados; una explicación que ambos sostengan"
    ] },
  { t: "Separarse sin romper a los hijos",
    tip: "El efecto medio del divorcio en los hijos es pequeño, con una mediana de 0,14 desviaciones típicas (Amato y Keith, 1991), y la explicación con más apoyo es el conflicto, antes y después de la ruptura. Ayudan las rutinas, un mensaje claro y no usar a los hijos. El llamado síndrome de alienación parental no es un diagnóstico y carece de aval científico.",
    v: [
      "Coparentalidad=Relación entre dos personas como cuidadoras, al margen de la pareja",
      "Crianza en paralelo=Contacto mínimo entre progenitores cuando el conflicto es alto",
      "Alienación parental=Supuesto síndrome sin aval científico, ausente del DSM-5-TR y la CIE-11",
      "Amato y Keith (1991)=Metaanálisis de 92 estudios sobre hijos de padres divorciados",
      "Conflicto entre los padres=Explicación con más apoyo de las dificultades de los hijos",
      "Custodia compartida=Fórmula que en España superó la mitad de los casos en 2025",
      "Ley Orgánica 8/2021=Norma que ordena impedir planteamientos sin aval científico",
      "Divorcio no contencioso=Modalidad que supuso el 80,5 % de los divorcios en España en 2025"
    ],
    g: [
      "La mediana de las diferencias halladas por Amato y Keith fue de ___ desviaciones típicas.|0,14|0,50|0,92",
      "En 2025, el 15,9 % de los divorcios en España se firmó ante ___.|notario|mediador|abogado",
      "Si el conflicto entre los padres es alto, suele funcionar mejor una crianza ___.|en paralelo|en común|compartida",
      "En 2025, la custodia compartida alcanzó el ___ de los casos en España.|50,8 %|15,9 %|80,5 %",
      "El rechazo de un hijo a un progenitor se ___ con todas las hipótesis abiertas.|evalúa|corrige|sanciona"
    ],
    tf: [
      "La mayoría de los hijos se adapta tras la separación de sus padres.|V",
      "El síndrome de alienación parental figura en la CIE-11, pero no en el DSM-5-TR.|F|No figura en ninguna de las dos clasificaciones y carece de aval científico.",
      "Según Amato y Keith (1991), no hay diferencias entre hijos de padres divorciados y no divorciados.|F|Encontraron diferencias, pero pequeñas: una mediana de 0,14 desviaciones típicas.",
      "La coparentalidad puede continuar aunque la relación de pareja haya terminado.|V"
    ],
    q: [
      "Tras el divorcio, los padres de Leo discuten en cada entrega y le piden que transmita recados. Ambos hogares son seguros. ¿Qué conviene?|Crianza en paralelo sin mensajeros|Reuniones frecuentes con Leo presente|Que Leo elija con quién quiere vivir|Con conflicto alto conviene poco contacto directo y mensajes breves. A los hijos no se les usa de mensajeros ni se les pide elegir.",
      "Una niña de 9 años se niega a ver a su padre y un informe lo atribuye al «síndrome de alienación parental». ¿Qué procede?|Evaluar el rechazo, empezando por la seguridad|Aceptar el diagnóstico y forzar las visitas|Descartar sin más cualquier influencia familiar|No es un diagnóstico. Todas las hipótesis siguen abiertas, incluido el maltrato, y se empieza por la seguridad.",
      "¿Qué mensaje es más adecuado al dar la noticia a los hijos?|«No es culpa tuya, los dos te queremos»|«Tu madre lo ha decidido, pregúntale a ella»|«Ya eres mayor, di con quién quieres vivir»|Conviene un mensaje sencillo, sin culpar al otro ni pedir que elijan, y explicar qué pasará con su vida diaria.",
      "¿Qué aportó la revisión de Amato (2001) respecto a la de 1991?|Confirmó que las diferencias persistían|Concluyó que las diferencias eran grandes|Mostró que las diferencias habían desaparecido|La revisión posterior confirmó que las diferencias seguían existiendo."
    ],
    inc: [
      "Sobre los hijos y la separación|La estructura familiar pesa más que el conflicto|Mantener rutinas ayuda a los hijos|El conflicto cuenta antes y después de la ruptura|Es al revés: el conflicto pesa más que la estructura familiar."
    ],
    seq: [],
    cls: [
      "¿Qué hacer con los hijos?|Ayuda: mantener rutinas; dar la noticia juntos si es seguro; contacto seguro con ambos|Perjudica: usarlos de mensajeros; pedirles que elijan; hablar mal del otro delante de ellos"
    ] },
  { t: "La pareja como aliada en la enfermedad",
    tip: "Incluir a la pareja en el tratamiento de un problema individual no quiere decir que lo haya causado. En la depresión, NICE ofrece la terapia conductual de pareja cuando la relación influye o implicarla puede ayudar. En el alcohol y otras drogas, la ventaja se aprecia sobre todo en el seguimiento. No conviene si hay violencia, si la persona no quiere o si necesita un espacio propio.",
    v: [
      "Terapia conductual para la depresión=Opción de NICE de 15 a 20 sesiones cuando la relación de pareja influye",
      "Acomodación=Cambios del entorno que alivian ahora y mantienen el síntoma",
      "Acuerdo diario=Compromiso de abstinencia habitual en el trabajo con parejas y alcohol",
      "Candice Monson=Desarrolló la terapia cognitivo-conductual conjunta para el estrés postraumático",
      "Barbato et al. (2018)=Revisión Cochrane sobre la terapia de pareja en la depresión",
      "Powers et al. (2008)=Metaanálisis de la terapia conductual de pareja en alcohol y otras drogas",
      "Bodenmann et al. (2008)=Ensayo en depresión que redujo la emoción expresada de la pareja",
      "Consentimiento=Se pide a los dos y puede retirarse"
    ],
    g: [
      "En la depresión, Cochrane encuentra la terapia de pareja ___ a la individual en los síntomas.|parecida|superior|inferior",
      "En alcohol y otras drogas, la ventaja de la terapia de pareja se aprecia sobre todo en el ___.|seguimiento|primer mes|abandono",
      "Reorganizar la vida familiar para evitar recuerdos del trauma es un ejemplo de ___.|acomodación|reparación|tolerancia",
      "En las enfermedades crónicas, el objetivo suele ser repartir la ___.|carga|culpa|herencia",
      "La relación entre malestar de pareja y depresión es de ___.|ida y vuelta|sentido único|pura casualidad"
    ],
    tf: [
      "Incluir a la pareja en un tratamiento no implica que haya causado el problema.|V",
      "La certeza de la revisión Cochrane sobre terapia de pareja y depresión es alta.|F|La certeza es baja o muy baja (Barbato et al., 2018).",
      "En el tratamiento del alcohol, el papel de la pareja es vigilar que no se beba.|F|El acuerdo diario y el refuerzo de los avances no convierten a la pareja en vigilante.",
      "En el estrés postraumático, la acomodación ayuda a corto plazo y mantiene el problema.|V"
    ],
    q: [
      "Víctor tiene depresión y las discusiones con su mujer la agravan. No hay violencia y ambos quieren acudir. ¿Qué ofrece NICE?|Terapia conductual de pareja|Psicoeducación en una sola sesión|Consejo de discernimiento breve|NICE la ofrece cuando la relación puede contribuir a la depresión, con 15 a 20 sesiones en cinco o seis meses.",
      "Desde su accidente, Dani no soporta los coches y su familia ha dejado de viajar por él. ¿Qué describe esta situación?|Una acomodación que mantiene el síntoma|Un apoyo que resuelve el síntoma|Un control coercitivo de la familia|Organizar la vida para evitar lo que recuerda al trauma alivia a corto plazo y mantiene el problema.",
      "¿Qué añadió la terapia de pareja en el ensayo de Bodenmann et al. (2008)?|Menos emoción expresada en la pareja|Más eficacia que la terapia interpersonal|Más eficacia que la cognitivo-conductual|Rindió igual que las otras dos terapias y además redujo la emoción expresada de la pareja.",
      "¿Qué cautela requiere el ensayo de Macdonald et al. (2016) sobre estrés postraumático?|Que es del equipo creador|Que no mejoró ningún síntoma|Que no incluyó a las parejas|Mejoraron todos los grupos de síntomas en 40 parejas, pero el estudio es del equipo que creó la terapia."
    ],
    inc: [
      "Sobre incluir a la pareja en el tratamiento|Una vez dado, el consentimiento no puede retirarse|No conviene si la persona necesita un espacio propio|En alcohol y drogas es uno de los usos con mejor apoyo|El consentimiento se pide a los dos y puede retirarse en cualquier momento."
    ],
    seq: [],
    cls: [
      "¿Conviene incluir a la pareja?|Puede ayudar: depresión con problemas de relación; consumo de alcohol; estrés postraumático|No conviene: violencia o control; la persona no quiere; necesita un espacio propio"
    ] }
] }
);

SP.register(window.COURSE);
})({});
